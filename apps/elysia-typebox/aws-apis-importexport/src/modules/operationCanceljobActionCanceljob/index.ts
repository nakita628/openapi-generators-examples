import { Elysia, t } from 'elysia'
import { OperationCanceljobActionCanceljobModel } from './model'

export const operationCanceljobActionCanceljob = new Elysia()
  .get('/#Operation=CancelJob&Action=CancelJob', ({ query }) => { throw new Error('Not implemented') }, {
    query: OperationCanceljobActionCanceljobModel.GET_CancelJobQuery,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'This operation cancels a specified job. Only the job owner can cancel it. The operation fails if the job has already started or is complete.',
      operationId: 'GET_CancelJob',
    },
  })
  .post('/#Operation=CancelJob&Action=CancelJob', ({ query }) => { throw new Error('Not implemented') }, {
    query: OperationCanceljobActionCanceljobModel.POST_CancelJobQuery,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'This operation cancels a specified job. Only the job owner can cancel it. The operation fails if the job has already started or is complete.',
      operationId: 'POST_CancelJob',
    },
  })
