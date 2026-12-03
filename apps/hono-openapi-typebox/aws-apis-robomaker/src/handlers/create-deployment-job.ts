import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidParameterExceptionSchema,
  ThrottlingExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  CreateDeploymentJobResponseSchema,
  PercentageSchema,
  DeploymentTimeoutSchema,
  S3ObjectSchema,
  DeploymentApplicationConfigSchema,
  TagValueSchema,
  LimitExceededExceptionSchema,
  ConcurrentDeploymentExceptionSchema,
  IdempotentParameterMismatchExceptionSchema,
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

export const createDeploymentJobHandler = new Hono().post(
  '/createDeploymentJob',
  describeRoute({
    deprecated: true,
    operationId: 'CreateDeploymentJob',
    description:
      '<p>Deploys a specific version of a robot application to robots in a fleet.</p> <important> <p>This API is no longer supported and will throw an error if used.</p> </important> <p>The robot application must have a numbered <code>applicationVersion</code> for consistency reasons. To create a new version, use <code>CreateRobotApplicationVersion</code> or see <a href="https://docs.aws.amazon.com/robomaker/latest/dg/create-robot-application-version.html">Creating a Robot Application Version</a>. </p> <note> <p>After 90 days, deployment jobs expire and will be deleted. They will no longer be accessible. </p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CreateDeploymentJobResponseSchema)),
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
        description: 'ConcurrentDeploymentException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ConcurrentDeploymentExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'IdempotentParameterMismatchException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(IdempotentParameterMismatchExceptionSchema)),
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
        deploymentConfig: Type.Optional(
          Type.Object(
            {
              concurrentDeploymentPercentage: Type.Optional(
                Type.Intersect([
                  PercentageSchema,
                  Type.Any({
                    description:
                      'The percentage of robots receiving the deployment at the same time.',
                  }),
                ]),
              ),
              failureThresholdPercentage: Type.Optional(
                Type.Intersect([
                  PercentageSchema,
                  Type.Any({
                    description:
                      'The percentage of deployments that need to fail before stopping deployment.',
                  }),
                ]),
              ),
              robotDeploymentTimeoutInSeconds: Type.Optional(
                Type.Intersect([
                  DeploymentTimeoutSchema,
                  Type.Any({
                    description:
                      'The amount of time, in seconds, to wait for deployment to a single robot to complete. Choose a time between 1 minute and 7 days. The default is 5 hours.',
                  }),
                ]),
              ),
              downloadConditionFile: Type.Optional(
                Type.Intersect([
                  S3ObjectSchema,
                  Type.Any({ description: 'The download condition file.' }),
                ]),
              ),
            },
            { description: 'Information about a deployment configuration.' },
          ),
        ),
        clientRequestToken: Type.String({
          pattern: '[a-zA-Z0-9_\\-=]*',
          minLength: 1,
          maxLength: 64,
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
        fleet: Type.String({
          pattern: 'arn:.*',
          minLength: 1,
          maxLength: 1224,
          description: 'The Amazon Resource Name (ARN) of the fleet to deploy.',
        }),
        deploymentApplicationConfigs: Type.Array(DeploymentApplicationConfigSchema, {
          minItems: 1,
          maxItems: 1,
          description: 'The deployment application configuration.',
        }),
        tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 0,
            maxProperties: 50,
            description:
              'A map that contains tag keys and tag values that are attached to the deployment job.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
