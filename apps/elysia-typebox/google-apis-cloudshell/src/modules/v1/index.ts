import { Elysia } from 'elysia'
import { EmptySchema, EnvironmentSchema } from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({ Empty: EmptySchema, Environment: EnvironmentSchema })
  .get('/v1/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudshellUsersEnvironmentsGetParams,
    query: V1Model.cloudshellUsersEnvironmentsGetQuery,
    response: { 200: 'Environment' },
    detail: {
      tags: ['users'],
      description: 'Gets an environment. Returns NOT_FOUND if the environment does not exist.',
      operationId: 'cloudshell.users.environments.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudshellOperationsDeleteParams,
    query: V1Model.cloudshellOperationsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['operations'],
      description:
        "Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.",
      operationId: 'cloudshell.operations.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
