import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const campaignsHandler = new Hono()
  .get(
    '/campaigns/data_series',
    sValidator(
      'query',
      z.object({
        campaign_id: z
          .string()
          .meta({ examples: ['{{campaign_identifier}}'] })
          .exactOptional(),
        length: z
          .string()
          .meta({ examples: ['7'] })
          .exactOptional(),
        ending_at: z
          .string()
          .meta({ examples: ['2020-06-28T23:59:59-5:00'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/campaigns/details',
    sValidator(
      'query',
      z.object({
        campaign_id: z
          .string()
          .meta({ examples: ['{{campaign_identifier}}'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/campaigns/list',
    sValidator(
      'query',
      z.object({
        page: z
          .string()
          .meta({ examples: ['0'] })
          .exactOptional(),
        include_archived: z
          .string()
          .meta({ examples: ['false'] })
          .exactOptional(),
        sort_direction: z
          .string()
          .meta({ examples: ['desc'] })
          .exactOptional(),
        'last_edit.time[gt]': z
          .string()
          .meta({ examples: ['2020-06-28T23:59:59-5:00'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
