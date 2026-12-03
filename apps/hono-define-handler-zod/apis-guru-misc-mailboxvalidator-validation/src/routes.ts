import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getV1ValidationSingleHandler = defineHandler({
  query: z.object({
    format: z.enum(['json', 'xml']).exactOptional(),
    email: z.string(),
    key: z.string(),
  }),
})
