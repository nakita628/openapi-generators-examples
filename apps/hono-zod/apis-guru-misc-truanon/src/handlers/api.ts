import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apiHandler = new Hono()
  .get(
    '/api/get_profile',
    sValidator(
      'query',
      z.object({
        id: z
          .string()
          .meta({ examples: ['{{your-member-id}}'] })
          .exactOptional(),
        service: z
          .string()
          .meta({ examples: ['{{service-identifier}}'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/request_token',
    sValidator(
      'query',
      z.object({
        id: z
          .string()
          .meta({ examples: ['{{your-member-id}}'] })
          .exactOptional(),
        service: z
          .string()
          .meta({ examples: ['{{service-identifier}}'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
