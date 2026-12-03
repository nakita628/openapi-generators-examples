import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ApiKeySecurityScheme = { in: 'query', name: 'api_key', type: 'apiKey' }

export const getApodHandler = defineHandler({
  query: v.partial(
    v.object({
      date: v.string(),
      hd: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(v.any()),
})
