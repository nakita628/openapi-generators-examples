import { Hono } from 'hono'
import {
  getNtp1AddressinfoAddressHandler,
  postNtp1BroadcastHandler,
  postNtp1BurntokenHandler,
  postNtp1IssueHandler,
  postNtp1SendtokenHandler,
  getNtp1StakeholdersTokenidHandler,
  getNtp1TokenidTokensymbolHandler,
  getNtp1TokenmetadataTokenidHandler,
  getNtp1TokenmetadataTokenidUtxoHandler,
  getNtp1TransactioninfoTxidHandler,
} from '../routes'

export const ntp1Handler = new Hono()
  .get(
    '/ntp1/addressinfo/:address',
    getNtp1AddressinfoAddressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ntp1/broadcast',
    postNtp1BroadcastHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ntp1/burntoken',
    postNtp1BurntokenHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ntp1/issue',
    postNtp1IssueHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ntp1/sendtoken',
    postNtp1SendtokenHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ntp1/stakeholders/:tokenid',
    getNtp1StakeholdersTokenidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ntp1/tokenid/:tokensymbol',
    getNtp1TokenidTokensymbolHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ntp1/tokenmetadata/:tokenid',
    getNtp1TokenmetadataTokenidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ntp1/tokenmetadata/:tokenid/:utxo',
    getNtp1TokenmetadataTokenidUtxoHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ntp1/transactioninfo/:txid',
    getNtp1TransactioninfoTxidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
