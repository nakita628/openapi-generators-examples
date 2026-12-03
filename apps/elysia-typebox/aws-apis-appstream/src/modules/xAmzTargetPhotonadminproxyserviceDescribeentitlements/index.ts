import { Elysia } from 'elysia'
import {
  AppVisibilitySchema,
  DescribeEntitlementsRequestSchema,
  DescribeEntitlementsResultSchema,
  DescriptionSchema,
  EntitlementSchema,
  EntitlementAttributeSchema,
  EntitlementAttributeListSchema,
  EntitlementListSchema,
  EntitlementNotFoundExceptionSchema,
  IntegerSchema,
  NameSchema,
  OperationNotPermittedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetPhotonadminproxyserviceDescribeentitlementsModel } from './model'

export const xAmzTargetPhotonadminproxyserviceDescribeentitlements = new Elysia()
  .model({
    AppVisibility: AppVisibilitySchema,
    DescribeEntitlementsRequest: DescribeEntitlementsRequestSchema,
    DescribeEntitlementsResult: DescribeEntitlementsResultSchema,
    Description: DescriptionSchema,
    Entitlement: EntitlementSchema,
    EntitlementAttribute: EntitlementAttributeSchema,
    EntitlementAttributeList: EntitlementAttributeListSchema,
    EntitlementList: EntitlementListSchema,
    EntitlementNotFoundException: EntitlementNotFoundExceptionSchema,
    Integer: IntegerSchema,
    Name: NameSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=PhotonAdminProxyService.DescribeEntitlements', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetPhotonadminproxyserviceDescribeentitlementsModel.DescribeEntitlementsHeaders,
    body: 'DescribeEntitlementsRequest',
    response: {
      200: 'DescribeEntitlementsResult',
      480: 'OperationNotPermittedException',
      481: 'ResourceNotFoundException',
      482: 'EntitlementNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Retrieves a list that describes one of more entitlements.',
      operationId: 'DescribeEntitlements',
    },
  })
