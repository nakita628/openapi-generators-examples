import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  ForbiddenExceptionSchema,
  GetGroupConfigurationOutputSchema,
  GroupConfigurationSchema,
  GroupConfigurationFailureReasonSchema,
  GroupConfigurationItemSchema,
  GroupConfigurationListSchema,
  GroupConfigurationParameterSchema,
  GroupConfigurationParameterNameSchema,
  GroupConfigurationParameterValueSchema,
  GroupConfigurationParameterValueListSchema,
  GroupConfigurationStatusSchema,
  GroupConfigurationTypeSchema,
  GroupParameterListSchema,
  InternalServerErrorExceptionSchema,
  MethodNotAllowedExceptionSchema,
  NotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { GetGroupConfigurationModel } from './model'

export const getGroupConfiguration = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    GetGroupConfigurationOutput: GetGroupConfigurationOutputSchema,
    GroupConfiguration: GroupConfigurationSchema,
    GroupConfigurationFailureReason: GroupConfigurationFailureReasonSchema,
    GroupConfigurationItem: GroupConfigurationItemSchema,
    GroupConfigurationList: GroupConfigurationListSchema,
    GroupConfigurationParameter: GroupConfigurationParameterSchema,
    GroupConfigurationParameterName: GroupConfigurationParameterNameSchema,
    GroupConfigurationParameterValue: GroupConfigurationParameterValueSchema,
    GroupConfigurationParameterValueList: GroupConfigurationParameterValueListSchema,
    GroupConfigurationStatus: GroupConfigurationStatusSchema,
    GroupConfigurationType: GroupConfigurationTypeSchema,
    GroupParameterList: GroupParameterListSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    MethodNotAllowedException: MethodNotAllowedExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post('/get-group-configuration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GetGroupConfigurationModel.GetGroupConfigurationHeaders,
    body: GetGroupConfigurationModel.GetGroupConfigurationBody,
    response: {
      200: 'GetGroupConfigurationOutput',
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
        '<p>Retrieves the service configuration associated with the specified resource group. For details about the service configuration syntax, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html">Service configurations for Resource Groups</a>.</p> <p> <b>Minimum permissions</b> </p> <p>To run this command, you must have the following permissions:</p> <ul> <li> <p> <code>resource-groups:GetGroupConfiguration</code> </p> </li> </ul>',
      operationId: 'GetGroupConfiguration',
    },
  })
