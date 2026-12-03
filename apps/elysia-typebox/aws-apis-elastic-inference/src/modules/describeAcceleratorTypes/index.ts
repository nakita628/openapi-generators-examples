import { Elysia } from 'elysia'
import {
  AcceleratorTypeSchema,
  AcceleratorTypeListSchema,
  AcceleratorTypeNameSchema,
  DescribeAcceleratorTypesResponseSchema,
  IntegerSchema,
  InternalServerExceptionSchema,
  KeySchema,
  KeyValuePairSchema,
  MemoryInfoSchema,
  ThroughputInfoListSchema,
  ValueSchema,
} from '../../components/schemas'
import { DescribeAcceleratorTypesModel } from './model'

export const describeAcceleratorTypes = new Elysia()
  .model({
    AcceleratorType: AcceleratorTypeSchema,
    AcceleratorTypeList: AcceleratorTypeListSchema,
    AcceleratorTypeName: AcceleratorTypeNameSchema,
    DescribeAcceleratorTypesResponse: DescribeAcceleratorTypesResponseSchema,
    Integer: IntegerSchema,
    InternalServerException: InternalServerExceptionSchema,
    Key: KeySchema,
    KeyValuePair: KeyValuePairSchema,
    MemoryInfo: MemoryInfoSchema,
    ThroughputInfoList: ThroughputInfoListSchema,
    Value: ValueSchema,
  })
  .get('/describe-accelerator-types', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: DescribeAcceleratorTypesModel.DescribeAcceleratorTypesHeaders,
    response: { 200: 'DescribeAcceleratorTypesResponse', 480: 'InternalServerException' },
    detail: {
      tags: [],
      description:
        '<p> Describes the accelerator types available in a given region, as well as their characteristics, such as memory and throughput. </p> <p> February 15, 2023: Starting April 15, 2023, AWS will not onboard new customers to Amazon Elastic Inference (EI), and will help current customers migrate their workloads to options that offer better price and performance. After April 15, 2023, new customers will not be able to launch instances with Amazon EI accelerators in Amazon SageMaker, Amazon ECS, or Amazon EC2. However, customers who have used Amazon EI at least once during the past 30-day period are considered current customers and will be able to continue using the service. </p>',
      operationId: 'DescribeAcceleratorTypes',
    },
  })
