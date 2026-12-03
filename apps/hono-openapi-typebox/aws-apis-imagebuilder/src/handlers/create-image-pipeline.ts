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
  NonEmptyStringSchema,
  ResourceAlreadyExistsExceptionSchema,
  NullableBooleanSchema,
  ImageTestsTimeoutMinutesSchema,
  EcrConfigurationSchema,
  CreateImagePipelineResponseSchema,
  TimezoneSchema,
  PipelineExecutionStartConditionSchema,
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

export const createImagePipelineHandler = new Hono().put(
  '/CreateImagePipeline',
  describeRoute({
    operationId: 'CreateImagePipeline',
    description:
      'Creates a new image pipeline. Image pipelines enable you to automate the creation and distribution of images.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CreateImagePipelineResponseSchema)),
          },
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
        description: 'ResourceAlreadyExistsException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceAlreadyExistsExceptionSchema)),
          },
        },
      },
      '489': {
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
        name: Type.String({
          pattern: '^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$',
          description: 'The name of the image pipeline.',
        }),
        description: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 1024,
            description: 'The description of the image pipeline.',
          }),
        ),
        imageRecipeArn: Type.Optional(
          Type.String({
            pattern:
              '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe/[a-z0-9-_]+/[0-9]+\\.[0-9]+\\.[0-9]+$',
            description:
              'The Amazon Resource Name (ARN) of the image recipe that will be used to configure images created by this image pipeline.',
          }),
        ),
        containerRecipeArn: Type.Optional(
          Type.String({
            pattern:
              '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe/[a-z0-9-_]+/[0-9]+\\.[0-9]+\\.[0-9]+$',
            description:
              'The Amazon Resource Name (ARN) of the container recipe that is used to configure images created by this container pipeline.',
          }),
        ),
        infrastructureConfigurationArn: Type.String({
          pattern:
            '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):infrastructure-configuration/[a-z0-9-_]+$',
          description:
            'The Amazon Resource Name (ARN) of the infrastructure configuration that will be used to build images created by this image pipeline.',
        }),
        distributionConfigurationArn: Type.Optional(
          Type.String({
            pattern:
              '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):distribution-configuration/[a-z0-9-_]+$',
            description:
              'The Amazon Resource Name (ARN) of the distribution configuration that will be used to configure and distribute images created by this image pipeline.',
          }),
        ),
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
        schedule: Type.Optional(
          Type.Object(
            {
              scheduleExpression: Type.Optional(
                Type.Intersect([
                  NonEmptyStringSchema,
                  Type.Any({
                    description:
                      '<p>The cron expression determines how often EC2 Image Builder evaluates your <code>pipelineExecutionStartCondition</code>.</p> <p>For information on how to format a cron expression in Image Builder, see <a href="https://docs.aws.amazon.com/imagebuilder/latest/userguide/image-builder-cron.html">Use cron expressions in EC2 Image Builder</a>.</p>',
                  }),
                ]),
              ),
              timezone: Type.Optional(
                Type.Intersect([
                  TimezoneSchema,
                  Type.Any({
                    description:
                      'The timezone that applies to the scheduling expression. For example, "Etc/UTC", "America/Los_Angeles" in the <a href="https://www.joda.org/joda-time/timezones.html">IANA timezone format</a>. If not specified this defaults to UTC.',
                  }),
                ]),
              ),
              pipelineExecutionStartCondition: Type.Optional(
                Type.Intersect([
                  PipelineExecutionStartConditionSchema,
                  Type.Any({
                    description:
                      'The condition configures when the pipeline should trigger a new image build. When the <code>pipelineExecutionStartCondition</code> is set to <code>EXPRESSION_MATCH_AND_DEPENDENCY_UPDATES_AVAILABLE</code>, and you use semantic version filters on the base image or components in your image recipe, EC2 Image Builder will build a new image only when there are new versions of the image or components in your recipe that match the semantic version filter. When it is set to <code>EXPRESSION_MATCH_ONLY</code>, it will build a new image every time the CRON expression matches the current time. For semantic version syntax, see <a href="https://docs.aws.amazon.com/imagebuilder/latest/APIReference/API_CreateComponent.html">CreateComponent</a> in the <i> EC2 Image Builder API Reference</i>.',
                  }),
                ]),
              ),
            },
            {
              description:
                'A schedule configures how often and when a pipeline will automatically create a new image.',
            },
          ),
        ),
        status: Type.Optional(
          Type.Union([Type.Literal('DISABLED'), Type.Literal('ENABLED')], {
            description: 'The status of the image pipeline.',
          }),
        ),
        tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 1,
            maxProperties: 50,
            description: 'The tags of the image pipeline.',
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
