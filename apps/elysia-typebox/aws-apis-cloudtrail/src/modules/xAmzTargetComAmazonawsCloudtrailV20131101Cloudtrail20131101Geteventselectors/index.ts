import { Elysia } from 'elysia'
import {
  AdvancedEventSelectorSchema,
  AdvancedEventSelectorsSchema,
  AdvancedFieldSelectorSchema,
  AdvancedFieldSelectorsSchema,
  BooleanSchema,
  CloudTrailARNInvalidExceptionSchema,
  DataResourceSchema,
  DataResourceValuesSchema,
  DataResourcesSchema,
  EventSelectorSchema,
  EventSelectorsSchema,
  ExcludeManagementEventSourcesSchema,
  GetEventSelectorsRequestSchema,
  GetEventSelectorsResponseSchema,
  InvalidTrailNameExceptionSchema,
  NoManagementAccountSLRExistsExceptionSchema,
  OperationNotPermittedExceptionSchema,
  OperatorSchema,
  OperatorValueSchema,
  ReadWriteTypeSchema,
  SelectorFieldSchema,
  SelectorNameSchema,
  StringSchema,
  TrailNotFoundExceptionSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101GeteventselectorsModel } from './model'

export const xAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101Geteventselectors =
  new Elysia()
    .model({
      AdvancedEventSelector: AdvancedEventSelectorSchema,
      AdvancedEventSelectors: AdvancedEventSelectorsSchema,
      AdvancedFieldSelector: AdvancedFieldSelectorSchema,
      AdvancedFieldSelectors: AdvancedFieldSelectorsSchema,
      Boolean: BooleanSchema,
      CloudTrailARNInvalidException: CloudTrailARNInvalidExceptionSchema,
      DataResource: DataResourceSchema,
      DataResourceValues: DataResourceValuesSchema,
      DataResources: DataResourcesSchema,
      EventSelector: EventSelectorSchema,
      EventSelectors: EventSelectorsSchema,
      ExcludeManagementEventSources: ExcludeManagementEventSourcesSchema,
      GetEventSelectorsRequest: GetEventSelectorsRequestSchema,
      GetEventSelectorsResponse: GetEventSelectorsResponseSchema,
      InvalidTrailNameException: InvalidTrailNameExceptionSchema,
      NoManagementAccountSLRExistsException: NoManagementAccountSLRExistsExceptionSchema,
      OperationNotPermittedException: OperationNotPermittedExceptionSchema,
      Operator: OperatorSchema,
      OperatorValue: OperatorValueSchema,
      ReadWriteType: ReadWriteTypeSchema,
      SelectorField: SelectorFieldSchema,
      SelectorName: SelectorNameSchema,
      String: StringSchema,
      TrailNotFoundException: TrailNotFoundExceptionSchema,
      UnsupportedOperationException: UnsupportedOperationExceptionSchema,
    })
    .post(
      '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.GetEventSelectors',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101GeteventselectorsModel.GetEventSelectorsHeaders,
        body: 'GetEventSelectorsRequest',
        response: {
          200: 'GetEventSelectorsResponse',
          480: 'TrailNotFoundException',
          481: 'InvalidTrailNameException',
          482: 'CloudTrailARNInvalidException',
          483: 'UnsupportedOperationException',
          484: 'OperationNotPermittedException',
          485: 'NoManagementAccountSLRExistsException',
        },
        detail: {
          tags: [],
          description:
            '<p>Describes the settings for the event selectors that you configured for your trail. The information returned for your event selectors includes the following:</p> <ul> <li> <p>If your event selector includes read-only events, write-only events, or all events. This applies to both management events and data events.</p> </li> <li> <p>If your event selector includes management events.</p> </li> <li> <p>If your event selector includes data events, the resources on which you are logging data events.</p> </li> </ul> <p>For more information about logging management and data events, see the following topics in the <i>CloudTrail User Guide</i>:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-management-events-with-cloudtrail.html">Logging management events for trails </a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-data-events-with-cloudtrail.html">Logging data events for trails </a> </p> </li> </ul>',
          operationId: 'GetEventSelectors',
        },
      },
    )
