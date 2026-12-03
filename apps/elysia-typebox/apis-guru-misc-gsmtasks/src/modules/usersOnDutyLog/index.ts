import { Elysia, t } from 'elysia'
import { ModeEnumSchema, StatusEnumSchema, WorkingStateSchema } from '../../components/schemas'
import { UsersOnDutyLogModel } from './model'

export const usersOnDutyLog = new Elysia()
  .model({
    ModeEnum: ModeEnumSchema,
    StatusEnum: StatusEnumSchema,
    WorkingState: WorkingStateSchema,
  })
  .get('/users_on_duty_log', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersOnDutyLogModel.users_on_duty_log_listQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['users_on_duty_log'],
      operationId: 'users_on_duty_log_list',
      security: [{ tokenAuth: [] }],
    },
  })
  .post('/users_on_duty_log', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: UsersOnDutyLogModel.users_on_duty_log_createQuery,
    body: 'WorkingState',
    response: { 201: t.Void() },
    detail: {
      tags: ['users_on_duty_log'],
      operationId: 'users_on_duty_log_create',
      security: [{ tokenAuth: [] }],
    },
  })
  .get('/users_on_duty_log/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersOnDutyLogModel.users_on_duty_log_retrieveParams,
    query: UsersOnDutyLogModel.users_on_duty_log_retrieveQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['users_on_duty_log'],
      operationId: 'users_on_duty_log_retrieve',
      security: [{ tokenAuth: [] }],
    },
  })
