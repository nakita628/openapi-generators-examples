import { t, type UnwrapSchema } from 'elysia'
import {
  BooleanSchema,
  BoxedBooleanSchema,
  ComputeTypeSchema,
  DataSourceConfigSchema,
  GPUUnitSchema,
  RobotApplicationConfigSchema,
  S3BucketSchema,
  S3KeySchema,
  SecurityGroupsSchema,
  SimulationApplicationConfigSchema,
  SimulationUnitSchema,
  SubnetsSchema,
  TagValueSchema,
} from '../../components/schemas'

export const CreatesimulationjobModel = {
  CreateSimulationJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateSimulationJobBody: t.Object({
    clientRequestToken: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9_\\-=]*',
        minLength: 1,
        maxLength: 64,
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      }),
    ),
    outputLocation: t.Optional(
      t.Object(
        {
          s3Bucket: t.Optional(t.Intersect([S3BucketSchema, t.Unknown()])),
          s3Prefix: t.Optional(t.Intersect([S3KeySchema, t.Unknown()])),
        },
        { description: 'The output location.' },
      ),
    ),
    loggingConfig: t.Optional(
      t.Object(
        { recordAllRosTopics: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])) },
        { description: 'The logging configuration.' },
      ),
    ),
    maxJobDurationInSeconds: t.Integer({
      maximum: 9007199254740991,
      description:
        'The maximum simulation job duration in seconds (up to 14 days or 1,209,600 seconds. When <code>maxJobDurationInSeconds</code> is reached, the simulation job will status will transition to <code>Completed</code>.',
    }),
    iamRole: t.String({
      pattern: 'arn:aws:iam::\\w+:role/.*',
      minLength: 1,
      maxLength: 255,
      description:
        'The IAM role name that allows the simulation instance to call the AWS APIs that are specified in its associated policies on your behalf. This is how credentials are passed in to your simulation job. ',
    }),
    failureBehavior: t.Optional(
      t.UnionEnum(['Fail', 'Continue'], {
        description:
          '<p>The failure behavior the simulation job.</p> <dl> <dt>Continue</dt> <dd> <p>Leaves the instance running for its maximum timeout duration after a <code>4XX</code> error code.</p> </dd> <dt>Fail</dt> <dd> <p>Stop the simulation job and terminate the instance.</p> </dd> </dl>',
        default: undefined,
      }),
    ),
    robotApplications: t.Optional(
      t.Array(RobotApplicationConfigSchema, {
        minItems: 1,
        maxItems: 1,
        description: 'The robot application to use in the simulation job.',
      }),
    ),
    simulationApplications: t.Optional(
      t.Array(SimulationApplicationConfigSchema, {
        minItems: 1,
        maxItems: 1,
        description: 'The simulation application to use in the simulation job.',
      }),
    ),
    dataSources: t.Optional(
      t.Array(DataSourceConfigSchema, {
        minItems: 1,
        maxItems: 6,
        description:
          '<p>Specify data sources to mount read-only files from S3 into your simulation. These files are available under <code>/opt/robomaker/datasources/data_source_name</code>. </p> <note> <p>There is a limit of 100 files and a combined size of 25GB for all <code>DataSourceConfig</code> objects. </p> </note>',
      }),
    ),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 0,
        maxProperties: 50,
        description:
          'A map that contains tag keys and tag values that are attached to the simulation job.',
      }),
    ),
    vpcConfig: t.Optional(
      t.Object(
        {
          subnets: t.Optional(t.Intersect([SubnetsSchema, t.Unknown()])),
          securityGroups: t.Optional(t.Intersect([SecurityGroupsSchema, t.Unknown()])),
          assignPublicIp: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
        },
        {
          description:
            'If your simulation job accesses resources in a VPC, you provide this parameter identifying the list of security group IDs and subnet IDs. These must belong to the same VPC. You must provide at least one security group and two subnet IDs.',
        },
      ),
    ),
    compute: t.Optional(
      t.Object(
        {
          simulationUnitLimit: t.Optional(t.Intersect([SimulationUnitSchema, t.Unknown()])),
          computeType: t.Optional(t.Intersect([ComputeTypeSchema, t.Unknown()])),
          gpuUnitLimit: t.Optional(t.Intersect([GPUUnitSchema, t.Unknown()])),
        },
        { description: 'Compute information for the simulation job.' },
      ),
    ),
  }),
} as const

export type CreatesimulationjobModel = {
  [k in keyof typeof CreatesimulationjobModel]: UnwrapSchema<(typeof CreatesimulationjobModel)[k]>
}
