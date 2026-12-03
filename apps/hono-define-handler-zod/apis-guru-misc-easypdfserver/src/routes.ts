import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const postMakePdfHandler = defineHandler({
  json: z.object({
    html: z.string().exactOptional(),
    key: z.string(),
    url: z.string().exactOptional(),
  }),
})
