import { Elysia, t } from 'elysia'
import { ActionVerifyemailidentityModel } from './model'

export const actionVerifyemailidentity = new Elysia()
  .get('/#Action=VerifyEmailIdentity', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionVerifyemailidentityModel.GET_VerifyEmailIdentityQuery,
    headers: ActionVerifyemailidentityModel.GET_VerifyEmailIdentityHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Adds an email address to the list of identities for your Amazon SES account in the current AWS region and attempts to verify it. As a result of executing this operation, a verification email is sent to the specified address.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'GET_VerifyEmailIdentity',
    },
  })
  .post('/#Action=VerifyEmailIdentity', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionVerifyemailidentityModel.POST_VerifyEmailIdentityQuery,
    headers: ActionVerifyemailidentityModel.POST_VerifyEmailIdentityHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Adds an email address to the list of identities for your Amazon SES account in the current AWS region and attempts to verify it. As a result of executing this operation, a verification email is sent to the specified address.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'POST_VerifyEmailIdentity',
    },
  })
