import { Elysia } from 'elysia'
import {
  InternalServerErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SecurityGroupIdSchema,
  SubnetIdSchema,
  TooManyRequestsExceptionSchema,
  UnauthorizedExceptionSchema,
  UpdateCompanyNetworkConfigurationResponseSchema,
} from '../../components/schemas'
import { UpdatecompanynetworkconfigurationModel } from './model'

export const updatecompanynetworkconfiguration = new Elysia()
  .model({
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SecurityGroupId: SecurityGroupIdSchema,
    SubnetId: SubnetIdSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
    UpdateCompanyNetworkConfigurationResponse: UpdateCompanyNetworkConfigurationResponseSchema,
  })
  .post('/updateCompanyNetworkConfiguration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UpdatecompanynetworkconfigurationModel.UpdateCompanyNetworkConfigurationHeaders,
    body: UpdatecompanynetworkconfigurationModel.UpdateCompanyNetworkConfigurationBody,
    response: {
      200: 'UpdateCompanyNetworkConfigurationResponse',
      480: 'UnauthorizedException',
      481: 'InternalServerErrorException',
      482: 'InvalidRequestException',
      483: 'ResourceNotFoundException',
      484: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Updates the company network configuration for the fleet.',
      operationId: 'UpdateCompanyNetworkConfiguration',
    },
  })
