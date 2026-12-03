import { Elysia, t } from 'elysia'
import {
  ErrorSchema,
  HrefSchema,
  InvitationSchema,
  InvitationListSchema,
  InvitationRolesInnerSchema,
  MembershipSchema,
} from '../../components/schemas'
import { InvitationsModel } from './model'

export const invitations = new Elysia()
  .model({
    Error: ErrorSchema,
    Href: HrefSchema,
    Invitation: InvitationSchema,
    InvitationList: InvitationListSchema,
    InvitationRolesInner: InvitationRolesInnerSchema,
    Membership: MembershipSchema,
  })
  .get('/invitations', ({ query }) => { throw new Error('Not implemented') }, {
    query: InvitationsModel.findInvitationsQuery,
    response: { 200: 'InvitationList', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Users'],
      summary: 'Retrieve current user invitations',
      description: 'Returns all invitations in current user.',
      operationId: 'findInvitations',
    },
  })
  .get('/invitations/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: InvitationsModel.findInvitationByIdParams,
    query: InvitationsModel.findInvitationByIdQuery,
    response: { 200: 'Invitation', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Invitations'],
      summary: 'View an invitation',
      description:
        'Returns a single invitation. (It include the `invitable` to maintain backward compatibility but will be removed soon)',
      operationId: 'findInvitationById',
    },
  })
  .put('/invitations/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: InvitationsModel.acceptInvitationParams,
    query: InvitationsModel.acceptInvitationQuery,
    response: { 200: 'Membership', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Invitations'],
      summary: 'Accept an invitation',
      description: 'Accept an invitation.',
      operationId: 'acceptInvitation',
    },
  })
  .delete('/invitations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: InvitationsModel.declineInvitationParams,
    response: { 204: t.Void(), 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Invitations'],
      summary: 'Decline an invitation',
      description: 'Decline an invitation.',
      operationId: 'declineInvitation',
    },
  })
