import { Elysia, t } from 'elysia'
import {
  CustomerNodeEndpointSchema,
  IntegerOptionalSchema,
  StringSchema,
} from '../../components/schemas'
import { ActionStartmigrationModel } from './model'

export const actionStartmigration = new Elysia()
  .model({
    CustomerNodeEndpoint: CustomerNodeEndpointSchema,
    IntegerOptional: IntegerOptionalSchema,
    String: StringSchema,
  })
  .get('/#Action=StartMigration', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionStartmigrationModel.GET_StartMigrationQuery,
    headers: ActionStartmigrationModel.GET_StartMigrationHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description: 'Start the migration of data.',
      operationId: 'GET_StartMigration',
    },
  })
  .post('/#Action=StartMigration', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionStartmigrationModel.POST_StartMigrationQuery,
    headers: ActionStartmigrationModel.POST_StartMigrationHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description: 'Start the migration of data.',
      operationId: 'POST_StartMigration',
    },
  })
