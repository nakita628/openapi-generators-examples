import { Elysia } from 'elysia'
import { SendcodeModel } from './model'

export const sendcode = new Elysia().post('/sendCode', ({ body }) => { throw new Error('Not implemented') }, {
  body: SendcodeModel.postSendCodeBody,
  response: {
    200: SendcodeModel.postSendCodeResponse200,
    400: SendcodeModel.postSendCodeResponse400,
    401: SendcodeModel.postSendCodeResponse401,
  },
  detail: {
    tags: [],
    summary: 'Send verification code',
    description:
      "This request send's a code to the given email address, which should be returned to check it is correct.",
    operationId: 'postSendCode',
  },
})
