import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ChannelSchema } from '../components'

export const channelsHandler = new Hono().post(
  '/channels/stop',
  sValidator(
    'query',
    z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
  ),
  sValidator('json', ChannelSchema),
  (c) => { throw new Error('Not implemented') },
)
