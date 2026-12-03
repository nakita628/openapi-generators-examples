import { Elysia } from 'elysia'
import {
  DownloadUrlSchema,
  GenerateMobileSdkReleaseUrlRequestSchema,
  GenerateMobileSdkReleaseUrlResponseSchema,
  PlatformSchema,
  VersionKeyStringSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidOperationExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFNonexistentItemExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswaf20190729GeneratemobilesdkreleaseurlModel } from './model'

export const xAmzTargetAwswaf20190729Generatemobilesdkreleaseurl = new Elysia()
  .model({
    DownloadUrl: DownloadUrlSchema,
    GenerateMobileSdkReleaseUrlRequest: GenerateMobileSdkReleaseUrlRequestSchema,
    GenerateMobileSdkReleaseUrlResponse: GenerateMobileSdkReleaseUrlResponseSchema,
    Platform: PlatformSchema,
    VersionKeyString: VersionKeyStringSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidOperationException: WAFInvalidOperationExceptionSchema,
    WAFInvalidParameterException: WAFInvalidParameterExceptionSchema,
    WAFNonexistentItemException: WAFNonexistentItemExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSWAF_20190729.GenerateMobileSdkReleaseUrl', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAwswaf20190729GeneratemobilesdkreleaseurlModel.GenerateMobileSdkReleaseUrlHeaders,
    body: 'GenerateMobileSdkReleaseUrlRequest',
    response: {
      200: 'GenerateMobileSdkReleaseUrlResponse',
      480: 'WAFInternalErrorException',
      481: 'WAFNonexistentItemException',
      482: 'WAFInvalidParameterException',
      483: 'WAFInvalidOperationException',
    },
    detail: {
      tags: [],
      description:
        '<p>Generates a presigned download URL for the specified release of the mobile SDK.</p> <p>The mobile SDK is not generally available. Customers who have access to the mobile SDK can use it to establish and manage WAF tokens for use in HTTP(S) requests from a mobile device to WAF. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-application-integration.html">WAF client application integration</a> in the <i>WAF Developer Guide</i>.</p>',
      operationId: 'GenerateMobileSdkReleaseUrl',
    },
  })
