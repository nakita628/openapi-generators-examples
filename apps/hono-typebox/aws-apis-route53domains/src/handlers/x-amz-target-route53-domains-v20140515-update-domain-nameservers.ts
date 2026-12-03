import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { UpdateDomainNameserversRequestSchema } from '../components'

export const xAmzTargetRoute53DomainsV20140515UpdateDomainNameserversHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.UpdateDomainNameservers',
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
      'x-amz-target': Type.Literal('Route53Domains_v20140515.UpdateDomainNameservers'),
    }),
  ),
  tbValidator('json', UpdateDomainNameserversRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
