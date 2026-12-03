import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getAddressHandler = defineHandler({
  param: z.object({ address: z.string() }),
  response: z.object({
    description: z.string().exactOptional(),
    trap: z.boolean().exactOptional(),
  }),
})
