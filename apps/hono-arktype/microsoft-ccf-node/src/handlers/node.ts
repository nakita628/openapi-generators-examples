import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { IdentityTypeSchema, TransactionIdSchema, StringSchema } from '../components'

export const nodeHandler = new Hono()
  .get('/node/api', (c) => { throw new Error('Not implemented') })
  .get('/node/attestations', (c) => { throw new Error('Not implemented') })
  .get('/node/attestations/self', (c) => { throw new Error('Not implemented') })
  .get('/node/backup', (c) => { throw new Error('Not implemented') })
  .get(
    '/node/commit',
    sValidator(
      'query',
      type({
        'view_history?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'view_history_since?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 18446744073709552000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/node/config', (c) => { throw new Error('Not implemented') })
  .get('/node/consensus', (c) => { throw new Error('Not implemented') })
  .get('/node/historical_cache', (c) => { throw new Error('Not implemented') })
  .get('/node/index/strategies', (c) => { throw new Error('Not implemented') })
  .get('/node/js_metrics', (c) => { throw new Error('Not implemented') })
  .get('/node/jwt_keys/refresh/metrics', (c) => { throw new Error('Not implemented') })
  .get(
    '/node/ledger_chunk',
    sValidator(
      'query',
      type({
        since: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 18446744073709552000'),
        'include_committed_prefix?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/node/ledger_chunk',
    sValidator(
      'query',
      type({
        since: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 18446744073709552000'),
        'include_committed_prefix?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/node/ledger_chunk/committed_prefix/:chunk_name',
    sValidator('param', type({ chunk_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/node/ledger_chunk/committed_prefix/:chunk_name',
    sValidator('param', type({ chunk_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/node/ledger_chunk/:chunk_name',
    sValidator('param', type({ chunk_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/node/ledger_chunk/:chunk_name',
    sValidator('param', type({ chunk_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/node/metrics', (c) => { throw new Error('Not implemented') })
  .get('/node/network', (c) => { throw new Error('Not implemented') })
  .get(
    '/node/network/nodes',
    sValidator(
      'query',
      type({ 'host?': StringSchema, 'port?': StringSchema, 'status?': StringSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/node/network/nodes/primary', (c) => { throw new Error('Not implemented') })
  .get('/node/network/nodes/self', (c) => { throw new Error('Not implemented') })
  .get('/node/network/nodes/:node_id', sValidator('param', type({ node_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/node/network/nodes/:node_id',
    sValidator('param', type({ node_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/node/network/removable_nodes', (c) => { throw new Error('Not implemented') })
  .get('/node/primary', (c) => { throw new Error('Not implemented') })
  .on('HEAD', '/node/primary', (c) => { throw new Error('Not implemented') })
  .get('/node/quotes', (c) => { throw new Error('Not implemented') })
  .get('/node/quotes/self', (c) => { throw new Error('Not implemented') })
  .get('/node/ready/app', (c) => { throw new Error('Not implemented') })
  .get('/node/ready/gov', (c) => { throw new Error('Not implemented') })
  .get(
    '/node/receipt',
    sValidator('query', type({ transaction_id: TransactionIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/node/receipt/cose',
    sValidator(
      'query',
      type({ transaction_id: TransactionIdSchema, 'identity_type?': IdentityTypeSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/node/self_signed_certificate', (c) => { throw new Error('Not implemented') })
  .get('/node/service/configuration', (c) => { throw new Error('Not implemented') })
  .get('/node/service/previous_identity', (c) => { throw new Error('Not implemented') })
  .get(
    '/node/snapshot',
    sValidator(
      'query',
      type({
        'since?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 18446744073709552000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/node/snapshot',
    sValidator(
      'query',
      type({
        'since?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 18446744073709552000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/node/snapshot/:snapshot_name',
    sValidator('param', type({ snapshot_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/node/snapshot/:snapshot_name',
    sValidator('param', type({ snapshot_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/node/snapshot:create', (c) => { throw new Error('Not implemented') })
  .get('/node/state', (c) => { throw new Error('Not implemented') })
  .get('/node/tx', sValidator('query', type({ transaction_id: TransactionIdSchema })), (c) => { throw new Error('Not implemented') })
  .get('/node/version', (c) => { throw new Error('Not implemented') })
