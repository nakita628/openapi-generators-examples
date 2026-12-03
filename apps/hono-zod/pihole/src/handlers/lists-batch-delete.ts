import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const listsBatchDeleteHandler = new Hono().post(
  '/lists:batchDelete',
  sValidator(
    'json',
    z
      .array(
        z.object({
          item: z.string().meta({ description: 'group name' }).exactOptional(),
          type: z.enum(['allow', 'block']).meta({ description: 'Type of list' }).exactOptional(),
        }),
      )
      .meta({
        examples: [
          [
            { item: 'https://hosts-file.net/ad_servers.txt', type: 'block' },
            { item: 'https://hosts-file.net/ad_servers2.txt', type: 'block' },
          ],
        ],
      }),
  ),
  (c) => { throw new Error('Not implemented') },
)
