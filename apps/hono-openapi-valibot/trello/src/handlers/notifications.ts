import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  BoardFieldsSchema,
  BoardSchema,
  CardSchema,
  CardFieldsSchema,
  TrelloIDSchema,
  ListFieldsSchema,
  TrelloListSchema,
  MemberFieldsSchema,
  MemberSchema,
  NotificationFieldsSchema,
  NotificationSchema,
  OrganizationFieldsSchema,
  OrganizationSchema,
} from '../components'

export const notificationsHandler = new Hono()
  .get(
    '/notifications/:id',
    describeRoute({
      tags: [],
      summary: 'Get a Notification',
      description: '',
      operationId: 'get-notifications-id',
      security: [{ OAuth2: [] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(v.union([NotificationSchema])) } },
        },
      },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
    validator(
      'query',
      v.object({
        board: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        board_fields: v.optional(BoardFieldsSchema, 'name'),
        card: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        card_fields: v.optional(CardFieldsSchema, 'name'),
        display: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        entities: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        fields: v.optional(NotificationFieldsSchema, 'all'),
        list: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        member: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        member_fields: v.optional(MemberFieldsSchema, 'avatarHash,fullName,initials,username'),
        memberCreator: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        memberCreator_fields: v.optional(
          MemberFieldsSchema,
          'avatarHash,fullName,initials,username',
        ),
        organization: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        organization_fields: v.optional(OrganizationFieldsSchema, 'displayName'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/notifications/:id',
    describeRoute({
      tags: [],
      summary: "Update a Notification's read status",
      description: 'Update the read status of a notification',
      operationId: 'put-notifications-id',
      security: [{ OAuth2: ['write:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(v.union([NotificationSchema])) } },
        },
      },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
    validator(
      'query',
      v.partial(
        v.object({
          unread: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:id/:field',
    describeRoute({
      tags: [],
      summary: 'Get a field of a Notification',
      description: 'Get a specific property of a notification',
      operationId: 'get-notifications-id-field',
      security: [{ OAuth2: [] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(v.union([NotificationSchema])) } },
        },
      },
    }),
    validator('param', v.object({ id: TrelloIDSchema, field: NotificationFieldsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notifications/all/read',
    describeRoute({
      tags: [],
      summary: 'Mark all Notifications as read',
      description: 'Mark all notifications as read',
      operationId: 'post-notifications-all-read',
      security: [{ OAuth2: ['write:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(v.union([NotificationSchema])) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        read: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TrelloIDSchema),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/notifications/:id/unread',
    describeRoute({
      tags: [],
      summary: "Update Notification's read status",
      description: "Update Notification's read status",
      operationId: 'put-notifications-id-unread',
      security: [{ OAuth2: ['write:member:trello'] }],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(v.union([NotificationSchema])) } },
        },
      },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
    validator('query', v.partial(v.object({ value: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:id/board',
    describeRoute({
      tags: [],
      summary: 'Get the Board a Notification is on',
      description: 'Get the board a notification is associated with',
      operationId: 'get-notifications-id-board',
      security: [{ OAuth2: [] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(v.union([BoardSchema])) } },
        },
      },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
    validator('query', v.object({ fields: v.optional(BoardFieldsSchema, 'all') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:id/card',
    describeRoute({
      tags: [],
      summary: 'Get the Card a Notification is on',
      description: 'Get the card a notification is associated with',
      operationId: 'get-notifications-id-card',
      security: [{ OAuth2: [] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(v.union([CardSchema])) } },
        },
      },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
    validator('query', v.object({ fields: v.optional(CardFieldsSchema, 'all') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:id/list',
    describeRoute({
      tags: [],
      summary: 'Get the List a Notification is on',
      description: 'Get the list a notification is associated with',
      operationId: 'get-notifications-id-list',
      security: [{ OAuth2: [] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(v.union([TrelloListSchema])) } },
        },
      },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
    validator('query', v.object({ fields: v.optional(ListFieldsSchema, 'all') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:id/member',
    describeRoute({
      tags: [],
      summary: 'Get the Member a Notification is about (not the creator)',
      description: 'Get the member (not the creator) a notification is about',
      operationId: 'notificationsidmember',
      security: [{ OAuth2: [] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(v.union([MemberSchema])) } },
        },
      },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
    validator('query', v.object({ fields: v.optional(MemberFieldsSchema, 'all') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:id/memberCreator',
    describeRoute({
      tags: [],
      summary: 'Get the Member who created the Notification',
      description: 'Get the member who created the notification',
      operationId: 'get-notifications-id-membercreator',
      security: [{ OAuth2: [] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(v.union([MemberSchema])) } },
        },
      },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
    validator('query', v.object({ fields: v.optional(MemberFieldsSchema, 'all') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:id/organization',
    describeRoute({
      tags: [],
      summary: "Get a Notification's associated Organization",
      description: 'Get the organization a notification is associated with',
      operationId: 'get-notifications-id-organization',
      security: [{ OAuth2: [] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(v.union([OrganizationSchema])) } },
        },
      },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
    validator('query', v.object({ fields: v.optional(OrganizationFieldsSchema, 'all') })),
    (c) => { throw new Error('Not implemented') },
  )
