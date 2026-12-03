import { Elysia, t } from 'elysia'
import { ForgotPasswordModel } from './model'

export const forgotPassword = new Elysia()
  .put('/forgot-password', ({ body }) => { throw new Error('Not implemented') }, {
    body: ForgotPasswordModel.ForgotPasswordBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Forgot Account'],
      summary: 'Forgot Password',
      operationId: 'Forgot Password',
    },
  })
  .put('/forgot-password/verify', ({ body }) => { throw new Error('Not implemented') }, {
    body: ForgotPasswordModel.VerifyForgotPasswordBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Forgot Account'],
      summary: 'Verify Forgot Password',
      operationId: 'Verify Forgot Password',
    },
  })
