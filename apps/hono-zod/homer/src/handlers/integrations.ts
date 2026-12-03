import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const integrationsHandler = new Hono()
  .get('/integrations/grafana/status', (c) => { throw new Error('Not implemented') })
  .get(
    '/integrations/grafana/folders',
    sValidator(
      'query',
      z.object({
        'page[limit]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        'page[cursor]': z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/grafana/dashboards/:uid',
    sValidator('param', z.object({ uid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
