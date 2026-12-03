import { Elysia } from 'elysia'
import {
  DeleteServiceRequestSchema,
  DeleteServiceResponseSchema,
  InvalidInputSchema,
  ResourceIdSchema,
  ResourceInUseSchema,
  ServiceNotFoundSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53autonamingV20170314DeleteserviceModel } from './model'

export const xAmzTargetRoute53autonamingV20170314Deleteservice = new Elysia()
  .model({
    DeleteServiceRequest: DeleteServiceRequestSchema,
    DeleteServiceResponse: DeleteServiceResponseSchema,
    InvalidInput: InvalidInputSchema,
    ResourceId: ResourceIdSchema,
    ResourceInUse: ResourceInUseSchema,
    ServiceNotFound: ServiceNotFoundSchema,
  })
  .post('/#X-Amz-Target=Route53AutoNaming_v20170314.DeleteService', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRoute53autonamingV20170314DeleteserviceModel.DeleteServiceHeaders,
    body: 'DeleteServiceRequest',
    response: {
      200: 'DeleteServiceResponse',
      480: 'InvalidInput',
      481: 'ServiceNotFound',
      482: 'ResourceInUse',
    },
    detail: {
      tags: [],
      description:
        'Deletes a specified service. If the service still contains one or more registered instances, the request fails.',
      operationId: 'DeleteService',
    },
  })
