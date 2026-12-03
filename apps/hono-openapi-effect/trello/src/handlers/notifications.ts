import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Union([NotificationSchema]))),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          board: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          board_fields: BoardFieldsSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('name')),
          ),
          card: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          card_fields: CardFieldsSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('name')),
          ),
          display: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          entities: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          fields: NotificationFieldsSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
          list: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          member: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          member_fields: MemberFieldsSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('avatarHash,fullName,initials,username')),
          ),
          memberCreator: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          memberCreator_fields: MemberFieldsSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('avatarHash,fullName,initials,username')),
          ),
          organization: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          organization_fields: OrganizationFieldsSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('displayName')),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Union([NotificationSchema]))),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          unread: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Union([NotificationSchema]))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: TrelloIDSchema, field: NotificationFieldsSchema }),
      ),
    ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Union([NotificationSchema]))),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          read: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          ids: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(TrelloIDSchema)),
            ),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Union([NotificationSchema]))),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ value: Schema.optionalKey(Schema.String) })),
    ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Union([BoardSchema]))),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: BoardFieldsSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
        }),
      ),
    ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Union([CardSchema]))),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: CardFieldsSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
        }),
      ),
    ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Union([TrelloListSchema]))),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: ListFieldsSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
        }),
      ),
    ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Union([MemberSchema]))),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: MemberFieldsSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
        }),
      ),
    ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Union([MemberSchema]))),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: MemberFieldsSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
        }),
      ),
    ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Union([OrganizationSchema]))),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: OrganizationFieldsSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
