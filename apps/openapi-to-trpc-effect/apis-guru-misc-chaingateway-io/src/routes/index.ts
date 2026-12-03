import { initTRPC } from '@trpc/server'
import { clearAddressRouter } from './clear-address'
import { deleteAddressRouter } from './delete-address'
import { exportAddressRouter } from './export-address'
import { getBlockRouter } from './get-block'
import { getEthereumBalanceRouter } from './get-ethereum-balance'
import { getExchangeRateRouter } from './get-exchange-rate'
import { getGasPriceRouter } from './get-gas-price'
import { getLastBlockNumberRouter } from './get-last-block-number'
import { getTokenRouter } from './get-token'
import { getTokenBalanceRouter } from './get-token-balance'
import { getTransactionsRouter } from './get-transactions'
import { importAddressRouter } from './import-address'
import { listAddressesRouter } from './list-addresses'
import { listFailedIPNsRouter } from './list-failed-ip-ns'
import { listSubscribedAddressesRouter } from './list-subscribed-addresses'
import { newAddressRouter } from './new-address'
import { resendFailedIPNRouter } from './resend-failed-ipn'
import { sendEthereumRouter } from './send-ethereum'
import { sendTokenRouter } from './send-token'
import { subscribeAddressRouter } from './subscribe-address'
import { unsubscribeAddressRouter } from './unsubscribe-address'

const t = initTRPC.create()

export const appRouter = t.router({
  clearAddress: clearAddressRouter,
  deleteAddress: deleteAddressRouter,
  exportAddress: exportAddressRouter,
  getBlock: getBlockRouter,
  getEthereumBalance: getEthereumBalanceRouter,
  getExchangeRate: getExchangeRateRouter,
  getGasPrice: getGasPriceRouter,
  getLastBlockNumber: getLastBlockNumberRouter,
  getToken: getTokenRouter,
  getTokenBalance: getTokenBalanceRouter,
  getTransactions: getTransactionsRouter,
  importAddress: importAddressRouter,
  listAddresses: listAddressesRouter,
  listFailedIPNs: listFailedIPNsRouter,
  listSubscribedAddresses: listSubscribedAddressesRouter,
  newAddress: newAddressRouter,
  resendFailedIPN: resendFailedIPNRouter,
  sendEthereum: sendEthereumRouter,
  sendToken: sendTokenRouter,
  subscribeAddress: subscribeAddressRouter,
  unsubscribeAddress: unsubscribeAddressRouter,
})
