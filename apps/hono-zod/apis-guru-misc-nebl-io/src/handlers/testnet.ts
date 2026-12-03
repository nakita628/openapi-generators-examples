import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        address: z.string(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/addr/:address',
    sValidator('param', z.object({ address: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/addr/:address/balance',
    sValidator('param', z.object({ address: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/addr/:address/totalReceived',
    sValidator('param', z.object({ address: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/addr/:address/totalSent',
    sValidator('param', z.object({ address: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/addr/:address/unconfirmedBalance',
    sValidator('param', z.object({ address: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/addr/:address/utxo',
    sValidator('param', z.object({ address: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/block-index/:blockindex',
    sValidator(
      'param',
      z.object({
        blockindex: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/block/:blockhash',
    sValidator('param', z.object({ blockhash: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/testnet/ins/rawtx/:txid', sValidator('param', z.object({ txid: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/testnet/ins/status',
    sValidator('query', z.object({ q: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/testnet/ins/sync', (c) => { throw new Error('Not implemented') })
  .post('/testnet/ins/tx/send', sValidator('json', SendTxRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/testnet/ins/tx/:txid', sValidator('param', z.object({ txid: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/testnet/ins/txs',
    sValidator(
      'query',
      z.object({
        address: z.string().exactOptional(),
        block: z.string().exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ntp1/addressinfo/:address',
    sValidator('param', z.object({ address: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/testnet/ntp1/broadcast', sValidator('json', BroadcastTxRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/testnet/ntp1/burntoken', sValidator('json', BurnTokenRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/testnet/ntp1/issue', sValidator('json', IssueTokenRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/testnet/ntp1/sendtoken', sValidator('json', SendTokenRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/testnet/ntp1/stakeholders/:tokenid',
    sValidator('param', z.object({ tokenid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ntp1/tokenid/:tokensymbol',
    sValidator('param', z.object({ tokensymbol: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ntp1/tokenmetadata/:tokenid',
    sValidator('param', z.object({ tokenid: z.string() })),
    sValidator(
      'query',
      z.object({
        verbosity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ntp1/tokenmetadata/:tokenid/:utxo',
    sValidator('param', z.object({ tokenid: z.string(), utxo: z.string() })),
    sValidator(
      'query',
      z.object({
        verbosity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ntp1/transactioninfo/:txid',
    sValidator('param', z.object({ txid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
