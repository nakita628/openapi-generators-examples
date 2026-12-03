import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DisassociateResolverQueryLogConfigRequestSchema } from '../components'

export const xAmzTargetRoute53ResolverDisassociateResolverQueryLogConfigHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.DisassociateResolverQueryLogConfig',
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
      'x-amz-target': "'Route53Resolver.DisassociateResolverQueryLogConfig'",
    }),
  ),
  sValidator('json', DisassociateResolverQueryLogConfigRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
