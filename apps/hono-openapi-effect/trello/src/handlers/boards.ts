import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  BoardSchema,
  BoardStarsSchema,
  CustomFieldSchema,
  ExportSchema,
  TrelloIDSchema,
  ViewFilterSchema,
  LabelSchema,
  TrelloListSchema,
  MemberFieldsSchema,
  MembershipsSchema,
  PluginSchema,
  ErrorSchema,
  NotFoundResponse,
  UnauthorizedResponse,
} from '../components'

export const boardsHandler = new Hono()
  .get(
    '/boards/:id/memberships',
    describeRoute({
      tags: [],
      summary: 'Get Memberships of a Board',
      description: 'Get information about the memberships users have to the board.',
      operationId: 'get-boards-id-memberships',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MembershipsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.Literals(['admins', 'all', 'none', 'normal']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
          activity: Schema.String.check(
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
          orgMemberType: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          member_fields: MemberFieldsSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('fullname,username')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:id',
    describeRoute({
      tags: [],
      summary: 'Get a Board',
      description: 'Request a single board.',
      operationId: 'get-boards-id',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BoardSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          actions: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          boardStars: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
          cards: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
          card_pluginData: Schema.String.check(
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
          customFields: Schema.String.check(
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
          fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                'name,desc,descData,closed,idOrganization,pinned,url,shortUrl,prefs,labelNames',
              ),
            ),
          ),
          labels: Schema.optionalKey(Schema.String),
          lists: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('open'))),
          members: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
          memberships: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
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
          organization_pluginData: Schema.String.check(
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
          myPrefs: Schema.String.check(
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
          tags: Schema.String.check(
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
    '/boards/:id',
    describeRoute({
      tags: [],
      summary: 'Update a Board',
      description: 'Update an existing board by id',
      operationId: 'put-boards-id',
      security: [{ OAuth2: ['read:board:trello', 'write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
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
          subscribed: Schema.optionalKey(TrelloIDSchema),
          idOrganization: Schema.optionalKey(Schema.String),
          'prefs/permissionLevel': Schema.optionalKey(Schema.String),
          'prefs/selfJoin': Schema.optionalKey(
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
          'prefs/cardCovers': Schema.optionalKey(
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
          'prefs/hideVotes': Schema.optionalKey(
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
          'prefs/invitations': Schema.optionalKey(Schema.String),
          'prefs/voting': Schema.optionalKey(Schema.String),
          'prefs/comments': Schema.optionalKey(Schema.String),
          'prefs/background': Schema.optionalKey(Schema.String),
          'prefs/cardAging': Schema.optionalKey(Schema.String),
          'prefs/calendarFeedEnabled': Schema.optionalKey(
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
    '/boards/:id',
    describeRoute({
      tags: [],
      summary: 'Delete a Board',
      description: 'Delete a board.',
      operationId: 'delete-boards-id',
      security: [{ OAuth2: ['read:organization:trello', 'write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:id/:field',
    describeRoute({
      tags: [],
      summary: 'Get a field on a Board',
      description: 'Get a single, specific field on a board',
      operationId: 'get-boards-id-field',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, field: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:boardId/actions',
    describeRoute({
      tags: [],
      summary: 'Get Actions of a Board',
      description:
        'Get all of the actions of a Board. See [Nested Resources](/cloud/trello/guides/rest-api/nested-resources/) for more information.',
      operationId: 'get-boards-id-actions',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ boardId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(TrelloIDSchema),
              idMemberCreator: Schema.optionalKey(TrelloIDSchema),
              data: Schema.optionalKey(
                Schema.Struct({
                  text: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['Can never go wrong with bowie'],
                    }),
                  ),
                  card: Schema.optionalKey(
                    Schema.Struct({
                      id: Schema.optionalKey(TrelloIDSchema),
                      name: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['Bowie'] }),
                      ),
                      idShort: Schema.optionalKey(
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
                          .check(Schema.isInt())
                          .annotate({ jsonSchemaExamples: [7] }),
                      ),
                      shortLink: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['3CsPkqOF'] }),
                      ),
                    }),
                  ),
                  board: Schema.optionalKey(
                    Schema.Struct({
                      id: Schema.optionalKey(TrelloIDSchema),
                      name: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['Mullets'] }),
                      ),
                      shortLink: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['3CsPkqOF'] }),
                      ),
                    }),
                  ),
                  list: Schema.optionalKey(
                    Schema.Struct({
                      id: Schema.optionalKey(TrelloIDSchema),
                      name: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['Amazing'] }),
                      ),
                    }),
                  ),
                }),
              ),
              type: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['commentCard'] }),
              ),
              date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({ jsonSchemaExamples: ['2020-03-09T19:41:51.396Z'] }),
              ),
              limits: Schema.optionalKey(
                Schema.Struct({
                  reactions: Schema.optionalKey(
                    Schema.Struct({
                      perAction: Schema.optionalKey(
                        Schema.Struct({
                          status: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['ok'] }),
                          ),
                          disableAt: Schema.optionalKey(
                            Schema.String.check(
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
                              .annotate({ jsonSchemaExamples: [1000] }),
                          ),
                          warnAt: Schema.optionalKey(
                            Schema.String.check(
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
                              .annotate({ jsonSchemaExamples: [900] }),
                          ),
                        }),
                      ),
                      uniquePerAction: Schema.optionalKey(
                        Schema.Struct({
                          status: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['ok'] }),
                          ),
                          disableAt: Schema.optionalKey(
                            Schema.String.check(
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
                              .annotate({ jsonSchemaExamples: [1000] }),
                          ),
                          warnAt: Schema.optionalKey(
                            Schema.String.check(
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
                              .annotate({ jsonSchemaExamples: [900] }),
                          ),
                        }),
                      ),
                    }),
                  ),
                }),
              ),
              display: Schema.optionalKey(
                Schema.Struct({
                  translationKey: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['action_comment_on_card'] }),
                  ),
                  entities: Schema.optionalKey(
                    Schema.Struct({
                      contextOn: Schema.optionalKey(
                        Schema.Struct({
                          type: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['translatable'] }),
                          ),
                          translationKey: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['action_on'] }),
                          ),
                          hideIfContext: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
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
                          idContext: Schema.optionalKey(TrelloIDSchema),
                        }),
                      ),
                      card: Schema.optionalKey(
                        Schema.Struct({
                          type: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['card'] }),
                          ),
                          hideIfContext: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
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
                          id: Schema.optionalKey(TrelloIDSchema),
                          shortLink: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['3CsPkqOF'] }),
                          ),
                          text: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['Bowie'] }),
                          ),
                        }),
                      ),
                      comment: Schema.optionalKey(
                        Schema.Struct({
                          type: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['comment'] }),
                          ),
                          text: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['Can never go wrong with bowie'],
                            }),
                          ),
                        }),
                      ),
                      memberCreator: Schema.optionalKey(
                        Schema.Struct({
                          type: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['member'] }),
                          ),
                          id: Schema.optionalKey(TrelloIDSchema),
                          username: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['bobloblaw'] }),
                          ),
                          text: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['Bob Loblaw (World)'] }),
                          ),
                        }),
                      ),
                    }),
                  ),
                }),
              ),
              memberCreator: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    TrelloIDSchema.annotate({ jsonSchemaExamples: ['5b02e7f4e1facdc393169f9d'] }),
                  ),
                  activityBlocked: Schema.optionalKey(
                    Schema.String.check(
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
                      .annotate({ jsonSchemaExamples: [false] }),
                  ),
                  avatarHash: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['db2adf80c2e6c26b76e1f10400eb4c45'],
                    }),
                  ),
                  avatarUrl: Schema.optionalKey(
                    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate(
                      {
                        jsonSchemaExamples: [
                          'https://trello-members.s3.amazonaws.com/5b02e7f4e1facdc393169f9d/db2adf80c2e6c26b76e1f10400eb4c45',
                        ],
                      },
                    ),
                  ),
                  fullName: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Bob Loblaw (Trello)'] }),
                  ),
                  idMemberReferrer: Schema.optionalKey(
                    Schema.NullOr(TrelloIDSchema).annotate({ jsonSchemaExamples: [null] }),
                  ),
                  initials: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['BL'] }),
                  ),
                  username: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['bobloblaw'] }),
                  ),
                }),
              ),
            }),
          ),
          filter: Schema.optionalKey(Schema.String),
          format: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('list'))),
          idModels: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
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
          member_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                'activityBlocked,avatarHash,avatarUrl,fullName,idMemberReferrer,initials,nonPublic,nonPublicAvailable,username',
              ),
            ),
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
          memberCreator_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                'activityBlocked,avatarHash,avatarUrl,fullName,idMemberReferrer,initials,nonPublic,nonPublicAvailable,username',
              ),
            ),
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          reactions: Schema.optionalKey(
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
          before: Schema.optionalKey(Schema.String),
          since: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:boardId/boardStars',
    describeRoute({
      tags: [],
      summary: 'Get boardStars on a Board',
      description: '',
      operationId: 'get-boards-id-boardstars',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(Schema.Union([BoardStarsSchema]))),
              ),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ boardId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('mine'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:id/checklists',
    describeRoute({
      tags: [],
      summary: 'Get Checklists on a Board',
      description: 'Get all of the checklists on a Board.',
      operationId: 'boards-id-checklists',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:id/cards',
    describeRoute({
      tags: [],
      summary: 'Get Cards on a Board',
      description:
        'Get all of the open Cards on a Board. See [Nested Resources](/cloud/trello/guides/rest-api/nested-resources/) for more information.',
      operationId: 'get-boards-id-cards',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:id/cards/:filter',
    describeRoute({
      tags: [],
      summary: 'Get filtered Cards on a Board',
      description:
        'Get the Cards on a Board that match a given filter. See [Nested Resources](/cloud/trello/guides/rest-api/nested-resources/) for more information.',
      operationId: 'get-boards-id-cards-filter',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          filter: Schema.Literals([
            'all',
            'closed',
            'complete',
            'incomplete',
            'none',
            'open',
            'visible',
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:id/customFields',
    describeRoute({
      tags: [],
      summary: 'Get Custom Fields for Board',
      description: 'Get the Custom Field Definitions that exist on a board.',
      operationId: 'get-boards-id-customfields',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(CustomFieldSchema))),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:id/labels',
    describeRoute({
      tags: [],
      summary: 'Get Labels on a Board',
      description: 'Get all of the Labels on a Board.',
      operationId: 'get-boards-id-labels',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(LabelSchema),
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
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/:id/labels',
    describeRoute({
      tags: [],
      summary: 'Create a Label on a Board',
      description: 'Create a new Label on a Board.',
      operationId: 'post-boards-id-labels',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, color: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:id/lists',
    describeRoute({
      tags: [],
      summary: 'Get Lists on a Board',
      description: 'Get the Lists on a Board',
      operationId: 'get-boards-id-lists',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TrelloListSchema))),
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
          cards: Schema.optionalKey(ViewFilterSchema),
          card_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          filter: Schema.optionalKey(ViewFilterSchema),
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/:id/lists',
    describeRoute({
      tags: [],
      summary: 'Create a List on a Board',
      description: 'Create a new List on a Board.',
      operationId: 'post-boards-id-lists',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TrelloListSchema)) },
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
          pos: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('top'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:id/lists/:filter',
    describeRoute({
      tags: [],
      summary: 'Get filtered Lists on a Board',
      description: '',
      operationId: 'get-boards-id-lists-filter',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, filter: ViewFilterSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:id/members',
    describeRoute({
      tags: [],
      summary: 'Get the Members of a Board',
      description: 'Get the Members for a board',
      operationId: 'get-boards-id-members',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:id/members',
    describeRoute({
      tags: [],
      summary: 'Invite Member to Board via email',
      description: 'Invite a Member to a Board via their email address.',
      operationId: 'put-boards-id-members',
      security: [{ OAuth2: ['write:board:membership:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
          type: Schema.Literals(['admin', 'normal', 'observer']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('normal')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fullName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The full name of the user to as a member of the board. Must have a length of at least 1 and cannot begin nor end with a space.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:id/members/:idMember',
    describeRoute({
      tags: [],
      summary: 'Add a Member to a Board',
      description: 'Add a member to the board.',
      operationId: 'put-boards-id-members-idmember',
      security: [{ OAuth2: ['write:board:membership:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['admin', 'normal', 'observer']),
          allowBillableGuest: Schema.String.check(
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
  .delete(
    '/boards/:id/members/:idMember',
    describeRoute({
      tags: [],
      summary: 'Remove Member from Board',
      description: '',
      operationId: 'boardsidmembersidmember',
      security: [{ OAuth2: ['write:board:membership:trello'] }],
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
    '/boards/:id/memberships/:idMembership',
    describeRoute({
      tags: [],
      summary: 'Update Membership of Member on a Board',
      description: 'Update an existing board by id',
      operationId: 'put-boards-id-memberships-idmembership',
      security: [{ OAuth2: ['write:board:membership:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: TrelloIDSchema, idMembership: TrelloIDSchema }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['admin', 'normal', 'observer']),
          member_fields: Schema.optionalKey(
            Schema.Literals([
              'all',
              'avatarHash',
              'bio',
              'bioData',
              'confirmed',
              'fullName',
              'idPremOrgsAdmin',
              'initials',
              'memberType',
              'products',
              'status',
              'url',
              'username',
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:id/myPrefs/emailPosition',
    describeRoute({
      tags: [],
      summary: 'Update emailPosition Pref on a Board',
      description: 'Update emailPosition Pref on a Board',
      operationId: 'put-boards-id-myprefs-emailposition',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ value: Schema.Literals(['bottom', 'top']) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:id/myPrefs/idEmailList',
    describeRoute({
      tags: [],
      summary: 'Update idEmailList Pref on a Board',
      description: 'Change the default list that email-to-board cards are created in.',
      operationId: 'put-boards-id-myprefs-idemaillist',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ value: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:id/myPrefs/showSidebar',
    describeRoute({
      tags: [],
      summary: 'Update showSidebar Pref on a Board',
      operationId: 'put-boards-id-myPrefs-showsidebar',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          value: Schema.String.check(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:id/myPrefs/showSidebarActivity',
    describeRoute({
      tags: [],
      summary: 'Update showSidebarActivity Pref on a Board',
      operationId: 'put-boards-id-myPrefs-showsidebaractivity',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          value: Schema.String.check(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:id/myPrefs/showSidebarBoardActions',
    describeRoute({
      tags: [],
      summary: 'Update showSidebarBoardActions Pref on a Board',
      operationId: 'put-boards-id-myPrefs-showsidebarboardactions',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          value: Schema.String.check(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:id/myPrefs/showSidebarMembers',
    describeRoute({
      tags: [],
      summary: 'Update showSidebarMembers Pref on a Board',
      operationId: 'put-boards-id-myPrefs-showsidebarmembers',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          value: Schema.String.check(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/',
    describeRoute({
      tags: [],
      summary: 'Create a Board',
      description: 'Create a new board.',
      operationId: 'post-boards',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 16384, {
              expected: 'a string of at most 16384 characters',
            }),
          ),
          defaultLabels: Schema.String.check(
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
          defaultLists: Schema.String.check(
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
          desc: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 16384, {
                expected: 'a string of at most 16384 characters',
              }),
            ),
          ),
          idOrganization: Schema.optionalKey(TrelloIDSchema),
          idBoardSource: Schema.optionalKey(TrelloIDSchema),
          keepFromSource: Schema.Literals(['cards', 'none']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('none')),
          ),
          powerUps: Schema.optionalKey(
            Schema.Literals(['all', 'calendar', 'cardAging', 'recap', 'voting']),
          ),
          prefs_permissionLevel: Schema.Literals(['org', 'private', 'public']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('private')),
          ),
          prefs_voting: Schema.Literals(['disabled', 'members', 'observers', 'org', 'public']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('disabled')),
          ),
          prefs_comments: Schema.Literals([
            'disabled',
            'members',
            'observers',
            'org',
            'public',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('members'))),
          prefs_invitations: Schema.Literals(['members', 'admins']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('members')),
          ),
          prefs_selfJoin: Schema.String.check(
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
          prefs_cardCovers: Schema.String.check(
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
          prefs_background: Schema.Literals([
            'blue',
            'orange',
            'green',
            'red',
            'purple',
            'pink',
            'lime',
            'sky',
            'grey',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('blue'))),
          prefs_cardAging: Schema.Literals(['pirate', 'regular']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('regular')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/:id/calendarKey/generate',
    describeRoute({
      tags: [],
      summary: 'Create a calendarKey for a Board',
      description: 'Create a new board.',
      operationId: 'post-boards-id-calendarkey-generate',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/:id/emailKey/generate',
    describeRoute({
      tags: [],
      summary: 'Create a emailKey for a Board',
      description: '',
      operationId: 'post-boards-id-emailkey-generate',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/:id/idTags',
    describeRoute({
      tags: [],
      summary: 'Create a Tag for a Board',
      operationId: 'post-boards-id-idtags',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ value: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/:id/markAsViewed',
    describeRoute({
      tags: [],
      summary: 'Mark Board as viewed',
      description: '',
      operationId: 'post-boards-id-markedasviewed',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:id/boardPlugins',
    describeRoute({
      tags: [],
      summary: 'Get Enabled Power-Ups on Board',
      description: 'Get the enabled Power-Ups on a board',
      operationId: 'get-boards-id-boardplugins',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PluginSchema))),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/:id/boardPlugins',
    describeRoute({
      tags: [],
      summary: 'Enable a Power-Up on a Board',
      description: 'Enable a Power-Up on a Board',
      operationId: 'post-boards-id-boardplugins',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: true,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ idPlugin: Schema.optionalKey(TrelloIDSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/boards/:id/boardPlugins/:idPlugin',
    describeRoute({
      tags: [],
      summary: 'Disable a Power-Up on a Board',
      description: 'Disable a Power-Up on a board',
      operationId: 'delete-boards-id-boardplugins',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: true,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idPlugin: TrelloIDSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:id/plugins',
    describeRoute({
      tags: [],
      summary: 'Get Power-Ups on a Board',
      description: 'List the Power-Ups on a board',
      operationId: 'get-board-id-plugins',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PluginSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.Literals(['enabled', 'available']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('enabled')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/:id/exports',
    describeRoute({
      tags: [],
      summary: 'Create an Export for a Board',
      description:
        'Kick off an export of a board. Only one export may be in progress for a board at a time.',
      operationId: 'post-boards-id-exports',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ExportSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attachments: Schema.String.check(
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
          attachment_age: Schema.String.check(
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
            .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(3650))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:id/exports/:idExport',
    describeRoute({
      tags: [],
      summary: 'Get an Export for a Board',
      description: 'Get the status of a board export',
      operationId: 'get-boards-id-exports-idexport',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ExportSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idExport: TrelloIDSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/boards/:id/exports/:idExport',
    describeRoute({
      tags: [],
      summary: 'Delete an Export for a Board',
      description: 'Soft-delete a board export',
      operationId: 'delete-boards-id-exports-idexport',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idExport: TrelloIDSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:id/exports/:idExport/download',
    describeRoute({
      tags: [],
      summary: 'Download an Export for a Board',
      description:
        'Download the exported file. Redirects to the file location if the export is ready, or errors if it is not.',
      operationId: 'get-boards-id-exports-idexport-download',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: {
        '302': { description: "Redirects to the export file's download location" },
        '400': { description: 'Export is not ready for download' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idExport: TrelloIDSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:id/exports/mostRecent',
    describeRoute({
      tags: [],
      summary: "Get a Board's Most Recent Export",
      description: 'Get the most recent successful export for a board',
      operationId: 'get-boards-id-exports-mostrecent',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ExportSchema)) },
          },
        },
        '404': { description: 'Board has no export, or is not in a Workspace' },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
