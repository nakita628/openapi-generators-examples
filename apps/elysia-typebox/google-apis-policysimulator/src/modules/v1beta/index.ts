import { Elysia } from 'elysia'
import {
  GoogleLongrunningListOperationsResponseSchema,
  GoogleLongrunningOperationSchema,
  GoogleRpcStatusSchema,
} from '../../components/schemas'
import { V1betaModel } from './model'

export const v1beta = new Elysia()
  .model({
    GoogleLongrunningListOperationsResponse: GoogleLongrunningListOperationsResponseSchema,
    GoogleLongrunningOperation: GoogleLongrunningOperationSchema,
    GoogleRpcStatus: GoogleRpcStatusSchema,
  })
  .get('/v1beta/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.policysimulatorProjectsLocationsReplaysOperationsListParams,
    query: V1betaModel.policysimulatorProjectsLocationsReplaysOperationsListQuery,
    response: { 200: 'GoogleLongrunningListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'policysimulator.projects.locations.replays.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
