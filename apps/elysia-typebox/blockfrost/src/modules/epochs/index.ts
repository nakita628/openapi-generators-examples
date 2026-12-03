import { Elysia } from 'elysia'
import {
  EpochBlockContentSchema,
  EpochContentSchema,
  EpochContentArraySchema,
  EpochParamContentSchema,
  EpochStakeContentSchema,
  EpochStakePoolContentSchema,
} from '../../components/schemas'
import { EpochsModel } from './model'

export const epochs = new Elysia()
  .model({
    EpochBlockContent: EpochBlockContentSchema,
    EpochContent: EpochContentSchema,
    EpochContentArray: EpochContentArraySchema,
    EpochParamContent: EpochParamContentSchema,
    EpochStakeContent: EpochStakeContentSchema,
    EpochStakePoolContent: EpochStakePoolContentSchema,
  })
  .get('/epochs/latest', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'EpochContent',
      400: EpochsModel.getEpochsLatestResponse400,
      403: EpochsModel.getEpochsLatestResponse403,
      404: EpochsModel.getEpochsLatestResponse404,
      418: EpochsModel.getEpochsLatestResponse418,
      429: EpochsModel.getEpochsLatestResponse429,
      500: EpochsModel.getEpochsLatestResponse500,
    },
    detail: {
      tags: ['Cardano » Epochs'],
      summary: 'Latest epoch',
      description: 'Return the information about the latest, therefore current, epoch.',
      operationId: 'getEpochsLatest',
    },
  })
  .get('/epochs/latest/parameters', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'EpochParamContent',
      400: EpochsModel.getEpochsLatestParametersResponse400,
      403: EpochsModel.getEpochsLatestParametersResponse403,
      404: EpochsModel.getEpochsLatestParametersResponse404,
      418: EpochsModel.getEpochsLatestParametersResponse418,
      429: EpochsModel.getEpochsLatestParametersResponse429,
      500: EpochsModel.getEpochsLatestParametersResponse500,
    },
    detail: {
      tags: ['Cardano » Epochs'],
      summary: 'Latest epoch protocol parameters',
      description: 'Return the protocol parameters for the latest epoch.',
      operationId: 'getEpochsLatestParameters',
    },
  })
  .get('/epochs/:number', ({ params }) => { throw new Error('Not implemented') }, {
    params: EpochsModel.getEpochsByNumberParams,
    response: {
      200: 'EpochContent',
      400: EpochsModel.getEpochsByNumberResponse400,
      403: EpochsModel.getEpochsByNumberResponse403,
      404: EpochsModel.getEpochsByNumberResponse404,
      418: EpochsModel.getEpochsByNumberResponse418,
      429: EpochsModel.getEpochsByNumberResponse429,
      500: EpochsModel.getEpochsByNumberResponse500,
    },
    detail: {
      tags: ['Cardano » Epochs'],
      summary: 'Specific epoch',
      description: 'Return the content of the requested epoch.',
      operationId: 'getEpochsByNumber',
    },
  })
  .get('/epochs/:number/next', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EpochsModel.getEpochsByNumberNextParams,
    query: EpochsModel.getEpochsByNumberNextQuery,
    response: {
      200: 'EpochContentArray',
      400: EpochsModel.getEpochsByNumberNextResponse400,
      403: EpochsModel.getEpochsByNumberNextResponse403,
      404: EpochsModel.getEpochsByNumberNextResponse404,
      418: EpochsModel.getEpochsByNumberNextResponse418,
      429: EpochsModel.getEpochsByNumberNextResponse429,
      500: EpochsModel.getEpochsByNumberNextResponse500,
    },
    detail: {
      tags: ['Cardano » Epochs'],
      summary: 'Listing of next epochs',
      description: 'Return the list of epochs following a specific epoch.',
      operationId: 'getEpochsByNumberNext',
    },
  })
  .get('/epochs/:number/previous', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EpochsModel.getEpochsByNumberPreviousParams,
    query: EpochsModel.getEpochsByNumberPreviousQuery,
    response: {
      200: 'EpochContentArray',
      400: EpochsModel.getEpochsByNumberPreviousResponse400,
      403: EpochsModel.getEpochsByNumberPreviousResponse403,
      404: EpochsModel.getEpochsByNumberPreviousResponse404,
      418: EpochsModel.getEpochsByNumberPreviousResponse418,
      429: EpochsModel.getEpochsByNumberPreviousResponse429,
      500: EpochsModel.getEpochsByNumberPreviousResponse500,
    },
    detail: {
      tags: ['Cardano » Epochs'],
      summary: 'Listing of previous epochs',
      description: 'Return the list of epochs preceding a specific epoch.',
      operationId: 'getEpochsByNumberPrevious',
    },
  })
  .get('/epochs/:number/stakes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EpochsModel.getEpochsByNumberStakesParams,
    query: EpochsModel.getEpochsByNumberStakesQuery,
    response: {
      200: 'EpochStakeContent',
      400: EpochsModel.getEpochsByNumberStakesResponse400,
      403: EpochsModel.getEpochsByNumberStakesResponse403,
      404: EpochsModel.getEpochsByNumberStakesResponse404,
      418: EpochsModel.getEpochsByNumberStakesResponse418,
      429: EpochsModel.getEpochsByNumberStakesResponse429,
      500: EpochsModel.getEpochsByNumberStakesResponse500,
    },
    detail: {
      tags: ['Cardano » Epochs'],
      summary: 'Stake distribution',
      description: 'Return the active stake distribution for the specified epoch.',
      operationId: 'getEpochsByNumberStakes',
    },
  })
  .get('/epochs/:number/stakes/:pool_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EpochsModel.getEpochsByNumberStakesByPool_idParams,
    query: EpochsModel.getEpochsByNumberStakesByPool_idQuery,
    response: {
      200: 'EpochStakePoolContent',
      400: EpochsModel.getEpochsByNumberStakesByPool_idResponse400,
      403: EpochsModel.getEpochsByNumberStakesByPool_idResponse403,
      404: EpochsModel.getEpochsByNumberStakesByPool_idResponse404,
      418: EpochsModel.getEpochsByNumberStakesByPool_idResponse418,
      429: EpochsModel.getEpochsByNumberStakesByPool_idResponse429,
      500: EpochsModel.getEpochsByNumberStakesByPool_idResponse500,
    },
    detail: {
      tags: ['Cardano » Epochs'],
      summary: 'Stake distribution by pool',
      description: 'Return the active stake distribution for the epoch specified by stake pool.',
      operationId: 'getEpochsByNumberStakesByPool_id',
    },
  })
  .get('/epochs/:number/blocks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EpochsModel.getEpochsByNumberBlocksParams,
    query: EpochsModel.getEpochsByNumberBlocksQuery,
    response: {
      200: 'EpochBlockContent',
      400: EpochsModel.getEpochsByNumberBlocksResponse400,
      403: EpochsModel.getEpochsByNumberBlocksResponse403,
      404: EpochsModel.getEpochsByNumberBlocksResponse404,
      418: EpochsModel.getEpochsByNumberBlocksResponse418,
      429: EpochsModel.getEpochsByNumberBlocksResponse429,
      500: EpochsModel.getEpochsByNumberBlocksResponse500,
    },
    detail: {
      tags: ['Cardano » Epochs'],
      summary: 'Block distribution',
      description: 'Return the blocks minted for the epoch specified.',
      operationId: 'getEpochsByNumberBlocks',
    },
  })
  .get('/epochs/:number/blocks/:pool_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EpochsModel.getEpochsByNumberBlocksByPool_idParams,
    query: EpochsModel.getEpochsByNumberBlocksByPool_idQuery,
    response: {
      200: 'EpochBlockContent',
      400: EpochsModel.getEpochsByNumberBlocksByPool_idResponse400,
      403: EpochsModel.getEpochsByNumberBlocksByPool_idResponse403,
      404: EpochsModel.getEpochsByNumberBlocksByPool_idResponse404,
      418: EpochsModel.getEpochsByNumberBlocksByPool_idResponse418,
      429: EpochsModel.getEpochsByNumberBlocksByPool_idResponse429,
      500: EpochsModel.getEpochsByNumberBlocksByPool_idResponse500,
    },
    detail: {
      tags: ['Cardano » Epochs'],
      summary: 'Block distribution by pool',
      description: 'Return the block minted for the epoch specified by stake pool.',
      operationId: 'getEpochsByNumberBlocksByPool_id',
    },
  })
  .get('/epochs/:number/parameters', ({ params }) => { throw new Error('Not implemented') }, {
    params: EpochsModel.getEpochsByNumberParametersParams,
    response: {
      200: 'EpochParamContent',
      400: EpochsModel.getEpochsByNumberParametersResponse400,
      403: EpochsModel.getEpochsByNumberParametersResponse403,
      404: EpochsModel.getEpochsByNumberParametersResponse404,
      418: EpochsModel.getEpochsByNumberParametersResponse418,
      429: EpochsModel.getEpochsByNumberParametersResponse429,
      500: EpochsModel.getEpochsByNumberParametersResponse500,
    },
    detail: {
      tags: ['Cardano » Epochs'],
      summary: 'Protocol parameters',
      description: 'Return the protocol parameters for the epoch specified.',
      operationId: 'getEpochsByNumberParameters',
    },
  })
