import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ApiKeySecurityScheme = { in: 'query', name: 'token', type: 'apiKey' }

export const getSearchHandler = defineHandler({
  query: z.object({ q: z.string() }),
  response: z.object({
    company_name: z.string().exactOptional(),
    environment_score: z.number().exactOptional(),
    governance_score: z.number().exactOptional(),
    last_processing_date: z.iso.date().exactOptional(),
    social_score: z.number().exactOptional(),
    total: z.number().exactOptional(),
  }),
})
