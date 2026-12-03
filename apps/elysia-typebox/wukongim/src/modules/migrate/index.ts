import { Elysia } from 'elysia'
import { MigrateModel } from './model'

export const migrate = new Elysia().get('/migrate/result', () => { throw new Error('Not implemented') }, {
  response: { 200: MigrateModel.getMigrateResultResponse200 },
  detail: {
    tags: ['System'],
    summary: 'Get Migration Result',
    description: 'Get the result of database migration operations',
    operationId: 'getMigrateResult',
  },
})
