import { Elysia } from 'elysia'
import {
  CertificateSchema,
  ClientArnSchema,
  CloudHsmServiceExceptionSchema,
  ModifyLunaClientRequestSchema,
  ModifyLunaClientResponseSchema,
} from '../../components/schemas'
import { XAmzTargetCloudhsmfrontendserviceModifylunaclientModel } from './model'

export const xAmzTargetCloudhsmfrontendserviceModifylunaclient = new Elysia()
  .model({
    Certificate: CertificateSchema,
    ClientArn: ClientArnSchema,
    CloudHsmServiceException: CloudHsmServiceExceptionSchema,
    ModifyLunaClientRequest: ModifyLunaClientRequestSchema,
    ModifyLunaClientResponse: ModifyLunaClientResponseSchema,
  })
  .post('/#X-Amz-Target=CloudHsmFrontendService.ModifyLunaClient', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCloudhsmfrontendserviceModifylunaclientModel.ModifyLunaClientHeaders,
    body: 'ModifyLunaClientRequest',
    response: { 200: 'ModifyLunaClientResponse', 480: 'CloudHsmServiceException' },
    detail: {
      tags: [],
      description:
        '<p>This is documentation for <b>AWS CloudHSM Classic</b>. For more information, see <a href="http://aws.amazon.com/cloudhsm/faqs-classic/">AWS CloudHSM Classic FAQs</a>, the <a href="https://docs.aws.amazon.com/cloudhsm/classic/userguide/">AWS CloudHSM Classic User Guide</a>, and the <a href="https://docs.aws.amazon.com/cloudhsm/classic/APIReference/">AWS CloudHSM Classic API Reference</a>.</p> <p> <b>For information about the current version of AWS CloudHSM</b>, see <a href="http://aws.amazon.com/cloudhsm/">AWS CloudHSM</a>, the <a href="https://docs.aws.amazon.com/cloudhsm/latest/userguide/">AWS CloudHSM User Guide</a>, and the <a href="https://docs.aws.amazon.com/cloudhsm/latest/APIReference/">AWS CloudHSM API Reference</a>.</p> <p>Modifies the certificate used by the client.</p> <p>This action can potentially start a workflow to install the new certificate on the client\'s HSMs.</p>',
      operationId: 'ModifyLunaClient',
    },
  })
