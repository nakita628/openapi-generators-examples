import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  BroadcastTxRequestSchema,
  BurnTokenRequestSchema,
  IssueTokenRequestSchema,
  SendTokenRequestSchema,
} from '../components'

export const ntp1Handler = new Hono()
  .get(
    '/ntp1/addressinfo/:address',
    sValidator('param', z.object({ address: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/ntp1/broadcast', sValidator('json', BroadcastTxRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/ntp1/burntoken', sValidator('json', BurnTokenRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/ntp1/issue', sValidator('json', IssueTokenRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/ntp1/sendtoken', sValidator('json', SendTokenRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/ntp1/stakeholders/:tokenid',
    sValidator('param', z.object({ tokenid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ntp1/tokenid/:tokensymbol',
    sValidator('param', z.object({ tokensymbol: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ntp1/tokenmetadata/:tokenid',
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
    '/ntp1/tokenmetadata/:tokenid/:utxo',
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
    '/ntp1/transactioninfo/:txid',
    sValidator('param', z.object({ txid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
