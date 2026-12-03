import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import {
  ChecklistsSchema,
  ChecklistsCheckItemsSchema,
  ChecklistsIdCardSchema,
  ChecklistsNameSchema,
  ChecklistsPosSchema,
} from '../components'

export const checklistsHandler = new Hono()
  .post(
    '/checklists',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ChecklistsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checklists/:idChecklist',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ idChecklist: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cards: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
          card_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          checkItems: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          checkItem_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('name, nameData, pos and state')),
          ),
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/checklists/:idChecklist',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ idChecklist: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ChecklistsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/checklists/:idChecklist',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ idChecklist: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checklists/:idChecklist/board',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ idChecklist: Schema.String }))),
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
    '/checklists/:idChecklist/board/:field',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ idChecklist: Schema.String, field: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checklists/:idChecklist/cards',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ idChecklist: Schema.String }))),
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
  .get(
    '/checklists/:idChecklist/cards/:filter',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ idChecklist: Schema.String, filter: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checklists/:idChecklist/checkItems',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ idChecklist: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('name, nameData, pos and state')),
          ),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/checklists/:idChecklist/checkItems',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ idChecklist: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ChecklistsCheckItemsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checklists/:idChecklist/checkItems/:idCheckItem',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ idChecklist: Schema.String, idCheckItem: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('name, nameData, pos and state')),
          ),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/checklists/:idChecklist/checkItems/:idCheckItem',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ idChecklist: Schema.String, idCheckItem: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/checklists/:idChecklist/idCard',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ idChecklist: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ChecklistsIdCardSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/checklists/:idChecklist/name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ idChecklist: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ChecklistsNameSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/checklists/:idChecklist/pos',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ idChecklist: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ChecklistsPosSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checklists/:idChecklist/:field',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ idChecklist: Schema.String, field: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
