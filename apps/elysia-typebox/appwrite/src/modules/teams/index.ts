import { Elysia, t } from 'elysia'
import {
  MembershipSchema,
  MembershipListSchema,
  PreferencesSchema,
  TeamSchema,
  TeamListSchema,
} from '../../components/schemas'
import { TeamsModel } from './model'

export const teams = new Elysia()
  .model({
    Membership: MembershipSchema,
    MembershipList: MembershipListSchema,
    Preferences: PreferencesSchema,
    Team: TeamSchema,
    TeamList: TeamListSchema,
  })
  .get('/teams', ({ query }) => { throw new Error('Not implemented') }, {
    query: TeamsModel.teamsListQuery,
    response: { 200: 'TeamList' },
    detail: {
      tags: ['teams'],
      summary: 'List teams',
      description:
        'Get a list of all the teams in which the current user is a member. You can use the parameters to filter your results.',
      operationId: 'teamsList',
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    },
  })
  .post('/teams', ({ body }) => { throw new Error('Not implemented') }, {
    body: TeamsModel.teamsCreateBody,
    response: { 201: 'Team' },
    detail: {
      tags: ['teams'],
      summary: 'Create team',
      description:
        'Create a new team. The user who creates the team will automatically be assigned as the owner of the team. Only the users with the owner role can invite new members, add new owners and delete or update the team.',
      operationId: 'teamsCreate',
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    },
  })
  .get('/teams/:teamId', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.teamsGetParams,
    response: { 200: 'Team' },
    detail: {
      tags: ['teams'],
      summary: 'Get team',
      description: 'Get a team by its ID. All team members have read access for this resource.',
      operationId: 'teamsGet',
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    },
  })
  .put('/teams/:teamId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.teamsUpdateNameParams,
    body: TeamsModel.teamsUpdateNameBody,
    response: { 200: 'Team' },
    detail: {
      tags: ['teams'],
      summary: 'Update name',
      description: "Update the team's name by its unique ID.",
      operationId: 'teamsUpdateName',
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    },
  })
  .delete('/teams/:teamId', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.teamsDeleteParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['teams'],
      summary: 'Delete team',
      description:
        'Delete a team using its ID. Only team members with the owner role can delete the team.',
      operationId: 'teamsDelete',
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    },
  })
  .get('/teams/:teamId/memberships', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.teamsListMembershipsParams,
    query: TeamsModel.teamsListMembershipsQuery,
    response: { 200: 'MembershipList' },
    detail: {
      tags: ['teams'],
      summary: 'List team memberships',
      description:
        "Use this endpoint to list a team's members using the team's ID. All team members have read access to this endpoint. Hide sensitive attributes from the response by toggling membership privacy in the Console.",
      operationId: 'teamsListMemberships',
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    },
  })
  .post('/teams/:teamId/memberships', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.teamsCreateMembershipParams,
    body: TeamsModel.teamsCreateMembershipBody,
    response: { 201: 'Membership' },
    detail: {
      tags: ['teams'],
      summary: 'Create team membership',
      description:
        "Invite a new member to join your team. Provide an ID for existing users, or invite unregistered users using an email or phone number. If initiated from a Client SDK, Appwrite will send an email or sms with a link to join the team to the invited user, and an account will be created for them if one doesn't exist. If initiated from a Server SDK, the new member will be added automatically to the team.\n\nYou only need to provide one of a user ID, email, or phone number. Appwrite will prioritize accepting the user ID > email > phone number if you provide more than one of these parameters.\n\nUse the `url` parameter to redirect the user from the invitation email to your app. After the user is redirected, use the [Update Team Membership Status](https://appwrite.io/docs/references/cloud/client-web/teams#updateMembershipStatus) endpoint to allow the user to accept the invitation to the team. \n\nPlease note that to avoid a [Redirect Attack](https://github.com/OWASP/CheatSheetSeries/blob/master/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.md) Appwrite will accept the only redirect URLs under the domains you have added as a platform on the Appwrite Console.\n",
      operationId: 'teamsCreateMembership',
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    },
  })
  .get('/teams/:teamId/memberships/:membershipId', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.teamsGetMembershipParams,
    response: { 200: 'Membership' },
    detail: {
      tags: ['teams'],
      summary: 'Get team membership',
      description:
        'Get a team member by the membership unique id. All team members have read access for this resource. Hide sensitive attributes from the response by toggling membership privacy in the Console.',
      operationId: 'teamsGetMembership',
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    },
  })
  .delete('/teams/:teamId/memberships/:membershipId', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.teamsDeleteMembershipParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['teams'],
      summary: 'Delete team membership',
      description:
        'This endpoint allows a user to leave a team or for a team owner to delete the membership of any other team member. You can also use this endpoint to delete a user membership even if it is not accepted.',
      operationId: 'teamsDeleteMembership',
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    },
  })
  .patch('/teams/:teamId/memberships/:membershipId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.teamsUpdateMembershipParams,
    body: TeamsModel.teamsUpdateMembershipBody,
    response: { 200: 'Membership' },
    detail: {
      tags: ['teams'],
      summary: 'Update membership',
      description:
        'Modify the roles of a team member. Only team members with the owner role have access to this endpoint. Learn more about [roles and permissions](https://appwrite.io/docs/permissions).\n',
      operationId: 'teamsUpdateMembership',
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    },
  })
  .patch('/teams/:teamId/memberships/:membershipId/status', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.teamsUpdateMembershipStatusParams,
    body: TeamsModel.teamsUpdateMembershipStatusBody,
    response: { 200: 'Membership' },
    detail: {
      tags: ['teams'],
      summary: 'Update team membership status',
      description:
        'Use this endpoint to allow a user to accept an invitation to join a team after being redirected back to your app from the invitation email received by the user.\n\nIf the request is successful, a session for the user is automatically created.\n',
      operationId: 'teamsUpdateMembershipStatus',
      security: [{ Project: [], Session: [], JWT: [] }],
    },
  })
  .get('/teams/:teamId/prefs', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.teamsGetPrefsParams,
    response: { 200: 'Preferences' },
    detail: {
      tags: ['teams'],
      summary: 'Get team preferences',
      description:
        "Get the team's shared preferences by its unique ID. If a preference doesn't need to be shared by all team members, prefer storing them in [user preferences](https://appwrite.io/docs/references/cloud/client-web/account#getPrefs).",
      operationId: 'teamsGetPrefs',
      security: [{ Project: [], Session: [], JWT: [] }],
    },
  })
  .put('/teams/:teamId/prefs', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.teamsUpdatePrefsParams,
    body: TeamsModel.teamsUpdatePrefsBody,
    response: { 200: 'Preferences' },
    detail: {
      tags: ['teams'],
      summary: 'Update preferences',
      description:
        "Update the team's preferences by its unique ID. The object you pass is stored as is and replaces any previous value. The maximum allowed prefs size is 64kB and throws an error if exceeded.",
      operationId: 'teamsUpdatePrefs',
      security: [{ Project: [], Session: [], JWT: [] }],
    },
  })
