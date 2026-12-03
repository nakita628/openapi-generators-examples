import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorResponse } from '../components'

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

export const radioHandler = new Hono()
  .get(
    '/radio',
    describeRoute({
      description: 'Returns a collection of transmitters',
      externalDocs: { url: 'https://www.w3.org/TR/speech-synthesis/' },
      operationId: 'transmitters',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: { 'application/ld+json': { schema: {} } },
        },
        default: ErrorResponse,
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ cursor: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/radio/:callSign',
    describeRoute({
      description: 'Returns a single transmitter',
      externalDocs: { url: 'https://www.w3.org/TR/speech-synthesis/' },
      operationId: 'transmitter',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: { 'application/ld+json': { schema: {} } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ callSign: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/radio/:callSign/broadcast',
    describeRoute({
      description: 'Returns NOAA Weather Radio broadcast script for a transmitter',
      externalDocs: { url: 'https://www.w3.org/TR/speech-synthesis/' },
      operationId: 'area_radio',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: { 'application/ssml+xml': { schema: {} } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ callSign: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
