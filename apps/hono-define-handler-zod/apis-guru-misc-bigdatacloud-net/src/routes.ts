import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getDataIpGeolocationFullHandler = defineHandler({
  query: z.object({
    ip: z
      .string()
      .meta({ examples: ['193.114.112.122'] })
      .exactOptional(),
    localityLanguage: z
      .string()
      .meta({ examples: ['en'] })
      .exactOptional(),
    key: z
      .string()
      .meta({ examples: ['{{API KEY}}'] })
      .exactOptional(),
  }),
})

export const getDataIpGeolocationWithConfidenceHandler = defineHandler({
  query: z.object({
    ip: z
      .string()
      .meta({ examples: ['193.114.112.122'] })
      .exactOptional(),
    localityLanguage: z
      .string()
      .meta({ examples: ['en'] })
      .exactOptional(),
    key: z
      .string()
      .meta({ examples: ['{{API KEY}}'] })
      .exactOptional(),
  }),
})
