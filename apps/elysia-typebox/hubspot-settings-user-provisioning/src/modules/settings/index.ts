import { Elysia, t } from 'elysia'
import {
  CollectionResponsePublicPermissionSetNoPagingSchema,
  CollectionResponsePublicSeatNoPagingSchema,
  CollectionResponsePublicTeamNoPagingSchema,
  CollectionResponsePublicUserForwardPagingSchema,
  ForwardPagingSchema,
  NextPageSchema,
  PublicPermissionSetSchema,
  PublicSeatSchema,
  PublicTeamSchema,
  PublicUserSchema,
  PublicUserUpdateSchema,
  UserProvisionRequestSchema,
} from '../../components/schemas'
import { SettingsModel } from './model'

export const settings = new Elysia()
  .model({
    CollectionResponsePublicPermissionSetNoPaging:
      CollectionResponsePublicPermissionSetNoPagingSchema,
    CollectionResponsePublicSeatNoPaging: CollectionResponsePublicSeatNoPagingSchema,
    CollectionResponsePublicTeamNoPaging: CollectionResponsePublicTeamNoPagingSchema,
    CollectionResponsePublicUserForwardPaging: CollectionResponsePublicUserForwardPagingSchema,
    ForwardPaging: ForwardPagingSchema,
    NextPage: NextPageSchema,
    PublicPermissionSet: PublicPermissionSetSchema,
    PublicSeat: PublicSeatSchema,
    PublicTeam: PublicTeamSchema,
    PublicUser: PublicUserSchema,
    PublicUserUpdate: PublicUserUpdateSchema,
    UserProvisionRequest: UserProvisionRequestSchema,
  })
  .get('/settings/users/2026-09', ({ query }) => { throw new Error('Not implemented') }, {
    query: SettingsModel.getSettingsUsers202609Query,
    response: { 200: 'CollectionResponsePublicUserForwardPaging', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieves users',
      description:
        'Retrieve a paginated list of users in your HubSpot account. This endpoint allows you to specify the maximum number of results per page and to use a paging cursor for navigating through the list of users.',
      operationId: 'get-/settings/users/2026-09',
      security: [{ oauth2: ['crm.objects.users.read'] }, { oauth2: ['settings.users.read'] }],
    },
  })
  .post('/settings/users/2026-09', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserProvisionRequest',
    response: { 201: 'PublicUser', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Create a user',
      description:
        'Create a new user in your HubSpot account using the specified details. This endpoint requires a JSON request body with user information such as email, first name, last name, role, and seats. A welcome email can be optionally sent to the new user. ',
      operationId: 'post-/settings/users/2026-09',
      security: [{ oauth2: ['crm.objects.users.write'] }, { oauth2: ['settings.users.write'] }],
    },
  })
  .get('/settings/users/2026-09/roles', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CollectionResponsePublicPermissionSetNoPaging', default: t.Void() },
    detail: {
      tags: ['Roles'],
      summary: 'Retrieves the roles on an account',
      description:
        'Retrieve a list of user roles available in your HubSpot account. This endpoint provides information about the different permission sets that can be assigned to users, which is useful for managing user access and permissions within the account.',
      operationId: 'get-/settings/users/2026-09/roles',
      security: [{ oauth2: ['crm.objects.users.read'] }, { oauth2: ['settings.users.read'] }],
    },
  })
  .get('/settings/users/2026-09/seats', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CollectionResponsePublicSeatNoPaging', default: t.Void() },
    detail: {
      tags: ['Seats'],
      summary: 'Retrieves the seats on this account',
      description:
        'Retrieve the list of seats available in the account. This endpoint provides details about each seat, including its name, description, and the number of remaining seats. It is useful for managing and reviewing seat allocations within your organization.',
      operationId: 'get-/settings/users/2026-09/seats',
      security: [{ oauth2: ['settings.billing.write'] }],
    },
  })
  .get('/settings/users/2026-09/teams', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CollectionResponsePublicTeamNoPaging', default: t.Void() },
    detail: {
      tags: ['Teams'],
      summary: "See details about this account's teams",
      description: 'View teams for this account',
      operationId: 'get-/settings/users/2026-09/teams',
      security: [{ oauth2: ['settings.users.teams.read'] }],
    },
  })
  .get('/settings/users/2026-09/:userId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SettingsModel.getSettingsUsers202609UserIdParams,
    query: SettingsModel.getSettingsUsers202609UserIdQuery,
    response: { 200: 'PublicUser', default: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Retrieves a user',
      description:
        "Retrieves a user identified by `userId`. `userId` refers to the user's ID by default, or optionally email as specified by the `IdProperty` query param.",
      operationId: 'get-/settings/users/2026-09/{userId}',
      security: [{ oauth2: ['crm.objects.users.read'] }, { oauth2: ['settings.users.read'] }],
    },
  })
  .put('/settings/users/2026-09/:userId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: SettingsModel.putSettingsUsers202609UserIdParams,
    query: SettingsModel.putSettingsUsers202609UserIdQuery,
    body: 'PublicUserUpdate',
    response: { 200: 'PublicUser', default: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Modifies a user',
      description:
        "Modifies a user identified by `userId`. `userId` refers to the user's ID by default, or optionally email as specified by the `IdProperty` query param.",
      operationId: 'put-/settings/users/2026-09/{userId}',
      security: [{ oauth2: ['crm.objects.users.write'] }, { oauth2: ['settings.users.write'] }],
    },
  })
  .delete('/settings/users/2026-09/:userId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SettingsModel.deleteSettingsUsers202609UserIdParams,
    query: SettingsModel.deleteSettingsUsers202609UserIdQuery,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Removes a user',
      description:
        "Removes a user identified by `userId`. `userId` refers to the user's ID by default, or optionally email as specified by the `IdProperty` query param.",
      operationId: 'delete-/settings/users/2026-09/{userId}',
      security: [{ oauth2: ['crm.objects.users.write'] }, { oauth2: ['settings.users.write'] }],
    },
  })
