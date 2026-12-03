import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  BotNameSchema,
  LexRegionSchema,
  AliasArnSchema,
  AssociationIdSchema,
  StorageTypeSchema,
  S3ConfigSchema,
  KinesisVideoStreamConfigSchema,
  KinesisStreamConfigSchema,
  KinesisFirehoseConfigSchema,
  TagValueSchema,
  RequiredTaskTemplateFieldsSchema,
  ReadOnlyTaskTemplateFieldsSchema,
  InvisibleTaskTemplateFieldsSchema,
  TaskTemplateDefaultFieldValueListSchema,
  TaskTemplateFieldSchema,
} from '../components'

export const instanceHandler = new Hono()
  .put(
    '/instance/:InstanceId/approved-origin',
    tbValidator(
      'param',
      Type.Object({ InstanceId: Type.String({ minLength: 1, maxLength: 100 }) }),
    ),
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
        Origin: Type.String({
          maxLength: 267,
          description: 'The domain to add to your allow list.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:InstanceId/bot',
    tbValidator(
      'param',
      Type.Object({ InstanceId: Type.String({ minLength: 1, maxLength: 100 }) }),
    ),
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
        LexBot: Type.Optional(
          Type.Object(
            {
              Name: Type.Optional(
                Type.Intersect([
                  BotNameSchema,
                  Type.Any({ description: 'The name of the Amazon Lex bot.' }),
                ]),
              ),
              LexRegion: Type.Optional(
                Type.Intersect([
                  LexRegionSchema,
                  Type.Any({
                    description:
                      'The Amazon Web Services Region where the Amazon Lex bot was created.',
                  }),
                ]),
              ),
            },
            { description: 'Configuration information of an Amazon Lex bot.' },
          ),
        ),
        LexV2Bot: Type.Optional(
          Type.Object(
            {
              AliasArn: Type.Optional(
                Type.Intersect([
                  AliasArnSchema,
                  Type.Any({
                    description: 'The Amazon Resource Name (ARN) of the Amazon Lex V2 bot.',
                  }),
                ]),
              ),
            },
            { description: 'Configuration information of an Amazon Lex V2 bot.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instance/:InstanceId/bot',
    tbValidator(
      'param',
      Type.Object({ InstanceId: Type.String({ minLength: 1, maxLength: 100 }) }),
    ),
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
        LexBot: Type.Optional(
          Type.Object(
            {
              Name: Type.Optional(
                Type.Intersect([
                  BotNameSchema,
                  Type.Any({ description: 'The name of the Amazon Lex bot.' }),
                ]),
              ),
              LexRegion: Type.Optional(
                Type.Intersect([
                  LexRegionSchema,
                  Type.Any({
                    description:
                      'The Amazon Web Services Region where the Amazon Lex bot was created.',
                  }),
                ]),
              ),
            },
            { description: 'Configuration information of an Amazon Lex bot.' },
          ),
        ),
        LexV2Bot: Type.Optional(
          Type.Object(
            {
              AliasArn: Type.Optional(
                Type.Intersect([
                  AliasArnSchema,
                  Type.Any({
                    description: 'The Amazon Resource Name (ARN) of the Amazon Lex V2 bot.',
                  }),
                ]),
              ),
            },
            { description: 'Configuration information of an Amazon Lex V2 bot.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:InstanceId/storage-config',
    tbValidator(
      'param',
      Type.Object({ InstanceId: Type.String({ minLength: 1, maxLength: 100 }) }),
    ),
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
        ResourceType: Type.Union(
          [
            Type.Literal('CHAT_TRANSCRIPTS'),
            Type.Literal('CALL_RECORDINGS'),
            Type.Literal('SCHEDULED_REPORTS'),
            Type.Literal('MEDIA_STREAMS'),
            Type.Literal('CONTACT_TRACE_RECORDS'),
            Type.Literal('AGENT_EVENTS'),
            Type.Literal('REAL_TIME_CONTACT_ANALYSIS_SEGMENTS'),
            Type.Literal('ATTACHMENTS'),
            Type.Literal('CONTACT_EVALUATIONS'),
          ],
          { description: 'A valid resource type.' },
        ),
        StorageConfig: Type.Object(
          {
            AssociationId: Type.Optional(
              Type.Intersect([
                AssociationIdSchema,
                Type.Any({
                  description:
                    'The existing association identifier that uniquely identifies the resource type and storage config for the given instance ID.',
                }),
              ]),
            ),
            StorageType: Type.Optional(
              Type.Intersect([
                StorageTypeSchema,
                Type.Any({ description: 'A valid storage type.' }),
              ]),
            ),
            S3Config: Type.Optional(
              Type.Intersect([
                S3ConfigSchema,
                Type.Any({ description: 'The S3 bucket configuration.' }),
              ]),
            ),
            KinesisVideoStreamConfig: Type.Optional(
              Type.Intersect([
                KinesisVideoStreamConfigSchema,
                Type.Any({ description: 'The configuration of the Kinesis video stream.' }),
              ]),
            ),
            KinesisStreamConfig: Type.Optional(
              Type.Intersect([
                KinesisStreamConfigSchema,
                Type.Any({ description: 'The configuration of the Kinesis data stream.' }),
              ]),
            ),
            KinesisFirehoseConfig: Type.Optional(
              Type.Intersect([
                KinesisFirehoseConfigSchema,
                Type.Any({
                  description: 'The configuration of the Kinesis Firehose delivery stream.',
                }),
              ]),
            ),
          },
          { description: 'The storage configuration for the instance.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:InstanceId/lambda-function',
    tbValidator(
      'param',
      Type.Object({ InstanceId: Type.String({ minLength: 1, maxLength: 100 }) }),
    ),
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
        FunctionArn: Type.String({
          minLength: 1,
          maxLength: 140,
          description:
            'The Amazon Resource Name (ARN) for the Lambda function being associated. Maximum number of characters allowed is 140.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:InstanceId/lex-bot',
    tbValidator(
      'param',
      Type.Object({ InstanceId: Type.String({ minLength: 1, maxLength: 100 }) }),
    ),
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
        LexBot: Type.Object(
          {
            Name: Type.Optional(
              Type.Intersect([
                BotNameSchema,
                Type.Any({ description: 'The name of the Amazon Lex bot.' }),
              ]),
            ),
            LexRegion: Type.Optional(
              Type.Intersect([
                LexRegionSchema,
                Type.Any({
                  description:
                    'The Amazon Web Services Region where the Amazon Lex bot was created.',
                }),
              ]),
            ),
          },
          { description: 'Configuration information of an Amazon Lex bot.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:InstanceId/security-key',
    tbValidator(
      'param',
      Type.Object({ InstanceId: Type.String({ minLength: 1, maxLength: 100 }) }),
    ),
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
        Key: Type.String({
          minLength: 1,
          maxLength: 1024,
          description: 'A valid security key in PEM format.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instance',
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String()),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 10,
              () => 'must be <= 10',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance',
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
        ClientToken: Type.Optional(
          Type.String({ maxLength: 500, description: 'The idempotency token.' }),
        ),
        IdentityManagementType: Type.Union(
          [
            Type.Literal('SAML'),
            Type.Literal('CONNECT_MANAGED'),
            Type.Literal('EXISTING_DIRECTORY'),
          ],
          { description: 'The type of identity management for your Amazon Connect users.' },
        ),
        InstanceAlias: Type.Optional(
          Type.String({
            pattern: '^(?!d-)([\\da-zA-Z]+)([-]*[\\da-zA-Z])*$',
            minLength: 1,
            maxLength: 45,
            description: 'The name for your instance.',
          }),
        ),
        DirectoryId: Type.Optional(
          Type.String({
            pattern: '^d-[0-9a-f]{10}$',
            minLength: 12,
            maxLength: 12,
            description: 'The identifier for the directory.',
          }),
        ),
        InboundCallsEnabled: Type.Boolean({
          description: 'Your contact center handles incoming contacts.',
        }),
        OutboundCallsEnabled: Type.Boolean({
          description: 'Your contact center allows outbound calls.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instance/:InstanceId/integration-associations',
    tbValidator(
      'param',
      Type.Object({ InstanceId: Type.String({ minLength: 1, maxLength: 100 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        integrationType: Type.Optional(
          Type.Union([
            Type.Literal('EVENT'),
            Type.Literal('VOICE_ID'),
            Type.Literal('PINPOINT_APP'),
            Type.Literal('WISDOM_ASSISTANT'),
            Type.Literal('WISDOM_KNOWLEDGE_BASE'),
            Type.Literal('CASES_DOMAIN'),
          ]),
        ),
        nextToken: Type.Optional(Type.String()),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:InstanceId/integration-associations',
    tbValidator(
      'param',
      Type.Object({ InstanceId: Type.String({ minLength: 1, maxLength: 100 }) }),
    ),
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
        IntegrationType: Type.Union(
          [
            Type.Literal('EVENT'),
            Type.Literal('VOICE_ID'),
            Type.Literal('PINPOINT_APP'),
            Type.Literal('WISDOM_ASSISTANT'),
            Type.Literal('WISDOM_KNOWLEDGE_BASE'),
            Type.Literal('CASES_DOMAIN'),
          ],
          { description: 'The type of information to be ingested.' },
        ),
        IntegrationArn: Type.String({
          description:
            '<p>The Amazon Resource Name (ARN) of the integration.</p> <note> <p>When integrating with Amazon Pinpoint, the Amazon Connect and Amazon Pinpoint instances must be in the same account.</p> </note>',
        }),
        SourceApplicationUrl: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 2000,
            description:
              'The URL for the external application. This field is only required for the EVENT integration type.',
          }),
        ),
        SourceApplicationName: Type.Optional(
          Type.String({
            pattern: '^[a-zA-Z0-9_ -]+$',
            minLength: 1,
            maxLength: 100,
            description:
              'The name of the external application. This field is only required for the EVENT integration type.',
          }),
        ),
        SourceType: Type.Optional(
          Type.Union([Type.Literal('SALESFORCE'), Type.Literal('ZENDESK')], {
            description:
              'The type of the data source. This field is only required for the EVENT integration type.',
          }),
        ),
        Tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 1,
            maxProperties: 50,
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instance/:InstanceId/task/template',
    tbValidator(
      'param',
      Type.Object({ InstanceId: Type.String({ minLength: 1, maxLength: 100 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String()),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        status: Type.Optional(Type.Union([Type.Literal('ACTIVE'), Type.Literal('INACTIVE')])),
        name: Type.Optional(Type.String({ minLength: 1, maxLength: 100 })),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:InstanceId/task/template',
    tbValidator(
      'param',
      Type.Object({ InstanceId: Type.String({ minLength: 1, maxLength: 100 }) }),
    ),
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
        Name: Type.String({
          minLength: 1,
          maxLength: 100,
          description: 'The name of the task template.',
        }),
        Description: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 255,
            description: 'The description of the task template.',
          }),
        ),
        ContactFlowId: Type.Optional(
          Type.String({
            maxLength: 500,
            description:
              'The identifier of the flow that runs by default when a task is created by referencing this template.',
          }),
        ),
        Constraints: Type.Optional(
          Type.Object(
            {
              RequiredFields: Type.Optional(
                Type.Intersect([
                  RequiredTaskTemplateFieldsSchema,
                  Type.Any({
                    description: 'Lists the fields that are required to be filled by agents.',
                  }),
                ]),
              ),
              ReadOnlyFields: Type.Optional(
                Type.Intersect([
                  ReadOnlyTaskTemplateFieldsSchema,
                  Type.Any({
                    description:
                      'Lists the fields that are read-only to agents, and cannot be edited.',
                  }),
                ]),
              ),
              InvisibleFields: Type.Optional(
                Type.Intersect([
                  InvisibleTaskTemplateFieldsSchema,
                  Type.Any({ description: 'Lists the fields that are invisible to agents.' }),
                ]),
              ),
            },
            { description: 'Describes constraints that apply to the template fields.' },
          ),
        ),
        Defaults: Type.Optional(
          Type.Object(
            {
              DefaultFieldValues: Type.Optional(
                Type.Intersect([
                  TaskTemplateDefaultFieldValueListSchema,
                  Type.Any({ description: 'Default value for the field.' }),
                ]),
              ),
            },
            { description: 'Describes default values for fields on a template.' },
          ),
        ),
        Status: Type.Optional(
          Type.Union([Type.Literal('ACTIVE'), Type.Literal('INACTIVE')], {
            description:
              'Marks a template as <code>ACTIVE</code> or <code>INACTIVE</code> for a task to refer to it. Tasks can only be created from <code>ACTIVE</code> templates. If a template is marked as <code>INACTIVE</code>, then a task that refers to this template cannot be created. ',
          }),
        ),
        Fields: Type.Array(TaskTemplateFieldSchema, {
          description: 'Fields that are part of the template.',
        }),
        ClientToken: Type.Optional(
          Type.String({
            maxLength: 500,
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instance/:InstanceId/integration-associations/:IntegrationAssociationId/use-cases',
    tbValidator(
      'param',
      Type.Object({
        InstanceId: Type.String({ minLength: 1, maxLength: 100 }),
        IntegrationAssociationId: Type.String({ minLength: 1, maxLength: 200 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String()),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:InstanceId/integration-associations/:IntegrationAssociationId/use-cases',
    tbValidator(
      'param',
      Type.Object({
        InstanceId: Type.String({ minLength: 1, maxLength: 100 }),
        IntegrationAssociationId: Type.String({ minLength: 1, maxLength: 200 }),
      }),
    ),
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
        UseCaseType: Type.Union(
          [Type.Literal('RULES_EVALUATION'), Type.Literal('CONNECT_CAMPAIGNS')],
          {
            description:
              'The type of use case to associate to the integration association. Each integration association can have only one of each use case type.',
          },
        ),
        Tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 1,
            maxProperties: 50,
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instance/:InstanceId',
    tbValidator(
      'param',
      Type.Object({ InstanceId: Type.String({ minLength: 1, maxLength: 100 }) }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instance/:InstanceId',
    tbValidator(
      'param',
      Type.Object({ InstanceId: Type.String({ minLength: 1, maxLength: 100 }) }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instance/:InstanceId/integration-associations/:IntegrationAssociationId',
    tbValidator(
      'param',
      Type.Object({
        InstanceId: Type.String({ minLength: 1, maxLength: 100 }),
        IntegrationAssociationId: Type.String({ minLength: 1, maxLength: 200 }),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instance/:InstanceId/task/template/:TaskTemplateId',
    tbValidator(
      'param',
      Type.Object({
        InstanceId: Type.String({ minLength: 1, maxLength: 100 }),
        TaskTemplateId: Type.String({ minLength: 1, maxLength: 500 }),
      }),
    ),
    tbValidator('query', Type.Object({ snapshotVersion: Type.Optional(Type.String()) })),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instance/:InstanceId/task/template/:TaskTemplateId',
    tbValidator(
      'param',
      Type.Object({
        TaskTemplateId: Type.String({ minLength: 1, maxLength: 500 }),
        InstanceId: Type.String({ minLength: 1, maxLength: 100 }),
      }),
    ),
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
        Name: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 100,
            description: 'The name of the task template.',
          }),
        ),
        Description: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 255,
            description: 'The description of the task template.',
          }),
        ),
        ContactFlowId: Type.Optional(
          Type.String({
            maxLength: 500,
            description:
              'The identifier of the flow that runs by default when a task is created by referencing this template.',
          }),
        ),
        Constraints: Type.Optional(
          Type.Object(
            {
              RequiredFields: Type.Optional(
                Type.Intersect([
                  RequiredTaskTemplateFieldsSchema,
                  Type.Any({
                    description: 'Lists the fields that are required to be filled by agents.',
                  }),
                ]),
              ),
              ReadOnlyFields: Type.Optional(
                Type.Intersect([
                  ReadOnlyTaskTemplateFieldsSchema,
                  Type.Any({
                    description:
                      'Lists the fields that are read-only to agents, and cannot be edited.',
                  }),
                ]),
              ),
              InvisibleFields: Type.Optional(
                Type.Intersect([
                  InvisibleTaskTemplateFieldsSchema,
                  Type.Any({ description: 'Lists the fields that are invisible to agents.' }),
                ]),
              ),
            },
            { description: 'Describes constraints that apply to the template fields.' },
          ),
        ),
        Defaults: Type.Optional(
          Type.Object(
            {
              DefaultFieldValues: Type.Optional(
                Type.Intersect([
                  TaskTemplateDefaultFieldValueListSchema,
                  Type.Any({ description: 'Default value for the field.' }),
                ]),
              ),
            },
            { description: 'Describes default values for fields on a template.' },
          ),
        ),
        Status: Type.Optional(
          Type.Union([Type.Literal('ACTIVE'), Type.Literal('INACTIVE')], {
            description:
              'Marks a template as <code>ACTIVE</code> or <code>INACTIVE</code> for a task to refer to it. Tasks can only be created from <code>ACTIVE</code> templates. If a template is marked as <code>INACTIVE</code>, then a task that refers to this template cannot be created.',
          }),
        ),
        Fields: Type.Optional(
          Type.Array(TaskTemplateFieldSchema, {
            description: 'Fields that are part of the template.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instance/:InstanceId/task/template/:TaskTemplateId',
    tbValidator(
      'param',
      Type.Object({
        InstanceId: Type.String({ minLength: 1, maxLength: 100 }),
        TaskTemplateId: Type.String({ minLength: 1, maxLength: 500 }),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instance/:InstanceId/integration-associations/:IntegrationAssociationId/use-cases/:UseCaseId',
    tbValidator(
      'param',
      Type.Object({
        InstanceId: Type.String({ minLength: 1, maxLength: 100 }),
        IntegrationAssociationId: Type.String({ minLength: 1, maxLength: 200 }),
        UseCaseId: Type.String({ minLength: 1, maxLength: 200 }),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instance/:InstanceId/attribute/:AttributeType',
    tbValidator(
      'param',
      Type.Object({
        InstanceId: Type.String({ minLength: 1, maxLength: 100 }),
        AttributeType: Type.Union([
          Type.Literal('INBOUND_CALLS'),
          Type.Literal('OUTBOUND_CALLS'),
          Type.Literal('CONTACTFLOW_LOGS'),
          Type.Literal('CONTACT_LENS'),
          Type.Literal('AUTO_RESOLVE_BEST_VOICES'),
          Type.Literal('USE_CUSTOM_TTS_VOICES'),
          Type.Literal('EARLY_MEDIA'),
          Type.Literal('MULTI_PARTY_CONFERENCE'),
          Type.Literal('HIGH_VOLUME_OUTBOUND'),
          Type.Literal('ENHANCED_CONTACT_MONITORING'),
        ]),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instance/:InstanceId/attribute/:AttributeType',
    tbValidator(
      'param',
      Type.Object({
        InstanceId: Type.String({ minLength: 1, maxLength: 100 }),
        AttributeType: Type.Union([
          Type.Literal('INBOUND_CALLS'),
          Type.Literal('OUTBOUND_CALLS'),
          Type.Literal('CONTACTFLOW_LOGS'),
          Type.Literal('CONTACT_LENS'),
          Type.Literal('AUTO_RESOLVE_BEST_VOICES'),
          Type.Literal('USE_CUSTOM_TTS_VOICES'),
          Type.Literal('EARLY_MEDIA'),
          Type.Literal('MULTI_PARTY_CONFERENCE'),
          Type.Literal('HIGH_VOLUME_OUTBOUND'),
          Type.Literal('ENHANCED_CONTACT_MONITORING'),
        ]),
      }),
    ),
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
        Value: Type.String({
          minLength: 1,
          maxLength: 100,
          description: 'The value for the attribute. Maximum character limit is 100. ',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instance/:InstanceId/storage-config/:AssociationId#resourceType',
    tbValidator(
      'param',
      Type.Object({
        InstanceId: Type.String({ minLength: 1, maxLength: 100 }),
        AssociationId: Type.String({ minLength: 1, maxLength: 100 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        resourceType: Type.Union([
          Type.Literal('CHAT_TRANSCRIPTS'),
          Type.Literal('CALL_RECORDINGS'),
          Type.Literal('SCHEDULED_REPORTS'),
          Type.Literal('MEDIA_STREAMS'),
          Type.Literal('CONTACT_TRACE_RECORDS'),
          Type.Literal('AGENT_EVENTS'),
          Type.Literal('REAL_TIME_CONTACT_ANALYSIS_SEGMENTS'),
          Type.Literal('ATTACHMENTS'),
          Type.Literal('CONTACT_EVALUATIONS'),
        ]),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instance/:InstanceId/storage-config/:AssociationId#resourceType',
    tbValidator(
      'param',
      Type.Object({
        InstanceId: Type.String({ minLength: 1, maxLength: 100 }),
        AssociationId: Type.String({ minLength: 1, maxLength: 100 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        resourceType: Type.Union([
          Type.Literal('CHAT_TRANSCRIPTS'),
          Type.Literal('CALL_RECORDINGS'),
          Type.Literal('SCHEDULED_REPORTS'),
          Type.Literal('MEDIA_STREAMS'),
          Type.Literal('CONTACT_TRACE_RECORDS'),
          Type.Literal('AGENT_EVENTS'),
          Type.Literal('REAL_TIME_CONTACT_ANALYSIS_SEGMENTS'),
          Type.Literal('ATTACHMENTS'),
          Type.Literal('CONTACT_EVALUATIONS'),
        ]),
      }),
    ),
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
        StorageConfig: Type.Object(
          {
            AssociationId: Type.Optional(
              Type.Intersect([
                AssociationIdSchema,
                Type.Any({
                  description:
                    'The existing association identifier that uniquely identifies the resource type and storage config for the given instance ID.',
                }),
              ]),
            ),
            StorageType: Type.Optional(
              Type.Intersect([
                StorageTypeSchema,
                Type.Any({ description: 'A valid storage type.' }),
              ]),
            ),
            S3Config: Type.Optional(
              Type.Intersect([
                S3ConfigSchema,
                Type.Any({ description: 'The S3 bucket configuration.' }),
              ]),
            ),
            KinesisVideoStreamConfig: Type.Optional(
              Type.Intersect([
                KinesisVideoStreamConfigSchema,
                Type.Any({ description: 'The configuration of the Kinesis video stream.' }),
              ]),
            ),
            KinesisStreamConfig: Type.Optional(
              Type.Intersect([
                KinesisStreamConfigSchema,
                Type.Any({ description: 'The configuration of the Kinesis data stream.' }),
              ]),
            ),
            KinesisFirehoseConfig: Type.Optional(
              Type.Intersect([
                KinesisFirehoseConfigSchema,
                Type.Any({
                  description: 'The configuration of the Kinesis Firehose delivery stream.',
                }),
              ]),
            ),
          },
          { description: 'The storage configuration for the instance.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instance/:InstanceId/storage-config/:AssociationId#resourceType',
    tbValidator(
      'param',
      Type.Object({
        InstanceId: Type.String({ minLength: 1, maxLength: 100 }),
        AssociationId: Type.String({ minLength: 1, maxLength: 100 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        resourceType: Type.Union([
          Type.Literal('CHAT_TRANSCRIPTS'),
          Type.Literal('CALL_RECORDINGS'),
          Type.Literal('SCHEDULED_REPORTS'),
          Type.Literal('MEDIA_STREAMS'),
          Type.Literal('CONTACT_TRACE_RECORDS'),
          Type.Literal('AGENT_EVENTS'),
          Type.Literal('REAL_TIME_CONTACT_ANALYSIS_SEGMENTS'),
          Type.Literal('ATTACHMENTS'),
          Type.Literal('CONTACT_EVALUATIONS'),
        ]),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instance/:InstanceId/approved-origin#origin',
    tbValidator(
      'param',
      Type.Object({ InstanceId: Type.String({ minLength: 1, maxLength: 100 }) }),
    ),
    tbValidator('query', Type.Object({ origin: Type.String({ maxLength: 267 }) })),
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instance/:InstanceId/lambda-function#functionArn',
    tbValidator(
      'param',
      Type.Object({ InstanceId: Type.String({ minLength: 1, maxLength: 100 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({ functionArn: Type.String({ minLength: 1, maxLength: 140 }) }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instance/:InstanceId/lex-bot#botName&lexRegion',
    tbValidator(
      'param',
      Type.Object({ InstanceId: Type.String({ minLength: 1, maxLength: 100 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        botName: Type.String({ maxLength: 50 }),
        lexRegion: Type.String({ maxLength: 60 }),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instance/:InstanceId/security-key/:AssociationId',
    tbValidator(
      'param',
      Type.Object({
        InstanceId: Type.String({ minLength: 1, maxLength: 100 }),
        AssociationId: Type.String({ minLength: 1, maxLength: 100 }),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instance/:InstanceId/approved-origins',
    tbValidator(
      'param',
      Type.Object({ InstanceId: Type.String({ minLength: 1, maxLength: 100 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String()),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 25,
              () => 'must be <= 25',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instance/:InstanceId/bots#lexVersion',
    tbValidator(
      'param',
      Type.Object({ InstanceId: Type.String({ minLength: 1, maxLength: 100 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String()),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 25,
              () => 'must be <= 25',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        lexVersion: Type.Union([Type.Literal('V1'), Type.Literal('V2')]),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instance/:InstanceId/attributes',
    tbValidator(
      'param',
      Type.Object({ InstanceId: Type.String({ minLength: 1, maxLength: 100 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String()),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 7,
              () => 'must be <= 7',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instance/:InstanceId/storage-configs#resourceType',
    tbValidator(
      'param',
      Type.Object({ InstanceId: Type.String({ minLength: 1, maxLength: 100 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        resourceType: Type.Union([
          Type.Literal('CHAT_TRANSCRIPTS'),
          Type.Literal('CALL_RECORDINGS'),
          Type.Literal('SCHEDULED_REPORTS'),
          Type.Literal('MEDIA_STREAMS'),
          Type.Literal('CONTACT_TRACE_RECORDS'),
          Type.Literal('AGENT_EVENTS'),
          Type.Literal('REAL_TIME_CONTACT_ANALYSIS_SEGMENTS'),
          Type.Literal('ATTACHMENTS'),
          Type.Literal('CONTACT_EVALUATIONS'),
        ]),
        nextToken: Type.Optional(Type.String()),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 10,
              () => 'must be <= 10',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instance/:InstanceId/lambda-functions',
    tbValidator(
      'param',
      Type.Object({ InstanceId: Type.String({ minLength: 1, maxLength: 100 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String()),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 25,
              () => 'must be <= 25',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instance/:InstanceId/lex-bots',
    tbValidator(
      'param',
      Type.Object({ InstanceId: Type.String({ minLength: 1, maxLength: 100 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String()),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 25,
              () => 'must be <= 25',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instance/:InstanceId/security-keys',
    tbValidator(
      'param',
      Type.Object({ InstanceId: Type.String({ minLength: 1, maxLength: 100 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String()),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 2,
              () => 'must be <= 2',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instance/:InstanceId/replicate',
    tbValidator(
      'param',
      Type.Object({
        InstanceId: Type.String({
          pattern:
            '^(arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z]+-[0-9]{1}:[0-9]{1,20}:instance/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
          minLength: 1,
          maxLength: 250,
        }),
      }),
    ),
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
        ReplicaRegion: Type.String({
          pattern: '[a-z]{2}(-[a-z]+){1,2}(-[0-9])?',
          minLength: 8,
          maxLength: 31,
          description:
            'The Amazon Web Services Region where to replicate the Amazon Connect instance.',
        }),
        ClientToken: Type.Optional(
          Type.String({
            maxLength: 500,
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          }),
        ),
        ReplicaAlias: Type.String({
          pattern: '^(?!d-)([\\da-zA-Z]+)([-]*[\\da-zA-Z])*$',
          minLength: 1,
          maxLength: 45,
          description:
            'The alias for the replicated instance. The <code>ReplicaAlias</code> must be unique.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
