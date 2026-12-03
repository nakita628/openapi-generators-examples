import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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

export const jobHandler = new Hono()
  .put(
    '/job/:jobArn/cancel',
    describeRoute({
      operationId: 'CancelJob',
      description: 'Cancels an Amazon Braket job.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CancelJobResponseSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'InternalServiceException',
          content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
        },
        '485': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        jobArn: z.string().regex(/^arn:aws[a-z\-]*:braket:[a-z0-9\-]*:[0-9]{12}:job\/.*$/),
      }),
    ),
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
          content: { 'application/json': { schema: resolver(CreateJobResponseSchema) } },
        },
        '480': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'DeviceRetiredException',
          content: { 'application/json': { schema: resolver(DeviceRetiredExceptionSchema) } },
        },
        '484': {
          description: 'InternalServiceException',
          content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
        },
        '485': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) },
          },
        },
        '486': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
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
        algorithmSpecification: z
          .object({
            containerImage: z
              .intersection(
                ContainerImageSchema,
                z
                  .any()
                  .meta({
                    description: 'The container image used to create an Amazon Braket job.',
                  }),
              )
              .exactOptional(),
            scriptModeConfig: z
              .intersection(
                ScriptModeConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Configures the paths to the Python scripts used for entry and training.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Defines the Amazon Braket job to be created. Specifies the container image the job uses and the paths to the Python scripts used for entry and training.',
          }),
        checkpointConfig: z
          .object({
            localPath: z
              .intersection(
                String4096Schema,
                z
                  .any()
                  .meta({
                    description:
                      '(Optional) The local directory where checkpoints are written. The default directory is <code>/opt/braket/checkpoints/</code>.',
                  }),
              )
              .exactOptional(),
            s3Uri: z
              .intersection(
                S3PathSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Identifies the S3 path where you want Amazon Braket to store checkpoints. For example, <code>s3://bucket-name/key-name-prefix</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Contains information about the output locations for job checkpoint data.',
          })
          .exactOptional(),
        clientToken: z
          .string()
          .min(1)
          .max(64)
          .meta({
            description: 'A unique token that guarantees that the call to this API is idempotent.',
          }),
        deviceConfig: z
          .object({
            device: z
              .intersection(
                String256Schema,
                z
                  .any()
                  .meta({
                    description:
                      'The primary quantum processing unit (QPU) or simulator used to create and run an Amazon Braket job.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Configures the quantum processing units (QPUs) or simulator used to create and run an Amazon Braket job.',
          }),
        hyperParameters: z
          .record(z.string(), HyperParametersValueStringSchema)
          .meta({
            description:
              'Algorithm-specific parameters used by an Amazon Braket job that influence the quality of the training job. The values are set with a string of JSON key:value pairs, where the key is the name of the hyperparameter and the value is the value of th hyperparameter.',
          })
          .exactOptional(),
        inputDataConfig: z
          .array(InputFileConfigSchema)
          .min(0)
          .max(20)
          .meta({
            description:
              'A list of parameters that specify the name and type of input data and where it is located.',
          })
          .exactOptional(),
        instanceConfig: z
          .object({
            instanceCount: z
              .intersection(
                InstanceConfigInstanceCountIntegerSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Configures the number of resource instances to use while running an Amazon Braket job on Amazon Braket. The default value is 1.',
                  }),
              )
              .exactOptional(),
            instanceType: z
              .intersection(
                InstanceTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Configures the type resource instances to use while running an Amazon Braket hybrid job.',
                  }),
              )
              .exactOptional(),
            volumeSizeInGb: z
              .intersection(
                InstanceConfigVolumeSizeInGbIntegerSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The size of the storage volume, in GB, that user wants to provision.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Configures the resource instances to use while running the Amazon Braket hybrid job on Amazon Braket.',
          }),
        jobName: z
          .string()
          .regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,50}$/)
          .min(1)
          .max(50)
          .meta({ description: 'The name of the Amazon Braket job.' }),
        outputDataConfig: z
          .object({
            kmsKeyId: z
              .intersection(
                String2048Schema,
                z
                  .any()
                  .meta({
                    description:
                      'The AWS Key Management Service (AWS KMS) key that Amazon Braket uses to encrypt the job training artifacts at rest using Amazon S3 server-side encryption.',
                  }),
              )
              .exactOptional(),
            s3Path: z
              .intersection(
                S3PathSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Identifies the S3 path where you want Amazon Braket to store the job training artifacts. For example, <code>s3://bucket-name/key-name-prefix</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies the path to the S3 location where you want to store job artifacts and the encryption key used to store them.',
          }),
        roleArn: z
          .string()
          .regex(/^arn:aws[a-z\-]*:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+$/)
          .meta({
            description:
              "The Amazon Resource Name (ARN) of an IAM role that Amazon Braket can assume to perform tasks on behalf of a user. It can access user resources, run an Amazon Braket job container on behalf of user, and output resources to the users' s3 buckets.",
          }),
        stoppingCondition: z
          .object({
            maxRuntimeInSeconds: z
              .intersection(
                JobStoppingConditionMaxRuntimeInSecondsIntegerSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The maximum length of time, in seconds, that an Amazon Braket job can run.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Specifies limits for how long an Amazon Braket job can run. ' })
          .exactOptional(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              'A tag object that consists of a key and an optional value, used to manage metadata for Amazon Braket resources.',
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(GetJobResponseSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'InternalServiceException',
          content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
        },
        '484': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        jobArn: z.string().regex(/^arn:aws[a-z\-]*:braket:[a-z0-9\-]*:[0-9]{12}:job\/.*$/),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
