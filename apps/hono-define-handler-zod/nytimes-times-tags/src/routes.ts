import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ApikeySecurityScheme = { in: 'query', name: 'api-key', type: 'apiKey' }

export const getTimestagsHandler = defineHandler({
  query: z.object({
    query: z.string(),
    filter: z.enum(['Des', 'Geo', 'Org', 'Per']).exactOptional(),
    max: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
  }),
  response: z.array(z.array(z.string())),
})
