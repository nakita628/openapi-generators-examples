import { Elysia } from 'elysia'
import { UtilsAddressesXpubSchema } from '../../components/schemas'
import { UtilsModel } from './model'

export const utils = new Elysia()
  .model({ UtilsAddressesXpub: UtilsAddressesXpubSchema })
  .get('/utils/addresses/xpub/:xpub/:role/:index', ({ params }) => { throw new Error('Not implemented') }, {
    params: UtilsModel.getUtilsAddressesXpubByXpubByRoleByIndexParams,
    response: {
      200: 'UtilsAddressesXpub',
      400: UtilsModel.getUtilsAddressesXpubByXpubByRoleByIndexResponse400,
      403: UtilsModel.getUtilsAddressesXpubByXpubByRoleByIndexResponse403,
      404: UtilsModel.getUtilsAddressesXpubByXpubByRoleByIndexResponse404,
      418: UtilsModel.getUtilsAddressesXpubByXpubByRoleByIndexResponse418,
      429: UtilsModel.getUtilsAddressesXpubByXpubByRoleByIndexResponse429,
      500: UtilsModel.getUtilsAddressesXpubByXpubByRoleByIndexResponse500,
    },
    detail: {
      tags: ['Cardano » Utilities'],
      summary: 'Derive an address',
      description: 'Derive Shelley address from an xpub',
      operationId: 'getUtilsAddressesXpubByXpubByRoleByIndex',
    },
  })
  .post('/utils/txs/evaluate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: UtilsModel.postUtilsTxsEvaluateQuery,
    headers: UtilsModel.postUtilsTxsEvaluateHeaders,
    response: {
      200: UtilsModel.postUtilsTxsEvaluateResponse200,
      400: UtilsModel.postUtilsTxsEvaluateResponse400,
      403: UtilsModel.postUtilsTxsEvaluateResponse403,
      404: UtilsModel.postUtilsTxsEvaluateResponse404,
      418: UtilsModel.postUtilsTxsEvaluateResponse418,
      425: UtilsModel.postUtilsTxsEvaluateResponse425,
      429: UtilsModel.postUtilsTxsEvaluateResponse429,
      500: UtilsModel.postUtilsTxsEvaluateResponse500,
    },
    detail: {
      tags: ['Cardano » Utilities'],
      summary: 'Submit a transaction for execution units evaluation',
      description:
        'Submit an already serialized transaction to evaluate how much execution units it requires.\n\n<p>\n  <span class="hosted">Hosted</span> Endpoint only available for hosted variant.\n</p>\n',
      operationId: 'postUtilsTxsEvaluate',
    },
  })
  .post('/utils/txs/evaluate/utxos', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: UtilsModel.postUtilsTxsEvaluateUtxosQuery,
    headers: UtilsModel.postUtilsTxsEvaluateUtxosHeaders,
    body: UtilsModel.postUtilsTxsEvaluateUtxosBody,
    response: {
      200: UtilsModel.postUtilsTxsEvaluateUtxosResponse200,
      400: UtilsModel.postUtilsTxsEvaluateUtxosResponse400,
      403: UtilsModel.postUtilsTxsEvaluateUtxosResponse403,
      404: UtilsModel.postUtilsTxsEvaluateUtxosResponse404,
      418: UtilsModel.postUtilsTxsEvaluateUtxosResponse418,
      425: UtilsModel.postUtilsTxsEvaluateUtxosResponse425,
      429: UtilsModel.postUtilsTxsEvaluateUtxosResponse429,
      500: UtilsModel.postUtilsTxsEvaluateUtxosResponse500,
    },
    detail: {
      tags: ['Cardano » Utilities'],
      summary: 'Submit a transaction for execution units evaluation (additional UTXO set)',
      description:
        'Submit a JSON payload with transaction CBOR and additional UTXO set to evaluate how much execution units it requires.\n\n<p>\n  <span class="hosted">Hosted</span> Endpoint only available for hosted variant.\n</p>\n',
      operationId: 'postUtilsTxsEvaluateUtxos',
    },
  })
