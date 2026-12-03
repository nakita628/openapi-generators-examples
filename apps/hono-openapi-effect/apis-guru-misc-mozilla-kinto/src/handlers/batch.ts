import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const batchHandler = new Hono().post(
  '/batch',
  describeRoute({
    operationId: 'batch',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  responses: Schema.Array(
                    Schema.Struct({
                      body: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
                      headers: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
                      path: Schema.String,
                      status: Schema.Number.check(Schema.isInt()),
                    }),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'Return a list of operation responses.',
      },
      '400': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  code: Schema.Number.check(Schema.isInt()),
                  details: Schema.optionalKey(Schema.Unknown),
                  errno: Schema.Number.check(Schema.isInt()),
                  error: Schema.String,
                  info: Schema.optionalKey(Schema.String),
                  message: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
          },
        },
        description: 'The request was badly formatted.',
      },
      default: {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  code: Schema.Number.check(Schema.isInt()),
                  details: Schema.optionalKey(Schema.Unknown),
                  errno: Schema.Number.check(Schema.isInt()),
                  error: Schema.String,
                  info: Schema.optionalKey(Schema.String),
                  message: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
          },
        },
        description: 'an unknown error occurred.',
      },
    },
    security: [],
    tags: ['Batch'],
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        defaults: Schema.optionalKey(
          Schema.Struct({
            body: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
            headers: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
            method: Schema.optionalKey(
              Schema.Literals(['GET', 'HEAD', 'DELETE', 'TRACE', 'POST', 'PUT', 'PATCH']),
            ),
            path: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^\//))),
          }),
        ),
        requests: Schema.Array(
          Schema.Struct({
            body: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
            headers: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
            method: Schema.optionalKey(
              Schema.Literals(['GET', 'HEAD', 'DELETE', 'TRACE', 'POST', 'PUT', 'PATCH']),
            ),
            path: Schema.String.check(Schema.isPattern(/^\//)),
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
