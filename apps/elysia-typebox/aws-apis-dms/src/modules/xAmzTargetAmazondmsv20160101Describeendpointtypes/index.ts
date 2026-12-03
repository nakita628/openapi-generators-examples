import { Elysia } from 'elysia'
import {
  BooleanSchema,
  DescribeEndpointTypesMessageSchema,
  DescribeEndpointTypesResponseSchema,
  FilterSchema,
  FilterListSchema,
  FilterValueListSchema,
  IntegerOptionalSchema,
  ReplicationEndpointTypeValueSchema,
  StringSchema,
  SupportedEndpointTypeSchema,
  SupportedEndpointTypeListSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101DescribeendpointtypesModel } from './model'

export const xAmzTargetAmazondmsv20160101Describeendpointtypes = new Elysia()
  .model({
    Boolean: BooleanSchema,
    DescribeEndpointTypesMessage: DescribeEndpointTypesMessageSchema,
    DescribeEndpointTypesResponse: DescribeEndpointTypesResponseSchema,
    Filter: FilterSchema,
    FilterList: FilterListSchema,
    FilterValueList: FilterValueListSchema,
    IntegerOptional: IntegerOptionalSchema,
    ReplicationEndpointTypeValue: ReplicationEndpointTypeValueSchema,
    String: StringSchema,
    SupportedEndpointType: SupportedEndpointTypeSchema,
    SupportedEndpointTypeList: SupportedEndpointTypeListSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointTypes',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetAmazondmsv20160101DescribeendpointtypesModel.DescribeEndpointTypesQuery,
      headers: XAmzTargetAmazondmsv20160101DescribeendpointtypesModel.DescribeEndpointTypesHeaders,
      body: 'DescribeEndpointTypesMessage',
      response: { 200: 'DescribeEndpointTypesResponse' },
      detail: {
        tags: [],
        description: 'Returns information about the type of endpoints available.',
        operationId: 'DescribeEndpointTypes',
      },
    },
  )
