import { Elysia } from 'elysia'
import { ErrorSchema, PagingInfoSchema } from '../../components/schemas'
import { JoinRequestsModel } from './model'

export const joinRequests = new Elysia()
  .model({ Error: ErrorSchema, PagingInfo: PagingInfoSchema })
  .get('/:Version/:group_id/join_requests', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: JoinRequestsModel.getJoinRequestsParams,
    headers: JoinRequestsModel.getJoinRequestsHeaders,
    response: { 200: JoinRequestsModel.getJoinRequestsResponse200 },
    detail: {
      tags: [],
      summary: 'Get Join Requests',
      description: 'Get a list of open join requests for a group',
      operationId: 'getJoinRequests',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/:Version/:group_id/join_requests', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: JoinRequestsModel.approveJoinRequestsParams,
    headers: JoinRequestsModel.approveJoinRequestsHeaders,
    body: JoinRequestsModel.approveJoinRequestsBody,
    response: { 200: JoinRequestsModel.approveJoinRequestsResponse200 },
    detail: {
      tags: [],
      summary: 'Approve Join Requests',
      description: 'Approve one or more join requests',
      operationId: 'approveJoinRequests',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/:Version/:group_id/join_requests', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: JoinRequestsModel.rejectJoinRequestsParams,
    headers: JoinRequestsModel.rejectJoinRequestsHeaders,
    body: JoinRequestsModel.rejectJoinRequestsBody,
    response: { 200: JoinRequestsModel.rejectJoinRequestsResponse200 },
    detail: {
      tags: [],
      summary: 'Reject Join Requests',
      description: 'Reject one or more join requests',
      operationId: 'rejectJoinRequests',
      security: [{ bearerAuth: [] }],
    },
  })
