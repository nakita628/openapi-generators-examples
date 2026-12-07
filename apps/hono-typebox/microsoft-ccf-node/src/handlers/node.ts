import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { IdentityTypeSchema, TransactionIdSchema, StringSchema } from '../components'

export const nodeHandler = new Hono()
  .get('/node/api', (c) => { throw new Error('Not implemented') })
  .get('/node/attestations', (c) => { throw new Error('Not implemented') })
  .get('/node/attestations/self', (c) => { throw new Error('Not implemented') })
  .get('/node/backup', (c) => { throw new Error('Not implemented') })
  .get(
    '/node/commit',
    tbValidator(
      'query',
      Type.Object({
        view_history: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        view_history_since: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 18446744073709552000,
              () => 'must be <= 18446744073709552000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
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
    tbValidator(
      'query',
      Type.Object({
        since: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
            (value) => Number(value) <= 18446744073709552000,
            () => 'must be <= 18446744073709552000',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        include_committed_prefix: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/node/ledger_chunk',
    tbValidator(
      'query',
      Type.Object({
        since: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
            (value) => Number(value) <= 18446744073709552000,
            () => 'must be <= 18446744073709552000',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        include_committed_prefix: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/node/ledger_chunk/committed_prefix/:chunk_name',
    tbValidator('param', Type.Object({ chunk_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/node/ledger_chunk/committed_prefix/:chunk_name',
    tbValidator('param', Type.Object({ chunk_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/node/ledger_chunk/:chunk_name',
    tbValidator('param', Type.Object({ chunk_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/node/ledger_chunk/:chunk_name',
    tbValidator('param', Type.Object({ chunk_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/node/metrics', (c) => { throw new Error('Not implemented') })
  .get('/node/network', (c) => { throw new Error('Not implemented') })
  .get(
    '/node/network/nodes',
    tbValidator(
      'query',
      Type.Object({
        host: Type.Optional(StringSchema),
        port: Type.Optional(StringSchema),
        status: Type.Optional(StringSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/node/network/nodes/primary', (c) => { throw new Error('Not implemented') })
  .get('/node/network/nodes/self', (c) => { throw new Error('Not implemented') })
  .get(
    '/node/network/nodes/:node_id',
    tbValidator('param', Type.Object({ node_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/node/network/nodes/:node_id',
    tbValidator('param', Type.Object({ node_id: Type.String() })),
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
    tbValidator('query', Type.Object({ transaction_id: TransactionIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/node/receipt/cose',
    tbValidator(
      'query',
      Type.Object({
        transaction_id: TransactionIdSchema,
        identity_type: Type.Optional(IdentityTypeSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/node/self_signed_certificate', (c) => { throw new Error('Not implemented') })
  .get('/node/service/configuration', (c) => { throw new Error('Not implemented') })
  .get('/node/service/previous_identity', (c) => { throw new Error('Not implemented') })
  .get(
    '/node/snapshot',
    tbValidator(
      'query',
      Type.Object({
        since: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 18446744073709552000,
              () => 'must be <= 18446744073709552000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/node/snapshot',
    tbValidator(
      'query',
      Type.Object({
        since: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 18446744073709552000,
              () => 'must be <= 18446744073709552000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/node/snapshot/:snapshot_name',
    tbValidator('param', Type.Object({ snapshot_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/node/snapshot/:snapshot_name',
    tbValidator('param', Type.Object({ snapshot_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/node/snapshot:create', (c) => { throw new Error('Not implemented') })
  .get('/node/state', (c) => { throw new Error('Not implemented') })
  .get(
    '/node/tx',
    tbValidator('query', Type.Object({ transaction_id: TransactionIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/node/version', (c) => { throw new Error('Not implemented') })
