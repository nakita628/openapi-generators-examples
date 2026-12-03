import { Elysia, t } from 'elysia'
import {
  ErrorSchema,
  HrefSchema,
  MembershipSchema,
  MembershipInputSchema,
} from '../../components/schemas'
import { MembershipsModel } from './model'

export const memberships = new Elysia()
  .model({
    Error: ErrorSchema,
    Href: HrefSchema,
    Membership: MembershipSchema,
    MembershipInput: MembershipInputSchema,
  })
  .get('/memberships/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembershipsModel.findMembershipByIdParams,
    query: MembershipsModel.findMembershipByIdQuery,
    response: { 200: 'Membership', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Memberships'],
      summary: 'Retrieve a membership',
      description: 'Returns a single membership.',
      operationId: 'findMembershipById',
    },
  })
  .put('/memberships/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MembershipsModel.updateMembershipParams,
    query: MembershipsModel.updateMembershipQuery,
    body: 'MembershipInput',
    response: { 200: 'Membership', 401: 'Error', 403: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: ['Memberships'],
      summary: 'Update the membership',
      description: 'Updates the membership.',
      operationId: 'updateMembership',
    },
  })
  .delete('/memberships/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MembershipsModel.deleteMembershipParams,
    response: { 204: t.Void(), 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Memberships'],
      summary: 'Delete the membership',
      description: 'Deletes the membership.',
      operationId: 'deleteMembership',
    },
  })
