import { t, type UnwrapSchema } from 'elysia'
import {
  AliasArnSchema,
  AssociationIdSchema,
  BotNameSchema,
  InvisibleTaskTemplateFieldsSchema,
  KinesisFirehoseConfigSchema,
  KinesisStreamConfigSchema,
  KinesisVideoStreamConfigSchema,
  LexRegionSchema,
  ReadOnlyTaskTemplateFieldsSchema,
  RequiredTaskTemplateFieldsSchema,
  S3ConfigSchema,
  StorageTypeSchema,
  TagValueSchema,
  TaskTemplateDefaultFieldValueListSchema,
  TaskTemplateFieldSchema,
} from '../../components/schemas'

export const InstanceModel = {
  AssociateApprovedOriginParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
  }),
  AssociateApprovedOriginHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AssociateApprovedOriginBody: t.Object({
    Origin: t.String({ maxLength: 267, description: 'The domain to add to your allow list.' }),
  }),
  AssociateBotParams: t.Object({ InstanceId: t.String({ minLength: 1, maxLength: 100 }) }),
  AssociateBotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AssociateBotBody: t.Object({
    LexBot: t.Optional(
      t.Object(
        {
          Name: t.Optional(t.Intersect([BotNameSchema, t.Unknown()])),
          LexRegion: t.Optional(t.Intersect([LexRegionSchema, t.Unknown()])),
        },
        { description: 'Configuration information of an Amazon Lex bot.' },
      ),
    ),
    LexV2Bot: t.Optional(
      t.Object(
        { AliasArn: t.Optional(t.Intersect([AliasArnSchema, t.Unknown()])) },
        { description: 'Configuration information of an Amazon Lex V2 bot.' },
      ),
    ),
  }),
  DisassociateBotParams: t.Object({ InstanceId: t.String({ minLength: 1, maxLength: 100 }) }),
  DisassociateBotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DisassociateBotBody: t.Object({
    LexBot: t.Optional(
      t.Object(
        {
          Name: t.Optional(t.Intersect([BotNameSchema, t.Unknown()])),
          LexRegion: t.Optional(t.Intersect([LexRegionSchema, t.Unknown()])),
        },
        { description: 'Configuration information of an Amazon Lex bot.' },
      ),
    ),
    LexV2Bot: t.Optional(
      t.Object(
        { AliasArn: t.Optional(t.Intersect([AliasArnSchema, t.Unknown()])) },
        { description: 'Configuration information of an Amazon Lex V2 bot.' },
      ),
    ),
  }),
  AssociateInstanceStorageConfigParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
  }),
  AssociateInstanceStorageConfigHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AssociateInstanceStorageConfigBody: t.Object({
    ResourceType: t.UnionEnum(
      [
        'CHAT_TRANSCRIPTS',
        'CALL_RECORDINGS',
        'SCHEDULED_REPORTS',
        'MEDIA_STREAMS',
        'CONTACT_TRACE_RECORDS',
        'AGENT_EVENTS',
        'REAL_TIME_CONTACT_ANALYSIS_SEGMENTS',
        'ATTACHMENTS',
        'CONTACT_EVALUATIONS',
      ],
      { description: 'A valid resource type.', default: undefined },
    ),
    StorageConfig: t.Object(
      {
        AssociationId: t.Optional(t.Intersect([AssociationIdSchema, t.Unknown()])),
        StorageType: t.Optional(t.Intersect([StorageTypeSchema, t.Unknown()])),
        S3Config: t.Optional(t.Intersect([S3ConfigSchema, t.Unknown()])),
        KinesisVideoStreamConfig: t.Optional(
          t.Intersect([KinesisVideoStreamConfigSchema, t.Unknown()]),
        ),
        KinesisStreamConfig: t.Optional(t.Intersect([KinesisStreamConfigSchema, t.Unknown()])),
        KinesisFirehoseConfig: t.Optional(t.Intersect([KinesisFirehoseConfigSchema, t.Unknown()])),
      },
      { description: 'The storage configuration for the instance.' },
    ),
  }),
  AssociateLambdaFunctionParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
  }),
  AssociateLambdaFunctionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AssociateLambdaFunctionBody: t.Object({
    FunctionArn: t.String({
      minLength: 1,
      maxLength: 140,
      description:
        'The Amazon Resource Name (ARN) for the Lambda function being associated. Maximum number of characters allowed is 140.',
    }),
  }),
  AssociateLexBotParams: t.Object({ InstanceId: t.String({ minLength: 1, maxLength: 100 }) }),
  AssociateLexBotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AssociateLexBotBody: t.Object({
    LexBot: t.Object(
      {
        Name: t.Optional(t.Intersect([BotNameSchema, t.Unknown()])),
        LexRegion: t.Optional(t.Intersect([LexRegionSchema, t.Unknown()])),
      },
      { description: 'Configuration information of an Amazon Lex bot.' },
    ),
  }),
  AssociateSecurityKeyParams: t.Object({ InstanceId: t.String({ minLength: 1, maxLength: 100 }) }),
  AssociateSecurityKeyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AssociateSecurityKeyBody: t.Object({
    Key: t.String({
      minLength: 1,
      maxLength: 1024,
      description: 'A valid security key in PEM format.',
    }),
  }),
  ListInstancesQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 10 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListInstancesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateInstanceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateInstanceBody: t.Object({
    ClientToken: t.Optional(t.String({ maxLength: 500, description: 'The idempotency token.' })),
    IdentityManagementType: t.UnionEnum(['SAML', 'CONNECT_MANAGED', 'EXISTING_DIRECTORY'], {
      description: 'The type of identity management for your Amazon Connect users.',
      default: undefined,
    }),
    InstanceAlias: t.Optional(
      t.String({
        pattern: '^(?!d-)([\\da-zA-Z]+)([-]*[\\da-zA-Z])*$',
        minLength: 1,
        maxLength: 45,
        description: 'The name for your instance.',
      }),
    ),
    DirectoryId: t.Optional(
      t.String({
        pattern: '^d-[0-9a-f]{10}$',
        minLength: 12,
        maxLength: 12,
        description: 'The identifier for the directory.',
      }),
    ),
    InboundCallsEnabled: t.Boolean({
      description: 'Your contact center handles incoming contacts.',
    }),
    OutboundCallsEnabled: t.Boolean({ description: 'Your contact center allows outbound calls.' }),
  }),
  ListIntegrationAssociationsParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
  }),
  ListIntegrationAssociationsQuery: t.Object({
    integrationType: t.Optional(
      t.UnionEnum(
        [
          'EVENT',
          'VOICE_ID',
          'PINPOINT_APP',
          'WISDOM_ASSISTANT',
          'WISDOM_KNOWLEDGE_BASE',
          'CASES_DOMAIN',
        ],
        { default: undefined },
      ),
    ),
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListIntegrationAssociationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateIntegrationAssociationParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
  }),
  CreateIntegrationAssociationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateIntegrationAssociationBody: t.Object({
    IntegrationType: t.UnionEnum(
      [
        'EVENT',
        'VOICE_ID',
        'PINPOINT_APP',
        'WISDOM_ASSISTANT',
        'WISDOM_KNOWLEDGE_BASE',
        'CASES_DOMAIN',
      ],
      { description: 'The type of information to be ingested.', default: undefined },
    ),
    IntegrationArn: t.String({
      description:
        '<p>The Amazon Resource Name (ARN) of the integration.</p> <note> <p>When integrating with Amazon Pinpoint, the Amazon Connect and Amazon Pinpoint instances must be in the same account.</p> </note>',
    }),
    SourceApplicationUrl: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 2000,
        description:
          'The URL for the external application. This field is only required for the EVENT integration type.',
      }),
    ),
    SourceApplicationName: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9_ -]+$',
        minLength: 1,
        maxLength: 100,
        description:
          'The name of the external application. This field is only required for the EVENT integration type.',
      }),
    ),
    SourceType: t.Optional(
      t.UnionEnum(['SALESFORCE', 'ZENDESK'], {
        description:
          'The type of the data source. This field is only required for the EVENT integration type.',
        default: undefined,
      }),
    ),
    Tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 50,
        description:
          'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
      }),
    ),
  }),
  ListTaskTemplatesParams: t.Object({ InstanceId: t.String({ minLength: 1, maxLength: 100 }) }),
  ListTaskTemplatesQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    status: t.Optional(t.UnionEnum(['ACTIVE', 'INACTIVE'], { default: undefined })),
    name: t.Optional(t.String({ minLength: 1, maxLength: 100 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListTaskTemplatesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateTaskTemplateParams: t.Object({ InstanceId: t.String({ minLength: 1, maxLength: 100 }) }),
  CreateTaskTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateTaskTemplateBody: t.Object({
    Name: t.String({ minLength: 1, maxLength: 100, description: 'The name of the task template.' }),
    Description: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 255,
        description: 'The description of the task template.',
      }),
    ),
    ContactFlowId: t.Optional(
      t.String({
        maxLength: 500,
        description:
          'The identifier of the flow that runs by default when a task is created by referencing this template.',
      }),
    ),
    Constraints: t.Optional(
      t.Object(
        {
          RequiredFields: t.Optional(t.Intersect([RequiredTaskTemplateFieldsSchema, t.Unknown()])),
          ReadOnlyFields: t.Optional(t.Intersect([ReadOnlyTaskTemplateFieldsSchema, t.Unknown()])),
          InvisibleFields: t.Optional(
            t.Intersect([InvisibleTaskTemplateFieldsSchema, t.Unknown()]),
          ),
        },
        { description: 'Describes constraints that apply to the template fields.' },
      ),
    ),
    Defaults: t.Optional(
      t.Object(
        {
          DefaultFieldValues: t.Optional(
            t.Intersect([TaskTemplateDefaultFieldValueListSchema, t.Unknown()]),
          ),
        },
        { description: 'Describes default values for fields on a template.' },
      ),
    ),
    Status: t.Optional(
      t.UnionEnum(['ACTIVE', 'INACTIVE'], {
        description:
          'Marks a template as <code>ACTIVE</code> or <code>INACTIVE</code> for a task to refer to it. Tasks can only be created from <code>ACTIVE</code> templates. If a template is marked as <code>INACTIVE</code>, then a task that refers to this template cannot be created. ',
        default: undefined,
      }),
    ),
    Fields: t.Array(TaskTemplateFieldSchema, {
      description: 'Fields that are part of the template.',
    }),
    ClientToken: t.Optional(
      t.String({
        maxLength: 500,
        description:
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
      }),
    ),
  }),
  ListUseCasesParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
    IntegrationAssociationId: t.String({ minLength: 1, maxLength: 200 }),
  }),
  ListUseCasesQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListUseCasesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateUseCaseParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
    IntegrationAssociationId: t.String({ minLength: 1, maxLength: 200 }),
  }),
  CreateUseCaseHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateUseCaseBody: t.Object({
    UseCaseType: t.UnionEnum(['RULES_EVALUATION', 'CONNECT_CAMPAIGNS'], {
      description:
        'The type of use case to associate to the integration association. Each integration association can have only one of each use case type.',
      default: undefined,
    }),
    Tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 50,
        description:
          'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
      }),
    ),
  }),
  DescribeInstanceParams: t.Object({ InstanceId: t.String({ minLength: 1, maxLength: 100 }) }),
  DescribeInstanceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteInstanceParams: t.Object({ InstanceId: t.String({ minLength: 1, maxLength: 100 }) }),
  DeleteInstanceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteIntegrationAssociationParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
    IntegrationAssociationId: t.String({ minLength: 1, maxLength: 200 }),
  }),
  DeleteIntegrationAssociationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetTaskTemplateParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
    TaskTemplateId: t.String({ minLength: 1, maxLength: 500 }),
  }),
  GetTaskTemplateQuery: t.Object({ snapshotVersion: t.Optional(t.String()) }),
  GetTaskTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateTaskTemplateParams: t.Object({
    TaskTemplateId: t.String({ minLength: 1, maxLength: 500 }),
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
  }),
  UpdateTaskTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateTaskTemplateBody: t.Object({
    Name: t.Optional(
      t.String({ minLength: 1, maxLength: 100, description: 'The name of the task template.' }),
    ),
    Description: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 255,
        description: 'The description of the task template.',
      }),
    ),
    ContactFlowId: t.Optional(
      t.String({
        maxLength: 500,
        description:
          'The identifier of the flow that runs by default when a task is created by referencing this template.',
      }),
    ),
    Constraints: t.Optional(
      t.Object(
        {
          RequiredFields: t.Optional(t.Intersect([RequiredTaskTemplateFieldsSchema, t.Unknown()])),
          ReadOnlyFields: t.Optional(t.Intersect([ReadOnlyTaskTemplateFieldsSchema, t.Unknown()])),
          InvisibleFields: t.Optional(
            t.Intersect([InvisibleTaskTemplateFieldsSchema, t.Unknown()]),
          ),
        },
        { description: 'Describes constraints that apply to the template fields.' },
      ),
    ),
    Defaults: t.Optional(
      t.Object(
        {
          DefaultFieldValues: t.Optional(
            t.Intersect([TaskTemplateDefaultFieldValueListSchema, t.Unknown()]),
          ),
        },
        { description: 'Describes default values for fields on a template.' },
      ),
    ),
    Status: t.Optional(
      t.UnionEnum(['ACTIVE', 'INACTIVE'], {
        description:
          'Marks a template as <code>ACTIVE</code> or <code>INACTIVE</code> for a task to refer to it. Tasks can only be created from <code>ACTIVE</code> templates. If a template is marked as <code>INACTIVE</code>, then a task that refers to this template cannot be created.',
        default: undefined,
      }),
    ),
    Fields: t.Optional(
      t.Array(TaskTemplateFieldSchema, { description: 'Fields that are part of the template.' }),
    ),
  }),
  DeleteTaskTemplateParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
    TaskTemplateId: t.String({ minLength: 1, maxLength: 500 }),
  }),
  DeleteTaskTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteUseCaseParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
    IntegrationAssociationId: t.String({ minLength: 1, maxLength: 200 }),
    UseCaseId: t.String({ minLength: 1, maxLength: 200 }),
  }),
  DeleteUseCaseHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeInstanceAttributeParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
    AttributeType: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  }),
  DescribeInstanceAttributeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateInstanceAttributeParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
    AttributeType: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  }),
  UpdateInstanceAttributeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateInstanceAttributeBody: t.Object({
    Value: t.String({
      minLength: 1,
      maxLength: 100,
      description: 'The value for the attribute. Maximum character limit is 100. ',
    }),
  }),
  DisassociateApprovedOriginParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
  }),
  DisassociateApprovedOriginQuery: t.Object({ origin: t.String({ maxLength: 267 }) }),
  DisassociateApprovedOriginHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DisassociateLambdaFunctionParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
  }),
  DisassociateLambdaFunctionQuery: t.Object({
    functionArn: t.String({ minLength: 1, maxLength: 140 }),
  }),
  DisassociateLambdaFunctionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DisassociateLexBotParams: t.Object({ InstanceId: t.String({ minLength: 1, maxLength: 100 }) }),
  DisassociateLexBotQuery: t.Object({
    botName: t.String({ maxLength: 50 }),
    lexRegion: t.String({ maxLength: 60 }),
  }),
  DisassociateLexBotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DisassociateSecurityKeyParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
    AssociationId: t.String({ minLength: 1, maxLength: 100 }),
  }),
  DisassociateSecurityKeyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListApprovedOriginsParams: t.Object({ InstanceId: t.String({ minLength: 1, maxLength: 100 }) }),
  ListApprovedOriginsQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 25 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListApprovedOriginsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListBotsParams: t.Object({ InstanceId: t.String({ minLength: 1, maxLength: 100 }) }),
  ListBotsQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 25 })),
    lexVersion: t.UnionEnum(['V1', 'V2'], { default: undefined }),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListBotsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListInstanceAttributesParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
  }),
  ListInstanceAttributesQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 7 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListInstanceAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListInstanceStorageConfigsParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
  }),
  ListInstanceStorageConfigsQuery: t.Object({
    resourceType: t.UnionEnum(
      [
        'CHAT_TRANSCRIPTS',
        'CALL_RECORDINGS',
        'SCHEDULED_REPORTS',
        'MEDIA_STREAMS',
        'CONTACT_TRACE_RECORDS',
        'AGENT_EVENTS',
        'REAL_TIME_CONTACT_ANALYSIS_SEGMENTS',
        'ATTACHMENTS',
        'CONTACT_EVALUATIONS',
      ],
      { default: undefined },
    ),
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 10 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListInstanceStorageConfigsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListLambdaFunctionsParams: t.Object({ InstanceId: t.String({ minLength: 1, maxLength: 100 }) }),
  ListLambdaFunctionsQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 25 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListLambdaFunctionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListLexBotsParams: t.Object({ InstanceId: t.String({ minLength: 1, maxLength: 100 }) }),
  ListLexBotsQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 25 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListLexBotsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListSecurityKeysParams: t.Object({ InstanceId: t.String({ minLength: 1, maxLength: 100 }) }),
  ListSecurityKeysQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 2 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListSecurityKeysHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ReplicateInstanceParams: t.Object({
    InstanceId: t.String({
      pattern:
        '^(arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z]+-[0-9]{1}:[0-9]{1,20}:instance/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 1,
      maxLength: 250,
    }),
  }),
  ReplicateInstanceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ReplicateInstanceBody: t.Object({
    ReplicaRegion: t.String({
      pattern: '[a-z]{2}(-[a-z]+){1,2}(-[0-9])?',
      minLength: 8,
      maxLength: 31,
      description: 'The Amazon Web Services Region where to replicate the Amazon Connect instance.',
    }),
    ClientToken: t.Optional(
      t.String({
        maxLength: 500,
        description:
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
      }),
    ),
    ReplicaAlias: t.String({
      pattern: '^(?!d-)([\\da-zA-Z]+)([-]*[\\da-zA-Z])*$',
      minLength: 1,
      maxLength: 45,
      description:
        'The alias for the replicated instance. The <code>ReplicaAlias</code> must be unique.',
    }),
  }),
} as const

export type InstanceModel = {
  [k in keyof typeof InstanceModel]: UnwrapSchema<(typeof InstanceModel)[k]>
}
