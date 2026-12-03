import { Elysia } from 'elysia'
import {
  MempoolAddressesContentSchema,
  MempoolContentSchema,
  MempoolTxContentSchema,
} from '../../components/schemas'
import { MempoolModel } from './model'

export const mempool = new Elysia()
  .model({
    MempoolAddressesContent: MempoolAddressesContentSchema,
    MempoolContent: MempoolContentSchema,
    MempoolTxContent: MempoolTxContentSchema,
  })
  .get('/mempool', ({ query }) => { throw new Error('Not implemented') }, {
    query: MempoolModel.getMempoolQuery,
    response: {
      200: 'MempoolContent',
      400: MempoolModel.getMempoolResponse400,
      403: MempoolModel.getMempoolResponse403,
      404: MempoolModel.getMempoolResponse404,
      418: MempoolModel.getMempoolResponse418,
      429: MempoolModel.getMempoolResponse429,
      500: MempoolModel.getMempoolResponse500,
    },
    detail: {
      tags: ['Cardano » Mempool'],
      summary: 'Mempool',
      description:
        'Return transactions that are currently stored in Blockfrost mempool,\nwaiting to be included in a newly minted block.\nShows only transactions submitted via Blockfrost.io.\n\n<p>\n  <span class="hosted">Hosted</span> Endpoint only available for hosted variant.\n</p>\n',
      operationId: 'getMempool',
    },
  })
  .get('/mempool/:hash', ({ params }) => { throw new Error('Not implemented') }, {
    params: MempoolModel.getMempoolByHashParams,
    response: {
      200: 'MempoolTxContent',
      400: MempoolModel.getMempoolByHashResponse400,
      403: MempoolModel.getMempoolByHashResponse403,
      404: MempoolModel.getMempoolByHashResponse404,
      418: MempoolModel.getMempoolByHashResponse418,
      429: MempoolModel.getMempoolByHashResponse429,
      500: MempoolModel.getMempoolByHashResponse500,
    },
    detail: {
      tags: ['Cardano » Mempool'],
      summary: 'Specific transaction in the mempool',
      description:
        'Return content of the requested transaction.\n\n<p>\n  <span class="hosted">Hosted</span> Endpoint only available for hosted variant.\n</p>\n',
      operationId: 'getMempoolByHash',
    },
  })
  .get('/mempool/addresses/:address', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MempoolModel.getMempoolAddressesByAddressParams,
    query: MempoolModel.getMempoolAddressesByAddressQuery,
    response: {
      200: 'MempoolAddressesContent',
      400: MempoolModel.getMempoolAddressesByAddressResponse400,
      403: MempoolModel.getMempoolAddressesByAddressResponse403,
      404: MempoolModel.getMempoolAddressesByAddressResponse404,
      418: MempoolModel.getMempoolAddressesByAddressResponse418,
      429: MempoolModel.getMempoolAddressesByAddressResponse429,
      500: MempoolModel.getMempoolAddressesByAddressResponse500,
    },
    detail: {
      tags: ['Cardano » Mempool'],
      summary: 'Mempool by address',
      description:
        'List of mempool transactions where at least one of the transaction inputs or outputs belongs to the address.\nShows only transactions submitted via Blockfrost.io.\n\n<p>\n  <span class="hosted">Hosted</span> Endpoint only available for hosted variant.\n</p>\n',
      operationId: 'getMempoolAddressesByAddress',
    },
  })
