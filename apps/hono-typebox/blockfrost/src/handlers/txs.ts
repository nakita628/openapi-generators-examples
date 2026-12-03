import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const txsHandler = new Hono()
  .get('/txs/:hash', tbValidator('param', Type.Object({ hash: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get('/txs/:hash/utxos', tbValidator('param', Type.Object({ hash: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get('/txs/:hash/stakes', tbValidator('param', Type.Object({ hash: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/txs/:hash/delegations',
    tbValidator('param', Type.Object({ hash: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/txs/:hash/withdrawals',
    tbValidator('param', Type.Object({ hash: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/txs/:hash/mirs', tbValidator('param', Type.Object({ hash: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/txs/:hash/pool_updates',
    tbValidator('param', Type.Object({ hash: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/txs/:hash/pool_retires',
    tbValidator('param', Type.Object({ hash: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/txs/:hash/metadata', tbValidator('param', Type.Object({ hash: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/txs/:hash/metadata/cbor',
    tbValidator('param', Type.Object({ hash: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/txs/:hash/redeemers',
    tbValidator('param', Type.Object({ hash: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/txs/:hash/required_signers',
    tbValidator('param', Type.Object({ hash: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/txs/:hash/cbor', tbValidator('param', Type.Object({ hash: Type.String() })), (c) => { throw new Error('Not implemented') })
