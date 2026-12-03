import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DestinationNameSchema,
  InternalServerExceptionSchema,
  ListPositionConfigurationsResponseSchema,
  NextTokenSchema,
  PositionConfigurationFecSchema,
  PositionConfigurationItemSchema,
  PositionConfigurationListSchema,
  PositionConfigurationStatusSchema,
  PositionResourceIdentifierSchema,
  PositionResourceTypeSchema,
  PositionSolverDetailsSchema,
  PositionSolverProviderSchema,
  PositionSolverTypeSchema,
  SemtechGnssDetailSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { PositionConfigurationsModel } from './model'

export const positionConfigurations = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DestinationName: DestinationNameSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListPositionConfigurationsResponse: ListPositionConfigurationsResponseSchema,
    NextToken: NextTokenSchema,
    PositionConfigurationFec: PositionConfigurationFecSchema,
    PositionConfigurationItem: PositionConfigurationItemSchema,
    PositionConfigurationList: PositionConfigurationListSchema,
    PositionConfigurationStatus: PositionConfigurationStatusSchema,
    PositionResourceIdentifier: PositionResourceIdentifierSchema,
    PositionResourceType: PositionResourceTypeSchema,
    PositionSolverDetails: PositionSolverDetailsSchema,
    PositionSolverProvider: PositionSolverProviderSchema,
    PositionSolverType: PositionSolverTypeSchema,
    SemtechGnssDetail: SemtechGnssDetailSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .get('/position-configurations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: PositionConfigurationsModel.ListPositionConfigurationsQuery,
    headers: PositionConfigurationsModel.ListPositionConfigurationsHeaders,
    response: {
      200: 'ListPositionConfigurationsResponse',
      480: 'ValidationException',
      481: 'AccessDeniedException',
      482: 'ThrottlingException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        '<p>List position configurations for a given resource, such as positioning solvers.</p> <important> <p>This action is no longer supported. Calls to retrieve position information should use the <a href="https://docs.aws.amazon.com/iot-wireless/2020-11-22/apireference/API_GetResourcePosition.html">GetResourcePosition</a> API operation instead.</p> </important>',
      operationId: 'ListPositionConfigurations',
    },
  })
