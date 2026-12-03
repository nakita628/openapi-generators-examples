import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const credentialsHandler = new Hono()
  .get(
    '/credentials/google-sheets/consent-url',
    describeRoute({
      operationId: 'sheets.getConsentUrl',
      responses: {
        '302': {
          description: 'OK',
          headers: {
            location: { schema: { type: 'string' }, required: true },
            'set-cookie': { schema: { type: 'string' }, required: true },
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
      security: [{ Authorization: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          redirectUrl: Schema.optionalKey(Schema.String),
          workspaceId: Schema.String,
          typebotId: Schema.optionalKey(Schema.String),
          blockId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/credentials/google-sheets/callback',
    describeRoute({
      operationId: 'sheets.handleCallback',
      responses: {
        '302': {
          description: 'OK',
          headers: {
            location: { schema: { type: 'string' }, required: true },
            'set-cookie': { schema: { type: 'string' }, required: true },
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
      security: [{ Authorization: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ code: Schema.String, state: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
