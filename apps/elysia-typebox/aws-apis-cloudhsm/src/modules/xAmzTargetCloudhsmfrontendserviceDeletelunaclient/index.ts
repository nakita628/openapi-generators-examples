import { Elysia } from 'elysia'
import {
  ClientArnSchema,
  CloudHsmInternalExceptionSchema,
  CloudHsmServiceExceptionSchema,
  DeleteLunaClientRequestSchema,
  DeleteLunaClientResponseSchema,
  InvalidRequestExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetCloudhsmfrontendserviceDeletelunaclientModel } from './model'

export const xAmzTargetCloudhsmfrontendserviceDeletelunaclient = new Elysia()
  .model({
    ClientArn: ClientArnSchema,
    CloudHsmInternalException: CloudHsmInternalExceptionSchema,
    CloudHsmServiceException: CloudHsmServiceExceptionSchema,
    DeleteLunaClientRequest: DeleteLunaClientRequestSchema,
    DeleteLunaClientResponse: DeleteLunaClientResponseSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=CloudHsmFrontendService.DeleteLunaClient', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCloudhsmfrontendserviceDeletelunaclientModel.DeleteLunaClientHeaders,
    body: 'DeleteLunaClientRequest',
    response: {
      200: 'DeleteLunaClientResponse',
      480: 'CloudHsmServiceException',
      481: 'CloudHsmInternalException',
      482: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>This is documentation for <b>AWS CloudHSM Classic</b>. For more information, see <a href="http://aws.amazon.com/cloudhsm/faqs-classic/">AWS CloudHSM Classic FAQs</a>, the <a href="https://docs.aws.amazon.com/cloudhsm/classic/userguide/">AWS CloudHSM Classic User Guide</a>, and the <a href="https://docs.aws.amazon.com/cloudhsm/classic/APIReference/">AWS CloudHSM Classic API Reference</a>.</p> <p> <b>For information about the current version of AWS CloudHSM</b>, see <a href="http://aws.amazon.com/cloudhsm/">AWS CloudHSM</a>, the <a href="https://docs.aws.amazon.com/cloudhsm/latest/userguide/">AWS CloudHSM User Guide</a>, and the <a href="https://docs.aws.amazon.com/cloudhsm/latest/APIReference/">AWS CloudHSM API Reference</a>.</p> <p>Deletes a client.</p>',
      operationId: 'DeleteLunaClient',
    },
  })
