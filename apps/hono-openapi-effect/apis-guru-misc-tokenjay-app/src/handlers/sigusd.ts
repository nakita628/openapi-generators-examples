import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { AgeUsdExchangeInfoSchema, ErgoPayResponseSchema, TokenPriceSchema } from '../components'

export const sigusdHandler = new Hono()
  .get(
    '/sigusd/exchange/',
    describeRoute({
      operationId: 'doSigmaUsdExchange',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErgoPayResponseSchema)) },
          },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Bad Request',
        },
        '401': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Not Found',
        },
        '409': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Conflict',
        },
      },
      summary: 'Builds ErgoPayRequest for SigUSD exchange',
      tags: ['ageUsd'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          amount: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          address: Schema.String,
          checkRate: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          executionFee: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sigusd/exchange/:amount/info',
    describeRoute({
      operationId: 'calcSigmaUsdExchange',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(AgeUsdExchangeInfoSchema)) },
          },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Bad Request',
        },
        '401': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Not Found',
        },
        '409': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Conflict',
        },
      },
      summary: 'Calculates SigUSD exchange',
      tags: ['ageUsd'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          amount: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sigusd/price',
    describeRoute({
      operationId: 'getSigmaUsdPrice',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(TokenPriceSchema)) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Bad Request',
        },
        '401': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Not Found',
        },
        '409': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Conflict',
        },
      },
      summary: 'Lists price and available volume for SigmaUSD',
      tags: ['ageUsd'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
