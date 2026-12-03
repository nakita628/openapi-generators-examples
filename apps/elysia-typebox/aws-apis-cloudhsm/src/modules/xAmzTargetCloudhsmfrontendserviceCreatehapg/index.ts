import { Elysia } from 'elysia'
import {
  CloudHsmInternalExceptionSchema,
  CloudHsmServiceExceptionSchema,
  CreateHapgRequestSchema,
  CreateHapgResponseSchema,
  HapgArnSchema,
  InvalidRequestExceptionSchema,
  LabelSchema,
} from '../../components/schemas'
import { XAmzTargetCloudhsmfrontendserviceCreatehapgModel } from './model'

export const xAmzTargetCloudhsmfrontendserviceCreatehapg = new Elysia()
  .model({
    CloudHsmInternalException: CloudHsmInternalExceptionSchema,
    CloudHsmServiceException: CloudHsmServiceExceptionSchema,
    CreateHapgRequest: CreateHapgRequestSchema,
    CreateHapgResponse: CreateHapgResponseSchema,
    HapgArn: HapgArnSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    Label: LabelSchema,
  })
  .post('/#X-Amz-Target=CloudHsmFrontendService.CreateHapg', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCloudhsmfrontendserviceCreatehapgModel.CreateHapgHeaders,
    body: 'CreateHapgRequest',
    response: {
      200: 'CreateHapgResponse',
      480: 'CloudHsmServiceException',
      481: 'CloudHsmInternalException',
      482: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>This is documentation for <b>AWS CloudHSM Classic</b>. For more information, see <a href="http://aws.amazon.com/cloudhsm/faqs-classic/">AWS CloudHSM Classic FAQs</a>, the <a href="https://docs.aws.amazon.com/cloudhsm/classic/userguide/">AWS CloudHSM Classic User Guide</a>, and the <a href="https://docs.aws.amazon.com/cloudhsm/classic/APIReference/">AWS CloudHSM Classic API Reference</a>.</p> <p> <b>For information about the current version of AWS CloudHSM</b>, see <a href="http://aws.amazon.com/cloudhsm/">AWS CloudHSM</a>, the <a href="https://docs.aws.amazon.com/cloudhsm/latest/userguide/">AWS CloudHSM User Guide</a>, and the <a href="https://docs.aws.amazon.com/cloudhsm/latest/APIReference/">AWS CloudHSM API Reference</a>.</p> <p>Creates a high-availability partition group. A high-availability partition group is a group of partitions that spans multiple physical HSMs.</p>',
      operationId: 'CreateHapg',
    },
  })
