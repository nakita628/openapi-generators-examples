import { t, type UnwrapSchema } from 'elysia'
import {
  EcrConfigurationSchema,
  ImageTestsTimeoutMinutesSchema,
  NullableBooleanSchema,
  TagValueSchema,
} from '../../components/schemas'

export const CreateimageModel = {
  CreateImageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateImageBody: t.Object({
    imageRecipeArn: t.Optional(
      t.String({
        pattern:
          '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe/[a-z0-9-_]+/[0-9]+\\.[0-9]+\\.[0-9]+$',
        description:
          'The Amazon Resource Name (ARN) of the image recipe that defines how images are configured, tested, and assessed.',
      }),
    ),
    containerRecipeArn: t.Optional(
      t.String({
        pattern:
          '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe/[a-z0-9-_]+/[0-9]+\\.[0-9]+\\.[0-9]+$',
        description:
          'The Amazon Resource Name (ARN) of the container recipe that defines how images are configured and tested.',
      }),
    ),
    distributionConfigurationArn: t.Optional(
      t.String({
        pattern:
          '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):distribution-configuration/[a-z0-9-_]+$',
        description:
          'The Amazon Resource Name (ARN) of the distribution configuration that defines and configures the outputs of your pipeline.',
      }),
    ),
    infrastructureConfigurationArn: t.String({
      pattern:
        '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):infrastructure-configuration/[a-z0-9-_]+$',
      description:
        'The Amazon Resource Name (ARN) of the infrastructure configuration that defines the environment in which your image will be built and tested.',
    }),
    imageTestsConfiguration: t.Optional(
      t.Object(
        {
          imageTestsEnabled: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
          timeoutMinutes: t.Optional(t.Intersect([ImageTestsTimeoutMinutesSchema, t.Unknown()])),
        },
        {
          description:
            'Configure image tests for your pipeline build. Tests run after building the image, to verify that the AMI or container image is valid before distributing it.',
        },
      ),
    ),
    enhancedImageMetadataEnabled: t.Optional(
      t.Boolean({
        description:
          'Collects additional information about the image being created, including the operating system (OS) version and package list. This information is used to enhance the overall experience of using EC2 Image Builder. Enabled by default.',
      }),
    ),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 50,
        description: 'The tags of the image.',
      }),
    ),
    clientToken: t.String({
      minLength: 1,
      maxLength: 36,
      description: 'The idempotency token used to make this request idempotent.',
    }),
    imageScanningConfiguration: t.Optional(
      t.Object(
        {
          imageScanningEnabled: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
          ecrConfiguration: t.Optional(t.Intersect([EcrConfigurationSchema, t.Unknown()])),
        },
        {
          description:
            'Contains settings for Image Builder image resource and container image scans.',
        },
      ),
    ),
  }),
} as const

export type CreateimageModel = {
  [k in keyof typeof CreateimageModel]: UnwrapSchema<(typeof CreateimageModel)[k]>
}
