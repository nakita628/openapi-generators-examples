import { Elysia } from 'elysia'
import {
  AcceleratorAttributesSchema,
  AcceleratorNotFoundExceptionSchema,
  AccessDeniedExceptionSchema,
  GenericBooleanSchema,
  GenericStringSchema,
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  UpdateAcceleratorAttributesRequestSchema,
  UpdateAcceleratorAttributesResponseSchema,
} from '../../components/schemas'
import { XAmzTargetGlobalacceleratorV20180706UpdateacceleratorattributesModel } from './model'

export const xAmzTargetGlobalacceleratorV20180706Updateacceleratorattributes = new Elysia()
  .model({
    AcceleratorAttributes: AcceleratorAttributesSchema,
    AcceleratorNotFoundException: AcceleratorNotFoundExceptionSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    GenericBoolean: GenericBooleanSchema,
    GenericString: GenericStringSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    UpdateAcceleratorAttributesRequest: UpdateAcceleratorAttributesRequestSchema,
    UpdateAcceleratorAttributesResponse: UpdateAcceleratorAttributesResponseSchema,
  })
  .post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.UpdateAcceleratorAttributes',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetGlobalacceleratorV20180706UpdateacceleratorattributesModel.UpdateAcceleratorAttributesHeaders,
      body: 'UpdateAcceleratorAttributesRequest',
      response: {
        200: 'UpdateAcceleratorAttributesResponse',
        480: 'AcceleratorNotFoundException',
        481: 'InternalServiceErrorException',
        482: 'InvalidArgumentException',
        483: 'AccessDeniedException',
      },
      detail: {
        tags: [],
        description: 'Update the attributes for an accelerator. ',
        operationId: 'UpdateAcceleratorAttributes',
      },
    },
  )
