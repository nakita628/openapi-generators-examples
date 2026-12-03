import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const webhooksHandler = new Hono().post(
  '/myWebhook',
  describeRoute({}),
  validator(
    'json',
    z.object({
      type: z.string().exactOptional(),
      int: z.int().gt(0).lt(100).exactOptional(),
      none: z.null().exactOptional(),
      arr: z.array(z.any()).exactOptional(),
      either: z.string().nullable().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
