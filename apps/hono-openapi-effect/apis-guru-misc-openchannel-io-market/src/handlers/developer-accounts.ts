import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { DeveloperAccountSchema, DeveloperAccountPagesSchema } from '../components'

export const developerAccountsHandler = new Hono()
  .get(
    '/developerAccounts',
    describeRoute({
      description:
        '- Results are paginated and the default is value is 1000 if no limit is provided\n',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(DeveloperAccountPagesSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Returns a paginated list of developerAccounts',
      tags: ['developerAccounts : Find and modify developer accounts'],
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
    '/developerAccounts/:developerAccountId',
    describeRoute({
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '404': { description: 'Not Found - Developer account is not found' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(DeveloperAccountSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Returns a single developer account',
      tags: ['developerAccounts : Find and modify developer accounts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ developerAccountId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/developerAccounts/:developerAccountId',
    describeRoute({
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(DeveloperAccountSchema)) },
          },
          description: 'OK',
        },
      },
      summary: "Updates the developer account or adds the developer account if it doesn't exist",
      tags: ['developerAccounts : Find and modify developer accounts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ developerAccountId: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          developerId: Schema.String,
          email: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          customData: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/developerAccounts/:developerAccountId',
    describeRoute({
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        default: { description: 'OK' },
      },
      summary: 'Removes the developer account',
      tags: ['developerAccounts : Find and modify developer accounts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ developerAccountId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/developerAccounts/:developerAccountId',
    describeRoute({
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '404': { description: 'Not Found - The developer is not found' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(DeveloperAccountSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Updates the developer account fields',
      tags: ['developerAccounts : Find and modify developer accounts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ developerAccountId: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          developerId: Schema.String,
          email: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          customData: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
