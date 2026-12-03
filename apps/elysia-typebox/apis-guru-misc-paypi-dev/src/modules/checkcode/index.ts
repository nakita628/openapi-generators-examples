import { Elysia } from 'elysia'
import { CheckcodeModel } from './model'

export const checkcode = new Elysia().post('/checkCode', ({ body }) => { throw new Error('Not implemented') }, {
  body: CheckcodeModel.postCheckCodeBody,
  response: {
    200: CheckcodeModel.postCheckCodeResponse200,
    401: CheckcodeModel.postCheckCodeResponse401,
    403: CheckcodeModel.postCheckCodeResponse403,
  },
  detail: {
    tags: [],
    summary: 'Check verification code',
    description:
      "Checks the user's emailed code is valid. \nIf this returns success=true, you can safely assume the user you are interacting with is the owner of that email address.\n",
    operationId: 'postCheckCode',
  },
})
