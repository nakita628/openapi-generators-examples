import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidParameterExceptionSchema,
  ThrottlingExceptionSchema,
  InternalServerExceptionSchema,
  LimitExceededExceptionSchema,
  IdempotentParameterMismatchExceptionSchema,
  S3EtagSchema,
  CreateSimulationApplicationVersionResponseSchema,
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

export const createSimulationApplicationVersionHandler = new Hono().post(
  '/createSimulationApplicationVersion',
  describeRoute({
    operationId: 'CreateSimulationApplicationVersion',
    description: 'Creates a simulation application with a specific revision id.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CreateSimulationApplicationVersionResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'IdempotentParameterMismatchException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(IdempotentParameterMismatchExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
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
        description: 'InternalServerException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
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
        application: Type.String({
          pattern: 'arn:.*',
          minLength: 1,
          maxLength: 1224,
          description: 'The application information for the simulation application.',
        }),
        currentRevisionId: Type.Optional(
          Type.String({
            pattern: '[a-zA-Z0-9_.\\-]*',
            minLength: 1,
            maxLength: 40,
            description:
              'The current revision id for the simulation application. If you provide a value and it matches the latest revision ID, a new version will be created.',
          }),
        ),
        s3Etags: Type.Optional(
          Type.Array(S3EtagSchema, {
            description:
              'The Amazon S3 eTag identifier for the zip file bundle that you use to create the simulation application.',
          }),
        ),
        imageDigest: Type.Optional(
          Type.String({
            pattern: '[Ss][Hh][Aa]256:[0-9a-fA-F]{64}',
            minLength: 0,
            maxLength: 72,
            description:
              'The SHA256 digest used to identify the Docker image URI used to created the simulation application.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
