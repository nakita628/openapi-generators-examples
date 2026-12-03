import { Elysia } from 'elysia'
import { DbaasMigrationStatusSchema, EnumMigrationStatusSchema } from '../../components/schemas'
import { DbaasMigrationStatusModel } from './model'

export const dbaasMigrationStatus = new Elysia()
  .model({
    DbaasMigrationStatus: DbaasMigrationStatusSchema,
    EnumMigrationStatus: EnumMigrationStatusSchema,
  })
  .get('/dbaas-migration-status/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasMigrationStatusModel.getDbaasMigrationStatusParams,
    response: { 200: 'DbaasMigrationStatus' },
    detail: {
      tags: ['dbaas'],
      summary: 'Get a DBaaS migration status',
      description: 'Get a DBaaS migration status',
      operationId: 'get-dbaas-migration-status',
    },
  })
