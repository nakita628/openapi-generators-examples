import { Elysia, t } from 'elysia'
import {
  ClassRolesSchema,
  FlatErrorResponseSchema,
  FlatLocalesSchema,
  LicenseModeSchema,
  LicenseSourcesSchema,
  LmsNameSchema,
  LtiCredentialsSchema,
  LtiCredentialsCreationSchema,
  OrganizationInvitationSchema,
  OrganizationInvitationCreationSchema,
  OrganizationRolesSchema,
  UserAdminUpdateSchema,
  UserBasicsSchema,
  UserCreationSchema,
  UserDetailsAdminSchema,
  UserPublicSummarySchema,
} from '../../components/schemas'
import { OrganizationsModel } from './model'

export const organizations = new Elysia()
  .model({
    ClassRoles: ClassRolesSchema,
    FlatErrorResponse: FlatErrorResponseSchema,
    FlatLocales: FlatLocalesSchema,
    LicenseMode: LicenseModeSchema,
    LicenseSources: LicenseSourcesSchema,
    LmsName: LmsNameSchema,
    LtiCredentials: LtiCredentialsSchema,
    LtiCredentialsCreation: LtiCredentialsCreationSchema,
    OrganizationInvitation: OrganizationInvitationSchema,
    OrganizationInvitationCreation: OrganizationInvitationCreationSchema,
    OrganizationRoles: OrganizationRolesSchema,
    UserAdminUpdate: UserAdminUpdateSchema,
    UserBasics: UserBasicsSchema,
    UserCreation: UserCreationSchema,
    UserDetailsAdmin: UserDetailsAdminSchema,
    UserPublicSummary: UserPublicSummarySchema,
  })
  .get('/organizations/invitations', ({ query }) => { throw new Error('Not implemented') }, {
    query: OrganizationsModel.listOrganizationInvitationsQuery,
    response: {
      200: OrganizationsModel.listOrganizationInvitationsResponse200,
      default: 'FlatErrorResponse',
    },
    detail: {
      tags: ['Organization'],
      summary: 'List the organization invitations',
      operationId: 'listOrganizationInvitations',
      security: [{ OAuth2: ['edu.admin', 'edu.admin.users', 'edu.admin.users.readonly'] }],
    },
  })
  .post('/organizations/invitations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrganizationInvitationCreation',
    response: { 200: 'OrganizationInvitation', default: 'FlatErrorResponse' },
    detail: {
      tags: ['Organization'],
      summary: 'Create a new invitation to join the organization',
      description:
        "This method creates and sends invitation for teachers and admins.\n\nInvitations can only be used by new Flat users or users who are not part of the organization yet.\n\nIf the email of the user is already associated to a user of your organization, the API will simply update the role of the existing user and won't send an invitation. In this case, the property `usedBy` will be directly filled with the uniquer identifier of the corresponding user.\n",
      operationId: 'createOrganizationInvitation',
      security: [{ OAuth2: ['edu.admin', 'edu.admin.users'] }],
    },
  })
  .delete('/organizations/invitations/:invitation', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.removeOrganizationInvitationParams,
    response: { 204: t.Void(), default: 'FlatErrorResponse' },
    detail: {
      tags: ['Organization'],
      summary: 'Remove an organization invitation',
      operationId: 'removeOrganizationInvitation',
      security: [{ OAuth2: ['edu.admin', 'edu.admin.users'] }],
    },
  })
  .get('/organizations/lti/credentials', () => { throw new Error('Not implemented') }, {
    response: {
      200: OrganizationsModel.listLtiCredentialsResponse200,
      403: 'FlatErrorResponse',
      default: 'FlatErrorResponse',
    },
    detail: {
      tags: ['Organization'],
      summary: 'List LTI 1.x credentials',
      operationId: 'listLtiCredentials',
      security: [{ OAuth2: ['edu.admin', 'edu.admin.lti', 'edu.admin.lti.readonly'] }],
    },
  })
  .post('/organizations/lti/credentials', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LtiCredentialsCreation',
    response: { 200: 'LtiCredentials', 403: 'FlatErrorResponse', default: 'FlatErrorResponse' },
    detail: {
      tags: ['Organization'],
      summary: 'Create a new couple of LTI 1.x credentials',
      description:
        'Flat for Education is a Certified LTI Provider. You can use these API methods to automate the creation of LTI credentials. You can read more about our LTI implementation, supported components and LTI Endpoints in our [Developer Documentation](https://flat.io/developers/docs/lti/).\n',
      operationId: 'createLtiCredentials',
      security: [{ OAuth2: ['edu.admin', 'edu.admin.lti'] }],
    },
  })
  .delete('/organizations/lti/credentials/:credentials', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.revokeLtiCredentialsParams,
    response: {
      204: t.Void(),
      403: 'FlatErrorResponse',
      404: 'FlatErrorResponse',
      default: 'FlatErrorResponse',
    },
    detail: {
      tags: ['Organization'],
      summary: 'Revoke LTI 1.x credentials',
      operationId: 'revokeLtiCredentials',
      security: [{ OAuth2: ['edu.admin', 'edu.admin.lti'] }],
    },
  })
  .get('/organizations/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: OrganizationsModel.listOrganizationUsersQuery,
    response: {
      200: OrganizationsModel.listOrganizationUsersResponse200,
      default: 'FlatErrorResponse',
    },
    detail: {
      tags: ['Organization'],
      summary: 'List the organization users',
      operationId: 'listOrganizationUsers',
      security: [{ OAuth2: ['edu.admin', 'edu.admin.users', 'edu.admin.users.readonly'] }],
    },
  })
  .post('/organizations/users', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserCreation',
    response: { 200: 'UserDetailsAdmin', default: 'FlatErrorResponse' },
    detail: {
      tags: ['Organization'],
      summary: 'Create a new user account',
      operationId: 'createOrganizationUser',
      security: [{ OAuth2: ['edu.admin', 'edu.admin.users'] }],
    },
  })
  .get('/organizations/users/count', ({ query }) => { throw new Error('Not implemented') }, {
    query: OrganizationsModel.countOrgaUsersQuery,
    response: { 200: OrganizationsModel.countOrgaUsersResponse200, default: 'FlatErrorResponse' },
    detail: {
      tags: ['Organization'],
      summary: 'Count the organization users using the provided filters',
      operationId: 'countOrgaUsers',
      security: [{ OAuth2: ['edu.admin', 'edu.admin.users', 'edu.admin.users.readonly'] }],
    },
  })
  .put('/organizations/users/:user', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationUserParams,
    body: 'UserAdminUpdate',
    response: { 200: 'UserDetailsAdmin', default: 'FlatErrorResponse' },
    detail: {
      tags: ['Organization'],
      summary: 'Update account information',
      operationId: 'updateOrganizationUser',
      security: [{ OAuth2: ['edu.admin', 'edu.admin.users'] }],
    },
  })
  .delete('/organizations/users/:user', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.removeOrganizationUserParams,
    query: OrganizationsModel.removeOrganizationUserQuery,
    response: { 204: t.Void(), default: 'FlatErrorResponse' },
    detail: {
      tags: ['Organization'],
      summary: 'Remove an account from Flat',
      description:
        'This operation removes an account from Flat and its data, including:\n* The music scores created by this user (documents, history, comments, collaboration information)\n* Education related data (assignments and classroom information)\n',
      operationId: 'removeOrganizationUser',
      security: [{ OAuth2: ['edu.admin', 'edu.admin.users'] }],
    },
  })
