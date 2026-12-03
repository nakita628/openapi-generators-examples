import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator(
      'param',
      v.object({ InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)) }),
    ),
    sValidator(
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
    sValidator(
      'json',
      v.object({
        Origin: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(267)),
          v.description('The domain to add to your allow list.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:InstanceId/bot',
    sValidator(
      'param',
      v.object({ InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)) }),
    ),
    sValidator(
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
    sValidator(
      'json',
      v.partial(
        v.object({
          LexBot: v.pipe(
            v.partial(
              v.object({
                Name: v.intersect([
                  BotNameSchema,
                  v.pipe(v.any(), v.description('The name of the Amazon Lex bot.')),
                ]),
                LexRegion: v.intersect([
                  LexRegionSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon Web Services Region where the Amazon Lex bot was created.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Configuration information of an Amazon Lex bot.'),
          ),
          LexV2Bot: v.pipe(
            v.partial(
              v.object({
                AliasArn: v.intersect([
                  AliasArnSchema,
                  v.pipe(
                    v.any(),
                    v.description('The Amazon Resource Name (ARN) of the Amazon Lex V2 bot.'),
                  ),
                ]),
              }),
            ),
            v.description('Configuration information of an Amazon Lex V2 bot.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instance/:InstanceId/bot',
    sValidator(
      'param',
      v.object({ InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)) }),
    ),
    sValidator(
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
    sValidator(
      'json',
      v.partial(
        v.object({
          LexBot: v.pipe(
            v.partial(
              v.object({
                Name: v.intersect([
                  BotNameSchema,
                  v.pipe(v.any(), v.description('The name of the Amazon Lex bot.')),
                ]),
                LexRegion: v.intersect([
                  LexRegionSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon Web Services Region where the Amazon Lex bot was created.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Configuration information of an Amazon Lex bot.'),
          ),
          LexV2Bot: v.pipe(
            v.partial(
              v.object({
                AliasArn: v.intersect([
                  AliasArnSchema,
                  v.pipe(
                    v.any(),
                    v.description('The Amazon Resource Name (ARN) of the Amazon Lex V2 bot.'),
                  ),
                ]),
              }),
            ),
            v.description('Configuration information of an Amazon Lex V2 bot.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:InstanceId/storage-config',
    sValidator(
      'param',
      v.object({ InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)) }),
    ),
    sValidator(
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
    sValidator(
      'json',
      v.object({
        ResourceType: v.pipe(
          v.picklist([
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
          v.description('A valid resource type.'),
        ),
        StorageConfig: v.pipe(
          v.partial(
            v.object({
              AssociationId: v.intersect([
                AssociationIdSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The existing association identifier that uniquely identifies the resource type and storage config for the given instance ID.',
                  ),
                ),
              ]),
              StorageType: v.intersect([
                StorageTypeSchema,
                v.pipe(v.any(), v.description('A valid storage type.')),
              ]),
              S3Config: v.intersect([
                S3ConfigSchema,
                v.pipe(v.any(), v.description('The S3 bucket configuration.')),
              ]),
              KinesisVideoStreamConfig: v.intersect([
                KinesisVideoStreamConfigSchema,
                v.pipe(v.any(), v.description('The configuration of the Kinesis video stream.')),
              ]),
              KinesisStreamConfig: v.intersect([
                KinesisStreamConfigSchema,
                v.pipe(v.any(), v.description('The configuration of the Kinesis data stream.')),
              ]),
              KinesisFirehoseConfig: v.intersect([
                KinesisFirehoseConfigSchema,
                v.pipe(
                  v.any(),
                  v.description('The configuration of the Kinesis Firehose delivery stream.'),
                ),
              ]),
            }),
          ),
          v.description('The storage configuration for the instance.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:InstanceId/lambda-function',
    sValidator(
      'param',
      v.object({ InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)) }),
    ),
    sValidator(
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
    sValidator(
      'json',
      v.object({
        FunctionArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
          v.description(
            'The Amazon Resource Name (ARN) for the Lambda function being associated. Maximum number of characters allowed is 140.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:InstanceId/lex-bot',
    sValidator(
      'param',
      v.object({ InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)) }),
    ),
    sValidator(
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
    sValidator(
      'json',
      v.object({
        LexBot: v.pipe(
          v.partial(
            v.object({
              Name: v.intersect([
                BotNameSchema,
                v.pipe(v.any(), v.description('The name of the Amazon Lex bot.')),
              ]),
              LexRegion: v.intersect([
                LexRegionSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The Amazon Web Services Region where the Amazon Lex bot was created.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Configuration information of an Amazon Lex bot.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:InstanceId/security-key',
    sValidator(
      'param',
      v.object({ InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)) }),
    ),
    sValidator(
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
    sValidator(
      'json',
      v.object({
        Key: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description('A valid security key in PEM format.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instance',
    sValidator(
      'query',
      v.partial(
        v.object({
          nextToken: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 10 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(10),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance',
    sValidator(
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
    sValidator(
      'json',
      v.object({
        ClientToken: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(500)), v.description('The idempotency token.')),
        ),
        IdentityManagementType: v.pipe(
          v.picklist(['SAML', 'CONNECT_MANAGED', 'EXISTING_DIRECTORY']),
          v.description('The type of identity management for your Amazon Connect users.'),
        ),
        InstanceAlias: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?!d-)([\da-zA-Z]+)([-]*[\da-zA-Z])*$/),
              v.minCodePoints(1),
              v.maxCodePoints(45),
            ),
            v.description('The name for your instance.'),
          ),
        ),
        DirectoryId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^d-[0-9a-f]{10}$/), v.codePoints(12)),
            v.description('The identifier for the directory.'),
          ),
        ),
        InboundCallsEnabled: v.pipe(
          v.boolean(),
          v.description('Your contact center handles incoming contacts.'),
        ),
        OutboundCallsEnabled: v.pipe(
          v.boolean(),
          v.description('Your contact center allows outbound calls.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instance/:InstanceId/integration-associations',
    sValidator(
      'param',
      v.object({ InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          integrationType: v.picklist([
            'EVENT',
            'VOICE_ID',
            'PINPOINT_APP',
            'WISDOM_ASSISTANT',
            'WISDOM_KNOWLEDGE_BASE',
            'CASES_DOMAIN',
          ]),
          nextToken: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:InstanceId/integration-associations',
    sValidator(
      'param',
      v.object({ InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)) }),
    ),
    sValidator(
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
    sValidator(
      'json',
      v.object({
        IntegrationType: v.pipe(
          v.picklist([
            'EVENT',
            'VOICE_ID',
            'PINPOINT_APP',
            'WISDOM_ASSISTANT',
            'WISDOM_KNOWLEDGE_BASE',
            'CASES_DOMAIN',
          ]),
          v.description('The type of information to be ingested.'),
        ),
        IntegrationArn: v.pipe(
          v.string(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of the integration.</p> <note> <p>When integrating with Amazon Pinpoint, the Amazon Connect and Amazon Pinpoint instances must be in the same account.</p> </note>',
          ),
        ),
        SourceApplicationUrl: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
            v.description(
              'The URL for the external application. This field is only required for the EVENT integration type.',
            ),
          ),
        ),
        SourceApplicationName: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9_ -]+$/),
              v.minCodePoints(1),
              v.maxCodePoints(100),
            ),
            v.description(
              'The name of the external application. This field is only required for the EVENT integration type.',
            ),
          ),
        ),
        SourceType: v.optional(
          v.pipe(
            v.picklist(['SALESFORCE', 'ZENDESK']),
            v.description(
              'The type of the data source. This field is only required for the EVENT integration type.',
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instance/:InstanceId/task/template',
    sValidator(
      'param',
      v.object({ InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          nextToken: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          status: v.picklist(['ACTIVE', 'INACTIVE']),
          name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:InstanceId/task/template',
    sValidator(
      'param',
      v.object({ InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)) }),
    ),
    sValidator(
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
    sValidator(
      'json',
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
          v.description('The name of the task template.'),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('The description of the task template.'),
          ),
        ),
        ContactFlowId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(500)),
            v.description(
              'The identifier of the flow that runs by default when a task is created by referencing this template.',
            ),
          ),
        ),
        Constraints: v.optional(
          v.pipe(
            v.partial(
              v.object({
                RequiredFields: v.intersect([
                  RequiredTaskTemplateFieldsSchema,
                  v.pipe(
                    v.any(),
                    v.description('Lists the fields that are required to be filled by agents.'),
                  ),
                ]),
                ReadOnlyFields: v.intersect([
                  ReadOnlyTaskTemplateFieldsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Lists the fields that are read-only to agents, and cannot be edited.',
                    ),
                  ),
                ]),
                InvisibleFields: v.intersect([
                  InvisibleTaskTemplateFieldsSchema,
                  v.pipe(v.any(), v.description('Lists the fields that are invisible to agents.')),
                ]),
              }),
            ),
            v.description('Describes constraints that apply to the template fields.'),
          ),
        ),
        Defaults: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DefaultFieldValues: v.intersect([
                  TaskTemplateDefaultFieldValueListSchema,
                  v.pipe(v.any(), v.description('Default value for the field.')),
                ]),
              }),
            ),
            v.description('Describes default values for fields on a template.'),
          ),
        ),
        Status: v.optional(
          v.pipe(
            v.picklist(['ACTIVE', 'INACTIVE']),
            v.description(
              'Marks a template as <code>ACTIVE</code> or <code>INACTIVE</code> for a task to refer to it. Tasks can only be created from <code>ACTIVE</code> templates. If a template is marked as <code>INACTIVE</code>, then a task that refers to this template cannot be created. ',
            ),
          ),
        ),
        Fields: v.pipe(
          v.array(TaskTemplateFieldSchema),
          v.description('Fields that are part of the template.'),
        ),
        ClientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(500)),
            v.description(
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instance/:InstanceId/integration-associations/:IntegrationAssociationId/use-cases',
    sValidator(
      'param',
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        IntegrationAssociationId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          nextToken: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:InstanceId/integration-associations/:IntegrationAssociationId/use-cases',
    sValidator(
      'param',
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        IntegrationAssociationId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
      }),
    ),
    sValidator(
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
    sValidator(
      'json',
      v.object({
        UseCaseType: v.pipe(
          v.picklist(['RULES_EVALUATION', 'CONNECT_CAMPAIGNS']),
          v.description(
            'The type of use case to associate to the integration association. Each integration association can have only one of each use case type.',
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instance/:InstanceId',
    sValidator(
      'param',
      v.object({ InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)) }),
    ),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instance/:InstanceId',
    sValidator(
      'param',
      v.object({ InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)) }),
    ),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instance/:InstanceId/integration-associations/:IntegrationAssociationId',
    sValidator(
      'param',
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        IntegrationAssociationId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
      }),
    ),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instance/:InstanceId/task/template/:TaskTemplateId',
    sValidator(
      'param',
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        TaskTemplateId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
      }),
    ),
    sValidator('query', v.partial(v.object({ snapshotVersion: v.string() }))),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instance/:InstanceId/task/template/:TaskTemplateId',
    sValidator(
      'param',
      v.object({
        TaskTemplateId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      }),
    ),
    sValidator(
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
    sValidator(
      'json',
      v.partial(
        v.object({
          Name: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
            v.description('The name of the task template.'),
          ),
          Description: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('The description of the task template.'),
          ),
          ContactFlowId: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(500)),
            v.description(
              'The identifier of the flow that runs by default when a task is created by referencing this template.',
            ),
          ),
          Constraints: v.pipe(
            v.partial(
              v.object({
                RequiredFields: v.intersect([
                  RequiredTaskTemplateFieldsSchema,
                  v.pipe(
                    v.any(),
                    v.description('Lists the fields that are required to be filled by agents.'),
                  ),
                ]),
                ReadOnlyFields: v.intersect([
                  ReadOnlyTaskTemplateFieldsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Lists the fields that are read-only to agents, and cannot be edited.',
                    ),
                  ),
                ]),
                InvisibleFields: v.intersect([
                  InvisibleTaskTemplateFieldsSchema,
                  v.pipe(v.any(), v.description('Lists the fields that are invisible to agents.')),
                ]),
              }),
            ),
            v.description('Describes constraints that apply to the template fields.'),
          ),
          Defaults: v.pipe(
            v.partial(
              v.object({
                DefaultFieldValues: v.intersect([
                  TaskTemplateDefaultFieldValueListSchema,
                  v.pipe(v.any(), v.description('Default value for the field.')),
                ]),
              }),
            ),
            v.description('Describes default values for fields on a template.'),
          ),
          Status: v.pipe(
            v.picklist(['ACTIVE', 'INACTIVE']),
            v.description(
              'Marks a template as <code>ACTIVE</code> or <code>INACTIVE</code> for a task to refer to it. Tasks can only be created from <code>ACTIVE</code> templates. If a template is marked as <code>INACTIVE</code>, then a task that refers to this template cannot be created.',
            ),
          ),
          Fields: v.pipe(
            v.array(TaskTemplateFieldSchema),
            v.description('Fields that are part of the template.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instance/:InstanceId/task/template/:TaskTemplateId',
    sValidator(
      'param',
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        TaskTemplateId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
      }),
    ),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instance/:InstanceId/integration-associations/:IntegrationAssociationId/use-cases/:UseCaseId',
    sValidator(
      'param',
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        IntegrationAssociationId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
        UseCaseId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
      }),
    ),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instance/:InstanceId/attribute/:AttributeType',
    sValidator(
      'param',
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        AttributeType: v.picklist([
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
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instance/:InstanceId/attribute/:AttributeType',
    sValidator(
      'param',
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        AttributeType: v.picklist([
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
    sValidator(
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
    sValidator(
      'json',
      v.object({
        Value: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
          v.description('The value for the attribute. Maximum character limit is 100. '),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instance/:InstanceId/storage-config/:AssociationId#resourceType',
    sValidator(
      'param',
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        AssociationId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        resourceType: v.picklist([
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
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instance/:InstanceId/storage-config/:AssociationId#resourceType',
    sValidator(
      'param',
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        AssociationId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        resourceType: v.picklist([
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
    sValidator(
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
    sValidator(
      'json',
      v.object({
        StorageConfig: v.pipe(
          v.partial(
            v.object({
              AssociationId: v.intersect([
                AssociationIdSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The existing association identifier that uniquely identifies the resource type and storage config for the given instance ID.',
                  ),
                ),
              ]),
              StorageType: v.intersect([
                StorageTypeSchema,
                v.pipe(v.any(), v.description('A valid storage type.')),
              ]),
              S3Config: v.intersect([
                S3ConfigSchema,
                v.pipe(v.any(), v.description('The S3 bucket configuration.')),
              ]),
              KinesisVideoStreamConfig: v.intersect([
                KinesisVideoStreamConfigSchema,
                v.pipe(v.any(), v.description('The configuration of the Kinesis video stream.')),
              ]),
              KinesisStreamConfig: v.intersect([
                KinesisStreamConfigSchema,
                v.pipe(v.any(), v.description('The configuration of the Kinesis data stream.')),
              ]),
              KinesisFirehoseConfig: v.intersect([
                KinesisFirehoseConfigSchema,
                v.pipe(
                  v.any(),
                  v.description('The configuration of the Kinesis Firehose delivery stream.'),
                ),
              ]),
            }),
          ),
          v.description('The storage configuration for the instance.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instance/:InstanceId/storage-config/:AssociationId#resourceType',
    sValidator(
      'param',
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        AssociationId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        resourceType: v.picklist([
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
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instance/:InstanceId/approved-origin#origin',
    sValidator(
      'param',
      v.object({ InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)) }),
    ),
    sValidator('query', v.object({ origin: v.pipe(v.string(), v.maxCodePoints(267)) })),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instance/:InstanceId/lambda-function#functionArn',
    sValidator(
      'param',
      v.object({ InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)) }),
    ),
    sValidator(
      'query',
      v.object({ functionArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)) }),
    ),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instance/:InstanceId/lex-bot#botName&lexRegion',
    sValidator(
      'param',
      v.object({ InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)) }),
    ),
    sValidator(
      'query',
      v.object({
        botName: v.pipe(v.string(), v.maxCodePoints(50)),
        lexRegion: v.pipe(v.string(), v.maxCodePoints(60)),
      }),
    ),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instance/:InstanceId/security-key/:AssociationId',
    sValidator(
      'param',
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        AssociationId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      }),
    ),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instance/:InstanceId/approved-origins',
    sValidator(
      'param',
      v.object({ InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          nextToken: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(25),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instance/:InstanceId/bots#lexVersion',
    sValidator(
      'param',
      v.object({ InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)) }),
    ),
    sValidator(
      'query',
      v.object({
        nextToken: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(25),
          ),
        ),
        lexVersion: v.picklist(['V1', 'V2']),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    ),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instance/:InstanceId/attributes',
    sValidator(
      'param',
      v.object({ InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          nextToken: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 7 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(7),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instance/:InstanceId/storage-configs#resourceType',
    sValidator(
      'param',
      v.object({ InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)) }),
    ),
    sValidator(
      'query',
      v.object({
        resourceType: v.picklist([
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
        nextToken: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 10 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(10),
          ),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    ),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instance/:InstanceId/lambda-functions',
    sValidator(
      'param',
      v.object({ InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          nextToken: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(25),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instance/:InstanceId/lex-bots',
    sValidator(
      'param',
      v.object({ InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          nextToken: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(25),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instance/:InstanceId/security-keys',
    sValidator(
      'param',
      v.object({ InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          nextToken: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 2 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(2),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instance/:InstanceId/replicate',
    sValidator(
      'param',
      v.object({
        InstanceId: v.pipe(
          v.string(),
          v.regex(
            /^(arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z]+-[0-9]{1}:[0-9]{1,20}:instance\/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(250),
        ),
      }),
    ),
    sValidator(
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
    sValidator(
      'json',
      v.object({
        ReplicaRegion: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[a-z]{2}(-[a-z]+){1,2}(-[0-9])?/),
            v.minCodePoints(8),
            v.maxCodePoints(31),
          ),
          v.description(
            'The Amazon Web Services Region where to replicate the Amazon Connect instance.',
          ),
        ),
        ClientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(500)),
            v.description(
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
            ),
          ),
        ),
        ReplicaAlias: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?!d-)([\da-zA-Z]+)([-]*[\da-zA-Z])*$/),
            v.minCodePoints(1),
            v.maxCodePoints(45),
          ),
          v.description(
            'The alias for the replicated instance. The <code>ReplicaAlias</code> must be unique.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
