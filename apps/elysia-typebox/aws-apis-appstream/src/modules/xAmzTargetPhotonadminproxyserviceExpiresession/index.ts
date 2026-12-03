import { Elysia } from 'elysia'
import {
  ExpireSessionRequestSchema,
  ExpireSessionResultSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetPhotonadminproxyserviceExpiresessionModel } from './model'

export const xAmzTargetPhotonadminproxyserviceExpiresession = new Elysia()
  .model({
    ExpireSessionRequest: ExpireSessionRequestSchema,
    ExpireSessionResult: ExpireSessionResultSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=PhotonAdminProxyService.ExpireSession', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetPhotonadminproxyserviceExpiresessionModel.ExpireSessionHeaders,
    body: 'ExpireSessionRequest',
    response: { 200: 'ExpireSessionResult' },
    detail: {
      tags: [],
      description: 'Immediately stops the specified streaming session.',
      operationId: 'ExpireSession',
    },
  })
