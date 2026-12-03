import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ListFirewallDomainsRequestSchema } from '../components'

export const xAmzTargetRoute53ResolverListFirewallDomainsHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.ListFirewallDomains',
  tbValidator(
    'query',
    Type.Object({
      MaxResults: Type.Optional(Type.String()),
      NextToken: Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
      'x-amz-target': Type.Literal('Route53Resolver.ListFirewallDomains'),
    }),
  ),
  tbValidator('json', ListFirewallDomainsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
