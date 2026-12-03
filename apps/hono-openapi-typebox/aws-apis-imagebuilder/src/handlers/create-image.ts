import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ServiceExceptionSchema,
  ClientExceptionSchema,
  ServiceUnavailableExceptionSchema,
  InvalidRequestExceptionSchema,
  IdempotentParameterMismatchExceptionSchema,
  ForbiddenExceptionSchema,
  CallRateLimitExceededExceptionSchema,
  ResourceInUseExceptionSchema,
  TagValueSchema,
  ServiceQuotaExceededExceptionSchema,
  CreateImageResponseSchema,
  NullableBooleanSchema,
  ImageTestsTimeoutMinutesSchema,
  EcrConfigurationSchema,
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

export const createImageHandler = new Hono().put(
  '/CreateImage',
  describeRoute({
    operationId: 'CreateImage',
    description:
      'Creates a new image. This request will create a new image along with all of the configured output resources defined in the distribution configuration. You must specify exactly one recipe for your image, using either a ContainerRecipeArn or an ImageRecipeArn.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(CreateImageResponseSchema)) },
        },
      },
      '480': {
        description: 'ServiceException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ServiceExceptionSchema)) },
        },
      },
      '481': {
        description: 'ClientException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientExceptionSchema)) },
        },
      },
      '482': {
        description: 'ServiceUnavailableException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidRequestException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'IdempotentParameterMismatchException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(IdempotentParameterMismatchExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'ForbiddenException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
        },
      },
      '486': {
        description: 'CallRateLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CallRateLimitExceededExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'ResourceInUseException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceInUseExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'ServiceQuotaExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ServiceQuotaExceededExceptionSchema)),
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
        imageRecipeArn: Type.Optional(
          Type.String({
            pattern:
              '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe/[a-z0-9-_]+/[0-9]+\\.[0-9]+\\.[0-9]+$',
            description:
              'The Amazon Resource Name (ARN) of the image recipe that defines how images are configured, tested, and assessed.',
          }),
        ),
        containerRecipeArn: Type.Optional(
          Type.String({
            pattern:
              '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe/[a-z0-9-_]+/[0-9]+\\.[0-9]+\\.[0-9]+$',
            description:
              'The Amazon Resource Name (ARN) of the container recipe that defines how images are configured and tested.',
          }),
        ),
        distributionConfigurationArn: Type.Optional(
          Type.String({
            pattern:
              '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):distribution-configuration/[a-z0-9-_]+$',
            description:
              'The Amazon Resource Name (ARN) of the distribution configuration that defines and configures the outputs of your pipeline.',
          }),
        ),
        infrastructureConfigurationArn: Type.String({
          pattern:
            '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):infrastructure-configuration/[a-z0-9-_]+$',
          description:
            'The Amazon Resource Name (ARN) of the infrastructure configuration that defines the environment in which your image will be built and tested.',
        }),
        imageTestsConfiguration: Type.Optional(
          Type.Object(
            {
              imageTestsEnabled: Type.Optional(
                Type.Intersect([
                  NullableBooleanSchema,
                  Type.Any({
                    description:
                      'Determines if tests should run after building the image. Image Builder defaults to enable tests to run following the image build, before image distribution.',
                  }),
                ]),
              ),
              timeoutMinutes: Type.Optional(
                Type.Intersect([
                  ImageTestsTimeoutMinutesSchema,
                  Type.Any({
                    description:
                      '<p>The maximum time in minutes that tests are permitted to run.</p> <note> <p>The timeoutMinutes attribute is not currently active. This value is ignored.</p> </note>',
                  }),
                ]),
              ),
            },
            {
              description:
                'Configure image tests for your pipeline build. Tests run after building the image, to verify that the AMI or container image is valid before distributing it.',
            },
          ),
        ),
        enhancedImageMetadataEnabled: Type.Optional(
          Type.Boolean({
            description:
              'Collects additional information about the image being created, including the operating system (OS) version and package list. This information is used to enhance the overall experience of using EC2 Image Builder. Enabled by default.',
          }),
        ),
        tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 1,
            maxProperties: 50,
            description: 'The tags of the image.',
          }),
        ),
        clientToken: Type.String({
          minLength: 1,
          maxLength: 36,
          description: 'The idempotency token used to make this request idempotent.',
        }),
        imageScanningConfiguration: Type.Optional(
          Type.Object(
            {
              imageScanningEnabled: Type.Optional(
                Type.Intersect([
                  NullableBooleanSchema,
                  Type.Any({
                    description:
                      'A setting that indicates whether Image Builder keeps a snapshot of the vulnerability scans that Amazon Inspector runs against the build instance when you create a new image.',
                  }),
                ]),
              ),
              ecrConfiguration: Type.Optional(
                Type.Intersect([
                  EcrConfigurationSchema,
                  Type.Any({
                    description: 'Contains Amazon ECR settings for vulnerability scans.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Contains settings for Image Builder image resource and container image scans.',
            },
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
