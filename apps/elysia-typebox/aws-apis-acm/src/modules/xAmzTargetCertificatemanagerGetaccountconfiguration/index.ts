import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ExpiryEventsConfigurationSchema,
  GetAccountConfigurationResponseSchema,
  PositiveIntegerSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCertificatemanagerGetaccountconfigurationModel } from './model'

export const xAmzTargetCertificatemanagerGetaccountconfiguration = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ExpiryEventsConfiguration: ExpiryEventsConfigurationSchema,
    GetAccountConfigurationResponse: GetAccountConfigurationResponseSchema,
    PositiveInteger: PositiveIntegerSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/#X-Amz-Target=CertificateManager.GetAccountConfiguration', ({ headers }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetCertificatemanagerGetaccountconfigurationModel.GetAccountConfigurationHeaders,
    response: {
      200: 'GetAccountConfigurationResponse',
      480: 'AccessDeniedException',
      481: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        'Returns the account configuration options associated with an Amazon Web Services account.',
      operationId: 'GetAccountConfiguration',
    },
  })
