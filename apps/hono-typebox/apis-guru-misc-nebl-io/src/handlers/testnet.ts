import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  BroadcastTxRequestSchema,
  BurnTokenRequestSchema,
  IssueTokenRequestSchema,
  SendTokenRequestSchema,
  SendTxRequestSchema,
} from '../components'

export const testnetHandler = new Hono()
  .get(
    '/testnet/faucet',
    tbValidator(
      'query',
      Type.Object({
        address: Type.String(),
        amount: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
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
    '/testnet/ins/addr/:address',
    tbValidator('param', Type.Object({ address: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/addr/:address/balance',
    tbValidator('param', Type.Object({ address: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/addr/:address/totalReceived',
    tbValidator('param', Type.Object({ address: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/addr/:address/totalSent',
    tbValidator('param', Type.Object({ address: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/addr/:address/unconfirmedBalance',
    tbValidator('param', Type.Object({ address: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/addr/:address/utxo',
    tbValidator('param', Type.Object({ address: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/block-index/:blockindex',
    tbValidator(
      'param',
      Type.Object({
        blockindex: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/block/:blockhash',
    tbValidator('param', Type.Object({ blockhash: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/rawtx/:txid',
    tbValidator('param', Type.Object({ txid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/status',
    tbValidator('query', Type.Object({ q: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/testnet/ins/sync', (c) => { throw new Error('Not implemented') })
  .post('/testnet/ins/tx/send', tbValidator('json', SendTxRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/testnet/ins/tx/:txid',
    tbValidator('param', Type.Object({ txid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/txs',
    tbValidator(
      'query',
      Type.Object({
        address: Type.Optional(Type.String()),
        block: Type.Optional(Type.String()),
        pageNum: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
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
    '/testnet/ntp1/addressinfo/:address',
    tbValidator('param', Type.Object({ address: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/testnet/ntp1/broadcast', tbValidator('json', BroadcastTxRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/testnet/ntp1/burntoken', tbValidator('json', BurnTokenRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/testnet/ntp1/issue', tbValidator('json', IssueTokenRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/testnet/ntp1/sendtoken', tbValidator('json', SendTokenRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/testnet/ntp1/stakeholders/:tokenid',
    tbValidator('param', Type.Object({ tokenid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ntp1/tokenid/:tokensymbol',
    tbValidator('param', Type.Object({ tokensymbol: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ntp1/tokenmetadata/:tokenid',
    tbValidator('param', Type.Object({ tokenid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        verbosity: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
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
    '/testnet/ntp1/tokenmetadata/:tokenid/:utxo',
    tbValidator('param', Type.Object({ tokenid: Type.String(), utxo: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        verbosity: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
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
    '/testnet/ntp1/transactioninfo/:txid',
    tbValidator('param', Type.Object({ txid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
