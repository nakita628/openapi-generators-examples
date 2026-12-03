import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ArnSchema = Type.String({
  ref: 'Arn',
  pattern: '^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$',
  minLength: 0,
  maxLength: 1000,
})

export type Arn = Static<typeof ArnSchema>

export const CreateReplicationSetOutputSchema = Type.Object(
  {
    arn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the replication set. ' }),
    ]),
  },
  { ref: 'CreateReplicationSetOutput' },
)

export type CreateReplicationSetOutput = Static<typeof CreateReplicationSetOutputSchema>

export const SseKmsKeySchema = Type.String({ ref: 'SseKmsKey', minLength: 0, maxLength: 2048 })

export type SseKmsKey = Static<typeof SseKmsKeySchema>

export const RegionMapInputValueSchema = Type.Object(
  {
    sseKmsKeyId: Type.Optional(
      Type.Intersect([
        SseKmsKeySchema,
        Type.Any({ description: 'The KMS key used to encrypt the data in your replication set.' }),
      ]),
    ),
  },
  {
    ref: 'RegionMapInputValue',
    description:
      "The mapping between a Amazon Web Services Region and the key that's used to encrypt the data.",
  },
)

export type RegionMapInputValue = Static<typeof RegionMapInputValueSchema>

export const TagValueSchema = Type.String({
  ref: 'TagValue',
  pattern: '^[A-Za-z0-9 _=@:.+-/]*$',
  minLength: 0,
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const ServiceQuotaExceededExceptionSchema = Type.Any({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = Static<typeof ServiceQuotaExceededExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const InternalServerExceptionSchema = Type.Any({ ref: 'InternalServerException' })

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const CreateResponsePlanOutputSchema = Type.Object(
  {
    arn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the response plan.' }),
    ]),
  },
  { ref: 'CreateResponsePlanOutput' },
)

export type CreateResponsePlanOutput = Static<typeof CreateResponsePlanOutputSchema>

export const SsmAutomationDocumentNameStringSchema = Type.String({
  ref: 'SsmAutomationDocumentNameString',
  pattern: '^[a-zA-Z0-9_\\-.:/]{3,128}$',
})

export type SsmAutomationDocumentNameString = Static<typeof SsmAutomationDocumentNameStringSchema>

export const SsmAutomationDocumentVersionStringSchema = Type.String({
  ref: 'SsmAutomationDocumentVersionString',
  minLength: 0,
  maxLength: 128,
})

export type SsmAutomationDocumentVersionString = Static<
  typeof SsmAutomationDocumentVersionStringSchema
>

export const VariableTypeSchema = Type.Union(
  [Type.Literal('INCIDENT_RECORD_ARN'), Type.Literal('INVOLVED_RESOURCES')],
  { ref: 'VariableType' },
)

export type VariableType = Static<typeof VariableTypeSchema>

export const DynamicSsmParameterValueSchema = Type.Object(
  {
    variable: Type.Optional(
      Type.Intersect([
        VariableTypeSchema,
        Type.Any({
          description:
            'Variable dynamic parameters. A parameter value is determined when an incident is created.',
        }),
      ]),
    ),
  },
  { ref: 'DynamicSsmParameterValue', description: 'The dynamic SSM parameter value.' },
)

export type DynamicSsmParameterValue = Static<typeof DynamicSsmParameterValueSchema>

export const DynamicSsmParametersSchema = Type.Record(
  Type.String(),
  DynamicSsmParameterValueSchema,
  { ref: 'DynamicSsmParameters', minProperties: 1, maxProperties: 200 },
)

export type DynamicSsmParameters = Static<typeof DynamicSsmParametersSchema>

export const SsmParameterValuesMemberStringSchema = Type.String({
  ref: 'SsmParameterValuesMemberString',
  minLength: 0,
  maxLength: 512,
})

export type SsmParameterValuesMemberString = Static<typeof SsmParameterValuesMemberStringSchema>

export const SsmParameterValuesSchema = Type.Array(SsmParameterValuesMemberStringSchema, {
  ref: 'SsmParameterValues',
  minItems: 0,
  maxItems: 100,
})

export type SsmParameterValues = Static<typeof SsmParameterValuesSchema>

export const SsmParametersSchema = Type.Record(Type.String(), SsmParameterValuesSchema, {
  ref: 'SsmParameters',
  minProperties: 1,
  maxProperties: 200,
})

export type SsmParameters = Static<typeof SsmParametersSchema>

export const RoleArnSchema = Type.String({
  ref: 'RoleArn',
  pattern: '^arn:aws(-cn|-us-gov)?:iam::([0-9]{12})?:role/.+$',
  minLength: 0,
  maxLength: 1000,
})

export type RoleArn = Static<typeof RoleArnSchema>

export const SsmTargetAccountSchema = Type.Union(
  [Type.Literal('RESPONSE_PLAN_OWNER_ACCOUNT'), Type.Literal('IMPACTED_ACCOUNT')],
  { ref: 'SsmTargetAccount' },
)

export type SsmTargetAccount = Static<typeof SsmTargetAccountSchema>

export const SsmAutomationSchema = Type.Object(
  {
    documentName: Type.Intersect([
      SsmAutomationDocumentNameStringSchema,
      Type.Any({ description: "The automation document's name." }),
    ]),
    documentVersion: Type.Optional(
      Type.Intersect([
        SsmAutomationDocumentVersionStringSchema,
        Type.Any({ description: "The automation document's version to use when running." }),
      ]),
    ),
    dynamicParameters: Type.Optional(
      Type.Intersect([
        DynamicSsmParametersSchema,
        Type.Any({
          description:
            'The key-value pair to resolve dynamic parameter values when processing a Systems Manager Automation runbook.',
        }),
      ]),
    ),
    parameters: Type.Optional(
      Type.Intersect([
        SsmParametersSchema,
        Type.Any({
          description: 'The key-value pair parameters to use when running the automation document.',
        }),
      ]),
    ),
    roleArn: Type.Intersect([
      RoleArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the role that the automation document will assume when running commands.',
      }),
    ]),
    targetAccount: Type.Optional(
      Type.Intersect([
        SsmTargetAccountSchema,
        Type.Any({
          description:
            'The account that the automation document will be run in. This can be in either the management account or an application account.',
        }),
      ]),
    ),
  },
  {
    ref: 'SsmAutomation',
    description:
      'Details about the Systems Manager automation document that will be used as a runbook during an incident.',
  },
)

export type SsmAutomation = Static<typeof SsmAutomationSchema>

export const ActionSchema = Type.Object(
  {
    ssmAutomation: Type.Optional(
      Type.Intersect([
        SsmAutomationSchema,
        Type.Any({
          description:
            'The Systems Manager automation document to start as the runbook at the beginning of the incident.',
        }),
      ]),
    ),
  },
  {
    ref: 'Action',
    description:
      'The action that starts at the beginning of an incident. The response plan defines the action.',
  },
)

export type Action = Static<typeof ActionSchema>

export const SnsArnSchema = Type.String({ ref: 'SnsArn', minLength: 0, maxLength: 1000 })

export type SnsArn = Static<typeof SnsArnSchema>

export const ChatbotSnsConfigurationSetSchema = Type.Array(SnsArnSchema, {
  ref: 'ChatbotSnsConfigurationSet',
  minItems: 1,
  maxItems: 5,
})

export type ChatbotSnsConfigurationSet = Static<typeof ChatbotSnsConfigurationSetSchema>

export const EmptyChatChannelSchema = Type.Object(
  {},
  {
    ref: 'EmptyChatChannel',
    description: 'Used to remove the chat channel from an incident record or response plan.',
  },
)

export type EmptyChatChannel = Static<typeof EmptyChatChannelSchema>

export const SsmContactsArnSchema = Type.String({
  ref: 'SsmContactsArn',
  pattern: '^arn:aws(-cn|-us-gov)?:ssm-contacts:[a-z0-9-]*:([0-9]{12}):contact/[a-z0-9_-]+$',
  minLength: 0,
  maxLength: 2048,
})

export type SsmContactsArn = Static<typeof SsmContactsArnSchema>

export const DedupeStringSchema = Type.String({
  ref: 'DedupeString',
  minLength: 0,
  maxLength: 1000,
})

export type DedupeString = Static<typeof DedupeStringSchema>

export const ImpactSchema = Type.Integer({ ref: 'Impact', minimum: 1, maximum: 5 })

export type Impact = Static<typeof ImpactSchema>

export const TagMapSchema = Type.Record(Type.String(), TagValueSchema, {
  ref: 'TagMap',
  minProperties: 1,
  maxProperties: 50,
})

export type TagMap = Static<typeof TagMapSchema>

export const NotificationTargetItemSchema = Type.Object(
  {
    snsTopicArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the SNS topic.' }),
      ]),
    ),
  },
  {
    ref: 'NotificationTargetItem',
    description: 'The SNS targets that are notified when updates are made to an incident.',
  },
)

export type NotificationTargetItem = Static<typeof NotificationTargetItemSchema>

export const NotificationTargetSetSchema = Type.Array(NotificationTargetItemSchema, {
  ref: 'NotificationTargetSet',
  minItems: 0,
  maxItems: 10,
})

export type NotificationTargetSet = Static<typeof NotificationTargetSetSchema>

export const IncidentSummarySchema = Type.String({
  ref: 'IncidentSummary',
  minLength: 0,
  maxLength: 8000,
})

export type IncidentSummary = Static<typeof IncidentSummarySchema>

export const IncidentTitleSchema = Type.String({
  ref: 'IncidentTitle',
  minLength: 0,
  maxLength: 200,
})

export type IncidentTitle = Static<typeof IncidentTitleSchema>

export const PagerDutyConfigurationNameStringSchema = Type.String({
  ref: 'PagerDutyConfigurationNameString',
  minLength: 1,
  maxLength: 200,
})

export type PagerDutyConfigurationNameString = Static<typeof PagerDutyConfigurationNameStringSchema>

export const PagerDutyIncidentConfigurationServiceIdStringSchema = Type.String({
  ref: 'PagerDutyIncidentConfigurationServiceIdString',
  minLength: 1,
  maxLength: 200,
})

export type PagerDutyIncidentConfigurationServiceIdString = Static<
  typeof PagerDutyIncidentConfigurationServiceIdStringSchema
>

export const PagerDutyIncidentConfigurationSchema = Type.Object(
  {
    serviceId: Type.Intersect([
      PagerDutyIncidentConfigurationServiceIdStringSchema,
      Type.Any({
        description:
          'The ID of the PagerDuty service that the response plan associates with an incident when it launches.',
      }),
    ]),
  },
  {
    ref: 'PagerDutyIncidentConfiguration',
    description: 'Details about the PagerDuty service where the response plan creates an incident.',
  },
)

export type PagerDutyIncidentConfiguration = Static<typeof PagerDutyIncidentConfigurationSchema>

export const PagerDutyConfigurationSecretIdStringSchema = Type.String({
  ref: 'PagerDutyConfigurationSecretIdString',
  minLength: 1,
  maxLength: 512,
})

export type PagerDutyConfigurationSecretIdString = Static<
  typeof PagerDutyConfigurationSecretIdStringSchema
>

export const PagerDutyConfigurationSchema = Type.Object(
  {
    name: Type.Intersect([
      PagerDutyConfigurationNameStringSchema,
      Type.Any({ description: 'The name of the PagerDuty configuration.' }),
    ]),
    pagerDutyIncidentConfiguration: Type.Intersect([
      PagerDutyIncidentConfigurationSchema,
      Type.Any({
        description: 'Details about the PagerDuty service associated with the configuration.',
      }),
    ]),
    secretId: Type.Intersect([
      PagerDutyConfigurationSecretIdStringSchema,
      Type.Any({
        description:
          'The ID of the Amazon Web Services Secrets Manager secret that stores your PagerDuty key, either a General Access REST API Key or User Token REST API Key, and other user credentials.',
      }),
    ]),
  },
  {
    ref: 'PagerDutyConfiguration',
    description: 'Details about the PagerDuty configuration for a response plan.',
  },
)

export type PagerDutyConfiguration = Static<typeof PagerDutyConfigurationSchema>

export const IntegrationSchema = Type.Object(
  {
    pagerDutyConfiguration: Type.Optional(
      Type.Intersect([
        PagerDutyConfigurationSchema,
        Type.Any({
          description:
            'Information about the PagerDuty service where the response plan creates an incident.',
        }),
      ]),
    ),
  },
  {
    ref: 'Integration',
    description: 'Information about third-party services integrated into a response plan.',
  },
)

export type Integration = Static<typeof IntegrationSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const UUIDSchema = Type.String({ ref: 'UUID', minLength: 0, maxLength: 50 })

export type UUID = Static<typeof UUIDSchema>

export const CreateTimelineEventOutputSchema = Type.Object(
  {
    eventId: Type.Intersect([
      UUIDSchema,
      Type.Any({ description: 'The ID of the event for easy reference later. ' }),
    ]),
    incidentRecordArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the incident record that you added the event to.' }),
    ]),
  },
  { ref: 'CreateTimelineEventOutput' },
)

export type CreateTimelineEventOutput = Static<typeof CreateTimelineEventOutputSchema>

export const GeneratedIdSchema = Type.String({
  ref: 'GeneratedId',
  pattern:
    '^related-item/(ANALYSIS|INCIDENT|METRIC|PARENT|ATTACHMENT|OTHER|AUTOMATION|INVOLVED_RESOURCE|TASK)/([0-9]|[A-F]){32}$',
  minLength: 0,
  maxLength: 200,
})

export type GeneratedId = Static<typeof GeneratedIdSchema>

export const EventReferenceSchema = Type.Object(
  {
    relatedItemId: Type.Optional(
      Type.Intersect([
        GeneratedIdSchema,
        Type.Any({
          description:
            'The ID of a <code>RelatedItem</code> referenced in a <code>TimelineEvent</code>.',
        }),
      ]),
    ),
    resource: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of an Amazon Web Services resource referenced in a <code>TimelineEvent</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'EventReference',
    description:
      'An item referenced in a <code>TimelineEvent</code> that is involved in or somehow associated with an incident. You can specify an Amazon Resource Name (ARN) for an Amazon Web Services resource or a <code>RelatedItem</code> ID.',
  },
)

export type EventReference = Static<typeof EventReferenceSchema>

export const DeleteIncidentRecordOutputSchema = Type.Object(
  {},
  { ref: 'DeleteIncidentRecordOutput' },
)

export type DeleteIncidentRecordOutput = Static<typeof DeleteIncidentRecordOutputSchema>

export const DeleteReplicationSetOutputSchema = Type.Object(
  {},
  { ref: 'DeleteReplicationSetOutput' },
)

export type DeleteReplicationSetOutput = Static<typeof DeleteReplicationSetOutputSchema>

export const DeleteResourcePolicyOutputSchema = Type.Object(
  {},
  { ref: 'DeleteResourcePolicyOutput' },
)

export type DeleteResourcePolicyOutput = Static<typeof DeleteResourcePolicyOutputSchema>

export const DeleteResponsePlanOutputSchema = Type.Object({}, { ref: 'DeleteResponsePlanOutput' })

export type DeleteResponsePlanOutput = Static<typeof DeleteResponsePlanOutputSchema>

export const DeleteTimelineEventOutputSchema = Type.Object({}, { ref: 'DeleteTimelineEventOutput' })

export type DeleteTimelineEventOutput = Static<typeof DeleteTimelineEventOutputSchema>

export const AutomationExecutionSchema = Type.Object(
  {
    ssmExecutionArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the automation process.' }),
      ]),
    ),
  },
  {
    ref: 'AutomationExecution',
    description:
      'The Systems Manager automation document process to start as the runbook at the beginning of the incident.',
  },
)

export type AutomationExecution = Static<typeof AutomationExecutionSchema>

export const AutomationExecutionSetSchema = Type.Array(AutomationExecutionSchema, {
  ref: 'AutomationExecutionSet',
  minItems: 0,
  maxItems: 100,
})

export type AutomationExecutionSet = Static<typeof AutomationExecutionSetSchema>

export const ChatChannelSchema = Type.Object(
  {
    chatbotSns: Type.Optional(
      Type.Intersect([
        ChatbotSnsConfigurationSetSchema,
        Type.Any({
          description:
            'The Amazon SNS targets that Chatbot uses to notify the chat channel of updates to an incident. You can also make updates to the incident through the chat channel by using the Amazon SNS topics. ',
        }),
      ]),
    ),
    empty: Type.Optional(
      Type.Intersect([
        EmptyChatChannelSchema,
        Type.Any({
          description: 'Used to remove the chat channel from an incident record or response plan.',
        }),
      ]),
    ),
  },
  {
    ref: 'ChatChannel',
    description: 'The Chatbot chat channel used for collaboration during an incident.',
  },
)

export type ChatChannel = Static<typeof ChatChannelSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const ServicePrincipalSchema = Type.String({
  ref: 'ServicePrincipal',
  minLength: 0,
  maxLength: 1000,
})

export type ServicePrincipal = Static<typeof ServicePrincipalSchema>

export const IncidentSourceSchema = Type.String({
  ref: 'IncidentSource',
  minLength: 0,
  maxLength: 50,
})

export type IncidentSource = Static<typeof IncidentSourceSchema>

export const IncidentRecordSourceSchema = Type.Object(
  {
    createdBy: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The principal that started the incident.' }),
    ]),
    invokedBy: Type.Optional(
      Type.Intersect([
        ServicePrincipalSchema,
        Type.Any({
          description:
            'The service principal that assumed the role specified in <code>createdBy</code>. If no service principal assumed the role this will be left blank.',
        }),
      ]),
    ),
    resourceArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The resource that caused the incident to be created.' }),
      ]),
    ),
    source: Type.Intersect([
      IncidentSourceSchema,
      Type.Any({
        description:
          'The service that started the incident. This can be manually created from Incident Manager, automatically created using an Amazon CloudWatch alarm, or Amazon EventBridge event.',
      }),
    ]),
  },
  {
    ref: 'IncidentRecordSource',
    description: 'Details about what created the incident record and when it was created.',
  },
)

export type IncidentRecordSource = Static<typeof IncidentRecordSourceSchema>

export const IncidentRecordStatusSchema = Type.Union(
  [Type.Literal('OPEN'), Type.Literal('RESOLVED')],
  { ref: 'IncidentRecordStatus' },
)

export type IncidentRecordStatus = Static<typeof IncidentRecordStatusSchema>

export const IncidentRecordSchema = Type.Object(
  {
    arn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the incident record.' }),
    ]),
    automationExecutions: Type.Optional(
      Type.Intersect([
        AutomationExecutionSetSchema,
        Type.Any({
          description:
            "The runbook, or automation document, that's run at the beginning of the incident.",
        }),
      ]),
    ),
    chatChannel: Type.Optional(
      Type.Intersect([
        ChatChannelSchema,
        Type.Any({ description: 'The chat channel used for collaboration during an incident.' }),
      ]),
    ),
    creationTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time that Incident Manager created the incident record.' }),
    ]),
    dedupeString: Type.Intersect([
      DedupeStringSchema,
      Type.Any({
        description:
          'The string Incident Manager uses to prevent duplicate incidents from being created by the same incident in the same account.',
      }),
    ]),
    impact: Type.Intersect([
      ImpactSchema,
      Type.Any({ description: 'The impact of the incident on customers and applications.' }),
    ]),
    incidentRecordSource: Type.Intersect([
      IncidentRecordSourceSchema,
      Type.Any({ description: 'Details about the action that started the incident.' }),
    ]),
    lastModifiedBy: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'Who modified the incident most recently.' }),
    ]),
    lastModifiedTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time at which the incident was most recently modified.' }),
    ]),
    notificationTargets: Type.Optional(
      Type.Intersect([
        NotificationTargetSetSchema,
        Type.Any({
          description:
            'The Amazon SNS targets that are notified when updates are made to an incident.',
        }),
      ]),
    ),
    resolvedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The time at which the incident was resolved. This appears as a timeline event.',
        }),
      ]),
    ),
    status: Type.Intersect([
      IncidentRecordStatusSchema,
      Type.Any({ description: 'The current status of the incident.' }),
    ]),
    summary: Type.Optional(
      Type.Intersect([
        IncidentSummarySchema,
        Type.Any({
          description:
            "The summary of the incident. The summary is a brief synopsis of what occurred, what's currently happening, and context of the incident.",
        }),
      ]),
    ),
    title: Type.Intersect([
      IncidentTitleSchema,
      Type.Any({ description: 'The title of the incident.' }),
    ]),
  },
  {
    ref: 'IncidentRecord',
    description: "The record of the incident that's created when an incident occurs.",
  },
)

export type IncidentRecord = Static<typeof IncidentRecordSchema>

export const GetIncidentRecordOutputSchema = Type.Object(
  {
    incidentRecord: Type.Intersect([
      IncidentRecordSchema,
      Type.Any({ description: 'Details the structure of the incident record.' }),
    ]),
  },
  { ref: 'GetIncidentRecordOutput' },
)

export type GetIncidentRecordOutput = Static<typeof GetIncidentRecordOutputSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const RegionStatusSchema = Type.Union(
  [
    Type.Literal('ACTIVE'),
    Type.Literal('CREATING'),
    Type.Literal('DELETING'),
    Type.Literal('FAILED'),
  ],
  { ref: 'RegionStatus' },
)

export type RegionStatus = Static<typeof RegionStatusSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const RegionInfoSchema = Type.Object(
  {
    sseKmsKeyId: Type.Optional(
      Type.Intersect([
        SseKmsKeySchema,
        Type.Any({
          description:
            'The ID of the KMS key used to encrypt the data in this Amazon Web Services Region.',
        }),
      ]),
    ),
    status: Type.Intersect([
      RegionStatusSchema,
      Type.Any({
        description: 'The status of the Amazon Web Services Region in the replication set.',
      }),
    ]),
    statusMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Information displayed about the status of the Amazon Web Services Region.',
        }),
      ]),
    ),
    statusUpdateDateTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          "The most recent date and time that Incident Manager updated the Amazon Web Services Region's status.",
      }),
    ]),
  },
  {
    ref: 'RegionInfo',
    description: 'Information about a Amazon Web Services Region in your replication set.',
  },
)

export type RegionInfo = Static<typeof RegionInfoSchema>

export const RegionInfoMapSchema = Type.Record(Type.String(), RegionInfoSchema, {
  ref: 'RegionInfoMap',
})

export type RegionInfoMap = Static<typeof RegionInfoMapSchema>

export const ReplicationSetStatusSchema = Type.Union(
  [
    Type.Literal('ACTIVE'),
    Type.Literal('CREATING'),
    Type.Literal('UPDATING'),
    Type.Literal('DELETING'),
    Type.Literal('FAILED'),
  ],
  { ref: 'ReplicationSetStatus' },
)

export type ReplicationSetStatus = Static<typeof ReplicationSetStatusSchema>

export const ReplicationSetSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the replication set.' }),
      ]),
    ),
    createdBy: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'Details about who created the replication set.' }),
    ]),
    createdTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'When the replication set was created.' }),
    ]),
    deletionProtected: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          "Determines if the replication set deletion protection is enabled or not. If deletion protection is enabled, you can't delete the last Amazon Web Services Region in the replication set. ",
      }),
    ]),
    lastModifiedBy: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'Who last modified the replication set.' }),
    ]),
    lastModifiedTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'When the replication set was last updated.' }),
    ]),
    regionMap: Type.Intersect([
      RegionInfoMapSchema,
      Type.Any({
        description:
          "The map between each Amazon Web Services Region in your replication set and the KMS key that's used to encrypt the data in that Region.",
      }),
    ]),
    status: Type.Intersect([
      ReplicationSetStatusSchema,
      Type.Any({
        description:
          "The status of the replication set. If the replication set is still pending, you can't use Incident Manager functionality.",
      }),
    ]),
  },
  {
    ref: 'ReplicationSet',
    description:
      'The set of Amazon Web Services Region that your Incident Manager data will be replicated to and the KMS key used to encrypt the data. ',
  },
)

export type ReplicationSet = Static<typeof ReplicationSetSchema>

export const GetReplicationSetOutputSchema = Type.Object(
  {
    replicationSet: Type.Intersect([
      ReplicationSetSchema,
      Type.Any({ description: 'Details of the replication set.' }),
    ]),
  },
  { ref: 'GetReplicationSetOutput' },
)

export type GetReplicationSetOutput = Static<typeof GetReplicationSetOutputSchema>

export const NextTokenSchema = Type.String({ ref: 'NextToken', minLength: 0, maxLength: 2000 })

export type NextToken = Static<typeof NextTokenSchema>

export const PolicySchema = Type.String({ ref: 'Policy', minLength: 0, maxLength: 4000 })

export type Policy = Static<typeof PolicySchema>

export const PolicyIdSchema = Type.String({ ref: 'PolicyId', minLength: 0, maxLength: 256 })

export type PolicyId = Static<typeof PolicyIdSchema>

export const ResourcePolicySchema = Type.Object(
  {
    policyDocument: Type.Intersect([
      PolicySchema,
      Type.Any({ description: 'The JSON blob that describes the policy.' }),
    ]),
    policyId: Type.Intersect([
      PolicyIdSchema,
      Type.Any({ description: 'The ID of the resource policy.' }),
    ]),
    ramResourceShareRegion: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The Amazon Web Services Region that policy allows resources to be used in.',
      }),
    ]),
  },
  {
    ref: 'ResourcePolicy',
    description:
      'The resource policy that allows Incident Manager to perform actions on resources on your behalf.',
  },
)

export type ResourcePolicy = Static<typeof ResourcePolicySchema>

export const ResourcePolicyListSchema = Type.Array(ResourcePolicySchema, {
  ref: 'ResourcePolicyList',
  minItems: 0,
  maxItems: 100,
})

export type ResourcePolicyList = Static<typeof ResourcePolicyListSchema>

export const GetResourcePoliciesOutputSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The pagination token to continue to the next page of results.' }),
      ]),
    ),
    resourcePolicies: Type.Intersect([
      ResourcePolicyListSchema,
      Type.Any({ description: 'Details about the resource policy attached to the response plan.' }),
    ]),
  },
  { ref: 'GetResourcePoliciesOutput' },
)

export type GetResourcePoliciesOutput = Static<typeof GetResourcePoliciesOutputSchema>

export const ActionsListSchema = Type.Array(ActionSchema, {
  ref: 'ActionsList',
  minItems: 0,
  maxItems: 1,
})

export type ActionsList = Static<typeof ActionsListSchema>

export const ResponsePlanDisplayNameSchema = Type.String({
  ref: 'ResponsePlanDisplayName',
  minLength: 0,
  maxLength: 200,
})

export type ResponsePlanDisplayName = Static<typeof ResponsePlanDisplayNameSchema>

export const EngagementSetSchema = Type.Array(SsmContactsArnSchema, {
  ref: 'EngagementSet',
  minItems: 0,
  maxItems: 5,
})

export type EngagementSet = Static<typeof EngagementSetSchema>

export const IncidentTemplateSchema = Type.Object(
  {
    dedupeString: Type.Optional(
      Type.Intersect([
        DedupeStringSchema,
        Type.Any({
          description:
            'Used to stop Incident Manager from creating multiple incident records for the same incident. ',
        }),
      ]),
    ),
    impact: Type.Intersect([
      ImpactSchema,
      Type.Any({ description: 'The impact of the incident on your customers and applications. ' }),
    ]),
    incidentTags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'Tags to assign to the template. When the <code>StartIncident</code> API action is called, Incident Manager assigns the tags specified in the template to the incident.',
        }),
      ]),
    ),
    notificationTargets: Type.Optional(
      Type.Intersect([
        NotificationTargetSetSchema,
        Type.Any({
          description:
            'The Amazon SNS targets that are notified when updates are made to an incident.',
        }),
      ]),
    ),
    summary: Type.Optional(
      Type.Intersect([
        IncidentSummarySchema,
        Type.Any({
          description:
            "The summary of the incident. The summary is a brief synopsis of what occurred, what's currently happening, and context.",
        }),
      ]),
    ),
    title: Type.Intersect([
      IncidentTitleSchema,
      Type.Any({ description: 'The title of the incident. ' }),
    ]),
  },
  {
    ref: 'IncidentTemplate',
    description:
      'Basic details used in creating a response plan. The response plan is then used to create an incident record.',
  },
)

export type IncidentTemplate = Static<typeof IncidentTemplateSchema>

export const IntegrationsSchema = Type.Array(IntegrationSchema, {
  ref: 'Integrations',
  minItems: 0,
  maxItems: 1,
})

export type Integrations = Static<typeof IntegrationsSchema>

export const ResponsePlanNameSchema = Type.String({
  ref: 'ResponsePlanName',
  pattern: '^[a-zA-Z0-9-_]*$',
  minLength: 1,
  maxLength: 200,
})

export type ResponsePlanName = Static<typeof ResponsePlanNameSchema>

export const GetResponsePlanOutputSchema = Type.Object(
  {
    actions: Type.Optional(
      Type.Intersect([
        ActionsListSchema,
        Type.Any({
          description:
            'The actions that this response plan takes at the beginning of the incident.',
        }),
      ]),
    ),
    arn: Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the response plan.' })]),
    chatChannel: Type.Optional(
      Type.Intersect([
        ChatChannelSchema,
        Type.Any({
          description: 'The Chatbot chat channel used for collaboration during an incident.',
        }),
      ]),
    ),
    displayName: Type.Optional(
      Type.Intersect([
        ResponsePlanDisplayNameSchema,
        Type.Any({ description: 'The long format name of the response plan. Can contain spaces.' }),
      ]),
    ),
    engagements: Type.Optional(
      Type.Intersect([
        EngagementSetSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) for the contacts and escalation plans that the response plan engages during an incident.',
        }),
      ]),
    ),
    incidentTemplate: Type.Intersect([
      IncidentTemplateSchema,
      Type.Any({
        description: 'Details used to create the incident when using this response plan.',
      }),
    ]),
    integrations: Type.Optional(
      Type.Intersect([
        IntegrationsSchema,
        Type.Any({
          description:
            'Information about third-party services integrated into the Incident Manager response plan.',
        }),
      ]),
    ),
    name: Type.Intersect([
      ResponsePlanNameSchema,
      Type.Any({
        description: "The short format name of the response plan. The name can't contain spaces.",
      }),
    ]),
  },
  { ref: 'GetResponsePlanOutput' },
)

export type GetResponsePlanOutput = Static<typeof GetResponsePlanOutputSchema>

export const EventDataSchema = Type.String({ ref: 'EventData', minLength: 0, maxLength: 12000 })

export type EventData = Static<typeof EventDataSchema>

export const EventReferenceListSchema = Type.Array(EventReferenceSchema, {
  ref: 'EventReferenceList',
  minItems: 0,
  maxItems: 10,
})

export type EventReferenceList = Static<typeof EventReferenceListSchema>

export const TimelineEventTypeSchema = Type.String({
  ref: 'TimelineEventType',
  minLength: 0,
  maxLength: 100,
})

export type TimelineEventType = Static<typeof TimelineEventTypeSchema>

export const TimelineEventSchema = Type.Object(
  {
    eventData: Type.Intersect([
      EventDataSchema,
      Type.Any({ description: 'A short description of the event.' }),
    ]),
    eventId: Type.Intersect([
      UUIDSchema,
      Type.Any({ description: 'The ID of the timeline event.' }),
    ]),
    eventReferences: Type.Optional(
      Type.Intersect([
        EventReferenceListSchema,
        Type.Any({ description: 'A list of references in a <code>TimelineEvent</code>.' }),
      ]),
    ),
    eventTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time that the event occurred.' }),
    ]),
    eventType: Type.Intersect([
      TimelineEventTypeSchema,
      Type.Any({
        description:
          'The type of event that occurred. Currently Incident Manager supports only the <code>Custom Event</code> type.',
      }),
    ]),
    eventUpdatedTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time that the timeline event was last updated.' }),
    ]),
    incidentRecordArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the incident that the event occurred during.',
      }),
    ]),
  },
  { ref: 'TimelineEvent', description: 'A significant event that happened during the incident. ' },
)

export type TimelineEvent = Static<typeof TimelineEventSchema>

export const GetTimelineEventOutputSchema = Type.Object(
  {
    event: Type.Intersect([
      TimelineEventSchema,
      Type.Any({ description: 'Details about the timeline event.' }),
    ]),
  },
  { ref: 'GetTimelineEventOutput' },
)

export type GetTimelineEventOutput = Static<typeof GetTimelineEventOutputSchema>

export const IncidentRecordSummarySchema = Type.Object(
  {
    arn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the incident.' }),
    ]),
    creationTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time the incident was created.' }),
    ]),
    impact: Type.Intersect([
      ImpactSchema,
      Type.Any({ description: 'Defines the impact to customers and applications.' }),
    ]),
    incidentRecordSource: Type.Intersect([
      IncidentRecordSourceSchema,
      Type.Any({ description: 'What caused Incident Manager to create the incident.' }),
    ]),
    resolvedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time the incident was resolved.' }),
      ]),
    ),
    status: Type.Intersect([
      IncidentRecordStatusSchema,
      Type.Any({ description: 'The current status of the incident.' }),
    ]),
    title: Type.Intersect([
      IncidentTitleSchema,
      Type.Any({
        description:
          'The title of the incident. This value is either provided by the response plan or overwritten on creation.',
      }),
    ]),
  },
  { ref: 'IncidentRecordSummary', description: 'Details describing an incident record.' },
)

export type IncidentRecordSummary = Static<typeof IncidentRecordSummarySchema>

export const IncidentRecordSummaryListSchema = Type.Array(IncidentRecordSummarySchema, {
  ref: 'IncidentRecordSummaryList',
  minItems: 0,
  maxItems: 100,
})

export type IncidentRecordSummaryList = Static<typeof IncidentRecordSummaryListSchema>

export const ListIncidentRecordsOutputSchema = Type.Object(
  {
    incidentRecordSummaries: Type.Intersect([
      IncidentRecordSummaryListSchema,
      Type.Any({ description: 'The details of each listed incident record.' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The pagination token to continue to the next page of results.' }),
      ]),
    ),
  },
  { ref: 'ListIncidentRecordsOutput' },
)

export type ListIncidentRecordsOutput = Static<typeof ListIncidentRecordsOutputSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const IntegerListSchema = Type.Array(IntegerSchema, {
  ref: 'IntegerList',
  minItems: 0,
  maxItems: 100,
})

export type IntegerList = Static<typeof IntegerListSchema>

export const StringListMemberStringSchema = Type.String({
  ref: 'StringListMemberString',
  minLength: 0,
  maxLength: 1000,
})

export type StringListMemberString = Static<typeof StringListMemberStringSchema>

export const StringListSchema = Type.Array(StringListMemberStringSchema, {
  ref: 'StringList',
  minItems: 0,
  maxItems: 100,
})

export type StringList = Static<typeof StringListSchema>

export const AttributeValueListSchema = Type.Object(
  {
    integerValues: Type.Optional(
      Type.Intersect([
        IntegerListSchema,
        Type.Any({ description: 'The list of integer values that the filter matches.' }),
      ]),
    ),
    stringValues: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({ description: 'The list of string values that the filter matches.' }),
      ]),
    ),
  },
  {
    ref: 'AttributeValueList',
    description: 'Use the AttributeValueList to filter by string or integer values.',
  },
)

export type AttributeValueList = Static<typeof AttributeValueListSchema>

export const ConditionSchema = Type.Object(
  {
    after: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'After the specified timestamp.' }),
      ]),
    ),
    before: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'Before the specified timestamp' }),
      ]),
    ),
    equals: Type.Optional(
      Type.Intersect([
        AttributeValueListSchema,
        Type.Any({ description: 'The value is equal to the provided string or integer. ' }),
      ]),
    ),
  },
  {
    ref: 'Condition',
    description:
      'A conditional statement with which to compare a value, after a timestamp, before a timestamp, or equal to a string or integer. If multiple conditions are specified, the conditionals become an <code>AND</code>ed statement. If multiple values are specified for a conditional, the values are <code>OR</code>d.',
  },
)

export type Condition = Static<typeof ConditionSchema>

export const FilterKeyStringSchema = Type.String({
  ref: 'FilterKeyString',
  minLength: 0,
  maxLength: 50,
})

export type FilterKeyString = Static<typeof FilterKeyStringSchema>

export const FilterSchema = Type.Object(
  {
    condition: Type.Intersect([
      ConditionSchema,
      Type.Any({
        description:
          'The condition accepts before or after a specified time, equal to a string, or equal to an integer.',
      }),
    ]),
    key: Type.Intersect([
      FilterKeyStringSchema,
      Type.Any({ description: "The key that you're filtering on." }),
    ]),
  },
  { ref: 'Filter', description: 'Filter the selection by using a condition.' },
)

export type Filter = Static<typeof FilterSchema>

export const ItemTypeSchema = Type.Union(
  [
    Type.Literal('ANALYSIS'),
    Type.Literal('INCIDENT'),
    Type.Literal('METRIC'),
    Type.Literal('PARENT'),
    Type.Literal('ATTACHMENT'),
    Type.Literal('OTHER'),
    Type.Literal('AUTOMATION'),
    Type.Literal('INVOLVED_RESOURCE'),
    Type.Literal('TASK'),
  ],
  { ref: 'ItemType' },
)

export type ItemType = Static<typeof ItemTypeSchema>

export const MetricDefinitionSchema = Type.String({
  ref: 'MetricDefinition',
  minLength: 0,
  maxLength: 4000,
})

export type MetricDefinition = Static<typeof MetricDefinitionSchema>

export const PagerDutyIncidentDetailIdStringSchema = Type.String({
  ref: 'PagerDutyIncidentDetailIdString',
  minLength: 1,
  maxLength: 200,
})

export type PagerDutyIncidentDetailIdString = Static<typeof PagerDutyIncidentDetailIdStringSchema>

export const PagerDutyIncidentDetailSecretIdStringSchema = Type.String({
  ref: 'PagerDutyIncidentDetailSecretIdString',
  minLength: 1,
  maxLength: 512,
})

export type PagerDutyIncidentDetailSecretIdString = Static<
  typeof PagerDutyIncidentDetailSecretIdStringSchema
>

export const PagerDutyIncidentDetailSchema = Type.Object(
  {
    autoResolve: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether to resolve the PagerDuty incident when you resolve the associated Incident Manager incident.',
        }),
      ]),
    ),
    id: Type.Intersect([
      PagerDutyIncidentDetailIdStringSchema,
      Type.Any({
        description:
          'The ID of the incident associated with the PagerDuty service for the response plan.',
      }),
    ]),
    secretId: Type.Optional(
      Type.Intersect([
        PagerDutyIncidentDetailSecretIdStringSchema,
        Type.Any({
          description:
            'The ID of the Amazon Web Services Secrets Manager secret that stores your PagerDuty key, either a General Access REST API Key or User Token REST API Key, and other user credentials.',
        }),
      ]),
    ),
  },
  {
    ref: 'PagerDutyIncidentDetail',
    description:
      'Details about the PagerDuty incident associated with an incident created by an Incident Manager response plan.',
  },
)

export type PagerDutyIncidentDetail = Static<typeof PagerDutyIncidentDetailSchema>

export const UrlSchema = Type.String({ ref: 'Url', minLength: 0, maxLength: 1000 })

export type Url = Static<typeof UrlSchema>

export const ItemValueSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the related item, if the related item is an Amazon resource.',
        }),
      ]),
    ),
    metricDefinition: Type.Optional(
      Type.Intersect([
        MetricDefinitionSchema,
        Type.Any({
          description:
            'The metric definition, if the related item is a metric in Amazon CloudWatch.',
        }),
      ]),
    ),
    pagerDutyIncidentDetail: Type.Optional(
      Type.Intersect([
        PagerDutyIncidentDetailSchema,
        Type.Any({
          description: 'Details about an incident that is associated with a PagerDuty incident.',
        }),
      ]),
    ),
    url: Type.Optional(
      Type.Intersect([
        UrlSchema,
        Type.Any({
          description: 'The URL, if the related item is a non-Amazon Web Services resource.',
        }),
      ]),
    ),
  },
  { ref: 'ItemValue', description: 'Describes a related item.' },
)

export type ItemValue = Static<typeof ItemValueSchema>

export const ItemIdentifierSchema = Type.Object(
  {
    type: Type.Intersect([ItemTypeSchema, Type.Any({ description: 'The type of related item. ' })]),
    value: Type.Intersect([
      ItemValueSchema,
      Type.Any({ description: 'Details about the related item.' }),
    ]),
  },
  { ref: 'ItemIdentifier', description: 'Details and type of a related item.' },
)

export type ItemIdentifier = Static<typeof ItemIdentifierSchema>

export const RelatedItemTitleStringSchema = Type.String({
  ref: 'RelatedItemTitleString',
  minLength: 0,
  maxLength: 200,
})

export type RelatedItemTitleString = Static<typeof RelatedItemTitleStringSchema>

export const RelatedItemSchema = Type.Object(
  {
    generatedId: Type.Optional(
      Type.Intersect([
        GeneratedIdSchema,
        Type.Any({
          description:
            "<p>A unique ID for a <code>RelatedItem</code>.</p> <important> <p>Don't specify this parameter when you add a <code>RelatedItem</code> by using the <a>UpdateRelatedItems</a> API action.</p> </important>",
        }),
      ]),
    ),
    identifier: Type.Intersect([
      ItemIdentifierSchema,
      Type.Any({ description: 'Details about the related item.' }),
    ]),
    title: Type.Optional(
      Type.Intersect([
        RelatedItemTitleStringSchema,
        Type.Any({ description: 'The title of the related item.' }),
      ]),
    ),
  },
  {
    ref: 'RelatedItem',
    description: 'Resources that responders use to triage and mitigate the incident.',
  },
)

export type RelatedItem = Static<typeof RelatedItemSchema>

export const RelatedItemListSchema = Type.Array(RelatedItemSchema, {
  ref: 'RelatedItemList',
  minItems: 0,
  maxItems: 100,
})

export type RelatedItemList = Static<typeof RelatedItemListSchema>

export const ListRelatedItemsOutputSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The pagination token to continue to the next page of results.' }),
      ]),
    ),
    relatedItems: Type.Intersect([
      RelatedItemListSchema,
      Type.Any({ description: 'Details about each related item.' }),
    ]),
  },
  { ref: 'ListRelatedItemsOutput' },
)

export type ListRelatedItemsOutput = Static<typeof ListRelatedItemsOutputSchema>

export const ReplicationSetArnListSchema = Type.Array(ArnSchema, { ref: 'ReplicationSetArnList' })

export type ReplicationSetArnList = Static<typeof ReplicationSetArnListSchema>

export const ListReplicationSetsOutputSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The pagination token to continue to the next page of results.' }),
      ]),
    ),
    replicationSetArns: Type.Intersect([
      ReplicationSetArnListSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the list replication set.' }),
    ]),
  },
  { ref: 'ListReplicationSetsOutput' },
)

export type ListReplicationSetsOutput = Static<typeof ListReplicationSetsOutputSchema>

export const ResponsePlanSummarySchema = Type.Object(
  {
    arn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the response plan.' }),
    ]),
    displayName: Type.Optional(
      Type.Intersect([
        ResponsePlanDisplayNameSchema,
        Type.Any({
          description: 'The human readable name of the response plan. This can include spaces.',
        }),
      ]),
    ),
    name: Type.Intersect([
      ResponsePlanNameSchema,
      Type.Any({ description: "The name of the response plan. This can't include spaces." }),
    ]),
  },
  {
    ref: 'ResponsePlanSummary',
    description: 'Details of the response plan that are used when creating an incident.',
  },
)

export type ResponsePlanSummary = Static<typeof ResponsePlanSummarySchema>

export const ResponsePlanSummaryListSchema = Type.Array(ResponsePlanSummarySchema, {
  ref: 'ResponsePlanSummaryList',
  minItems: 0,
  maxItems: 100,
})

export type ResponsePlanSummaryList = Static<typeof ResponsePlanSummaryListSchema>

export const ListResponsePlansOutputSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The pagination token to continue to the next page of results.' }),
      ]),
    ),
    responsePlanSummaries: Type.Intersect([
      ResponsePlanSummaryListSchema,
      Type.Any({ description: 'Details of each response plan.' }),
    ]),
  },
  { ref: 'ListResponsePlansOutput' },
)

export type ListResponsePlansOutput = Static<typeof ListResponsePlansOutputSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    tags: Type.Intersect([
      TagMapSchema,
      Type.Any({ description: 'A list of tags for the response plan.' }),
    ]),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const EventSummarySchema = Type.Object(
  {
    eventId: Type.Intersect([UUIDSchema, Type.Any({ description: 'The timeline event ID.' })]),
    eventReferences: Type.Optional(
      Type.Intersect([
        EventReferenceListSchema,
        Type.Any({ description: 'A list of references in a <code>TimelineEvent</code>.' }),
      ]),
    ),
    eventTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time that the event occurred.' }),
    ]),
    eventType: Type.Intersect([
      TimelineEventTypeSchema,
      Type.Any({
        description: 'The type of event. The timeline event must be <code>Custom Event</code>.',
      }),
    ]),
    eventUpdatedTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time that the timeline event was last updated.' }),
    ]),
    incidentRecordArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the incident that the event happened during.',
      }),
    ]),
  },
  { ref: 'EventSummary', description: 'Details about a timeline event during an incident.' },
)

export type EventSummary = Static<typeof EventSummarySchema>

export const EventSummaryListSchema = Type.Array(EventSummarySchema, {
  ref: 'EventSummaryList',
  minItems: 0,
  maxItems: 100,
})

export type EventSummaryList = Static<typeof EventSummaryListSchema>

export const ListTimelineEventsOutputSchema = Type.Object(
  {
    eventSummaries: Type.Intersect([
      EventSummaryListSchema,
      Type.Any({ description: 'Details about each event that occurred during the incident.' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The pagination token to continue to the next page of results.' }),
      ]),
    ),
  },
  { ref: 'ListTimelineEventsOutput' },
)

export type ListTimelineEventsOutput = Static<typeof ListTimelineEventsOutputSchema>

export const PutResourcePolicyOutputSchema = Type.Object(
  {
    policyId: Type.Intersect([
      PolicyIdSchema,
      Type.Any({ description: 'The ID of the resource policy.' }),
    ]),
  },
  { ref: 'PutResourcePolicyOutput' },
)

export type PutResourcePolicyOutput = Static<typeof PutResourcePolicyOutputSchema>

export const StartIncidentOutputSchema = Type.Object(
  {
    incidentRecordArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the newly created incident record.' }),
    ]),
  },
  { ref: 'StartIncidentOutput' },
)

export type StartIncidentOutput = Static<typeof StartIncidentOutputSchema>

export const RawDataSchema = Type.String({ ref: 'RawData', minLength: 0, maxLength: 10000 })

export type RawData = Static<typeof RawDataSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^(?!aws:)[A-Za-z0-9 _=@:.+-/]+$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const UpdateDeletionProtectionOutputSchema = Type.Object(
  {},
  { ref: 'UpdateDeletionProtectionOutput' },
)

export type UpdateDeletionProtectionOutput = Static<typeof UpdateDeletionProtectionOutputSchema>

export const UpdateIncidentRecordOutputSchema = Type.Object(
  {},
  { ref: 'UpdateIncidentRecordOutput' },
)

export type UpdateIncidentRecordOutput = Static<typeof UpdateIncidentRecordOutputSchema>

export const UpdateRelatedItemsOutputSchema = Type.Object({}, { ref: 'UpdateRelatedItemsOutput' })

export type UpdateRelatedItemsOutput = Static<typeof UpdateRelatedItemsOutputSchema>

export const UpdateReplicationSetOutputSchema = Type.Object(
  {},
  { ref: 'UpdateReplicationSetOutput' },
)

export type UpdateReplicationSetOutput = Static<typeof UpdateReplicationSetOutputSchema>

export const RegionNameSchema = Type.String({ ref: 'RegionName', minLength: 0, maxLength: 20 })

export type RegionName = Static<typeof RegionNameSchema>

export const AddRegionActionSchema = Type.Object(
  {
    regionName: Type.Intersect([
      RegionNameSchema,
      Type.Any({
        description: 'The Amazon Web Services Region name to add to the replication set.',
      }),
    ]),
    sseKmsKeyId: Type.Optional(
      Type.Intersect([
        SseKmsKeySchema,
        Type.Any({ description: 'The KMS key ID to use to encrypt your replication set.' }),
      ]),
    ),
  },
  {
    ref: 'AddRegionAction',
    description:
      'Defines the Amazon Web Services Region and KMS key to add to the replication set. ',
  },
)

export type AddRegionAction = Static<typeof AddRegionActionSchema>

export const DeleteRegionActionSchema = Type.Object(
  {
    regionName: Type.Intersect([
      RegionNameSchema,
      Type.Any({
        description:
          "The name of the Amazon Web Services Region you're deleting from the replication set.",
      }),
    ]),
  },
  {
    ref: 'DeleteRegionAction',
    description:
      "Defines the information about the Amazon Web Services Region you're deleting from your replication set.",
  },
)

export type DeleteRegionAction = Static<typeof DeleteRegionActionSchema>

export const UpdateReplicationSetActionSchema = Type.Object(
  {
    addRegionAction: Type.Optional(
      Type.Intersect([
        AddRegionActionSchema,
        Type.Any({
          description:
            "Details about the Amazon Web Services Region that you're adding to the replication set.",
        }),
      ]),
    ),
    deleteRegionAction: Type.Optional(
      Type.Intersect([
        DeleteRegionActionSchema,
        Type.Any({
          description:
            "Details about the Amazon Web Services Region that you're deleting to the replication set.",
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateReplicationSetAction',
    description: 'Details used when updating the replication set.',
  },
)

export type UpdateReplicationSetAction = Static<typeof UpdateReplicationSetActionSchema>

export const UpdateResponsePlanOutputSchema = Type.Object({}, { ref: 'UpdateResponsePlanOutput' })

export type UpdateResponsePlanOutput = Static<typeof UpdateResponsePlanOutputSchema>

export const UpdateTimelineEventOutputSchema = Type.Object({}, { ref: 'UpdateTimelineEventOutput' })

export type UpdateTimelineEventOutput = Static<typeof UpdateTimelineEventOutputSchema>

export const ClientTokenSchema = Type.String({ ref: 'ClientToken', minLength: 0, maxLength: 128 })

export type ClientToken = Static<typeof ClientTokenSchema>

export const RegionMapInputSchema = Type.Record(Type.String(), RegionMapInputValueSchema, {
  ref: 'RegionMapInput',
  minProperties: 1,
  maxProperties: 3,
})

export type RegionMapInput = Static<typeof RegionMapInputSchema>

export const CreateReplicationSetInputSchema = Type.Object(
  {
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            'A token that ensures that the operation is called only once with the specified details.',
        }),
      ]),
    ),
    regions: Type.Intersect([
      RegionMapInputSchema,
      Type.Any({
        description:
          'The Regions that Incident Manager replicates your data to. You can have up to three Regions in your replication set.',
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'A list of tags to add to the replication set.' }),
      ]),
    ),
  },
  { ref: 'CreateReplicationSetInput' },
)

export type CreateReplicationSetInput = Static<typeof CreateReplicationSetInputSchema>

export const CreateResponsePlanInputSchema = Type.Object(
  {
    actions: Type.Optional(
      Type.Intersect([
        ActionsListSchema,
        Type.Any({
          description: 'The actions that the response plan starts at the beginning of an incident.',
        }),
      ]),
    ),
    chatChannel: Type.Optional(
      Type.Intersect([
        ChatChannelSchema,
        Type.Any({
          description: 'The Chatbot chat channel used for collaboration during an incident.',
        }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            'A token ensuring that the operation is called only once with the specified details.',
        }),
      ]),
    ),
    displayName: Type.Optional(
      Type.Intersect([
        ResponsePlanDisplayNameSchema,
        Type.Any({
          description: 'The long format of the response plan name. This field can contain spaces.',
        }),
      ]),
    ),
    engagements: Type.Optional(
      Type.Intersect([
        EngagementSetSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) for the contacts and escalation plans that the response plan engages during an incident.',
        }),
      ]),
    ),
    incidentTemplate: Type.Intersect([
      IncidentTemplateSchema,
      Type.Any({
        description: 'Details used to create an incident when using this response plan.',
      }),
    ]),
    integrations: Type.Optional(
      Type.Intersect([
        IntegrationsSchema,
        Type.Any({
          description: 'Information about third-party services integrated into the response plan.',
        }),
      ]),
    ),
    name: Type.Intersect([
      ResponsePlanNameSchema,
      Type.Any({
        description: "The short format name of the response plan. Can't include spaces.",
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'A list of tags that you are adding to the response plan.' }),
      ]),
    ),
  },
  { ref: 'CreateResponsePlanInput' },
)

export type CreateResponsePlanInput = Static<typeof CreateResponsePlanInputSchema>

export const CreateTimelineEventInputSchema = Type.Object(
  {
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            'A token that ensures that a client calls the action only once with the specified details.',
        }),
      ]),
    ),
    eventData: Type.Intersect([
      EventDataSchema,
      Type.Any({ description: 'A short description of the event.' }),
    ]),
    eventReferences: Type.Optional(
      Type.Intersect([
        EventReferenceListSchema,
        Type.Any({
          description:
            "Adds one or more references to the <code>TimelineEvent</code>. A reference is an Amazon Web Services resource involved or associated with the incident. To specify a reference, enter its Amazon Resource Name (ARN). You can also specify a related item associated with a resource. For example, to specify an Amazon DynamoDB (DynamoDB) table as a resource, use the table's ARN. You can also specify an Amazon CloudWatch metric associated with the DynamoDB table as a related item.",
        }),
      ]),
    ),
    eventTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time that the event occurred.' }),
    ]),
    eventType: Type.Intersect([
      TimelineEventTypeSchema,
      Type.Any({
        description:
          'The type of event. You can create timeline events of type <code>Custom Event</code>.',
      }),
    ]),
    incidentRecordArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the incident record that the action adds the incident to.',
      }),
    ]),
  },
  { ref: 'CreateTimelineEventInput' },
)

export type CreateTimelineEventInput = Static<typeof CreateTimelineEventInputSchema>

export const DeleteIncidentRecordInputSchema = Type.Object(
  {
    arn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the incident record you are deleting.',
      }),
    ]),
  },
  { ref: 'DeleteIncidentRecordInput' },
)

export type DeleteIncidentRecordInput = Static<typeof DeleteIncidentRecordInputSchema>

export const DeleteReplicationSetInputSchema = Type.Object({}, { ref: 'DeleteReplicationSetInput' })

export type DeleteReplicationSetInput = Static<typeof DeleteReplicationSetInputSchema>

export const DeleteResourcePolicyInputSchema = Type.Object(
  {
    policyId: Type.Intersect([
      PolicyIdSchema,
      Type.Any({ description: "The ID of the resource policy you're deleting." }),
    ]),
    resourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          "The Amazon Resource Name (ARN) of the resource you're deleting the policy from.",
      }),
    ]),
  },
  { ref: 'DeleteResourcePolicyInput' },
)

export type DeleteResourcePolicyInput = Static<typeof DeleteResourcePolicyInputSchema>

export const DeleteResponsePlanInputSchema = Type.Object(
  {
    arn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the response plan.' }),
    ]),
  },
  { ref: 'DeleteResponsePlanInput' },
)

export type DeleteResponsePlanInput = Static<typeof DeleteResponsePlanInputSchema>

export const DeleteTimelineEventInputSchema = Type.Object(
  {
    eventId: Type.Intersect([
      UUIDSchema,
      Type.Any({
        description:
          "The ID of the event to update. You can use <code>ListTimelineEvents</code> to find an event's ID.",
      }),
    ]),
    incidentRecordArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the incident that includes the timeline event.',
      }),
    ]),
  },
  { ref: 'DeleteTimelineEventInput' },
)

export type DeleteTimelineEventInput = Static<typeof DeleteTimelineEventInputSchema>

export const DynamicSsmParametersKeyStringSchema = Type.String({
  ref: 'DynamicSsmParametersKeyString',
  minLength: 1,
  maxLength: 50,
})

export type DynamicSsmParametersKeyString = Static<typeof DynamicSsmParametersKeyStringSchema>

export const FilterListSchema = Type.Array(FilterSchema, {
  ref: 'FilterList',
  minItems: 0,
  maxItems: 5,
})

export type FilterList = Static<typeof FilterListSchema>

export const GetIncidentRecordInputSchema = Type.Object({}, { ref: 'GetIncidentRecordInput' })

export type GetIncidentRecordInput = Static<typeof GetIncidentRecordInputSchema>

export const GetReplicationSetInputSchema = Type.Object({}, { ref: 'GetReplicationSetInput' })

export type GetReplicationSetInput = Static<typeof GetReplicationSetInputSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 100 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const GetResourcePoliciesInputSchema = Type.Object(
  {
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of resource policies to display for each page of results.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The pagination token to continue to the next page of results.' }),
      ]),
    ),
  },
  { ref: 'GetResourcePoliciesInput' },
)

export type GetResourcePoliciesInput = Static<typeof GetResourcePoliciesInputSchema>

export const GetResponsePlanInputSchema = Type.Object({}, { ref: 'GetResponsePlanInput' })

export type GetResponsePlanInput = Static<typeof GetResponsePlanInputSchema>

export const GetTimelineEventInputSchema = Type.Object({}, { ref: 'GetTimelineEventInput' })

export type GetTimelineEventInput = Static<typeof GetTimelineEventInputSchema>

export const ListIncidentRecordsInputSchema = Type.Object(
  {
    filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({
          description:
            "<p>Filters the list of incident records you want to search through. You can filter on the following keys:</p> <ul> <li> <p> <code>creationTime</code> </p> </li> <li> <p> <code>impact</code> </p> </li> <li> <p> <code>status</code> </p> </li> <li> <p> <code>createdBy</code> </p> </li> </ul> <p>Note the following when when you use Filters:</p> <ul> <li> <p>If you don't specify a Filter, the response includes all incident records.</p> </li> <li> <p>If you specify more than one filter in a single request, the response returns incident records that match all filters.</p> </li> <li> <p>If you specify a filter with more than one value, the response returns incident records that match any of the values provided.</p> </li> </ul>",
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of results per page.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The pagination token to continue to the next page of results.' }),
      ]),
    ),
  },
  { ref: 'ListIncidentRecordsInput' },
)

export type ListIncidentRecordsInput = Static<typeof ListIncidentRecordsInputSchema>

export const ListRelatedItemsInputSchema = Type.Object(
  {
    incidentRecordArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the incident record containing the listed related items.',
      }),
    ]),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of related items per page.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The pagination token to continue to the next page of results.' }),
      ]),
    ),
  },
  { ref: 'ListRelatedItemsInput' },
)

export type ListRelatedItemsInput = Static<typeof ListRelatedItemsInputSchema>

export const ListReplicationSetsInputSchema = Type.Object(
  {
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of results per page. ' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The pagination token to continue to the next page of results.' }),
      ]),
    ),
  },
  { ref: 'ListReplicationSetsInput' },
)

export type ListReplicationSetsInput = Static<typeof ListReplicationSetsInputSchema>

export const ListResponsePlansInputSchema = Type.Object(
  {
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of response plans per page.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The pagination token to continue to the next page of results.' }),
      ]),
    ),
  },
  { ref: 'ListResponsePlansInput' },
)

export type ListResponsePlansInput = Static<typeof ListResponsePlansInputSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const TimelineEventSortSchema = Type.Literal('EVENT_TIME', { ref: 'TimelineEventSort' })

export type TimelineEventSort = Static<typeof TimelineEventSortSchema>

export const SortOrderSchema = Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')], {
  ref: 'SortOrder',
})

export type SortOrder = Static<typeof SortOrderSchema>

export const ListTimelineEventsInputSchema = Type.Object(
  {
    filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({
          description:
            "<p>Filters the timeline events based on the provided conditional values. You can filter timeline events with the following keys:</p> <ul> <li> <p> <code>eventTime</code> </p> </li> <li> <p> <code>eventType</code> </p> </li> </ul> <p>Note the following when deciding how to use Filters:</p> <ul> <li> <p>If you don't specify a Filter, the response includes all timeline events.</p> </li> <li> <p>If you specify more than one filter in a single request, the response returns timeline events that match all filters.</p> </li> <li> <p>If you specify a filter with more than one value, the response returns timeline events that match any of the values provided.</p> </li> </ul>",
        }),
      ]),
    ),
    incidentRecordArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the incident that includes the timeline event.',
      }),
    ]),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of results per page.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The pagination token to continue to the next page of results.' }),
      ]),
    ),
    sortBy: Type.Optional(
      Type.Intersect([
        TimelineEventSortSchema,
        Type.Any({ description: 'Sort timeline events by the specified key value pair.' }),
      ]),
    ),
    sortOrder: Type.Optional(
      Type.Intersect([
        SortOrderSchema,
        Type.Any({
          description:
            'Sorts the order of timeline events by the value specified in the <code>sortBy</code> field.',
        }),
      ]),
    ),
  },
  { ref: 'ListTimelineEventsInput' },
)

export type ListTimelineEventsInput = Static<typeof ListTimelineEventsInputSchema>

export const PutResourcePolicyInputSchema = Type.Object(
  {
    policy: Type.Intersect([
      PolicySchema,
      Type.Any({ description: 'Details of the resource policy.' }),
    ]),
    resourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the response plan to add the resource policy to.',
      }),
    ]),
  },
  { ref: 'PutResourcePolicyInput' },
)

export type PutResourcePolicyInput = Static<typeof PutResourcePolicyInputSchema>

export const RelatedItemsUpdateSchema = Type.Object(
  {
    itemToAdd: Type.Optional(
      Type.Intersect([
        RelatedItemSchema,
        Type.Any({ description: "Details about the related item you're adding." }),
      ]),
    ),
    itemToRemove: Type.Optional(
      Type.Intersect([
        ItemIdentifierSchema,
        Type.Any({ description: "Details about the related item you're deleting." }),
      ]),
    ),
  },
  { ref: 'RelatedItemsUpdate', description: "Details about the related item you're adding." },
)

export type RelatedItemsUpdate = Static<typeof RelatedItemsUpdateSchema>

export const SsmParametersKeyStringSchema = Type.String({
  ref: 'SsmParametersKeyString',
  minLength: 1,
  maxLength: 50,
})

export type SsmParametersKeyString = Static<typeof SsmParametersKeyStringSchema>

export const TriggerDetailsSchema = Type.Object(
  {
    rawData: Type.Optional(
      Type.Intersect([
        RawDataSchema,
        Type.Any({
          description:
            'Raw data passed from either Amazon EventBridge, Amazon CloudWatch, or Incident Manager when an incident is created.',
        }),
      ]),
    ),
    source: Type.Intersect([
      IncidentSourceSchema,
      Type.Any({
        description:
          'Identifies the service that sourced the event. All events sourced from within Amazon Web Services begin with "<code>aws.</code>" Customer-generated events can have any value here, as long as it doesn\'t begin with "<code>aws.</code>" We recommend the use of Java package-name style reverse domain-name strings. ',
      }),
    ]),
    timestamp: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time that the incident was detected.' }),
    ]),
    triggerArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the source that detected the incident.',
        }),
      ]),
    ),
  },
  {
    ref: 'TriggerDetails',
    description: 'Details about what caused the incident to be created in Incident Manager.',
  },
)

export type TriggerDetails = Static<typeof TriggerDetailsSchema>

export const StartIncidentInputSchema = Type.Object(
  {
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            'A token ensuring that the operation is called only once with the specified details.',
        }),
      ]),
    ),
    impact: Type.Optional(
      Type.Intersect([
        ImpactSchema,
        Type.Any({
          description:
            '<p>Defines the impact to the customers. Providing an impact overwrites the impact provided by a response plan.</p> <p class="title"> <b>Possible impacts:</b> </p> <ul> <li> <p> <code>1</code> - Critical impact, this typically relates to full application failure that impacts many to all customers. </p> </li> <li> <p> <code>2</code> - High impact, partial application failure with impact to many customers.</p> </li> <li> <p> <code>3</code> - Medium impact, the application is providing reduced service to customers.</p> </li> <li> <p> <code>4</code> - Low impact, customer might aren\'t impacted by the problem yet.</p> </li> <li> <p> <code>5</code> - No impact, customers aren\'t currently impacted but urgent action is needed to avoid impact.</p> </li> </ul>',
        }),
      ]),
    ),
    relatedItems: Type.Optional(
      Type.Intersect([
        RelatedItemListSchema,
        Type.Any({
          description:
            'Add related items to the incident for other responders to use. Related items are Amazon Web Services resources, external links, or files uploaded to an Amazon S3 bucket. ',
        }),
      ]),
    ),
    responsePlanArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the response plan that pre-defines summary, chat channels, Amazon SNS topics, runbooks, title, and impact of the incident. ',
      }),
    ]),
    title: Type.Optional(
      Type.Intersect([
        IncidentTitleSchema,
        Type.Any({
          description:
            'Provide a title for the incident. Providing a title overwrites the title provided by the response plan. ',
        }),
      ]),
    ),
    triggerDetails: Type.Optional(
      Type.Intersect([
        TriggerDetailsSchema,
        Type.Any({
          description: 'Details of what created the incident record in Incident Manager.',
        }),
      ]),
    ),
  },
  { ref: 'StartIncidentInput' },
)

export type StartIncidentInput = Static<typeof StartIncidentInputSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 1,
  maxItems: 50,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagMapUpdateSchema = Type.Record(Type.String(), TagValueSchema, {
  ref: 'TagMapUpdate',
  minProperties: 0,
  maxProperties: 50,
})

export type TagMapUpdate = Static<typeof TagMapUpdateSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    tags: Type.Intersect([
      TagMapSchema,
      Type.Any({ description: 'A list of tags to add to the response plan.' }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateDeletionProtectionInputSchema = Type.Object(
  {
    arn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the replication set to update.' }),
    ]),
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            'A token that ensures that the operation is called only once with the specified details.',
        }),
      ]),
    ),
    deletionProtected: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description: 'Specifies if deletion protection is turned on or off in your account. ',
      }),
    ]),
  },
  { ref: 'UpdateDeletionProtectionInput' },
)

export type UpdateDeletionProtectionInput = Static<typeof UpdateDeletionProtectionInputSchema>

export const UpdateIncidentRecordInputSchema = Type.Object(
  {
    arn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the incident record you are updating.',
      }),
    ]),
    chatChannel: Type.Optional(
      Type.Intersect([
        ChatChannelSchema,
        Type.Any({ description: 'The Chatbot chat channel where responders can collaborate.' }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            'A token that ensures that a client calls the operation only once with the specified details.',
        }),
      ]),
    ),
    impact: Type.Optional(
      Type.Intersect([
        ImpactSchema,
        Type.Any({
          description:
            '<p>Defines the impact of the incident to customers and applications. If you provide an impact for an incident, it overwrites the impact provided by the response plan.</p> <p class="title"> <b>Possible impacts:</b> </p> <ul> <li> <p> <code>1</code> - Critical impact, full application failure that impacts many to all customers. </p> </li> <li> <p> <code>2</code> - High impact, partial application failure with impact to many customers.</p> </li> <li> <p> <code>3</code> - Medium impact, the application is providing reduced service to customers.</p> </li> <li> <p> <code>4</code> - Low impact, customer aren\'t impacted by the problem yet.</p> </li> <li> <p> <code>5</code> - No impact, customers aren\'t currently impacted but urgent action is needed to avoid impact.</p> </li> </ul>',
        }),
      ]),
    ),
    notificationTargets: Type.Optional(
      Type.Intersect([
        NotificationTargetSetSchema,
        Type.Any({
          description:
            '<p>The Amazon SNS targets that Incident Manager notifies when a client updates an incident.</p> <p>Using multiple SNS topics creates redundancy in the event that a Region is down during the incident.</p>',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        IncidentRecordStatusSchema,
        Type.Any({
          description:
            'The status of the incident. Possible statuses are <code>Open</code> or <code>Resolved</code>.',
        }),
      ]),
    ),
    summary: Type.Optional(
      Type.Intersect([
        IncidentSummarySchema,
        Type.Any({ description: 'A longer description of what occurred during the incident.' }),
      ]),
    ),
    title: Type.Optional(
      Type.Intersect([
        IncidentTitleSchema,
        Type.Any({ description: 'A brief description of the incident.' }),
      ]),
    ),
  },
  { ref: 'UpdateIncidentRecordInput' },
)

export type UpdateIncidentRecordInput = Static<typeof UpdateIncidentRecordInputSchema>

export const UpdateRelatedItemsInputSchema = Type.Object(
  {
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            'A token that ensures that a client calls the operation only once with the specified details.',
        }),
      ]),
    ),
    incidentRecordArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the incident record that contains the related items that you update.',
      }),
    ]),
    relatedItemsUpdate: Type.Intersect([
      RelatedItemsUpdateSchema,
      Type.Any({
        description: 'Details about the item that you are add to, or delete from, an incident.',
      }),
    ]),
  },
  { ref: 'UpdateRelatedItemsInput' },
)

export type UpdateRelatedItemsInput = Static<typeof UpdateRelatedItemsInputSchema>

export const UpdateReplicationSetInputActionsListSchema = Type.Array(
  UpdateReplicationSetActionSchema,
  { ref: 'UpdateReplicationSetInputActionsList', minItems: 1, maxItems: 1 },
)

export type UpdateReplicationSetInputActionsList = Static<
  typeof UpdateReplicationSetInputActionsListSchema
>

export const UpdateReplicationSetInputSchema = Type.Object(
  {
    actions: Type.Intersect([
      UpdateReplicationSetInputActionsListSchema,
      Type.Any({ description: 'An action to add or delete a Region.' }),
    ]),
    arn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: "The Amazon Resource Name (ARN) of the replication set you're updating.",
      }),
    ]),
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            'A token that ensures that the operation is called only once with the specified details.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateReplicationSetInput' },
)

export type UpdateReplicationSetInput = Static<typeof UpdateReplicationSetInputSchema>

export const UpdateResponsePlanInputSchema = Type.Object(
  {
    actions: Type.Optional(
      Type.Intersect([
        ActionsListSchema,
        Type.Any({
          description: 'The actions that this response plan takes at the beginning of an incident.',
        }),
      ]),
    ),
    arn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the response plan.' }),
    ]),
    chatChannel: Type.Optional(
      Type.Intersect([
        ChatChannelSchema,
        Type.Any({
          description:
            '<p>The Chatbot chat channel used for collaboration during an incident.</p> <p>Use the empty structure to remove the chat channel from the response plan.</p>',
        }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            'A token ensuring that the operation is called only once with the specified details.',
        }),
      ]),
    ),
    displayName: Type.Optional(
      Type.Intersect([
        ResponsePlanDisplayNameSchema,
        Type.Any({
          description:
            "The long format name of the response plan. The display name can't contain spaces.",
        }),
      ]),
    ),
    engagements: Type.Optional(
      Type.Intersect([
        EngagementSetSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) for the contacts and escalation plans that the response plan engages during an incident.',
        }),
      ]),
    ),
    incidentTemplateDedupeString: Type.Optional(
      Type.Intersect([
        DedupeStringSchema,
        Type.Any({
          description:
            'The string Incident Manager uses to prevent duplicate incidents from being created by the same incident in the same account.',
        }),
      ]),
    ),
    incidentTemplateImpact: Type.Optional(
      Type.Intersect([
        ImpactSchema,
        Type.Any({
          description:
            '<p>Defines the impact to the customers. Providing an impact overwrites the impact provided by a response plan.</p> <p class="title"> <b>Possible impacts:</b> </p> <ul> <li> <p> <code>5</code> - Severe impact</p> </li> <li> <p> <code>4</code> - High impact</p> </li> <li> <p> <code>3</code> - Medium impact</p> </li> <li> <p> <code>2</code> - Low impact</p> </li> <li> <p> <code>1</code> - No impact</p> </li> </ul>',
        }),
      ]),
    ),
    incidentTemplateNotificationTargets: Type.Optional(
      Type.Intersect([
        NotificationTargetSetSchema,
        Type.Any({
          description:
            'The Amazon SNS targets that are notified when updates are made to an incident.',
        }),
      ]),
    ),
    incidentTemplateSummary: Type.Optional(
      Type.Intersect([
        IncidentSummarySchema,
        Type.Any({
          description:
            "A brief summary of the incident. This typically contains what has happened, what's currently happening, and next steps.",
        }),
      ]),
    ),
    incidentTemplateTags: Type.Optional(
      Type.Intersect([
        TagMapUpdateSchema,
        Type.Any({
          description:
            'Tags to assign to the template. When the <code>StartIncident</code> API action is called, Incident Manager assigns the tags specified in the template to the incident. To call this action, you must also have permission to call the <code>TagResource</code> API action for the incident record resource.',
        }),
      ]),
    ),
    incidentTemplateTitle: Type.Optional(
      Type.Intersect([
        IncidentTitleSchema,
        Type.Any({
          description: "The short format name of the incident. The title can't contain spaces.",
        }),
      ]),
    ),
    integrations: Type.Optional(
      Type.Intersect([
        IntegrationsSchema,
        Type.Any({
          description: 'Information about third-party services integrated into the response plan.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateResponsePlanInput' },
)

export type UpdateResponsePlanInput = Static<typeof UpdateResponsePlanInputSchema>

export const UpdateTimelineEventInputSchema = Type.Object(
  {
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            'A token that ensures that a client calls the operation only once with the specified details.',
        }),
      ]),
    ),
    eventData: Type.Optional(
      Type.Intersect([
        EventDataSchema,
        Type.Any({ description: 'A short description of the event.' }),
      ]),
    ),
    eventId: Type.Intersect([
      UUIDSchema,
      Type.Any({
        description:
          "The ID of the event to update. You can use <code>ListTimelineEvents</code> to find an event's ID.",
      }),
    ]),
    eventReferences: Type.Optional(
      Type.Intersect([
        EventReferenceListSchema,
        Type.Any({
          description:
            "<p>Updates all existing references in a <code>TimelineEvent</code>. A reference is an Amazon Web Services resource involved or associated with the incident. To specify a reference, enter its Amazon Resource Name (ARN). You can also specify a related item associated with that resource. For example, to specify an Amazon DynamoDB (DynamoDB) table as a resource, use its ARN. You can also specify an Amazon CloudWatch metric associated with the DynamoDB table as a related item.</p> <important> <p>This update action overrides all existing references. If you want to keep existing references, you must specify them in the call. If you don't, this action removes any existing references and enters only new references.</p> </important>",
        }),
      ]),
    ),
    eventTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time that the event occurred.' }),
      ]),
    ),
    eventType: Type.Optional(
      Type.Intersect([
        TimelineEventTypeSchema,
        Type.Any({
          description:
            'The type of event. You can update events of type <code>Custom Event</code>.',
        }),
      ]),
    ),
    incidentRecordArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the incident that includes the timeline event.',
      }),
    ]),
  },
  { ref: 'UpdateTimelineEventInput' },
)

export type UpdateTimelineEventInput = Static<typeof UpdateTimelineEventInputSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
