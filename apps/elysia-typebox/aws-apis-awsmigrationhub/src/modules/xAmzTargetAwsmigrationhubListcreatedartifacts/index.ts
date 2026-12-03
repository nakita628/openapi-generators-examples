import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CreatedArtifactSchema,
  CreatedArtifactDescriptionSchema,
  CreatedArtifactListSchema,
  CreatedArtifactNameSchema,
  HomeRegionNotSetExceptionSchema,
  InternalServerErrorSchema,
  InvalidInputExceptionSchema,
  ListCreatedArtifactsRequestSchema,
  ListCreatedArtifactsResultSchema,
  MaxResultsCreatedArtifactsSchema,
  MigrationTaskNameSchema,
  ProgressUpdateStreamSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ThrottlingExceptionSchema,
  TokenSchema,
} from '../../components/schemas'
import { XAmzTargetAwsmigrationhubListcreatedartifactsModel } from './model'

export const xAmzTargetAwsmigrationhubListcreatedartifacts = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CreatedArtifact: CreatedArtifactSchema,
    CreatedArtifactDescription: CreatedArtifactDescriptionSchema,
    CreatedArtifactList: CreatedArtifactListSchema,
    CreatedArtifactName: CreatedArtifactNameSchema,
    HomeRegionNotSetException: HomeRegionNotSetExceptionSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ListCreatedArtifactsRequest: ListCreatedArtifactsRequestSchema,
    ListCreatedArtifactsResult: ListCreatedArtifactsResultSchema,
    MaxResultsCreatedArtifacts: MaxResultsCreatedArtifactsSchema,
    MigrationTaskName: MigrationTaskNameSchema,
    ProgressUpdateStream: ProgressUpdateStreamSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Token: TokenSchema,
  })
  .post('/#X-Amz-Target=AWSMigrationHub.ListCreatedArtifacts', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAwsmigrationhubListcreatedartifactsModel.ListCreatedArtifactsQuery,
    headers: XAmzTargetAwsmigrationhubListcreatedartifactsModel.ListCreatedArtifactsHeaders,
    body: 'ListCreatedArtifactsRequest',
    response: {
      200: 'ListCreatedArtifactsResult',
      480: 'AccessDeniedException',
      481: 'ThrottlingException',
      482: 'InternalServerError',
      483: 'ServiceUnavailableException',
      484: 'InvalidInputException',
      485: 'ResourceNotFoundException',
      486: 'HomeRegionNotSetException',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists the created artifacts attached to a given migration task in an update stream. This API has the following traits:</p> <ul> <li> <p>Gets the list of the created artifacts while migration is taking place.</p> </li> <li> <p>Shows the artifacts created by the migration tool that was associated by the <code>AssociateCreatedArtifact</code> API. </p> </li> <li> <p>Lists created artifacts in a paginated interface. </p> </li> </ul>',
      operationId: 'ListCreatedArtifacts',
    },
  })
