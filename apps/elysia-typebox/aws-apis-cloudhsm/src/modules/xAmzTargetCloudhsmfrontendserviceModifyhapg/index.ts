import { Elysia } from 'elysia'
import {
  CloudHsmInternalExceptionSchema,
  CloudHsmServiceExceptionSchema,
  HapgArnSchema,
  InvalidRequestExceptionSchema,
  LabelSchema,
  ModifyHapgRequestSchema,
  ModifyHapgResponseSchema,
  PartitionSerialSchema,
  PartitionSerialListSchema,
} from '../../components/schemas'
import { XAmzTargetCloudhsmfrontendserviceModifyhapgModel } from './model'

export const xAmzTargetCloudhsmfrontendserviceModifyhapg = new Elysia()
  .model({
    CloudHsmInternalException: CloudHsmInternalExceptionSchema,
    CloudHsmServiceException: CloudHsmServiceExceptionSchema,
    HapgArn: HapgArnSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    Label: LabelSchema,
    ModifyHapgRequest: ModifyHapgRequestSchema,
    ModifyHapgResponse: ModifyHapgResponseSchema,
    PartitionSerial: PartitionSerialSchema,
    PartitionSerialList: PartitionSerialListSchema,
  })
  .post('/#X-Amz-Target=CloudHsmFrontendService.ModifyHapg', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCloudhsmfrontendserviceModifyhapgModel.ModifyHapgHeaders,
    body: 'ModifyHapgRequest',
    response: {
      200: 'ModifyHapgResponse',
      480: 'CloudHsmServiceException',
      481: 'CloudHsmInternalException',
      482: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>This is documentation for <b>AWS CloudHSM Classic</b>. For more information, see <a href="http://aws.amazon.com/cloudhsm/faqs-classic/">AWS CloudHSM Classic FAQs</a>, the <a href="https://docs.aws.amazon.com/cloudhsm/classic/userguide/">AWS CloudHSM Classic User Guide</a>, and the <a href="https://docs.aws.amazon.com/cloudhsm/classic/APIReference/">AWS CloudHSM Classic API Reference</a>.</p> <p> <b>For information about the current version of AWS CloudHSM</b>, see <a href="http://aws.amazon.com/cloudhsm/">AWS CloudHSM</a>, the <a href="https://docs.aws.amazon.com/cloudhsm/latest/userguide/">AWS CloudHSM User Guide</a>, and the <a href="https://docs.aws.amazon.com/cloudhsm/latest/APIReference/">AWS CloudHSM API Reference</a>.</p> <p>Modifies an existing high-availability partition group.</p>',
      operationId: 'ModifyHapg',
    },
  })
