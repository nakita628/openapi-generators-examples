import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { LabelSchema, PresenceSchema, SupportInfoSchema, UserSchema } from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    describeRoute({
      description: 'Search for users based on an email address or username\nOauthScopes: READ_USER',
      operationId: 'searchUser',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(UserSchema)) },
            'application/xml': { schema: resolver(z.array(UserSchema)) },
          },
          description: 'The users which match the search criteria',
        },
        '400': {
          description:
            'The request cannot be fulfilled due to bad syntax: <ul><li>a field constraint is violated</li></ul>',
        },
        '401': { description: 'The authentication was not successful' },
        '404': { description: 'The search term did not much any results' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_USER'] }],
      summary: 'Search for users',
      tags: ['Users'],
    }),
    validator('query', z.object({ name: z.string().max(2048) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/labels',
    describeRoute({
      description:
        'Returns all labels of the user that were defined either explicit or implicit via assignment to conversations.\nOauthScopes: READ_USER_PROFILE, ORGANIZE_CONVERSATIONS',
      operationId: 'getLabel',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.array(LabelSchema)) } },
          description: 'List of labels',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_USER_PROFILE', 'ORGANIZE_CONVERSATIONS'] }],
      summary: 'Returns all user labels',
      tags: ['Users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/labels',
    describeRoute({
      description:
        'Add a label to the list of user labels\nOauthScopes: WRITE_USER_PROFILE, ORGANIZE_CONVERSATIONS',
      operationId: 'addLabel',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(LabelSchema) },
            'application/xml': { schema: resolver(LabelSchema) },
          },
          description: 'The label was successfully added',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_USER_PROFILE', 'ORGANIZE_CONVERSATIONS'] }],
      summary: 'Add a user label',
      tags: ['Conversations'],
    }),
    validator(
      'form',
      z.object({ label: z.string().max(2048).meta({ description: 'The label value to add' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/labels/:labelId',
    describeRoute({
      description:
        'Remove a label from the list of user labels\nOauthScopes: WRITE_USER_PROFILE, ORGANIZE_CONVERSATIONS',
      operationId: 'removeLabel',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(LabelSchema) },
            'application/xml': { schema: resolver(LabelSchema) },
          },
          description: 'The label was successfully removed',
        },
        '400': {
          description:
            'The request cannot be fulfilled due to bad syntax: <ul><li>a field constraint is violated</li><li>the label does not exist</li></ul>',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_USER_PROFILE', 'ORGANIZE_CONVERSATIONS'] }],
      summary: 'Remove a user label',
      tags: ['Conversations'],
    }),
    validator('param', z.object({ labelId: z.string().max(2048) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/list',
    describeRoute({
      description: 'Search multiple users given by id or email address.\nOauthScopes: READ_USER',
      operationId: 'searchUsersList',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(UserSchema)) },
            'application/xml': { schema: resolver(z.array(UserSchema)) },
          },
          description: 'At least one user was found and returned in a list',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'The authentication was not successful' },
        '404': { description: 'No user was found' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_USER'] }],
      summary: 'Search multiple users.',
      tags: ['Users'],
    }),
    validator(
      'query',
      z.object({
        name: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().max(2048)),
        ),
        returnFullUserInfo: z.stringbool().default(false).exactOptional(),
        secondaryLookup: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/presence',
    describeRoute({
      description:
        'Gets the presence status of the users whose IDs or email addresses are given.\nOauthScopes: READ_USER',
      operationId: 'getPresence',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(PresenceSchema)) },
            'application/xml': { schema: resolver(z.array(PresenceSchema)) },
          },
          description: 'The presence states',
        },
        '400': {
          description:
            'The request cannot be fulfilled due to bad syntax: <ul><li>the userIds passed as parameter are not provided in the correct format</li><li> or a valid email address</li><li>a field constraint is violated</li></ul>',
        },
        '401': { description: 'The authentication was not successful' },
        '404': { description: 'One or more of the users do not exist' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_USER'] }],
      summary: 'Gets the presence status',
      tags: ['Users'],
    }),
    validator(
      'query',
      z.object({
        userIds: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().max(6500)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/presence',
    describeRoute({
      description:
        'Updates the presence status of the authenticated user.\nOauthScopes: WRITE_USER_PROFILE, MANAGE_PRESENCE',
      operationId: 'setUserPresence',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PresenceSchema) },
            'application/xml': { schema: resolver(PresenceSchema) },
          },
          description: 'The presence states',
        },
        '400': {
          description:
            'The request cannot be fulfilled due to bad syntax: <ul><li>the presence state is DND and the data format of the passed dndUntil is missing </li><li>a field constraint is violated</li></ul>',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_USER_PROFILE', 'MANAGE_PRESENCE'] }],
      summary: 'Updates the presence status',
      tags: ['Users'],
    }),
    validator(
      'form',
      z.object({
        clearDND: z
          .stringbool()
          .default(false)
          .meta({ description: 'Clear the DND of the user.' })
          .exactOptional(),
        dndUntil: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Timestamp until the DND state of the user is active. This field is mandatory when the state is set to DND.',
          })
          .exactOptional(),
        state: z.string().max(2048).meta({ description: "The user's presence." }),
        statusMessage: z
          .string()
          .max(2048)
          .meta({
            description: 'An optional status message that is displayed instead of the location',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/profile',
    describeRoute({
      description:
        "Gets the authenticated user's profile information.\nOauthScopes: READ_USER_PROFILE",
      operationId: 'getProfile',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(UserSchema) } },
          description: "Gets the authenticated user's profile information",
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_USER_PROFILE'] }],
      summary: "Gets the authenticated user's profile information",
      tags: ['Users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/profile',
    describeRoute({
      description:
        'Updates the user profile of the authenticated user\nOauthScopes: WRITE_USER_PROFILE',
      operationId: 'updateProfile',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(UserSchema) },
            'application/xml': { schema: resolver(UserSchema) },
          },
          description: 'The modified user object.',
        },
        '400': {
          description:
            'The request cannot be fulfilled due to bad syntax: <ul><li>the user does not exist</li><li>a field constraint is violated</li></ul>',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_USER_PROFILE'] }],
      summary: 'Updates the user profile',
      tags: ['Conversations'],
    }),
    validator(
      'form',
      z.object({
        firstname: z
          .string()
          .max(128)
          .meta({ description: 'The new firstname of the user' })
          .exactOptional(),
        jobTitle: z
          .string()
          .max(128)
          .meta({ description: 'The new job title of the user' })
          .exactOptional(),
        lastname: z
          .string()
          .max(128)
          .meta({ description: 'The new lastname of the user' })
          .exactOptional(),
        locale: z
          .enum([
            'EN_US',
            'DE_DE',
            'EN_GB',
            'ES_ES',
            'FR_FR',
            'IT_IT',
            'RU_RU',
            'ZH_HANS_CN',
            'PT_BR',
            'NL_NL',
            'CA_ES',
          ])
          .meta({
            description:
              'The new locale of the user. One of EN_US, DE_DE, EN_GB, ES_ES, FR_FR, IT_IT, RU_RU, ZH_HANS_CN.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/supportinfo',
    describeRoute({
      description:
        'Gets the support information for the tenant of the requesting user\nOauthScopes: READ_USER_PROFILE',
      operationId: 'getSupportInfo',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(SupportInfoSchema) } },
          description: 'The operation was successful, the support information returned',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_USER_PROFILE'] }],
      summary: 'Gets the support information',
      tags: ['Users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:emailAddress/getUserByEmail',
    describeRoute({
      description: 'Get user by first or secondary email address\nOauthScopes: READ_USER_PROFILE',
      operationId: 'getUserByEmailAddress',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(UserSchema) },
            'application/xml': { schema: resolver(UserSchema) },
          },
          description: 'User successfully retrieved',
        },
        '401': { description: 'The authentication was not successful' },
        '404': { description: 'User not found or not a session guest. ' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_USER_PROFILE'] }],
      summary: 'Get user by email',
      tags: ['Users'],
    }),
    validator('param', z.object({ emailAddress: z.string().max(2048) })),
    validator('query', z.object({ secondaryLookup: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id',
    describeRoute({
      description:
        'Gets the profile information of the user with the given ID.\nOauthScopes: READ_USER',
      operationId: 'getUserById',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(UserSchema) },
            'application/xml': { schema: resolver(UserSchema) },
          },
          description: 'The operation was successful, the user profile is returned',
        },
        '400': {
          description:
            'The request cannot be fulfilled due to bad syntax: <ul><li>the data format of the passed user does not match either a UUID (user primary key)</li><li> or an valid email address</li><li>or a field constraint is violated</li></ul>',
        },
        '401': { description: 'The authentication was not successful' },
        '404': { description: 'The user does not exist' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_USER'] }],
      summary: "Gets the user's profile information",
      tags: ['Users'],
    }),
    validator('param', z.object({ id: z.string().max(2048) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/presence',
    describeRoute({
      description:
        'Gets the presence status of the users whose ID or email address is given.\nOauthScopes: READ_USER',
      operationId: 'getUserPresence',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PresenceSchema) },
            'application/xml': { schema: resolver(PresenceSchema) },
          },
          description: 'The presence state',
        },
        '400': {
          description:
            'The request cannot be fulfilled due to bad syntax: <ul><li>the data format of the passed user does not match either a UUID (user primary key)</li><li> or a valid email address</li><li>or a field constraint is violated</li></ul>',
        },
        '401': { description: 'The authentication was not successful' },
        '404': { description: 'The user does not exist' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_USER'] }],
      summary: 'Gets the presence status',
      tags: ['Users'],
    }),
    validator('param', z.object({ id: z.string().max(2048) })),
    (c) => { throw new Error('Not implemented') },
  )
