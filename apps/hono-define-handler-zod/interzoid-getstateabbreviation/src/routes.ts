import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getGetstateabbreviationHandler = defineHandler({
  query: z.object({ license: z.string(), state: z.string() }),
  response: z.object({
    Abbreviation: z.string().exactOptional(),
    Code: z.string().exactOptional(),
    Credits: z.string().exactOptional(),
    State: z.string().exactOptional(),
  }),
})
