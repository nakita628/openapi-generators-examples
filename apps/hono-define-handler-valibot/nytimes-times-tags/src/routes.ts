import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ApikeySecurityScheme = { in: 'query', name: 'api-key', type: 'apiKey' }

export const getTimestagsHandler = defineHandler({
  query: v.object({
    query: v.string(),
    filter: v.optional(v.picklist(['Des', 'Geo', 'Org', 'Per'])),
    max: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
  }),
  response: v.array(v.array(v.string())),
})
