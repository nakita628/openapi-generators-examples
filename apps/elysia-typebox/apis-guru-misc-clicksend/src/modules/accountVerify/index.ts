import { Elysia, t } from 'elysia'
import { AccountVerifyModel } from './model'

export const accountVerify = new Elysia()
  .put('/account-verify/send', ({ body }) => { throw new Error('Not implemented') }, {
    body: AccountVerifyModel.SendAccountActivationTokenBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Send account activation token',
      operationId: 'Send account activation token',
      security: [{ basic: [] }],
    },
  })
  .put('/account-verify/verify/:activation_token', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountVerifyModel.VerifyNewAccountParams,
    response: { 200: t.Void() },
    detail: { tags: ['Account'], summary: 'Verify new account', operationId: 'Verify new account' },
  })
