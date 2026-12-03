import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AssociateCreatedArtifactResultSchema,
  AssociateCreatedArtifactRequestSchema,
  AccessDeniedExceptionSchema,
  ThrottlingExceptionSchema,
  InternalServerErrorSchema,
  ServiceUnavailableExceptionSchema,
  DryRunOperationSchema,
  UnauthorizedOperationSchema,
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  HomeRegionNotSetExceptionSchema,
} from '../components'

export const xAmzTargetAwsMigrationHubAssociateCreatedArtifactHandler = new Hono().post(
  '/#X-Amz-Target=AWSMigrationHub.AssociateCreatedArtifact',
  describeRoute({
    operationId: 'AssociateCreatedArtifact',
    description:
      "<p>Associates a created artifact of an AWS cloud resource, the target receiving the migration, with the migration task performed by a migration tool. This API has the following traits:</p> <ul> <li> <p>Migration tools can call the <code>AssociateCreatedArtifact</code> operation to indicate which AWS artifact is associated with a migration task.</p> </li> <li> <p>The created artifact name must be provided in ARN (Amazon Resource Name) format which will contain information about type and region; for example: <code>arn:aws:ec2:us-east-1:488216288981:image/ami-6d0ba87b</code>.</p> </li> <li> <p>Examples of the AWS resource behind the created artifact are, AMI's, EC2 instance, or DMS endpoint, etc.</p> </li> </ul>",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(AssociateCreatedArtifactResultSchema) } },
      },
      '480': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '481': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '482': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '483': {
        description: 'ServiceUnavailableException',
        content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
      },
      '484': {
        description: 'DryRunOperation',
        content: { 'application/json': { schema: resolver(DryRunOperationSchema) } },
      },
      '485': {
        description: 'UnauthorizedOperation',
        content: { 'application/json': { schema: resolver(UnauthorizedOperationSchema) } },
      },
      '486': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '487': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '488': {
        description: 'HomeRegionNotSetException',
        content: { 'application/json': { schema: resolver(HomeRegionNotSetExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSMigrationHub.AssociateCreatedArtifact'),
    }),
  ),
  validator('json', AssociateCreatedArtifactRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
