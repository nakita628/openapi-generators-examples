import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const subscriptionHandler = new Hono()
  .get(
    '/subscription/status/get',
    sValidator(
      'query',
      z.object({
        subscription_group_id: z
          .string()
          .meta({ examples: ['{{subscription_group_id}}'] })
          .exactOptional(),
        external_id: z
          .string()
          .meta({ examples: ['{{external_identifier}}'] })
          .exactOptional(),
        phone: z
          .string()
          .meta({ examples: ['+11112223333'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscription/user/status',
    sValidator(
      'query',
      z.object({
        external_id: z
          .string()
          .meta({ examples: ['{{external_id}}'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['100'] })
          .exactOptional(),
        offset: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
        phone: z
          .string()
          .meta({ examples: ['+11112223333'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
