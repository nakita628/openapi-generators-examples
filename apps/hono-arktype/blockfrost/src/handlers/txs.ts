import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const txsHandler = new Hono()
  .get('/txs/:hash', sValidator('param', type({ hash: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/txs/:hash/utxos', sValidator('param', type({ hash: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/txs/:hash/stakes', sValidator('param', type({ hash: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/txs/:hash/delegations', sValidator('param', type({ hash: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/txs/:hash/withdrawals', sValidator('param', type({ hash: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/txs/:hash/mirs', sValidator('param', type({ hash: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/txs/:hash/pool_updates', sValidator('param', type({ hash: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/txs/:hash/pool_retires', sValidator('param', type({ hash: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/txs/:hash/metadata', sValidator('param', type({ hash: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/txs/:hash/metadata/cbor', sValidator('param', type({ hash: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/txs/:hash/redeemers', sValidator('param', type({ hash: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/txs/:hash/required_signers', sValidator('param', type({ hash: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/txs/:hash/cbor', sValidator('param', type({ hash: 'string' })), (c) => { throw new Error('Not implemented') })
