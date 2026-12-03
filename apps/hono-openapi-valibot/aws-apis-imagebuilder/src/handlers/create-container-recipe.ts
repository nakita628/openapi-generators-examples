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
      containerType: v.pipe(v.literal('DOCKER'), v.description('The type of container to create.')),
      name: v.pipe(
        v.pipe(v.string(), v.regex(/^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$/)),
        v.description('The name of the container recipe.'),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description('The description of the container recipe.'),
        ),
      ),
      semanticVersion: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]+\.[0-9]+\.[0-9]+$/)),
        v.description(
          '<p>The semantic version of the container recipe. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> </note>',
        ),
      ),
      components: v.pipe(
        v.pipe(v.array(ComponentConfigurationSchema), v.minLength(1)),
        v.description(
          'Components for build and test that are included in the container recipe. Recipes require a minimum of one build component, and can have a maximum of 20 build and test components in any combination.',
        ),
      ),
      instanceConfiguration: v.optional(
        v.pipe(
          v.partial(
            v.object({
              image: v.intersect([
                NonEmptyStringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The AMI ID to use as the base image for a container build and test instance. If not specified, Image Builder will use the appropriate ECS-optimized AMI as a base image.',
                  ),
                ),
              ]),
              blockDeviceMappings: v.intersect([
                InstanceBlockDeviceMappingsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Defines the block devices to attach for building an instance from this Image Builder AMI.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Defines a custom base AMI and block device mapping configurations of an instance used for building and testing container images.',
          ),
        ),
      ),
      dockerfileTemplateData: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[^\x00]+/), v.minCodePoints(1), v.maxCodePoints(16000)),
          v.description('The Dockerfile template used to build your image as an inline data blob.'),
        ),
      ),
      dockerfileTemplateUri: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The Amazon S3 URI for the Dockerfile that will be used to build your container image.',
          ),
        ),
      ),
      platformOverride: v.optional(
        v.pipe(
          v.picklist(['Windows', 'Linux']),
          v.description(
            'Specifies the operating system platform when you use a custom base image.',
          ),
        ),
      ),
      imageOsVersionOverride: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description('Specifies the operating system version for the base image.'),
        ),
      ),
      parentImage: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
        v.description('The base image for the container recipe.'),
      ),
      tags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description('Tags that are attached to the container recipe.'),
        ),
      ),
      workingDirectory: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description('The working directory for use during build and test workflows.'),
        ),
      ),
      targetRepository: v.pipe(
        v.partial(
          v.object({
            service: v.intersect([
              ContainerRepositoryServiceSchema,
              v.pipe(
                v.any(),
                v.description('Specifies the service in which this image was registered.'),
              ),
            ]),
            repositoryName: v.intersect([
              NonEmptyStringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The name of the container repository where the output container image is stored. This name is prefixed by the repository location.',
                ),
              ),
            ]),
          }),
        ),
        v.description('The container repository where the output container image is stored.'),
      ),
      kmsKeyId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description('Identifies which KMS key is used to encrypt the container image.'),
        ),
      ),
      clientToken: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
        v.description('The client token used to make this request idempotent.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
