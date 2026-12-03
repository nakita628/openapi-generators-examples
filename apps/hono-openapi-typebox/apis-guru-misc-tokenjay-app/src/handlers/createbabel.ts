import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErgoPayResponseSchema } from '../components'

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

export const createbabelHandler = new Hono().get(
  '/createbabel/:address',
  describeRoute({
    operationId: 'ergoPayCreateBabelBox',
    responses: {
      '200': {
        content: { '*/*': { schema: resolver(toStandardSchemaV1(ErgoPayResponseSchema)) } },
        description: 'OK',
      },
      '400': {
        content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        description: 'Bad Request',
      },
      '401': {
        content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        description: 'Unauthorized',
      },
      '404': {
        content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        description: 'Not Found',
      },
      '409': {
        content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        description: 'Conflict',
      },
    },
    tags: ['babel-fee-new-offer-controller'],
  }),
  validator('param', toStandardSchemaV1(Type.Object({ address: Type.String() }))),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        tokenId: Type.String(),
        ergAmount: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        tokenAmount: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
