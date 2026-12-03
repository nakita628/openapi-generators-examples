import { Elysia, t } from 'elysia'
import { FlagJSONValueSchema } from '../../components/schemas'
import { V12Model } from './model'

export const v12 = new Elysia()
  .model({ FlagJSONValue: FlagJSONValueSchema })
  .patch('/v12/deployments/:id/cancel', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V12Model.cancelDeploymentParams,
    query: V12Model.cancelDeploymentQuery,
    response: {
      200: V12Model.cancelDeploymentResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['deployments'],
      summary: 'Cancel a deployment',
      description:
        "Cancels a deployment that is currently in progress, stopping the build before it completes. Use this to recover quickly from accidental deploys, wrong-branch pushes, or builds with known errors — without waiting for them to finish. Returns 400 if the deployment is no longer cancelable (already `READY`, `ERROR`, or `CANCELED`). Returns the updated deployment object with `readyState: 'CANCELED'` on success.",
      operationId: 'cancelDeployment',
      security: [{ bearerToken: [] }],
    },
  })
