import { Elysia } from 'elysia'
import {
  AdvancedEventSelectorSchema,
  AdvancedEventSelectorsSchema,
  AdvancedFieldSelectorSchema,
  AdvancedFieldSelectorsSchema,
  BooleanSchema,
  DateSchema,
  EventDataStoreARNInvalidExceptionSchema,
  EventDataStoreArnSchema,
  EventDataStoreKmsKeyIdSchema,
  EventDataStoreNameSchema,
  EventDataStoreNotFoundExceptionSchema,
  EventDataStoreStatusSchema,
  GetEventDataStoreRequestSchema,
  GetEventDataStoreResponseSchema,
  InvalidParameterExceptionSchema,
  NoManagementAccountSLRExistsExceptionSchema,
  OperationNotPermittedExceptionSchema,
  OperatorSchema,
  OperatorValueSchema,
  RetentionPeriodSchema,
  SelectorFieldSchema,
  SelectorNameSchema,
  TerminationProtectionEnabledSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101GeteventdatastoreModel } from './model'

export const xAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101Geteventdatastore =
  new Elysia()
    .model({
      AdvancedEventSelector: AdvancedEventSelectorSchema,
      AdvancedEventSelectors: AdvancedEventSelectorsSchema,
      AdvancedFieldSelector: AdvancedFieldSelectorSchema,
      AdvancedFieldSelectors: AdvancedFieldSelectorsSchema,
      Boolean: BooleanSchema,
      Date: DateSchema,
      EventDataStoreARNInvalidException: EventDataStoreARNInvalidExceptionSchema,
      EventDataStoreArn: EventDataStoreArnSchema,
      EventDataStoreKmsKeyId: EventDataStoreKmsKeyIdSchema,
      EventDataStoreName: EventDataStoreNameSchema,
      EventDataStoreNotFoundException: EventDataStoreNotFoundExceptionSchema,
      EventDataStoreStatus: EventDataStoreStatusSchema,
      GetEventDataStoreRequest: GetEventDataStoreRequestSchema,
      GetEventDataStoreResponse: GetEventDataStoreResponseSchema,
      InvalidParameterException: InvalidParameterExceptionSchema,
      NoManagementAccountSLRExistsException: NoManagementAccountSLRExistsExceptionSchema,
      OperationNotPermittedException: OperationNotPermittedExceptionSchema,
      Operator: OperatorSchema,
      OperatorValue: OperatorValueSchema,
      RetentionPeriod: RetentionPeriodSchema,
      SelectorField: SelectorFieldSchema,
      SelectorName: SelectorNameSchema,
      TerminationProtectionEnabled: TerminationProtectionEnabledSchema,
      UnsupportedOperationException: UnsupportedOperationExceptionSchema,
    })
    .post(
      '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.GetEventDataStore',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101GeteventdatastoreModel.GetEventDataStoreHeaders,
        body: 'GetEventDataStoreRequest',
        response: {
          200: 'GetEventDataStoreResponse',
          480: 'EventDataStoreARNInvalidException',
          481: 'EventDataStoreNotFoundException',
          482: 'InvalidParameterException',
          483: 'OperationNotPermittedException',
          484: 'UnsupportedOperationException',
          485: 'NoManagementAccountSLRExistsException',
        },
        detail: {
          tags: [],
          description:
            'Returns information about an event data store specified as either an ARN or the ID portion of the ARN.',
          operationId: 'GetEventDataStore',
        },
      },
    )
