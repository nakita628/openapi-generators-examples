import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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

export const createImageHandler = new Hono().put(
  '/CreateImage',
  describeRoute({
    operationId: 'CreateImage',
    description:
      'Creates a new image. This request will create a new image along with all of the configured output resources defined in the distribution configuration. You must specify exactly one recipe for your image, using either a ContainerRecipeArn or an ImageRecipeArn.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateImageResponseSchema) } },
      },
      '480': {
        description: 'ServiceException',
        content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
      },
      '481': {
        description: 'ClientException',
        content: { 'application/json': { schema: resolver(ClientExceptionSchema) } },
      },
      '482': {
        description: 'ServiceUnavailableException',
        content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
      },
      '483': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '484': {
        description: 'IdempotentParameterMismatchException',
        content: {
          'application/json': { schema: resolver(IdempotentParameterMismatchExceptionSchema) },
        },
      },
      '485': {
        description: 'ForbiddenException',
        content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
      },
      '486': {
        description: 'CallRateLimitExceededException',
        content: { 'application/json': { schema: resolver(CallRateLimitExceededExceptionSchema) } },
      },
      '487': {
        description: 'ResourceInUseException',
        content: { 'application/json': { schema: resolver(ResourceInUseExceptionSchema) } },
      },
      '488': {
        description: 'ServiceQuotaExceededException',
        content: { 'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) } },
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
      imageRecipeArn: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
            ),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the image recipe that defines how images are configured, tested, and assessed.',
          ),
        ),
      ),
      containerRecipeArn: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
            ),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the container recipe that defines how images are configured and tested.',
          ),
        ),
      ),
      distributionConfigurationArn: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):distribution-configuration\/[a-z0-9-_]+$/,
            ),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the distribution configuration that defines and configures the outputs of your pipeline.',
          ),
        ),
      ),
      infrastructureConfigurationArn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):infrastructure-configuration\/[a-z0-9-_]+$/,
          ),
        ),
        v.description(
          'The Amazon Resource Name (ARN) of the infrastructure configuration that defines the environment in which your image will be built and tested.',
        ),
      ),
      imageTestsConfiguration: v.optional(
        v.pipe(
          v.partial(
            v.object({
              imageTestsEnabled: v.intersect([
                NullableBooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Determines if tests should run after building the image. Image Builder defaults to enable tests to run following the image build, before image distribution.',
                  ),
                ),
              ]),
              timeoutMinutes: v.intersect([
                ImageTestsTimeoutMinutesSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The maximum time in minutes that tests are permitted to run.</p> <note> <p>The timeoutMinutes attribute is not currently active. This value is ignored.</p> </note>',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Configure image tests for your pipeline build. Tests run after building the image, to verify that the AMI or container image is valid before distributing it.',
          ),
        ),
      ),
      enhancedImageMetadataEnabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Collects additional information about the image being created, including the operating system (OS) version and package list. This information is used to enhance the overall experience of using EC2 Image Builder. Enabled by default.',
          ),
        ),
      ),
      tags: v.optional(
        v.pipe(v.record(v.string(), TagValueSchema), v.description('The tags of the image.')),
      ),
      clientToken: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
        v.description('The idempotency token used to make this request idempotent.'),
      ),
      imageScanningConfiguration: v.optional(
        v.pipe(
          v.partial(
            v.object({
              imageScanningEnabled: v.intersect([
                NullableBooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A setting that indicates whether Image Builder keeps a snapshot of the vulnerability scans that Amazon Inspector runs against the build instance when you create a new image.',
                  ),
                ),
              ]),
              ecrConfiguration: v.intersect([
                EcrConfigurationSchema,
                v.pipe(
                  v.any(),
                  v.description('Contains Amazon ECR settings for vulnerability scans.'),
                ),
              ]),
            }),
          ),
          v.description(
            'Contains settings for Image Builder image resource and container image scans.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
