import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            'application/json': { schema: resolver(v.array(OrganizationInvitationSchema)) },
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
      v.object({
        role: v.optional(v.picklist(['user', 'teacher', 'admin'])),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        next: v.optional(v.string()),
        previous: v.optional(v.string()),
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
    validator('param', v.object({ invitation: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/lti/credentials',
    describeRoute({
      operationId: 'listLtiCredentials',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(LtiCredentialsSchema)) } },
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
    validator('param', v.object({ credentials: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/users',
    describeRoute({
      operationId: 'listOrganizationUsers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(UserDetailsAdminSchema)) } },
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
      v.object({
        sort: v.optional(v.string()),
        direction: v.optional(v.picklist(['asc', 'desc'])),
        next: v.optional(v.string()),
        previous: v.optional(v.string()),
        role: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['user', 'teacher', 'admin'])),
          ),
        ),
        q: v.optional(v.string()),
        group: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        noActiveLicense: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        licenseExpirationDate: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        onlyIds: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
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
          content: { 'application/json': { schema: resolver(v.pipe(v.number(), v.integer())) } },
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
      v.partial(
        v.object({
          role: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['user', 'teacher', 'admin'])),
          ),
          q: v.string(),
          group: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          noActiveLicense: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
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
    validator('param', v.object({ user: v.string() })),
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
    validator('param', v.object({ user: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          convertToIndividual: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
