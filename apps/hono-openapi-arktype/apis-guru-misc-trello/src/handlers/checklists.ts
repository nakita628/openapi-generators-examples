import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('query', type({ key: 'string', token: 'string' })),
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
    validator('param', type({ idChecklist: 'string' })),
    validator(
      'query',
      type({
        'cards?': 'string',
        'card_fields?': 'string',
        'checkItems?': 'string',
        'checkItem_fields?': 'string',
        'fields?': 'string',
        key: 'string',
        token: 'string',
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
    validator('param', type({ idChecklist: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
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
    validator('param', type({ idChecklist: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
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
    validator('param', type({ idChecklist: 'string' })),
    validator('query', type({ 'fields?': 'string', key: 'string', token: 'string' })),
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
    validator('param', type({ idChecklist: 'string', field: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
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
    validator('param', type({ idChecklist: 'string' })),
    validator(
      'query',
      type({
        'actions?': 'string',
        'attachments?': 'string',
        'attachment_fields?': 'string',
        'stickers?': 'string',
        'members?': 'string',
        'member_fields?': 'string',
        'checkItemStates?': 'string',
        'checklists?': 'string',
        'limit?': 'string',
        'since?': 'string',
        'before?': 'string',
        'filter?': 'string',
        'fields?': 'string',
        key: 'string',
        token: 'string',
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
    validator('param', type({ idChecklist: 'string', filter: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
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
    validator('param', type({ idChecklist: 'string' })),
    validator(
      'query',
      type({ 'filter?': 'string', 'fields?': 'string', key: 'string', token: 'string' }),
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
    validator('param', type({ idChecklist: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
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
    validator('param', type({ idChecklist: 'string', idCheckItem: 'string' })),
    validator('query', type({ 'fields?': 'string', key: 'string', token: 'string' })),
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
    validator('param', type({ idChecklist: 'string', idCheckItem: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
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
    validator('param', type({ idChecklist: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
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
    validator('param', type({ idChecklist: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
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
    validator('param', type({ idChecklist: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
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
    validator('param', type({ idChecklist: 'string', field: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
