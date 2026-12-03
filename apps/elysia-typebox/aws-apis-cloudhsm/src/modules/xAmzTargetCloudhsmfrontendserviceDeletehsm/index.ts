import { Elysia } from 'elysia'
import {
  CloudHsmInternalExceptionSchema,
  CloudHsmServiceExceptionSchema,
  DeleteHsmRequestSchema,
  DeleteHsmResponseSchema,
  HsmArnSchema,
  InvalidRequestExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetCloudhsmfrontendserviceDeletehsmModel } from './model'

export const xAmzTargetCloudhsmfrontendserviceDeletehsm = new Elysia()
  .model({
    CloudHsmInternalException: CloudHsmInternalExceptionSchema,
    CloudHsmServiceException: CloudHsmServiceExceptionSchema,
    DeleteHsmRequest: DeleteHsmRequestSchema,
    DeleteHsmResponse: DeleteHsmResponseSchema,
    HsmArn: HsmArnSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=CloudHsmFrontendService.DeleteHsm', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCloudhsmfrontendserviceDeletehsmModel.DeleteHsmHeaders,
    body: 'DeleteHsmRequest',
    response: {
      200: 'DeleteHsmResponse',
      480: 'CloudHsmServiceException',
      481: 'CloudHsmInternalException',
      482: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>This is documentation for <b>AWS CloudHSM Classic</b>. For more information, see <a href="http://aws.amazon.com/cloudhsm/faqs-classic/">AWS CloudHSM Classic FAQs</a>, the <a href="https://docs.aws.amazon.com/cloudhsm/classic/userguide/">AWS CloudHSM Classic User Guide</a>, and the <a href="https://docs.aws.amazon.com/cloudhsm/classic/APIReference/">AWS CloudHSM Classic API Reference</a>.</p> <p> <b>For information about the current version of AWS CloudHSM</b>, see <a href="http://aws.amazon.com/cloudhsm/">AWS CloudHSM</a>, the <a href="https://docs.aws.amazon.com/cloudhsm/latest/userguide/">AWS CloudHSM User Guide</a>, and the <a href="https://docs.aws.amazon.com/cloudhsm/latest/APIReference/">AWS CloudHSM API Reference</a>.</p> <p>Deletes an HSM. After completion, this operation cannot be undone and your key material cannot be recovered.</p>',
      operationId: 'DeleteHsm',
    },
  })
