import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getApiGetProfileHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['{{your-member-id}}'] })),
      service: v.pipe(v.string(), v.metadata({ examples: ['{{service-identifier}}'] })),
    }),
  ),
})

export const getApiRequestTokenHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['{{your-member-id}}'] })),
      service: v.pipe(v.string(), v.metadata({ examples: ['{{service-identifier}}'] })),
    }),
  ),
})
