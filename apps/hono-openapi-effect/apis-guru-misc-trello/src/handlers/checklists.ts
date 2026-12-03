import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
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
    describeRoute({
      operationId: 'addChecklists',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'addChecklists()',
      tags: ['checklist'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(ChecklistsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checklists/:idChecklist',
    describeRoute({
      operationId: 'getChecklistsByIdChecklist',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getChecklistsByIdChecklist()',
      tags: ['checklist'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idChecklist: Schema.String }))),
    validator(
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
    describeRoute({
      operationId: 'updateChecklistsByIdChecklist',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateChecklistsByIdChecklist()',
      tags: ['checklist'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idChecklist: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(ChecklistsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/checklists/:idChecklist',
    describeRoute({
      operationId: 'deleteChecklistsByIdChecklist',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'deleteChecklistsByIdChecklist()',
      tags: ['checklist'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idChecklist: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checklists/:idChecklist/board',
    describeRoute({
      operationId: 'getChecklistsBoardByIdChecklist',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getChecklistsBoardByIdChecklist()',
      tags: ['checklist'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idChecklist: Schema.String }))),
    validator(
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
    describeRoute({
      operationId: 'getChecklistsBoardByIdChecklistByField',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getChecklistsBoardByIdChecklistByField()',
      tags: ['checklist'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ idChecklist: Schema.String, field: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checklists/:idChecklist/cards',
    describeRoute({
      operationId: 'getChecklistsCardsByIdChecklist',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getChecklistsCardsByIdChecklist()',
      tags: ['checklist'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idChecklist: Schema.String }))),
    validator(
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
    describeRoute({
      operationId: 'getChecklistsCardsByIdChecklistByFilter',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      summary: 'getChecklistsCardsByIdChecklistByFilter()',
      tags: ['checklist'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ idChecklist: Schema.String, filter: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checklists/:idChecklist/checkItems',
    describeRoute({
      operationId: 'getChecklistsCheckItemsByIdChecklist',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getChecklistsCheckItemsByIdChecklist()',
      tags: ['checklist'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idChecklist: Schema.String }))),
    validator(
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
    describeRoute({
      operationId: 'addChecklistsCheckItemsByIdChecklist',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'addChecklistsCheckItemsByIdChecklist()',
      tags: ['checklist'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idChecklist: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(ChecklistsCheckItemsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checklists/:idChecklist/checkItems/:idCheckItem',
    describeRoute({
      operationId: 'getChecklistsCheckItemsByIdChecklistByIdCheckItem',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getChecklistsCheckItemsByIdChecklistByIdCheckItem()',
      tags: ['checklist'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ idChecklist: Schema.String, idCheckItem: Schema.String }),
      ),
    ),
    validator(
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
    describeRoute({
      operationId: 'deleteChecklistsCheckItemsByIdChecklistByIdCheckItem',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'deleteChecklistsCheckItemsByIdChecklistByIdCheckItem()',
      tags: ['checklist'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ idChecklist: Schema.String, idCheckItem: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/checklists/:idChecklist/idCard',
    describeRoute({
      operationId: 'updateChecklistsIdCardByIdChecklist',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateChecklistsIdCardByIdChecklist()',
      tags: ['checklist'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idChecklist: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(ChecklistsIdCardSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/checklists/:idChecklist/name',
    describeRoute({
      operationId: 'updateChecklistsNameByIdChecklist',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateChecklistsNameByIdChecklist()',
      tags: ['checklist'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idChecklist: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(ChecklistsNameSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/checklists/:idChecklist/pos',
    describeRoute({
      operationId: 'updateChecklistsPosByIdChecklist',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateChecklistsPosByIdChecklist()',
      tags: ['checklist'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idChecklist: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(ChecklistsPosSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checklists/:idChecklist/:field',
    describeRoute({
      operationId: 'getChecklistsByIdChecklistByField',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      summary: 'getChecklistsByIdChecklistByField()',
      tags: ['checklist'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ idChecklist: Schema.String, field: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
