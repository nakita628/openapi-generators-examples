import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  InvalidVersionNumberExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  CreateContainerRecipeResponseSchema,
  ComponentConfigurationSchema,
  NonEmptyStringSchema,
  InstanceBlockDeviceMappingsSchema,
  ContainerRepositoryServiceSchema,
  ResourceAlreadyExistsExceptionSchema,
} from '../components'

export const createContainerRecipeHandler = new Hono().put(
  '/CreateContainerRecipe',
  describeRoute({
    operationId: 'CreateContainerRecipe',
    description:
      'Creates a new container recipe. Container recipes define how images are configured, tested, and assessed.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateContainerRecipeResponseSchema) } },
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
        description: 'InvalidVersionNumberException',
        content: { 'application/json': { schema: resolver(InvalidVersionNumberExceptionSchema) } },
      },
      '488': {
        description: 'ResourceInUseException',
        content: { 'application/json': { schema: resolver(ResourceInUseExceptionSchema) } },
      },
      '489': {
        description: 'ResourceAlreadyExistsException',
        content: { 'application/json': { schema: resolver(ResourceAlreadyExistsExceptionSchema) } },
      },
      '490': {
        description: 'ServiceQuotaExceededException',
        content: { 'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    }),
  ),
  validator(
    'json',
    type({
      containerType: type("'DOCKER'").describe('The type of container to create.'),
      name: type('string')
        .and(/^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$/)
        .describe('The name of the container recipe.'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The description of the container recipe.'),
      semanticVersion: type('string')
        .and(/^[0-9]+\.[0-9]+\.[0-9]+$/)
        .describe(
          '<p>The semantic version of the container recipe. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> </note>',
        ),
      components: type(type(ComponentConfigurationSchema).array())
        .and(type('unknown[] >= 1'))
        .describe(
          'Components for build and test that are included in the container recipe. Recipes require a minimum of one build component, and can have a maximum of 20 build and test components in any combination.',
        ),
      'instanceConfiguration?': type({
        'image?': type(NonEmptyStringSchema).and(
          type('unknown').describe(
            'The AMI ID to use as the base image for a container build and test instance. If not specified, Image Builder will use the appropriate ECS-optimized AMI as a base image.',
          ),
        ),
        'blockDeviceMappings?': type(InstanceBlockDeviceMappingsSchema).and(
          type('unknown').describe(
            'Defines the block devices to attach for building an instance from this Image Builder AMI.',
          ),
        ),
      }).describe(
        'Defines a custom base AMI and block device mapping configurations of an instance used for building and testing container images.',
      ),
      'dockerfileTemplateData?': type('string')
        .and(/[^\x00]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 16000 || ctx.mustBe('at most 16000 characters'))
        .describe('The Dockerfile template used to build your image as an inline data blob.'),
      'dockerfileTemplateUri?': type('string').describe(
        'The Amazon S3 URI for the Dockerfile that will be used to build your container image.',
      ),
      'platformOverride?': type("'Windows' | 'Linux'").describe(
        'Specifies the operating system platform when you use a custom base image.',
      ),
      'imageOsVersionOverride?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('Specifies the operating system version for the base image.'),
      parentImage: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The base image for the container recipe.'),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'Tags that are attached to the container recipe.',
      ),
      'workingDirectory?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The working directory for use during build and test workflows.'),
      targetRepository: type({
        'service?': type(ContainerRepositoryServiceSchema).and(
          type('unknown').describe('Specifies the service in which this image was registered.'),
        ),
        'repositoryName?': type(NonEmptyStringSchema).and(
          type('unknown').describe(
            'The name of the container repository where the output container image is stored. This name is prefixed by the repository location.',
          ),
        ),
      }).describe('The container repository where the output container image is stored.'),
      'kmsKeyId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('Identifies which KMS key is used to encrypt the container image.'),
      clientToken: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe('The client token used to make this request idempotent.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
