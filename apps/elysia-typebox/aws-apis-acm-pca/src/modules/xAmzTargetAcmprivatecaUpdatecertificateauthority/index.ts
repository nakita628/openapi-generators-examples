import { Elysia, t } from 'elysia'
import {
  ArnSchema,
  BooleanSchema,
  CertificateAuthorityStatusSchema,
  CnameStringSchema,
  ConcurrentModificationExceptionSchema,
  CrlConfigurationSchema,
  Integer1To5000Schema,
  InvalidArgsExceptionSchema,
  InvalidArnExceptionSchema,
  InvalidPolicyExceptionSchema,
  InvalidStateExceptionSchema,
  OcspConfigurationSchema,
  ResourceNotFoundExceptionSchema,
  RevocationConfigurationSchema,
  S3BucketName3To255Schema,
  S3ObjectAclSchema,
  UpdateCertificateAuthorityRequestSchema,
} from '../../components/schemas'
import { XAmzTargetAcmprivatecaUpdatecertificateauthorityModel } from './model'

export const xAmzTargetAcmprivatecaUpdatecertificateauthority = new Elysia()
  .model({
    Arn: ArnSchema,
    Boolean: BooleanSchema,
    CertificateAuthorityStatus: CertificateAuthorityStatusSchema,
    CnameString: CnameStringSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    CrlConfiguration: CrlConfigurationSchema,
    Integer1To5000: Integer1To5000Schema,
    InvalidArgsException: InvalidArgsExceptionSchema,
    InvalidArnException: InvalidArnExceptionSchema,
    InvalidPolicyException: InvalidPolicyExceptionSchema,
    InvalidStateException: InvalidStateExceptionSchema,
    OcspConfiguration: OcspConfigurationSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RevocationConfiguration: RevocationConfigurationSchema,
    S3BucketName3To255: S3BucketName3To255Schema,
    S3ObjectAcl: S3ObjectAclSchema,
    UpdateCertificateAuthorityRequest: UpdateCertificateAuthorityRequestSchema,
  })
  .post('/#X-Amz-Target=ACMPrivateCA.UpdateCertificateAuthority', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAcmprivatecaUpdatecertificateauthorityModel.UpdateCertificateAuthorityHeaders,
    body: 'UpdateCertificateAuthorityRequest',
    response: {
      200: t.Void(),
      480: 'ConcurrentModificationException',
      481: 'ResourceNotFoundException',
      482: 'InvalidArgsException',
      483: 'InvalidArnException',
      484: 'InvalidStateException',
      485: 'InvalidPolicyException',
    },
    detail: {
      tags: [],
      description:
        '<p>Updates the status or configuration of a private certificate authority (CA). Your private CA must be in the <code>ACTIVE</code> or <code>DISABLED</code> state before you can update it. You can disable a private CA that is in the <code>ACTIVE</code> state or make a CA that is in the <code>DISABLED</code> state active again.</p> <note> <p>Both Amazon Web Services Private CA and the IAM principal must have permission to write to the S3 bucket that you specify. If the IAM principal making the call does not have permission to write to the bucket, then an exception is thrown. For more information, see <a href="https://docs.aws.amazon.com/privateca/latest/userguide/crl-planning.html#s3-policies">Access policies for CRLs in Amazon S3</a>.</p> </note>',
      operationId: 'UpdateCertificateAuthority',
    },
  })
