import { Hono } from 'hono'
import {
  getV1betaAccountsAccountIdFundingWalletHandler,
  postV1betaAccountsAccountIdFundingWalletHandler,
  getV1betaAccountsAccountIdFundingWalletFundingDetailsHandler,
  getV1betaAccountsAccountIdFundingWalletRecipientBankHandler,
  postV1betaAccountsAccountIdFundingWalletRecipientBankHandler,
  deleteV1betaAccountsAccountIdFundingWalletRecipientBankHandler,
  getV1betaAccountsAccountIdFundingWalletTransfersHandler,
  getV1betaAccountsAccountIdFundingWalletTransfersTransferIdHandler,
  postV1betaAccountsAccountIdFundingWalletWithdrawalHandler,
  postV1betaAccountsFundingWalletHandler,
  postV1betaDemoBankingFundingHandler,
} from '../routes'

export const v1betaHandler = new Hono()
  .get(
    '/v1beta/accounts/:account_id/funding_wallet',
    getV1betaAccountsAccountIdFundingWalletHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/accounts/:account_id/funding_wallet',
    postV1betaAccountsAccountIdFundingWalletHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta/accounts/:account_id/funding_wallet/funding_details',
    getV1betaAccountsAccountIdFundingWalletFundingDetailsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta/accounts/:account_id/funding_wallet/recipient_bank',
    getV1betaAccountsAccountIdFundingWalletRecipientBankHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/accounts/:account_id/funding_wallet/recipient_bank',
    postV1betaAccountsAccountIdFundingWalletRecipientBankHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1beta/accounts/:account_id/funding_wallet/recipient_bank',
    deleteV1betaAccountsAccountIdFundingWalletRecipientBankHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta/accounts/:account_id/funding_wallet/transfers',
    getV1betaAccountsAccountIdFundingWalletTransfersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta/accounts/:account_id/funding_wallet/transfers/:transfer_id',
    getV1betaAccountsAccountIdFundingWalletTransfersTransferIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/accounts/:account_id/funding_wallet/withdrawal',
    postV1betaAccountsAccountIdFundingWalletWithdrawalHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/accounts/funding_wallet',
    postV1betaAccountsFundingWalletHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/demo/banking/funding',
    postV1betaDemoBankingFundingHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
