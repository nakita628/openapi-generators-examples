import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { MaintenanceWindowSchema } from '../components'

export const maintenanceWindowsHandler = new Hono()
  .get(
    '/maintenance_windows',
    sValidator(
      'query',
      type({
        'query?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'team_ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'service_ids[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'include[]?': "'teams' | 'services' | 'users'",
        'filter?': "'past' | 'future' | 'ongoing' | 'open' | 'all'",
      }),
    ),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/maintenance_windows',
    sValidator(
      'header',
      type({ accept: 'string', 'content-type': "'application/json'", from: 'string.email' }),
    ),
    sValidator('json', type({ maintenance_window: MaintenanceWindowSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/maintenance_windows/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include[]?': "'teams' | 'services' | 'users'" })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/maintenance_windows/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator('json', type({ maintenance_window: MaintenanceWindowSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/maintenance_windows/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
