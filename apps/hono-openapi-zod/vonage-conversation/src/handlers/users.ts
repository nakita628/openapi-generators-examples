import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.array(
                  z.object({
                    href: HrefUserSchema.exactOptional(),
                    id: UserIdSchema.exactOptional(),
                    name: NameUserSchema.exactOptional(),
                  }),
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
              schema: resolver(
                z.object({
                  href: HrefUserSchema.exactOptional(),
                  id: UserIdSchema.exactOptional(),
                }),
              ),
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
      z
        .object({
          display_name: DisplayNameUserSchema.exactOptional(),
          image_url: ImageUrlSchema.exactOptional(),
          name: NameUserSchema.exactOptional(),
        })
        .meta({ description: 'Create a Member in invite state ' }),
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
                z.object({
                  href: z
                    .string()
                    .meta({
                      examples: [
                        'https://api.nexmo.com/v0.1/users/USR-63f61863-4a51-4f6b-86e1-46edebio0391',
                      ],
                    })
                    .exactOptional(),
                  id: UserIdSchema.exactOptional(),
                  name: NameUserSchema.exactOptional(),
                }),
              ),
            },
          },
          description: 'Retrieve a user',
        },
      },
      summary: 'Retrieve a user',
      tags: ['user'],
    }),
    validator('param', z.object({ user_id: z.string() })),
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
              schema: resolver(
                z.object({
                  href: HrefUserSchema.exactOptional(),
                  id: UserIdSchema.exactOptional(),
                }),
              ),
            },
          },
          description: 'Retrieve a user',
        },
      },
      summary: 'Update a user',
      tags: ['user'],
    }),
    validator('param', z.object({ user_id: z.string() })),
    validator(
      'json',
      z.object({
        channels: ChannelSchema.exactOptional(),
        display_name: DisplayNameUserSchema.exactOptional(),
        image_url: ImageUrlSchema.exactOptional(),
        name: NameUserSchema.exactOptional(),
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
    validator('param', z.object({ user_id: z.string() })),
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
                z.array(
                  z.object({
                    display_name: DisplayNameSchema.exactOptional(),
                    href: HrefSchema.exactOptional(),
                    id: ConversationIdSchema.exactOptional(),
                    image_url: ImageUrlSchema.exactOptional(),
                    member_id: MemberIdSchema.exactOptional(),
                    name: NameConversationSchema.exactOptional(),
                    sequence_number: z
                      .int()
                      .meta({
                        description:
                          "the id of the last event of the conversation (event's id is an incremental number",
                        examples: ['123'],
                      })
                      .exactOptional(),
                    state: MemberStateSchema.exactOptional(),
                    timestamp: z
                      .object({ created: TimestampSchema.exactOptional() })
                      .exactOptional(),
                  }),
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
    validator('param', z.object({ user_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
