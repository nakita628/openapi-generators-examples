import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
    v.minCodePoints(0),
    v.maxCodePoints(1000),
  ),
  v.metadata({ ref: 'Arn' }),
)

export type Arn = v.InferOutput<typeof ArnSchema>

export const CreateReplicationSetOutputSchema = v.pipe(
  v.object({
    arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the replication set. ')),
    ]),
  }),
  v.metadata({ ref: 'CreateReplicationSetOutput' }),
)

export type CreateReplicationSetOutput = v.InferOutput<typeof CreateReplicationSetOutputSchema>

export const SseKmsKeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048)),
  v.metadata({ ref: 'SseKmsKey' }),
)

export type SseKmsKey = v.InferOutput<typeof SseKmsKeySchema>

export const RegionMapInputValueSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        sseKmsKeyId: v.intersect([
          SseKmsKeySchema,
          v.pipe(
            v.any(),
            v.description('The KMS key used to encrypt the data in your replication set.'),
          ),
        ]),
      }),
    ),
    v.description(
      "The mapping between a Amazon Web Services Region and the key that's used to encrypt the data.",
    ),
  ),
  v.metadata({ ref: 'RegionMapInputValue' }),
)

export type RegionMapInputValue = v.InferOutput<typeof RegionMapInputValueSchema>

export const TagValueSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Za-z0-9 _=@:.+-\/]*$/), v.minCodePoints(0), v.maxCodePoints(256)),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const ServiceQuotaExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ServiceQuotaExceededException' }),
)

export type ServiceQuotaExceededException = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const ThrottlingExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ThrottlingException' }))

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const AccessDeniedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AccessDeniedException' }),
)

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const ValidationExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ValidationException' }))

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const ConflictExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ConflictException' }))

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const InternalServerExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InternalServerException' }),
)

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const CreateResponsePlanOutputSchema = v.pipe(
  v.object({
    arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the response plan.')),
    ]),
  }),
  v.metadata({ ref: 'CreateResponsePlanOutput' }),
)

export type CreateResponsePlanOutput = v.InferOutput<typeof CreateResponsePlanOutputSchema>

export const SsmAutomationDocumentNameStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_\-.:\/]{3,128}$/)),
  v.metadata({ ref: 'SsmAutomationDocumentNameString' }),
)

export type SsmAutomationDocumentNameString = v.InferOutput<
  typeof SsmAutomationDocumentNameStringSchema
>

export const SsmAutomationDocumentVersionStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128)),
  v.metadata({ ref: 'SsmAutomationDocumentVersionString' }),
)

export type SsmAutomationDocumentVersionString = v.InferOutput<
  typeof SsmAutomationDocumentVersionStringSchema
>

export const VariableTypeSchema = v.pipe(
  v.picklist(['INCIDENT_RECORD_ARN', 'INVOLVED_RESOURCES']),
  v.metadata({ ref: 'VariableType' }),
)

export type VariableType = v.InferOutput<typeof VariableTypeSchema>

export const DynamicSsmParameterValueSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        variable: v.intersect([
          VariableTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Variable dynamic parameters. A parameter value is determined when an incident is created.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The dynamic SSM parameter value.'),
  ),
  v.metadata({ ref: 'DynamicSsmParameterValue' }),
)

export type DynamicSsmParameterValue = v.InferOutput<typeof DynamicSsmParameterValueSchema>

export const DynamicSsmParametersSchema = v.pipe(
  v.record(v.string(), DynamicSsmParameterValueSchema),
  v.metadata({ ref: 'DynamicSsmParameters' }),
)

export type DynamicSsmParameters = v.InferOutput<typeof DynamicSsmParametersSchema>

export const SsmParameterValuesMemberStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(512)),
  v.metadata({ ref: 'SsmParameterValuesMemberString' }),
)

export type SsmParameterValuesMemberString = v.InferOutput<
  typeof SsmParameterValuesMemberStringSchema
>

export const SsmParameterValuesSchema = v.pipe(
  v.pipe(v.array(SsmParameterValuesMemberStringSchema), v.minLength(0), v.maxLength(100)),
  v.metadata({ ref: 'SsmParameterValues' }),
)

export type SsmParameterValues = v.InferOutput<typeof SsmParameterValuesSchema>

export const SsmParametersSchema = v.pipe(
  v.record(v.string(), SsmParameterValuesSchema),
  v.metadata({ ref: 'SsmParameters' }),
)

export type SsmParameters = v.InferOutput<typeof SsmParametersSchema>

export const RoleArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^arn:aws(-cn|-us-gov)?:iam::([0-9]{12})?:role\/.+$/),
    v.minCodePoints(0),
    v.maxCodePoints(1000),
  ),
  v.metadata({ ref: 'RoleArn' }),
)

export type RoleArn = v.InferOutput<typeof RoleArnSchema>

export const SsmTargetAccountSchema = v.pipe(
  v.picklist(['RESPONSE_PLAN_OWNER_ACCOUNT', 'IMPACTED_ACCOUNT']),
  v.metadata({ ref: 'SsmTargetAccount' }),
)

export type SsmTargetAccount = v.InferOutput<typeof SsmTargetAccountSchema>

export const SsmAutomationSchema = v.pipe(
  v.pipe(
    v.object({
      documentName: v.intersect([
        SsmAutomationDocumentNameStringSchema,
        v.pipe(v.any(), v.description("The automation document's name.")),
      ]),
      documentVersion: v.optional(
        v.intersect([
          SsmAutomationDocumentVersionStringSchema,
          v.pipe(v.any(), v.description("The automation document's version to use when running.")),
        ]),
      ),
      dynamicParameters: v.optional(
        v.intersect([
          DynamicSsmParametersSchema,
          v.pipe(
            v.any(),
            v.description(
              'The key-value pair to resolve dynamic parameter values when processing a Systems Manager Automation runbook.',
            ),
          ),
        ]),
      ),
      parameters: v.optional(
        v.intersect([
          SsmParametersSchema,
          v.pipe(
            v.any(),
            v.description(
              'The key-value pair parameters to use when running the automation document.',
            ),
          ),
        ]),
      ),
      roleArn: v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the role that the automation document will assume when running commands.',
          ),
        ),
      ]),
      targetAccount: v.optional(
        v.intersect([
          SsmTargetAccountSchema,
          v.pipe(
            v.any(),
            v.description(
              'The account that the automation document will be run in. This can be in either the management account or an application account.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Details about the Systems Manager automation document that will be used as a runbook during an incident.',
    ),
  ),
  v.metadata({ ref: 'SsmAutomation' }),
)

export type SsmAutomation = v.InferOutput<typeof SsmAutomationSchema>

export const ActionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ssmAutomation: v.intersect([
          SsmAutomationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Systems Manager automation document to start as the runbook at the beginning of the incident.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The action that starts at the beginning of an incident. The response plan defines the action.',
    ),
  ),
  v.metadata({ ref: 'Action' }),
)

export type Action = v.InferOutput<typeof ActionSchema>

export const SnsArnSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)),
  v.metadata({ ref: 'SnsArn' }),
)

export type SnsArn = v.InferOutput<typeof SnsArnSchema>

export const ChatbotSnsConfigurationSetSchema = v.pipe(
  v.pipe(v.array(SnsArnSchema), v.minLength(1), v.maxLength(5)),
  v.metadata({ ref: 'ChatbotSnsConfigurationSet' }),
)

export type ChatbotSnsConfigurationSet = v.InferOutput<typeof ChatbotSnsConfigurationSetSchema>

export const EmptyChatChannelSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Used to remove the chat channel from an incident record or response plan.'),
  ),
  v.metadata({ ref: 'EmptyChatChannel' }),
)

export type EmptyChatChannel = v.InferOutput<typeof EmptyChatChannelSchema>

export const SsmContactsArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^arn:aws(-cn|-us-gov)?:ssm-contacts:[a-z0-9-]*:([0-9]{12}):contact\/[a-z0-9_-]+$/),
    v.minCodePoints(0),
    v.maxCodePoints(2048),
  ),
  v.metadata({ ref: 'SsmContactsArn' }),
)

export type SsmContactsArn = v.InferOutput<typeof SsmContactsArnSchema>

export const DedupeStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)),
  v.metadata({ ref: 'DedupeString' }),
)

export type DedupeString = v.InferOutput<typeof DedupeStringSchema>

export const ImpactSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5)),
  v.metadata({ ref: 'Impact' }),
)

export type Impact = v.InferOutput<typeof ImpactSchema>

export const TagMapSchema = v.pipe(
  v.record(v.string(), TagValueSchema),
  v.metadata({ ref: 'TagMap' }),
)

export type TagMap = v.InferOutput<typeof TagMapSchema>

export const NotificationTargetItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        snsTopicArn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the SNS topic.')),
        ]),
      }),
    ),
    v.description('The SNS targets that are notified when updates are made to an incident.'),
  ),
  v.metadata({ ref: 'NotificationTargetItem' }),
)

export type NotificationTargetItem = v.InferOutput<typeof NotificationTargetItemSchema>

export const NotificationTargetSetSchema = v.pipe(
  v.pipe(v.array(NotificationTargetItemSchema), v.minLength(0), v.maxLength(10)),
  v.metadata({ ref: 'NotificationTargetSet' }),
)

export type NotificationTargetSet = v.InferOutput<typeof NotificationTargetSetSchema>

export const IncidentSummarySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(8000)),
  v.metadata({ ref: 'IncidentSummary' }),
)

export type IncidentSummary = v.InferOutput<typeof IncidentSummarySchema>

export const IncidentTitleSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200)),
  v.metadata({ ref: 'IncidentTitle' }),
)

export type IncidentTitle = v.InferOutput<typeof IncidentTitleSchema>

export const PagerDutyConfigurationNameStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
  v.metadata({ ref: 'PagerDutyConfigurationNameString' }),
)

export type PagerDutyConfigurationNameString = v.InferOutput<
  typeof PagerDutyConfigurationNameStringSchema
>

export const PagerDutyIncidentConfigurationServiceIdStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
  v.metadata({ ref: 'PagerDutyIncidentConfigurationServiceIdString' }),
)

export type PagerDutyIncidentConfigurationServiceIdString = v.InferOutput<
  typeof PagerDutyIncidentConfigurationServiceIdStringSchema
>

export const PagerDutyIncidentConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      serviceId: v.intersect([
        PagerDutyIncidentConfigurationServiceIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the PagerDuty service that the response plan associates with an incident when it launches.',
          ),
        ),
      ]),
    }),
    v.description(
      'Details about the PagerDuty service where the response plan creates an incident.',
    ),
  ),
  v.metadata({ ref: 'PagerDutyIncidentConfiguration' }),
)

export type PagerDutyIncidentConfiguration = v.InferOutput<
  typeof PagerDutyIncidentConfigurationSchema
>

export const PagerDutyConfigurationSecretIdStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
  v.metadata({ ref: 'PagerDutyConfigurationSecretIdString' }),
)

export type PagerDutyConfigurationSecretIdString = v.InferOutput<
  typeof PagerDutyConfigurationSecretIdStringSchema
>

export const PagerDutyConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.intersect([
        PagerDutyConfigurationNameStringSchema,
        v.pipe(v.any(), v.description('The name of the PagerDuty configuration.')),
      ]),
      pagerDutyIncidentConfiguration: v.intersect([
        PagerDutyIncidentConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('Details about the PagerDuty service associated with the configuration.'),
        ),
      ]),
      secretId: v.intersect([
        PagerDutyConfigurationSecretIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Amazon Web Services Secrets Manager secret that stores your PagerDuty key, either a General Access REST API Key or User Token REST API Key, and other user credentials.',
          ),
        ),
      ]),
    }),
    v.description('Details about the PagerDuty configuration for a response plan.'),
  ),
  v.metadata({ ref: 'PagerDutyConfiguration' }),
)

export type PagerDutyConfiguration = v.InferOutput<typeof PagerDutyConfigurationSchema>

export const IntegrationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        pagerDutyConfiguration: v.intersect([
          PagerDutyConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about the PagerDuty service where the response plan creates an incident.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about third-party services integrated into a response plan.'),
  ),
  v.metadata({ ref: 'Integration' }),
)

export type Integration = v.InferOutput<typeof IntegrationSchema>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const UUIDSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(50)),
  v.metadata({ ref: 'UUID' }),
)

export type UUID = v.InferOutput<typeof UUIDSchema>

export const CreateTimelineEventOutputSchema = v.pipe(
  v.object({
    eventId: v.intersect([
      UUIDSchema,
      v.pipe(v.any(), v.description('The ID of the event for easy reference later. ')),
    ]),
    incidentRecordArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the incident record that you added the event to.')),
    ]),
  }),
  v.metadata({ ref: 'CreateTimelineEventOutput' }),
)

export type CreateTimelineEventOutput = v.InferOutput<typeof CreateTimelineEventOutputSchema>

export const GeneratedIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^related-item\/(ANALYSIS|INCIDENT|METRIC|PARENT|ATTACHMENT|OTHER|AUTOMATION|INVOLVED_RESOURCE|TASK)\/([0-9]|[A-F]){32}$/,
    ),
    v.minCodePoints(0),
    v.maxCodePoints(200),
  ),
  v.metadata({ ref: 'GeneratedId' }),
)

export type GeneratedId = v.InferOutput<typeof GeneratedIdSchema>

export const EventReferenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        relatedItemId: v.intersect([
          GeneratedIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID of a <code>RelatedItem</code> referenced in a <code>TimelineEvent</code>.',
            ),
          ),
        ]),
        resource: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of an Amazon Web Services resource referenced in a <code>TimelineEvent</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'An item referenced in a <code>TimelineEvent</code> that is involved in or somehow associated with an incident. You can specify an Amazon Resource Name (ARN) for an Amazon Web Services resource or a <code>RelatedItem</code> ID.',
    ),
  ),
  v.metadata({ ref: 'EventReference' }),
)

export type EventReference = v.InferOutput<typeof EventReferenceSchema>

export const DeleteIncidentRecordOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteIncidentRecordOutput' }),
)

export type DeleteIncidentRecordOutput = v.InferOutput<typeof DeleteIncidentRecordOutputSchema>

export const DeleteReplicationSetOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteReplicationSetOutput' }),
)

export type DeleteReplicationSetOutput = v.InferOutput<typeof DeleteReplicationSetOutputSchema>

export const DeleteResourcePolicyOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteResourcePolicyOutput' }),
)

export type DeleteResourcePolicyOutput = v.InferOutput<typeof DeleteResourcePolicyOutputSchema>

export const DeleteResponsePlanOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteResponsePlanOutput' }),
)

export type DeleteResponsePlanOutput = v.InferOutput<typeof DeleteResponsePlanOutputSchema>

export const DeleteTimelineEventOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteTimelineEventOutput' }),
)

export type DeleteTimelineEventOutput = v.InferOutput<typeof DeleteTimelineEventOutputSchema>

export const AutomationExecutionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ssmExecutionArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the automation process.'),
          ),
        ]),
      }),
    ),
    v.description(
      'The Systems Manager automation document process to start as the runbook at the beginning of the incident.',
    ),
  ),
  v.metadata({ ref: 'AutomationExecution' }),
)

export type AutomationExecution = v.InferOutput<typeof AutomationExecutionSchema>

export const AutomationExecutionSetSchema = v.pipe(
  v.pipe(v.array(AutomationExecutionSchema), v.minLength(0), v.maxLength(100)),
  v.metadata({ ref: 'AutomationExecutionSet' }),
)

export type AutomationExecutionSet = v.InferOutput<typeof AutomationExecutionSetSchema>

export const ChatChannelSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        chatbotSns: v.intersect([
          ChatbotSnsConfigurationSetSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon SNS targets that Chatbot uses to notify the chat channel of updates to an incident. You can also make updates to the incident through the chat channel by using the Amazon SNS topics. ',
            ),
          ),
        ]),
        empty: v.intersect([
          EmptyChatChannelSchema,
          v.pipe(
            v.any(),
            v.description(
              'Used to remove the chat channel from an incident record or response plan.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The Chatbot chat channel used for collaboration during an incident.'),
  ),
  v.metadata({ ref: 'ChatChannel' }),
)

export type ChatChannel = v.InferOutput<typeof ChatChannelSchema>

export const TimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'Timestamp' }),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const ServicePrincipalSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)),
  v.metadata({ ref: 'ServicePrincipal' }),
)

export type ServicePrincipal = v.InferOutput<typeof ServicePrincipalSchema>

export const IncidentSourceSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(50)),
  v.metadata({ ref: 'IncidentSource' }),
)

export type IncidentSource = v.InferOutput<typeof IncidentSourceSchema>

export const IncidentRecordSourceSchema = v.pipe(
  v.pipe(
    v.object({
      createdBy: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The principal that started the incident.')),
      ]),
      invokedBy: v.optional(
        v.intersect([
          ServicePrincipalSchema,
          v.pipe(
            v.any(),
            v.description(
              'The service principal that assumed the role specified in <code>createdBy</code>. If no service principal assumed the role this will be left blank.',
            ),
          ),
        ]),
      ),
      resourceArn: v.optional(
        v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The resource that caused the incident to be created.')),
        ]),
      ),
      source: v.intersect([
        IncidentSourceSchema,
        v.pipe(
          v.any(),
          v.description(
            'The service that started the incident. This can be manually created from Incident Manager, automatically created using an Amazon CloudWatch alarm, or Amazon EventBridge event.',
          ),
        ),
      ]),
    }),
    v.description('Details about what created the incident record and when it was created.'),
  ),
  v.metadata({ ref: 'IncidentRecordSource' }),
)

export type IncidentRecordSource = v.InferOutput<typeof IncidentRecordSourceSchema>

export const IncidentRecordStatusSchema = v.pipe(
  v.picklist(['OPEN', 'RESOLVED']),
  v.metadata({ ref: 'IncidentRecordStatus' }),
)

export type IncidentRecordStatus = v.InferOutput<typeof IncidentRecordStatusSchema>

export const IncidentRecordSchema = v.pipe(
  v.pipe(
    v.object({
      arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the incident record.')),
      ]),
      automationExecutions: v.optional(
        v.intersect([
          AutomationExecutionSetSchema,
          v.pipe(
            v.any(),
            v.description(
              "The runbook, or automation document, that's run at the beginning of the incident.",
            ),
          ),
        ]),
      ),
      chatChannel: v.optional(
        v.intersect([
          ChatChannelSchema,
          v.pipe(
            v.any(),
            v.description('The chat channel used for collaboration during an incident.'),
          ),
        ]),
      ),
      creationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time that Incident Manager created the incident record.'),
        ),
      ]),
      dedupeString: v.intersect([
        DedupeStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The string Incident Manager uses to prevent duplicate incidents from being created by the same incident in the same account.',
          ),
        ),
      ]),
      impact: v.intersect([
        ImpactSchema,
        v.pipe(v.any(), v.description('The impact of the incident on customers and applications.')),
      ]),
      incidentRecordSource: v.intersect([
        IncidentRecordSourceSchema,
        v.pipe(v.any(), v.description('Details about the action that started the incident.')),
      ]),
      lastModifiedBy: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('Who modified the incident most recently.')),
      ]),
      lastModifiedTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time at which the incident was most recently modified.'),
        ),
      ]),
      notificationTargets: v.optional(
        v.intersect([
          NotificationTargetSetSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon SNS targets that are notified when updates are made to an incident.',
            ),
          ),
        ]),
      ),
      resolvedTime: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time at which the incident was resolved. This appears as a timeline event.',
            ),
          ),
        ]),
      ),
      status: v.intersect([
        IncidentRecordStatusSchema,
        v.pipe(v.any(), v.description('The current status of the incident.')),
      ]),
      summary: v.optional(
        v.intersect([
          IncidentSummarySchema,
          v.pipe(
            v.any(),
            v.description(
              "The summary of the incident. The summary is a brief synopsis of what occurred, what's currently happening, and context of the incident.",
            ),
          ),
        ]),
      ),
      title: v.intersect([
        IncidentTitleSchema,
        v.pipe(v.any(), v.description('The title of the incident.')),
      ]),
    }),
    v.description("The record of the incident that's created when an incident occurs."),
  ),
  v.metadata({ ref: 'IncidentRecord' }),
)

export type IncidentRecord = v.InferOutput<typeof IncidentRecordSchema>

export const GetIncidentRecordOutputSchema = v.pipe(
  v.object({
    incidentRecord: v.intersect([
      IncidentRecordSchema,
      v.pipe(v.any(), v.description('Details the structure of the incident record.')),
    ]),
  }),
  v.metadata({ ref: 'GetIncidentRecordOutput' }),
)

export type GetIncidentRecordOutput = v.InferOutput<typeof GetIncidentRecordOutputSchema>

export const BooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Boolean' }))

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const RegionStatusSchema = v.pipe(
  v.picklist(['ACTIVE', 'CREATING', 'DELETING', 'FAILED']),
  v.metadata({ ref: 'RegionStatus' }),
)

export type RegionStatus = v.InferOutput<typeof RegionStatusSchema>

export const StringSchema = v.pipe(v.string(), v.metadata({ ref: 'String' }))

export type String = v.InferOutput<typeof StringSchema>

export const RegionInfoSchema = v.pipe(
  v.pipe(
    v.object({
      sseKmsKeyId: v.optional(
        v.intersect([
          SseKmsKeySchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID of the KMS key used to encrypt the data in this Amazon Web Services Region.',
            ),
          ),
        ]),
      ),
      status: v.intersect([
        RegionStatusSchema,
        v.pipe(
          v.any(),
          v.description('The status of the Amazon Web Services Region in the replication set.'),
        ),
      ]),
      statusMessage: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information displayed about the status of the Amazon Web Services Region.',
            ),
          ),
        ]),
      ),
      statusUpdateDateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            "The most recent date and time that Incident Manager updated the Amazon Web Services Region's status.",
          ),
        ),
      ]),
    }),
    v.description('Information about a Amazon Web Services Region in your replication set.'),
  ),
  v.metadata({ ref: 'RegionInfo' }),
)

export type RegionInfo = v.InferOutput<typeof RegionInfoSchema>

export const RegionInfoMapSchema = v.pipe(
  v.record(v.string(), RegionInfoSchema),
  v.metadata({ ref: 'RegionInfoMap' }),
)

export type RegionInfoMap = v.InferOutput<typeof RegionInfoMapSchema>

export const ReplicationSetStatusSchema = v.pipe(
  v.picklist(['ACTIVE', 'CREATING', 'UPDATING', 'DELETING', 'FAILED']),
  v.metadata({ ref: 'ReplicationSetStatus' }),
)

export type ReplicationSetStatus = v.InferOutput<typeof ReplicationSetStatusSchema>

export const ReplicationSetSchema = v.pipe(
  v.pipe(
    v.object({
      arn: v.optional(
        v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the replication set.')),
        ]),
      ),
      createdBy: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('Details about who created the replication set.')),
      ]),
      createdTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('When the replication set was created.')),
      ]),
      deletionProtected: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "Determines if the replication set deletion protection is enabled or not. If deletion protection is enabled, you can't delete the last Amazon Web Services Region in the replication set. ",
          ),
        ),
      ]),
      lastModifiedBy: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('Who last modified the replication set.')),
      ]),
      lastModifiedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('When the replication set was last updated.')),
      ]),
      regionMap: v.intersect([
        RegionInfoMapSchema,
        v.pipe(
          v.any(),
          v.description(
            "The map between each Amazon Web Services Region in your replication set and the KMS key that's used to encrypt the data in that Region.",
          ),
        ),
      ]),
      status: v.intersect([
        ReplicationSetStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "The status of the replication set. If the replication set is still pending, you can't use Incident Manager functionality.",
          ),
        ),
      ]),
    }),
    v.description(
      'The set of Amazon Web Services Region that your Incident Manager data will be replicated to and the KMS key used to encrypt the data. ',
    ),
  ),
  v.metadata({ ref: 'ReplicationSet' }),
)

export type ReplicationSet = v.InferOutput<typeof ReplicationSetSchema>

export const GetReplicationSetOutputSchema = v.pipe(
  v.object({
    replicationSet: v.intersect([
      ReplicationSetSchema,
      v.pipe(v.any(), v.description('Details of the replication set.')),
    ]),
  }),
  v.metadata({ ref: 'GetReplicationSetOutput' }),
)

export type GetReplicationSetOutput = v.InferOutput<typeof GetReplicationSetOutputSchema>

export const NextTokenSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2000)),
  v.metadata({ ref: 'NextToken' }),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const PolicySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(4000)),
  v.metadata({ ref: 'Policy' }),
)

export type Policy = v.InferOutput<typeof PolicySchema>

export const PolicyIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
  v.metadata({ ref: 'PolicyId' }),
)

export type PolicyId = v.InferOutput<typeof PolicyIdSchema>

export const ResourcePolicySchema = v.pipe(
  v.pipe(
    v.object({
      policyDocument: v.intersect([
        PolicySchema,
        v.pipe(v.any(), v.description('The JSON blob that describes the policy.')),
      ]),
      policyId: v.intersect([
        PolicyIdSchema,
        v.pipe(v.any(), v.description('The ID of the resource policy.')),
      ]),
      ramResourceShareRegion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services Region that policy allows resources to be used in.',
          ),
        ),
      ]),
    }),
    v.description(
      'The resource policy that allows Incident Manager to perform actions on resources on your behalf.',
    ),
  ),
  v.metadata({ ref: 'ResourcePolicy' }),
)

export type ResourcePolicy = v.InferOutput<typeof ResourcePolicySchema>

export const ResourcePolicyListSchema = v.pipe(
  v.pipe(v.array(ResourcePolicySchema), v.minLength(0), v.maxLength(100)),
  v.metadata({ ref: 'ResourcePolicyList' }),
)

export type ResourcePolicyList = v.InferOutput<typeof ResourcePolicyListSchema>

export const GetResourcePoliciesOutputSchema = v.pipe(
  v.object({
    nextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description('The pagination token to continue to the next page of results.'),
        ),
      ]),
    ),
    resourcePolicies: v.intersect([
      ResourcePolicyListSchema,
      v.pipe(
        v.any(),
        v.description('Details about the resource policy attached to the response plan.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetResourcePoliciesOutput' }),
)

export type GetResourcePoliciesOutput = v.InferOutput<typeof GetResourcePoliciesOutputSchema>

export const ActionsListSchema = v.pipe(
  v.pipe(v.array(ActionSchema), v.minLength(0), v.maxLength(1)),
  v.metadata({ ref: 'ActionsList' }),
)

export type ActionsList = v.InferOutput<typeof ActionsListSchema>

export const ResponsePlanDisplayNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200)),
  v.metadata({ ref: 'ResponsePlanDisplayName' }),
)

export type ResponsePlanDisplayName = v.InferOutput<typeof ResponsePlanDisplayNameSchema>

export const EngagementSetSchema = v.pipe(
  v.pipe(v.array(SsmContactsArnSchema), v.minLength(0), v.maxLength(5)),
  v.metadata({ ref: 'EngagementSet' }),
)

export type EngagementSet = v.InferOutput<typeof EngagementSetSchema>

export const IncidentTemplateSchema = v.pipe(
  v.pipe(
    v.object({
      dedupeString: v.optional(
        v.intersect([
          DedupeStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Used to stop Incident Manager from creating multiple incident records for the same incident. ',
            ),
          ),
        ]),
      ),
      impact: v.intersect([
        ImpactSchema,
        v.pipe(
          v.any(),
          v.description('The impact of the incident on your customers and applications. '),
        ),
      ]),
      incidentTags: v.optional(
        v.intersect([
          TagMapSchema,
          v.pipe(
            v.any(),
            v.description(
              'Tags to assign to the template. When the <code>StartIncident</code> API action is called, Incident Manager assigns the tags specified in the template to the incident.',
            ),
          ),
        ]),
      ),
      notificationTargets: v.optional(
        v.intersect([
          NotificationTargetSetSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon SNS targets that are notified when updates are made to an incident.',
            ),
          ),
        ]),
      ),
      summary: v.optional(
        v.intersect([
          IncidentSummarySchema,
          v.pipe(
            v.any(),
            v.description(
              "The summary of the incident. The summary is a brief synopsis of what occurred, what's currently happening, and context.",
            ),
          ),
        ]),
      ),
      title: v.intersect([
        IncidentTitleSchema,
        v.pipe(v.any(), v.description('The title of the incident. ')),
      ]),
    }),
    v.description(
      'Basic details used in creating a response plan. The response plan is then used to create an incident record.',
    ),
  ),
  v.metadata({ ref: 'IncidentTemplate' }),
)

export type IncidentTemplate = v.InferOutput<typeof IncidentTemplateSchema>

export const IntegrationsSchema = v.pipe(
  v.pipe(v.array(IntegrationSchema), v.minLength(0), v.maxLength(1)),
  v.metadata({ ref: 'Integrations' }),
)

export type Integrations = v.InferOutput<typeof IntegrationsSchema>

export const ResponsePlanNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-_]*$/), v.minCodePoints(1), v.maxCodePoints(200)),
  v.metadata({ ref: 'ResponsePlanName' }),
)

export type ResponsePlanName = v.InferOutput<typeof ResponsePlanNameSchema>

export const GetResponsePlanOutputSchema = v.pipe(
  v.object({
    actions: v.optional(
      v.intersect([
        ActionsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The actions that this response plan takes at the beginning of the incident.',
          ),
        ),
      ]),
    ),
    arn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The ARN of the response plan.'))]),
    chatChannel: v.optional(
      v.intersect([
        ChatChannelSchema,
        v.pipe(
          v.any(),
          v.description('The Chatbot chat channel used for collaboration during an incident.'),
        ),
      ]),
    ),
    displayName: v.optional(
      v.intersect([
        ResponsePlanDisplayNameSchema,
        v.pipe(
          v.any(),
          v.description('The long format name of the response plan. Can contain spaces.'),
        ),
      ]),
    ),
    engagements: v.optional(
      v.intersect([
        EngagementSetSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) for the contacts and escalation plans that the response plan engages during an incident.',
          ),
        ),
      ]),
    ),
    incidentTemplate: v.intersect([
      IncidentTemplateSchema,
      v.pipe(
        v.any(),
        v.description('Details used to create the incident when using this response plan.'),
      ),
    ]),
    integrations: v.optional(
      v.intersect([
        IntegrationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about third-party services integrated into the Incident Manager response plan.',
          ),
        ),
      ]),
    ),
    name: v.intersect([
      ResponsePlanNameSchema,
      v.pipe(
        v.any(),
        v.description("The short format name of the response plan. The name can't contain spaces."),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetResponsePlanOutput' }),
)

export type GetResponsePlanOutput = v.InferOutput<typeof GetResponsePlanOutputSchema>

export const EventDataSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(12000)),
  v.metadata({ ref: 'EventData' }),
)

export type EventData = v.InferOutput<typeof EventDataSchema>

export const EventReferenceListSchema = v.pipe(
  v.pipe(v.array(EventReferenceSchema), v.minLength(0), v.maxLength(10)),
  v.metadata({ ref: 'EventReferenceList' }),
)

export type EventReferenceList = v.InferOutput<typeof EventReferenceListSchema>

export const TimelineEventTypeSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100)),
  v.metadata({ ref: 'TimelineEventType' }),
)

export type TimelineEventType = v.InferOutput<typeof TimelineEventTypeSchema>

export const TimelineEventSchema = v.pipe(
  v.pipe(
    v.object({
      eventData: v.intersect([
        EventDataSchema,
        v.pipe(v.any(), v.description('A short description of the event.')),
      ]),
      eventId: v.intersect([
        UUIDSchema,
        v.pipe(v.any(), v.description('The ID of the timeline event.')),
      ]),
      eventReferences: v.optional(
        v.intersect([
          EventReferenceListSchema,
          v.pipe(v.any(), v.description('A list of references in a <code>TimelineEvent</code>.')),
        ]),
      ),
      eventTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time that the event occurred.')),
      ]),
      eventType: v.intersect([
        TimelineEventTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of event that occurred. Currently Incident Manager supports only the <code>Custom Event</code> type.',
          ),
        ),
      ]),
      eventUpdatedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time that the timeline event was last updated.')),
      ]),
      incidentRecordArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the incident that the event occurred during.',
          ),
        ),
      ]),
    }),
    v.description('A significant event that happened during the incident. '),
  ),
  v.metadata({ ref: 'TimelineEvent' }),
)

export type TimelineEvent = v.InferOutput<typeof TimelineEventSchema>

export const GetTimelineEventOutputSchema = v.pipe(
  v.object({
    event: v.intersect([
      TimelineEventSchema,
      v.pipe(v.any(), v.description('Details about the timeline event.')),
    ]),
  }),
  v.metadata({ ref: 'GetTimelineEventOutput' }),
)

export type GetTimelineEventOutput = v.InferOutput<typeof GetTimelineEventOutputSchema>

export const IncidentRecordSummarySchema = v.pipe(
  v.pipe(
    v.object({
      arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the incident.')),
      ]),
      creationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time the incident was created.')),
      ]),
      impact: v.intersect([
        ImpactSchema,
        v.pipe(v.any(), v.description('Defines the impact to customers and applications.')),
      ]),
      incidentRecordSource: v.intersect([
        IncidentRecordSourceSchema,
        v.pipe(v.any(), v.description('What caused Incident Manager to create the incident.')),
      ]),
      resolvedTime: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time the incident was resolved.')),
        ]),
      ),
      status: v.intersect([
        IncidentRecordStatusSchema,
        v.pipe(v.any(), v.description('The current status of the incident.')),
      ]),
      title: v.intersect([
        IncidentTitleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The title of the incident. This value is either provided by the response plan or overwritten on creation.',
          ),
        ),
      ]),
    }),
    v.description('Details describing an incident record.'),
  ),
  v.metadata({ ref: 'IncidentRecordSummary' }),
)

export type IncidentRecordSummary = v.InferOutput<typeof IncidentRecordSummarySchema>

export const IncidentRecordSummaryListSchema = v.pipe(
  v.pipe(v.array(IncidentRecordSummarySchema), v.minLength(0), v.maxLength(100)),
  v.metadata({ ref: 'IncidentRecordSummaryList' }),
)

export type IncidentRecordSummaryList = v.InferOutput<typeof IncidentRecordSummaryListSchema>

export const ListIncidentRecordsOutputSchema = v.pipe(
  v.object({
    incidentRecordSummaries: v.intersect([
      IncidentRecordSummaryListSchema,
      v.pipe(v.any(), v.description('The details of each listed incident record.')),
    ]),
    nextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description('The pagination token to continue to the next page of results.'),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListIncidentRecordsOutput' }),
)

export type ListIncidentRecordsOutput = v.InferOutput<typeof ListIncidentRecordsOutputSchema>

export const IntegerSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Integer' }))

export type Integer = v.InferOutput<typeof IntegerSchema>

export const IntegerListSchema = v.pipe(
  v.pipe(v.array(IntegerSchema), v.minLength(0), v.maxLength(100)),
  v.metadata({ ref: 'IntegerList' }),
)

export type IntegerList = v.InferOutput<typeof IntegerListSchema>

export const StringListMemberStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)),
  v.metadata({ ref: 'StringListMemberString' }),
)

export type StringListMemberString = v.InferOutput<typeof StringListMemberStringSchema>

export const StringListSchema = v.pipe(
  v.pipe(v.array(StringListMemberStringSchema), v.minLength(0), v.maxLength(100)),
  v.metadata({ ref: 'StringList' }),
)

export type StringList = v.InferOutput<typeof StringListSchema>

export const AttributeValueListSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        integerValues: v.intersect([
          IntegerListSchema,
          v.pipe(v.any(), v.description('The list of integer values that the filter matches.')),
        ]),
        stringValues: v.intersect([
          StringListSchema,
          v.pipe(v.any(), v.description('The list of string values that the filter matches.')),
        ]),
      }),
    ),
    v.description('Use the AttributeValueList to filter by string or integer values.'),
  ),
  v.metadata({ ref: 'AttributeValueList' }),
)

export type AttributeValueList = v.InferOutput<typeof AttributeValueListSchema>

export const ConditionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        after: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('After the specified timestamp.')),
        ]),
        before: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('Before the specified timestamp')),
        ]),
        equals: v.intersect([
          AttributeValueListSchema,
          v.pipe(v.any(), v.description('The value is equal to the provided string or integer. ')),
        ]),
      }),
    ),
    v.description(
      'A conditional statement with which to compare a value, after a timestamp, before a timestamp, or equal to a string or integer. If multiple conditions are specified, the conditionals become an <code>AND</code>ed statement. If multiple values are specified for a conditional, the values are <code>OR</code>d.',
    ),
  ),
  v.metadata({ ref: 'Condition' }),
)

export type Condition = v.InferOutput<typeof ConditionSchema>

export const FilterKeyStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(50)),
  v.metadata({ ref: 'FilterKeyString' }),
)

export type FilterKeyString = v.InferOutput<typeof FilterKeyStringSchema>

export const FilterSchema = v.pipe(
  v.pipe(
    v.object({
      condition: v.intersect([
        ConditionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The condition accepts before or after a specified time, equal to a string, or equal to an integer.',
          ),
        ),
      ]),
      key: v.intersect([
        FilterKeyStringSchema,
        v.pipe(v.any(), v.description("The key that you're filtering on.")),
      ]),
    }),
    v.description('Filter the selection by using a condition.'),
  ),
  v.metadata({ ref: 'Filter' }),
)

export type Filter = v.InferOutput<typeof FilterSchema>

export const ItemTypeSchema = v.pipe(
  v.picklist([
    'ANALYSIS',
    'INCIDENT',
    'METRIC',
    'PARENT',
    'ATTACHMENT',
    'OTHER',
    'AUTOMATION',
    'INVOLVED_RESOURCE',
    'TASK',
  ]),
  v.metadata({ ref: 'ItemType' }),
)

export type ItemType = v.InferOutput<typeof ItemTypeSchema>

export const MetricDefinitionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(4000)),
  v.metadata({ ref: 'MetricDefinition' }),
)

export type MetricDefinition = v.InferOutput<typeof MetricDefinitionSchema>

export const PagerDutyIncidentDetailIdStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
  v.metadata({ ref: 'PagerDutyIncidentDetailIdString' }),
)

export type PagerDutyIncidentDetailIdString = v.InferOutput<
  typeof PagerDutyIncidentDetailIdStringSchema
>

export const PagerDutyIncidentDetailSecretIdStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
  v.metadata({ ref: 'PagerDutyIncidentDetailSecretIdString' }),
)

export type PagerDutyIncidentDetailSecretIdString = v.InferOutput<
  typeof PagerDutyIncidentDetailSecretIdStringSchema
>

export const PagerDutyIncidentDetailSchema = v.pipe(
  v.pipe(
    v.object({
      autoResolve: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether to resolve the PagerDuty incident when you resolve the associated Incident Manager incident.',
            ),
          ),
        ]),
      ),
      id: v.intersect([
        PagerDutyIncidentDetailIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the incident associated with the PagerDuty service for the response plan.',
          ),
        ),
      ]),
      secretId: v.optional(
        v.intersect([
          PagerDutyIncidentDetailSecretIdStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID of the Amazon Web Services Secrets Manager secret that stores your PagerDuty key, either a General Access REST API Key or User Token REST API Key, and other user credentials.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Details about the PagerDuty incident associated with an incident created by an Incident Manager response plan.',
    ),
  ),
  v.metadata({ ref: 'PagerDutyIncidentDetail' }),
)

export type PagerDutyIncidentDetail = v.InferOutput<typeof PagerDutyIncidentDetailSchema>

export const UrlSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)),
  v.metadata({ ref: 'Url' }),
)

export type Url = v.InferOutput<typeof UrlSchema>

export const ItemValueSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        arn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the related item, if the related item is an Amazon resource.',
            ),
          ),
        ]),
        metricDefinition: v.intersect([
          MetricDefinitionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The metric definition, if the related item is a metric in Amazon CloudWatch.',
            ),
          ),
        ]),
        pagerDutyIncidentDetail: v.intersect([
          PagerDutyIncidentDetailSchema,
          v.pipe(
            v.any(),
            v.description(
              'Details about an incident that is associated with a PagerDuty incident.',
            ),
          ),
        ]),
        url: v.intersect([
          UrlSchema,
          v.pipe(
            v.any(),
            v.description('The URL, if the related item is a non-Amazon Web Services resource.'),
          ),
        ]),
      }),
    ),
    v.description('Describes a related item.'),
  ),
  v.metadata({ ref: 'ItemValue' }),
)

export type ItemValue = v.InferOutput<typeof ItemValueSchema>

export const ItemIdentifierSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.intersect([
        ItemTypeSchema,
        v.pipe(v.any(), v.description('The type of related item. ')),
      ]),
      value: v.intersect([
        ItemValueSchema,
        v.pipe(v.any(), v.description('Details about the related item.')),
      ]),
    }),
    v.description('Details and type of a related item.'),
  ),
  v.metadata({ ref: 'ItemIdentifier' }),
)

export type ItemIdentifier = v.InferOutput<typeof ItemIdentifierSchema>

export const RelatedItemTitleStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200)),
  v.metadata({ ref: 'RelatedItemTitleString' }),
)

export type RelatedItemTitleString = v.InferOutput<typeof RelatedItemTitleStringSchema>

export const RelatedItemSchema = v.pipe(
  v.pipe(
    v.object({
      generatedId: v.optional(
        v.intersect([
          GeneratedIdSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>A unique ID for a <code>RelatedItem</code>.</p> <important> <p>Don't specify this parameter when you add a <code>RelatedItem</code> by using the <a>UpdateRelatedItems</a> API action.</p> </important>",
            ),
          ),
        ]),
      ),
      identifier: v.intersect([
        ItemIdentifierSchema,
        v.pipe(v.any(), v.description('Details about the related item.')),
      ]),
      title: v.optional(
        v.intersect([
          RelatedItemTitleStringSchema,
          v.pipe(v.any(), v.description('The title of the related item.')),
        ]),
      ),
    }),
    v.description('Resources that responders use to triage and mitigate the incident.'),
  ),
  v.metadata({ ref: 'RelatedItem' }),
)

export type RelatedItem = v.InferOutput<typeof RelatedItemSchema>

export const RelatedItemListSchema = v.pipe(
  v.pipe(v.array(RelatedItemSchema), v.minLength(0), v.maxLength(100)),
  v.metadata({ ref: 'RelatedItemList' }),
)

export type RelatedItemList = v.InferOutput<typeof RelatedItemListSchema>

export const ListRelatedItemsOutputSchema = v.pipe(
  v.object({
    nextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description('The pagination token to continue to the next page of results.'),
        ),
      ]),
    ),
    relatedItems: v.intersect([
      RelatedItemListSchema,
      v.pipe(v.any(), v.description('Details about each related item.')),
    ]),
  }),
  v.metadata({ ref: 'ListRelatedItemsOutput' }),
)

export type ListRelatedItemsOutput = v.InferOutput<typeof ListRelatedItemsOutputSchema>

export const ReplicationSetArnListSchema = v.pipe(
  v.array(ArnSchema),
  v.metadata({ ref: 'ReplicationSetArnList' }),
)

export type ReplicationSetArnList = v.InferOutput<typeof ReplicationSetArnListSchema>

export const ListReplicationSetsOutputSchema = v.pipe(
  v.object({
    nextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description('The pagination token to continue to the next page of results.'),
        ),
      ]),
    ),
    replicationSetArns: v.intersect([
      ReplicationSetArnListSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the list replication set.')),
    ]),
  }),
  v.metadata({ ref: 'ListReplicationSetsOutput' }),
)

export type ListReplicationSetsOutput = v.InferOutput<typeof ListReplicationSetsOutputSchema>

export const ResponsePlanSummarySchema = v.pipe(
  v.pipe(
    v.object({
      arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the response plan.')),
      ]),
      displayName: v.optional(
        v.intersect([
          ResponsePlanDisplayNameSchema,
          v.pipe(
            v.any(),
            v.description('The human readable name of the response plan. This can include spaces.'),
          ),
        ]),
      ),
      name: v.intersect([
        ResponsePlanNameSchema,
        v.pipe(v.any(), v.description("The name of the response plan. This can't include spaces.")),
      ]),
    }),
    v.description('Details of the response plan that are used when creating an incident.'),
  ),
  v.metadata({ ref: 'ResponsePlanSummary' }),
)

export type ResponsePlanSummary = v.InferOutput<typeof ResponsePlanSummarySchema>

export const ResponsePlanSummaryListSchema = v.pipe(
  v.pipe(v.array(ResponsePlanSummarySchema), v.minLength(0), v.maxLength(100)),
  v.metadata({ ref: 'ResponsePlanSummaryList' }),
)

export type ResponsePlanSummaryList = v.InferOutput<typeof ResponsePlanSummaryListSchema>

export const ListResponsePlansOutputSchema = v.pipe(
  v.object({
    nextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description('The pagination token to continue to the next page of results.'),
        ),
      ]),
    ),
    responsePlanSummaries: v.intersect([
      ResponsePlanSummaryListSchema,
      v.pipe(v.any(), v.description('Details of each response plan.')),
    ]),
  }),
  v.metadata({ ref: 'ListResponsePlansOutput' }),
)

export type ListResponsePlansOutput = v.InferOutput<typeof ListResponsePlansOutputSchema>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.object({
    tags: v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('A list of tags for the response plan.')),
    ]),
  }),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const EventSummarySchema = v.pipe(
  v.pipe(
    v.object({
      eventId: v.intersect([UUIDSchema, v.pipe(v.any(), v.description('The timeline event ID.'))]),
      eventReferences: v.optional(
        v.intersect([
          EventReferenceListSchema,
          v.pipe(v.any(), v.description('A list of references in a <code>TimelineEvent</code>.')),
        ]),
      ),
      eventTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time that the event occurred.')),
      ]),
      eventType: v.intersect([
        TimelineEventTypeSchema,
        v.pipe(
          v.any(),
          v.description('The type of event. The timeline event must be <code>Custom Event</code>.'),
        ),
      ]),
      eventUpdatedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time that the timeline event was last updated.')),
      ]),
      incidentRecordArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the incident that the event happened during.',
          ),
        ),
      ]),
    }),
    v.description('Details about a timeline event during an incident.'),
  ),
  v.metadata({ ref: 'EventSummary' }),
)

export type EventSummary = v.InferOutput<typeof EventSummarySchema>

export const EventSummaryListSchema = v.pipe(
  v.pipe(v.array(EventSummarySchema), v.minLength(0), v.maxLength(100)),
  v.metadata({ ref: 'EventSummaryList' }),
)

export type EventSummaryList = v.InferOutput<typeof EventSummaryListSchema>

export const ListTimelineEventsOutputSchema = v.pipe(
  v.object({
    eventSummaries: v.intersect([
      EventSummaryListSchema,
      v.pipe(v.any(), v.description('Details about each event that occurred during the incident.')),
    ]),
    nextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description('The pagination token to continue to the next page of results.'),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListTimelineEventsOutput' }),
)

export type ListTimelineEventsOutput = v.InferOutput<typeof ListTimelineEventsOutputSchema>

export const PutResourcePolicyOutputSchema = v.pipe(
  v.object({
    policyId: v.intersect([
      PolicyIdSchema,
      v.pipe(v.any(), v.description('The ID of the resource policy.')),
    ]),
  }),
  v.metadata({ ref: 'PutResourcePolicyOutput' }),
)

export type PutResourcePolicyOutput = v.InferOutput<typeof PutResourcePolicyOutputSchema>

export const StartIncidentOutputSchema = v.pipe(
  v.object({
    incidentRecordArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the newly created incident record.')),
    ]),
  }),
  v.metadata({ ref: 'StartIncidentOutput' }),
)

export type StartIncidentOutput = v.InferOutput<typeof StartIncidentOutputSchema>

export const RawDataSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(10000)),
  v.metadata({ ref: 'RawData' }),
)

export type RawData = v.InferOutput<typeof RawDataSchema>

export const TagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'TagResourceResponse' }),
)

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceResponse' }),
)

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeySchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^(?!aws:)[A-Za-z0-9 _=@:.+-\/]+$/),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const UpdateDeletionProtectionOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateDeletionProtectionOutput' }),
)

export type UpdateDeletionProtectionOutput = v.InferOutput<
  typeof UpdateDeletionProtectionOutputSchema
>

export const UpdateIncidentRecordOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateIncidentRecordOutput' }),
)

export type UpdateIncidentRecordOutput = v.InferOutput<typeof UpdateIncidentRecordOutputSchema>

export const UpdateRelatedItemsOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateRelatedItemsOutput' }),
)

export type UpdateRelatedItemsOutput = v.InferOutput<typeof UpdateRelatedItemsOutputSchema>

export const UpdateReplicationSetOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateReplicationSetOutput' }),
)

export type UpdateReplicationSetOutput = v.InferOutput<typeof UpdateReplicationSetOutputSchema>

export const RegionNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(20)),
  v.metadata({ ref: 'RegionName' }),
)

export type RegionName = v.InferOutput<typeof RegionNameSchema>

export const AddRegionActionSchema = v.pipe(
  v.pipe(
    v.object({
      regionName: v.intersect([
        RegionNameSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Web Services Region name to add to the replication set.'),
        ),
      ]),
      sseKmsKeyId: v.optional(
        v.intersect([
          SseKmsKeySchema,
          v.pipe(v.any(), v.description('The KMS key ID to use to encrypt your replication set.')),
        ]),
      ),
    }),
    v.description(
      'Defines the Amazon Web Services Region and KMS key to add to the replication set. ',
    ),
  ),
  v.metadata({ ref: 'AddRegionAction' }),
)

export type AddRegionAction = v.InferOutput<typeof AddRegionActionSchema>

export const DeleteRegionActionSchema = v.pipe(
  v.pipe(
    v.object({
      regionName: v.intersect([
        RegionNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "The name of the Amazon Web Services Region you're deleting from the replication set.",
          ),
        ),
      ]),
    }),
    v.description(
      "Defines the information about the Amazon Web Services Region you're deleting from your replication set.",
    ),
  ),
  v.metadata({ ref: 'DeleteRegionAction' }),
)

export type DeleteRegionAction = v.InferOutput<typeof DeleteRegionActionSchema>

export const UpdateReplicationSetActionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        addRegionAction: v.intersect([
          AddRegionActionSchema,
          v.pipe(
            v.any(),
            v.description(
              "Details about the Amazon Web Services Region that you're adding to the replication set.",
            ),
          ),
        ]),
        deleteRegionAction: v.intersect([
          DeleteRegionActionSchema,
          v.pipe(
            v.any(),
            v.description(
              "Details about the Amazon Web Services Region that you're deleting to the replication set.",
            ),
          ),
        ]),
      }),
    ),
    v.description('Details used when updating the replication set.'),
  ),
  v.metadata({ ref: 'UpdateReplicationSetAction' }),
)

export type UpdateReplicationSetAction = v.InferOutput<typeof UpdateReplicationSetActionSchema>

export const UpdateResponsePlanOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateResponsePlanOutput' }),
)

export type UpdateResponsePlanOutput = v.InferOutput<typeof UpdateResponsePlanOutputSchema>

export const UpdateTimelineEventOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateTimelineEventOutput' }),
)

export type UpdateTimelineEventOutput = v.InferOutput<typeof UpdateTimelineEventOutputSchema>

export const ClientTokenSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128)),
  v.metadata({ ref: 'ClientToken' }),
)

export type ClientToken = v.InferOutput<typeof ClientTokenSchema>

export const RegionMapInputSchema = v.pipe(
  v.record(v.string(), RegionMapInputValueSchema),
  v.metadata({ ref: 'RegionMapInput' }),
)

export type RegionMapInput = v.InferOutput<typeof RegionMapInputSchema>

export const CreateReplicationSetInputSchema = v.pipe(
  v.object({
    clientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that ensures that the operation is called only once with the specified details.',
          ),
        ),
      ]),
    ),
    regions: v.intersect([
      RegionMapInputSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Regions that Incident Manager replicates your data to. You can have up to three Regions in your replication set.',
        ),
      ),
    ]),
    tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('A list of tags to add to the replication set.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateReplicationSetInput' }),
)

export type CreateReplicationSetInput = v.InferOutput<typeof CreateReplicationSetInputSchema>

export const CreateResponsePlanInputSchema = v.pipe(
  v.object({
    actions: v.optional(
      v.intersect([
        ActionsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The actions that the response plan starts at the beginning of an incident.',
          ),
        ),
      ]),
    ),
    chatChannel: v.optional(
      v.intersect([
        ChatChannelSchema,
        v.pipe(
          v.any(),
          v.description('The Chatbot chat channel used for collaboration during an incident.'),
        ),
      ]),
    ),
    clientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token ensuring that the operation is called only once with the specified details.',
          ),
        ),
      ]),
    ),
    displayName: v.optional(
      v.intersect([
        ResponsePlanDisplayNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The long format of the response plan name. This field can contain spaces.',
          ),
        ),
      ]),
    ),
    engagements: v.optional(
      v.intersect([
        EngagementSetSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) for the contacts and escalation plans that the response plan engages during an incident.',
          ),
        ),
      ]),
    ),
    incidentTemplate: v.intersect([
      IncidentTemplateSchema,
      v.pipe(
        v.any(),
        v.description('Details used to create an incident when using this response plan.'),
      ),
    ]),
    integrations: v.optional(
      v.intersect([
        IntegrationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about third-party services integrated into the response plan.',
          ),
        ),
      ]),
    ),
    name: v.intersect([
      ResponsePlanNameSchema,
      v.pipe(
        v.any(),
        v.description("The short format name of the response plan. Can't include spaces."),
      ),
    ]),
    tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('A list of tags that you are adding to the response plan.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateResponsePlanInput' }),
)

export type CreateResponsePlanInput = v.InferOutput<typeof CreateResponsePlanInputSchema>

export const CreateTimelineEventInputSchema = v.pipe(
  v.object({
    clientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that ensures that a client calls the action only once with the specified details.',
          ),
        ),
      ]),
    ),
    eventData: v.intersect([
      EventDataSchema,
      v.pipe(v.any(), v.description('A short description of the event.')),
    ]),
    eventReferences: v.optional(
      v.intersect([
        EventReferenceListSchema,
        v.pipe(
          v.any(),
          v.description(
            "Adds one or more references to the <code>TimelineEvent</code>. A reference is an Amazon Web Services resource involved or associated with the incident. To specify a reference, enter its Amazon Resource Name (ARN). You can also specify a related item associated with a resource. For example, to specify an Amazon DynamoDB (DynamoDB) table as a resource, use the table's ARN. You can also specify an Amazon CloudWatch metric associated with the DynamoDB table as a related item.",
          ),
        ),
      ]),
    ),
    eventTime: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time that the event occurred.')),
    ]),
    eventType: v.intersect([
      TimelineEventTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of event. You can create timeline events of type <code>Custom Event</code>.',
        ),
      ),
    ]),
    incidentRecordArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the incident record that the action adds the incident to.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateTimelineEventInput' }),
)

export type CreateTimelineEventInput = v.InferOutput<typeof CreateTimelineEventInputSchema>

export const DeleteIncidentRecordInputSchema = v.pipe(
  v.object({
    arn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the incident record you are deleting.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteIncidentRecordInput' }),
)

export type DeleteIncidentRecordInput = v.InferOutput<typeof DeleteIncidentRecordInputSchema>

export const DeleteReplicationSetInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteReplicationSetInput' }),
)

export type DeleteReplicationSetInput = v.InferOutput<typeof DeleteReplicationSetInputSchema>

export const DeleteResourcePolicyInputSchema = v.pipe(
  v.object({
    policyId: v.intersect([
      PolicyIdSchema,
      v.pipe(v.any(), v.description("The ID of the resource policy you're deleting.")),
    ]),
    resourceArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          "The Amazon Resource Name (ARN) of the resource you're deleting the policy from.",
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteResourcePolicyInput' }),
)

export type DeleteResourcePolicyInput = v.InferOutput<typeof DeleteResourcePolicyInputSchema>

export const DeleteResponsePlanInputSchema = v.pipe(
  v.object({
    arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the response plan.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteResponsePlanInput' }),
)

export type DeleteResponsePlanInput = v.InferOutput<typeof DeleteResponsePlanInputSchema>

export const DeleteTimelineEventInputSchema = v.pipe(
  v.object({
    eventId: v.intersect([
      UUIDSchema,
      v.pipe(
        v.any(),
        v.description(
          "The ID of the event to update. You can use <code>ListTimelineEvents</code> to find an event's ID.",
        ),
      ),
    ]),
    incidentRecordArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the incident that includes the timeline event.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteTimelineEventInput' }),
)

export type DeleteTimelineEventInput = v.InferOutput<typeof DeleteTimelineEventInputSchema>

export const DynamicSsmParametersKeyStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  v.metadata({ ref: 'DynamicSsmParametersKeyString' }),
)

export type DynamicSsmParametersKeyString = v.InferOutput<
  typeof DynamicSsmParametersKeyStringSchema
>

export const FilterListSchema = v.pipe(
  v.pipe(v.array(FilterSchema), v.minLength(0), v.maxLength(5)),
  v.metadata({ ref: 'FilterList' }),
)

export type FilterList = v.InferOutput<typeof FilterListSchema>

export const GetIncidentRecordInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetIncidentRecordInput' }),
)

export type GetIncidentRecordInput = v.InferOutput<typeof GetIncidentRecordInputSchema>

export const GetReplicationSetInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetReplicationSetInput' }),
)

export type GetReplicationSetInput = v.InferOutput<typeof GetReplicationSetInputSchema>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'MaxResults' }),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const GetResourcePoliciesInputSchema = v.pipe(
  v.partial(
    v.object({
      maxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of resource policies to display for each page of results.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description('The pagination token to continue to the next page of results.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetResourcePoliciesInput' }),
)

export type GetResourcePoliciesInput = v.InferOutput<typeof GetResourcePoliciesInputSchema>

export const GetResponsePlanInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetResponsePlanInput' }),
)

export type GetResponsePlanInput = v.InferOutput<typeof GetResponsePlanInputSchema>

export const GetTimelineEventInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetTimelineEventInput' }),
)

export type GetTimelineEventInput = v.InferOutput<typeof GetTimelineEventInputSchema>

export const ListIncidentRecordsInputSchema = v.pipe(
  v.partial(
    v.object({
      filters: v.intersect([
        FilterListSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Filters the list of incident records you want to search through. You can filter on the following keys:</p> <ul> <li> <p> <code>creationTime</code> </p> </li> <li> <p> <code>impact</code> </p> </li> <li> <p> <code>status</code> </p> </li> <li> <p> <code>createdBy</code> </p> </li> </ul> <p>Note the following when when you use Filters:</p> <ul> <li> <p>If you don't specify a Filter, the response includes all incident records.</p> </li> <li> <p>If you specify more than one filter in a single request, the response returns incident records that match all filters.</p> </li> <li> <p>If you specify a filter with more than one value, the response returns incident records that match any of the values provided.</p> </li> </ul>",
          ),
        ),
      ]),
      maxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(v.any(), v.description('The maximum number of results per page.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description('The pagination token to continue to the next page of results.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListIncidentRecordsInput' }),
)

export type ListIncidentRecordsInput = v.InferOutput<typeof ListIncidentRecordsInputSchema>

export const ListRelatedItemsInputSchema = v.pipe(
  v.object({
    incidentRecordArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the incident record containing the listed related items.',
        ),
      ),
    ]),
    maxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(v.any(), v.description('The maximum number of related items per page.')),
      ]),
    ),
    nextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description('The pagination token to continue to the next page of results.'),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListRelatedItemsInput' }),
)

export type ListRelatedItemsInput = v.InferOutput<typeof ListRelatedItemsInputSchema>

export const ListReplicationSetsInputSchema = v.pipe(
  v.partial(
    v.object({
      maxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(v.any(), v.description('The maximum number of results per page. ')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description('The pagination token to continue to the next page of results.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListReplicationSetsInput' }),
)

export type ListReplicationSetsInput = v.InferOutput<typeof ListReplicationSetsInputSchema>

export const ListResponsePlansInputSchema = v.pipe(
  v.partial(
    v.object({
      maxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(v.any(), v.description('The maximum number of response plans per page.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description('The pagination token to continue to the next page of results.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListResponsePlansInput' }),
)

export type ListResponsePlansInput = v.InferOutput<typeof ListResponsePlansInputSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const TimelineEventSortSchema = v.pipe(
  v.literal('EVENT_TIME'),
  v.metadata({ ref: 'TimelineEventSort' }),
)

export type TimelineEventSort = v.InferOutput<typeof TimelineEventSortSchema>

export const SortOrderSchema = v.pipe(
  v.picklist(['ASCENDING', 'DESCENDING']),
  v.metadata({ ref: 'SortOrder' }),
)

export type SortOrder = v.InferOutput<typeof SortOrderSchema>

export const ListTimelineEventsInputSchema = v.pipe(
  v.object({
    filters: v.optional(
      v.intersect([
        FilterListSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Filters the timeline events based on the provided conditional values. You can filter timeline events with the following keys:</p> <ul> <li> <p> <code>eventTime</code> </p> </li> <li> <p> <code>eventType</code> </p> </li> </ul> <p>Note the following when deciding how to use Filters:</p> <ul> <li> <p>If you don't specify a Filter, the response includes all timeline events.</p> </li> <li> <p>If you specify more than one filter in a single request, the response returns timeline events that match all filters.</p> </li> <li> <p>If you specify a filter with more than one value, the response returns timeline events that match any of the values provided.</p> </li> </ul>",
          ),
        ),
      ]),
    ),
    incidentRecordArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the incident that includes the timeline event.',
        ),
      ),
    ]),
    maxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(v.any(), v.description('The maximum number of results per page.')),
      ]),
    ),
    nextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description('The pagination token to continue to the next page of results.'),
        ),
      ]),
    ),
    sortBy: v.optional(
      v.intersect([
        TimelineEventSortSchema,
        v.pipe(v.any(), v.description('Sort timeline events by the specified key value pair.')),
      ]),
    ),
    sortOrder: v.optional(
      v.intersect([
        SortOrderSchema,
        v.pipe(
          v.any(),
          v.description(
            'Sorts the order of timeline events by the value specified in the <code>sortBy</code> field.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListTimelineEventsInput' }),
)

export type ListTimelineEventsInput = v.InferOutput<typeof ListTimelineEventsInputSchema>

export const PutResourcePolicyInputSchema = v.pipe(
  v.object({
    policy: v.intersect([
      PolicySchema,
      v.pipe(v.any(), v.description('Details of the resource policy.')),
    ]),
    resourceArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the response plan to add the resource policy to.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'PutResourcePolicyInput' }),
)

export type PutResourcePolicyInput = v.InferOutput<typeof PutResourcePolicyInputSchema>

export const RelatedItemsUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        itemToAdd: v.intersect([
          RelatedItemSchema,
          v.pipe(v.any(), v.description("Details about the related item you're adding.")),
        ]),
        itemToRemove: v.intersect([
          ItemIdentifierSchema,
          v.pipe(v.any(), v.description("Details about the related item you're deleting.")),
        ]),
      }),
    ),
    v.description("Details about the related item you're adding."),
  ),
  v.metadata({ ref: 'RelatedItemsUpdate' }),
)

export type RelatedItemsUpdate = v.InferOutput<typeof RelatedItemsUpdateSchema>

export const SsmParametersKeyStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  v.metadata({ ref: 'SsmParametersKeyString' }),
)

export type SsmParametersKeyString = v.InferOutput<typeof SsmParametersKeyStringSchema>

export const TriggerDetailsSchema = v.pipe(
  v.pipe(
    v.object({
      rawData: v.optional(
        v.intersect([
          RawDataSchema,
          v.pipe(
            v.any(),
            v.description(
              'Raw data passed from either Amazon EventBridge, Amazon CloudWatch, or Incident Manager when an incident is created.',
            ),
          ),
        ]),
      ),
      source: v.intersect([
        IncidentSourceSchema,
        v.pipe(
          v.any(),
          v.description(
            'Identifies the service that sourced the event. All events sourced from within Amazon Web Services begin with "<code>aws.</code>" Customer-generated events can have any value here, as long as it doesn\'t begin with "<code>aws.</code>" We recommend the use of Java package-name style reverse domain-name strings. ',
          ),
        ),
      ]),
      timestamp: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time that the incident was detected.')),
      ]),
      triggerArn: v.optional(
        v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the source that detected the incident.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Details about what caused the incident to be created in Incident Manager.'),
  ),
  v.metadata({ ref: 'TriggerDetails' }),
)

export type TriggerDetails = v.InferOutput<typeof TriggerDetailsSchema>

export const StartIncidentInputSchema = v.pipe(
  v.object({
    clientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token ensuring that the operation is called only once with the specified details.',
          ),
        ),
      ]),
    ),
    impact: v.optional(
      v.intersect([
        ImpactSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Defines the impact to the customers. Providing an impact overwrites the impact provided by a response plan.</p> <p class="title"> <b>Possible impacts:</b> </p> <ul> <li> <p> <code>1</code> - Critical impact, this typically relates to full application failure that impacts many to all customers. </p> </li> <li> <p> <code>2</code> - High impact, partial application failure with impact to many customers.</p> </li> <li> <p> <code>3</code> - Medium impact, the application is providing reduced service to customers.</p> </li> <li> <p> <code>4</code> - Low impact, customer might aren\'t impacted by the problem yet.</p> </li> <li> <p> <code>5</code> - No impact, customers aren\'t currently impacted but urgent action is needed to avoid impact.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    relatedItems: v.optional(
      v.intersect([
        RelatedItemListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Add related items to the incident for other responders to use. Related items are Amazon Web Services resources, external links, or files uploaded to an Amazon S3 bucket. ',
          ),
        ),
      ]),
    ),
    responsePlanArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the response plan that pre-defines summary, chat channels, Amazon SNS topics, runbooks, title, and impact of the incident. ',
        ),
      ),
    ]),
    title: v.optional(
      v.intersect([
        IncidentTitleSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provide a title for the incident. Providing a title overwrites the title provided by the response plan. ',
          ),
        ),
      ]),
    ),
    triggerDetails: v.optional(
      v.intersect([
        TriggerDetailsSchema,
        v.pipe(
          v.any(),
          v.description('Details of what created the incident record in Incident Manager.'),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'StartIncidentInput' }),
)

export type StartIncidentInput = v.InferOutput<typeof StartIncidentInputSchema>

export const TagKeyListSchema = v.pipe(
  v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'TagKeyList' }),
)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagMapUpdateSchema = v.pipe(
  v.record(v.string(), TagValueSchema),
  v.metadata({ ref: 'TagMapUpdate' }),
)

export type TagMapUpdate = v.InferOutput<typeof TagMapUpdateSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    tags: v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('A list of tags to add to the response plan.')),
    ]),
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateDeletionProtectionInputSchema = v.pipe(
  v.object({
    arn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the replication set to update.'),
      ),
    ]),
    clientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that ensures that the operation is called only once with the specified details.',
          ),
        ),
      ]),
    ),
    deletionProtected: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description('Specifies if deletion protection is turned on or off in your account. '),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateDeletionProtectionInput' }),
)

export type UpdateDeletionProtectionInput = v.InferOutput<
  typeof UpdateDeletionProtectionInputSchema
>

export const UpdateIncidentRecordInputSchema = v.pipe(
  v.object({
    arn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the incident record you are updating.'),
      ),
    ]),
    chatChannel: v.optional(
      v.intersect([
        ChatChannelSchema,
        v.pipe(
          v.any(),
          v.description('The Chatbot chat channel where responders can collaborate.'),
        ),
      ]),
    ),
    clientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that ensures that a client calls the operation only once with the specified details.',
          ),
        ),
      ]),
    ),
    impact: v.optional(
      v.intersect([
        ImpactSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Defines the impact of the incident to customers and applications. If you provide an impact for an incident, it overwrites the impact provided by the response plan.</p> <p class="title"> <b>Possible impacts:</b> </p> <ul> <li> <p> <code>1</code> - Critical impact, full application failure that impacts many to all customers. </p> </li> <li> <p> <code>2</code> - High impact, partial application failure with impact to many customers.</p> </li> <li> <p> <code>3</code> - Medium impact, the application is providing reduced service to customers.</p> </li> <li> <p> <code>4</code> - Low impact, customer aren\'t impacted by the problem yet.</p> </li> <li> <p> <code>5</code> - No impact, customers aren\'t currently impacted but urgent action is needed to avoid impact.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    notificationTargets: v.optional(
      v.intersect([
        NotificationTargetSetSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon SNS targets that Incident Manager notifies when a client updates an incident.</p> <p>Using multiple SNS topics creates redundancy in the event that a Region is down during the incident.</p>',
          ),
        ),
      ]),
    ),
    status: v.optional(
      v.intersect([
        IncidentRecordStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the incident. Possible statuses are <code>Open</code> or <code>Resolved</code>.',
          ),
        ),
      ]),
    ),
    summary: v.optional(
      v.intersect([
        IncidentSummarySchema,
        v.pipe(
          v.any(),
          v.description('A longer description of what occurred during the incident.'),
        ),
      ]),
    ),
    title: v.optional(
      v.intersect([
        IncidentTitleSchema,
        v.pipe(v.any(), v.description('A brief description of the incident.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateIncidentRecordInput' }),
)

export type UpdateIncidentRecordInput = v.InferOutput<typeof UpdateIncidentRecordInputSchema>

export const UpdateRelatedItemsInputSchema = v.pipe(
  v.object({
    clientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that ensures that a client calls the operation only once with the specified details.',
          ),
        ),
      ]),
    ),
    incidentRecordArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the incident record that contains the related items that you update.',
        ),
      ),
    ]),
    relatedItemsUpdate: v.intersect([
      RelatedItemsUpdateSchema,
      v.pipe(
        v.any(),
        v.description('Details about the item that you are add to, or delete from, an incident.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateRelatedItemsInput' }),
)

export type UpdateRelatedItemsInput = v.InferOutput<typeof UpdateRelatedItemsInputSchema>

export const UpdateReplicationSetInputActionsListSchema = v.pipe(
  v.pipe(v.array(UpdateReplicationSetActionSchema), v.length(1)),
  v.metadata({ ref: 'UpdateReplicationSetInputActionsList' }),
)

export type UpdateReplicationSetInputActionsList = v.InferOutput<
  typeof UpdateReplicationSetInputActionsListSchema
>

export const UpdateReplicationSetInputSchema = v.pipe(
  v.object({
    actions: v.intersect([
      UpdateReplicationSetInputActionsListSchema,
      v.pipe(v.any(), v.description('An action to add or delete a Region.')),
    ]),
    arn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description("The Amazon Resource Name (ARN) of the replication set you're updating."),
      ),
    ]),
    clientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that ensures that the operation is called only once with the specified details.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateReplicationSetInput' }),
)

export type UpdateReplicationSetInput = v.InferOutput<typeof UpdateReplicationSetInputSchema>

export const UpdateResponsePlanInputSchema = v.pipe(
  v.object({
    actions: v.optional(
      v.intersect([
        ActionsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The actions that this response plan takes at the beginning of an incident.',
          ),
        ),
      ]),
    ),
    arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the response plan.')),
    ]),
    chatChannel: v.optional(
      v.intersect([
        ChatChannelSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Chatbot chat channel used for collaboration during an incident.</p> <p>Use the empty structure to remove the chat channel from the response plan.</p>',
          ),
        ),
      ]),
    ),
    clientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token ensuring that the operation is called only once with the specified details.',
          ),
        ),
      ]),
    ),
    displayName: v.optional(
      v.intersect([
        ResponsePlanDisplayNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "The long format name of the response plan. The display name can't contain spaces.",
          ),
        ),
      ]),
    ),
    engagements: v.optional(
      v.intersect([
        EngagementSetSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) for the contacts and escalation plans that the response plan engages during an incident.',
          ),
        ),
      ]),
    ),
    incidentTemplateDedupeString: v.optional(
      v.intersect([
        DedupeStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The string Incident Manager uses to prevent duplicate incidents from being created by the same incident in the same account.',
          ),
        ),
      ]),
    ),
    incidentTemplateImpact: v.optional(
      v.intersect([
        ImpactSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Defines the impact to the customers. Providing an impact overwrites the impact provided by a response plan.</p> <p class="title"> <b>Possible impacts:</b> </p> <ul> <li> <p> <code>5</code> - Severe impact</p> </li> <li> <p> <code>4</code> - High impact</p> </li> <li> <p> <code>3</code> - Medium impact</p> </li> <li> <p> <code>2</code> - Low impact</p> </li> <li> <p> <code>1</code> - No impact</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    incidentTemplateNotificationTargets: v.optional(
      v.intersect([
        NotificationTargetSetSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon SNS targets that are notified when updates are made to an incident.',
          ),
        ),
      ]),
    ),
    incidentTemplateSummary: v.optional(
      v.intersect([
        IncidentSummarySchema,
        v.pipe(
          v.any(),
          v.description(
            "A brief summary of the incident. This typically contains what has happened, what's currently happening, and next steps.",
          ),
        ),
      ]),
    ),
    incidentTemplateTags: v.optional(
      v.intersect([
        TagMapUpdateSchema,
        v.pipe(
          v.any(),
          v.description(
            'Tags to assign to the template. When the <code>StartIncident</code> API action is called, Incident Manager assigns the tags specified in the template to the incident. To call this action, you must also have permission to call the <code>TagResource</code> API action for the incident record resource.',
          ),
        ),
      ]),
    ),
    incidentTemplateTitle: v.optional(
      v.intersect([
        IncidentTitleSchema,
        v.pipe(
          v.any(),
          v.description("The short format name of the incident. The title can't contain spaces."),
        ),
      ]),
    ),
    integrations: v.optional(
      v.intersect([
        IntegrationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about third-party services integrated into the response plan.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateResponsePlanInput' }),
)

export type UpdateResponsePlanInput = v.InferOutput<typeof UpdateResponsePlanInputSchema>

export const UpdateTimelineEventInputSchema = v.pipe(
  v.object({
    clientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that ensures that a client calls the operation only once with the specified details.',
          ),
        ),
      ]),
    ),
    eventData: v.optional(
      v.intersect([
        EventDataSchema,
        v.pipe(v.any(), v.description('A short description of the event.')),
      ]),
    ),
    eventId: v.intersect([
      UUIDSchema,
      v.pipe(
        v.any(),
        v.description(
          "The ID of the event to update. You can use <code>ListTimelineEvents</code> to find an event's ID.",
        ),
      ),
    ]),
    eventReferences: v.optional(
      v.intersect([
        EventReferenceListSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Updates all existing references in a <code>TimelineEvent</code>. A reference is an Amazon Web Services resource involved or associated with the incident. To specify a reference, enter its Amazon Resource Name (ARN). You can also specify a related item associated with that resource. For example, to specify an Amazon DynamoDB (DynamoDB) table as a resource, use its ARN. You can also specify an Amazon CloudWatch metric associated with the DynamoDB table as a related item.</p> <important> <p>This update action overrides all existing references. If you want to keep existing references, you must specify them in the call. If you don't, this action removes any existing references and enters only new references.</p> </important>",
          ),
        ),
      ]),
    ),
    eventTime: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time that the event occurred.')),
      ]),
    ),
    eventType: v.optional(
      v.intersect([
        TimelineEventTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of event. You can update events of type <code>Custom Event</code>.',
          ),
        ),
      ]),
    ),
    incidentRecordArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the incident that includes the timeline event.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateTimelineEventInput' }),
)

export type UpdateTimelineEventInput = v.InferOutput<typeof UpdateTimelineEventInputSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
