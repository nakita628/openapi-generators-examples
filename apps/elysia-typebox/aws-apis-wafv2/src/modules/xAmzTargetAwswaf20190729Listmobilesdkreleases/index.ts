import { Elysia } from 'elysia'
import {
  ListMobileSdkReleasesRequestSchema,
  ListMobileSdkReleasesResponseSchema,
  NextMarkerSchema,
  PaginationLimitSchema,
  PlatformSchema,
  ReleaseSummariesSchema,
  ReleaseSummarySchema,
  TimestampSchema,
  VersionKeyStringSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidOperationExceptionSchema,
  WAFInvalidParameterExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswaf20190729ListmobilesdkreleasesModel } from './model'

export const xAmzTargetAwswaf20190729Listmobilesdkreleases = new Elysia()
  .model({
    ListMobileSdkReleasesRequest: ListMobileSdkReleasesRequestSchema,
    ListMobileSdkReleasesResponse: ListMobileSdkReleasesResponseSchema,
    NextMarker: NextMarkerSchema,
    PaginationLimit: PaginationLimitSchema,
    Platform: PlatformSchema,
    ReleaseSummaries: ReleaseSummariesSchema,
    ReleaseSummary: ReleaseSummarySchema,
    Timestamp: TimestampSchema,
    VersionKeyString: VersionKeyStringSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidOperationException: WAFInvalidOperationExceptionSchema,
    WAFInvalidParameterException: WAFInvalidParameterExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSWAF_20190729.ListMobileSdkReleases', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwswaf20190729ListmobilesdkreleasesModel.ListMobileSdkReleasesHeaders,
    body: 'ListMobileSdkReleasesRequest',
    response: {
      200: 'ListMobileSdkReleasesResponse',
      480: 'WAFInternalErrorException',
      481: 'WAFInvalidParameterException',
      482: 'WAFInvalidOperationException',
    },
    detail: {
      tags: [],
      description:
        '<p>Retrieves a list of the available releases for the mobile SDK and the specified device platform. </p> <p>The mobile SDK is not generally available. Customers who have access to the mobile SDK can use it to establish and manage WAF tokens for use in HTTP(S) requests from a mobile device to WAF. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-application-integration.html">WAF client application integration</a> in the <i>WAF Developer Guide</i>.</p>',
      operationId: 'ListMobileSdkReleases',
    },
  })
