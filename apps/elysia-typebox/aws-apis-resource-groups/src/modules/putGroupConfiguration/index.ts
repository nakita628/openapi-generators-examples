import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  ForbiddenExceptionSchema,
  GroupConfigurationItemSchema,
  GroupConfigurationParameterSchema,
  GroupConfigurationParameterNameSchema,
  GroupConfigurationParameterValueSchema,
  GroupConfigurationParameterValueListSchema,
  GroupConfigurationTypeSchema,
  GroupParameterListSchema,
  InternalServerErrorExceptionSchema,
  MethodNotAllowedExceptionSchema,
  NotFoundExceptionSchema,
  PutGroupConfigurationOutputSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { PutGroupConfigurationModel } from './model'

export const putGroupConfiguration = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    GroupConfigurationItem: GroupConfigurationItemSchema,
    GroupConfigurationParameter: GroupConfigurationParameterSchema,
    GroupConfigurationParameterName: GroupConfigurationParameterNameSchema,
    GroupConfigurationParameterValue: GroupConfigurationParameterValueSchema,
    GroupConfigurationParameterValueList: GroupConfigurationParameterValueListSchema,
    GroupConfigurationType: GroupConfigurationTypeSchema,
    GroupParameterList: GroupParameterListSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    MethodNotAllowedException: MethodNotAllowedExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    PutGroupConfigurationOutput: PutGroupConfigurationOutputSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post('/put-group-configuration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PutGroupConfigurationModel.PutGroupConfigurationHeaders,
    body: PutGroupConfigurationModel.PutGroupConfigurationBody,
    response: {
      202: 'PutGroupConfigurationOutput',
      480: 'BadRequestException',
      481: 'ForbiddenException',
      482: 'NotFoundException',
      483: 'MethodNotAllowedException',
      484: 'TooManyRequestsException',
      485: 'InternalServerErrorException',
    },
    detail: {
      tags: [],
      description:
        '<p>Attaches a service configuration to the specified group. This occurs asynchronously, and can take time to complete. You can use <a>GetGroupConfiguration</a> to check the status of the update.</p> <p> <b>Minimum permissions</b> </p> <p>To run this command, you must have the following permissions:</p> <ul> <li> <p> <code>resource-groups:PutGroupConfiguration</code> </p> </li> </ul>',
      operationId: 'PutGroupConfiguration',
    },
  })
