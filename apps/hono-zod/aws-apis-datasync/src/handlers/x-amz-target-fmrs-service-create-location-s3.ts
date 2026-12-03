import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateLocationS3RequestSchema } from '../components'

export const xAmzTargetFmrsServiceCreateLocationS3Handler = new Hono().post(
  '/#X-Amz-Target=FmrsService.CreateLocationS3',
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
      'x-amz-target': z.literal('FmrsService.CreateLocationS3'),
    }),
  ),
  sValidator('json', CreateLocationS3RequestSchema),
  (c) => { throw new Error('Not implemented') },
)
