import { Elysia } from 'elysia'
import { ErrorObjectSchema, ErrorResponseSchema, PagingInfoSchema } from '../../components/schemas'
import { GroupsModel } from './model'

export const groups = new Elysia()
  .model({
    ErrorObject: ErrorObjectSchema,
    ErrorResponse: ErrorResponseSchema,
    PagingInfo: PagingInfoSchema,
  })
  .get('/:Version/:Phone-Number-ID/groups', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.getActiveGroupsParams,
    query: GroupsModel.getActiveGroupsQuery,
    headers: GroupsModel.getActiveGroupsHeaders,
    response: { 200: GroupsModel.getActiveGroupsResponse200 },
    detail: {
      tags: [],
      summary: 'Get Active Groups',
      description: 'Retrieve a list of active groups for a given business phone number',
      operationId: 'getActiveGroups',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/:Version/:Phone-Number-ID/groups', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.createGroupParams,
    headers: GroupsModel.createGroupHeaders,
    body: GroupsModel.createGroupBody,
    response: {
      200: GroupsModel.createGroupResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: [],
      summary: 'Create Group',
      description: 'Create a new group and get an invite link',
      operationId: 'createGroup',
      security: [{ bearerAuth: [] }],
    },
  })
