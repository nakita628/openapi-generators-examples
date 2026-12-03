import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const specsHandler = new Hono()
  .get(
    '/specs/:provider/:api.json',
    sValidator(
      'param',
      z.object({
        provider: z
          .string()
          .min(1)
          .max(255)
          .meta({ examples: ['apis.guru'] }),
        api: z
          .string()
          .min(1)
          .max(255)
          .meta({ examples: ['2.1.0'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/specs/:provider/:service/:api.json',
    sValidator(
      'param',
      z.object({
        provider: z
          .string()
          .min(1)
          .max(255)
          .meta({ examples: ['apis.guru'] }),
        service: z
          .string()
          .min(1)
          .max(255)
          .meta({ examples: ['graph'] }),
        api: z
          .string()
          .min(1)
          .max(255)
          .meta({ examples: ['2.1.0'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
