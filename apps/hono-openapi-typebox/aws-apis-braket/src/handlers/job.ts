import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CancelJobResponseSchema,
  ResourceNotFoundExceptionSchema,
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  ThrottlingExceptionSchema,
  InternalServiceExceptionSchema,
  ValidationExceptionSchema,
  CreateJobResponseSchema,
  ContainerImageSchema,
  ScriptModeConfigSchema,
  String4096Schema,
  S3PathSchema,
  String256Schema,
  HyperParametersValueStringSchema,
  InputFileConfigSchema,
  InstanceConfigInstanceCountIntegerSchema,
  InstanceTypeSchema,
  InstanceConfigVolumeSizeInGbIntegerSchema,
  String2048Schema,
  JobStoppingConditionMaxRuntimeInSecondsIntegerSchema,
  StringSchema,
  DeviceRetiredExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  GetJobResponseSchema,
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

export const jobHandler = new Hono()
  .put(
    '/job/:jobArn/cancel',
    describeRoute({
      operationId: 'CancelJob',
      description: 'Cancels an Amazon Braket job.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CancelJobResponseSchema)) },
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
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          jobArn: Type.String({
            pattern: '^arn:aws[a-z\\-]*:braket:[a-z0-9\\-]*:[0-9]{12}:job/.*$',
          }),
        }),
      ),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/job',
    describeRoute({
      operationId: 'CreateJob',
      description: 'Creates an Amazon Braket job.',
      responses: {
        '201': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CreateJobResponseSchema)) },
          },
        },
        '480': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '483': {
          description: 'DeviceRetiredException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeviceRetiredExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceQuotaExceededExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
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
          algorithmSpecification: Type.Object(
            {
              containerImage: Type.Optional(
                Type.Intersect([
                  ContainerImageSchema,
                  Type.Any({
                    description: 'The container image used to create an Amazon Braket job.',
                  }),
                ]),
              ),
              scriptModeConfig: Type.Optional(
                Type.Intersect([
                  ScriptModeConfigSchema,
                  Type.Any({
                    description:
                      'Configures the paths to the Python scripts used for entry and training.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Defines the Amazon Braket job to be created. Specifies the container image the job uses and the paths to the Python scripts used for entry and training.',
            },
          ),
          checkpointConfig: Type.Optional(
            Type.Object(
              {
                localPath: Type.Optional(
                  Type.Intersect([
                    String4096Schema,
                    Type.Any({
                      description:
                        '(Optional) The local directory where checkpoints are written. The default directory is <code>/opt/braket/checkpoints/</code>.',
                    }),
                  ]),
                ),
                s3Uri: Type.Optional(
                  Type.Intersect([
                    S3PathSchema,
                    Type.Any({
                      description:
                        'Identifies the S3 path where you want Amazon Braket to store checkpoints. For example, <code>s3://bucket-name/key-name-prefix</code>.',
                    }),
                  ]),
                ),
              },
              {
                description:
                  'Contains information about the output locations for job checkpoint data.',
              },
            ),
          ),
          clientToken: Type.String({
            minLength: 1,
            maxLength: 64,
            description: 'A unique token that guarantees that the call to this API is idempotent.',
          }),
          deviceConfig: Type.Object(
            {
              device: Type.Optional(
                Type.Intersect([
                  String256Schema,
                  Type.Any({
                    description:
                      'The primary quantum processing unit (QPU) or simulator used to create and run an Amazon Braket job.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Configures the quantum processing units (QPUs) or simulator used to create and run an Amazon Braket job.',
            },
          ),
          hyperParameters: Type.Optional(
            Type.Record(Type.String(), HyperParametersValueStringSchema, {
              minProperties: 0,
              maxProperties: 100,
              description:
                'Algorithm-specific parameters used by an Amazon Braket job that influence the quality of the training job. The values are set with a string of JSON key:value pairs, where the key is the name of the hyperparameter and the value is the value of th hyperparameter.',
            }),
          ),
          inputDataConfig: Type.Optional(
            Type.Array(InputFileConfigSchema, {
              minItems: 0,
              maxItems: 20,
              description:
                'A list of parameters that specify the name and type of input data and where it is located.',
            }),
          ),
          instanceConfig: Type.Object(
            {
              instanceCount: Type.Optional(
                Type.Intersect([
                  InstanceConfigInstanceCountIntegerSchema,
                  Type.Any({
                    description:
                      'Configures the number of resource instances to use while running an Amazon Braket job on Amazon Braket. The default value is 1.',
                  }),
                ]),
              ),
              instanceType: Type.Optional(
                Type.Intersect([
                  InstanceTypeSchema,
                  Type.Any({
                    description:
                      'Configures the type resource instances to use while running an Amazon Braket hybrid job.',
                  }),
                ]),
              ),
              volumeSizeInGb: Type.Optional(
                Type.Intersect([
                  InstanceConfigVolumeSizeInGbIntegerSchema,
                  Type.Any({
                    description:
                      'The size of the storage volume, in GB, that user wants to provision.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Configures the resource instances to use while running the Amazon Braket hybrid job on Amazon Braket.',
            },
          ),
          jobName: Type.String({
            pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,50}$',
            minLength: 1,
            maxLength: 50,
            description: 'The name of the Amazon Braket job.',
          }),
          outputDataConfig: Type.Object(
            {
              kmsKeyId: Type.Optional(
                Type.Intersect([
                  String2048Schema,
                  Type.Any({
                    description:
                      'The AWS Key Management Service (AWS KMS) key that Amazon Braket uses to encrypt the job training artifacts at rest using Amazon S3 server-side encryption.',
                  }),
                ]),
              ),
              s3Path: Type.Optional(
                Type.Intersect([
                  S3PathSchema,
                  Type.Any({
                    description:
                      'Identifies the S3 path where you want Amazon Braket to store the job training artifacts. For example, <code>s3://bucket-name/key-name-prefix</code>.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Specifies the path to the S3 location where you want to store job artifacts and the encryption key used to store them.',
            },
          ),
          roleArn: Type.String({
            pattern: '^arn:aws[a-z\\-]*:iam::\\d{12}:role/?[a-zA-Z_0-9+=,.@\\-_/]+$',
            description:
              "The Amazon Resource Name (ARN) of an IAM role that Amazon Braket can assume to perform tasks on behalf of a user. It can access user resources, run an Amazon Braket job container on behalf of user, and output resources to the users' s3 buckets.",
          }),
          stoppingCondition: Type.Optional(
            Type.Object(
              {
                maxRuntimeInSeconds: Type.Optional(
                  Type.Intersect([
                    JobStoppingConditionMaxRuntimeInSecondsIntegerSchema,
                    Type.Any({
                      description:
                        'The maximum length of time, in seconds, that an Amazon Braket job can run.',
                    }),
                  ]),
                ),
              },
              { description: 'Specifies limits for how long an Amazon Braket job can run. ' },
            ),
          ),
          tags: Type.Optional(
            Type.Record(Type.String(), StringSchema, {
              description:
                'A tag object that consists of a key and an optional value, used to manage metadata for Amazon Braket resources.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/job/:jobArn',
    describeRoute({
      operationId: 'GetJob',
      description: 'Retrieves the specified Amazon Braket job.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetJobResponseSchema)) },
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
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '483': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          jobArn: Type.String({
            pattern: '^arn:aws[a-z\\-]*:braket:[a-z0-9\\-]*:[0-9]{12}:job/.*$',
          }),
        }),
      ),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
