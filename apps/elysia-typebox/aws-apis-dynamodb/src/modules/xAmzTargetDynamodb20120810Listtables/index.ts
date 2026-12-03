import { Elysia } from 'elysia'
import {
  InternalServerErrorSchema,
  ListTablesInputSchema,
  ListTablesInputLimitSchema,
  ListTablesOutputSchema,
  TableNameSchema,
  TableNameListSchema,
} from '../../components/schemas'
import { XAmzTargetDynamodb20120810ListtablesModel } from './model'

export const xAmzTargetDynamodb20120810Listtables = new Elysia()
  .model({
    InternalServerError: InternalServerErrorSchema,
    ListTablesInput: ListTablesInputSchema,
    ListTablesInputLimit: ListTablesInputLimitSchema,
    ListTablesOutput: ListTablesOutputSchema,
    TableName: TableNameSchema,
    TableNameList: TableNameListSchema,
  })
  .post('/#X-Amz-Target=DynamoDB_20120810.ListTables', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetDynamodb20120810ListtablesModel.ListTablesQuery,
    headers: XAmzTargetDynamodb20120810ListtablesModel.ListTablesHeaders,
    body: 'ListTablesInput',
    response: { 200: 'ListTablesOutput', 480: 'InternalServerError' },
    detail: {
      tags: [],
      description:
        'Returns an array of table names associated with the current account and endpoint. The output from <code>ListTables</code> is paginated, with each page returning a maximum of 100 table names.',
      operationId: 'ListTables',
    },
  })
