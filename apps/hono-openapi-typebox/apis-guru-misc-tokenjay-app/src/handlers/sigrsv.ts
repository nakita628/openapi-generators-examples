import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AgeUsdExchangeInfoSchema, ErgoPayResponseSchema, TokenPriceSchema } from '../components'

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

export const sigrsvHandler = new Hono()
  .get(
    '/sigrsv/exchange/',
    describeRoute({
      operationId: 'doSigmaRsvExchange',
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
      summary: 'Builds ErgoPayRequest for SigRSV exchange',
      tags: ['ageUsd'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          amount: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          address: Type.String(),
          checkRate: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          executionFee: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sigrsv/exchange/:amount/info',
    describeRoute({
      operationId: 'calcSigmaRsvExchange',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(AgeUsdExchangeInfoSchema)) } },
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
      summary: 'Calculates SigRSV exchange',
      tags: ['ageUsd'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          amount: Codec(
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
  .get(
    '/sigrsv/price',
    describeRoute({
      operationId: 'getSigmaRsvPrice',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(TokenPriceSchema)) } },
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
      summary: 'Lists price and available volume for SigmaRSV',
      tags: ['ageUsd'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
