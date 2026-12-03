import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { EnableDomainTransferLockRequestSchema } from '../components'

export const xAmzTargetRoute53DomainsV20140515EnableDomainTransferLockHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.EnableDomainTransferLock',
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
      'x-amz-target': Type.Literal('Route53Domains_v20140515.EnableDomainTransferLock'),
    }),
  ),
  tbValidator('json', EnableDomainTransferLockRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
