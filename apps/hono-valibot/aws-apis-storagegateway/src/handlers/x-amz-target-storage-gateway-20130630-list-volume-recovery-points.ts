import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ListVolumeRecoveryPointsInputSchema } from '../components'

export const xAmzTargetStorageGateway20130630ListVolumeRecoveryPointsHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.ListVolumeRecoveryPoints',
  sValidator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('StorageGateway_20130630.ListVolumeRecoveryPoints'),
    }),
  ),
  sValidator('json', ListVolumeRecoveryPointsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
