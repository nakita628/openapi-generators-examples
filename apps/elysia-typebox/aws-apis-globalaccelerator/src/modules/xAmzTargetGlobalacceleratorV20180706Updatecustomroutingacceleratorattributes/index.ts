import { Elysia } from 'elysia'
import {
  AcceleratorNotFoundExceptionSchema,
  AccessDeniedExceptionSchema,
  CustomRoutingAcceleratorAttributesSchema,
  GenericBooleanSchema,
  GenericStringSchema,
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  UpdateCustomRoutingAcceleratorAttributesRequestSchema,
  UpdateCustomRoutingAcceleratorAttributesResponseSchema,
} from '../../components/schemas'
import { XAmzTargetGlobalacceleratorV20180706UpdatecustomroutingacceleratorattributesModel } from './model'

export const xAmzTargetGlobalacceleratorV20180706Updatecustomroutingacceleratorattributes =
  new Elysia()
    .model({
      AcceleratorNotFoundException: AcceleratorNotFoundExceptionSchema,
      AccessDeniedException: AccessDeniedExceptionSchema,
      CustomRoutingAcceleratorAttributes: CustomRoutingAcceleratorAttributesSchema,
      GenericBoolean: GenericBooleanSchema,
      GenericString: GenericStringSchema,
      InternalServiceErrorException: InternalServiceErrorExceptionSchema,
      InvalidArgumentException: InvalidArgumentExceptionSchema,
      UpdateCustomRoutingAcceleratorAttributesRequest:
        UpdateCustomRoutingAcceleratorAttributesRequestSchema,
      UpdateCustomRoutingAcceleratorAttributesResponse:
        UpdateCustomRoutingAcceleratorAttributesResponseSchema,
    })
    .post(
      '/#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingAcceleratorAttributes',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetGlobalacceleratorV20180706UpdatecustomroutingacceleratorattributesModel.UpdateCustomRoutingAcceleratorAttributesHeaders,
        body: 'UpdateCustomRoutingAcceleratorAttributesRequest',
        response: {
          200: 'UpdateCustomRoutingAcceleratorAttributesResponse',
          480: 'AcceleratorNotFoundException',
          481: 'InternalServiceErrorException',
          482: 'InvalidArgumentException',
          483: 'AccessDeniedException',
        },
        detail: {
          tags: [],
          description: 'Update the attributes for a custom routing accelerator. ',
          operationId: 'UpdateCustomRoutingAcceleratorAttributes',
        },
      },
    )
