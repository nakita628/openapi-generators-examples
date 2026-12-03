import { Elysia, t } from 'elysia'
import { ErrorSchema, SubmissionSchema } from '../../components/schemas'
import { SubmissionsModel } from './model'

export const submissions = new Elysia()
  .model({ Error: ErrorSchema, Submission: SubmissionSchema })
  .get('/submissions/:submission_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SubmissionsModel.listFormSubmissionParams,
    query: SubmissionsModel.listFormSubmissionQuery,
    response: { 200: SubmissionsModel.listFormSubmissionResponse200, default: 'Error' },
    detail: {
      tags: ['submission'],
      summary: 'Get a form submission',
      operationId: 'listFormSubmission',
    },
  })
  .delete('/submissions/:submission_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SubmissionsModel.deleteSubmissionParams,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['submission'],
      summary: 'Delete a form submission',
      operationId: 'deleteSubmission',
    },
  })
