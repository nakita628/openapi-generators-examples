import { Elysia } from 'elysia'
import {
  ClientLimitExceededExceptionSchema,
  FragmentSchema,
  FragmentListSchema,
  FragmentNumberStringSchema,
  FragmentSelectorTypeSchema,
  InvalidArgumentExceptionSchema,
  ListFragmentsOutputSchema,
  LongSchema,
  NextTokenSchema,
  NotAuthorizedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TimestampSchema,
  TimestampRangeSchema,
} from '../../components/schemas'
import { ListfragmentsModel } from './model'

export const listfragments = new Elysia()
  .model({
    ClientLimitExceededException: ClientLimitExceededExceptionSchema,
    Fragment: FragmentSchema,
    FragmentList: FragmentListSchema,
    FragmentNumberString: FragmentNumberStringSchema,
    FragmentSelectorType: FragmentSelectorTypeSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    ListFragmentsOutput: ListFragmentsOutputSchema,
    Long: LongSchema,
    NextToken: NextTokenSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Timestamp: TimestampSchema,
    TimestampRange: TimestampRangeSchema,
  })
  .post('/listFragments', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListfragmentsModel.ListFragmentsQuery,
    headers: ListfragmentsModel.ListFragmentsHeaders,
    body: ListfragmentsModel.ListFragmentsBody,
    response: {
      200: 'ListFragmentsOutput',
      480: 'ResourceNotFoundException',
      481: 'InvalidArgumentException',
      482: 'ClientLimitExceededException',
      483: 'NotAuthorizedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of <a>Fragment</a> objects from the specified stream and timestamp range within the archived data.</p> <p>Listing fragments is eventually consistent. This means that even if the producer receives an acknowledgment that a fragment is persisted, the result might not be returned immediately from a request to <code>ListFragments</code>. However, results are typically available in less than one second.</p> <note> <p>You must first call the <code>GetDataEndpoint</code> API to get an endpoint. Then send the <code>ListFragments</code> requests to this endpoint using the <a href="https://docs.aws.amazon.com/cli/latest/reference/">--endpoint-url parameter</a>. </p> </note> <important> <p>If an error is thrown after invoking a Kinesis Video Streams archived media API, in addition to the HTTP status code and the response body, it includes the following pieces of information: </p> <ul> <li> <p> <code>x-amz-ErrorType</code> HTTP header – contains a more specific error type in addition to what the HTTP status code provides. </p> </li> <li> <p> <code>x-amz-RequestId</code> HTTP header – if you want to report an issue to AWS, the support team can better diagnose the problem if given the Request Id.</p> </li> </ul> <p>Both the HTTP status code and the ErrorType header can be utilized to make programmatic decisions about whether errors are retry-able and under what conditions, as well as provide information on what actions the client programmer might need to take in order to successfully try again.</p> <p>For more information, see the <b>Errors</b> section at the bottom of this topic, as well as <a href="https://docs.aws.amazon.com/kinesisvideostreams/latest/dg/CommonErrors.html">Common Errors</a>. </p> </important>',
      operationId: 'ListFragments',
    },
  })
