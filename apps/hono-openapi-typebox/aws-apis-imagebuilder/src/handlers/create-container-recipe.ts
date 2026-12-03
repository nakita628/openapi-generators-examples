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
  InvalidVersionNumberExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  CreateContainerRecipeResponseSchema,
  ComponentConfigurationSchema,
  NonEmptyStringSchema,
  InstanceBlockDeviceMappingsSchema,
  ContainerRepositoryServiceSchema,
  ResourceAlreadyExistsExceptionSchema,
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

export const createContainerRecipeHandler = new Hono().put(
  '/CreateContainerRecipe',
  describeRoute({
    operationId: 'CreateContainerRecipe',
    description:
      'Creates a new container recipe. Container recipes define how images are configured, tested, and assessed.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CreateContainerRecipeResponseSchema)),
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
        description: 'InvalidVersionNumberException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidVersionNumberExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'ResourceInUseException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceInUseExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'ResourceAlreadyExistsException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceAlreadyExistsExceptionSchema)),
          },
        },
      },
      '490': {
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
        containerType: Type.Literal('DOCKER', { description: 'The type of container to create.' }),
        name: Type.String({
          pattern: '^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$',
          description: 'The name of the container recipe.',
        }),
        description: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 1024,
            description: 'The description of the container recipe.',
          }),
        ),
        semanticVersion: Type.String({
          pattern: '^[0-9]+\\.[0-9]+\\.[0-9]+$',
          description:
            '<p>The semantic version of the container recipe. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> </note>',
        }),
        components: Type.Array(ComponentConfigurationSchema, {
          minItems: 1,
          description:
            'Components for build and test that are included in the container recipe. Recipes require a minimum of one build component, and can have a maximum of 20 build and test components in any combination.',
        }),
        instanceConfiguration: Type.Optional(
          Type.Object(
            {
              image: Type.Optional(
                Type.Intersect([
                  NonEmptyStringSchema,
                  Type.Any({
                    description:
                      'The AMI ID to use as the base image for a container build and test instance. If not specified, Image Builder will use the appropriate ECS-optimized AMI as a base image.',
                  }),
                ]),
              ),
              blockDeviceMappings: Type.Optional(
                Type.Intersect([
                  InstanceBlockDeviceMappingsSchema,
                  Type.Any({
                    description:
                      'Defines the block devices to attach for building an instance from this Image Builder AMI.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Defines a custom base AMI and block device mapping configurations of an instance used for building and testing container images.',
            },
          ),
        ),
        dockerfileTemplateData: Type.Optional(
          Type.String({
            pattern: '[^\\x00]+',
            minLength: 1,
            maxLength: 16000,
            description: 'The Dockerfile template used to build your image as an inline data blob.',
          }),
        ),
        dockerfileTemplateUri: Type.Optional(
          Type.String({
            description:
              'The Amazon S3 URI for the Dockerfile that will be used to build your container image.',
          }),
        ),
        platformOverride: Type.Optional(
          Type.Union([Type.Literal('Windows'), Type.Literal('Linux')], {
            description:
              'Specifies the operating system platform when you use a custom base image.',
          }),
        ),
        imageOsVersionOverride: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 1024,
            description: 'Specifies the operating system version for the base image.',
          }),
        ),
        parentImage: Type.String({
          minLength: 1,
          maxLength: 1024,
          description: 'The base image for the container recipe.',
        }),
        tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 1,
            maxProperties: 50,
            description: 'Tags that are attached to the container recipe.',
          }),
        ),
        workingDirectory: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 1024,
            description: 'The working directory for use during build and test workflows.',
          }),
        ),
        targetRepository: Type.Object(
          {
            service: Type.Optional(
              Type.Intersect([
                ContainerRepositoryServiceSchema,
                Type.Any({
                  description: 'Specifies the service in which this image was registered.',
                }),
              ]),
            ),
            repositoryName: Type.Optional(
              Type.Intersect([
                NonEmptyStringSchema,
                Type.Any({
                  description:
                    'The name of the container repository where the output container image is stored. This name is prefixed by the repository location.',
                }),
              ]),
            ),
          },
          { description: 'The container repository where the output container image is stored.' },
        ),
        kmsKeyId: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 1024,
            description: 'Identifies which KMS key is used to encrypt the container image.',
          }),
        ),
        clientToken: Type.String({
          minLength: 1,
          maxLength: 36,
          description: 'The client token used to make this request idempotent.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
