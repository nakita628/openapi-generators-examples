import { Elysia, t } from 'elysia'
import { ChecklistsModel } from './model'

export const checklists = new Elysia()
  .post('/checklists', ({ query }) => { throw new Error('Not implemented') }, {
    query: ChecklistsModel.postChecklistsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Create a Checklist',
      operationId: 'post-checklists',
      security: [{ OAuth2: ['write:board:trello'] }],
    },
  })
  .get('/checklists/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ChecklistsModel.getChecklistsIdParams,
    query: ChecklistsModel.getChecklistsIdQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Get a Checklist',
      operationId: 'get-checklists-id',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .put('/checklists/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ChecklistsModel.putCheclistsIdParams,
    query: ChecklistsModel.putCheclistsIdQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Update a Checklist',
      description: 'Update an existing checklist.',
      operationId: 'put-checlists-id',
      security: [{ OAuth2: ['read:board:trello', 'write:board:trello'] }],
    },
  })
  .delete('/checklists/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChecklistsModel.deleteChecklistsIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Delete a Checklist',
      description: 'Delete a checklist',
      operationId: 'delete-checklists-id',
      security: [{ OAuth2: ['write:board:trello'] }],
    },
  })
  .get('/checklists/:id/:field', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChecklistsModel.getChecklistsIdFieldParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Get field on a Checklist',
      operationId: 'get-checklists-id-field',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .put('/checklists/:id/:field', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ChecklistsModel.putChecklistsIdFieldParams,
    query: ChecklistsModel.putChecklistsIdFieldQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Update field on a Checklist',
      operationId: 'put-checklists-id-field',
      security: [{ OAuth2: ['read:board:trello', 'write:board:trello'] }],
    },
  })
  .get('/checklists/:id/board', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ChecklistsModel.getChecklistsIdBoardParams,
    query: ChecklistsModel.getChecklistsIdBoardQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Get the Board the Checklist is on',
      operationId: 'get-checklists-id-board',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .get('/checklists/:id/cards', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChecklistsModel.getChecklistsIdCardsParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Get the Card a Checklist is on',
      operationId: 'get-checklists-id-cards',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .get('/checklists/:id/checkItems', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ChecklistsModel.getChecklistsIdCheckitemsParams,
    query: ChecklistsModel.getChecklistsIdCheckitemsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Get Checkitems on a Checklist',
      operationId: 'get-checklists-id-checkitems',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .post('/checklists/:id/checkItems', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ChecklistsModel.postChecklistsIdCheckitemsParams,
    query: ChecklistsModel.postChecklistsIdCheckitemsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Create Checkitem on Checklist',
      operationId: 'post-checklists-id-checkitems',
      security: [{ OAuth2: ['write:board:trello'] }],
    },
  })
  .get('/checklists/:id/checkItems/:idCheckItem', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ChecklistsModel.getChecklistsIdCheckitemsIdcheckitemParams,
    query: ChecklistsModel.getChecklistsIdCheckitemsIdcheckitemQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Get a Checkitem on a Checklist',
      operationId: 'get-checklists-id-checkitems-idcheckitem',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .delete('/checklists/:id/checkItems/:idCheckItem', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChecklistsModel.deleteChecklistsIdCheckitemsIdcheckitemParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Delete Checkitem from Checklist',
      description: 'Remove an item from a checklist',
      operationId: 'delete-checklists-id-checkitems-idcheckitem',
      security: [{ OAuth2: ['write:board:trello'] }],
    },
  })
