import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateSnapshotSchema } from '../components'

export const snapshotsHandler = new Hono()
  .get(
    '/snapshots',
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1 & number <= 200'),
        'name?': 'string',
        'sort?': "'name' | 'state' | 'lastUsedAt' | 'createdAt'",
        'order?': "'asc' | 'desc'",
      }),
    ),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/snapshots',
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    sValidator('json', CreateSnapshotSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snapshots/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/snapshots/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snapshots/:id/build-logs',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'follow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snapshots/:id/build-logs-url',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/snapshots/:id/activate',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/snapshots/:id/deactivate',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
