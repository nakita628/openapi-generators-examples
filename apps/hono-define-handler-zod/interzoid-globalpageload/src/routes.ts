import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getGlobalpageloadHandler = defineHandler({
  query: z.object({ license: z.string(), origin: z.string(), url: z.string() }),
  response: z.object({
    Code: z.string().exactOptional(),
    Contents: z.string().exactOptional(),
    Credits: z.string().exactOptional(),
    Origin: z.string().exactOptional(),
    PageResponseStatus: z.string().exactOptional(),
    Seconds: z.string().exactOptional(),
  }),
})
