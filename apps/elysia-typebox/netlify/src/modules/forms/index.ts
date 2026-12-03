import { Elysia } from 'elysia'
import { ErrorSchema, SubmissionSchema } from '../../components/schemas'
import { FormsModel } from './model'

export const forms = new Elysia()
  .model({ Error: ErrorSchema, Submission: SubmissionSchema })
  .get('/forms/:form_id/submissions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FormsModel.listFormSubmissionsParams,
    query: FormsModel.listFormSubmissionsQuery,
    response: { 200: FormsModel.listFormSubmissionsResponse200, default: 'Error' },
    detail: {
      tags: ['submission'],
      summary: "List a form's submissions",
      operationId: 'listFormSubmissions',
    },
  })
