import { Elysia } from 'elysia'
import {
  ErrorSchema,
  BroadcastTxRequestSchema,
  BroadcastTxResponseSchema,
  BurnTokenRequestSchema,
  BurnTokenResponseSchema,
  GetAddressBalanceResponseSchema,
  GetAddressInfoResponseSchema,
  GetAddressResponseSchema,
  GetAddressTotalReceivedResponseSchema,
  GetAddressTotalSentResponseSchema,
  GetAddressUnconfirmedBalanceResponseSchema,
  GetAddressUtxosResponseSchema,
  GetBlockIndexResponseSchema,
  GetBlockResponseSchema,
  GetFaucetResponseSchema,
  GetRawTxResponseSchema,
  GetStatusResponseSchema,
  GetSyncResponseSchema,
  GetTokenHoldersResponseSchema,
  GetTokenIdResponseSchema,
  GetTokenMetadataResponseSchema,
  GetTransactionInfoResponseSchema,
  GetTxResponseSchema,
  GetTxsResponseSchema,
  IssueTokenRequestSchema,
  IssueTokenResponseSchema,
  SendTokenRequestSchema,
  SendTokenResponseSchema,
  SendTxRequestSchema,
} from '../../components/schemas'
import { TestnetModel } from './model'

export const testnet = new Elysia()
  .model({
    Error: ErrorSchema,
    BroadcastTxRequest: BroadcastTxRequestSchema,
    BroadcastTxResponse: BroadcastTxResponseSchema,
    BurnTokenRequest: BurnTokenRequestSchema,
    BurnTokenResponse: BurnTokenResponseSchema,
    GetAddressBalanceResponse: GetAddressBalanceResponseSchema,
    GetAddressInfoResponse: GetAddressInfoResponseSchema,
    GetAddressResponse: GetAddressResponseSchema,
    GetAddressTotalReceivedResponse: GetAddressTotalReceivedResponseSchema,
    GetAddressTotalSentResponse: GetAddressTotalSentResponseSchema,
    GetAddressUnconfirmedBalanceResponse: GetAddressUnconfirmedBalanceResponseSchema,
    GetAddressUtxosResponse: GetAddressUtxosResponseSchema,
    GetBlockIndexResponse: GetBlockIndexResponseSchema,
    GetBlockResponse: GetBlockResponseSchema,
    GetFaucetResponse: GetFaucetResponseSchema,
    GetRawTxResponse: GetRawTxResponseSchema,
    GetStatusResponse: GetStatusResponseSchema,
    GetSyncResponse: GetSyncResponseSchema,
    GetTokenHoldersResponse: GetTokenHoldersResponseSchema,
    GetTokenIdResponse: GetTokenIdResponseSchema,
    GetTokenMetadataResponse: GetTokenMetadataResponseSchema,
    GetTransactionInfoResponse: GetTransactionInfoResponseSchema,
    GetTxResponse: GetTxResponseSchema,
    GetTxsResponse: GetTxsResponseSchema,
    IssueTokenRequest: IssueTokenRequestSchema,
    IssueTokenResponse: IssueTokenResponseSchema,
    SendTokenRequest: SendTokenRequestSchema,
    SendTokenResponse: SendTokenResponseSchema,
    SendTxRequest: SendTxRequestSchema,
  })
  .get('/testnet/faucet', ({ query }) => { throw new Error('Not implemented') }, {
    query: TestnetModel.testnet_getFaucetQuery,
    response: { 200: 'GetFaucetResponse' },
    detail: {
      tags: ['Testnet-Faucet'],
      summary: 'Withdraws testnet NEBL to the specified address',
      description:
        'Withdraw testnet NEBL to your Neblio Testnet address. By default amount is 1500000000 or 15 NEBL and has a max of 50 NEBL. Only 2 withdrawals allowed per 24 hour period.\n',
      operationId: 'testnet_getFaucet',
    },
  })
  .get('/testnet/ins/addr/:address', ({ params }) => { throw new Error('Not implemented') }, {
    params: TestnetModel.testnet_getAddressParams,
    response: { 200: 'GetAddressResponse' },
    detail: {
      tags: ['Testnet-Insight'],
      summary: 'Returns address object',
      description: 'Returns NEBL address object containing information on a specific address',
      operationId: 'testnet_getAddress',
    },
  })
  .get('/testnet/ins/addr/:address/balance', ({ params }) => { throw new Error('Not implemented') }, {
    params: TestnetModel.testnet_getAddressBalanceParams,
    response: { 200: 'GetAddressBalanceResponse' },
    detail: {
      tags: ['Testnet-Insight'],
      summary: 'Returns address balance in sats',
      description: 'Returns NEBL address balance in satoshis',
      operationId: 'testnet_getAddressBalance',
    },
  })
  .get('/testnet/ins/addr/:address/totalReceived', ({ params }) => { throw new Error('Not implemented') }, {
    params: TestnetModel.testnet_getAddressTotalReceivedParams,
    response: { 200: 'GetAddressTotalReceivedResponse' },
    detail: {
      tags: ['Testnet-Insight'],
      summary: 'Returns total received by address in sats',
      description: 'Returns total NEBL received by address in satoshis',
      operationId: 'testnet_getAddressTotalReceived',
    },
  })
  .get('/testnet/ins/addr/:address/totalSent', ({ params }) => { throw new Error('Not implemented') }, {
    params: TestnetModel.testnet_getAddressTotalSentParams,
    response: { 200: 'GetAddressTotalSentResponse' },
    detail: {
      tags: ['Testnet-Insight'],
      summary: 'Returns total sent by address in sats',
      description: 'Returns total NEBL sent by address in satoshis',
      operationId: 'testnet_getAddressTotalSent',
    },
  })
  .get('/testnet/ins/addr/:address/unconfirmedBalance', ({ params }) => { throw new Error('Not implemented') }, {
    params: TestnetModel.testnet_getAddressUnconfirmedBalanceParams,
    response: { 200: 'GetAddressUnconfirmedBalanceResponse' },
    detail: {
      tags: ['Testnet-Insight'],
      summary: 'Returns address unconfirmed balance in sats',
      description: 'Returns NEBL address unconfirmed balance in satoshis',
      operationId: 'testnet_getAddressUnconfirmedBalance',
    },
  })
  .get('/testnet/ins/addr/:address/utxo', ({ params }) => { throw new Error('Not implemented') }, {
    params: TestnetModel.testnet_getAddressUtxosParams,
    response: { 200: 'GetAddressUtxosResponse' },
    detail: {
      tags: ['Testnet-Insight'],
      summary: 'Returns all UTXOs at a given address',
      description: 'Returns information on each Unspent Transaction Output contained at an address',
      operationId: 'testnet_getAddressUtxos',
    },
  })
  .get('/testnet/ins/block-index/:blockindex', ({ params }) => { throw new Error('Not implemented') }, {
    params: TestnetModel.testnet_getBlockIndexParams,
    response: { 200: 'GetBlockIndexResponse' },
    detail: {
      tags: ['Testnet-Insight'],
      summary: 'Returns block hash of block',
      description: 'Returns the block hash of a block at a given block index',
      operationId: 'testnet_getBlockIndex',
    },
  })
  .get('/testnet/ins/block/:blockhash', ({ params }) => { throw new Error('Not implemented') }, {
    params: TestnetModel.testnet_getBlockParams,
    response: { 200: 'GetBlockResponse' },
    detail: {
      tags: ['Testnet-Insight'],
      summary: 'Returns information regarding a Neblio block',
      description: 'Returns blockchain data for a given block based upon the block hash',
      operationId: 'testnet_getBlock',
    },
  })
  .get('/testnet/ins/rawtx/:txid', ({ params }) => { throw new Error('Not implemented') }, {
    params: TestnetModel.testnet_getRawTxParams,
    response: { 200: 'GetRawTxResponse' },
    detail: {
      tags: ['Testnet-Insight'],
      summary: 'Returns raw transaction hex',
      description: 'Returns raw transaction hex representing a NEBL transaction',
      operationId: 'testnet_getRawTx',
    },
  })
  .get('/testnet/ins/status', ({ query }) => { throw new Error('Not implemented') }, {
    query: TestnetModel.testnet_getStatusQuery,
    response: { 200: 'GetStatusResponse' },
    detail: {
      tags: ['Testnet-Insight'],
      summary: 'Utility API for calling several blockchain node functions',
      description:
        'Utility API for calling several blockchain node functions - getInfo, getDifficulty, getBestBlockHash, getLastBlockHash',
      operationId: 'testnet_getStatus',
    },
  })
  .get('/testnet/ins/sync', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GetSyncResponse' },
    detail: {
      tags: ['Testnet-Insight'],
      summary: 'Get node sync status',
      description: "Returns information on the node's sync progress",
      operationId: 'testnet_getSync',
    },
  })
  .post('/testnet/ins/tx/send', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SendTxRequest',
    response: { 200: 'BroadcastTxResponse', default: 'Error' },
    detail: {
      tags: ['Testnet-Insight'],
      summary: 'Broadcasts a signed raw transaction to the network (not NTP1 specific)',
      description:
        'Broadcasts a signed raw transaction to the network. If successful returns the txid of the broadcast trasnaction.\n',
      operationId: 'testnet_sendTx',
    },
  })
  .get('/testnet/ins/tx/:txid', ({ params }) => { throw new Error('Not implemented') }, {
    params: TestnetModel.testnet_getTxParams,
    response: { 200: 'GetTxResponse' },
    detail: {
      tags: ['Testnet-Insight'],
      summary: 'Returns transaction object',
      description: 'Returns NEBL transaction object representing a NEBL transaction',
      operationId: 'testnet_getTx',
    },
  })
  .get('/testnet/ins/txs', ({ query }) => { throw new Error('Not implemented') }, {
    query: TestnetModel.testnet_getTxsQuery,
    response: { 200: 'GetTxsResponse' },
    detail: {
      tags: ['Testnet-Insight'],
      summary: 'Get transactions by block or address',
      description: 'Returns all transactions by block or address',
      operationId: 'testnet_getTxs',
    },
  })
  .get('/testnet/ntp1/addressinfo/:address', ({ params }) => { throw new Error('Not implemented') }, {
    params: TestnetModel.testnet_getAddressInfoParams,
    response: { 200: 'GetAddressInfoResponse', default: 'Error' },
    detail: {
      tags: ['Testnet-NTP1'],
      summary: 'Information On a Neblio Address',
      description: 'Returns both NEBL and NTP1 token UTXOs held at the given address.\n',
      operationId: 'testnet_getAddressInfo',
    },
  })
  .post('/testnet/ntp1/broadcast', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BroadcastTxRequest',
    response: { 200: 'BroadcastTxResponse', default: 'Error' },
    detail: {
      tags: ['Testnet-NTP1'],
      summary: 'Broadcasts a signed raw transaction to the network',
      description:
        'Broadcasts a signed raw transaction to the network. If successful returns the txid of the broadcast trasnaction.\n',
      operationId: 'testnet_broadcastTx',
    },
  })
  .post('/testnet/ntp1/burntoken', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BurnTokenRequest',
    response: { 200: 'BurnTokenResponse', default: 'Error' },
    detail: {
      tags: ['Testnet-NTP1'],
      summary: 'Builds a transaction that burns an NTP1 Token',
      description:
        'Builds an unsigned raw transaction that burns an NTP1 token on the Neblio blockchain.\n',
      operationId: 'testnet_burnToken',
    },
  })
  .post('/testnet/ntp1/issue', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IssueTokenRequest',
    response: { 200: 'IssueTokenResponse', default: 'Error' },
    detail: {
      tags: ['Testnet-NTP1'],
      summary: 'Builds a transaction that issues a new NTP1 Token',
      description:
        'Builds an unsigned raw transaction that issues a new NTP1 token on the Neblio blockchain.\n',
      operationId: 'testnet_issueToken',
    },
  })
  .post('/testnet/ntp1/sendtoken', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SendTokenRequest',
    response: { 200: 'SendTokenResponse', default: 'Error' },
    detail: {
      tags: ['Testnet-NTP1'],
      summary: 'Builds a transaction that sends an NTP1 Token',
      description:
        'Builds an unsigned raw transaction that sends an NTP1 token on the Neblio blockchain.\n',
      operationId: 'testnet_sendToken',
    },
  })
  .get('/testnet/ntp1/stakeholders/:tokenid', ({ params }) => { throw new Error('Not implemented') }, {
    params: TestnetModel.testnet_getTokenHoldersParams,
    response: { 200: 'GetTokenHoldersResponse', default: 'Error' },
    detail: {
      tags: ['Testnet-NTP1'],
      summary: 'Get Addresses Holding a Token',
      description: 'Returns the the the addresses holding a token and how many tokens are held\n',
      operationId: 'testnet_getTokenHolders',
    },
  })
  .get('/testnet/ntp1/tokenid/:tokensymbol', ({ params }) => { throw new Error('Not implemented') }, {
    params: TestnetModel.testnet_getTokenIdParams,
    response: { 200: 'GetTokenIdResponse' },
    detail: {
      tags: ['Testnet-NTP1'],
      summary: 'Returns the tokenId representing a token',
      description:
        'Translates a token symbol to a tokenId if a token exists with that symbol on the network\n',
      operationId: 'testnet_getTokenId',
    },
  })
  .get('/testnet/ntp1/tokenmetadata/:tokenid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TestnetModel.testnet_getTokenMetadataParams,
    query: TestnetModel.testnet_getTokenMetadataQuery,
    response: { 200: 'GetTokenMetadataResponse', default: 'Error' },
    detail: {
      tags: ['Testnet-NTP1'],
      summary: 'Get Metadata of Token',
      description: 'Returns the metadata associated with a token.\n',
      operationId: 'testnet_getTokenMetadata',
    },
  })
  .get('/testnet/ntp1/tokenmetadata/:tokenid/:utxo', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TestnetModel.testnet_getTokenMetadataOfUtxoParams,
    query: TestnetModel.testnet_getTokenMetadataOfUtxoQuery,
    response: { 200: 'GetTokenMetadataResponse', default: 'Error' },
    detail: {
      tags: ['Testnet-NTP1'],
      summary: 'Get UTXO Metadata of Token',
      description:
        'Returns the metadata associated with a token for that specific utxo instead of the issuance transaction.\n',
      operationId: 'testnet_getTokenMetadataOfUtxo',
    },
  })
  .get('/testnet/ntp1/transactioninfo/:txid', ({ params }) => { throw new Error('Not implemented') }, {
    params: TestnetModel.testnet_getTransactionInfoParams,
    response: { 200: 'GetTransactionInfoResponse', default: 'Error' },
    detail: {
      tags: ['Testnet-NTP1'],
      summary: 'Information On an NTP1 Transaction',
      description: 'Returns detailed information regarding an NTP1 transaction.\n',
      operationId: 'testnet_getTransactionInfo',
    },
  })
