import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.array(
                  v.partial(
                    v.object({ href: HrefUserSchema, id: UserIdSchema, name: NameUserSchema }),
                  ),
                ),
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
              schema: resolver(v.partial(v.object({ href: HrefUserSchema, id: UserIdSchema }))),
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
      v.pipe(
        v.partial(
          v.object({
            display_name: DisplayNameUserSchema,
            image_url: ImageUrlSchema,
            name: NameUserSchema,
          }),
        ),
        v.description('Create a Member in invite state '),
      ),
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
                v.partial(
                  v.object({
                    href: v.pipe(
                      v.string(),
                      v.metadata({
                        examples: [
                          'https://api.nexmo.com/v0.1/users/USR-63f61863-4a51-4f6b-86e1-46edebio0391',
                        ],
                      }),
                    ),
                    id: UserIdSchema,
                    name: NameUserSchema,
                  }),
                ),
              ),
            },
          },
          description: 'Retrieve a user',
        },
      },
      summary: 'Retrieve a user',
      tags: ['user'],
    }),
    validator('param', v.object({ user_id: v.string() })),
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
              schema: resolver(v.partial(v.object({ href: HrefUserSchema, id: UserIdSchema }))),
            },
          },
          description: 'Retrieve a user',
        },
      },
      summary: 'Update a user',
      tags: ['user'],
    }),
    validator('param', v.object({ user_id: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          channels: ChannelSchema,
          display_name: DisplayNameUserSchema,
          image_url: ImageUrlSchema,
          name: NameUserSchema,
        }),
      ),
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
    validator('param', v.object({ user_id: v.string() })),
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
                v.array(
                  v.partial(
                    v.object({
                      display_name: DisplayNameSchema,
                      href: HrefSchema,
                      id: ConversationIdSchema,
                      image_url: ImageUrlSchema,
                      member_id: MemberIdSchema,
                      name: NameConversationSchema,
                      sequence_number: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          "the id of the last event of the conversation (event's id is an incremental number",
                        ),
                        v.metadata({ examples: ['123'] }),
                      ),
                      state: MemberStateSchema,
                      timestamp: v.partial(v.object({ created: TimestampSchema })),
                    }),
                  ),
                ),
              ),
            },
          },
          description: 'List user conversations',
        },
      },
      summary: 'List user conversations',
      tags: ['user'],
    }),
    validator('param', v.object({ user_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
