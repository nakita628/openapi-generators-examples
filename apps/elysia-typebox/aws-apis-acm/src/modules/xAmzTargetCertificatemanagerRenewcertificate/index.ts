import { Elysia, t } from 'elysia'
import {
  ArnSchema,
  InvalidArnExceptionSchema,
  RenewCertificateRequestSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCertificatemanagerRenewcertificateModel } from './model'

export const xAmzTargetCertificatemanagerRenewcertificate = new Elysia()
  .model({
    Arn: ArnSchema,
    InvalidArnException: InvalidArnExceptionSchema,
    RenewCertificateRequest: RenewCertificateRequestSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=CertificateManager.RenewCertificate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCertificatemanagerRenewcertificateModel.RenewCertificateHeaders,
    body: 'RenewCertificateRequest',
    response: { 200: t.Void(), 480: 'ResourceNotFoundException', 481: 'InvalidArnException' },
    detail: {
      tags: [],
      description:
        'Renews an eligible ACM certificate. At this time, only exported private certificates can be renewed with this operation. In order to renew your Amazon Web Services Private CA certificates with ACM, you must first <a href="https://docs.aws.amazon.com/privateca/latest/userguide/PcaPermissions.html">grant the ACM service principal permission to do so</a>. For more information, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/manual-renewal.html">Testing Managed Renewal</a> in the ACM User Guide.',
      operationId: 'RenewCertificate',
    },
  })
