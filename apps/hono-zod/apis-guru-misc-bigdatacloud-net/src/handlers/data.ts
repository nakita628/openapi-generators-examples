import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const dataHandler = new Hono()
  .get(
    '/data/ip-geolocation-full',
    sValidator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data/ip-geolocation-with-confidence',
    sValidator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
