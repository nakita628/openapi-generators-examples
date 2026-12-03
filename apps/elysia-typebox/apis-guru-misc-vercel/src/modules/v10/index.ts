import { Elysia, t } from 'elysia'
import { V10Model } from './model'

export const v10 = new Elysia().post(
  '/v10/projects/:idOrName/env',
  ({ params, query, body }) => { throw new Error('Not implemented') },
  {
    params: V10Model.createProjectEnvParams,
    query: V10Model.createProjectEnvQuery,
    body: V10Model.createProjectEnvBody,
    response: {
      200: V10Model.createProjectEnvResponse200,
      201: V10Model.createProjectEnvResponse201,
      400: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'Create one or more environment variables',
      description:
        'Create one ore more environment variables for a project by passing its `key`, `value`, `type` and `target` and by specifying the project by either passing the project `id` or `name` in the URL.',
      operationId: 'createProjectEnv',
      security: [{ bearerToken: [] }],
    },
  },
)
