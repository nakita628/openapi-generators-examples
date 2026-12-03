import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ServiceExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ResourceConflictExceptionSchema,
  TooManyRequestsExceptionSchema,
  InvalidParameterValueExceptionSchema,
  PolicyLengthExceededExceptionSchema,
  PreconditionFailedExceptionSchema,
  AddPermissionResponseSchema,
  AliasConfigurationSchema,
  AdditionalVersionWeightsSchema,
  EventSourceMappingConfigurationSchema,
  FilterListSchema,
  OnSuccessSchema,
  OnFailureSchema,
  TopicSchema,
  QueueSchema,
  SourceAccessConfigurationSchema,
  EndpointsSchema,
  FunctionResponseTypeSchema,
  URISchema,
  MaximumConcurrencySchema,
  DatabaseNameSchema,
  CollectionNameSchema,
  FullDocumentSchema,
  FunctionConfigurationSchema,
  BlobSchema,
  S3BucketSchema,
  S3KeySchema,
  S3ObjectVersionSchema,
  StringSchema,
  SubnetIdsSchema,
  SecurityGroupIdsSchema,
  ResourceArnSchema,
  EnvironmentVariablesSchema,
  TracingModeSchema,
  TagValueSchema,
  LayerVersionArnSchema,
  FileSystemConfigSchema,
  StringListSchema,
  WorkingDirectorySchema,
  ArchitectureSchema,
  EphemeralStorageSizeSchema,
  SnapStartApplyOnSchema,
  CodeStorageExceededExceptionSchema,
  CodeVerificationFailedExceptionSchema,
  InvalidCodeSignatureExceptionSchema,
  CodeSigningConfigNotFoundExceptionSchema,
  ResourceInUseExceptionSchema,
  GetFunctionResponseSchema,
  GetPolicyResponseSchema,
  InvocationResponseSchema,
  InvalidRequestContentExceptionSchema,
  RequestTooLargeExceptionSchema,
  UnsupportedMediaTypeExceptionSchema,
  EC2UnexpectedExceptionSchema,
  SubnetIPAddressLimitReachedExceptionSchema,
  ENILimitReachedExceptionSchema,
  EFSMountConnectivityExceptionSchema,
  EFSMountFailureExceptionSchema,
  EFSMountTimeoutExceptionSchema,
  EFSIOExceptionSchema,
  SnapStartExceptionSchema,
  SnapStartTimeoutExceptionSchema,
  SnapStartNotReadyExceptionSchema,
  EC2ThrottledExceptionSchema,
  EC2AccessDeniedExceptionSchema,
  InvalidSubnetIDExceptionSchema,
  InvalidSecurityGroupIDExceptionSchema,
  InvalidZipFileExceptionSchema,
  KMSDisabledExceptionSchema,
  KMSInvalidStateExceptionSchema,
  KMSAccessDeniedExceptionSchema,
  KMSNotFoundExceptionSchema,
  InvalidRuntimeExceptionSchema,
  ResourceNotReadyExceptionSchema,
  RecursiveInvocationExceptionSchema,
  ListAliasesResponseSchema,
  ListEventSourceMappingsResponseSchema,
  ListFunctionsResponseSchema,
  ListVersionsByFunctionResponseSchema,
} from '../components'

export const _20150331Handler = new Hono()
  .get(
    '/2015-03-31/functions/:FunctionName/policy',
    describeRoute({
      operationId: 'GetPolicy',
      description:
        'Returns the <a href="https://docs.aws.amazon.com/lambda/latest/dg/access-control-resource-based.html">resource-based IAM policy</a> for a function, version, or alias.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetPolicyResponseSchema) } },
        },
        '480': {
          description: 'ServiceException',
          content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '483': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        FunctionName: z
          .string()
          .regex(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_\.]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          )
          .min(1)
          .max(170),
      }),
    ),
    validator(
      'query',
      z.object({
        Qualifier: z
          .string()
          .regex(/(|[a-zA-Z0-9$_-]+)/)
          .min(1)
          .max(128)
          .exactOptional(),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-03-31/functions/:FunctionName/policy',
    describeRoute({
      operationId: 'AddPermission',
      description:
        '<p>Grants an Amazon Web Service, Amazon Web Services account, or Amazon Web Services organization permission to use a function. You can apply the policy at the function level, or specify a qualifier to restrict access to a single version or alias. If you use a qualifier, the invoker must use the full Amazon Resource Name (ARN) of that version or alias to invoke the function. Note: Lambda does not support adding policies to version $LATEST.</p> <p>To grant permission to another account, specify the account ID as the <code>Principal</code>. To grant permission to an organization defined in Organizations, specify the organization ID as the <code>PrincipalOrgID</code>. For Amazon Web Services, the principal is a domain-style identifier that the service defines, such as <code>s3.amazonaws.com</code> or <code>sns.amazonaws.com</code>. For Amazon Web Services, you can also specify the ARN of the associated resource as the <code>SourceArn</code>. If you grant permission to a service principal without specifying the source, other accounts could potentially configure resources in their account to invoke your Lambda function.</p> <p>This operation adds a statement to a resource-based permissions policy for the function. For more information about function policies, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/access-control-resource-based.html">Using resource-based policies for Lambda</a>.</p>',
      responses: {
        '201': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(AddPermissionResponseSchema) } },
        },
        '480': {
          description: 'ServiceException',
          content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ResourceConflictException',
          content: { 'application/json': { schema: resolver(ResourceConflictExceptionSchema) } },
        },
        '483': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '484': {
          description: 'PolicyLengthExceededException',
          content: {
            'application/json': { schema: resolver(PolicyLengthExceededExceptionSchema) },
          },
        },
        '485': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '486': {
          description: 'PreconditionFailedException',
          content: { 'application/json': { schema: resolver(PreconditionFailedExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        FunctionName: z
          .string()
          .regex(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          )
          .min(1)
          .max(140),
      }),
    ),
    validator(
      'query',
      z.object({
        Qualifier: z
          .string()
          .regex(/(|[a-zA-Z0-9$_-]+)/)
          .min(1)
          .max(128)
          .exactOptional(),
      }),
    ),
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
        StatementId: z
          .string()
          .regex(/([a-zA-Z0-9-_]+)/)
          .min(1)
          .max(100)
          .meta({
            description:
              'A statement identifier that differentiates the statement from others in the same policy.',
          }),
        Action: z
          .string()
          .regex(/(lambda:[*]|lambda:[a-zA-Z]+|[*])/)
          .meta({
            description:
              'The action that the principal can use on the function. For example, <code>lambda:InvokeFunction</code> or <code>lambda:GetFunction</code>.',
          }),
        Principal: z
          .string()
          .regex(/[^\s]+/)
          .meta({
            description:
              'The Amazon Web Service or Amazon Web Services account that invokes the function. If you specify a service, use <code>SourceArn</code> or <code>SourceAccount</code> to limit who can invoke the function through that service.',
          }),
        SourceArn: z
          .string()
          .regex(
            /arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\-])+:([a-z]{2}(-gov)?-[a-z]+-\d{1})?:(\d{12})?:(.*)/,
          )
          .meta({
            description:
              '<p>For Amazon Web Services, the ARN of the Amazon Web Services resource that invokes the function. For example, an Amazon S3 bucket or Amazon SNS topic.</p> <p>Note that Lambda configures the comparison using the <code>StringLike</code> operator.</p>',
          })
          .exactOptional(),
        SourceAccount: z
          .string()
          .regex(/\d{12}/)
          .max(12)
          .meta({
            description:
              'For Amazon Web Service, the ID of the Amazon Web Services account that owns the resource. Use this together with <code>SourceArn</code> to ensure that the specified account owns the resource. It is possible for an Amazon S3 bucket to be deleted by its owner and recreated by another account.',
          })
          .exactOptional(),
        EventSourceToken: z
          .string()
          .regex(/[a-zA-Z0-9._\-]+/)
          .min(0)
          .max(256)
          .meta({
            description: 'For Alexa Smart Home functions, a token that the invoker must supply.',
          })
          .exactOptional(),
        RevisionId: z
          .string()
          .meta({
            description:
              "Update the policy only if the revision ID matches the ID that's specified. Use this option to avoid modifying a policy that has changed since you last read it.",
          })
          .exactOptional(),
        PrincipalOrgID: z
          .string()
          .regex(/^o-[a-z0-9]{10,32}$/)
          .min(12)
          .max(34)
          .meta({
            description:
              'The identifier for your organization in Organizations. Use this to grant permissions to all the Amazon Web Services accounts under this organization.',
          })
          .exactOptional(),
        FunctionUrlAuthType: z
          .enum(['NONE', 'AWS_IAM'])
          .meta({
            description:
              'The type of authentication that your function URL uses. Set to <code>AWS_IAM</code> if you want to restrict access to authenticated users only. Set to <code>NONE</code> if you want to bypass IAM authentication to create a public endpoint. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html">Security and auth model for Lambda function URLs</a>.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-03-31/functions/:FunctionName/aliases',
    describeRoute({
      operationId: 'ListAliases',
      description:
        'Returns a list of <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-aliases.html">aliases</a> for a Lambda function.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListAliasesResponseSchema) } },
        },
        '480': {
          description: 'ServiceException',
          content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '483': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        FunctionName: z
          .string()
          .regex(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          )
          .min(1)
          .max(140),
      }),
    ),
    validator(
      'query',
      z.object({
        FunctionVersion: z
          .string()
          .regex(/(\$LATEST|[0-9]+)/)
          .min(1)
          .max(1024)
          .exactOptional(),
        Marker: z.string().exactOptional(),
        MaxItems: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .exactOptional(),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-03-31/functions/:FunctionName/aliases',
    describeRoute({
      operationId: 'CreateAlias',
      description:
        '<p>Creates an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-aliases.html">alias</a> for a Lambda function version. Use aliases to provide clients with a function identifier that you can update to invoke a different version.</p> <p>You can also map an alias to split invocation requests between two versions. Use the <code>RoutingConfig</code> parameter to specify a second version and the percentage of invocation requests that it receives.</p>',
      responses: {
        '201': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(AliasConfigurationSchema) } },
        },
        '480': {
          description: 'ServiceException',
          content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ResourceConflictException',
          content: { 'application/json': { schema: resolver(ResourceConflictExceptionSchema) } },
        },
        '483': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '484': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        FunctionName: z
          .string()
          .regex(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          )
          .min(1)
          .max(140),
      }),
    ),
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
        Name: z
          .string()
          .regex(/(?!^[0-9]+$)([a-zA-Z0-9-_]+)/)
          .min(1)
          .max(128)
          .meta({ description: 'The name of the alias.' }),
        FunctionVersion: z
          .string()
          .regex(/(\$LATEST|[0-9]+)/)
          .min(1)
          .max(1024)
          .meta({ description: 'The function version that the alias invokes.' }),
        Description: z
          .string()
          .min(0)
          .max(256)
          .meta({ description: 'A description of the alias.' })
          .exactOptional(),
        RoutingConfig: z
          .object({
            AdditionalVersionWeights: z
              .intersection(
                AdditionalVersionWeightsSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The second version, and the percentage of traffic that's routed to it.",
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-traffic-shifting-using-aliases.html">traffic-shifting</a> configuration of a Lambda function alias.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-03-31/event-source-mappings/',
    describeRoute({
      operationId: 'ListEventSourceMappings',
      description:
        'Lists event source mappings. Specify an <code>EventSourceArn</code> to show only event source mappings for a single event source.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(ListEventSourceMappingsResponseSchema) },
          },
        },
        '480': {
          description: 'ServiceException',
          content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '483': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        EventSourceArn: z
          .string()
          .regex(
            /arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\-])+:([a-z]{2}(-gov)?-[a-z]+-\d{1})?:(\d{12})?:(.*)/,
          )
          .exactOptional(),
        FunctionName: z
          .string()
          .regex(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          )
          .min(1)
          .max(140)
          .exactOptional(),
        Marker: z.string().exactOptional(),
        MaxItems: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .exactOptional(),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-03-31/event-source-mappings/',
    describeRoute({
      operationId: 'CreateEventSourceMapping',
      description:
        '<p>Creates a mapping between an event source and an Lambda function. Lambda reads items from the event source and invokes the function.</p> <p>For details about how to configure different event sources, see the following topics. </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-ddb.html#services-dynamodb-eventsourcemapping"> Amazon DynamoDB Streams</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-kinesis.html#services-kinesis-eventsourcemapping"> Amazon Kinesis</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-sqs.html#events-sqs-eventsource"> Amazon SQS</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-mq.html#services-mq-eventsourcemapping"> Amazon MQ and RabbitMQ</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-msk.html"> Amazon MSK</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/lambda/latest/dg/kafka-smaa.html"> Apache Kafka</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-documentdb.html"> Amazon DocumentDB</a> </p> </li> </ul> <p>The following error handling options are available only for stream sources (DynamoDB and Kinesis):</p> <ul> <li> <p> <code>BisectBatchOnFunctionError</code> – If the function returns an error, split the batch in two and retry.</p> </li> <li> <p> <code>DestinationConfig</code> – Send discarded records to an Amazon SQS queue or Amazon SNS topic.</p> </li> <li> <p> <code>MaximumRecordAgeInSeconds</code> – Discard records older than the specified age. The default value is infinite (-1). When set to infinite (-1), failed records are retried until the record expires</p> </li> <li> <p> <code>MaximumRetryAttempts</code> – Discard records after the specified number of retries. The default value is infinite (-1). When set to infinite (-1), failed records are retried until the record expires.</p> </li> <li> <p> <code>ParallelizationFactor</code> – Process multiple batches from each shard concurrently.</p> </li> </ul> <p>For information about which configuration parameters apply to each event source, see the following topics.</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-ddb.html#services-ddb-params"> Amazon DynamoDB Streams</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-kinesis.html#services-kinesis-params"> Amazon Kinesis</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-sqs.html#services-sqs-params"> Amazon SQS</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-mq.html#services-mq-params"> Amazon MQ and RabbitMQ</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-msk.html#services-msk-parms"> Amazon MSK</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-kafka.html#services-kafka-parms"> Apache Kafka</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-documentdb.html#docdb-configuration"> Amazon DocumentDB</a> </p> </li> </ul>',
      responses: {
        '202': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(EventSourceMappingConfigurationSchema) },
          },
        },
        '480': {
          description: 'ServiceException',
          content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceConflictException',
          content: { 'application/json': { schema: resolver(ResourceConflictExceptionSchema) } },
        },
        '483': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '484': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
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
        EventSourceArn: z
          .string()
          .regex(
            /arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\-])+:([a-z]{2}(-gov)?-[a-z]+-\d{1})?:(\d{12})?:(.*)/,
          )
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of the event source.</p> <ul> <li> <p> <b>Amazon Kinesis</b> – The ARN of the data stream or a stream consumer.</p> </li> <li> <p> <b>Amazon DynamoDB Streams</b> – The ARN of the stream.</p> </li> <li> <p> <b>Amazon Simple Queue Service</b> – The ARN of the queue.</p> </li> <li> <p> <b>Amazon Managed Streaming for Apache Kafka</b> – The ARN of the cluster.</p> </li> <li> <p> <b>Amazon MQ</b> – The ARN of the broker.</p> </li> <li> <p> <b>Amazon DocumentDB</b> – The ARN of the DocumentDB change stream.</p> </li> </ul>',
          })
          .exactOptional(),
        FunctionName: z
          .string()
          .regex(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          )
          .min(1)
          .max(140)
          .meta({
            description:
              '<p>The name of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>MyFunction</code>.</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction</code>.</p> </li> <li> <p> <b>Version or Alias ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction:PROD</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:MyFunction</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it\'s limited to 64 characters in length.</p>',
          }),
        Enabled: z
          .boolean()
          .meta({
            description:
              '<p>When true, the event source mapping is active. When false, Lambda pauses polling and invocation.</p> <p>Default: True</p>',
          })
          .exactOptional(),
        BatchSize: z
          .int()
          .min(1)
          .max(10000)
          .meta({
            description:
              '<p>The maximum number of records in each batch that Lambda pulls from your stream or queue and sends to your function. Lambda passes all of the records in the batch to the function in a single call, up to the payload limit for synchronous invocation (6 MB).</p> <ul> <li> <p> <b>Amazon Kinesis</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon DynamoDB Streams</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon Simple Queue Service</b> – Default 10. For standard queues the max is 10,000. For FIFO queues the max is 10.</p> </li> <li> <p> <b>Amazon Managed Streaming for Apache Kafka</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Self-managed Apache Kafka</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon MQ (ActiveMQ and RabbitMQ)</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>DocumentDB</b> – Default 100. Max 10,000.</p> </li> </ul>',
          })
          .exactOptional(),
        FilterCriteria: z
          .object({
            Filters: z
              .intersection(FilterListSchema, z.any().meta({ description: ' A list of filters. ' }))
              .exactOptional(),
          })
          .meta({ description: ' An object that contains the filters for an event source. ' })
          .exactOptional(),
        MaximumBatchingWindowInSeconds: z
          .int()
          .min(0)
          .max(300)
          .meta({
            description:
              '<p>The maximum amount of time, in seconds, that Lambda spends gathering records before invoking the function. You can configure <code>MaximumBatchingWindowInSeconds</code> to any value from 0 seconds to 300 seconds in increments of seconds.</p> <p>For streams and Amazon SQS event sources, the default batching window is 0 seconds. For Amazon MSK, Self-managed Apache Kafka, Amazon MQ, and DocumentDB event sources, the default batching window is 500 ms. Note that because you can only change <code>MaximumBatchingWindowInSeconds</code> in increments of seconds, you cannot revert back to the 500 ms default batching window after you have changed it. To restore the default batching window, you must create a new event source mapping.</p> <p>Related setting: For streams and Amazon SQS event sources, when you set <code>BatchSize</code> to a value greater than 10, you must set <code>MaximumBatchingWindowInSeconds</code> to at least 1.</p>',
          })
          .exactOptional(),
        ParallelizationFactor: z
          .int()
          .min(1)
          .max(10)
          .meta({
            description:
              '(Kinesis and DynamoDB Streams only) The number of batches to process from each shard concurrently.',
          })
          .exactOptional(),
        StartingPosition: z
          .enum(['TRIM_HORIZON', 'LATEST', 'AT_TIMESTAMP'])
          .meta({
            description:
              'The position in a stream from which to start reading. Required for Amazon Kinesis and Amazon DynamoDB Stream event sources. <code>AT_TIMESTAMP</code> is supported only for Amazon Kinesis streams, Amazon DocumentDB, Amazon MSK, and self-managed Apache Kafka.',
          })
          .exactOptional(),
        StartingPositionTimestamp: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'With <code>StartingPosition</code> set to <code>AT_TIMESTAMP</code>, the time from which to start reading. <code>StartingPositionTimestamp</code> cannot be in the future.',
          })
          .exactOptional(),
        DestinationConfig: z
          .object({
            OnSuccess: z
              .intersection(
                OnSuccessSchema,
                z
                  .any()
                  .meta({
                    description: 'The destination configuration for successful invocations.',
                  }),
              )
              .exactOptional(),
            OnFailure: z
              .intersection(
                OnFailureSchema,
                z
                  .any()
                  .meta({ description: 'The destination configuration for failed invocations.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'A configuration object that specifies the destination of an event after Lambda processes it.',
          })
          .exactOptional(),
        MaximumRecordAgeInSeconds: z
          .int()
          .min(-1)
          .max(604800)
          .meta({
            description:
              '(Kinesis and DynamoDB Streams only) Discard records older than the specified age. The default value is infinite (-1).',
          })
          .exactOptional(),
        BisectBatchOnFunctionError: z
          .boolean()
          .meta({
            description:
              '(Kinesis and DynamoDB Streams only) If the function returns an error, split the batch in two and retry.',
          })
          .exactOptional(),
        MaximumRetryAttempts: z
          .int()
          .min(-1)
          .max(10000)
          .meta({
            description:
              '(Kinesis and DynamoDB Streams only) Discard records after the specified number of retries. The default value is infinite (-1). When set to infinite (-1), failed records are retried until the record expires.',
          })
          .exactOptional(),
        TumblingWindowInSeconds: z
          .int()
          .min(0)
          .max(900)
          .meta({
            description:
              '(Kinesis and DynamoDB Streams only) The duration in seconds of a processing window for DynamoDB and Kinesis Streams event sources. A value of 0 seconds indicates no tumbling window.',
          })
          .exactOptional(),
        Topics: z
          .array(TopicSchema)
          .length(1)
          .meta({ description: 'The name of the Kafka topic.' })
          .exactOptional(),
        Queues: z
          .array(QueueSchema)
          .length(1)
          .meta({
            description: ' (MQ) The name of the Amazon MQ broker destination queue to consume. ',
          })
          .exactOptional(),
        SourceAccessConfigurations: z
          .array(SourceAccessConfigurationSchema)
          .min(0)
          .max(22)
          .meta({
            description:
              'An array of authentication protocols or VPC components required to secure your event source.',
          })
          .exactOptional(),
        SelfManagedEventSource: z
          .object({
            Endpoints: z
              .intersection(
                EndpointsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The list of bootstrap servers for your Kafka brokers in the following format: <code>"KAFKA_BOOTSTRAP_SERVERS": ["abc.xyz.com:xxxx","abc2.xyz.com:xxxx"]</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The self-managed Apache Kafka cluster for your event source.' })
          .exactOptional(),
        FunctionResponseTypes: z
          .array(FunctionResponseTypeSchema)
          .min(0)
          .max(1)
          .meta({
            description:
              '(Kinesis, DynamoDB Streams, and Amazon SQS) A list of current response type enums applied to the event source mapping.',
          })
          .exactOptional(),
        AmazonManagedKafkaEventSourceConfig: z
          .object({
            ConsumerGroupId: z
              .intersection(
                URISchema,
                z
                  .any()
                  .meta({
                    description:
                      'The identifier for the Kafka consumer group to join. The consumer group ID must be unique among all your Kafka event sources. After creating a Kafka event source mapping with the consumer group ID specified, you cannot update this value. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-msk.html#services-msk-consumer-group-id">Customizable consumer group ID</a>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specific configuration settings for an Amazon Managed Streaming for Apache Kafka (Amazon MSK) event source.',
          })
          .exactOptional(),
        SelfManagedKafkaEventSourceConfig: z
          .object({
            ConsumerGroupId: z
              .intersection(
                URISchema,
                z
                  .any()
                  .meta({
                    description:
                      'The identifier for the Kafka consumer group to join. The consumer group ID must be unique among all your Kafka event sources. After creating a Kafka event source mapping with the consumer group ID specified, you cannot update this value. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-msk.html#services-msk-consumer-group-id">Customizable consumer group ID</a>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specific configuration settings for a self-managed Apache Kafka event source.',
          })
          .exactOptional(),
        ScalingConfig: z
          .object({
            MaximumConcurrency: z
              .intersection(
                MaximumConcurrencySchema,
                z
                  .any()
                  .meta({
                    description:
                      'Limits the number of concurrent instances that the Amazon SQS event source can invoke.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '(Amazon SQS only) The scaling configuration for the event source. To remove the configuration, pass an empty value.',
          })
          .exactOptional(),
        DocumentDBEventSourceConfig: z
          .object({
            DatabaseName: z
              .intersection(
                DatabaseNameSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' The name of the database to consume within the DocumentDB cluster. ',
                  }),
              )
              .exactOptional(),
            CollectionName: z
              .intersection(
                CollectionNameSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' The name of the collection to consume within the database. If you do not specify a collection, Lambda consumes all collections. ',
                  }),
              )
              .exactOptional(),
            FullDocument: z
              .intersection(
                FullDocumentSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' Determines what DocumentDB sends to your event stream during document update operations. If set to UpdateLookup, DocumentDB sends a delta describing the changes, along with a copy of the entire document. Otherwise, DocumentDB sends only a partial document that contains the changes. ',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: ' Specific configuration settings for a DocumentDB event source. ' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-03-31/functions',
    describeRoute({
      operationId: 'CreateFunction',
      description:
        '<p>Creates a Lambda function. To create a function, you need a <a href="https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-package.html">deployment package</a> and an <a href="https://docs.aws.amazon.com/lambda/latest/dg/intro-permission-model.html#lambda-intro-execution-role">execution role</a>. The deployment package is a .zip file archive or container image that contains your function code. The execution role grants the function permission to use Amazon Web Services, such as Amazon CloudWatch Logs for log streaming and X-Ray for request tracing.</p> <p>If the deployment package is a <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-images.html">container image</a>, then you set the package type to <code>Image</code>. For a container image, the code property must include the URI of a container image in the Amazon ECR registry. You do not need to specify the handler and runtime properties.</p> <p>If the deployment package is a <a href="https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-package.html#gettingstarted-package-zip">.zip file archive</a>, then you set the package type to <code>Zip</code>. For a .zip file archive, the code property specifies the location of the .zip file. You must also specify the handler and runtime properties. The code in the deployment package must be compatible with the target instruction set architecture of the function (<code>x86-64</code> or <code>arm64</code>). If you do not specify the architecture, then the default value is <code>x86-64</code>.</p> <p>When you create a function, Lambda provisions an instance of the function and its supporting resources. If your function connects to a VPC, this process can take a minute or so. During this time, you can\'t invoke or modify the function. The <code>State</code>, <code>StateReason</code>, and <code>StateReasonCode</code> fields in the response from <a>GetFunctionConfiguration</a> indicate when the function is ready to invoke. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/functions-states.html">Lambda function states</a>.</p> <p>A function has an unpublished version, and can have published versions and aliases. The unpublished version changes when you update your function\'s code and configuration. A published version is a snapshot of your function code and configuration that can\'t be changed. An alias is a named resource that maps to a version, and can be changed to map to a different version. Use the <code>Publish</code> parameter to create version <code>1</code> of your function from its initial configuration.</p> <p>The other parameters let you configure version-specific and function-level settings. You can modify version-specific settings later with <a>UpdateFunctionConfiguration</a>. Function-level settings apply to both the unpublished and published versions of the function, and include tags (<a>TagResource</a>) and per-function concurrency limits (<a>PutFunctionConcurrency</a>).</p> <p>You can use code signing if your deployment package is a .zip file archive. To enable code signing for this function, specify the ARN of a code-signing configuration. When a user attempts to deploy a code package with <a>UpdateFunctionCode</a>, Lambda checks that the code package has a valid signature from a trusted publisher. The code-signing configuration includes set of signing profiles, which define the trusted publishers for this function.</p> <p>If another Amazon Web Services account or an Amazon Web Service invokes your function, use <a>AddPermission</a> to grant permission by creating a resource-based Identity and Access Management (IAM) policy. You can grant permissions at the function level, on a version, or on an alias.</p> <p>To invoke your function directly, use <a>Invoke</a>. To invoke your function in response to events in other Amazon Web Services, create an event source mapping (<a>CreateEventSourceMapping</a>), or configure a function trigger in the other service. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-invocation.html">Invoking Lambda functions</a>.</p>',
      responses: {
        '201': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(FunctionConfigurationSchema) } },
        },
        '480': {
          description: 'ServiceException',
          content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ResourceConflictException',
          content: { 'application/json': { schema: resolver(ResourceConflictExceptionSchema) } },
        },
        '484': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '485': {
          description: 'CodeStorageExceededException',
          content: { 'application/json': { schema: resolver(CodeStorageExceededExceptionSchema) } },
        },
        '486': {
          description: 'CodeVerificationFailedException',
          content: {
            'application/json': { schema: resolver(CodeVerificationFailedExceptionSchema) },
          },
        },
        '487': {
          description: 'InvalidCodeSignatureException',
          content: {
            'application/json': { schema: resolver(InvalidCodeSignatureExceptionSchema) },
          },
        },
        '488': {
          description: 'CodeSigningConfigNotFoundException',
          content: {
            'application/json': { schema: resolver(CodeSigningConfigNotFoundExceptionSchema) },
          },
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
        FunctionName: z
          .string()
          .regex(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          )
          .min(1)
          .max(140)
          .meta({
            description:
              '<p>The name of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>my-function</code>.</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:my-function</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:my-function</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>',
          }),
        Runtime: z
          .enum([
            'nodejs',
            'nodejs4.3',
            'nodejs6.10',
            'nodejs8.10',
            'nodejs10.x',
            'nodejs12.x',
            'nodejs14.x',
            'nodejs16.x',
            'java8',
            'java8.al2',
            'java11',
            'python2.7',
            'python3.6',
            'python3.7',
            'python3.8',
            'python3.9',
            'dotnetcore1.0',
            'dotnetcore2.0',
            'dotnetcore2.1',
            'dotnetcore3.1',
            'dotnet6',
            'nodejs4.3-edge',
            'go1.x',
            'ruby2.5',
            'ruby2.7',
            'provided',
            'provided.al2',
            'nodejs18.x',
            'python3.10',
            'java17',
            'ruby3.2',
            'python3.11',
          ])
          .meta({
            description:
              '<p>The identifier of the function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html">runtime</a>. Runtime is required if the deployment package is a .zip file archive.</p> <p>The following list includes deprecated runtimes. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-support-policy">Runtime deprecation policy</a>.</p>',
          })
          .exactOptional(),
        Role: z
          .string()
          .regex(/arn:(aws[a-zA-Z-]*)?:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+/)
          .meta({
            description: "The Amazon Resource Name (ARN) of the function's execution role.",
          }),
        Handler: z
          .string()
          .regex(/[^\s]+/)
          .max(128)
          .meta({
            description:
              'The name of the method within your code that Lambda calls to run your function. Handler is required if the deployment package is a .zip file archive. The format includes the file name. It can also include namespaces and other qualifiers, depending on the runtime. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/foundation-progmodel.html">Lambda programming model</a>.',
          })
          .exactOptional(),
        Code: z
          .object({
            ZipFile: z
              .intersection(
                BlobSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The base64-encoded contents of the deployment package. Amazon Web Services SDK and CLI clients handle the encoding for you.',
                  }),
              )
              .exactOptional(),
            S3Bucket: z
              .intersection(
                S3BucketSchema,
                z
                  .any()
                  .meta({
                    description:
                      'An Amazon S3 bucket in the same Amazon Web Services Region as your function. The bucket can be in a different Amazon Web Services account.',
                  }),
              )
              .exactOptional(),
            S3Key: z
              .intersection(
                S3KeySchema,
                z.any().meta({ description: 'The Amazon S3 key of the deployment package.' }),
              )
              .exactOptional(),
            S3ObjectVersion: z
              .intersection(
                S3ObjectVersionSchema,
                z
                  .any()
                  .meta({
                    description:
                      'For versioned objects, the version of the deployment package object to use.',
                  }),
              )
              .exactOptional(),
            ImageUri: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'URI of a <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-images.html">container image</a> in the Amazon ECR registry.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The code for the Lambda function. You can either specify an object in Amazon S3, upload a .zip file archive deployment package directly, or specify the URI of a container image.',
          }),
        Description: z
          .string()
          .min(0)
          .max(256)
          .meta({ description: 'A description of the function.' })
          .exactOptional(),
        Timeout: z
          .int()
          .min(1)
          .meta({
            description:
              'The amount of time (in seconds) that Lambda allows a function to run before stopping it. The default is 3 seconds. The maximum allowed value is 900 seconds. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/runtimes-context.html">Lambda execution environment</a>.',
          })
          .exactOptional(),
        MemorySize: z
          .int()
          .min(128)
          .max(10240)
          .meta({
            description:
              'The amount of <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-function-common.html#configuration-memory-console">memory available to the function</a> at runtime. Increasing the function memory also increases its CPU allocation. The default value is 128 MB. The value can be any multiple of 1 MB.',
          })
          .exactOptional(),
        Publish: z
          .boolean()
          .meta({
            description:
              'Set to true to publish the first version of the function during creation.',
          })
          .exactOptional(),
        VpcConfig: z
          .object({
            SubnetIds: z
              .intersection(
                SubnetIdsSchema,
                z.any().meta({ description: 'A list of VPC subnet IDs.' }),
              )
              .exactOptional(),
            SecurityGroupIds: z
              .intersection(
                SecurityGroupIdsSchema,
                z.any().meta({ description: 'A list of VPC security group IDs.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The VPC security groups and subnets that are attached to a Lambda function. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc.html">Configuring a Lambda function to access resources in a VPC</a>.',
          })
          .exactOptional(),
        PackageType: z
          .enum(['Zip', 'Image'])
          .meta({
            description:
              'The type of deployment package. Set to <code>Image</code> for container image and set to <code>Zip</code> for .zip file archive.',
          })
          .exactOptional(),
        DeadLetterConfig: z
          .object({
            TargetArn: z
              .intersection(
                ResourceArnSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Resource Name (ARN) of an Amazon SQS queue or Amazon SNS topic.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-async.html#dlq">dead-letter queue</a> for failed asynchronous invocations.',
          })
          .exactOptional(),
        Environment: z
          .object({
            Variables: z
              .intersection(
                EnvironmentVariablesSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Environment variable key-value pairs. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html">Using Lambda environment variables</a>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              "A function's environment variable settings. You can use environment variables to adjust your function's behavior without updating code. An environment variable is a pair of strings that are stored in a function's version-specific configuration.",
          })
          .exactOptional(),
        KMSKeyArn: z
          .string()
          .regex(/(arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*)|()/)
          .meta({
            description:
              "The ARN of the Key Management Service (KMS) customer managed key that's used to encrypt your function's <a href=\"https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html#configuration-envvars-encryption\">environment variables</a>. When <a href=\"https://docs.aws.amazon.com/lambda/latest/dg/snapstart-security.html\">Lambda SnapStart</a> is activated, Lambda also uses this key is to encrypt your function's snapshot. If you deploy your function using a container image, Lambda also uses this key to encrypt your function when it's deployed. Note that this is not the same key that's used to protect your container image in the Amazon Elastic Container Registry (Amazon ECR). If you don't provide a customer managed key, Lambda uses a default service key.",
          })
          .exactOptional(),
        TracingConfig: z
          .object({
            Mode: z
              .intersection(TracingModeSchema, z.any().meta({ description: 'The tracing mode.' }))
              .exactOptional(),
          })
          .meta({
            description:
              'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/services-xray.html">X-Ray</a> tracing configuration. To sample and record incoming requests, set <code>Mode</code> to <code>Active</code>.',
          })
          .exactOptional(),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'A list of <a href="https://docs.aws.amazon.com/lambda/latest/dg/tagging.html">tags</a> to apply to the function.',
          })
          .exactOptional(),
        Layers: z
          .array(LayerVersionArnSchema)
          .meta({
            description:
              'A list of <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">function layers</a> to add to the function\'s execution environment. Specify each layer by its ARN, including the version.',
          })
          .exactOptional(),
        FileSystemConfigs: z
          .array(FileSystemConfigSchema)
          .max(1)
          .meta({ description: 'Connection settings for an Amazon EFS file system.' })
          .exactOptional(),
        ImageConfig: z
          .object({
            EntryPoint: z
              .intersection(
                StringListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the entry point to their application, which is typically the location of the runtime executable.',
                  }),
              )
              .exactOptional(),
            Command: z
              .intersection(
                StringListSchema,
                z
                  .any()
                  .meta({
                    description: 'Specifies parameters that you want to pass in with ENTRYPOINT.',
                  }),
              )
              .exactOptional(),
            WorkingDirectory: z
              .intersection(
                WorkingDirectorySchema,
                z.any().meta({ description: 'Specifies the working directory.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Configuration values that override the container image Dockerfile settings. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/images-create.html#images-parms">Container image settings</a>.',
          })
          .exactOptional(),
        CodeSigningConfigArn: z
          .string()
          .regex(
            /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:code-signing-config:csc-[a-z0-9]{17}/,
          )
          .max(200)
          .meta({
            description:
              'To enable code signing for this function, specify the ARN of a code-signing configuration. A code-signing configuration includes a set of signing profiles, which define the trusted publishers for this function.',
          })
          .exactOptional(),
        Architectures: z
          .array(ArchitectureSchema)
          .length(1)
          .meta({
            description:
              'The instruction set architecture that the function supports. Enter a string array with one of the valid values (arm64 or x86_64). The default value is <code>x86_64</code>.',
          })
          .exactOptional(),
        EphemeralStorage: z
          .object({
            Size: z
              .intersection(
                EphemeralStorageSizeSchema,
                z
                  .any()
                  .meta({ description: "The size of the function's <code>/tmp</code> directory." }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              "The size of the function's <code>/tmp</code> directory in MB. The default value is 512, but it can be any whole number between 512 and 10,240 MB.",
          })
          .exactOptional(),
        SnapStart: z
          .object({
            ApplyOn: z
              .intersection(
                SnapStartApplyOnSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Set to <code>PublishedVersions</code> to create a snapshot of the initialized execution environment when you publish a function version.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html">Lambda SnapStart</a> setting. Set <code>ApplyOn</code> to <code>PublishedVersions</code> to create a snapshot of the initialized execution environment when you publish a function version.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-03-31/functions/:FunctionName/aliases/:Name',
    describeRoute({
      operationId: 'GetAlias',
      description:
        'Returns details about a Lambda function <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-aliases.html">alias</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(AliasConfigurationSchema) } },
        },
        '480': {
          description: 'ServiceException',
          content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '483': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        FunctionName: z
          .string()
          .regex(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          )
          .min(1)
          .max(140),
        Name: z
          .string()
          .regex(/(?!^[0-9]+$)([a-zA-Z0-9-_]+)/)
          .min(1)
          .max(128),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2015-03-31/functions/:FunctionName/aliases/:Name',
    describeRoute({
      operationId: 'UpdateAlias',
      description:
        'Updates the configuration of a Lambda function <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-aliases.html">alias</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(AliasConfigurationSchema) } },
        },
        '480': {
          description: 'ServiceException',
          content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '483': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '484': {
          description: 'PreconditionFailedException',
          content: { 'application/json': { schema: resolver(PreconditionFailedExceptionSchema) } },
        },
        '485': {
          description: 'ResourceConflictException',
          content: { 'application/json': { schema: resolver(ResourceConflictExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        FunctionName: z
          .string()
          .regex(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          )
          .min(1)
          .max(140),
        Name: z
          .string()
          .regex(/(?!^[0-9]+$)([a-zA-Z0-9-_]+)/)
          .min(1)
          .max(128),
      }),
    ),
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
        FunctionVersion: z
          .string()
          .regex(/(\$LATEST|[0-9]+)/)
          .min(1)
          .max(1024)
          .meta({ description: 'The function version that the alias invokes.' })
          .exactOptional(),
        Description: z
          .string()
          .min(0)
          .max(256)
          .meta({ description: 'A description of the alias.' })
          .exactOptional(),
        RoutingConfig: z
          .object({
            AdditionalVersionWeights: z
              .intersection(
                AdditionalVersionWeightsSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The second version, and the percentage of traffic that's routed to it.",
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-traffic-shifting-using-aliases.html">traffic-shifting</a> configuration of a Lambda function alias.',
          })
          .exactOptional(),
        RevisionId: z
          .string()
          .meta({
            description:
              "Only update the alias if the revision ID matches the ID that's specified. Use this option to avoid modifying an alias that has changed since you last read it.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2015-03-31/functions/:FunctionName/aliases/:Name',
    describeRoute({
      operationId: 'DeleteAlias',
      description:
        'Deletes a Lambda function <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-aliases.html">alias</a>.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'ServiceException',
          content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceConflictException',
          content: { 'application/json': { schema: resolver(ResourceConflictExceptionSchema) } },
        },
        '483': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        FunctionName: z
          .string()
          .regex(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          )
          .min(1)
          .max(140),
        Name: z
          .string()
          .regex(/(?!^[0-9]+$)([a-zA-Z0-9-_]+)/)
          .min(1)
          .max(128),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-03-31/event-source-mappings/:UUID',
    describeRoute({
      operationId: 'GetEventSourceMapping',
      description:
        'Returns details about an event source mapping. You can get the identifier of a mapping from the output of <a>ListEventSourceMappings</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(EventSourceMappingConfigurationSchema) },
          },
        },
        '480': {
          description: 'ServiceException',
          content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '483': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ UUID: z.string() })),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2015-03-31/event-source-mappings/:UUID',
    describeRoute({
      operationId: 'UpdateEventSourceMapping',
      description:
        '<p>Updates an event source mapping. You can change the function that Lambda invokes, or pause invocation and resume later from the same location.</p> <p>For details about how to configure different event sources, see the following topics. </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-ddb.html#services-dynamodb-eventsourcemapping"> Amazon DynamoDB Streams</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-kinesis.html#services-kinesis-eventsourcemapping"> Amazon Kinesis</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-sqs.html#events-sqs-eventsource"> Amazon SQS</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-mq.html#services-mq-eventsourcemapping"> Amazon MQ and RabbitMQ</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-msk.html"> Amazon MSK</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/lambda/latest/dg/kafka-smaa.html"> Apache Kafka</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-documentdb.html"> Amazon DocumentDB</a> </p> </li> </ul> <p>The following error handling options are available only for stream sources (DynamoDB and Kinesis):</p> <ul> <li> <p> <code>BisectBatchOnFunctionError</code> – If the function returns an error, split the batch in two and retry.</p> </li> <li> <p> <code>DestinationConfig</code> – Send discarded records to an Amazon SQS queue or Amazon SNS topic.</p> </li> <li> <p> <code>MaximumRecordAgeInSeconds</code> – Discard records older than the specified age. The default value is infinite (-1). When set to infinite (-1), failed records are retried until the record expires</p> </li> <li> <p> <code>MaximumRetryAttempts</code> – Discard records after the specified number of retries. The default value is infinite (-1). When set to infinite (-1), failed records are retried until the record expires.</p> </li> <li> <p> <code>ParallelizationFactor</code> – Process multiple batches from each shard concurrently.</p> </li> </ul> <p>For information about which configuration parameters apply to each event source, see the following topics.</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-ddb.html#services-ddb-params"> Amazon DynamoDB Streams</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-kinesis.html#services-kinesis-params"> Amazon Kinesis</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-sqs.html#services-sqs-params"> Amazon SQS</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-mq.html#services-mq-params"> Amazon MQ and RabbitMQ</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-msk.html#services-msk-parms"> Amazon MSK</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-kafka.html#services-kafka-parms"> Apache Kafka</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-documentdb.html#docdb-configuration"> Amazon DocumentDB</a> </p> </li> </ul>',
      responses: {
        '202': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(EventSourceMappingConfigurationSchema) },
          },
        },
        '480': {
          description: 'ServiceException',
          content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '483': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '484': {
          description: 'ResourceConflictException',
          content: { 'application/json': { schema: resolver(ResourceConflictExceptionSchema) } },
        },
        '485': {
          description: 'ResourceInUseException',
          content: { 'application/json': { schema: resolver(ResourceInUseExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ UUID: z.string() })),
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
        FunctionName: z
          .string()
          .regex(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          )
          .min(1)
          .max(140)
          .meta({
            description:
              '<p>The name of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>MyFunction</code>.</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction</code>.</p> </li> <li> <p> <b>Version or Alias ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction:PROD</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:MyFunction</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it\'s limited to 64 characters in length.</p>',
          })
          .exactOptional(),
        Enabled: z
          .boolean()
          .meta({
            description:
              '<p>When true, the event source mapping is active. When false, Lambda pauses polling and invocation.</p> <p>Default: True</p>',
          })
          .exactOptional(),
        BatchSize: z
          .int()
          .min(1)
          .max(10000)
          .meta({
            description:
              '<p>The maximum number of records in each batch that Lambda pulls from your stream or queue and sends to your function. Lambda passes all of the records in the batch to the function in a single call, up to the payload limit for synchronous invocation (6 MB).</p> <ul> <li> <p> <b>Amazon Kinesis</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon DynamoDB Streams</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon Simple Queue Service</b> – Default 10. For standard queues the max is 10,000. For FIFO queues the max is 10.</p> </li> <li> <p> <b>Amazon Managed Streaming for Apache Kafka</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Self-managed Apache Kafka</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon MQ (ActiveMQ and RabbitMQ)</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>DocumentDB</b> – Default 100. Max 10,000.</p> </li> </ul>',
          })
          .exactOptional(),
        FilterCriteria: z
          .object({
            Filters: z
              .intersection(FilterListSchema, z.any().meta({ description: ' A list of filters. ' }))
              .exactOptional(),
          })
          .meta({ description: ' An object that contains the filters for an event source. ' })
          .exactOptional(),
        MaximumBatchingWindowInSeconds: z
          .int()
          .min(0)
          .max(300)
          .meta({
            description:
              '<p>The maximum amount of time, in seconds, that Lambda spends gathering records before invoking the function. You can configure <code>MaximumBatchingWindowInSeconds</code> to any value from 0 seconds to 300 seconds in increments of seconds.</p> <p>For streams and Amazon SQS event sources, the default batching window is 0 seconds. For Amazon MSK, Self-managed Apache Kafka, Amazon MQ, and DocumentDB event sources, the default batching window is 500 ms. Note that because you can only change <code>MaximumBatchingWindowInSeconds</code> in increments of seconds, you cannot revert back to the 500 ms default batching window after you have changed it. To restore the default batching window, you must create a new event source mapping.</p> <p>Related setting: For streams and Amazon SQS event sources, when you set <code>BatchSize</code> to a value greater than 10, you must set <code>MaximumBatchingWindowInSeconds</code> to at least 1.</p>',
          })
          .exactOptional(),
        DestinationConfig: z
          .object({
            OnSuccess: z
              .intersection(
                OnSuccessSchema,
                z
                  .any()
                  .meta({
                    description: 'The destination configuration for successful invocations.',
                  }),
              )
              .exactOptional(),
            OnFailure: z
              .intersection(
                OnFailureSchema,
                z
                  .any()
                  .meta({ description: 'The destination configuration for failed invocations.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'A configuration object that specifies the destination of an event after Lambda processes it.',
          })
          .exactOptional(),
        MaximumRecordAgeInSeconds: z
          .int()
          .min(-1)
          .max(604800)
          .meta({
            description:
              '(Kinesis and DynamoDB Streams only) Discard records older than the specified age. The default value is infinite (-1).',
          })
          .exactOptional(),
        BisectBatchOnFunctionError: z
          .boolean()
          .meta({
            description:
              '(Kinesis and DynamoDB Streams only) If the function returns an error, split the batch in two and retry.',
          })
          .exactOptional(),
        MaximumRetryAttempts: z
          .int()
          .min(-1)
          .max(10000)
          .meta({
            description:
              '(Kinesis and DynamoDB Streams only) Discard records after the specified number of retries. The default value is infinite (-1). When set to infinite (-1), failed records are retried until the record expires.',
          })
          .exactOptional(),
        ParallelizationFactor: z
          .int()
          .min(1)
          .max(10)
          .meta({
            description:
              '(Kinesis and DynamoDB Streams only) The number of batches to process from each shard concurrently.',
          })
          .exactOptional(),
        SourceAccessConfigurations: z
          .array(SourceAccessConfigurationSchema)
          .min(0)
          .max(22)
          .meta({
            description:
              'An array of authentication protocols or VPC components required to secure your event source.',
          })
          .exactOptional(),
        TumblingWindowInSeconds: z
          .int()
          .min(0)
          .max(900)
          .meta({
            description:
              '(Kinesis and DynamoDB Streams only) The duration in seconds of a processing window for DynamoDB and Kinesis Streams event sources. A value of 0 seconds indicates no tumbling window.',
          })
          .exactOptional(),
        FunctionResponseTypes: z
          .array(FunctionResponseTypeSchema)
          .min(0)
          .max(1)
          .meta({
            description:
              '(Kinesis, DynamoDB Streams, and Amazon SQS) A list of current response type enums applied to the event source mapping.',
          })
          .exactOptional(),
        ScalingConfig: z
          .object({
            MaximumConcurrency: z
              .intersection(
                MaximumConcurrencySchema,
                z
                  .any()
                  .meta({
                    description:
                      'Limits the number of concurrent instances that the Amazon SQS event source can invoke.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '(Amazon SQS only) The scaling configuration for the event source. To remove the configuration, pass an empty value.',
          })
          .exactOptional(),
        DocumentDBEventSourceConfig: z
          .object({
            DatabaseName: z
              .intersection(
                DatabaseNameSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' The name of the database to consume within the DocumentDB cluster. ',
                  }),
              )
              .exactOptional(),
            CollectionName: z
              .intersection(
                CollectionNameSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' The name of the collection to consume within the database. If you do not specify a collection, Lambda consumes all collections. ',
                  }),
              )
              .exactOptional(),
            FullDocument: z
              .intersection(
                FullDocumentSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' Determines what DocumentDB sends to your event stream during document update operations. If set to UpdateLookup, DocumentDB sends a delta describing the changes, along with a copy of the entire document. Otherwise, DocumentDB sends only a partial document that contains the changes. ',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: ' Specific configuration settings for a DocumentDB event source. ' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2015-03-31/event-source-mappings/:UUID',
    describeRoute({
      operationId: 'DeleteEventSourceMapping',
      description:
        '<p>Deletes an <a href="https://docs.aws.amazon.com/lambda/latest/dg/intro-invocation-modes.html">event source mapping</a>. You can get the identifier of a mapping from the output of <a>ListEventSourceMappings</a>.</p> <p>When you delete an event source mapping, it enters a <code>Deleting</code> state and might not be completely deleted for several seconds.</p>',
      responses: {
        '202': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(EventSourceMappingConfigurationSchema) },
          },
        },
        '480': {
          description: 'ServiceException',
          content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '483': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '484': {
          description: 'ResourceConflictException',
          content: { 'application/json': { schema: resolver(ResourceConflictExceptionSchema) } },
        },
        '485': {
          description: 'ResourceInUseException',
          content: { 'application/json': { schema: resolver(ResourceInUseExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ UUID: z.string() })),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-03-31/functions/:FunctionName',
    describeRoute({
      operationId: 'GetFunction',
      description:
        "Returns information about the function or function version, with a link to download the deployment package that's valid for 10 minutes. If you specify a function version, only details that are specific to that version are returned.",
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetFunctionResponseSchema) } },
        },
        '480': {
          description: 'ServiceException',
          content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '483': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        FunctionName: z
          .string()
          .regex(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_\.]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          )
          .min(1)
          .max(170),
      }),
    ),
    validator(
      'query',
      z.object({
        Qualifier: z
          .string()
          .regex(/(|[a-zA-Z0-9$_-]+)/)
          .min(1)
          .max(128)
          .exactOptional(),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2015-03-31/functions/:FunctionName',
    describeRoute({
      operationId: 'DeleteFunction',
      description:
        "<p>Deletes a Lambda function. To delete a specific function version, use the <code>Qualifier</code> parameter. Otherwise, all versions and aliases are deleted. This doesn't require the user to have explicit permissions for <a>DeleteAlias</a>.</p> <p>To delete Lambda event source mappings that invoke a function, use <a>DeleteEventSourceMapping</a>. For Amazon Web Services and resources that invoke your function directly, delete the trigger in the service where you originally configured it.</p>",
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'ServiceException',
          content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '483': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '484': {
          description: 'ResourceConflictException',
          content: { 'application/json': { schema: resolver(ResourceConflictExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        FunctionName: z
          .string()
          .regex(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          )
          .min(1)
          .max(140),
      }),
    ),
    validator(
      'query',
      z.object({
        Qualifier: z
          .string()
          .regex(/(|[a-zA-Z0-9$_-]+)/)
          .min(1)
          .max(128)
          .exactOptional(),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-03-31/functions/:FunctionName/configuration',
    describeRoute({
      operationId: 'GetFunctionConfiguration',
      description:
        "<p>Returns the version-specific settings of a Lambda function or version. The output includes only options that can vary between versions of a function. To modify these settings, use <a>UpdateFunctionConfiguration</a>.</p> <p>To get all of a function's details, including function-level settings, use <a>GetFunction</a>.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(FunctionConfigurationSchema) } },
        },
        '480': {
          description: 'ServiceException',
          content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '483': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        FunctionName: z
          .string()
          .regex(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_\.]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          )
          .min(1)
          .max(170),
      }),
    ),
    validator(
      'query',
      z.object({
        Qualifier: z
          .string()
          .regex(/(|[a-zA-Z0-9$_-]+)/)
          .min(1)
          .max(128)
          .exactOptional(),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2015-03-31/functions/:FunctionName/configuration',
    describeRoute({
      operationId: 'UpdateFunctionConfiguration',
      description:
        '<p>Modify the version-specific settings of a Lambda function.</p> <p>When you update a function, Lambda provisions an instance of the function and its supporting resources. If your function connects to a VPC, this process can take a minute. During this time, you can\'t modify the function, but you can still invoke it. The <code>LastUpdateStatus</code>, <code>LastUpdateStatusReason</code>, and <code>LastUpdateStatusReasonCode</code> fields in the response from <a>GetFunctionConfiguration</a> indicate when the update is complete and the function is processing events with the new configuration. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/functions-states.html">Lambda function states</a>.</p> <p>These settings can vary between versions of a function and are locked when you publish a version. You can\'t modify the configuration of a published version, only the unpublished version.</p> <p>To configure function concurrency, use <a>PutFunctionConcurrency</a>. To grant invoke permissions to an Amazon Web Services account or Amazon Web Service, use <a>AddPermission</a>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(FunctionConfigurationSchema) } },
        },
        '480': {
          description: 'ServiceException',
          content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '483': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '484': {
          description: 'ResourceConflictException',
          content: { 'application/json': { schema: resolver(ResourceConflictExceptionSchema) } },
        },
        '485': {
          description: 'PreconditionFailedException',
          content: { 'application/json': { schema: resolver(PreconditionFailedExceptionSchema) } },
        },
        '486': {
          description: 'CodeVerificationFailedException',
          content: {
            'application/json': { schema: resolver(CodeVerificationFailedExceptionSchema) },
          },
        },
        '487': {
          description: 'InvalidCodeSignatureException',
          content: {
            'application/json': { schema: resolver(InvalidCodeSignatureExceptionSchema) },
          },
        },
        '488': {
          description: 'CodeSigningConfigNotFoundException',
          content: {
            'application/json': { schema: resolver(CodeSigningConfigNotFoundExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        FunctionName: z
          .string()
          .regex(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          )
          .min(1)
          .max(140),
      }),
    ),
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
        Role: z
          .string()
          .regex(/arn:(aws[a-zA-Z-]*)?:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+/)
          .meta({ description: "The Amazon Resource Name (ARN) of the function's execution role." })
          .exactOptional(),
        Handler: z
          .string()
          .regex(/[^\s]+/)
          .max(128)
          .meta({
            description:
              'The name of the method within your code that Lambda calls to run your function. Handler is required if the deployment package is a .zip file archive. The format includes the file name. It can also include namespaces and other qualifiers, depending on the runtime. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/foundation-progmodel.html">Lambda programming model</a>.',
          })
          .exactOptional(),
        Description: z
          .string()
          .min(0)
          .max(256)
          .meta({ description: 'A description of the function.' })
          .exactOptional(),
        Timeout: z
          .int()
          .min(1)
          .meta({
            description:
              'The amount of time (in seconds) that Lambda allows a function to run before stopping it. The default is 3 seconds. The maximum allowed value is 900 seconds. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/runtimes-context.html">Lambda execution environment</a>.',
          })
          .exactOptional(),
        MemorySize: z
          .int()
          .min(128)
          .max(10240)
          .meta({
            description:
              'The amount of <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-function-common.html#configuration-memory-console">memory available to the function</a> at runtime. Increasing the function memory also increases its CPU allocation. The default value is 128 MB. The value can be any multiple of 1 MB.',
          })
          .exactOptional(),
        VpcConfig: z
          .object({
            SubnetIds: z
              .intersection(
                SubnetIdsSchema,
                z.any().meta({ description: 'A list of VPC subnet IDs.' }),
              )
              .exactOptional(),
            SecurityGroupIds: z
              .intersection(
                SecurityGroupIdsSchema,
                z.any().meta({ description: 'A list of VPC security group IDs.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The VPC security groups and subnets that are attached to a Lambda function. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc.html">Configuring a Lambda function to access resources in a VPC</a>.',
          })
          .exactOptional(),
        Environment: z
          .object({
            Variables: z
              .intersection(
                EnvironmentVariablesSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Environment variable key-value pairs. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html">Using Lambda environment variables</a>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              "A function's environment variable settings. You can use environment variables to adjust your function's behavior without updating code. An environment variable is a pair of strings that are stored in a function's version-specific configuration.",
          })
          .exactOptional(),
        Runtime: z
          .enum([
            'nodejs',
            'nodejs4.3',
            'nodejs6.10',
            'nodejs8.10',
            'nodejs10.x',
            'nodejs12.x',
            'nodejs14.x',
            'nodejs16.x',
            'java8',
            'java8.al2',
            'java11',
            'python2.7',
            'python3.6',
            'python3.7',
            'python3.8',
            'python3.9',
            'dotnetcore1.0',
            'dotnetcore2.0',
            'dotnetcore2.1',
            'dotnetcore3.1',
            'dotnet6',
            'nodejs4.3-edge',
            'go1.x',
            'ruby2.5',
            'ruby2.7',
            'provided',
            'provided.al2',
            'nodejs18.x',
            'python3.10',
            'java17',
            'ruby3.2',
            'python3.11',
          ])
          .meta({
            description:
              '<p>The identifier of the function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html">runtime</a>. Runtime is required if the deployment package is a .zip file archive.</p> <p>The following list includes deprecated runtimes. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-support-policy">Runtime deprecation policy</a>.</p>',
          })
          .exactOptional(),
        DeadLetterConfig: z
          .object({
            TargetArn: z
              .intersection(
                ResourceArnSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Resource Name (ARN) of an Amazon SQS queue or Amazon SNS topic.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-async.html#dlq">dead-letter queue</a> for failed asynchronous invocations.',
          })
          .exactOptional(),
        KMSKeyArn: z
          .string()
          .regex(/(arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*)|()/)
          .meta({
            description:
              "The ARN of the Key Management Service (KMS) customer managed key that's used to encrypt your function's <a href=\"https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html#configuration-envvars-encryption\">environment variables</a>. When <a href=\"https://docs.aws.amazon.com/lambda/latest/dg/snapstart-security.html\">Lambda SnapStart</a> is activated, Lambda also uses this key is to encrypt your function's snapshot. If you deploy your function using a container image, Lambda also uses this key to encrypt your function when it's deployed. Note that this is not the same key that's used to protect your container image in the Amazon Elastic Container Registry (Amazon ECR). If you don't provide a customer managed key, Lambda uses a default service key.",
          })
          .exactOptional(),
        TracingConfig: z
          .object({
            Mode: z
              .intersection(TracingModeSchema, z.any().meta({ description: 'The tracing mode.' }))
              .exactOptional(),
          })
          .meta({
            description:
              'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/services-xray.html">X-Ray</a> tracing configuration. To sample and record incoming requests, set <code>Mode</code> to <code>Active</code>.',
          })
          .exactOptional(),
        RevisionId: z
          .string()
          .meta({
            description:
              "Update the function only if the revision ID matches the ID that's specified. Use this option to avoid modifying a function that has changed since you last read it.",
          })
          .exactOptional(),
        Layers: z
          .array(LayerVersionArnSchema)
          .meta({
            description:
              'A list of <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">function layers</a> to add to the function\'s execution environment. Specify each layer by its ARN, including the version.',
          })
          .exactOptional(),
        FileSystemConfigs: z
          .array(FileSystemConfigSchema)
          .max(1)
          .meta({ description: 'Connection settings for an Amazon EFS file system.' })
          .exactOptional(),
        ImageConfig: z
          .object({
            EntryPoint: z
              .intersection(
                StringListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the entry point to their application, which is typically the location of the runtime executable.',
                  }),
              )
              .exactOptional(),
            Command: z
              .intersection(
                StringListSchema,
                z
                  .any()
                  .meta({
                    description: 'Specifies parameters that you want to pass in with ENTRYPOINT.',
                  }),
              )
              .exactOptional(),
            WorkingDirectory: z
              .intersection(
                WorkingDirectorySchema,
                z.any().meta({ description: 'Specifies the working directory.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Configuration values that override the container image Dockerfile settings. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/images-create.html#images-parms">Container image settings</a>.',
          })
          .exactOptional(),
        EphemeralStorage: z
          .object({
            Size: z
              .intersection(
                EphemeralStorageSizeSchema,
                z
                  .any()
                  .meta({ description: "The size of the function's <code>/tmp</code> directory." }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              "The size of the function's <code>/tmp</code> directory in MB. The default value is 512, but it can be any whole number between 512 and 10,240 MB.",
          })
          .exactOptional(),
        SnapStart: z
          .object({
            ApplyOn: z
              .intersection(
                SnapStartApplyOnSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Set to <code>PublishedVersions</code> to create a snapshot of the initialized execution environment when you publish a function version.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html">Lambda SnapStart</a> setting. Set <code>ApplyOn</code> to <code>PublishedVersions</code> to create a snapshot of the initialized execution environment when you publish a function version.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-03-31/functions/:FunctionName/invocations',
    describeRoute({
      operationId: 'Invoke',
      description:
        '<p>Invokes a Lambda function. You can invoke a function synchronously (and wait for the response), or asynchronously. To invoke a function asynchronously, set <code>InvocationType</code> to <code>Event</code>.</p> <p>For <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-sync.html">synchronous invocation</a>, details about the function response, including errors, are included in the response body and headers. For either invocation type, you can find more information in the <a href="https://docs.aws.amazon.com/lambda/latest/dg/monitoring-functions.html">execution log</a> and <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-x-ray.html">trace</a>.</p> <p>When an error occurs, your function may be invoked multiple times. Retry behavior varies by error type, client, event source, and invocation type. For example, if you invoke a function asynchronously and it returns an error, Lambda executes the function up to two more times. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-retries.html">Error handling and automatic retries in Lambda</a>.</p> <p>For <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-async.html">asynchronous invocation</a>, Lambda adds events to a queue before sending them to your function. If your function does not have enough capacity to keep up with the queue, events may be lost. Occasionally, your function may receive the same event multiple times, even if no error occurs. To retain events that were not processed, configure your function with a <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-async.html#invocation-dlq">dead-letter queue</a>.</p> <p>The status code in the API response doesn\'t reflect function errors. Error codes are reserved for errors that prevent your function from executing, such as permissions errors, <a href="https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html">quota</a> errors, or issues with your function\'s code and configuration. For example, Lambda returns <code>TooManyRequestsException</code> if running the function would cause you to exceed a concurrency limit at either the account level (<code>ConcurrentInvocationLimitExceeded</code>) or function level (<code>ReservedFunctionConcurrentInvocationLimitExceeded</code>).</p> <p>For functions with a long timeout, your client might disconnect during synchronous invocation while it waits for a response. Configure your HTTP client, SDK, firewall, proxy, or operating system to allow for long connections with timeout or keep-alive settings.</p> <p>This operation requires permission for the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/list_awslambda.html">lambda:InvokeFunction</a> action. For details on how to set up permissions for cross-account invocations, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/access-control-resource-based.html#permissions-resource-xaccountinvoke">Granting function access to other accounts</a>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(InvocationResponseSchema) } },
        },
        '480': {
          description: 'ServiceException',
          content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InvalidRequestContentException',
          content: {
            'application/json': { schema: resolver(InvalidRequestContentExceptionSchema) },
          },
        },
        '483': {
          description: 'RequestTooLargeException',
          content: { 'application/json': { schema: resolver(RequestTooLargeExceptionSchema) } },
        },
        '484': {
          description: 'UnsupportedMediaTypeException',
          content: {
            'application/json': { schema: resolver(UnsupportedMediaTypeExceptionSchema) },
          },
        },
        '485': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '486': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '487': {
          description: 'EC2UnexpectedException',
          content: { 'application/json': { schema: resolver(EC2UnexpectedExceptionSchema) } },
        },
        '488': {
          description: 'SubnetIPAddressLimitReachedException',
          content: {
            'application/json': { schema: resolver(SubnetIPAddressLimitReachedExceptionSchema) },
          },
        },
        '489': {
          description: 'ENILimitReachedException',
          content: { 'application/json': { schema: resolver(ENILimitReachedExceptionSchema) } },
        },
        '490': {
          description: 'EFSMountConnectivityException',
          content: {
            'application/json': { schema: resolver(EFSMountConnectivityExceptionSchema) },
          },
        },
        '491': {
          description: 'EFSMountFailureException',
          content: { 'application/json': { schema: resolver(EFSMountFailureExceptionSchema) } },
        },
        '492': {
          description: 'EFSMountTimeoutException',
          content: { 'application/json': { schema: resolver(EFSMountTimeoutExceptionSchema) } },
        },
        '493': {
          description: 'EFSIOException',
          content: { 'application/json': { schema: resolver(EFSIOExceptionSchema) } },
        },
        '494': {
          description: 'SnapStartException',
          content: { 'application/json': { schema: resolver(SnapStartExceptionSchema) } },
        },
        '495': {
          description: 'SnapStartTimeoutException',
          content: { 'application/json': { schema: resolver(SnapStartTimeoutExceptionSchema) } },
        },
        '496': {
          description: 'SnapStartNotReadyException',
          content: { 'application/json': { schema: resolver(SnapStartNotReadyExceptionSchema) } },
        },
        '497': {
          description: 'EC2ThrottledException',
          content: { 'application/json': { schema: resolver(EC2ThrottledExceptionSchema) } },
        },
        '498': {
          description: 'EC2AccessDeniedException',
          content: { 'application/json': { schema: resolver(EC2AccessDeniedExceptionSchema) } },
        },
        '499': {
          description: 'InvalidSubnetIDException',
          content: { 'application/json': { schema: resolver(InvalidSubnetIDExceptionSchema) } },
        },
        '500': {
          description: 'InvalidSecurityGroupIDException',
          content: {
            'application/json': { schema: resolver(InvalidSecurityGroupIDExceptionSchema) },
          },
        },
        '501': {
          description: 'InvalidZipFileException',
          content: { 'application/json': { schema: resolver(InvalidZipFileExceptionSchema) } },
        },
        '502': {
          description: 'KMSDisabledException',
          content: { 'application/json': { schema: resolver(KMSDisabledExceptionSchema) } },
        },
        '503': {
          description: 'KMSInvalidStateException',
          content: { 'application/json': { schema: resolver(KMSInvalidStateExceptionSchema) } },
        },
        '504': {
          description: 'KMSAccessDeniedException',
          content: { 'application/json': { schema: resolver(KMSAccessDeniedExceptionSchema) } },
        },
        '505': {
          description: 'KMSNotFoundException',
          content: { 'application/json': { schema: resolver(KMSNotFoundExceptionSchema) } },
        },
        '506': {
          description: 'InvalidRuntimeException',
          content: { 'application/json': { schema: resolver(InvalidRuntimeExceptionSchema) } },
        },
        '507': {
          description: 'ResourceConflictException',
          content: { 'application/json': { schema: resolver(ResourceConflictExceptionSchema) } },
        },
        '508': {
          description: 'ResourceNotReadyException',
          content: { 'application/json': { schema: resolver(ResourceNotReadyExceptionSchema) } },
        },
        '509': {
          description: 'RecursiveInvocationException',
          content: { 'application/json': { schema: resolver(RecursiveInvocationExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        FunctionName: z
          .string()
          .regex(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_\.]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          )
          .min(1)
          .max(170),
      }),
    ),
    validator(
      'query',
      z.object({
        Qualifier: z
          .string()
          .regex(/(|[a-zA-Z0-9$_-]+)/)
          .min(1)
          .max(128)
          .exactOptional(),
      }),
    ),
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
        'x-amz-invocation-type': z.enum(['Event', 'RequestResponse', 'DryRun']).exactOptional(),
        'x-amz-log-type': z.enum(['None', 'Tail']).exactOptional(),
        'x-amz-client-context': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        Payload: z
          .string()
          .meta({
            description:
              '<p>The JSON that you want to provide to your Lambda function as input.</p> <p>You can enter the JSON directly. For example, <code>--payload \'{ "key": "value" }\'</code>. You can also specify a file path. For example, <code>--payload file://payload.json</code>.</p>',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-03-31/functions/',
    describeRoute({
      operationId: 'ListFunctions',
      description:
        '<p>Returns a list of Lambda functions, with the version-specific configuration of each. Lambda returns up to 50 functions per call.</p> <p>Set <code>FunctionVersion</code> to <code>ALL</code> to include all published versions of each function in addition to the unpublished version.</p> <note> <p>The <code>ListFunctions</code> operation returns a subset of the <a>FunctionConfiguration</a> fields. To get the additional fields (State, StateReasonCode, StateReason, LastUpdateStatus, LastUpdateStatusReason, LastUpdateStatusReasonCode, RuntimeVersionConfig) for a function or version, use <a>GetFunction</a>.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListFunctionsResponseSchema) } },
        },
        '480': {
          description: 'ServiceException',
          content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        MasterRegion: z
          .string()
          .regex(/ALL|[a-z]{2}(-gov)?-[a-z]+-\d{1}/)
          .exactOptional(),
        FunctionVersion: z.literal('ALL').exactOptional(),
        Marker: z.string().exactOptional(),
        MaxItems: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .exactOptional(),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-03-31/functions/:FunctionName/versions',
    describeRoute({
      operationId: 'ListVersionsByFunction',
      description:
        'Returns a list of <a href="https://docs.aws.amazon.com/lambda/latest/dg/versioning-aliases.html">versions</a>, with the version-specific configuration of each. Lambda returns up to 50 versions per call.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(ListVersionsByFunctionResponseSchema) },
          },
        },
        '480': {
          description: 'ServiceException',
          content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '483': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        FunctionName: z
          .string()
          .regex(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_\.]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          )
          .min(1)
          .max(170),
      }),
    ),
    validator(
      'query',
      z.object({
        Marker: z.string().exactOptional(),
        MaxItems: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .exactOptional(),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-03-31/functions/:FunctionName/versions',
    describeRoute({
      operationId: 'PublishVersion',
      description:
        "<p>Creates a <a href=\"https://docs.aws.amazon.com/lambda/latest/dg/versioning-aliases.html\">version</a> from the current code and configuration of a function. Use versions to create a snapshot of your function code and configuration that doesn't change.</p> <p>Lambda doesn't publish a version if the function's configuration and code haven't changed since the last version. Use <a>UpdateFunctionCode</a> or <a>UpdateFunctionConfiguration</a> to update the function before publishing a version.</p> <p>Clients can invoke versions directly or with an alias. To create an alias, use <a>CreateAlias</a>.</p>",
      responses: {
        '201': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(FunctionConfigurationSchema) } },
        },
        '480': {
          description: 'ServiceException',
          content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '483': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '484': {
          description: 'CodeStorageExceededException',
          content: { 'application/json': { schema: resolver(CodeStorageExceededExceptionSchema) } },
        },
        '485': {
          description: 'PreconditionFailedException',
          content: { 'application/json': { schema: resolver(PreconditionFailedExceptionSchema) } },
        },
        '486': {
          description: 'ResourceConflictException',
          content: { 'application/json': { schema: resolver(ResourceConflictExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        FunctionName: z
          .string()
          .regex(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          )
          .min(1)
          .max(140),
      }),
    ),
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
        CodeSha256: z
          .string()
          .meta({
            description:
              "Only publish a version if the hash value matches the value that's specified. Use this option to avoid publishing a version if the function code has changed since you last updated it. You can get the hash for the version that you uploaded from the output of <a>UpdateFunctionCode</a>.",
          })
          .exactOptional(),
        Description: z
          .string()
          .min(0)
          .max(256)
          .meta({
            description:
              'A description for the version to override the description in the function configuration.',
          })
          .exactOptional(),
        RevisionId: z
          .string()
          .meta({
            description:
              "Only update the function if the revision ID matches the ID that's specified. Use this option to avoid publishing a version if the function configuration has changed since you last updated it.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2015-03-31/functions/:FunctionName/policy/:StatementId',
    describeRoute({
      operationId: 'RemovePermission',
      description:
        'Revokes function-use permission from an Amazon Web Service or another Amazon Web Services account. You can get the ID of the statement from the output of <a>GetPolicy</a>.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'ServiceException',
          content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '483': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '484': {
          description: 'PreconditionFailedException',
          content: { 'application/json': { schema: resolver(PreconditionFailedExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        FunctionName: z
          .string()
          .regex(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          )
          .min(1)
          .max(140),
        StatementId: z
          .string()
          .regex(/([a-zA-Z0-9-_.]+)/)
          .min(1)
          .max(100),
      }),
    ),
    validator(
      'query',
      z.object({
        Qualifier: z
          .string()
          .regex(/(|[a-zA-Z0-9$_-]+)/)
          .min(1)
          .max(128)
          .exactOptional(),
        RevisionId: z.string().exactOptional(),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2015-03-31/functions/:FunctionName/code',
    describeRoute({
      operationId: 'UpdateFunctionCode',
      description:
        '<p>Updates a Lambda function\'s code. If code signing is enabled for the function, the code package must be signed by a trusted publisher. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-codesigning.html">Configuring code signing for Lambda</a>.</p> <p>If the function\'s package type is <code>Image</code>, then you must specify the code package in <code>ImageUri</code> as the URI of a <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-images.html">container image</a> in the Amazon ECR registry.</p> <p>If the function\'s package type is <code>Zip</code>, then you must specify the deployment package as a <a href="https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-package.html#gettingstarted-package-zip">.zip file archive</a>. Enter the Amazon S3 bucket and key of the code .zip file location. You can also provide the function code inline using the <code>ZipFile</code> field.</p> <p>The code in the deployment package must be compatible with the target instruction set architecture of the function (<code>x86-64</code> or <code>arm64</code>).</p> <p>The function\'s code is locked when you publish a version. You can\'t modify the code of a published version, only the unpublished version.</p> <note> <p>For a function defined as a container image, Lambda resolves the image tag to an image digest. In Amazon ECR, if you update the image tag to a new image, Lambda does not automatically update the function.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(FunctionConfigurationSchema) } },
        },
        '480': {
          description: 'ServiceException',
          content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '483': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '484': {
          description: 'CodeStorageExceededException',
          content: { 'application/json': { schema: resolver(CodeStorageExceededExceptionSchema) } },
        },
        '485': {
          description: 'PreconditionFailedException',
          content: { 'application/json': { schema: resolver(PreconditionFailedExceptionSchema) } },
        },
        '486': {
          description: 'ResourceConflictException',
          content: { 'application/json': { schema: resolver(ResourceConflictExceptionSchema) } },
        },
        '487': {
          description: 'CodeVerificationFailedException',
          content: {
            'application/json': { schema: resolver(CodeVerificationFailedExceptionSchema) },
          },
        },
        '488': {
          description: 'InvalidCodeSignatureException',
          content: {
            'application/json': { schema: resolver(InvalidCodeSignatureExceptionSchema) },
          },
        },
        '489': {
          description: 'CodeSigningConfigNotFoundException',
          content: {
            'application/json': { schema: resolver(CodeSigningConfigNotFoundExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        FunctionName: z
          .string()
          .regex(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          )
          .min(1)
          .max(140),
      }),
    ),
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
        ZipFile: z
          .string()
          .meta({
            description:
              'The base64-encoded contents of the deployment package. Amazon Web Services SDK and CLI clients handle the encoding for you. Use only with a function defined with a .zip file archive deployment package.',
          })
          .exactOptional(),
        S3Bucket: z
          .string()
          .regex(/^[0-9A-Za-z\.\-_]*(?<!\.)$/)
          .min(3)
          .max(63)
          .meta({
            description:
              'An Amazon S3 bucket in the same Amazon Web Services Region as your function. The bucket can be in a different Amazon Web Services account. Use only with a function defined with a .zip file archive deployment package.',
          })
          .exactOptional(),
        S3Key: z
          .string()
          .min(1)
          .max(1024)
          .meta({
            description:
              'The Amazon S3 key of the deployment package. Use only with a function defined with a .zip file archive deployment package.',
          })
          .exactOptional(),
        S3ObjectVersion: z
          .string()
          .min(1)
          .max(1024)
          .meta({
            description:
              'For versioned objects, the version of the deployment package object to use.',
          })
          .exactOptional(),
        ImageUri: z
          .string()
          .meta({
            description:
              'URI of a container image in the Amazon ECR registry. Do not use for a function defined with a .zip file archive.',
          })
          .exactOptional(),
        Publish: z
          .boolean()
          .meta({
            description:
              'Set to true to publish a new version of the function after updating the code. This has the same effect as calling <a>PublishVersion</a> separately.',
          })
          .exactOptional(),
        DryRun: z
          .boolean()
          .meta({
            description:
              'Set to true to validate the request parameters and access permissions without modifying the function code.',
          })
          .exactOptional(),
        RevisionId: z
          .string()
          .meta({
            description:
              "Update the function only if the revision ID matches the ID that's specified. Use this option to avoid modifying a function that has changed since you last read it.",
          })
          .exactOptional(),
        Architectures: z
          .array(ArchitectureSchema)
          .length(1)
          .meta({
            description:
              'The instruction set architecture that the function supports. Enter a string array with one of the valid values (arm64 or x86_64). The default value is <code>x86_64</code>.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
