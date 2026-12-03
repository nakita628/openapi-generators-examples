import { Elysia } from 'elysia'
import {
  CertificateSchema,
  CertificateFingerprintSchema,
  ClientArnSchema,
  CloudHsmInternalExceptionSchema,
  CloudHsmServiceExceptionSchema,
  DescribeLunaClientRequestSchema,
  DescribeLunaClientResponseSchema,
  InvalidRequestExceptionSchema,
  LabelSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetCloudhsmfrontendserviceDescribelunaclientModel } from './model'

export const xAmzTargetCloudhsmfrontendserviceDescribelunaclient = new Elysia()
  .model({
    Certificate: CertificateSchema,
    CertificateFingerprint: CertificateFingerprintSchema,
    ClientArn: ClientArnSchema,
    CloudHsmInternalException: CloudHsmInternalExceptionSchema,
    CloudHsmServiceException: CloudHsmServiceExceptionSchema,
    DescribeLunaClientRequest: DescribeLunaClientRequestSchema,
    DescribeLunaClientResponse: DescribeLunaClientResponseSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    Label: LabelSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=CloudHsmFrontendService.DescribeLunaClient', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCloudhsmfrontendserviceDescribelunaclientModel.DescribeLunaClientHeaders,
    body: 'DescribeLunaClientRequest',
    response: {
      200: 'DescribeLunaClientResponse',
      480: 'CloudHsmServiceException',
      481: 'CloudHsmInternalException',
      482: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>This is documentation for <b>AWS CloudHSM Classic</b>. For more information, see <a href="http://aws.amazon.com/cloudhsm/faqs-classic/">AWS CloudHSM Classic FAQs</a>, the <a href="https://docs.aws.amazon.com/cloudhsm/classic/userguide/">AWS CloudHSM Classic User Guide</a>, and the <a href="https://docs.aws.amazon.com/cloudhsm/classic/APIReference/">AWS CloudHSM Classic API Reference</a>.</p> <p> <b>For information about the current version of AWS CloudHSM</b>, see <a href="http://aws.amazon.com/cloudhsm/">AWS CloudHSM</a>, the <a href="https://docs.aws.amazon.com/cloudhsm/latest/userguide/">AWS CloudHSM User Guide</a>, and the <a href="https://docs.aws.amazon.com/cloudhsm/latest/APIReference/">AWS CloudHSM API Reference</a>.</p> <p>Retrieves information about an HSM client.</p>',
      operationId: 'DescribeLunaClient',
    },
  })
