import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getApiGetProfileHandler = defineHandler({
  query: z.object({
    id: z
      .string()
      .meta({ examples: ['{{your-member-id}}'] })
      .exactOptional(),
    service: z
      .string()
      .meta({ examples: ['{{service-identifier}}'] })
      .exactOptional(),
  }),
})

export const getApiRequestTokenHandler = defineHandler({
  query: z.object({
    id: z
      .string()
      .meta({ examples: ['{{your-member-id}}'] })
      .exactOptional(),
    service: z
      .string()
      .meta({ examples: ['{{service-identifier}}'] })
      .exactOptional(),
  }),
})
