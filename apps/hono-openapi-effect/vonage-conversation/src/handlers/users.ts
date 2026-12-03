import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      href: Schema.optionalKey(HrefUserSchema),
                      id: Schema.optionalKey(UserIdSchema),
                      name: Schema.optionalKey(NameUserSchema),
                    }),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    href: Schema.optionalKey(HrefUserSchema),
                    id: Schema.optionalKey(UserIdSchema),
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          display_name: Schema.optionalKey(DisplayNameUserSchema),
          image_url: Schema.optionalKey(ImageUrlSchema),
          name: Schema.optionalKey(NameUserSchema),
        }).annotate({ description: 'Create a Member in invite state ' }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    href: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: [
                          'https://api.nexmo.com/v0.1/users/USR-63f61863-4a51-4f6b-86e1-46edebio0391',
                        ],
                      }),
                    ),
                    id: Schema.optionalKey(UserIdSchema),
                    name: Schema.optionalKey(NameUserSchema),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    href: Schema.optionalKey(HrefUserSchema),
                    id: Schema.optionalKey(UserIdSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Retrieve a user',
        },
      },
      summary: 'Update a user',
      tags: ['user'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channels: Schema.optionalKey(ChannelSchema),
          display_name: Schema.optionalKey(DisplayNameUserSchema),
          image_url: Schema.optionalKey(ImageUrlSchema),
          name: Schema.optionalKey(NameUserSchema),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      display_name: Schema.optionalKey(DisplayNameSchema),
                      href: Schema.optionalKey(HrefSchema),
                      id: Schema.optionalKey(ConversationIdSchema),
                      image_url: Schema.optionalKey(ImageUrlSchema),
                      member_id: Schema.optionalKey(MemberIdSchema),
                      name: Schema.optionalKey(NameConversationSchema),
                      sequence_number: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            "the id of the last event of the conversation (event's id is an incremental number",
                          jsonSchemaExamples: ['123'],
                        }),
                      ),
                      state: Schema.optionalKey(MemberStateSchema),
                      timestamp: Schema.optionalKey(
                        Schema.Struct({ created: Schema.optionalKey(TimestampSchema) }),
                      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
