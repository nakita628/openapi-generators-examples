import { Elysia, t } from 'elysia'
import { ActionRebuildenvironmentModel } from './model'

export const actionRebuildenvironment = new Elysia()
  .get('/#Action=RebuildEnvironment', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRebuildenvironmentModel.GET_RebuildEnvironmentQuery,
    headers: ActionRebuildenvironmentModel.GET_RebuildEnvironmentHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes and recreates all of the AWS resources (for example: the Auto Scaling group, load balancer, etc.) for a specified environment and forces a restart.',
      operationId: 'GET_RebuildEnvironment',
    },
  })
  .post('/#Action=RebuildEnvironment', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRebuildenvironmentModel.POST_RebuildEnvironmentQuery,
    headers: ActionRebuildenvironmentModel.POST_RebuildEnvironmentHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes and recreates all of the AWS resources (for example: the Auto Scaling group, load balancer, etc.) for a specified environment and forces a restart.',
      operationId: 'POST_RebuildEnvironment',
    },
  })
