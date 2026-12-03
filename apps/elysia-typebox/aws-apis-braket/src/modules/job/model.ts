import { t, type UnwrapSchema } from 'elysia'
import {
  ContainerImageSchema,
  HyperParametersValueStringSchema,
  InputFileConfigSchema,
  InstanceConfigInstanceCountIntegerSchema,
  InstanceConfigVolumeSizeInGbIntegerSchema,
  InstanceTypeSchema,
  JobStoppingConditionMaxRuntimeInSecondsIntegerSchema,
  S3PathSchema,
  ScriptModeConfigSchema,
  StringSchema,
  String2048Schema,
  String256Schema,
  String4096Schema,
} from '../../components/schemas'

export const JobModel = {
  CancelJobParams: t.Object({
    jobArn: t.String({ pattern: '^arn:aws[a-z\\-]*:braket:[a-z0-9\\-]*:[0-9]{12}:job/.*$' }),
  }),
  CancelJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateJobBody: t.Object({
    algorithmSpecification: t.Object(
      {
        containerImage: t.Optional(t.Intersect([ContainerImageSchema, t.Unknown()])),
        scriptModeConfig: t.Optional(t.Intersect([ScriptModeConfigSchema, t.Unknown()])),
      },
      {
        description:
          'Defines the Amazon Braket job to be created. Specifies the container image the job uses and the paths to the Python scripts used for entry and training.',
      },
    ),
    checkpointConfig: t.Optional(
      t.Object(
        {
          localPath: t.Optional(t.Intersect([String4096Schema, t.Unknown()])),
          s3Uri: t.Optional(t.Intersect([S3PathSchema, t.Unknown()])),
        },
        { description: 'Contains information about the output locations for job checkpoint data.' },
      ),
    ),
    clientToken: t.String({
      minLength: 1,
      maxLength: 64,
      description: 'A unique token that guarantees that the call to this API is idempotent.',
    }),
    deviceConfig: t.Object(
      { device: t.Optional(t.Intersect([String256Schema, t.Unknown()])) },
      {
        description:
          'Configures the quantum processing units (QPUs) or simulator used to create and run an Amazon Braket job.',
      },
    ),
    hyperParameters: t.Optional(
      t.Record(t.String(), HyperParametersValueStringSchema, {
        minProperties: 0,
        maxProperties: 100,
        description:
          'Algorithm-specific parameters used by an Amazon Braket job that influence the quality of the training job. The values are set with a string of JSON key:value pairs, where the key is the name of the hyperparameter and the value is the value of th hyperparameter.',
      }),
    ),
    inputDataConfig: t.Optional(
      t.Array(InputFileConfigSchema, {
        minItems: 0,
        maxItems: 20,
        description:
          'A list of parameters that specify the name and type of input data and where it is located.',
      }),
    ),
    instanceConfig: t.Object(
      {
        instanceCount: t.Optional(
          t.Intersect([InstanceConfigInstanceCountIntegerSchema, t.Unknown()]),
        ),
        instanceType: t.Optional(t.Intersect([InstanceTypeSchema, t.Unknown()])),
        volumeSizeInGb: t.Optional(
          t.Intersect([InstanceConfigVolumeSizeInGbIntegerSchema, t.Unknown()]),
        ),
      },
      {
        description:
          'Configures the resource instances to use while running the Amazon Braket hybrid job on Amazon Braket.',
      },
    ),
    jobName: t.String({
      pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,50}$',
      minLength: 1,
      maxLength: 50,
      description: 'The name of the Amazon Braket job.',
    }),
    outputDataConfig: t.Object(
      {
        kmsKeyId: t.Optional(t.Intersect([String2048Schema, t.Unknown()])),
        s3Path: t.Optional(t.Intersect([S3PathSchema, t.Unknown()])),
      },
      {
        description:
          'Specifies the path to the S3 location where you want to store job artifacts and the encryption key used to store them.',
      },
    ),
    roleArn: t.String({
      pattern: '^arn:aws[a-z\\-]*:iam::\\d{12}:role/?[a-zA-Z_0-9+=,.@\\-_/]+$',
      description:
        "The Amazon Resource Name (ARN) of an IAM role that Amazon Braket can assume to perform tasks on behalf of a user. It can access user resources, run an Amazon Braket job container on behalf of user, and output resources to the users' s3 buckets.",
    }),
    stoppingCondition: t.Optional(
      t.Object(
        {
          maxRuntimeInSeconds: t.Optional(
            t.Intersect([JobStoppingConditionMaxRuntimeInSecondsIntegerSchema, t.Unknown()]),
          ),
        },
        { description: 'Specifies limits for how long an Amazon Braket job can run. ' },
      ),
    ),
    tags: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          'A tag object that consists of a key and an optional value, used to manage metadata for Amazon Braket resources.',
      }),
    ),
  }),
  GetJobParams: t.Object({
    jobArn: t.String({ pattern: '^arn:aws[a-z\\-]*:braket:[a-z0-9\\-]*:[0-9]{12}:job/.*$' }),
  }),
  GetJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type JobModel = { [k in keyof typeof JobModel]: UnwrapSchema<(typeof JobModel)[k]> }
