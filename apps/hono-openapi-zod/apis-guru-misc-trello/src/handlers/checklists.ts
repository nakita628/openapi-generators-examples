import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idChecklist: z.string() })),
    validator(
      'query',
      z.object({
        cards: z.string().default('none').exactOptional(),
        card_fields: z.string().default('all').exactOptional(),
        checkItems: z.string().default('all').exactOptional(),
        checkItem_fields: z.string().default('name, nameData, pos and state').exactOptional(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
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
    validator('param', z.object({ idChecklist: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idChecklist: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idChecklist: z.string() })),
    validator(
      'query',
      z.object({
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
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
    validator('param', z.object({ idChecklist: z.string(), field: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idChecklist: z.string() })),
    validator(
      'query',
      z.object({
        actions: z.string().exactOptional(),
        attachments: z.string().exactOptional(),
        attachment_fields: z.string().default('all').exactOptional(),
        stickers: z.string().exactOptional(),
        members: z.string().exactOptional(),
        member_fields: z
          .string()
          .default('avatarHash, fullName, initials and username')
          .exactOptional(),
        checkItemStates: z.string().exactOptional(),
        checklists: z.string().default('none').exactOptional(),
        limit: z.string().exactOptional(),
        since: z.string().exactOptional(),
        before: z.string().exactOptional(),
        filter: z.string().default('open').exactOptional(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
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
    validator('param', z.object({ idChecklist: z.string(), filter: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idChecklist: z.string() })),
    validator(
      'query',
      z.object({
        filter: z.string().default('all').exactOptional(),
        fields: z.string().default('name, nameData, pos and state').exactOptional(),
        key: z.string(),
        token: z.string(),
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
    validator('param', z.object({ idChecklist: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idChecklist: z.string(), idCheckItem: z.string() })),
    validator(
      'query',
      z.object({
        fields: z.string().default('name, nameData, pos and state').exactOptional(),
        key: z.string(),
        token: z.string(),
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
    validator('param', z.object({ idChecklist: z.string(), idCheckItem: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idChecklist: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idChecklist: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idChecklist: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idChecklist: z.string(), field: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
