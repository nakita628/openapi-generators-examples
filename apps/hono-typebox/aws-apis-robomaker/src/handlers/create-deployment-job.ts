import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  PercentageSchema,
  DeploymentTimeoutSchema,
  S3ObjectSchema,
  DeploymentApplicationConfigSchema,
  TagValueSchema,
} from '../components'

export const createDeploymentJobHandler = new Hono().post(
  '/createDeploymentJob',
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      deploymentConfig: Type.Optional(
        Type.Object(
          {
            concurrentDeploymentPercentage: Type.Optional(
              Type.Intersect([
                PercentageSchema,
                Type.Any({
                  description:
                    'The percentage of robots receiving the deployment at the same time.',
                }),
              ]),
            ),
            failureThresholdPercentage: Type.Optional(
              Type.Intersect([
                PercentageSchema,
                Type.Any({
                  description:
                    'The percentage of deployments that need to fail before stopping deployment.',
                }),
              ]),
            ),
            robotDeploymentTimeoutInSeconds: Type.Optional(
              Type.Intersect([
                DeploymentTimeoutSchema,
                Type.Any({
                  description:
                    'The amount of time, in seconds, to wait for deployment to a single robot to complete. Choose a time between 1 minute and 7 days. The default is 5 hours.',
                }),
              ]),
            ),
            downloadConditionFile: Type.Optional(
              Type.Intersect([
                S3ObjectSchema,
                Type.Any({ description: 'The download condition file.' }),
              ]),
            ),
          },
          { description: 'Information about a deployment configuration.' },
        ),
      ),
      clientRequestToken: Type.String({
        pattern: '[a-zA-Z0-9_\\-=]*',
        minLength: 1,
        maxLength: 64,
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      }),
      fleet: Type.String({
        pattern: 'arn:.*',
        minLength: 1,
        maxLength: 1224,
        description: 'The Amazon Resource Name (ARN) of the fleet to deploy.',
      }),
      deploymentApplicationConfigs: Type.Array(DeploymentApplicationConfigSchema, {
        minItems: 1,
        maxItems: 1,
        description: 'The deployment application configuration.',
      }),
      tags: Type.Optional(
        Type.Record(Type.String(), TagValueSchema, {
          minProperties: 0,
          maxProperties: 50,
          description:
            'A map that contains tag keys and tag values that are attached to the deployment job.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
