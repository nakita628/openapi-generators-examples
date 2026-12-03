import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ResourceNotFoundExceptionSchema,
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  ThrottlingExceptionSchema,
  InternalServiceExceptionSchema,
  ValidationExceptionSchema,
  CancelQuantumTaskResponseSchema,
  StringSchema,
  DeviceRetiredExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  CreateQuantumTaskResponseSchema,
  DeviceOfflineExceptionSchema,
  GetQuantumTaskResponseSchema,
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

export const quantumTaskHandler = new Hono()
  .put(
    '/quantum-task/:quantumTaskArn/cancel',
    describeRoute({
      operationId: 'CancelQuantumTask',
      description: 'Cancels the specified task.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CancelQuantumTaskResponseSchema)),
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
        Type.Object({ quantumTaskArn: Type.String({ minLength: 1, maxLength: 256 }) }),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          clientToken: Type.String({
            minLength: 1,
            maxLength: 64,
            description: 'The client token associated with the request.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quantum-task',
    describeRoute({
      operationId: 'CreateQuantumTask',
      description: 'Creates a quantum task.',
      responses: {
        '201': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateQuantumTaskResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '482': {
          description: 'DeviceOfflineException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeviceOfflineExceptionSchema)),
            },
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
          action: Type.String({ description: 'The action associated with the task.' }),
          clientToken: Type.String({
            minLength: 1,
            maxLength: 64,
            description: 'The client token associated with the request.',
          }),
          deviceArn: Type.String({
            minLength: 1,
            maxLength: 256,
            description: 'The ARN of the device to run the task on.',
          }),
          deviceParameters: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 48000,
              description: 'The parameters for the device to run the task on.',
            }),
          ),
          jobToken: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 128,
              description:
                'The token for an Amazon Braket job that associates it with the quantum task.',
            }),
          ),
          outputS3Bucket: Type.String({
            minLength: 3,
            maxLength: 63,
            description: 'The S3 bucket to store task result files in.',
          }),
          outputS3KeyPrefix: Type.String({
            minLength: 1,
            maxLength: 1024,
            description:
              'The key prefix for the location in the S3 bucket to store task results in.',
          }),
          shots: Type.Integer({
            minimum: 0,
            description: 'The number of shots to use for the task.',
          }),
          tags: Type.Optional(
            Type.Record(Type.String(), StringSchema, {
              description: "Tags to be added to the quantum task you're creating.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quantum-task/:quantumTaskArn',
    describeRoute({
      operationId: 'GetQuantumTask',
      description: 'Retrieves the specified quantum task.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetQuantumTaskResponseSchema)),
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
        Type.Object({ quantumTaskArn: Type.String({ minLength: 1, maxLength: 256 }) }),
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
