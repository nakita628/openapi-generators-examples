import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { AccountTypeSchema } from '../components'

export const accountTypesHandler = new Hono()
  .get(
    '/account_types',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    accounttypes: Schema.Array(AccountTypeSchema),
                    total: Schema.optionalKey(
                      Schema.Number.annotate({ description: 'total number of results' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'accounttypes',
        },
      },
      summary: 'Get account types',
      tags: ['Banks'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account_types/:id_account_type',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AccountTypeSchema)) },
          },
          description: 'Successful GET on AccountType resource',
        },
      },
      summary: 'Get an account type',
      tags: ['Banks'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_account_type: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
