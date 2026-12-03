import { Elysia } from 'elysia'
import {
  ClerkErrorSchema,
  ClerkErrorsSchema,
  DeletedObjectSchema,
  InvitationSchema,
} from '../../components/schemas'
import { InvitationsModel } from './model'

export const invitations = new Elysia()
  .model({
    ClerkError: ClerkErrorSchema,
    ClerkErrors: ClerkErrorsSchema,
    DeletedObject: DeletedObjectSchema,
    Invitation: InvitationSchema,
  })
  .get('/invitations', ({ query }) => { throw new Error('Not implemented') }, {
    query: InvitationsModel.ListInvitationsQuery,
    response: { 200: InvitationsModel.ListInvitationsResponse200 },
    detail: {
      tags: ['Invitations'],
      summary: 'List all invitations',
      description:
        'Returns non-revoked invitations for your application, sorted by creation date.\nWithout `limit`, `offset` or `paginated=true`, returns at most 500 invitations.',
      operationId: 'ListInvitations',
    },
  })
  .post('/invitations', ({ body }) => { throw new Error('Not implemented') }, {
    body: InvitationsModel.CreateInvitationBody,
    response: { 200: 'Invitation', 400: 'ClerkErrors', 422: 'ClerkErrors' },
    detail: {
      tags: ['Invitations'],
      summary: 'Create an invitation',
      description:
        'Creates a new invitation for the given email address and sends the invitation email.\nKeep in mind that you cannot create an invitation if there is already one for the given email address.\nAlso, trying to create an invitation for an email address that already exists in your application will result to an error.',
      operationId: 'CreateInvitation',
    },
  })
  .post('/invitations/bulk', ({ body }) => { throw new Error('Not implemented') }, {
    body: InvitationsModel.CreateBulkInvitationsBody,
    response: {
      200: InvitationsModel.CreateBulkInvitationsResponse200,
      400: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Invitations'],
      summary: 'Create multiple invitations',
      description:
        'Use this API operation to create multiple invitations for the provided email addresses. You can choose to send the\ninvitations as emails by setting the `notify` parameter to `true`. There cannot be an existing invitation for any\nof the email addresses you provide unless you set `ignore_existing` to `true` for specific email addresses. Please\nnote that there must be no existing user for any of the email addresses you provide, and this rule cannot be bypassed.\n\nThis endpoint is limited to a maximum of 10 invitations per API call. If you need to send more invitations, please make multiple requests.',
      operationId: 'CreateBulkInvitations',
    },
  })
  .delete('/invitations/:invitation_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: InvitationsModel.DeleteInvitationParams,
    response: { 200: 'DeletedObject', 404: 'ClerkErrors' },
    detail: {
      tags: ['Invitations'],
      summary: 'Delete an invitation',
      description:
        'Permanently deletes the given invitation and the copies of the invitation email Clerk stored for its recipient.\nUnlike revoking, deleting removes the invitation record itself, which helps honor a data erasure request from someone who was invited but never signed up.\nOther records that contain the same email address, such as users or organization invitations, are not affected.\nInvitations of any status can be deleted.',
      operationId: 'DeleteInvitation',
    },
  })
  .post('/invitations/:invitation_id/revoke', ({ params }) => { throw new Error('Not implemented') }, {
    params: InvitationsModel.RevokeInvitationParams,
    response: {
      200: InvitationsModel.RevokeInvitationResponse200,
      400: 'ClerkErrors',
      404: 'ClerkErrors',
    },
    detail: {
      tags: ['Invitations'],
      summary: 'Revokes an invitation',
      description:
        "Revokes the given invitation.\nRevoking an invitation will prevent the user from using the invitation link that was sent to them.\nHowever, it doesn't prevent the user from signing up if they follow the sign up flow.\nOnly active (i.e. non-revoked) invitations can be revoked.",
      operationId: 'RevokeInvitation',
    },
  })
