import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { GetPermissionPolicyRequestSchema } from '../components'

export const xAmzTargetAwswafRegional20161128GetPermissionPolicyHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.GetPermissionPolicy',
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
      'x-amz-target': Type.Literal('AWSWAF_Regional_20161128.GetPermissionPolicy'),
    }),
  ),
  tbValidator('json', GetPermissionPolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
