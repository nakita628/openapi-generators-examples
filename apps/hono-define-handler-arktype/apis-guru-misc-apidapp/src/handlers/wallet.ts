import { Hono } from 'hono'
import {
  getWalletHandler,
  postWalletHandler,
  optionsWalletHandler,
  getWalletAccountHandler,
  postWalletAccountHandler,
  optionsWalletAccountHandler,
  getWalletAccountIdHandler,
  optionsWalletAccountIdHandler,
  postWalletAccountIdContractHandler,
  postWalletAccountIdErc20Handler,
  postWalletAccountIdPayHandler,
  optionsWalletAccountIdPayHandler,
} from '../routes'

export const walletHandler = new Hono()
  .get(
    '/wallet',
    getWalletHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wallet',
    postWalletHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .options(
    '/wallet',
    optionsWalletHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wallet/account',
    getWalletAccountHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wallet/account',
    postWalletAccountHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .options(
    '/wallet/account',
    optionsWalletAccountHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wallet/account/:id',
    getWalletAccountIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/wallet/account/:id',
    optionsWalletAccountIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wallet/account/:id/contract',
    postWalletAccountIdContractHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wallet/account/:id/erc20',
    postWalletAccountIdErc20Handler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wallet/account/:id/pay',
    postWalletAccountIdPayHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/wallet/account/:id/pay',
    optionsWalletAccountIdPayHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
