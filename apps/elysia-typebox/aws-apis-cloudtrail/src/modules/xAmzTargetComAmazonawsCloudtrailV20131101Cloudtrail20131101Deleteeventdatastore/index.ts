import { Elysia } from 'elysia'
import {
  ChannelExistsForEDSExceptionSchema,
  DeleteEventDataStoreRequestSchema,
  DeleteEventDataStoreResponseSchema,
  EventDataStoreARNInvalidExceptionSchema,
  EventDataStoreArnSchema,
  EventDataStoreHasOngoingImportExceptionSchema,
  EventDataStoreNotFoundExceptionSchema,
  EventDataStoreTerminationProtectedExceptionSchema,
  InactiveEventDataStoreExceptionSchema,
  InsufficientDependencyServiceAccessPermissionExceptionSchema,
  InvalidParameterExceptionSchema,
  NoManagementAccountSLRExistsExceptionSchema,
  NotOrganizationMasterAccountExceptionSchema,
  OperationNotPermittedExceptionSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101DeleteeventdatastoreModel } from './model'

export const xAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101Deleteeventdatastore =
  new Elysia()
    .model({
      ChannelExistsForEDSException: ChannelExistsForEDSExceptionSchema,
      DeleteEventDataStoreRequest: DeleteEventDataStoreRequestSchema,
      DeleteEventDataStoreResponse: DeleteEventDataStoreResponseSchema,
      EventDataStoreARNInvalidException: EventDataStoreARNInvalidExceptionSchema,
      EventDataStoreArn: EventDataStoreArnSchema,
      EventDataStoreHasOngoingImportException: EventDataStoreHasOngoingImportExceptionSchema,
      EventDataStoreNotFoundException: EventDataStoreNotFoundExceptionSchema,
      EventDataStoreTerminationProtectedException:
        EventDataStoreTerminationProtectedExceptionSchema,
      InactiveEventDataStoreException: InactiveEventDataStoreExceptionSchema,
      InsufficientDependencyServiceAccessPermissionException:
        InsufficientDependencyServiceAccessPermissionExceptionSchema,
      InvalidParameterException: InvalidParameterExceptionSchema,
      NoManagementAccountSLRExistsException: NoManagementAccountSLRExistsExceptionSchema,
      NotOrganizationMasterAccountException: NotOrganizationMasterAccountExceptionSchema,
      OperationNotPermittedException: OperationNotPermittedExceptionSchema,
      UnsupportedOperationException: UnsupportedOperationExceptionSchema,
    })
    .post(
      '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.DeleteEventDataStore',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101DeleteeventdatastoreModel.DeleteEventDataStoreHeaders,
        body: 'DeleteEventDataStoreRequest',
        response: {
          200: 'DeleteEventDataStoreResponse',
          480: 'EventDataStoreARNInvalidException',
          481: 'EventDataStoreNotFoundException',
          482: 'EventDataStoreTerminationProtectedException',
          483: 'EventDataStoreHasOngoingImportException',
          484: 'InactiveEventDataStoreException',
          485: 'InvalidParameterException',
          486: 'OperationNotPermittedException',
          487: 'UnsupportedOperationException',
          488: 'NotOrganizationMasterAccountException',
          489: 'NoManagementAccountSLRExistsException',
          490: 'ChannelExistsForEDSException',
          491: 'InsufficientDependencyServiceAccessPermissionException',
        },
        detail: {
          tags: [],
          description:
            '<p>Disables the event data store specified by <code>EventDataStore</code>, which accepts an event data store ARN. After you run <code>DeleteEventDataStore</code>, the event data store enters a <code>PENDING_DELETION</code> state, and is automatically deleted after a wait period of seven days. <code>TerminationProtectionEnabled</code> must be set to <code>False</code> on the event data store; this operation cannot work if <code>TerminationProtectionEnabled</code> is <code>True</code>.</p> <p>After you run <code>DeleteEventDataStore</code> on an event data store, you cannot run <code>ListQueries</code>, <code>DescribeQuery</code>, or <code>GetQueryResults</code> on queries that are using an event data store in a <code>PENDING_DELETION</code> state. An event data store in the <code>PENDING_DELETION</code> state does not incur costs.</p>',
          operationId: 'DeleteEventDataStore',
        },
      },
    )
