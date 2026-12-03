import { Elysia } from 'elysia'
import { TxModel } from './model'

export const tx = new Elysia().post('/tx/submit', () => { throw new Error('Not implemented') }, {
  response: {
    200: TxModel.postTxSubmitResponse200,
    400: TxModel.postTxSubmitResponse400,
    403: TxModel.postTxSubmitResponse403,
    404: TxModel.postTxSubmitResponse404,
    418: TxModel.postTxSubmitResponse418,
    425: TxModel.postTxSubmitResponse425,
    429: TxModel.postTxSubmitResponse429,
    500: TxModel.postTxSubmitResponse500,
  },
  detail: {
    tags: ['Cardano » Transactions'],
    summary: 'Submit a transaction',
    description:
      'Submit an already serialized transaction to the network.\n\n<p>\n  <span class="hosted">Hosted</span> Endpoint only available for hosted variant.\n</p>\n',
    operationId: 'postTxSubmit',
  },
})
