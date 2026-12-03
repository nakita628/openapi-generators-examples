import { Elysia, t } from 'elysia'
import {
  ArnSchema,
  ConcurrentModificationExceptionSchema,
  DeleteCertificateAuthorityRequestSchema,
  InvalidArnExceptionSchema,
  InvalidStateExceptionSchema,
  PermanentDeletionTimeInDaysSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAcmprivatecaDeletecertificateauthorityModel } from './model'

export const xAmzTargetAcmprivatecaDeletecertificateauthority = new Elysia()
  .model({
    Arn: ArnSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeleteCertificateAuthorityRequest: DeleteCertificateAuthorityRequestSchema,
    InvalidArnException: InvalidArnExceptionSchema,
    InvalidStateException: InvalidStateExceptionSchema,
    PermanentDeletionTimeInDays: PermanentDeletionTimeInDaysSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=ACMPrivateCA.DeleteCertificateAuthority', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAcmprivatecaDeletecertificateauthorityModel.DeleteCertificateAuthorityHeaders,
    body: 'DeleteCertificateAuthorityRequest',
    response: {
      200: t.Void(),
      480: 'ConcurrentModificationException',
      481: 'ResourceNotFoundException',
      482: 'InvalidArnException',
      483: 'InvalidStateException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes a private certificate authority (CA). You must provide the Amazon Resource Name (ARN) of the private CA that you want to delete. You can find the ARN by calling the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_ListCertificateAuthorities.html">ListCertificateAuthorities</a> action. </p> <note> <p>Deleting a CA will invalidate other CAs and certificates below it in your CA hierarchy.</p> </note> <p>Before you can delete a CA that you have created and activated, you must disable it. To do this, call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_UpdateCertificateAuthority.html">UpdateCertificateAuthority</a> action and set the <b>CertificateAuthorityStatus</b> parameter to <code>DISABLED</code>. </p> <p>Additionally, you can delete a CA if you are waiting for it to be created (that is, the status of the CA is <code>CREATING</code>). You can also delete it if the CA has been created but you haven\'t yet imported the signed certificate into Amazon Web Services Private CA (that is, the status of the CA is <code>PENDING_CERTIFICATE</code>). </p> <p>When you successfully call <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_DeleteCertificateAuthority.html">DeleteCertificateAuthority</a>, the CA\'s status changes to <code>DELETED</code>. However, the CA won\'t be permanently deleted until the restoration period has passed. By default, if you do not set the <code>PermanentDeletionTimeInDays</code> parameter, the CA remains restorable for 30 days. You can set the parameter from 7 to 30 days. The <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_DescribeCertificateAuthority.html">DescribeCertificateAuthority</a> action returns the time remaining in the restoration window of a private CA in the <code>DELETED</code> state. To restore an eligible CA, call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_RestoreCertificateAuthority.html">RestoreCertificateAuthority</a> action.</p>',
      operationId: 'DeleteCertificateAuthority',
    },
  })
