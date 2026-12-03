import { Elysia } from 'elysia'
import {
  ARNSchema,
  BoundedStringSchema,
  DescribeVcenterClientsResponseSchema,
  ISO8601DatetimeStringSchema,
  PaginationTokenSchema,
  ResourceNotFoundExceptionSchema,
  TagValueSchema,
  TagsMapSchema,
  UninitializedAccountExceptionSchema,
  ValidationExceptionSchema,
  VcenterClientSchema,
  VcenterClientIDSchema,
  VcenterClientListSchema,
} from '../../components/schemas'
import { DescribevcenterclientsModel } from './model'

export const describevcenterclients = new Elysia()
  .model({
    ARN: ARNSchema,
    BoundedString: BoundedStringSchema,
    DescribeVcenterClientsResponse: DescribeVcenterClientsResponseSchema,
    ISO8601DatetimeString: ISO8601DatetimeStringSchema,
    PaginationToken: PaginationTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagValue: TagValueSchema,
    TagsMap: TagsMapSchema,
    UninitializedAccountException: UninitializedAccountExceptionSchema,
    ValidationException: ValidationExceptionSchema,
    VcenterClient: VcenterClientSchema,
    VcenterClientID: VcenterClientIDSchema,
    VcenterClientList: VcenterClientListSchema,
  })
  .get('/DescribeVcenterClients', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DescribevcenterclientsModel.DescribeVcenterClientsQuery,
    headers: DescribevcenterclientsModel.DescribeVcenterClientsHeaders,
    response: {
      200: 'DescribeVcenterClientsResponse',
      480: 'UninitializedAccountException',
      481: 'ResourceNotFoundException',
      482: 'ValidationException',
    },
    detail: {
      tags: [],
      description: 'Returns a list of the installed vCenter clients.',
      operationId: 'DescribeVcenterClients',
    },
  })
