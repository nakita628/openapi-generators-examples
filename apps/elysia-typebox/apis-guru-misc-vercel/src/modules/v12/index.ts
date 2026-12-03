import { Elysia, t } from 'elysia'
import { V12Model } from './model'

export const v12 = new Elysia().patch('/v12/deployments/:id/cancel', ({ params, query }) => { throw new Error('Not implemented') }, {
  params: V12Model.cancelDeploymentParams,
  query: V12Model.cancelDeploymentQuery,
  response: {
    200: V12Model.cancelDeploymentResponse200,
    400: t.Void(),
    403: t.Void(),
    404: t.Void(),
  },
  detail: {
    tags: ['deployments'],
    summary: 'Cancel a deployment',
    description:
      'This endpoint allows you to cancel a deployment which is currently building, by supplying its `id` in the URL.',
    operationId: 'cancelDeployment',
    security: [{ bearerToken: [] }],
  },
})
