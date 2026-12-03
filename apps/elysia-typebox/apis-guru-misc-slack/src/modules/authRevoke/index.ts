import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AuthRevokeModel } from './model'

export const authRevoke = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .get('/auth.revoke', ({ query }) => { throw new Error('Not implemented') }, {
    query: AuthRevokeModel.auth_revokeQuery,
    response: {
      200: AuthRevokeModel.auth_revokeResponse200,
      default: AuthRevokeModel.auth_revokeResponsedefault,
    },
    detail: {
      tags: ['auth'],
      description: 'Revokes a token.',
      operationId: 'auth_revoke',
      security: [{ slackAuth: ['none'] }],
    },
  })
