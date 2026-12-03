import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  BlockedKeySchema,
  BoardFieldsSchema,
  BoardSchema,
  BoardBackgroundSchema,
  BoardStarsSchema,
  ChannelSchema,
  CardSchema,
  CustomEmojiSchema,
  CustomStickerSchema,
  TrelloIDSchema,
  MemberFieldsSchema,
  MemberSchema,
  NotificationSchema,
  NotificationChannelSettingsSchema,
  OrganizationFieldsSchema,
  OrganizationSchema,
  SavedSearchSchema,
  TokenSchema,
} from '../components'

export const membersHandler = new Hono()
  .get(
    '/members/:id',
    describeRoute({
      tags: [],
      summary: 'Get a Member',
      description: 'Get a member',
      operationId: 'get-members=id',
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Union([TrelloIDSchema, Schema.String]) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          actions: Schema.optionalKey(Schema.String),
          boards: Schema.optionalKey(Schema.String),
          boardBackgrounds: Schema.Literals(['all', 'custom', 'default', 'none', 'premium']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('none')),
          ),
          boardsInvited: Schema.optionalKey(
            Schema.Literals([
              'closed',
              'members',
              'open',
              'organization',
              'pinned',
              'public',
              'starred',
              'unpinned',
            ]),
          ),
          boardsInvited_fields: BoardFieldsSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('name,closed,idOrganization,pinned')),
          ),
          boardStars: Schema.String.check(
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
          cards: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
          customBoardBackgrounds: Schema.Literals(['all', 'none']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('none')),
          ),
          customEmoji: Schema.Literals(['all', 'none']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('none')),
          ),
          customStickers: Schema.Literals(['all', 'none']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('none')),
          ),
          fields: MemberFieldsSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          notifications: Schema.optionalKey(Schema.String),
          organizations: Schema.Literals(['all', 'members', 'none', 'public']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('none')),
          ),
          organization_fields: OrganizationFieldsSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
          organization_paid_account: Schema.String.check(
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
          organizationsInvited: Schema.Literals(['all', 'members', 'none', 'public']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('none')),
          ),
          organizationsInvited_fields: OrganizationFieldsSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
          paid_account: Schema.String.check(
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
          savedSearches: Schema.String.check(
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
          tokens: Schema.Literals(['all', 'none']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('none')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id',
    describeRoute({
      tags: [],
      summary: 'Update a Member',
      description: 'Update a Member',
      operationId: 'put-members-id',
      security: [{ OAuth2: ['write:member:trello'] }],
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
          fullName: Schema.optionalKey(Schema.String),
          initials: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 4, {
                expected: 'a string of at most 4 characters',
              }),
            ),
          ),
          username: Schema.optionalKey(Schema.String),
          bio: Schema.optionalKey(Schema.String),
          avatarSource: Schema.optionalKey(Schema.Literals(['gravatar', 'none', 'upload'])),
          'prefs/colorBlind': Schema.optionalKey(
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
          'prefs/locale': Schema.optionalKey(Schema.String),
          'prefs/minutesBetweenSummaries': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/:field',
    describeRoute({
      tags: [],
      summary: 'Get a field on a Member',
      description: 'Get a particular property of a member',
      operationId: 'get-members-id-field',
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, field: MemberFieldsSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/actions',
    describeRoute({
      tags: [],
      summary: "Get a Member's Actions",
      description: 'List the actions for a member',
      operationId: 'get-members-id-actions',
      security: [{ OAuth2: [] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(Schema.Union([MemberSchema]))),
              ),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ filter: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/boardBackgrounds',
    describeRoute({
      tags: [],
      summary: "Get Member's custom Board backgrounds",
      description: "Get a member's custom board backgrounds",
      operationId: 'get-members-id-boardbackgrounds',
      security: [{ OAuth2: ['read:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(Schema.Union([BoardBackgroundSchema]))),
              ),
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
          filter: Schema.Literals(['all', 'custom', 'default', 'none', 'premium']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:id/boardBackgrounds',
    describeRoute({
      tags: [],
      summary: 'Upload new boardBackground for Member',
      description: 'Upload a new boardBackground',
      operationId: 'post-members-id-boardbackgrounds-1',
      security: [{ OAuth2: ['write:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(Schema.Union([BoardBackgroundSchema]))),
              ),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ file: Schema.instanceOf(File) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/boardBackgrounds/:idBackground',
    describeRoute({
      tags: [],
      summary: 'Get a boardBackground of a Member',
      description: "Get a member's board background",
      operationId: 'get-members-id-boardbackgrounds-idbackground',
      security: [{ OAuth2: ['read:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BoardBackgroundSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: TrelloIDSchema, idBackground: TrelloIDSchema }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.Literals(['all', 'brightness', 'fullSizeUrl', 'scaled', 'tile']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id/boardBackgrounds/:idBackground',
    describeRoute({
      tags: [],
      summary: "Update a Member's custom Board background",
      description: 'Update a board background',
      operationId: 'put-members-id-boardbackgrounds-idbackground',
      security: [{ OAuth2: ['write:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BoardBackgroundSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: TrelloIDSchema, idBackground: TrelloIDSchema }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brightness: Schema.optionalKey(Schema.Literals(['dark', 'light', 'unknown'])),
          tile: Schema.optionalKey(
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
  .delete(
    '/members/:id/boardBackgrounds/:idBackground',
    describeRoute({
      tags: [],
      summary: "Delete a Member's custom Board background",
      description: 'Delete a board background',
      operationId: 'delete-members-id-boardbackgrounds-idbackground',
      security: [{ OAuth2: ['write:member:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: TrelloIDSchema, idBackground: TrelloIDSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/boardStars',
    describeRoute({
      tags: [],
      summary: "Get a Member's boardStars",
      description: "List a member's board stars",
      operationId: 'get-members-id-boardstars',
      security: [{ OAuth2: ['read:member:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:id/boardStars',
    describeRoute({
      tags: [],
      summary: 'Create Star for Board',
      description: 'Star a new board on behalf of a Member',
      operationId: 'post-members-id-boardstars',
      security: [{ OAuth2: ['write:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(BoardStarsSchema))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Union([TrelloIDSchema, Schema.String]) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: TrelloIDSchema,
          pos: Schema.Union([
            Schema.Literals(['top', 'bottom']),
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({ jsonSchemaExamples: [1293.5] }),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/boardStars/:idStar',
    describeRoute({
      tags: [],
      summary: 'Get a boardStar of Member',
      description: 'Get a specific boardStar',
      operationId: 'get-members-id-boardstars-idstar',
      security: [{ OAuth2: ['read:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BoardStarsSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idStar: TrelloIDSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id/boardStars/:idStar',
    describeRoute({
      tags: [],
      summary: 'Update the position of a boardStar of Member',
      description: 'Update the position of a starred board',
      operationId: 'put-members-id-boardstars-idstar',
      security: [{ OAuth2: ['write:member:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idStar: TrelloIDSchema })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pos: Schema.optionalKey(
            Schema.Union([
              Schema.Literals(['top', 'bottom']),
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                )
                .annotate({ jsonSchemaExamples: [1293.5] }),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:id/boardStars/:idStar',
    describeRoute({
      tags: [],
      summary: 'Delete Star for Board',
      description: 'Unstar a board',
      operationId: 'delete-members-id-boardstars-idstar',
      security: [{ OAuth2: ['write:member:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idStar: TrelloIDSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/boards',
    describeRoute({
      tags: [],
      summary: 'Get Boards that Member belongs to',
      description: 'Lists the boards that the user is a member of.',
      operationId: 'get-members-id-boards',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(BoardSchema))),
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
          filter: Schema.Literals([
            'all',
            'closed',
            'members',
            'open',
            'organization',
            'public',
            'starred',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          fields: BoardFieldsSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          lists: Schema.Literals(['all', 'closed', 'none', 'open']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('none')),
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
            Schema.withDecodingDefaultType(Effect.succeed('name,displayName')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/boardsInvited',
    describeRoute({
      tags: [],
      summary: 'Get Boards the Member has been invited to',
      description: 'Get the boards the member has been invited to',
      operationId: 'get-members-id-boardsinvited',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(BoardSchema))),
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
    '/members/:id/cards',
    describeRoute({
      tags: [],
      summary: 'Get Cards the Member is on',
      description: 'Gets the cards a member is on',
      operationId: 'get-members-id-cards',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(CardSchema))),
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
          filter: Schema.Literals([
            'all',
            'closed',
            'complete',
            'incomplete',
            'none',
            'open',
            'visible',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('visible'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/customBoardBackgrounds',
    describeRoute({
      tags: [],
      summary: "Get a Member's custom Board Backgrounds",
      description: "Get a member's custom board backgrounds",
      operationId: 'get-members-id-customboardbackgrounds',
      security: [{ OAuth2: ['read:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(BoardBackgroundSchema))),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:id/customBoardBackgrounds',
    describeRoute({
      tags: [],
      summary: 'Create a new custom Board Background',
      description: 'Upload a new custom board background',
      operationId: 'membersidcustomboardbackgrounds-1',
      security: [{ OAuth2: [] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BoardBackgroundSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ file: Schema.instanceOf(File) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/customBoardBackgrounds/:idBackground',
    describeRoute({
      tags: [],
      summary: 'Get custom Board Background of Member',
      description: 'Get a specific custom board background',
      operationId: 'get-members-id-customboardbackgrounds-idbackground',
      security: [{ OAuth2: [] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BoardBackgroundSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([TrelloIDSchema, Schema.String]),
          idBackground: TrelloIDSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id/customBoardBackgrounds/:idBackground',
    describeRoute({
      tags: [],
      summary: 'Update custom Board Background of Member',
      description: 'Update a specific custom board background',
      operationId: 'put-members-id-customboardbackgrounds-idbackground',
      security: [{ OAuth2: [] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BoardBackgroundSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([TrelloIDSchema, Schema.String]),
          idBackground: TrelloIDSchema,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brightness: Schema.optionalKey(Schema.Literals(['dark', 'light', 'unknown'])),
          tile: Schema.optionalKey(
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
  .delete(
    '/members/:id/customBoardBackgrounds/:idBackground',
    describeRoute({
      tags: [],
      summary: 'Delete custom Board Background of Member',
      description: 'Delete a specific custom board background',
      operationId: 'delete-members-id-customboardbackgrounds-idbackground',
      security: [{ OAuth2: [] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([TrelloIDSchema, Schema.String]),
          idBackground: TrelloIDSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/customEmoji',
    describeRoute({
      tags: [],
      summary: "Get a Member's customEmojis",
      description: "Get a Member's uploaded custom Emojis",
      operationId: 'get-members-id-customemoji',
      security: [{ OAuth2: ['read:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(CustomEmojiSchema))),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:id/customEmoji',
    describeRoute({
      tags: [],
      summary: 'Create custom Emoji for Member',
      description: 'Create a new custom Emoji',
      operationId: 'post-members-id-customemoji',
      security: [{ OAuth2: ['write:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CustomEmojiSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.instanceOf(File),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/customEmoji/:idEmoji',
    describeRoute({
      tags: [],
      summary: "Get a Member's custom Emoji",
      description: "Get a Member's custom Emoji",
      operationId: 'membersidcustomemojiidemoji',
      security: [{ OAuth2: ['read:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CustomEmojiSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idEmoji: TrelloIDSchema })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.Literals(['name', 'url', 'all']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/customStickers',
    describeRoute({
      tags: [],
      summary: "Get Member's custom Stickers",
      description: "Get a Member's uploaded stickers",
      operationId: 'get-members-id-customstickers',
      security: [{ OAuth2: ['read:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(CustomStickerSchema))),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:id/customStickers',
    describeRoute({
      tags: [],
      summary: 'Create custom Sticker for Member',
      description: 'Upload a new custom sticker',
      operationId: 'post-members-id-customstickers',
      security: [{ OAuth2: ['write:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomStickerSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ file: Schema.instanceOf(File) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/customStickers/:idSticker',
    describeRoute({
      tags: [],
      summary: "Get a Member's custom Sticker",
      description: "Get a Member's custom Sticker",
      operationId: 'get-members-id-customstickers-idsticker',
      security: [{ OAuth2: ['read:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomStickerSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idSticker: TrelloIDSchema })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.Literals(['scaled', 'url', 'all']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:id/customStickers/:idSticker',
    describeRoute({
      tags: [],
      summary: "Delete a Member's custom Sticker",
      description: "Delete a Member's custom Sticker",
      operationId: 'delete-members-id-customstickers-idsticker',
      security: [{ OAuth2: ['write:member:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idSticker: TrelloIDSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/notifications',
    describeRoute({
      tags: [],
      summary: "Get Member's Notifications",
      description: "Get a member's notifications",
      operationId: 'get-members-id-notifications',
      security: [{ OAuth2: ['read:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(NotificationSchema))),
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
          filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          read_filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          before: Schema.optionalKey(Schema.String),
          since: Schema.optionalKey(Schema.String),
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
          memberCreator_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('avatarHash,fullName,initials,username')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/organizations',
    describeRoute({
      tags: [],
      summary: "Get Member's Organizations",
      description: "Get a member's Workspaces",
      operationId: 'get-members-id-organizations',
      security: [{ OAuth2: ['read:organization:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(OrganizationSchema))),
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
          filter: Schema.Literals(['all', 'members', 'none', 'public']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
          fields: OrganizationFieldsSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
          paid_account: Schema.String.check(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/organizationsInvited',
    describeRoute({
      tags: [],
      summary: 'Get Organizations a Member has been invited to',
      description: "Get a member's Workspaces they have been invited to",
      operationId: 'get-members-id-organizationsinvited',
      security: [{ OAuth2: ['read:organization:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(OrganizationSchema))),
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
  .get(
    '/members/:id/savedSearches',
    describeRoute({
      tags: [],
      summary: "Get Member's saved searched",
      description: 'List the saved searches of a Member',
      operationId: 'get-members-id-savedsearches',
      security: [{ OAuth2: ['read:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SavedSearchSchema))),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:id/savedSearches',
    describeRoute({
      tags: [],
      summary: 'Create saved Search for Member',
      description: 'Create a saved search',
      operationId: 'post-members-id-savedsearches',
      security: [{ OAuth2: ['write:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SavedSearchSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          query: Schema.String,
          pos: Schema.Union([
            Schema.Literals(['top', 'bottom']),
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({ jsonSchemaExamples: [1293.5] }),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/savedSearches/:idSearch',
    describeRoute({
      tags: [],
      summary: 'Get a saved search',
      description: 'Get a saved search',
      operationId: 'get-members-id-savedsearches-idsearch',
      security: [{ OAuth2: ['read:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SavedSearchSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, idSearch: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id/savedSearches/:idSearch',
    describeRoute({
      tags: [],
      summary: 'Update a saved search',
      description: 'Update a saved search',
      operationId: 'put-members-id-savedsearches-idsearch',
      security: [{ OAuth2: ['write:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SavedSearchSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, idSearch: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          query: Schema.optionalKey(Schema.String),
          pos: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:id/savedSearches/:idSearch',
    describeRoute({
      tags: [],
      summary: 'Delete a saved search',
      description: 'Delete a saved search',
      operationId: 'delete-members-id-savedsearches-idsearch',
      security: [{ OAuth2: ['write:member:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, idSearch: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/tokens',
    describeRoute({
      tags: [],
      summary: "Get Member's Tokens",
      description: 'List a members app tokens',
      operationId: 'get-members-id-tokens',
      security: [{ OAuth2: ['read:member:trello', 'write:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TokenSchema))),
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
          webhooks: Schema.String.check(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:id/avatar',
    describeRoute({
      tags: [],
      summary: 'Create Avatar for Member',
      description: 'Create a new avatar for a member',
      operationId: 'membersidavatar',
      security: [{ OAuth2: ['write:member:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ file: Schema.instanceOf(File) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:id/oneTimeMessagesDismissed',
    describeRoute({
      tags: [],
      summary: 'Dismiss a message for Member',
      description: 'Dismiss a message',
      operationId: 'post-members-id-onetimemessagesdismissed',
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ value: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/notificationChannelSettings',
    describeRoute({
      tags: [],
      summary: "Get a Member's notification channel settings",
      description: "Get a member's notification channel settings",
      operationId: 'get-members-id-notificationChannelSettings',
      security: [{ OAuth2: ['read:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(NotificationChannelSettingsSchema)),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Union([TrelloIDSchema, Schema.String]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id/notificationChannelSettings',
    describeRoute({
      tags: [],
      summary: 'Update blocked notification keys of Member on a channel',
      description: 'Update blocked notification keys of Member on a specific channel',
      operationId: 'put-members-id-notificationChannelSettings',
      security: [{ OAuth2: ['write:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotificationChannelSettingsSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Union([TrelloIDSchema, Schema.String]) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel: ChannelSchema,
          blockedKeys: Schema.Union([BlockedKeySchema, Schema.Array(BlockedKeySchema)]).annotate({
            description: 'Blocked key or array of blocked keys.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/notificationChannelSettings/:channel',
    describeRoute({
      tags: [],
      summary: 'Get blocked notification keys of Member on this channel',
      description: 'Get blocked notification keys of Member on a specific channel',
      operationId: 'get-members-id-notificationChannelSettings-channel',
      security: [{ OAuth2: ['read:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotificationChannelSettingsSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([TrelloIDSchema, Schema.String]),
          channel: ChannelSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id/notificationChannelSettings/:channel',
    describeRoute({
      tags: [],
      summary: 'Update blocked notification keys of Member on a channel',
      description: 'Update blocked notification keys of Member on a specific channel',
      operationId: 'put-members-id-notificationChannelSettings-channel',
      security: [{ OAuth2: ['write:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotificationChannelSettingsSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([TrelloIDSchema, Schema.String]),
          channel: ChannelSchema,
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          blockedKeys: Schema.Union([BlockedKeySchema, Schema.Array(BlockedKeySchema)]).annotate({
            description: 'Singular key or array of notification keys',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id/notificationChannelSettings/:channel/:blockedKeys',
    describeRoute({
      tags: [],
      summary: 'Update blocked notification keys of Member on a channel',
      description: 'Update blocked notification keys of Member on a specific channel',
      operationId: 'put-members-id-notificationChannelSettings-channel-blockedKeys',
      security: [{ OAuth2: ['write:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotificationChannelSettingsSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([TrelloIDSchema, Schema.String]),
          channel: ChannelSchema,
          blockedKeys: BlockedKeySchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
