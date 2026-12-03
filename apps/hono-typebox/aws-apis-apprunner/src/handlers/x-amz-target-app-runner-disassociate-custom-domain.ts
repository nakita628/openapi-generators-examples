import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DisassociateCustomDomainRequestSchema } from '../components'

export const xAmzTargetAppRunnerDisassociateCustomDomainHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.DisassociateCustomDomain',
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
      'x-amz-target': Type.Literal('AppRunner.DisassociateCustomDomain'),
    }),
  ),
  tbValidator('json', DisassociateCustomDomainRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
