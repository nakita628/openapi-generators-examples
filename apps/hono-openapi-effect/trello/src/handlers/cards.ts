import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ActionSchema,
  AttachmentFieldsSchema,
  AttachmentSchema,
  CheckItemSchema,
  CardSchema,
  CardFieldsSchema,
  CustomFieldItemsSchema,
  TrelloIDSchema,
} from '../components'

export const cardsHandler = new Hono()
  .post(
    '/cards',
    describeRoute({
      tags: [],
      summary: 'Create a new Card',
      description:
        'Create a new card. Query parameters may also be replaced with a JSON request body instead.',
      operationId: 'post-cards',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CardSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          desc: Schema.optionalKey(Schema.String),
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
                  Schema.isGreaterThanOrEqualTo(0),
                ),
            ]),
          ),
          due: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          start: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
          ),
          dueComplete: Schema.optionalKey(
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
          idList: TrelloIDSchema,
          idMembers: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Union([TrelloIDSchema]))),
            ),
          ),
          idLabels: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Union([TrelloIDSchema]))),
            ),
          ),
          urlSource: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          fileSource: Schema.optionalKey(Schema.instanceOf(File)),
          mimeType: Schema.optionalKey(Schema.String),
          idCardSource: Schema.optionalKey(TrelloIDSchema),
          keepFromSource: Schema.Literals([
            'all',
            'attachments',
            'checklists',
            'comments',
            'customFields',
            'due',
            'start',
            'labels',
            'members',
            'start',
            'stickers',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          address: Schema.optionalKey(Schema.String),
          locationName: Schema.optionalKey(Schema.String),
          coordinates: Schema.optionalKey(Schema.String),
          cardRole: Schema.optionalKey(
            Schema.NullOr(Schema.Literals(['separator', 'board', 'mirror', 'link'])),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id',
    describeRoute({
      tags: [],
      summary: 'Get a Card',
      description: 'Get a card by its ID',
      operationId: 'get-cards-id',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CardSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.String),
          actions: Schema.optionalKey(Schema.String),
          attachments: Schema.Union([
            Schema.Literal('cover'),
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
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          attachment_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
          members: Schema.String.check(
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
          member_fields: Schema.optionalKey(Schema.String),
          membersVoted: Schema.String.check(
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
          memberVoted_fields: Schema.optionalKey(Schema.String),
          checkItemStates: Schema.String.check(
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
          checklists: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
          checklist_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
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
          board_fields: Schema.optionalKey(Schema.String),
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
          pluginData: Schema.String.check(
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
          stickers: Schema.String.check(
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
          sticker_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          customFieldItems: Schema.String.check(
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
  .put(
    '/cards/:id',
    describeRoute({
      tags: [],
      summary: 'Update a Card',
      description:
        'Update a card. Query parameters may also be replaced with a JSON request body instead.',
      operationId: 'put-cards-id',
      security: [{ OAuth2: ['read:board:trello', 'write:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CardSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          desc: Schema.optionalKey(Schema.String),
          closed: Schema.optionalKey(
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
          idMembers: Schema.optionalKey(TrelloIDSchema),
          idAttachmentCover: Schema.optionalKey(TrelloIDSchema),
          idList: Schema.optionalKey(TrelloIDSchema),
          idLabels: Schema.optionalKey(TrelloIDSchema),
          idBoard: Schema.optionalKey(TrelloIDSchema),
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
                ),
            ]),
          ),
          due: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
          ),
          start: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
          ),
          dueComplete: Schema.optionalKey(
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
          subscribed: Schema.optionalKey(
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
          address: Schema.optionalKey(Schema.String),
          locationName: Schema.optionalKey(Schema.String),
          coordinates: Schema.optionalKey(Schema.String),
          cover: Schema.optionalKey(
            Schema.Struct({
              value: Schema.optionalKey(
                Schema.Struct({
                  color: Schema.optionalKey(
                    Schema.Literals([
                      'pink',
                      'yellow',
                      'lime',
                      'blue',
                      'black',
                      'orange',
                      'red',
                      'purple',
                      'sky',
                      'green',
                    ]).annotate({
                      description:
                        'One of: `pink, yellow, lime, blue, black, orange, red, purple, sky, green`',
                      jsonSchemaExamples: ['pink'],
                    }),
                  ),
                  brightness: Schema.optionalKey(
                    Schema.Literals(['dark', 'light']).annotate({
                      description:
                        'Determines whether the text on the cover should be dark or light. Setting it to `light` will make the text on the card cover dark. And vice versa, setting it to dark will make the text on the card cover light',
                    }),
                  ),
                  url: Schema.optionalKey(
                    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate(
                      {
                        description:
                          'Used if making an image the cover. Only Unsplash URLs (https://images.unsplash.com/) work.',
                      },
                    ),
                  ),
                }).annotate({
                  description:
                    "An object containing information regarding the card's cover \n `brightness` can be sent alongside any of the other parameters, but all of the other parameters are mutually exclusive; you can not have the cover be a color and an `idAttachment` at the same time.",
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:id',
    describeRoute({
      tags: [],
      summary: 'Delete a Card',
      description: 'Delete a Card',
      operationId: 'delete-cards-id',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/:field',
    describeRoute({
      tags: [],
      summary: 'Get a field on a Card',
      description: 'Get a specific property of a card',
      operationId: 'get-cards-id-field',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CardSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, field: CardFieldsSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/actions',
    describeRoute({
      tags: [],
      summary: 'Get Actions on a Card',
      description:
        'List the Actions on a Card. See [Nested Resources](/cloud/trello/guides/rest-api/nested-resources/) for more information.',
      operationId: 'get-cards-id-actions',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ActionSchema))),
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
          filter: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('commentCard, updateCard:idList')),
          ),
          page: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isLessThanOrEqualTo(19))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/attachments',
    describeRoute({
      tags: [],
      summary: 'Get Attachments on a Card',
      description: 'List the attachments on a card',
      operationId: 'get-cards-id-attachments',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(Schema.Union([AttachmentSchema]))),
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
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('false'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:id/attachments',
    describeRoute({
      tags: [],
      summary: 'Create Attachment On Card',
      description:
        'Create an Attachment to a Card. See https://glitch.com/~trello-attachments-api for code examples. You may need to remix the project in order to view it.',
      operationId: 'post-cards-id-attachments',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(Schema.Union([AttachmentSchema]))),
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
          name: Schema.optionalKey(Schema.String),
          file: Schema.optionalKey(Schema.instanceOf(File)),
          mimeType: Schema.optionalKey(Schema.String),
          url: Schema.optionalKey(Schema.String),
          setCover: Schema.String.check(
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
    '/cards/:id/attachments/:idAttachment',
    describeRoute({
      tags: [],
      summary: 'Get an Attachment on a Card',
      description: 'Get a specific Attachment on a Card.',
      operationId: 'get-cards-id-attachments-idattachment',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(Schema.Union([AttachmentSchema]))),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: TrelloIDSchema, idAttachment: TrelloIDSchema }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.Union([AttachmentFieldsSchema]))),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['all']))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:id/attachments/:idAttachment',
    describeRoute({
      tags: [],
      summary: 'Delete an Attachment on a Card',
      description: 'Delete an Attachment',
      operationId: 'deleted-cards-id-attachments-idattachment',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: TrelloIDSchema, idAttachment: TrelloIDSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/board',
    describeRoute({
      tags: [],
      summary: 'Get the Board the Card is on',
      description: 'Get the board a card is on',
      operationId: 'get-cards-id-board',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/checkItemStates',
    describeRoute({
      tags: [],
      summary: 'Get checkItems on a Card',
      description: 'Get the completed checklist items on a card',
      operationId: 'get-cards-id-checkitemstates',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/checklists',
    describeRoute({
      tags: [],
      summary: 'Get Checklists on a Card',
      description: 'Get the checklists on a card',
      operationId: 'get-cards-id-checklists',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          checkItems: Schema.Literals(['all', 'none']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
          checkItem_fields: Schema.optionalKey(
            Schema.Literals([
              'name',
              'nameData',
              'pos',
              'state',
              'type',
              'due',
              'dueReminder',
              'idMember',
            ]),
          ),
          filter: Schema.Literals(['all', 'none']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
          fields: Schema.Literals(['all', 'name', 'nameData', 'pos', 'state', 'type']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:id/checklists',
    describeRoute({
      tags: [],
      summary: 'Create Checklist on a Card',
      description: 'Create a new checklist on a card',
      operationId: 'post-cards-id-checklists',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          idChecklistSource: Schema.optionalKey(TrelloIDSchema),
          pos: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/checkItem/:idCheckItem',
    describeRoute({
      tags: [],
      summary: 'Get checkItem on a Card',
      description: 'Get a specific checkItem on a card',
      operationId: 'get-cards-id-checkitem-idcheckitem',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('name,nameData,pos,state,due,dueReminder,idMember'),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:id/checkItem/:idCheckItem',
    describeRoute({
      tags: [],
      summary: 'Update a checkItem on a Card',
      description: 'Update an item in a checklist on a card.',
      operationId: 'put-cards-id-checkitem-idcheckitem',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.Literals(['complete', 'incomplete'])),
          idChecklist: Schema.optionalKey(TrelloIDSchema),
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
          due: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          dueReminder: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  ),
                ),
              ),
            ),
          ),
          idMember: Schema.optionalKey(TrelloIDSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:id/checkItem/:idCheckItem',
    describeRoute({
      tags: [],
      summary: 'Delete checkItem on a Card',
      description: 'Delete a checklist item',
      operationId: 'delete-cards-id-checkitem-idcheckitem',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/list',
    describeRoute({
      tags: [],
      summary: 'Get the List of a Card',
      description: 'Get the list a card is in',
      operationId: 'get-cards-id-list',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/members',
    describeRoute({
      tags: [],
      summary: 'Get the Members of a Card',
      description: 'Get the members on a card',
      operationId: 'get-cards-id-members',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('avatarHash,fullName,initials,username')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/membersVoted',
    describeRoute({
      tags: [],
      summary: 'Get Members who have voted on a Card',
      description: 'Get the members who have voted on a card',
      operationId: 'get-cards-id-membersvoted',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('avatarHash,fullName,initials,username')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:id/membersVoted',
    describeRoute({
      tags: [],
      summary: 'Add Member vote to Card',
      description: 'Vote on the card for a given member.',
      operationId: 'cardsidmembersvoted-1',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ value: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/pluginData',
    describeRoute({
      tags: [],
      summary: 'Get pluginData on a Card',
      description: 'Get any shared pluginData on a card.',
      operationId: 'get-cards-id-plugindata',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/stickers',
    describeRoute({
      tags: [],
      summary: 'Get Stickers on a Card',
      description: 'Get the stickers on a card',
      operationId: 'get-cards-id-stickers',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:id/stickers',
    describeRoute({
      tags: [],
      summary: 'Add a Sticker to a Card',
      description: 'Add a sticker to a card',
      operationId: 'post-cards-id-stickers',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          image: Schema.String,
          top: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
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
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
              Schema.isGreaterThanOrEqualTo(-60),
              Schema.isLessThanOrEqualTo(100),
            ),
          left: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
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
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
              Schema.isGreaterThanOrEqualTo(-60),
              Schema.isLessThanOrEqualTo(100),
            ),
          zIndex: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          rotate: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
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
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(360),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/stickers/:idSticker',
    describeRoute({
      tags: [],
      summary: 'Get a Sticker on a Card',
      description: 'Get a specific sticker on a card',
      operationId: 'get-cards-id-stickers-idsticker',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idSticker: TrelloIDSchema })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:id/stickers/:idSticker',
    describeRoute({
      tags: [],
      summary: 'Update a Sticker on a Card',
      description: 'Update a sticker on a card',
      operationId: 'put-cards-id-stickers-idsticker',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idSticker: TrelloIDSchema })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          top: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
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
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
              Schema.isGreaterThanOrEqualTo(-60),
              Schema.isLessThanOrEqualTo(100),
            ),
          left: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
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
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
              Schema.isGreaterThanOrEqualTo(-60),
              Schema.isLessThanOrEqualTo(100),
            ),
          zIndex: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          rotate: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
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
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(360),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:id/stickers/:idSticker',
    describeRoute({
      tags: [],
      summary: 'Delete a Sticker on a Card',
      description: 'Remove a sticker from the card',
      operationId: 'delete-cards-id-stickers-idsticker',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idSticker: TrelloIDSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:id/actions/:idAction/comments',
    describeRoute({
      tags: [],
      summary: 'Update Comment Action on a Card',
      description: 'Update an existing comment',
      operationId: 'put-cards-id-actions-idaction-comments',
      security: [{ OAuth2: ['read:board:trello', 'write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idAction: TrelloIDSchema })),
    ),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ text: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:id/actions/:idAction/comments',
    describeRoute({
      tags: [],
      summary: 'Delete a comment on a Card',
      description: 'Delete a comment',
      operationId: 'delete-cards-id-actions-id-comments',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idAction: TrelloIDSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/customField/:idCustomField/item',
    describeRoute({
      tags: [],
      summary: 'Update Custom Field item on Card',
      description:
        'Setting, updating, and removing the value for a Custom Field on a card. For more details on updating custom fields check out the [Getting Started With Custom Fields](/cloud/trello/guides/rest-api/getting-started-with-custom-fields/)',
      operationId: 'put-cards-idcard-customfield-idcustomfield-item',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ idCard: TrelloIDSchema, idCustomField: TrelloIDSchema }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            value: Schema.optionalKey(
              Schema.Struct({
                text: Schema.optionalKey(Schema.String),
                checked: Schema.optionalKey(Schema.Boolean),
                date: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ jsonSchemaExamples: ['2018-03-13T16:00:00.000Z'] }),
                ),
                number: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['2154'] }),
                ),
              }).annotate({
                description:
                  "An object containing the key and value to set for the card's Custom Field value. The key used to set the value should match the type of Custom Field defined.",
              }),
            ),
          }),
          Schema.Struct({
            idValue: Schema.optionalKey(
              TrelloIDSchema.annotate({
                description: 'The ID of the option for the list type Custom Field',
              }),
            ),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/customFields',
    describeRoute({
      tags: [],
      summary: 'Update Multiple Custom Field items on Card',
      description:
        'Setting, updating, and removing the values for multiple Custom Fields on a card. For more details on updating custom fields check out the [Getting Started With Custom Fields](/cloud/trello/guides/rest-api/getting-started-with-custom-fields/)',
      operationId: 'put-cards-idcard-customfields',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customFieldItems: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                idCustomField: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description: 'The ID of the Custom Field',
                    jsonSchemaExamples: ['5abbe4b7ddc1b351ef961414'],
                  }),
                ),
                value: Schema.optionalKey(
                  Schema.Struct({
                    text: Schema.optionalKey(Schema.String),
                    checked: Schema.optionalKey(Schema.Boolean),
                    date: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ jsonSchemaExamples: ['2018-03-13T16:00:00.000Z'] }),
                    ),
                    number: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['2154'] }),
                    ),
                  }).annotate({
                    description:
                      "An object containing the key and value to set for the card's Custom Field value. The key used to set the value should match the type of Custom Field defined. This is optional if Custom Field is list type.",
                  }),
                ),
                idValue: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description:
                      'The ID of the option for the list type Custom Field. This is optional if Custom Field is not list type.',
                    jsonSchemaExamples: ['5abbe4b7ddc1b351ef961414'],
                  }),
                ),
              }),
            ).annotate({
              description:
                'An array of objects containing the custom field ID, key and value, and ID of list type option.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/customFieldItems',
    describeRoute({
      tags: [],
      summary: 'Get Custom Field Items for a Card',
      description: 'Get the custom field items for a card.',
      operationId: 'get-cards-id-customfielditems',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(CustomFieldItemsSchema))),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:id/actions/comments',
    describeRoute({
      tags: [],
      summary: 'Add a new comment to a Card',
      description: 'Add a new comment to a card',
      operationId: 'post-cards-id-actions-comments',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ActionSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ text: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:id/idLabels',
    describeRoute({
      tags: [],
      summary: 'Add a Label to a Card',
      description: 'Add a label to a card',
      operationId: 'post-cards-id-idlabels',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ value: Schema.optionalKey(TrelloIDSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:id/idMembers',
    describeRoute({
      tags: [],
      summary: 'Add a Member to a Card',
      description: 'Add a member to a card',
      operationId: 'post-cards-id-idmembers',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ value: Schema.optionalKey(TrelloIDSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:id/labels',
    describeRoute({
      tags: [],
      summary: 'Create a new Label on a Card',
      description: 'Create a new label for the board and add it to the given card.',
      operationId: 'post-cards-id-labels',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ color: Schema.String, name: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:id/markAssociatedNotificationsRead',
    describeRoute({
      tags: [],
      summary: "Mark a Card's Notifications as read",
      description: 'Mark notifications about this card as read',
      operationId: 'post-cards-id-markassociatednotificationsread',
      security: [{ OAuth2: ['read:board:trello', 'write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:id/idLabels/:idLabel',
    describeRoute({
      tags: [],
      summary: 'Remove a Label from a Card',
      description: 'Remove a label from a card',
      operationId: 'delete-cards-id-idlabels-idlabel',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idLabel: TrelloIDSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:id/idMembers/:idMember',
    describeRoute({
      tags: [],
      summary: 'Remove a Member from a Card',
      description: 'Remove a member from a card',
      operationId: 'delete-id-idmembers-idmember',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:id/membersVoted/:idMember',
    describeRoute({
      tags: [],
      summary: "Remove a Member's Vote on a Card",
      description: "Remove a member's vote from a card",
      operationId: 'delete-cards-id-membersvoted-idmember',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/checklist/:idChecklist/checkItem/:idCheckItem',
    describeRoute({
      tags: [],
      summary: 'Update Checkitem on Checklist on Card',
      description: 'Update an item in a checklist on a card.',
      operationId: 'put-cards-idcard-checklist-idchecklist-checkitem-idcheckitem',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CheckItemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: TrelloIDSchema,
          idCheckItem: TrelloIDSchema,
          idChecklist: TrelloIDSchema,
        }),
      ),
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
    '/cards/:id/checklists/:idChecklist',
    describeRoute({
      tags: [],
      summary: 'Delete a Checklist on a Card',
      description: 'Delete a checklist from a card',
      operationId: 'delete-cards-id-checklists-idchecklist',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idChecklist: TrelloIDSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
