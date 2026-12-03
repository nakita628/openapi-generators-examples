import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getApiV1SuggestHandler = defineHandler({
  query: z.object({ term: z.string() }),
  response: z
    .object({ '': z.array(z.string()).exactOptional() })
    .meta({ examples: [['mynewdomain.at', 'newdomain.at']] }),
})
