import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DataAttributeSchema,
  DataAttributeOptionsSchema,
  PolicySchema,
  NotFoundResponse,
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

export const dataAttributesUpdateHandler = new Hono().post(
  '/dataAttributes.update',
  describeRoute({
    tags: ['DataAttributes'],
    summary: 'Update a data attribute',
    description:
      'Update an existing data attribute. Only admins can update data attributes. Note that the dataType cannot be changed after creation.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  data: Type.Optional(DataAttributeSchema),
                  policies: Type.Optional(Type.Array(PolicySchema)),
                }),
              ),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'dataAttributesUpdate',
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        id: Type.String({
          format: 'uuid',
          description: 'Unique identifier for the data attribute.',
        }),
        name: Type.String({ description: 'Name of the data attribute.', examples: ['Status'] }),
        description: Type.Optional(
          Type.String({ description: 'Description of the data attribute.' }),
        ),
        options: Type.Optional(DataAttributeOptionsSchema),
        pinned: Type.Optional(
          Type.Boolean({
            description: 'Whether the data attribute is pinned to the top of document.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
