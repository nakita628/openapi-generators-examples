import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterExceptionSchema,
  ThrottlingExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagValueSchema,
  LimitExceededExceptionSchema,
  IdempotentParameterMismatchExceptionSchema,
  CreateSimulationJobResponseSchema,
  S3BucketSchema,
  S3KeySchema,
  BoxedBooleanSchema,
  RobotApplicationConfigSchema,
  SimulationApplicationConfigSchema,
  DataSourceConfigSchema,
  SubnetsSchema,
  SecurityGroupsSchema,
  BooleanSchema,
  SimulationUnitSchema,
  ComputeTypeSchema,
  GPUUnitSchema,
  ServiceUnavailableExceptionSchema,
} from '../components'

export const createSimulationJobHandler = new Hono().post(
  '/createSimulationJob',
  describeRoute({
    operationId: 'CreateSimulationJob',
    description:
      '<p>Creates a simulation job.</p> <note> <p>After 90 days, simulation jobs expire and will be deleted. They will no longer be accessible. </p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateSimulationJobResponseSchema) } },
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
        description: 'IdempotentParameterMismatchException',
        content: {
          'application/json': { schema: resolver(IdempotentParameterMismatchExceptionSchema) },
        },
      },
      '486': {
        description: 'ServiceUnavailableException',
        content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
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
      clientRequestToken: z
        .string()
        .regex(/[a-zA-Z0-9_\-=]*/)
        .min(1)
        .max(64)
        .meta({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        })
        .exactOptional(),
      outputLocation: z
        .object({
          s3Bucket: z
            .intersection(
              S3BucketSchema,
              z.any().meta({ description: 'The S3 bucket for output.' }),
            )
            .exactOptional(),
          s3Prefix: z
            .intersection(
              S3KeySchema,
              z
                .any()
                .meta({
                  description:
                    'The S3 folder in the <code>s3Bucket</code> where output files will be placed.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The output location.' })
        .exactOptional(),
      loggingConfig: z
        .object({
          recordAllRosTopics: z
            .intersection(
              BoxedBooleanSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>A boolean indicating whether to record all ROS topics.</p> <important> <p>This API is no longer supported and will throw an error if used.</p> </important>AWS RoboMaker is ending support for ROS software suite. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/software-support-policy.html.',
                  deprecated: true,
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The logging configuration.' })
        .exactOptional(),
      maxJobDurationInSeconds: z
        .int()
        .meta({
          description:
            'The maximum simulation job duration in seconds (up to 14 days or 1,209,600 seconds. When <code>maxJobDurationInSeconds</code> is reached, the simulation job will status will transition to <code>Completed</code>.',
        }),
      iamRole: z
        .string()
        .regex(/arn:aws:iam::\w+:role\/.*/)
        .min(1)
        .max(255)
        .meta({
          description:
            'The IAM role name that allows the simulation instance to call the AWS APIs that are specified in its associated policies on your behalf. This is how credentials are passed in to your simulation job. ',
        }),
      failureBehavior: z
        .enum(['Fail', 'Continue'])
        .meta({
          description:
            '<p>The failure behavior the simulation job.</p> <dl> <dt>Continue</dt> <dd> <p>Leaves the instance running for its maximum timeout duration after a <code>4XX</code> error code.</p> </dd> <dt>Fail</dt> <dd> <p>Stop the simulation job and terminate the instance.</p> </dd> </dl>',
        })
        .exactOptional(),
      robotApplications: z
        .array(RobotApplicationConfigSchema)
        .length(1)
        .meta({ description: 'The robot application to use in the simulation job.' })
        .exactOptional(),
      simulationApplications: z
        .array(SimulationApplicationConfigSchema)
        .length(1)
        .meta({ description: 'The simulation application to use in the simulation job.' })
        .exactOptional(),
      dataSources: z
        .array(DataSourceConfigSchema)
        .min(1)
        .max(6)
        .meta({
          description:
            '<p>Specify data sources to mount read-only files from S3 into your simulation. These files are available under <code>/opt/robomaker/datasources/data_source_name</code>. </p> <note> <p>There is a limit of 100 files and a combined size of 25GB for all <code>DataSourceConfig</code> objects. </p> </note>',
        })
        .exactOptional(),
      tags: z
        .record(z.string(), TagValueSchema)
        .meta({
          description:
            'A map that contains tag keys and tag values that are attached to the simulation job.',
        })
        .exactOptional(),
      vpcConfig: z
        .object({
          subnets: z
            .intersection(
              SubnetsSchema,
              z.any().meta({ description: 'A list of one or more subnet IDs in your VPC.' }),
            )
            .exactOptional(),
          securityGroups: z
            .intersection(
              SecurityGroupsSchema,
              z
                .any()
                .meta({ description: 'A list of one or more security groups IDs in your VPC.' }),
            )
            .exactOptional(),
          assignPublicIp: z
            .intersection(
              BooleanSchema,
              z
                .any()
                .meta({
                  description: 'A boolean indicating whether to assign a public IP address.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'If your simulation job accesses resources in a VPC, you provide this parameter identifying the list of security group IDs and subnet IDs. These must belong to the same VPC. You must provide at least one security group and two subnet IDs.',
        })
        .exactOptional(),
      compute: z
        .object({
          simulationUnitLimit: z
            .intersection(
              SimulationUnitSchema,
              z
                .any()
                .meta({
                  description:
                    'The simulation unit limit. Your simulation is allocated CPU and memory proportional to the supplied simulation unit limit. A simulation unit is 1 vcpu and 2GB of memory. You are only billed for the SU utilization you consume up to the maximum value provided. The default is 15. ',
                }),
            )
            .exactOptional(),
          computeType: z
            .intersection(
              ComputeTypeSchema,
              z.any().meta({ description: 'Compute type information for the simulation job.' }),
            )
            .exactOptional(),
          gpuUnitLimit: z
            .intersection(
              GPUUnitSchema,
              z
                .any()
                .meta({
                  description:
                    'Compute GPU unit limit for the simulation job. It is the same as the number of GPUs allocated to the SimulationJob.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Compute information for the simulation job.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
