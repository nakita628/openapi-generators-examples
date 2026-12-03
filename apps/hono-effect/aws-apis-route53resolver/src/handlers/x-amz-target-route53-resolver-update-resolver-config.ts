import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { UpdateResolverConfigRequestSchema } from '../components'

export const xAmzTargetRoute53ResolverUpdateResolverConfigHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.UpdateResolverConfig',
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
        'x-amz-target': Schema.Literal('Route53Resolver.UpdateResolverConfig'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(UpdateResolverConfigRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
