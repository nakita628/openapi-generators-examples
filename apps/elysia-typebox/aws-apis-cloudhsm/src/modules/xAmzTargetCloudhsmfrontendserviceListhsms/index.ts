import { Elysia } from 'elysia'
import {
  CloudHsmInternalExceptionSchema,
  CloudHsmServiceExceptionSchema,
  HsmArnSchema,
  HsmListSchema,
  InvalidRequestExceptionSchema,
  ListHsmsRequestSchema,
  ListHsmsResponseSchema,
  PaginationTokenSchema,
} from '../../components/schemas'
import { XAmzTargetCloudhsmfrontendserviceListhsmsModel } from './model'

export const xAmzTargetCloudhsmfrontendserviceListhsms = new Elysia()
  .model({
    CloudHsmInternalException: CloudHsmInternalExceptionSchema,
    CloudHsmServiceException: CloudHsmServiceExceptionSchema,
    HsmArn: HsmArnSchema,
    HsmList: HsmListSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListHsmsRequest: ListHsmsRequestSchema,
    ListHsmsResponse: ListHsmsResponseSchema,
    PaginationToken: PaginationTokenSchema,
  })
  .post('/#X-Amz-Target=CloudHsmFrontendService.ListHsms', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCloudhsmfrontendserviceListhsmsModel.ListHsmsHeaders,
    body: 'ListHsmsRequest',
    response: {
      200: 'ListHsmsResponse',
      480: 'CloudHsmServiceException',
      481: 'CloudHsmInternalException',
      482: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>This is documentation for <b>AWS CloudHSM Classic</b>. For more information, see <a href="http://aws.amazon.com/cloudhsm/faqs-classic/">AWS CloudHSM Classic FAQs</a>, the <a href="https://docs.aws.amazon.com/cloudhsm/classic/userguide/">AWS CloudHSM Classic User Guide</a>, and the <a href="https://docs.aws.amazon.com/cloudhsm/classic/APIReference/">AWS CloudHSM Classic API Reference</a>.</p> <p> <b>For information about the current version of AWS CloudHSM</b>, see <a href="http://aws.amazon.com/cloudhsm/">AWS CloudHSM</a>, the <a href="https://docs.aws.amazon.com/cloudhsm/latest/userguide/">AWS CloudHSM User Guide</a>, and the <a href="https://docs.aws.amazon.com/cloudhsm/latest/APIReference/">AWS CloudHSM API Reference</a>.</p> <p>Retrieves the identifiers of all of the HSMs provisioned for the current customer.</p> <p>This operation supports pagination with the use of the <code>NextToken</code> member. If more results are available, the <code>NextToken</code> member of the response contains a token that you pass in the next call to <code>ListHsms</code> to retrieve the next set of items.</p>',
      operationId: 'ListHsms',
    },
  })
