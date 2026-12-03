import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ListDomainsRequestSchema } from '../components'

export const xAmzTargetRoute53DomainsV20140515ListDomainsHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.ListDomains',
  tbValidator(
    'query',
    Type.Object({ MaxItems: Type.Optional(Type.String()), Marker: Type.Optional(Type.String()) }),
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
      'x-amz-target': Type.Literal('Route53Domains_v20140515.ListDomains'),
    }),
  ),
  tbValidator('json', ListDomainsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
