import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { TransactionSchema, TransactionPagesSchema } from '../components'

export const transactionsHandler = new Hono()
  .get(
    '/transactions',
    describeRoute({
      description:
        '- Results are paginated and the default is value is 100 if no limit is provided\n',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(TransactionPagesSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Returns a paginated list of transactions',
      tags: ['transactions : Find payments and refunds '],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          pageNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transactions/:transactionId',
    describeRoute({
      description:
        '- Results are returned for the market provided within the basic authentication credentials\n',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
      },
      summary: 'Returns a transaction',
      tags: ['transactions : Find payments and refunds '],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ transactionId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transactions/:transactionId',
    describeRoute({
      description:
        '- Results are returned for the market provided within the basic authentication credentials\n',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        default: {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(TransactionSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Updates a transaction',
      tags: ['transactions : Find payments and refunds '],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ transactionId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ customData: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/transactions/:transactionId',
    describeRoute({
      description:
        '- Results are returned for the market provided within the basic authentication credentials\n',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
      },
      summary: 'Deleted a transaction',
      tags: ['transactions : Find payments and refunds '],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ transactionId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
