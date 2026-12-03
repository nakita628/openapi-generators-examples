import { Elysia, t } from 'elysia'
import { ActionsSchema, ActionsTextSchema } from '../../components/schemas'
import { ActionsModel } from './model'

export const actions = new Elysia()
  .model({ Actions: ActionsSchema, ActionsText: ActionsTextSchema })
  .get('/actions/:idAction', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ActionsModel.getActionsByIdActionParams,
    query: ActionsModel.getActionsByIdActionQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['action'],
      summary: 'getActionsByIdAction()',
      operationId: 'getActionsByIdAction',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/actions/:idAction', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ActionsModel.updateActionsByIdActionParams,
    query: ActionsModel.updateActionsByIdActionQuery,
    body: 'Actions',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['action'],
      summary: 'updateActionsByIdAction()',
      operationId: 'updateActionsByIdAction',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .delete('/actions/:idAction', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ActionsModel.deleteActionsByIdActionParams,
    query: ActionsModel.deleteActionsByIdActionQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['action'],
      summary: 'deleteActionsByIdAction()',
      operationId: 'deleteActionsByIdAction',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/actions/:idAction/board', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ActionsModel.getActionsBoardByIdActionParams,
    query: ActionsModel.getActionsBoardByIdActionQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['action'],
      summary: 'getActionsBoardByIdAction()',
      operationId: 'getActionsBoardByIdAction',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/actions/:idAction/board/:field', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ActionsModel.getActionsBoardByIdActionByFieldParams,
    query: ActionsModel.getActionsBoardByIdActionByFieldQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['action'],
      summary: 'getActionsBoardByIdActionByField()',
      operationId: 'getActionsBoardByIdActionByField',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/actions/:idAction/card', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ActionsModel.getActionsCardByIdActionParams,
    query: ActionsModel.getActionsCardByIdActionQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['action'],
      summary: 'getActionsCardByIdAction()',
      operationId: 'getActionsCardByIdAction',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/actions/:idAction/card/:field', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ActionsModel.getActionsCardByIdActionByFieldParams,
    query: ActionsModel.getActionsCardByIdActionByFieldQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['action'],
      summary: 'getActionsCardByIdActionByField()',
      operationId: 'getActionsCardByIdActionByField',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/actions/:idAction/display', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ActionsModel.getActionsDisplayByIdActionParams,
    query: ActionsModel.getActionsDisplayByIdActionQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['action'],
      summary: 'getActionsDisplayByIdAction()',
      operationId: 'getActionsDisplayByIdAction',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/actions/:idAction/entities', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ActionsModel.getActionsEntitiesByIdActionParams,
    query: ActionsModel.getActionsEntitiesByIdActionQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['action'],
      summary: 'getActionsEntitiesByIdAction()',
      operationId: 'getActionsEntitiesByIdAction',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/actions/:idAction/list', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ActionsModel.getActionsListByIdActionParams,
    query: ActionsModel.getActionsListByIdActionQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['action'],
      summary: 'getActionsListByIdAction()',
      operationId: 'getActionsListByIdAction',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/actions/:idAction/list/:field', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ActionsModel.getActionsListByIdActionByFieldParams,
    query: ActionsModel.getActionsListByIdActionByFieldQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['action'],
      summary: 'getActionsListByIdActionByField()',
      operationId: 'getActionsListByIdActionByField',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/actions/:idAction/member', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ActionsModel.getActionsMemberByIdActionParams,
    query: ActionsModel.getActionsMemberByIdActionQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['action'],
      summary: 'getActionsMemberByIdAction()',
      operationId: 'getActionsMemberByIdAction',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/actions/:idAction/member/:field', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ActionsModel.getActionsMemberByIdActionByFieldParams,
    query: ActionsModel.getActionsMemberByIdActionByFieldQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['action'],
      summary: 'getActionsMemberByIdActionByField()',
      operationId: 'getActionsMemberByIdActionByField',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/actions/:idAction/memberCreator', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ActionsModel.getActionsMemberCreatorByIdActionParams,
    query: ActionsModel.getActionsMemberCreatorByIdActionQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['action'],
      summary: 'getActionsMemberCreatorByIdAction()',
      operationId: 'getActionsMemberCreatorByIdAction',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/actions/:idAction/memberCreator/:field', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ActionsModel.getActionsMemberCreatorByIdActionByFieldParams,
    query: ActionsModel.getActionsMemberCreatorByIdActionByFieldQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['action'],
      summary: 'getActionsMemberCreatorByIdActionByField()',
      operationId: 'getActionsMemberCreatorByIdActionByField',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/actions/:idAction/organization', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ActionsModel.getActionsOrganizationByIdActionParams,
    query: ActionsModel.getActionsOrganizationByIdActionQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['action'],
      summary: 'getActionsOrganizationByIdAction()',
      operationId: 'getActionsOrganizationByIdAction',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/actions/:idAction/organization/:field', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ActionsModel.getActionsOrganizationByIdActionByFieldParams,
    query: ActionsModel.getActionsOrganizationByIdActionByFieldQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['action'],
      summary: 'getActionsOrganizationByIdActionByField()',
      operationId: 'getActionsOrganizationByIdActionByField',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/actions/:idAction/text', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ActionsModel.updateActionsTextByIdActionParams,
    query: ActionsModel.updateActionsTextByIdActionQuery,
    body: 'ActionsText',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['action'],
      summary: 'updateActionsTextByIdAction()',
      operationId: 'updateActionsTextByIdAction',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/actions/:idAction/:field', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ActionsModel.getActionsByIdActionByFieldParams,
    query: ActionsModel.getActionsByIdActionByFieldQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['action'],
      summary: 'getActionsByIdActionByField()',
      operationId: 'getActionsByIdActionByField',
    },
  })
