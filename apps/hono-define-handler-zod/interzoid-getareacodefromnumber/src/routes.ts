import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getGetareacodefromnumberHandler = defineHandler({
  query: z.object({ license: z.string(), number: z.string() }),
  response: z.object({
    Abbreviation: z.string().exactOptional(),
    AreaCode: z.string().exactOptional(),
    Code: z.string().exactOptional(),
    Credits: z.string().exactOptional(),
    Locale: z.string().exactOptional(),
    PrimaryCity: z.string().exactOptional(),
  }),
})
