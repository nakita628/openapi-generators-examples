import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getGetcitystandardHandler = defineHandler({
  query: z.object({ license: z.string(), city: z.string() }),
  response: z.object({
    CityStandard: z.string().exactOptional(),
    Code: z.string().exactOptional(),
    Credits: z.string().exactOptional(),
  }),
})
