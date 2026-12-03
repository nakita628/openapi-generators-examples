import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getApiV1SuggestHandler = defineHandler({
  query: v.object({ term: v.string() }),
  response: v.pipe(
    v.partial(v.object({ '': v.array(v.string()) })),
    v.metadata({ examples: [['mynewdomain.at', 'newdomain.at']] }),
  ),
})
