import { Elysia, t } from 'elysia'
import { AccountsModel } from './model'

export const accounts = new Elysia()
  .get('/accounts', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AccountsModel.GetCurrentUserHeaders,
    response: { 200: t.Void() },
    detail: { tags: ['Accounts'], summary: 'Get current user', operationId: 'Get current user' },
  })
  .put('/accounts', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AccountsModel.UpdateUserHeaders,
    response: { 200: t.Void() },
    detail: { tags: ['Accounts'], summary: 'Update User', operationId: 'Update User' },
  })
  .post('/accounts', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AccountsModel.CreateANewAccountWithAnApplicationKeyHeaders,
    response: { 201: t.Void() },
    detail: {
      tags: ['Accounts'],
      summary: 'Create a new account with an application key',
      operationId: 'Create a new account with an application key',
    },
  })
  .post('/accounts/password', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AccountsModel.ForgetPasswordWithEmailHeaders,
    response: { 201: t.Void() },
    detail: {
      tags: ['Accounts'],
      summary: 'Forget password with email',
      operationId: 'Forget password with email',
    },
  })
  .get('/accounts/payment_methods', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AccountsModel.PaymentMethodsHeaders,
    response: { 200: t.Void() },
    detail: { tags: ['Accounts'], summary: 'Payment Methods', operationId: 'Payment Methods' },
  })
  .post('/accounts/settings', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AccountsModel.SettingsHeaders,
    response: { 200: t.Void() },
    detail: { tags: ['Accounts'], summary: 'Settings', operationId: 'Settings' },
  })
  .post('/accounts/sign_in', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AccountsModel.LoginWithEmailPasswordAndApplicationKeyHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Accounts'],
      summary: 'Login with email, password and application key',
      operationId: 'Login with email, password and application key',
    },
  })
  .put('/accounts/update_password', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AccountsModel.UpdatePasswordHeaders,
    response: { 200: t.Void() },
    detail: { tags: ['Accounts'], summary: 'Update Password', operationId: 'Update Password' },
  })
