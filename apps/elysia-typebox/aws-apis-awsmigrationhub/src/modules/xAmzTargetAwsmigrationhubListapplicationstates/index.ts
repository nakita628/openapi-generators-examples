import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ApplicationIdSchema,
  ApplicationIdsSchema,
  ApplicationStateSchema,
  ApplicationStateListSchema,
  ApplicationStatusSchema,
  HomeRegionNotSetExceptionSchema,
  InternalServerErrorSchema,
  InvalidInputExceptionSchema,
  ListApplicationStatesRequestSchema,
  ListApplicationStatesResultSchema,
  MaxResultsSchema,
  ServiceUnavailableExceptionSchema,
  ThrottlingExceptionSchema,
  TokenSchema,
  UpdateDateTimeSchema,
} from '../../components/schemas'
import { XAmzTargetAwsmigrationhubListapplicationstatesModel } from './model'

export const xAmzTargetAwsmigrationhubListapplicationstates = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ApplicationId: ApplicationIdSchema,
    ApplicationIds: ApplicationIdsSchema,
    ApplicationState: ApplicationStateSchema,
    ApplicationStateList: ApplicationStateListSchema,
    ApplicationStatus: ApplicationStatusSchema,
    HomeRegionNotSetException: HomeRegionNotSetExceptionSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ListApplicationStatesRequest: ListApplicationStatesRequestSchema,
    ListApplicationStatesResult: ListApplicationStatesResultSchema,
    MaxResults: MaxResultsSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Token: TokenSchema,
    UpdateDateTime: UpdateDateTimeSchema,
  })
  .post('/#X-Amz-Target=AWSMigrationHub.ListApplicationStates', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAwsmigrationhubListapplicationstatesModel.ListApplicationStatesQuery,
    headers: XAmzTargetAwsmigrationhubListapplicationstatesModel.ListApplicationStatesHeaders,
    body: 'ListApplicationStatesRequest',
    response: {
      200: 'ListApplicationStatesResult',
      480: 'AccessDeniedException',
      481: 'ThrottlingException',
      482: 'InternalServerError',
      483: 'ServiceUnavailableException',
      484: 'InvalidInputException',
      485: 'HomeRegionNotSetException',
    },
    detail: {
      tags: [],
      description:
        'Lists all the migration statuses for your applications. If you use the optional <code>ApplicationIds</code> parameter, only the migration statuses for those applications will be returned.',
      operationId: 'ListApplicationStates',
    },
  })
