import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z
                  .object({
                    id: z.string().meta({ description: 'Channel Id.' }).exactOptional(),
                    name: z
                      .string()
                      .max(128)
                      .meta({ description: 'Name of the channel.' })
                      .exactOptional(),
                    type: z
                      .union([z.literal(1), z.literal(2), z.literal(3)])
                      .meta({
                        description:
                          'Type of the channel. The value can be one of the following:<br>\n`1`: Private channel. In this type of channel, members must be invited to join a channel.<br>\n`2`: Private channel with members that belong to one Zoom account. Members in this channel should be invited and the members should be from the same organization.<br>\n`3`: Public channel. Anyone can search for this channel and join the channel.<br>',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'The channel object represents a Zoom chat [channel](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-). ',
                  }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z
                  .object({
                    id: z.string().meta({ description: 'Channel Id.' }).exactOptional(),
                    name: z
                      .string()
                      .max(128)
                      .meta({ description: 'Name of the channel.' })
                      .exactOptional(),
                    type: z
                      .union([z.literal(1), z.literal(2), z.literal(3)])
                      .meta({
                        description:
                          'Type of the channel. The value can be one of the following:<br>\n`1`: Private channel. In this type of channel, members must be invited to join a channel.<br>\n`2`: Private channel with members that belong to one Zoom account. Members in this channel should be invited and the members should be from the same organization.<br>\n`3`: Public channel. Anyone can search for this channel and join the channel.<br>',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'The channel object represents a Zoom chat [channel](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-). ',
                  }),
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
    validator('param', z.object({ channelId: z.string() })),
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
    validator('param', z.object({ channelId: z.string() })),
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
    validator('param', z.object({ channelId: z.string() })),
    validator(
      'json',
      z.object({ name: z.string().meta({ description: 'A new name for the channel.' }) }),
    ),
    validator(
      'form',
      z.object({ name: z.string().meta({ description: 'A new name for the channel.' }) }),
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
                z.object({
                  added_at: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'The date and time at which a user joined the channel.' })
                    .exactOptional(),
                  id: z
                    .string()
                    .meta({ description: 'Member Id of the user who joined the public channel.' })
                    .exactOptional(),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.object({
                  added_at: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'The date and time at which a user joined the channel.' })
                    .exactOptional(),
                  id: z
                    .string()
                    .meta({ description: 'Member Id of the user who joined the public channel.' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ channelId: z.string() })),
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
    validator('param', z.object({ channelId: z.string() })),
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
    validator('param', z.object({ channelId: z.string(), memberId: z.string() })),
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
                z.object({
                  contacts: z
                    .array(
                      z.object({
                        email: z
                          .email()
                          .meta({ description: "Contact's email address." })
                          .exactOptional(),
                        first_name: z
                          .string()
                          .meta({ description: "Contact's first name." })
                          .exactOptional(),
                        id: z.string().meta({ description: 'Contact Id.' }).exactOptional(),
                        last_name: z
                          .string()
                          .meta({ description: "Contact's last name." })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'The contacts object.' })
                    .exactOptional(),
                  next_page_token: z
                    .string()
                    .meta({
                      description:
                        'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                    })
                    .exactOptional(),
                  page_size: z
                    .int()
                    .max(100)
                    .meta({
                      description:
                        'The number of records returned with a single API call.\nDefault value: 30.',
                    })
                    .exactOptional(),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.object({
                  contacts: z
                    .array(
                      z.object({
                        email: z
                          .email()
                          .meta({ description: "Contact's email address." })
                          .exactOptional(),
                        first_name: z
                          .string()
                          .meta({ description: "Contact's first name." })
                          .exactOptional(),
                        id: z.string().meta({ description: 'Contact Id.' }).exactOptional(),
                        last_name: z
                          .string()
                          .meta({ description: "Contact's last name." })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'The contacts object.' })
                    .exactOptional(),
                  next_page_token: z
                    .string()
                    .meta({
                      description:
                        'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                    })
                    .exactOptional(),
                  page_size: z
                    .int()
                    .max(100)
                    .meta({
                      description:
                        'The number of records returned with a single API call.\nDefault value: 30.',
                    })
                    .exactOptional(),
                }),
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
      z.object({
        type: z.string().default('company').exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .default(10)
          .exactOptional(),
        next_page_token: z.string().exactOptional(),
      }),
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
                z.object({
                  direct_numbers: z
                    .array(z.string())
                    .meta({ description: 'Direct number(s) assigned to the contact.' })
                    .exactOptional(),
                  email: z
                    .email()
                    .meta({ description: "Contact's email address." })
                    .exactOptional(),
                  extension_number: z
                    .string()
                    .meta({ description: 'Extension number of the contact.' })
                    .exactOptional(),
                  first_name: z
                    .string()
                    .meta({ description: "Contact's first name" })
                    .exactOptional(),
                  id: z.string().meta({ description: 'User ID of the contact.' }).exactOptional(),
                  last_name: z
                    .string()
                    .meta({ description: "Contact's last name" })
                    .exactOptional(),
                  phone_number: z
                    .string()
                    .meta({ description: 'Phone number of the contact.' })
                    .exactOptional(),
                  presence_status: z
                    .enum(['Do_Not_Disturb', 'Away', 'Available', 'Offline'])
                    .meta({
                      description:
                        "Contact's Presence Status in the Zoom Chat Client. The status can be one of the following: <br> `Do_Not_Disturb`<br> `Away`<br> `Available`<br> `Offline`",
                    })
                    .exactOptional(),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.object({
                  direct_numbers: z
                    .array(z.string())
                    .meta({ description: 'Direct number(s) assigned to the contact.' })
                    .exactOptional(),
                  email: z
                    .email()
                    .meta({ description: "Contact's email address." })
                    .exactOptional(),
                  extension_number: z
                    .string()
                    .meta({ description: 'Extension number of the contact.' })
                    .exactOptional(),
                  first_name: z
                    .string()
                    .meta({ description: "Contact's first name" })
                    .exactOptional(),
                  id: z.string().meta({ description: 'User ID of the contact.' }).exactOptional(),
                  last_name: z
                    .string()
                    .meta({ description: "Contact's last name" })
                    .exactOptional(),
                  phone_number: z
                    .string()
                    .meta({ description: 'Phone number of the contact.' })
                    .exactOptional(),
                  presence_status: z
                    .enum(['Do_Not_Disturb', 'Away', 'Available', 'Offline'])
                    .meta({
                      description:
                        "Contact's Presence Status in the Zoom Chat Client. The status can be one of the following: <br> `Do_Not_Disturb`<br> `Away`<br> `Available`<br> `Offline`",
                    })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ contactId: z.string() })),
    validator('query', z.object({ query_presence_status: z.stringbool().exactOptional() })),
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
                z.object({
                  channels: z
                    .array(
                      z.object({
                        channels_settings: z
                          .object({
                            allow_to_add_external_users: z.int().exactOptional(),
                            new_members_can_see_previous_messages_files: z
                              .boolean()
                              .exactOptional(),
                            posting_permissions: z.int().exactOptional(),
                          })
                          .exactOptional(),
                        id: z
                          .string()
                          .meta({ description: 'Channel ID: Unique identifier of the Channel.' })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ description: 'Name of the channel.' })
                          .exactOptional(),
                        type: z
                          .int()
                          .meta({
                            description:
                              'Type of the channel. The value can be one of the following:<br>\n`1`: **Private channel.** In this type of channel, members must be invited to join a channel.<br>\n`2`: **Private channel with users that belong to the same Zoom account**. Members in this channel should be invited and the members should be from the same organization.<br>\n`3`: **Public channel.** Anyone can search for this channel and join the channel. External members cannot be invited.<br>\n`4`: **New chat**. This is an instant channel which can be created by adding members to a new chat.<br>\n`5`: **Public channel**, similar to above, except members can invite members of other accounts.',
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'Chat Channel object(s).' })
                    .exactOptional(),
                  next_page_token: z
                    .string()
                    .meta({
                      description:
                        'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                    })
                    .exactOptional(),
                  page_size: z
                    .int()
                    .max(100)
                    .meta({
                      description:
                        'The number of records returned with a single API call.\nDefault value: 30.',
                    })
                    .exactOptional(),
                  total_records: z
                    .int()
                    .meta({ description: 'The total number of records found.' })
                    .exactOptional(),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.object({
                  channels: z
                    .array(
                      z.object({
                        channels_settings: z
                          .object({
                            allow_to_add_external_users: z.int().exactOptional(),
                            new_members_can_see_previous_messages_files: z
                              .boolean()
                              .exactOptional(),
                            posting_permissions: z.int().exactOptional(),
                          })
                          .exactOptional(),
                        id: z
                          .string()
                          .meta({ description: 'Channel ID: Unique identifier of the Channel.' })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ description: 'Name of the channel.' })
                          .exactOptional(),
                        type: z
                          .int()
                          .meta({
                            description:
                              'Type of the channel. The value can be one of the following:<br>\n`1`: **Private channel.** In this type of channel, members must be invited to join a channel.<br>\n`2`: **Private channel with users that belong to the same Zoom account**. Members in this channel should be invited and the members should be from the same organization.<br>\n`3`: **Public channel.** Anyone can search for this channel and join the channel. External members cannot be invited.<br>\n`4`: **New chat**. This is an instant channel which can be created by adding members to a new chat.<br>\n`5`: **Public channel**, similar to above, except members can invite members of other accounts.',
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'Chat Channel object(s).' })
                    .exactOptional(),
                  next_page_token: z
                    .string()
                    .meta({
                      description:
                        'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                    })
                    .exactOptional(),
                  page_size: z
                    .int()
                    .max(100)
                    .meta({
                      description:
                        'The number of records returned with a single API call.\nDefault value: 30.',
                    })
                    .exactOptional(),
                  total_records: z
                    .int()
                    .meta({ description: 'The total number of records found.' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ userId: z.string() })),
    validator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .default(10)
          .exactOptional(),
        next_page_token: z.string().exactOptional(),
      }),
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
                z.object({
                  id: z
                    .string()
                    .meta({ description: 'Channel ID: Unique Identifier of the Channel.' })
                    .exactOptional(),
                  jid: z.string().meta({ description: 'Channel JID. ' }).exactOptional(),
                  name: z.string().meta({ description: 'Channel name.' }).exactOptional(),
                  type: z.int().meta({ description: 'Channel type.' }).exactOptional(),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({ description: 'Channel ID: Unique Identifier of the Channel.' })
                    .exactOptional(),
                  jid: z.string().meta({ description: 'Channel JID. ' }).exactOptional(),
                  name: z.string().meta({ description: 'Channel name.' }).exactOptional(),
                  type: z.int().meta({ description: 'Channel type.' }).exactOptional(),
                }),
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
    validator('param', z.object({ userId: z.string() })),
    validator(
      'json',
      z.object({
        members: z
          .array(z.object({ email: z.email().meta({ description: "Member's email address." }) }))
          .meta({
            description:
              'Member(s) to include in the channel. A max of 5 members can be added to the channel at once with this API.',
          })
          .exactOptional(),
        name: z.string().max(128).meta({ description: 'Name of the channel.' }).exactOptional(),
        type: z
          .union([z.literal(1), z.literal(2), z.literal(3)])
          .meta({
            description:
              'Type of the channel. The value can be one of the following:<br>\n`1`: Private channel. In this type of channel, members must be invited to join a channel.<br>\n`2`: Private channel with members that belong to one Zoom account. Members in this channel should be invited and the members should be from the same organization.<br>\n`3`: Public channel. Anyone can search for this channel and join the channel.<br>\n`4`: New chat. This is an instant channel which can be created by adding members to a new chat. ',
          })
          .exactOptional(),
      }),
    ),
    validator(
      'form',
      z.object({
        members: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({ email: z.email().meta({ description: "Member's email address." }) }),
            ),
          )
          .meta({
            description:
              'Member(s) to include in the channel. A max of 5 members can be added to the channel at once with this API.',
          })
          .exactOptional(),
        name: z.string().max(128).meta({ description: 'Name of the channel.' }).exactOptional(),
        type: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2), z.literal(3)]),
          )
          .meta({
            description:
              'Type of the channel. The value can be one of the following:<br>\n`1`: Private channel. In this type of channel, members must be invited to join a channel.<br>\n`2`: Private channel with members that belong to one Zoom account. Members in this channel should be invited and the members should be from the same organization.<br>\n`3`: Public channel. Anyone can search for this channel and join the channel.<br>\n`4`: New chat. This is an instant channel which can be created by adding members to a new chat. ',
          })
          .exactOptional(),
      }),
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
                z
                  .object({
                    id: z.string().meta({ description: 'Channel Id.' }).exactOptional(),
                    name: z
                      .string()
                      .max(128)
                      .meta({ description: 'Name of the channel.' })
                      .exactOptional(),
                    type: z
                      .union([z.literal(1), z.literal(2), z.literal(3)])
                      .meta({
                        description:
                          'Type of the channel. The value can be one of the following:<br>\n`1`: Private channel. In this type of channel, members must be invited to join a channel.<br>\n`2`: Private channel with members that belong to one Zoom account. Members in this channel should be invited and the members should be from the same organization.<br>\n`3`: Public channel. Anyone can search for this channel and join the channel.<br>',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'The channel object represents a Zoom chat [channel](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-). ',
                  }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z
                  .object({
                    id: z.string().meta({ description: 'Channel Id.' }).exactOptional(),
                    name: z
                      .string()
                      .max(128)
                      .meta({ description: 'Name of the channel.' })
                      .exactOptional(),
                    type: z
                      .union([z.literal(1), z.literal(2), z.literal(3)])
                      .meta({
                        description:
                          'Type of the channel. The value can be one of the following:<br>\n`1`: Private channel. In this type of channel, members must be invited to join a channel.<br>\n`2`: Private channel with members that belong to one Zoom account. Members in this channel should be invited and the members should be from the same organization.<br>\n`3`: Public channel. Anyone can search for this channel and join the channel.<br>',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'The channel object represents a Zoom chat [channel](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-). ',
                  }),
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
    validator('param', z.object({ userId: z.string(), channelId: z.string() })),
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
    validator('param', z.object({ userId: z.string(), channelId: z.string() })),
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
    validator('param', z.object({ userId: z.string(), channelId: z.string() })),
    validator(
      'json',
      z.object({ name: z.string().meta({ description: 'A new name for the channel.' }) }),
    ),
    validator(
      'form',
      z.object({ name: z.string().meta({ description: 'A new name for the channel.' }) }),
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
                z.object({
                  members: z
                    .array(
                      z.object({
                        email: z
                          .email()
                          .meta({ description: 'Email address of the member.' })
                          .exactOptional(),
                        first_name: z
                          .string()
                          .meta({ description: "Member's first name." })
                          .exactOptional(),
                        id: z
                          .string()
                          .meta({ description: 'Member ID: Unique Identifier of the member.' })
                          .exactOptional(),
                        last_name: z
                          .string()
                          .meta({ description: "Member's last name." })
                          .exactOptional(),
                        role: z
                          .enum(['admin', 'owner', 'member'])
                          .meta({
                            description:
                              'The role of the member. The value can be one of these: `owner`, `admin`, `member`. ',
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'Members in a channel.' })
                    .exactOptional(),
                  next_page_token: z
                    .string()
                    .meta({
                      description:
                        'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                    })
                    .exactOptional(),
                  page_size: z
                    .int()
                    .max(100)
                    .default(30)
                    .meta({
                      description: 'The number of records returned with a single API call. ',
                    })
                    .exactOptional(),
                  total_records: z
                    .int()
                    .meta({ description: 'The total number of records returned.' })
                    .exactOptional(),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.object({
                  members: z
                    .array(
                      z.object({
                        email: z
                          .email()
                          .meta({ description: 'Email address of the member.' })
                          .exactOptional(),
                        first_name: z
                          .string()
                          .meta({ description: "Member's first name." })
                          .exactOptional(),
                        id: z
                          .string()
                          .meta({ description: 'Member ID: Unique Identifier of the member.' })
                          .exactOptional(),
                        last_name: z
                          .string()
                          .meta({ description: "Member's last name." })
                          .exactOptional(),
                        role: z
                          .enum(['admin', 'owner', 'member'])
                          .meta({
                            description:
                              'The role of the member. The value can be one of these: `owner`, `admin`, `member`. ',
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'Members in a channel.' })
                    .exactOptional(),
                  next_page_token: z
                    .string()
                    .meta({
                      description:
                        'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                    })
                    .exactOptional(),
                  page_size: z
                    .int()
                    .max(100)
                    .default(30)
                    .meta({
                      description: 'The number of records returned with a single API call. ',
                    })
                    .exactOptional(),
                  total_records: z
                    .int()
                    .meta({ description: 'The total number of records returned.' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ userId: z.string(), channelId: z.string() })),
    validator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(30)
          .exactOptional(),
        next_page_token: z.string().exactOptional(),
      }),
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
                z.object({
                  added_at: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description:
                        'The date and time at which the member(s) are added to the channe.',
                    })
                    .exactOptional(),
                  ids: z
                    .array(z.string())
                    .meta({ description: 'Member Ids of the members.' })
                    .exactOptional(),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.object({
                  added_at: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description:
                        'The date and time at which the member(s) are added to the channe.',
                    })
                    .exactOptional(),
                  ids: z
                    .array(z.string())
                    .meta({ description: 'Member Ids of the members.' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ userId: z.string(), channelId: z.string() })),
    validator(
      'json',
      z.object({
        members: z
          .array(
            z.object({ email: z.email().meta({ description: 'Email adress of the member.' }) }),
          )
          .meta({
            description:
              'Members of a channel. You can invite up to a max number of 5 members with a single API call.',
          })
          .exactOptional(),
      }),
    ),
    validator(
      'form',
      z.object({
        members: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({ email: z.email().meta({ description: 'Email adress of the member.' }) }),
            ),
          )
          .meta({
            description:
              'Members of a channel. You can invite up to a max number of 5 members with a single API call.',
          })
          .exactOptional(),
      }),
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
      z.object({ userId: z.string(), channelId: z.string(), memberId: z.string() }),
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
                z
                  .object({
                    date: z.iso
                      .date()
                      .meta({
                        description:
                          'The date provided in the query parameter. If a date is not provided, the default value is the **current date**.',
                      })
                      .exactOptional(),
                    messages: z
                      .array(
                        z.object({
                          date_time: z
                            .string()
                            .meta({ description: 'The date-time at which the message was sent.' })
                            .exactOptional(),
                          id: z
                            .string()
                            .meta({ description: 'Message ID: Unique Identifier of the message.' })
                            .exactOptional(),
                          message: z
                            .string()
                            .meta({ description: 'The message content.' })
                            .exactOptional(),
                          reply_main_message_id: z
                            .string()
                            .meta({
                              description:
                                'Unique identifier of a reply. This field will only be returned if the message is a reply message.',
                            })
                            .exactOptional(),
                          reply_main_message_timestamp: z
                            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                            .transform((val) => BigInt(val))
                            .pipe(z.int64())
                            .meta({
                              description:
                                'Timestamp of when the reply message was sent. This field will only be returned if the message is a reply message.\n\nThe value of this field will be in **long** format(int64). ',
                            })
                            .exactOptional(),
                          sender: z
                            .string()
                            .meta({
                              description: 'The email address of the sender of the message.',
                            })
                            .exactOptional(),
                          status: z
                            .enum(['Deleted', 'Edited', 'Normal'])
                            .meta({
                              description:
                                'This field indicates whether a message is an original message(unedited), an edited message or a deleted message.\n\nThis field is only returned if you set the value of `for include_deleted_and_edited_message` query parameter to `true`.',
                            })
                            .exactOptional(),
                          timestamp: z
                            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                            .transform((val) => BigInt(val))
                            .pipe(z.int64())
                            .meta({ description: 'The timestamp of the message in microseconds.' })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: 'List of message(s).' })
                      .exactOptional(),
                    next_page_token: z
                      .string()
                      .meta({
                        description:
                          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.\n',
                      })
                      .exactOptional(),
                    page_size: z
                      .int()
                      .default(10)
                      .meta({
                        description: 'The number of records returned with a single API call.',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'Chat message object.' }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z
                  .object({
                    date: z.iso
                      .date()
                      .meta({
                        description:
                          'The date provided in the query parameter. If a date is not provided, the default value is the **current date**.',
                      })
                      .exactOptional(),
                    messages: z
                      .array(
                        z.object({
                          date_time: z
                            .string()
                            .meta({ description: 'The date-time at which the message was sent.' })
                            .exactOptional(),
                          id: z
                            .string()
                            .meta({ description: 'Message ID: Unique Identifier of the message.' })
                            .exactOptional(),
                          message: z
                            .string()
                            .meta({ description: 'The message content.' })
                            .exactOptional(),
                          reply_main_message_id: z
                            .string()
                            .meta({
                              description:
                                'Unique identifier of a reply. This field will only be returned if the message is a reply message.',
                            })
                            .exactOptional(),
                          reply_main_message_timestamp: z
                            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                            .transform((val) => BigInt(val))
                            .pipe(z.int64())
                            .meta({
                              description:
                                'Timestamp of when the reply message was sent. This field will only be returned if the message is a reply message.\n\nThe value of this field will be in **long** format(int64). ',
                            })
                            .exactOptional(),
                          sender: z
                            .string()
                            .meta({
                              description: 'The email address of the sender of the message.',
                            })
                            .exactOptional(),
                          status: z
                            .enum(['Deleted', 'Edited', 'Normal'])
                            .meta({
                              description:
                                'This field indicates whether a message is an original message(unedited), an edited message or a deleted message.\n\nThis field is only returned if you set the value of `for include_deleted_and_edited_message` query parameter to `true`.',
                            })
                            .exactOptional(),
                          timestamp: z
                            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                            .transform((val) => BigInt(val))
                            .pipe(z.int64())
                            .meta({ description: 'The timestamp of the message in microseconds.' })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: 'List of message(s).' })
                      .exactOptional(),
                    next_page_token: z
                      .string()
                      .meta({
                        description:
                          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.\n',
                      })
                      .exactOptional(),
                    page_size: z
                      .int()
                      .default(10)
                      .meta({
                        description: 'The number of records returned with a single API call.',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'Chat message object.' }),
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
    validator('param', z.object({ userId: z.string() })),
    validator(
      'query',
      z.object({
        to_contact: z.string().exactOptional(),
        to_channel: z.string().exactOptional(),
        date: z.iso.date().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .default(10)
          .exactOptional(),
        next_page_token: z.string().exactOptional(),
        include_deleted_and_edited_message: z.string().exactOptional(),
      }),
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
                z.object({
                  id: z
                    .string()
                    .meta({ description: 'Message ID: Unique Identifier of the message.' })
                    .exactOptional(),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({ description: 'Message ID: Unique Identifier of the message.' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ userId: z.string() })),
    validator(
      'json',
      z.object({
        at_items: z
          .array(
            z.object({
              at_contact: z
                .string()
                .meta({
                  description:
                    'This field is required if the value of `at_type` field is set to 1. \n\nEmail address of the contact. \n\n',
                })
                .exactOptional(),
              at_type: z
                .union([z.literal(1), z.literal(2)])
                .meta({
                  description:
                    'Type of mention. You can use one of the following values:<br>\n* `1`: Mention a contact. \n\n* `2`: Mention "all" to notify everyone in the channel.',
                })
                .exactOptional(),
              end_position: z
                .int()
                .meta({
                  description:
                    'End position of the mention.\n\nExample message: "@Shrijana How are you?"\nIn this case, the end position of the mention "@Shrijana" is 8. Hence, the value of this field will be 8.',
                })
                .exactOptional(),
              start_position: z
                .int()
                .meta({
                  description:
                    'Start position of the mention("@") in the message string. \n\nFor example if you want to include the mention at the beginning of the message, the value for this field will be 0. \n\nExample message: "@Shrijana How are you?"\n\n',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              '[Chat mentions](https://support.zoom.us/hc/en-us/articles/360037567431-Using-chat-mentions-and-slash-commands) object. Use this object to include mentions in the message that will be sent to  a channel. ',
          })
          .exactOptional(),
        message: z.string().max(1024).meta({ description: 'The message to be sent.' }),
        to_channel: z
          .string()
          .meta({
            description: 'The Channel Id of the channel where you would like to send a message.',
          })
          .exactOptional(),
        to_contact: z
          .string()
          .meta({
            description:
              'The email address of the contact to whom you would like to send the message.',
          })
          .exactOptional(),
      }),
    ),
    validator(
      'form',
      z.object({
        at_items: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                at_contact: z
                  .string()
                  .meta({
                    description:
                      'This field is required if the value of `at_type` field is set to 1. \n\nEmail address of the contact. \n\n',
                  })
                  .exactOptional(),
                at_type: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.union([z.literal(1), z.literal(2)]),
                  )
                  .meta({
                    description:
                      'Type of mention. You can use one of the following values:<br>\n* `1`: Mention a contact. \n\n* `2`: Mention "all" to notify everyone in the channel.',
                  })
                  .exactOptional(),
                end_position: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({
                    description:
                      'End position of the mention.\n\nExample message: "@Shrijana How are you?"\nIn this case, the end position of the mention "@Shrijana" is 8. Hence, the value of this field will be 8.',
                  })
                  .exactOptional(),
                start_position: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({
                    description:
                      'Start position of the mention("@") in the message string. \n\nFor example if you want to include the mention at the beginning of the message, the value for this field will be 0. \n\nExample message: "@Shrijana How are you?"\n\n',
                  })
                  .exactOptional(),
              }),
            ),
          )
          .meta({
            description:
              '[Chat mentions](https://support.zoom.us/hc/en-us/articles/360037567431-Using-chat-mentions-and-slash-commands) object. Use this object to include mentions in the message that will be sent to  a channel. ',
          })
          .exactOptional(),
        message: z.string().max(1024).meta({ description: 'The message to be sent.' }),
        to_channel: z
          .string()
          .meta({
            description: 'The Channel Id of the channel where you would like to send a message.',
          })
          .exactOptional(),
        to_contact: z
          .string()
          .meta({
            description:
              'The email address of the contact to whom you would like to send the message.',
          })
          .exactOptional(),
      }),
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
    validator('param', z.object({ userId: z.string(), messageId: z.string() })),
    validator(
      'json',
      z.object({
        message: z.string().meta({ description: 'The edited message.' }).exactOptional(),
        to_channel: z
          .string()
          .meta({
            description:
              "The Channel ID of the channel where you sent the message.<br>You must provide either `to_contact` or `to_channel` parameter in the API request.\n Channel ID can be retrieved from List User's Channels API. ",
          })
          .exactOptional(),
        to_contact: z
          .string()
          .meta({
            description:
              'The email address of the contact to whom the message was sent.<br>\nYou must provide either `to_contact` or `to_channel` parameter in the API request.',
          })
          .exactOptional(),
      }),
    ),
    validator(
      'form',
      z.object({
        message: z.string().meta({ description: 'The edited message.' }).exactOptional(),
        to_channel: z
          .string()
          .meta({
            description:
              "The Channel ID of the channel where you sent the message.<br>You must provide either `to_contact` or `to_channel` parameter in the API request.\n Channel ID can be retrieved from List User's Channels API. ",
          })
          .exactOptional(),
        to_contact: z
          .string()
          .meta({
            description:
              'The email address of the contact to whom the message was sent.<br>\nYou must provide either `to_contact` or `to_channel` parameter in the API request.',
          })
          .exactOptional(),
      }),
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
    validator('param', z.object({ userId: z.string(), messageId: z.string() })),
    validator(
      'query',
      z.object({ to_contact: z.string().exactOptional(), to_channel: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
