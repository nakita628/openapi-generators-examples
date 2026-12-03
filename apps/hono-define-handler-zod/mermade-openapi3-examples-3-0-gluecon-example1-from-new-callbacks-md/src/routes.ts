import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const postSubscribeHandler = defineHandler({
  json: z.object({ url: z.url().exactOptional() }),
})
