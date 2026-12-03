import { Elysia } from 'elysia'
import {
  CreateRealtimeEndpointInputSchema,
  CreateRealtimeEndpointOutputSchema,
  EntityIdSchema,
  EpochTimeSchema,
  IntegerTypeSchema,
  InternalServerExceptionSchema,
  InvalidInputExceptionSchema,
  RealtimeEndpointInfoSchema,
  RealtimeEndpointStatusSchema,
  ResourceNotFoundExceptionSchema,
  VipURLSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonml20141212CreaterealtimeendpointModel } from './model'

export const xAmzTargetAmazonml20141212Createrealtimeendpoint = new Elysia()
  .model({
    CreateRealtimeEndpointInput: CreateRealtimeEndpointInputSchema,
    CreateRealtimeEndpointOutput: CreateRealtimeEndpointOutputSchema,
    EntityId: EntityIdSchema,
    EpochTime: EpochTimeSchema,
    IntegerType: IntegerTypeSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    RealtimeEndpointInfo: RealtimeEndpointInfoSchema,
    RealtimeEndpointStatus: RealtimeEndpointStatusSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    VipURL: VipURLSchema,
  })
  .post('/#X-Amz-Target=AmazonML_20141212.CreateRealtimeEndpoint', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonml20141212CreaterealtimeendpointModel.CreateRealtimeEndpointHeaders,
    body: 'CreateRealtimeEndpointInput',
    response: {
      200: 'CreateRealtimeEndpointOutput',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Creates a real-time endpoint for the <code>MLModel</code>. The endpoint contains the URI of the <code>MLModel</code>; that is, the location to send real-time prediction requests for the specified <code>MLModel</code>.',
      operationId: 'CreateRealtimeEndpoint',
    },
  })
