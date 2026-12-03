import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getGetglobalnumberinfoHandler = defineHandler({
  query: z.object({ license: z.string(), intlnumber: z.string() }),
  response: z.object({
    Code: z.string().exactOptional(),
    Country: z.string().exactOptional(),
    Credits: z.string().exactOptional(),
    Language2: z.string().exactOptional(),
    Language3: z.string().exactOptional(),
    Mobile: z.string().exactOptional(),
    PrimaryCity: z.string().exactOptional(),
    PrimaryLanguage: z.string().exactOptional(),
    Region: z.string().exactOptional(),
    Wealth: z.string().exactOptional(),
  }),
})
