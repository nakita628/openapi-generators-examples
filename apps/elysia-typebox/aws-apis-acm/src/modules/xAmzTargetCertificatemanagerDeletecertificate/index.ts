import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  ConflictExceptionSchema,
  DeleteCertificateRequestSchema,
  InvalidArnExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCertificatemanagerDeletecertificateModel } from './model'

export const xAmzTargetCertificatemanagerDeletecertificate = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    ConflictException: ConflictExceptionSchema,
    DeleteCertificateRequest: DeleteCertificateRequestSchema,
    InvalidArnException: InvalidArnExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/#X-Amz-Target=CertificateManager.DeleteCertificate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCertificatemanagerDeletecertificateModel.DeleteCertificateHeaders,
    body: 'DeleteCertificateRequest',
    response: {
      200: t.Void(),
      480: 'ResourceNotFoundException',
      481: 'ResourceInUseException',
      482: 'AccessDeniedException',
      483: 'ThrottlingException',
      484: 'ConflictException',
      485: 'InvalidArnException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes a certificate and its associated private key. If this action succeeds, the certificate no longer appears in the list that can be displayed by calling the <a>ListCertificates</a> action or be retrieved by calling the <a>GetCertificate</a> action. The certificate will not be available for use by Amazon Web Services services integrated with ACM. </p> <note> <p>You cannot delete an ACM certificate that is being used by another Amazon Web Services service. To delete a certificate that is in use, the certificate association must first be removed.</p> </note>',
      operationId: 'DeleteCertificate',
    },
  })
