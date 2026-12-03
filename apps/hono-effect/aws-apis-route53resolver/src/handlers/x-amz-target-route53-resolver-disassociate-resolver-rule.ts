import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DisassociateResolverRuleRequestSchema } from '../components'

export const xAmzTargetRoute53ResolverDisassociateResolverRuleHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.DisassociateResolverRule',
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
        'x-amz-target': Schema.Literal('Route53Resolver.DisassociateResolverRule'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(DisassociateResolverRuleRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
