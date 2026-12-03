import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const v3Handler = new Hono().post(
  '/v3/generate-upload-url',
  describeRoute({
    operationId: 'fileInput.generateUploadUrlProcedure',
    summary: 'Generate upload URL',
    description: 'Used to upload anything from the client to S3 bucket',
    tags: ['File upload'],
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  presignedUrl: Schema.String,
                  formData: Schema.Record(Schema.String, Schema.String),
                  fileType: Schema.optionalKey(Schema.String),
                  maxFileSize: Schema.optionalKey(Schema.Number),
                  fileUrl: Schema.String,
                }),
              ),
            ),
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
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        sessionId: Schema.String,
        blockId: Schema.String,
        fileName: Schema.String,
        fileType: Schema.optionalKey(Schema.String),
        fileSize: Schema.optionalKey(Schema.Number),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
