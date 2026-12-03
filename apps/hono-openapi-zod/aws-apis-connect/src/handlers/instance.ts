import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundExceptionSchema,
  ResourceConflictExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  InvalidParameterExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  ThrottlingExceptionSchema,
  BotNameSchema,
  LexRegionSchema,
  AliasArnSchema,
  LimitExceededExceptionSchema,
  AccessDeniedExceptionSchema,
  AssociateInstanceStorageConfigResponseSchema,
  AssociationIdSchema,
  StorageTypeSchema,
  S3ConfigSchema,
  KinesisVideoStreamConfigSchema,
  KinesisStreamConfigSchema,
  KinesisFirehoseConfigSchema,
  AssociateSecurityKeyResponseSchema,
  TagValueSchema,
  DuplicateResourceExceptionSchema,
  CreateInstanceResponseSchema,
  CreateIntegrationAssociationResponseSchema,
  CreateTaskTemplateResponseSchema,
  RequiredTaskTemplateFieldsSchema,
  ReadOnlyTaskTemplateFieldsSchema,
  InvisibleTaskTemplateFieldsSchema,
  TaskTemplateDefaultFieldValueListSchema,
  TaskTemplateFieldSchema,
  PropertyValidationExceptionSchema,
  ResourceNotReadyExceptionSchema,
  CreateUseCaseResponseSchema,
  DeleteTaskTemplateResponseSchema,
  DescribeInstanceResponseSchema,
  DescribeInstanceAttributeResponseSchema,
  DescribeInstanceStorageConfigResponseSchema,
  GetTaskTemplateResponseSchema,
  ListApprovedOriginsResponseSchema,
  ListBotsResponseSchema,
  ListInstanceAttributesResponseSchema,
  ListInstanceStorageConfigsResponseSchema,
  ListInstancesResponseSchema,
  ListIntegrationAssociationsResponseSchema,
  ListLambdaFunctionsResponseSchema,
  ListLexBotsResponseSchema,
  ListSecurityKeysResponseSchema,
  ListTaskTemplatesResponseSchema,
  ListUseCasesResponseSchema,
  ReplicateInstanceResponseSchema,
  UpdateTaskTemplateResponseSchema,
} from '../components'

export const instanceHandler = new Hono()
  .put(
    '/instance/:InstanceId/approved-origin',
    describeRoute({
      operationId: 'AssociateApprovedOrigin',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Associates an approved origin to an Amazon Connect instance.</p>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'ResourceConflictException',
          content: { 'application/json': { schema: resolver(ResourceConflictExceptionSchema) } },
        },
        '482': {
          description: 'InternalServiceException',
          content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
        },
        '483': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '484': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '485': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) },
          },
        },
        '486': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ InstanceId: z.string().min(1).max(100) })),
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
        Origin: z.string().max(267).meta({ description: 'The domain to add to your allow list.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:InstanceId/bot',
    describeRoute({
      operationId: 'AssociateBot',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Allows the specified Amazon Connect instance to access the specified Amazon Lex or Amazon Lex V2 bot.</p>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'ResourceConflictException',
          content: { 'application/json': { schema: resolver(ResourceConflictExceptionSchema) } },
        },
        '482': {
          description: 'InternalServiceException',
          content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
        },
        '483': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '484': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '485': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) },
          },
        },
        '486': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ InstanceId: z.string().min(1).max(100) })),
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
        LexBot: z
          .object({
            Name: z
              .intersection(
                BotNameSchema,
                z.any().meta({ description: 'The name of the Amazon Lex bot.' }),
              )
              .exactOptional(),
            LexRegion: z
              .intersection(
                LexRegionSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Web Services Region where the Amazon Lex bot was created.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Configuration information of an Amazon Lex bot.' })
          .exactOptional(),
        LexV2Bot: z
          .object({
            AliasArn: z
              .intersection(
                AliasArnSchema,
                z
                  .any()
                  .meta({
                    description: 'The Amazon Resource Name (ARN) of the Amazon Lex V2 bot.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Configuration information of an Amazon Lex V2 bot.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instance/:InstanceId/bot',
    describeRoute({
      operationId: 'DisassociateBot',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Revokes authorization from the specified instance to access the specified Amazon Lex or Amazon Lex V2 bot. </p>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InternalServiceException',
          content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
        },
        '482': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ InstanceId: z.string().min(1).max(100) })),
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
        LexBot: z
          .object({
            Name: z
              .intersection(
                BotNameSchema,
                z.any().meta({ description: 'The name of the Amazon Lex bot.' }),
              )
              .exactOptional(),
            LexRegion: z
              .intersection(
                LexRegionSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Web Services Region where the Amazon Lex bot was created.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Configuration information of an Amazon Lex bot.' })
          .exactOptional(),
        LexV2Bot: z
          .object({
            AliasArn: z
              .intersection(
                AliasArnSchema,
                z
                  .any()
                  .meta({
                    description: 'The Amazon Resource Name (ARN) of the Amazon Lex V2 bot.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Configuration information of an Amazon Lex V2 bot.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:InstanceId/storage-config',
    describeRoute({
      operationId: 'AssociateInstanceStorageConfig',
      description:
        "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Associates a storage resource type for the first time. You can only associate one type of storage configuration in a single call. This means, for example, that you can't define an instance with multiple S3 buckets for storing chat transcripts.</p> <p>This API does not create a resource that doesn't exist. It only associates it to the instance. Ensure that the resource being specified in the storage configuration, like an S3 bucket, exists when being used for association.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(AssociateInstanceStorageConfigResponseSchema) },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'ResourceConflictException',
          content: { 'application/json': { schema: resolver(ResourceConflictExceptionSchema) } },
        },
        '482': {
          description: 'InternalServiceException',
          content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
        },
        '483': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '484': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '485': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ InstanceId: z.string().min(1).max(100) })),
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
        ResourceType: z
          .enum([
            'CHAT_TRANSCRIPTS',
            'CALL_RECORDINGS',
            'SCHEDULED_REPORTS',
            'MEDIA_STREAMS',
            'CONTACT_TRACE_RECORDS',
            'AGENT_EVENTS',
            'REAL_TIME_CONTACT_ANALYSIS_SEGMENTS',
            'ATTACHMENTS',
            'CONTACT_EVALUATIONS',
          ])
          .meta({ description: 'A valid resource type.' }),
        StorageConfig: z
          .object({
            AssociationId: z
              .intersection(
                AssociationIdSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The existing association identifier that uniquely identifies the resource type and storage config for the given instance ID.',
                  }),
              )
              .exactOptional(),
            StorageType: z
              .intersection(
                StorageTypeSchema,
                z.any().meta({ description: 'A valid storage type.' }),
              )
              .exactOptional(),
            S3Config: z
              .intersection(
                S3ConfigSchema,
                z.any().meta({ description: 'The S3 bucket configuration.' }),
              )
              .exactOptional(),
            KinesisVideoStreamConfig: z
              .intersection(
                KinesisVideoStreamConfigSchema,
                z.any().meta({ description: 'The configuration of the Kinesis video stream.' }),
              )
              .exactOptional(),
            KinesisStreamConfig: z
              .intersection(
                KinesisStreamConfigSchema,
                z.any().meta({ description: 'The configuration of the Kinesis data stream.' }),
              )
              .exactOptional(),
            KinesisFirehoseConfig: z
              .intersection(
                KinesisFirehoseConfigSchema,
                z
                  .any()
                  .meta({
                    description: 'The configuration of the Kinesis Firehose delivery stream.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The storage configuration for the instance.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:InstanceId/lambda-function',
    describeRoute({
      operationId: 'AssociateLambdaFunction',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Allows the specified Amazon Connect instance to access the specified Lambda function.</p>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'ResourceConflictException',
          content: { 'application/json': { schema: resolver(ResourceConflictExceptionSchema) } },
        },
        '482': {
          description: 'InternalServiceException',
          content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
        },
        '483': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '484': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '485': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) },
          },
        },
        '486': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ InstanceId: z.string().min(1).max(100) })),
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
        FunctionArn: z
          .string()
          .min(1)
          .max(140)
          .meta({
            description:
              'The Amazon Resource Name (ARN) for the Lambda function being associated. Maximum number of characters allowed is 140.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:InstanceId/lex-bot',
    describeRoute({
      operationId: 'AssociateLexBot',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Allows the specified Amazon Connect instance to access the specified Amazon Lex V1 bot. This API only supports the association of Amazon Lex V1 bots.</p>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'ResourceConflictException',
          content: { 'application/json': { schema: resolver(ResourceConflictExceptionSchema) } },
        },
        '482': {
          description: 'InternalServiceException',
          content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
        },
        '483': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '484': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '485': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) },
          },
        },
        '486': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ InstanceId: z.string().min(1).max(100) })),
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
        LexBot: z
          .object({
            Name: z
              .intersection(
                BotNameSchema,
                z.any().meta({ description: 'The name of the Amazon Lex bot.' }),
              )
              .exactOptional(),
            LexRegion: z
              .intersection(
                LexRegionSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Web Services Region where the Amazon Lex bot was created.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Configuration information of an Amazon Lex bot.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:InstanceId/security-key',
    describeRoute({
      operationId: 'AssociateSecurityKey',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Associates a security key to the instance.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(AssociateSecurityKeyResponseSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'ResourceConflictException',
          content: { 'application/json': { schema: resolver(ResourceConflictExceptionSchema) } },
        },
        '482': {
          description: 'InternalServiceException',
          content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
        },
        '483': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '484': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '485': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) },
          },
        },
        '486': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ InstanceId: z.string().min(1).max(100) })),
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
        Key: z
          .string()
          .min(1)
          .max(1024)
          .meta({ description: 'A valid security key in PEM format.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instance',
    describeRoute({
      operationId: 'ListInstances',
      description:
        "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Return a list of instances which are in active state, creation-in-progress state, and failed state. Instances that aren't successfully created (they are in a failed state) are returned only for 24 hours after the CreateInstance API was invoked.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListInstancesResponseSchema) } },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServiceException',
          content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
    '/instance',
    describeRoute({
      operationId: 'CreateInstance',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Initiates an Amazon Connect instance with all the supported channels enabled. It does not attach any storage, such as Amazon Simple Storage Service (Amazon S3) or Amazon Kinesis. It also does not allow for any configurations on features, such as Contact Lens for Amazon Connect. </p> <p>Amazon Connect enforces a limit on the total number of instances that you can create or delete in 30 days. If you exceed this limit, you will get an error message indicating there has been an excessive number of attempts at creating or deleting instances. You must wait 30 days before you can restart creating and deleting instances in your account.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateInstanceResponseSchema) } },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) },
          },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'InternalServiceException',
          content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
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
        ClientToken: z
          .string()
          .max(500)
          .meta({ description: 'The idempotency token.' })
          .exactOptional(),
        IdentityManagementType: z
          .enum(['SAML', 'CONNECT_MANAGED', 'EXISTING_DIRECTORY'])
          .meta({ description: 'The type of identity management for your Amazon Connect users.' }),
        InstanceAlias: z
          .string()
          .regex(/^(?!d-)([\da-zA-Z]+)([-]*[\da-zA-Z])*$/)
          .min(1)
          .max(45)
          .meta({ description: 'The name for your instance.' })
          .exactOptional(),
        DirectoryId: z
          .string()
          .regex(/^d-[0-9a-f]{10}$/)
          .length(12)
          .meta({ description: 'The identifier for the directory.' })
          .exactOptional(),
        InboundCallsEnabled: z
          .boolean()
          .meta({ description: 'Your contact center handles incoming contacts.' }),
        OutboundCallsEnabled: z
          .boolean()
          .meta({ description: 'Your contact center allows outbound calls.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instance/:InstanceId/integration-associations',
    describeRoute({
      operationId: 'ListIntegrationAssociations',
      description:
        'Provides summary information about the Amazon Web Services resource associations for the specified Amazon Connect instance.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(ListIntegrationAssociationsResponseSchema) },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InternalServiceException',
          content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
        },
        '482': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ InstanceId: z.string().min(1).max(100) })),
    validator(
      'query',
      z.object({
        integrationType: z
          .enum([
            'EVENT',
            'VOICE_ID',
            'PINPOINT_APP',
            'WISDOM_ASSISTANT',
            'WISDOM_KNOWLEDGE_BASE',
            'CASES_DOMAIN',
          ])
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
    '/instance/:InstanceId/integration-associations',
    describeRoute({
      operationId: 'CreateIntegrationAssociation',
      description:
        'Creates an Amazon Web Services resource association with an Amazon Connect instance.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(CreateIntegrationAssociationResponseSchema) },
          },
        },
        '480': {
          description: 'DuplicateResourceException',
          content: { 'application/json': { schema: resolver(DuplicateResourceExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InternalServiceException',
          content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
        },
        '483': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ InstanceId: z.string().min(1).max(100) })),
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
        IntegrationType: z
          .enum([
            'EVENT',
            'VOICE_ID',
            'PINPOINT_APP',
            'WISDOM_ASSISTANT',
            'WISDOM_KNOWLEDGE_BASE',
            'CASES_DOMAIN',
          ])
          .meta({ description: 'The type of information to be ingested.' }),
        IntegrationArn: z
          .string()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of the integration.</p> <note> <p>When integrating with Amazon Pinpoint, the Amazon Connect and Amazon Pinpoint instances must be in the same account.</p> </note>',
          }),
        SourceApplicationUrl: z
          .string()
          .min(1)
          .max(2000)
          .meta({
            description:
              'The URL for the external application. This field is only required for the EVENT integration type.',
          })
          .exactOptional(),
        SourceApplicationName: z
          .string()
          .regex(/^[a-zA-Z0-9_ -]+$/)
          .min(1)
          .max(100)
          .meta({
            description:
              'The name of the external application. This field is only required for the EVENT integration type.',
          })
          .exactOptional(),
        SourceType: z
          .enum(['SALESFORCE', 'ZENDESK'])
          .meta({
            description:
              'The type of the data source. This field is only required for the EVENT integration type.',
          })
          .exactOptional(),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instance/:InstanceId/task/template',
    describeRoute({
      operationId: 'ListTaskTemplates',
      description: 'Lists task templates for the specified Amazon Connect instance.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListTaskTemplatesResponseSchema) } },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'InternalServiceException',
          content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ InstanceId: z.string().min(1).max(100) })),
    validator(
      'query',
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        status: z.enum(['ACTIVE', 'INACTIVE']).exactOptional(),
        name: z.string().min(1).max(100).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
    '/instance/:InstanceId/task/template',
    describeRoute({
      operationId: 'CreateTaskTemplate',
      description: 'Creates a new task template in the specified Amazon Connect instance.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateTaskTemplateResponseSchema) } },
        },
        '480': {
          description: 'PropertyValidationException',
          content: { 'application/json': { schema: resolver(PropertyValidationExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) },
          },
        },
        '485': {
          description: 'InternalServiceException',
          content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ InstanceId: z.string().min(1).max(100) })),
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
        Name: z.string().min(1).max(100).meta({ description: 'The name of the task template.' }),
        Description: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'The description of the task template.' })
          .exactOptional(),
        ContactFlowId: z
          .string()
          .max(500)
          .meta({
            description:
              'The identifier of the flow that runs by default when a task is created by referencing this template.',
          })
          .exactOptional(),
        Constraints: z
          .object({
            RequiredFields: z
              .intersection(
                RequiredTaskTemplateFieldsSchema,
                z
                  .any()
                  .meta({
                    description: 'Lists the fields that are required to be filled by agents.',
                  }),
              )
              .exactOptional(),
            ReadOnlyFields: z
              .intersection(
                ReadOnlyTaskTemplateFieldsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Lists the fields that are read-only to agents, and cannot be edited.',
                  }),
              )
              .exactOptional(),
            InvisibleFields: z
              .intersection(
                InvisibleTaskTemplateFieldsSchema,
                z.any().meta({ description: 'Lists the fields that are invisible to agents.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes constraints that apply to the template fields.' })
          .exactOptional(),
        Defaults: z
          .object({
            DefaultFieldValues: z
              .intersection(
                TaskTemplateDefaultFieldValueListSchema,
                z.any().meta({ description: 'Default value for the field.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes default values for fields on a template.' })
          .exactOptional(),
        Status: z
          .enum(['ACTIVE', 'INACTIVE'])
          .meta({
            description:
              'Marks a template as <code>ACTIVE</code> or <code>INACTIVE</code> for a task to refer to it. Tasks can only be created from <code>ACTIVE</code> templates. If a template is marked as <code>INACTIVE</code>, then a task that refers to this template cannot be created. ',
          })
          .exactOptional(),
        Fields: z
          .array(TaskTemplateFieldSchema)
          .meta({ description: 'Fields that are part of the template.' }),
        ClientToken: z
          .string()
          .max(500)
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instance/:InstanceId/integration-associations/:IntegrationAssociationId/use-cases',
    describeRoute({
      operationId: 'ListUseCases',
      description: 'Lists the use cases for the integration association. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListUseCasesResponseSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InternalServiceException',
          content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
        },
        '482': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        InstanceId: z.string().min(1).max(100),
        IntegrationAssociationId: z.string().min(1).max(200),
      }),
    ),
    validator(
      'query',
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
    '/instance/:InstanceId/integration-associations/:IntegrationAssociationId/use-cases',
    describeRoute({
      operationId: 'CreateUseCase',
      description: 'Creates a use case for an integration association.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateUseCaseResponseSchema) } },
        },
        '480': {
          description: 'DuplicateResourceException',
          content: { 'application/json': { schema: resolver(DuplicateResourceExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InternalServiceException',
          content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
        },
        '483': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        InstanceId: z.string().min(1).max(100),
        IntegrationAssociationId: z.string().min(1).max(200),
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
        UseCaseType: z
          .enum(['RULES_EVALUATION', 'CONNECT_CAMPAIGNS'])
          .meta({
            description:
              'The type of use case to associate to the integration association. Each integration association can have only one of each use case type.',
          }),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instance/:InstanceId',
    describeRoute({
      operationId: 'DescribeInstance',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Returns the current state of the specified instance identifier. It tracks the instance while it is being created and returns an error status, if applicable. </p> <p>If an instance is not created successfully, the instance status reason field returns details relevant to the reason. The instance in a failed state is returned only for 24 hours after the CreateInstance API was invoked.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DescribeInstanceResponseSchema) } },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InternalServiceException',
          content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ InstanceId: z.string().min(1).max(100) })),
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
    '/instance/:InstanceId',
    describeRoute({
      operationId: 'DeleteInstance',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Deletes the Amazon Connect instance.</p> <p>Amazon Connect enforces a limit on the total number of instances that you can create or delete in 30 days. If you exceed this limit, you will get an error message indicating there has been an excessive number of attempts at creating or deleting instances. You must wait 30 days before you can restart creating and deleting instances in your account.</p>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InternalServiceException',
          content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
        },
        '482': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ InstanceId: z.string().min(1).max(100) })),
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
    '/instance/:InstanceId/integration-associations/:IntegrationAssociationId',
    describeRoute({
      operationId: 'DeleteIntegrationAssociation',
      description:
        'Deletes an Amazon Web Services resource association from an Amazon Connect instance. The association must not have any use cases associated with it.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InternalServiceException',
          content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
        },
        '482': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        InstanceId: z.string().min(1).max(100),
        IntegrationAssociationId: z.string().min(1).max(200),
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
    '/instance/:InstanceId/task/template/:TaskTemplateId',
    describeRoute({
      operationId: 'GetTaskTemplate',
      description:
        'Gets details about a specific task template in the specified Amazon Connect instance.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetTaskTemplateResponseSchema) } },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'InternalServiceException',
          content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        InstanceId: z.string().min(1).max(100),
        TaskTemplateId: z.string().min(1).max(500),
      }),
    ),
    validator('query', z.object({ snapshotVersion: z.string().exactOptional() })),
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
    '/instance/:InstanceId/task/template/:TaskTemplateId',
    describeRoute({
      operationId: 'UpdateTaskTemplate',
      description:
        'Updates details about a specific task template in the specified Amazon Connect instance. This operation does not support partial updates. Instead it does a full update of template content.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateTaskTemplateResponseSchema) } },
        },
        '480': {
          description: 'PropertyValidationException',
          content: { 'application/json': { schema: resolver(PropertyValidationExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) },
          },
        },
        '485': {
          description: 'InternalServiceException',
          content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        TaskTemplateId: z.string().min(1).max(500),
        InstanceId: z.string().min(1).max(100),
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
          .min(1)
          .max(100)
          .meta({ description: 'The name of the task template.' })
          .exactOptional(),
        Description: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'The description of the task template.' })
          .exactOptional(),
        ContactFlowId: z
          .string()
          .max(500)
          .meta({
            description:
              'The identifier of the flow that runs by default when a task is created by referencing this template.',
          })
          .exactOptional(),
        Constraints: z
          .object({
            RequiredFields: z
              .intersection(
                RequiredTaskTemplateFieldsSchema,
                z
                  .any()
                  .meta({
                    description: 'Lists the fields that are required to be filled by agents.',
                  }),
              )
              .exactOptional(),
            ReadOnlyFields: z
              .intersection(
                ReadOnlyTaskTemplateFieldsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Lists the fields that are read-only to agents, and cannot be edited.',
                  }),
              )
              .exactOptional(),
            InvisibleFields: z
              .intersection(
                InvisibleTaskTemplateFieldsSchema,
                z.any().meta({ description: 'Lists the fields that are invisible to agents.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes constraints that apply to the template fields.' })
          .exactOptional(),
        Defaults: z
          .object({
            DefaultFieldValues: z
              .intersection(
                TaskTemplateDefaultFieldValueListSchema,
                z.any().meta({ description: 'Default value for the field.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes default values for fields on a template.' })
          .exactOptional(),
        Status: z
          .enum(['ACTIVE', 'INACTIVE'])
          .meta({
            description:
              'Marks a template as <code>ACTIVE</code> or <code>INACTIVE</code> for a task to refer to it. Tasks can only be created from <code>ACTIVE</code> templates. If a template is marked as <code>INACTIVE</code>, then a task that refers to this template cannot be created.',
          })
          .exactOptional(),
        Fields: z
          .array(TaskTemplateFieldSchema)
          .meta({ description: 'Fields that are part of the template.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instance/:InstanceId/task/template/:TaskTemplateId',
    describeRoute({
      operationId: 'DeleteTaskTemplate',
      description: 'Deletes the task template.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteTaskTemplateResponseSchema) } },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'InternalServiceException',
          content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        InstanceId: z.string().min(1).max(100),
        TaskTemplateId: z.string().min(1).max(500),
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
    '/instance/:InstanceId/integration-associations/:IntegrationAssociationId/use-cases/:UseCaseId',
    describeRoute({
      operationId: 'DeleteUseCase',
      description: 'Deletes a use case from an integration association.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InternalServiceException',
          content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
        },
        '482': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        InstanceId: z.string().min(1).max(100),
        IntegrationAssociationId: z.string().min(1).max(200),
        UseCaseId: z.string().min(1).max(200),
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
    '/instance/:InstanceId/attribute/:AttributeType',
    describeRoute({
      operationId: 'DescribeInstanceAttribute',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Describes the specified instance attribute.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeInstanceAttributeResponseSchema) },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InternalServiceException',
          content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
        },
        '482': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '483': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        InstanceId: z.string().min(1).max(100),
        AttributeType: z.enum([
          'INBOUND_CALLS',
          'OUTBOUND_CALLS',
          'CONTACTFLOW_LOGS',
          'CONTACT_LENS',
          'AUTO_RESOLVE_BEST_VOICES',
          'USE_CUSTOM_TTS_VOICES',
          'EARLY_MEDIA',
          'MULTI_PARTY_CONFERENCE',
          'HIGH_VOLUME_OUTBOUND',
          'ENHANCED_CONTACT_MONITORING',
        ]),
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
    '/instance/:InstanceId/attribute/:AttributeType',
    describeRoute({
      operationId: 'UpdateInstanceAttribute',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Updates the value for the specified attribute type.</p>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InternalServiceException',
          content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
        },
        '482': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '483': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        InstanceId: z.string().min(1).max(100),
        AttributeType: z.enum([
          'INBOUND_CALLS',
          'OUTBOUND_CALLS',
          'CONTACTFLOW_LOGS',
          'CONTACT_LENS',
          'AUTO_RESOLVE_BEST_VOICES',
          'USE_CUSTOM_TTS_VOICES',
          'EARLY_MEDIA',
          'MULTI_PARTY_CONFERENCE',
          'HIGH_VOLUME_OUTBOUND',
          'ENHANCED_CONTACT_MONITORING',
        ]),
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
        Value: z
          .string()
          .min(1)
          .max(100)
          .meta({ description: 'The value for the attribute. Maximum character limit is 100. ' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instance/:InstanceId/storage-config/:AssociationId#resourceType',
    describeRoute({
      operationId: 'DescribeInstanceStorageConfig',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Retrieves the current storage configurations for the specified resource type, association ID, and instance ID.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeInstanceStorageConfigResponseSchema) },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InternalServiceException',
          content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
        },
        '482': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '483': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        InstanceId: z.string().min(1).max(100),
        AssociationId: z.string().min(1).max(100),
      }),
    ),
    validator(
      'query',
      z.object({
        resourceType: z.enum([
          'CHAT_TRANSCRIPTS',
          'CALL_RECORDINGS',
          'SCHEDULED_REPORTS',
          'MEDIA_STREAMS',
          'CONTACT_TRACE_RECORDS',
          'AGENT_EVENTS',
          'REAL_TIME_CONTACT_ANALYSIS_SEGMENTS',
          'ATTACHMENTS',
          'CONTACT_EVALUATIONS',
        ]),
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
    '/instance/:InstanceId/storage-config/:AssociationId#resourceType',
    describeRoute({
      operationId: 'UpdateInstanceStorageConfig',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Updates an existing configuration for a resource type. This API is idempotent.</p>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InternalServiceException',
          content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
        },
        '482': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '483': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        InstanceId: z.string().min(1).max(100),
        AssociationId: z.string().min(1).max(100),
      }),
    ),
    validator(
      'query',
      z.object({
        resourceType: z.enum([
          'CHAT_TRANSCRIPTS',
          'CALL_RECORDINGS',
          'SCHEDULED_REPORTS',
          'MEDIA_STREAMS',
          'CONTACT_TRACE_RECORDS',
          'AGENT_EVENTS',
          'REAL_TIME_CONTACT_ANALYSIS_SEGMENTS',
          'ATTACHMENTS',
          'CONTACT_EVALUATIONS',
        ]),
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
        StorageConfig: z
          .object({
            AssociationId: z
              .intersection(
                AssociationIdSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The existing association identifier that uniquely identifies the resource type and storage config for the given instance ID.',
                  }),
              )
              .exactOptional(),
            StorageType: z
              .intersection(
                StorageTypeSchema,
                z.any().meta({ description: 'A valid storage type.' }),
              )
              .exactOptional(),
            S3Config: z
              .intersection(
                S3ConfigSchema,
                z.any().meta({ description: 'The S3 bucket configuration.' }),
              )
              .exactOptional(),
            KinesisVideoStreamConfig: z
              .intersection(
                KinesisVideoStreamConfigSchema,
                z.any().meta({ description: 'The configuration of the Kinesis video stream.' }),
              )
              .exactOptional(),
            KinesisStreamConfig: z
              .intersection(
                KinesisStreamConfigSchema,
                z.any().meta({ description: 'The configuration of the Kinesis data stream.' }),
              )
              .exactOptional(),
            KinesisFirehoseConfig: z
              .intersection(
                KinesisFirehoseConfigSchema,
                z
                  .any()
                  .meta({
                    description: 'The configuration of the Kinesis Firehose delivery stream.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The storage configuration for the instance.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instance/:InstanceId/storage-config/:AssociationId#resourceType',
    describeRoute({
      operationId: 'DisassociateInstanceStorageConfig',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Removes the storage type configurations for the specified resource type and association ID.</p>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InternalServiceException',
          content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
        },
        '482': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '483': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        InstanceId: z.string().min(1).max(100),
        AssociationId: z.string().min(1).max(100),
      }),
    ),
    validator(
      'query',
      z.object({
        resourceType: z.enum([
          'CHAT_TRANSCRIPTS',
          'CALL_RECORDINGS',
          'SCHEDULED_REPORTS',
          'MEDIA_STREAMS',
          'CONTACT_TRACE_RECORDS',
          'AGENT_EVENTS',
          'REAL_TIME_CONTACT_ANALYSIS_SEGMENTS',
          'ATTACHMENTS',
          'CONTACT_EVALUATIONS',
        ]),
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
    '/instance/:InstanceId/approved-origin#origin',
    describeRoute({
      operationId: 'DisassociateApprovedOrigin',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Revokes access to integrated applications from Amazon Connect.</p>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InternalServiceException',
          content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
        },
        '482': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '483': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ InstanceId: z.string().min(1).max(100) })),
    validator('query', z.object({ origin: z.string().max(267) })),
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
    '/instance/:InstanceId/lambda-function#functionArn',
    describeRoute({
      operationId: 'DisassociateLambdaFunction',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Remove the Lambda function from the dropdown options available in the relevant flow blocks.</p>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InternalServiceException',
          content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
        },
        '482': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '483': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ InstanceId: z.string().min(1).max(100) })),
    validator('query', z.object({ functionArn: z.string().min(1).max(140) })),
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
    '/instance/:InstanceId/lex-bot#botName&lexRegion',
    describeRoute({
      operationId: 'DisassociateLexBot',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Revokes authorization from the specified instance to access the specified Amazon Lex bot.</p>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InternalServiceException',
          content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
        },
        '482': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '483': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ InstanceId: z.string().min(1).max(100) })),
    validator('query', z.object({ botName: z.string().max(50), lexRegion: z.string().max(60) })),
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
    '/instance/:InstanceId/security-key/:AssociationId',
    describeRoute({
      operationId: 'DisassociateSecurityKey',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Deletes the specified security key.</p>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InternalServiceException',
          content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
        },
        '482': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '483': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        InstanceId: z.string().min(1).max(100),
        AssociationId: z.string().min(1).max(100),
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
    '/instance/:InstanceId/approved-origins',
    describeRoute({
      operationId: 'ListApprovedOrigins',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Returns a paginated list of all approved origins associated with the instance.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListApprovedOriginsResponseSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InternalServiceException',
          content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
        },
        '482': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '483': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ InstanceId: z.string().min(1).max(100) })),
    validator(
      'query',
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(25),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
    '/instance/:InstanceId/bots#lexVersion',
    describeRoute({
      operationId: 'ListBots',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>For the specified version of Amazon Lex, returns a paginated list of all the Amazon Lex bots currently associated with the instance. Use this API to returns both Amazon Lex V1 and V2 bots.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListBotsResponseSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InternalServiceException',
          content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
        },
        '482': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ InstanceId: z.string().min(1).max(100) })),
    validator(
      'query',
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(25),
          )
          .exactOptional(),
        lexVersion: z.enum(['V1', 'V2']),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
    '/instance/:InstanceId/attributes',
    describeRoute({
      operationId: 'ListInstanceAttributes',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Returns a paginated list of all attribute types for the given instance.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(ListInstanceAttributesResponseSchema) },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InternalServiceException',
          content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
        },
        '482': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '483': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ InstanceId: z.string().min(1).max(100) })),
    validator(
      'query',
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(7),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
    '/instance/:InstanceId/storage-configs#resourceType',
    describeRoute({
      operationId: 'ListInstanceStorageConfigs',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Returns a paginated list of storage configs for the identified instance and resource type.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(ListInstanceStorageConfigsResponseSchema) },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InternalServiceException',
          content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
        },
        '482': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '483': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ InstanceId: z.string().min(1).max(100) })),
    validator(
      'query',
      z.object({
        resourceType: z.enum([
          'CHAT_TRANSCRIPTS',
          'CALL_RECORDINGS',
          'SCHEDULED_REPORTS',
          'MEDIA_STREAMS',
          'CONTACT_TRACE_RECORDS',
          'AGENT_EVENTS',
          'REAL_TIME_CONTACT_ANALYSIS_SEGMENTS',
          'ATTACHMENTS',
          'CONTACT_EVALUATIONS',
        ]),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
    '/instance/:InstanceId/lambda-functions',
    describeRoute({
      operationId: 'ListLambdaFunctions',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Returns a paginated list of all Lambda functions that display in the dropdown options in the relevant flow blocks.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListLambdaFunctionsResponseSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InternalServiceException',
          content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
        },
        '482': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '483': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ InstanceId: z.string().min(1).max(100) })),
    validator(
      'query',
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(25),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
    '/instance/:InstanceId/lex-bots',
    describeRoute({
      operationId: 'ListLexBots',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Returns a paginated list of all the Amazon Lex V1 bots currently associated with the instance. To return both Amazon Lex V1 and V2 bots, use the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_ListBots.html">ListBots</a> API. </p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListLexBotsResponseSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InternalServiceException',
          content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
        },
        '482': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '483': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ InstanceId: z.string().min(1).max(100) })),
    validator(
      'query',
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(25),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
    '/instance/:InstanceId/security-keys',
    describeRoute({
      operationId: 'ListSecurityKeys',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Returns a paginated list of all security keys associated with the instance.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListSecurityKeysResponseSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InternalServiceException',
          content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
        },
        '482': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '483': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ InstanceId: z.string().min(1).max(100) })),
    validator(
      'query',
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(2),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
    '/instance/:InstanceId/replicate',
    describeRoute({
      operationId: 'ReplicateInstance',
      description:
        '<p>Replicates an Amazon Connect instance in the specified Amazon Web Services Region.</p> <p>For more information about replicating an Amazon Connect instance, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/create-replica-connect-instance.html">Create a replica of your existing Amazon Connect instance</a> in the <i>Amazon Connect Administrator Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ReplicateInstanceResponseSchema) } },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '485': {
          description: 'InternalServiceException',
          content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
        },
        '486': {
          description: 'ResourceNotReadyException',
          content: { 'application/json': { schema: resolver(ResourceNotReadyExceptionSchema) } },
        },
        '487': {
          description: 'ResourceConflictException',
          content: { 'application/json': { schema: resolver(ResourceConflictExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        InstanceId: z
          .string()
          .regex(
            /^(arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z]+-[0-9]{1}:[0-9]{1,20}:instance\/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
          )
          .min(1)
          .max(250),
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
        ReplicaRegion: z
          .string()
          .regex(/[a-z]{2}(-[a-z]+){1,2}(-[0-9])?/)
          .min(8)
          .max(31)
          .meta({
            description:
              'The Amazon Web Services Region where to replicate the Amazon Connect instance.',
          }),
        ClientToken: z
          .string()
          .max(500)
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          })
          .exactOptional(),
        ReplicaAlias: z
          .string()
          .regex(/^(?!d-)([\da-zA-Z]+)([-]*[\da-zA-Z])*$/)
          .min(1)
          .max(45)
          .meta({
            description:
              'The alias for the replicated instance. The <code>ReplicaAlias</code> must be unique.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
