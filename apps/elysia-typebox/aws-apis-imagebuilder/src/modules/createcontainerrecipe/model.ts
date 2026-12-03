import { t, type UnwrapSchema } from 'elysia'
import {
  ComponentConfigurationSchema,
  ContainerRepositoryServiceSchema,
  InstanceBlockDeviceMappingsSchema,
  NonEmptyStringSchema,
  TagValueSchema,
} from '../../components/schemas'

export const CreatecontainerrecipeModel = {
  CreateContainerRecipeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateContainerRecipeBody: t.Object({
    containerType: t.Literal('DOCKER', { description: 'The type of container to create.' }),
    name: t.String({
      pattern: '^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$',
      description: 'The name of the container recipe.',
    }),
    description: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 1024,
        description: 'The description of the container recipe.',
      }),
    ),
    semanticVersion: t.String({
      pattern: '^[0-9]+\\.[0-9]+\\.[0-9]+$',
      description:
        '<p>The semantic version of the container recipe. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> </note>',
    }),
    components: t.Array(ComponentConfigurationSchema, {
      minItems: 1,
      description:
        'Components for build and test that are included in the container recipe. Recipes require a minimum of one build component, and can have a maximum of 20 build and test components in any combination.',
    }),
    instanceConfiguration: t.Optional(
      t.Object(
        {
          image: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
          blockDeviceMappings: t.Optional(
            t.Intersect([InstanceBlockDeviceMappingsSchema, t.Unknown()]),
          ),
        },
        {
          description:
            'Defines a custom base AMI and block device mapping configurations of an instance used for building and testing container images.',
        },
      ),
    ),
    dockerfileTemplateData: t.Optional(
      t.String({
        pattern: '[^\\x00]+',
        minLength: 1,
        maxLength: 16000,
        description: 'The Dockerfile template used to build your image as an inline data blob.',
      }),
    ),
    dockerfileTemplateUri: t.Optional(
      t.String({
        description:
          'The Amazon S3 URI for the Dockerfile that will be used to build your container image.',
      }),
    ),
    platformOverride: t.Optional(
      t.UnionEnum(['Windows', 'Linux'], {
        description: 'Specifies the operating system platform when you use a custom base image.',
        default: undefined,
      }),
    ),
    imageOsVersionOverride: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 1024,
        description: 'Specifies the operating system version for the base image.',
      }),
    ),
    parentImage: t.String({
      minLength: 1,
      maxLength: 1024,
      description: 'The base image for the container recipe.',
    }),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 50,
        description: 'Tags that are attached to the container recipe.',
      }),
    ),
    workingDirectory: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 1024,
        description: 'The working directory for use during build and test workflows.',
      }),
    ),
    targetRepository: t.Object(
      {
        service: t.Optional(t.Intersect([ContainerRepositoryServiceSchema, t.Unknown()])),
        repositoryName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
      },
      { description: 'The container repository where the output container image is stored.' },
    ),
    kmsKeyId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 1024,
        description: 'Identifies which KMS key is used to encrypt the container image.',
      }),
    ),
    clientToken: t.String({
      minLength: 1,
      maxLength: 36,
      description: 'The client token used to make this request idempotent.',
    }),
  }),
} as const

export type CreatecontainerrecipeModel = {
  [k in keyof typeof CreatecontainerrecipeModel]: UnwrapSchema<
    (typeof CreatecontainerrecipeModel)[k]
  >
}
