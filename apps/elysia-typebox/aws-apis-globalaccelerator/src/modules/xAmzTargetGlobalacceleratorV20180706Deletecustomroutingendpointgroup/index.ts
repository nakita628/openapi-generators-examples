import { Elysia, t } from 'elysia'
import {
  DeleteCustomRoutingEndpointGroupRequestSchema,
  EndpointGroupNotFoundExceptionSchema,
  GenericStringSchema,
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetGlobalacceleratorV20180706DeletecustomroutingendpointgroupModel } from './model'

export const xAmzTargetGlobalacceleratorV20180706Deletecustomroutingendpointgroup = new Elysia()
  .model({
    DeleteCustomRoutingEndpointGroupRequest: DeleteCustomRoutingEndpointGroupRequestSchema,
    EndpointGroupNotFoundException: EndpointGroupNotFoundExceptionSchema,
    GenericString: GenericStringSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingEndpointGroup',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetGlobalacceleratorV20180706DeletecustomroutingendpointgroupModel.DeleteCustomRoutingEndpointGroupHeaders,
      body: 'DeleteCustomRoutingEndpointGroupRequest',
      response: {
        200: t.Void(),
        480: 'InvalidArgumentException',
        481: 'EndpointGroupNotFoundException',
        482: 'InternalServiceErrorException',
      },
      detail: {
        tags: [],
        description: 'Delete an endpoint group from a listener for a custom routing accelerator.',
        operationId: 'DeleteCustomRoutingEndpointGroup',
      },
    },
  )
