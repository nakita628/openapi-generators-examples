import { Hono } from 'hono'
import {
  getTxsHashHandler,
  getTxsHashUtxosHandler,
  getTxsHashStakesHandler,
  getTxsHashDelegationsHandler,
  getTxsHashWithdrawalsHandler,
  getTxsHashMirsHandler,
  getTxsHashPoolUpdatesHandler,
  getTxsHashPoolRetiresHandler,
  getTxsHashMetadataHandler,
  getTxsHashMetadataCborHandler,
  getTxsHashRedeemersHandler,
  getTxsHashRequiredSignersHandler,
  getTxsHashCborHandler,
} from '../routes'

export const txsHandler = new Hono()
  .get(
    '/txs/:hash',
    getTxsHashHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/txs/:hash/utxos',
    getTxsHashUtxosHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/txs/:hash/stakes',
    getTxsHashStakesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/txs/:hash/delegations',
    getTxsHashDelegationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/txs/:hash/withdrawals',
    getTxsHashWithdrawalsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/txs/:hash/mirs',
    getTxsHashMirsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/txs/:hash/pool_updates',
    getTxsHashPoolUpdatesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/txs/:hash/pool_retires',
    getTxsHashPoolRetiresHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/txs/:hash/metadata',
    getTxsHashMetadataHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/txs/:hash/metadata/cbor',
    getTxsHashMetadataCborHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/txs/:hash/redeemers',
    getTxsHashRedeemersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/txs/:hash/required_signers',
    getTxsHashRequiredSignersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/txs/:hash/cbor',
    getTxsHashCborHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
