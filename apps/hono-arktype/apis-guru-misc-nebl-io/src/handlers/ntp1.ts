import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  BroadcastTxRequestSchema,
  BurnTokenRequestSchema,
  IssueTokenRequestSchema,
  SendTokenRequestSchema,
} from '../components'

export const ntp1Handler = new Hono()
  .get('/ntp1/addressinfo/:address', sValidator('param', type({ address: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/ntp1/broadcast', sValidator('json', BroadcastTxRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/ntp1/burntoken', sValidator('json', BurnTokenRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/ntp1/issue', sValidator('json', IssueTokenRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/ntp1/sendtoken', sValidator('json', SendTokenRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/ntp1/stakeholders/:tokenid', sValidator('param', type({ tokenid: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/ntp1/tokenid/:tokensymbol',
    sValidator('param', type({ tokensymbol: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ntp1/tokenmetadata/:tokenid',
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
    '/ntp1/tokenmetadata/:tokenid/:utxo',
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
  .get('/ntp1/transactioninfo/:txid', sValidator('param', type({ txid: 'string' })), (c) => { throw new Error('Not implemented') })
