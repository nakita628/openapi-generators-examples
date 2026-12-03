import { Elysia } from 'elysia'
import {
  ConcurrentUpdateExceptionSchema,
  DescribeScalableTargetsRequestSchema,
  DescribeScalableTargetsResponseSchema,
  InternalServiceExceptionSchema,
  InvalidNextTokenExceptionSchema,
  MaxResultsSchema,
  ResourceCapacitySchema,
  ResourceIdMaxLen1600Schema,
  ResourceIdsMaxLen1600Schema,
  ScalableDimensionSchema,
  ScalableTargetSchema,
  ScalableTargetsSchema,
  ScalingSuspendedSchema,
  ServiceNamespaceSchema,
  SuspendedStateSchema,
  TimestampTypeSchema,
  ValidationExceptionSchema,
  XmlStringSchema,
} from '../../components/schemas'
import { XAmzTargetAnyscalefrontendserviceDescribescalabletargetsModel } from './model'

export const xAmzTargetAnyscalefrontendserviceDescribescalabletargets = new Elysia()
  .model({
    ConcurrentUpdateException: ConcurrentUpdateExceptionSchema,
    DescribeScalableTargetsRequest: DescribeScalableTargetsRequestSchema,
    DescribeScalableTargetsResponse: DescribeScalableTargetsResponseSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    MaxResults: MaxResultsSchema,
    ResourceCapacity: ResourceCapacitySchema,
    ResourceIdMaxLen1600: ResourceIdMaxLen1600Schema,
    ResourceIdsMaxLen1600: ResourceIdsMaxLen1600Schema,
    ScalableDimension: ScalableDimensionSchema,
    ScalableTarget: ScalableTargetSchema,
    ScalableTargets: ScalableTargetsSchema,
    ScalingSuspended: ScalingSuspendedSchema,
    ServiceNamespace: ServiceNamespaceSchema,
    SuspendedState: SuspendedStateSchema,
    TimestampType: TimestampTypeSchema,
    ValidationException: ValidationExceptionSchema,
    XmlString: XmlStringSchema,
  })
  .post(
    '/#X-Amz-Target=AnyScaleFrontendService.DescribeScalableTargets',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAnyscalefrontendserviceDescribescalabletargetsModel.DescribeScalableTargetsQuery,
      headers:
        XAmzTargetAnyscalefrontendserviceDescribescalabletargetsModel.DescribeScalableTargetsHeaders,
      body: 'DescribeScalableTargetsRequest',
      response: {
        200: 'DescribeScalableTargetsResponse',
        480: 'ValidationException',
        481: 'InvalidNextTokenException',
        482: 'ConcurrentUpdateException',
        483: 'InternalServiceException',
      },
      detail: {
        tags: [],
        description:
          '<p>Gets information about the scalable targets in the specified namespace.</p> <p>You can filter the results using <code>ResourceIds</code> and <code>ScalableDimension</code>.</p>',
        operationId: 'DescribeScalableTargets',
      },
    },
  )
