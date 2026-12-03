import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ChecklistsSchema,
  ChecklistsCheckItemsSchema,
  ChecklistsIdCardSchema,
  ChecklistsNameSchema,
  ChecklistsPosSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(ChecklistsSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idChecklist: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cards: Type.Optional(Type.String({ default: 'none' })),
          card_fields: Type.Optional(Type.String({ default: 'all' })),
          checkItems: Type.Optional(Type.String({ default: 'all' })),
          checkItem_fields: Type.Optional(
            Type.String({ default: 'name, nameData, pos and state' }),
          ),
          fields: Type.Optional(Type.String({ default: 'all' })),
          key: Type.String(),
          token: Type.String(),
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
    validator('param', toStandardSchemaV1(Type.Object({ idChecklist: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(ChecklistsSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idChecklist: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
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
    validator('param', toStandardSchemaV1(Type.Object({ idChecklist: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.String({ default: 'all' })),
          key: Type.String(),
          token: Type.String(),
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
      toStandardSchemaV1(Type.Object({ idChecklist: Type.String(), field: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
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
    validator('param', toStandardSchemaV1(Type.Object({ idChecklist: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          actions: Type.Optional(Type.String()),
          attachments: Type.Optional(Type.String()),
          attachment_fields: Type.Optional(Type.String({ default: 'all' })),
          stickers: Type.Optional(Type.String()),
          members: Type.Optional(Type.String()),
          member_fields: Type.Optional(
            Type.String({ default: 'avatarHash, fullName, initials and username' }),
          ),
          checkItemStates: Type.Optional(Type.String()),
          checklists: Type.Optional(Type.String({ default: 'none' })),
          limit: Type.Optional(Type.String()),
          since: Type.Optional(Type.String()),
          before: Type.Optional(Type.String()),
          filter: Type.Optional(Type.String({ default: 'open' })),
          fields: Type.Optional(Type.String({ default: 'all' })),
          key: Type.String(),
          token: Type.String(),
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
      toStandardSchemaV1(Type.Object({ idChecklist: Type.String(), filter: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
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
    validator('param', toStandardSchemaV1(Type.Object({ idChecklist: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          filter: Type.Optional(Type.String({ default: 'all' })),
          fields: Type.Optional(Type.String({ default: 'name, nameData, pos and state' })),
          key: Type.String(),
          token: Type.String(),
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
    validator('param', toStandardSchemaV1(Type.Object({ idChecklist: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(ChecklistsCheckItemsSchema)),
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
      toStandardSchemaV1(Type.Object({ idChecklist: Type.String(), idCheckItem: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.String({ default: 'name, nameData, pos and state' })),
          key: Type.String(),
          token: Type.String(),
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
      toStandardSchemaV1(Type.Object({ idChecklist: Type.String(), idCheckItem: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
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
    validator('param', toStandardSchemaV1(Type.Object({ idChecklist: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(ChecklistsIdCardSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idChecklist: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(ChecklistsNameSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idChecklist: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(ChecklistsPosSchema)),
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
      toStandardSchemaV1(Type.Object({ idChecklist: Type.String(), field: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
