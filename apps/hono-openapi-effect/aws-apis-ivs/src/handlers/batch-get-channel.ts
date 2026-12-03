import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { BatchGetChannelResponseSchema, ChannelArnSchema } from '../components'

export const batchGetChannelHandler = new Hono().post(
  '/BatchGetChannel',
  describeRoute({
    operationId: 'BatchGetChannel',
    description: 'Performs <a>GetChannel</a> on multiple ARNs simultaneously.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(BatchGetChannelResponseSchema)),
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
        arns: Schema.Array(ChannelArnSchema)
          .check(Schema.isMinLength(1), Schema.isMaxLength(50))
          .annotate({ description: 'Array of ARNs, one per channel.' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
