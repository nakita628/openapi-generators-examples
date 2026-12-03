import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const filesRemoteShareHandler = new Hono().get(
  '/files.remote.share',
  sValidator(
    'query',
    z.object({
      token: z.string().exactOptional(),
      file: z.string().exactOptional(),
      external_id: z.string().exactOptional(),
      channels: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
