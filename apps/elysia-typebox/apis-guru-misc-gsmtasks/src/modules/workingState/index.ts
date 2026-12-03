import { Elysia, t } from 'elysia'
import { ModeEnumSchema, StatusEnumSchema, WorkingStateSchema } from '../../components/schemas'
import { WorkingStateModel } from './model'

export const workingState = new Elysia()
  .model({
    ModeEnum: ModeEnumSchema,
    StatusEnum: StatusEnumSchema,
    WorkingState: WorkingStateSchema,
  })
  .get('/working_state', ({ query }) => { throw new Error('Not implemented') }, {
    query: WorkingStateModel.working_state_listQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['working_state'],
      operationId: 'working_state_list',
      security: [{ tokenAuth: [] }],
    },
  })
  .post('/working_state', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: WorkingStateModel.working_state_createQuery,
    body: 'WorkingState',
    response: { 201: t.Void() },
    detail: {
      tags: ['working_state'],
      operationId: 'working_state_create',
      security: [{ tokenAuth: [] }],
    },
  })
  .get('/working_state/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WorkingStateModel.working_state_retrieveParams,
    query: WorkingStateModel.working_state_retrieveQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['working_state'],
      operationId: 'working_state_retrieve',
      security: [{ tokenAuth: [] }],
    },
  })
