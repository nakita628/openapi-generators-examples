import { t, type UnwrapSchema } from 'elysia'
import {
  EcrConfigurationSchema,
  ImageTestsTimeoutMinutesSchema,
  NonEmptyStringSchema,
  NullableBooleanSchema,
  PipelineExecutionStartConditionSchema,
  TagValueSchema,
  TimezoneSchema,
} from '../../components/schemas'

export const CreateimagepipelineModel = {
  CreateImagePipelineHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateImagePipelineBody: t.Object({
    name: t.String({
      pattern: '^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$',
      description: 'The name of the image pipeline.',
    }),
    description: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 1024,
        description: 'The description of the image pipeline.',
      }),
    ),
    imageRecipeArn: t.Optional(
      t.String({
        pattern:
          '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe/[a-z0-9-_]+/[0-9]+\\.[0-9]+\\.[0-9]+$',
        description:
          'The Amazon Resource Name (ARN) of the image recipe that will be used to configure images created by this image pipeline.',
      }),
    ),
    containerRecipeArn: t.Optional(
      t.String({
        pattern:
          '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe/[a-z0-9-_]+/[0-9]+\\.[0-9]+\\.[0-9]+$',
        description:
          'The Amazon Resource Name (ARN) of the container recipe that is used to configure images created by this container pipeline.',
      }),
    ),
    infrastructureConfigurationArn: t.String({
      pattern:
        '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):infrastructure-configuration/[a-z0-9-_]+$',
      description:
        'The Amazon Resource Name (ARN) of the infrastructure configuration that will be used to build images created by this image pipeline.',
    }),
    distributionConfigurationArn: t.Optional(
      t.String({
        pattern:
          '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):distribution-configuration/[a-z0-9-_]+$',
        description:
          'The Amazon Resource Name (ARN) of the distribution configuration that will be used to configure and distribute images created by this image pipeline.',
      }),
    ),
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
    schedule: t.Optional(
      t.Object(
        {
          scheduleExpression: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
          timezone: t.Optional(t.Intersect([TimezoneSchema, t.Unknown()])),
          pipelineExecutionStartCondition: t.Optional(
            t.Intersect([PipelineExecutionStartConditionSchema, t.Unknown()]),
          ),
        },
        {
          description:
            'A schedule configures how often and when a pipeline will automatically create a new image.',
        },
      ),
    ),
    status: t.Optional(
      t.UnionEnum(['DISABLED', 'ENABLED'], {
        description: 'The status of the image pipeline.',
        default: undefined,
      }),
    ),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 50,
        description: 'The tags of the image pipeline.',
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

export type CreateimagepipelineModel = {
  [k in keyof typeof CreateimagepipelineModel]: UnwrapSchema<(typeof CreateimagepipelineModel)[k]>
}
