import { Elysia } from 'elysia'
import {
  BlockContentSchema,
  BlockContentAddressesSchema,
  BlockContentArraySchema,
  BlockContentTxsSchema,
  BlockContentTxsCborSchema,
} from '../../components/schemas'
import { BlocksModel } from './model'

export const blocks = new Elysia()
  .model({
    BlockContent: BlockContentSchema,
    BlockContentAddresses: BlockContentAddressesSchema,
    BlockContentArray: BlockContentArraySchema,
    BlockContentTxs: BlockContentTxsSchema,
    BlockContentTxsCbor: BlockContentTxsCborSchema,
  })
  .get('/blocks/latest', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'BlockContent',
      400: BlocksModel.getBlocksLatestResponse400,
      403: BlocksModel.getBlocksLatestResponse403,
      404: BlocksModel.getBlocksLatestResponse404,
      418: BlocksModel.getBlocksLatestResponse418,
      429: BlocksModel.getBlocksLatestResponse429,
      500: BlocksModel.getBlocksLatestResponse500,
    },
    detail: {
      tags: ['Cardano » Blocks'],
      summary: 'Latest block',
      description:
        'Return the latest block available to the backends, also known as the\ntip of the blockchain.\n',
      operationId: 'getBlocksLatest',
    },
  })
  .get('/blocks/latest/txs', ({ query }) => { throw new Error('Not implemented') }, {
    query: BlocksModel.getBlocksLatestTxsQuery,
    response: {
      200: 'BlockContentTxs',
      400: BlocksModel.getBlocksLatestTxsResponse400,
      403: BlocksModel.getBlocksLatestTxsResponse403,
      404: BlocksModel.getBlocksLatestTxsResponse404,
      418: BlocksModel.getBlocksLatestTxsResponse418,
      429: BlocksModel.getBlocksLatestTxsResponse429,
      500: BlocksModel.getBlocksLatestTxsResponse500,
    },
    detail: {
      tags: ['Cardano » Blocks'],
      summary: 'Latest block transactions',
      description: 'Return the transactions within the latest block.',
      operationId: 'getBlocksLatestTxs',
    },
  })
  .get('/blocks/latest/txs/cbor', ({ query }) => { throw new Error('Not implemented') }, {
    query: BlocksModel.getBlocksLatestTxsCborQuery,
    response: {
      200: 'BlockContentTxsCbor',
      400: BlocksModel.getBlocksLatestTxsCborResponse400,
      403: BlocksModel.getBlocksLatestTxsCborResponse403,
      404: BlocksModel.getBlocksLatestTxsCborResponse404,
      418: BlocksModel.getBlocksLatestTxsCborResponse418,
      429: BlocksModel.getBlocksLatestTxsCborResponse429,
      500: BlocksModel.getBlocksLatestTxsCborResponse500,
    },
    detail: {
      tags: ['Cardano » Blocks'],
      summary: 'Latest block transactions with CBOR data',
      description:
        'Return the transactions within the latest block, including CBOR representations.',
      operationId: 'getBlocksLatestTxsCbor',
    },
  })
  .get('/blocks/:hash_or_number', ({ params }) => { throw new Error('Not implemented') }, {
    params: BlocksModel.getBlocksByHash_or_numberParams,
    response: {
      200: 'BlockContent',
      400: BlocksModel.getBlocksByHash_or_numberResponse400,
      403: BlocksModel.getBlocksByHash_or_numberResponse403,
      404: BlocksModel.getBlocksByHash_or_numberResponse404,
      418: BlocksModel.getBlocksByHash_or_numberResponse418,
      429: BlocksModel.getBlocksByHash_or_numberResponse429,
      500: BlocksModel.getBlocksByHash_or_numberResponse500,
    },
    detail: {
      tags: ['Cardano » Blocks'],
      summary: 'Specific block',
      description: 'Return the content of a requested block.\n',
      operationId: 'getBlocksByHash_or_number',
    },
  })
  .get('/blocks/:hash_or_number/next', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BlocksModel.getBlocksByHash_or_numberNextParams,
    query: BlocksModel.getBlocksByHash_or_numberNextQuery,
    response: {
      200: 'BlockContentArray',
      400: BlocksModel.getBlocksByHash_or_numberNextResponse400,
      403: BlocksModel.getBlocksByHash_or_numberNextResponse403,
      404: BlocksModel.getBlocksByHash_or_numberNextResponse404,
      418: BlocksModel.getBlocksByHash_or_numberNextResponse418,
      429: BlocksModel.getBlocksByHash_or_numberNextResponse429,
      500: BlocksModel.getBlocksByHash_or_numberNextResponse500,
    },
    detail: {
      tags: ['Cardano » Blocks'],
      summary: 'Listing of next blocks',
      description: 'Return the list of blocks following a specific block.\n',
      operationId: 'getBlocksByHash_or_numberNext',
    },
  })
  .get('/blocks/:hash_or_number/previous', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BlocksModel.getBlocksByHash_or_numberPreviousParams,
    query: BlocksModel.getBlocksByHash_or_numberPreviousQuery,
    response: {
      200: 'BlockContentArray',
      400: BlocksModel.getBlocksByHash_or_numberPreviousResponse400,
      403: BlocksModel.getBlocksByHash_or_numberPreviousResponse403,
      404: BlocksModel.getBlocksByHash_or_numberPreviousResponse404,
      418: BlocksModel.getBlocksByHash_or_numberPreviousResponse418,
      429: BlocksModel.getBlocksByHash_or_numberPreviousResponse429,
      500: BlocksModel.getBlocksByHash_or_numberPreviousResponse500,
    },
    detail: {
      tags: ['Cardano » Blocks'],
      summary: 'Listing of previous blocks',
      description: 'Return the list of blocks preceding a specific block.\n',
      operationId: 'getBlocksByHash_or_numberPrevious',
    },
  })
  .get('/blocks/slot/:slot_number', ({ params }) => { throw new Error('Not implemented') }, {
    params: BlocksModel.getBlocksSlotBySlot_numberParams,
    response: {
      200: 'BlockContent',
      400: BlocksModel.getBlocksSlotBySlot_numberResponse400,
      403: BlocksModel.getBlocksSlotBySlot_numberResponse403,
      404: BlocksModel.getBlocksSlotBySlot_numberResponse404,
      418: BlocksModel.getBlocksSlotBySlot_numberResponse418,
      429: BlocksModel.getBlocksSlotBySlot_numberResponse429,
      500: BlocksModel.getBlocksSlotBySlot_numberResponse500,
    },
    detail: {
      tags: ['Cardano » Blocks'],
      summary: 'Specific block in a slot',
      description: 'Return the content of a requested block for a specific slot.\n',
      operationId: 'getBlocksSlotBySlot_number',
    },
  })
  .get('/blocks/epoch/:epoch_number/slot/:slot_number', ({ params }) => { throw new Error('Not implemented') }, {
    params: BlocksModel.getBlocksEpochByEpoch_numberSlotBySlot_numberParams,
    response: {
      200: 'BlockContent',
      400: BlocksModel.getBlocksEpochByEpoch_numberSlotBySlot_numberResponse400,
      403: BlocksModel.getBlocksEpochByEpoch_numberSlotBySlot_numberResponse403,
      404: BlocksModel.getBlocksEpochByEpoch_numberSlotBySlot_numberResponse404,
      418: BlocksModel.getBlocksEpochByEpoch_numberSlotBySlot_numberResponse418,
      429: BlocksModel.getBlocksEpochByEpoch_numberSlotBySlot_numberResponse429,
      500: BlocksModel.getBlocksEpochByEpoch_numberSlotBySlot_numberResponse500,
    },
    detail: {
      tags: ['Cardano » Blocks'],
      summary: 'Specific block in a slot in an epoch',
      description: 'Return the content of a requested block for a specific slot in an epoch.\n',
      operationId: 'getBlocksEpochByEpoch_numberSlotBySlot_number',
    },
  })
  .get('/blocks/:hash_or_number/txs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BlocksModel.getBlocksByHash_or_numberTxsParams,
    query: BlocksModel.getBlocksByHash_or_numberTxsQuery,
    response: {
      200: 'BlockContentTxs',
      400: BlocksModel.getBlocksByHash_or_numberTxsResponse400,
      403: BlocksModel.getBlocksByHash_or_numberTxsResponse403,
      404: BlocksModel.getBlocksByHash_or_numberTxsResponse404,
      418: BlocksModel.getBlocksByHash_or_numberTxsResponse418,
      429: BlocksModel.getBlocksByHash_or_numberTxsResponse429,
      500: BlocksModel.getBlocksByHash_or_numberTxsResponse500,
    },
    detail: {
      tags: ['Cardano » Blocks'],
      summary: 'Block transactions',
      description: 'Return the transactions within the block.',
      operationId: 'getBlocksByHash_or_numberTxs',
    },
  })
  .get('/blocks/:hash_or_number/txs/cbor', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BlocksModel.getBlocksByHash_or_numberTxsCborParams,
    query: BlocksModel.getBlocksByHash_or_numberTxsCborQuery,
    response: {
      200: 'BlockContentTxsCbor',
      400: BlocksModel.getBlocksByHash_or_numberTxsCborResponse400,
      403: BlocksModel.getBlocksByHash_or_numberTxsCborResponse403,
      404: BlocksModel.getBlocksByHash_or_numberTxsCborResponse404,
      418: BlocksModel.getBlocksByHash_or_numberTxsCborResponse418,
      429: BlocksModel.getBlocksByHash_or_numberTxsCborResponse429,
      500: BlocksModel.getBlocksByHash_or_numberTxsCborResponse500,
    },
    detail: {
      tags: ['Cardano » Blocks'],
      summary: 'Block transactions with CBOR data',
      description: 'Return the transactions within the block, including CBOR representations.',
      operationId: 'getBlocksByHash_or_numberTxsCbor',
    },
  })
  .get('/blocks/:hash_or_number/addresses', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BlocksModel.getBlocksByHash_or_numberAddressesParams,
    query: BlocksModel.getBlocksByHash_or_numberAddressesQuery,
    response: {
      200: 'BlockContentAddresses',
      400: BlocksModel.getBlocksByHash_or_numberAddressesResponse400,
      403: BlocksModel.getBlocksByHash_or_numberAddressesResponse403,
      404: BlocksModel.getBlocksByHash_or_numberAddressesResponse404,
      418: BlocksModel.getBlocksByHash_or_numberAddressesResponse418,
      429: BlocksModel.getBlocksByHash_or_numberAddressesResponse429,
      500: BlocksModel.getBlocksByHash_or_numberAddressesResponse500,
    },
    detail: {
      tags: ['Cardano » Blocks'],
      summary: 'Addresses affected in a specific block',
      description:
        'Return list of addresses affected in the specified block with additional information, sorted by the bech32 address, ascending.',
      operationId: 'getBlocksByHash_or_numberAddresses',
    },
  })
