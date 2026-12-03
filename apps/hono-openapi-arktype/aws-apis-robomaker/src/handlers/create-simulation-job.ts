import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    }),
  ),
  validator(
    'json',
    type({
      'clientRequestToken?': type('string')
        .and(/[a-zA-Z0-9_\-=]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      'outputLocation?': type({
        's3Bucket?': type(S3BucketSchema).and(
          type('unknown').describe('The S3 bucket for output.'),
        ),
        's3Prefix?': type(S3KeySchema).and(
          type('unknown').describe(
            'The S3 folder in the <code>s3Bucket</code> where output files will be placed.',
          ),
        ),
      }).describe('The output location.'),
      'loggingConfig?': type({
        'recordAllRosTopics?': type(BoxedBooleanSchema).and(
          type('unknown').describe(
            '<p>A boolean indicating whether to record all ROS topics.</p> <important> <p>This API is no longer supported and will throw an error if used.</p> </important>AWS RoboMaker is ending support for ROS software suite. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/software-support-policy.html.',
          ),
        ),
      }).describe('The logging configuration.'),
      maxJobDurationInSeconds: type('number.integer').describe(
        'The maximum simulation job duration in seconds (up to 14 days or 1,209,600 seconds. When <code>maxJobDurationInSeconds</code> is reached, the simulation job will status will transition to <code>Completed</code>.',
      ),
      iamRole: type('string')
        .and(/arn:aws:iam::\w+:role\/.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The IAM role name that allows the simulation instance to call the AWS APIs that are specified in its associated policies on your behalf. This is how credentials are passed in to your simulation job. ',
        ),
      'failureBehavior?': type("'Fail' | 'Continue'").describe(
        '<p>The failure behavior the simulation job.</p> <dl> <dt>Continue</dt> <dd> <p>Leaves the instance running for its maximum timeout duration after a <code>4XX</code> error code.</p> </dd> <dt>Fail</dt> <dd> <p>Stop the simulation job and terminate the instance.</p> </dd> </dl>',
      ),
      'robotApplications?': type(type(RobotApplicationConfigSchema).array())
        .and(type('unknown[] == 1'))
        .describe('The robot application to use in the simulation job.'),
      'simulationApplications?': type(type(SimulationApplicationConfigSchema).array())
        .and(type('unknown[] == 1'))
        .describe('The simulation application to use in the simulation job.'),
      'dataSources?': type(type(DataSourceConfigSchema).array())
        .and(type('1 <= unknown[] <= 6'))
        .describe(
          '<p>Specify data sources to mount read-only files from S3 into your simulation. These files are available under <code>/opt/robomaker/datasources/data_source_name</code>. </p> <note> <p>There is a limit of 100 files and a combined size of 25GB for all <code>DataSourceConfig</code> objects. </p> </note>',
        ),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'A map that contains tag keys and tag values that are attached to the simulation job.',
      ),
      'vpcConfig?': type({
        'subnets?': type(SubnetsSchema).and(
          type('unknown').describe('A list of one or more subnet IDs in your VPC.'),
        ),
        'securityGroups?': type(SecurityGroupsSchema).and(
          type('unknown').describe('A list of one or more security groups IDs in your VPC.'),
        ),
        'assignPublicIp?': type(BooleanSchema).and(
          type('unknown').describe('A boolean indicating whether to assign a public IP address.'),
        ),
      }).describe(
        'If your simulation job accesses resources in a VPC, you provide this parameter identifying the list of security group IDs and subnet IDs. These must belong to the same VPC. You must provide at least one security group and two subnet IDs.',
      ),
      'compute?': type({
        'simulationUnitLimit?': type(SimulationUnitSchema).and(
          type('unknown').describe(
            'The simulation unit limit. Your simulation is allocated CPU and memory proportional to the supplied simulation unit limit. A simulation unit is 1 vcpu and 2GB of memory. You are only billed for the SU utilization you consume up to the maximum value provided. The default is 15. ',
          ),
        ),
        'computeType?': type(ComputeTypeSchema).and(
          type('unknown').describe('Compute type information for the simulation job.'),
        ),
        'gpuUnitLimit?': type(GPUUnitSchema).and(
          type('unknown').describe(
            'Compute GPU unit limit for the simulation job. It is the same as the number of GPUs allocated to the SimulationJob.',
          ),
        ),
      }).describe('Compute information for the simulation job.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
