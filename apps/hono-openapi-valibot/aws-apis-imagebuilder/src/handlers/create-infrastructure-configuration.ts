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
  ServiceQuotaExceededExceptionSchema,
  NonEmptyStringSchema,
  ResourceAlreadyExistsExceptionSchema,
  CreateInfrastructureConfigurationResponseSchema,
  InstanceTypeSchema,
  S3LogsSchema,
  HttpTokensSchema,
  HttpPutResponseHopLimitSchema,
} from '../components'

export const createInfrastructureConfigurationHandler = new Hono().put(
  '/CreateInfrastructureConfiguration',
  describeRoute({
    operationId: 'CreateInfrastructureConfiguration',
    description:
      'Creates a new infrastructure configuration. An infrastructure configuration defines the environment in which your image will be built and tested.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(CreateInfrastructureConfigurationResponseSchema) },
        },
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
        description: 'ResourceInUseException',
        content: { 'application/json': { schema: resolver(ResourceInUseExceptionSchema) } },
      },
      '488': {
        description: 'ResourceAlreadyExistsException',
        content: { 'application/json': { schema: resolver(ResourceAlreadyExistsExceptionSchema) } },
      },
      '489': {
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
      name: v.pipe(
        v.pipe(v.string(), v.regex(/^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$/)),
        v.description('The name of the infrastructure configuration.'),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description('The description of the infrastructure configuration.'),
        ),
      ),
      instanceTypes: v.optional(
        v.pipe(
          v.array(InstanceTypeSchema),
          v.description(
            'The instance types of the infrastructure configuration. You can specify one or more instance types to use for this build. The service will pick one of these instance types based on availability.',
          ),
        ),
      ),
      instanceProfileName: v.pipe(
        v.pipe(v.string(), v.regex(/^[\w+=,.@-]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description(
          'The instance profile to associate with the instance used to customize your Amazon EC2 AMI.',
        ),
      ),
      securityGroupIds: v.optional(
        v.pipe(
          v.array(NonEmptyStringSchema),
          v.description(
            'The security group IDs to associate with the instance used to customize your Amazon EC2 AMI.',
          ),
        ),
      ),
      subnetId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description(
            'The subnet ID in which to place the instance used to customize your Amazon EC2 AMI.',
          ),
        ),
      ),
      logging: v.optional(
        v.pipe(
          v.partial(
            v.object({
              s3Logs: v.intersect([
                S3LogsSchema,
                v.pipe(v.any(), v.description('The Amazon S3 logging configuration.')),
              ]),
            }),
          ),
          v.description('Logging configuration defines where Image Builder uploads your logs.'),
        ),
      ),
      keyPair: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description(
            'The key pair of the infrastructure configuration. You can use this to log on to and debug the instance used to create your image.',
          ),
        ),
      ),
      terminateInstanceOnFailure: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'The terminate instance on failure setting of the infrastructure configuration. Set to false if you want Image Builder to retain the instance used to configure your AMI if the build or test phase of your workflow fails.',
          ),
        ),
      ),
      snsTopicArn: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^arn:aws[^:]*:sns:[^:]+:[0-9]{12}:[a-zA-Z0-9-_]{1,256}$/)),
          v.description(
            '<p>The Amazon Resource Name (ARN) for the SNS topic to which we send image build event notifications.</p> <note> <p>EC2 Image Builder is unable to send notifications to SNS topics that are encrypted using keys from other accounts. The key that is used to encrypt the SNS topic must reside in the account that the Image Builder service runs under.</p> </note>',
          ),
        ),
      ),
      resourceTags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description('The tags attached to the resource created by Image Builder.'),
        ),
      ),
      instanceMetadataOptions: v.optional(
        v.pipe(
          v.partial(
            v.object({
              httpTokens: v.intersect([
                HttpTokensSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Indicates whether a signed token header is required for instance metadata retrieval requests. The values affect the response as follows:</p> <ul> <li> <p> <b>required</b> – When you retrieve the IAM role credentials, version 2.0 credentials are returned in all cases.</p> </li> <li> <p> <b>optional</b> – You can include a signed token header in your request to retrieve instance metadata, or you can leave it out. If you include it, version 2.0 credentials are returned for the IAM role. Otherwise, version 1.0 credentials are returned.</p> </li> </ul> <p>The default setting is <b>optional</b>.</p>',
                  ),
                ),
              ]),
              httpPutResponseHopLimit: v.intersect([
                HttpPutResponseHopLimitSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Limit the number of hops that an instance metadata request can traverse to reach its destination. The default is one hop. However, if HTTP tokens are required, container image builds need a minimum of two hops.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'The instance metadata options that apply to the HTTP requests that pipeline builds use to launch EC2 build and test instances. For more information about instance metadata options, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-options.html">Configure the instance metadata options</a> in the <i> <i>Amazon EC2 User Guide</i> </i> for Linux instances, or <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/configuring-instance-metadata-options.html">Configure the instance metadata options</a> in the <i> <i>Amazon EC2 Windows Guide</i> </i> for Windows instances.',
          ),
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description('The tags of the infrastructure configuration.'),
        ),
      ),
      clientToken: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
        v.description('The idempotency token used to make this request idempotent.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
