import { Elysia, t } from 'elysia'
import {
  ChecklistsSchema,
  ChecklistsCheckItemsSchema,
  ChecklistsIdCardSchema,
  ChecklistsNameSchema,
  ChecklistsPosSchema,
} from '../../components/schemas'
import { ChecklistsModel } from './model'

export const checklists = new Elysia()
  .model({
    Checklists: ChecklistsSchema,
    ChecklistsCheckItems: ChecklistsCheckItemsSchema,
    ChecklistsIdCard: ChecklistsIdCardSchema,
    ChecklistsName: ChecklistsNameSchema,
    ChecklistsPos: ChecklistsPosSchema,
  })
  .post('/checklists', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ChecklistsModel.addChecklistsQuery,
    body: 'Checklists',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['checklist'],
      summary: 'addChecklists()',
      operationId: 'addChecklists',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/checklists/:idChecklist', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ChecklistsModel.getChecklistsByIdChecklistParams,
    query: ChecklistsModel.getChecklistsByIdChecklistQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['checklist'],
      summary: 'getChecklistsByIdChecklist()',
      operationId: 'getChecklistsByIdChecklist',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/checklists/:idChecklist', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ChecklistsModel.updateChecklistsByIdChecklistParams,
    query: ChecklistsModel.updateChecklistsByIdChecklistQuery,
    body: 'Checklists',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['checklist'],
      summary: 'updateChecklistsByIdChecklist()',
      operationId: 'updateChecklistsByIdChecklist',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .delete('/checklists/:idChecklist', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ChecklistsModel.deleteChecklistsByIdChecklistParams,
    query: ChecklistsModel.deleteChecklistsByIdChecklistQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['checklist'],
      summary: 'deleteChecklistsByIdChecklist()',
      operationId: 'deleteChecklistsByIdChecklist',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/checklists/:idChecklist/board', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ChecklistsModel.getChecklistsBoardByIdChecklistParams,
    query: ChecklistsModel.getChecklistsBoardByIdChecklistQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['checklist'],
      summary: 'getChecklistsBoardByIdChecklist()',
      operationId: 'getChecklistsBoardByIdChecklist',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/checklists/:idChecklist/board/:field', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ChecklistsModel.getChecklistsBoardByIdChecklistByFieldParams,
    query: ChecklistsModel.getChecklistsBoardByIdChecklistByFieldQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['checklist'],
      summary: 'getChecklistsBoardByIdChecklistByField()',
      operationId: 'getChecklistsBoardByIdChecklistByField',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/checklists/:idChecklist/cards', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ChecklistsModel.getChecklistsCardsByIdChecklistParams,
    query: ChecklistsModel.getChecklistsCardsByIdChecklistQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['checklist'],
      summary: 'getChecklistsCardsByIdChecklist()',
      operationId: 'getChecklistsCardsByIdChecklist',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/checklists/:idChecklist/cards/:filter', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ChecklistsModel.getChecklistsCardsByIdChecklistByFilterParams,
    query: ChecklistsModel.getChecklistsCardsByIdChecklistByFilterQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['checklist'],
      summary: 'getChecklistsCardsByIdChecklistByFilter()',
      operationId: 'getChecklistsCardsByIdChecklistByFilter',
    },
  })
  .get('/checklists/:idChecklist/checkItems', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ChecklistsModel.getChecklistsCheckItemsByIdChecklistParams,
    query: ChecklistsModel.getChecklistsCheckItemsByIdChecklistQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['checklist'],
      summary: 'getChecklistsCheckItemsByIdChecklist()',
      operationId: 'getChecklistsCheckItemsByIdChecklist',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .post('/checklists/:idChecklist/checkItems', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ChecklistsModel.addChecklistsCheckItemsByIdChecklistParams,
    query: ChecklistsModel.addChecklistsCheckItemsByIdChecklistQuery,
    body: 'ChecklistsCheckItems',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['checklist'],
      summary: 'addChecklistsCheckItemsByIdChecklist()',
      operationId: 'addChecklistsCheckItemsByIdChecklist',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/checklists/:idChecklist/checkItems/:idCheckItem', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ChecklistsModel.getChecklistsCheckItemsByIdChecklistByIdCheckItemParams,
    query: ChecklistsModel.getChecklistsCheckItemsByIdChecklistByIdCheckItemQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['checklist'],
      summary: 'getChecklistsCheckItemsByIdChecklistByIdCheckItem()',
      operationId: 'getChecklistsCheckItemsByIdChecklistByIdCheckItem',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .delete('/checklists/:idChecklist/checkItems/:idCheckItem', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ChecklistsModel.deleteChecklistsCheckItemsByIdChecklistByIdCheckItemParams,
    query: ChecklistsModel.deleteChecklistsCheckItemsByIdChecklistByIdCheckItemQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['checklist'],
      summary: 'deleteChecklistsCheckItemsByIdChecklistByIdCheckItem()',
      operationId: 'deleteChecklistsCheckItemsByIdChecklistByIdCheckItem',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/checklists/:idChecklist/idCard', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ChecklistsModel.updateChecklistsIdCardByIdChecklistParams,
    query: ChecklistsModel.updateChecklistsIdCardByIdChecklistQuery,
    body: 'ChecklistsIdCard',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['checklist'],
      summary: 'updateChecklistsIdCardByIdChecklist()',
      operationId: 'updateChecklistsIdCardByIdChecklist',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/checklists/:idChecklist/name', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ChecklistsModel.updateChecklistsNameByIdChecklistParams,
    query: ChecklistsModel.updateChecklistsNameByIdChecklistQuery,
    body: 'ChecklistsName',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['checklist'],
      summary: 'updateChecklistsNameByIdChecklist()',
      operationId: 'updateChecklistsNameByIdChecklist',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/checklists/:idChecklist/pos', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ChecklistsModel.updateChecklistsPosByIdChecklistParams,
    query: ChecklistsModel.updateChecklistsPosByIdChecklistQuery,
    body: 'ChecklistsPos',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['checklist'],
      summary: 'updateChecklistsPosByIdChecklist()',
      operationId: 'updateChecklistsPosByIdChecklist',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/checklists/:idChecklist/:field', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ChecklistsModel.getChecklistsByIdChecklistByFieldParams,
    query: ChecklistsModel.getChecklistsByIdChecklistByFieldQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['checklist'],
      summary: 'getChecklistsByIdChecklistByField()',
      operationId: 'getChecklistsByIdChecklistByField',
    },
  })
