import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ConversationSchema,
  ConversationDetailsSchema,
  ConversationItemSchema,
  ConversationParticipantsListSchema,
  ConversationSearchResultSchema,
  ConversationsPageSchema,
  LabelSchema,
  PinnedTopicSchema,
  StringSchema,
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

export const conversationsHandler = new Hono()
  .get(
    '/conversations',
    describeRoute({
      description:
        'Gets a list of conversations and communities the authenticated user participates in.\nOauthScopes: READ_CONVERSATIONS',
      operationId: 'getConversations',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ConversationSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(ConversationSchema))),
            },
          },
          description: 'The matching conversations',
        },
        '400': {
          description:
            'The request cannot be fulfilled due to bad syntax: <ul><li>a field constraint is violated</li></ul>',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS'] }],
      summary: 'Gets a list of conversations',
      tags: ['Conversations'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          modTime: Type.Optional(Type.String({ format: 'date-time' })),
          direction: Type.Optional(
            Type.Union([Type.Literal('BEFORE'), Type.Literal('AFTER')], { default: 'BEFORE' }),
          ),
          results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({
                      pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                      default: '25',
                    }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/byIds',
    describeRoute({
      description: 'Gets conversation based on the given IDs.\nOauthScopes: READ_CONVERSATIONS',
      operationId: 'getConversationsById',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ConversationSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(ConversationSchema))),
            },
          },
          description: 'List of existing conversations successfully retrieved.',
        },
        '400': { description: 'missing documentation' },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS'] }],
      summary: 'Gets conversations',
      tags: ['Conversations'],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ convIds: Type.Array(Type.String({ maxLength: 2048 })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/community',
    describeRoute({
      description:
        'Gets a list of communities. This endpoint can be used to explore the communities the authenticated user could join.\nOauthScopes: READ_CONVERSATIONS',
      operationId: 'getCommunityConversations',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ConversationSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(ConversationSchema))),
            },
          },
          description: 'The matching conversations',
        },
        '400': {
          description:
            'The request cannot be fulfilled due to bad syntax: <ul>a field constraint is violated</ul>',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS'] }],
      summary: 'Gets a list of communities',
      tags: ['Conversations'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          sort: Type.Optional(
            Type.Union(
              [
                Type.Literal('ALPHABETICALLY'),
                Type.Literal('RECENT_ACTIVITY'),
                Type.Literal('POPULARITY'),
              ],
              { default: 'ALPHABETICALLY' },
            ),
          ),
          order: Type.Optional(
            Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')], {
              default: 'ASCENDING',
            }),
          ),
          includeOwn: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          startIndex: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({
                      pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                      default: '0',
                    }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 255,
                () => 'must be <= 255',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({
                      pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                      default: '25',
                    }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/community',
    describeRoute({
      description:
        'Creates a community. Communities are open conversations that anyone in a Circuit domain (tenant) can join without having to be added by another user.\nOauthScopes: WRITE_CONVERSATIONS, MANAGE_CONVERSATIONS',
      operationId: 'createCommunityConversation',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConversationSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ConversationSchema)) },
          },
          description:
            'The conversation was created successfully and can be accessed via the conversation ID',
        },
        '400': {
          description:
            'The request cannot be fulfilled due to bad syntax: <ul><li>the userIds passed as parameter are not provided in the correct format</li><li> or an valid email address</li><li>or one or more of the user do not exist</li><li>a field constraint is violated</li></ul>',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS', 'MANAGE_CONVERSATIONS'] }],
      summary: 'Creates a community conversation',
      tags: ['Conversations'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          description: Type.Optional(
            Type.String({
              maxLength: 2048,
              description: 'An optional description for the community conversation',
            }),
          ),
          participants: Type.Optional(
            Type.Array(Type.String({ maxLength: 2048 }), {
              description:
                'list of participants that will be part of this conversation, specified by the Circuit user ID or the unique email address. At least one participant needs to be added',
            }),
          ),
          topic: Type.String({
            maxLength: 2048,
            description:
              'An optional topic of the conversation. If not set the Circuit client will render the names of the participants as topic of the conversation (the first 4 names will be used)',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversations/community/:convId',
    describeRoute({
      description:
        'Updates the information of the given community.\nOauthScopes: WRITE_CONVERSATIONS, MANAGE_CONVERSATIONS',
      operationId: 'updateConversationCommunity',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConversationSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ConversationSchema)) },
          },
          description: 'Gets the updated conversation object with the new topic / description',
        },
        '400': {
          description:
            'The request cannot be fulfilled due to bad syntax: <ul><li>the conversation does not exist</li><li>the conversation is not of type COMMUNITY</li><li>a field constraint is violated</li></ul>',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS', 'MANAGE_CONVERSATIONS'] }],
      summary: 'Updates the information of a community',
      tags: ['Conversations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ convId: Type.String({ maxLength: 2048 }) })),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          description: Type.Optional(
            Type.String({
              maxLength: 2048,
              description: 'An optional description for the community conversation',
            }),
          ),
          topic: Type.Optional(
            Type.String({
              maxLength: 2048,
              description:
                'An optional topic of the conversation. If not set the Circuit client will render the names of the participants as topic of the conversation (the first 4 names will be used)',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/community/:convId/join',
    describeRoute({
      description:
        'Adds the authenticated user to the given community (i.e., allows the user to join this community). Contrary to the operation of adding a new participant, this operation can only be performed by a user who is not yet a member of the community.\nOauthScopes: WRITE_CONVERSATIONS, MANAGE_CONVERSATIONS',
      operationId: 'joinCommunityConversation',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConversationSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ConversationSchema)) },
          },
          description: 'Gets the conversation object to which the participants was added',
        },
        '400': {
          description:
            'The request cannot be fulfilled due to bad syntax: <ul><li>the userIds passed as parameter are not provided in the correct format</li><li> or an valid email address</li><li>or one or more of the user do not exist</li><li>the conversation does not exist</li><li>the conversation is not of type COMMUNITY</li><li>a field constraint is violated</li></ul>',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS', 'MANAGE_CONVERSATIONS'] }],
      summary: 'Adds the authenticated user to a community',
      tags: ['Conversations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ convId: Type.String({ maxLength: 2048 }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/community/:convId/participants',
    describeRoute({
      description:
        'Adds one or more participants to the given community. This operation can only be performed by a user who is already a member of the community.\nOauthScopes: WRITE_CONVERSATIONS, MANAGE_CONVERSATIONS',
      operationId: 'addParticipantCommunity',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConversationSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ConversationSchema)) },
          },
          description: 'Gets the conversation object to which the participants were added.',
        },
        '400': {
          description:
            'The request cannot be fulfilled due to bad syntax: <ul><li>the userIds passed as parameter are not provided in the correct format</li><li> or an valid email address</li><li>or one or more of the user do not exist</li><li>the conversation does not exist</li><li>the conversation is not of type COMMUNITY</li><li>a field constraint is violated</li></ul>',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS', 'MANAGE_CONVERSATIONS'] }],
      summary: 'Adds participants to a community',
      tags: ['Conversations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ convId: Type.String({ maxLength: 2048 }) })),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          participants: Type.Array(Type.String({ maxLength: 6500 }), {
            description:
              'The IDs or the unique email addresses of the Circuit users that should to be added.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/community/:convId/participants',
    describeRoute({
      description:
        'Removes one or more participants from the given community. The last participant of a community cannot be removed. This operation can only be performed by a user who is already a member of the community.\nOauthScopes: WRITE_CONVERSATIONS, MANAGE_CONVERSATIONS',
      operationId: 'removeParticipantCommunity',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConversationSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ConversationSchema)) },
          },
          description: 'Gets the conversation object from which the participants were removed.',
        },
        '400': {
          description:
            'The request cannot be fulfilled due to bad syntax: <ul></li>the userIds passed as parameter are not provided in the correct format</li><li> or an valid email address</li><li>or one or more of the user do not exist</li><li>the conversation does not exist</li><li>the conversation is not of type COMMUNITY</li><li>a field constraint is violated</li></ul>',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS', 'MANAGE_CONVERSATIONS'] }],
      summary: 'Removes participants from a community',
      tags: ['Conversations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ convId: Type.String({ maxLength: 2048 }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ participants: Type.Array(Type.String({ maxLength: 6500 })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/conversationdetails',
    describeRoute({
      description:
        'Gets the conference details of the given conversations. Conference details include the URL, which is used to join the conference through a web or mobile application, as well as the dial-in phone numbers and conference PIN, which are used to join the conference by phone.\nOauthScopes: READ_CONVERSATIONS',
      operationId: 'getJoinDetailsMultiple',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ConversationDetailsSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(ConversationDetailsSchema))),
            },
          },
          description: 'The join details.',
        },
        '400': {
          description:
            'The request cannot be fulfilled due to bad syntax: <ul><li>the conversation does not exist</li></ul>',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS'] }],
      summary: 'Gets the conference details for multiple conversations',
      tags: ['Conversations'],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ convIds: Type.Array(Type.String({ maxLength: 2048 })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/direct',
    describeRoute({
      description:
        'Checks if a 1-to-1 conversation between the authenticated user and the user with the provided userId exists.\nOauthScopes: READ_CONVERSATIONS',
      operationId: 'getDirectConversation',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConversationSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ConversationSchema)) },
          },
          description: 'The conversation was found and can be accessed via the conversation ID',
        },
        '400': {
          description:
            'The request cannot be fulfilled due to bad syntax: <ul><li>the data format of the passed user does not match either a UUID (user primary key)</li><li> or an valid email address</li><li>or the user does not exist</li><li>or the user is the same who initiates the request</li></ul>',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS'] }],
      summary: 'Checks for a 1-to-1 conversation',
      tags: ['Conversations'],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ participant: Type.String({ maxLength: 2048 }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/direct',
    describeRoute({
      description:
        'Creates a 1-to-1 conversation between the authenticated user and the user with the provided userId. In case there is already an existing 1-to-1 conversation between these users, the endpoint returns the existing conversation.\nOauthScopes: WRITE_CONVERSATIONS, MANAGE_CONVERSATIONS',
      operationId: 'createDirectConversation',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConversationSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ConversationSchema)) },
          },
          description:
            'The conversation was created successfully and can be accessed via the conversation ID',
        },
        '400': {
          description:
            'The request cannot be fulfilled due to bad syntax: <ul><li>the data format of the passed user does not match either a UUID (user primary key)</li><li> or an valid email address</li><li>or the user does not exist</li><li>or the user is the same who initiates the request</li></ul>',
        },
        '401': { description: 'The authentication was not successful' },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConversationSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ConversationSchema)) },
          },
          description: 'A conversation already exists. The response contains this conversation.',
        },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS', 'MANAGE_CONVERSATIONS'] }],
      summary: 'Creates a 1-to-1 conversation',
      tags: ['Conversations'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          participant: Type.String({
            maxLength: 2048,
            description:
              'The participant that will be part of this conversation together with the creator, specified by the Circuit user ID or the unique email address',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/favorite',
    describeRoute({
      description:
        'Gets the conversationIds which are marked as favorites.\nOauthScopes: READ_CONVERSATIONS',
      operationId: 'getFavoriteConversations',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.Array(StringSchema))) } },
          description: 'A list of marked conversations or an empty response.',
        },
        '400': {
          description:
            'The request cannot be fulfilled due to bad syntax: <ul><li>the conversation does not exist</li><li>the user is no participant of the conversation</li><li>a field constraint is violated</li></ul>',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS'] }],
      summary: 'Gets favorite conversations',
      tags: ['Conversations'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/group',
    describeRoute({
      description:
        'Creates a group conversation between three or more users. The authenticated user is directly added to this conversation.\nOauthScopes: WRITE_CONVERSATIONS, MANAGE_CONVERSATIONS',
      operationId: 'createGroupConversation',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConversationSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ConversationSchema)) },
          },
          description:
            'The conversation was created successfully and can be accessed via the conversation ID',
        },
        '400': {
          description:
            'The request cannot be fulfilled due to bad syntax: <ul><li>the userIds passed as parameter are not provided in the correct format</li><li> or an valid email address</li><li>or one or more of the user do not exist</li><li>a field constraint is violated</li></ul>',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS', 'MANAGE_CONVERSATIONS'] }],
      summary: 'Creates a group conversation',
      tags: ['Conversations'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          participants: Type.Array(Type.String({ maxLength: 2048 }), {
            description:
              'A list of participants that will be part of this conversation, specified by the Circuit user ID or the unique email address. At least one participant needs to be added',
          }),
          topic: Type.Optional(
            Type.String({
              maxLength: 2048,
              description:
                'An optional topic of the conversation. If not set the Circuit client will render the names of the participants as topic of the conversation (the first 4 names will be used)',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversations/group/:convId',
    describeRoute({
      description:
        'Updates the information of the given group conversation.\nOauthScopes: WRITE_CONVERSATIONS, MANAGE_CONVERSATIONS',
      operationId: 'updateConversationGroup',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConversationSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ConversationSchema)) },
          },
          description: 'Gets the updated conversation object with the new topic',
        },
        '400': {
          description:
            'The request cannot be fulfilled due to bad syntax: <ul><li>the conversation does not exist</li><li>the conversation is not of type GROUP</li><li>a field constraint is violated</li></ul>',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS', 'MANAGE_CONVERSATIONS'] }],
      summary: 'Updates the information of a group conversation',
      tags: ['Conversations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ convId: Type.String({ maxLength: 2048 }) })),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          topic: Type.Optional(
            Type.String({
              maxLength: 2048,
              description:
                'An optional topic of the conversation. If not set the Circuit client will render the names of the participants as topic of the conversation (the first 4 names will be used)',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/group/:convId/participants',
    describeRoute({
      description:
        'Adds one or more participants to the given group conversation. This operation can only be performed by a user who is already a member of the conversation.\nOauthScopes: WRITE_CONVERSATIONS, MANAGE_CONVERSATIONS',
      operationId: 'addParticipantGroup',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConversationSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ConversationSchema)) },
          },
          description: 'Gets the conversation object to which the participants were added.',
        },
        '400': {
          description:
            'The request cannot be fulfilled due to bad syntax: <ul><li>the userIds passed as parameter are not provided in the correct format</li><li> or an valid email address</li><li>or one or more of the user do not exist</li><li>the conversation does not exist</li><li>the conversation is not of type GROUP</li><li>a field constraint is violated</li></ul>',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS', 'MANAGE_CONVERSATIONS'] }],
      summary: 'Adds participants to a group conversation',
      tags: ['Conversations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ convId: Type.String({ maxLength: 2048 }) })),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          participants: Type.Array(Type.String({ maxLength: 6500 }), {
            description:
              'The IDs or the unique email addresses of the Circuit users that should to be added.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/group/:convId/participants',
    describeRoute({
      description:
        'Removes one or more participants from the given group conversation. The last participant of a group conversation cannot be removed. This operation can only be performed on behalf of a user who is already a member of the conversation.\nOauthScopes: WRITE_CONVERSATIONS, MANAGE_CONVERSATIONS',
      operationId: 'removeParticipantGroup',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConversationSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ConversationSchema)) },
          },
          description: 'Gets the conversation object from which the participants were removed.',
        },
        '400': {
          description:
            'The request cannot be fulfilled due to bad syntax: <ul><li>the userIds passed as parameter are not provided in the correct format</li><li> or an valid email address</li><li>or one or more of the user do not exist</li><li>the conversation does not exist</li><li>the conversation is not of type GROUP</li><li>a field constraint is violated</li></ul>',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS', 'MANAGE_CONVERSATIONS'] }],
      summary: 'Removes participants from a group conversation',
      tags: ['Conversations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ convId: Type.String({ maxLength: 2048 }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ participants: Type.Array(Type.String({ maxLength: 6500 })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/label/:labelId',
    describeRoute({
      description:
        'Returns conversations with matching labels and paginated \nOauthScopes: READ_CONVERSATIONS',
      operationId: 'getConversationsByLabel',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConversationsPageSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ConversationsPageSchema)) },
          },
          description: 'Returns a list of conversations that are tagged with a certain label',
        },
        '400': { description: 'he request cannot be fulfilled due to bad syntax' },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS'] }],
      summary: 'Returns conversations with a certain label',
      tags: ['Conversations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ labelId: Type.String({ maxLength: 2048 }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          nextPagePointer: Type.Optional(Type.String({ maxLength: 2048 })),
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({
                      pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                      default: '25',
                    }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/messages/flag',
    describeRoute({
      description:
        'Gets a list of all the messages the authenticated user has flagged. This endpoint should be used carefully in case where the authenticated user has a lot of flagged messages.\nOauthScopes: READ_CONVERSATIONS',
      operationId: 'getFlagItemConv',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(toStandardSchemaV1(Type.Array(ConversationItemSchema))) },
          },
          description: 'Gets the list of flagged items',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS'] }],
      summary: 'Gets a list of the flagged messages',
      tags: ['Conversations'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/messages/:itemId',
    describeRoute({
      description: 'Returns a text item for a given item id\nOauthScopes: READ_CONVERSATIONS',
      operationId: 'getSingleConversationtem',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConversationItemSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ConversationItemSchema)) },
          },
          description: 'The item was successful returned',
        },
        '400': { description: 'The item with the given id was not found' },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS'] }],
      summary: 'Returns a text item',
      tags: ['Conversations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ itemId: Type.String({ maxLength: 2048 }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/moderate/:convId',
    describeRoute({
      description:
        'Set a conversation in moderatd mode. Moderators can be added and removed\nOauthScopes: WRITE_CONVERSATIONS, MODERATE_CONVERSATIONS',
      operationId: 'moderateConversation',
      responses: {
        '200': { description: 'The conversation is in moderated mode' },
        '401': { description: 'Permission denied' },
        '403': { description: 'Forbidden to edit this conversation' },
        '500': { description: 'Internal server error' },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS', 'MODERATE_CONVERSATIONS'] }],
      summary: 'Set conversation moderated',
      tags: ['Conversations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ convId: Type.String({ maxLength: 2048 }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/resolveinvitetoken',
    describeRoute({
      description: 'Resolves an invite token to a conversation\nOauthScopes: READ_CONVERSATIONS',
      operationId: 'resolveInvitationToken',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConversationSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ConversationSchema)) },
          },
          description:
            'Returns the conversation object that belongs to the invite token if you are member of the conversation',
        },
        '400': { description: 'In case no invitation token was send' },
        '401': { description: 'The authentication was not successful' },
        '404': {
          description: 'If the token does not exist or you are not member of the conversation ',
        },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS'] }],
      summary: 'Resolves an invite token to a conversation',
      tags: ['Conversations'],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ token: Type.String({ maxLength: 2048 }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/search',
    describeRoute({
      description:
        'Performs a search for conversation content. A maximum of 100 conversations is returned. If you hit this limit you should refine the search term.\nOauthScopes: READ_CONVERSATIONS',
      operationId: 'searchConversations',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConversationSearchResultSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(ConversationSearchResultSchema)),
            },
          },
          description: 'A list of conversations and items that match the term',
        },
        '400': {
          description:
            'The request cannot be fulfilled due to bad syntax: <ul><li>the user is no participant of the conversation</li><li>a field constraint is violated</li></ul>',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS'] }],
      summary: 'Performs a conversation search',
      tags: ['Conversations'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          term: Type.String({ maxLength: 2048 }),
          includeItemIds: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          scope: Type.Optional(
            Type.Union(
              [
                Type.Literal('FILES'),
                Type.Literal('PEOPLE'),
                Type.Literal('MEMBERS'),
                Type.Literal('MESSAGES'),
                Type.Literal('SENTBY'),
                Type.Literal('ALL'),
                Type.Literal('CONVERSATIONS'),
                Type.Literal('LABEL'),
                Type.Literal('FILTER'),
              ],
              { default: 'ALL' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/unmoderate/:convId',
    describeRoute({
      description:
        'Set a conversation to unmoderatd mode\nOauthScopes: WRITE_CONVERSATIONS, MODERATE_CONVERSATIONS',
      operationId: 'unmoderateConversation',
      responses: {
        '200': { description: 'The conversation is in unmoderated mode' },
        '401': { description: 'Forbidden to edit this conversation' },
        '403': { description: 'Permission denied' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS', 'MODERATE_CONVERSATIONS'] }],
      summary: 'Set conversation unmoderated',
      tags: ['Conversations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ convId: Type.String({ maxLength: 2048 }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:convId',
    describeRoute({
      description: 'Gets a conversation based on the given ID.\nOauthScopes: READ_CONVERSATIONS',
      operationId: 'getConversationbyId',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConversationSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ConversationSchema)) },
          },
          description: 'Gets the conversation object',
        },
        '400': {
          description:
            'The request cannot be fulfilled due to bad syntax: <ul><li>the conversation does not exist</li><li>a field constraint is violated</li></ul>',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS'] }],
      summary: 'Gets a conversation',
      tags: ['Conversations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ convId: Type.String({ maxLength: 2048 }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:convId/archive',
    describeRoute({
      description: 'Archives a conversation by muting it\nOauthScopes: WRITE_CONVERSATIONS',
      operationId: 'archiveConversation',
      responses: {
        '200': { description: 'The conversation was successfully archived' },
        '400': {
          description:
            'The request cannot be fulfilled due to bad syntax: <ul><li>the conversation does not exist</li><li>the user is no participant of the conversation</li><li>a field constraint is violated</li></ul>',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS'] }],
      summary: 'Archives conversation',
      tags: ['Conversations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ convId: Type.String({ maxLength: 2048 }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:convId/archive',
    describeRoute({
      description:
        'The conversation will no longer be archived but active again\nOauthScopes: WRITE_CONVERSATIONS',
      operationId: 'undoArchiveConversation',
      responses: {
        '200': { description: 'The conversation was successfully unmarked' },
        '400': {
          description:
            'The request cannot be fulfilled due to bad syntax: <ul><li>the conversation does not exist</li><li>the user is no participant of the conversation</li><li>a field constraint is violated</li><li>the conversation was not marked before</li></ul>',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS'] }],
      summary: 'Unmute conversation',
      tags: ['Conversations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ convId: Type.String({ maxLength: 2048 }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:convId/conversationdetails',
    describeRoute({
      description:
        'Gets the conference details of the given conversation. Conference details include the URL, which is used to join the conference through a web or mobile application, as well as the dial-in phone numbers and conference PIN, which are used to join the conference by phone.\nOauthScopes: READ_CONVERSATIONS',
      operationId: 'getJoinDetails',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConversationDetailsSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ConversationDetailsSchema)) },
          },
          description: 'The join details.',
        },
        '400': {
          description:
            'The request cannot be fulfilled due to bad syntax: <ul><li>the conversation does not exist</li></ul>',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS'] }],
      summary: 'Gets the conference details of a conversation',
      tags: ['Conversations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ convId: Type.String({ maxLength: 2048 }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:convId/favorite',
    describeRoute({
      description:
        'Adds a conversation to the favorites. Favorites can be displayed in a separate side tab inside of the Circuit client to have a better overview of important conversations.\nOauthScopes: WRITE_CONVERSATIONS',
      operationId: 'addFavorite',
      responses: {
        '200': { description: 'The conversation was successfully marked' },
        '400': {
          description:
            'The request cannot be fulfilled due to bad syntax: <ul><li>the conversation does not exist</li><li>the user is no participant of the conversation</li><li>a field constraint is violated</li></ul>',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS'] }],
      summary: 'Adds a conversation to the favorites',
      tags: ['Conversations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ convId: Type.String({ maxLength: 2048 }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:convId/favorite',
    describeRoute({
      description:
        'Removes a conversation from favorites. Favorites can be displayed in a separate side tab inside of the Circuit client to have a better overview of important conversations.\nOauthScopes: WRITE_CONVERSATIONS',
      operationId: 'deleteFavorite',
      responses: {
        '200': { description: 'The conversation was successfully unmarked' },
        '400': {
          description:
            'The request cannot be fulfilled due to bad syntax: <ul><li>the conversation does not exist</li><li>the user is no participant of the conversation</li><li>a field constraint is violated</li><li>the conversation was not marked before</li></ul>',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS'] }],
      summary: 'Removes a conversation from favorites',
      tags: ['Conversations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ convId: Type.String({ maxLength: 2048 }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:convId/items',
    describeRoute({
      description: 'Gets a list of conversation items.\nOauthScopes: READ_CONVERSATIONS',
      operationId: 'getConversationItems',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ConversationItemSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(ConversationItemSchema))),
            },
          },
          description: 'The matching conversation items',
        },
        '400': {
          description:
            'The request cannot be fulfilled due to bad syntax: <ul><li>a field constraint is violated</li></ul>',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS'] }],
      summary: 'Gets a list of conversation items',
      tags: ['Conversations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ convId: Type.String({ maxLength: 2048 }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          modTime: Type.Optional(Type.String({ format: 'date-time' })),
          direction: Type.Optional(
            Type.Union([Type.Literal('BEFORE'), Type.Literal('AFTER')], { default: 'BEFORE' }),
          ),
          results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({
                      pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                      default: '25',
                    }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:convId/label',
    describeRoute({
      description:
        'Adds a label to a conversation, you can search and organize your conversations based on these labels\nOauthScopes: WRITE_CONVERSATIONS, ORGANIZE_CONVERSATIONS',
      operationId: 'assignLabel',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LabelSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(LabelSchema)) },
          },
          description: 'The label was successfully added',
        },
        '400': {
          description:
            'The request cannot be fulfilled due to bad syntax: <ul><li>a field constraint is violated</li><li>you reached the maximum of 250 labels</li></ul>',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS', 'ORGANIZE_CONVERSATIONS'] }],
      summary: 'Adds a label to a conversation',
      tags: ['Conversations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ convId: Type.String({ maxLength: 2048 }) })),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({ label: Type.String({ maxLength: 2048, description: 'The actual label ' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:convId/label/:labelId',
    describeRoute({
      description:
        'Removes a label from a conversation, you can search and organize your conversations based on these labels\nOauthScopes: WRITE_CONVERSATIONS',
      operationId: 'unassignLabel',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LabelSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(LabelSchema)) },
          },
          description: 'The label was successfully removed',
        },
        '400': {
          description:
            'The request cannot be fulfilled due to bad syntax: <ul><li>a field constraint is violated</li><li>the label was not assigned to the conversation</li></ul>',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS'] }],
      summary: 'Removes a label from a conversation',
      tags: ['Conversations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          convId: Type.String({ maxLength: 2048 }),
          labelId: Type.String({ maxLength: 2048 }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:convId/messages',
    describeRoute({
      description:
        'Adds a message to the given conversation. This operation can be only performed on behalf of a user who is already a member of the conversation.\nOauthScopes: WRITE_CONVERSATIONS, CREATE_CONVERSATIONS_CONTENT',
      operationId: 'addTextItem',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConversationItemSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ConversationItemSchema)) },
          },
          description: 'Gets the new text item object',
        },
        '400': {
          description:
            'The request cannot be fulfilled due to bad syntax: <ul><li>the conversation does not exist</li><li>the user is no participant of the conversation</li><li>a field constraint is violated</li></ul>',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS', 'CREATE_CONVERSATIONS_CONTENT'] }],
      summary: 'Adds a message to a conversation',
      tags: ['Conversations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ convId: Type.String({ maxLength: 2048 }) })),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          attachments: Type.Optional(
            Type.Array(Type.String({ maxLength: 16000 }), {
              description: 'A comma separated list of attachment IDs from the file API.',
            }),
          ),
          content: Type.Optional(
            Type.String({
              maxLength: 16384,
              description:
                'The actual content of the item, is mandatory unless an attachment is added',
            }),
          ),
          formMetaData: Type.Optional(
            Type.String({
              maxLength: 32768,
              description: 'The form meta data of the new text item',
            }),
          ),
          subject: Type.Optional(
            Type.String({
              maxLength: 255,
              description: 'The subject (headline) of the new text item',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:convId/messages/flag',
    describeRoute({
      description:
        'Gets a list of all the flagged messages in the given conversation.\nOauthScopes: READ_CONVERSATIONS, ORGANIZE_CONVERSATIONS',
      operationId: 'getFlagItem',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ConversationItemSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(ConversationItemSchema))),
            },
          },
          description: 'Gets the list of flagged items',
        },
        '400': {
          description:
            'The request cannot be fulfilled due to bad syntax: <ul><li>the conversation does not exist</li><li>a field constraint is violated</li></ul>',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS', 'ORGANIZE_CONVERSATIONS'] }],
      summary: 'Gets a list of the flagged messages of a conversation',
      tags: ['Conversations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ convId: Type.String({ maxLength: 2048 }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversations/:convId/messages/:itemId',
    describeRoute({
      description:
        'Updates the content or subject of the existing message. Only the creator of the message is allowed to perform this operation.\nOauthScopes: WRITE_CONVERSATIONS, UPDATE_CONVERSATION_CONTENT',
      operationId: 'updateTextItem',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConversationItemSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ConversationItemSchema)) },
          },
          description: 'Gets the modified text item object',
        },
        '400': {
          description:
            'The request cannot be fulfilled due to bad syntax: <ul><li>the conversation does not exist</li><li>the user is no participant of the conversation</li><li>a field constraint is violated</li></ul>',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS', 'UPDATE_CONVERSATION_CONTENT'] }],
      summary: 'Updates a message',
      tags: ['Conversations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          convId: Type.String({ maxLength: 2048 }),
          itemId: Type.String({ maxLength: 2048 }),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          attachments: Type.Optional(
            Type.Array(Type.String({ maxLength: 16000 }), {
              description: 'A comma separated list of attachment IDs from the file API.',
            }),
          ),
          content: Type.Optional(
            Type.String({ maxLength: 16384, description: 'The actual content of the item' }),
          ),
          formMetaData: Type.Optional(
            Type.String({
              maxLength: 32768,
              description: 'The form meta data of the new text item',
            }),
          ),
          subject: Type.Optional(
            Type.String({
              maxLength: 255,
              description: 'The subject (headline) of the new text item',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:convId/messages/:itemId',
    describeRoute({
      description:
        'Adds a message to the existing item. The added message will be a child item of the message with the given itemId.\nOauthScopes: WRITE_CONVERSATIONS',
      operationId: 'addTextItemWithParent',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConversationItemSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ConversationItemSchema)) },
          },
          description: 'Gets the new text item object',
        },
        '400': {
          description:
            'The request cannot be fulfilled due to bad syntax: <ul><li>the conversation does not exist</li><li>the parent item does not exist</li><li>the user is no participant of the conversation</li><li>a field constraint is violated</li></ul>',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS'] }],
      summary: 'Adds a message to an item',
      tags: ['Conversations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          convId: Type.String({ maxLength: 2048 }),
          itemId: Type.String({ maxLength: 2048 }),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          attachments: Type.Optional(
            Type.Array(Type.String({ maxLength: 4096 }), {
              description: 'A comma separated list of attachment IDs from the file API.',
            }),
          ),
          content: Type.Optional(
            Type.String({ maxLength: 16384, description: 'The actual content of the item' }),
          ),
          formMetaData: Type.Optional(
            Type.String({
              maxLength: 32768,
              description: 'The form meta data of the new text item',
            }),
          ),
          subject: Type.Optional(
            Type.String({
              maxLength: 255,
              description: 'The subject (headline) of the new text item',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:convId/messages/:itemId',
    describeRoute({
      description:
        "Marks a message in the given conversation as deleted. Deleted messages are still part of the conversation, but their content is no more visible. This operation can only be performed on behalf of the message's creator.\nOauthScopes: WRITE_CONVERSATIONS, DELETE_CONVERSATIONS_CONTENT",
      operationId: 'deleteTextItem',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConversationItemSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ConversationItemSchema)) },
          },
          description: 'Gets the deleted text item object',
        },
        '400': {
          description:
            'The request cannot be fulfilled due to bad syntax: <ul><li>the conversation does not exist</li><li>the item does not exist</li><li>the user is no participant of the conversation</li><li>a field constraint is violated</li></ul>',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS', 'DELETE_CONVERSATIONS_CONTENT'] }],
      summary: 'Deletes a message from a conversation',
      tags: ['Conversations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          convId: Type.String({ maxLength: 2048 }),
          itemId: Type.String({ maxLength: 2048 }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:convId/messages/:itemId/flag',
    describeRoute({
      description:
        'Adds a flag to the given message in the given conversation.\nOauthScopes: WRITE_CONVERSATIONS, ORGANIZE_CONVERSATIONS',
      operationId: 'flagItem',
      responses: {
        '200': { description: 'The item was successful flagged' },
        '400': {
          description:
            'The request cannot be fulfilled due to bad syntax: <ul><li>the conversation does not exist</li><li>the item does not exist</li><li>the user is no participant of the conversation</li><li>a field constraint is violated</li></ul>',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS', 'ORGANIZE_CONVERSATIONS'] }],
      summary: 'Adds a flag to a message in a conversation',
      tags: ['Conversations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          convId: Type.String({ maxLength: 2048 }),
          itemId: Type.String({ maxLength: 2048 }),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          itemCreationTime: Type.Optional(
            Type.String({ maxLength: 2048, description: 'The time when the item was created' }),
          ),
          parentId: Type.Optional(
            Type.String({ maxLength: 2048, description: "The ID of the item's parent" }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:convId/messages/:itemId/flag',
    describeRoute({
      description:
        'Removes the flag from a given message that is posted to the given conversation.\nOauthScopes: WRITE_CONVERSATIONS, ORGANIZE_CONVERSATIONS',
      operationId: 'unFlagItem',
      responses: {
        '200': { description: 'The flagged state of item was successfully removed' },
        '400': {
          description:
            'The request cannot be fulfilled due to bad syntax: <ul><li>the conversation does not exist</li><li>the item does not exist</li><li>the user is no participant of the conversation</li><li>a field constraint is violated</li></ul>',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS', 'ORGANIZE_CONVERSATIONS'] }],
      summary: 'Removes the flag from a message',
      tags: ['Conversations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          convId: Type.String({ maxLength: 2048 }),
          itemId: Type.String({ maxLength: 2048 }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:convId/messages/:itemId/like',
    describeRoute({
      description:
        'Adds a "like" to the given message in the given conversation\nOauthScopes: WRITE_CONVERSATIONS, UPDATE_CONVERSATION_CONTENT',
      operationId: 'likeItem',
      responses: {
        '200': { description: 'The item was successful liked' },
        '400': {
          description:
            'The request cannot be fulfilled due to bad syntax: <ul><li>the conversation does not exist</li><li>the item does not exist</li><li>the user is no participant of the conversation</li><li>a field constraint is violated</li></ul>',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS', 'UPDATE_CONVERSATION_CONTENT'] }],
      summary: 'Adds a "like" to a message',
      tags: ['Conversations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          convId: Type.String({ maxLength: 2048 }),
          itemId: Type.String({ maxLength: 2048 }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:convId/messages/:itemId/like',
    describeRoute({
      description:
        'Removes a "like" from the given message in the given conversation\nOauthScopes: WRITE_CONVERSATIONS, UPDATE_CONVERSATION_CONTENT',
      operationId: 'unlikeItem',
      responses: {
        '200': { description: 'The item was successful unliked' },
        '400': {
          description:
            'The request cannot be fulfilled due to bad syntax: <ul><li>the conversation does not exist</li><li>the item does not exist</li><li>the user is no participant of the conversation</li><li>a field constraint is violated</li></ul>',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS', 'UPDATE_CONVERSATION_CONTENT'] }],
      summary: 'Removes a "like" from a message',
      tags: ['Conversations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          convId: Type.String({ maxLength: 2048 }),
          itemId: Type.String({ maxLength: 2048 }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:convId/moderators',
    describeRoute({
      description:
        'Adds a list of moderators to a conversation\nOauthScopes: WRITE_CONVERSATIONS, MANAGE_CONVERSATIONS',
      operationId: 'addModerators',
      responses: {
        '200': { description: 'The moderators were successfully added' },
        '400': { description: 'Error reading list of moderators to add' },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS', 'MANAGE_CONVERSATIONS'] }],
      summary: 'Add moderators',
      tags: ['Conversations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ convId: Type.String({ maxLength: 2048 }) })),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          moderators: Type.Array(Type.String({ maxLength: 6500 }), {
            description: 'The list of moderator ids to add ',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:convId/moderators',
    describeRoute({
      description:
        'Removes a list of moderators from a conversation\nOauthScopes: WRITE_CONVERSATIONS, MODERATE_CONVERSATIONS',
      operationId: 'removeModerators',
      responses: {
        '200': { description: 'The moderators were successfully removed' },
        '400': { description: 'Failure in moderators list' },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS', 'MODERATE_CONVERSATIONS'] }],
      summary: 'Remove moderators',
      tags: ['Conversations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ convId: Type.String({ maxLength: 2048 }) })),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          moderators: Type.Array(Type.String({ maxLength: 6500 }), {
            description: 'The list of moderator ids to remove',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:convId/participants',
    describeRoute({
      description:
        'Performs a search for participants. The max number of participants is configurable. If more participants are available a search pointer is returned for consecutive calls.\nOauthScopes: READ_CONVERSATIONS',
      operationId: 'getParticipantsByConvId',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ConversationParticipantsListSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(ConversationParticipantsListSchema))),
            },
          },
          description: 'A list of conversations and items that match the term',
        },
        '400': {
          description:
            'The request cannot be fulfilled due to bad syntax: <ul><li>the user is no participant of the conversation</li><li>a field constraint is violated</li></ul>',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS'] }],
      summary: 'Performs a list of participants',
      tags: ['Conversations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ convId: Type.String({ maxLength: 2048 }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pageSize: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 25,
              () => 'must be <= 25',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          name: Type.Optional(Type.String({ maxLength: 2048 })),
          type: Type.Optional(
            Type.Union(
              [
                Type.Literal('REGULAR'),
                Type.Literal('MODERATOR'),
                Type.Literal('GUEST'),
                Type.Literal('FORMER'),
                Type.Literal('BOT'),
              ],
              { default: 'REGULAR' },
            ),
          ),
          searchPointer: Type.Optional(Type.String({ maxLength: 2048 })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:convId/pins',
    describeRoute({
      description: 'Returns pinned topics of a conversation\nOauthScopes: READ_CONVERSATIONS',
      operationId: 'getPinnedConversations',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PinnedTopicSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(PinnedTopicSchema))),
            },
          },
          description: 'The pinned topics',
        },
        '400': { description: 'The request cannot be fulfilled due to bad syntax' },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS'] }],
      summary: 'Returns pinned topics of a conversation',
      tags: ['Conversations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ convId: Type.String({ maxLength: 2048 }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:convId/pins/:itemId',
    describeRoute({
      description: 'Pins a topic of a conversation\nOauthScopes: READ_CONVERSATIONS',
      operationId: 'pinAConversation',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConversationSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ConversationSchema)) },
          },
          description: 'Returns the pinned conversation conversation after pinning a topic',
        },
        '400': { description: 'The request cannot be fulfilled due to bad syntax' },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS'] }],
      summary: 'Pins a topic of a conversation',
      tags: ['Conversations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          convId: Type.String({ maxLength: 2048 }),
          itemId: Type.String({ maxLength: 2048 }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:convId/pins/:itemId',
    describeRoute({
      description: 'Unpins a topic of a conversation\nOauthScopes: READ_CONVERSATIONS',
      operationId: 'unPinAConversation',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConversationSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ConversationSchema)) },
          },
          description: 'Returns the pinned conversation conversation after unpinning a topic',
        },
        '400': { description: 'The request cannot be fulfilled due to bad syntax' },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS'] }],
      summary: 'Unpins a topic of a conversation',
      tags: ['Conversations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          convId: Type.String({ maxLength: 2048 }),
          itemId: Type.String({ maxLength: 2048 }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
