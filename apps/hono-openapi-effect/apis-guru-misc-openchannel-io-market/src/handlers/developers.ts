import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { DeveloperSchema, DeveloperPagesSchema } from '../components'

export const developersHandler = new Hono()
  .get(
    '/developers',
    describeRoute({
      description:
        '- Results are paginated and the default is value is 100 if no limit is provided\n',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        default: {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(DeveloperPagesSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Returns a paginated list of developers',
      tags: ['developers : Find and modify developers'],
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
    '/developers/:developerId',
    describeRoute({
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '404': { description: 'Not Found - Developer is not found' },
        default: {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(DeveloperSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Returns a single developer',
      tags: ['developers : Find and modify developers'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ developerId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/developers/:developerId',
    describeRoute({
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        default: {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(DeveloperSchema)) } },
          description: 'OK',
        },
      },
      summary: "Updates the developer record or adds the developer if it doesn't exist",
      tags: ['developers : Find and modify developers'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ developerId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          customData: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/developers/:developerId',
    describeRoute({
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '404': { description: 'Not Found - Developer is not found' },
        default: { description: 'OK' },
      },
      summary: 'Removes a single developer',
      tags: ['developers : Find and modify developers'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ developerId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/developers/:developerId',
    describeRoute({
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '404': { description: 'Not Found - The developer is not found' },
        default: {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(DeveloperSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Updates the developer fields',
      tags: ['developers : Find and modify developers'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ developerId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          customData: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
