import { Elysia, t } from 'elysia'
import { OperationUpdatejobActionUpdatejobModel } from './model'

export const operationUpdatejobActionUpdatejob = new Elysia()
  .get('/#Operation=UpdateJob&Action=UpdateJob', ({ query }) => { throw new Error('Not implemented') }, {
    query: OperationUpdatejobActionUpdatejobModel.GET_UpdateJobQuery,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
      487: t.Void(),
      488: t.Void(),
      489: t.Void(),
      490: t.Void(),
      491: t.Void(),
      492: t.Void(),
      493: t.Void(),
      494: t.Void(),
      495: t.Void(),
      496: t.Void(),
      497: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'You use this operation to change the parameters specified in the original manifest file by supplying a new manifest file. The manifest file attached to this request replaces the original manifest file. You can only use the operation after a CreateJob request but before the data transfer starts and you can only use it on jobs you own.',
      operationId: 'GET_UpdateJob',
    },
  })
  .post('/#Operation=UpdateJob&Action=UpdateJob', ({ query }) => { throw new Error('Not implemented') }, {
    query: OperationUpdatejobActionUpdatejobModel.POST_UpdateJobQuery,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
      487: t.Void(),
      488: t.Void(),
      489: t.Void(),
      490: t.Void(),
      491: t.Void(),
      492: t.Void(),
      493: t.Void(),
      494: t.Void(),
      495: t.Void(),
      496: t.Void(),
      497: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'You use this operation to change the parameters specified in the original manifest file by supplying a new manifest file. The manifest file attached to this request replaces the original manifest file. You can only use the operation after a CreateJob request but before the data transfer starts and you can only use it on jobs you own.',
      operationId: 'POST_UpdateJob',
    },
  })
