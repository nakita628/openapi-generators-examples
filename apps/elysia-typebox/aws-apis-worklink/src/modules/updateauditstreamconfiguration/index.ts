import { Elysia } from 'elysia'
import {
  InternalServerErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  UnauthorizedExceptionSchema,
  UpdateAuditStreamConfigurationResponseSchema,
} from '../../components/schemas'
import { UpdateauditstreamconfigurationModel } from './model'

export const updateauditstreamconfiguration = new Elysia()
  .model({
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
    UpdateAuditStreamConfigurationResponse: UpdateAuditStreamConfigurationResponseSchema,
  })
  .post('/updateAuditStreamConfiguration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UpdateauditstreamconfigurationModel.UpdateAuditStreamConfigurationHeaders,
    body: UpdateauditstreamconfigurationModel.UpdateAuditStreamConfigurationBody,
    response: {
      200: 'UpdateAuditStreamConfigurationResponse',
      480: 'UnauthorizedException',
      481: 'InternalServerErrorException',
      482: 'InvalidRequestException',
      483: 'ResourceNotFoundException',
      484: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Updates the audit stream configuration for the fleet.',
      operationId: 'UpdateAuditStreamConfiguration',
    },
  })
