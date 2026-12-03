import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator(
      'query',
      v.object({
        address: v.string(),
        amount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/addr/:address',
    sValidator('param', v.object({ address: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/addr/:address/balance',
    sValidator('param', v.object({ address: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/addr/:address/totalReceived',
    sValidator('param', v.object({ address: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/addr/:address/totalSent',
    sValidator('param', v.object({ address: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/addr/:address/unconfirmedBalance',
    sValidator('param', v.object({ address: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/addr/:address/utxo',
    sValidator('param', v.object({ address: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/block-index/:blockindex',
    sValidator(
      'param',
      v.object({
        blockindex: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/block/:blockhash',
    sValidator('param', v.object({ blockhash: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/testnet/ins/rawtx/:txid', sValidator('param', v.object({ txid: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/testnet/ins/status',
    sValidator('query', v.partial(v.object({ q: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/testnet/ins/sync', (c) => { throw new Error('Not implemented') })
  .post('/testnet/ins/tx/send', sValidator('json', SendTxRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/testnet/ins/tx/:txid', sValidator('param', v.object({ txid: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/testnet/ins/txs',
    sValidator(
      'query',
      v.partial(
        v.object({
          address: v.string(),
          block: v.string(),
          pageNum: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ntp1/addressinfo/:address',
    sValidator('param', v.object({ address: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/testnet/ntp1/broadcast', sValidator('json', BroadcastTxRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/testnet/ntp1/burntoken', sValidator('json', BurnTokenRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/testnet/ntp1/issue', sValidator('json', IssueTokenRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/testnet/ntp1/sendtoken', sValidator('json', SendTokenRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/testnet/ntp1/stakeholders/:tokenid',
    sValidator('param', v.object({ tokenid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ntp1/tokenid/:tokensymbol',
    sValidator('param', v.object({ tokensymbol: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ntp1/tokenmetadata/:tokenid',
    sValidator('param', v.object({ tokenid: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          verbosity: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ntp1/tokenmetadata/:tokenid/:utxo',
    sValidator('param', v.object({ tokenid: v.string(), utxo: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          verbosity: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ntp1/transactioninfo/:txid',
    sValidator('param', v.object({ txid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
