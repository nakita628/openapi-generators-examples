import { Elysia } from 'elysia'
import {
  AcceleratorTypeNameSchema,
  AcceleratorTypeOfferingSchema,
  AcceleratorTypeOfferingListSchema,
  BadRequestExceptionSchema,
  DescribeAcceleratorOfferingsResponseSchema,
  InternalServerExceptionSchema,
  LocationSchema,
  LocationTypeSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { DescribeAcceleratorOfferingsModel } from './model'

export const describeAcceleratorOfferings = new Elysia()
  .model({
    AcceleratorTypeName: AcceleratorTypeNameSchema,
    AcceleratorTypeOffering: AcceleratorTypeOfferingSchema,
    AcceleratorTypeOfferingList: AcceleratorTypeOfferingListSchema,
    BadRequestException: BadRequestExceptionSchema,
    DescribeAcceleratorOfferingsResponse: DescribeAcceleratorOfferingsResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    Location: LocationSchema,
    LocationType: LocationTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/describe-accelerator-offerings', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DescribeAcceleratorOfferingsModel.DescribeAcceleratorOfferingsHeaders,
    body: DescribeAcceleratorOfferingsModel.DescribeAcceleratorOfferingsBody,
    response: {
      200: 'DescribeAcceleratorOfferingsResponse',
      480: 'BadRequestException',
      481: 'ResourceNotFoundException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        '<p> Describes the locations in which a given accelerator type or set of types is present in a given region. </p> <p> February 15, 2023: Starting April 15, 2023, AWS will not onboard new customers to Amazon Elastic Inference (EI), and will help current customers migrate their workloads to options that offer better price and performance. After April 15, 2023, new customers will not be able to launch instances with Amazon EI accelerators in Amazon SageMaker, Amazon ECS, or Amazon EC2. However, customers who have used Amazon EI at least once during the past 30-day period are considered current customers and will be able to continue using the service. </p>',
      operationId: 'DescribeAcceleratorOfferings',
    },
  })
