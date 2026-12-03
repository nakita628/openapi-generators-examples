import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const txsHandler = new Hono()
  .get('/txs/:hash', sValidator('param', v.object({ hash: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/txs/:hash/utxos', sValidator('param', v.object({ hash: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/txs/:hash/stakes', sValidator('param', v.object({ hash: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/txs/:hash/delegations', sValidator('param', v.object({ hash: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/txs/:hash/withdrawals', sValidator('param', v.object({ hash: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/txs/:hash/mirs', sValidator('param', v.object({ hash: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/txs/:hash/pool_updates', sValidator('param', v.object({ hash: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/txs/:hash/pool_retires', sValidator('param', v.object({ hash: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/txs/:hash/metadata', sValidator('param', v.object({ hash: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/txs/:hash/metadata/cbor', sValidator('param', v.object({ hash: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/txs/:hash/redeemers', sValidator('param', v.object({ hash: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/txs/:hash/required_signers',
    sValidator('param', v.object({ hash: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/txs/:hash/cbor', sValidator('param', v.object({ hash: v.string() })), (c) => { throw new Error('Not implemented') })
