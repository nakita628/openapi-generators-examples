import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  BlockedKeySchema,
  BoardFieldsSchema,
  ChannelSchema,
  TrelloIDSchema,
  MemberFieldsSchema,
  OrganizationFieldsSchema,
} from '../components'

export const membersHandler = new Hono()
  .get(
    '/members/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Union([TrelloIDSchema, Schema.String]) }),
      ),
    ),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, field: MemberFieldsSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/actions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ filter: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/boardBackgrounds',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ file: Schema.instanceOf(File) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/boardBackgrounds/:idBackground',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: TrelloIDSchema, idBackground: TrelloIDSchema }),
      ),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: TrelloIDSchema, idBackground: TrelloIDSchema }),
      ),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: TrelloIDSchema, idBackground: TrelloIDSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/boardStars',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:id/boardStars',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Union([TrelloIDSchema, Schema.String]) }),
      ),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idStar: TrelloIDSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id/boardStars/:idStar',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idStar: TrelloIDSchema })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idStar: TrelloIDSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/boards',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:id/customBoardBackgrounds',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ file: Schema.instanceOf(File) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/customBoardBackgrounds/:idBackground',
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([TrelloIDSchema, Schema.String]),
          idBackground: TrelloIDSchema,
        }),
      ),
    ),
    sValidator(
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
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:id/customEmoji',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idEmoji: TrelloIDSchema })),
    ),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:id/customStickers',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ file: Schema.instanceOf(File) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/customStickers/:idSticker',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idSticker: TrelloIDSchema })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idSticker: TrelloIDSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/notifications',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:id/savedSearches',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, idSearch: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id/savedSearches/:idSearch',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, idSearch: Schema.String })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, idSearch: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/tokens',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ file: Schema.instanceOf(File) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:id/oneTimeMessagesDismissed',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ value: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/notificationChannelSettings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Union([TrelloIDSchema, Schema.String]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id/notificationChannelSettings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Union([TrelloIDSchema, Schema.String]) }),
      ),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([TrelloIDSchema, Schema.String]),
          channel: ChannelSchema,
        }),
      ),
    ),
    sValidator(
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
    sValidator(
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
