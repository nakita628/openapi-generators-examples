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
  NonEmptyStringSchema,
  ResourceAlreadyExistsExceptionSchema,
  NullableBooleanSchema,
  ImageTestsTimeoutMinutesSchema,
  EcrConfigurationSchema,
  CreateImagePipelineResponseSchema,
  TimezoneSchema,
  PipelineExecutionStartConditionSchema,
} from '../components'

export const createImagePipelineHandler = new Hono().put(
  '/CreateImagePipeline',
  describeRoute({
    operationId: 'CreateImagePipeline',
    description:
      'Creates a new image pipeline. Image pipelines enable you to automate the creation and distribution of images.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateImagePipelineResponseSchema) } },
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
        description: 'ResourceAlreadyExistsException',
        content: { 'application/json': { schema: resolver(ResourceAlreadyExistsExceptionSchema) } },
      },
      '489': {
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
      name: v.pipe(
        v.pipe(v.string(), v.regex(/^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$/)),
        v.description('The name of the image pipeline.'),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description('The description of the image pipeline.'),
        ),
      ),
      imageRecipeArn: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
            ),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the image recipe that will be used to configure images created by this image pipeline.',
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
            'The Amazon Resource Name (ARN) of the container recipe that is used to configure images created by this container pipeline.',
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
          'The Amazon Resource Name (ARN) of the infrastructure configuration that will be used to build images created by this image pipeline.',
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
            'The Amazon Resource Name (ARN) of the distribution configuration that will be used to configure and distribute images created by this image pipeline.',
          ),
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
      schedule: v.optional(
        v.pipe(
          v.partial(
            v.object({
              scheduleExpression: v.intersect([
                NonEmptyStringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The cron expression determines how often EC2 Image Builder evaluates your <code>pipelineExecutionStartCondition</code>.</p> <p>For information on how to format a cron expression in Image Builder, see <a href="https://docs.aws.amazon.com/imagebuilder/latest/userguide/image-builder-cron.html">Use cron expressions in EC2 Image Builder</a>.</p>',
                  ),
                ),
              ]),
              timezone: v.intersect([
                TimezoneSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The timezone that applies to the scheduling expression. For example, "Etc/UTC", "America/Los_Angeles" in the <a href="https://www.joda.org/joda-time/timezones.html">IANA timezone format</a>. If not specified this defaults to UTC.',
                  ),
                ),
              ]),
              pipelineExecutionStartCondition: v.intersect([
                PipelineExecutionStartConditionSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The condition configures when the pipeline should trigger a new image build. When the <code>pipelineExecutionStartCondition</code> is set to <code>EXPRESSION_MATCH_AND_DEPENDENCY_UPDATES_AVAILABLE</code>, and you use semantic version filters on the base image or components in your image recipe, EC2 Image Builder will build a new image only when there are new versions of the image or components in your recipe that match the semantic version filter. When it is set to <code>EXPRESSION_MATCH_ONLY</code>, it will build a new image every time the CRON expression matches the current time. For semantic version syntax, see <a href="https://docs.aws.amazon.com/imagebuilder/latest/APIReference/API_CreateComponent.html">CreateComponent</a> in the <i> EC2 Image Builder API Reference</i>.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'A schedule configures how often and when a pipeline will automatically create a new image.',
          ),
        ),
      ),
      status: v.optional(
        v.pipe(
          v.picklist(['DISABLED', 'ENABLED']),
          v.description('The status of the image pipeline.'),
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description('The tags of the image pipeline.'),
        ),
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
