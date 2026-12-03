import { Elysia } from 'elysia'
import {
  DescribeEndpointsRequestSchema,
  DescribeEndpointsResponseSchema,
  EndpointSchema,
  EndpointsSchema,
  LongSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetDynamodb20120810DescribeendpointsModel } from './model'

export const xAmzTargetDynamodb20120810Describeendpoints = new Elysia()
  .model({
    DescribeEndpointsRequest: DescribeEndpointsRequestSchema,
    DescribeEndpointsResponse: DescribeEndpointsResponseSchema,
    Endpoint: EndpointSchema,
    Endpoints: EndpointsSchema,
    Long: LongSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=DynamoDB_20120810.DescribeEndpoints', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDynamodb20120810DescribeendpointsModel.DescribeEndpointsHeaders,
    body: 'DescribeEndpointsRequest',
    response: { 200: 'DescribeEndpointsResponse' },
    detail: {
      tags: [],
      description:
        'Returns the regional endpoint information. For more information on policy permissions, please see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/inter-network-traffic-privacy.html#inter-network-traffic-DescribeEndpoints">Internetwork traffic privacy</a>.',
      operationId: 'DescribeEndpoints',
    },
  })
