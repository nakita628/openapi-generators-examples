import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteResolverQueryLogConfigRequestSchema } from '../components'

export const xAmzTargetRoute53ResolverDeleteResolverQueryLogConfigHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.DeleteResolverQueryLogConfig',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.DeleteResolverQueryLogConfig'",
    }),
  ),
  sValidator('json', DeleteResolverQueryLogConfigRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
