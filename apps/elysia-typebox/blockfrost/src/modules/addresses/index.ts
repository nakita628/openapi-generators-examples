import { Elysia } from 'elysia'
import {
  AddressContentSchema,
  AddressContentExtendedSchema,
  AddressContentTotalSchema,
  AddressTransactionsContentSchema,
  AddressTxsContentSchema,
  AddressUtxoContentSchema,
} from '../../components/schemas'
import { AddressesModel } from './model'

export const addresses = new Elysia()
  .model({
    AddressContent: AddressContentSchema,
    AddressContentExtended: AddressContentExtendedSchema,
    AddressContentTotal: AddressContentTotalSchema,
    AddressTransactionsContent: AddressTransactionsContentSchema,
    AddressTxsContent: AddressTxsContentSchema,
    AddressUtxoContent: AddressUtxoContentSchema,
  })
  .get('/addresses/:address', ({ params }) => { throw new Error('Not implemented') }, {
    params: AddressesModel.getAddressesByAddressParams,
    response: {
      200: 'AddressContent',
      400: AddressesModel.getAddressesByAddressResponse400,
      403: AddressesModel.getAddressesByAddressResponse403,
      404: AddressesModel.getAddressesByAddressResponse404,
      418: AddressesModel.getAddressesByAddressResponse418,
      429: AddressesModel.getAddressesByAddressResponse429,
      500: AddressesModel.getAddressesByAddressResponse500,
    },
    detail: {
      tags: ['Cardano » Addresses'],
      summary: 'Specific address',
      description: 'Obtain information about a specific address.',
      operationId: 'getAddressesByAddress',
    },
  })
  .get('/addresses/:address/extended', ({ params }) => { throw new Error('Not implemented') }, {
    params: AddressesModel.getAddressesByAddressExtendedParams,
    response: {
      200: 'AddressContentExtended',
      400: AddressesModel.getAddressesByAddressExtendedResponse400,
      403: AddressesModel.getAddressesByAddressExtendedResponse403,
      404: AddressesModel.getAddressesByAddressExtendedResponse404,
      418: AddressesModel.getAddressesByAddressExtendedResponse418,
      429: AddressesModel.getAddressesByAddressExtendedResponse429,
      500: AddressesModel.getAddressesByAddressExtendedResponse500,
    },
    detail: {
      tags: ['Cardano » Addresses'],
      summary: 'Extended information of a specific address',
      description: 'Obtain extended information about a specific address.\n',
      operationId: 'getAddressesByAddressExtended',
    },
  })
  .get('/addresses/:address/total', ({ params }) => { throw new Error('Not implemented') }, {
    params: AddressesModel.getAddressesByAddressTotalParams,
    response: {
      200: 'AddressContentTotal',
      400: AddressesModel.getAddressesByAddressTotalResponse400,
      403: AddressesModel.getAddressesByAddressTotalResponse403,
      404: AddressesModel.getAddressesByAddressTotalResponse404,
      418: AddressesModel.getAddressesByAddressTotalResponse418,
      429: AddressesModel.getAddressesByAddressTotalResponse429,
      500: AddressesModel.getAddressesByAddressTotalResponse500,
    },
    detail: {
      tags: ['Cardano » Addresses'],
      summary: 'Address details',
      description: 'Obtain details about an address.',
      operationId: 'getAddressesByAddressTotal',
    },
  })
  .get('/addresses/:address/utxos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AddressesModel.getAddressesByAddressUtxosParams,
    query: AddressesModel.getAddressesByAddressUtxosQuery,
    response: {
      200: 'AddressUtxoContent',
      400: AddressesModel.getAddressesByAddressUtxosResponse400,
      403: AddressesModel.getAddressesByAddressUtxosResponse403,
      404: AddressesModel.getAddressesByAddressUtxosResponse404,
      418: AddressesModel.getAddressesByAddressUtxosResponse418,
      429: AddressesModel.getAddressesByAddressUtxosResponse429,
      500: AddressesModel.getAddressesByAddressUtxosResponse500,
    },
    detail: {
      tags: ['Cardano » Addresses'],
      summary: 'Address UTXOs',
      description: 'UTXOs of the address.',
      operationId: 'getAddressesByAddressUtxos',
    },
  })
  .get('/addresses/:address/utxos/:asset', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AddressesModel.getAddressesByAddressUtxosByAssetParams,
    query: AddressesModel.getAddressesByAddressUtxosByAssetQuery,
    response: {
      200: 'AddressUtxoContent',
      400: AddressesModel.getAddressesByAddressUtxosByAssetResponse400,
      403: AddressesModel.getAddressesByAddressUtxosByAssetResponse403,
      404: AddressesModel.getAddressesByAddressUtxosByAssetResponse404,
      418: AddressesModel.getAddressesByAddressUtxosByAssetResponse418,
      429: AddressesModel.getAddressesByAddressUtxosByAssetResponse429,
      500: AddressesModel.getAddressesByAddressUtxosByAssetResponse500,
    },
    detail: {
      tags: ['Cardano » Addresses'],
      summary: 'Address UTXOs of a given asset',
      description: 'UTXOs of the address.',
      operationId: 'getAddressesByAddressUtxosByAsset',
    },
  })
  .get('/addresses/:address/txs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AddressesModel.getAddressesByAddressTxsParams,
    query: AddressesModel.getAddressesByAddressTxsQuery,
    response: {
      200: 'AddressTxsContent',
      400: AddressesModel.getAddressesByAddressTxsResponse400,
      403: AddressesModel.getAddressesByAddressTxsResponse403,
      404: AddressesModel.getAddressesByAddressTxsResponse404,
      418: AddressesModel.getAddressesByAddressTxsResponse418,
      429: AddressesModel.getAddressesByAddressTxsResponse429,
      500: AddressesModel.getAddressesByAddressTxsResponse500,
    },
    detail: {
      tags: ['Cardano » Addresses'],
      summary: 'Address txs',
      description: 'Transactions on the address.',
      operationId: 'getAddressesByAddressTxs',
    },
  })
  .get('/addresses/:address/transactions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AddressesModel.getAddressesByAddressTransactionsParams,
    query: AddressesModel.getAddressesByAddressTransactionsQuery,
    response: {
      200: 'AddressTransactionsContent',
      400: AddressesModel.getAddressesByAddressTransactionsResponse400,
      403: AddressesModel.getAddressesByAddressTransactionsResponse403,
      404: AddressesModel.getAddressesByAddressTransactionsResponse404,
      418: AddressesModel.getAddressesByAddressTransactionsResponse418,
      429: AddressesModel.getAddressesByAddressTransactionsResponse429,
      500: AddressesModel.getAddressesByAddressTransactionsResponse500,
    },
    detail: {
      tags: ['Cardano » Addresses'],
      summary: 'Address transactions',
      description: 'Transactions on the address.',
      operationId: 'getAddressesByAddressTransactions',
    },
  })
