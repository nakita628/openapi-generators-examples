import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const createSimulationJobHandler = new Hono().post(
  '/createSimulationJob',
  describeRoute({
    operationId: 'CreateSimulationJob',
    description:
      '<p>Creates a simulation job.</p> <note> <p>After 90 days, simulation jobs expire and will be deleted. They will no longer be accessible. </p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CreateSimulationJobResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InternalServerException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'ThrottlingException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
        },
      },
      '484': {
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'IdempotentParameterMismatchException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(IdempotentParameterMismatchExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'ServiceUnavailableException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    toStandardSchemaV1(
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
  ),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        clientRequestToken: Type.Optional(
          Type.String({
            pattern: '[a-zA-Z0-9_\\-=]*',
            minLength: 1,
            maxLength: 64,
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
          }),
        ),
        outputLocation: Type.Optional(
          Type.Object(
            {
              s3Bucket: Type.Optional(
                Type.Intersect([
                  S3BucketSchema,
                  Type.Any({ description: 'The S3 bucket for output.' }),
                ]),
              ),
              s3Prefix: Type.Optional(
                Type.Intersect([
                  S3KeySchema,
                  Type.Any({
                    description:
                      'The S3 folder in the <code>s3Bucket</code> where output files will be placed.',
                  }),
                ]),
              ),
            },
            { description: 'The output location.' },
          ),
        ),
        loggingConfig: Type.Optional(
          Type.Object(
            {
              recordAllRosTopics: Type.Optional(
                Type.Intersect([
                  BoxedBooleanSchema,
                  Type.Any({
                    description:
                      '<p>A boolean indicating whether to record all ROS topics.</p> <important> <p>This API is no longer supported and will throw an error if used.</p> </important>AWS RoboMaker is ending support for ROS software suite. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/software-support-policy.html.',
                    deprecated: true,
                  }),
                ]),
              ),
            },
            { description: 'The logging configuration.' },
          ),
        ),
        maxJobDurationInSeconds: Type.Integer({
          description:
            'The maximum simulation job duration in seconds (up to 14 days or 1,209,600 seconds. When <code>maxJobDurationInSeconds</code> is reached, the simulation job will status will transition to <code>Completed</code>.',
        }),
        iamRole: Type.String({
          pattern: 'arn:aws:iam::\\w+:role/.*',
          minLength: 1,
          maxLength: 255,
          description:
            'The IAM role name that allows the simulation instance to call the AWS APIs that are specified in its associated policies on your behalf. This is how credentials are passed in to your simulation job. ',
        }),
        failureBehavior: Type.Optional(
          Type.Union([Type.Literal('Fail'), Type.Literal('Continue')], {
            description:
              '<p>The failure behavior the simulation job.</p> <dl> <dt>Continue</dt> <dd> <p>Leaves the instance running for its maximum timeout duration after a <code>4XX</code> error code.</p> </dd> <dt>Fail</dt> <dd> <p>Stop the simulation job and terminate the instance.</p> </dd> </dl>',
          }),
        ),
        robotApplications: Type.Optional(
          Type.Array(RobotApplicationConfigSchema, {
            minItems: 1,
            maxItems: 1,
            description: 'The robot application to use in the simulation job.',
          }),
        ),
        simulationApplications: Type.Optional(
          Type.Array(SimulationApplicationConfigSchema, {
            minItems: 1,
            maxItems: 1,
            description: 'The simulation application to use in the simulation job.',
          }),
        ),
        dataSources: Type.Optional(
          Type.Array(DataSourceConfigSchema, {
            minItems: 1,
            maxItems: 6,
            description:
              '<p>Specify data sources to mount read-only files from S3 into your simulation. These files are available under <code>/opt/robomaker/datasources/data_source_name</code>. </p> <note> <p>There is a limit of 100 files and a combined size of 25GB for all <code>DataSourceConfig</code> objects. </p> </note>',
          }),
        ),
        tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 0,
            maxProperties: 50,
            description:
              'A map that contains tag keys and tag values that are attached to the simulation job.',
          }),
        ),
        vpcConfig: Type.Optional(
          Type.Object(
            {
              subnets: Type.Optional(
                Type.Intersect([
                  SubnetsSchema,
                  Type.Any({ description: 'A list of one or more subnet IDs in your VPC.' }),
                ]),
              ),
              securityGroups: Type.Optional(
                Type.Intersect([
                  SecurityGroupsSchema,
                  Type.Any({
                    description: 'A list of one or more security groups IDs in your VPC.',
                  }),
                ]),
              ),
              assignPublicIp: Type.Optional(
                Type.Intersect([
                  BooleanSchema,
                  Type.Any({
                    description: 'A boolean indicating whether to assign a public IP address.',
                  }),
                ]),
              ),
            },
            {
              description:
                'If your simulation job accesses resources in a VPC, you provide this parameter identifying the list of security group IDs and subnet IDs. These must belong to the same VPC. You must provide at least one security group and two subnet IDs.',
            },
          ),
        ),
        compute: Type.Optional(
          Type.Object(
            {
              simulationUnitLimit: Type.Optional(
                Type.Intersect([
                  SimulationUnitSchema,
                  Type.Any({
                    description:
                      'The simulation unit limit. Your simulation is allocated CPU and memory proportional to the supplied simulation unit limit. A simulation unit is 1 vcpu and 2GB of memory. You are only billed for the SU utilization you consume up to the maximum value provided. The default is 15. ',
                  }),
                ]),
              ),
              computeType: Type.Optional(
                Type.Intersect([
                  ComputeTypeSchema,
                  Type.Any({ description: 'Compute type information for the simulation job.' }),
                ]),
              ),
              gpuUnitLimit: Type.Optional(
                Type.Intersect([
                  GPUUnitSchema,
                  Type.Any({
                    description:
                      'Compute GPU unit limit for the simulation job. It is the same as the number of GPUs allocated to the SimulationJob.',
                  }),
                ]),
              ),
            },
            { description: 'Compute information for the simulation job.' },
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
