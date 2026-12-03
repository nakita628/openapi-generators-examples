import { Elysia, t } from 'elysia'
import {
  ActionEnumSchema,
  LocationSchema,
  LocationTypeEnumSchema,
  NestedAddressSchema,
  TaskCommandSchema,
  TaskCommandStateEnumSchema,
  TaskCommandTaskDataSchema,
} from '../../components/schemas'
import { TaskCommandsModel } from './model'

export const taskCommands = new Elysia()
  .model({
    ActionEnum: ActionEnumSchema,
    Location: LocationSchema,
    LocationTypeEnum: LocationTypeEnumSchema,
    NestedAddress: NestedAddressSchema,
    TaskCommand: TaskCommandSchema,
    TaskCommandStateEnum: TaskCommandStateEnumSchema,
    TaskCommandTaskData: TaskCommandTaskDataSchema,
  })
  .get('/task_commands', ({ query }) => { throw new Error('Not implemented') }, {
    query: TaskCommandsModel.task_commands_listQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['task_commands'],
      operationId: 'task_commands_list',
      security: [{ tokenAuth: [] }],
    },
  })
  .post('/task_commands', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: TaskCommandsModel.task_commands_createQuery,
    body: 'TaskCommand',
    response: { 201: t.Void() },
    detail: {
      tags: ['task_commands'],
      operationId: 'task_commands_create',
      security: [{ tokenAuth: [] }],
    },
  })
  .get('/task_commands/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TaskCommandsModel.task_commands_retrieveParams,
    query: TaskCommandsModel.task_commands_retrieveQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['task_commands'],
      operationId: 'task_commands_retrieve',
      security: [{ tokenAuth: [] }],
    },
  })
  .put('/task_commands/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TaskCommandsModel.task_commands_updateParams,
    query: TaskCommandsModel.task_commands_updateQuery,
    body: 'TaskCommand',
    response: { 200: t.Void() },
    detail: {
      tags: ['task_commands'],
      operationId: 'task_commands_update',
      security: [{ tokenAuth: [] }],
    },
  })
