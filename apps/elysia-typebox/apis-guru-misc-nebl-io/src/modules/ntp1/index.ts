import { Elysia } from 'elysia'
import {
  ErrorSchema,
  BroadcastTxRequestSchema,
  BroadcastTxResponseSchema,
  BurnTokenRequestSchema,
  BurnTokenResponseSchema,
  GetAddressInfoResponseSchema,
  GetTokenHoldersResponseSchema,
  GetTokenIdResponseSchema,
  GetTokenMetadataResponseSchema,
  GetTransactionInfoResponseSchema,
  IssueTokenRequestSchema,
  IssueTokenResponseSchema,
  SendTokenRequestSchema,
  SendTokenResponseSchema,
} from '../../components/schemas'
import { Ntp1Model } from './model'

export const ntp1 = new Elysia()
  .model({
    Error: ErrorSchema,
    BroadcastTxRequest: BroadcastTxRequestSchema,
    BroadcastTxResponse: BroadcastTxResponseSchema,
    BurnTokenRequest: BurnTokenRequestSchema,
    BurnTokenResponse: BurnTokenResponseSchema,
    GetAddressInfoResponse: GetAddressInfoResponseSchema,
    GetTokenHoldersResponse: GetTokenHoldersResponseSchema,
    GetTokenIdResponse: GetTokenIdResponseSchema,
    GetTokenMetadataResponse: GetTokenMetadataResponseSchema,
    GetTransactionInfoResponse: GetTransactionInfoResponseSchema,
    IssueTokenRequest: IssueTokenRequestSchema,
    IssueTokenResponse: IssueTokenResponseSchema,
    SendTokenRequest: SendTokenRequestSchema,
    SendTokenResponse: SendTokenResponseSchema,
  })
  .get('/ntp1/addressinfo/:address', ({ params }) => { throw new Error('Not implemented') }, {
    params: Ntp1Model.getAddressInfoParams,
    response: { 200: 'GetAddressInfoResponse', default: 'Error' },
    detail: {
      tags: ['NTP1'],
      summary: 'Information On a Neblio Address',
      description: 'Returns both NEBL and NTP1 token UTXOs held at the given address.\n',
      operationId: 'getAddressInfo',
    },
  })
  .post('/ntp1/broadcast', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BroadcastTxRequest',
    response: { 200: 'BroadcastTxResponse', default: 'Error' },
    detail: {
      tags: ['NTP1'],
      summary: 'Broadcasts a signed raw transaction to the network',
      description:
        'Broadcasts a signed raw transaction to the network. If successful returns the txid of the broadcast trasnaction.\n',
      operationId: 'broadcastTx',
    },
  })
  .post('/ntp1/burntoken', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BurnTokenRequest',
    response: { 200: 'BurnTokenResponse', default: 'Error' },
    detail: {
      tags: ['NTP1'],
      summary: 'Builds a transaction that burns an NTP1 Token',
      description:
        'Builds an unsigned raw transaction that burns an NTP1 token on the Neblio blockchain.\n',
      operationId: 'burnToken',
    },
  })
  .post('/ntp1/issue', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IssueTokenRequest',
    response: { 200: 'IssueTokenResponse', default: 'Error' },
    detail: {
      tags: ['NTP1'],
      summary: 'Builds a transaction that issues a new NTP1 Token',
      description:
        'Builds an unsigned raw transaction that issues a new NTP1 token on the Neblio blockchain.\n',
      operationId: 'issueToken',
    },
  })
  .post('/ntp1/sendtoken', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SendTokenRequest',
    response: { 200: 'SendTokenResponse', default: 'Error' },
    detail: {
      tags: ['NTP1'],
      summary: 'Builds a transaction that sends an NTP1 Token',
      description:
        'Builds an unsigned raw transaction that sends an NTP1 token on the Neblio blockchain.\n',
      operationId: 'sendToken',
    },
  })
  .get('/ntp1/stakeholders/:tokenid', ({ params }) => { throw new Error('Not implemented') }, {
    params: Ntp1Model.getTokenHoldersParams,
    response: { 200: 'GetTokenHoldersResponse', default: 'Error' },
    detail: {
      tags: ['NTP1'],
      summary: 'Get Addresses Holding a Token',
      description: 'Returns the the the addresses holding a token and how many tokens are held\n',
      operationId: 'getTokenHolders',
    },
  })
  .get('/ntp1/tokenid/:tokensymbol', ({ params }) => { throw new Error('Not implemented') }, {
    params: Ntp1Model.getTokenIdParams,
    response: { 200: 'GetTokenIdResponse' },
    detail: {
      tags: ['NTP1'],
      summary: 'Returns the tokenId representing a token',
      description:
        'Translates a token symbol to a tokenId if a token exists with that symbol on the network\n',
      operationId: 'getTokenId',
    },
  })
  .get('/ntp1/tokenmetadata/:tokenid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: Ntp1Model.getTokenMetadataParams,
    query: Ntp1Model.getTokenMetadataQuery,
    response: { 200: 'GetTokenMetadataResponse', default: 'Error' },
    detail: {
      tags: ['NTP1'],
      summary: 'Get Metadata of Token',
      description: 'Returns the metadata associated with a token.\n',
      operationId: 'getTokenMetadata',
    },
  })
  .get('/ntp1/tokenmetadata/:tokenid/:utxo', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: Ntp1Model.getTokenMetadataOfUtxoParams,
    query: Ntp1Model.getTokenMetadataOfUtxoQuery,
    response: { 200: 'GetTokenMetadataResponse', default: 'Error' },
    detail: {
      tags: ['NTP1'],
      summary: 'Get UTXO Metadata of Token',
      description:
        'Returns the metadata associated with a token for that specific utxo instead of the issuance transaction.\n',
      operationId: 'getTokenMetadataOfUtxo',
    },
  })
  .get('/ntp1/transactioninfo/:txid', ({ params }) => { throw new Error('Not implemented') }, {
    params: Ntp1Model.getTransactionInfoParams,
    response: { 200: 'GetTransactionInfoResponse', default: 'Error' },
    detail: {
      tags: ['NTP1'],
      summary: 'Information On an NTP1 Transaction',
      description: 'Returns detailed information regarding an NTP1 transaction.\n',
      operationId: 'getTransactionInfo',
    },
  })
