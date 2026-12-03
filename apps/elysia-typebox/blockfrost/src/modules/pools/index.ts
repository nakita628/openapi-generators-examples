import { Elysia } from 'elysia'
import {
  EmptyObjectSchema,
  PoolSchema,
  PoolBlocksSchema,
  PoolDelegatorsSchema,
  PoolHistorySchema,
  PoolListSchema,
  PoolListExtendedSchema,
  PoolListRetireSchema,
  PoolMetadataSchema,
  PoolRelaysSchema,
  PoolUpdatesSchema,
  PoolVotesSchema,
} from '../../components/schemas'
import { PoolsModel } from './model'

export const pools = new Elysia()
  .model({
    EmptyObject: EmptyObjectSchema,
    Pool: PoolSchema,
    PoolBlocks: PoolBlocksSchema,
    PoolDelegators: PoolDelegatorsSchema,
    PoolHistory: PoolHistorySchema,
    PoolList: PoolListSchema,
    PoolListExtended: PoolListExtendedSchema,
    PoolListRetire: PoolListRetireSchema,
    PoolMetadata: PoolMetadataSchema,
    PoolRelays: PoolRelaysSchema,
    PoolUpdates: PoolUpdatesSchema,
    PoolVotes: PoolVotesSchema,
  })
  .get('/pools', ({ query }) => { throw new Error('Not implemented') }, {
    query: PoolsModel.getPoolsQuery,
    response: {
      200: 'PoolList',
      400: PoolsModel.getPoolsResponse400,
      403: PoolsModel.getPoolsResponse403,
      404: PoolsModel.getPoolsResponse404,
      418: PoolsModel.getPoolsResponse418,
      429: PoolsModel.getPoolsResponse429,
      500: PoolsModel.getPoolsResponse500,
    },
    detail: {
      tags: ['Cardano » Pools'],
      summary: 'List of stake pools',
      description: 'List of registered stake pools.',
      operationId: 'getPools',
    },
  })
  .get('/pools/extended', ({ query }) => { throw new Error('Not implemented') }, {
    query: PoolsModel.getPoolsExtendedQuery,
    response: {
      200: 'PoolListExtended',
      400: PoolsModel.getPoolsExtendedResponse400,
      403: PoolsModel.getPoolsExtendedResponse403,
      404: PoolsModel.getPoolsExtendedResponse404,
      418: PoolsModel.getPoolsExtendedResponse418,
      429: PoolsModel.getPoolsExtendedResponse429,
      500: PoolsModel.getPoolsExtendedResponse500,
    },
    detail: {
      tags: ['Cardano » Pools'],
      summary: 'List of stake pools with additional information',
      description: 'List of registered stake pools with additional information.',
      operationId: 'getPoolsExtended',
    },
  })
  .get('/pools/retired', ({ query }) => { throw new Error('Not implemented') }, {
    query: PoolsModel.getPoolsRetiredQuery,
    response: {
      200: 'PoolListRetire',
      400: PoolsModel.getPoolsRetiredResponse400,
      403: PoolsModel.getPoolsRetiredResponse403,
      404: PoolsModel.getPoolsRetiredResponse404,
      418: PoolsModel.getPoolsRetiredResponse418,
      429: PoolsModel.getPoolsRetiredResponse429,
      500: PoolsModel.getPoolsRetiredResponse500,
    },
    detail: {
      tags: ['Cardano » Pools'],
      summary: 'List of retired stake pools',
      description: 'List of already retired pools.',
      operationId: 'getPoolsRetired',
    },
  })
  .get('/pools/retiring', ({ query }) => { throw new Error('Not implemented') }, {
    query: PoolsModel.getPoolsRetiringQuery,
    response: {
      200: 'PoolListRetire',
      400: PoolsModel.getPoolsRetiringResponse400,
      403: PoolsModel.getPoolsRetiringResponse403,
      404: PoolsModel.getPoolsRetiringResponse404,
      418: PoolsModel.getPoolsRetiringResponse418,
      429: PoolsModel.getPoolsRetiringResponse429,
      500: PoolsModel.getPoolsRetiringResponse500,
    },
    detail: {
      tags: ['Cardano » Pools'],
      summary: 'List of retiring stake pools',
      description: 'List of stake pools retiring in the upcoming epochs',
      operationId: 'getPoolsRetiring',
    },
  })
  .get('/pools/:pool_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PoolsModel.getPoolsByPool_idParams,
    response: {
      200: 'Pool',
      400: PoolsModel.getPoolsByPool_idResponse400,
      403: PoolsModel.getPoolsByPool_idResponse403,
      404: PoolsModel.getPoolsByPool_idResponse404,
      418: PoolsModel.getPoolsByPool_idResponse418,
      429: PoolsModel.getPoolsByPool_idResponse429,
      500: PoolsModel.getPoolsByPool_idResponse500,
    },
    detail: {
      tags: ['Cardano » Pools'],
      summary: 'Specific stake pool',
      description: 'Pool information.',
      operationId: 'getPoolsByPool_id',
    },
  })
  .get('/pools/:pool_id/history', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PoolsModel.getPoolsByPool_idHistoryParams,
    query: PoolsModel.getPoolsByPool_idHistoryQuery,
    response: {
      200: 'PoolHistory',
      400: PoolsModel.getPoolsByPool_idHistoryResponse400,
      403: PoolsModel.getPoolsByPool_idHistoryResponse403,
      404: PoolsModel.getPoolsByPool_idHistoryResponse404,
      418: PoolsModel.getPoolsByPool_idHistoryResponse418,
      429: PoolsModel.getPoolsByPool_idHistoryResponse429,
      500: PoolsModel.getPoolsByPool_idHistoryResponse500,
    },
    detail: {
      tags: ['Cardano » Pools'],
      summary: 'Stake pool history',
      description: 'History of stake pool parameters over epochs.\n',
      operationId: 'getPoolsByPool_idHistory',
    },
  })
  .get('/pools/:pool_id/metadata', ({ params }) => { throw new Error('Not implemented') }, {
    params: PoolsModel.getPoolsByPool_idMetadataParams,
    response: {
      200: PoolsModel.getPoolsByPool_idMetadataResponse200,
      400: PoolsModel.getPoolsByPool_idMetadataResponse400,
      403: PoolsModel.getPoolsByPool_idMetadataResponse403,
      404: PoolsModel.getPoolsByPool_idMetadataResponse404,
      418: PoolsModel.getPoolsByPool_idMetadataResponse418,
      429: PoolsModel.getPoolsByPool_idMetadataResponse429,
      500: PoolsModel.getPoolsByPool_idMetadataResponse500,
    },
    detail: {
      tags: ['Cardano » Pools'],
      summary: 'Stake pool metadata',
      description: 'Stake pool registration metadata.\n',
      operationId: 'getPoolsByPool_idMetadata',
    },
  })
  .get('/pools/:pool_id/relays', ({ params }) => { throw new Error('Not implemented') }, {
    params: PoolsModel.getPoolsByPool_idRelaysParams,
    response: {
      200: 'PoolRelays',
      400: PoolsModel.getPoolsByPool_idRelaysResponse400,
      403: PoolsModel.getPoolsByPool_idRelaysResponse403,
      404: PoolsModel.getPoolsByPool_idRelaysResponse404,
      418: PoolsModel.getPoolsByPool_idRelaysResponse418,
      429: PoolsModel.getPoolsByPool_idRelaysResponse429,
      500: PoolsModel.getPoolsByPool_idRelaysResponse500,
    },
    detail: {
      tags: ['Cardano » Pools'],
      summary: 'Stake pool relays',
      description: 'Relays of a stake pool.',
      operationId: 'getPoolsByPool_idRelays',
    },
  })
  .get('/pools/:pool_id/delegators', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PoolsModel.getPoolsByPool_idDelegatorsParams,
    query: PoolsModel.getPoolsByPool_idDelegatorsQuery,
    response: {
      200: 'PoolDelegators',
      400: PoolsModel.getPoolsByPool_idDelegatorsResponse400,
      403: PoolsModel.getPoolsByPool_idDelegatorsResponse403,
      404: PoolsModel.getPoolsByPool_idDelegatorsResponse404,
      418: PoolsModel.getPoolsByPool_idDelegatorsResponse418,
      429: PoolsModel.getPoolsByPool_idDelegatorsResponse429,
      500: PoolsModel.getPoolsByPool_idDelegatorsResponse500,
    },
    detail: {
      tags: ['Cardano » Pools'],
      summary: 'Stake pool delegators',
      description: 'List of current stake pools delegators.',
      operationId: 'getPoolsByPool_idDelegators',
    },
  })
  .get('/pools/:pool_id/blocks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PoolsModel.getPoolsByPool_idBlocksParams,
    query: PoolsModel.getPoolsByPool_idBlocksQuery,
    response: {
      200: 'PoolBlocks',
      400: PoolsModel.getPoolsByPool_idBlocksResponse400,
      403: PoolsModel.getPoolsByPool_idBlocksResponse403,
      404: PoolsModel.getPoolsByPool_idBlocksResponse404,
      418: PoolsModel.getPoolsByPool_idBlocksResponse418,
      429: PoolsModel.getPoolsByPool_idBlocksResponse429,
      500: PoolsModel.getPoolsByPool_idBlocksResponse500,
    },
    detail: {
      tags: ['Cardano » Pools'],
      summary: 'Stake pool blocks',
      description: 'List of stake pools blocks.',
      operationId: 'getPoolsByPool_idBlocks',
    },
  })
  .get('/pools/:pool_id/updates', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PoolsModel.getPoolsByPool_idUpdatesParams,
    query: PoolsModel.getPoolsByPool_idUpdatesQuery,
    response: {
      200: 'PoolUpdates',
      400: PoolsModel.getPoolsByPool_idUpdatesResponse400,
      403: PoolsModel.getPoolsByPool_idUpdatesResponse403,
      404: PoolsModel.getPoolsByPool_idUpdatesResponse404,
      418: PoolsModel.getPoolsByPool_idUpdatesResponse418,
      429: PoolsModel.getPoolsByPool_idUpdatesResponse429,
      500: PoolsModel.getPoolsByPool_idUpdatesResponse500,
    },
    detail: {
      tags: ['Cardano » Pools'],
      summary: 'Stake pool updates',
      description: 'List of certificate updates to the stake pool.',
      operationId: 'getPoolsByPool_idUpdates',
    },
  })
  .get('/pools/:pool_id/votes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PoolsModel.getPoolsByPool_idVotesParams,
    query: PoolsModel.getPoolsByPool_idVotesQuery,
    response: {
      200: 'PoolVotes',
      400: PoolsModel.getPoolsByPool_idVotesResponse400,
      403: PoolsModel.getPoolsByPool_idVotesResponse403,
      404: PoolsModel.getPoolsByPool_idVotesResponse404,
      418: PoolsModel.getPoolsByPool_idVotesResponse418,
      429: PoolsModel.getPoolsByPool_idVotesResponse429,
      500: PoolsModel.getPoolsByPool_idVotesResponse500,
    },
    detail: {
      tags: ['Cardano » Pools'],
      summary: 'Stake pool votes',
      description: 'History of stake pools votes.',
      operationId: 'getPoolsByPool_idVotes',
    },
  })
