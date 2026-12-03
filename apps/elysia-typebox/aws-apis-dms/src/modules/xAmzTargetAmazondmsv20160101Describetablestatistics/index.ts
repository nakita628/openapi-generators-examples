import { Elysia } from 'elysia'
import {
  BooleanOptionalSchema,
  DescribeTableStatisticsMessageSchema,
  DescribeTableStatisticsResponseSchema,
  FilterSchema,
  FilterListSchema,
  FilterValueListSchema,
  IntegerOptionalSchema,
  InvalidResourceStateFaultSchema,
  LongSchema,
  LongOptionalSchema,
  ResourceNotFoundFaultSchema,
  StringSchema,
  TStampSchema,
  TableStatisticsSchema,
  TableStatisticsListSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101DescribetablestatisticsModel } from './model'

export const xAmzTargetAmazondmsv20160101Describetablestatistics = new Elysia()
  .model({
    BooleanOptional: BooleanOptionalSchema,
    DescribeTableStatisticsMessage: DescribeTableStatisticsMessageSchema,
    DescribeTableStatisticsResponse: DescribeTableStatisticsResponseSchema,
    Filter: FilterSchema,
    FilterList: FilterListSchema,
    FilterValueList: FilterValueListSchema,
    IntegerOptional: IntegerOptionalSchema,
    InvalidResourceStateFault: InvalidResourceStateFaultSchema,
    Long: LongSchema,
    LongOptional: LongOptionalSchema,
    ResourceNotFoundFault: ResourceNotFoundFaultSchema,
    String: StringSchema,
    TStamp: TStampSchema,
    TableStatistics: TableStatisticsSchema,
    TableStatisticsList: TableStatisticsListSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeTableStatistics',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetAmazondmsv20160101DescribetablestatisticsModel.DescribeTableStatisticsQuery,
      headers:
        XAmzTargetAmazondmsv20160101DescribetablestatisticsModel.DescribeTableStatisticsHeaders,
      body: 'DescribeTableStatisticsMessage',
      response: {
        200: 'DescribeTableStatisticsResponse',
        480: 'ResourceNotFoundFault',
        481: 'InvalidResourceStateFault',
      },
      detail: {
        tags: [],
        description:
          '<p>Returns table statistics on the database migration task, including table name, rows inserted, rows updated, and rows deleted.</p> <p>Note that the "last updated" column the DMS console only indicates the time that DMS last updated the table statistics record for a table. It does not indicate the time of the last update to the table.</p>',
        operationId: 'DescribeTableStatistics',
      },
    },
  )
