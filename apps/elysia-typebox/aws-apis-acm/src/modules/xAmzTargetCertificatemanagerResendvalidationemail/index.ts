import { Elysia, t } from 'elysia'
import {
  ArnSchema,
  DomainNameStringSchema,
  InvalidArnExceptionSchema,
  InvalidDomainValidationOptionsExceptionSchema,
  InvalidStateExceptionSchema,
  ResendValidationEmailRequestSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCertificatemanagerResendvalidationemailModel } from './model'

export const xAmzTargetCertificatemanagerResendvalidationemail = new Elysia()
  .model({
    Arn: ArnSchema,
    DomainNameString: DomainNameStringSchema,
    InvalidArnException: InvalidArnExceptionSchema,
    InvalidDomainValidationOptionsException: InvalidDomainValidationOptionsExceptionSchema,
    InvalidStateException: InvalidStateExceptionSchema,
    ResendValidationEmailRequest: ResendValidationEmailRequestSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=CertificateManager.ResendValidationEmail', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCertificatemanagerResendvalidationemailModel.ResendValidationEmailHeaders,
    body: 'ResendValidationEmailRequest',
    response: {
      200: t.Void(),
      480: 'ResourceNotFoundException',
      481: 'InvalidStateException',
      482: 'InvalidArnException',
      483: 'InvalidDomainValidationOptionsException',
    },
    detail: {
      tags: [],
      description:
        'Resends the email that requests domain ownership validation. The domain owner or an authorized representative must approve the ACM certificate before it can be issued. The certificate can be approved by clicking a link in the mail to navigate to the Amazon certificate approval website and then clicking <b>I Approve</b>. However, the validation email can be blocked by spam filters. Therefore, if you do not receive the original mail, you can request that the mail be resent within 72 hours of requesting the ACM certificate. If more than 72 hours have elapsed since your original request or since your last attempt to resend validation mail, you must request a new certificate. For more information about setting up your contact email addresses, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/setup-email.html">Configure Email for your Domain</a>. ',
      operationId: 'ResendValidationEmail',
    },
  })
