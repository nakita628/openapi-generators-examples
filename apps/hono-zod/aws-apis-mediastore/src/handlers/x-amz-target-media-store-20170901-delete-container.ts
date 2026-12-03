import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DeleteContainerInputSchema } from '../components'

export const xAmzTargetMediaStore20170901DeleteContainerHandler = new Hono().post(
  '/#X-Amz-Target=MediaStore_20170901.DeleteContainer',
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
      'x-amz-target': z.literal('MediaStore_20170901.DeleteContainer'),
    }),
  ),
  sValidator('json', DeleteContainerInputSchema),
  (c) => { throw new Error('Not implemented') },
)
