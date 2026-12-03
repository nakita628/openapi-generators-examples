import { t } from 'elysia'

export const ArnSchema = t.String({
  pattern: '^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$',
  minLength: 0,
  maxLength: 1000,
})

export const CreateReplicationSetOutputSchema = t.Object({
  arn: t.Intersect([ArnSchema, t.Unknown()]),
})

export const SseKmsKeySchema = t.String({ minLength: 0, maxLength: 2048 })

export const RegionMapInputValueSchema = t.Object(
  { sseKmsKeyId: t.Optional(t.Intersect([SseKmsKeySchema, t.Unknown()])) },
  {
    description:
      "The mapping between a Amazon Web Services Region and the key that's used to encrypt the data.",
  },
)

export const TagValueSchema = t.String({
  pattern: '^[A-Za-z0-9 _=@:.+-/]*$',
  minLength: 0,
  maxLength: 256,
})

export const ServiceQuotaExceededExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const ValidationExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const InternalServerExceptionSchema = t.Unknown()

export const CreateResponsePlanOutputSchema = t.Object({
  arn: t.Intersect([ArnSchema, t.Unknown()]),
})

export const SsmAutomationDocumentNameStringSchema = t.String({
  pattern: '^[a-zA-Z0-9_\\-.:/]{3,128}$',
})

export const SsmAutomationDocumentVersionStringSchema = t.String({ minLength: 0, maxLength: 128 })

export const VariableTypeSchema = t.UnionEnum(['INCIDENT_RECORD_ARN', 'INVOLVED_RESOURCES'], {
  default: undefined,
})

export const DynamicSsmParameterValueSchema = t.Object(
  { variable: t.Optional(t.Intersect([VariableTypeSchema, t.Unknown()])) },
  { description: 'The dynamic SSM parameter value.' },
)

export const DynamicSsmParametersSchema = t.Record(t.String(), DynamicSsmParameterValueSchema, {
  minProperties: 1,
  maxProperties: 200,
})

export const SsmParameterValuesMemberStringSchema = t.String({ minLength: 0, maxLength: 512 })

export const SsmParameterValuesSchema = t.Array(SsmParameterValuesMemberStringSchema, {
  minItems: 0,
  maxItems: 100,
})

export const SsmParametersSchema = t.Record(t.String(), SsmParameterValuesSchema, {
  minProperties: 1,
  maxProperties: 200,
})

export const RoleArnSchema = t.String({
  pattern: '^arn:aws(-cn|-us-gov)?:iam::([0-9]{12})?:role/.+$',
  minLength: 0,
  maxLength: 1000,
})

export const SsmTargetAccountSchema = t.UnionEnum(
  ['RESPONSE_PLAN_OWNER_ACCOUNT', 'IMPACTED_ACCOUNT'],
  { default: undefined },
)

export const SsmAutomationSchema = t.Object(
  {
    documentName: t.Intersect([SsmAutomationDocumentNameStringSchema, t.Unknown()]),
    documentVersion: t.Optional(
      t.Intersect([SsmAutomationDocumentVersionStringSchema, t.Unknown()]),
    ),
    dynamicParameters: t.Optional(t.Intersect([DynamicSsmParametersSchema, t.Unknown()])),
    parameters: t.Optional(t.Intersect([SsmParametersSchema, t.Unknown()])),
    roleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    targetAccount: t.Optional(t.Intersect([SsmTargetAccountSchema, t.Unknown()])),
  },
  {
    description:
      'Details about the Systems Manager automation document that will be used as a runbook during an incident.',
  },
)

export const ActionSchema = t.Object(
  { ssmAutomation: t.Optional(t.Intersect([SsmAutomationSchema, t.Unknown()])) },
  {
    description:
      'The action that starts at the beginning of an incident. The response plan defines the action.',
  },
)

export const SnsArnSchema = t.String({ minLength: 0, maxLength: 1000 })

export const ChatbotSnsConfigurationSetSchema = t.Array(SnsArnSchema, { minItems: 1, maxItems: 5 })

export const EmptyChatChannelSchema = t.Object(
  {},
  { description: 'Used to remove the chat channel from an incident record or response plan.' },
)

export const SsmContactsArnSchema = t.String({
  pattern: '^arn:aws(-cn|-us-gov)?:ssm-contacts:[a-z0-9-]*:([0-9]{12}):contact/[a-z0-9_-]+$',
  minLength: 0,
  maxLength: 2048,
})

export const DedupeStringSchema = t.String({ minLength: 0, maxLength: 1000 })

export const ImpactSchema = t.Integer({ minimum: 1, maximum: 5 })

export const TagMapSchema = t.Record(t.String(), TagValueSchema, {
  minProperties: 1,
  maxProperties: 50,
})

export const NotificationTargetItemSchema = t.Object(
  { snsTopicArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])) },
  { description: 'The SNS targets that are notified when updates are made to an incident.' },
)

export const NotificationTargetSetSchema = t.Array(NotificationTargetItemSchema, {
  minItems: 0,
  maxItems: 10,
})

export const IncidentSummarySchema = t.String({ minLength: 0, maxLength: 8000 })

export const IncidentTitleSchema = t.String({ minLength: 0, maxLength: 200 })

export const PagerDutyConfigurationNameStringSchema = t.String({ minLength: 1, maxLength: 200 })

export const PagerDutyIncidentConfigurationServiceIdStringSchema = t.String({
  minLength: 1,
  maxLength: 200,
})

export const PagerDutyIncidentConfigurationSchema = t.Object(
  { serviceId: t.Intersect([PagerDutyIncidentConfigurationServiceIdStringSchema, t.Unknown()]) },
  {
    description: 'Details about the PagerDuty service where the response plan creates an incident.',
  },
)

export const PagerDutyConfigurationSecretIdStringSchema = t.String({ minLength: 1, maxLength: 512 })

export const PagerDutyConfigurationSchema = t.Object(
  {
    name: t.Intersect([PagerDutyConfigurationNameStringSchema, t.Unknown()]),
    pagerDutyIncidentConfiguration: t.Intersect([
      PagerDutyIncidentConfigurationSchema,
      t.Unknown(),
    ]),
    secretId: t.Intersect([PagerDutyConfigurationSecretIdStringSchema, t.Unknown()]),
  },
  { description: 'Details about the PagerDuty configuration for a response plan.' },
)

export const IntegrationSchema = t.Object(
  { pagerDutyConfiguration: t.Optional(t.Intersect([PagerDutyConfigurationSchema, t.Unknown()])) },
  { description: 'Information about third-party services integrated into a response plan.' },
)

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const UUIDSchema = t.String({ minLength: 0, maxLength: 50 })

export const CreateTimelineEventOutputSchema = t.Object({
  eventId: t.Intersect([UUIDSchema, t.Unknown()]),
  incidentRecordArn: t.Intersect([ArnSchema, t.Unknown()]),
})

export const GeneratedIdSchema = t.String({
  pattern:
    '^related-item/(ANALYSIS|INCIDENT|METRIC|PARENT|ATTACHMENT|OTHER|AUTOMATION|INVOLVED_RESOURCE|TASK)/([0-9]|[A-F]){32}$',
  minLength: 0,
  maxLength: 200,
})

export const EventReferenceSchema = t.Object(
  {
    relatedItemId: t.Optional(t.Intersect([GeneratedIdSchema, t.Unknown()])),
    resource: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  },
  {
    description:
      'An item referenced in a <code>TimelineEvent</code> that is involved in or somehow associated with an incident. You can specify an Amazon Resource Name (ARN) for an Amazon Web Services resource or a <code>RelatedItem</code> ID.',
  },
)

export const DeleteIncidentRecordOutputSchema = t.Object({})

export const DeleteReplicationSetOutputSchema = t.Object({})

export const DeleteResourcePolicyOutputSchema = t.Object({})

export const DeleteResponsePlanOutputSchema = t.Object({})

export const DeleteTimelineEventOutputSchema = t.Object({})

export const AutomationExecutionSchema = t.Object(
  { ssmExecutionArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])) },
  {
    description:
      'The Systems Manager automation document process to start as the runbook at the beginning of the incident.',
  },
)

export const AutomationExecutionSetSchema = t.Array(AutomationExecutionSchema, {
  minItems: 0,
  maxItems: 100,
})

export const ChatChannelSchema = t.Object(
  {
    chatbotSns: t.Optional(t.Intersect([ChatbotSnsConfigurationSetSchema, t.Unknown()])),
    empty: t.Optional(t.Intersect([EmptyChatChannelSchema, t.Unknown()])),
  },
  { description: 'The Chatbot chat channel used for collaboration during an incident.' },
)

export const TimestampSchema = t.Date()

export const ServicePrincipalSchema = t.String({ minLength: 0, maxLength: 1000 })

export const IncidentSourceSchema = t.String({ minLength: 0, maxLength: 50 })

export const IncidentRecordSourceSchema = t.Object(
  {
    createdBy: t.Intersect([ArnSchema, t.Unknown()]),
    invokedBy: t.Optional(t.Intersect([ServicePrincipalSchema, t.Unknown()])),
    resourceArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    source: t.Intersect([IncidentSourceSchema, t.Unknown()]),
  },
  { description: 'Details about what created the incident record and when it was created.' },
)

export const IncidentRecordStatusSchema = t.UnionEnum(['OPEN', 'RESOLVED'], { default: undefined })

export const IncidentRecordSchema = t.Object(
  {
    arn: t.Intersect([ArnSchema, t.Unknown()]),
    automationExecutions: t.Optional(t.Intersect([AutomationExecutionSetSchema, t.Unknown()])),
    chatChannel: t.Optional(t.Intersect([ChatChannelSchema, t.Unknown()])),
    creationTime: t.Intersect([TimestampSchema, t.Unknown()]),
    dedupeString: t.Intersect([DedupeStringSchema, t.Unknown()]),
    impact: t.Intersect([ImpactSchema, t.Unknown()]),
    incidentRecordSource: t.Intersect([IncidentRecordSourceSchema, t.Unknown()]),
    lastModifiedBy: t.Intersect([ArnSchema, t.Unknown()]),
    lastModifiedTime: t.Intersect([TimestampSchema, t.Unknown()]),
    notificationTargets: t.Optional(t.Intersect([NotificationTargetSetSchema, t.Unknown()])),
    resolvedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    status: t.Intersect([IncidentRecordStatusSchema, t.Unknown()]),
    summary: t.Optional(t.Intersect([IncidentSummarySchema, t.Unknown()])),
    title: t.Intersect([IncidentTitleSchema, t.Unknown()]),
  },
  { description: "The record of the incident that's created when an incident occurs." },
)

export const GetIncidentRecordOutputSchema = t.Object({
  incidentRecord: t.Intersect([IncidentRecordSchema, t.Unknown()]),
})

export const BooleanSchema = t.Boolean()

export const RegionStatusSchema = t.UnionEnum(['ACTIVE', 'CREATING', 'DELETING', 'FAILED'], {
  default: undefined,
})

export const StringSchema = t.String()

export const RegionInfoSchema = t.Object(
  {
    sseKmsKeyId: t.Optional(t.Intersect([SseKmsKeySchema, t.Unknown()])),
    status: t.Intersect([RegionStatusSchema, t.Unknown()]),
    statusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    statusUpdateDateTime: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  { description: 'Information about a Amazon Web Services Region in your replication set.' },
)

export const RegionInfoMapSchema = t.Record(t.String(), RegionInfoSchema)

export const ReplicationSetStatusSchema = t.UnionEnum(
  ['ACTIVE', 'CREATING', 'UPDATING', 'DELETING', 'FAILED'],
  { default: undefined },
)

export const ReplicationSetSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    createdBy: t.Intersect([ArnSchema, t.Unknown()]),
    createdTime: t.Intersect([TimestampSchema, t.Unknown()]),
    deletionProtected: t.Intersect([BooleanSchema, t.Unknown()]),
    lastModifiedBy: t.Intersect([ArnSchema, t.Unknown()]),
    lastModifiedTime: t.Intersect([TimestampSchema, t.Unknown()]),
    regionMap: t.Intersect([RegionInfoMapSchema, t.Unknown()]),
    status: t.Intersect([ReplicationSetStatusSchema, t.Unknown()]),
  },
  {
    description:
      'The set of Amazon Web Services Region that your Incident Manager data will be replicated to and the KMS key used to encrypt the data. ',
  },
)

export const GetReplicationSetOutputSchema = t.Object({
  replicationSet: t.Intersect([ReplicationSetSchema, t.Unknown()]),
})

export const NextTokenSchema = t.String({ minLength: 0, maxLength: 2000 })

export const PolicySchema = t.String({ minLength: 0, maxLength: 4000 })

export const PolicyIdSchema = t.String({ minLength: 0, maxLength: 256 })

export const ResourcePolicySchema = t.Object(
  {
    policyDocument: t.Intersect([PolicySchema, t.Unknown()]),
    policyId: t.Intersect([PolicyIdSchema, t.Unknown()]),
    ramResourceShareRegion: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    description:
      'The resource policy that allows Incident Manager to perform actions on resources on your behalf.',
  },
)

export const ResourcePolicyListSchema = t.Array(ResourcePolicySchema, {
  minItems: 0,
  maxItems: 100,
})

export const GetResourcePoliciesOutputSchema = t.Object({
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  resourcePolicies: t.Intersect([ResourcePolicyListSchema, t.Unknown()]),
})

export const ActionsListSchema = t.Array(ActionSchema, { minItems: 0, maxItems: 1 })

export const ResponsePlanDisplayNameSchema = t.String({ minLength: 0, maxLength: 200 })

export const EngagementSetSchema = t.Array(SsmContactsArnSchema, { minItems: 0, maxItems: 5 })

export const IncidentTemplateSchema = t.Object(
  {
    dedupeString: t.Optional(t.Intersect([DedupeStringSchema, t.Unknown()])),
    impact: t.Intersect([ImpactSchema, t.Unknown()]),
    incidentTags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    notificationTargets: t.Optional(t.Intersect([NotificationTargetSetSchema, t.Unknown()])),
    summary: t.Optional(t.Intersect([IncidentSummarySchema, t.Unknown()])),
    title: t.Intersect([IncidentTitleSchema, t.Unknown()]),
  },
  {
    description:
      'Basic details used in creating a response plan. The response plan is then used to create an incident record.',
  },
)

export const IntegrationsSchema = t.Array(IntegrationSchema, { minItems: 0, maxItems: 1 })

export const ResponsePlanNameSchema = t.String({
  pattern: '^[a-zA-Z0-9-_]*$',
  minLength: 1,
  maxLength: 200,
})

export const GetResponsePlanOutputSchema = t.Object({
  actions: t.Optional(t.Intersect([ActionsListSchema, t.Unknown()])),
  arn: t.Intersect([ArnSchema, t.Unknown()]),
  chatChannel: t.Optional(t.Intersect([ChatChannelSchema, t.Unknown()])),
  displayName: t.Optional(t.Intersect([ResponsePlanDisplayNameSchema, t.Unknown()])),
  engagements: t.Optional(t.Intersect([EngagementSetSchema, t.Unknown()])),
  incidentTemplate: t.Intersect([IncidentTemplateSchema, t.Unknown()]),
  integrations: t.Optional(t.Intersect([IntegrationsSchema, t.Unknown()])),
  name: t.Intersect([ResponsePlanNameSchema, t.Unknown()]),
})

export const EventDataSchema = t.String({ minLength: 0, maxLength: 12000 })

export const EventReferenceListSchema = t.Array(EventReferenceSchema, { minItems: 0, maxItems: 10 })

export const TimelineEventTypeSchema = t.String({ minLength: 0, maxLength: 100 })

export const TimelineEventSchema = t.Object(
  {
    eventData: t.Intersect([EventDataSchema, t.Unknown()]),
    eventId: t.Intersect([UUIDSchema, t.Unknown()]),
    eventReferences: t.Optional(t.Intersect([EventReferenceListSchema, t.Unknown()])),
    eventTime: t.Intersect([TimestampSchema, t.Unknown()]),
    eventType: t.Intersect([TimelineEventTypeSchema, t.Unknown()]),
    eventUpdatedTime: t.Intersect([TimestampSchema, t.Unknown()]),
    incidentRecordArn: t.Intersect([ArnSchema, t.Unknown()]),
  },
  { description: 'A significant event that happened during the incident. ' },
)

export const GetTimelineEventOutputSchema = t.Object({
  event: t.Intersect([TimelineEventSchema, t.Unknown()]),
})

export const IncidentRecordSummarySchema = t.Object(
  {
    arn: t.Intersect([ArnSchema, t.Unknown()]),
    creationTime: t.Intersect([TimestampSchema, t.Unknown()]),
    impact: t.Intersect([ImpactSchema, t.Unknown()]),
    incidentRecordSource: t.Intersect([IncidentRecordSourceSchema, t.Unknown()]),
    resolvedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    status: t.Intersect([IncidentRecordStatusSchema, t.Unknown()]),
    title: t.Intersect([IncidentTitleSchema, t.Unknown()]),
  },
  { description: 'Details describing an incident record.' },
)

export const IncidentRecordSummaryListSchema = t.Array(IncidentRecordSummarySchema, {
  minItems: 0,
  maxItems: 100,
})

export const ListIncidentRecordsOutputSchema = t.Object({
  incidentRecordSummaries: t.Intersect([IncidentRecordSummaryListSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const IntegerListSchema = t.Array(IntegerSchema, { minItems: 0, maxItems: 100 })

export const StringListMemberStringSchema = t.String({ minLength: 0, maxLength: 1000 })

export const StringListSchema = t.Array(StringListMemberStringSchema, {
  minItems: 0,
  maxItems: 100,
})

export const AttributeValueListSchema = t.Object(
  {
    integerValues: t.Optional(t.Intersect([IntegerListSchema, t.Unknown()])),
    stringValues: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  { description: 'Use the AttributeValueList to filter by string or integer values.' },
)

export const ConditionSchema = t.Object(
  {
    after: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    before: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    equals: t.Optional(t.Intersect([AttributeValueListSchema, t.Unknown()])),
  },
  {
    description:
      'A conditional statement with which to compare a value, after a timestamp, before a timestamp, or equal to a string or integer. If multiple conditions are specified, the conditionals become an <code>AND</code>ed statement. If multiple values are specified for a conditional, the values are <code>OR</code>d.',
  },
)

export const FilterKeyStringSchema = t.String({ minLength: 0, maxLength: 50 })

export const FilterSchema = t.Object(
  {
    condition: t.Intersect([ConditionSchema, t.Unknown()]),
    key: t.Intersect([FilterKeyStringSchema, t.Unknown()]),
  },
  { description: 'Filter the selection by using a condition.' },
)

export const ItemTypeSchema = t.UnionEnum(
  [
    'ANALYSIS',
    'INCIDENT',
    'METRIC',
    'PARENT',
    'ATTACHMENT',
    'OTHER',
    'AUTOMATION',
    'INVOLVED_RESOURCE',
    'TASK',
  ],
  { default: undefined },
)

export const MetricDefinitionSchema = t.String({ minLength: 0, maxLength: 4000 })

export const PagerDutyIncidentDetailIdStringSchema = t.String({ minLength: 1, maxLength: 200 })

export const PagerDutyIncidentDetailSecretIdStringSchema = t.String({
  minLength: 1,
  maxLength: 512,
})

export const PagerDutyIncidentDetailSchema = t.Object(
  {
    autoResolve: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    id: t.Intersect([PagerDutyIncidentDetailIdStringSchema, t.Unknown()]),
    secretId: t.Optional(t.Intersect([PagerDutyIncidentDetailSecretIdStringSchema, t.Unknown()])),
  },
  {
    description:
      'Details about the PagerDuty incident associated with an incident created by an Incident Manager response plan.',
  },
)

export const UrlSchema = t.String({ minLength: 0, maxLength: 1000 })

export const ItemValueSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    metricDefinition: t.Optional(t.Intersect([MetricDefinitionSchema, t.Unknown()])),
    pagerDutyIncidentDetail: t.Optional(t.Intersect([PagerDutyIncidentDetailSchema, t.Unknown()])),
    url: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
  },
  { description: 'Describes a related item.' },
)

export const ItemIdentifierSchema = t.Object(
  {
    type: t.Intersect([ItemTypeSchema, t.Unknown()]),
    value: t.Intersect([ItemValueSchema, t.Unknown()]),
  },
  { description: 'Details and type of a related item.' },
)

export const RelatedItemTitleStringSchema = t.String({ minLength: 0, maxLength: 200 })

export const RelatedItemSchema = t.Object(
  {
    generatedId: t.Optional(t.Intersect([GeneratedIdSchema, t.Unknown()])),
    identifier: t.Intersect([ItemIdentifierSchema, t.Unknown()]),
    title: t.Optional(t.Intersect([RelatedItemTitleStringSchema, t.Unknown()])),
  },
  { description: 'Resources that responders use to triage and mitigate the incident.' },
)

export const RelatedItemListSchema = t.Array(RelatedItemSchema, { minItems: 0, maxItems: 100 })

export const ListRelatedItemsOutputSchema = t.Object({
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  relatedItems: t.Intersect([RelatedItemListSchema, t.Unknown()]),
})

export const ReplicationSetArnListSchema = t.Array(ArnSchema)

export const ListReplicationSetsOutputSchema = t.Object({
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  replicationSetArns: t.Intersect([ReplicationSetArnListSchema, t.Unknown()]),
})

export const ResponsePlanSummarySchema = t.Object(
  {
    arn: t.Intersect([ArnSchema, t.Unknown()]),
    displayName: t.Optional(t.Intersect([ResponsePlanDisplayNameSchema, t.Unknown()])),
    name: t.Intersect([ResponsePlanNameSchema, t.Unknown()]),
  },
  { description: 'Details of the response plan that are used when creating an incident.' },
)

export const ResponsePlanSummaryListSchema = t.Array(ResponsePlanSummarySchema, {
  minItems: 0,
  maxItems: 100,
})

export const ListResponsePlansOutputSchema = t.Object({
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  responsePlanSummaries: t.Intersect([ResponsePlanSummaryListSchema, t.Unknown()]),
})

export const ListTagsForResourceResponseSchema = t.Object({
  tags: t.Intersect([TagMapSchema, t.Unknown()]),
})

export const EventSummarySchema = t.Object(
  {
    eventId: t.Intersect([UUIDSchema, t.Unknown()]),
    eventReferences: t.Optional(t.Intersect([EventReferenceListSchema, t.Unknown()])),
    eventTime: t.Intersect([TimestampSchema, t.Unknown()]),
    eventType: t.Intersect([TimelineEventTypeSchema, t.Unknown()]),
    eventUpdatedTime: t.Intersect([TimestampSchema, t.Unknown()]),
    incidentRecordArn: t.Intersect([ArnSchema, t.Unknown()]),
  },
  { description: 'Details about a timeline event during an incident.' },
)

export const EventSummaryListSchema = t.Array(EventSummarySchema, { minItems: 0, maxItems: 100 })

export const ListTimelineEventsOutputSchema = t.Object({
  eventSummaries: t.Intersect([EventSummaryListSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const PutResourcePolicyOutputSchema = t.Object({
  policyId: t.Intersect([PolicyIdSchema, t.Unknown()]),
})

export const StartIncidentOutputSchema = t.Object({
  incidentRecordArn: t.Intersect([ArnSchema, t.Unknown()]),
})

export const RawDataSchema = t.String({ minLength: 0, maxLength: 10000 })

export const TagResourceResponseSchema = t.Object({})

export const UntagResourceResponseSchema = t.Object({})

export const TagKeySchema = t.String({
  pattern: '^(?!aws:)[A-Za-z0-9 _=@:.+-/]+$',
  minLength: 1,
  maxLength: 128,
})

export const UpdateDeletionProtectionOutputSchema = t.Object({})

export const UpdateIncidentRecordOutputSchema = t.Object({})

export const UpdateRelatedItemsOutputSchema = t.Object({})

export const UpdateReplicationSetOutputSchema = t.Object({})

export const RegionNameSchema = t.String({ minLength: 0, maxLength: 20 })

export const AddRegionActionSchema = t.Object(
  {
    regionName: t.Intersect([RegionNameSchema, t.Unknown()]),
    sseKmsKeyId: t.Optional(t.Intersect([SseKmsKeySchema, t.Unknown()])),
  },
  {
    description:
      'Defines the Amazon Web Services Region and KMS key to add to the replication set. ',
  },
)

export const DeleteRegionActionSchema = t.Object(
  { regionName: t.Intersect([RegionNameSchema, t.Unknown()]) },
  {
    description:
      "Defines the information about the Amazon Web Services Region you're deleting from your replication set.",
  },
)

export const UpdateReplicationSetActionSchema = t.Object(
  {
    addRegionAction: t.Optional(t.Intersect([AddRegionActionSchema, t.Unknown()])),
    deleteRegionAction: t.Optional(t.Intersect([DeleteRegionActionSchema, t.Unknown()])),
  },
  { description: 'Details used when updating the replication set.' },
)

export const UpdateResponsePlanOutputSchema = t.Object({})

export const UpdateTimelineEventOutputSchema = t.Object({})

export const ClientTokenSchema = t.String({ minLength: 0, maxLength: 128 })

export const RegionMapInputSchema = t.Record(t.String(), RegionMapInputValueSchema, {
  minProperties: 1,
  maxProperties: 3,
})

export const CreateReplicationSetInputSchema = t.Object(
  {
    clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    regions: t.Intersect([RegionMapInputSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateReplicationSetInput' },
)

export const CreateResponsePlanInputSchema = t.Object(
  {
    actions: t.Optional(t.Intersect([ActionsListSchema, t.Unknown()])),
    chatChannel: t.Optional(t.Intersect([ChatChannelSchema, t.Unknown()])),
    clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    displayName: t.Optional(t.Intersect([ResponsePlanDisplayNameSchema, t.Unknown()])),
    engagements: t.Optional(t.Intersect([EngagementSetSchema, t.Unknown()])),
    incidentTemplate: t.Intersect([IncidentTemplateSchema, t.Unknown()]),
    integrations: t.Optional(t.Intersect([IntegrationsSchema, t.Unknown()])),
    name: t.Intersect([ResponsePlanNameSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateResponsePlanInput' },
)

export const CreateTimelineEventInputSchema = t.Object(
  {
    clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    eventData: t.Intersect([EventDataSchema, t.Unknown()]),
    eventReferences: t.Optional(t.Intersect([EventReferenceListSchema, t.Unknown()])),
    eventTime: t.Intersect([TimestampSchema, t.Unknown()]),
    eventType: t.Intersect([TimelineEventTypeSchema, t.Unknown()]),
    incidentRecordArn: t.Intersect([ArnSchema, t.Unknown()]),
  },
  { title: 'CreateTimelineEventInput' },
)

export const DeleteIncidentRecordInputSchema = t.Object(
  { arn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DeleteIncidentRecordInput' },
)

export const DeleteReplicationSetInputSchema = t.Object({}, { title: 'DeleteReplicationSetInput' })

export const DeleteResourcePolicyInputSchema = t.Object(
  {
    policyId: t.Intersect([PolicyIdSchema, t.Unknown()]),
    resourceArn: t.Intersect([ArnSchema, t.Unknown()]),
  },
  { title: 'DeleteResourcePolicyInput' },
)

export const DeleteResponsePlanInputSchema = t.Object(
  { arn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DeleteResponsePlanInput' },
)

export const DeleteTimelineEventInputSchema = t.Object(
  {
    eventId: t.Intersect([UUIDSchema, t.Unknown()]),
    incidentRecordArn: t.Intersect([ArnSchema, t.Unknown()]),
  },
  { title: 'DeleteTimelineEventInput' },
)

export const DynamicSsmParametersKeyStringSchema = t.String({ minLength: 1, maxLength: 50 })

export const FilterListSchema = t.Array(FilterSchema, { minItems: 0, maxItems: 5 })

export const GetIncidentRecordInputSchema = t.Object({}, { title: 'GetIncidentRecordInput' })

export const GetReplicationSetInputSchema = t.Object({}, { title: 'GetReplicationSetInput' })

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const GetResourcePoliciesInputSchema = t.Object(
  {
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'GetResourcePoliciesInput' },
)

export const GetResponsePlanInputSchema = t.Object({}, { title: 'GetResponsePlanInput' })

export const GetTimelineEventInputSchema = t.Object({}, { title: 'GetTimelineEventInput' })

export const ListIncidentRecordsInputSchema = t.Object(
  {
    filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListIncidentRecordsInput' },
)

export const ListRelatedItemsInputSchema = t.Object(
  {
    incidentRecordArn: t.Intersect([ArnSchema, t.Unknown()]),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListRelatedItemsInput' },
)

export const ListReplicationSetsInputSchema = t.Object(
  {
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListReplicationSetsInput' },
)

export const ListResponsePlansInputSchema = t.Object(
  {
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListResponsePlansInput' },
)

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const TimelineEventSortSchema = t.Literal('EVENT_TIME')

export const SortOrderSchema = t.UnionEnum(['ASCENDING', 'DESCENDING'], { default: undefined })

export const ListTimelineEventsInputSchema = t.Object(
  {
    filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    incidentRecordArn: t.Intersect([ArnSchema, t.Unknown()]),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    sortBy: t.Optional(t.Intersect([TimelineEventSortSchema, t.Unknown()])),
    sortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
  },
  { title: 'ListTimelineEventsInput' },
)

export const PutResourcePolicyInputSchema = t.Object(
  {
    policy: t.Intersect([PolicySchema, t.Unknown()]),
    resourceArn: t.Intersect([ArnSchema, t.Unknown()]),
  },
  { title: 'PutResourcePolicyInput' },
)

export const RelatedItemsUpdateSchema = t.Object(
  {
    itemToAdd: t.Optional(t.Intersect([RelatedItemSchema, t.Unknown()])),
    itemToRemove: t.Optional(t.Intersect([ItemIdentifierSchema, t.Unknown()])),
  },
  { description: "Details about the related item you're adding." },
)

export const SsmParametersKeyStringSchema = t.String({ minLength: 1, maxLength: 50 })

export const TriggerDetailsSchema = t.Object(
  {
    rawData: t.Optional(t.Intersect([RawDataSchema, t.Unknown()])),
    source: t.Intersect([IncidentSourceSchema, t.Unknown()]),
    timestamp: t.Intersect([TimestampSchema, t.Unknown()]),
    triggerArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  },
  { description: 'Details about what caused the incident to be created in Incident Manager.' },
)

export const StartIncidentInputSchema = t.Object(
  {
    clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    impact: t.Optional(t.Intersect([ImpactSchema, t.Unknown()])),
    relatedItems: t.Optional(t.Intersect([RelatedItemListSchema, t.Unknown()])),
    responsePlanArn: t.Intersect([ArnSchema, t.Unknown()]),
    title: t.Optional(t.Intersect([IncidentTitleSchema, t.Unknown()])),
    triggerDetails: t.Optional(t.Intersect([TriggerDetailsSchema, t.Unknown()])),
  },
  { title: 'StartIncidentInput' },
)

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 1, maxItems: 50 })

export const TagMapUpdateSchema = t.Record(t.String(), TagValueSchema, {
  minProperties: 0,
  maxProperties: 50,
})

export const TagResourceRequestSchema = t.Object(
  { tags: t.Intersect([TagMapSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateDeletionProtectionInputSchema = t.Object(
  {
    arn: t.Intersect([ArnSchema, t.Unknown()]),
    clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    deletionProtected: t.Intersect([BooleanSchema, t.Unknown()]),
  },
  { title: 'UpdateDeletionProtectionInput' },
)

export const UpdateIncidentRecordInputSchema = t.Object(
  {
    arn: t.Intersect([ArnSchema, t.Unknown()]),
    chatChannel: t.Optional(t.Intersect([ChatChannelSchema, t.Unknown()])),
    clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    impact: t.Optional(t.Intersect([ImpactSchema, t.Unknown()])),
    notificationTargets: t.Optional(t.Intersect([NotificationTargetSetSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([IncidentRecordStatusSchema, t.Unknown()])),
    summary: t.Optional(t.Intersect([IncidentSummarySchema, t.Unknown()])),
    title: t.Optional(t.Intersect([IncidentTitleSchema, t.Unknown()])),
  },
  { title: 'UpdateIncidentRecordInput' },
)

export const UpdateRelatedItemsInputSchema = t.Object(
  {
    clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    incidentRecordArn: t.Intersect([ArnSchema, t.Unknown()]),
    relatedItemsUpdate: t.Intersect([RelatedItemsUpdateSchema, t.Unknown()]),
  },
  { title: 'UpdateRelatedItemsInput' },
)

export const UpdateReplicationSetInputActionsListSchema = t.Array(
  UpdateReplicationSetActionSchema,
  { minItems: 1, maxItems: 1 },
)

export const UpdateReplicationSetInputSchema = t.Object(
  {
    actions: t.Intersect([UpdateReplicationSetInputActionsListSchema, t.Unknown()]),
    arn: t.Intersect([ArnSchema, t.Unknown()]),
    clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  },
  { title: 'UpdateReplicationSetInput' },
)

export const UpdateResponsePlanInputSchema = t.Object(
  {
    actions: t.Optional(t.Intersect([ActionsListSchema, t.Unknown()])),
    arn: t.Intersect([ArnSchema, t.Unknown()]),
    chatChannel: t.Optional(t.Intersect([ChatChannelSchema, t.Unknown()])),
    clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    displayName: t.Optional(t.Intersect([ResponsePlanDisplayNameSchema, t.Unknown()])),
    engagements: t.Optional(t.Intersect([EngagementSetSchema, t.Unknown()])),
    incidentTemplateDedupeString: t.Optional(t.Intersect([DedupeStringSchema, t.Unknown()])),
    incidentTemplateImpact: t.Optional(t.Intersect([ImpactSchema, t.Unknown()])),
    incidentTemplateNotificationTargets: t.Optional(
      t.Intersect([NotificationTargetSetSchema, t.Unknown()]),
    ),
    incidentTemplateSummary: t.Optional(t.Intersect([IncidentSummarySchema, t.Unknown()])),
    incidentTemplateTags: t.Optional(t.Intersect([TagMapUpdateSchema, t.Unknown()])),
    incidentTemplateTitle: t.Optional(t.Intersect([IncidentTitleSchema, t.Unknown()])),
    integrations: t.Optional(t.Intersect([IntegrationsSchema, t.Unknown()])),
  },
  { title: 'UpdateResponsePlanInput' },
)

export const UpdateTimelineEventInputSchema = t.Object(
  {
    clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    eventData: t.Optional(t.Intersect([EventDataSchema, t.Unknown()])),
    eventId: t.Intersect([UUIDSchema, t.Unknown()]),
    eventReferences: t.Optional(t.Intersect([EventReferenceListSchema, t.Unknown()])),
    eventTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    eventType: t.Optional(t.Intersect([TimelineEventTypeSchema, t.Unknown()])),
    incidentRecordArn: t.Intersect([ArnSchema, t.Unknown()]),
  },
  { title: 'UpdateTimelineEventInput' },
)
