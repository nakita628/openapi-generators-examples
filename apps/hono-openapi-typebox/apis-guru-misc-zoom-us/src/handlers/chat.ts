import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const chatHandler = new Hono()
  .get(
    '/chat/channels/:channelId',
    describeRoute({
      description:
        'Zoom chat [channels](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-) allow users to communicate via chat in private or public groups. Use this API to get information about a specific channel. \n\n**Scope:** `chat_channel:read`\t<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n\n<p style="background-color:#e1f5fe; color:#01579b; padding:8px"> <b>Note: </b> This API only supports <b>user-managed</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>.</p><br>\n\n\n ',
      operationId: 'getUserLevelChannel',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { id: 'ut1234sgfsdf', name: 'Leah', type: 1 } } },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      id: Type.Optional(Type.String({ description: 'Channel Id.' })),
                      name: Type.Optional(
                        Type.String({ maxLength: 128, description: 'Name of the channel.' }),
                      ),
                      type: Type.Optional(
                        Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
                          description:
                            'Type of the channel. The value can be one of the following:<br>\n`1`: Private channel. In this type of channel, members must be invited to join a channel.<br>\n`2`: Private channel with members that belong to one Zoom account. Members in this channel should be invited and the members should be from the same organization.<br>\n`3`: Public channel. Anyone can search for this channel and join the channel.<br>',
                        }),
                      ),
                    },
                    {
                      description:
                        'The channel object represents a Zoom chat [channel](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-). ',
                    },
                  ),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      id: Type.Optional(Type.String({ description: 'Channel Id.' })),
                      name: Type.Optional(
                        Type.String({ maxLength: 128, description: 'Name of the channel.' }),
                      ),
                      type: Type.Optional(
                        Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
                          description:
                            'Type of the channel. The value can be one of the following:<br>\n`1`: Private channel. In this type of channel, members must be invited to join a channel.<br>\n`2`: Private channel with members that belong to one Zoom account. Members in this channel should be invited and the members should be from the same organization.<br>\n`3`: Public channel. Anyone can search for this channel and join the channel.<br>',
                        }),
                      ),
                    },
                    {
                      description:
                        'The channel object represents a Zoom chat [channel](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-). ',
                    },
                  ),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `200`<br>\nChannel returned.<br>\n\n\n\n',
        },
        '400': {
          description:
            "**HTTP Status Code:** `400`<br>\nBad Request<br>\n**Error Code:** `200`<br>\nUnauthorized request. You do not have permission to access this user's channel information.",
        },
        '404': {
          description:
            '**Status Code:** `404`<br>\nNot found.<br>\n**Error Code:** `4130`<br>\nChannel does not exist: $channelId.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get a channel',
      tags: ['Chat Channels'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ channelId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/chat/channels/:channelId',
    describeRoute({
      description:
        'Zoom chat [channels](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-) allow users to communicate via chat in private or public groups. Use this API to delete a specific channel. \n\n**Scope:** `chat_channel:write`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n\n<p style="background-color:#e1f5fe; color:#01579b; padding:8px"> <b>Note: </b> This API only supports <b>user-managed</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>.</p><br>\n\n\n ',
      operationId: 'deleteUserLevelChannel',
      responses: {
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description: '**HTTP Status Code:** `204`<br>\nChannel deleted.',
        },
        '400': {
          description:
            "**HTTP Status Code:** `400`<br> Bad request.<br>\n**Error Code:** `200`<br>\nUnauthorized request. You do not have permission to delete this user's channel.<br>\n**Error Code:** `5301`<br> Request to delete a channel failed.",
        },
      },
      summary: 'Delete a channel',
      tags: ['Chat Channels'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ channelId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/chat/channels/:channelId',
    describeRoute({
      description:
        'Zoom chat channels allow users to communicate via chat in private or public channels. Use this API to update the name of a specific channel that you created. \n\n**Scope:** `chat_channel:write`\t<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n\n<p style="background-color:#e1f5fe; color:#01579b; padding:8px"> <b>Note: </b> This API only supports <b>user-managed</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>.</p><br>\n\n',
      operationId: 'updateUserLevelChannel',
      responses: {
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description: '**Status Code:** `204`\nChannel updated.',
        },
        '400': {
          description:
            '**Status Code:** `400`<br>\nBad request<br>\n**Error Code:** `200`<br>\nUnauthorized request. You do not have permission to update a channel for this user.<br>\n**Error Code:** `5301`<br>\nRequest to update a channel failed.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Update a channel',
      tags: ['Chat Channels'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ channelId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ name: Type.String({ description: 'A new name for the channel.' }) }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({ name: Type.String({ description: 'A new name for the channel.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chat/channels/:channelId/members/me',
    describeRoute({
      description:
        'A [channel](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-) can have one or multiple members. Use this API to join a channel that is open for anyone in the same organization to join. You cannot use this API to join private channels that only allows invited members to be a part of it.\n\n<p style="background-color:#e1f5fe; color:#01579b; padding:8px"> <b>Note: </b>This API only supports <b>user-managed</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>.</p><br>\n\n**Scope:** `chat_channel:write`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'joinChannel',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { added_at: '2018-12-11T15:06:32.633Z', id: 'lbborum-12fiasf-abaa' },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    added_at: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description: 'The date and time at which a user joined the channel.',
                      }),
                    ),
                    id: Type.Optional(
                      Type.String({
                        description: 'Member Id of the user who joined the public channel.',
                      }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    added_at: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description: 'The date and time at which a user joined the channel.',
                      }),
                    ),
                    id: Type.Optional(
                      Type.String({
                        description: 'Member Id of the user who joined the public channel.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `201`\nSuccessfully joined the channel.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br> Bad request.<br>\n**Error Code:** `5301`<br> Request to join the channel failed.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Join a channel',
      tags: ['Chat Channels'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ channelId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/chat/channels/:channelId/members/me',
    describeRoute({
      description:
        'If you\'re no longer interested in being a member of an existing channel, you can leave the channel at any time. Use this API to leave a specific channel. After leaving the channel, you can no longer access information from that channel.\n\n<p style="background-color:#e1f5fe; color:#01579b; padding:8px"> <b>Note: </b>This API only supports <b>user-managed</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>.</p><br>\n\n**Scope:** `chat_channel:write`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'leaveChannel',
      responses: {
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description: '**HTTP Status Code:** `204`<br>\nLeft channel successfully.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br> Bad Request.<br>\n**Error Code:** `5301`<br> Request to leave the channel failed.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Leave a channel',
      tags: ['Chat Channels'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ channelId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/chat/channels/:channelId/members/:memberId',
    describeRoute({
      description:
        ' A [channel](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-) can have one or multiple members. Use this API to remove a member from a chat channel.<br><br>\n **Scopes:** `chat_channel:write`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n \n <p style="background-color:#e1f5fe; color:#01579b; padding:8px"> <b>Note: </b> This API only supports <b>user-managed</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>.</p><br>\n\n\n',
      operationId: 'removeAUserLevelChannelMember',
      responses: {
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description: '**HTTP Status Code:** `204` **No Content**<br>\nMember removed.\n\n\n',
        },
        '400': {
          description:
            "**HTTP Status Code:** `400` <br>\nBad Request<br>\n**Error Code:** `200`<br>\nUnauthorized request. You do not have permission to remove channel members on this user's behalf.<br>\n**Error Code:** `5301`<br>\nUnable to remove channel member.\n\n",
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Remove a member',
      tags: ['Chat Channels'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ channelId: Type.String(), memberId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chat/users/me/contacts',
    describeRoute({
      description:
        'A user under an organization’s Zoom account has internal users listed under Company Contacts in the Zoom Client. A Zoom user can also add another Zoom user as a [contact](https://support.zoom.us/hc/en-us/articles/115004055706-Managing-Contacts). Call this API to list all the contacts of a Zoom user. Zoom contacts are categorized into "company contacts" and "external contacts". You must specify the contact type in the `type` query parameter. If you do not specify, by default, the type will be set as company contact.\n\n<p style="background-color:#e1f5fe; color:#01579b; padding:8px"> <b>Note: </b> This API only supports <b>user-managed</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>.</p><br>\n\n**Scope**: `chat_contact:read`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'getUserContacts',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    contacts: [
                      {
                        email: 'someemail@somemail.com',
                        first_name: 'Brandon',
                        id: '44ABCDEfgjWHABBxw',
                        last_name: 'Ghimire',
                      },
                    ],
                    next_page_token: 'shdjksA4',
                    page_size: 10,
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    contacts: Type.Optional(
                      Type.Array(
                        Type.Object({
                          email: Type.Optional(
                            Type.String({
                              format: 'email',
                              description: "Contact's email address.",
                            }),
                          ),
                          first_name: Type.Optional(
                            Type.String({ description: "Contact's first name." }),
                          ),
                          id: Type.Optional(Type.String({ description: 'Contact Id.' })),
                          last_name: Type.Optional(
                            Type.String({ description: "Contact's last name." }),
                          ),
                        }),
                        { description: 'The contacts object.' },
                      ),
                    ),
                    next_page_token: Type.Optional(
                      Type.String({
                        description:
                          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                      }),
                    ),
                    page_size: Type.Optional(
                      Type.Integer({
                        maximum: 100,
                        description:
                          'The number of records returned with a single API call.\nDefault value: 30.',
                      }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    contacts: Type.Optional(
                      Type.Array(
                        Type.Object({
                          email: Type.Optional(
                            Type.String({
                              format: 'email',
                              description: "Contact's email address.",
                            }),
                          ),
                          first_name: Type.Optional(
                            Type.String({ description: "Contact's first name." }),
                          ),
                          id: Type.Optional(Type.String({ description: 'Contact Id.' })),
                          last_name: Type.Optional(
                            Type.String({ description: "Contact's last name." }),
                          ),
                        }),
                        { description: 'The contacts object.' },
                      ),
                    ),
                    next_page_token: Type.Optional(
                      Type.String({
                        description:
                          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                      }),
                    ),
                    page_size: Type.Optional(
                      Type.Integer({
                        maximum: 100,
                        description:
                          'The number of records returned with a single API call.\nDefault value: 30.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: "**HTTP Status Code:** `200`<br>List of user's contacts returned.",
        },
        '300': {
          description: '**Error Code:** `300`<br>\nThe next page token is invalid or has expired.',
        },
      },
      security: [{ OAuth: [] }],
      summary: "List user's contacts",
      tags: ['Contacts'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Optional(Type.String({ default: 'company' })),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 50,
                () => 'must be <= 50',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          next_page_token: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chat/users/me/contacts/:contactId',
    describeRoute({
      description:
        'A user under an organization’s Zoom account has internal users listed under Company Contacts in the Zoom Client. A Zoom user can also add another Zoom user as a [contact](https://support.zoom.us/hc/en-us/articles/115004055706-Managing-Contacts). Call this API to get information on a specific contact of the Zoom user.\n\n<p style="background-color:#e1f5fe; color:#01579b; padding:8px"> <b>Note: </b>This API only supports <b>user-managed</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>.</p><br>\n\n**Scope**: `chat_contact:read`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'getUserContact',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    email: 'dhgdj@djkfhd.dhgfdh',
                    first_name: 'Vikram',
                    id: 'u487547sic45ing',
                    last_name: 'Grg',
                    presence_status: 'Do_Not_Disturb',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    direct_numbers: Type.Optional(
                      Type.Array(Type.String(), {
                        description: 'Direct number(s) assigned to the contact.',
                      }),
                    ),
                    email: Type.Optional(
                      Type.String({ format: 'email', description: "Contact's email address." }),
                    ),
                    extension_number: Type.Optional(
                      Type.String({ description: 'Extension number of the contact.' }),
                    ),
                    first_name: Type.Optional(Type.String({ description: "Contact's first name" })),
                    id: Type.Optional(Type.String({ description: 'User ID of the contact.' })),
                    last_name: Type.Optional(Type.String({ description: "Contact's last name" })),
                    phone_number: Type.Optional(
                      Type.String({ description: 'Phone number of the contact.' }),
                    ),
                    presence_status: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('Do_Not_Disturb'),
                          Type.Literal('Away'),
                          Type.Literal('Available'),
                          Type.Literal('Offline'),
                        ],
                        {
                          description:
                            "Contact's Presence Status in the Zoom Chat Client. The status can be one of the following: <br> `Do_Not_Disturb`<br> `Away`<br> `Available`<br> `Offline`",
                        },
                      ),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    direct_numbers: Type.Optional(
                      Type.Array(Type.String(), {
                        description: 'Direct number(s) assigned to the contact.',
                      }),
                    ),
                    email: Type.Optional(
                      Type.String({ format: 'email', description: "Contact's email address." }),
                    ),
                    extension_number: Type.Optional(
                      Type.String({ description: 'Extension number of the contact.' }),
                    ),
                    first_name: Type.Optional(Type.String({ description: "Contact's first name" })),
                    id: Type.Optional(Type.String({ description: 'User ID of the contact.' })),
                    last_name: Type.Optional(Type.String({ description: "Contact's last name" })),
                    phone_number: Type.Optional(
                      Type.String({ description: 'Phone number of the contact.' }),
                    ),
                    presence_status: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('Do_Not_Disturb'),
                          Type.Literal('Away'),
                          Type.Literal('Available'),
                          Type.Literal('Offline'),
                        ],
                        {
                          description:
                            "Contact's Presence Status in the Zoom Chat Client. The status can be one of the following: <br> `Do_Not_Disturb`<br> `Away`<br> `Available`<br> `Offline`",
                        },
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `200`<br>\nContact information returned.\n\n\n',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\nBad request<br>\n**Error Code:** `5301`<br>\nRequest to get the presence status of the chat contact failed.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\n**Error Code**: `1001`<br>\nUser does not exist: $contactId',
        },
      },
      security: [{ OAuth: [] }],
      summary: "Get user's contact details",
      tags: ['Contacts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ contactId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          query_presence_status: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chat/users/:userId/channels',
    describeRoute({
      description:
        'Zoom chat [channels](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-) allow users to communicate via chat in private or public groups. Use this API to list a user\'s chat channels. \n\n**Scope**: `chat_channel:read` or `chat_channel:read:admin`<br>\n<p style="background-color:#e1f5fe; color:#01579b; padding:8px"> <b>Note: </b> This API supports both user-managed apps and account-level apps. However, in an<b> account-level</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>, to list channels of another user in the same Zoom account, the user calling this API must have a <a href="https://support.zoom.us/hc/en-us/articles/115001078646-Using-role-management#:~:text=Each%20user%20in%20a%20Zoom,owner%2C%20administrator%2C%20or%20member.&text=Role%2Dbased%20access%20control%20enables,needs%20to%20view%20or%20edit.">role</a> that has <b>View or Edit</b> permission for the Chat channels feature.</p><br>\n\n\n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n ',
      operationId: 'getChannels',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    channels: [
                      { id: 'ullamdsfjhgdsn663isi', name: 'Happiness Channel', type: 2 },
                      { id: 'dsfdfrgtre23324663isi', name: 'Sales team', type: 2 },
                    ],
                    page_size: 10,
                    total_records: 2,
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    channels: Type.Optional(
                      Type.Array(
                        Type.Object({
                          channels_settings: Type.Optional(
                            Type.Object({
                              allow_to_add_external_users: Type.Optional(Type.Integer()),
                              new_members_can_see_previous_messages_files: Type.Optional(
                                Type.Boolean(),
                              ),
                              posting_permissions: Type.Optional(Type.Integer()),
                            }),
                          ),
                          id: Type.Optional(
                            Type.String({
                              description: 'Channel ID: Unique identifier of the Channel.',
                            }),
                          ),
                          name: Type.Optional(Type.String({ description: 'Name of the channel.' })),
                          type: Type.Optional(
                            Type.Integer({
                              description:
                                'Type of the channel. The value can be one of the following:<br>\n`1`: **Private channel.** In this type of channel, members must be invited to join a channel.<br>\n`2`: **Private channel with users that belong to the same Zoom account**. Members in this channel should be invited and the members should be from the same organization.<br>\n`3`: **Public channel.** Anyone can search for this channel and join the channel. External members cannot be invited.<br>\n`4`: **New chat**. This is an instant channel which can be created by adding members to a new chat.<br>\n`5`: **Public channel**, similar to above, except members can invite members of other accounts.',
                            }),
                          ),
                        }),
                        { description: 'Chat Channel object(s).' },
                      ),
                    ),
                    next_page_token: Type.Optional(
                      Type.String({
                        description:
                          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                      }),
                    ),
                    page_size: Type.Optional(
                      Type.Integer({
                        maximum: 100,
                        description:
                          'The number of records returned with a single API call.\nDefault value: 30.',
                      }),
                    ),
                    total_records: Type.Optional(
                      Type.Integer({ description: 'The total number of records found.' }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    channels: Type.Optional(
                      Type.Array(
                        Type.Object({
                          channels_settings: Type.Optional(
                            Type.Object({
                              allow_to_add_external_users: Type.Optional(Type.Integer()),
                              new_members_can_see_previous_messages_files: Type.Optional(
                                Type.Boolean(),
                              ),
                              posting_permissions: Type.Optional(Type.Integer()),
                            }),
                          ),
                          id: Type.Optional(
                            Type.String({
                              description: 'Channel ID: Unique identifier of the Channel.',
                            }),
                          ),
                          name: Type.Optional(Type.String({ description: 'Name of the channel.' })),
                          type: Type.Optional(
                            Type.Integer({
                              description:
                                'Type of the channel. The value can be one of the following:<br>\n`1`: **Private channel.** In this type of channel, members must be invited to join a channel.<br>\n`2`: **Private channel with users that belong to the same Zoom account**. Members in this channel should be invited and the members should be from the same organization.<br>\n`3`: **Public channel.** Anyone can search for this channel and join the channel. External members cannot be invited.<br>\n`4`: **New chat**. This is an instant channel which can be created by adding members to a new chat.<br>\n`5`: **Public channel**, similar to above, except members can invite members of other accounts.',
                            }),
                          ),
                        }),
                        { description: 'Chat Channel object(s).' },
                      ),
                    ),
                    next_page_token: Type.Optional(
                      Type.String({
                        description:
                          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                      }),
                    ),
                    page_size: Type.Optional(
                      Type.Integer({
                        maximum: 100,
                        description:
                          'The number of records returned with a single API call.\nDefault value: 30.',
                      }),
                    ),
                    total_records: Type.Optional(
                      Type.Integer({ description: 'The total number of records found.' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: "**Status Code**: `200` <br>\nUser's channels returned.",
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` <br>\nBad request.<br>\n**Error Code**: `300`<br>\nThe next page token is either invalid or has expired.',
        },
      },
      security: [{ OAuth: [] }],
      summary: "List user's channels",
      tags: ['Chat Channels'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 50,
                () => 'must be <= 50',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          next_page_token: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chat/users/:userId/channels',
    describeRoute({
      description:
        'Zoom chat channels allow users to communicate via chat in private or public groups. Use this API to create a channel for a user.<br>\n**Scopes**:`chat_channel:write` or `chat_channel:write:admin`<br>\n\n<p style="background-color:#e1f5fe; color:#01579b; padding:8px"> <b>Note: </b> This API supports both user-managed apps and account-level apps. However, in an<b> account-level</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>, to create a channel on behalf of another user in the same Zoom account, the user calling this API must have a <a href="https://support.zoom.us/hc/en-us/articles/115001078646-Using-role-management#:~:text=Each%20user%20in%20a%20Zoom,owner%2C%20administrator%2C%20or%20member.&text=Role%2Dbased%20access%20control%20enables,needs%20to%20view%20or%20edit.">role</a> that has <b>Edit</b> permission for the Chat channels feature.</p><br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n \n',
      operationId: 'createChannel',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    id: 'id8977ullamco',
                    jid: 'nisi73624365536st',
                    name: 'Happy Channel',
                    type: 1,
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(
                      Type.String({ description: 'Channel ID: Unique Identifier of the Channel.' }),
                    ),
                    jid: Type.Optional(Type.String({ description: 'Channel JID. ' })),
                    name: Type.Optional(Type.String({ description: 'Channel name.' })),
                    type: Type.Optional(Type.Integer({ description: 'Channel type.' })),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(
                      Type.String({ description: 'Channel ID: Unique Identifier of the Channel.' }),
                    ),
                    jid: Type.Optional(Type.String({ description: 'Channel JID. ' })),
                    name: Type.Optional(Type.String({ description: 'Channel name.' })),
                    type: Type.Optional(Type.Integer({ description: 'Channel type.' })),
                  }),
                ),
              ),
            },
          },
          description: '**Status Code**: `201` <br>\nChannel created.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\nNot found.<br>\n**Error Code**: `5301`<br>\nRequest to create a channel failed.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\n**Error Code**: `1001`<br>\nUser does not exist: $userId.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Create a channel',
      tags: ['Chat Channels'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          members: Type.Optional(
            Type.Array(
              Type.Object({
                email: Type.String({ format: 'email', description: "Member's email address." }),
              }),
              {
                description:
                  'Member(s) to include in the channel. A max of 5 members can be added to the channel at once with this API.',
              },
            ),
          ),
          name: Type.Optional(Type.String({ maxLength: 128, description: 'Name of the channel.' })),
          type: Type.Optional(
            Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
              description:
                'Type of the channel. The value can be one of the following:<br>\n`1`: Private channel. In this type of channel, members must be invited to join a channel.<br>\n`2`: Private channel with members that belong to one Zoom account. Members in this channel should be invited and the members should be from the same organization.<br>\n`3`: Public channel. Anyone can search for this channel and join the channel.<br>\n`4`: New chat. This is an instant channel which can be created by adding members to a new chat. ',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          members: Type.Optional(
            Type.Array(
              Type.Object({
                email: Type.String({ format: 'email', description: "Member's email address." }),
              }),
              {
                description:
                  'Member(s) to include in the channel. A max of 5 members can be added to the channel at once with this API.',
              },
            ),
          ),
          name: Type.Optional(Type.String({ maxLength: 128, description: 'Name of the channel.' })),
          type: Type.Optional(
            Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
              description:
                'Type of the channel. The value can be one of the following:<br>\n`1`: Private channel. In this type of channel, members must be invited to join a channel.<br>\n`2`: Private channel with members that belong to one Zoom account. Members in this channel should be invited and the members should be from the same organization.<br>\n`3`: Public channel. Anyone can search for this channel and join the channel.<br>\n`4`: New chat. This is an instant channel which can be created by adding members to a new chat. ',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chat/users/:userId/channels/:channelId',
    describeRoute({
      description:
        'Zoom chat [channels](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-) allow users to communicate via chat in private or public groups. Use this API to get information about a specific channel. \n\n**Scope:** `chat_channel:read:admin` <br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium` <br>\n\n<p style="background-color:#e1f5fe; color:#01579b; padding:8px"> <b>Note: </b> For an<b> account-level</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>, this API can only be used on behalf of a user who is assigned with a <b> <a href="https://support.zoom.us/hc/en-us/articles/115001078646-Using-role-management#:~:text=Each%20user%20in%20a%20Zoom,owner%2C%20administrator%2C%20or%20member.&text=Role%2Dbased%20access%20control%20enables,needs%20to%20view%20or%20edit."> role</a>  that has View or Edit permission for Chat Channels</b>.</p>\n\n\n ',
      operationId: 'getChannel',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { id: 'ut1234sgfsdf', name: 'Leah', type: 1 } } },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      id: Type.Optional(Type.String({ description: 'Channel Id.' })),
                      name: Type.Optional(
                        Type.String({ maxLength: 128, description: 'Name of the channel.' }),
                      ),
                      type: Type.Optional(
                        Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
                          description:
                            'Type of the channel. The value can be one of the following:<br>\n`1`: Private channel. In this type of channel, members must be invited to join a channel.<br>\n`2`: Private channel with members that belong to one Zoom account. Members in this channel should be invited and the members should be from the same organization.<br>\n`3`: Public channel. Anyone can search for this channel and join the channel.<br>',
                        }),
                      ),
                    },
                    {
                      description:
                        'The channel object represents a Zoom chat [channel](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-). ',
                    },
                  ),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      id: Type.Optional(Type.String({ description: 'Channel Id.' })),
                      name: Type.Optional(
                        Type.String({ maxLength: 128, description: 'Name of the channel.' }),
                      ),
                      type: Type.Optional(
                        Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
                          description:
                            'Type of the channel. The value can be one of the following:<br>\n`1`: Private channel. In this type of channel, members must be invited to join a channel.<br>\n`2`: Private channel with members that belong to one Zoom account. Members in this channel should be invited and the members should be from the same organization.<br>\n`3`: Public channel. Anyone can search for this channel and join the channel.<br>',
                        }),
                      ),
                    },
                    {
                      description:
                        'The channel object represents a Zoom chat [channel](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-). ',
                    },
                  ),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `200`<br>\nChannel returned.<br>\n\n\n\n',
        },
        '400': {
          description:
            "**HTTP Status Code:** `400`<br>\nBad Request<br>\n**Error Code:** `200`<br>\nUnauthorized request. You do not have permission to access this user's channel information.",
        },
        '404': {
          description:
            '**Status Code:** `404`<br>\nNot found.<br>\n**Error Code:** `4130`<br>\nChannel does not exist: $channelId.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get a channel',
      tags: ['Chat Channels (Account-level)'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ userId: Type.String(), channelId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/chat/users/:userId/channels/:channelId',
    describeRoute({
      description:
        'Zoom chat [channels](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-) allow users to communicate via chat in private or public groups. Use this API to delete a specific channel. \n\n**Scope:** `chat_channel:write:admin`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n\n<p style="background-color:#e1f5fe; color:#01579b; padding:8px"> <b>Note: </b> This API only supports <b>user-managed</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>.</p><br>\n\n\n ',
      operationId: 'deleteChannel',
      responses: {
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description: '**HTTP Status Code:** `204`<br>\nChannel deleted.',
        },
        '400': {
          description:
            "**HTTP Status Code:** `400`<br> Bad request.<br>\n**Error Code:** `200`<br>\nUnauthorized request. You do not have permission to delete this user's channel.<br>\n**Error Code:** `5301`<br> Request to delete a channel failed.",
        },
      },
      summary: 'Delete a channel',
      tags: ['Chat Channels (Account-level)'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ userId: Type.String(), channelId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/chat/users/:userId/channels/:channelId',
    describeRoute({
      description:
        'Zoom chat channels allow users to communicate via chat in private or public channels. Use this API to update the name of a specific channel created by a user. <br><br>\n**Scope:** `chat_channel:write:admin`\t<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n<p style="background-color:#e1f5fe; color:#01579b; padding:8px"> <b>Note: </b> For an<b> account-level</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>, this API can only be used on behalf of a user who is assigned with a <b> <a href="https://support.zoom.us/hc/en-us/articles/115001078646-Using-role-management#:~:text=Each%20user%20in%20a%20Zoom,owner%2C%20administrator%2C%20or%20member.&text=Role%2Dbased%20access%20control%20enables,needs%20to%20view%20or%20edit."> role</a>  that has Edit permission for Chat Channel</b>.</p>\n',
      operationId: 'updateChannel',
      responses: {
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description: '**Status Code:** `204`\nChannel updated.',
        },
        '400': {
          description:
            '**Status Code:** `400`<br>\nBad request<br>\n**Error Code:** `200`<br>\nUnauthorized request. You do not have permission to update a channel for this user.<br>\n**Error Code:** `5301`<br>\nRequest to update a channel failed.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Update a channel',
      tags: ['Chat Channels (Account-level)'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ userId: Type.String(), channelId: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ name: Type.String({ description: 'A new name for the channel.' }) }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({ name: Type.String({ description: 'A new name for the channel.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chat/users/:userId/channels/:channelId/members',
    describeRoute({
      description:
        'A [channel](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-) can have one or multiple members. List all the members of a channel using this API.\n\n </b> For an<b> account-level</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>, this API can only be used on behalf of a user who is assigned with a <b><a href="https://support.zoom.us/hc/en-us/articles/115001078646-Using-role-management#:~:text=Each%20user%20in%20a%20Zoom,owner%2C%20administrator%2C%20or%20member.&text=Role%2Dbased%20access%20control%20enables,needs%20to%20view%20or%20edit."> role</a> that has View or Edit permission for Chat Channels</b>.</p>\n\n**Scopes:** `chat_channel:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'listChannelMembers',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    members: [
                      {
                        email: 'IiUQCUCLs@XKmztyJAAU.di',
                        first_name: 'Harry',
                        id: 'laboris3764763ull',
                        last_name: 'King',
                        role: 'admin',
                      },
                      {
                        email: 'hJUWLsYtyw@ljXwqOlyNCvBjtkLOx.eox',
                        first_name: 'Alisha',
                        id: 'eul21dfabore',
                        last_name: 'Sapkota',
                        role: 'member',
                      },
                    ],
                    next_page_token: '',
                    page_size: 30,
                    total_records: 2,
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    members: Type.Optional(
                      Type.Array(
                        Type.Object({
                          email: Type.Optional(
                            Type.String({
                              format: 'email',
                              description: 'Email address of the member.',
                            }),
                          ),
                          first_name: Type.Optional(
                            Type.String({ description: "Member's first name." }),
                          ),
                          id: Type.Optional(
                            Type.String({
                              description: 'Member ID: Unique Identifier of the member.',
                            }),
                          ),
                          last_name: Type.Optional(
                            Type.String({ description: "Member's last name." }),
                          ),
                          role: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('admin'),
                                Type.Literal('owner'),
                                Type.Literal('member'),
                              ],
                              {
                                description:
                                  'The role of the member. The value can be one of these: `owner`, `admin`, `member`. ',
                              },
                            ),
                          ),
                        }),
                        { description: 'Members in a channel.' },
                      ),
                    ),
                    next_page_token: Type.Optional(
                      Type.String({
                        description:
                          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                      }),
                    ),
                    page_size: Type.Optional(
                      Type.Integer({
                        maximum: 100,
                        description: 'The number of records returned with a single API call. ',
                        default: 30,
                      }),
                    ),
                    total_records: Type.Optional(
                      Type.Integer({ description: 'The total number of records returned.' }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    members: Type.Optional(
                      Type.Array(
                        Type.Object({
                          email: Type.Optional(
                            Type.String({
                              format: 'email',
                              description: 'Email address of the member.',
                            }),
                          ),
                          first_name: Type.Optional(
                            Type.String({ description: "Member's first name." }),
                          ),
                          id: Type.Optional(
                            Type.String({
                              description: 'Member ID: Unique Identifier of the member.',
                            }),
                          ),
                          last_name: Type.Optional(
                            Type.String({ description: "Member's last name." }),
                          ),
                          role: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('admin'),
                                Type.Literal('owner'),
                                Type.Literal('member'),
                              ],
                              {
                                description:
                                  'The role of the member. The value can be one of these: `owner`, `admin`, `member`. ',
                              },
                            ),
                          ),
                        }),
                        { description: 'Members in a channel.' },
                      ),
                    ),
                    next_page_token: Type.Optional(
                      Type.String({
                        description:
                          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                      }),
                    ),
                    page_size: Type.Optional(
                      Type.Integer({
                        maximum: 100,
                        description: 'The number of records returned with a single API call. ',
                        default: 30,
                      }),
                    ),
                    total_records: Type.Optional(
                      Type.Integer({ description: 'The total number of records returned.' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `200`<br>\nList of channel members returned.\n\n',
        },
        '400': {
          description:
            "**HTTP Status Code:** `400`<br> Bad Request<br>\n**Error Code:** `200`<br>\nUnauthorized request. You do not have permission to view channel members on this user's behalf..<br>\n**Error Code:** `300`<br>\nThe next page token is either invalid or has expired.",
        },
      },
      security: [{ OAuth: [] }],
      summary: 'List channel members',
      tags: ['Chat Channels (Account-level)'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ userId: Type.String(), channelId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          next_page_token: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chat/users/:userId/channels/:channelId/members',
    describeRoute({
      description:
        'A [channel](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-) can have one or multiple members. Use this API to invite members that are in a user\'s contact list to a channel. The maximum number of members that can be added at once with this API is 5. \n\n**Scope:** `chat_channel:write:admin` <br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n\n </b> For an<b> account-level</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>, this API can only be used on behalf of a user who is assigned with a <b><a href="https://support.zoom.us/hc/en-us/articles/115001078646-Using-role-management#:~:text=Each%20user%20in%20a%20Zoom,owner%2C%20administrator%2C%20or%20member.&text=Role%2Dbased%20access%20control%20enables,needs%20to%20view%20or%20edit."> role</a> that has Edit permission for Chat Channels</b>.</p>',
      operationId: 'inviteChannelMembers',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    added_at: '2019-09-27T00:14:46Z',
                    ids: ['abc4545fdgfdhg', 'lgfdkhg123456'],
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    added_at: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description:
                          'The date and time at which the member(s) are added to the channe.',
                      }),
                    ),
                    ids: Type.Optional(
                      Type.Array(Type.String(), { description: 'Member Ids of the members.' }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    added_at: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description:
                          'The date and time at which the member(s) are added to the channe.',
                      }),
                    ),
                    ids: Type.Optional(
                      Type.Array(Type.String(), { description: 'Member Ids of the members.' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `201`<br>\nMembers invited to the channel.',
        },
        '400': {
          description:
            "**Status Code:** `400`<br>\nBad request.<br>\n**Error Code:** `5301`<br>\nRequest to invite channel members failed.<br>\n**Error Code:** `200`<br>\nUnauthorized request. You do not have permission to invite channel members on this user's behalf.",
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Invite channel members',
      tags: ['Chat Channels (Account-level)'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ userId: Type.String(), channelId: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          members: Type.Optional(
            Type.Array(
              Type.Object({
                email: Type.String({ format: 'email', description: 'Email adress of the member.' }),
              }),
              {
                description:
                  'Members of a channel. You can invite up to a max number of 5 members with a single API call.',
              },
            ),
          ),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          members: Type.Optional(
            Type.Array(
              Type.Object({
                email: Type.String({ format: 'email', description: 'Email adress of the member.' }),
              }),
              {
                description:
                  'Members of a channel. You can invite up to a max number of 5 members with a single API call.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/chat/users/:userId/channels/:channelId/members/:memberId',
    describeRoute({
      description:
        ' A [channel](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-) can have one or multiple members. Use this API to remove a member from a chat channel.<br><br>\n \n**Scopes:** `chat_channel:write:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium` <br>\n \n \n<p style="background-color:#e1f5fe; color:#01579b; padding:8px"> <b>Note: </b> For an<b> account-level</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>, this API can only be used on behalf of a user who is assigned with a <b><a href="https://support.zoom.us/hc/en-us/articles/115001078646-Using-role-management#:~:text=Each%20user%20in%20a%20Zoom,owner%2C%20administrator%2C%20or%20member.&text=Role%2Dbased%20access%20control%20enables,needs%20to%20view%20or%20edit."> role</a> that has Edit permission for Chat Channels</b>.</p>',
      operationId: 'removeAChannelMember',
      responses: {
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description: '**HTTP Status Code:** `204` **No Content**<br>\nMember removed.\n\n\n',
        },
        '400': {
          description:
            "**HTTP Status Code:** `400` <br>\nBad Request<br>\n**Error Code:** `200`<br>\nUnauthorized request. You do not have permission to remove channel members on this user's behalf.<br>\n**Error Code:** `5301`<br>\nUnable to remove channel member.\n\n",
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Remove a member',
      tags: ['Chat Channels (Account-level)'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ userId: Type.String(), channelId: Type.String(), memberId: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chat/users/:userId/messages',
    describeRoute({
      description:
        'A Zoom user can have conversations with other Zoom users via chat. Use this API to list the current user\'s chat messages between the user and an individual contact or a chat channel.<br> In the query parameter, you must provide either of the following:<br>\n* `to_contact`: The email address of the contact with whom the user conversed by sending/receiving messages.\n* `to_channel`: The channel ID of the channel to/from which the user has sent and/or received messages.\n\n<br> **Specify a date** in the `date` query parameter to view messages from that date. If a date is not provided, the default value for the query will be the **current date**.<br>\n<p style="background-color:#e1f5fe; color:#01579b; padding:8px"> <b>Note: </b> For an<b> account-level</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>, this API can only be used on behalf of a user who is assigned with a <a href="https://support.zoom.us/hc/en-us/articles/115001078646-Using-role-management#:~:text=Each%20user%20in%20a%20Zoom,owner%2C%20administrator%2C%20or%20member.&text=Role%2Dbased%20access%20control%20enables,needs%20to%20view%20or%20edit.">role</a> that has <b>View or Edit</b> permission for Chat Messages.</p><br>\n\n<br>**Scopes:** `chat_message:read`, `chat_message:read:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n\n',
      operationId: 'getChatMessages',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    date: '2019-09-17',
                    messages: [
                      {
                        date_time: '2019-09-17T20:25:21Z',
                        id: 'F3CbafdljsfjkdfgBA7',
                        message: 'And you?',
                        sender: 'myemail@someemailaddr.com',
                        timestamp: 1568751921626,
                      },
                      {
                        date_time: '2019-09-17T20:25:17Z',
                        id: 'B0DbfdgdfhAAfgf237000',
                        message: 'I am good',
                        sender: 'myemail@someemailaddr.com',
                        timestamp: 1568751917976,
                      },
                      {
                        date_time: '2019-09-17T20:24:13Z',
                        id: 'C9Bbdfgd4sad301',
                        message: 'How are you',
                        sender: 'myfriendsemail@someemailaddr.us',
                        timestamp: 1568751853297,
                      },
                      {
                        date_time: '2019-09-17T20:22:26Z',
                        id: '769fgdgdfgfd4566F7B96665',
                        message: 'hello',
                        sender: 'myfriendsemail@someemailaddr.us',
                        timestamp: 1568751746769,
                      },
                    ],
                    next_page_token: '',
                    page_size: 10,
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      date: Type.Optional(
                        Type.String({
                          format: 'date',
                          description:
                            'The date provided in the query parameter. If a date is not provided, the default value is the **current date**.',
                        }),
                      ),
                      messages: Type.Optional(
                        Type.Array(
                          Type.Object({
                            date_time: Type.Optional(
                              Type.String({
                                description: 'The date-time at which the message was sent.',
                              }),
                            ),
                            id: Type.Optional(
                              Type.String({
                                description: 'Message ID: Unique Identifier of the message.',
                              }),
                            ),
                            message: Type.Optional(
                              Type.String({ description: 'The message content.' }),
                            ),
                            reply_main_message_id: Type.Optional(
                              Type.String({
                                description:
                                  'Unique identifier of a reply. This field will only be returned if the message is a reply message.',
                              }),
                            ),
                            reply_main_message_timestamp: Type.Optional(
                              Type.Integer({
                                description:
                                  'Timestamp of when the reply message was sent. This field will only be returned if the message is a reply message.\n\nThe value of this field will be in **long** format(int64). ',
                              }),
                            ),
                            sender: Type.Optional(
                              Type.String({
                                description: 'The email address of the sender of the message.',
                              }),
                            ),
                            status: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('Deleted'),
                                  Type.Literal('Edited'),
                                  Type.Literal('Normal'),
                                ],
                                {
                                  description:
                                    'This field indicates whether a message is an original message(unedited), an edited message or a deleted message.\n\nThis field is only returned if you set the value of `for include_deleted_and_edited_message` query parameter to `true`.',
                                },
                              ),
                            ),
                            timestamp: Type.Optional(
                              Type.Integer({
                                description: 'The timestamp of the message in microseconds.',
                              }),
                            ),
                          }),
                          { description: 'List of message(s).' },
                        ),
                      ),
                      next_page_token: Type.Optional(
                        Type.String({
                          description:
                            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.\n',
                        }),
                      ),
                      page_size: Type.Optional(
                        Type.Integer({
                          description: 'The number of records returned with a single API call.',
                          default: 10,
                        }),
                      ),
                    },
                    { description: 'Chat message object.' },
                  ),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      date: Type.Optional(
                        Type.String({
                          format: 'date',
                          description:
                            'The date provided in the query parameter. If a date is not provided, the default value is the **current date**.',
                        }),
                      ),
                      messages: Type.Optional(
                        Type.Array(
                          Type.Object({
                            date_time: Type.Optional(
                              Type.String({
                                description: 'The date-time at which the message was sent.',
                              }),
                            ),
                            id: Type.Optional(
                              Type.String({
                                description: 'Message ID: Unique Identifier of the message.',
                              }),
                            ),
                            message: Type.Optional(
                              Type.String({ description: 'The message content.' }),
                            ),
                            reply_main_message_id: Type.Optional(
                              Type.String({
                                description:
                                  'Unique identifier of a reply. This field will only be returned if the message is a reply message.',
                              }),
                            ),
                            reply_main_message_timestamp: Type.Optional(
                              Type.Integer({
                                description:
                                  'Timestamp of when the reply message was sent. This field will only be returned if the message is a reply message.\n\nThe value of this field will be in **long** format(int64). ',
                              }),
                            ),
                            sender: Type.Optional(
                              Type.String({
                                description: 'The email address of the sender of the message.',
                              }),
                            ),
                            status: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('Deleted'),
                                  Type.Literal('Edited'),
                                  Type.Literal('Normal'),
                                ],
                                {
                                  description:
                                    'This field indicates whether a message is an original message(unedited), an edited message or a deleted message.\n\nThis field is only returned if you set the value of `for include_deleted_and_edited_message` query parameter to `true`.',
                                },
                              ),
                            ),
                            timestamp: Type.Optional(
                              Type.Integer({
                                description: 'The timestamp of the message in microseconds.',
                              }),
                            ),
                          }),
                          { description: 'List of message(s).' },
                        ),
                      ),
                      next_page_token: Type.Optional(
                        Type.String({
                          description:
                            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.\n',
                        }),
                      ),
                      page_size: Type.Optional(
                        Type.Integer({
                          description: 'The number of records returned with a single API call.',
                          default: 10,
                        }),
                      ),
                    },
                    { description: 'Chat message object.' },
                  ),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:**`200`<br>\nList of chat messages returned.',
        },
        '400': {
          description:
            "**HTTP Status Code:** `400`<br> Bad request.<br>\n**Error Code:** `200`<br>Unauthorized request. You do not have permission to access this user's chat messages.<br>\n**Error Code:** `300` <br>The next page token is invalid or expired.<br>\n**Error Code:** `300` <br>Must provide either contact or channel parameter.<br>\n**Error Code:** `300` <br>Only provide past chat messages in recent 6 months.<br>\n",
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\n**Error Code**: `1001`<br>\nUser does not exist: $to_contact.<br>\n**Error Code**: `4130`<br>\nChannel does not exist: $to_channel.',
        },
      },
      security: [{ OAuth: [] }],
      summary: "List user's chat messages",
      tags: ['Chat Messages'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          to_contact: Type.Optional(Type.String()),
          to_channel: Type.Optional(Type.String()),
          date: Type.Optional(Type.String({ format: 'date' })),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 50,
                () => 'must be <= 50',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          next_page_token: Type.Optional(Type.String()),
          include_deleted_and_edited_message: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chat/users/:userId/messages',
    describeRoute({
      description:
        'Send chat messages on Zoom to either an individual user who is in your contact list or to a [channel](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-) of which you are a member. To send a message to a contact, provide the contact\'s email address in the `to_contact` field. Similary, to send a message to a channel, provide the Channel Id of the Channel in `to_channel` field.<br>\n<br>**Scopes:** `chat_message:write`, `chat_message:write:admin`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br> <p style="background-color:#e1f5fe; color:#01579b; padding:8px"> <b>Note: </b> For an<b> account-level</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>, this API can only be used on behalf of a user who is assigned with a <b><a href="https://support.zoom.us/hc/en-us/articles/115001078646-Using-role-management#:~:text=Each%20user%20in%20a%20Zoom,owner%2C%20administrator%2C%20or%20member.&text=Role%2Dbased%20access%20control%20enables,needs%20to%20view%20or%20edit."> role</a> that has Edit permission for Chat Messages</b>.</p>\n\n',
      operationId: 'sendaChatMessage',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: { response: { value: { id: 'ex35785hgdfjgt' } } },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(
                      Type.String({ description: 'Message ID: Unique Identifier of the message.' }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(
                      Type.String({ description: 'Message ID: Unique Identifier of the message.' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '**Status Code:** `201`<br>\nMessage sent.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\nBad request.<br>\n**Error Code:** `5301`<br>\nMessage sending failed.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\n**Error Code**: `1001`<br>\nUser does not exist: $to_contact.<br>\n**Error Code**: `4130`<br>\nChannel does not exist: $to_channel.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Send a chat message',
      tags: ['Chat Messages'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          at_items: Type.Optional(
            Type.Array(
              Type.Object({
                at_contact: Type.Optional(
                  Type.String({
                    description:
                      'This field is required if the value of `at_type` field is set to 1. \n\nEmail address of the contact. \n\n',
                  }),
                ),
                at_type: Type.Optional(
                  Type.Union([Type.Literal(1), Type.Literal(2)], {
                    description:
                      'Type of mention. You can use one of the following values:<br>\n* `1`: Mention a contact. \n\n* `2`: Mention "all" to notify everyone in the channel.',
                  }),
                ),
                end_position: Type.Optional(
                  Type.Integer({
                    description:
                      'End position of the mention.\n\nExample message: "@Shrijana How are you?"\nIn this case, the end position of the mention "@Shrijana" is 8. Hence, the value of this field will be 8.',
                  }),
                ),
                start_position: Type.Optional(
                  Type.Integer({
                    description:
                      'Start position of the mention("@") in the message string. \n\nFor example if you want to include the mention at the beginning of the message, the value for this field will be 0. \n\nExample message: "@Shrijana How are you?"\n\n',
                  }),
                ),
              }),
              {
                description:
                  '[Chat mentions](https://support.zoom.us/hc/en-us/articles/360037567431-Using-chat-mentions-and-slash-commands) object. Use this object to include mentions in the message that will be sent to  a channel. ',
              },
            ),
          ),
          message: Type.String({ maxLength: 1024, description: 'The message to be sent.' }),
          to_channel: Type.Optional(
            Type.String({
              description: 'The Channel Id of the channel where you would like to send a message.',
            }),
          ),
          to_contact: Type.Optional(
            Type.String({
              description:
                'The email address of the contact to whom you would like to send the message.',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          at_items: Type.Optional(
            Type.Array(
              Type.Object({
                at_contact: Type.Optional(
                  Type.String({
                    description:
                      'This field is required if the value of `at_type` field is set to 1. \n\nEmail address of the contact. \n\n',
                  }),
                ),
                at_type: Type.Optional(
                  Type.Union([Type.Literal(1), Type.Literal(2)], {
                    description:
                      'Type of mention. You can use one of the following values:<br>\n* `1`: Mention a contact. \n\n* `2`: Mention "all" to notify everyone in the channel.',
                  }),
                ),
                end_position: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                start_position: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              }),
              {
                description:
                  '[Chat mentions](https://support.zoom.us/hc/en-us/articles/360037567431-Using-chat-mentions-and-slash-commands) object. Use this object to include mentions in the message that will be sent to  a channel. ',
              },
            ),
          ),
          message: Type.String({ maxLength: 1024, description: 'The message to be sent.' }),
          to_channel: Type.Optional(
            Type.String({
              description: 'The Channel Id of the channel where you would like to send a message.',
            }),
          ),
          to_contact: Type.Optional(
            Type.String({
              description:
                'The email address of the contact to whom you would like to send the message.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/chat/users/:userId/messages/:messageId',
    describeRoute({
      description:
        'Each chat message has a unique identifier. Use this API to edit a chat message that you previously sent to either a contact or a channel in Zoom by providing the ID of the message as the value of the `messageId` parameter. The ID can be retrieved from List User\'s Chat Messages API. Additionally, as a query parameter, you must provide either the **email address** of the contact or the **Channel ID** of the channel where the message was sent. \n\n**Scope:** `chat_message:write`,`chat_message:write:admin`\t<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium` \n\n</b> For an<b> account-level</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>, this API can only be used on behalf of a user who is assigned with a <b><a href="https://support.zoom.us/hc/en-us/articles/115001078646-Using-role-management#:~:text=Each%20user%20in%20a%20Zoom,owner%2C%20administrator%2C%20or%20member.&text=Role%2Dbased%20access%20control%20enables,needs%20to%20view%20or%20edit."> role</a> that has Edit permission for Chat Messages</b>.</p>\n**Scope:** `chat_message:write`, `chat_message:write:admin`<br>\n\n\n\n\n\n\n',
      operationId: 'editMessage',
      responses: {
        '204': { description: '**HTTP Status Code:** `204`<br>\nMessage updated successfully.' },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\nBar request<br>\n**Error Code:** `200`<br>\nOnly the sender of this message can make updates.<br>\n**Error Code:** `300`<br>\nMessage does not exist: $messageId <br> Must provide either contact or channel parameter.\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\n**Error Code**: `1001`<br>\nUser does not exist: $to_contact.<br>\n**Error Code**: `4130`<br>\nChannel does not exist: $to_channel.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Update a message',
      tags: ['Chat Messages'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ userId: Type.String(), messageId: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          message: Type.Optional(Type.String({ description: 'The edited message.' })),
          to_channel: Type.Optional(
            Type.String({
              description:
                "The Channel ID of the channel where you sent the message.<br>You must provide either `to_contact` or `to_channel` parameter in the API request.\n Channel ID can be retrieved from List User's Channels API. ",
            }),
          ),
          to_contact: Type.Optional(
            Type.String({
              description:
                'The email address of the contact to whom the message was sent.<br>\nYou must provide either `to_contact` or `to_channel` parameter in the API request.',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          message: Type.Optional(Type.String({ description: 'The edited message.' })),
          to_channel: Type.Optional(
            Type.String({
              description:
                "The Channel ID of the channel where you sent the message.<br>You must provide either `to_contact` or `to_channel` parameter in the API request.\n Channel ID can be retrieved from List User's Channels API. ",
            }),
          ),
          to_contact: Type.Optional(
            Type.String({
              description:
                'The email address of the contact to whom the message was sent.<br>\nYou must provide either `to_contact` or `to_channel` parameter in the API request.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/chat/users/:userId/messages/:messageId',
    describeRoute({
      description:
        'Delete a chat message that you previously sent to a contact or a channel. In the query parameter, you must provide either of the following:<br>\n* `to_contact`: The email address of the contact to whom you sent the message. Use this parameter to delete a message sent to an individual contact in Zoom.\n* `to_channel`: The channel ID of the channel where you sent the message. Use this parameter to delete a message sent to a channel in Zoom.\n\n<p style="background-color:#e1f5fe; color:#01579b; padding:8px"> <b>Note: </b> For an<b> account-level</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>, this API can only be used on behalf of a user who is assigned with a <b><a href="https://support.zoom.us/hc/en-us/articles/115001078646-Using-role-management#:~:text=Each%20user%20in%20a%20Zoom,owner%2C%20administrator%2C%20or%20member.&text=Role%2Dbased%20access%20control%20enables,needs%20to%20view%20or%20edit."> role</a> that has Edit permission for Chat Messages</b>.</p>\n\n**Scope:** `chat_message:write`, `chat_message:write:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'deleteChatMessage',
      responses: {
        '204': { description: '**HTTP Status Code:** `204`<br>\nMessage deleted.' },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\nBad request.<br>\n**Error Code:** `200`<br>\nThe contact or the channel parameter provided is invalid.<br>\nOnly the sender of this message can make updates.<br>\n**Error Code:** `300`<br>Channel does not exist: $messageId<br>Must provide either contact or channel parameter.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\n**Error Code**: `1001`<br>\nUser does not exist: $to_contact.<br>\n**Error Code**: `4130`<br>\nChannel does not exist: $to_channel.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Delete a message',
      tags: ['Chat Messages'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ userId: Type.String(), messageId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          to_contact: Type.Optional(Type.String()),
          to_channel: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
