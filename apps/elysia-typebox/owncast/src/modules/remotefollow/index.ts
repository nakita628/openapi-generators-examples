import { Elysia } from 'elysia'
import { BaseAPIResponseSchema } from '../../components/schemas'
import { RemotefollowModel } from './model'

export const remotefollow = new Elysia()
  .model({ BaseAPIResponse: BaseAPIResponseSchema })
  .post('/remotefollow', ({ body }) => { throw new Error('Not implemented') }, {
    body: RemotefollowModel.RemoteFollowBody,
    response: { 200: RemotefollowModel.RemoteFollowResponse200, 400: 'BaseAPIResponse' },
    detail: {
      tags: ['Internal', 'Social'],
      summary: 'Request remote follow',
      operationId: 'RemoteFollow',
    },
  })
