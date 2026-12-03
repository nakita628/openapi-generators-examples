import { Elysia } from 'elysia'
import {
  AcceleratorNotFoundExceptionSchema,
  CustomRoutingAcceleratorAttributesSchema,
  DescribeCustomRoutingAcceleratorAttributesRequestSchema,
  DescribeCustomRoutingAcceleratorAttributesResponseSchema,
  GenericBooleanSchema,
  GenericStringSchema,
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetGlobalacceleratorV20180706DescribecustomroutingacceleratorattributesModel } from './model'

export const xAmzTargetGlobalacceleratorV20180706Describecustomroutingacceleratorattributes =
  new Elysia()
    .model({
      AcceleratorNotFoundException: AcceleratorNotFoundExceptionSchema,
      CustomRoutingAcceleratorAttributes: CustomRoutingAcceleratorAttributesSchema,
      DescribeCustomRoutingAcceleratorAttributesRequest:
        DescribeCustomRoutingAcceleratorAttributesRequestSchema,
      DescribeCustomRoutingAcceleratorAttributesResponse:
        DescribeCustomRoutingAcceleratorAttributesResponseSchema,
      GenericBoolean: GenericBooleanSchema,
      GenericString: GenericStringSchema,
      InternalServiceErrorException: InternalServiceErrorExceptionSchema,
      InvalidArgumentException: InvalidArgumentExceptionSchema,
    })
    .post(
      '/#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAcceleratorAttributes',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetGlobalacceleratorV20180706DescribecustomroutingacceleratorattributesModel.DescribeCustomRoutingAcceleratorAttributesHeaders,
        body: 'DescribeCustomRoutingAcceleratorAttributesRequest',
        response: {
          200: 'DescribeCustomRoutingAcceleratorAttributesResponse',
          480: 'AcceleratorNotFoundException',
          481: 'InternalServiceErrorException',
          482: 'InvalidArgumentException',
        },
        detail: {
          tags: [],
          description: 'Describe the attributes of a custom routing accelerator. ',
          operationId: 'DescribeCustomRoutingAcceleratorAttributes',
        },
      },
    )
