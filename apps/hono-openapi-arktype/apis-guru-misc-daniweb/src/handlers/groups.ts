import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  EndpointDeleteGroupsIDMembershipsSchema,
  EndpointDeleteGroupsMessagesIDSchema,
  EndpointGetGroupsSchema,
  EndpointGetGroupsIDSchema,
  EndpointGetGroupsIDMembershipsSchema,
  EndpointGetGroupsIDMessagesSchema,
  EndpointGetGroupsIDStatusesSchema,
  EndpointGetGroupsMessagesIDSchema,
  EndpointGetGroupsMessagesIDMetadataSchema,
  EndpointGetGroupsMessagesIDMetadataCollectionsSchema,
  EndpointGetGroupsStatusesSchema,
  EndpointPatchGroupsIDSchema,
  EndpointPatchGroupsIDMembershipsSchema,
  EndpointPostGroupsSchema,
  EndpointPostGroupsIDMembershipsSchema,
  EndpointPostGroupsIDMessagesSchema,
  EndpointPostGroupsIDSchedulesSchema,
  EndpointPostGroupsMessagesIDMetadataSchema,
  EndpointPostGroupsMessagesMetadataFiltersSchema,
  EndpointPostGroupsSchedulesSchema,
} from '../components'

export const groupsHandler = new Hono()
  .get(
    '/groups',
    describeRoute({
      description:
        "Fetch an array of all groups that were created by users existing within the current access token's bubble. The groups must be either Public or you must be a member of them. Unlisted and Private groups that you are not a member of are not listed.",
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EndpointGetGroupsSchema) } },
          description: 'Valid Response',
        },
      },
      security: [{ explicit_flow: ['groups_read'] }, { implicit_flow: ['groups_read'] }],
      tags: ['groups'],
    }),
    validator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups',
    describeRoute({
      description:
        "Create a new group for other members to join. Any user who is using an access token whose bubble you exist in can join your group provided it is not a private group. Private groups can only be joined by members who know its passphrase. Unlisted groups can be joined by anybody as long as they know the Group ID, but they are not referenced anywhere to non-members. Public groups can be joined by anybody, are discoverable, and anyone can see the public groups a user is a member of, provided the group owner exists in their access token's bubble. Groups each have their own discussions, transcripts, schedules, and ability to list and search their members.",
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EndpointPostGroupsSchema) } },
          description: 'Valid Response',
        },
      },
      security: [
        { explicit_flow: ['groups_read', 'groups_write'] },
        { implicit_flow: ['groups_read', 'groups_write'] },
      ],
      tags: ['groups'],
    }),
    validator(
      'form',
      type({
        description: 'string',
        name: 'string',
        'passphrase?': 'string',
        privacy: "'Public' | 'Unlisted' | 'Private'",
        slug: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/messages/metadata/filters',
    describeRoute({
      description:
        'Paginated listing of messages filtered by arbitrary metadata criteria. Messages must match on all key/value pairs passed in. Messages may only match on one value of an array passed in. However, messages are sorted based on how many distinct values they match on (most matches first).',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(EndpointPostGroupsMessagesMetadataFiltersSchema),
            },
          },
          description: 'Valid Response',
        },
      },
      security: [{ explicit_flow: ['basic'] }, { implicit_flow: ['basic'] }],
      tags: ['groups'],
    }),
    validator(
      'form',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'metadata_0_key?': 'string',
        'metadata_0_values[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'metadata_1_key?': 'string',
        'metadata_1_values[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'metadata_2_key?': 'string',
        'metadata_2_values[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/messages/:ID',
    describeRoute({
      description:
        "Fetch an array of group messages. You can only retrieve messages authored by you or by users existing within the current access token's bubble.",
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EndpointGetGroupsMessagesIDSchema) } },
          description: 'Valid Response',
        },
      },
      security: [{ explicit_flow: ['groups_read'] }, { implicit_flow: ['groups_read'] }],
      tags: ['groups'],
    }),
    validator(
      'param',
      type({
        ID: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to(
                  'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
                ),
            ).array(),
          ).and(type('unknown[] <= 100')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/messages/:ID',
    describeRoute({
      description:
        'Delete an array of group messages. You must be the owner or moderator of the group.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(EndpointDeleteGroupsMessagesIDSchema) },
          },
          description: 'Valid Response',
        },
      },
      security: [
        { explicit_flow: ['groups_read', 'groups_write'] },
        { implicit_flow: ['groups_read', 'groups_write'] },
      ],
      tags: ['groups'],
    }),
    validator(
      'param',
      type({
        ID: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to(
                  'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
                ),
            ).array(),
          ).and(type('unknown[] <= 100')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/messages/:ID/metadata',
    describeRoute({
      description:
        "Retrieve all key/value pairs attached to the current message that you have access to, so long as the user who created the group exists within the current access token's bubble. This includes all public metadata, bubbled metadata that was created by an access token existing within the current bubble, user metadata that was created by you, or private metadata created by you from an access token existing within the current bubble.",
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(EndpointGetGroupsMessagesIDMetadataSchema) },
          },
          description: 'Valid Response',
        },
      },
      security: [{ explicit_flow: ['groups_read'] }, { implicit_flow: ['groups_read'] }],
      tags: ['groups'],
    }),
    validator(
      'param',
      type({
        ID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      }),
    ),
    validator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/messages/:ID/metadata',
    describeRoute({
      description:
        "Attach one-to-many key/value pairs of metadata to a group message, so long as the user who authored the message exists within the current access token's bubble and you are a member of their group. A key is unique for each author/bubble combination. Attaching metadata with an existing key that was previously created by you, from within the same bubble, overwrites the key with the new value or set of values. The privacy setting allows you to specify who will have access to the metadata: Public metadata by anyone using an access token which grants them access to the user who authored the message and who is also a member of the group the message belongs to; Bubbled metadata by anyone using an access token existing within the current bubble who is also a member of the group the message belongs to; User metadata by you, so long as you are using an access token which grants you access to the user who authored the message and you remain a member of the group; Private metadata by you, so long as you are using an access token existing within the current bubble and you remain a member of the group.",
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(EndpointPostGroupsMessagesIDMetadataSchema) },
          },
          description: 'Valid Response',
        },
      },
      security: [{ explicit_flow: ['groups_read'] }, { implicit_flow: ['groups_read'] }],
      tags: ['groups'],
    }),
    validator(
      'param',
      type({
        ID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      }),
    ),
    validator(
      'form',
      type({
        'metadata_0_key?': 'string',
        'metadata_0_privacy?': "'Public' | 'Private' | 'Bubbled' | 'User'",
        'metadata_0_values[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'metadata_1_key?': 'string',
        'metadata_1_privacy?': "'Public' | 'Private' | 'Bubbled' | 'User'",
        'metadata_1_values[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'metadata_2_key?': 'string',
        'metadata_2_privacy?': "'Public' | 'Private' | 'Bubbled' | 'User'",
        'metadata_2_values[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/messages/:ID/metadata/collections',
    describeRoute({
      description:
        "Retrieve all key/value pairs attached to the current message that you have access to, so long as the user who created the group exists within the current access token's bubble. This includes all public metadata, bubbled metadata that was created by an access token existing within the current bubble, user metadata that was created by you, or private metadata created by you from an access token existing within the current bubble. Metadata will be grouped by key.",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(EndpointGetGroupsMessagesIDMetadataCollectionsSchema),
            },
          },
          description: 'Valid Response',
        },
      },
      security: [{ explicit_flow: ['groups_read'] }, { implicit_flow: ['groups_read'] }],
      tags: ['groups'],
    }),
    validator(
      'param',
      type({
        ID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/schedules',
    describeRoute({
      description:
        "Paginated report of information about messages contributed by group and date. Only groups you're a member of and group messages authored by users the current access token has access to are considered in the calculations. Optionally roll up all groups to retrieve one record per date. Optionally specify a date formatted as YYYY-MM-DD to retrieve information just from the single date, along with additional navigational information, which is useful when generating a transcript for a single day and wanting to reference the previous and next days there were messages.",
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EndpointPostGroupsSchedulesSchema) } },
          description: 'Valid Response',
        },
      },
      security: [{ explicit_flow: ['groups_read'] }, { implicit_flow: ['groups_read'] }],
      tags: ['groups'],
    }),
    validator(
      'form',
      type({
        'date?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'roll_up?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort?': "'asc' | 'desc'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/statuses',
    describeRoute({
      description:
        "Retrieve groups that were created by users within the current access token's bubble, along with your current relationship with the groups. The groups must be either Public or you must be a member of them. Unlisted and Private groups that you are not a member of are not listed. Optionally only retrieve groups that you are a member of.",
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EndpointGetGroupsStatusesSchema) } },
          description: 'Valid Response',
        },
      },
      security: [{ explicit_flow: ['groups_read'] }, { implicit_flow: ['groups_read'] }],
      tags: ['groups'],
    }),
    validator(
      'query',
      type({
        'existing_membership?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:ID',
    describeRoute({
      description:
        "Fetch an array of groups. You can only retrieve groups created by users existing within the current access token's bubble.",
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EndpointGetGroupsIDSchema) } },
          description: 'Valid Response',
        },
      },
      security: [{ explicit_flow: ['groups_read'] }, { implicit_flow: ['groups_read'] }],
      tags: ['groups'],
    }),
    validator(
      'param',
      type({
        ID: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to(
                  'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
                ),
            ).array(),
          ).and(type('unknown[] <= 100')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/groups/:ID',
    describeRoute({
      description: 'Modify a group you previously created.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EndpointPatchGroupsIDSchema) } },
          description: 'Valid Response',
        },
      },
      security: [
        { explicit_flow: ['groups_read', 'groups_write'] },
        { implicit_flow: ['groups_read', 'groups_write'] },
      ],
      tags: ['groups'],
    }),
    validator(
      'param',
      type({
        ID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      }),
    ),
    validator(
      'form',
      type({
        'description?': 'string',
        'name?': 'string',
        'passphrase?': 'string',
        'privacy?': "'Public' | 'Unlisted' | 'Private'",
        'slug?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:ID/memberships',
    describeRoute({
      description:
        "Fetch an array of users who are members of specific groups that you are also a member of. You can only retrieve users existing within the current access token's bubble.",
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(EndpointGetGroupsIDMembershipsSchema) },
          },
          description: 'Valid Response',
        },
      },
      security: [{ explicit_flow: ['groups_read'] }, { implicit_flow: ['groups_read'] }],
      tags: ['groups'],
    }),
    validator(
      'param',
      type({
        ID: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to(
                  'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
                ),
            ).array(),
          ).and(type('unknown[] <= 100')),
        ),
      }),
    ),
    validator(
      'query',
      type({
        'moderators_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/:ID/memberships',
    describeRoute({
      description:
        "Join a group that was created by a user who exists within the current access token's bubble, or join other users into a group that you created. If you are the group owner, you can pass in a user_id to create membership records for a user you are in a conversation with. The user must exist within the current access token's bubble. If the group is private, you must successfully pass in its passphrase in order to join. You can obtain the passphrase from the group's owner.",
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(EndpointPostGroupsIDMembershipsSchema) },
          },
          description: 'Valid Response',
        },
      },
      security: [
        { explicit_flow: ['groups_read', 'groups_write'] },
        { implicit_flow: ['groups_read', 'groups_write'] },
      ],
      tags: ['groups'],
    }),
    validator(
      'param',
      type({
        ID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      }),
    ),
    validator(
      'form',
      type({
        'passphrase?': 'string',
        'user_id?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/:ID/memberships',
    describeRoute({
      description:
        "Leave a group that you are a member of and that was created by a user who exists within the current access token's bubble.",
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(EndpointDeleteGroupsIDMembershipsSchema) },
          },
          description: 'Valid Response',
        },
      },
      security: [
        { explicit_flow: ['groups_read', 'groups_write'] },
        { implicit_flow: ['groups_read', 'groups_write'] },
      ],
      tags: ['groups'],
    }),
    validator(
      'param',
      type({
        ID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/groups/:ID/memberships',
    describeRoute({
      description:
        "Promote or demote a member's privileges within a group that you created. The user must exist within the current access token's bubble and be an existing member of the group.",
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(EndpointPatchGroupsIDMembershipsSchema) },
          },
          description: 'Valid Response',
        },
      },
      security: [{ explicit_flow: ['groups_read'] }, { implicit_flow: ['groups_read'] }],
      tags: ['groups'],
    }),
    validator(
      'param',
      type({
        ID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      }),
    ),
    validator(
      'form',
      type({
        'moderator?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        user_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:ID/messages',
    describeRoute({
      description:
        "Retrieve the last {limit} messages in the group, for messages authored by users within the current access token's bubble. If a timeout is 0 or greater, the batch is sorted oldest first. Otherwise, if timeout is a negative number, the transcript is paginated and sorted newest first. Specify a timeout for long polling (which delays the server sending back results for up to n seconds or until results are available, whichever comes first), or default to 0 for immediate results. Optionally record your status as online along with sharing the latest message you've seen with other group members. Optionally specify a gt_message_id to retrieve only messages with an ID greater than that specified (such as greater than the latest message ID received in the last poll). Optionally only poll for messages authored by other members of the group, and echo messages authored by you when sending, for a perceived increase in performance. Optionally only retrieve messages that were posted from within the current access token's bubble. Optionally specify a date formatted as YYYY-MM-DD to retrieve a transcript of messages from a single day. When record_seen is set to true, the new message count for the group is reset to zero.",
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EndpointGetGroupsIDMessagesSchema) } },
          description: 'Valid Response',
        },
      },
      security: [{ explicit_flow: ['groups_read'] }, { implicit_flow: ['groups_read'] }],
      tags: ['groups'],
    }),
    validator(
      'param',
      type({
        ID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      }),
    ),
    validator(
      'query',
      type({
        'gt_message_id?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'exclude_self?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'date?': 'string',
        'bubbled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'record_seen?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'timeout?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/:ID/messages',
    describeRoute({
      description:
        "Post a message to a group that you are a member of and that was created by a user who exists within the current access token's bubble. Optionally specify whether emoticons should be parsed into smiley images. Additionally, optionally attach a single metadata key/value pair to the group message upon submission.",
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EndpointPostGroupsIDMessagesSchema) } },
          description: 'Valid Response',
        },
      },
      security: [
        { explicit_flow: ['groups_read', 'groups_write'] },
        { implicit_flow: ['groups_read', 'groups_write'] },
      ],
      tags: ['groups'],
    }),
    validator(
      'param',
      type({
        ID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      }),
    ),
    validator(
      'form',
      type({
        'metadata_0_key?': 'string',
        'metadata_0_privacy?': "'Public' | 'Private' | 'Bubbled' | 'User'",
        'metadata_0_values[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'metadata_1_key?': 'string',
        'metadata_1_privacy?': "'Public' | 'Private' | 'Bubbled' | 'User'",
        'metadata_1_values[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'metadata_2_key?': 'string',
        'metadata_2_privacy?': "'Public' | 'Private' | 'Bubbled' | 'User'",
        'metadata_2_values[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'text_emoticons?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        text_raw: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/:ID/schedules',
    describeRoute({
      description:
        "Paginated report of information about group messages contributed by conversation and date. Only groups you're a member of and group messages authored by users existing within the current access token's bubble are considered in the calculations. Optionally roll up all groups to retrieve one record per date. Optionally specify a date formatted as YYYY-MM-DD to retrieve information just from the single date, along with additional navigational information, which is useful when generating a transcript for a single day and wanting to reference the previous and next days there were messages within the group discussion(s).",
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(EndpointPostGroupsIDSchedulesSchema) },
          },
          description: 'Valid Response',
        },
      },
      security: [{ explicit_flow: ['groups_read'] }, { implicit_flow: ['groups_read'] }],
      tags: ['groups'],
    }),
    validator(
      'param',
      type({
        ID: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to(
                  'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
                ),
            ).array(),
          ).and(type('unknown[] <= 100')),
        ),
      }),
    ),
    validator(
      'form',
      type({
        'date?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'roll_up?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort?': "'asc' | 'desc'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:ID/statuses',
    describeRoute({
      description:
        "Status information about your current relationship with one or more groups you are a member of, provided the users who created the groups exist within the current access token's bubble.",
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EndpointGetGroupsIDStatusesSchema) } },
          description: 'Valid Response',
        },
      },
      security: [{ explicit_flow: ['groups_read'] }, { implicit_flow: ['groups_read'] }],
      tags: ['groups'],
    }),
    validator(
      'param',
      type({
        ID: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to(
                  'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
                ),
            ).array(),
          ).and(type('unknown[] <= 100')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
