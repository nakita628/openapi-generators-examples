import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(z.xor([NotificationSchema])) } },
        },
      },
    }),
    validator('param', z.object({ id: TrelloIDSchema })),
    validator(
      'query',
      z.object({
        board: z.stringbool().default(false).exactOptional(),
        board_fields: BoardFieldsSchema.default('name').exactOptional(),
        card: z.stringbool().default(false).exactOptional(),
        card_fields: CardFieldsSchema.default('name').exactOptional(),
        display: z.stringbool().default(false).exactOptional(),
        entities: z.stringbool().default(false).exactOptional(),
        fields: NotificationFieldsSchema.default('all').exactOptional(),
        list: z.stringbool().default(false).exactOptional(),
        member: z.stringbool().default(true).exactOptional(),
        member_fields: MemberFieldsSchema.default(
          'avatarHash,fullName,initials,username',
        ).exactOptional(),
        memberCreator: z.stringbool().default(true).exactOptional(),
        memberCreator_fields: MemberFieldsSchema.default(
          'avatarHash,fullName,initials,username',
        ).exactOptional(),
        organization: z.stringbool().default(false).exactOptional(),
        organization_fields: OrganizationFieldsSchema.default('displayName').exactOptional(),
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
          content: { 'application/json': { schema: resolver(z.xor([NotificationSchema])) } },
        },
      },
    }),
    validator('param', z.object({ id: TrelloIDSchema })),
    validator('query', z.object({ unread: z.stringbool().exactOptional() })),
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
          content: { 'application/json': { schema: resolver(z.xor([NotificationSchema])) } },
        },
      },
    }),
    validator('param', z.object({ id: TrelloIDSchema, field: NotificationFieldsSchema })),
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
          content: { 'application/json': { schema: resolver(z.xor([NotificationSchema])) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        read: z.stringbool().default(true).exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TrelloIDSchema),
          )
          .exactOptional(),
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
          content: { 'application/json': { schema: resolver(z.xor([NotificationSchema])) } },
        },
      },
    }),
    validator('param', z.object({ id: TrelloIDSchema })),
    validator('query', z.object({ value: z.string().exactOptional() })),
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
          content: { 'application/json': { schema: resolver(z.xor([BoardSchema])) } },
        },
      },
    }),
    validator('param', z.object({ id: TrelloIDSchema })),
    validator('query', z.object({ fields: BoardFieldsSchema.default('all').exactOptional() })),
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
          content: { 'application/json': { schema: resolver(z.xor([CardSchema])) } },
        },
      },
    }),
    validator('param', z.object({ id: TrelloIDSchema })),
    validator('query', z.object({ fields: CardFieldsSchema.default('all').exactOptional() })),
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
          content: { 'application/json': { schema: resolver(z.xor([TrelloListSchema])) } },
        },
      },
    }),
    validator('param', z.object({ id: TrelloIDSchema })),
    validator('query', z.object({ fields: ListFieldsSchema.default('all').exactOptional() })),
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
          content: { 'application/json': { schema: resolver(z.xor([MemberSchema])) } },
        },
      },
    }),
    validator('param', z.object({ id: TrelloIDSchema })),
    validator('query', z.object({ fields: MemberFieldsSchema.default('all').exactOptional() })),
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
          content: { 'application/json': { schema: resolver(z.xor([MemberSchema])) } },
        },
      },
    }),
    validator('param', z.object({ id: TrelloIDSchema })),
    validator('query', z.object({ fields: MemberFieldsSchema.default('all').exactOptional() })),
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
          content: { 'application/json': { schema: resolver(z.xor([OrganizationSchema])) } },
        },
      },
    }),
    validator('param', z.object({ id: TrelloIDSchema })),
    validator(
      'query',
      z.object({ fields: OrganizationFieldsSchema.default('all').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
