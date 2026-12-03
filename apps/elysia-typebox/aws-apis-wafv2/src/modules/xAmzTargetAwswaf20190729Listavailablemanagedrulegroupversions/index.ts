import { Elysia } from 'elysia'
import {
  EntityNameSchema,
  ListAvailableManagedRuleGroupVersionsRequestSchema,
  ListAvailableManagedRuleGroupVersionsResponseSchema,
  ManagedRuleGroupVersionSchema,
  ManagedRuleGroupVersionsSchema,
  NextMarkerSchema,
  PaginationLimitSchema,
  ScopeSchema,
  TimestampSchema,
  VendorNameSchema,
  VersionKeyStringSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidOperationExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFNonexistentItemExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswaf20190729ListavailablemanagedrulegroupversionsModel } from './model'

export const xAmzTargetAwswaf20190729Listavailablemanagedrulegroupversions = new Elysia()
  .model({
    EntityName: EntityNameSchema,
    ListAvailableManagedRuleGroupVersionsRequest:
      ListAvailableManagedRuleGroupVersionsRequestSchema,
    ListAvailableManagedRuleGroupVersionsResponse:
      ListAvailableManagedRuleGroupVersionsResponseSchema,
    ManagedRuleGroupVersion: ManagedRuleGroupVersionSchema,
    ManagedRuleGroupVersions: ManagedRuleGroupVersionsSchema,
    NextMarker: NextMarkerSchema,
    PaginationLimit: PaginationLimitSchema,
    Scope: ScopeSchema,
    Timestamp: TimestampSchema,
    VendorName: VendorNameSchema,
    VersionKeyString: VersionKeyStringSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidOperationException: WAFInvalidOperationExceptionSchema,
    WAFInvalidParameterException: WAFInvalidParameterExceptionSchema,
    WAFNonexistentItemException: WAFNonexistentItemExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroupVersions',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwswaf20190729ListavailablemanagedrulegroupversionsModel.ListAvailableManagedRuleGroupVersionsHeaders,
      body: 'ListAvailableManagedRuleGroupVersionsRequest',
      response: {
        200: 'ListAvailableManagedRuleGroupVersionsResponse',
        480: 'WAFInternalErrorException',
        481: 'WAFInvalidParameterException',
        482: 'WAFNonexistentItemException',
        483: 'WAFInvalidOperationException',
      },
      detail: {
        tags: [],
        description:
          'Returns a list of the available versions for the specified managed rule group. ',
        operationId: 'ListAvailableManagedRuleGroupVersions',
      },
    },
  )
