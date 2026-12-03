import { Elysia } from 'elysia'
import { EmptySchema } from '../../components/schemas'
import { WalletModel } from './model'

export const wallet = new Elysia()
  .model({ Empty: EmptySchema })
  .get('/wallet', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Empty' },
    detail: { tags: [], description: 'Get current account balance', operationId: 'getWallet' },
  })
  .post('/wallet', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Empty' },
    detail: { tags: [], description: 'Create personal wallet', operationId: 'postWallet' },
  })
  .options('/wallet', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsWallet' },
  })
  .get('/wallet/account', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'getWalletAccount' },
  })
  .post('/wallet/account', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'postWalletAccount' },
  })
  .options('/wallet/account', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsWalletAccount' },
  })
  .get('/wallet/account/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WalletModel.getWalletAccountByIdParams,
    response: { 200: 'Empty' },
    detail: { tags: [], description: 'Get account balance', operationId: 'getWalletAccountById' },
  })
  .options('/wallet/account/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WalletModel.optionsWalletAccountByIdParams,
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsWalletAccountById' },
  })
  .post('/wallet/account/:id/contract', ({ params }) => { throw new Error('Not implemented') }, {
    params: WalletModel.postWalletAccountByIdContractParams,
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'postWalletAccountByIdContract' },
  })
  .post('/wallet/account/:id/erc20', ({ params }) => { throw new Error('Not implemented') }, {
    params: WalletModel.postWalletAccountByIdErc20Params,
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'postWalletAccountByIdErc20' },
  })
  .post('/wallet/account/:id/pay', ({ params }) => { throw new Error('Not implemented') }, {
    params: WalletModel.postWalletAccountByIdPayParams,
    response: { 200: 'Empty' },
    detail: {
      tags: [],
      description: 'Send payment from the account held within the wallet',
      operationId: 'postWalletAccountByIdPay',
    },
  })
  .options('/wallet/account/:id/pay', ({ params }) => { throw new Error('Not implemented') }, {
    params: WalletModel.optionsWalletAccountByIdPayParams,
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsWalletAccountByIdPay' },
  })
