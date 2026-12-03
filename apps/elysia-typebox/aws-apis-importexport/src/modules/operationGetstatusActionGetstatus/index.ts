import { Elysia, t } from 'elysia'
import { OperationGetstatusActionGetstatusModel } from './model'

export const operationGetstatusActionGetstatus = new Elysia()
  .get('/#Operation=GetStatus&Action=GetStatus', ({ query }) => { throw new Error('Not implemented') }, {
    query: OperationGetstatusActionGetstatusModel.GET_GetStatusQuery,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'This operation returns information about a job, including where the job is in the processing pipeline, the status of the results, and the signature value associated with the job. You can only return information about jobs you own.',
      operationId: 'GET_GetStatus',
    },
  })
  .post('/#Operation=GetStatus&Action=GetStatus', ({ query }) => { throw new Error('Not implemented') }, {
    query: OperationGetstatusActionGetstatusModel.POST_GetStatusQuery,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'This operation returns information about a job, including where the job is in the processing pipeline, the status of the results, and the signature value associated with the job. You can only return information about jobs you own.',
      operationId: 'POST_GetStatus',
    },
  })
