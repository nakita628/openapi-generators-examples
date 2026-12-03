import { Elysia } from 'elysia'
import {
  CloudHsmInternalExceptionSchema,
  CloudHsmServiceExceptionSchema,
  DeleteHapgRequestSchema,
  DeleteHapgResponseSchema,
  HapgArnSchema,
  InvalidRequestExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetCloudhsmfrontendserviceDeletehapgModel } from './model'

export const xAmzTargetCloudhsmfrontendserviceDeletehapg = new Elysia()
  .model({
    CloudHsmInternalException: CloudHsmInternalExceptionSchema,
    CloudHsmServiceException: CloudHsmServiceExceptionSchema,
    DeleteHapgRequest: DeleteHapgRequestSchema,
    DeleteHapgResponse: DeleteHapgResponseSchema,
    HapgArn: HapgArnSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=CloudHsmFrontendService.DeleteHapg', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCloudhsmfrontendserviceDeletehapgModel.DeleteHapgHeaders,
    body: 'DeleteHapgRequest',
    response: {
      200: 'DeleteHapgResponse',
      480: 'CloudHsmServiceException',
      481: 'CloudHsmInternalException',
      482: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>This is documentation for <b>AWS CloudHSM Classic</b>. For more information, see <a href="http://aws.amazon.com/cloudhsm/faqs-classic/">AWS CloudHSM Classic FAQs</a>, the <a href="https://docs.aws.amazon.com/cloudhsm/classic/userguide/">AWS CloudHSM Classic User Guide</a>, and the <a href="https://docs.aws.amazon.com/cloudhsm/classic/APIReference/">AWS CloudHSM Classic API Reference</a>.</p> <p> <b>For information about the current version of AWS CloudHSM</b>, see <a href="http://aws.amazon.com/cloudhsm/">AWS CloudHSM</a>, the <a href="https://docs.aws.amazon.com/cloudhsm/latest/userguide/">AWS CloudHSM User Guide</a>, and the <a href="https://docs.aws.amazon.com/cloudhsm/latest/APIReference/">AWS CloudHSM API Reference</a>.</p> <p>Deletes a high-availability partition group.</p>',
      operationId: 'DeleteHapg',
    },
  })
