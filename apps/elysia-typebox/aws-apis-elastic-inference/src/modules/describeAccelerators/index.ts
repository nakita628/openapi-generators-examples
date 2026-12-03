import { Elysia } from 'elysia'
import {
  AcceleratorHealthStatusSchema,
  AcceleratorIdSchema,
  AcceleratorTypeNameSchema,
  AvailabilityZoneSchema,
  BadRequestExceptionSchema,
  DescribeAcceleratorsResponseSchema,
  ElasticInferenceAcceleratorSchema,
  ElasticInferenceAcceleratorHealthSchema,
  ElasticInferenceAcceleratorSetSchema,
  FilterSchema,
  FilterNameSchema,
  InternalServerExceptionSchema,
  NextTokenSchema,
  ResourceArnSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  ValueStringListSchema,
} from '../../components/schemas'
import { DescribeAcceleratorsModel } from './model'

export const describeAccelerators = new Elysia()
  .model({
    AcceleratorHealthStatus: AcceleratorHealthStatusSchema,
    AcceleratorId: AcceleratorIdSchema,
    AcceleratorTypeName: AcceleratorTypeNameSchema,
    AvailabilityZone: AvailabilityZoneSchema,
    BadRequestException: BadRequestExceptionSchema,
    DescribeAcceleratorsResponse: DescribeAcceleratorsResponseSchema,
    ElasticInferenceAccelerator: ElasticInferenceAcceleratorSchema,
    ElasticInferenceAcceleratorHealth: ElasticInferenceAcceleratorHealthSchema,
    ElasticInferenceAcceleratorSet: ElasticInferenceAcceleratorSetSchema,
    Filter: FilterSchema,
    FilterName: FilterNameSchema,
    InternalServerException: InternalServerExceptionSchema,
    NextToken: NextTokenSchema,
    ResourceArn: ResourceArnSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    ValueStringList: ValueStringListSchema,
  })
  .post('/describe-accelerators', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: DescribeAcceleratorsModel.DescribeAcceleratorsQuery,
    headers: DescribeAcceleratorsModel.DescribeAcceleratorsHeaders,
    body: DescribeAcceleratorsModel.DescribeAcceleratorsBody,
    response: {
      200: 'DescribeAcceleratorsResponse',
      480: 'BadRequestException',
      481: 'ResourceNotFoundException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        '<p> Describes information over a provided set of accelerators belonging to an account. </p> <p> February 15, 2023: Starting April 15, 2023, AWS will not onboard new customers to Amazon Elastic Inference (EI), and will help current customers migrate their workloads to options that offer better price and performance. After April 15, 2023, new customers will not be able to launch instances with Amazon EI accelerators in Amazon SageMaker, Amazon ECS, or Amazon EC2. However, customers who have used Amazon EI at least once during the past 30-day period are considered current customers and will be able to continue using the service. </p>',
      operationId: 'DescribeAccelerators',
    },
  })
