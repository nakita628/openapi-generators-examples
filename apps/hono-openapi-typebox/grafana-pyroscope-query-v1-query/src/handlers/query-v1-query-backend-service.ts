import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ConnectProtocolVersionSchema,
  ConnectErrorSchema,
  QueryV1InvokeRequestSchema,
  QueryV1InvokeResponseSchema,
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

export const queryV1QueryBackendServiceHandler = new Hono().post(
  '/query.v1.QueryBackendService/Invoke',
  describeRoute({
    tags: ['query.v1.QueryBackendService'],
    summary: 'Invoke',
    operationId: 'query.v1.QueryBackendService.Invoke',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(QueryV1InvokeResponseSchema)) },
        },
      },
      default: {
        description: 'Error',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ConnectErrorSchema)) },
        },
      },
    },
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'connect-protocol-version': ConnectProtocolVersionSchema,
        'connect-timeout-ms': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(QueryV1InvokeRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
