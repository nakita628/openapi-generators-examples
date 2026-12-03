import { Elysia } from 'elysia'
import {
  ActionSchema,
  CountrySchema,
  GetSampledRequestsMaxItemsSchema,
  GetSampledRequestsRequestSchema,
  GetSampledRequestsResponseSchema,
  HTTPHeaderSchema,
  HTTPHeadersSchema,
  HTTPMethodSchema,
  HTTPRequestSchema,
  HTTPVersionSchema,
  HeaderNameSchema,
  HeaderValueSchema,
  IPStringSchema,
  PopulationSizeSchema,
  ResourceIdSchema,
  SampleWeightSchema,
  SampledHTTPRequestSchema,
  SampledHTTPRequestsSchema,
  TimeWindowSchema,
  TimestampSchema,
  URIStringSchema,
  WAFInternalErrorExceptionSchema,
  WAFNonexistentItemExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswafRegional20161128GetsampledrequestsModel } from './model'

export const xAmzTargetAwswafRegional20161128Getsampledrequests = new Elysia()
  .model({
    Action: ActionSchema,
    Country: CountrySchema,
    GetSampledRequestsMaxItems: GetSampledRequestsMaxItemsSchema,
    GetSampledRequestsRequest: GetSampledRequestsRequestSchema,
    GetSampledRequestsResponse: GetSampledRequestsResponseSchema,
    HTTPHeader: HTTPHeaderSchema,
    HTTPHeaders: HTTPHeadersSchema,
    HTTPMethod: HTTPMethodSchema,
    HTTPRequest: HTTPRequestSchema,
    HTTPVersion: HTTPVersionSchema,
    HeaderName: HeaderNameSchema,
    HeaderValue: HeaderValueSchema,
    IPString: IPStringSchema,
    PopulationSize: PopulationSizeSchema,
    ResourceId: ResourceIdSchema,
    SampleWeight: SampleWeightSchema,
    SampledHTTPRequest: SampledHTTPRequestSchema,
    SampledHTTPRequests: SampledHTTPRequestsSchema,
    TimeWindow: TimeWindowSchema,
    Timestamp: TimestampSchema,
    URIString: URIStringSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFNonexistentItemException: WAFNonexistentItemExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSWAF_Regional_20161128.GetSampledRequests', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwswafRegional20161128GetsampledrequestsModel.GetSampledRequestsHeaders,
    body: 'GetSampledRequestsRequest',
    response: {
      200: 'GetSampledRequestsResponse',
      480: 'WAFNonexistentItemException',
      481: 'WAFInternalErrorException',
    },
    detail: {
      tags: [],
      description:
        '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Gets detailed information about a specified number of requests--a sample--that AWS WAF randomly selects from among the first 5,000 requests that your AWS resource received during a time range that you choose. You can specify a sample size of up to 500 requests, and you can specify any time range in the previous three hours.</p> <p> <code>GetSampledRequests</code> returns a time range, which is usually the time range that you specified. However, if your resource (such as a CloudFront distribution) received 5,000 requests before the specified time range elapsed, <code>GetSampledRequests</code> returns an updated time range. This new time range indicates the actual period during which AWS WAF selected the requests in the sample.</p>',
      operationId: 'GetSampledRequests',
    },
  })
