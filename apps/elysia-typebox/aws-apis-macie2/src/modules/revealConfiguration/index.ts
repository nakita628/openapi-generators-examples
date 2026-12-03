import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  GetRevealConfigurationResponseSchema,
  InternalServerExceptionSchema,
  RevealConfigurationSchema,
  RevealStatusSchema,
  ThrottlingExceptionSchema,
  UpdateRevealConfigurationResponseSchema,
  ValidationExceptionSchema,
  StringMin1Max2048Schema,
} from '../../components/schemas'
import { RevealConfigurationModel } from './model'

export const revealConfiguration = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    GetRevealConfigurationResponse: GetRevealConfigurationResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    RevealConfiguration: RevealConfigurationSchema,
    RevealStatus: RevealStatusSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateRevealConfigurationResponse: UpdateRevealConfigurationResponseSchema,
    ValidationException: ValidationExceptionSchema,
    StringMin1Max2048: StringMin1Max2048Schema,
  })
  .get('/reveal-configuration', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: RevealConfigurationModel.GetRevealConfigurationHeaders,
    response: {
      200: 'GetRevealConfigurationResponse',
      480: 'ThrottlingException',
      481: 'ValidationException',
      482: 'InternalServerException',
      483: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves the status and configuration settings for retrieving occurrences of sensitive data reported by findings.',
      operationId: 'GetRevealConfiguration',
    },
  })
  .put('/reveal-configuration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: RevealConfigurationModel.UpdateRevealConfigurationHeaders,
    body: RevealConfigurationModel.UpdateRevealConfigurationBody,
    response: {
      200: 'UpdateRevealConfigurationResponse',
      480: 'ThrottlingException',
      481: 'ValidationException',
      482: 'InternalServerException',
      483: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        'Updates the status and configuration settings for retrieving occurrences of sensitive data reported by findings.',
      operationId: 'UpdateRevealConfiguration',
    },
  })
