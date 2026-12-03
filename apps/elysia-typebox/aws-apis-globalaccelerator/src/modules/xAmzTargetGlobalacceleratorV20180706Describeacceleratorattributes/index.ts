import { Elysia } from 'elysia'
import {
  AcceleratorAttributesSchema,
  AcceleratorNotFoundExceptionSchema,
  DescribeAcceleratorAttributesRequestSchema,
  DescribeAcceleratorAttributesResponseSchema,
  GenericBooleanSchema,
  GenericStringSchema,
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetGlobalacceleratorV20180706DescribeacceleratorattributesModel } from './model'

export const xAmzTargetGlobalacceleratorV20180706Describeacceleratorattributes = new Elysia()
  .model({
    AcceleratorAttributes: AcceleratorAttributesSchema,
    AcceleratorNotFoundException: AcceleratorNotFoundExceptionSchema,
    DescribeAcceleratorAttributesRequest: DescribeAcceleratorAttributesRequestSchema,
    DescribeAcceleratorAttributesResponse: DescribeAcceleratorAttributesResponseSchema,
    GenericBoolean: GenericBooleanSchema,
    GenericString: GenericStringSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DescribeAcceleratorAttributes',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetGlobalacceleratorV20180706DescribeacceleratorattributesModel.DescribeAcceleratorAttributesHeaders,
      body: 'DescribeAcceleratorAttributesRequest',
      response: {
        200: 'DescribeAcceleratorAttributesResponse',
        480: 'AcceleratorNotFoundException',
        481: 'InternalServiceErrorException',
        482: 'InvalidArgumentException',
      },
      detail: {
        tags: [],
        description: 'Describe the attributes of an accelerator. ',
        operationId: 'DescribeAcceleratorAttributes',
      },
    },
  )
