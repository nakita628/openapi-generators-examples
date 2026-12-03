import { Elysia } from 'elysia'
import {
  AttrValueSchema,
  AttributesSchema,
  GetInstanceRequestSchema,
  GetInstanceResponseSchema,
  InstanceSchema,
  InstanceNotFoundSchema,
  InvalidInputSchema,
  ResourceIdSchema,
  ServiceNotFoundSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53autonamingV20170314GetinstanceModel } from './model'

export const xAmzTargetRoute53autonamingV20170314Getinstance = new Elysia()
  .model({
    AttrValue: AttrValueSchema,
    Attributes: AttributesSchema,
    GetInstanceRequest: GetInstanceRequestSchema,
    GetInstanceResponse: GetInstanceResponseSchema,
    Instance: InstanceSchema,
    InstanceNotFound: InstanceNotFoundSchema,
    InvalidInput: InvalidInputSchema,
    ResourceId: ResourceIdSchema,
    ServiceNotFound: ServiceNotFoundSchema,
  })
  .post('/#X-Amz-Target=Route53AutoNaming_v20170314.GetInstance', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRoute53autonamingV20170314GetinstanceModel.GetInstanceHeaders,
    body: 'GetInstanceRequest',
    response: {
      200: 'GetInstanceResponse',
      480: 'InstanceNotFound',
      481: 'InvalidInput',
      482: 'ServiceNotFound',
    },
    detail: {
      tags: [],
      description: 'Gets information about a specified instance.',
      operationId: 'GetInstance',
    },
  })
