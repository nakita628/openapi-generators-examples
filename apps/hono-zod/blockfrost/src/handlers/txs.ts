import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const txsHandler = new Hono()
  .get('/txs/:hash', sValidator('param', z.object({ hash: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/txs/:hash/utxos', sValidator('param', z.object({ hash: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/txs/:hash/stakes', sValidator('param', z.object({ hash: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/txs/:hash/delegations', sValidator('param', z.object({ hash: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/txs/:hash/withdrawals', sValidator('param', z.object({ hash: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/txs/:hash/mirs', sValidator('param', z.object({ hash: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/txs/:hash/pool_updates', sValidator('param', z.object({ hash: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/txs/:hash/pool_retires', sValidator('param', z.object({ hash: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/txs/:hash/metadata', sValidator('param', z.object({ hash: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/txs/:hash/metadata/cbor', sValidator('param', z.object({ hash: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/txs/:hash/redeemers', sValidator('param', z.object({ hash: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/txs/:hash/required_signers',
    sValidator('param', z.object({ hash: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/txs/:hash/cbor', sValidator('param', z.object({ hash: z.string() })), (c) => { throw new Error('Not implemented') })
