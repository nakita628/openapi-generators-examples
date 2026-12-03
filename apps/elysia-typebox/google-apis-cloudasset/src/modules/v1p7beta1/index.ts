import { Elysia } from 'elysia'
import { OperationSchema, StatusSchema } from '../../components/schemas'
import { V1p7beta1Model } from './model'

export const v1p7beta1 = new Elysia()
  .model({ Operation: OperationSchema, Status: StatusSchema })
  .get('/v1p7beta1/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1p7beta1Model.cloudassetOperationsGetParams,
    query: V1p7beta1Model.cloudassetOperationsGetQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['operations'],
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
      operationId: 'cloudasset.operations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
