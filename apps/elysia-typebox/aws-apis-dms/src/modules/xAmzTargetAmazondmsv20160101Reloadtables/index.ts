import { Elysia } from 'elysia'
import {
  InvalidResourceStateFaultSchema,
  ReloadOptionValueSchema,
  ReloadTablesMessageSchema,
  ReloadTablesResponseSchema,
  ResourceNotFoundFaultSchema,
  StringSchema,
  TableListToReloadSchema,
  TableToReloadSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101ReloadtablesModel } from './model'

export const xAmzTargetAmazondmsv20160101Reloadtables = new Elysia()
  .model({
    InvalidResourceStateFault: InvalidResourceStateFaultSchema,
    ReloadOptionValue: ReloadOptionValueSchema,
    ReloadTablesMessage: ReloadTablesMessageSchema,
    ReloadTablesResponse: ReloadTablesResponseSchema,
    ResourceNotFoundFault: ResourceNotFoundFaultSchema,
    String: StringSchema,
    TableListToReload: TableListToReloadSchema,
    TableToReload: TableToReloadSchema,
  })
  .post('/#X-Amz-Target=AmazonDMSv20160101.ReloadTables', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazondmsv20160101ReloadtablesModel.ReloadTablesHeaders,
    body: 'ReloadTablesMessage',
    response: {
      200: 'ReloadTablesResponse',
      480: 'ResourceNotFoundFault',
      481: 'InvalidResourceStateFault',
    },
    detail: {
      tags: [],
      description:
        '<p>Reloads the target database table with the source data. </p> <p>You can only use this operation with a task in the <code>RUNNING</code> state, otherwise the service will throw an <code>InvalidResourceStateFault</code> exception.</p>',
      operationId: 'ReloadTables',
    },
  })
