import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CreateAgentRequestSchema } from '../components'

export const xAmzTargetFmrsServiceCreateAgentHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.CreateAgent',
  sValidator(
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
        'x-amz-target': Schema.Literal('FmrsService.CreateAgent'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(CreateAgentRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
