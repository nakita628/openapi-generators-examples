import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CSIVolumeCreateRequestSchema, CSIVolumeRegisterRequestSchema } from '../components'

export const volumeHandler = new Hono()
  .get(
    '/volume/csi/:volumeId',
    sValidator('param', type({ volumeId: 'string' })),
    sValidator(
      'query',
      type({
        'region?': 'string',
        'namespace?': 'string',
        'wait?': 'string',
        'stale?': 'string',
        'prefix?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'index?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'x-nomad-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/volume/csi/:volumeId',
    sValidator('param', type({ volumeId: 'string' })),
    sValidator(
      'query',
      type({ 'region?': 'string', 'namespace?': 'string', 'idempotency_token?': 'string' }),
    ),
    sValidator('header', type({ 'x-nomad-token?': 'string' })),
    sValidator('json', CSIVolumeRegisterRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/volume/csi/:volumeId',
    sValidator('param', type({ volumeId: 'string' })),
    sValidator(
      'query',
      type({
        'region?': 'string',
        'namespace?': 'string',
        'idempotency_token?': 'string',
        'force?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-nomad-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/volume/csi/:volumeId/:action',
    sValidator('param', type({ volumeId: 'string', action: 'string' })),
    sValidator(
      'query',
      type({ 'region?': 'string', 'namespace?': 'string', 'idempotency_token?': 'string' }),
    ),
    sValidator('header', type({ 'x-nomad-token?': 'string' })),
    sValidator('json', CSIVolumeCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/volume/csi/:volumeId/:action',
    sValidator('param', type({ volumeId: 'string', action: 'string' })),
    sValidator(
      'query',
      type({
        'region?': 'string',
        'namespace?': 'string',
        'idempotency_token?': 'string',
        'node?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-nomad-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
