import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import {
  ListsSchema,
  ListsCardsSchema,
  ListsClosedSchema,
  ListsIdBoardSchema,
  ListsMoveAllCardsSchema,
  ListsNameSchema,
  ListsPosSchema,
  ListsSubscribedSchema,
} from '../components'

export const listsHandler = new Hono()
  .post(
    '/lists',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ListsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:idList',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ idList: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cards: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
          card_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          board: Schema.optionalKey(Schema.String),
          board_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('name, desc, descData, closed, idOrganization, pinned, url and prefs'),
            ),
          ),
          fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('name, closed, idBoard and pos')),
          ),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:idList',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ idList: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ListsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:idList/actions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ idList: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entities: Schema.optionalKey(Schema.String),
          display: Schema.optionalKey(Schema.String),
          filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('50'))),
          format: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('list'))),
          since: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          page: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
          idModels: Schema.optionalKey(Schema.String),
          member: Schema.optionalKey(Schema.String),
          member_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('avatarHash, fullName, initials and username'),
            ),
          ),
          memberCreator: Schema.optionalKey(Schema.String),
          memberCreator_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('avatarHash, fullName, initials and username'),
            ),
          ),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lists/:idList/archiveAllCards',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ idList: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:idList/board',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ idList: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:idList/board/:field',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ idList: Schema.String, field: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:idList/cards',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ idList: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          actions: Schema.optionalKey(Schema.String),
          attachments: Schema.optionalKey(Schema.String),
          attachment_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
          stickers: Schema.optionalKey(Schema.String),
          members: Schema.optionalKey(Schema.String),
          member_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('avatarHash, fullName, initials and username'),
            ),
          ),
          checkItemStates: Schema.optionalKey(Schema.String),
          checklists: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
          limit: Schema.optionalKey(Schema.String),
          since: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('open'))),
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lists/:idList/cards',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ idList: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ListsCardsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:idList/cards/:filter',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ idList: Schema.String, filter: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:idList/closed',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ idList: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ListsClosedSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:idList/idBoard',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ idList: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ListsIdBoardSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lists/:idList/moveAllCards',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ idList: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ListsMoveAllCardsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:idList/name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ idList: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ListsNameSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:idList/pos',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ idList: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ListsPosSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:idList/subscribed',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ idList: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ListsSubscribedSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:idList/:field',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ idList: Schema.String, field: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
