import { Elysia } from 'elysia'
import { EnumMigrationMethodSchema, OperationSchema } from '../../components/schemas'
import { DbaasTaskMigrationCheckModel } from './model'

export const dbaasTaskMigrationCheck = new Elysia()
  .model({ EnumMigrationMethod: EnumMigrationMethodSchema, Operation: OperationSchema })
  .post('/dbaas-task-migration-check/:service', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DbaasTaskMigrationCheckModel.createDbaasTaskMigrationCheckParams,
    body: DbaasTaskMigrationCheckModel.createDbaasTaskMigrationCheckBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      description: 'Create a DBaaS task to check migration',
      operationId: 'create-dbaas-task-migration-check',
    },
  })
