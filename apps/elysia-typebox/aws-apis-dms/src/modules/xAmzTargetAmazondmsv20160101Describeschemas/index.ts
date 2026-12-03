import { Elysia } from 'elysia'
import {
  DescribeSchemasMessageSchema,
  DescribeSchemasResponseSchema,
  IntegerOptionalSchema,
  InvalidResourceStateFaultSchema,
  ResourceNotFoundFaultSchema,
  SchemaListSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101DescribeschemasModel } from './model'

export const xAmzTargetAmazondmsv20160101Describeschemas = new Elysia()
  .model({
    DescribeSchemasMessage: DescribeSchemasMessageSchema,
    DescribeSchemasResponse: DescribeSchemasResponseSchema,
    IntegerOptional: IntegerOptionalSchema,
    InvalidResourceStateFault: InvalidResourceStateFaultSchema,
    ResourceNotFoundFault: ResourceNotFoundFaultSchema,
    SchemaList: SchemaListSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=AmazonDMSv20160101.DescribeSchemas', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAmazondmsv20160101DescribeschemasModel.DescribeSchemasQuery,
    headers: XAmzTargetAmazondmsv20160101DescribeschemasModel.DescribeSchemasHeaders,
    body: 'DescribeSchemasMessage',
    response: {
      200: 'DescribeSchemasResponse',
      480: 'InvalidResourceStateFault',
      481: 'ResourceNotFoundFault',
    },
    detail: {
      tags: [],
      description: '<p>Returns information about the schema for the specified endpoint.</p> <p/>',
      operationId: 'DescribeSchemas',
    },
  })
