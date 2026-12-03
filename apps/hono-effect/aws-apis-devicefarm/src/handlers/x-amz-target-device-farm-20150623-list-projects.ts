import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ListProjectsRequestSchema } from '../components'

export const xAmzTargetDeviceFarm20150623ListProjectsHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.ListProjects',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ nextToken: Schema.optionalKey(Schema.String) })),
  ),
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
        'x-amz-target': Schema.Literal('DeviceFarm_20150623.ListProjects'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(ListProjectsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
