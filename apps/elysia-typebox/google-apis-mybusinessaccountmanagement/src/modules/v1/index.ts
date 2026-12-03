import { Elysia } from 'elysia'
import {
  AccountSchema,
  AdminSchema,
  EmptySchema,
  InvitationSchema,
  ListAccountsResponseSchema,
  ListInvitationsResponseSchema,
  ListLocationAdminsResponseSchema,
  OrganizationInfoSchema,
  PostalAddressSchema,
  TargetLocationSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    Account: AccountSchema,
    Admin: AdminSchema,
    Empty: EmptySchema,
    Invitation: InvitationSchema,
    ListAccountsResponse: ListAccountsResponseSchema,
    ListInvitationsResponse: ListInvitationsResponseSchema,
    ListLocationAdminsResponse: ListLocationAdminsResponseSchema,
    OrganizationInfo: OrganizationInfoSchema,
    PostalAddress: PostalAddressSchema,
    TargetLocation: TargetLocationSchema,
  })
  .get('/v1/accounts', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.mybusinessaccountmanagementAccountsListQuery,
    response: { 200: 'ListAccountsResponse' },
    detail: {
      tags: ['accounts'],
      description:
        'Lists all of the accounts for the authenticated user. This includes all accounts that the user owns, as well as any accounts for which the user has management rights.',
      operationId: 'mybusinessaccountmanagement.accounts.list',
    },
  })
  .post('/v1/accounts', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.mybusinessaccountmanagementAccountsCreateQuery,
    body: 'Account',
    response: { 200: 'Account' },
    detail: {
      tags: ['accounts'],
      description:
        'Creates an account with the specified name and type under the given parent. - Personal accounts and Organizations cannot be created. - User Groups cannot be created with a Personal account as primary owner. - Location Groups cannot be created with a primary owner of a Personal account if the Personal account is in an Organization. - Location Groups cannot own Location Groups.',
      operationId: 'mybusinessaccountmanagement.accounts.create',
    },
  })
  .get('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.mybusinessaccountmanagementAccountsGetParams,
    query: V1Model.mybusinessaccountmanagementAccountsGetQuery,
    response: { 200: 'Account' },
    detail: {
      tags: ['accounts'],
      description:
        'Gets the specified account. Returns `NOT_FOUND` if the account does not exist or if the caller does not have access rights to it.',
      operationId: 'mybusinessaccountmanagement.accounts.get',
    },
  })
  .delete('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.mybusinessaccountmanagementLocationsAdminsDeleteParams,
    query: V1Model.mybusinessaccountmanagementLocationsAdminsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['locations'],
      description: 'Removes the specified admin as a manager of the specified location.',
      operationId: 'mybusinessaccountmanagement.locations.admins.delete',
    },
  })
  .patch('/v1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.mybusinessaccountmanagementLocationsAdminsPatchParams,
    query: V1Model.mybusinessaccountmanagementLocationsAdminsPatchQuery,
    body: 'Admin',
    response: { 200: 'Admin' },
    detail: {
      tags: ['locations'],
      description:
        'Updates the Admin for the specified location. Only the AdminRole of the Admin can be updated.',
      operationId: 'mybusinessaccountmanagement.locations.admins.patch',
    },
  })
  .get('/v1/:parent/admins', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.mybusinessaccountmanagementLocationsAdminsListParams,
    query: V1Model.mybusinessaccountmanagementLocationsAdminsListQuery,
    response: { 200: 'ListLocationAdminsResponse' },
    detail: {
      tags: ['locations'],
      description: 'Lists all of the admins for the specified location.',
      operationId: 'mybusinessaccountmanagement.locations.admins.list',
    },
  })
  .post('/v1/:parent/admins', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.mybusinessaccountmanagementLocationsAdminsCreateParams,
    query: V1Model.mybusinessaccountmanagementLocationsAdminsCreateQuery,
    body: 'Admin',
    response: { 200: 'Admin' },
    detail: {
      tags: ['locations'],
      description:
        'Invites the specified user to become an administrator for the specified location. The invitee must accept the invitation in order to be granted access to the location. See AcceptInvitation to programmatically accept an invitation.',
      operationId: 'mybusinessaccountmanagement.locations.admins.create',
    },
  })
  .get('/v1/:parent/invitations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.mybusinessaccountmanagementAccountsInvitationsListParams,
    query: V1Model.mybusinessaccountmanagementAccountsInvitationsListQuery,
    response: { 200: 'ListInvitationsResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Lists pending invitations for the specified account.',
      operationId: 'mybusinessaccountmanagement.accounts.invitations.list',
    },
  })
