import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  TagValueSchema,
  NonEmptyStringSchema,
  InstanceTypeSchema,
  S3LogsSchema,
  HttpTokensSchema,
  HttpPutResponseHopLimitSchema,
} from '../components'

export const createInfrastructureConfigurationHandler = new Hono().put(
  '/CreateInfrastructureConfiguration',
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
      name: Type.String({
        pattern: '^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$',
        description: 'The name of the infrastructure configuration.',
      }),
      description: Type.Optional(
        Type.String({
          minLength: 1,
          maxLength: 1024,
          description: 'The description of the infrastructure configuration.',
        }),
      ),
      instanceTypes: Type.Optional(
        Type.Array(InstanceTypeSchema, {
          description:
            'The instance types of the infrastructure configuration. You can specify one or more instance types to use for this build. The service will pick one of these instance types based on availability.',
        }),
      ),
      instanceProfileName: Type.String({
        pattern: '^[\\w+=,.@-]+$',
        minLength: 1,
        maxLength: 256,
        description:
          'The instance profile to associate with the instance used to customize your Amazon EC2 AMI.',
      }),
      securityGroupIds: Type.Optional(
        Type.Array(NonEmptyStringSchema, {
          description:
            'The security group IDs to associate with the instance used to customize your Amazon EC2 AMI.',
        }),
      ),
      subnetId: Type.Optional(
        Type.String({
          minLength: 1,
          maxLength: 1024,
          description:
            'The subnet ID in which to place the instance used to customize your Amazon EC2 AMI.',
        }),
      ),
      logging: Type.Optional(
        Type.Object(
          {
            s3Logs: Type.Optional(
              Type.Intersect([
                S3LogsSchema,
                Type.Any({ description: 'The Amazon S3 logging configuration.' }),
              ]),
            ),
          },
          { description: 'Logging configuration defines where Image Builder uploads your logs.' },
        ),
      ),
      keyPair: Type.Optional(
        Type.String({
          minLength: 1,
          maxLength: 1024,
          description:
            'The key pair of the infrastructure configuration. You can use this to log on to and debug the instance used to create your image.',
        }),
      ),
      terminateInstanceOnFailure: Type.Optional(
        Type.Boolean({
          description:
            'The terminate instance on failure setting of the infrastructure configuration. Set to false if you want Image Builder to retain the instance used to configure your AMI if the build or test phase of your workflow fails.',
        }),
      ),
      snsTopicArn: Type.Optional(
        Type.String({
          pattern: '^arn:aws[^:]*:sns:[^:]+:[0-9]{12}:[a-zA-Z0-9-_]{1,256}$',
          description:
            '<p>The Amazon Resource Name (ARN) for the SNS topic to which we send image build event notifications.</p> <note> <p>EC2 Image Builder is unable to send notifications to SNS topics that are encrypted using keys from other accounts. The key that is used to encrypt the SNS topic must reside in the account that the Image Builder service runs under.</p> </note>',
        }),
      ),
      resourceTags: Type.Optional(
        Type.Record(Type.String(), TagValueSchema, {
          minProperties: 1,
          maxProperties: 30,
          description: 'The tags attached to the resource created by Image Builder.',
        }),
      ),
      instanceMetadataOptions: Type.Optional(
        Type.Object(
          {
            httpTokens: Type.Optional(
              Type.Intersect([
                HttpTokensSchema,
                Type.Any({
                  description:
                    '<p>Indicates whether a signed token header is required for instance metadata retrieval requests. The values affect the response as follows:</p> <ul> <li> <p> <b>required</b> – When you retrieve the IAM role credentials, version 2.0 credentials are returned in all cases.</p> </li> <li> <p> <b>optional</b> – You can include a signed token header in your request to retrieve instance metadata, or you can leave it out. If you include it, version 2.0 credentials are returned for the IAM role. Otherwise, version 1.0 credentials are returned.</p> </li> </ul> <p>The default setting is <b>optional</b>.</p>',
                }),
              ]),
            ),
            httpPutResponseHopLimit: Type.Optional(
              Type.Intersect([
                HttpPutResponseHopLimitSchema,
                Type.Any({
                  description:
                    'Limit the number of hops that an instance metadata request can traverse to reach its destination. The default is one hop. However, if HTTP tokens are required, container image builds need a minimum of two hops.',
                }),
              ]),
            ),
          },
          {
            description:
              'The instance metadata options that apply to the HTTP requests that pipeline builds use to launch EC2 build and test instances. For more information about instance metadata options, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-options.html">Configure the instance metadata options</a> in the <i> <i>Amazon EC2 User Guide</i> </i> for Linux instances, or <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/configuring-instance-metadata-options.html">Configure the instance metadata options</a> in the <i> <i>Amazon EC2 Windows Guide</i> </i> for Windows instances.',
          },
        ),
      ),
      tags: Type.Optional(
        Type.Record(Type.String(), TagValueSchema, {
          minProperties: 1,
          maxProperties: 50,
          description: 'The tags of the infrastructure configuration.',
        }),
      ),
      clientToken: Type.String({
        minLength: 1,
        maxLength: 36,
        description: 'The idempotency token used to make this request idempotent.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
