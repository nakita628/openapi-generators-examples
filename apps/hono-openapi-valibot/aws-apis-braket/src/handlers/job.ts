import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        jobArn: v.pipe(
          v.string(),
          v.regex(/^arn:aws[a-z\-]*:braket:[a-z0-9\-]*:[0-9]{12}:job\/.*$/),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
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
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        algorithmSpecification: v.pipe(
          v.partial(
            v.object({
              containerImage: v.intersect([
                ContainerImageSchema,
                v.pipe(
                  v.any(),
                  v.description('The container image used to create an Amazon Braket job.'),
                ),
              ]),
              scriptModeConfig: v.intersect([
                ScriptModeConfigSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Configures the paths to the Python scripts used for entry and training.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Defines the Amazon Braket job to be created. Specifies the container image the job uses and the paths to the Python scripts used for entry and training.',
          ),
        ),
        checkpointConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                localPath: v.intersect([
                  String4096Schema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '(Optional) The local directory where checkpoints are written. The default directory is <code>/opt/braket/checkpoints/</code>.',
                    ),
                  ),
                ]),
                s3Uri: v.intersect([
                  S3PathSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Identifies the S3 path where you want Amazon Braket to store checkpoints. For example, <code>s3://bucket-name/key-name-prefix</code>.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Contains information about the output locations for job checkpoint data.',
            ),
          ),
        ),
        clientToken: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('A unique token that guarantees that the call to this API is idempotent.'),
        ),
        deviceConfig: v.pipe(
          v.partial(
            v.object({
              device: v.intersect([
                String256Schema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The primary quantum processing unit (QPU) or simulator used to create and run an Amazon Braket job.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Configures the quantum processing units (QPUs) or simulator used to create and run an Amazon Braket job.',
          ),
        ),
        hyperParameters: v.optional(
          v.pipe(
            v.record(v.string(), HyperParametersValueStringSchema),
            v.description(
              'Algorithm-specific parameters used by an Amazon Braket job that influence the quality of the training job. The values are set with a string of JSON key:value pairs, where the key is the name of the hyperparameter and the value is the value of th hyperparameter.',
            ),
          ),
        ),
        inputDataConfig: v.optional(
          v.pipe(
            v.pipe(v.array(InputFileConfigSchema), v.minLength(0), v.maxLength(20)),
            v.description(
              'A list of parameters that specify the name and type of input data and where it is located.',
            ),
          ),
        ),
        instanceConfig: v.pipe(
          v.partial(
            v.object({
              instanceCount: v.intersect([
                InstanceConfigInstanceCountIntegerSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Configures the number of resource instances to use while running an Amazon Braket job on Amazon Braket. The default value is 1.',
                  ),
                ),
              ]),
              instanceType: v.intersect([
                InstanceTypeSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Configures the type resource instances to use while running an Amazon Braket hybrid job.',
                  ),
                ),
              ]),
              volumeSizeInGb: v.intersect([
                InstanceConfigVolumeSizeInGbIntegerSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The size of the storage volume, in GB, that user wants to provision.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Configures the resource instances to use while running the Amazon Braket hybrid job on Amazon Braket.',
          ),
        ),
        jobName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,50}$/),
            v.minCodePoints(1),
            v.maxCodePoints(50),
          ),
          v.description('The name of the Amazon Braket job.'),
        ),
        outputDataConfig: v.pipe(
          v.partial(
            v.object({
              kmsKeyId: v.intersect([
                String2048Schema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The AWS Key Management Service (AWS KMS) key that Amazon Braket uses to encrypt the job training artifacts at rest using Amazon S3 server-side encryption.',
                  ),
                ),
              ]),
              s3Path: v.intersect([
                S3PathSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Identifies the S3 path where you want Amazon Braket to store the job training artifacts. For example, <code>s3://bucket-name/key-name-prefix</code>.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Specifies the path to the S3 location where you want to store job artifacts and the encryption key used to store them.',
          ),
        ),
        roleArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws[a-z\-]*:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+$/),
          ),
          v.description(
            "The Amazon Resource Name (ARN) of an IAM role that Amazon Braket can assume to perform tasks on behalf of a user. It can access user resources, run an Amazon Braket job container on behalf of user, and output resources to the users' s3 buckets.",
          ),
        ),
        stoppingCondition: v.optional(
          v.pipe(
            v.partial(
              v.object({
                maxRuntimeInSeconds: v.intersect([
                  JobStoppingConditionMaxRuntimeInSecondsIntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The maximum length of time, in seconds, that an Amazon Braket job can run.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Specifies limits for how long an Amazon Braket job can run. '),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description(
              'A tag object that consists of a key and an optional value, used to manage metadata for Amazon Braket resources.',
            ),
          ),
        ),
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
      v.object({
        jobArn: v.pipe(
          v.string(),
          v.regex(/^arn:aws[a-z\-]*:braket:[a-z0-9\-]*:[0-9]{12}:job\/.*$/),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
