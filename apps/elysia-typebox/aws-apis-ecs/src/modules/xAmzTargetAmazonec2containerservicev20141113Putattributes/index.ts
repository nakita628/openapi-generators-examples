import { Elysia } from 'elysia'
import {
  AttributeSchema,
  AttributeLimitExceededExceptionSchema,
  AttributesSchema,
  ClusterNotFoundExceptionSchema,
  InvalidParameterExceptionSchema,
  PutAttributesRequestSchema,
  PutAttributesResponseSchema,
  StringSchema,
  TargetNotFoundExceptionSchema,
  TargetTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerservicev20141113PutattributesModel } from './model'

export const xAmzTargetAmazonec2containerservicev20141113Putattributes = new Elysia()
  .model({
    Attribute: AttributeSchema,
    AttributeLimitExceededException: AttributeLimitExceededExceptionSchema,
    Attributes: AttributesSchema,
    ClusterNotFoundException: ClusterNotFoundExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    PutAttributesRequest: PutAttributesRequestSchema,
    PutAttributesResponse: PutAttributesResponseSchema,
    String: StringSchema,
    TargetNotFoundException: TargetNotFoundExceptionSchema,
    TargetType: TargetTypeSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.PutAttributes',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers: XAmzTargetAmazonec2containerservicev20141113PutattributesModel.PutAttributesHeaders,
      body: 'PutAttributesRequest',
      response: {
        200: 'PutAttributesResponse',
        480: 'ClusterNotFoundException',
        481: 'TargetNotFoundException',
        482: 'AttributeLimitExceededException',
        483: 'InvalidParameterException',
      },
      detail: {
        tags: [],
        description:
          'Create or update an attribute on an Amazon ECS resource. If the attribute doesn\'t exist, it\'s created. If the attribute exists, its value is replaced with the specified value. To delete an attribute, use <a>DeleteAttributes</a>. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-placement-constraints.html#attributes">Attributes</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
        operationId: 'PutAttributes',
      },
    },
  )
