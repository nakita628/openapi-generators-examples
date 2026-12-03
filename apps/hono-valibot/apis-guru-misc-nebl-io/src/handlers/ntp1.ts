import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  BroadcastTxRequestSchema,
  BurnTokenRequestSchema,
  IssueTokenRequestSchema,
  SendTokenRequestSchema,
} from '../components'

export const ntp1Handler = new Hono()
  .get(
    '/ntp1/addressinfo/:address',
    sValidator('param', v.object({ address: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/ntp1/broadcast', sValidator('json', BroadcastTxRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/ntp1/burntoken', sValidator('json', BurnTokenRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/ntp1/issue', sValidator('json', IssueTokenRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/ntp1/sendtoken', sValidator('json', SendTokenRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/ntp1/stakeholders/:tokenid',
    sValidator('param', v.object({ tokenid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ntp1/tokenid/:tokensymbol',
    sValidator('param', v.object({ tokensymbol: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ntp1/tokenmetadata/:tokenid',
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
    '/ntp1/tokenmetadata/:tokenid/:utxo',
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
    '/ntp1/transactioninfo/:txid',
    sValidator('param', v.object({ txid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
