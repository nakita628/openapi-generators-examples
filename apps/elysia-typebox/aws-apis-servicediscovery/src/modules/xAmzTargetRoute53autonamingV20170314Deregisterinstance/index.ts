import { Elysia } from 'elysia'
import {
  DeregisterInstanceRequestSchema,
  DeregisterInstanceResponseSchema,
  DuplicateRequestSchema,
  InstanceNotFoundSchema,
  InvalidInputSchema,
  OperationIdSchema,
  ResourceIdSchema,
  ResourceInUseSchema,
  ServiceNotFoundSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53autonamingV20170314DeregisterinstanceModel } from './model'

export const xAmzTargetRoute53autonamingV20170314Deregisterinstance = new Elysia()
  .model({
    DeregisterInstanceRequest: DeregisterInstanceRequestSchema,
    DeregisterInstanceResponse: DeregisterInstanceResponseSchema,
    DuplicateRequest: DuplicateRequestSchema,
    InstanceNotFound: InstanceNotFoundSchema,
    InvalidInput: InvalidInputSchema,
    OperationId: OperationIdSchema,
    ResourceId: ResourceIdSchema,
    ResourceInUse: ResourceInUseSchema,
    ServiceNotFound: ServiceNotFoundSchema,
  })
  .post(
    '/#X-Amz-Target=Route53AutoNaming_v20170314.DeregisterInstance',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetRoute53autonamingV20170314DeregisterinstanceModel.DeregisterInstanceHeaders,
      body: 'DeregisterInstanceRequest',
      response: {
        200: 'DeregisterInstanceResponse',
        480: 'DuplicateRequest',
        481: 'InvalidInput',
        482: 'InstanceNotFound',
        483: 'ResourceInUse',
        484: 'ServiceNotFound',
      },
      detail: {
        tags: [],
        description:
          'Deletes the Amazon Route 53 DNS records and health check, if any, that Cloud Map created for the specified instance.',
        operationId: 'DeregisterInstance',
      },
    },
  )
