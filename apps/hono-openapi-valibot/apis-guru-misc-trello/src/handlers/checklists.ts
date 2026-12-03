import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('query', v.object({ key: v.string(), token: v.string() })),
    validator('json', ChecklistsSchema),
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
    validator('param', v.object({ idChecklist: v.string() })),
    validator(
      'query',
      v.object({
        cards: v.optional(v.string(), 'none'),
        card_fields: v.optional(v.string(), 'all'),
        checkItems: v.optional(v.string(), 'all'),
        checkItem_fields: v.optional(v.string(), 'name, nameData, pos and state'),
        fields: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
      }),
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
    validator('param', v.object({ idChecklist: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    validator('json', ChecklistsSchema),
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
    validator('param', v.object({ idChecklist: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idChecklist: v.string() })),
    validator(
      'query',
      v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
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
    validator('param', v.object({ idChecklist: v.string(), field: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idChecklist: v.string() })),
    validator(
      'query',
      v.object({
        actions: v.optional(v.string()),
        attachments: v.optional(v.string()),
        attachment_fields: v.optional(v.string(), 'all'),
        stickers: v.optional(v.string()),
        members: v.optional(v.string()),
        member_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
        checkItemStates: v.optional(v.string()),
        checklists: v.optional(v.string(), 'none'),
        limit: v.optional(v.string()),
        since: v.optional(v.string()),
        before: v.optional(v.string()),
        filter: v.optional(v.string(), 'open'),
        fields: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
      }),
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
    validator('param', v.object({ idChecklist: v.string(), filter: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idChecklist: v.string() })),
    validator(
      'query',
      v.object({
        filter: v.optional(v.string(), 'all'),
        fields: v.optional(v.string(), 'name, nameData, pos and state'),
        key: v.string(),
        token: v.string(),
      }),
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
    validator('param', v.object({ idChecklist: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    validator('json', ChecklistsCheckItemsSchema),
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
    validator('param', v.object({ idChecklist: v.string(), idCheckItem: v.string() })),
    validator(
      'query',
      v.object({
        fields: v.optional(v.string(), 'name, nameData, pos and state'),
        key: v.string(),
        token: v.string(),
      }),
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
    validator('param', v.object({ idChecklist: v.string(), idCheckItem: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idChecklist: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    validator('json', ChecklistsIdCardSchema),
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
    validator('param', v.object({ idChecklist: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    validator('json', ChecklistsNameSchema),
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
    validator('param', v.object({ idChecklist: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    validator('json', ChecklistsPosSchema),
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
    validator('param', v.object({ idChecklist: v.string(), field: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
