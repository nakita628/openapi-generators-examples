import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ArnSchema = type('string')
  .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type Arn = typeof ArnSchema.infer

export const CreateReplicationSetOutputSchema = type({
  arn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the replication set. '),
  ),
})

export type CreateReplicationSetOutput = typeof CreateReplicationSetOutputSchema.infer

export const SseKmsKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type SseKmsKey = typeof SseKmsKeySchema.infer

export const RegionMapInputValueSchema = type({
  'sseKmsKeyId?': type(SseKmsKeySchema).and(
    type('unknown').describe('The KMS key used to encrypt the data in your replication set.'),
  ),
}).describe(
  "The mapping between a Amazon Web Services Region and the key that's used to encrypt the data.",
)

export type RegionMapInputValue = typeof RegionMapInputValueSchema.infer

export const TagValueSchema = type('string')
  .and(/^[A-Za-z0-9 _=@:.+-\/]*$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown')

export type ServiceQuotaExceededException = typeof ServiceQuotaExceededExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const CreateResponsePlanOutputSchema = type({
  arn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the response plan.'),
  ),
})

export type CreateResponsePlanOutput = typeof CreateResponsePlanOutputSchema.infer

export const SsmAutomationDocumentNameStringSchema = type('string').and(
  /^[a-zA-Z0-9_\-.:\/]{3,128}$/,
)

export type SsmAutomationDocumentNameString = typeof SsmAutomationDocumentNameStringSchema.infer

export const SsmAutomationDocumentVersionStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type SsmAutomationDocumentVersionString =
  typeof SsmAutomationDocumentVersionStringSchema.infer

export const VariableTypeSchema = type("'INCIDENT_RECORD_ARN' | 'INVOLVED_RESOURCES'")

export type VariableType = typeof VariableTypeSchema.infer

export const DynamicSsmParameterValueSchema = type({
  'variable?': type(VariableTypeSchema).and(
    type('unknown').describe(
      'Variable dynamic parameters. A parameter value is determined when an incident is created.',
    ),
  ),
}).describe('The dynamic SSM parameter value.')

export type DynamicSsmParameterValue = typeof DynamicSsmParameterValueSchema.infer

export const DynamicSsmParametersSchema = type({ '[string]': DynamicSsmParameterValueSchema })

export type DynamicSsmParameters = typeof DynamicSsmParametersSchema.infer

export const SsmParameterValuesMemberStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type SsmParameterValuesMemberString = typeof SsmParameterValuesMemberStringSchema.infer

export const SsmParameterValuesSchema = type(
  type(SsmParameterValuesMemberStringSchema).array(),
).and(type('0 <= unknown[] <= 100'))

export type SsmParameterValues = typeof SsmParameterValuesSchema.infer

export const SsmParametersSchema = type({ '[string]': SsmParameterValuesSchema })

export type SsmParameters = typeof SsmParametersSchema.infer

export const RoleArnSchema = type('string')
  .and(/^arn:aws(-cn|-us-gov)?:iam::([0-9]{12})?:role\/.+$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type RoleArn = typeof RoleArnSchema.infer

export const SsmTargetAccountSchema = type("'RESPONSE_PLAN_OWNER_ACCOUNT' | 'IMPACTED_ACCOUNT'")

export type SsmTargetAccount = typeof SsmTargetAccountSchema.infer

export const SsmAutomationSchema = type({
  documentName: type(SsmAutomationDocumentNameStringSchema).and(
    type('unknown').describe("The automation document's name."),
  ),
  'documentVersion?': type(SsmAutomationDocumentVersionStringSchema).and(
    type('unknown').describe("The automation document's version to use when running."),
  ),
  'dynamicParameters?': type(DynamicSsmParametersSchema).and(
    type('unknown').describe(
      'The key-value pair to resolve dynamic parameter values when processing a Systems Manager Automation runbook.',
    ),
  ),
  'parameters?': type(SsmParametersSchema).and(
    type('unknown').describe(
      'The key-value pair parameters to use when running the automation document.',
    ),
  ),
  roleArn: type(RoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the role that the automation document will assume when running commands.',
    ),
  ),
  'targetAccount?': type(SsmTargetAccountSchema).and(
    type('unknown').describe(
      'The account that the automation document will be run in. This can be in either the management account or an application account.',
    ),
  ),
}).describe(
  'Details about the Systems Manager automation document that will be used as a runbook during an incident.',
)

export type SsmAutomation = typeof SsmAutomationSchema.infer

export const ActionSchema = type({
  'ssmAutomation?': type(SsmAutomationSchema).and(
    type('unknown').describe(
      'The Systems Manager automation document to start as the runbook at the beginning of the incident.',
    ),
  ),
}).describe(
  'The action that starts at the beginning of an incident. The response plan defines the action.',
)

export type Action = typeof ActionSchema.infer

export const SnsArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type SnsArn = typeof SnsArnSchema.infer

export const ChatbotSnsConfigurationSetSchema = type(type(SnsArnSchema).array()).and(
  type('1 <= unknown[] <= 5'),
)

export type ChatbotSnsConfigurationSet = typeof ChatbotSnsConfigurationSetSchema.infer

export const EmptyChatChannelSchema = type({}).describe(
  'Used to remove the chat channel from an incident record or response plan.',
)

export type EmptyChatChannel = typeof EmptyChatChannelSchema.infer

export const SsmContactsArnSchema = type('string')
  .and(/^arn:aws(-cn|-us-gov)?:ssm-contacts:[a-z0-9-]*:([0-9]{12}):contact\/[a-z0-9_-]+$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type SsmContactsArn = typeof SsmContactsArnSchema.infer

export const DedupeStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type DedupeString = typeof DedupeStringSchema.infer

export const ImpactSchema = type('number.integer >= 1 & number.integer <= 5')

export type Impact = typeof ImpactSchema.infer

export const TagMapSchema = type({ '[string]': TagValueSchema })

export type TagMap = typeof TagMapSchema.infer

export const NotificationTargetItemSchema = type({
  'snsTopicArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the SNS topic.'),
  ),
}).describe('The SNS targets that are notified when updates are made to an incident.')

export type NotificationTargetItem = typeof NotificationTargetItemSchema.infer

export const NotificationTargetSetSchema = type(type(NotificationTargetItemSchema).array()).and(
  type('0 <= unknown[] <= 10'),
)

export type NotificationTargetSet = typeof NotificationTargetSetSchema.infer

export const IncidentSummarySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 8000 || ctx.mustBe('at most 8000 characters'))

export type IncidentSummary = typeof IncidentSummarySchema.infer

export const IncidentTitleSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type IncidentTitle = typeof IncidentTitleSchema.infer

export const PagerDutyConfigurationNameStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type PagerDutyConfigurationNameString = typeof PagerDutyConfigurationNameStringSchema.infer

export const PagerDutyIncidentConfigurationServiceIdStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type PagerDutyIncidentConfigurationServiceIdString =
  typeof PagerDutyIncidentConfigurationServiceIdStringSchema.infer

export const PagerDutyIncidentConfigurationSchema = type({
  serviceId: type(PagerDutyIncidentConfigurationServiceIdStringSchema).and(
    type('unknown').describe(
      'The ID of the PagerDuty service that the response plan associates with an incident when it launches.',
    ),
  ),
}).describe('Details about the PagerDuty service where the response plan creates an incident.')

export type PagerDutyIncidentConfiguration = typeof PagerDutyIncidentConfigurationSchema.infer

export const PagerDutyConfigurationSecretIdStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type PagerDutyConfigurationSecretIdString =
  typeof PagerDutyConfigurationSecretIdStringSchema.infer

export const PagerDutyConfigurationSchema = type({
  name: type(PagerDutyConfigurationNameStringSchema).and(
    type('unknown').describe('The name of the PagerDuty configuration.'),
  ),
  pagerDutyIncidentConfiguration: type(PagerDutyIncidentConfigurationSchema).and(
    type('unknown').describe(
      'Details about the PagerDuty service associated with the configuration.',
    ),
  ),
  secretId: type(PagerDutyConfigurationSecretIdStringSchema).and(
    type('unknown').describe(
      'The ID of the Amazon Web Services Secrets Manager secret that stores your PagerDuty key, either a General Access REST API Key or User Token REST API Key, and other user credentials.',
    ),
  ),
}).describe('Details about the PagerDuty configuration for a response plan.')

export type PagerDutyConfiguration = typeof PagerDutyConfigurationSchema.infer

export const IntegrationSchema = type({
  'pagerDutyConfiguration?': type(PagerDutyConfigurationSchema).and(
    type('unknown').describe(
      'Information about the PagerDuty service where the response plan creates an incident.',
    ),
  ),
}).describe('Information about third-party services integrated into a response plan.')

export type Integration = typeof IntegrationSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const UUIDSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type UUID = typeof UUIDSchema.infer

export const CreateTimelineEventOutputSchema = type({
  eventId: type(UUIDSchema).and(
    type('unknown').describe('The ID of the event for easy reference later. '),
  ),
  incidentRecordArn: type(ArnSchema).and(
    type('unknown').describe('The ARN of the incident record that you added the event to.'),
  ),
})

export type CreateTimelineEventOutput = typeof CreateTimelineEventOutputSchema.infer

export const GeneratedIdSchema = type('string')
  .and(
    /^related-item\/(ANALYSIS|INCIDENT|METRIC|PARENT|ATTACHMENT|OTHER|AUTOMATION|INVOLVED_RESOURCE|TASK)\/([0-9]|[A-F]){32}$/,
  )
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type GeneratedId = typeof GeneratedIdSchema.infer

export const EventReferenceSchema = type({
  'relatedItemId?': type(GeneratedIdSchema).and(
    type('unknown').describe(
      'The ID of a <code>RelatedItem</code> referenced in a <code>TimelineEvent</code>.',
    ),
  ),
  'resource?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an Amazon Web Services resource referenced in a <code>TimelineEvent</code>.',
    ),
  ),
}).describe(
  'An item referenced in a <code>TimelineEvent</code> that is involved in or somehow associated with an incident. You can specify an Amazon Resource Name (ARN) for an Amazon Web Services resource or a <code>RelatedItem</code> ID.',
)

export type EventReference = typeof EventReferenceSchema.infer

export const DeleteIncidentRecordOutputSchema = type({})

export type DeleteIncidentRecordOutput = typeof DeleteIncidentRecordOutputSchema.infer

export const DeleteReplicationSetOutputSchema = type({})

export type DeleteReplicationSetOutput = typeof DeleteReplicationSetOutputSchema.infer

export const DeleteResourcePolicyOutputSchema = type({})

export type DeleteResourcePolicyOutput = typeof DeleteResourcePolicyOutputSchema.infer

export const DeleteResponsePlanOutputSchema = type({})

export type DeleteResponsePlanOutput = typeof DeleteResponsePlanOutputSchema.infer

export const DeleteTimelineEventOutputSchema = type({})

export type DeleteTimelineEventOutput = typeof DeleteTimelineEventOutputSchema.infer

export const AutomationExecutionSchema = type({
  'ssmExecutionArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the automation process.'),
  ),
}).describe(
  'The Systems Manager automation document process to start as the runbook at the beginning of the incident.',
)

export type AutomationExecution = typeof AutomationExecutionSchema.infer

export const AutomationExecutionSetSchema = type(type(AutomationExecutionSchema).array()).and(
  type('0 <= unknown[] <= 100'),
)

export type AutomationExecutionSet = typeof AutomationExecutionSetSchema.infer

export const ChatChannelSchema = type({
  'chatbotSns?': type(ChatbotSnsConfigurationSetSchema).and(
    type('unknown').describe(
      'The Amazon SNS targets that Chatbot uses to notify the chat channel of updates to an incident. You can also make updates to the incident through the chat channel by using the Amazon SNS topics. ',
    ),
  ),
  'empty?': type(EmptyChatChannelSchema).and(
    type('unknown').describe(
      'Used to remove the chat channel from an incident record or response plan.',
    ),
  ),
}).describe('The Chatbot chat channel used for collaboration during an incident.')

export type ChatChannel = typeof ChatChannelSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const ServicePrincipalSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type ServicePrincipal = typeof ServicePrincipalSchema.infer

export const IncidentSourceSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type IncidentSource = typeof IncidentSourceSchema.infer

export const IncidentRecordSourceSchema = type({
  createdBy: type(ArnSchema).and(
    type('unknown').describe('The principal that started the incident.'),
  ),
  'invokedBy?': type(ServicePrincipalSchema).and(
    type('unknown').describe(
      'The service principal that assumed the role specified in <code>createdBy</code>. If no service principal assumed the role this will be left blank.',
    ),
  ),
  'resourceArn?': type(ArnSchema).and(
    type('unknown').describe('The resource that caused the incident to be created.'),
  ),
  source: type(IncidentSourceSchema).and(
    type('unknown').describe(
      'The service that started the incident. This can be manually created from Incident Manager, automatically created using an Amazon CloudWatch alarm, or Amazon EventBridge event.',
    ),
  ),
}).describe('Details about what created the incident record and when it was created.')

export type IncidentRecordSource = typeof IncidentRecordSourceSchema.infer

export const IncidentRecordStatusSchema = type("'OPEN' | 'RESOLVED'")

export type IncidentRecordStatus = typeof IncidentRecordStatusSchema.infer

export const IncidentRecordSchema = type({
  arn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the incident record.'),
  ),
  'automationExecutions?': type(AutomationExecutionSetSchema).and(
    type('unknown').describe(
      "The runbook, or automation document, that's run at the beginning of the incident.",
    ),
  ),
  'chatChannel?': type(ChatChannelSchema).and(
    type('unknown').describe('The chat channel used for collaboration during an incident.'),
  ),
  creationTime: type(TimestampSchema).and(
    type('unknown').describe('The time that Incident Manager created the incident record.'),
  ),
  dedupeString: type(DedupeStringSchema).and(
    type('unknown').describe(
      'The string Incident Manager uses to prevent duplicate incidents from being created by the same incident in the same account.',
    ),
  ),
  impact: type(ImpactSchema).and(
    type('unknown').describe('The impact of the incident on customers and applications.'),
  ),
  incidentRecordSource: type(IncidentRecordSourceSchema).and(
    type('unknown').describe('Details about the action that started the incident.'),
  ),
  lastModifiedBy: type(ArnSchema).and(
    type('unknown').describe('Who modified the incident most recently.'),
  ),
  lastModifiedTime: type(TimestampSchema).and(
    type('unknown').describe('The time at which the incident was most recently modified.'),
  ),
  'notificationTargets?': type(NotificationTargetSetSchema).and(
    type('unknown').describe(
      'The Amazon SNS targets that are notified when updates are made to an incident.',
    ),
  ),
  'resolvedTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time at which the incident was resolved. This appears as a timeline event.',
    ),
  ),
  status: type(IncidentRecordStatusSchema).and(
    type('unknown').describe('The current status of the incident.'),
  ),
  'summary?': type(IncidentSummarySchema).and(
    type('unknown').describe(
      "The summary of the incident. The summary is a brief synopsis of what occurred, what's currently happening, and context of the incident.",
    ),
  ),
  title: type(IncidentTitleSchema).and(type('unknown').describe('The title of the incident.')),
}).describe("The record of the incident that's created when an incident occurs.")

export type IncidentRecord = typeof IncidentRecordSchema.infer

export const GetIncidentRecordOutputSchema = type({
  incidentRecord: type(IncidentRecordSchema).and(
    type('unknown').describe('Details the structure of the incident record.'),
  ),
})

export type GetIncidentRecordOutput = typeof GetIncidentRecordOutputSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const RegionStatusSchema = type("'ACTIVE' | 'CREATING' | 'DELETING' | 'FAILED'")

export type RegionStatus = typeof RegionStatusSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const RegionInfoSchema = type({
  'sseKmsKeyId?': type(SseKmsKeySchema).and(
    type('unknown').describe(
      'The ID of the KMS key used to encrypt the data in this Amazon Web Services Region.',
    ),
  ),
  status: type(RegionStatusSchema).and(
    type('unknown').describe(
      'The status of the Amazon Web Services Region in the replication set.',
    ),
  ),
  'statusMessage?': type(StringSchema).and(
    type('unknown').describe(
      'Information displayed about the status of the Amazon Web Services Region.',
    ),
  ),
  statusUpdateDateTime: type(TimestampSchema).and(
    type('unknown').describe(
      "The most recent date and time that Incident Manager updated the Amazon Web Services Region's status.",
    ),
  ),
}).describe('Information about a Amazon Web Services Region in your replication set.')

export type RegionInfo = typeof RegionInfoSchema.infer

export const RegionInfoMapSchema = type({ '[string]': RegionInfoSchema })

export type RegionInfoMap = typeof RegionInfoMapSchema.infer

export const ReplicationSetStatusSchema = type(
  "'ACTIVE' | 'CREATING' | 'UPDATING' | 'DELETING' | 'FAILED'",
)

export type ReplicationSetStatus = typeof ReplicationSetStatusSchema.infer

export const ReplicationSetSchema = type({
  'arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the replication set.'),
  ),
  createdBy: type(ArnSchema).and(
    type('unknown').describe('Details about who created the replication set.'),
  ),
  createdTime: type(TimestampSchema).and(
    type('unknown').describe('When the replication set was created.'),
  ),
  deletionProtected: type(BooleanSchema).and(
    type('unknown').describe(
      "Determines if the replication set deletion protection is enabled or not. If deletion protection is enabled, you can't delete the last Amazon Web Services Region in the replication set. ",
    ),
  ),
  lastModifiedBy: type(ArnSchema).and(
    type('unknown').describe('Who last modified the replication set.'),
  ),
  lastModifiedTime: type(TimestampSchema).and(
    type('unknown').describe('When the replication set was last updated.'),
  ),
  regionMap: type(RegionInfoMapSchema).and(
    type('unknown').describe(
      "The map between each Amazon Web Services Region in your replication set and the KMS key that's used to encrypt the data in that Region.",
    ),
  ),
  status: type(ReplicationSetStatusSchema).and(
    type('unknown').describe(
      "The status of the replication set. If the replication set is still pending, you can't use Incident Manager functionality.",
    ),
  ),
}).describe(
  'The set of Amazon Web Services Region that your Incident Manager data will be replicated to and the KMS key used to encrypt the data. ',
)

export type ReplicationSet = typeof ReplicationSetSchema.infer

export const GetReplicationSetOutputSchema = type({
  replicationSet: type(ReplicationSetSchema).and(
    type('unknown').describe('Details of the replication set.'),
  ),
})

export type GetReplicationSetOutput = typeof GetReplicationSetOutputSchema.infer

export const NextTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))

export type NextToken = typeof NextTokenSchema.infer

export const PolicySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))

export type Policy = typeof PolicySchema.infer

export const PolicyIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type PolicyId = typeof PolicyIdSchema.infer

export const ResourcePolicySchema = type({
  policyDocument: type(PolicySchema).and(
    type('unknown').describe('The JSON blob that describes the policy.'),
  ),
  policyId: type(PolicyIdSchema).and(type('unknown').describe('The ID of the resource policy.')),
  ramResourceShareRegion: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Web Services Region that policy allows resources to be used in.',
    ),
  ),
}).describe(
  'The resource policy that allows Incident Manager to perform actions on resources on your behalf.',
)

export type ResourcePolicy = typeof ResourcePolicySchema.infer

export const ResourcePolicyListSchema = type(type(ResourcePolicySchema).array()).and(
  type('0 <= unknown[] <= 100'),
)

export type ResourcePolicyList = typeof ResourcePolicyListSchema.infer

export const GetResourcePoliciesOutputSchema = type({
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The pagination token to continue to the next page of results.'),
  ),
  resourcePolicies: type(ResourcePolicyListSchema).and(
    type('unknown').describe('Details about the resource policy attached to the response plan.'),
  ),
})

export type GetResourcePoliciesOutput = typeof GetResourcePoliciesOutputSchema.infer

export const ActionsListSchema = type(type(ActionSchema).array()).and(type('0 <= unknown[] <= 1'))

export type ActionsList = typeof ActionsListSchema.infer

export const ResponsePlanDisplayNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type ResponsePlanDisplayName = typeof ResponsePlanDisplayNameSchema.infer

export const EngagementSetSchema = type(type(SsmContactsArnSchema).array()).and(
  type('0 <= unknown[] <= 5'),
)

export type EngagementSet = typeof EngagementSetSchema.infer

export const IncidentTemplateSchema = type({
  'dedupeString?': type(DedupeStringSchema).and(
    type('unknown').describe(
      'Used to stop Incident Manager from creating multiple incident records for the same incident. ',
    ),
  ),
  impact: type(ImpactSchema).and(
    type('unknown').describe('The impact of the incident on your customers and applications. '),
  ),
  'incidentTags?': type(TagMapSchema).and(
    type('unknown').describe(
      'Tags to assign to the template. When the <code>StartIncident</code> API action is called, Incident Manager assigns the tags specified in the template to the incident.',
    ),
  ),
  'notificationTargets?': type(NotificationTargetSetSchema).and(
    type('unknown').describe(
      'The Amazon SNS targets that are notified when updates are made to an incident.',
    ),
  ),
  'summary?': type(IncidentSummarySchema).and(
    type('unknown').describe(
      "The summary of the incident. The summary is a brief synopsis of what occurred, what's currently happening, and context.",
    ),
  ),
  title: type(IncidentTitleSchema).and(type('unknown').describe('The title of the incident. ')),
}).describe(
  'Basic details used in creating a response plan. The response plan is then used to create an incident record.',
)

export type IncidentTemplate = typeof IncidentTemplateSchema.infer

export const IntegrationsSchema = type(type(IntegrationSchema).array()).and(
  type('0 <= unknown[] <= 1'),
)

export type Integrations = typeof IntegrationsSchema.infer

export const ResponsePlanNameSchema = type('string')
  .and(/^[a-zA-Z0-9-_]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type ResponsePlanName = typeof ResponsePlanNameSchema.infer

export const GetResponsePlanOutputSchema = type({
  'actions?': type(ActionsListSchema).and(
    type('unknown').describe(
      'The actions that this response plan takes at the beginning of the incident.',
    ),
  ),
  arn: type(ArnSchema).and(type('unknown').describe('The ARN of the response plan.')),
  'chatChannel?': type(ChatChannelSchema).and(
    type('unknown').describe('The Chatbot chat channel used for collaboration during an incident.'),
  ),
  'displayName?': type(ResponsePlanDisplayNameSchema).and(
    type('unknown').describe('The long format name of the response plan. Can contain spaces.'),
  ),
  'engagements?': type(EngagementSetSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for the contacts and escalation plans that the response plan engages during an incident.',
    ),
  ),
  incidentTemplate: type(IncidentTemplateSchema).and(
    type('unknown').describe('Details used to create the incident when using this response plan.'),
  ),
  'integrations?': type(IntegrationsSchema).and(
    type('unknown').describe(
      'Information about third-party services integrated into the Incident Manager response plan.',
    ),
  ),
  name: type(ResponsePlanNameSchema).and(
    type('unknown').describe(
      "The short format name of the response plan. The name can't contain spaces.",
    ),
  ),
})

export type GetResponsePlanOutput = typeof GetResponsePlanOutputSchema.infer

export const EventDataSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 12000 || ctx.mustBe('at most 12000 characters'))

export type EventData = typeof EventDataSchema.infer

export const EventReferenceListSchema = type(type(EventReferenceSchema).array()).and(
  type('0 <= unknown[] <= 10'),
)

export type EventReferenceList = typeof EventReferenceListSchema.infer

export const TimelineEventTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type TimelineEventType = typeof TimelineEventTypeSchema.infer

export const TimelineEventSchema = type({
  eventData: type(EventDataSchema).and(
    type('unknown').describe('A short description of the event.'),
  ),
  eventId: type(UUIDSchema).and(type('unknown').describe('The ID of the timeline event.')),
  'eventReferences?': type(EventReferenceListSchema).and(
    type('unknown').describe('A list of references in a <code>TimelineEvent</code>.'),
  ),
  eventTime: type(TimestampSchema).and(
    type('unknown').describe('The time that the event occurred.'),
  ),
  eventType: type(TimelineEventTypeSchema).and(
    type('unknown').describe(
      'The type of event that occurred. Currently Incident Manager supports only the <code>Custom Event</code> type.',
    ),
  ),
  eventUpdatedTime: type(TimestampSchema).and(
    type('unknown').describe('The time that the timeline event was last updated.'),
  ),
  incidentRecordArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the incident that the event occurred during.',
    ),
  ),
}).describe('A significant event that happened during the incident. ')

export type TimelineEvent = typeof TimelineEventSchema.infer

export const GetTimelineEventOutputSchema = type({
  event: type(TimelineEventSchema).and(
    type('unknown').describe('Details about the timeline event.'),
  ),
})

export type GetTimelineEventOutput = typeof GetTimelineEventOutputSchema.infer

export const IncidentRecordSummarySchema = type({
  arn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the incident.'),
  ),
  creationTime: type(TimestampSchema).and(
    type('unknown').describe('The time the incident was created.'),
  ),
  impact: type(ImpactSchema).and(
    type('unknown').describe('Defines the impact to customers and applications.'),
  ),
  incidentRecordSource: type(IncidentRecordSourceSchema).and(
    type('unknown').describe('What caused Incident Manager to create the incident.'),
  ),
  'resolvedTime?': type(TimestampSchema).and(
    type('unknown').describe('The time the incident was resolved.'),
  ),
  status: type(IncidentRecordStatusSchema).and(
    type('unknown').describe('The current status of the incident.'),
  ),
  title: type(IncidentTitleSchema).and(
    type('unknown').describe(
      'The title of the incident. This value is either provided by the response plan or overwritten on creation.',
    ),
  ),
}).describe('Details describing an incident record.')

export type IncidentRecordSummary = typeof IncidentRecordSummarySchema.infer

export const IncidentRecordSummaryListSchema = type(type(IncidentRecordSummarySchema).array()).and(
  type('0 <= unknown[] <= 100'),
)

export type IncidentRecordSummaryList = typeof IncidentRecordSummaryListSchema.infer

export const ListIncidentRecordsOutputSchema = type({
  incidentRecordSummaries: type(IncidentRecordSummaryListSchema).and(
    type('unknown').describe('The details of each listed incident record.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The pagination token to continue to the next page of results.'),
  ),
})

export type ListIncidentRecordsOutput = typeof ListIncidentRecordsOutputSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const IntegerListSchema = type(type(IntegerSchema).array()).and(
  type('0 <= unknown[] <= 100'),
)

export type IntegerList = typeof IntegerListSchema.infer

export const StringListMemberStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type StringListMemberString = typeof StringListMemberStringSchema.infer

export const StringListSchema = type(type(StringListMemberStringSchema).array()).and(
  type('0 <= unknown[] <= 100'),
)

export type StringList = typeof StringListSchema.infer

export const AttributeValueListSchema = type({
  'integerValues?': type(IntegerListSchema).and(
    type('unknown').describe('The list of integer values that the filter matches.'),
  ),
  'stringValues?': type(StringListSchema).and(
    type('unknown').describe('The list of string values that the filter matches.'),
  ),
}).describe('Use the AttributeValueList to filter by string or integer values.')

export type AttributeValueList = typeof AttributeValueListSchema.infer

export const ConditionSchema = type({
  'after?': type(TimestampSchema).and(type('unknown').describe('After the specified timestamp.')),
  'before?': type(TimestampSchema).and(type('unknown').describe('Before the specified timestamp')),
  'equals?': type(AttributeValueListSchema).and(
    type('unknown').describe('The value is equal to the provided string or integer. '),
  ),
}).describe(
  'A conditional statement with which to compare a value, after a timestamp, before a timestamp, or equal to a string or integer. If multiple conditions are specified, the conditionals become an <code>AND</code>ed statement. If multiple values are specified for a conditional, the values are <code>OR</code>d.',
)

export type Condition = typeof ConditionSchema.infer

export const FilterKeyStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type FilterKeyString = typeof FilterKeyStringSchema.infer

export const FilterSchema = type({
  condition: type(ConditionSchema).and(
    type('unknown').describe(
      'The condition accepts before or after a specified time, equal to a string, or equal to an integer.',
    ),
  ),
  key: type(FilterKeyStringSchema).and(
    type('unknown').describe("The key that you're filtering on."),
  ),
}).describe('Filter the selection by using a condition.')

export type Filter = typeof FilterSchema.infer

export const ItemTypeSchema = type(
  "'ANALYSIS' | 'INCIDENT' | 'METRIC' | 'PARENT' | 'ATTACHMENT' | 'OTHER' | 'AUTOMATION' | 'INVOLVED_RESOURCE' | 'TASK'",
)

export type ItemType = typeof ItemTypeSchema.infer

export const MetricDefinitionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))

export type MetricDefinition = typeof MetricDefinitionSchema.infer

export const PagerDutyIncidentDetailIdStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type PagerDutyIncidentDetailIdString = typeof PagerDutyIncidentDetailIdStringSchema.infer

export const PagerDutyIncidentDetailSecretIdStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type PagerDutyIncidentDetailSecretIdString =
  typeof PagerDutyIncidentDetailSecretIdStringSchema.infer

export const PagerDutyIncidentDetailSchema = type({
  'autoResolve?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether to resolve the PagerDuty incident when you resolve the associated Incident Manager incident.',
    ),
  ),
  id: type(PagerDutyIncidentDetailIdStringSchema).and(
    type('unknown').describe(
      'The ID of the incident associated with the PagerDuty service for the response plan.',
    ),
  ),
  'secretId?': type(PagerDutyIncidentDetailSecretIdStringSchema).and(
    type('unknown').describe(
      'The ID of the Amazon Web Services Secrets Manager secret that stores your PagerDuty key, either a General Access REST API Key or User Token REST API Key, and other user credentials.',
    ),
  ),
}).describe(
  'Details about the PagerDuty incident associated with an incident created by an Incident Manager response plan.',
)

export type PagerDutyIncidentDetail = typeof PagerDutyIncidentDetailSchema.infer

export const UrlSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type Url = typeof UrlSchema.infer

export const ItemValueSchema = type({
  'arn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the related item, if the related item is an Amazon resource.',
    ),
  ),
  'metricDefinition?': type(MetricDefinitionSchema).and(
    type('unknown').describe(
      'The metric definition, if the related item is a metric in Amazon CloudWatch.',
    ),
  ),
  'pagerDutyIncidentDetail?': type(PagerDutyIncidentDetailSchema).and(
    type('unknown').describe(
      'Details about an incident that is associated with a PagerDuty incident.',
    ),
  ),
  'url?': type(UrlSchema).and(
    type('unknown').describe('The URL, if the related item is a non-Amazon Web Services resource.'),
  ),
}).describe('Describes a related item.')

export type ItemValue = typeof ItemValueSchema.infer

export const ItemIdentifierSchema = type({
  type: type(ItemTypeSchema).and(type('unknown').describe('The type of related item. ')),
  value: type(ItemValueSchema).and(type('unknown').describe('Details about the related item.')),
}).describe('Details and type of a related item.')

export type ItemIdentifier = typeof ItemIdentifierSchema.infer

export const RelatedItemTitleStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type RelatedItemTitleString = typeof RelatedItemTitleStringSchema.infer

export const RelatedItemSchema = type({
  'generatedId?': type(GeneratedIdSchema).and(
    type('unknown').describe(
      "<p>A unique ID for a <code>RelatedItem</code>.</p> <important> <p>Don't specify this parameter when you add a <code>RelatedItem</code> by using the <a>UpdateRelatedItems</a> API action.</p> </important>",
    ),
  ),
  identifier: type(ItemIdentifierSchema).and(
    type('unknown').describe('Details about the related item.'),
  ),
  'title?': type(RelatedItemTitleStringSchema).and(
    type('unknown').describe('The title of the related item.'),
  ),
}).describe('Resources that responders use to triage and mitigate the incident.')

export type RelatedItem = typeof RelatedItemSchema.infer

export const RelatedItemListSchema = type(type(RelatedItemSchema).array()).and(
  type('0 <= unknown[] <= 100'),
)

export type RelatedItemList = typeof RelatedItemListSchema.infer

export const ListRelatedItemsOutputSchema = type({
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The pagination token to continue to the next page of results.'),
  ),
  relatedItems: type(RelatedItemListSchema).and(
    type('unknown').describe('Details about each related item.'),
  ),
})

export type ListRelatedItemsOutput = typeof ListRelatedItemsOutputSchema.infer

export const ReplicationSetArnListSchema = type(ArnSchema).array()

export type ReplicationSetArnList = typeof ReplicationSetArnListSchema.infer

export const ListReplicationSetsOutputSchema = type({
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The pagination token to continue to the next page of results.'),
  ),
  replicationSetArns: type(ReplicationSetArnListSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the list replication set.'),
  ),
})

export type ListReplicationSetsOutput = typeof ListReplicationSetsOutputSchema.infer

export const ResponsePlanSummarySchema = type({
  arn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the response plan.'),
  ),
  'displayName?': type(ResponsePlanDisplayNameSchema).and(
    type('unknown').describe(
      'The human readable name of the response plan. This can include spaces.',
    ),
  ),
  name: type(ResponsePlanNameSchema).and(
    type('unknown').describe("The name of the response plan. This can't include spaces."),
  ),
}).describe('Details of the response plan that are used when creating an incident.')

export type ResponsePlanSummary = typeof ResponsePlanSummarySchema.infer

export const ResponsePlanSummaryListSchema = type(type(ResponsePlanSummarySchema).array()).and(
  type('0 <= unknown[] <= 100'),
)

export type ResponsePlanSummaryList = typeof ResponsePlanSummaryListSchema.infer

export const ListResponsePlansOutputSchema = type({
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The pagination token to continue to the next page of results.'),
  ),
  responsePlanSummaries: type(ResponsePlanSummaryListSchema).and(
    type('unknown').describe('Details of each response plan.'),
  ),
})

export type ListResponsePlansOutput = typeof ListResponsePlansOutputSchema.infer

export const ListTagsForResourceResponseSchema = type({
  tags: type(TagMapSchema).and(type('unknown').describe('A list of tags for the response plan.')),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const EventSummarySchema = type({
  eventId: type(UUIDSchema).and(type('unknown').describe('The timeline event ID.')),
  'eventReferences?': type(EventReferenceListSchema).and(
    type('unknown').describe('A list of references in a <code>TimelineEvent</code>.'),
  ),
  eventTime: type(TimestampSchema).and(
    type('unknown').describe('The time that the event occurred.'),
  ),
  eventType: type(TimelineEventTypeSchema).and(
    type('unknown').describe(
      'The type of event. The timeline event must be <code>Custom Event</code>.',
    ),
  ),
  eventUpdatedTime: type(TimestampSchema).and(
    type('unknown').describe('The time that the timeline event was last updated.'),
  ),
  incidentRecordArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the incident that the event happened during.',
    ),
  ),
}).describe('Details about a timeline event during an incident.')

export type EventSummary = typeof EventSummarySchema.infer

export const EventSummaryListSchema = type(type(EventSummarySchema).array()).and(
  type('0 <= unknown[] <= 100'),
)

export type EventSummaryList = typeof EventSummaryListSchema.infer

export const ListTimelineEventsOutputSchema = type({
  eventSummaries: type(EventSummaryListSchema).and(
    type('unknown').describe('Details about each event that occurred during the incident.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The pagination token to continue to the next page of results.'),
  ),
})

export type ListTimelineEventsOutput = typeof ListTimelineEventsOutputSchema.infer

export const PutResourcePolicyOutputSchema = type({
  policyId: type(PolicyIdSchema).and(type('unknown').describe('The ID of the resource policy.')),
})

export type PutResourcePolicyOutput = typeof PutResourcePolicyOutputSchema.infer

export const StartIncidentOutputSchema = type({
  incidentRecordArn: type(ArnSchema).and(
    type('unknown').describe('The ARN of the newly created incident record.'),
  ),
})

export type StartIncidentOutput = typeof StartIncidentOutputSchema.infer

export const RawDataSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))

export type RawData = typeof RawDataSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeySchema = type('string')
  .and(/^(?!aws:)[A-Za-z0-9 _=@:.+-\/]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const UpdateDeletionProtectionOutputSchema = type({})

export type UpdateDeletionProtectionOutput = typeof UpdateDeletionProtectionOutputSchema.infer

export const UpdateIncidentRecordOutputSchema = type({})

export type UpdateIncidentRecordOutput = typeof UpdateIncidentRecordOutputSchema.infer

export const UpdateRelatedItemsOutputSchema = type({})

export type UpdateRelatedItemsOutput = typeof UpdateRelatedItemsOutputSchema.infer

export const UpdateReplicationSetOutputSchema = type({})

export type UpdateReplicationSetOutput = typeof UpdateReplicationSetOutputSchema.infer

export const RegionNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))

export type RegionName = typeof RegionNameSchema.infer

export const AddRegionActionSchema = type({
  regionName: type(RegionNameSchema).and(
    type('unknown').describe('The Amazon Web Services Region name to add to the replication set.'),
  ),
  'sseKmsKeyId?': type(SseKmsKeySchema).and(
    type('unknown').describe('The KMS key ID to use to encrypt your replication set.'),
  ),
}).describe('Defines the Amazon Web Services Region and KMS key to add to the replication set. ')

export type AddRegionAction = typeof AddRegionActionSchema.infer

export const DeleteRegionActionSchema = type({
  regionName: type(RegionNameSchema).and(
    type('unknown').describe(
      "The name of the Amazon Web Services Region you're deleting from the replication set.",
    ),
  ),
}).describe(
  "Defines the information about the Amazon Web Services Region you're deleting from your replication set.",
)

export type DeleteRegionAction = typeof DeleteRegionActionSchema.infer

export const UpdateReplicationSetActionSchema = type({
  'addRegionAction?': type(AddRegionActionSchema).and(
    type('unknown').describe(
      "Details about the Amazon Web Services Region that you're adding to the replication set.",
    ),
  ),
  'deleteRegionAction?': type(DeleteRegionActionSchema).and(
    type('unknown').describe(
      "Details about the Amazon Web Services Region that you're deleting to the replication set.",
    ),
  ),
}).describe('Details used when updating the replication set.')

export type UpdateReplicationSetAction = typeof UpdateReplicationSetActionSchema.infer

export const UpdateResponsePlanOutputSchema = type({})

export type UpdateResponsePlanOutput = typeof UpdateResponsePlanOutputSchema.infer

export const UpdateTimelineEventOutputSchema = type({})

export type UpdateTimelineEventOutput = typeof UpdateTimelineEventOutputSchema.infer

export const ClientTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ClientToken = typeof ClientTokenSchema.infer

export const RegionMapInputSchema = type({ '[string]': RegionMapInputValueSchema })

export type RegionMapInput = typeof RegionMapInputSchema.infer

export const CreateReplicationSetInputSchema = type({
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      'A token that ensures that the operation is called only once with the specified details.',
    ),
  ),
  regions: type(RegionMapInputSchema).and(
    type('unknown').describe(
      'The Regions that Incident Manager replicates your data to. You can have up to three Regions in your replication set.',
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe('A list of tags to add to the replication set.'),
  ),
})

export type CreateReplicationSetInput = typeof CreateReplicationSetInputSchema.infer

export const CreateResponsePlanInputSchema = type({
  'actions?': type(ActionsListSchema).and(
    type('unknown').describe(
      'The actions that the response plan starts at the beginning of an incident.',
    ),
  ),
  'chatChannel?': type(ChatChannelSchema).and(
    type('unknown').describe('The Chatbot chat channel used for collaboration during an incident.'),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      'A token ensuring that the operation is called only once with the specified details.',
    ),
  ),
  'displayName?': type(ResponsePlanDisplayNameSchema).and(
    type('unknown').describe(
      'The long format of the response plan name. This field can contain spaces.',
    ),
  ),
  'engagements?': type(EngagementSetSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for the contacts and escalation plans that the response plan engages during an incident.',
    ),
  ),
  incidentTemplate: type(IncidentTemplateSchema).and(
    type('unknown').describe('Details used to create an incident when using this response plan.'),
  ),
  'integrations?': type(IntegrationsSchema).and(
    type('unknown').describe(
      'Information about third-party services integrated into the response plan.',
    ),
  ),
  name: type(ResponsePlanNameSchema).and(
    type('unknown').describe("The short format name of the response plan. Can't include spaces."),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe('A list of tags that you are adding to the response plan.'),
  ),
})

export type CreateResponsePlanInput = typeof CreateResponsePlanInputSchema.infer

export const CreateTimelineEventInputSchema = type({
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      'A token that ensures that a client calls the action only once with the specified details.',
    ),
  ),
  eventData: type(EventDataSchema).and(
    type('unknown').describe('A short description of the event.'),
  ),
  'eventReferences?': type(EventReferenceListSchema).and(
    type('unknown').describe(
      "Adds one or more references to the <code>TimelineEvent</code>. A reference is an Amazon Web Services resource involved or associated with the incident. To specify a reference, enter its Amazon Resource Name (ARN). You can also specify a related item associated with a resource. For example, to specify an Amazon DynamoDB (DynamoDB) table as a resource, use the table's ARN. You can also specify an Amazon CloudWatch metric associated with the DynamoDB table as a related item.",
    ),
  ),
  eventTime: type(TimestampSchema).and(
    type('unknown').describe('The time that the event occurred.'),
  ),
  eventType: type(TimelineEventTypeSchema).and(
    type('unknown').describe(
      'The type of event. You can create timeline events of type <code>Custom Event</code>.',
    ),
  ),
  incidentRecordArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the incident record that the action adds the incident to.',
    ),
  ),
})

export type CreateTimelineEventInput = typeof CreateTimelineEventInputSchema.infer

export const DeleteIncidentRecordInputSchema = type({
  arn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the incident record you are deleting.',
    ),
  ),
})

export type DeleteIncidentRecordInput = typeof DeleteIncidentRecordInputSchema.infer

export const DeleteReplicationSetInputSchema = type({})

export type DeleteReplicationSetInput = typeof DeleteReplicationSetInputSchema.infer

export const DeleteResourcePolicyInputSchema = type({
  policyId: type(PolicyIdSchema).and(
    type('unknown').describe("The ID of the resource policy you're deleting."),
  ),
  resourceArn: type(ArnSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) of the resource you're deleting the policy from.",
    ),
  ),
})

export type DeleteResourcePolicyInput = typeof DeleteResourcePolicyInputSchema.infer

export const DeleteResponsePlanInputSchema = type({
  arn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the response plan.'),
  ),
})

export type DeleteResponsePlanInput = typeof DeleteResponsePlanInputSchema.infer

export const DeleteTimelineEventInputSchema = type({
  eventId: type(UUIDSchema).and(
    type('unknown').describe(
      "The ID of the event to update. You can use <code>ListTimelineEvents</code> to find an event's ID.",
    ),
  ),
  incidentRecordArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the incident that includes the timeline event.',
    ),
  ),
})

export type DeleteTimelineEventInput = typeof DeleteTimelineEventInputSchema.infer

export const DynamicSsmParametersKeyStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type DynamicSsmParametersKeyString = typeof DynamicSsmParametersKeyStringSchema.infer

export const FilterListSchema = type(type(FilterSchema).array()).and(type('0 <= unknown[] <= 5'))

export type FilterList = typeof FilterListSchema.infer

export const GetIncidentRecordInputSchema = type({})

export type GetIncidentRecordInput = typeof GetIncidentRecordInputSchema.infer

export const GetReplicationSetInputSchema = type({})

export type GetReplicationSetInput = typeof GetReplicationSetInputSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 100')

export type MaxResults = typeof MaxResultsSchema.infer

export const GetResourcePoliciesInputSchema = type({
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of resource policies to display for each page of results.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The pagination token to continue to the next page of results.'),
  ),
})

export type GetResourcePoliciesInput = typeof GetResourcePoliciesInputSchema.infer

export const GetResponsePlanInputSchema = type({})

export type GetResponsePlanInput = typeof GetResponsePlanInputSchema.infer

export const GetTimelineEventInputSchema = type({})

export type GetTimelineEventInput = typeof GetTimelineEventInputSchema.infer

export const ListIncidentRecordsInputSchema = type({
  'filters?': type(FilterListSchema).and(
    type('unknown').describe(
      "<p>Filters the list of incident records you want to search through. You can filter on the following keys:</p> <ul> <li> <p> <code>creationTime</code> </p> </li> <li> <p> <code>impact</code> </p> </li> <li> <p> <code>status</code> </p> </li> <li> <p> <code>createdBy</code> </p> </li> </ul> <p>Note the following when when you use Filters:</p> <ul> <li> <p>If you don't specify a Filter, the response includes all incident records.</p> </li> <li> <p>If you specify more than one filter in a single request, the response returns incident records that match all filters.</p> </li> <li> <p>If you specify a filter with more than one value, the response returns incident records that match any of the values provided.</p> </li> </ul>",
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results per page.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The pagination token to continue to the next page of results.'),
  ),
})

export type ListIncidentRecordsInput = typeof ListIncidentRecordsInputSchema.infer

export const ListRelatedItemsInputSchema = type({
  incidentRecordArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the incident record containing the listed related items.',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of related items per page.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The pagination token to continue to the next page of results.'),
  ),
})

export type ListRelatedItemsInput = typeof ListRelatedItemsInputSchema.infer

export const ListReplicationSetsInputSchema = type({
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results per page. '),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The pagination token to continue to the next page of results.'),
  ),
})

export type ListReplicationSetsInput = typeof ListReplicationSetsInputSchema.infer

export const ListResponsePlansInputSchema = type({
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of response plans per page.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The pagination token to continue to the next page of results.'),
  ),
})

export type ListResponsePlansInput = typeof ListResponsePlansInputSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const TimelineEventSortSchema = type("'EVENT_TIME'")

export type TimelineEventSort = typeof TimelineEventSortSchema.infer

export const SortOrderSchema = type("'ASCENDING' | 'DESCENDING'")

export type SortOrder = typeof SortOrderSchema.infer

export const ListTimelineEventsInputSchema = type({
  'filters?': type(FilterListSchema).and(
    type('unknown').describe(
      "<p>Filters the timeline events based on the provided conditional values. You can filter timeline events with the following keys:</p> <ul> <li> <p> <code>eventTime</code> </p> </li> <li> <p> <code>eventType</code> </p> </li> </ul> <p>Note the following when deciding how to use Filters:</p> <ul> <li> <p>If you don't specify a Filter, the response includes all timeline events.</p> </li> <li> <p>If you specify more than one filter in a single request, the response returns timeline events that match all filters.</p> </li> <li> <p>If you specify a filter with more than one value, the response returns timeline events that match any of the values provided.</p> </li> </ul>",
    ),
  ),
  incidentRecordArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the incident that includes the timeline event.',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results per page.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The pagination token to continue to the next page of results.'),
  ),
  'sortBy?': type(TimelineEventSortSchema).and(
    type('unknown').describe('Sort timeline events by the specified key value pair.'),
  ),
  'sortOrder?': type(SortOrderSchema).and(
    type('unknown').describe(
      'Sorts the order of timeline events by the value specified in the <code>sortBy</code> field.',
    ),
  ),
})

export type ListTimelineEventsInput = typeof ListTimelineEventsInputSchema.infer

export const PutResourcePolicyInputSchema = type({
  policy: type(PolicySchema).and(type('unknown').describe('Details of the resource policy.')),
  resourceArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the response plan to add the resource policy to.',
    ),
  ),
})

export type PutResourcePolicyInput = typeof PutResourcePolicyInputSchema.infer

export const RelatedItemsUpdateSchema = type({
  'itemToAdd?': type(RelatedItemSchema).and(
    type('unknown').describe("Details about the related item you're adding."),
  ),
  'itemToRemove?': type(ItemIdentifierSchema).and(
    type('unknown').describe("Details about the related item you're deleting."),
  ),
}).describe("Details about the related item you're adding.")

export type RelatedItemsUpdate = typeof RelatedItemsUpdateSchema.infer

export const SsmParametersKeyStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type SsmParametersKeyString = typeof SsmParametersKeyStringSchema.infer

export const TriggerDetailsSchema = type({
  'rawData?': type(RawDataSchema).and(
    type('unknown').describe(
      'Raw data passed from either Amazon EventBridge, Amazon CloudWatch, or Incident Manager when an incident is created.',
    ),
  ),
  source: type(IncidentSourceSchema).and(
    type('unknown').describe(
      'Identifies the service that sourced the event. All events sourced from within Amazon Web Services begin with "<code>aws.</code>" Customer-generated events can have any value here, as long as it doesn\'t begin with "<code>aws.</code>" We recommend the use of Java package-name style reverse domain-name strings. ',
    ),
  ),
  timestamp: type(TimestampSchema).and(
    type('unknown').describe('The time that the incident was detected.'),
  ),
  'triggerArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the source that detected the incident.',
    ),
  ),
}).describe('Details about what caused the incident to be created in Incident Manager.')

export type TriggerDetails = typeof TriggerDetailsSchema.infer

export const StartIncidentInputSchema = type({
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      'A token ensuring that the operation is called only once with the specified details.',
    ),
  ),
  'impact?': type(ImpactSchema).and(
    type('unknown').describe(
      '<p>Defines the impact to the customers. Providing an impact overwrites the impact provided by a response plan.</p> <p class="title"> <b>Possible impacts:</b> </p> <ul> <li> <p> <code>1</code> - Critical impact, this typically relates to full application failure that impacts many to all customers. </p> </li> <li> <p> <code>2</code> - High impact, partial application failure with impact to many customers.</p> </li> <li> <p> <code>3</code> - Medium impact, the application is providing reduced service to customers.</p> </li> <li> <p> <code>4</code> - Low impact, customer might aren\'t impacted by the problem yet.</p> </li> <li> <p> <code>5</code> - No impact, customers aren\'t currently impacted but urgent action is needed to avoid impact.</p> </li> </ul>',
    ),
  ),
  'relatedItems?': type(RelatedItemListSchema).and(
    type('unknown').describe(
      'Add related items to the incident for other responders to use. Related items are Amazon Web Services resources, external links, or files uploaded to an Amazon S3 bucket. ',
    ),
  ),
  responsePlanArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the response plan that pre-defines summary, chat channels, Amazon SNS topics, runbooks, title, and impact of the incident. ',
    ),
  ),
  'title?': type(IncidentTitleSchema).and(
    type('unknown').describe(
      'Provide a title for the incident. Providing a title overwrites the title provided by the response plan. ',
    ),
  ),
  'triggerDetails?': type(TriggerDetailsSchema).and(
    type('unknown').describe('Details of what created the incident record in Incident Manager.'),
  ),
})

export type StartIncidentInput = typeof StartIncidentInputSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 50'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const TagMapUpdateSchema = type({ '[string]': TagValueSchema })

export type TagMapUpdate = typeof TagMapUpdateSchema.infer

export const TagResourceRequestSchema = type({
  tags: type(TagMapSchema).and(
    type('unknown').describe('A list of tags to add to the response plan.'),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateDeletionProtectionInputSchema = type({
  arn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the replication set to update.'),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      'A token that ensures that the operation is called only once with the specified details.',
    ),
  ),
  deletionProtected: type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies if deletion protection is turned on or off in your account. ',
    ),
  ),
})

export type UpdateDeletionProtectionInput = typeof UpdateDeletionProtectionInputSchema.infer

export const UpdateIncidentRecordInputSchema = type({
  arn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the incident record you are updating.',
    ),
  ),
  'chatChannel?': type(ChatChannelSchema).and(
    type('unknown').describe('The Chatbot chat channel where responders can collaborate.'),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      'A token that ensures that a client calls the operation only once with the specified details.',
    ),
  ),
  'impact?': type(ImpactSchema).and(
    type('unknown').describe(
      '<p>Defines the impact of the incident to customers and applications. If you provide an impact for an incident, it overwrites the impact provided by the response plan.</p> <p class="title"> <b>Possible impacts:</b> </p> <ul> <li> <p> <code>1</code> - Critical impact, full application failure that impacts many to all customers. </p> </li> <li> <p> <code>2</code> - High impact, partial application failure with impact to many customers.</p> </li> <li> <p> <code>3</code> - Medium impact, the application is providing reduced service to customers.</p> </li> <li> <p> <code>4</code> - Low impact, customer aren\'t impacted by the problem yet.</p> </li> <li> <p> <code>5</code> - No impact, customers aren\'t currently impacted but urgent action is needed to avoid impact.</p> </li> </ul>',
    ),
  ),
  'notificationTargets?': type(NotificationTargetSetSchema).and(
    type('unknown').describe(
      '<p>The Amazon SNS targets that Incident Manager notifies when a client updates an incident.</p> <p>Using multiple SNS topics creates redundancy in the event that a Region is down during the incident.</p>',
    ),
  ),
  'status?': type(IncidentRecordStatusSchema).and(
    type('unknown').describe(
      'The status of the incident. Possible statuses are <code>Open</code> or <code>Resolved</code>.',
    ),
  ),
  'summary?': type(IncidentSummarySchema).and(
    type('unknown').describe('A longer description of what occurred during the incident.'),
  ),
  'title?': type(IncidentTitleSchema).and(
    type('unknown').describe('A brief description of the incident.'),
  ),
})

export type UpdateIncidentRecordInput = typeof UpdateIncidentRecordInputSchema.infer

export const UpdateRelatedItemsInputSchema = type({
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      'A token that ensures that a client calls the operation only once with the specified details.',
    ),
  ),
  incidentRecordArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the incident record that contains the related items that you update.',
    ),
  ),
  relatedItemsUpdate: type(RelatedItemsUpdateSchema).and(
    type('unknown').describe(
      'Details about the item that you are add to, or delete from, an incident.',
    ),
  ),
})

export type UpdateRelatedItemsInput = typeof UpdateRelatedItemsInputSchema.infer

export const UpdateReplicationSetInputActionsListSchema = type(
  type(UpdateReplicationSetActionSchema).array(),
).and(type('unknown[] == 1'))

export type UpdateReplicationSetInputActionsList =
  typeof UpdateReplicationSetInputActionsListSchema.infer

export const UpdateReplicationSetInputSchema = type({
  actions: type(UpdateReplicationSetInputActionsListSchema).and(
    type('unknown').describe('An action to add or delete a Region.'),
  ),
  arn: type(ArnSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) of the replication set you're updating.",
    ),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      'A token that ensures that the operation is called only once with the specified details.',
    ),
  ),
})

export type UpdateReplicationSetInput = typeof UpdateReplicationSetInputSchema.infer

export const UpdateResponsePlanInputSchema = type({
  'actions?': type(ActionsListSchema).and(
    type('unknown').describe(
      'The actions that this response plan takes at the beginning of an incident.',
    ),
  ),
  arn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the response plan.'),
  ),
  'chatChannel?': type(ChatChannelSchema).and(
    type('unknown').describe(
      '<p>The Chatbot chat channel used for collaboration during an incident.</p> <p>Use the empty structure to remove the chat channel from the response plan.</p>',
    ),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      'A token ensuring that the operation is called only once with the specified details.',
    ),
  ),
  'displayName?': type(ResponsePlanDisplayNameSchema).and(
    type('unknown').describe(
      "The long format name of the response plan. The display name can't contain spaces.",
    ),
  ),
  'engagements?': type(EngagementSetSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for the contacts and escalation plans that the response plan engages during an incident.',
    ),
  ),
  'incidentTemplateDedupeString?': type(DedupeStringSchema).and(
    type('unknown').describe(
      'The string Incident Manager uses to prevent duplicate incidents from being created by the same incident in the same account.',
    ),
  ),
  'incidentTemplateImpact?': type(ImpactSchema).and(
    type('unknown').describe(
      '<p>Defines the impact to the customers. Providing an impact overwrites the impact provided by a response plan.</p> <p class="title"> <b>Possible impacts:</b> </p> <ul> <li> <p> <code>5</code> - Severe impact</p> </li> <li> <p> <code>4</code> - High impact</p> </li> <li> <p> <code>3</code> - Medium impact</p> </li> <li> <p> <code>2</code> - Low impact</p> </li> <li> <p> <code>1</code> - No impact</p> </li> </ul>',
    ),
  ),
  'incidentTemplateNotificationTargets?': type(NotificationTargetSetSchema).and(
    type('unknown').describe(
      'The Amazon SNS targets that are notified when updates are made to an incident.',
    ),
  ),
  'incidentTemplateSummary?': type(IncidentSummarySchema).and(
    type('unknown').describe(
      "A brief summary of the incident. This typically contains what has happened, what's currently happening, and next steps.",
    ),
  ),
  'incidentTemplateTags?': type(TagMapUpdateSchema).and(
    type('unknown').describe(
      'Tags to assign to the template. When the <code>StartIncident</code> API action is called, Incident Manager assigns the tags specified in the template to the incident. To call this action, you must also have permission to call the <code>TagResource</code> API action for the incident record resource.',
    ),
  ),
  'incidentTemplateTitle?': type(IncidentTitleSchema).and(
    type('unknown').describe(
      "The short format name of the incident. The title can't contain spaces.",
    ),
  ),
  'integrations?': type(IntegrationsSchema).and(
    type('unknown').describe(
      'Information about third-party services integrated into the response plan.',
    ),
  ),
})

export type UpdateResponsePlanInput = typeof UpdateResponsePlanInputSchema.infer

export const UpdateTimelineEventInputSchema = type({
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      'A token that ensures that a client calls the operation only once with the specified details.',
    ),
  ),
  'eventData?': type(EventDataSchema).and(
    type('unknown').describe('A short description of the event.'),
  ),
  eventId: type(UUIDSchema).and(
    type('unknown').describe(
      "The ID of the event to update. You can use <code>ListTimelineEvents</code> to find an event's ID.",
    ),
  ),
  'eventReferences?': type(EventReferenceListSchema).and(
    type('unknown').describe(
      "<p>Updates all existing references in a <code>TimelineEvent</code>. A reference is an Amazon Web Services resource involved or associated with the incident. To specify a reference, enter its Amazon Resource Name (ARN). You can also specify a related item associated with that resource. For example, to specify an Amazon DynamoDB (DynamoDB) table as a resource, use its ARN. You can also specify an Amazon CloudWatch metric associated with the DynamoDB table as a related item.</p> <important> <p>This update action overrides all existing references. If you want to keep existing references, you must specify them in the call. If you don't, this action removes any existing references and enters only new references.</p> </important>",
    ),
  ),
  'eventTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that the event occurred.'),
  ),
  'eventType?': type(TimelineEventTypeSchema).and(
    type('unknown').describe(
      'The type of event. You can update events of type <code>Custom Event</code>.',
    ),
  ),
  incidentRecordArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the incident that includes the timeline event.',
    ),
  ),
})

export type UpdateTimelineEventInput = typeof UpdateTimelineEventInputSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postCreateReplicationSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'clientToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          'A token that ensures that the operation is called only once with the specified details.',
        ),
      regions: type({ '[string]': RegionMapInputValueSchema }).describe(
        'The Regions that Incident Manager replicates your data to. You can have up to three Regions in your replication set.',
      ),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'A list of tags to add to the replication set.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateReplicationSetOutputSchema['~standard'] },
})

export const postCreateResponsePlanHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'actions?': type(type(ActionSchema).array())
        .and(type('0 <= unknown[] <= 1'))
        .describe('The actions that the response plan starts at the beginning of an incident.'),
      'chatChannel?': type({
        'chatbotSns?': type(ChatbotSnsConfigurationSetSchema).and(
          type('unknown').describe(
            'The Amazon SNS targets that Chatbot uses to notify the chat channel of updates to an incident. You can also make updates to the incident through the chat channel by using the Amazon SNS topics. ',
          ),
        ),
        'empty?': type(EmptyChatChannelSchema).and(
          type('unknown').describe(
            'Used to remove the chat channel from an incident record or response plan.',
          ),
        ),
      }).describe('The Chatbot chat channel used for collaboration during an incident.'),
      'clientToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          'A token ensuring that the operation is called only once with the specified details.',
        ),
      'displayName?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe('The long format of the response plan name. This field can contain spaces.'),
      'engagements?': type(type(SsmContactsArnSchema).array())
        .and(type('0 <= unknown[] <= 5'))
        .describe(
          'The Amazon Resource Name (ARN) for the contacts and escalation plans that the response plan engages during an incident.',
        ),
      incidentTemplate: type({
        'dedupeString?': type(DedupeStringSchema).and(
          type('unknown').describe(
            'Used to stop Incident Manager from creating multiple incident records for the same incident. ',
          ),
        ),
        'impact?': type(ImpactSchema).and(
          type('unknown').describe(
            'The impact of the incident on your customers and applications. ',
          ),
        ),
        'incidentTags?': type(TagMapSchema).and(
          type('unknown').describe(
            'Tags to assign to the template. When the <code>StartIncident</code> API action is called, Incident Manager assigns the tags specified in the template to the incident.',
          ),
        ),
        'notificationTargets?': type(NotificationTargetSetSchema).and(
          type('unknown').describe(
            'The Amazon SNS targets that are notified when updates are made to an incident.',
          ),
        ),
        'summary?': type(IncidentSummarySchema).and(
          type('unknown').describe(
            "The summary of the incident. The summary is a brief synopsis of what occurred, what's currently happening, and context.",
          ),
        ),
        'title?': type(IncidentTitleSchema).and(
          type('unknown').describe('The title of the incident. '),
        ),
      }).describe(
        'Basic details used in creating a response plan. The response plan is then used to create an incident record.',
      ),
      'integrations?': type(type(IntegrationSchema).array())
        .and(type('0 <= unknown[] <= 1'))
        .describe('Information about third-party services integrated into the response plan.'),
      name: type('string')
        .and(/^[a-zA-Z0-9-_]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe("The short format name of the response plan. Can't include spaces."),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'A list of tags that you are adding to the response plan.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateResponsePlanOutputSchema['~standard'] },
})

export const postCreateTimelineEventHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'clientToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          'A token that ensures that a client calls the action only once with the specified details.',
        ),
      eventData: type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 12000 || ctx.mustBe('at most 12000 characters'))
        .describe('A short description of the event.'),
      'eventReferences?': type(type(EventReferenceSchema).array())
        .and(type('0 <= unknown[] <= 10'))
        .describe(
          "Adds one or more references to the <code>TimelineEvent</code>. A reference is an Amazon Web Services resource involved or associated with the incident. To specify a reference, enter its Amazon Resource Name (ARN). You can also specify a related item associated with a resource. For example, to specify an Amazon DynamoDB (DynamoDB) table as a resource, use the table's ARN. You can also specify an Amazon CloudWatch metric associated with the DynamoDB table as a related item.",
        ),
      eventTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The time that the event occurred.'),
      eventType: type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(
          'The type of event. You can create timeline events of type <code>Custom Event</code>.',
        ),
      incidentRecordArn: type('string')
        .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          'The Amazon Resource Name (ARN) of the incident record that the action adds the incident to.',
        ),
    })['~standard'],
  },
  response: { '~standard': CreateTimelineEventOutputSchema['~standard'] },
})

export const postDeleteIncidentRecordHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      arn: type('string')
        .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('The Amazon Resource Name (ARN) of the incident record you are deleting.'),
    })['~standard'],
  },
  response: { '~standard': DeleteIncidentRecordOutputSchema['~standard'] },
})

export const postDeleteReplicationSetArnHandler = defineHandler({
  query: {
    '~standard': type({
      arn: type('string')
        .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteReplicationSetOutputSchema['~standard'] },
})

export const postDeleteResourcePolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      policyId: type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The ID of the resource policy you're deleting."),
      resourceArn: type('string')
        .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          "The Amazon Resource Name (ARN) of the resource you're deleting the policy from.",
        ),
    })['~standard'],
  },
  response: { '~standard': DeleteResourcePolicyOutputSchema['~standard'] },
})

export const postDeleteResponsePlanHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      arn: type('string')
        .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('The Amazon Resource Name (ARN) of the response plan.'),
    })['~standard'],
  },
  response: { '~standard': DeleteResponsePlanOutputSchema['~standard'] },
})

export const postDeleteTimelineEventHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      eventId: type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          "The ID of the event to update. You can use <code>ListTimelineEvents</code> to find an event's ID.",
        ),
      incidentRecordArn: type('string')
        .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          'The Amazon Resource Name (ARN) of the incident that includes the timeline event.',
        ),
    })['~standard'],
  },
  response: { '~standard': DeleteTimelineEventOutputSchema['~standard'] },
})

export const getGetIncidentRecordArnHandler = defineHandler({
  query: {
    '~standard': type({
      arn: type('string')
        .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetIncidentRecordOutputSchema['~standard'] },
})

export const getGetReplicationSetArnHandler = defineHandler({
  query: {
    '~standard': type({
      arn: type('string')
        .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetReplicationSetOutputSchema['~standard'] },
})

export const postGetResourcePoliciesResourceArnHandler = defineHandler({
  query: {
    '~standard': type({
      resourceArn: type('string')
        .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      'maxResults?': 'string',
      'nextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'maxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        'The maximum number of resource policies to display for each page of results.',
      ),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
        .describe('The pagination token to continue to the next page of results.'),
    })['~standard'],
  },
  response: { '~standard': GetResourcePoliciesOutputSchema['~standard'] },
})

export const getGetResponsePlanArnHandler = defineHandler({
  query: {
    '~standard': type({
      arn: type('string')
        .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetResponsePlanOutputSchema['~standard'] },
})

export const getGetTimelineEventEventIdIncidentRecordArnHandler = defineHandler({
  query: {
    '~standard': type({
      eventId: type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      incidentRecordArn: type('string')
        .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetTimelineEventOutputSchema['~standard'] },
})

export const postListIncidentRecordsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'filters?': type(type(FilterSchema).array())
        .and(type('0 <= unknown[] <= 5'))
        .describe(
          "<p>Filters the list of incident records you want to search through. You can filter on the following keys:</p> <ul> <li> <p> <code>creationTime</code> </p> </li> <li> <p> <code>impact</code> </p> </li> <li> <p> <code>status</code> </p> </li> <li> <p> <code>createdBy</code> </p> </li> </ul> <p>Note the following when when you use Filters:</p> <ul> <li> <p>If you don't specify a Filter, the response includes all incident records.</p> </li> <li> <p>If you specify more than one filter in a single request, the response returns incident records that match all filters.</p> </li> <li> <p>If you specify a filter with more than one value, the response returns incident records that match any of the values provided.</p> </li> </ul>",
        ),
      'maxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        'The maximum number of results per page.',
      ),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
        .describe('The pagination token to continue to the next page of results.'),
    })['~standard'],
  },
  response: { '~standard': ListIncidentRecordsOutputSchema['~standard'] },
})

export const postListRelatedItemsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      incidentRecordArn: type('string')
        .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          'The Amazon Resource Name (ARN) of the incident record containing the listed related items.',
        ),
      'maxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        'The maximum number of related items per page.',
      ),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
        .describe('The pagination token to continue to the next page of results.'),
    })['~standard'],
  },
  response: { '~standard': ListRelatedItemsOutputSchema['~standard'] },
})

export const postListReplicationSetsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'maxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        'The maximum number of results per page. ',
      ),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
        .describe('The pagination token to continue to the next page of results.'),
    })['~standard'],
  },
  response: { '~standard': ListReplicationSetsOutputSchema['~standard'] },
})

export const postListResponsePlansHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'maxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        'The maximum number of response plans per page.',
      ),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
        .describe('The pagination token to continue to the next page of results.'),
    })['~standard'],
  },
  response: { '~standard': ListResponsePlansOutputSchema['~standard'] },
})

export const getTagsResourceArnHandler = defineHandler({
  param: { '~standard': type({ resourceArn: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postTagsResourceArnHandler = defineHandler({
  param: { '~standard': type({ resourceArn: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      tags: type({ '[string]': TagValueSchema }).describe(
        'A list of tags to add to the response plan.',
      ),
    })['~standard'],
  },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: { '~standard': type({ resourceArn: 'string' })['~standard'] },
  query: {
    '~standard': type({
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 50')),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})

export const postListTimelineEventsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'filters?': type(type(FilterSchema).array())
        .and(type('0 <= unknown[] <= 5'))
        .describe(
          "<p>Filters the timeline events based on the provided conditional values. You can filter timeline events with the following keys:</p> <ul> <li> <p> <code>eventTime</code> </p> </li> <li> <p> <code>eventType</code> </p> </li> </ul> <p>Note the following when deciding how to use Filters:</p> <ul> <li> <p>If you don't specify a Filter, the response includes all timeline events.</p> </li> <li> <p>If you specify more than one filter in a single request, the response returns timeline events that match all filters.</p> </li> <li> <p>If you specify a filter with more than one value, the response returns timeline events that match any of the values provided.</p> </li> </ul>",
        ),
      incidentRecordArn: type('string')
        .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          'The Amazon Resource Name (ARN) of the incident that includes the timeline event.',
        ),
      'maxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        'The maximum number of results per page.',
      ),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
        .describe('The pagination token to continue to the next page of results.'),
      'sortBy?': type("'EVENT_TIME'").describe(
        'Sort timeline events by the specified key value pair.',
      ),
      'sortOrder?': type("'ASCENDING' | 'DESCENDING'").describe(
        'Sorts the order of timeline events by the value specified in the <code>sortBy</code> field.',
      ),
    })['~standard'],
  },
  response: { '~standard': ListTimelineEventsOutputSchema['~standard'] },
})

export const postPutResourcePolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      policy: type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
        .describe('Details of the resource policy.'),
      resourceArn: type('string')
        .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          'The Amazon Resource Name (ARN) of the response plan to add the resource policy to.',
        ),
    })['~standard'],
  },
  response: { '~standard': PutResourcePolicyOutputSchema['~standard'] },
})

export const postStartIncidentHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'clientToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          'A token ensuring that the operation is called only once with the specified details.',
        ),
      'impact?': type('number.integer >= 1 & number.integer <= 5').describe(
        '<p>Defines the impact to the customers. Providing an impact overwrites the impact provided by a response plan.</p> <p class="title"> <b>Possible impacts:</b> </p> <ul> <li> <p> <code>1</code> - Critical impact, this typically relates to full application failure that impacts many to all customers. </p> </li> <li> <p> <code>2</code> - High impact, partial application failure with impact to many customers.</p> </li> <li> <p> <code>3</code> - Medium impact, the application is providing reduced service to customers.</p> </li> <li> <p> <code>4</code> - Low impact, customer might aren\'t impacted by the problem yet.</p> </li> <li> <p> <code>5</code> - No impact, customers aren\'t currently impacted but urgent action is needed to avoid impact.</p> </li> </ul>',
      ),
      'relatedItems?': type(type(RelatedItemSchema).array())
        .and(type('0 <= unknown[] <= 100'))
        .describe(
          'Add related items to the incident for other responders to use. Related items are Amazon Web Services resources, external links, or files uploaded to an Amazon S3 bucket. ',
        ),
      responsePlanArn: type('string')
        .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          'The Amazon Resource Name (ARN) of the response plan that pre-defines summary, chat channels, Amazon SNS topics, runbooks, title, and impact of the incident. ',
        ),
      'title?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe(
          'Provide a title for the incident. Providing a title overwrites the title provided by the response plan. ',
        ),
      'triggerDetails?': type({
        'rawData?': type(RawDataSchema).and(
          type('unknown').describe(
            'Raw data passed from either Amazon EventBridge, Amazon CloudWatch, or Incident Manager when an incident is created.',
          ),
        ),
        'source?': type(IncidentSourceSchema).and(
          type('unknown').describe(
            'Identifies the service that sourced the event. All events sourced from within Amazon Web Services begin with "<code>aws.</code>" Customer-generated events can have any value here, as long as it doesn\'t begin with "<code>aws.</code>" We recommend the use of Java package-name style reverse domain-name strings. ',
          ),
        ),
        'timestamp?': type(TimestampSchema).and(
          type('unknown').describe('The time that the incident was detected.'),
        ),
        'triggerArn?': type(ArnSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) of the source that detected the incident.',
          ),
        ),
      }).describe('Details about what caused the incident to be created in Incident Manager.'),
    })['~standard'],
  },
  response: { '~standard': StartIncidentOutputSchema['~standard'] },
})

export const postUpdateDeletionProtectionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      arn: type('string')
        .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('The Amazon Resource Name (ARN) of the replication set to update.'),
      'clientToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          'A token that ensures that the operation is called only once with the specified details.',
        ),
      deletionProtected: type('boolean').describe(
        'Specifies if deletion protection is turned on or off in your account. ',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateDeletionProtectionOutputSchema['~standard'] },
})

export const postUpdateIncidentRecordHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      arn: type('string')
        .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('The Amazon Resource Name (ARN) of the incident record you are updating.'),
      'chatChannel?': type({
        'chatbotSns?': type(ChatbotSnsConfigurationSetSchema).and(
          type('unknown').describe(
            'The Amazon SNS targets that Chatbot uses to notify the chat channel of updates to an incident. You can also make updates to the incident through the chat channel by using the Amazon SNS topics. ',
          ),
        ),
        'empty?': type(EmptyChatChannelSchema).and(
          type('unknown').describe(
            'Used to remove the chat channel from an incident record or response plan.',
          ),
        ),
      }).describe('The Chatbot chat channel used for collaboration during an incident.'),
      'clientToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          'A token that ensures that a client calls the operation only once with the specified details.',
        ),
      'impact?': type('number.integer >= 1 & number.integer <= 5').describe(
        '<p>Defines the impact of the incident to customers and applications. If you provide an impact for an incident, it overwrites the impact provided by the response plan.</p> <p class="title"> <b>Possible impacts:</b> </p> <ul> <li> <p> <code>1</code> - Critical impact, full application failure that impacts many to all customers. </p> </li> <li> <p> <code>2</code> - High impact, partial application failure with impact to many customers.</p> </li> <li> <p> <code>3</code> - Medium impact, the application is providing reduced service to customers.</p> </li> <li> <p> <code>4</code> - Low impact, customer aren\'t impacted by the problem yet.</p> </li> <li> <p> <code>5</code> - No impact, customers aren\'t currently impacted but urgent action is needed to avoid impact.</p> </li> </ul>',
      ),
      'notificationTargets?': type(type(NotificationTargetItemSchema).array())
        .and(type('0 <= unknown[] <= 10'))
        .describe(
          '<p>The Amazon SNS targets that Incident Manager notifies when a client updates an incident.</p> <p>Using multiple SNS topics creates redundancy in the event that a Region is down during the incident.</p>',
        ),
      'status?': type("'OPEN' | 'RESOLVED'").describe(
        'The status of the incident. Possible statuses are <code>Open</code> or <code>Resolved</code>.',
      ),
      'summary?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 8000 || ctx.mustBe('at most 8000 characters'))
        .describe('A longer description of what occurred during the incident.'),
      'title?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe('A brief description of the incident.'),
    })['~standard'],
  },
  response: { '~standard': UpdateIncidentRecordOutputSchema['~standard'] },
})

export const postUpdateRelatedItemsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'clientToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          'A token that ensures that a client calls the operation only once with the specified details.',
        ),
      incidentRecordArn: type('string')
        .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          'The Amazon Resource Name (ARN) of the incident record that contains the related items that you update.',
        ),
      relatedItemsUpdate: type({
        'itemToAdd?': type(RelatedItemSchema).and(
          type('unknown').describe("Details about the related item you're adding."),
        ),
        'itemToRemove?': type(ItemIdentifierSchema).and(
          type('unknown').describe("Details about the related item you're deleting."),
        ),
      }).describe("Details about the related item you're adding."),
    })['~standard'],
  },
  response: { '~standard': UpdateRelatedItemsOutputSchema['~standard'] },
})

export const postUpdateReplicationSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      actions: type(type(UpdateReplicationSetActionSchema).array())
        .and(type('unknown[] == 1'))
        .describe('An action to add or delete a Region.'),
      arn: type('string')
        .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe("The Amazon Resource Name (ARN) of the replication set you're updating."),
      'clientToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          'A token that ensures that the operation is called only once with the specified details.',
        ),
    })['~standard'],
  },
  response: { '~standard': UpdateReplicationSetOutputSchema['~standard'] },
})

export const postUpdateResponsePlanHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'actions?': type(type(ActionSchema).array())
        .and(type('0 <= unknown[] <= 1'))
        .describe('The actions that this response plan takes at the beginning of an incident.'),
      arn: type('string')
        .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('The Amazon Resource Name (ARN) of the response plan.'),
      'chatChannel?': type({
        'chatbotSns?': type(ChatbotSnsConfigurationSetSchema).and(
          type('unknown').describe(
            'The Amazon SNS targets that Chatbot uses to notify the chat channel of updates to an incident. You can also make updates to the incident through the chat channel by using the Amazon SNS topics. ',
          ),
        ),
        'empty?': type(EmptyChatChannelSchema).and(
          type('unknown').describe(
            'Used to remove the chat channel from an incident record or response plan.',
          ),
        ),
      }).describe('The Chatbot chat channel used for collaboration during an incident.'),
      'clientToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          'A token ensuring that the operation is called only once with the specified details.',
        ),
      'displayName?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe(
          "The long format name of the response plan. The display name can't contain spaces.",
        ),
      'engagements?': type(type(SsmContactsArnSchema).array())
        .and(type('0 <= unknown[] <= 5'))
        .describe(
          'The Amazon Resource Name (ARN) for the contacts and escalation plans that the response plan engages during an incident.',
        ),
      'incidentTemplateDedupeString?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          'The string Incident Manager uses to prevent duplicate incidents from being created by the same incident in the same account.',
        ),
      'incidentTemplateImpact?': type('number.integer >= 1 & number.integer <= 5').describe(
        '<p>Defines the impact to the customers. Providing an impact overwrites the impact provided by a response plan.</p> <p class="title"> <b>Possible impacts:</b> </p> <ul> <li> <p> <code>5</code> - Severe impact</p> </li> <li> <p> <code>4</code> - High impact</p> </li> <li> <p> <code>3</code> - Medium impact</p> </li> <li> <p> <code>2</code> - Low impact</p> </li> <li> <p> <code>1</code> - No impact</p> </li> </ul>',
      ),
      'incidentTemplateNotificationTargets?': type(type(NotificationTargetItemSchema).array())
        .and(type('0 <= unknown[] <= 10'))
        .describe('The Amazon SNS targets that are notified when updates are made to an incident.'),
      'incidentTemplateSummary?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 8000 || ctx.mustBe('at most 8000 characters'))
        .describe(
          "A brief summary of the incident. This typically contains what has happened, what's currently happening, and next steps.",
        ),
      'incidentTemplateTags?': type({ '[string]': TagValueSchema }).describe(
        'Tags to assign to the template. When the <code>StartIncident</code> API action is called, Incident Manager assigns the tags specified in the template to the incident. To call this action, you must also have permission to call the <code>TagResource</code> API action for the incident record resource.',
      ),
      'incidentTemplateTitle?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe("The short format name of the incident. The title can't contain spaces."),
      'integrations?': type(type(IntegrationSchema).array())
        .and(type('0 <= unknown[] <= 1'))
        .describe('Information about third-party services integrated into the response plan.'),
    })['~standard'],
  },
  response: { '~standard': UpdateResponsePlanOutputSchema['~standard'] },
})

export const postUpdateTimelineEventHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'clientToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          'A token that ensures that a client calls the operation only once with the specified details.',
        ),
      'eventData?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 12000 || ctx.mustBe('at most 12000 characters'))
        .describe('A short description of the event.'),
      eventId: type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          "The ID of the event to update. You can use <code>ListTimelineEvents</code> to find an event's ID.",
        ),
      'eventReferences?': type(type(EventReferenceSchema).array())
        .and(type('0 <= unknown[] <= 10'))
        .describe(
          "<p>Updates all existing references in a <code>TimelineEvent</code>. A reference is an Amazon Web Services resource involved or associated with the incident. To specify a reference, enter its Amazon Resource Name (ARN). You can also specify a related item associated with that resource. For example, to specify an Amazon DynamoDB (DynamoDB) table as a resource, use its ARN. You can also specify an Amazon CloudWatch metric associated with the DynamoDB table as a related item.</p> <important> <p>This update action overrides all existing references. If you want to keep existing references, you must specify them in the call. If you don't, this action removes any existing references and enters only new references.</p> </important>",
        ),
      'eventTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The time that the event occurred.'),
      'eventType?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The type of event. You can update events of type <code>Custom Event</code>.'),
      incidentRecordArn: type('string')
        .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          'The Amazon Resource Name (ARN) of the incident that includes the timeline event.',
        ),
    })['~standard'],
  },
  response: { '~standard': UpdateTimelineEventOutputSchema['~standard'] },
})
