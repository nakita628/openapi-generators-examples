import { Elysia } from 'elysia'
import {
  CodedErrorSchema,
  CodedErrorBaseSchema,
  IgnoredParametersUnsupportedSchema,
  InvitationFailedErrorSchema,
  InviteSchema,
  JsonResponseBaseSchema,
  JsonSuccessSchema,
  JsonSuccessBaseSchema,
} from '../../components/schemas'
import { InvitesModel } from './model'

export const invites = new Elysia()
  .model({
    CodedError: CodedErrorSchema,
    CodedErrorBase: CodedErrorBaseSchema,
    IgnoredParametersUnsupported: IgnoredParametersUnsupportedSchema,
    InvitationFailedError: InvitationFailedErrorSchema,
    Invite: InviteSchema,
    JsonResponseBase: JsonResponseBaseSchema,
    JsonSuccess: JsonSuccessSchema,
    JsonSuccessBase: JsonSuccessBaseSchema,
  })
  .get('/invites', () => { throw new Error('Not implemented') }, {
    response: { 200: InvitesModel.getInvitesResponse200 },
    detail: {
      tags: ['invites'],
      summary: 'Get all invitations',
      description:
        'Fetch all unexpired [invitations](/help/invite-new-users) (i.e. email\ninvitations and reusable invitation links) that can be managed by the user.\n\nNote that administrators can manage invitations that were created by other users.\n\n**Changes**: Prior to Zulip 8.0 (feature level 209), non-admin users could\nonly create email invitations, and therefore the response would never include\nreusable invitation links for these users.\n',
      operationId: 'get-invites',
    },
  })
  .post('/invites', ({ body }) => { throw new Error('Not implemented') }, {
    body: InvitesModel.sendInvitesBody,
    response: {
      200: InvitesModel.sendInvitesResponse200,
      400: InvitesModel.sendInvitesResponse400,
    },
    detail: {
      tags: ['invites'],
      summary: 'Send invitations',
      description:
        'Send [invitations](/help/invite-new-users) to specified email addresses.\n\n**Changes**: In Zulip 6.0 (feature level 126), the `invite_expires_in_days`\nparameter was removed and replaced by `invite_expires_in_minutes`.\n\nIn Zulip 5.0 (feature level 117), added support for passing `null` as\nthe `invite_expires_in_days` parameter to request an invitation that never\nexpires.\n\nIn Zulip 5.0 (feature level 96), the `invite_expires_in_days` parameter was\nadded which specified the number of days before the invitation would expire.\n',
      operationId: 'send-invites',
    },
  })
  .post('/invites/multiuse', ({ body }) => { throw new Error('Not implemented') }, {
    body: InvitesModel.createInviteLinkBody,
    response: {
      200: InvitesModel.createInviteLinkResponse200,
      400: InvitesModel.createInviteLinkResponse400,
    },
    detail: {
      tags: ['invites'],
      summary: 'Create a reusable invitation link',
      description:
        'Create a [reusable invitation link](/help/invite-new-users#create-a-reusable-invitation-link)\nwhich can be used to invite new users to the organization.\n\n**Changes**: In Zulip 8.0 (feature level 209), added support for non-admin\nusers [with permission](/help/restrict-account-creation#change-who-can-send-invitations)\nto use this endpoint. Previously, it was restricted to administrators only.\n\nIn Zulip 6.0 (feature level 126), the `invite_expires_in_days`\nparameter was removed and replaced by `invite_expires_in_minutes`.\n\nIn Zulip 5.0 (feature level 117), added support for passing `null` as\nthe `invite_expires_in_days` parameter to request an invitation that never\nexpires.\n\nIn Zulip 5.0 (feature level 96), the `invite_expires_in_days` parameter was\nadded which specified the number of days before the invitation would expire.\n',
      operationId: 'create-invite-link',
    },
  })
  .delete('/invites/:invite_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: InvitesModel.revokeEmailInviteParams,
    response: { 200: 'JsonSuccess', 400: InvitesModel.revokeEmailInviteResponse400 },
    detail: {
      tags: ['invites'],
      summary: 'Revoke an email invitation',
      description:
        'Revoke an [email invitation](/help/invite-new-users#send-email-invitations).\n\nA user can only revoke [invitations that they can\nmanage](/help/invite-new-users#manage-pending-invitations).\n',
      operationId: 'revoke-email-invite',
    },
  })
  .delete('/invites/multiuse/:invite_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: InvitesModel.revokeInviteLinkParams,
    response: { 200: 'JsonSuccess', 400: InvitesModel.revokeInviteLinkResponse400 },
    detail: {
      tags: ['invites'],
      summary: 'Revoke a reusable invitation link',
      description:
        'Revoke a [reusable invitation link](/help/invite-new-users#create-a-reusable-invitation-link).\n\nA user can only revoke [invitations that they can\nmanage](/help/invite-new-users#manage-pending-invitations).\n\n**Changes**: Prior to Zulip 8.0 (feature level 209), only organization\nadministrators were able to create and revoke reusable invitation links.\n',
      operationId: 'revoke-invite-link',
    },
  })
  .post('/invites/:invite_id/resend', ({ params }) => { throw new Error('Not implemented') }, {
    params: InvitesModel.resendEmailInviteParams,
    response: { 200: 'JsonSuccess', 400: InvitesModel.resendEmailInviteResponse400 },
    detail: {
      tags: ['invites'],
      summary: 'Resend an email invitation',
      description:
        'Resend an [email invitation](/help/invite-new-users#send-email-invitations).\n\nA user can only resend [invitations that they can\nmanage](/help/invite-new-users#manage-pending-invitations).\n',
      operationId: 'resend-email-invite',
    },
  })
