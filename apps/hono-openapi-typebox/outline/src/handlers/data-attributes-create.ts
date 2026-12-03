import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DataAttributeSchema,
  DataAttributeDataTypeSchema,
  DataAttributeOptionsSchema,
  PolicySchema,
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

export const dataAttributesCreateHandler = new Hono().post(
  '/dataAttributes.create',
  describeRoute({
    tags: ['DataAttributes'],
    summary: 'Create a data attribute',
    description: 'Create a new data attribute. Only admins can create data attributes.',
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
      '429': RateLimitedResponse,
    },
    operationId: 'dataAttributesCreate',
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        name: Type.String({ description: 'Name of the data attribute.', examples: ['Status'] }),
        description: Type.Optional(
          Type.String({
            description: 'Description of the data attribute.',
            examples: ['The current status of the document.'],
          }),
        ),
        dataType: DataAttributeDataTypeSchema,
        options: Type.Optional(DataAttributeOptionsSchema),
        pinned: Type.Optional(
          Type.Boolean({
            description: 'Whether the data attribute is pinned to the top of document.',
            default: false,
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
