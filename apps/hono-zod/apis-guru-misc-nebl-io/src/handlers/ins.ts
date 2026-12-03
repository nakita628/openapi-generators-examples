import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SendTxRequestSchema } from '../components'

export const insHandler = new Hono()
  .get('/ins/addr/:address', sValidator('param', z.object({ address: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/ins/addr/:address/balance',
    sValidator('param', z.object({ address: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ins/addr/:address/totalReceived',
    sValidator('param', z.object({ address: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ins/addr/:address/totalSent',
    sValidator('param', z.object({ address: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ins/addr/:address/unconfirmedBalance',
    sValidator('param', z.object({ address: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ins/addr/:address/utxo', sValidator('param', z.object({ address: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/ins/block-index/:blockindex',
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
  .get('/ins/block/:blockhash', sValidator('param', z.object({ blockhash: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/ins/rawtx/:txid', sValidator('param', z.object({ txid: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/ins/status', sValidator('query', z.object({ q: z.string().exactOptional() })), (c) => { throw new Error('Not implemented') })
  .get('/ins/sync', (c) => { throw new Error('Not implemented') })
  .post('/ins/tx/send', sValidator('json', SendTxRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/ins/tx/:txid', sValidator('param', z.object({ txid: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/ins/txs',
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
