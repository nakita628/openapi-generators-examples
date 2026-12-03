import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SendTxRequestSchema } from '../components'

export const insHandler = new Hono()
  .get('/ins/addr/:address', sValidator('param', v.object({ address: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/ins/addr/:address/balance',
    sValidator('param', v.object({ address: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ins/addr/:address/totalReceived',
    sValidator('param', v.object({ address: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ins/addr/:address/totalSent',
    sValidator('param', v.object({ address: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ins/addr/:address/unconfirmedBalance',
    sValidator('param', v.object({ address: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ins/addr/:address/utxo', sValidator('param', v.object({ address: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/ins/block-index/:blockindex',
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
  .get('/ins/block/:blockhash', sValidator('param', v.object({ blockhash: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/ins/rawtx/:txid', sValidator('param', v.object({ txid: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/ins/status', sValidator('query', v.partial(v.object({ q: v.string() }))), (c) => { throw new Error('Not implemented') })
  .get('/ins/sync', (c) => { throw new Error('Not implemented') })
  .post('/ins/tx/send', sValidator('json', SendTxRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/ins/tx/:txid', sValidator('param', v.object({ txid: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/ins/txs',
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
