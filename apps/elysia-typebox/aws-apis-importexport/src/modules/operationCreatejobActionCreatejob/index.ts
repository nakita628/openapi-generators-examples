import { Elysia, t } from 'elysia'
import { OperationCreatejobActionCreatejobModel } from './model'

export const operationCreatejobActionCreatejob = new Elysia()
  .get('/#Operation=CreateJob&Action=CreateJob', ({ query }) => { throw new Error('Not implemented') }, {
    query: OperationCreatejobActionCreatejobModel.GET_CreateJobQuery,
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
    },
    detail: {
      tags: [],
      description:
        'This operation initiates the process of scheduling an upload or download of your data. You include in the request a manifest that describes the data transfer specifics. The response to the request includes a job ID, which you can use in other operations, a signature that you use to identify your storage device, and the address where you should ship your storage device.',
      operationId: 'GET_CreateJob',
    },
  })
  .post('/#Operation=CreateJob&Action=CreateJob', ({ query }) => { throw new Error('Not implemented') }, {
    query: OperationCreatejobActionCreatejobModel.POST_CreateJobQuery,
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
    },
    detail: {
      tags: [],
      description:
        'This operation initiates the process of scheduling an upload or download of your data. You include in the request a manifest that describes the data transfer specifics. The response to the request includes a job ID, which you can use in other operations, a signature that you use to identify your storage device, and the address where you should ship your storage device.',
      operationId: 'POST_CreateJob',
    },
  })
