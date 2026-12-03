import { Elysia, t } from 'elysia'
import {
  ArnSchema,
  CertificateOptionsSchema,
  CertificateTransparencyLoggingPreferenceSchema,
  InvalidArnExceptionSchema,
  InvalidStateExceptionSchema,
  LimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  UpdateCertificateOptionsRequestSchema,
} from '../../components/schemas'
import { XAmzTargetCertificatemanagerUpdatecertificateoptionsModel } from './model'

export const xAmzTargetCertificatemanagerUpdatecertificateoptions = new Elysia()
  .model({
    Arn: ArnSchema,
    CertificateOptions: CertificateOptionsSchema,
    CertificateTransparencyLoggingPreference: CertificateTransparencyLoggingPreferenceSchema,
    InvalidArnException: InvalidArnExceptionSchema,
    InvalidStateException: InvalidStateExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    UpdateCertificateOptionsRequest: UpdateCertificateOptionsRequestSchema,
  })
  .post('/#X-Amz-Target=CertificateManager.UpdateCertificateOptions', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetCertificatemanagerUpdatecertificateoptionsModel.UpdateCertificateOptionsHeaders,
    body: 'UpdateCertificateOptionsRequest',
    response: {
      200: t.Void(),
      480: 'ResourceNotFoundException',
      481: 'LimitExceededException',
      482: 'InvalidStateException',
      483: 'InvalidArnException',
    },
    detail: {
      tags: [],
      description:
        'Updates a certificate. Currently, you can use this function to specify whether to opt in to or out of recording your certificate in a certificate transparency log. For more information, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-bestpractices.html#best-practices-transparency"> Opting Out of Certificate Transparency Logging</a>. ',
      operationId: 'UpdateCertificateOptions',
    },
  })
