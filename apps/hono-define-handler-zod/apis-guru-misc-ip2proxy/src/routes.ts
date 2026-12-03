import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getHandler = defineHandler({
  query: z.object({
    package: z.string().exactOptional(),
    ip: z.string(),
    format: z.enum(['json', 'xml']).exactOptional(),
    key: z.string(),
  }),
})
