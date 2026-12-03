import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  BroadcastTxRequestSchema,
  BurnTokenRequestSchema,
  IssueTokenRequestSchema,
  SendTokenRequestSchema,
} from '../components'

export const ntp1Handler = new Hono()
  .get(
    '/ntp1/addressinfo/:address',
    tbValidator('param', Type.Object({ address: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/ntp1/broadcast', tbValidator('json', BroadcastTxRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/ntp1/burntoken', tbValidator('json', BurnTokenRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/ntp1/issue', tbValidator('json', IssueTokenRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/ntp1/sendtoken', tbValidator('json', SendTokenRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/ntp1/stakeholders/:tokenid',
    tbValidator('param', Type.Object({ tokenid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ntp1/tokenid/:tokensymbol',
    tbValidator('param', Type.Object({ tokensymbol: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ntp1/tokenmetadata/:tokenid',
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
    '/ntp1/tokenmetadata/:tokenid/:utxo',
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
    '/ntp1/transactioninfo/:txid',
    tbValidator('param', Type.Object({ txid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
