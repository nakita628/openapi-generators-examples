import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { IsMemberInGroupsRequestSchema } from '../components'

export const xAmzTargetAwsIdentityStoreIsMemberInGroupsHandler = new Hono().post(
  '/#X-Amz-Target=AWSIdentityStore.IsMemberInGroups',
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
      'x-amz-target': Type.Literal('AWSIdentityStore.IsMemberInGroups'),
    }),
  ),
  tbValidator('json', IsMemberInGroupsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
