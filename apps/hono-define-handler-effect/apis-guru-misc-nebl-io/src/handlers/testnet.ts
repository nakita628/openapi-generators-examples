import { Hono } from 'hono'
import {
  getTestnetFaucetHandler,
  getTestnetInsAddrAddressHandler,
  getTestnetInsAddrAddressBalanceHandler,
  getTestnetInsAddrAddressTotalReceivedHandler,
  getTestnetInsAddrAddressTotalSentHandler,
  getTestnetInsAddrAddressUnconfirmedBalanceHandler,
  getTestnetInsAddrAddressUtxoHandler,
  getTestnetInsBlockIndexBlockindexHandler,
  getTestnetInsBlockBlockhashHandler,
  getTestnetInsRawtxTxidHandler,
  getTestnetInsStatusHandler,
  getTestnetInsSyncHandler,
  postTestnetInsTxSendHandler,
  getTestnetInsTxTxidHandler,
  getTestnetInsTxsHandler,
  getTestnetNtp1AddressinfoAddressHandler,
  postTestnetNtp1BroadcastHandler,
  postTestnetNtp1BurntokenHandler,
  postTestnetNtp1IssueHandler,
  postTestnetNtp1SendtokenHandler,
  getTestnetNtp1StakeholdersTokenidHandler,
  getTestnetNtp1TokenidTokensymbolHandler,
  getTestnetNtp1TokenmetadataTokenidHandler,
  getTestnetNtp1TokenmetadataTokenidUtxoHandler,
  getTestnetNtp1TransactioninfoTxidHandler,
} from '../routes'

export const testnetHandler = new Hono()
  .get(
    '/testnet/faucet',
    getTestnetFaucetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/testnet/ins/addr/:address',
    getTestnetInsAddrAddressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/testnet/ins/addr/:address/balance',
    getTestnetInsAddrAddressBalanceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/testnet/ins/addr/:address/totalReceived',
    getTestnetInsAddrAddressTotalReceivedHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/testnet/ins/addr/:address/totalSent',
    getTestnetInsAddrAddressTotalSentHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/testnet/ins/addr/:address/unconfirmedBalance',
    getTestnetInsAddrAddressUnconfirmedBalanceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/testnet/ins/addr/:address/utxo',
    getTestnetInsAddrAddressUtxoHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/testnet/ins/block-index/:blockindex',
    getTestnetInsBlockIndexBlockindexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/testnet/ins/block/:blockhash',
    getTestnetInsBlockBlockhashHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/testnet/ins/rawtx/:txid',
    getTestnetInsRawtxTxidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/testnet/ins/status',
    getTestnetInsStatusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/testnet/ins/sync',
    getTestnetInsSyncHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/testnet/ins/tx/send',
    postTestnetInsTxSendHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/testnet/ins/tx/:txid',
    getTestnetInsTxTxidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/testnet/ins/txs',
    getTestnetInsTxsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/testnet/ntp1/addressinfo/:address',
    getTestnetNtp1AddressinfoAddressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/testnet/ntp1/broadcast',
    postTestnetNtp1BroadcastHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/testnet/ntp1/burntoken',
    postTestnetNtp1BurntokenHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/testnet/ntp1/issue',
    postTestnetNtp1IssueHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/testnet/ntp1/sendtoken',
    postTestnetNtp1SendtokenHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/testnet/ntp1/stakeholders/:tokenid',
    getTestnetNtp1StakeholdersTokenidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/testnet/ntp1/tokenid/:tokensymbol',
    getTestnetNtp1TokenidTokensymbolHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/testnet/ntp1/tokenmetadata/:tokenid',
    getTestnetNtp1TokenmetadataTokenidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/testnet/ntp1/tokenmetadata/:tokenid/:utxo',
    getTestnetNtp1TokenmetadataTokenidUtxoHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/testnet/ntp1/transactioninfo/:txid',
    getTestnetNtp1TransactioninfoTxidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
