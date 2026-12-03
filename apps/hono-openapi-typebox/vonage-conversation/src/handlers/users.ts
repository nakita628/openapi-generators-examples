import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      href: Type.Optional(HrefUserSchema),
                      id: Type.Optional(UserIdSchema),
                      name: Type.Optional(NameUserSchema),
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
                toStandardSchemaV1(
                  Type.Object({
                    href: Type.Optional(HrefUserSchema),
                    id: Type.Optional(UserIdSchema),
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
      toStandardSchemaV1(
        Type.Object(
          {
            display_name: Type.Optional(DisplayNameUserSchema),
            image_url: Type.Optional(ImageUrlSchema),
            name: Type.Optional(NameUserSchema),
          },
          { description: 'Create a Member in invite state ' },
        ),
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
                toStandardSchemaV1(
                  Type.Object({
                    href: Type.Optional(
                      Type.String({
                        examples: [
                          'https://api.nexmo.com/v0.1/users/USR-63f61863-4a51-4f6b-86e1-46edebio0391',
                        ],
                      }),
                    ),
                    id: Type.Optional(UserIdSchema),
                    name: Type.Optional(NameUserSchema),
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
    validator('param', toStandardSchemaV1(Type.Object({ user_id: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    href: Type.Optional(HrefUserSchema),
                    id: Type.Optional(UserIdSchema),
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
    validator('param', toStandardSchemaV1(Type.Object({ user_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          channels: Type.Optional(ChannelSchema),
          display_name: Type.Optional(DisplayNameUserSchema),
          image_url: Type.Optional(ImageUrlSchema),
          name: Type.Optional(NameUserSchema),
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
    validator('param', toStandardSchemaV1(Type.Object({ user_id: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      display_name: Type.Optional(DisplayNameSchema),
                      href: Type.Optional(HrefSchema),
                      id: Type.Optional(ConversationIdSchema),
                      image_url: Type.Optional(ImageUrlSchema),
                      member_id: Type.Optional(MemberIdSchema),
                      name: Type.Optional(NameConversationSchema),
                      sequence_number: Type.Optional(
                        Type.Integer({
                          description:
                            "the id of the last event of the conversation (event's id is an incremental number",
                          examples: ['123'],
                        }),
                      ),
                      state: Type.Optional(MemberStateSchema),
                      timestamp: Type.Optional(
                        Type.Object({ created: Type.Optional(TimestampSchema) }),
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
    validator('param', toStandardSchemaV1(Type.Object({ user_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
