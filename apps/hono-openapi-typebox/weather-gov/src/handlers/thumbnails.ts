import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { BinaryFileSchema, ErrorResponse } from '../components'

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

export const thumbnailsHandler = new Hono().get(
  '/thumbnails/satellite/:area',
  describeRoute({
    description:
      'Returns a thumbnail image for a satellite region. Image services in API are deprecated.',
    operationId: 'satellite_thumbnails',
    responses: {
      '200': {
        description: 'An image file',
        headers: {
          'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
          'X-Request-Id': { $ref: '#/components/headers/RequestId' },
          'X-Server-Id': { $ref: '#/components/headers/ServerId' },
        },
        content: { 'image/jpeg': { schema: resolver(toStandardSchemaV1(BinaryFileSchema)) } },
      },
      default: ErrorResponse,
    },
    deprecated: true,
  }),
  validator(
    'param',
    toStandardSchemaV1(
      Type.Object({
        area: Type.Union([
          Type.Literal('a'),
          Type.Literal('e'),
          Type.Literal('g'),
          Type.Literal('h'),
          Type.Literal('p'),
          Type.Literal('s'),
          Type.Literal('w'),
        ]),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
