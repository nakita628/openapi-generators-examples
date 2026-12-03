import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  FlatErrorResponseSchema,
  LtiCredentialsSchema,
  LtiCredentialsCreationSchema,
  OrganizationInvitationSchema,
  OrganizationInvitationCreationSchema,
  UserAdminUpdateSchema,
  UserCreationSchema,
  UserDetailsAdminSchema,
} from '../components'

export const organizationsHandler = new Hono()
  .get(
    '/organizations/invitations',
    describeRoute({
      operationId: 'listOrganizationInvitations',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(OrganizationInvitationSchema)) },
          },
          description: 'List of invitations',
        },
        default: {
          content: { 'application/json': { schema: resolver(FlatErrorResponseSchema) } },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['edu.admin', 'edu.admin.users', 'edu.admin.users.readonly'] }],
      summary: 'List the organization invitations',
      tags: ['Organization'],
    }),
    validator(
      'query',
      z.object({
        role: z.enum(['user', 'teacher', 'admin']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(50)
          .exactOptional(),
        next: z.string().exactOptional(),
        previous: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/invitations',
    describeRoute({
      description:
        "This method creates and sends invitation for teachers and admins.\n\nInvitations can only be used by new Flat users or users who are not part of the organization yet.\n\nIf the email of the user is already associated to a user of your organization, the API will simply update the role of the existing user and won't send an invitation. In this case, the property `usedBy` will be directly filled with the uniquer identifier of the corresponding user.\n",
      operationId: 'createOrganizationInvitation',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OrganizationInvitationSchema) } },
          description: 'New invitation created',
        },
        default: {
          content: { 'application/json': { schema: resolver(FlatErrorResponseSchema) } },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['edu.admin', 'edu.admin.users'] }],
      summary: 'Create a new invitation to join the organization',
      tags: ['Organization'],
    }),
    validator('json', OrganizationInvitationCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/invitations/:invitation',
    describeRoute({
      operationId: 'removeOrganizationInvitation',
      responses: {
        '204': { description: 'The invitation has been removed' },
        default: {
          content: { 'application/json': { schema: resolver(FlatErrorResponseSchema) } },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['edu.admin', 'edu.admin.users'] }],
      summary: 'Remove an organization invitation',
      tags: ['Organization'],
    }),
    validator('param', z.object({ invitation: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/lti/credentials',
    describeRoute({
      operationId: 'listLtiCredentials',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(LtiCredentialsSchema)) } },
          description: 'The list of LTI Credentials',
        },
        '403': {
          content: { 'application/json': { schema: resolver(FlatErrorResponseSchema) } },
          description: 'Not admin of an organization',
        },
        default: {
          content: { 'application/json': { schema: resolver(FlatErrorResponseSchema) } },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['edu.admin', 'edu.admin.lti', 'edu.admin.lti.readonly'] }],
      summary: 'List LTI 1.x credentials',
      tags: ['Organization'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/lti/credentials',
    describeRoute({
      description:
        'Flat for Education is a Certified LTI Provider. You can use these API methods to automate the creation of LTI credentials. You can read more about our LTI implementation, supported components and LTI Endpoints in our [Developer Documentation](https://flat.io/developers/docs/lti/).\n',
      operationId: 'createLtiCredentials',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LtiCredentialsSchema) } },
          description: 'The LTI Credentials',
        },
        '403': {
          content: { 'application/json': { schema: resolver(FlatErrorResponseSchema) } },
          description: 'Not admin of an organization',
        },
        default: {
          content: { 'application/json': { schema: resolver(FlatErrorResponseSchema) } },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['edu.admin', 'edu.admin.lti'] }],
      summary: 'Create a new couple of LTI 1.x credentials',
      tags: ['Organization'],
    }),
    validator('json', LtiCredentialsCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/lti/credentials/:credentials',
    describeRoute({
      operationId: 'revokeLtiCredentials',
      responses: {
        '204': { description: 'Credentials revoked' },
        '403': {
          content: { 'application/json': { schema: resolver(FlatErrorResponseSchema) } },
          description: 'Not admin of an organization',
        },
        '404': {
          content: { 'application/json': { schema: resolver(FlatErrorResponseSchema) } },
          description: 'Credentials not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(FlatErrorResponseSchema) } },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['edu.admin', 'edu.admin.lti'] }],
      summary: 'Revoke LTI 1.x credentials',
      tags: ['Organization'],
    }),
    validator('param', z.object({ credentials: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/users',
    describeRoute({
      operationId: 'listOrganizationUsers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UserDetailsAdminSchema)) } },
          description: 'List of users',
        },
        default: {
          content: { 'application/json': { schema: resolver(FlatErrorResponseSchema) } },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['edu.admin', 'edu.admin.users', 'edu.admin.users.readonly'] }],
      summary: 'List the organization users',
      tags: ['Organization'],
    }),
    validator(
      'query',
      z.object({
        sort: z.string().exactOptional(),
        direction: z.enum(['asc', 'desc']).exactOptional(),
        next: z.string().exactOptional(),
        previous: z.string().exactOptional(),
        role: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['user', 'teacher', 'admin'])),
          )
          .exactOptional(),
        q: z.string().exactOptional(),
        group: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        noActiveLicense: z.stringbool().exactOptional(),
        licenseExpirationDate: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        onlyIds: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/users',
    describeRoute({
      operationId: 'createOrganizationUser',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserDetailsAdminSchema) } },
          description: 'New user created',
        },
        default: {
          content: { 'application/json': { schema: resolver(FlatErrorResponseSchema) } },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['edu.admin', 'edu.admin.users'] }],
      summary: 'Create a new user account',
      tags: ['Organization'],
    }),
    validator('json', UserCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/users/count',
    describeRoute({
      operationId: 'countOrgaUsers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.int()) } },
          description: 'Number of users',
        },
        default: {
          content: { 'application/json': { schema: resolver(FlatErrorResponseSchema) } },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['edu.admin', 'edu.admin.users', 'edu.admin.users.readonly'] }],
      summary: 'Count the organization users using the provided filters',
      tags: ['Organization'],
    }),
    validator(
      'query',
      z.object({
        role: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['user', 'teacher', 'admin'])),
          )
          .exactOptional(),
        q: z.string().exactOptional(),
        group: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        noActiveLicense: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/users/:user',
    describeRoute({
      operationId: 'updateOrganizationUser',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserDetailsAdminSchema) } },
          description: 'User updated',
        },
        default: {
          content: { 'application/json': { schema: resolver(FlatErrorResponseSchema) } },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['edu.admin', 'edu.admin.users'] }],
      summary: 'Update account information',
      tags: ['Organization'],
    }),
    validator('param', z.object({ user: z.string() })),
    validator('json', UserAdminUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/users/:user',
    describeRoute({
      description:
        'This operation removes an account from Flat and its data, including:\n* The music scores created by this user (documents, history, comments, collaboration information)\n* Education related data (assignments and classroom information)\n',
      operationId: 'removeOrganizationUser',
      responses: {
        '204': { description: 'User deleted' },
        default: {
          content: { 'application/json': { schema: resolver(FlatErrorResponseSchema) } },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['edu.admin', 'edu.admin.users'] }],
      summary: 'Remove an account from Flat',
      tags: ['Organization'],
    }),
    validator('param', z.object({ user: z.string() })),
    validator('query', z.object({ convertToIndividual: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
