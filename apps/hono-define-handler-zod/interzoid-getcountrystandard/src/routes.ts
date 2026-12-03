import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getGetcountrystandardHandler = defineHandler({
  query: z.object({ license: z.string(), country: z.string() }),
  response: z.object({
    Code: z.string().exactOptional(),
    CountryStandard: z.string().exactOptional(),
    Credits: z.string().exactOptional(),
  }),
})
