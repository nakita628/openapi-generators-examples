import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { UserAccountSchema, UserAccountPagesSchema } from '../components'

export const userAccountsHandler = new Hono()
  .get(
    '/userAccounts',
    describeRoute({
      description:
        '- Results are paginated and the default is value is 1000 if no limit is provided\n',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(UserAccountPagesSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Returns a paginated list of userAccounts',
      tags: ['userAccounts : Find and modify user accounts '],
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
    '/userAccounts/:userAccountId',
    describeRoute({
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '404': { description: 'Not Found - Developer account is not found' },
        default: {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(UserAccountSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Returns a single user account',
      tags: ['userAccounts : Find and modify user accounts '],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userAccountId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userAccounts/:userAccountId',
    describeRoute({
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        default: {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(UserAccountSchema)) } },
          description: 'OK',
        },
      },
      summary: "Updates the user account or adds the user account if it doesn't exist",
      tags: ['userAccounts : Find and modify user accounts '],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userAccountId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          email: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          customData: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/userAccounts/:userAccountId',
    describeRoute({
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        default: { description: 'OK' },
      },
      summary: 'Removes the user account',
      tags: ['userAccounts : Find and modify user accounts '],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userAccountId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/userAccounts/:userAccountId',
    describeRoute({
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '404': { description: 'Not Found - User account is not found' },
        default: {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(UserAccountSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Updates the user account fields',
      tags: ['userAccounts : Find and modify user accounts '],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userAccountId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          email: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          customData: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
