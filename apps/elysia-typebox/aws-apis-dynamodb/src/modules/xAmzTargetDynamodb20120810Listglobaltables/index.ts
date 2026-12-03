import { Elysia } from 'elysia'
import {
  GlobalTableSchema,
  GlobalTableListSchema,
  InternalServerErrorSchema,
  ListGlobalTablesInputSchema,
  ListGlobalTablesOutputSchema,
  PositiveIntegerObjectSchema,
  RegionNameSchema,
  ReplicaSchema,
  ReplicaListSchema,
  TableNameSchema,
} from '../../components/schemas'
import { XAmzTargetDynamodb20120810ListglobaltablesModel } from './model'

export const xAmzTargetDynamodb20120810Listglobaltables = new Elysia()
  .model({
    GlobalTable: GlobalTableSchema,
    GlobalTableList: GlobalTableListSchema,
    InternalServerError: InternalServerErrorSchema,
    ListGlobalTablesInput: ListGlobalTablesInputSchema,
    ListGlobalTablesOutput: ListGlobalTablesOutputSchema,
    PositiveIntegerObject: PositiveIntegerObjectSchema,
    RegionName: RegionNameSchema,
    Replica: ReplicaSchema,
    ReplicaList: ReplicaListSchema,
    TableName: TableNameSchema,
  })
  .post('/#X-Amz-Target=DynamoDB_20120810.ListGlobalTables', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDynamodb20120810ListglobaltablesModel.ListGlobalTablesHeaders,
    body: 'ListGlobalTablesInput',
    response: { 200: 'ListGlobalTablesOutput', 480: 'InternalServerError' },
    detail: {
      tags: [],
      description:
        '<p>Lists all global tables that have a replica in the specified Region.</p> <important> <p>This operation only applies to <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/globaltables.V1.html">Version 2017.11.29 (Legacy)</a> of global tables. We recommend using <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/globaltables.V2.html">Version 2019.11.21 (Current)</a> when creating new global tables, as it provides greater flexibility, higher efficiency and consumes less write capacity than 2017.11.29 (Legacy). To determine which version you are using, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/globaltables.DetermineVersion.html">Determining the version</a>. To update existing global tables from version 2017.11.29 (Legacy) to version 2019.11.21 (Current), see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/V2globaltables_upgrade.html"> Updating global tables</a>. </p> </important>',
      operationId: 'ListGlobalTables',
    },
  })
