import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getDataIpGeolocationFullHandler = defineHandler({
  query: v.partial(
    v.object({
      ip: v.pipe(v.string(), v.metadata({ examples: ['193.114.112.122'] })),
      localityLanguage: v.pipe(v.string(), v.metadata({ examples: ['en'] })),
      key: v.pipe(v.string(), v.metadata({ examples: ['{{API KEY}}'] })),
    }),
  ),
})

export const getDataIpGeolocationWithConfidenceHandler = defineHandler({
  query: v.partial(
    v.object({
      ip: v.pipe(v.string(), v.metadata({ examples: ['193.114.112.122'] })),
      localityLanguage: v.pipe(v.string(), v.metadata({ examples: ['en'] })),
      key: v.pipe(v.string(), v.metadata({ examples: ['{{API KEY}}'] })),
    }),
  ),
})
