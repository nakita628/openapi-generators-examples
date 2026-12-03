import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AssociateCreatedArtifactRequestSchema,
  AssociateCreatedArtifactResultSchema,
  CreatedArtifactSchema,
  CreatedArtifactDescriptionSchema,
  CreatedArtifactNameSchema,
  DryRunSchema,
  DryRunOperationSchema,
  HomeRegionNotSetExceptionSchema,
  InternalServerErrorSchema,
  InvalidInputExceptionSchema,
  MigrationTaskNameSchema,
  ProgressUpdateStreamSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ThrottlingExceptionSchema,
  UnauthorizedOperationSchema,
} from '../../components/schemas'
import { XAmzTargetAwsmigrationhubAssociatecreatedartifactModel } from './model'

export const xAmzTargetAwsmigrationhubAssociatecreatedartifact = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AssociateCreatedArtifactRequest: AssociateCreatedArtifactRequestSchema,
    AssociateCreatedArtifactResult: AssociateCreatedArtifactResultSchema,
    CreatedArtifact: CreatedArtifactSchema,
    CreatedArtifactDescription: CreatedArtifactDescriptionSchema,
    CreatedArtifactName: CreatedArtifactNameSchema,
    DryRun: DryRunSchema,
    DryRunOperation: DryRunOperationSchema,
    HomeRegionNotSetException: HomeRegionNotSetExceptionSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    MigrationTaskName: MigrationTaskNameSchema,
    ProgressUpdateStream: ProgressUpdateStreamSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UnauthorizedOperation: UnauthorizedOperationSchema,
  })
  .post('/#X-Amz-Target=AWSMigrationHub.AssociateCreatedArtifact', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsmigrationhubAssociatecreatedartifactModel.AssociateCreatedArtifactHeaders,
    body: 'AssociateCreatedArtifactRequest',
    response: {
      200: 'AssociateCreatedArtifactResult',
      480: 'AccessDeniedException',
      481: 'ThrottlingException',
      482: 'InternalServerError',
      483: 'ServiceUnavailableException',
      484: 'DryRunOperation',
      485: 'UnauthorizedOperation',
      486: 'InvalidInputException',
      487: 'ResourceNotFoundException',
      488: 'HomeRegionNotSetException',
    },
    detail: {
      tags: [],
      description:
        "<p>Associates a created artifact of an AWS cloud resource, the target receiving the migration, with the migration task performed by a migration tool. This API has the following traits:</p> <ul> <li> <p>Migration tools can call the <code>AssociateCreatedArtifact</code> operation to indicate which AWS artifact is associated with a migration task.</p> </li> <li> <p>The created artifact name must be provided in ARN (Amazon Resource Name) format which will contain information about type and region; for example: <code>arn:aws:ec2:us-east-1:488216288981:image/ami-6d0ba87b</code>.</p> </li> <li> <p>Examples of the AWS resource behind the created artifact are, AMI's, EC2 instance, or DMS endpoint, etc.</p> </li> </ul>",
      operationId: 'AssociateCreatedArtifact',
    },
  })
