import { Elysia, t } from 'elysia'
import {
  AssigneeProximityEnumSchema,
  LocationSchema,
  LocationTypeEnumSchema,
  NestedAddressSchema,
  NestedContactSchema,
  PatchedTaskSerializerV2Schema,
  TaskAccountChangeSchema,
  TaskActionSchema,
  TaskAssignSchema,
  TaskCategoryEnumSchema,
  TaskListReorderRequestSchema,
  TaskSerializerV2Schema,
  TaskStateEnumSchema,
} from '../../components/schemas'
import { TasksModel } from './model'

export const tasks = new Elysia()
  .model({
    AssigneeProximityEnum: AssigneeProximityEnumSchema,
    Location: LocationSchema,
    LocationTypeEnum: LocationTypeEnumSchema,
    NestedAddress: NestedAddressSchema,
    NestedContact: NestedContactSchema,
    PatchedTaskSerializerV2: PatchedTaskSerializerV2Schema,
    TaskAccountChange: TaskAccountChangeSchema,
    TaskAction: TaskActionSchema,
    TaskAssign: TaskAssignSchema,
    TaskCategoryEnum: TaskCategoryEnumSchema,
    TaskListReorderRequest: TaskListReorderRequestSchema,
    TaskSerializerV2: TaskSerializerV2Schema,
    TaskStateEnum: TaskStateEnumSchema,
  })
  .get('/tasks', ({ query }) => { throw new Error('Not implemented') }, {
    query: TasksModel.tasks_listQuery,
    response: { 200: t.Void() },
    detail: { tags: ['tasks'], operationId: 'tasks_list', security: [{ tokenAuth: [] }] },
  })
  .post('/tasks', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: TasksModel.tasks_createQuery,
    body: 'TaskSerializerV2',
    response: { 201: t.Void() },
    detail: { tags: ['tasks'], operationId: 'tasks_create', security: [{ tokenAuth: [] }] },
  })
  .post('/tasks/reorder', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: TasksModel.tasks_reorder_createQuery,
    body: 'TaskListReorderRequest',
    response: { 200: t.Void() },
    detail: { tags: ['tasks'], operationId: 'tasks_reorder_create', security: [{ tokenAuth: [] }] },
  })
  .post('/tasks/reposition', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: TasksModel.tasks_reposition_createQuery,
    body: 'TaskSerializerV2',
    response: { 200: t.Void() },
    detail: {
      tags: ['tasks'],
      operationId: 'tasks_reposition_create',
      security: [{ tokenAuth: [] }],
    },
  })
  .get('/tasks/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TasksModel.tasks_retrieveParams,
    query: TasksModel.tasks_retrieveQuery,
    response: { 200: t.Void() },
    detail: { tags: ['tasks'], operationId: 'tasks_retrieve', security: [{ tokenAuth: [] }] },
  })
  .put('/tasks/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.tasks_updateParams,
    query: TasksModel.tasks_updateQuery,
    body: 'TaskSerializerV2',
    response: { 200: t.Void() },
    detail: { tags: ['tasks'], operationId: 'tasks_update', security: [{ tokenAuth: [] }] },
  })
  .patch('/tasks/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.tasks_partial_updateParams,
    query: TasksModel.tasks_partial_updateQuery,
    body: 'PatchedTaskSerializerV2',
    response: { 200: t.Void() },
    detail: { tags: ['tasks'], operationId: 'tasks_partial_update', security: [{ tokenAuth: [] }] },
  })
  .post('/tasks/:id/accept', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.tasks_accept_createParams,
    query: TasksModel.tasks_accept_createQuery,
    body: 'TaskAction',
    response: { 200: t.Void() },
    detail: { tags: ['tasks'], operationId: 'tasks_accept_create', security: [{ tokenAuth: [] }] },
  })
  .post('/tasks/:id/account_change', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.tasks_account_change_createParams,
    query: TasksModel.tasks_account_change_createQuery,
    body: 'TaskAccountChange',
    response: { 200: t.Void() },
    detail: {
      tags: ['tasks'],
      operationId: 'tasks_account_change_create',
      security: [{ tokenAuth: [] }],
    },
  })
  .post('/tasks/:id/activate', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.tasks_activate_createParams,
    query: TasksModel.tasks_activate_createQuery,
    body: 'TaskAction',
    response: { 200: t.Void() },
    detail: {
      tags: ['tasks'],
      operationId: 'tasks_activate_create',
      security: [{ tokenAuth: [] }],
    },
  })
  .post('/tasks/:id/assign', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.tasks_assign_createParams,
    query: TasksModel.tasks_assign_createQuery,
    body: 'TaskAssign',
    response: { 200: t.Void() },
    detail: { tags: ['tasks'], operationId: 'tasks_assign_create', security: [{ tokenAuth: [] }] },
  })
  .post('/tasks/:id/cancel', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.tasks_cancel_createParams,
    query: TasksModel.tasks_cancel_createQuery,
    body: 'TaskAction',
    response: { 200: t.Void() },
    detail: { tags: ['tasks'], operationId: 'tasks_cancel_create', security: [{ tokenAuth: [] }] },
  })
  .post('/tasks/:id/complete', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.tasks_complete_createParams,
    query: TasksModel.tasks_complete_createQuery,
    body: 'TaskAction',
    response: { 200: t.Void() },
    detail: {
      tags: ['tasks'],
      operationId: 'tasks_complete_create',
      security: [{ tokenAuth: [] }],
    },
  })
  .get('/tasks/:id/documents', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TasksModel.tasks_documents_retrieveParams,
    query: TasksModel.tasks_documents_retrieveQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['tasks'],
      operationId: 'tasks_documents_retrieve',
      security: [{ tokenAuth: [] }],
    },
  })
  .get('/tasks/:id/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TasksModel.tasks_events_retrieveParams,
    query: TasksModel.tasks_events_retrieveQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['tasks'],
      operationId: 'tasks_events_retrieve',
      security: [{ tokenAuth: [] }],
    },
  })
  .post('/tasks/:id/fail', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.tasks_fail_createParams,
    query: TasksModel.tasks_fail_createQuery,
    body: 'TaskAction',
    response: { 200: t.Void() },
    detail: { tags: ['tasks'], operationId: 'tasks_fail_create', security: [{ tokenAuth: [] }] },
  })
  .post('/tasks/:id/reject', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.tasks_reject_createParams,
    query: TasksModel.tasks_reject_createQuery,
    body: 'TaskAction',
    response: { 200: t.Void() },
    detail: { tags: ['tasks'], operationId: 'tasks_reject_create', security: [{ tokenAuth: [] }] },
  })
  .get('/tasks/:id/signatures', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TasksModel.tasks_signatures_retrieveParams,
    query: TasksModel.tasks_signatures_retrieveQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['tasks'],
      operationId: 'tasks_signatures_retrieve',
      security: [{ tokenAuth: [] }],
    },
  })
  .post('/tasks/:id/transit', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.tasks_transit_createParams,
    query: TasksModel.tasks_transit_createQuery,
    body: 'TaskAction',
    response: { 200: t.Void() },
    detail: { tags: ['tasks'], operationId: 'tasks_transit_create', security: [{ tokenAuth: [] }] },
  })
  .post('/tasks/:id/unaccept', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.tasks_unaccept_createParams,
    query: TasksModel.tasks_unaccept_createQuery,
    body: 'TaskAction',
    response: { 200: t.Void() },
    detail: {
      tags: ['tasks'],
      operationId: 'tasks_unaccept_create',
      security: [{ tokenAuth: [] }],
    },
  })
  .post('/tasks/:id/unassign', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.tasks_unassign_createParams,
    query: TasksModel.tasks_unassign_createQuery,
    body: 'TaskAction',
    response: { 200: t.Void() },
    detail: {
      tags: ['tasks'],
      operationId: 'tasks_unassign_create',
      security: [{ tokenAuth: [] }],
    },
  })
