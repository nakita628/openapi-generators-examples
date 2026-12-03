import { t, type UnwrapSchema } from 'elysia'
import {
  HttpPutResponseHopLimitSchema,
  HttpTokensSchema,
  InstanceTypeSchema,
  NonEmptyStringSchema,
  S3LogsSchema,
  TagValueSchema,
} from '../../components/schemas'

export const CreateinfrastructureconfigurationModel = {
  CreateInfrastructureConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateInfrastructureConfigurationBody: t.Object({
    name: t.String({
      pattern: '^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$',
      description: 'The name of the infrastructure configuration.',
    }),
    description: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 1024,
        description: 'The description of the infrastructure configuration.',
      }),
    ),
    instanceTypes: t.Optional(
      t.Array(InstanceTypeSchema, {
        description:
          'The instance types of the infrastructure configuration. You can specify one or more instance types to use for this build. The service will pick one of these instance types based on availability.',
      }),
    ),
    instanceProfileName: t.String({
      pattern: '^[\\w+=,.@-]+$',
      minLength: 1,
      maxLength: 256,
      description:
        'The instance profile to associate with the instance used to customize your Amazon EC2 AMI.',
    }),
    securityGroupIds: t.Optional(
      t.Array(NonEmptyStringSchema, {
        description:
          'The security group IDs to associate with the instance used to customize your Amazon EC2 AMI.',
      }),
    ),
    subnetId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 1024,
        description:
          'The subnet ID in which to place the instance used to customize your Amazon EC2 AMI.',
      }),
    ),
    logging: t.Optional(
      t.Object(
        { s3Logs: t.Optional(t.Intersect([S3LogsSchema, t.Unknown()])) },
        { description: 'Logging configuration defines where Image Builder uploads your logs.' },
      ),
    ),
    keyPair: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 1024,
        description:
          'The key pair of the infrastructure configuration. You can use this to log on to and debug the instance used to create your image.',
      }),
    ),
    terminateInstanceOnFailure: t.Optional(
      t.Boolean({
        description:
          'The terminate instance on failure setting of the infrastructure configuration. Set to false if you want Image Builder to retain the instance used to configure your AMI if the build or test phase of your workflow fails.',
      }),
    ),
    snsTopicArn: t.Optional(
      t.String({
        pattern: '^arn:aws[^:]*:sns:[^:]+:[0-9]{12}:[a-zA-Z0-9-_]{1,256}$',
        description:
          '<p>The Amazon Resource Name (ARN) for the SNS topic to which we send image build event notifications.</p> <note> <p>EC2 Image Builder is unable to send notifications to SNS topics that are encrypted using keys from other accounts. The key that is used to encrypt the SNS topic must reside in the account that the Image Builder service runs under.</p> </note>',
      }),
    ),
    resourceTags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 30,
        description: 'The tags attached to the resource created by Image Builder.',
      }),
    ),
    instanceMetadataOptions: t.Optional(
      t.Object(
        {
          httpTokens: t.Optional(t.Intersect([HttpTokensSchema, t.Unknown()])),
          httpPutResponseHopLimit: t.Optional(
            t.Intersect([HttpPutResponseHopLimitSchema, t.Unknown()]),
          ),
        },
        {
          description:
            'The instance metadata options that apply to the HTTP requests that pipeline builds use to launch EC2 build and test instances. For more information about instance metadata options, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-options.html">Configure the instance metadata options</a> in the <i> <i>Amazon EC2 User Guide</i> </i> for Linux instances, or <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/configuring-instance-metadata-options.html">Configure the instance metadata options</a> in the <i> <i>Amazon EC2 Windows Guide</i> </i> for Windows instances.',
        },
      ),
    ),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 50,
        description: 'The tags of the infrastructure configuration.',
      }),
    ),
    clientToken: t.String({
      minLength: 1,
      maxLength: 36,
      description: 'The idempotency token used to make this request idempotent.',
    }),
  }),
} as const

export type CreateinfrastructureconfigurationModel = {
  [k in keyof typeof CreateinfrastructureconfigurationModel]: UnwrapSchema<
    (typeof CreateinfrastructureconfigurationModel)[k]
  >
}
