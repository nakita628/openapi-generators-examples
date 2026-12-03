import { Elysia } from 'elysia'
import {
  ClientLimitExceededExceptionSchema,
  FragmentNumberStringSchema,
  GetMediaForFragmentListOutputSchema,
  InvalidArgumentExceptionSchema,
  NotAuthorizedExceptionSchema,
  PayloadSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { GetmediaforfragmentlistModel } from './model'

export const getmediaforfragmentlist = new Elysia()
  .model({
    ClientLimitExceededException: ClientLimitExceededExceptionSchema,
    FragmentNumberString: FragmentNumberStringSchema,
    GetMediaForFragmentListOutput: GetMediaForFragmentListOutputSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    Payload: PayloadSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/getMediaForFragmentList', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GetmediaforfragmentlistModel.GetMediaForFragmentListHeaders,
    body: GetmediaforfragmentlistModel.GetMediaForFragmentListBody,
    response: {
      200: 'GetMediaForFragmentListOutput',
      480: 'ResourceNotFoundException',
      481: 'InvalidArgumentException',
      482: 'ClientLimitExceededException',
      483: 'NotAuthorizedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Gets media for a list of fragments (specified by fragment number) from the archived data in an Amazon Kinesis video stream.</p> <note> <p>You must first call the <code>GetDataEndpoint</code> API to get an endpoint. Then send the <code>GetMediaForFragmentList</code> requests to this endpoint using the <a href="https://docs.aws.amazon.com/cli/latest/reference/">--endpoint-url parameter</a>. </p> </note> <p>For limits, see <a href="http://docs.aws.amazon.com/kinesisvideostreams/latest/dg/limits.html">Kinesis Video Streams Limits</a>.</p> <important> <p>If an error is thrown after invoking a Kinesis Video Streams archived media API, in addition to the HTTP status code and the response body, it includes the following pieces of information: </p> <ul> <li> <p> <code>x-amz-ErrorType</code> HTTP header – contains a more specific error type in addition to what the HTTP status code provides. </p> </li> <li> <p> <code>x-amz-RequestId</code> HTTP header – if you want to report an issue to AWS, the support team can better diagnose the problem if given the Request Id.</p> </li> </ul> <p>Both the HTTP status code and the ErrorType header can be utilized to make programmatic decisions about whether errors are retry-able and under what conditions, as well as provide information on what actions the client programmer might need to take in order to successfully try again.</p> <p>For more information, see the <b>Errors</b> section at the bottom of this topic, as well as <a href="https://docs.aws.amazon.com/kinesisvideostreams/latest/dg/CommonErrors.html">Common Errors</a>. </p> </important>',
      operationId: 'GetMediaForFragmentList',
    },
  })
