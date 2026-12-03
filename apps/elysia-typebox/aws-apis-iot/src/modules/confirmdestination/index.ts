import { Elysia } from 'elysia'
import {
  ConfirmTopicRuleDestinationResponseSchema,
  ConflictingResourceUpdateExceptionSchema,
  InternalExceptionSchema,
  InvalidRequestExceptionSchema,
  ServiceUnavailableExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { ConfirmdestinationModel } from './model'

export const confirmdestination = new Elysia()
  .model({
    ConfirmTopicRuleDestinationResponse: ConfirmTopicRuleDestinationResponseSchema,
    ConflictingResourceUpdateException: ConflictingResourceUpdateExceptionSchema,
    InternalException: InternalExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .get('/confirmdestination/:confirmationToken', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ConfirmdestinationModel.ConfirmTopicRuleDestinationParams,
    headers: ConfirmdestinationModel.ConfirmTopicRuleDestinationHeaders,
    response: {
      200: 'ConfirmTopicRuleDestinationResponse',
      480: 'InternalException',
      481: 'InvalidRequestException',
      482: 'ServiceUnavailableException',
      483: 'UnauthorizedException',
      484: 'ConflictingResourceUpdateException',
    },
    detail: {
      tags: [],
      description:
        '<p>Confirms a topic rule destination. When you create a rule requiring a destination, IoT sends a confirmation message to the endpoint or base address you specify. The message includes a token which you pass back when calling <code>ConfirmTopicRuleDestination</code> to confirm that you own or have access to the endpoint.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ConfirmTopicRuleDestination</a> action.</p>',
      operationId: 'ConfirmTopicRuleDestination',
    },
  })
