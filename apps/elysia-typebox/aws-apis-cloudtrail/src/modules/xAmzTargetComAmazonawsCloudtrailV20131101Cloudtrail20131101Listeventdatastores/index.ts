import { Elysia } from 'elysia'
import {
  AdvancedEventSelectorSchema,
  AdvancedEventSelectorsSchema,
  AdvancedFieldSelectorSchema,
  AdvancedFieldSelectorsSchema,
  BooleanSchema,
  DateSchema,
  EventDataStoreSchema,
  EventDataStoreArnSchema,
  EventDataStoreNameSchema,
  EventDataStoreStatusSchema,
  EventDataStoresSchema,
  InvalidMaxResultsExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListEventDataStoresMaxResultsCountSchema,
  ListEventDataStoresRequestSchema,
  ListEventDataStoresResponseSchema,
  NoManagementAccountSLRExistsExceptionSchema,
  OperationNotPermittedExceptionSchema,
  OperatorSchema,
  OperatorValueSchema,
  PaginationTokenSchema,
  RetentionPeriodSchema,
  SelectorFieldSchema,
  SelectorNameSchema,
  TerminationProtectionEnabledSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101ListeventdatastoresModel } from './model'

export const xAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101Listeventdatastores =
  new Elysia()
    .model({
      AdvancedEventSelector: AdvancedEventSelectorSchema,
      AdvancedEventSelectors: AdvancedEventSelectorsSchema,
      AdvancedFieldSelector: AdvancedFieldSelectorSchema,
      AdvancedFieldSelectors: AdvancedFieldSelectorsSchema,
      Boolean: BooleanSchema,
      Date: DateSchema,
      EventDataStore: EventDataStoreSchema,
      EventDataStoreArn: EventDataStoreArnSchema,
      EventDataStoreName: EventDataStoreNameSchema,
      EventDataStoreStatus: EventDataStoreStatusSchema,
      EventDataStores: EventDataStoresSchema,
      InvalidMaxResultsException: InvalidMaxResultsExceptionSchema,
      InvalidNextTokenException: InvalidNextTokenExceptionSchema,
      ListEventDataStoresMaxResultsCount: ListEventDataStoresMaxResultsCountSchema,
      ListEventDataStoresRequest: ListEventDataStoresRequestSchema,
      ListEventDataStoresResponse: ListEventDataStoresResponseSchema,
      NoManagementAccountSLRExistsException: NoManagementAccountSLRExistsExceptionSchema,
      OperationNotPermittedException: OperationNotPermittedExceptionSchema,
      Operator: OperatorSchema,
      OperatorValue: OperatorValueSchema,
      PaginationToken: PaginationTokenSchema,
      RetentionPeriod: RetentionPeriodSchema,
      SelectorField: SelectorFieldSchema,
      SelectorName: SelectorNameSchema,
      TerminationProtectionEnabled: TerminationProtectionEnabledSchema,
      UnsupportedOperationException: UnsupportedOperationExceptionSchema,
    })
    .post(
      '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListEventDataStores',
      ({ query, headers, body }) => { throw new Error('Not implemented') },
      {
        query:
          XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101ListeventdatastoresModel.ListEventDataStoresQuery,
        headers:
          XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101ListeventdatastoresModel.ListEventDataStoresHeaders,
        body: 'ListEventDataStoresRequest',
        response: {
          200: 'ListEventDataStoresResponse',
          480: 'InvalidMaxResultsException',
          481: 'InvalidNextTokenException',
          482: 'OperationNotPermittedException',
          483: 'UnsupportedOperationException',
          484: 'NoManagementAccountSLRExistsException',
        },
        detail: {
          tags: [],
          description:
            'Returns information about all event data stores in the account, in the current region.',
          operationId: 'ListEventDataStores',
        },
      },
    )
