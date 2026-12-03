import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ChannelSchema,
  ConversationIdSchema,
  DisplayNameSchema,
  DisplayNameUserSchema,
  HrefSchema,
  HrefUserSchema,
  ImageUrlSchema,
  MemberIdSchema,
  MemberStateSchema,
  NameConversationSchema,
  NameUserSchema,
  TimestampSchema,
  UserIdSchema,
  SuccessEmptyJSONResponse,
} from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    describeRoute({
      deprecated: true,
      description:
        'This endpoint is **DEPRECATED**. Please use [/v0.2/users](/api/conversation.v2#get-users).',
      operationId: 'getUsers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({ 'href?': HrefUserSchema, 'id?': UserIdSchema, 'name?': NameUserSchema }),
                ).array(),
              ),
            },
          },
          description: 'List of users',
        },
      },
      summary: 'List users',
      tags: ['user'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users',
    describeRoute({
      description: 'Note: Users must be created with an admin JWT.',
      operationId: 'createUser',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type({ 'href?': HrefUserSchema, 'id?': UserIdSchema })),
            },
          },
          description: 'Create a user response',
        },
      },
      summary: 'Create a user',
      tags: ['user'],
    }),
    validator(
      'json',
      type({
        'display_name?': DisplayNameUserSchema,
        'image_url?': ImageUrlSchema,
        'name?': NameUserSchema,
      }).describe('Create a Member in invite state '),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id',
    describeRoute({
      operationId: 'getUser',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ 'href?': 'string', 'id?': UserIdSchema, 'name?': NameUserSchema }),
              ),
            },
          },
          description: 'Retrieve a user',
        },
      },
      summary: 'Retrieve a user',
      tags: ['user'],
    }),
    validator('param', type({ user_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:user_id',
    describeRoute({
      operationId: 'updateUser',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type({ 'href?': HrefUserSchema, 'id?': UserIdSchema })),
            },
          },
          description: 'Retrieve a user',
        },
      },
      summary: 'Update a user',
      tags: ['user'],
    }),
    validator('param', type({ user_id: 'string' })),
    validator(
      'json',
      type({
        'channels?': ChannelSchema,
        'display_name?': DisplayNameUserSchema,
        'image_url?': ImageUrlSchema,
        'name?': NameUserSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id',
    describeRoute({
      operationId: 'deleteUser',
      responses: { '200': SuccessEmptyJSONResponse },
      summary: 'Delete a user',
      tags: ['user'],
    }),
    validator('param', type({ user_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/conversations',
    describeRoute({
      operationId: 'getuserConversations',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'display_name?': DisplayNameSchema,
                    'href?': HrefSchema,
                    'id?': ConversationIdSchema,
                    'image_url?': ImageUrlSchema,
                    'member_id?': MemberIdSchema,
                    'name?': NameConversationSchema,
                    'sequence_number?': type('number.integer').describe(
                      "the id of the last event of the conversation (event's id is an incremental number",
                    ),
                    'state?': MemberStateSchema,
                    'timestamp?': type({ 'created?': TimestampSchema }),
                  }),
                ).array(),
              ),
            },
          },
          description: 'List user conversations',
        },
      },
      summary: 'List user conversations',
      tags: ['user'],
    }),
    validator('param', type({ user_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
