import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { QueryRequestSchema } from '../components'

export const xAmzTargetTimestream20181101QueryHandler = new Hono().post(
  '/#X-Amz-Target=Timestream_20181101.Query',
  sValidator(
    'query',
    z.object({ MaxRows: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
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
      'x-amz-target': z.literal('Timestream_20181101.Query'),
    }),
  ),
  sValidator('json', QueryRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
