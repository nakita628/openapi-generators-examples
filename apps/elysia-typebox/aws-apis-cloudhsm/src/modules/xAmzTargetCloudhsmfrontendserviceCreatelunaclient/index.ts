import { Elysia } from 'elysia'
import {
  CertificateSchema,
  ClientArnSchema,
  ClientLabelSchema,
  CloudHsmInternalExceptionSchema,
  CloudHsmServiceExceptionSchema,
  CreateLunaClientRequestSchema,
  CreateLunaClientResponseSchema,
  InvalidRequestExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCloudhsmfrontendserviceCreatelunaclientModel } from './model'

export const xAmzTargetCloudhsmfrontendserviceCreatelunaclient = new Elysia()
  .model({
    Certificate: CertificateSchema,
    ClientArn: ClientArnSchema,
    ClientLabel: ClientLabelSchema,
    CloudHsmInternalException: CloudHsmInternalExceptionSchema,
    CloudHsmServiceException: CloudHsmServiceExceptionSchema,
    CreateLunaClientRequest: CreateLunaClientRequestSchema,
    CreateLunaClientResponse: CreateLunaClientResponseSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
  })
  .post('/#X-Amz-Target=CloudHsmFrontendService.CreateLunaClient', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCloudhsmfrontendserviceCreatelunaclientModel.CreateLunaClientHeaders,
    body: 'CreateLunaClientRequest',
    response: {
      200: 'CreateLunaClientResponse',
      480: 'CloudHsmServiceException',
      481: 'CloudHsmInternalException',
      482: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>This is documentation for <b>AWS CloudHSM Classic</b>. For more information, see <a href="http://aws.amazon.com/cloudhsm/faqs-classic/">AWS CloudHSM Classic FAQs</a>, the <a href="https://docs.aws.amazon.com/cloudhsm/classic/userguide/">AWS CloudHSM Classic User Guide</a>, and the <a href="https://docs.aws.amazon.com/cloudhsm/classic/APIReference/">AWS CloudHSM Classic API Reference</a>.</p> <p> <b>For information about the current version of AWS CloudHSM</b>, see <a href="http://aws.amazon.com/cloudhsm/">AWS CloudHSM</a>, the <a href="https://docs.aws.amazon.com/cloudhsm/latest/userguide/">AWS CloudHSM User Guide</a>, and the <a href="https://docs.aws.amazon.com/cloudhsm/latest/APIReference/">AWS CloudHSM API Reference</a>.</p> <p>Creates an HSM client.</p>',
      operationId: 'CreateLunaClient',
    },
  })
