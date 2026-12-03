import { Elysia } from 'elysia'
import {
  CloudHsmInternalExceptionSchema,
  CloudHsmObjectStateSchema,
  CloudHsmServiceExceptionSchema,
  DescribeHapgRequestSchema,
  DescribeHapgResponseSchema,
  HapgArnSchema,
  HsmArnSchema,
  HsmListSchema,
  InvalidRequestExceptionSchema,
  LabelSchema,
  PartitionSerialSchema,
  PartitionSerialListSchema,
  StringSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetCloudhsmfrontendserviceDescribehapgModel } from './model'

export const xAmzTargetCloudhsmfrontendserviceDescribehapg = new Elysia()
  .model({
    CloudHsmInternalException: CloudHsmInternalExceptionSchema,
    CloudHsmObjectState: CloudHsmObjectStateSchema,
    CloudHsmServiceException: CloudHsmServiceExceptionSchema,
    DescribeHapgRequest: DescribeHapgRequestSchema,
    DescribeHapgResponse: DescribeHapgResponseSchema,
    HapgArn: HapgArnSchema,
    HsmArn: HsmArnSchema,
    HsmList: HsmListSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    Label: LabelSchema,
    PartitionSerial: PartitionSerialSchema,
    PartitionSerialList: PartitionSerialListSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=CloudHsmFrontendService.DescribeHapg', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCloudhsmfrontendserviceDescribehapgModel.DescribeHapgHeaders,
    body: 'DescribeHapgRequest',
    response: {
      200: 'DescribeHapgResponse',
      480: 'CloudHsmServiceException',
      481: 'CloudHsmInternalException',
      482: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>This is documentation for <b>AWS CloudHSM Classic</b>. For more information, see <a href="http://aws.amazon.com/cloudhsm/faqs-classic/">AWS CloudHSM Classic FAQs</a>, the <a href="https://docs.aws.amazon.com/cloudhsm/classic/userguide/">AWS CloudHSM Classic User Guide</a>, and the <a href="https://docs.aws.amazon.com/cloudhsm/classic/APIReference/">AWS CloudHSM Classic API Reference</a>.</p> <p> <b>For information about the current version of AWS CloudHSM</b>, see <a href="http://aws.amazon.com/cloudhsm/">AWS CloudHSM</a>, the <a href="https://docs.aws.amazon.com/cloudhsm/latest/userguide/">AWS CloudHSM User Guide</a>, and the <a href="https://docs.aws.amazon.com/cloudhsm/latest/APIReference/">AWS CloudHSM API Reference</a>.</p> <p>Retrieves information about a high-availability partition group.</p>',
      operationId: 'DescribeHapg',
    },
  })
