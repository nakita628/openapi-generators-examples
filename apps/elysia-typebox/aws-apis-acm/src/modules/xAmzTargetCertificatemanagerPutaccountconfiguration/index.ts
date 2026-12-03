import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  ExpiryEventsConfigurationSchema,
  IdempotencyTokenSchema,
  PositiveIntegerSchema,
  PutAccountConfigurationRequestSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCertificatemanagerPutaccountconfigurationModel } from './model'

export const xAmzTargetCertificatemanagerPutaccountconfiguration = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    ExpiryEventsConfiguration: ExpiryEventsConfigurationSchema,
    IdempotencyToken: IdempotencyTokenSchema,
    PositiveInteger: PositiveIntegerSchema,
    PutAccountConfigurationRequest: PutAccountConfigurationRequestSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=CertificateManager.PutAccountConfiguration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetCertificatemanagerPutaccountconfigurationModel.PutAccountConfigurationHeaders,
    body: 'PutAccountConfigurationRequest',
    response: {
      200: t.Void(),
      480: 'ValidationException',
      481: 'ThrottlingException',
      482: 'AccessDeniedException',
      483: 'ConflictException',
    },
    detail: {
      tags: [],
      description:
        '<p>Adds or modifies account-level configurations in ACM. </p> <p>The supported configuration option is <code>DaysBeforeExpiry</code>. This option specifies the number of days prior to certificate expiration when ACM starts generating <code>EventBridge</code> events. ACM sends one event per day per certificate until the certificate expires. By default, accounts receive events starting 45 days before certificate expiration.</p>',
      operationId: 'PutAccountConfiguration',
    },
  })
