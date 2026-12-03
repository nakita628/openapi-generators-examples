import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { UpdateProfileRequestSchema } from '../components'

export const xAmzTargetTransferServiceUpdateProfileHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.UpdateProfile',
  sValidator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('TransferService.UpdateProfile'),
    }),
  ),
  sValidator('json', UpdateProfileRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
