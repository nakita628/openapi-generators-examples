import { Elysia, t } from 'elysia'
import { OperationListjobsActionListjobsModel } from './model'

export const operationListjobsActionListjobs = new Elysia()
  .get('/#Operation=ListJobs&Action=ListJobs', ({ query }) => { throw new Error('Not implemented') }, {
    query: OperationListjobsActionListjobsModel.GET_ListJobsQuery,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'This operation returns the jobs associated with the requester. AWS Import/Export lists the jobs in reverse chronological order based on the date of creation. For example if Job Test1 was created 2009Dec30 and Test2 was created 2010Feb05, the ListJobs operation would return Test2 followed by Test1.',
      operationId: 'GET_ListJobs',
    },
  })
  .post('/#Operation=ListJobs&Action=ListJobs', ({ query }) => { throw new Error('Not implemented') }, {
    query: OperationListjobsActionListjobsModel.POST_ListJobsQuery,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'This operation returns the jobs associated with the requester. AWS Import/Export lists the jobs in reverse chronological order based on the date of creation. For example if Job Test1 was created 2009Dec30 and Test2 was created 2010Feb05, the ListJobs operation would return Test2 followed by Test1.',
      operationId: 'POST_ListJobs',
    },
  })
