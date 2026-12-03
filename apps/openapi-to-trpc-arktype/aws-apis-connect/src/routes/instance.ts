import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AliasArnSchema,
  AssociateInstanceStorageConfigResponseSchema,
  AssociateSecurityKeyResponseSchema,
  AssociationIdSchema,
  BotNameSchema,
  CreateInstanceResponseSchema,
  CreateIntegrationAssociationResponseSchema,
  CreateTaskTemplateResponseSchema,
  CreateUseCaseResponseSchema,
  DeleteTaskTemplateResponseSchema,
  DescribeInstanceAttributeResponseSchema,
  DescribeInstanceResponseSchema,
  DescribeInstanceStorageConfigResponseSchema,
  GetTaskTemplateResponseSchema,
  InvisibleTaskTemplateFieldsSchema,
  KinesisFirehoseConfigSchema,
  KinesisStreamConfigSchema,
  KinesisVideoStreamConfigSchema,
  LexRegionSchema,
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
  ReadOnlyTaskTemplateFieldsSchema,
  ReplicateInstanceResponseSchema,
  RequiredTaskTemplateFieldsSchema,
  S3ConfigSchema,
  StorageTypeSchema,
  TagValueSchema,
  TaskTemplateDefaultFieldValueListSchema,
  TaskTemplateFieldSchema,
  UpdateTaskTemplateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const instanceRouter = t.router({
  putInstanceInstanceIdApprovedOrigin: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        Origin: type('string')
          .narrow((data, ctx) => [...data].length <= 267 || ctx.mustBe('at most 267 characters'))
          .describe('The domain to add to your allow list.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceInstanceIdBot: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'LexBot?': type({
          'Name?': type(BotNameSchema).and(
            type('unknown').describe('The name of the Amazon Lex bot.'),
          ),
          'LexRegion?': type(LexRegionSchema).and(
            type('unknown').describe(
              'The Amazon Web Services Region where the Amazon Lex bot was created.',
            ),
          ),
        }).describe('Configuration information of an Amazon Lex bot.'),
        'LexV2Bot?': type({
          'AliasArn?': type(AliasArnSchema).and(
            type('unknown').describe('The Amazon Resource Name (ARN) of the Amazon Lex V2 bot.'),
          ),
        }).describe('Configuration information of an Amazon Lex V2 bot.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstanceInstanceIdBot: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'LexBot?': type({
          'Name?': type(BotNameSchema).and(
            type('unknown').describe('The name of the Amazon Lex bot.'),
          ),
          'LexRegion?': type(LexRegionSchema).and(
            type('unknown').describe(
              'The Amazon Web Services Region where the Amazon Lex bot was created.',
            ),
          ),
        }).describe('Configuration information of an Amazon Lex bot.'),
        'LexV2Bot?': type({
          'AliasArn?': type(AliasArnSchema).and(
            type('unknown').describe('The Amazon Resource Name (ARN) of the Amazon Lex V2 bot.'),
          ),
        }).describe('Configuration information of an Amazon Lex V2 bot.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceInstanceIdStorageConfig: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        ResourceType: type(
          "'CHAT_TRANSCRIPTS' | 'CALL_RECORDINGS' | 'SCHEDULED_REPORTS' | 'MEDIA_STREAMS' | 'CONTACT_TRACE_RECORDS' | 'AGENT_EVENTS' | 'REAL_TIME_CONTACT_ANALYSIS_SEGMENTS' | 'ATTACHMENTS' | 'CONTACT_EVALUATIONS'",
        ).describe('A valid resource type.'),
        StorageConfig: type({
          'AssociationId?': type(AssociationIdSchema).and(
            type('unknown').describe(
              'The existing association identifier that uniquely identifies the resource type and storage config for the given instance ID.',
            ),
          ),
          'StorageType?': type(StorageTypeSchema).and(
            type('unknown').describe('A valid storage type.'),
          ),
          'S3Config?': type(S3ConfigSchema).and(
            type('unknown').describe('The S3 bucket configuration.'),
          ),
          'KinesisVideoStreamConfig?': type(KinesisVideoStreamConfigSchema).and(
            type('unknown').describe('The configuration of the Kinesis video stream.'),
          ),
          'KinesisStreamConfig?': type(KinesisStreamConfigSchema).and(
            type('unknown').describe('The configuration of the Kinesis data stream.'),
          ),
          'KinesisFirehoseConfig?': type(KinesisFirehoseConfigSchema).and(
            type('unknown').describe('The configuration of the Kinesis Firehose delivery stream.'),
          ),
        }).describe('The storage configuration for the instance.'),
      }),
    )
    .output(AssociateInstanceStorageConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceInstanceIdLambdaFunction: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        FunctionArn: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
          .describe(
            'The Amazon Resource Name (ARN) for the Lambda function being associated. Maximum number of characters allowed is 140.',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceInstanceIdLexBot: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        LexBot: type({
          'Name?': type(BotNameSchema).and(
            type('unknown').describe('The name of the Amazon Lex bot.'),
          ),
          'LexRegion?': type(LexRegionSchema).and(
            type('unknown').describe(
              'The Amazon Web Services Region where the Amazon Lex bot was created.',
            ),
          ),
        }).describe('Configuration information of an Amazon Lex bot.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceInstanceIdSecurityKey: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        Key: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('A valid security key in PEM format.'),
      }),
    )
    .output(AssociateSecurityKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstance: t.procedure
    .input(
      type({
        'nextToken?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 10',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListInstancesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstance: t.procedure
    .input(
      type({
        'ClientToken?': type('string')
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe('The idempotency token.'),
        IdentityManagementType: type("'SAML' | 'CONNECT_MANAGED' | 'EXISTING_DIRECTORY'").describe(
          'The type of identity management for your Amazon Connect users.',
        ),
        'InstanceAlias?': type('string')
          .and(/^(?!d-)([\da-zA-Z]+)([-]*[\da-zA-Z])*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 45 || ctx.mustBe('at most 45 characters'))
          .describe('The name for your instance.'),
        'DirectoryId?': type('string')
          .and(/^d-[0-9a-f]{10}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))
          .describe('The identifier for the directory.'),
        InboundCallsEnabled: type('boolean').describe(
          'Your contact center handles incoming contacts.',
        ),
        OutboundCallsEnabled: type('boolean').describe(
          'Your contact center allows outbound calls.',
        ),
      }),
    )
    .output(CreateInstanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstanceInstanceIdIntegrationAssociations: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'integrationType?':
          "'EVENT' | 'VOICE_ID' | 'PINPOINT_APP' | 'WISDOM_ASSISTANT' | 'WISDOM_KNOWLEDGE_BASE' | 'CASES_DOMAIN'",
        'nextToken?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 100',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListIntegrationAssociationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceInstanceIdIntegrationAssociations: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        IntegrationType: type(
          "'EVENT' | 'VOICE_ID' | 'PINPOINT_APP' | 'WISDOM_ASSISTANT' | 'WISDOM_KNOWLEDGE_BASE' | 'CASES_DOMAIN'",
        ).describe('The type of information to be ingested.'),
        IntegrationArn: type('string').describe(
          '<p>The Amazon Resource Name (ARN) of the integration.</p> <note> <p>When integrating with Amazon Pinpoint, the Amazon Connect and Amazon Pinpoint instances must be in the same account.</p> </note>',
        ),
        'SourceApplicationUrl?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
          .describe(
            'The URL for the external application. This field is only required for the EVENT integration type.',
          ),
        'SourceApplicationName?': type('string')
          .and(/^[a-zA-Z0-9_ -]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(
            'The name of the external application. This field is only required for the EVENT integration type.',
          ),
        'SourceType?': type("'SALESFORCE' | 'ZENDESK'").describe(
          'The type of the data source. This field is only required for the EVENT integration type.',
        ),
        'Tags?': type({ '[string]': TagValueSchema }).describe(
          'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        ),
      }),
    )
    .output(CreateIntegrationAssociationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstanceInstanceIdTaskTemplate: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'nextToken?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 100',
        'status?': "'ACTIVE' | 'INACTIVE'",
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListTaskTemplatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceInstanceIdTaskTemplate: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The name of the task template.'),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The description of the task template.'),
        'ContactFlowId?': type('string')
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe(
            'The identifier of the flow that runs by default when a task is created by referencing this template.',
          ),
        'Constraints?': type({
          'RequiredFields?': type(RequiredTaskTemplateFieldsSchema).and(
            type('unknown').describe('Lists the fields that are required to be filled by agents.'),
          ),
          'ReadOnlyFields?': type(ReadOnlyTaskTemplateFieldsSchema).and(
            type('unknown').describe(
              'Lists the fields that are read-only to agents, and cannot be edited.',
            ),
          ),
          'InvisibleFields?': type(InvisibleTaskTemplateFieldsSchema).and(
            type('unknown').describe('Lists the fields that are invisible to agents.'),
          ),
        }).describe('Describes constraints that apply to the template fields.'),
        'Defaults?': type({
          'DefaultFieldValues?': type(TaskTemplateDefaultFieldValueListSchema).and(
            type('unknown').describe('Default value for the field.'),
          ),
        }).describe('Describes default values for fields on a template.'),
        'Status?': type("'ACTIVE' | 'INACTIVE'").describe(
          'Marks a template as <code>ACTIVE</code> or <code>INACTIVE</code> for a task to refer to it. Tasks can only be created from <code>ACTIVE</code> templates. If a template is marked as <code>INACTIVE</code>, then a task that refers to this template cannot be created. ',
        ),
        Fields: type(TaskTemplateFieldSchema)
          .array()
          .describe('Fields that are part of the template.'),
        'ClientToken?': type('string')
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe(
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          ),
      }),
    )
    .output(CreateTaskTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdUseCases: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        IntegrationAssociationId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
        'nextToken?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 100',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListUseCasesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdUseCases: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        IntegrationAssociationId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
        UseCaseType: type("'RULES_EVALUATION' | 'CONNECT_CAMPAIGNS'").describe(
          'The type of use case to associate to the integration association. Each integration association can have only one of each use case type.',
        ),
        'Tags?': type({ '[string]': TagValueSchema }).describe(
          'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        ),
      }),
    )
    .output(CreateUseCaseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstanceInstanceId: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      }),
    )
    .output(DescribeInstanceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstanceInstanceId: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstanceInstanceIdIntegrationAssociationsIntegrationAssociationId: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        IntegrationAssociationId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstanceInstanceIdTaskTemplateTaskTemplateId: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        TaskTemplateId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
        'snapshotVersion?': 'string',
      }),
    )
    .output(GetTaskTemplateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstanceInstanceIdTaskTemplateTaskTemplateId: t.procedure
    .input(
      type({
        TaskTemplateId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The name of the task template.'),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The description of the task template.'),
        'ContactFlowId?': type('string')
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe(
            'The identifier of the flow that runs by default when a task is created by referencing this template.',
          ),
        'Constraints?': type({
          'RequiredFields?': type(RequiredTaskTemplateFieldsSchema).and(
            type('unknown').describe('Lists the fields that are required to be filled by agents.'),
          ),
          'ReadOnlyFields?': type(ReadOnlyTaskTemplateFieldsSchema).and(
            type('unknown').describe(
              'Lists the fields that are read-only to agents, and cannot be edited.',
            ),
          ),
          'InvisibleFields?': type(InvisibleTaskTemplateFieldsSchema).and(
            type('unknown').describe('Lists the fields that are invisible to agents.'),
          ),
        }).describe('Describes constraints that apply to the template fields.'),
        'Defaults?': type({
          'DefaultFieldValues?': type(TaskTemplateDefaultFieldValueListSchema).and(
            type('unknown').describe('Default value for the field.'),
          ),
        }).describe('Describes default values for fields on a template.'),
        'Status?': type("'ACTIVE' | 'INACTIVE'").describe(
          'Marks a template as <code>ACTIVE</code> or <code>INACTIVE</code> for a task to refer to it. Tasks can only be created from <code>ACTIVE</code> templates. If a template is marked as <code>INACTIVE</code>, then a task that refers to this template cannot be created.',
        ),
        'Fields?': type(TaskTemplateFieldSchema)
          .array()
          .describe('Fields that are part of the template.'),
      }),
    )
    .output(UpdateTaskTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstanceInstanceIdTaskTemplateTaskTemplateId: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        TaskTemplateId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
      }),
    )
    .output(DeleteTaskTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdUseCasesUseCaseId:
    t.procedure
      .input(
        type({
          InstanceId: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
          IntegrationAssociationId: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
          UseCaseId: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getInstanceInstanceIdAttributeAttributeType: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        AttributeType:
          "'INBOUND_CALLS' | 'OUTBOUND_CALLS' | 'CONTACTFLOW_LOGS' | 'CONTACT_LENS' | 'AUTO_RESOLVE_BEST_VOICES' | 'USE_CUSTOM_TTS_VOICES' | 'EARLY_MEDIA' | 'MULTI_PARTY_CONFERENCE' | 'HIGH_VOLUME_OUTBOUND' | 'ENHANCED_CONTACT_MONITORING'",
      }),
    )
    .output(DescribeInstanceAttributeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstanceInstanceIdAttributeAttributeType: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        AttributeType:
          "'INBOUND_CALLS' | 'OUTBOUND_CALLS' | 'CONTACTFLOW_LOGS' | 'CONTACT_LENS' | 'AUTO_RESOLVE_BEST_VOICES' | 'USE_CUSTOM_TTS_VOICES' | 'EARLY_MEDIA' | 'MULTI_PARTY_CONFERENCE' | 'HIGH_VOLUME_OUTBOUND' | 'ENHANCED_CONTACT_MONITORING'",
        Value: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The value for the attribute. Maximum character limit is 100. '),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstanceInstanceIdStorageConfigAssociationIdResourceType: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        AssociationId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        resourceType:
          "'CHAT_TRANSCRIPTS' | 'CALL_RECORDINGS' | 'SCHEDULED_REPORTS' | 'MEDIA_STREAMS' | 'CONTACT_TRACE_RECORDS' | 'AGENT_EVENTS' | 'REAL_TIME_CONTACT_ANALYSIS_SEGMENTS' | 'ATTACHMENTS' | 'CONTACT_EVALUATIONS'",
      }),
    )
    .output(DescribeInstanceStorageConfigResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstanceInstanceIdStorageConfigAssociationIdResourceType: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        AssociationId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        resourceType:
          "'CHAT_TRANSCRIPTS' | 'CALL_RECORDINGS' | 'SCHEDULED_REPORTS' | 'MEDIA_STREAMS' | 'CONTACT_TRACE_RECORDS' | 'AGENT_EVENTS' | 'REAL_TIME_CONTACT_ANALYSIS_SEGMENTS' | 'ATTACHMENTS' | 'CONTACT_EVALUATIONS'",
        StorageConfig: type({
          'AssociationId?': type(AssociationIdSchema).and(
            type('unknown').describe(
              'The existing association identifier that uniquely identifies the resource type and storage config for the given instance ID.',
            ),
          ),
          'StorageType?': type(StorageTypeSchema).and(
            type('unknown').describe('A valid storage type.'),
          ),
          'S3Config?': type(S3ConfigSchema).and(
            type('unknown').describe('The S3 bucket configuration.'),
          ),
          'KinesisVideoStreamConfig?': type(KinesisVideoStreamConfigSchema).and(
            type('unknown').describe('The configuration of the Kinesis video stream.'),
          ),
          'KinesisStreamConfig?': type(KinesisStreamConfigSchema).and(
            type('unknown').describe('The configuration of the Kinesis data stream.'),
          ),
          'KinesisFirehoseConfig?': type(KinesisFirehoseConfigSchema).and(
            type('unknown').describe('The configuration of the Kinesis Firehose delivery stream.'),
          ),
        }).describe('The storage configuration for the instance.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstanceInstanceIdStorageConfigAssociationIdResourceType: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        AssociationId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        resourceType:
          "'CHAT_TRANSCRIPTS' | 'CALL_RECORDINGS' | 'SCHEDULED_REPORTS' | 'MEDIA_STREAMS' | 'CONTACT_TRACE_RECORDS' | 'AGENT_EVENTS' | 'REAL_TIME_CONTACT_ANALYSIS_SEGMENTS' | 'ATTACHMENTS' | 'CONTACT_EVALUATIONS'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstanceInstanceIdApprovedOriginOrigin: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        origin: type('string').narrow(
          (data, ctx) => [...data].length <= 267 || ctx.mustBe('at most 267 characters'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstanceInstanceIdLambdaFunctionFunctionArn: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        functionArn: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstanceInstanceIdLexBotBotNameLexRegion: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        botName: type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
        lexRegion: type('string').narrow(
          (data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstanceInstanceIdSecurityKeyAssociationId: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        AssociationId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstanceInstanceIdApprovedOrigins: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'nextToken?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 25',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListApprovedOriginsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstanceInstanceIdBotsLexVersion: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'nextToken?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 25',
        lexVersion: "'V1' | 'V2'",
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListBotsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstanceInstanceIdAttributes: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'nextToken?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 7',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListInstanceAttributesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstanceInstanceIdStorageConfigsResourceType: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        resourceType:
          "'CHAT_TRANSCRIPTS' | 'CALL_RECORDINGS' | 'SCHEDULED_REPORTS' | 'MEDIA_STREAMS' | 'CONTACT_TRACE_RECORDS' | 'AGENT_EVENTS' | 'REAL_TIME_CONTACT_ANALYSIS_SEGMENTS' | 'ATTACHMENTS' | 'CONTACT_EVALUATIONS'",
        'nextToken?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 10',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListInstanceStorageConfigsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstanceInstanceIdLambdaFunctions: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'nextToken?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 25',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListLambdaFunctionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstanceInstanceIdLexBots: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'nextToken?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 25',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListLexBotsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstanceInstanceIdSecurityKeys: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'nextToken?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 2',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListSecurityKeysResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstanceInstanceIdReplicate: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .and(
            /^(arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z]+-[0-9]{1}:[0-9]{1,20}:instance\/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
          )
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
        ReplicaRegion: type('string')
          .and(/[a-z]{2}(-[a-z]+){1,2}(-[0-9])?/)
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
          .narrow((data, ctx) => [...data].length <= 31 || ctx.mustBe('at most 31 characters'))
          .describe(
            'The Amazon Web Services Region where to replicate the Amazon Connect instance.',
          ),
        'ClientToken?': type('string')
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe(
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          ),
        ReplicaAlias: type('string')
          .and(/^(?!d-)([\da-zA-Z]+)([-]*[\da-zA-Z])*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 45 || ctx.mustBe('at most 45 characters'))
          .describe(
            'The alias for the replicated instance. The <code>ReplicaAlias</code> must be unique.',
          ),
      }),
    )
    .output(ReplicateInstanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
