import { Elysia } from 'elysia'
import {
  AttributeSchema,
  AttributesSchema,
  BoxedIntegerSchema,
  ClusterNotFoundExceptionSchema,
  InvalidParameterExceptionSchema,
  ListAttributesRequestSchema,
  ListAttributesResponseSchema,
  StringSchema,
  TargetTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerservicev20141113ListattributesModel } from './model'

export const xAmzTargetAmazonec2containerservicev20141113Listattributes = new Elysia()
  .model({
    Attribute: AttributeSchema,
    Attributes: AttributesSchema,
    BoxedInteger: BoxedIntegerSchema,
    ClusterNotFoundException: ClusterNotFoundExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListAttributesRequest: ListAttributesRequestSchema,
    ListAttributesResponse: ListAttributesResponseSchema,
    String: StringSchema,
    TargetType: TargetTypeSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.ListAttributes',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetAmazonec2containerservicev20141113ListattributesModel.ListAttributesQuery,
      headers:
        XAmzTargetAmazonec2containerservicev20141113ListattributesModel.ListAttributesHeaders,
      body: 'ListAttributesRequest',
      response: {
        200: 'ListAttributesResponse',
        480: 'ClusterNotFoundException',
        481: 'InvalidParameterException',
      },
      detail: {
        tags: [],
        description:
          'Lists the attributes for Amazon ECS resources within a specified target type and cluster. When you specify a target type and cluster, <code>ListAttributes</code> returns a list of attribute objects, one for each attribute on each resource. You can filter the list of results to a single attribute name to only return results that have that name. You can also filter the results by attribute name and value. You can do this, for example, to see which container instances in a cluster are running a Linux AMI (<code>ecs.os-type=linux</code>). ',
        operationId: 'ListAttributes',
      },
    },
  )
