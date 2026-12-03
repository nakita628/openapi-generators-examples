import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetResolverConfigRequestSchema } from '../components'

export const xAmzTargetRoute53ResolverGetResolverConfigHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.GetResolverConfig',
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
      'x-amz-target': "'Route53Resolver.GetResolverConfig'",
    }),
  ),
  sValidator('json', GetResolverConfigRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
