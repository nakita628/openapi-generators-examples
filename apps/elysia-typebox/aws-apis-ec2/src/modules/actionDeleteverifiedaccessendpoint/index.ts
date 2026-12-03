import { Elysia, t } from 'elysia'
import { ActionDeleteverifiedaccessendpointModel } from './model'

export const actionDeleteverifiedaccessendpoint = new Elysia()
  .get('/#Action=DeleteVerifiedAccessEndpoint', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteverifiedaccessendpointModel.GET_DeleteVerifiedAccessEndpointQuery,
    headers: ActionDeleteverifiedaccessendpointModel.GET_DeleteVerifiedAccessEndpointHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Delete an Amazon Web Services Verified Access endpoint.',
      operationId: 'GET_DeleteVerifiedAccessEndpoint',
    },
  })
  .post('/#Action=DeleteVerifiedAccessEndpoint', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteverifiedaccessendpointModel.POST_DeleteVerifiedAccessEndpointQuery,
    headers: ActionDeleteverifiedaccessendpointModel.POST_DeleteVerifiedAccessEndpointHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Delete an Amazon Web Services Verified Access endpoint.',
      operationId: 'POST_DeleteVerifiedAccessEndpoint',
    },
  })
