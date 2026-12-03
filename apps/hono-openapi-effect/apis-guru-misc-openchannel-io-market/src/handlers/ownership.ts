import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { OwnershipSchema, OwnershipPagesSchema } from '../components'

export const ownershipHandler = new Hono()
  .get(
    '/ownership',
    describeRoute({
      description:
        ' - Results are returned for the market provided within the basic authentication credentials ',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        default: {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(OwnershipPagesSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Returns a paginated list of app licenses',
      tags: ['ownership : Find ownership'],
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
  .post(
    '/ownership/install',
    describeRoute({
      description:
        ' - This method is called on behalf of a user - This method requires either a modelId from the app or a custom model - User data and statistics are recorded when this method is called ',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '402': {
          description: 'Payment Required - The App requires a user with pre-set payment details',
        },
        '404': { description: 'Not Found - The App is either restricted or was not found' },
        '409': {
          description:
            'Already Exists - The User already owns this app (or is already participating in a trial)',
        },
        '412': { description: "Payment Failed - The User's payment details are invalid" },
        default: {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(OwnershipSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Aquires an app license for a user (installs app)',
      tags: ['ownership : Find ownership'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String,
          userId: Schema.String,
          modelId: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          customData: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ownership/uninstall/:ownershipId',
    describeRoute({
      description:
        ' - This method is called on behalf of a user - User data and statistics are recorded when this method is called ',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '404': { description: 'Not Found - App is not found' },
        '409': { description: 'App is not owned by this user' },
        default: {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(OwnershipSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Uninstalls a license for a particular user and app (uninstalls app)',
      tags: ['ownership : Find ownership'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ownershipId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          cancelOwnership: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          customData: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ownership/:ownershipId',
    describeRoute({
      description:
        ' - Results are returned for the market provided within the basic authentication credentials ',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        default: {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(OwnershipSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Returns an ownership record',
      tags: ['ownership : Find ownership'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ownershipId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ownership/:ownershipId',
    describeRoute({
      description:
        ' - Results are returned for the market provided within the basic authentication credentials ',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        default: {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(OwnershipSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Updates an ownership record',
      tags: ['ownership : Find ownership'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ownershipId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customData: Schema.optionalKey(Schema.String),
          expires: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ownership/:ownershipId',
    describeRoute({
      description:
        ' - Results are returned for the market provided within the basic authentication credentials ',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '404': { description: 'Not Found - The ownership was not found' },
        default: {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(OwnershipSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Updates ownership fields',
      tags: ['ownership : Find ownership'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ownershipId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customData: Schema.optionalKey(Schema.String),
          expires: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
