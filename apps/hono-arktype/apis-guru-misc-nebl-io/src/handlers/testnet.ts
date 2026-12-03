import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        address: 'string',
        'amount?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/testnet/ins/addr/:address', sValidator('param', type({ address: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/testnet/ins/addr/:address/balance',
    sValidator('param', type({ address: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/addr/:address/totalReceived',
    sValidator('param', type({ address: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/addr/:address/totalSent',
    sValidator('param', type({ address: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/addr/:address/unconfirmedBalance',
    sValidator('param', type({ address: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/addr/:address/utxo',
    sValidator('param', type({ address: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/block-index/:blockindex',
    sValidator(
      'param',
      type({
        blockindex: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/block/:blockhash',
    sValidator('param', type({ blockhash: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/testnet/ins/rawtx/:txid', sValidator('param', type({ txid: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/testnet/ins/status', sValidator('query', type({ 'q?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/testnet/ins/sync', (c) => { throw new Error('Not implemented') })
  .post('/testnet/ins/tx/send', sValidator('json', SendTxRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/testnet/ins/tx/:txid', sValidator('param', type({ txid: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/testnet/ins/txs',
    sValidator(
      'query',
      type({
        'address?': 'string',
        'block?': 'string',
        'pageNum?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ntp1/addressinfo/:address',
    sValidator('param', type({ address: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/testnet/ntp1/broadcast', sValidator('json', BroadcastTxRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/testnet/ntp1/burntoken', sValidator('json', BurnTokenRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/testnet/ntp1/issue', sValidator('json', IssueTokenRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/testnet/ntp1/sendtoken', sValidator('json', SendTokenRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/testnet/ntp1/stakeholders/:tokenid',
    sValidator('param', type({ tokenid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ntp1/tokenid/:tokensymbol',
    sValidator('param', type({ tokensymbol: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ntp1/tokenmetadata/:tokenid',
    sValidator('param', type({ tokenid: 'string' })),
    sValidator(
      'query',
      type({
        'verbosity?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ntp1/tokenmetadata/:tokenid/:utxo',
    sValidator('param', type({ tokenid: 'string', utxo: 'string' })),
    sValidator(
      'query',
      type({
        'verbosity?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ntp1/transactioninfo/:txid',
    sValidator('param', type({ txid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
