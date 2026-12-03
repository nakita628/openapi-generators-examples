import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PosCustomBatchRequestSchema } from '../components'

export const posHandler = new Hono().post(
  '/pos/batch',
  sValidator(
    'query',
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      dryRun: z.stringbool().exactOptional(),
    }),
  ),
  sValidator('json', PosCustomBatchRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
