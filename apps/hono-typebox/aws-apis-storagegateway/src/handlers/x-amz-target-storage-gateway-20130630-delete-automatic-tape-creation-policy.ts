import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DeleteAutomaticTapeCreationPolicyInputSchema } from '../components'

export const xAmzTargetStorageGateway20130630DeleteAutomaticTapeCreationPolicyHandler =
  new Hono().post(
    '/#X-Amz-Target=StorageGateway_20130630.DeleteAutomaticTapeCreationPolicy',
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
        'x-amz-target': Type.Literal('StorageGateway_20130630.DeleteAutomaticTapeCreationPolicy'),
      }),
    ),
    tbValidator('json', DeleteAutomaticTapeCreationPolicyInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
