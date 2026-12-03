import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  InternalServerExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { GlobalSettingsModel } from './model'

export const globalSettings = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .patch('/global-settings', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GlobalSettingsModel.UpdateGlobalSettingsHeaders,
    body: GlobalSettingsModel.UpdateGlobalSettingsBody,
    response: {
      200: t.Void(),
      480: 'ValidationException',
      481: 'ConflictException',
      482: 'InternalServerException',
      483: 'AccessDeniedException',
      484: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        'Updates whether the Amazon Web Services account is opted into organization sharing features.',
      operationId: 'UpdateGlobalSettings',
    },
  })
