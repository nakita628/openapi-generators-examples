import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterExceptionSchema,
  ThrottlingExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  CreateDeploymentJobResponseSchema,
  PercentageSchema,
  DeploymentTimeoutSchema,
  S3ObjectSchema,
  DeploymentApplicationConfigSchema,
  TagValueSchema,
  LimitExceededExceptionSchema,
  ConcurrentDeploymentExceptionSchema,
  IdempotentParameterMismatchExceptionSchema,
} from '../components'

export const createDeploymentJobHandler = new Hono().post(
  '/createDeploymentJob',
  describeRoute({
    deprecated: true,
    operationId: 'CreateDeploymentJob',
    description:
      '<p>Deploys a specific version of a robot application to robots in a fleet.</p> <important> <p>This API is no longer supported and will throw an error if used.</p> </important> <p>The robot application must have a numbered <code>applicationVersion</code> for consistency reasons. To create a new version, use <code>CreateRobotApplicationVersion</code> or see <a href="https://docs.aws.amazon.com/robomaker/latest/dg/create-robot-application-version.html">Creating a Robot Application Version</a>. </p> <note> <p>After 90 days, deployment jobs expire and will be deleted. They will no longer be accessible. </p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateDeploymentJobResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '482': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '483': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '484': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '485': {
        description: 'ConcurrentDeploymentException',
        content: { 'application/json': { schema: resolver(ConcurrentDeploymentExceptionSchema) } },
      },
      '486': {
        description: 'IdempotentParameterMismatchException',
        content: {
          'application/json': { schema: resolver(IdempotentParameterMismatchExceptionSchema) },
        },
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
    }),
  ),
  validator(
    'json',
    z.object({
      deploymentConfig: z
        .object({
          concurrentDeploymentPercentage: z
            .intersection(
              PercentageSchema,
              z
                .any()
                .meta({
                  description:
                    'The percentage of robots receiving the deployment at the same time.',
                }),
            )
            .exactOptional(),
          failureThresholdPercentage: z
            .intersection(
              PercentageSchema,
              z
                .any()
                .meta({
                  description:
                    'The percentage of deployments that need to fail before stopping deployment.',
                }),
            )
            .exactOptional(),
          robotDeploymentTimeoutInSeconds: z
            .intersection(
              DeploymentTimeoutSchema,
              z
                .any()
                .meta({
                  description:
                    'The amount of time, in seconds, to wait for deployment to a single robot to complete. Choose a time between 1 minute and 7 days. The default is 5 hours.',
                }),
            )
            .exactOptional(),
          downloadConditionFile: z
            .intersection(
              S3ObjectSchema,
              z.any().meta({ description: 'The download condition file.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Information about a deployment configuration.' })
        .exactOptional(),
      clientRequestToken: z
        .string()
        .regex(/[a-zA-Z0-9_\-=]*/)
        .min(1)
        .max(64)
        .meta({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
      fleet: z
        .string()
        .regex(/arn:.*/)
        .min(1)
        .max(1224)
        .meta({ description: 'The Amazon Resource Name (ARN) of the fleet to deploy.' }),
      deploymentApplicationConfigs: z
        .array(DeploymentApplicationConfigSchema)
        .length(1)
        .meta({ description: 'The deployment application configuration.' }),
      tags: z
        .record(z.string(), TagValueSchema)
        .meta({
          description:
            'A map that contains tag keys and tag values that are attached to the deployment job.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
