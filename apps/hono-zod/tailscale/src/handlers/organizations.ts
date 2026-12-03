import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateOrganizationTailnetRequestSchema } from '../components'

export const organizationsHandler = new Hono()
  .get(
    '/organizations/:organization/tailnets',
    sValidator('param', z.object({ organization: z.string().meta({ examples: ['-'] }) })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization/tailnets',
    sValidator('param', z.object({ organization: z.string().meta({ examples: ['-'] }) })),
    sValidator('json', CreateOrganizationTailnetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
