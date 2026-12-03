import { Elysia, t } from 'elysia'
import { ActionCompletemigrationModel } from './model'

export const actionCompletemigration = new Elysia()
  .get('/#Action=CompleteMigration', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCompletemigrationModel.GET_CompleteMigrationQuery,
    headers: ActionCompletemigrationModel.GET_CompleteMigrationHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Complete the migration of data.',
      operationId: 'GET_CompleteMigration',
    },
  })
  .post('/#Action=CompleteMigration', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCompletemigrationModel.POST_CompleteMigrationQuery,
    headers: ActionCompletemigrationModel.POST_CompleteMigrationHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Complete the migration of data.',
      operationId: 'POST_CompleteMigration',
    },
  })
