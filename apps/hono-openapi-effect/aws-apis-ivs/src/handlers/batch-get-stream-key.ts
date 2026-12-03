import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { BatchGetStreamKeyResponseSchema, StreamKeyArnSchema } from '../components'

export const batchGetStreamKeyHandler = new Hono().post(
  '/BatchGetStreamKey',
  describeRoute({
    operationId: 'BatchGetStreamKey',
    description: 'Performs <a>GetStreamKey</a> on multiple ARNs simultaneously.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(BatchGetStreamKeyResponseSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        arns: Schema.Array(StreamKeyArnSchema)
          .check(Schema.isMinLength(1), Schema.isMaxLength(50))
          .annotate({ description: 'Array of ARNs, one per stream key.' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
