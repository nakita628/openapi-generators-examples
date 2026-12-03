import { Elysia, t } from 'elysia'
import {
  DeleteEndpointGroupRequestSchema,
  EndpointGroupNotFoundExceptionSchema,
  GenericStringSchema,
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetGlobalacceleratorV20180706DeleteendpointgroupModel } from './model'

export const xAmzTargetGlobalacceleratorV20180706Deleteendpointgroup = new Elysia()
  .model({
    DeleteEndpointGroupRequest: DeleteEndpointGroupRequestSchema,
    EndpointGroupNotFoundException: EndpointGroupNotFoundExceptionSchema,
    GenericString: GenericStringSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DeleteEndpointGroup',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetGlobalacceleratorV20180706DeleteendpointgroupModel.DeleteEndpointGroupHeaders,
      body: 'DeleteEndpointGroupRequest',
      response: {
        200: t.Void(),
        480: 'InvalidArgumentException',
        481: 'EndpointGroupNotFoundException',
        482: 'InternalServiceErrorException',
      },
      detail: {
        tags: [],
        description: 'Delete an endpoint group from a listener.',
        operationId: 'DeleteEndpointGroup',
      },
    },
  )
