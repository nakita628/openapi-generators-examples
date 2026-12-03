import { t, type UnwrapSchema } from 'elysia'
import { TagValueSchema } from '../../components/schemas'

export const DeploymentstrategiesModel = {
  ListDeploymentStrategiesQuery: t.Object({
    max_results: t.Optional(t.Integer({ minimum: 1, maximum: 50 })),
    next_token: t.Optional(t.String({ minLength: 1, maxLength: 2048 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListDeploymentStrategiesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDeploymentStrategyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDeploymentStrategyBody: t.Object({
    Name: t.String({
      minLength: 1,
      maxLength: 64,
      description: 'A name for the deployment strategy.',
    }),
    Description: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 1024,
        description: 'A description of the deployment strategy.',
      }),
    ),
    DeploymentDurationInMinutes: t.Integer({
      minimum: 0,
      maximum: 1440,
      description: 'Total amount of time for a deployment to last.',
    }),
    FinalBakeTimeInMinutes: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 1440,
        description:
          'Specifies the amount of time AppConfig monitors for Amazon CloudWatch alarms after the configuration has been deployed to 100% of its targets, before considering the deployment to be complete. If an alarm is triggered during this time, AppConfig rolls back the deployment. You must configure permissions for AppConfig to roll back based on CloudWatch alarms. For more information, see <a href="https://docs.aws.amazon.com/appconfig/latest/userguide/getting-started-with-appconfig-cloudwatch-alarms-permissions.html">Configuring permissions for rollback based on Amazon CloudWatch alarms</a> in the <i>AppConfig User Guide</i>.',
      }),
    ),
    GrowthFactor: t.Number({
      format: 'float',
      minimum: 1,
      maximum: 100,
      description:
        'The percentage of targets to receive a deployed configuration during each interval.',
    }),
    GrowthType: t.Optional(
      t.UnionEnum(['LINEAR', 'EXPONENTIAL'], {
        description:
          '<p>The algorithm used to define how percentage grows over time. AppConfig supports the following growth types:</p> <p> <b>Linear</b>: For this type, AppConfig processes the deployment by dividing the total number of targets by the value specified for <code>Step percentage</code>. For example, a linear deployment that uses a <code>Step percentage</code> of 10 deploys the configuration to 10 percent of the hosts. After those deployments are complete, the system deploys the configuration to the next 10 percent. This continues until 100% of the targets have successfully received the configuration.</p> <p> <b>Exponential</b>: For this type, AppConfig processes the deployment exponentially using the following formula: <code>G*(2^N)</code>. In this formula, <code>G</code> is the growth factor specified by the user and <code>N</code> is the number of steps until the configuration is deployed to all targets. For example, if you specify a growth factor of 2, then the system rolls out the configuration as follows:</p> <p> <code>2*(2^0)</code> </p> <p> <code>2*(2^1)</code> </p> <p> <code>2*(2^2)</code> </p> <p>Expressed numerically, the deployment rolls out as follows: 2% of the targets, 4% of the targets, 8% of the targets, and continues until the configuration has been deployed to all targets.</p>',
        default: undefined,
      }),
    ),
    ReplicateTo: t.Optional(
      t.UnionEnum(['NONE', 'SSM_DOCUMENT'], {
        description: 'Save the deployment strategy to a Systems Manager (SSM) document.',
        default: undefined,
      }),
    ),
    Tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 0,
        maxProperties: 50,
        description:
          'Metadata to assign to the deployment strategy. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
      }),
    ),
  }),
  GetDeploymentStrategyParams: t.Object({
    DeploymentStrategyId: t.String({
      pattern: '(^[a-z0-9]{4,7}$|^AppConfig\\.[A-Za-z0-9]{9,40}$)',
    }),
  }),
  GetDeploymentStrategyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDeploymentStrategyParams: t.Object({
    DeploymentStrategyId: t.String({
      pattern: '(^[a-z0-9]{4,7}$|^AppConfig\\.[A-Za-z0-9]{9,40}$)',
    }),
  }),
  UpdateDeploymentStrategyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDeploymentStrategyBody: t.Object({
    Description: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 1024,
        description: 'A description of the deployment strategy.',
      }),
    ),
    DeploymentDurationInMinutes: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 1440,
        description: 'Total amount of time for a deployment to last.',
      }),
    ),
    FinalBakeTimeInMinutes: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 1440,
        description:
          'The amount of time that AppConfig monitors for alarms before considering the deployment to be complete and no longer eligible for automatic rollback.',
      }),
    ),
    GrowthFactor: t.Optional(
      t.Number({
        format: 'float',
        minimum: 1,
        maximum: 100,
        description:
          'The percentage of targets to receive a deployed configuration during each interval.',
      }),
    ),
    GrowthType: t.Optional(
      t.UnionEnum(['LINEAR', 'EXPONENTIAL'], {
        description:
          '<p>The algorithm used to define how percentage grows over time. AppConfig supports the following growth types:</p> <p> <b>Linear</b>: For this type, AppConfig processes the deployment by increments of the growth factor evenly distributed over the deployment time. For example, a linear deployment that uses a growth factor of 20 initially makes the configuration available to 20 percent of the targets. After 1/5th of the deployment time has passed, the system updates the percentage to 40 percent. This continues until 100% of the targets are set to receive the deployed configuration.</p> <p> <b>Exponential</b>: For this type, AppConfig processes the deployment exponentially using the following formula: <code>G*(2^N)</code>. In this formula, <code>G</code> is the growth factor specified by the user and <code>N</code> is the number of steps until the configuration is deployed to all targets. For example, if you specify a growth factor of 2, then the system rolls out the configuration as follows:</p> <p> <code>2*(2^0)</code> </p> <p> <code>2*(2^1)</code> </p> <p> <code>2*(2^2)</code> </p> <p>Expressed numerically, the deployment rolls out as follows: 2% of the targets, 4% of the targets, 8% of the targets, and continues until the configuration has been deployed to all targets.</p>',
        default: undefined,
      }),
    ),
  }),
} as const

export type DeploymentstrategiesModel = {
  [k in keyof typeof DeploymentstrategiesModel]: UnwrapSchema<(typeof DeploymentstrategiesModel)[k]>
}
