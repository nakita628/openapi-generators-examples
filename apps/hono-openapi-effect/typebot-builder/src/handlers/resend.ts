import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const resendHandler = new Hono().post(
  '/resend/webhook',
  describeRoute({
    operationId: 'email.resendWebhook',
    summary: 'Handle Resend webhook',
    tags: ['Email'],
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.String }))),
          },
        },
      },
      '400': {
        description: '400',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Union([
                  Schema.Struct({
                    defined: Schema.Literal(true),
                    code: Schema.Literal('BAD_REQUEST'),
                    status: Schema.Literal(400),
                    message: Schema.String.pipe(
                      Schema.withDecodingDefault(Effect.succeed('Bad Request')),
                    ),
                    data: Schema.optionalKey(Schema.Unknown),
                  }),
                  Schema.Struct({
                    defined: Schema.Literal(false),
                    code: Schema.String,
                    status: Schema.Number,
                    message: Schema.String,
                    data: Schema.optionalKey(Schema.Unknown),
                  }),
                ]),
              ),
            ),
          },
        },
      },
      '401': {
        description: '401',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Union([
                  Schema.Struct({
                    defined: Schema.Literal(true),
                    code: Schema.Literal('UNAUTHORIZED'),
                    status: Schema.Literal(401),
                    message: Schema.String.pipe(
                      Schema.withDecodingDefault(Effect.succeed('Unauthorized')),
                    ),
                    data: Schema.optionalKey(Schema.Unknown),
                  }),
                  Schema.Struct({
                    defined: Schema.Literal(false),
                    code: Schema.String,
                    status: Schema.Number,
                    message: Schema.String,
                    data: Schema.optionalKey(Schema.Unknown),
                  }),
                ]),
              ),
            ),
          },
        },
      },
      '403': {
        description: '403',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Union([
                  Schema.Struct({
                    defined: Schema.Literal(true),
                    code: Schema.Literal('FORBIDDEN'),
                    status: Schema.Literal(403),
                    message: Schema.String.pipe(
                      Schema.withDecodingDefault(Effect.succeed('Forbidden')),
                    ),
                    data: Schema.optionalKey(Schema.Unknown),
                  }),
                  Schema.Struct({
                    defined: Schema.Literal(false),
                    code: Schema.String,
                    status: Schema.Number,
                    message: Schema.String,
                    data: Schema.optionalKey(Schema.Unknown),
                  }),
                ]),
              ),
            ),
          },
        },
      },
      '404': {
        description: '404',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Union([
                  Schema.Struct({
                    defined: Schema.Literal(true),
                    code: Schema.Literal('NOT_FOUND'),
                    status: Schema.Literal(404),
                    message: Schema.String.pipe(
                      Schema.withDecodingDefault(Effect.succeed('Not Found')),
                    ),
                    data: Schema.optionalKey(Schema.Unknown),
                  }),
                  Schema.Struct({
                    defined: Schema.Literal(false),
                    code: Schema.String,
                    status: Schema.Number,
                    message: Schema.String,
                    data: Schema.optionalKey(Schema.Unknown),
                  }),
                ]),
              ),
            ),
          },
        },
      },
      '500': {
        description: '500',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Union([
                  Schema.Struct({
                    defined: Schema.Literal(true),
                    code: Schema.Literal('INTERNAL_SERVER_ERROR'),
                    status: Schema.Literal(500),
                    message: Schema.String.pipe(
                      Schema.withDecodingDefault(Effect.succeed('Internal Server Error')),
                    ),
                    data: Schema.optionalKey(Schema.Unknown),
                  }),
                  Schema.Struct({
                    defined: Schema.Literal(false),
                    code: Schema.String,
                    status: Schema.Number,
                    message: Schema.String,
                    data: Schema.optionalKey(Schema.Unknown),
                  }),
                ]),
              ),
            ),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'svix-id': Schema.String,
        'svix-timestamp': Schema.String,
        'svix-signature': Schema.String,
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(Schema.String)),
  (c) => { throw new Error('Not implemented') },
)
