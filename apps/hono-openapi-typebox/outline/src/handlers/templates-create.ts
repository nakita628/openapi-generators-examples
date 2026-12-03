import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PolicySchema,
  TemplateSchema,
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

export const templatesCreateHandler = new Hono().post(
  '/templates.create',
  describeRoute({
    tags: ['Templates'],
    summary: 'Create a template',
    description:
      'Create a new template that can be used as a starting point for new documents. Templates can optionally be scoped to a specific collection.',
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
      '429': RateLimitedResponse,
    },
    operationId: 'templatesCreate',
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        id: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'Optionally provide a specific UUID for the template.',
          }),
        ),
        title: Type.Optional(
          Type.String({
            maxLength: 255,
            description: 'The title of the template. Required when publishing.',
          }),
        ),
        data: Type.Optional(
          Type.Object(
            {},
            {
              description:
                'The body of the template as a Prosemirror document. Required when publishing.',
            },
          ),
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
        collectionId: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'Identifier for the collection to which the template belongs.',
          }),
        ),
        publish: Type.Optional(
          Type.Boolean({
            description:
              'Whether the template is available to other members. Set to false to create a draft that is only visible to its creator.',
            default: true,
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
