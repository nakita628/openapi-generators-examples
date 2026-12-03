import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const activitiesHandler = new Hono().get(
  '/activities',
  sValidator(
    'query',
    z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      'drive.ancestorId': z.string().exactOptional(),
      'drive.fileId': z.string().exactOptional(),
      groupingStrategy: z.enum(['driveUi', 'none']).exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
      source: z.string().exactOptional(),
      userId: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
