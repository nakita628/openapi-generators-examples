import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { SendTxRequestSchema } from '../components'

export const insHandler = new Hono()
  .get(
    '/ins/addr/:address',
    tbValidator('param', Type.Object({ address: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ins/addr/:address/balance',
    tbValidator('param', Type.Object({ address: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ins/addr/:address/totalReceived',
    tbValidator('param', Type.Object({ address: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ins/addr/:address/totalSent',
    tbValidator('param', Type.Object({ address: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ins/addr/:address/unconfirmedBalance',
    tbValidator('param', Type.Object({ address: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ins/addr/:address/utxo',
    tbValidator('param', Type.Object({ address: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ins/block-index/:blockindex',
    tbValidator(
      'param',
      Type.Object({
        blockindex: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ins/block/:blockhash',
    tbValidator('param', Type.Object({ blockhash: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ins/rawtx/:txid', tbValidator('param', Type.Object({ txid: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/ins/status',
    tbValidator('query', Type.Object({ q: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ins/sync', (c) => { throw new Error('Not implemented') })
  .post('/ins/tx/send', tbValidator('json', SendTxRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/ins/tx/:txid', tbValidator('param', Type.Object({ txid: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/ins/txs',
    tbValidator(
      'query',
      Type.Object({
        address: Type.Optional(Type.String()),
        block: Type.Optional(Type.String()),
        pageNum: Type.Optional(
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
