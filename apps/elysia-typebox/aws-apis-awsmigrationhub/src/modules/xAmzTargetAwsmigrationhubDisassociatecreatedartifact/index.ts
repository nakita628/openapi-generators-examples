import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CreatedArtifactNameSchema,
  DisassociateCreatedArtifactRequestSchema,
  DisassociateCreatedArtifactResultSchema,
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
import { XAmzTargetAwsmigrationhubDisassociatecreatedartifactModel } from './model'

export const xAmzTargetAwsmigrationhubDisassociatecreatedartifact = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CreatedArtifactName: CreatedArtifactNameSchema,
    DisassociateCreatedArtifactRequest: DisassociateCreatedArtifactRequestSchema,
    DisassociateCreatedArtifactResult: DisassociateCreatedArtifactResultSchema,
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
  .post('/#X-Amz-Target=AWSMigrationHub.DisassociateCreatedArtifact', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAwsmigrationhubDisassociatecreatedartifactModel.DisassociateCreatedArtifactHeaders,
    body: 'DisassociateCreatedArtifactRequest',
    response: {
      200: 'DisassociateCreatedArtifactResult',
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
        "<p>Disassociates a created artifact of an AWS resource with a migration task performed by a migration tool that was previously associated. This API has the following traits:</p> <ul> <li> <p>A migration user can call the <code>DisassociateCreatedArtifacts</code> operation to disassociate a created AWS Artifact from a migration task.</p> </li> <li> <p>The created artifact name must be provided in ARN (Amazon Resource Name) format which will contain information about type and region; for example: <code>arn:aws:ec2:us-east-1:488216288981:image/ami-6d0ba87b</code>.</p> </li> <li> <p>Examples of the AWS resource behind the created artifact are, AMI's, EC2 instance, or RDS instance, etc.</p> </li> </ul>",
      operationId: 'DisassociateCreatedArtifact',
    },
  })
