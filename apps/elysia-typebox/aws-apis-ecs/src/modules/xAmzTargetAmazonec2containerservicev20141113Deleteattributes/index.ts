import { Elysia } from 'elysia'
import {
  AttributeSchema,
  AttributesSchema,
  ClusterNotFoundExceptionSchema,
  DeleteAttributesRequestSchema,
  DeleteAttributesResponseSchema,
  InvalidParameterExceptionSchema,
  StringSchema,
  TargetNotFoundExceptionSchema,
  TargetTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerservicev20141113DeleteattributesModel } from './model'

export const xAmzTargetAmazonec2containerservicev20141113Deleteattributes = new Elysia()
  .model({
    Attribute: AttributeSchema,
    Attributes: AttributesSchema,
    ClusterNotFoundException: ClusterNotFoundExceptionSchema,
    DeleteAttributesRequest: DeleteAttributesRequestSchema,
    DeleteAttributesResponse: DeleteAttributesResponseSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    String: StringSchema,
    TargetNotFoundException: TargetNotFoundExceptionSchema,
    TargetType: TargetTypeSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DeleteAttributes',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazonec2containerservicev20141113DeleteattributesModel.DeleteAttributesHeaders,
      body: 'DeleteAttributesRequest',
      response: {
        200: 'DeleteAttributesResponse',
        480: 'ClusterNotFoundException',
        481: 'TargetNotFoundException',
        482: 'InvalidParameterException',
      },
      detail: {
        tags: [],
        description: 'Deletes one or more custom attributes from an Amazon ECS resource.',
        operationId: 'DeleteAttributes',
      },
    },
  )
