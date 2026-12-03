import { Elysia, t } from 'elysia'
import {
  AccountResponseSchema,
  AccountResponseQuotasSchema,
  AccountResponseSettingsSchema,
  AccountResponseUsageSchema,
  DataResidencySchema,
  DateFormatSchema,
  ErrorResponseSchema,
  ErrorResponseErrorSchema,
  ListInfoResponseSchema,
  NotifyCCRecipientEventSchema,
  RequiredSignatureTypeSchema,
  SettingLockResponseSchema,
  SettingResponseSchema,
  SubTeamResponseSchema,
  TeamAddMemberRequestSchema,
  TeamCreateRequestSchema,
  TeamGetInfoResponseSchema,
  TeamGetResponseSchema,
  TeamInfoResponseSchema,
  TeamInviteResponseSchema,
  TeamInvitesResponseSchema,
  TeamMemberResponseSchema,
  TeamMembersResponseSchema,
  TeamParentResponseSchema,
  TeamRemoveMemberRequestSchema,
  TeamResponseSchema,
  TeamSettingLockSchema,
  TeamSettingsResponseSchema,
  TeamSettingsResponseSettingsSchema,
  TeamSettingsUpdateRequestSchema,
  TeamSubTeamsResponseSchema,
  TeamUpdateRequestSchema,
  WarningResponseSchema,
} from '../../components/schemas'
import { TeamModel } from './model'

export const team = new Elysia()
  .model({
    AccountResponse: AccountResponseSchema,
    AccountResponseQuotas: AccountResponseQuotasSchema,
    AccountResponseSettings: AccountResponseSettingsSchema,
    AccountResponseUsage: AccountResponseUsageSchema,
    DataResidency: DataResidencySchema,
    DateFormat: DateFormatSchema,
    ErrorResponse: ErrorResponseSchema,
    ErrorResponseError: ErrorResponseErrorSchema,
    ListInfoResponse: ListInfoResponseSchema,
    NotifyCCRecipientEvent: NotifyCCRecipientEventSchema,
    RequiredSignatureType: RequiredSignatureTypeSchema,
    SettingLockResponse: SettingLockResponseSchema,
    SettingResponse: SettingResponseSchema,
    SubTeamResponse: SubTeamResponseSchema,
    TeamAddMemberRequest: TeamAddMemberRequestSchema,
    TeamCreateRequest: TeamCreateRequestSchema,
    TeamGetInfoResponse: TeamGetInfoResponseSchema,
    TeamGetResponse: TeamGetResponseSchema,
    TeamInfoResponse: TeamInfoResponseSchema,
    TeamInviteResponse: TeamInviteResponseSchema,
    TeamInvitesResponse: TeamInvitesResponseSchema,
    TeamMemberResponse: TeamMemberResponseSchema,
    TeamMembersResponse: TeamMembersResponseSchema,
    TeamParentResponse: TeamParentResponseSchema,
    TeamRemoveMemberRequest: TeamRemoveMemberRequestSchema,
    TeamResponse: TeamResponseSchema,
    TeamSettingLock: TeamSettingLockSchema,
    TeamSettingsResponse: TeamSettingsResponseSchema,
    TeamSettingsResponseSettings: TeamSettingsResponseSettingsSchema,
    TeamSettingsUpdateRequest: TeamSettingsUpdateRequestSchema,
    TeamSubTeamsResponse: TeamSubTeamsResponseSchema,
    TeamUpdateRequest: TeamUpdateRequestSchema,
    WarningResponse: WarningResponseSchema,
  })
  .put('/team/add_member', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: TeamModel.teamAddMemberQuery,
    body: 'TeamAddMemberRequest',
    response: { 200: 'TeamGetResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Team'],
      summary: 'Add User to Team',
      description:
        'Invites a user (specified using the `email_address` parameter) to your Team. If the user does not currently have a Dropbox Sign Account, a new one will be created for them. If a user is already a part of another Team, a `team_invite_failed` error will be returned.',
      operationId: 'teamAddMember',
      security: [{ api_key: [] }, { oauth2: ['team_access'] }],
    },
  })
  .post('/team/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TeamCreateRequest',
    response: { 200: 'TeamGetResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Team'],
      summary: 'Create Team',
      description:
        'Creates a new Team and makes you a member. You must not currently belong to a Team to invoke.',
      operationId: 'teamCreate',
      security: [{ api_key: [] }, { oauth2: ['team_access'] }],
    },
  })
  .delete('/team/destroy', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Team'],
      summary: 'Delete Team',
      description:
        'Deletes your Team. Can only be invoked when you have a Team with only one member (yourself).',
      operationId: 'teamDelete',
      security: [{ api_key: [] }, { oauth2: ['team_access'] }],
    },
  })
  .get('/team', () => { throw new Error('Not implemented') }, {
    response: { 200: 'TeamGetResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Team'],
      summary: 'Get Team',
      description:
        'Returns information about your Team as well as a list of its members. If you do not belong to a Team, a 404 error with an error_name of "not_found" will be returned.',
      operationId: 'teamGet',
      security: [{ api_key: [] }, { oauth2: ['team_access'] }],
    },
  })
  .put('/team', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TeamUpdateRequest',
    response: { 200: 'TeamGetResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Team'],
      summary: 'Update Team',
      description: 'Updates the name of your Team.',
      operationId: 'teamUpdate',
      security: [{ api_key: [] }, { oauth2: ['team_access'] }],
    },
  })
  .get('/team/info', ({ query }) => { throw new Error('Not implemented') }, {
    query: TeamModel.teamInfoQuery,
    response: { 200: 'TeamGetInfoResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Team'],
      summary: 'Get Team Info',
      description: 'Provides information about a team.',
      operationId: 'teamInfo',
      security: [{ api_key: [] }, { oauth2: ['team_access'] }],
    },
  })
  .get('/team/invites', ({ query }) => { throw new Error('Not implemented') }, {
    query: TeamModel.teamInvitesQuery,
    response: { 200: 'TeamInvitesResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Team'],
      summary: 'List Team Invites',
      description: 'Provides a list of team invites (and their roles).',
      operationId: 'teamInvites',
      security: [{ api_key: [] }, { oauth2: ['account_access', 'basic_account_info'] }],
    },
  })
  .get('/team/members/:team_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TeamModel.teamMembersParams,
    query: TeamModel.teamMembersQuery,
    response: { 200: 'TeamMembersResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Team'],
      summary: 'List Team Members',
      description:
        'Provides a paginated list of members (and their roles) that belong to a given team.',
      operationId: 'teamMembers',
      security: [{ api_key: [] }, { oauth2: ['team_access'] }],
    },
  })
  .post('/team/remove_member', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TeamRemoveMemberRequest',
    response: { 201: 'TeamGetResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Team'],
      summary: 'Remove User from Team',
      description:
        'Removes the provided user Account from your Team. If the Account had an outstanding invitation to your Team, the invitation will be expired. If you choose to transfer documents from the removed Account to an Account provided in the `new_owner_email_address` parameter (available only for Enterprise plans), the response status code will be 201, which indicates that your request has been queued but not fully executed.',
      operationId: 'teamRemoveMember',
      security: [{ api_key: [] }, { oauth2: ['team_access'] }],
    },
  })
  .get('/team/settings', ({ query }) => { throw new Error('Not implemented') }, {
    query: TeamModel.teamSettingsGetQuery,
    response: { 200: 'TeamSettingsResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Team'],
      summary: 'Get team settings',
      description:
        "team_id is an optional query parameter and defaults to the authenticated account's team. An organization admin can specify a subteam.",
      operationId: 'teamSettingsGet',
      security: [{ api_key: [] }, { oauth2: ['team_access'] }],
    },
  })
  .post('/team/settings', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: TeamModel.teamSettingsUpdateQuery,
    body: 'TeamSettingsUpdateRequest',
    response: { 200: 'TeamSettingsResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Team'],
      summary: 'Modify team settings',
      description:
        "team_id is an optional query parameter and defaults to the authenticated account's team. An organization admin can specify a subteam.",
      operationId: 'teamSettingsUpdate',
      security: [{ api_key: [] }, { oauth2: ['team_access'] }],
    },
  })
  .get('/team/sub_teams/:team_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TeamModel.teamSubTeamsParams,
    query: TeamModel.teamSubTeamsQuery,
    response: { 200: 'TeamSubTeamsResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Team'],
      summary: 'List Sub Teams',
      description: 'Provides a paginated list of sub teams that belong to a given team.',
      operationId: 'teamSubTeams',
      security: [{ api_key: [] }, { oauth2: ['team_access'] }],
    },
  })
