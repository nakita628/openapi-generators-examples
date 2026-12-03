import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const integrationsHandler = new Hono()
  .get('/integrations/grafana/status', (c) => { throw new Error('Not implemented') })
  .get(
    '/integrations/grafana/folders',
    sValidator(
      'query',
      type({
        'page[limit]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'page[cursor]?': 'string',
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/grafana/dashboards/:uid',
    sValidator('param', type({ uid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
