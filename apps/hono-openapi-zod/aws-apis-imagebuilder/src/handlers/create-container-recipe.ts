import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  validator(
    'json',
    z.object({
      containerType: z.literal('DOCKER').meta({ description: 'The type of container to create.' }),
      name: z
        .string()
        .regex(/^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$/)
        .meta({ description: 'The name of the container recipe.' }),
      description: z
        .string()
        .min(1)
        .max(1024)
        .meta({ description: 'The description of the container recipe.' })
        .exactOptional(),
      semanticVersion: z
        .string()
        .regex(/^[0-9]+\.[0-9]+\.[0-9]+$/)
        .meta({
          description:
            '<p>The semantic version of the container recipe. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> </note>',
        }),
      components: z
        .array(ComponentConfigurationSchema)
        .min(1)
        .meta({
          description:
            'Components for build and test that are included in the container recipe. Recipes require a minimum of one build component, and can have a maximum of 20 build and test components in any combination.',
        }),
      instanceConfiguration: z
        .object({
          image: z
            .intersection(
              NonEmptyStringSchema,
              z
                .any()
                .meta({
                  description:
                    'The AMI ID to use as the base image for a container build and test instance. If not specified, Image Builder will use the appropriate ECS-optimized AMI as a base image.',
                }),
            )
            .exactOptional(),
          blockDeviceMappings: z
            .intersection(
              InstanceBlockDeviceMappingsSchema,
              z
                .any()
                .meta({
                  description:
                    'Defines the block devices to attach for building an instance from this Image Builder AMI.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Defines a custom base AMI and block device mapping configurations of an instance used for building and testing container images.',
        })
        .exactOptional(),
      dockerfileTemplateData: z
        .string()
        .regex(/[^\x00]+/)
        .min(1)
        .max(16000)
        .meta({
          description: 'The Dockerfile template used to build your image as an inline data blob.',
        })
        .exactOptional(),
      dockerfileTemplateUri: z
        .string()
        .meta({
          description:
            'The Amazon S3 URI for the Dockerfile that will be used to build your container image.',
        })
        .exactOptional(),
      platformOverride: z
        .enum(['Windows', 'Linux'])
        .meta({
          description: 'Specifies the operating system platform when you use a custom base image.',
        })
        .exactOptional(),
      imageOsVersionOverride: z
        .string()
        .min(1)
        .max(1024)
        .meta({ description: 'Specifies the operating system version for the base image.' })
        .exactOptional(),
      parentImage: z
        .string()
        .min(1)
        .max(1024)
        .meta({ description: 'The base image for the container recipe.' }),
      tags: z
        .record(z.string(), TagValueSchema)
        .meta({ description: 'Tags that are attached to the container recipe.' })
        .exactOptional(),
      workingDirectory: z
        .string()
        .min(1)
        .max(1024)
        .meta({ description: 'The working directory for use during build and test workflows.' })
        .exactOptional(),
      targetRepository: z
        .object({
          service: z
            .intersection(
              ContainerRepositoryServiceSchema,
              z
                .any()
                .meta({ description: 'Specifies the service in which this image was registered.' }),
            )
            .exactOptional(),
          repositoryName: z
            .intersection(
              NonEmptyStringSchema,
              z
                .any()
                .meta({
                  description:
                    'The name of the container repository where the output container image is stored. This name is prefixed by the repository location.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description: 'The container repository where the output container image is stored.',
        }),
      kmsKeyId: z
        .string()
        .min(1)
        .max(1024)
        .meta({ description: 'Identifies which KMS key is used to encrypt the container image.' })
        .exactOptional(),
      clientToken: z
        .string()
        .min(1)
        .max(36)
        .meta({ description: 'The client token used to make this request idempotent.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
