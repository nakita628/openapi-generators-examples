import { Hono } from 'hono'
import {
  getBlocksLatestHandler,
  getBlocksLatestTxsHandler,
  getBlocksLatestTxsCborHandler,
  getBlocksHashOrNumberHandler,
  getBlocksHashOrNumberNextHandler,
  getBlocksHashOrNumberPreviousHandler,
  getBlocksSlotSlotNumberHandler,
  getBlocksEpochEpochNumberSlotSlotNumberHandler,
  getBlocksHashOrNumberTxsHandler,
  getBlocksHashOrNumberTxsCborHandler,
  getBlocksHashOrNumberAddressesHandler,
} from '../routes'

export const blocksHandler = new Hono()
  .get(
    '/blocks/latest',
    getBlocksLatestHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/blocks/latest/txs',
    getBlocksLatestTxsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/blocks/latest/txs/cbor',
    getBlocksLatestTxsCborHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/blocks/:hash_or_number',
    getBlocksHashOrNumberHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/blocks/:hash_or_number/next',
    getBlocksHashOrNumberNextHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/blocks/:hash_or_number/previous',
    getBlocksHashOrNumberPreviousHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/blocks/slot/:slot_number',
    getBlocksSlotSlotNumberHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/blocks/epoch/:epoch_number/slot/:slot_number',
    getBlocksEpochEpochNumberSlotSlotNumberHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/blocks/:hash_or_number/txs',
    getBlocksHashOrNumberTxsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/blocks/:hash_or_number/txs/cbor',
    getBlocksHashOrNumberTxsCborHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/blocks/:hash_or_number/addresses',
    getBlocksHashOrNumberAddressesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
