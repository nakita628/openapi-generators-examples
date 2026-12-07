import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        view_history: z.stringbool().exactOptional(),
        view_history_since: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(18446744073709552000),
          )
          .exactOptional(),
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
      z.object({
        since: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(18446744073709552000),
        ),
        include_committed_prefix: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/node/ledger_chunk',
    sValidator(
      'query',
      z.object({
        since: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(18446744073709552000),
        ),
        include_committed_prefix: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/node/ledger_chunk/committed_prefix/:chunk_name',
    sValidator('param', z.object({ chunk_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/node/ledger_chunk/committed_prefix/:chunk_name',
    sValidator('param', z.object({ chunk_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/node/ledger_chunk/:chunk_name',
    sValidator('param', z.object({ chunk_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/node/ledger_chunk/:chunk_name',
    sValidator('param', z.object({ chunk_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/node/metrics', (c) => { throw new Error('Not implemented') })
  .get('/node/network', (c) => { throw new Error('Not implemented') })
  .get(
    '/node/network/nodes',
    sValidator(
      'query',
      z.object({
        host: StringSchema.exactOptional(),
        port: StringSchema.exactOptional(),
        status: StringSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/node/network/nodes/primary', (c) => { throw new Error('Not implemented') })
  .get('/node/network/nodes/self', (c) => { throw new Error('Not implemented') })
  .get(
    '/node/network/nodes/:node_id',
    sValidator('param', z.object({ node_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/node/network/nodes/:node_id',
    sValidator('param', z.object({ node_id: z.string() })),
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
    sValidator('query', z.object({ transaction_id: TransactionIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/node/receipt/cose',
    sValidator(
      'query',
      z.object({
        transaction_id: TransactionIdSchema,
        identity_type: IdentityTypeSchema.exactOptional(),
      }),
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
      z.object({
        since: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(18446744073709552000),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/node/snapshot',
    sValidator(
      'query',
      z.object({
        since: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(18446744073709552000),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/node/snapshot/:snapshot_name',
    sValidator('param', z.object({ snapshot_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/node/snapshot/:snapshot_name',
    sValidator('param', z.object({ snapshot_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/node/snapshot:create', (c) => { throw new Error('Not implemented') })
  .get('/node/state', (c) => { throw new Error('Not implemented') })
  .get(
    '/node/tx',
    sValidator('query', z.object({ transaction_id: TransactionIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/node/version', (c) => { throw new Error('Not implemented') })
