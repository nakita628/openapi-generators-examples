import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PolicySchema,
  TemplateSchema,
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const templatesUpdateHandler = new Hono().post(
  '/templates.update',
  describeRoute({
    tags: ['Templates'],
    summary: 'Update a template',
    description: 'Update an existing template by its unique identifier.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  data: Type.Optional(TemplateSchema),
                  policies: Type.Optional(Type.Array(PolicySchema)),
                }),
              ),
            ),
          },
        },
      },
      '400': ValidationResponse,
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'templatesUpdate',
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        id: Type.String({
          description:
            'Unique identifier for the template. Either the UUID or the urlId is acceptable.',
        }),
        title: Type.Optional(Type.String({ description: 'The title of the template.' })),
        data: Type.Optional(
          Type.Object({}, { description: 'The body of the template as a Prosemirror document.' }),
        ),
        icon: Type.Optional(
          Type.Union([
            Type.String({ description: 'An emoji to use as the template icon.' }),
            Type.Null(),
          ]),
        ),
        color: Type.Optional(
          Type.Union([
            Type.String({
              pattern: '^#[0-9A-Fa-f]{6}$',
              description: 'The color of the template icon in hex format.',
            }),
            Type.Null(),
          ]),
        ),
        fullWidth: Type.Optional(
          Type.Boolean({ description: 'Whether the template should be displayed full width.' }),
        ),
        collectionId: Type.Optional(
          Type.Union([
            Type.String({
              format: 'uuid',
              description:
                'Identifier for the collection to which the template belongs. Set to null for a workspace-wide template.',
            }),
            Type.Null(),
          ]),
        ),
        publish: Type.Optional(
          Type.Boolean({
            description:
              'Set to true to publish a draft template so it becomes available to other members.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
