import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ArnSchema = z
  .string()
  .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
  .min(0)
  .max(1000)

export type Arn = z.infer<typeof ArnSchema>

export const CreateReplicationSetOutputSchema = z.object({
  arn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the replication set. ' }),
  ),
})

export type CreateReplicationSetOutput = z.infer<typeof CreateReplicationSetOutputSchema>

export const SseKmsKeySchema = z.string().min(0).max(2048)

export type SseKmsKey = z.infer<typeof SseKmsKeySchema>

export const RegionMapInputValueSchema = z
  .object({
    sseKmsKeyId: z
      .intersection(
        SseKmsKeySchema,
        z
          .any()
          .meta({ description: 'The KMS key used to encrypt the data in your replication set.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "The mapping between a Amazon Web Services Region and the key that's used to encrypt the data.",
  })

export type RegionMapInputValue = z.infer<typeof RegionMapInputValueSchema>

export const TagValueSchema = z
  .string()
  .regex(/^[A-Za-z0-9 _=@:.+-\/]*$/)
  .min(0)
  .max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const ServiceQuotaExceededExceptionSchema = z.any()

export type ServiceQuotaExceededException = z.infer<typeof ServiceQuotaExceededExceptionSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const InternalServerExceptionSchema = z.any()

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const CreateResponsePlanOutputSchema = z.object({
  arn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the response plan.' }),
  ),
})

export type CreateResponsePlanOutput = z.infer<typeof CreateResponsePlanOutputSchema>

export const SsmAutomationDocumentNameStringSchema = z.string().regex(/^[a-zA-Z0-9_\-.:\/]{3,128}$/)

export type SsmAutomationDocumentNameString = z.infer<typeof SsmAutomationDocumentNameStringSchema>

export const SsmAutomationDocumentVersionStringSchema = z.string().min(0).max(128)

export type SsmAutomationDocumentVersionString = z.infer<
  typeof SsmAutomationDocumentVersionStringSchema
>

export const VariableTypeSchema = z.enum(['INCIDENT_RECORD_ARN', 'INVOLVED_RESOURCES'])

export type VariableType = z.infer<typeof VariableTypeSchema>

export const DynamicSsmParameterValueSchema = z
  .object({
    variable: z
      .intersection(
        VariableTypeSchema,
        z
          .any()
          .meta({
            description:
              'Variable dynamic parameters. A parameter value is determined when an incident is created.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The dynamic SSM parameter value.' })

export type DynamicSsmParameterValue = z.infer<typeof DynamicSsmParameterValueSchema>

export const DynamicSsmParametersSchema = z.record(z.string(), DynamicSsmParameterValueSchema)

export type DynamicSsmParameters = z.infer<typeof DynamicSsmParametersSchema>

export const SsmParameterValuesMemberStringSchema = z.string().min(0).max(512)

export type SsmParameterValuesMemberString = z.infer<typeof SsmParameterValuesMemberStringSchema>

export const SsmParameterValuesSchema = z
  .array(SsmParameterValuesMemberStringSchema)
  .min(0)
  .max(100)

export type SsmParameterValues = z.infer<typeof SsmParameterValuesSchema>

export const SsmParametersSchema = z.record(z.string(), SsmParameterValuesSchema)

export type SsmParameters = z.infer<typeof SsmParametersSchema>

export const RoleArnSchema = z
  .string()
  .regex(/^arn:aws(-cn|-us-gov)?:iam::([0-9]{12})?:role\/.+$/)
  .min(0)
  .max(1000)

export type RoleArn = z.infer<typeof RoleArnSchema>

export const SsmTargetAccountSchema = z.enum(['RESPONSE_PLAN_OWNER_ACCOUNT', 'IMPACTED_ACCOUNT'])

export type SsmTargetAccount = z.infer<typeof SsmTargetAccountSchema>

export const SsmAutomationSchema = z
  .object({
    documentName: z.intersection(
      SsmAutomationDocumentNameStringSchema,
      z.any().meta({ description: "The automation document's name." }),
    ),
    documentVersion: z
      .intersection(
        SsmAutomationDocumentVersionStringSchema,
        z.any().meta({ description: "The automation document's version to use when running." }),
      )
      .exactOptional(),
    dynamicParameters: z
      .intersection(
        DynamicSsmParametersSchema,
        z
          .any()
          .meta({
            description:
              'The key-value pair to resolve dynamic parameter values when processing a Systems Manager Automation runbook.',
          }),
      )
      .exactOptional(),
    parameters: z
      .intersection(
        SsmParametersSchema,
        z
          .any()
          .meta({
            description:
              'The key-value pair parameters to use when running the automation document.',
          }),
      )
      .exactOptional(),
    roleArn: z.intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the role that the automation document will assume when running commands.',
        }),
    ),
    targetAccount: z
      .intersection(
        SsmTargetAccountSchema,
        z
          .any()
          .meta({
            description:
              'The account that the automation document will be run in. This can be in either the management account or an application account.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Details about the Systems Manager automation document that will be used as a runbook during an incident.',
  })

export type SsmAutomation = z.infer<typeof SsmAutomationSchema>

export const ActionSchema = z
  .object({
    ssmAutomation: z
      .intersection(
        SsmAutomationSchema,
        z
          .any()
          .meta({
            description:
              'The Systems Manager automation document to start as the runbook at the beginning of the incident.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The action that starts at the beginning of an incident. The response plan defines the action.',
  })

export type Action = z.infer<typeof ActionSchema>

export const SnsArnSchema = z.string().min(0).max(1000)

export type SnsArn = z.infer<typeof SnsArnSchema>

export const ChatbotSnsConfigurationSetSchema = z.array(SnsArnSchema).min(1).max(5)

export type ChatbotSnsConfigurationSet = z.infer<typeof ChatbotSnsConfigurationSetSchema>

export const EmptyChatChannelSchema = z
  .object({})
  .meta({
    description: 'Used to remove the chat channel from an incident record or response plan.',
  })

export type EmptyChatChannel = z.infer<typeof EmptyChatChannelSchema>

export const SsmContactsArnSchema = z
  .string()
  .regex(/^arn:aws(-cn|-us-gov)?:ssm-contacts:[a-z0-9-]*:([0-9]{12}):contact\/[a-z0-9_-]+$/)
  .min(0)
  .max(2048)

export type SsmContactsArn = z.infer<typeof SsmContactsArnSchema>

export const DedupeStringSchema = z.string().min(0).max(1000)

export type DedupeString = z.infer<typeof DedupeStringSchema>

export const ImpactSchema = z.int().min(1).max(5)

export type Impact = z.infer<typeof ImpactSchema>

export const TagMapSchema = z.record(z.string(), TagValueSchema)

export type TagMap = z.infer<typeof TagMapSchema>

export const NotificationTargetItemSchema = z
  .object({
    snsTopicArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the SNS topic.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The SNS targets that are notified when updates are made to an incident.' })

export type NotificationTargetItem = z.infer<typeof NotificationTargetItemSchema>

export const NotificationTargetSetSchema = z.array(NotificationTargetItemSchema).min(0).max(10)

export type NotificationTargetSet = z.infer<typeof NotificationTargetSetSchema>

export const IncidentSummarySchema = z.string().min(0).max(8000)

export type IncidentSummary = z.infer<typeof IncidentSummarySchema>

export const IncidentTitleSchema = z.string().min(0).max(200)

export type IncidentTitle = z.infer<typeof IncidentTitleSchema>

export const PagerDutyConfigurationNameStringSchema = z.string().min(1).max(200)

export type PagerDutyConfigurationNameString = z.infer<
  typeof PagerDutyConfigurationNameStringSchema
>

export const PagerDutyIncidentConfigurationServiceIdStringSchema = z.string().min(1).max(200)

export type PagerDutyIncidentConfigurationServiceIdString = z.infer<
  typeof PagerDutyIncidentConfigurationServiceIdStringSchema
>

export const PagerDutyIncidentConfigurationSchema = z
  .object({
    serviceId: z.intersection(
      PagerDutyIncidentConfigurationServiceIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the PagerDuty service that the response plan associates with an incident when it launches.',
        }),
    ),
  })
  .meta({
    description: 'Details about the PagerDuty service where the response plan creates an incident.',
  })

export type PagerDutyIncidentConfiguration = z.infer<typeof PagerDutyIncidentConfigurationSchema>

export const PagerDutyConfigurationSecretIdStringSchema = z.string().min(1).max(512)

export type PagerDutyConfigurationSecretIdString = z.infer<
  typeof PagerDutyConfigurationSecretIdStringSchema
>

export const PagerDutyConfigurationSchema = z
  .object({
    name: z.intersection(
      PagerDutyConfigurationNameStringSchema,
      z.any().meta({ description: 'The name of the PagerDuty configuration.' }),
    ),
    pagerDutyIncidentConfiguration: z.intersection(
      PagerDutyIncidentConfigurationSchema,
      z
        .any()
        .meta({
          description: 'Details about the PagerDuty service associated with the configuration.',
        }),
    ),
    secretId: z.intersection(
      PagerDutyConfigurationSecretIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the Amazon Web Services Secrets Manager secret that stores your PagerDuty key, either a General Access REST API Key or User Token REST API Key, and other user credentials.',
        }),
    ),
  })
  .meta({ description: 'Details about the PagerDuty configuration for a response plan.' })

export type PagerDutyConfiguration = z.infer<typeof PagerDutyConfigurationSchema>

export const IntegrationSchema = z
  .object({
    pagerDutyConfiguration: z
      .intersection(
        PagerDutyConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Information about the PagerDuty service where the response plan creates an incident.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about third-party services integrated into a response plan.' })

export type Integration = z.infer<typeof IntegrationSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const UUIDSchema = z.string().min(0).max(50)

export type UUID = z.infer<typeof UUIDSchema>

export const CreateTimelineEventOutputSchema = z.object({
  eventId: z.intersection(
    UUIDSchema,
    z.any().meta({ description: 'The ID of the event for easy reference later. ' }),
  ),
  incidentRecordArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the incident record that you added the event to.' }),
  ),
})

export type CreateTimelineEventOutput = z.infer<typeof CreateTimelineEventOutputSchema>

export const GeneratedIdSchema = z
  .string()
  .regex(
    /^related-item\/(ANALYSIS|INCIDENT|METRIC|PARENT|ATTACHMENT|OTHER|AUTOMATION|INVOLVED_RESOURCE|TASK)\/([0-9]|[A-F]){32}$/,
  )
  .min(0)
  .max(200)

export type GeneratedId = z.infer<typeof GeneratedIdSchema>

export const EventReferenceSchema = z
  .object({
    relatedItemId: z
      .intersection(
        GeneratedIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of a <code>RelatedItem</code> referenced in a <code>TimelineEvent</code>.',
          }),
      )
      .exactOptional(),
    resource: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of an Amazon Web Services resource referenced in a <code>TimelineEvent</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An item referenced in a <code>TimelineEvent</code> that is involved in or somehow associated with an incident. You can specify an Amazon Resource Name (ARN) for an Amazon Web Services resource or a <code>RelatedItem</code> ID.',
  })

export type EventReference = z.infer<typeof EventReferenceSchema>

export const DeleteIncidentRecordOutputSchema = z.object({})

export type DeleteIncidentRecordOutput = z.infer<typeof DeleteIncidentRecordOutputSchema>

export const DeleteReplicationSetOutputSchema = z.object({})

export type DeleteReplicationSetOutput = z.infer<typeof DeleteReplicationSetOutputSchema>

export const DeleteResourcePolicyOutputSchema = z.object({})

export type DeleteResourcePolicyOutput = z.infer<typeof DeleteResourcePolicyOutputSchema>

export const DeleteResponsePlanOutputSchema = z.object({})

export type DeleteResponsePlanOutput = z.infer<typeof DeleteResponsePlanOutputSchema>

export const DeleteTimelineEventOutputSchema = z.object({})

export type DeleteTimelineEventOutput = z.infer<typeof DeleteTimelineEventOutputSchema>

export const AutomationExecutionSchema = z
  .object({
    ssmExecutionArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the automation process.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The Systems Manager automation document process to start as the runbook at the beginning of the incident.',
  })

export type AutomationExecution = z.infer<typeof AutomationExecutionSchema>

export const AutomationExecutionSetSchema = z.array(AutomationExecutionSchema).min(0).max(100)

export type AutomationExecutionSet = z.infer<typeof AutomationExecutionSetSchema>

export const ChatChannelSchema = z
  .object({
    chatbotSns: z
      .intersection(
        ChatbotSnsConfigurationSetSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon SNS targets that Chatbot uses to notify the chat channel of updates to an incident. You can also make updates to the incident through the chat channel by using the Amazon SNS topics. ',
          }),
      )
      .exactOptional(),
    empty: z
      .intersection(
        EmptyChatChannelSchema,
        z
          .any()
          .meta({
            description:
              'Used to remove the chat channel from an incident record or response plan.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The Chatbot chat channel used for collaboration during an incident.' })

export type ChatChannel = z.infer<typeof ChatChannelSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const ServicePrincipalSchema = z.string().min(0).max(1000)

export type ServicePrincipal = z.infer<typeof ServicePrincipalSchema>

export const IncidentSourceSchema = z.string().min(0).max(50)

export type IncidentSource = z.infer<typeof IncidentSourceSchema>

export const IncidentRecordSourceSchema = z
  .object({
    createdBy: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The principal that started the incident.' }),
    ),
    invokedBy: z
      .intersection(
        ServicePrincipalSchema,
        z
          .any()
          .meta({
            description:
              'The service principal that assumed the role specified in <code>createdBy</code>. If no service principal assumed the role this will be left blank.',
          }),
      )
      .exactOptional(),
    resourceArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The resource that caused the incident to be created.' }),
      )
      .exactOptional(),
    source: z.intersection(
      IncidentSourceSchema,
      z
        .any()
        .meta({
          description:
            'The service that started the incident. This can be manually created from Incident Manager, automatically created using an Amazon CloudWatch alarm, or Amazon EventBridge event.',
        }),
    ),
  })
  .meta({ description: 'Details about what created the incident record and when it was created.' })

export type IncidentRecordSource = z.infer<typeof IncidentRecordSourceSchema>

export const IncidentRecordStatusSchema = z.enum(['OPEN', 'RESOLVED'])

export type IncidentRecordStatus = z.infer<typeof IncidentRecordStatusSchema>

export const IncidentRecordSchema = z
  .object({
    arn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the incident record.' }),
    ),
    automationExecutions: z
      .intersection(
        AutomationExecutionSetSchema,
        z
          .any()
          .meta({
            description:
              "The runbook, or automation document, that's run at the beginning of the incident.",
          }),
      )
      .exactOptional(),
    chatChannel: z
      .intersection(
        ChatChannelSchema,
        z
          .any()
          .meta({ description: 'The chat channel used for collaboration during an incident.' }),
      )
      .exactOptional(),
    creationTime: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time that Incident Manager created the incident record.' }),
    ),
    dedupeString: z.intersection(
      DedupeStringSchema,
      z
        .any()
        .meta({
          description:
            'The string Incident Manager uses to prevent duplicate incidents from being created by the same incident in the same account.',
        }),
    ),
    impact: z.intersection(
      ImpactSchema,
      z.any().meta({ description: 'The impact of the incident on customers and applications.' }),
    ),
    incidentRecordSource: z.intersection(
      IncidentRecordSourceSchema,
      z.any().meta({ description: 'Details about the action that started the incident.' }),
    ),
    lastModifiedBy: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'Who modified the incident most recently.' }),
    ),
    lastModifiedTime: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time at which the incident was most recently modified.' }),
    ),
    notificationTargets: z
      .intersection(
        NotificationTargetSetSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon SNS targets that are notified when updates are made to an incident.',
          }),
      )
      .exactOptional(),
    resolvedTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The time at which the incident was resolved. This appears as a timeline event.',
          }),
      )
      .exactOptional(),
    status: z.intersection(
      IncidentRecordStatusSchema,
      z.any().meta({ description: 'The current status of the incident.' }),
    ),
    summary: z
      .intersection(
        IncidentSummarySchema,
        z
          .any()
          .meta({
            description:
              "The summary of the incident. The summary is a brief synopsis of what occurred, what's currently happening, and context of the incident.",
          }),
      )
      .exactOptional(),
    title: z.intersection(
      IncidentTitleSchema,
      z.any().meta({ description: 'The title of the incident.' }),
    ),
  })
  .meta({ description: "The record of the incident that's created when an incident occurs." })

export type IncidentRecord = z.infer<typeof IncidentRecordSchema>

export const GetIncidentRecordOutputSchema = z.object({
  incidentRecord: z.intersection(
    IncidentRecordSchema,
    z.any().meta({ description: 'Details the structure of the incident record.' }),
  ),
})

export type GetIncidentRecordOutput = z.infer<typeof GetIncidentRecordOutputSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const RegionStatusSchema = z.enum(['ACTIVE', 'CREATING', 'DELETING', 'FAILED'])

export type RegionStatus = z.infer<typeof RegionStatusSchema>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const RegionInfoSchema = z
  .object({
    sseKmsKeyId: z
      .intersection(
        SseKmsKeySchema,
        z
          .any()
          .meta({
            description:
              'The ID of the KMS key used to encrypt the data in this Amazon Web Services Region.',
          }),
      )
      .exactOptional(),
    status: z.intersection(
      RegionStatusSchema,
      z
        .any()
        .meta({
          description: 'The status of the Amazon Web Services Region in the replication set.',
        }),
    ),
    statusMessage: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Information displayed about the status of the Amazon Web Services Region.',
          }),
      )
      .exactOptional(),
    statusUpdateDateTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            "The most recent date and time that Incident Manager updated the Amazon Web Services Region's status.",
        }),
    ),
  })
  .meta({ description: 'Information about a Amazon Web Services Region in your replication set.' })

export type RegionInfo = z.infer<typeof RegionInfoSchema>

export const RegionInfoMapSchema = z.record(z.string(), RegionInfoSchema)

export type RegionInfoMap = z.infer<typeof RegionInfoMapSchema>

export const ReplicationSetStatusSchema = z.enum([
  'ACTIVE',
  'CREATING',
  'UPDATING',
  'DELETING',
  'FAILED',
])

export type ReplicationSetStatus = z.infer<typeof ReplicationSetStatusSchema>

export const ReplicationSetSchema = z
  .object({
    arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the replication set.' }),
      )
      .exactOptional(),
    createdBy: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'Details about who created the replication set.' }),
    ),
    createdTime: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'When the replication set was created.' }),
    ),
    deletionProtected: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "Determines if the replication set deletion protection is enabled or not. If deletion protection is enabled, you can't delete the last Amazon Web Services Region in the replication set. ",
        }),
    ),
    lastModifiedBy: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'Who last modified the replication set.' }),
    ),
    lastModifiedTime: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'When the replication set was last updated.' }),
    ),
    regionMap: z.intersection(
      RegionInfoMapSchema,
      z
        .any()
        .meta({
          description:
            "The map between each Amazon Web Services Region in your replication set and the KMS key that's used to encrypt the data in that Region.",
        }),
    ),
    status: z.intersection(
      ReplicationSetStatusSchema,
      z
        .any()
        .meta({
          description:
            "The status of the replication set. If the replication set is still pending, you can't use Incident Manager functionality.",
        }),
    ),
  })
  .meta({
    description:
      'The set of Amazon Web Services Region that your Incident Manager data will be replicated to and the KMS key used to encrypt the data. ',
  })

export type ReplicationSet = z.infer<typeof ReplicationSetSchema>

export const GetReplicationSetOutputSchema = z.object({
  replicationSet: z.intersection(
    ReplicationSetSchema,
    z.any().meta({ description: 'Details of the replication set.' }),
  ),
})

export type GetReplicationSetOutput = z.infer<typeof GetReplicationSetOutputSchema>

export const NextTokenSchema = z.string().min(0).max(2000)

export type NextToken = z.infer<typeof NextTokenSchema>

export const PolicySchema = z.string().min(0).max(4000)

export type Policy = z.infer<typeof PolicySchema>

export const PolicyIdSchema = z.string().min(0).max(256)

export type PolicyId = z.infer<typeof PolicyIdSchema>

export const ResourcePolicySchema = z
  .object({
    policyDocument: z.intersection(
      PolicySchema,
      z.any().meta({ description: 'The JSON blob that describes the policy.' }),
    ),
    policyId: z.intersection(
      PolicyIdSchema,
      z.any().meta({ description: 'The ID of the resource policy.' }),
    ),
    ramResourceShareRegion: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Web Services Region that policy allows resources to be used in.',
        }),
    ),
  })
  .meta({
    description:
      'The resource policy that allows Incident Manager to perform actions on resources on your behalf.',
  })

export type ResourcePolicy = z.infer<typeof ResourcePolicySchema>

export const ResourcePolicyListSchema = z.array(ResourcePolicySchema).min(0).max(100)

export type ResourcePolicyList = z.infer<typeof ResourcePolicyListSchema>

export const GetResourcePoliciesOutputSchema = z.object({
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({ description: 'The pagination token to continue to the next page of results.' }),
    )
    .exactOptional(),
  resourcePolicies: z.intersection(
    ResourcePolicyListSchema,
    z
      .any()
      .meta({ description: 'Details about the resource policy attached to the response plan.' }),
  ),
})

export type GetResourcePoliciesOutput = z.infer<typeof GetResourcePoliciesOutputSchema>

export const ActionsListSchema = z.array(ActionSchema).min(0).max(1)

export type ActionsList = z.infer<typeof ActionsListSchema>

export const ResponsePlanDisplayNameSchema = z.string().min(0).max(200)

export type ResponsePlanDisplayName = z.infer<typeof ResponsePlanDisplayNameSchema>

export const EngagementSetSchema = z.array(SsmContactsArnSchema).min(0).max(5)

export type EngagementSet = z.infer<typeof EngagementSetSchema>

export const IncidentTemplateSchema = z
  .object({
    dedupeString: z
      .intersection(
        DedupeStringSchema,
        z
          .any()
          .meta({
            description:
              'Used to stop Incident Manager from creating multiple incident records for the same incident. ',
          }),
      )
      .exactOptional(),
    impact: z.intersection(
      ImpactSchema,
      z
        .any()
        .meta({ description: 'The impact of the incident on your customers and applications. ' }),
    ),
    incidentTags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'Tags to assign to the template. When the <code>StartIncident</code> API action is called, Incident Manager assigns the tags specified in the template to the incident.',
          }),
      )
      .exactOptional(),
    notificationTargets: z
      .intersection(
        NotificationTargetSetSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon SNS targets that are notified when updates are made to an incident.',
          }),
      )
      .exactOptional(),
    summary: z
      .intersection(
        IncidentSummarySchema,
        z
          .any()
          .meta({
            description:
              "The summary of the incident. The summary is a brief synopsis of what occurred, what's currently happening, and context.",
          }),
      )
      .exactOptional(),
    title: z.intersection(
      IncidentTitleSchema,
      z.any().meta({ description: 'The title of the incident. ' }),
    ),
  })
  .meta({
    description:
      'Basic details used in creating a response plan. The response plan is then used to create an incident record.',
  })

export type IncidentTemplate = z.infer<typeof IncidentTemplateSchema>

export const IntegrationsSchema = z.array(IntegrationSchema).min(0).max(1)

export type Integrations = z.infer<typeof IntegrationsSchema>

export const ResponsePlanNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9-_]*$/)
  .min(1)
  .max(200)

export type ResponsePlanName = z.infer<typeof ResponsePlanNameSchema>

export const GetResponsePlanOutputSchema = z.object({
  actions: z
    .intersection(
      ActionsListSchema,
      z
        .any()
        .meta({
          description:
            'The actions that this response plan takes at the beginning of the incident.',
        }),
    )
    .exactOptional(),
  arn: z.intersection(ArnSchema, z.any().meta({ description: 'The ARN of the response plan.' })),
  chatChannel: z
    .intersection(
      ChatChannelSchema,
      z
        .any()
        .meta({
          description: 'The Chatbot chat channel used for collaboration during an incident.',
        }),
    )
    .exactOptional(),
  displayName: z
    .intersection(
      ResponsePlanDisplayNameSchema,
      z
        .any()
        .meta({ description: 'The long format name of the response plan. Can contain spaces.' }),
    )
    .exactOptional(),
  engagements: z
    .intersection(
      EngagementSetSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) for the contacts and escalation plans that the response plan engages during an incident.',
        }),
    )
    .exactOptional(),
  incidentTemplate: z.intersection(
    IncidentTemplateSchema,
    z
      .any()
      .meta({ description: 'Details used to create the incident when using this response plan.' }),
  ),
  integrations: z
    .intersection(
      IntegrationsSchema,
      z
        .any()
        .meta({
          description:
            'Information about third-party services integrated into the Incident Manager response plan.',
        }),
    )
    .exactOptional(),
  name: z.intersection(
    ResponsePlanNameSchema,
    z
      .any()
      .meta({
        description: "The short format name of the response plan. The name can't contain spaces.",
      }),
  ),
})

export type GetResponsePlanOutput = z.infer<typeof GetResponsePlanOutputSchema>

export const EventDataSchema = z.string().min(0).max(12000)

export type EventData = z.infer<typeof EventDataSchema>

export const EventReferenceListSchema = z.array(EventReferenceSchema).min(0).max(10)

export type EventReferenceList = z.infer<typeof EventReferenceListSchema>

export const TimelineEventTypeSchema = z.string().min(0).max(100)

export type TimelineEventType = z.infer<typeof TimelineEventTypeSchema>

export const TimelineEventSchema = z
  .object({
    eventData: z.intersection(
      EventDataSchema,
      z.any().meta({ description: 'A short description of the event.' }),
    ),
    eventId: z.intersection(
      UUIDSchema,
      z.any().meta({ description: 'The ID of the timeline event.' }),
    ),
    eventReferences: z
      .intersection(
        EventReferenceListSchema,
        z.any().meta({ description: 'A list of references in a <code>TimelineEvent</code>.' }),
      )
      .exactOptional(),
    eventTime: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time that the event occurred.' }),
    ),
    eventType: z.intersection(
      TimelineEventTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of event that occurred. Currently Incident Manager supports only the <code>Custom Event</code> type.',
        }),
    ),
    eventUpdatedTime: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time that the timeline event was last updated.' }),
    ),
    incidentRecordArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the incident that the event occurred during.',
        }),
    ),
  })
  .meta({ description: 'A significant event that happened during the incident. ' })

export type TimelineEvent = z.infer<typeof TimelineEventSchema>

export const GetTimelineEventOutputSchema = z.object({
  event: z.intersection(
    TimelineEventSchema,
    z.any().meta({ description: 'Details about the timeline event.' }),
  ),
})

export type GetTimelineEventOutput = z.infer<typeof GetTimelineEventOutputSchema>

export const IncidentRecordSummarySchema = z
  .object({
    arn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the incident.' }),
    ),
    creationTime: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time the incident was created.' }),
    ),
    impact: z.intersection(
      ImpactSchema,
      z.any().meta({ description: 'Defines the impact to customers and applications.' }),
    ),
    incidentRecordSource: z.intersection(
      IncidentRecordSourceSchema,
      z.any().meta({ description: 'What caused Incident Manager to create the incident.' }),
    ),
    resolvedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time the incident was resolved.' }),
      )
      .exactOptional(),
    status: z.intersection(
      IncidentRecordStatusSchema,
      z.any().meta({ description: 'The current status of the incident.' }),
    ),
    title: z.intersection(
      IncidentTitleSchema,
      z
        .any()
        .meta({
          description:
            'The title of the incident. This value is either provided by the response plan or overwritten on creation.',
        }),
    ),
  })
  .meta({ description: 'Details describing an incident record.' })

export type IncidentRecordSummary = z.infer<typeof IncidentRecordSummarySchema>

export const IncidentRecordSummaryListSchema = z.array(IncidentRecordSummarySchema).min(0).max(100)

export type IncidentRecordSummaryList = z.infer<typeof IncidentRecordSummaryListSchema>

export const ListIncidentRecordsOutputSchema = z.object({
  incidentRecordSummaries: z.intersection(
    IncidentRecordSummaryListSchema,
    z.any().meta({ description: 'The details of each listed incident record.' }),
  ),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({ description: 'The pagination token to continue to the next page of results.' }),
    )
    .exactOptional(),
})

export type ListIncidentRecordsOutput = z.infer<typeof ListIncidentRecordsOutputSchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const IntegerListSchema = z.array(IntegerSchema).min(0).max(100)

export type IntegerList = z.infer<typeof IntegerListSchema>

export const StringListMemberStringSchema = z.string().min(0).max(1000)

export type StringListMemberString = z.infer<typeof StringListMemberStringSchema>

export const StringListSchema = z.array(StringListMemberStringSchema).min(0).max(100)

export type StringList = z.infer<typeof StringListSchema>

export const AttributeValueListSchema = z
  .object({
    integerValues: z
      .intersection(
        IntegerListSchema,
        z.any().meta({ description: 'The list of integer values that the filter matches.' }),
      )
      .exactOptional(),
    stringValues: z
      .intersection(
        StringListSchema,
        z.any().meta({ description: 'The list of string values that the filter matches.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Use the AttributeValueList to filter by string or integer values.' })

export type AttributeValueList = z.infer<typeof AttributeValueListSchema>

export const ConditionSchema = z
  .object({
    after: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'After the specified timestamp.' }),
      )
      .exactOptional(),
    before: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'Before the specified timestamp' }),
      )
      .exactOptional(),
    equals: z
      .intersection(
        AttributeValueListSchema,
        z.any().meta({ description: 'The value is equal to the provided string or integer. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A conditional statement with which to compare a value, after a timestamp, before a timestamp, or equal to a string or integer. If multiple conditions are specified, the conditionals become an <code>AND</code>ed statement. If multiple values are specified for a conditional, the values are <code>OR</code>d.',
  })

export type Condition = z.infer<typeof ConditionSchema>

export const FilterKeyStringSchema = z.string().min(0).max(50)

export type FilterKeyString = z.infer<typeof FilterKeyStringSchema>

export const FilterSchema = z
  .object({
    condition: z.intersection(
      ConditionSchema,
      z
        .any()
        .meta({
          description:
            'The condition accepts before or after a specified time, equal to a string, or equal to an integer.',
        }),
    ),
    key: z.intersection(
      FilterKeyStringSchema,
      z.any().meta({ description: "The key that you're filtering on." }),
    ),
  })
  .meta({ description: 'Filter the selection by using a condition.' })

export type Filter = z.infer<typeof FilterSchema>

export const ItemTypeSchema = z.enum([
  'ANALYSIS',
  'INCIDENT',
  'METRIC',
  'PARENT',
  'ATTACHMENT',
  'OTHER',
  'AUTOMATION',
  'INVOLVED_RESOURCE',
  'TASK',
])

export type ItemType = z.infer<typeof ItemTypeSchema>

export const MetricDefinitionSchema = z.string().min(0).max(4000)

export type MetricDefinition = z.infer<typeof MetricDefinitionSchema>

export const PagerDutyIncidentDetailIdStringSchema = z.string().min(1).max(200)

export type PagerDutyIncidentDetailIdString = z.infer<typeof PagerDutyIncidentDetailIdStringSchema>

export const PagerDutyIncidentDetailSecretIdStringSchema = z.string().min(1).max(512)

export type PagerDutyIncidentDetailSecretIdString = z.infer<
  typeof PagerDutyIncidentDetailSecretIdStringSchema
>

export const PagerDutyIncidentDetailSchema = z
  .object({
    autoResolve: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether to resolve the PagerDuty incident when you resolve the associated Incident Manager incident.',
          }),
      )
      .exactOptional(),
    id: z.intersection(
      PagerDutyIncidentDetailIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the incident associated with the PagerDuty service for the response plan.',
        }),
    ),
    secretId: z
      .intersection(
        PagerDutyIncidentDetailSecretIdStringSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the Amazon Web Services Secrets Manager secret that stores your PagerDuty key, either a General Access REST API Key or User Token REST API Key, and other user credentials.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Details about the PagerDuty incident associated with an incident created by an Incident Manager response plan.',
  })

export type PagerDutyIncidentDetail = z.infer<typeof PagerDutyIncidentDetailSchema>

export const UrlSchema = z.string().min(0).max(1000)

export type Url = z.infer<typeof UrlSchema>

export const ItemValueSchema = z
  .object({
    arn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the related item, if the related item is an Amazon resource.',
          }),
      )
      .exactOptional(),
    metricDefinition: z
      .intersection(
        MetricDefinitionSchema,
        z
          .any()
          .meta({
            description:
              'The metric definition, if the related item is a metric in Amazon CloudWatch.',
          }),
      )
      .exactOptional(),
    pagerDutyIncidentDetail: z
      .intersection(
        PagerDutyIncidentDetailSchema,
        z
          .any()
          .meta({
            description: 'Details about an incident that is associated with a PagerDuty incident.',
          }),
      )
      .exactOptional(),
    url: z
      .intersection(
        UrlSchema,
        z
          .any()
          .meta({
            description: 'The URL, if the related item is a non-Amazon Web Services resource.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a related item.' })

export type ItemValue = z.infer<typeof ItemValueSchema>

export const ItemIdentifierSchema = z
  .object({
    type: z.intersection(
      ItemTypeSchema,
      z.any().meta({ description: 'The type of related item. ' }),
    ),
    value: z.intersection(
      ItemValueSchema,
      z.any().meta({ description: 'Details about the related item.' }),
    ),
  })
  .meta({ description: 'Details and type of a related item.' })

export type ItemIdentifier = z.infer<typeof ItemIdentifierSchema>

export const RelatedItemTitleStringSchema = z.string().min(0).max(200)

export type RelatedItemTitleString = z.infer<typeof RelatedItemTitleStringSchema>

export const RelatedItemSchema = z
  .object({
    generatedId: z
      .intersection(
        GeneratedIdSchema,
        z
          .any()
          .meta({
            description:
              "<p>A unique ID for a <code>RelatedItem</code>.</p> <important> <p>Don't specify this parameter when you add a <code>RelatedItem</code> by using the <a>UpdateRelatedItems</a> API action.</p> </important>",
          }),
      )
      .exactOptional(),
    identifier: z.intersection(
      ItemIdentifierSchema,
      z.any().meta({ description: 'Details about the related item.' }),
    ),
    title: z
      .intersection(
        RelatedItemTitleStringSchema,
        z.any().meta({ description: 'The title of the related item.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Resources that responders use to triage and mitigate the incident.' })

export type RelatedItem = z.infer<typeof RelatedItemSchema>

export const RelatedItemListSchema = z.array(RelatedItemSchema).min(0).max(100)

export type RelatedItemList = z.infer<typeof RelatedItemListSchema>

export const ListRelatedItemsOutputSchema = z.object({
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({ description: 'The pagination token to continue to the next page of results.' }),
    )
    .exactOptional(),
  relatedItems: z.intersection(
    RelatedItemListSchema,
    z.any().meta({ description: 'Details about each related item.' }),
  ),
})

export type ListRelatedItemsOutput = z.infer<typeof ListRelatedItemsOutputSchema>

export const ReplicationSetArnListSchema = z.array(ArnSchema)

export type ReplicationSetArnList = z.infer<typeof ReplicationSetArnListSchema>

export const ListReplicationSetsOutputSchema = z.object({
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({ description: 'The pagination token to continue to the next page of results.' }),
    )
    .exactOptional(),
  replicationSetArns: z.intersection(
    ReplicationSetArnListSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the list replication set.' }),
  ),
})

export type ListReplicationSetsOutput = z.infer<typeof ListReplicationSetsOutputSchema>

export const ResponsePlanSummarySchema = z
  .object({
    arn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the response plan.' }),
    ),
    displayName: z
      .intersection(
        ResponsePlanDisplayNameSchema,
        z
          .any()
          .meta({
            description: 'The human readable name of the response plan. This can include spaces.',
          }),
      )
      .exactOptional(),
    name: z.intersection(
      ResponsePlanNameSchema,
      z.any().meta({ description: "The name of the response plan. This can't include spaces." }),
    ),
  })
  .meta({ description: 'Details of the response plan that are used when creating an incident.' })

export type ResponsePlanSummary = z.infer<typeof ResponsePlanSummarySchema>

export const ResponsePlanSummaryListSchema = z.array(ResponsePlanSummarySchema).min(0).max(100)

export type ResponsePlanSummaryList = z.infer<typeof ResponsePlanSummaryListSchema>

export const ListResponsePlansOutputSchema = z.object({
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({ description: 'The pagination token to continue to the next page of results.' }),
    )
    .exactOptional(),
  responsePlanSummaries: z.intersection(
    ResponsePlanSummaryListSchema,
    z.any().meta({ description: 'Details of each response plan.' }),
  ),
})

export type ListResponsePlansOutput = z.infer<typeof ListResponsePlansOutputSchema>

export const ListTagsForResourceResponseSchema = z.object({
  tags: z.intersection(
    TagMapSchema,
    z.any().meta({ description: 'A list of tags for the response plan.' }),
  ),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const EventSummarySchema = z
  .object({
    eventId: z.intersection(UUIDSchema, z.any().meta({ description: 'The timeline event ID.' })),
    eventReferences: z
      .intersection(
        EventReferenceListSchema,
        z.any().meta({ description: 'A list of references in a <code>TimelineEvent</code>.' }),
      )
      .exactOptional(),
    eventTime: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time that the event occurred.' }),
    ),
    eventType: z.intersection(
      TimelineEventTypeSchema,
      z
        .any()
        .meta({
          description: 'The type of event. The timeline event must be <code>Custom Event</code>.',
        }),
    ),
    eventUpdatedTime: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time that the timeline event was last updated.' }),
    ),
    incidentRecordArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the incident that the event happened during.',
        }),
    ),
  })
  .meta({ description: 'Details about a timeline event during an incident.' })

export type EventSummary = z.infer<typeof EventSummarySchema>

export const EventSummaryListSchema = z.array(EventSummarySchema).min(0).max(100)

export type EventSummaryList = z.infer<typeof EventSummaryListSchema>

export const ListTimelineEventsOutputSchema = z.object({
  eventSummaries: z.intersection(
    EventSummaryListSchema,
    z.any().meta({ description: 'Details about each event that occurred during the incident.' }),
  ),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({ description: 'The pagination token to continue to the next page of results.' }),
    )
    .exactOptional(),
})

export type ListTimelineEventsOutput = z.infer<typeof ListTimelineEventsOutputSchema>

export const PutResourcePolicyOutputSchema = z.object({
  policyId: z.intersection(
    PolicyIdSchema,
    z.any().meta({ description: 'The ID of the resource policy.' }),
  ),
})

export type PutResourcePolicyOutput = z.infer<typeof PutResourcePolicyOutputSchema>

export const StartIncidentOutputSchema = z.object({
  incidentRecordArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the newly created incident record.' }),
  ),
})

export type StartIncidentOutput = z.infer<typeof StartIncidentOutputSchema>

export const RawDataSchema = z.string().min(0).max(10000)

export type RawData = z.infer<typeof RawDataSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeySchema = z
  .string()
  .regex(/^(?!aws:)[A-Za-z0-9 _=@:.+-\/]+$/)
  .min(1)
  .max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const UpdateDeletionProtectionOutputSchema = z.object({})

export type UpdateDeletionProtectionOutput = z.infer<typeof UpdateDeletionProtectionOutputSchema>

export const UpdateIncidentRecordOutputSchema = z.object({})

export type UpdateIncidentRecordOutput = z.infer<typeof UpdateIncidentRecordOutputSchema>

export const UpdateRelatedItemsOutputSchema = z.object({})

export type UpdateRelatedItemsOutput = z.infer<typeof UpdateRelatedItemsOutputSchema>

export const UpdateReplicationSetOutputSchema = z.object({})

export type UpdateReplicationSetOutput = z.infer<typeof UpdateReplicationSetOutputSchema>

export const RegionNameSchema = z.string().min(0).max(20)

export type RegionName = z.infer<typeof RegionNameSchema>

export const AddRegionActionSchema = z
  .object({
    regionName: z.intersection(
      RegionNameSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Web Services Region name to add to the replication set.',
        }),
    ),
    sseKmsKeyId: z
      .intersection(
        SseKmsKeySchema,
        z.any().meta({ description: 'The KMS key ID to use to encrypt your replication set.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Defines the Amazon Web Services Region and KMS key to add to the replication set. ',
  })

export type AddRegionAction = z.infer<typeof AddRegionActionSchema>

export const DeleteRegionActionSchema = z
  .object({
    regionName: z.intersection(
      RegionNameSchema,
      z
        .any()
        .meta({
          description:
            "The name of the Amazon Web Services Region you're deleting from the replication set.",
        }),
    ),
  })
  .meta({
    description:
      "Defines the information about the Amazon Web Services Region you're deleting from your replication set.",
  })

export type DeleteRegionAction = z.infer<typeof DeleteRegionActionSchema>

export const UpdateReplicationSetActionSchema = z
  .object({
    addRegionAction: z
      .intersection(
        AddRegionActionSchema,
        z
          .any()
          .meta({
            description:
              "Details about the Amazon Web Services Region that you're adding to the replication set.",
          }),
      )
      .exactOptional(),
    deleteRegionAction: z
      .intersection(
        DeleteRegionActionSchema,
        z
          .any()
          .meta({
            description:
              "Details about the Amazon Web Services Region that you're deleting to the replication set.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details used when updating the replication set.' })

export type UpdateReplicationSetAction = z.infer<typeof UpdateReplicationSetActionSchema>

export const UpdateResponsePlanOutputSchema = z.object({})

export type UpdateResponsePlanOutput = z.infer<typeof UpdateResponsePlanOutputSchema>

export const UpdateTimelineEventOutputSchema = z.object({})

export type UpdateTimelineEventOutput = z.infer<typeof UpdateTimelineEventOutputSchema>

export const ClientTokenSchema = z.string().min(0).max(128)

export type ClientToken = z.infer<typeof ClientTokenSchema>

export const RegionMapInputSchema = z.record(z.string(), RegionMapInputValueSchema)

export type RegionMapInput = z.infer<typeof RegionMapInputSchema>

export const CreateReplicationSetInputSchema = z.object({
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that ensures that the operation is called only once with the specified details.',
        }),
    )
    .exactOptional(),
  regions: z.intersection(
    RegionMapInputSchema,
    z
      .any()
      .meta({
        description:
          'The Regions that Incident Manager replicates your data to. You can have up to three Regions in your replication set.',
      }),
  ),
  tags: z
    .intersection(
      TagMapSchema,
      z.any().meta({ description: 'A list of tags to add to the replication set.' }),
    )
    .exactOptional(),
})

export type CreateReplicationSetInput = z.infer<typeof CreateReplicationSetInputSchema>

export const CreateResponsePlanInputSchema = z.object({
  actions: z
    .intersection(
      ActionsListSchema,
      z
        .any()
        .meta({
          description: 'The actions that the response plan starts at the beginning of an incident.',
        }),
    )
    .exactOptional(),
  chatChannel: z
    .intersection(
      ChatChannelSchema,
      z
        .any()
        .meta({
          description: 'The Chatbot chat channel used for collaboration during an incident.',
        }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token ensuring that the operation is called only once with the specified details.',
        }),
    )
    .exactOptional(),
  displayName: z
    .intersection(
      ResponsePlanDisplayNameSchema,
      z
        .any()
        .meta({
          description: 'The long format of the response plan name. This field can contain spaces.',
        }),
    )
    .exactOptional(),
  engagements: z
    .intersection(
      EngagementSetSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) for the contacts and escalation plans that the response plan engages during an incident.',
        }),
    )
    .exactOptional(),
  incidentTemplate: z.intersection(
    IncidentTemplateSchema,
    z
      .any()
      .meta({ description: 'Details used to create an incident when using this response plan.' }),
  ),
  integrations: z
    .intersection(
      IntegrationsSchema,
      z
        .any()
        .meta({
          description: 'Information about third-party services integrated into the response plan.',
        }),
    )
    .exactOptional(),
  name: z.intersection(
    ResponsePlanNameSchema,
    z
      .any()
      .meta({ description: "The short format name of the response plan. Can't include spaces." }),
  ),
  tags: z
    .intersection(
      TagMapSchema,
      z.any().meta({ description: 'A list of tags that you are adding to the response plan.' }),
    )
    .exactOptional(),
})

export type CreateResponsePlanInput = z.infer<typeof CreateResponsePlanInputSchema>

export const CreateTimelineEventInputSchema = z.object({
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that ensures that a client calls the action only once with the specified details.',
        }),
    )
    .exactOptional(),
  eventData: z.intersection(
    EventDataSchema,
    z.any().meta({ description: 'A short description of the event.' }),
  ),
  eventReferences: z
    .intersection(
      EventReferenceListSchema,
      z
        .any()
        .meta({
          description:
            "Adds one or more references to the <code>TimelineEvent</code>. A reference is an Amazon Web Services resource involved or associated with the incident. To specify a reference, enter its Amazon Resource Name (ARN). You can also specify a related item associated with a resource. For example, to specify an Amazon DynamoDB (DynamoDB) table as a resource, use the table's ARN. You can also specify an Amazon CloudWatch metric associated with the DynamoDB table as a related item.",
        }),
    )
    .exactOptional(),
  eventTime: z.intersection(
    TimestampSchema,
    z.any().meta({ description: 'The time that the event occurred.' }),
  ),
  eventType: z.intersection(
    TimelineEventTypeSchema,
    z
      .any()
      .meta({
        description:
          'The type of event. You can create timeline events of type <code>Custom Event</code>.',
      }),
  ),
  incidentRecordArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the incident record that the action adds the incident to.',
      }),
  ),
})

export type CreateTimelineEventInput = z.infer<typeof CreateTimelineEventInputSchema>

export const DeleteIncidentRecordInputSchema = z.object({
  arn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description: 'The Amazon Resource Name (ARN) of the incident record you are deleting.',
      }),
  ),
})

export type DeleteIncidentRecordInput = z.infer<typeof DeleteIncidentRecordInputSchema>

export const DeleteReplicationSetInputSchema = z.object({})

export type DeleteReplicationSetInput = z.infer<typeof DeleteReplicationSetInputSchema>

export const DeleteResourcePolicyInputSchema = z.object({
  policyId: z.intersection(
    PolicyIdSchema,
    z.any().meta({ description: "The ID of the resource policy you're deleting." }),
  ),
  resourceArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          "The Amazon Resource Name (ARN) of the resource you're deleting the policy from.",
      }),
  ),
})

export type DeleteResourcePolicyInput = z.infer<typeof DeleteResourcePolicyInputSchema>

export const DeleteResponsePlanInputSchema = z.object({
  arn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the response plan.' }),
  ),
})

export type DeleteResponsePlanInput = z.infer<typeof DeleteResponsePlanInputSchema>

export const DeleteTimelineEventInputSchema = z.object({
  eventId: z.intersection(
    UUIDSchema,
    z
      .any()
      .meta({
        description:
          "The ID of the event to update. You can use <code>ListTimelineEvents</code> to find an event's ID.",
      }),
  ),
  incidentRecordArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the incident that includes the timeline event.',
      }),
  ),
})

export type DeleteTimelineEventInput = z.infer<typeof DeleteTimelineEventInputSchema>

export const DynamicSsmParametersKeyStringSchema = z.string().min(1).max(50)

export type DynamicSsmParametersKeyString = z.infer<typeof DynamicSsmParametersKeyStringSchema>

export const FilterListSchema = z.array(FilterSchema).min(0).max(5)

export type FilterList = z.infer<typeof FilterListSchema>

export const GetIncidentRecordInputSchema = z.object({})

export type GetIncidentRecordInput = z.infer<typeof GetIncidentRecordInputSchema>

export const GetReplicationSetInputSchema = z.object({})

export type GetReplicationSetInput = z.infer<typeof GetReplicationSetInputSchema>

export const MaxResultsSchema = z.int().min(1).max(100)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const GetResourcePoliciesInputSchema = z.object({
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of resource policies to display for each page of results.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({ description: 'The pagination token to continue to the next page of results.' }),
    )
    .exactOptional(),
})

export type GetResourcePoliciesInput = z.infer<typeof GetResourcePoliciesInputSchema>

export const GetResponsePlanInputSchema = z.object({})

export type GetResponsePlanInput = z.infer<typeof GetResponsePlanInputSchema>

export const GetTimelineEventInputSchema = z.object({})

export type GetTimelineEventInput = z.infer<typeof GetTimelineEventInputSchema>

export const ListIncidentRecordsInputSchema = z.object({
  filters: z
    .intersection(
      FilterListSchema,
      z
        .any()
        .meta({
          description:
            "<p>Filters the list of incident records you want to search through. You can filter on the following keys:</p> <ul> <li> <p> <code>creationTime</code> </p> </li> <li> <p> <code>impact</code> </p> </li> <li> <p> <code>status</code> </p> </li> <li> <p> <code>createdBy</code> </p> </li> </ul> <p>Note the following when when you use Filters:</p> <ul> <li> <p>If you don't specify a Filter, the response includes all incident records.</p> </li> <li> <p>If you specify more than one filter in a single request, the response returns incident records that match all filters.</p> </li> <li> <p>If you specify a filter with more than one value, the response returns incident records that match any of the values provided.</p> </li> </ul>",
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of results per page.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({ description: 'The pagination token to continue to the next page of results.' }),
    )
    .exactOptional(),
})

export type ListIncidentRecordsInput = z.infer<typeof ListIncidentRecordsInputSchema>

export const ListRelatedItemsInputSchema = z.object({
  incidentRecordArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the incident record containing the listed related items.',
      }),
  ),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of related items per page.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({ description: 'The pagination token to continue to the next page of results.' }),
    )
    .exactOptional(),
})

export type ListRelatedItemsInput = z.infer<typeof ListRelatedItemsInputSchema>

export const ListReplicationSetsInputSchema = z.object({
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of results per page. ' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({ description: 'The pagination token to continue to the next page of results.' }),
    )
    .exactOptional(),
})

export type ListReplicationSetsInput = z.infer<typeof ListReplicationSetsInputSchema>

export const ListResponsePlansInputSchema = z.object({
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of response plans per page.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({ description: 'The pagination token to continue to the next page of results.' }),
    )
    .exactOptional(),
})

export type ListResponsePlansInput = z.infer<typeof ListResponsePlansInputSchema>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const TimelineEventSortSchema = z.literal('EVENT_TIME')

export type TimelineEventSort = z.infer<typeof TimelineEventSortSchema>

export const SortOrderSchema = z.enum(['ASCENDING', 'DESCENDING'])

export type SortOrder = z.infer<typeof SortOrderSchema>

export const ListTimelineEventsInputSchema = z.object({
  filters: z
    .intersection(
      FilterListSchema,
      z
        .any()
        .meta({
          description:
            "<p>Filters the timeline events based on the provided conditional values. You can filter timeline events with the following keys:</p> <ul> <li> <p> <code>eventTime</code> </p> </li> <li> <p> <code>eventType</code> </p> </li> </ul> <p>Note the following when deciding how to use Filters:</p> <ul> <li> <p>If you don't specify a Filter, the response includes all timeline events.</p> </li> <li> <p>If you specify more than one filter in a single request, the response returns timeline events that match all filters.</p> </li> <li> <p>If you specify a filter with more than one value, the response returns timeline events that match any of the values provided.</p> </li> </ul>",
        }),
    )
    .exactOptional(),
  incidentRecordArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the incident that includes the timeline event.',
      }),
  ),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of results per page.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({ description: 'The pagination token to continue to the next page of results.' }),
    )
    .exactOptional(),
  sortBy: z
    .intersection(
      TimelineEventSortSchema,
      z.any().meta({ description: 'Sort timeline events by the specified key value pair.' }),
    )
    .exactOptional(),
  sortOrder: z
    .intersection(
      SortOrderSchema,
      z
        .any()
        .meta({
          description:
            'Sorts the order of timeline events by the value specified in the <code>sortBy</code> field.',
        }),
    )
    .exactOptional(),
})

export type ListTimelineEventsInput = z.infer<typeof ListTimelineEventsInputSchema>

export const PutResourcePolicyInputSchema = z.object({
  policy: z.intersection(
    PolicySchema,
    z.any().meta({ description: 'Details of the resource policy.' }),
  ),
  resourceArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the response plan to add the resource policy to.',
      }),
  ),
})

export type PutResourcePolicyInput = z.infer<typeof PutResourcePolicyInputSchema>

export const RelatedItemsUpdateSchema = z
  .object({
    itemToAdd: z
      .intersection(
        RelatedItemSchema,
        z.any().meta({ description: "Details about the related item you're adding." }),
      )
      .exactOptional(),
    itemToRemove: z
      .intersection(
        ItemIdentifierSchema,
        z.any().meta({ description: "Details about the related item you're deleting." }),
      )
      .exactOptional(),
  })
  .meta({ description: "Details about the related item you're adding." })

export type RelatedItemsUpdate = z.infer<typeof RelatedItemsUpdateSchema>

export const SsmParametersKeyStringSchema = z.string().min(1).max(50)

export type SsmParametersKeyString = z.infer<typeof SsmParametersKeyStringSchema>

export const TriggerDetailsSchema = z
  .object({
    rawData: z
      .intersection(
        RawDataSchema,
        z
          .any()
          .meta({
            description:
              'Raw data passed from either Amazon EventBridge, Amazon CloudWatch, or Incident Manager when an incident is created.',
          }),
      )
      .exactOptional(),
    source: z.intersection(
      IncidentSourceSchema,
      z
        .any()
        .meta({
          description:
            'Identifies the service that sourced the event. All events sourced from within Amazon Web Services begin with "<code>aws.</code>" Customer-generated events can have any value here, as long as it doesn\'t begin with "<code>aws.</code>" We recommend the use of Java package-name style reverse domain-name strings. ',
        }),
    ),
    timestamp: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time that the incident was detected.' }),
    ),
    triggerArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the source that detected the incident.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Details about what caused the incident to be created in Incident Manager.',
  })

export type TriggerDetails = z.infer<typeof TriggerDetailsSchema>

export const StartIncidentInputSchema = z.object({
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token ensuring that the operation is called only once with the specified details.',
        }),
    )
    .exactOptional(),
  impact: z
    .intersection(
      ImpactSchema,
      z
        .any()
        .meta({
          description:
            '<p>Defines the impact to the customers. Providing an impact overwrites the impact provided by a response plan.</p> <p class="title"> <b>Possible impacts:</b> </p> <ul> <li> <p> <code>1</code> - Critical impact, this typically relates to full application failure that impacts many to all customers. </p> </li> <li> <p> <code>2</code> - High impact, partial application failure with impact to many customers.</p> </li> <li> <p> <code>3</code> - Medium impact, the application is providing reduced service to customers.</p> </li> <li> <p> <code>4</code> - Low impact, customer might aren\'t impacted by the problem yet.</p> </li> <li> <p> <code>5</code> - No impact, customers aren\'t currently impacted but urgent action is needed to avoid impact.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  relatedItems: z
    .intersection(
      RelatedItemListSchema,
      z
        .any()
        .meta({
          description:
            'Add related items to the incident for other responders to use. Related items are Amazon Web Services resources, external links, or files uploaded to an Amazon S3 bucket. ',
        }),
    )
    .exactOptional(),
  responsePlanArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the response plan that pre-defines summary, chat channels, Amazon SNS topics, runbooks, title, and impact of the incident. ',
      }),
  ),
  title: z
    .intersection(
      IncidentTitleSchema,
      z
        .any()
        .meta({
          description:
            'Provide a title for the incident. Providing a title overwrites the title provided by the response plan. ',
        }),
    )
    .exactOptional(),
  triggerDetails: z
    .intersection(
      TriggerDetailsSchema,
      z
        .any()
        .meta({ description: 'Details of what created the incident record in Incident Manager.' }),
    )
    .exactOptional(),
})

export type StartIncidentInput = z.infer<typeof StartIncidentInputSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(1).max(50)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const TagMapUpdateSchema = z.record(z.string(), TagValueSchema)

export type TagMapUpdate = z.infer<typeof TagMapUpdateSchema>

export const TagResourceRequestSchema = z.object({
  tags: z.intersection(
    TagMapSchema,
    z.any().meta({ description: 'A list of tags to add to the response plan.' }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateDeletionProtectionInputSchema = z.object({
  arn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({ description: 'The Amazon Resource Name (ARN) of the replication set to update.' }),
  ),
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that ensures that the operation is called only once with the specified details.',
        }),
    )
    .exactOptional(),
  deletionProtected: z.intersection(
    BooleanSchema,
    z
      .any()
      .meta({
        description: 'Specifies if deletion protection is turned on or off in your account. ',
      }),
  ),
})

export type UpdateDeletionProtectionInput = z.infer<typeof UpdateDeletionProtectionInputSchema>

export const UpdateIncidentRecordInputSchema = z.object({
  arn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description: 'The Amazon Resource Name (ARN) of the incident record you are updating.',
      }),
  ),
  chatChannel: z
    .intersection(
      ChatChannelSchema,
      z.any().meta({ description: 'The Chatbot chat channel where responders can collaborate.' }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that ensures that a client calls the operation only once with the specified details.',
        }),
    )
    .exactOptional(),
  impact: z
    .intersection(
      ImpactSchema,
      z
        .any()
        .meta({
          description:
            '<p>Defines the impact of the incident to customers and applications. If you provide an impact for an incident, it overwrites the impact provided by the response plan.</p> <p class="title"> <b>Possible impacts:</b> </p> <ul> <li> <p> <code>1</code> - Critical impact, full application failure that impacts many to all customers. </p> </li> <li> <p> <code>2</code> - High impact, partial application failure with impact to many customers.</p> </li> <li> <p> <code>3</code> - Medium impact, the application is providing reduced service to customers.</p> </li> <li> <p> <code>4</code> - Low impact, customer aren\'t impacted by the problem yet.</p> </li> <li> <p> <code>5</code> - No impact, customers aren\'t currently impacted but urgent action is needed to avoid impact.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  notificationTargets: z
    .intersection(
      NotificationTargetSetSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon SNS targets that Incident Manager notifies when a client updates an incident.</p> <p>Using multiple SNS topics creates redundancy in the event that a Region is down during the incident.</p>',
        }),
    )
    .exactOptional(),
  status: z
    .intersection(
      IncidentRecordStatusSchema,
      z
        .any()
        .meta({
          description:
            'The status of the incident. Possible statuses are <code>Open</code> or <code>Resolved</code>.',
        }),
    )
    .exactOptional(),
  summary: z
    .intersection(
      IncidentSummarySchema,
      z.any().meta({ description: 'A longer description of what occurred during the incident.' }),
    )
    .exactOptional(),
  title: z
    .intersection(
      IncidentTitleSchema,
      z.any().meta({ description: 'A brief description of the incident.' }),
    )
    .exactOptional(),
})

export type UpdateIncidentRecordInput = z.infer<typeof UpdateIncidentRecordInputSchema>

export const UpdateRelatedItemsInputSchema = z.object({
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that ensures that a client calls the operation only once with the specified details.',
        }),
    )
    .exactOptional(),
  incidentRecordArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the incident record that contains the related items that you update.',
      }),
  ),
  relatedItemsUpdate: z.intersection(
    RelatedItemsUpdateSchema,
    z
      .any()
      .meta({
        description: 'Details about the item that you are add to, or delete from, an incident.',
      }),
  ),
})

export type UpdateRelatedItemsInput = z.infer<typeof UpdateRelatedItemsInputSchema>

export const UpdateReplicationSetInputActionsListSchema = z
  .array(UpdateReplicationSetActionSchema)
  .length(1)

export type UpdateReplicationSetInputActionsList = z.infer<
  typeof UpdateReplicationSetInputActionsListSchema
>

export const UpdateReplicationSetInputSchema = z.object({
  actions: z.intersection(
    UpdateReplicationSetInputActionsListSchema,
    z.any().meta({ description: 'An action to add or delete a Region.' }),
  ),
  arn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description: "The Amazon Resource Name (ARN) of the replication set you're updating.",
      }),
  ),
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that ensures that the operation is called only once with the specified details.',
        }),
    )
    .exactOptional(),
})

export type UpdateReplicationSetInput = z.infer<typeof UpdateReplicationSetInputSchema>

export const UpdateResponsePlanInputSchema = z.object({
  actions: z
    .intersection(
      ActionsListSchema,
      z
        .any()
        .meta({
          description: 'The actions that this response plan takes at the beginning of an incident.',
        }),
    )
    .exactOptional(),
  arn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the response plan.' }),
  ),
  chatChannel: z
    .intersection(
      ChatChannelSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Chatbot chat channel used for collaboration during an incident.</p> <p>Use the empty structure to remove the chat channel from the response plan.</p>',
        }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token ensuring that the operation is called only once with the specified details.',
        }),
    )
    .exactOptional(),
  displayName: z
    .intersection(
      ResponsePlanDisplayNameSchema,
      z
        .any()
        .meta({
          description:
            "The long format name of the response plan. The display name can't contain spaces.",
        }),
    )
    .exactOptional(),
  engagements: z
    .intersection(
      EngagementSetSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) for the contacts and escalation plans that the response plan engages during an incident.',
        }),
    )
    .exactOptional(),
  incidentTemplateDedupeString: z
    .intersection(
      DedupeStringSchema,
      z
        .any()
        .meta({
          description:
            'The string Incident Manager uses to prevent duplicate incidents from being created by the same incident in the same account.',
        }),
    )
    .exactOptional(),
  incidentTemplateImpact: z
    .intersection(
      ImpactSchema,
      z
        .any()
        .meta({
          description:
            '<p>Defines the impact to the customers. Providing an impact overwrites the impact provided by a response plan.</p> <p class="title"> <b>Possible impacts:</b> </p> <ul> <li> <p> <code>5</code> - Severe impact</p> </li> <li> <p> <code>4</code> - High impact</p> </li> <li> <p> <code>3</code> - Medium impact</p> </li> <li> <p> <code>2</code> - Low impact</p> </li> <li> <p> <code>1</code> - No impact</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  incidentTemplateNotificationTargets: z
    .intersection(
      NotificationTargetSetSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon SNS targets that are notified when updates are made to an incident.',
        }),
    )
    .exactOptional(),
  incidentTemplateSummary: z
    .intersection(
      IncidentSummarySchema,
      z
        .any()
        .meta({
          description:
            "A brief summary of the incident. This typically contains what has happened, what's currently happening, and next steps.",
        }),
    )
    .exactOptional(),
  incidentTemplateTags: z
    .intersection(
      TagMapUpdateSchema,
      z
        .any()
        .meta({
          description:
            'Tags to assign to the template. When the <code>StartIncident</code> API action is called, Incident Manager assigns the tags specified in the template to the incident. To call this action, you must also have permission to call the <code>TagResource</code> API action for the incident record resource.',
        }),
    )
    .exactOptional(),
  incidentTemplateTitle: z
    .intersection(
      IncidentTitleSchema,
      z
        .any()
        .meta({
          description: "The short format name of the incident. The title can't contain spaces.",
        }),
    )
    .exactOptional(),
  integrations: z
    .intersection(
      IntegrationsSchema,
      z
        .any()
        .meta({
          description: 'Information about third-party services integrated into the response plan.',
        }),
    )
    .exactOptional(),
})

export type UpdateResponsePlanInput = z.infer<typeof UpdateResponsePlanInputSchema>

export const UpdateTimelineEventInputSchema = z.object({
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that ensures that a client calls the operation only once with the specified details.',
        }),
    )
    .exactOptional(),
  eventData: z
    .intersection(
      EventDataSchema,
      z.any().meta({ description: 'A short description of the event.' }),
    )
    .exactOptional(),
  eventId: z.intersection(
    UUIDSchema,
    z
      .any()
      .meta({
        description:
          "The ID of the event to update. You can use <code>ListTimelineEvents</code> to find an event's ID.",
      }),
  ),
  eventReferences: z
    .intersection(
      EventReferenceListSchema,
      z
        .any()
        .meta({
          description:
            "<p>Updates all existing references in a <code>TimelineEvent</code>. A reference is an Amazon Web Services resource involved or associated with the incident. To specify a reference, enter its Amazon Resource Name (ARN). You can also specify a related item associated with that resource. For example, to specify an Amazon DynamoDB (DynamoDB) table as a resource, use its ARN. You can also specify an Amazon CloudWatch metric associated with the DynamoDB table as a related item.</p> <important> <p>This update action overrides all existing references. If you want to keep existing references, you must specify them in the call. If you don't, this action removes any existing references and enters only new references.</p> </important>",
        }),
    )
    .exactOptional(),
  eventTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time that the event occurred.' }),
    )
    .exactOptional(),
  eventType: z
    .intersection(
      TimelineEventTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of event. You can update events of type <code>Custom Event</code>.',
        }),
    )
    .exactOptional(),
  incidentRecordArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the incident that includes the timeline event.',
      }),
  ),
})

export type UpdateTimelineEventInput = z.infer<typeof UpdateTimelineEventInputSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postCreateReplicationSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    clientToken: z
      .string()
      .min(0)
      .max(128)
      .meta({
        description:
          'A token that ensures that the operation is called only once with the specified details.',
      })
      .exactOptional(),
    regions: z
      .record(z.string(), RegionMapInputValueSchema)
      .meta({
        description:
          'The Regions that Incident Manager replicates your data to. You can have up to three Regions in your replication set.',
      }),
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({ description: 'A list of tags to add to the replication set.' })
      .exactOptional(),
  }),
  response: CreateReplicationSetOutputSchema,
})

export const postCreateResponsePlanHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    actions: z
      .array(ActionSchema)
      .min(0)
      .max(1)
      .meta({
        description: 'The actions that the response plan starts at the beginning of an incident.',
      })
      .exactOptional(),
    chatChannel: z
      .object({
        chatbotSns: z
          .intersection(
            ChatbotSnsConfigurationSetSchema,
            z
              .any()
              .meta({
                description:
                  'The Amazon SNS targets that Chatbot uses to notify the chat channel of updates to an incident. You can also make updates to the incident through the chat channel by using the Amazon SNS topics. ',
              }),
          )
          .exactOptional(),
        empty: z
          .intersection(
            EmptyChatChannelSchema,
            z
              .any()
              .meta({
                description:
                  'Used to remove the chat channel from an incident record or response plan.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The Chatbot chat channel used for collaboration during an incident.' })
      .exactOptional(),
    clientToken: z
      .string()
      .min(0)
      .max(128)
      .meta({
        description:
          'A token ensuring that the operation is called only once with the specified details.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .min(0)
      .max(200)
      .meta({
        description: 'The long format of the response plan name. This field can contain spaces.',
      })
      .exactOptional(),
    engagements: z
      .array(SsmContactsArnSchema)
      .min(0)
      .max(5)
      .meta({
        description:
          'The Amazon Resource Name (ARN) for the contacts and escalation plans that the response plan engages during an incident.',
      })
      .exactOptional(),
    incidentTemplate: z
      .object({
        dedupeString: z
          .intersection(
            DedupeStringSchema,
            z
              .any()
              .meta({
                description:
                  'Used to stop Incident Manager from creating multiple incident records for the same incident. ',
              }),
          )
          .exactOptional(),
        impact: z
          .intersection(
            ImpactSchema,
            z
              .any()
              .meta({
                description: 'The impact of the incident on your customers and applications. ',
              }),
          )
          .exactOptional(),
        incidentTags: z
          .intersection(
            TagMapSchema,
            z
              .any()
              .meta({
                description:
                  'Tags to assign to the template. When the <code>StartIncident</code> API action is called, Incident Manager assigns the tags specified in the template to the incident.',
              }),
          )
          .exactOptional(),
        notificationTargets: z
          .intersection(
            NotificationTargetSetSchema,
            z
              .any()
              .meta({
                description:
                  'The Amazon SNS targets that are notified when updates are made to an incident.',
              }),
          )
          .exactOptional(),
        summary: z
          .intersection(
            IncidentSummarySchema,
            z
              .any()
              .meta({
                description:
                  "The summary of the incident. The summary is a brief synopsis of what occurred, what's currently happening, and context.",
              }),
          )
          .exactOptional(),
        title: z
          .intersection(
            IncidentTitleSchema,
            z.any().meta({ description: 'The title of the incident. ' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Basic details used in creating a response plan. The response plan is then used to create an incident record.',
      }),
    integrations: z
      .array(IntegrationSchema)
      .min(0)
      .max(1)
      .meta({
        description: 'Information about third-party services integrated into the response plan.',
      })
      .exactOptional(),
    name: z
      .string()
      .regex(/^[a-zA-Z0-9-_]*$/)
      .min(1)
      .max(200)
      .meta({ description: "The short format name of the response plan. Can't include spaces." }),
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({ description: 'A list of tags that you are adding to the response plan.' })
      .exactOptional(),
  }),
  response: CreateResponsePlanOutputSchema,
})

export const postCreateTimelineEventHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    clientToken: z
      .string()
      .min(0)
      .max(128)
      .meta({
        description:
          'A token that ensures that a client calls the action only once with the specified details.',
      })
      .exactOptional(),
    eventData: z
      .string()
      .min(0)
      .max(12000)
      .meta({ description: 'A short description of the event.' }),
    eventReferences: z
      .array(EventReferenceSchema)
      .min(0)
      .max(10)
      .meta({
        description:
          "Adds one or more references to the <code>TimelineEvent</code>. A reference is an Amazon Web Services resource involved or associated with the incident. To specify a reference, enter its Amazon Resource Name (ARN). You can also specify a related item associated with a resource. For example, to specify an Amazon DynamoDB (DynamoDB) table as a resource, use the table's ARN. You can also specify an Amazon CloudWatch metric associated with the DynamoDB table as a related item.",
      })
      .exactOptional(),
    eventTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time that the event occurred.' }),
    eventType: z
      .string()
      .min(0)
      .max(100)
      .meta({
        description:
          'The type of event. You can create timeline events of type <code>Custom Event</code>.',
      }),
    incidentRecordArn: z
      .string()
      .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
      .min(0)
      .max(1000)
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the incident record that the action adds the incident to.',
      }),
  }),
  response: CreateTimelineEventOutputSchema,
})

export const postDeleteIncidentRecordHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    arn: z
      .string()
      .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
      .min(0)
      .max(1000)
      .meta({
        description: 'The Amazon Resource Name (ARN) of the incident record you are deleting.',
      }),
  }),
  response: DeleteIncidentRecordOutputSchema,
})

export const postDeleteReplicationSetArnHandler = defineHandler({
  query: z.object({
    arn: z
      .string()
      .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
      .min(0)
      .max(1000),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteReplicationSetOutputSchema,
})

export const postDeleteResourcePolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    policyId: z
      .string()
      .min(0)
      .max(256)
      .meta({ description: "The ID of the resource policy you're deleting." }),
    resourceArn: z
      .string()
      .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
      .min(0)
      .max(1000)
      .meta({
        description:
          "The Amazon Resource Name (ARN) of the resource you're deleting the policy from.",
      }),
  }),
  response: DeleteResourcePolicyOutputSchema,
})

export const postDeleteResponsePlanHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    arn: z
      .string()
      .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
      .min(0)
      .max(1000)
      .meta({ description: 'The Amazon Resource Name (ARN) of the response plan.' }),
  }),
  response: DeleteResponsePlanOutputSchema,
})

export const postDeleteTimelineEventHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    eventId: z
      .string()
      .min(0)
      .max(50)
      .meta({
        description:
          "The ID of the event to update. You can use <code>ListTimelineEvents</code> to find an event's ID.",
      }),
    incidentRecordArn: z
      .string()
      .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
      .min(0)
      .max(1000)
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the incident that includes the timeline event.',
      }),
  }),
  response: DeleteTimelineEventOutputSchema,
})

export const getGetIncidentRecordArnHandler = defineHandler({
  query: z.object({
    arn: z
      .string()
      .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
      .min(0)
      .max(1000),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetIncidentRecordOutputSchema,
})

export const getGetReplicationSetArnHandler = defineHandler({
  query: z.object({
    arn: z
      .string()
      .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
      .min(0)
      .max(1000),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetReplicationSetOutputSchema,
})

export const postGetResourcePoliciesResourceArnHandler = defineHandler({
  query: z.object({
    resourceArn: z
      .string()
      .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
      .min(0)
      .max(1000),
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    maxResults: z
      .int()
      .min(1)
      .max(100)
      .meta({
        description: 'The maximum number of resource policies to display for each page of results.',
      })
      .exactOptional(),
    nextToken: z
      .string()
      .min(0)
      .max(2000)
      .meta({ description: 'The pagination token to continue to the next page of results.' })
      .exactOptional(),
  }),
  response: GetResourcePoliciesOutputSchema,
})

export const getGetResponsePlanArnHandler = defineHandler({
  query: z.object({
    arn: z
      .string()
      .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
      .min(0)
      .max(1000),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetResponsePlanOutputSchema,
})

export const getGetTimelineEventEventIdIncidentRecordArnHandler = defineHandler({
  query: z.object({
    eventId: z.string().min(0).max(50),
    incidentRecordArn: z
      .string()
      .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
      .min(0)
      .max(1000),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetTimelineEventOutputSchema,
})

export const postListIncidentRecordsHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    filters: z
      .array(FilterSchema)
      .min(0)
      .max(5)
      .meta({
        description:
          "<p>Filters the list of incident records you want to search through. You can filter on the following keys:</p> <ul> <li> <p> <code>creationTime</code> </p> </li> <li> <p> <code>impact</code> </p> </li> <li> <p> <code>status</code> </p> </li> <li> <p> <code>createdBy</code> </p> </li> </ul> <p>Note the following when when you use Filters:</p> <ul> <li> <p>If you don't specify a Filter, the response includes all incident records.</p> </li> <li> <p>If you specify more than one filter in a single request, the response returns incident records that match all filters.</p> </li> <li> <p>If you specify a filter with more than one value, the response returns incident records that match any of the values provided.</p> </li> </ul>",
      })
      .exactOptional(),
    maxResults: z
      .int()
      .min(1)
      .max(100)
      .meta({ description: 'The maximum number of results per page.' })
      .exactOptional(),
    nextToken: z
      .string()
      .min(0)
      .max(2000)
      .meta({ description: 'The pagination token to continue to the next page of results.' })
      .exactOptional(),
  }),
  response: ListIncidentRecordsOutputSchema,
})

export const postListRelatedItemsHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    incidentRecordArn: z
      .string()
      .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
      .min(0)
      .max(1000)
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the incident record containing the listed related items.',
      }),
    maxResults: z
      .int()
      .min(1)
      .max(100)
      .meta({ description: 'The maximum number of related items per page.' })
      .exactOptional(),
    nextToken: z
      .string()
      .min(0)
      .max(2000)
      .meta({ description: 'The pagination token to continue to the next page of results.' })
      .exactOptional(),
  }),
  response: ListRelatedItemsOutputSchema,
})

export const postListReplicationSetsHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    maxResults: z
      .int()
      .min(1)
      .max(100)
      .meta({ description: 'The maximum number of results per page. ' })
      .exactOptional(),
    nextToken: z
      .string()
      .min(0)
      .max(2000)
      .meta({ description: 'The pagination token to continue to the next page of results.' })
      .exactOptional(),
  }),
  response: ListReplicationSetsOutputSchema,
})

export const postListResponsePlansHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    maxResults: z
      .int()
      .min(1)
      .max(100)
      .meta({ description: 'The maximum number of response plans per page.' })
      .exactOptional(),
    nextToken: z
      .string()
      .min(0)
      .max(2000)
      .meta({ description: 'The pagination token to continue to the next page of results.' })
      .exactOptional(),
  }),
  response: ListResponsePlansOutputSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: z.object({ resourceArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListTagsForResourceResponseSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: z.object({ resourceArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({ description: 'A list of tags to add to the response plan.' }),
  }),
  response: TagResourceResponseSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: z.object({ resourceArn: z.string() }),
  query: z.object({
    tagKeys: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(TagKeySchema).min(1).max(50),
    ),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: UntagResourceResponseSchema,
})

export const postListTimelineEventsHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    filters: z
      .array(FilterSchema)
      .min(0)
      .max(5)
      .meta({
        description:
          "<p>Filters the timeline events based on the provided conditional values. You can filter timeline events with the following keys:</p> <ul> <li> <p> <code>eventTime</code> </p> </li> <li> <p> <code>eventType</code> </p> </li> </ul> <p>Note the following when deciding how to use Filters:</p> <ul> <li> <p>If you don't specify a Filter, the response includes all timeline events.</p> </li> <li> <p>If you specify more than one filter in a single request, the response returns timeline events that match all filters.</p> </li> <li> <p>If you specify a filter with more than one value, the response returns timeline events that match any of the values provided.</p> </li> </ul>",
      })
      .exactOptional(),
    incidentRecordArn: z
      .string()
      .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
      .min(0)
      .max(1000)
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the incident that includes the timeline event.',
      }),
    maxResults: z
      .int()
      .min(1)
      .max(100)
      .meta({ description: 'The maximum number of results per page.' })
      .exactOptional(),
    nextToken: z
      .string()
      .min(0)
      .max(2000)
      .meta({ description: 'The pagination token to continue to the next page of results.' })
      .exactOptional(),
    sortBy: z
      .literal('EVENT_TIME')
      .meta({ description: 'Sort timeline events by the specified key value pair.' })
      .exactOptional(),
    sortOrder: z
      .enum(['ASCENDING', 'DESCENDING'])
      .meta({
        description:
          'Sorts the order of timeline events by the value specified in the <code>sortBy</code> field.',
      })
      .exactOptional(),
  }),
  response: ListTimelineEventsOutputSchema,
})

export const postPutResourcePolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    policy: z.string().min(0).max(4000).meta({ description: 'Details of the resource policy.' }),
    resourceArn: z
      .string()
      .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
      .min(0)
      .max(1000)
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the response plan to add the resource policy to.',
      }),
  }),
  response: PutResourcePolicyOutputSchema,
})

export const postStartIncidentHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    clientToken: z
      .string()
      .min(0)
      .max(128)
      .meta({
        description:
          'A token ensuring that the operation is called only once with the specified details.',
      })
      .exactOptional(),
    impact: z
      .int()
      .min(1)
      .max(5)
      .meta({
        description:
          '<p>Defines the impact to the customers. Providing an impact overwrites the impact provided by a response plan.</p> <p class="title"> <b>Possible impacts:</b> </p> <ul> <li> <p> <code>1</code> - Critical impact, this typically relates to full application failure that impacts many to all customers. </p> </li> <li> <p> <code>2</code> - High impact, partial application failure with impact to many customers.</p> </li> <li> <p> <code>3</code> - Medium impact, the application is providing reduced service to customers.</p> </li> <li> <p> <code>4</code> - Low impact, customer might aren\'t impacted by the problem yet.</p> </li> <li> <p> <code>5</code> - No impact, customers aren\'t currently impacted but urgent action is needed to avoid impact.</p> </li> </ul>',
      })
      .exactOptional(),
    relatedItems: z
      .array(RelatedItemSchema)
      .min(0)
      .max(100)
      .meta({
        description:
          'Add related items to the incident for other responders to use. Related items are Amazon Web Services resources, external links, or files uploaded to an Amazon S3 bucket. ',
      })
      .exactOptional(),
    responsePlanArn: z
      .string()
      .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
      .min(0)
      .max(1000)
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the response plan that pre-defines summary, chat channels, Amazon SNS topics, runbooks, title, and impact of the incident. ',
      }),
    title: z
      .string()
      .min(0)
      .max(200)
      .meta({
        description:
          'Provide a title for the incident. Providing a title overwrites the title provided by the response plan. ',
      })
      .exactOptional(),
    triggerDetails: z
      .object({
        rawData: z
          .intersection(
            RawDataSchema,
            z
              .any()
              .meta({
                description:
                  'Raw data passed from either Amazon EventBridge, Amazon CloudWatch, or Incident Manager when an incident is created.',
              }),
          )
          .exactOptional(),
        source: z
          .intersection(
            IncidentSourceSchema,
            z
              .any()
              .meta({
                description:
                  'Identifies the service that sourced the event. All events sourced from within Amazon Web Services begin with "<code>aws.</code>" Customer-generated events can have any value here, as long as it doesn\'t begin with "<code>aws.</code>" We recommend the use of Java package-name style reverse domain-name strings. ',
              }),
          )
          .exactOptional(),
        timestamp: z
          .intersection(
            TimestampSchema,
            z.any().meta({ description: 'The time that the incident was detected.' }),
          )
          .exactOptional(),
        triggerArn: z
          .intersection(
            ArnSchema,
            z
              .any()
              .meta({
                description:
                  'The Amazon Resource Name (ARN) of the source that detected the incident.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description: 'Details about what caused the incident to be created in Incident Manager.',
      })
      .exactOptional(),
  }),
  response: StartIncidentOutputSchema,
})

export const postUpdateDeletionProtectionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    arn: z
      .string()
      .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
      .min(0)
      .max(1000)
      .meta({ description: 'The Amazon Resource Name (ARN) of the replication set to update.' }),
    clientToken: z
      .string()
      .min(0)
      .max(128)
      .meta({
        description:
          'A token that ensures that the operation is called only once with the specified details.',
      })
      .exactOptional(),
    deletionProtected: z
      .boolean()
      .meta({
        description: 'Specifies if deletion protection is turned on or off in your account. ',
      }),
  }),
  response: UpdateDeletionProtectionOutputSchema,
})

export const postUpdateIncidentRecordHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    arn: z
      .string()
      .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
      .min(0)
      .max(1000)
      .meta({
        description: 'The Amazon Resource Name (ARN) of the incident record you are updating.',
      }),
    chatChannel: z
      .object({
        chatbotSns: z
          .intersection(
            ChatbotSnsConfigurationSetSchema,
            z
              .any()
              .meta({
                description:
                  'The Amazon SNS targets that Chatbot uses to notify the chat channel of updates to an incident. You can also make updates to the incident through the chat channel by using the Amazon SNS topics. ',
              }),
          )
          .exactOptional(),
        empty: z
          .intersection(
            EmptyChatChannelSchema,
            z
              .any()
              .meta({
                description:
                  'Used to remove the chat channel from an incident record or response plan.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The Chatbot chat channel used for collaboration during an incident.' })
      .exactOptional(),
    clientToken: z
      .string()
      .min(0)
      .max(128)
      .meta({
        description:
          'A token that ensures that a client calls the operation only once with the specified details.',
      })
      .exactOptional(),
    impact: z
      .int()
      .min(1)
      .max(5)
      .meta({
        description:
          '<p>Defines the impact of the incident to customers and applications. If you provide an impact for an incident, it overwrites the impact provided by the response plan.</p> <p class="title"> <b>Possible impacts:</b> </p> <ul> <li> <p> <code>1</code> - Critical impact, full application failure that impacts many to all customers. </p> </li> <li> <p> <code>2</code> - High impact, partial application failure with impact to many customers.</p> </li> <li> <p> <code>3</code> - Medium impact, the application is providing reduced service to customers.</p> </li> <li> <p> <code>4</code> - Low impact, customer aren\'t impacted by the problem yet.</p> </li> <li> <p> <code>5</code> - No impact, customers aren\'t currently impacted but urgent action is needed to avoid impact.</p> </li> </ul>',
      })
      .exactOptional(),
    notificationTargets: z
      .array(NotificationTargetItemSchema)
      .min(0)
      .max(10)
      .meta({
        description:
          '<p>The Amazon SNS targets that Incident Manager notifies when a client updates an incident.</p> <p>Using multiple SNS topics creates redundancy in the event that a Region is down during the incident.</p>',
      })
      .exactOptional(),
    status: z
      .enum(['OPEN', 'RESOLVED'])
      .meta({
        description:
          'The status of the incident. Possible statuses are <code>Open</code> or <code>Resolved</code>.',
      })
      .exactOptional(),
    summary: z
      .string()
      .min(0)
      .max(8000)
      .meta({ description: 'A longer description of what occurred during the incident.' })
      .exactOptional(),
    title: z
      .string()
      .min(0)
      .max(200)
      .meta({ description: 'A brief description of the incident.' })
      .exactOptional(),
  }),
  response: UpdateIncidentRecordOutputSchema,
})

export const postUpdateRelatedItemsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    clientToken: z
      .string()
      .min(0)
      .max(128)
      .meta({
        description:
          'A token that ensures that a client calls the operation only once with the specified details.',
      })
      .exactOptional(),
    incidentRecordArn: z
      .string()
      .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
      .min(0)
      .max(1000)
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the incident record that contains the related items that you update.',
      }),
    relatedItemsUpdate: z
      .object({
        itemToAdd: z
          .intersection(
            RelatedItemSchema,
            z.any().meta({ description: "Details about the related item you're adding." }),
          )
          .exactOptional(),
        itemToRemove: z
          .intersection(
            ItemIdentifierSchema,
            z.any().meta({ description: "Details about the related item you're deleting." }),
          )
          .exactOptional(),
      })
      .meta({ description: "Details about the related item you're adding." }),
  }),
  response: UpdateRelatedItemsOutputSchema,
})

export const postUpdateReplicationSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    actions: z
      .array(UpdateReplicationSetActionSchema)
      .length(1)
      .meta({ description: 'An action to add or delete a Region.' }),
    arn: z
      .string()
      .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
      .min(0)
      .max(1000)
      .meta({
        description: "The Amazon Resource Name (ARN) of the replication set you're updating.",
      }),
    clientToken: z
      .string()
      .min(0)
      .max(128)
      .meta({
        description:
          'A token that ensures that the operation is called only once with the specified details.',
      })
      .exactOptional(),
  }),
  response: UpdateReplicationSetOutputSchema,
})

export const postUpdateResponsePlanHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    actions: z
      .array(ActionSchema)
      .min(0)
      .max(1)
      .meta({
        description: 'The actions that this response plan takes at the beginning of an incident.',
      })
      .exactOptional(),
    arn: z
      .string()
      .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
      .min(0)
      .max(1000)
      .meta({ description: 'The Amazon Resource Name (ARN) of the response plan.' }),
    chatChannel: z
      .object({
        chatbotSns: z
          .intersection(
            ChatbotSnsConfigurationSetSchema,
            z
              .any()
              .meta({
                description:
                  'The Amazon SNS targets that Chatbot uses to notify the chat channel of updates to an incident. You can also make updates to the incident through the chat channel by using the Amazon SNS topics. ',
              }),
          )
          .exactOptional(),
        empty: z
          .intersection(
            EmptyChatChannelSchema,
            z
              .any()
              .meta({
                description:
                  'Used to remove the chat channel from an incident record or response plan.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The Chatbot chat channel used for collaboration during an incident.' })
      .exactOptional(),
    clientToken: z
      .string()
      .min(0)
      .max(128)
      .meta({
        description:
          'A token ensuring that the operation is called only once with the specified details.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .min(0)
      .max(200)
      .meta({
        description:
          "The long format name of the response plan. The display name can't contain spaces.",
      })
      .exactOptional(),
    engagements: z
      .array(SsmContactsArnSchema)
      .min(0)
      .max(5)
      .meta({
        description:
          'The Amazon Resource Name (ARN) for the contacts and escalation plans that the response plan engages during an incident.',
      })
      .exactOptional(),
    incidentTemplateDedupeString: z
      .string()
      .min(0)
      .max(1000)
      .meta({
        description:
          'The string Incident Manager uses to prevent duplicate incidents from being created by the same incident in the same account.',
      })
      .exactOptional(),
    incidentTemplateImpact: z
      .int()
      .min(1)
      .max(5)
      .meta({
        description:
          '<p>Defines the impact to the customers. Providing an impact overwrites the impact provided by a response plan.</p> <p class="title"> <b>Possible impacts:</b> </p> <ul> <li> <p> <code>5</code> - Severe impact</p> </li> <li> <p> <code>4</code> - High impact</p> </li> <li> <p> <code>3</code> - Medium impact</p> </li> <li> <p> <code>2</code> - Low impact</p> </li> <li> <p> <code>1</code> - No impact</p> </li> </ul>',
      })
      .exactOptional(),
    incidentTemplateNotificationTargets: z
      .array(NotificationTargetItemSchema)
      .min(0)
      .max(10)
      .meta({
        description:
          'The Amazon SNS targets that are notified when updates are made to an incident.',
      })
      .exactOptional(),
    incidentTemplateSummary: z
      .string()
      .min(0)
      .max(8000)
      .meta({
        description:
          "A brief summary of the incident. This typically contains what has happened, what's currently happening, and next steps.",
      })
      .exactOptional(),
    incidentTemplateTags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'Tags to assign to the template. When the <code>StartIncident</code> API action is called, Incident Manager assigns the tags specified in the template to the incident. To call this action, you must also have permission to call the <code>TagResource</code> API action for the incident record resource.',
      })
      .exactOptional(),
    incidentTemplateTitle: z
      .string()
      .min(0)
      .max(200)
      .meta({
        description: "The short format name of the incident. The title can't contain spaces.",
      })
      .exactOptional(),
    integrations: z
      .array(IntegrationSchema)
      .min(0)
      .max(1)
      .meta({
        description: 'Information about third-party services integrated into the response plan.',
      })
      .exactOptional(),
  }),
  response: UpdateResponsePlanOutputSchema,
})

export const postUpdateTimelineEventHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    clientToken: z
      .string()
      .min(0)
      .max(128)
      .meta({
        description:
          'A token that ensures that a client calls the operation only once with the specified details.',
      })
      .exactOptional(),
    eventData: z
      .string()
      .min(0)
      .max(12000)
      .meta({ description: 'A short description of the event.' })
      .exactOptional(),
    eventId: z
      .string()
      .min(0)
      .max(50)
      .meta({
        description:
          "The ID of the event to update. You can use <code>ListTimelineEvents</code> to find an event's ID.",
      }),
    eventReferences: z
      .array(EventReferenceSchema)
      .min(0)
      .max(10)
      .meta({
        description:
          "<p>Updates all existing references in a <code>TimelineEvent</code>. A reference is an Amazon Web Services resource involved or associated with the incident. To specify a reference, enter its Amazon Resource Name (ARN). You can also specify a related item associated with that resource. For example, to specify an Amazon DynamoDB (DynamoDB) table as a resource, use its ARN. You can also specify an Amazon CloudWatch metric associated with the DynamoDB table as a related item.</p> <important> <p>This update action overrides all existing references. If you want to keep existing references, you must specify them in the call. If you don't, this action removes any existing references and enters only new references.</p> </important>",
      })
      .exactOptional(),
    eventTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time that the event occurred.' })
      .exactOptional(),
    eventType: z
      .string()
      .min(0)
      .max(100)
      .meta({
        description: 'The type of event. You can update events of type <code>Custom Event</code>.',
      })
      .exactOptional(),
    incidentRecordArn: z
      .string()
      .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
      .min(0)
      .max(1000)
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the incident that includes the timeline event.',
      }),
  }),
  response: UpdateTimelineEventOutputSchema,
})
