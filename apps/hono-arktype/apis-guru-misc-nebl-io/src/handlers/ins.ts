import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SendTxRequestSchema } from '../components'

export const insHandler = new Hono()
  .get('/ins/addr/:address', sValidator('param', type({ address: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/ins/addr/:address/balance', sValidator('param', type({ address: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/ins/addr/:address/totalReceived',
    sValidator('param', type({ address: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ins/addr/:address/totalSent', sValidator('param', type({ address: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/ins/addr/:address/unconfirmedBalance',
    sValidator('param', type({ address: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ins/addr/:address/utxo', sValidator('param', type({ address: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/ins/block-index/:blockindex',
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
  .get('/ins/block/:blockhash', sValidator('param', type({ blockhash: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/ins/rawtx/:txid', sValidator('param', type({ txid: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/ins/status', sValidator('query', type({ 'q?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/ins/sync', (c) => { throw new Error('Not implemented') })
  .post('/ins/tx/send', sValidator('json', SendTxRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/ins/tx/:txid', sValidator('param', type({ txid: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/ins/txs',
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
