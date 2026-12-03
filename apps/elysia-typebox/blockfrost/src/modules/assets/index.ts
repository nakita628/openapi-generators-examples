import { Elysia } from 'elysia'
import {
  AssetSchema,
  AssetAddressesSchema,
  AssetHistorySchema,
  AssetPolicySchema,
  AssetTransactionsSchema,
  AssetTxsSchema,
  AssetUtxoContentSchema,
  AssetsSchema,
} from '../../components/schemas'
import { AssetsModel } from './model'

export const assets = new Elysia()
  .model({
    Asset: AssetSchema,
    AssetAddresses: AssetAddressesSchema,
    AssetHistory: AssetHistorySchema,
    AssetPolicy: AssetPolicySchema,
    AssetTransactions: AssetTransactionsSchema,
    AssetTxs: AssetTxsSchema,
    AssetUtxoContent: AssetUtxoContentSchema,
    Assets: AssetsSchema,
  })
  .get('/assets', ({ query }) => { throw new Error('Not implemented') }, {
    query: AssetsModel.getAssetsQuery,
    response: {
      200: 'Assets',
      400: AssetsModel.getAssetsResponse400,
      403: AssetsModel.getAssetsResponse403,
      404: AssetsModel.getAssetsResponse404,
      418: AssetsModel.getAssetsResponse418,
      429: AssetsModel.getAssetsResponse429,
      500: AssetsModel.getAssetsResponse500,
    },
    detail: {
      tags: ['Cardano » Assets'],
      summary: 'Assets',
      description:
        'List of assets. If an asset is completely burned,\nit will stay on the list with quantity 0 (order of assets is immutable).\n',
      operationId: 'getAssets',
    },
  })
  .get('/assets/:asset', ({ params }) => { throw new Error('Not implemented') }, {
    params: AssetsModel.getAssetsByAssetParams,
    response: {
      200: 'Asset',
      400: AssetsModel.getAssetsByAssetResponse400,
      403: AssetsModel.getAssetsByAssetResponse403,
      404: AssetsModel.getAssetsByAssetResponse404,
      418: AssetsModel.getAssetsByAssetResponse418,
      429: AssetsModel.getAssetsByAssetResponse429,
      500: AssetsModel.getAssetsByAssetResponse500,
    },
    detail: {
      tags: ['Cardano » Assets'],
      summary: 'Specific asset',
      description: 'Information about a specific asset',
      operationId: 'getAssetsByAsset',
    },
  })
  .get('/assets/:asset/history', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AssetsModel.getAssetsByAssetHistoryParams,
    query: AssetsModel.getAssetsByAssetHistoryQuery,
    response: {
      200: 'AssetHistory',
      400: AssetsModel.getAssetsByAssetHistoryResponse400,
      403: AssetsModel.getAssetsByAssetHistoryResponse403,
      404: AssetsModel.getAssetsByAssetHistoryResponse404,
      418: AssetsModel.getAssetsByAssetHistoryResponse418,
      429: AssetsModel.getAssetsByAssetHistoryResponse429,
      500: AssetsModel.getAssetsByAssetHistoryResponse500,
    },
    detail: {
      tags: ['Cardano » Assets'],
      summary: 'Asset history',
      description: 'History of a specific asset',
      operationId: 'getAssetsByAssetHistory',
    },
  })
  .get('/assets/:asset/txs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AssetsModel.getAssetsByAssetTxsParams,
    query: AssetsModel.getAssetsByAssetTxsQuery,
    response: {
      200: 'AssetTxs',
      400: AssetsModel.getAssetsByAssetTxsResponse400,
      403: AssetsModel.getAssetsByAssetTxsResponse403,
      404: AssetsModel.getAssetsByAssetTxsResponse404,
      418: AssetsModel.getAssetsByAssetTxsResponse418,
      429: AssetsModel.getAssetsByAssetTxsResponse429,
      500: AssetsModel.getAssetsByAssetTxsResponse500,
    },
    detail: {
      tags: ['Cardano » Assets'],
      summary: 'Asset txs',
      description: 'List of a specific asset transactions',
      operationId: 'getAssetsByAssetTxs',
    },
  })
  .get('/assets/:asset/transactions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AssetsModel.getAssetsByAssetTransactionsParams,
    query: AssetsModel.getAssetsByAssetTransactionsQuery,
    response: {
      200: 'AssetTransactions',
      400: AssetsModel.getAssetsByAssetTransactionsResponse400,
      403: AssetsModel.getAssetsByAssetTransactionsResponse403,
      404: AssetsModel.getAssetsByAssetTransactionsResponse404,
      418: AssetsModel.getAssetsByAssetTransactionsResponse418,
      429: AssetsModel.getAssetsByAssetTransactionsResponse429,
      500: AssetsModel.getAssetsByAssetTransactionsResponse500,
    },
    detail: {
      tags: ['Cardano » Assets'],
      summary: 'Asset transactions',
      description: 'List of a specific asset transactions',
      operationId: 'getAssetsByAssetTransactions',
    },
  })
  .get('/assets/:asset/addresses', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AssetsModel.getAssetsByAssetAddressesParams,
    query: AssetsModel.getAssetsByAssetAddressesQuery,
    response: {
      200: 'AssetAddresses',
      400: AssetsModel.getAssetsByAssetAddressesResponse400,
      403: AssetsModel.getAssetsByAssetAddressesResponse403,
      404: AssetsModel.getAssetsByAssetAddressesResponse404,
      418: AssetsModel.getAssetsByAssetAddressesResponse418,
      429: AssetsModel.getAssetsByAssetAddressesResponse429,
      500: AssetsModel.getAssetsByAssetAddressesResponse500,
    },
    detail: {
      tags: ['Cardano » Assets'],
      summary: 'Asset addresses',
      description: 'List of a addresses containing a specific asset',
      operationId: 'getAssetsByAssetAddresses',
    },
  })
  .get('/assets/:asset/utxos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AssetsModel.getAssetsByAssetUtxosParams,
    query: AssetsModel.getAssetsByAssetUtxosQuery,
    response: {
      200: 'AssetUtxoContent',
      400: AssetsModel.getAssetsByAssetUtxosResponse400,
      403: AssetsModel.getAssetsByAssetUtxosResponse403,
      404: AssetsModel.getAssetsByAssetUtxosResponse404,
      418: AssetsModel.getAssetsByAssetUtxosResponse418,
      429: AssetsModel.getAssetsByAssetUtxosResponse429,
      500: AssetsModel.getAssetsByAssetUtxosResponse500,
    },
    detail: {
      tags: ['Cardano » Assets'],
      summary: 'Asset UTXOs',
      description: 'List of unspent UTxOs containing the specified native asset.',
      operationId: 'getAssetsByAssetUtxos',
    },
  })
  .get('/assets/policy/:policy_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AssetsModel.getAssetsPolicyByPolicy_idParams,
    query: AssetsModel.getAssetsPolicyByPolicy_idQuery,
    response: {
      200: 'AssetPolicy',
      400: AssetsModel.getAssetsPolicyByPolicy_idResponse400,
      403: AssetsModel.getAssetsPolicyByPolicy_idResponse403,
      404: AssetsModel.getAssetsPolicyByPolicy_idResponse404,
      418: AssetsModel.getAssetsPolicyByPolicy_idResponse418,
      429: AssetsModel.getAssetsPolicyByPolicy_idResponse429,
      500: AssetsModel.getAssetsPolicyByPolicy_idResponse500,
    },
    detail: {
      tags: ['Cardano » Assets'],
      summary: 'Assets of a specific policy',
      description: 'List of asset minted under a specific policy',
      operationId: 'getAssetsPolicyByPolicy_id',
    },
  })
