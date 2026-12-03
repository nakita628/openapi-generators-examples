import { Elysia } from 'elysia'
import {
  GetMobileSdkReleaseRequestSchema,
  GetMobileSdkReleaseResponseSchema,
  MobileSdkReleaseSchema,
  PlatformSchema,
  ReleaseNotesSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  TimestampSchema,
  VersionKeyStringSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidOperationExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFNonexistentItemExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswaf20190729GetmobilesdkreleaseModel } from './model'

export const xAmzTargetAwswaf20190729Getmobilesdkrelease = new Elysia()
  .model({
    GetMobileSdkReleaseRequest: GetMobileSdkReleaseRequestSchema,
    GetMobileSdkReleaseResponse: GetMobileSdkReleaseResponseSchema,
    MobileSdkRelease: MobileSdkReleaseSchema,
    Platform: PlatformSchema,
    ReleaseNotes: ReleaseNotesSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    Timestamp: TimestampSchema,
    VersionKeyString: VersionKeyStringSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidOperationException: WAFInvalidOperationExceptionSchema,
    WAFInvalidParameterException: WAFInvalidParameterExceptionSchema,
    WAFNonexistentItemException: WAFNonexistentItemExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSWAF_20190729.GetMobileSdkRelease', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwswaf20190729GetmobilesdkreleaseModel.GetMobileSdkReleaseHeaders,
    body: 'GetMobileSdkReleaseRequest',
    response: {
      200: 'GetMobileSdkReleaseResponse',
      480: 'WAFInternalErrorException',
      481: 'WAFNonexistentItemException',
      482: 'WAFInvalidParameterException',
      483: 'WAFInvalidOperationException',
    },
    detail: {
      tags: [],
      description:
        '<p>Retrieves information for the specified mobile SDK release, including release notes and tags.</p> <p>The mobile SDK is not generally available. Customers who have access to the mobile SDK can use it to establish and manage WAF tokens for use in HTTP(S) requests from a mobile device to WAF. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-application-integration.html">WAF client application integration</a> in the <i>WAF Developer Guide</i>.</p>',
      operationId: 'GetMobileSdkRelease',
    },
  })
