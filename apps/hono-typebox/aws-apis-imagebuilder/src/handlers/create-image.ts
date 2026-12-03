import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  TagValueSchema,
  NullableBooleanSchema,
  ImageTestsTimeoutMinutesSchema,
  EcrConfigurationSchema,
} from '../components'

export const createImageHandler = new Hono().put(
  '/CreateImage',
  tbValidator(
    'header',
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
  tbValidator(
    'json',
    Type.Object({
      imageRecipeArn: Type.Optional(
        Type.String({
          pattern:
            '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe/[a-z0-9-_]+/[0-9]+\\.[0-9]+\\.[0-9]+$',
          description:
            'The Amazon Resource Name (ARN) of the image recipe that defines how images are configured, tested, and assessed.',
        }),
      ),
      containerRecipeArn: Type.Optional(
        Type.String({
          pattern:
            '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe/[a-z0-9-_]+/[0-9]+\\.[0-9]+\\.[0-9]+$',
          description:
            'The Amazon Resource Name (ARN) of the container recipe that defines how images are configured and tested.',
        }),
      ),
      distributionConfigurationArn: Type.Optional(
        Type.String({
          pattern:
            '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):distribution-configuration/[a-z0-9-_]+$',
          description:
            'The Amazon Resource Name (ARN) of the distribution configuration that defines and configures the outputs of your pipeline.',
        }),
      ),
      infrastructureConfigurationArn: Type.String({
        pattern:
          '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):infrastructure-configuration/[a-z0-9-_]+$',
        description:
          'The Amazon Resource Name (ARN) of the infrastructure configuration that defines the environment in which your image will be built and tested.',
      }),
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
      tags: Type.Optional(
        Type.Record(Type.String(), TagValueSchema, {
          minProperties: 1,
          maxProperties: 50,
          description: 'The tags of the image.',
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
                Type.Any({ description: 'Contains Amazon ECR settings for vulnerability scans.' }),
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
  (c) => { throw new Error('Not implemented') },
)
