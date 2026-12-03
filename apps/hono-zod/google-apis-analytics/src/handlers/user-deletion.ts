import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { UserDeletionRequestSchema } from '../components'

export const userDeletionHandler = new Hono().post(
  '/userDeletion/userDeletionRequests:upsert',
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
    }),
  ),
  sValidator('json', UserDeletionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
