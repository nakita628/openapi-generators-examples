import { Elysia } from 'elysia'
import {
  DeleteRealtimeEndpointInputSchema,
  DeleteRealtimeEndpointOutputSchema,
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
import { XAmzTargetAmazonml20141212DeleterealtimeendpointModel } from './model'

export const xAmzTargetAmazonml20141212Deleterealtimeendpoint = new Elysia()
  .model({
    DeleteRealtimeEndpointInput: DeleteRealtimeEndpointInputSchema,
    DeleteRealtimeEndpointOutput: DeleteRealtimeEndpointOutputSchema,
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
  .post('/#X-Amz-Target=AmazonML_20141212.DeleteRealtimeEndpoint', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonml20141212DeleterealtimeendpointModel.DeleteRealtimeEndpointHeaders,
    body: 'DeleteRealtimeEndpointInput',
    response: {
      200: 'DeleteRealtimeEndpointOutput',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Deletes a real time endpoint of an <code>MLModel</code>.',
      operationId: 'DeleteRealtimeEndpoint',
    },
  })
