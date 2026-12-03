import { t, type UnwrapSchema } from 'elysia'
import {
  DeploymentApplicationConfigSchema,
  DeploymentTimeoutSchema,
  PercentageSchema,
  S3ObjectSchema,
  TagValueSchema,
} from '../../components/schemas'

export const CreatedeploymentjobModel = {
  CreateDeploymentJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDeploymentJobBody: t.Object({
    deploymentConfig: t.Optional(
      t.Object(
        {
          concurrentDeploymentPercentage: t.Optional(t.Intersect([PercentageSchema, t.Unknown()])),
          failureThresholdPercentage: t.Optional(t.Intersect([PercentageSchema, t.Unknown()])),
          robotDeploymentTimeoutInSeconds: t.Optional(
            t.Intersect([DeploymentTimeoutSchema, t.Unknown()]),
          ),
          downloadConditionFile: t.Optional(t.Intersect([S3ObjectSchema, t.Unknown()])),
        },
        { description: 'Information about a deployment configuration.' },
      ),
    ),
    clientRequestToken: t.String({
      pattern: '[a-zA-Z0-9_\\-=]*',
      minLength: 1,
      maxLength: 64,
      description:
        'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
    }),
    fleet: t.String({
      pattern: 'arn:.*',
      minLength: 1,
      maxLength: 1224,
      description: 'The Amazon Resource Name (ARN) of the fleet to deploy.',
    }),
    deploymentApplicationConfigs: t.Array(DeploymentApplicationConfigSchema, {
      minItems: 1,
      maxItems: 1,
      description: 'The deployment application configuration.',
    }),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 0,
        maxProperties: 50,
        description:
          'A map that contains tag keys and tag values that are attached to the deployment job.',
      }),
    ),
  }),
} as const

export type CreatedeploymentjobModel = {
  [k in keyof typeof CreatedeploymentjobModel]: UnwrapSchema<(typeof CreatedeploymentjobModel)[k]>
}
