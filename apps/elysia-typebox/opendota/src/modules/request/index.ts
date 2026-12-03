import { Elysia, t } from 'elysia'
import { RequestModel } from './model'

export const request = new Elysia()
  .get('/request/:match_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RequestModel.get_request_by_job_idParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['request'],
      summary: 'GET /request/{jobId}',
      description: 'Get parse request state',
      operationId: 'get_request_by_job_id',
    },
  })
  .post('/request/:match_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RequestModel.post_request_by_job_idParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['request'],
      summary: 'POST /request/{match_id}',
      description:
        'Submit a new parse request. This call counts as 10 calls for rate limit (but not billing) purposes.',
      operationId: 'post_request_by_job_id',
    },
  })
