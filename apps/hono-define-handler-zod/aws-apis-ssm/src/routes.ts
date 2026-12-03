import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AddTagsToResourceResultSchema = z.object({})

export type AddTagsToResourceResult = z.infer<typeof AddTagsToResourceResultSchema>

export const ResourceTypeForTaggingSchema = z.enum([
  'Document',
  'ManagedInstance',
  'MaintenanceWindow',
  'Parameter',
  'PatchBaseline',
  'OpsItem',
  'OpsMetadata',
  'Automation',
  'Association',
])

export type ResourceTypeForTagging = z.infer<typeof ResourceTypeForTaggingSchema>

export const ResourceIdSchema = z.string()

export type ResourceId = z.infer<typeof ResourceIdSchema>

export const TagKeySchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(0)
  .max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(TagKeySchema, z.any().meta({ description: 'The name of the tag.' })),
    Value: z.intersection(TagValueSchema, z.any().meta({ description: 'The value of the tag.' })),
  })
  .meta({
    description:
      'Metadata that you assign to your Amazon Web Services resources. Tags enable you to categorize your resources in different ways, for example, by purpose, owner, or environment. In Amazon Web Services Systems Manager, you can apply tags to Systems Manager documents (SSM documents), managed nodes, maintenance windows, parameters, patch baselines, OpsItems, and OpsMetadata.',
  })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema).max(1000)

export type TagList = z.infer<typeof TagListSchema>

export const AddTagsToResourceRequestSchema = z.object({
  ResourceType: z.intersection(
    ResourceTypeForTaggingSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies the type of resource you are tagging.</p> <note> <p>The <code>ManagedInstance</code> type for this API operation is for on-premises managed nodes. You must specify the name of the managed node in the following format: <code>mi-<i>ID_number</i> </code>. For example, <code>mi-1a2b3c4d5e6f</code>.</p> </note>',
      }),
  ),
  ResourceId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          "<p>The resource ID you want to tag.</p> <p>Use the ID of the resource. Here are some examples:</p> <p> <code>MaintenanceWindow</code>: <code>mw-012345abcde</code> </p> <p> <code>PatchBaseline</code>: <code>pb-012345abcde</code> </p> <p> <code>Automation</code>: <code>example-c160-4567-8519-012345abcde</code> </p> <p> <code>OpsMetadata</code> object: <code>ResourceID</code> for tagging is created from the Amazon Resource Name (ARN) for the object. Specifically, <code>ResourceID</code> is created from the strings that come after the word <code>opsmetadata</code> in the ARN. For example, an OpsMetadata object with an ARN of <code>arn:aws:ssm:us-east-2:1234567890:opsmetadata/aws/ssm/MyGroup/appmanager</code> has a <code>ResourceID</code> of either <code>aws/ssm/MyGroup/appmanager</code> or <code>/aws/ssm/MyGroup/appmanager</code>.</p> <p>For the <code>Document</code> and <code>Parameter</code> values, use the name of the resource. If you're tagging a shared document, you must use the full ARN of the document.</p> <p> <code>ManagedInstance</code>: <code>mi-012345abcde</code> </p> <note> <p>The <code>ManagedInstance</code> type for this API operation is only for on-premises managed nodes. You must specify the name of the managed node in the following format: <code>mi-<i>ID_number</i> </code>. For example, <code>mi-1a2b3c4d5e6f</code>.</p> </note>",
      }),
  ),
  Tags: z.intersection(
    TagListSchema,
    z
      .any()
      .meta({
        description:
          "<p>One or more tags. The value parameter is required.</p> <important> <p>Don't enter personally identifiable information in this field.</p> </important>",
      }),
  ),
})

export type AddTagsToResourceRequest = z.infer<typeof AddTagsToResourceRequestSchema>

export const InvalidResourceTypeSchema = z.any()

export type InvalidResourceType = z.infer<typeof InvalidResourceTypeSchema>

export const InvalidResourceIdSchema = z.any()

export type InvalidResourceId = z.infer<typeof InvalidResourceIdSchema>

export const InternalServerErrorSchema = z.any()

export type InternalServerError = z.infer<typeof InternalServerErrorSchema>

export const TooManyTagsErrorSchema = z.any()

export type TooManyTagsError = z.infer<typeof TooManyTagsErrorSchema>

export const TooManyUpdatesSchema = z.any()

export type TooManyUpdates = z.infer<typeof TooManyUpdatesSchema>

export const OpsItemRelatedItemAssociationIdSchema = z.string()

export type OpsItemRelatedItemAssociationId = z.infer<typeof OpsItemRelatedItemAssociationIdSchema>

export const AssociateOpsItemRelatedItemResponseSchema = z.object({
  AssociationId: z
    .intersection(
      OpsItemRelatedItemAssociationIdSchema,
      z.any().meta({ description: 'The association ID.' }),
    )
    .exactOptional(),
})

export type AssociateOpsItemRelatedItemResponse = z.infer<
  typeof AssociateOpsItemRelatedItemResponseSchema
>

export const OpsItemIdSchema = z.string().regex(/^(oi)-[0-9a-f]{12}$/)

export type OpsItemId = z.infer<typeof OpsItemIdSchema>

export const OpsItemRelatedItemAssociationTypeSchema = z.string()

export type OpsItemRelatedItemAssociationType = z.infer<
  typeof OpsItemRelatedItemAssociationTypeSchema
>

export const OpsItemRelatedItemAssociationResourceTypeSchema = z.string()

export type OpsItemRelatedItemAssociationResourceType = z.infer<
  typeof OpsItemRelatedItemAssociationResourceTypeSchema
>

export const OpsItemRelatedItemAssociationResourceUriSchema = z.string()

export type OpsItemRelatedItemAssociationResourceUri = z.infer<
  typeof OpsItemRelatedItemAssociationResourceUriSchema
>

export const AssociateOpsItemRelatedItemRequestSchema = z.object({
  OpsItemId: z.intersection(
    OpsItemIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the OpsItem to which you want to associate a resource as a related item.',
      }),
  ),
  AssociationType: z.intersection(
    OpsItemRelatedItemAssociationTypeSchema,
    z
      .any()
      .meta({
        description:
          'The type of association that you want to create between an OpsItem and a resource. OpsCenter supports <code>IsParentOf</code> and <code>RelatesTo</code> association types.',
      }),
  ),
  ResourceType: z.intersection(
    OpsItemRelatedItemAssociationResourceTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The type of resource that you want to associate with an OpsItem. OpsCenter supports the following types:</p> <p> <code>AWS::SSMIncidents::IncidentRecord</code>: an Incident Manager incident. </p> <p> <code>AWS::SSM::Document</code>: a Systems Manager (SSM) document.</p>',
      }),
  ),
  ResourceUri: z.intersection(
    OpsItemRelatedItemAssociationResourceUriSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the Amazon Web Services resource that you want to associate with the OpsItem.',
      }),
  ),
})

export type AssociateOpsItemRelatedItemRequest = z.infer<
  typeof AssociateOpsItemRelatedItemRequestSchema
>

export const OpsItemNotFoundExceptionSchema = z.any()

export type OpsItemNotFoundException = z.infer<typeof OpsItemNotFoundExceptionSchema>

export const OpsItemLimitExceededExceptionSchema = z.any()

export type OpsItemLimitExceededException = z.infer<typeof OpsItemLimitExceededExceptionSchema>

export const OpsItemInvalidParameterExceptionSchema = z.any()

export type OpsItemInvalidParameterException = z.infer<
  typeof OpsItemInvalidParameterExceptionSchema
>

export const OpsItemRelatedItemAlreadyExistsExceptionSchema = z.any()

export type OpsItemRelatedItemAlreadyExistsException = z.infer<
  typeof OpsItemRelatedItemAlreadyExistsExceptionSchema
>

export const CancelCommandResultSchema = z
  .object({})
  .meta({
    description:
      'Whether or not the command was successfully canceled. There is no guarantee that a request can be canceled.',
  })

export type CancelCommandResult = z.infer<typeof CancelCommandResultSchema>

export const CommandIdSchema = z.string().length(36)

export type CommandId = z.infer<typeof CommandIdSchema>

export const InstanceIdSchema = z.string().regex(/(^i-(\w{8}|\w{17})$)|(^mi-\w{17}$)/)

export type InstanceId = z.infer<typeof InstanceIdSchema>

export const InstanceIdListSchema = z.array(InstanceIdSchema).min(0).max(50)

export type InstanceIdList = z.infer<typeof InstanceIdListSchema>

export const CancelCommandRequestSchema = z
  .object({
    CommandId: z.intersection(
      CommandIdSchema,
      z.any().meta({ description: 'The ID of the command you want to cancel.' }),
    ),
    InstanceIds: z
      .intersection(
        InstanceIdListSchema,
        z
          .any()
          .meta({
            description:
              '(Optional) A list of managed node IDs on which you want to cancel the command. If not provided, the command is canceled on every node on which it was requested.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type CancelCommandRequest = z.infer<typeof CancelCommandRequestSchema>

export const InvalidCommandIdSchema = z.any()

export type InvalidCommandId = z.infer<typeof InvalidCommandIdSchema>

export const InvalidInstanceIdSchema = z.any()

export type InvalidInstanceId = z.infer<typeof InvalidInstanceIdSchema>

export const DuplicateInstanceIdSchema = z.any()

export type DuplicateInstanceId = z.infer<typeof DuplicateInstanceIdSchema>

export const MaintenanceWindowExecutionIdSchema = z
  .string()
  .regex(/^[0-9a-fA-F]{8}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{12}$/)
  .length(36)

export type MaintenanceWindowExecutionId = z.infer<typeof MaintenanceWindowExecutionIdSchema>

export const CancelMaintenanceWindowExecutionResultSchema = z.object({
  WindowExecutionId: z
    .intersection(
      MaintenanceWindowExecutionIdSchema,
      z
        .any()
        .meta({ description: 'The ID of the maintenance window execution that has been stopped.' }),
    )
    .exactOptional(),
})

export type CancelMaintenanceWindowExecutionResult = z.infer<
  typeof CancelMaintenanceWindowExecutionResultSchema
>

export const CancelMaintenanceWindowExecutionRequestSchema = z.object({
  WindowExecutionId: z.intersection(
    MaintenanceWindowExecutionIdSchema,
    z.any().meta({ description: 'The ID of the maintenance window execution to stop.' }),
  ),
})

export type CancelMaintenanceWindowExecutionRequest = z.infer<
  typeof CancelMaintenanceWindowExecutionRequestSchema
>

export const DoesNotExistExceptionSchema = z.any()

export type DoesNotExistException = z.infer<typeof DoesNotExistExceptionSchema>

export const ActivationIdSchema = z
  .string()
  .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)

export type ActivationId = z.infer<typeof ActivationIdSchema>

export const ActivationCodeSchema = z.string().min(20).max(250)

export type ActivationCode = z.infer<typeof ActivationCodeSchema>

export const CreateActivationResultSchema = z.object({
  ActivationId: z
    .intersection(
      ActivationIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID number generated by the system when it processed the activation. The activation ID functions like a user name.',
        }),
    )
    .exactOptional(),
  ActivationCode: z
    .intersection(
      ActivationCodeSchema,
      z
        .any()
        .meta({
          description:
            'The code the system generates when it processes the activation. The activation code functions like a password to validate the activation ID. ',
        }),
    )
    .exactOptional(),
})

export type CreateActivationResult = z.infer<typeof CreateActivationResultSchema>

export const ActivationDescriptionSchema = z.string().min(0).max(256)

export type ActivationDescription = z.infer<typeof ActivationDescriptionSchema>

export const DefaultInstanceNameSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(0)
  .max(256)

export type DefaultInstanceName = z.infer<typeof DefaultInstanceNameSchema>

export const IamRoleSchema = z.string().max(64)

export type IamRole = z.infer<typeof IamRoleSchema>

export const RegistrationLimitSchema = z.int().min(1).max(1000)

export type RegistrationLimit = z.infer<typeof RegistrationLimitSchema>

export const ExpirationDateSchema = z.iso.datetime({ offset: true })

export type ExpirationDate = z.infer<typeof ExpirationDateSchema>

export const RegistrationMetadataKeySchema = z
  .string()
  .regex(/^(?!\s*$).+/)
  .min(1)
  .max(128)

export type RegistrationMetadataKey = z.infer<typeof RegistrationMetadataKeySchema>

export const RegistrationMetadataValueSchema = z
  .string()
  .regex(/^(?!\s*$).+/)
  .min(1)
  .max(2048)

export type RegistrationMetadataValue = z.infer<typeof RegistrationMetadataValueSchema>

export const RegistrationMetadataItemSchema = z
  .object({
    Key: z.intersection(
      RegistrationMetadataKeySchema,
      z.any().meta({ description: 'Reserved for internal use.' }),
    ),
    Value: z.intersection(
      RegistrationMetadataValueSchema,
      z.any().meta({ description: 'Reserved for internal use.' }),
    ),
  })
  .meta({ description: 'Reserved for internal use.' })

export type RegistrationMetadataItem = z.infer<typeof RegistrationMetadataItemSchema>

export const RegistrationMetadataListSchema = z.array(RegistrationMetadataItemSchema)

export type RegistrationMetadataList = z.infer<typeof RegistrationMetadataListSchema>

export const CreateActivationRequestSchema = z.object({
  Description: z
    .intersection(
      ActivationDescriptionSchema,
      z
        .any()
        .meta({
          description:
            "<p>A user-defined description of the resource that you want to register with Systems Manager. </p> <important> <p>Don't enter personally identifiable information in this field.</p> </important>",
        }),
    )
    .exactOptional(),
  DefaultInstanceName: z
    .intersection(
      DefaultInstanceNameSchema,
      z
        .any()
        .meta({
          description:
            "<p>The name of the registered, managed node as it will appear in the Amazon Web Services Systems Manager console or when you use the Amazon Web Services command line tools to list Systems Manager resources.</p> <important> <p>Don't enter personally identifiable information in this field.</p> </important>",
        }),
    )
    .exactOptional(),
  IamRole: z.intersection(
    IamRoleSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the Identity and Access Management (IAM) role that you want to assign to the managed node. This IAM role must provide AssumeRole permissions for the Amazon Web Services Systems Manager service principal <code>ssm.amazonaws.com</code>. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-service-role.html">Create an IAM service role for a hybrid environment</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> <note> <p>You can\'t specify an IAM service-linked role for this parameter. You must create a unique role.</p> </note>',
      }),
  ),
  RegistrationLimit: z
    .intersection(
      RegistrationLimitSchema,
      z
        .any()
        .meta({
          description:
            'Specify the maximum number of managed nodes you want to register. The default value is <code>1</code>.',
        }),
    )
    .exactOptional(),
  ExpirationDate: z
    .intersection(
      ExpirationDateSchema,
      z
        .any()
        .meta({
          description:
            'The date by which this activation request should expire, in timestamp format, such as "2021-07-07T00:00:00". You can specify a date up to 30 days in advance. If you don\'t provide an expiration date, the activation code expires in 24 hours.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            '<p>Optional metadata that you assign to a resource. Tags enable you to categorize a resource in different ways, such as by purpose, owner, or environment. For example, you might want to tag an activation to identify which servers or virtual machines (VMs) in your on-premises environment you intend to activate. In this case, you could specify the following key-value pairs:</p> <ul> <li> <p> <code>Key=OS,Value=Windows</code> </p> </li> <li> <p> <code>Key=Environment,Value=Production</code> </p> </li> </ul> <important> <p>When you install SSM Agent on your on-premises servers and VMs, you specify an activation ID and code. When you specify the activation ID and code, tags assigned to the activation are automatically applied to the on-premises servers or VMs.</p> </important> <p>You can\'t add tags to or delete tags from an existing activation. You can tag your on-premises servers, edge devices, and VMs after they connect to Systems Manager for the first time and are assigned a managed node ID. This means they are listed in the Amazon Web Services Systems Manager console with an ID that is prefixed with "mi-". For information about how to add tags to your managed nodes, see <a>AddTagsToResource</a>. For information about how to remove tags from your managed nodes, see <a>RemoveTagsFromResource</a>.</p>',
        }),
    )
    .exactOptional(),
  RegistrationMetadata: z
    .intersection(
      RegistrationMetadataListSchema,
      z.any().meta({ description: 'Reserved for internal use.' }),
    )
    .exactOptional(),
})

export type CreateActivationRequest = z.infer<typeof CreateActivationRequestSchema>

export const InvalidParametersSchema = z.any()

export type InvalidParameters = z.infer<typeof InvalidParametersSchema>

export const DocumentARNSchema = z.string().regex(/^[a-zA-Z0-9_\-.:\/]{3,128}$/)

export type DocumentARN = z.infer<typeof DocumentARNSchema>

export const AssociationVersionSchema = z.string().regex(/([$]LATEST)|([1-9][0-9]*)/)

export type AssociationVersion = z.infer<typeof AssociationVersionSchema>

export const DateTimeSchema = z.iso.datetime({ offset: true })

export type DateTime = z.infer<typeof DateTimeSchema>

export const AssociationStatusNameSchema = z.enum(['Pending', 'Success', 'Failed'])

export type AssociationStatusName = z.infer<typeof AssociationStatusNameSchema>

export const StatusMessageSchema = z.string().min(1).max(1024)

export type StatusMessage = z.infer<typeof StatusMessageSchema>

export const StatusAdditionalInfoSchema = z.string().max(1024)

export type StatusAdditionalInfo = z.infer<typeof StatusAdditionalInfoSchema>

export const AssociationStatusSchema = z
  .object({
    Date: z.intersection(
      DateTimeSchema,
      z.any().meta({ description: 'The date when the status changed.' }),
    ),
    Name: z.intersection(AssociationStatusNameSchema, z.any().meta({ description: 'The status.' })),
    Message: z.intersection(
      StatusMessageSchema,
      z.any().meta({ description: 'The reason for the status.' }),
    ),
    AdditionalInfo: z
      .intersection(
        StatusAdditionalInfoSchema,
        z.any().meta({ description: 'A user-defined string.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an association status.' })

export type AssociationStatus = z.infer<typeof AssociationStatusSchema>

export const StatusNameSchema = z.string()

export type StatusName = z.infer<typeof StatusNameSchema>

export const InstanceCountSchema = z.int()

export type InstanceCount = z.infer<typeof InstanceCountSchema>

export const AssociationStatusAggregatedCountSchema = z.record(z.string(), InstanceCountSchema)

export type AssociationStatusAggregatedCount = z.infer<
  typeof AssociationStatusAggregatedCountSchema
>

export const AssociationOverviewSchema = z
  .object({
    Status: z
      .intersection(
        StatusNameSchema,
        z
          .any()
          .meta({
            description:
              'The status of the association. Status can be: Pending, Success, or Failed.',
          }),
      )
      .exactOptional(),
    DetailedStatus: z
      .intersection(
        StatusNameSchema,
        z.any().meta({ description: 'A detailed status of the association.' }),
      )
      .exactOptional(),
    AssociationStatusAggregatedCount: z
      .intersection(
        AssociationStatusAggregatedCountSchema,
        z
          .any()
          .meta({
            description:
              'Returns the number of targets for the association status. For example, if you created an association with two managed nodes, and one of them was successful, this would return the count of managed nodes by status.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the association.' })

export type AssociationOverview = z.infer<typeof AssociationOverviewSchema>

export const DocumentVersionSchema = z.string().regex(/([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)/)

export type DocumentVersion = z.infer<typeof DocumentVersionSchema>

export const AutomationTargetParameterNameSchema = z.string().min(1).max(50)

export type AutomationTargetParameterName = z.infer<typeof AutomationTargetParameterNameSchema>

export const ParameterValueSchema = z.string()

export type ParameterValue = z.infer<typeof ParameterValueSchema>

export const ParameterValueListSchema = z.array(ParameterValueSchema)

export type ParameterValueList = z.infer<typeof ParameterValueListSchema>

export const ParametersSchema = z.record(z.string(), ParameterValueListSchema)

export type Parameters = z.infer<typeof ParametersSchema>

export const AssociationIdSchema = z
  .string()
  .regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)

export type AssociationId = z.infer<typeof AssociationIdSchema>

export const TargetKeySchema = z
  .string()
  .regex(/^[\p{L}\p{Z}\p{N}_.:\/=\-@]*$|resource-groups:ResourceTypeFilters|resource-groups:Name/u)
  .min(1)
  .max(163)

export type TargetKey = z.infer<typeof TargetKeySchema>

export const TargetValueSchema = z.string()

export type TargetValue = z.infer<typeof TargetValueSchema>

export const TargetValuesSchema = z.array(TargetValueSchema).min(0).max(50)

export type TargetValues = z.infer<typeof TargetValuesSchema>

export const TargetSchema = z
  .object({
    Key: z
      .intersection(
        TargetKeySchema,
        z
          .any()
          .meta({
            description:
              'User-defined criteria for sending commands that target managed nodes that meet the criteria.',
          }),
      )
      .exactOptional(),
    Values: z
      .intersection(
        TargetValuesSchema,
        z
          .any()
          .meta({
            description:
              '<p>User-defined criteria that maps to <code>Key</code>. For example, if you specified <code>tag:ServerRole</code>, you could specify <code>value:WebServer</code> to run a command on instances that include EC2 tags of <code>ServerRole,WebServer</code>. </p> <p>Depending on the type of target, the maximum number of values for a key might be lower than the global maximum of 50.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>An array of search criteria that targets managed nodes using a key-value pair that you specify.</p> <note> <p> One or more targets must be specified for maintenance window Run Command-type tasks. Depending on the task, targets are optional for other maintenance window task types (Automation, Lambda, and Step Functions). For more information about running tasks that don\'t specify targets, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/maintenance-windows-targetless-tasks.html">Registering maintenance window tasks without targets</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> </note> <p>Supported formats include the following.</p> <ul> <li> <p> <code>Key=InstanceIds,Values=&lt;instance-id-1&gt;,&lt;instance-id-2&gt;,&lt;instance-id-3&gt;</code> </p> </li> <li> <p> <code>Key=tag:&lt;my-tag-key&gt;,Values=&lt;my-tag-value-1&gt;,&lt;my-tag-value-2&gt;</code> </p> </li> <li> <p> <code>Key=tag-key,Values=&lt;my-tag-key-1&gt;,&lt;my-tag-key-2&gt;</code> </p> </li> <li> <p> <b>Run Command and Maintenance window targets only</b>: <code>Key=resource-groups:Name,Values=&lt;resource-group-name&gt;</code> </p> </li> <li> <p> <b>Maintenance window targets only</b>: <code>Key=resource-groups:ResourceTypeFilters,Values=&lt;resource-type-1&gt;,&lt;resource-type-2&gt;</code> </p> </li> <li> <p> <b>Automation targets only</b>: <code>Key=ResourceGroup;Values=&lt;resource-group-name&gt;</code> </p> </li> </ul> <p>For example:</p> <ul> <li> <p> <code>Key=InstanceIds,Values=i-02573cafcfEXAMPLE,i-0471e04240EXAMPLE,i-07782c72faEXAMPLE</code> </p> </li> <li> <p> <code>Key=tag:CostCenter,Values=CostCenter1,CostCenter2,CostCenter3</code> </p> </li> <li> <p> <code>Key=tag-key,Values=Name,Instance-Type,CostCenter</code> </p> </li> <li> <p> <b>Run Command and Maintenance window targets only</b>: <code>Key=resource-groups:Name,Values=ProductionResourceGroup</code> </p> <p>This example demonstrates how to target all resources in the resource group <b>ProductionResourceGroup</b> in your maintenance window.</p> </li> <li> <p> <b>Maintenance window targets only</b>: <code>Key=resource-groups:ResourceTypeFilters,Values=AWS::EC2::INSTANCE,AWS::EC2::VPC</code> </p> <p>This example demonstrates how to target only Amazon Elastic Compute Cloud (Amazon EC2) instances and VPCs in your maintenance window.</p> </li> <li> <p> <b>Automation targets only</b>: <code>Key=ResourceGroup,Values=MyResourceGroup</code> </p> </li> <li> <p> <b>State Manager association targets only</b>: <code>Key=InstanceIds,Values=*</code> </p> <p>This example demonstrates how to target all managed instances in the Amazon Web Services Region where the association was created.</p> </li> </ul> <p>For more information about how to send commands that target managed nodes using <code>Key,Value</code> parameters, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/send-commands-multiple.html#send-commands-targeting">Targeting multiple instances</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
  })

export type Target = z.infer<typeof TargetSchema>

export const TargetsSchema = z.array(TargetSchema).min(0).max(5)

export type Targets = z.infer<typeof TargetsSchema>

export const ScheduleExpressionSchema = z.string().min(1).max(256)

export type ScheduleExpression = z.infer<typeof ScheduleExpressionSchema>

export const S3RegionSchema = z.string().min(3).max(20)

export type S3Region = z.infer<typeof S3RegionSchema>

export const S3BucketNameSchema = z.string().min(3).max(63)

export type S3BucketName = z.infer<typeof S3BucketNameSchema>

export const S3KeyPrefixSchema = z.string().max(500)

export type S3KeyPrefix = z.infer<typeof S3KeyPrefixSchema>

export const S3OutputLocationSchema = z
  .object({
    OutputS3Region: z
      .intersection(
        S3RegionSchema,
        z.any().meta({ description: 'The Amazon Web Services Region of the S3 bucket.' }),
      )
      .exactOptional(),
    OutputS3BucketName: z
      .intersection(S3BucketNameSchema, z.any().meta({ description: 'The name of the S3 bucket.' }))
      .exactOptional(),
    OutputS3KeyPrefix: z
      .intersection(S3KeyPrefixSchema, z.any().meta({ description: 'The S3 bucket subfolder.' }))
      .exactOptional(),
  })
  .meta({ description: 'An S3 bucket where you want to store the results of this request.' })

export type S3OutputLocation = z.infer<typeof S3OutputLocationSchema>

export const InstanceAssociationOutputLocationSchema = z
  .object({
    S3Location: z
      .intersection(
        S3OutputLocationSchema,
        z
          .any()
          .meta({
            description: 'An S3 bucket where you want to store the results of this request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>An S3 bucket where you want to store the results of this request.</p> <p>For the minimal permissions required to enable Amazon S3 output for an association, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-state-assoc.html">Creating associations</a> in the <i>Systems Manager User Guide</i>. </p>',
  })

export type InstanceAssociationOutputLocation = z.infer<
  typeof InstanceAssociationOutputLocationSchema
>

export const AssociationNameSchema = z.string().regex(/^[a-zA-Z0-9_\-.]{3,128}$/)

export type AssociationName = z.infer<typeof AssociationNameSchema>

export const MaxErrorsSchema = z
  .string()
  .regex(/^([1-9][0-9]*|[0]|[1-9][0-9]%|[0-9]%|100%)$/)
  .min(1)
  .max(7)

export type MaxErrors = z.infer<typeof MaxErrorsSchema>

export const MaxConcurrencySchema = z
  .string()
  .regex(/^([1-9][0-9]*|[1-9][0-9]%|[1-9]%|100%)$/)
  .min(1)
  .max(7)

export type MaxConcurrency = z.infer<typeof MaxConcurrencySchema>

export const AssociationComplianceSeveritySchema = z.enum([
  'CRITICAL',
  'HIGH',
  'MEDIUM',
  'LOW',
  'UNSPECIFIED',
])

export type AssociationComplianceSeverity = z.infer<typeof AssociationComplianceSeveritySchema>

export const AssociationSyncComplianceSchema = z.enum(['AUTO', 'MANUAL'])

export type AssociationSyncCompliance = z.infer<typeof AssociationSyncComplianceSchema>

export const ApplyOnlyAtCronIntervalSchema = z.boolean()

export type ApplyOnlyAtCronInterval = z.infer<typeof ApplyOnlyAtCronIntervalSchema>

export const CalendarNameOrARNSchema = z.string()

export type CalendarNameOrARN = z.infer<typeof CalendarNameOrARNSchema>

export const CalendarNameOrARNListSchema = z.array(CalendarNameOrARNSchema)

export type CalendarNameOrARNList = z.infer<typeof CalendarNameOrARNListSchema>

export const AccountSchema = z.string()

export type Account = z.infer<typeof AccountSchema>

export const AccountsSchema = z.array(AccountSchema).min(1).max(50)

export type Accounts = z.infer<typeof AccountsSchema>

export const RegionSchema = z.string()

export type Region = z.infer<typeof RegionSchema>

export const RegionsSchema = z.array(RegionSchema).min(1).max(50)

export type Regions = z.infer<typeof RegionsSchema>

export const ExecutionRoleNameSchema = z
  .string()
  .regex(/[\w+=,.@\/-]+/)
  .min(1)
  .max(64)

export type ExecutionRoleName = z.infer<typeof ExecutionRoleNameSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const AlarmNameSchema = z
  .string()
  .regex(/^(?!\s*$).+/)
  .min(1)
  .max(255)

export type AlarmName = z.infer<typeof AlarmNameSchema>

export const AlarmSchema = z
  .object({
    Name: z.intersection(
      AlarmNameSchema,
      z.any().meta({ description: 'The name of your CloudWatch alarm.' }),
    ),
  })
  .meta({ description: 'A CloudWatch alarm you apply to an automation or command.' })

export type Alarm = z.infer<typeof AlarmSchema>

export const AlarmListSchema = z.array(AlarmSchema).length(1)

export type AlarmList = z.infer<typeof AlarmListSchema>

export const AlarmConfigurationSchema = z
  .object({
    IgnorePollAlarmFailure: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'When this value is <i>true</i>, your automation or command continues to run in cases where we can’t retrieve alarm status information from CloudWatch. In cases where we successfully retrieve an alarm status of OK or INSUFFICIENT_DATA, the automation or command continues to run, regardless of this value. Default is <i>false</i>.',
          }),
      )
      .exactOptional(),
    Alarms: z.intersection(
      AlarmListSchema,
      z
        .any()
        .meta({ description: 'The name of the CloudWatch alarm specified in the configuration.' }),
    ),
  })
  .meta({
    description:
      'The details for the CloudWatch alarm you want to apply to an automation or command.',
  })

export type AlarmConfiguration = z.infer<typeof AlarmConfigurationSchema>

export const TargetLocationSchema = z
  .object({
    Accounts: z
      .intersection(
        AccountsSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services accounts targeted by the current Automation execution.',
          }),
      )
      .exactOptional(),
    Regions: z
      .intersection(
        RegionsSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services Regions targeted by the current Automation execution.',
          }),
      )
      .exactOptional(),
    TargetLocationMaxConcurrency: z
      .intersection(
        MaxConcurrencySchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of Amazon Web Services Regions and Amazon Web Services accounts allowed to run the Automation concurrently.',
          }),
      )
      .exactOptional(),
    TargetLocationMaxErrors: z
      .intersection(
        MaxErrorsSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of errors allowed before the system stops queueing additional Automation executions for the currently running Automation.',
          }),
      )
      .exactOptional(),
    ExecutionRoleName: z
      .intersection(
        ExecutionRoleNameSchema,
        z
          .any()
          .meta({
            description:
              'The Automation execution role used by the currently running Automation. If not specified, the default value is <code>AWS-SystemsManager-AutomationExecutionRole</code>.',
          }),
      )
      .exactOptional(),
    TargetLocationAlarmConfiguration: AlarmConfigurationSchema.exactOptional(),
  })
  .meta({
    description:
      'The combination of Amazon Web Services Regions and Amazon Web Services accounts targeted by the current Automation execution.',
  })

export type TargetLocation = z.infer<typeof TargetLocationSchema>

export const TargetLocationsSchema = z.array(TargetLocationSchema).min(1).max(100)

export type TargetLocations = z.infer<typeof TargetLocationsSchema>

export const ScheduleOffsetSchema = z.int().min(1).max(6)

export type ScheduleOffset = z.infer<typeof ScheduleOffsetSchema>

export const TargetMapValueSchema = z.string().min(1).max(50)

export type TargetMapValue = z.infer<typeof TargetMapValueSchema>

export const TargetMapValueListSchema = z.array(TargetMapValueSchema).min(0).max(25)

export type TargetMapValueList = z.infer<typeof TargetMapValueListSchema>

export const TargetMapSchema = z.record(z.string(), TargetMapValueListSchema)

export type TargetMap = z.infer<typeof TargetMapSchema>

export const TargetMapsSchema = z.array(TargetMapSchema).min(0).max(300)

export type TargetMaps = z.infer<typeof TargetMapsSchema>

export const ExternalAlarmStateSchema = z.enum(['UNKNOWN', 'ALARM'])

export type ExternalAlarmState = z.infer<typeof ExternalAlarmStateSchema>

export const AlarmStateInformationSchema = z
  .object({
    Name: z.intersection(
      AlarmNameSchema,
      z.any().meta({ description: 'The name of your CloudWatch alarm.' }),
    ),
    State: z.intersection(
      ExternalAlarmStateSchema,
      z.any().meta({ description: 'The state of your CloudWatch alarm.' }),
    ),
  })
  .meta({ description: 'The details about the state of your CloudWatch alarm.' })

export type AlarmStateInformation = z.infer<typeof AlarmStateInformationSchema>

export const AlarmStateInformationListSchema = z.array(AlarmStateInformationSchema).length(1)

export type AlarmStateInformationList = z.infer<typeof AlarmStateInformationListSchema>

export const AssociationDescriptionSchema = z
  .object({
    Name: z
      .intersection(
        DocumentARNSchema,
        z.any().meta({ description: 'The name of the SSM document.' }),
      )
      .exactOptional(),
    InstanceId: z
      .intersection(InstanceIdSchema, z.any().meta({ description: 'The managed node ID.' }))
      .exactOptional(),
    AssociationVersion: z
      .intersection(
        AssociationVersionSchema,
        z.any().meta({ description: 'The association version.' }),
      )
      .exactOptional(),
    Date: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date when the association was made.' }),
      )
      .exactOptional(),
    LastUpdateAssociationDate: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date when the association was last updated.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        AssociationStatusSchema,
        z.any().meta({ description: 'The association status.' }),
      )
      .exactOptional(),
    Overview: z
      .intersection(
        AssociationOverviewSchema,
        z.any().meta({ description: 'Information about the association.' }),
      )
      .exactOptional(),
    DocumentVersion: z
      .intersection(DocumentVersionSchema, z.any().meta({ description: 'The document version.' }))
      .exactOptional(),
    AutomationTargetParameterName: z
      .intersection(
        AutomationTargetParameterNameSchema,
        z
          .any()
          .meta({
            description:
              'Choose the parameter that will define how your automation will branch out. This target is required for associations that use an Automation runbook and target resources by using rate controls. Automation is a capability of Amazon Web Services Systems Manager.',
          }),
      )
      .exactOptional(),
    Parameters: z
      .intersection(
        ParametersSchema,
        z.any().meta({ description: 'A description of the parameters for a document. ' }),
      )
      .exactOptional(),
    AssociationId: z
      .intersection(AssociationIdSchema, z.any().meta({ description: 'The association ID.' }))
      .exactOptional(),
    Targets: z
      .intersection(
        TargetsSchema,
        z.any().meta({ description: 'The managed nodes targeted by the request. ' }),
      )
      .exactOptional(),
    ScheduleExpression: z
      .intersection(
        ScheduleExpressionSchema,
        z
          .any()
          .meta({
            description: 'A cron expression that specifies a schedule when the association runs.',
          }),
      )
      .exactOptional(),
    OutputLocation: z
      .intersection(
        InstanceAssociationOutputLocationSchema,
        z
          .any()
          .meta({
            description: 'An S3 bucket where you want to store the output details of the request.',
          }),
      )
      .exactOptional(),
    LastExecutionDate: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date on which the association was last run.' }),
      )
      .exactOptional(),
    LastSuccessfulExecutionDate: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({ description: 'The last date on which the association was successfully run.' }),
      )
      .exactOptional(),
    AssociationName: z
      .intersection(AssociationNameSchema, z.any().meta({ description: 'The association name.' }))
      .exactOptional(),
    MaxErrors: z
      .intersection(
        MaxErrorsSchema,
        z
          .any()
          .meta({
            description:
              "<p>The number of errors that are allowed before the system stops sending requests to run the association on additional targets. You can specify either an absolute number of errors, for example 10, or a percentage of the target set, for example 10%. If you specify 3, for example, the system stops sending requests when the fourth error is received. If you specify 0, then the system stops sending requests after the first error is returned. If you run an association on 50 managed nodes and set <code>MaxError</code> to 10%, then the system stops sending the request when the sixth error is received.</p> <p>Executions that are already running an association when <code>MaxErrors</code> is reached are allowed to complete, but some of these executions may fail as well. If you need to ensure that there won't be more than max-errors failed executions, set <code>MaxConcurrency</code> to 1 so that executions proceed one at a time.</p>",
          }),
      )
      .exactOptional(),
    MaxConcurrency: z
      .intersection(
        MaxConcurrencySchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum number of targets allowed to run the association at the same time. You can specify a number, for example 10, or a percentage of the target set, for example 10%. The default value is 100%, which means all targets run the association at the same time.</p> <p>If a new managed node starts and attempts to run an association while Systems Manager is running <code>MaxConcurrency</code> associations, the association is allowed to run. During the next association interval, the new managed node will process its association within the limit specified for <code>MaxConcurrency</code>.</p>',
          }),
      )
      .exactOptional(),
    ComplianceSeverity: z
      .intersection(
        AssociationComplianceSeveritySchema,
        z.any().meta({ description: 'The severity level that is assigned to the association.' }),
      )
      .exactOptional(),
    SyncCompliance: z
      .intersection(
        AssociationSyncComplianceSchema,
        z
          .any()
          .meta({
            description:
              "<p>The mode for generating association compliance. You can specify <code>AUTO</code> or <code>MANUAL</code>. In <code>AUTO</code> mode, the system uses the status of the association execution to determine the compliance status. If the association execution runs successfully, then the association is <code>COMPLIANT</code>. If the association execution doesn't run successfully, the association is <code>NON-COMPLIANT</code>.</p> <p>In <code>MANUAL</code> mode, you must specify the <code>AssociationId</code> as a parameter for the <a>PutComplianceItems</a> API operation. In this case, compliance data isn't managed by State Manager, a capability of Amazon Web Services Systems Manager. It is managed by your direct call to the <a>PutComplianceItems</a> API operation.</p> <p>By default, all associations use <code>AUTO</code> mode.</p>",
          }),
      )
      .exactOptional(),
    ApplyOnlyAtCronInterval: z
      .intersection(
        ApplyOnlyAtCronIntervalSchema,
        z
          .any()
          .meta({
            description:
              "By default, when you create a new associations, the system runs it immediately after it is created and then according to the schedule you specified. Specify this option if you don't want an association to run immediately after you create it. This parameter isn't supported for rate expressions.",
          }),
      )
      .exactOptional(),
    CalendarNames: z
      .intersection(
        CalendarNameOrARNListSchema,
        z
          .any()
          .meta({
            description:
              'The names or Amazon Resource Names (ARNs) of the Change Calendar type documents your associations are gated under. The associations only run when that change calendar is open. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-change-calendar">Amazon Web Services Systems Manager Change Calendar</a>.',
          }),
      )
      .exactOptional(),
    TargetLocations: z
      .intersection(
        TargetLocationsSchema,
        z
          .any()
          .meta({
            description:
              'The combination of Amazon Web Services Regions and Amazon Web Services accounts where you want to run the association.',
          }),
      )
      .exactOptional(),
    ScheduleOffset: z
      .intersection(
        ScheduleOffsetSchema,
        z
          .any()
          .meta({
            description: 'Number of days to wait after the scheduled day to run an association.',
          }),
      )
      .exactOptional(),
    TargetMaps: z
      .intersection(
        TargetMapsSchema,
        z
          .any()
          .meta({
            description:
              "A key-value mapping of document parameters to target resources. Both Targets and TargetMaps can't be specified together.",
          }),
      )
      .exactOptional(),
    AlarmConfiguration: AlarmConfigurationSchema.exactOptional(),
    TriggeredAlarms: z
      .intersection(
        AlarmStateInformationListSchema,
        z
          .any()
          .meta({ description: 'The CloudWatch alarm that was invoked during the association.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the parameters for a document.' })

export type AssociationDescription = z.infer<typeof AssociationDescriptionSchema>

export const CreateAssociationResultSchema = z.object({
  AssociationDescription: z
    .intersection(
      AssociationDescriptionSchema,
      z.any().meta({ description: 'Information about the association.' }),
    )
    .exactOptional(),
})

export type CreateAssociationResult = z.infer<typeof CreateAssociationResultSchema>

export const CreateAssociationRequestSchema = z.object({
  Name: z.intersection(
    DocumentARNSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the SSM Command document or Automation runbook that contains the configuration information for the managed node.</p> <p>You can specify Amazon Web Services-predefined documents, documents you created, or a document that is shared with you from another Amazon Web Services account.</p> <p>For Systems Manager documents (SSM documents) that are shared with you from other Amazon Web Services accounts, you must specify the complete SSM document ARN, in the following format:</p> <p> <code>arn:<i>partition</i>:ssm:<i>region</i>:<i>account-id</i>:document/<i>document-name</i> </code> </p> <p>For example:</p> <p> <code>arn:aws:ssm:us-east-2:12345678912:document/My-Shared-Document</code> </p> <p>For Amazon Web Services-predefined documents and SSM documents you created in your account, you only need to specify the document name. For example, <code>AWS-ApplyPatchBaseline</code> or <code>My-Document</code>.</p>',
      }),
  ),
  DocumentVersion: z
    .intersection(
      DocumentVersionSchema,
      z
        .any()
        .meta({
          description:
            "<p>The document version you want to associate with the target(s). Can be a specific version or the default version.</p> <important> <p>State Manager doesn't support running associations that use a new version of a document if that document is shared from another account. State Manager always runs the <code>default</code> version of a document if shared from another account, even though the Systems Manager console shows that a new version was processed. If you want to run an association using a new version of a document shared form another account, you must set the document version to <code>default</code>.</p> </important>",
        }),
    )
    .exactOptional(),
  InstanceId: z
    .intersection(
      InstanceIdSchema,
      z
        .any()
        .meta({
          description:
            "<p>The managed node ID.</p> <note> <p> <code>InstanceId</code> has been deprecated. To specify a managed node ID for an association, use the <code>Targets</code> parameter. Requests that include the parameter <code>InstanceID</code> with Systems Manager documents (SSM documents) that use schema version 2.0 or later will fail. In addition, if you use the parameter <code>InstanceId</code>, you can't use the parameters <code>AssociationName</code>, <code>DocumentVersion</code>, <code>MaxErrors</code>, <code>MaxConcurrency</code>, <code>OutputLocation</code>, or <code>ScheduleExpression</code>. To use these parameters, you must use the <code>Targets</code> parameter.</p> </note>",
        }),
    )
    .exactOptional(),
  Parameters: z
    .intersection(
      ParametersSchema,
      z
        .any()
        .meta({ description: 'The parameters for the runtime configuration of the document.' }),
    )
    .exactOptional(),
  Targets: z
    .intersection(
      TargetsSchema,
      z
        .any()
        .meta({
          description:
            'The targets for the association. You can target managed nodes by using tags, Amazon Web Services resource groups, all managed nodes in an Amazon Web Services account, or individual managed node IDs. You can target all managed nodes in an Amazon Web Services account by specifying the <code>InstanceIds</code> key with a value of <code>*</code>. For more information about choosing targets for an association, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-state-manager-targets-and-rate-controls.html">Using targets and rate controls with State Manager associations</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
        }),
    )
    .exactOptional(),
  ScheduleExpression: z
    .intersection(
      ScheduleExpressionSchema,
      z
        .any()
        .meta({
          description: 'A cron expression when the association will be applied to the target(s).',
        }),
    )
    .exactOptional(),
  OutputLocation: z
    .intersection(
      InstanceAssociationOutputLocationSchema,
      z
        .any()
        .meta({
          description:
            'An Amazon Simple Storage Service (Amazon S3) bucket where you want to store the output details of the request.',
        }),
    )
    .exactOptional(),
  AssociationName: z
    .intersection(
      AssociationNameSchema,
      z.any().meta({ description: 'Specify a descriptive name for the association.' }),
    )
    .exactOptional(),
  AutomationTargetParameterName: z
    .intersection(
      AutomationTargetParameterNameSchema,
      z
        .any()
        .meta({
          description:
            'Choose the parameter that will define how your automation will branch out. This target is required for associations that use an Automation runbook and target resources by using rate controls. Automation is a capability of Amazon Web Services Systems Manager.',
        }),
    )
    .exactOptional(),
  MaxErrors: z
    .intersection(
      MaxErrorsSchema,
      z
        .any()
        .meta({
          description:
            "<p>The number of errors that are allowed before the system stops sending requests to run the association on additional targets. You can specify either an absolute number of errors, for example 10, or a percentage of the target set, for example 10%. If you specify 3, for example, the system stops sending requests when the fourth error is received. If you specify 0, then the system stops sending requests after the first error is returned. If you run an association on 50 managed nodes and set <code>MaxError</code> to 10%, then the system stops sending the request when the sixth error is received.</p> <p>Executions that are already running an association when <code>MaxErrors</code> is reached are allowed to complete, but some of these executions may fail as well. If you need to ensure that there won't be more than max-errors failed executions, set <code>MaxConcurrency</code> to 1 so that executions proceed one at a time.</p>",
        }),
    )
    .exactOptional(),
  MaxConcurrency: z
    .intersection(
      MaxConcurrencySchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum number of targets allowed to run the association at the same time. You can specify a number, for example 10, or a percentage of the target set, for example 10%. The default value is 100%, which means all targets run the association at the same time.</p> <p>If a new managed node starts and attempts to run an association while Systems Manager is running <code>MaxConcurrency</code> associations, the association is allowed to run. During the next association interval, the new managed node will process its association within the limit specified for <code>MaxConcurrency</code>.</p>',
        }),
    )
    .exactOptional(),
  ComplianceSeverity: z
    .intersection(
      AssociationComplianceSeveritySchema,
      z.any().meta({ description: 'The severity level to assign to the association.' }),
    )
    .exactOptional(),
  SyncCompliance: z
    .intersection(
      AssociationSyncComplianceSchema,
      z
        .any()
        .meta({
          description:
            "<p>The mode for generating association compliance. You can specify <code>AUTO</code> or <code>MANUAL</code>. In <code>AUTO</code> mode, the system uses the status of the association execution to determine the compliance status. If the association execution runs successfully, then the association is <code>COMPLIANT</code>. If the association execution doesn't run successfully, the association is <code>NON-COMPLIANT</code>.</p> <p>In <code>MANUAL</code> mode, you must specify the <code>AssociationId</code> as a parameter for the <a>PutComplianceItems</a> API operation. In this case, compliance data isn't managed by State Manager. It is managed by your direct call to the <a>PutComplianceItems</a> API operation.</p> <p>By default, all associations use <code>AUTO</code> mode.</p>",
        }),
    )
    .exactOptional(),
  ApplyOnlyAtCronInterval: z
    .intersection(
      ApplyOnlyAtCronIntervalSchema,
      z
        .any()
        .meta({
          description:
            "By default, when you create a new association, the system runs it immediately after it is created and then according to the schedule you specified. Specify this option if you don't want an association to run immediately after you create it. This parameter isn't supported for rate expressions.",
        }),
    )
    .exactOptional(),
  CalendarNames: z
    .intersection(
      CalendarNameOrARNListSchema,
      z
        .any()
        .meta({
          description:
            'The names or Amazon Resource Names (ARNs) of the Change Calendar type documents you want to gate your associations under. The associations only run when that change calendar is open. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-change-calendar">Amazon Web Services Systems Manager Change Calendar</a>.',
        }),
    )
    .exactOptional(),
  TargetLocations: z
    .intersection(
      TargetLocationsSchema,
      z
        .any()
        .meta({
          description:
            'A location is a combination of Amazon Web Services Regions and Amazon Web Services accounts where you want to run the association. Use this action to create an association in multiple Regions and multiple accounts.',
        }),
    )
    .exactOptional(),
  ScheduleOffset: z
    .intersection(
      ScheduleOffsetSchema,
      z
        .any()
        .meta({
          description:
            '<p>Number of days to wait after the scheduled day to run an association. For example, if you specified a cron schedule of <code>cron(0 0 ? * THU#2 *)</code>, you could specify an offset of 3 to run the association each Sunday after the second Thursday of the month. For more information about cron schedules for associations, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/reference-cron-and-rate-expressions.html">Reference: Cron and rate expressions for Systems Manager</a> in the <i>Amazon Web Services Systems Manager User Guide</i>. </p> <note> <p>To use offsets, you must specify the <code>ApplyOnlyAtCronInterval</code> parameter. This option tells the system not to run an association immediately after you create it. </p> </note>',
        }),
    )
    .exactOptional(),
  TargetMaps: z
    .intersection(
      TargetMapsSchema,
      z
        .any()
        .meta({
          description:
            "A key-value mapping of document parameters to target resources. Both Targets and TargetMaps can't be specified together.",
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'Adds or overwrites one or more tags for a State Manager association. <i>Tags</i> are metadata that you can assign to your Amazon Web Services resources. Tags enable you to categorize your resources in different ways, for example, by purpose, owner, or environment. Each tag consists of a key and an optional value, both of which you define. ',
        }),
    )
    .exactOptional(),
  AlarmConfiguration: AlarmConfigurationSchema.exactOptional(),
})

export type CreateAssociationRequest = z.infer<typeof CreateAssociationRequestSchema>

export const AssociationAlreadyExistsSchema = z.any()

export type AssociationAlreadyExists = z.infer<typeof AssociationAlreadyExistsSchema>

export const AssociationLimitExceededSchema = z.any()

export type AssociationLimitExceeded = z.infer<typeof AssociationLimitExceededSchema>

export const InvalidDocumentSchema = z.any()

export type InvalidDocument = z.infer<typeof InvalidDocumentSchema>

export const InvalidDocumentVersionSchema = z.any()

export type InvalidDocumentVersion = z.infer<typeof InvalidDocumentVersionSchema>

export const UnsupportedPlatformTypeSchema = z.any()

export type UnsupportedPlatformType = z.infer<typeof UnsupportedPlatformTypeSchema>

export const InvalidOutputLocationSchema = z.any()

export type InvalidOutputLocation = z.infer<typeof InvalidOutputLocationSchema>

export const InvalidTargetSchema = z.any()

export type InvalidTarget = z.infer<typeof InvalidTargetSchema>

export const InvalidScheduleSchema = z.any()

export type InvalidSchedule = z.infer<typeof InvalidScheduleSchema>

export const InvalidTargetMapsSchema = z.any()

export type InvalidTargetMaps = z.infer<typeof InvalidTargetMapsSchema>

export const InvalidTagSchema = z.any()

export type InvalidTag = z.infer<typeof InvalidTagSchema>

export const AssociationDescriptionListSchema = z.array(AssociationDescriptionSchema)

export type AssociationDescriptionList = z.infer<typeof AssociationDescriptionListSchema>

export const CreateAssociationBatchRequestEntrySchema = z
  .object({
    Name: z.intersection(
      DocumentARNSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the SSM document that contains the configuration information for the managed node. You can specify Command or Automation runbooks.</p> <p>You can specify Amazon Web Services-predefined documents, documents you created, or a document that is shared with you from another account.</p> <p>For SSM documents that are shared with you from other Amazon Web Services accounts, you must specify the complete SSM document ARN, in the following format:</p> <p> <code>arn:aws:ssm:<i>region</i>:<i>account-id</i>:document/<i>document-name</i> </code> </p> <p>For example:</p> <p> <code>arn:aws:ssm:us-east-2:12345678912:document/My-Shared-Document</code> </p> <p>For Amazon Web Services-predefined documents and SSM documents you created in your account, you only need to specify the document name. For example, <code>AWS-ApplyPatchBaseline</code> or <code>My-Document</code>.</p>',
        }),
    ),
    InstanceId: z
      .intersection(
        InstanceIdSchema,
        z
          .any()
          .meta({
            description:
              "<p>The managed node ID.</p> <note> <p> <code>InstanceId</code> has been deprecated. To specify a managed node ID for an association, use the <code>Targets</code> parameter. Requests that include the parameter <code>InstanceID</code> with Systems Manager documents (SSM documents) that use schema version 2.0 or later will fail. In addition, if you use the parameter <code>InstanceId</code>, you can't use the parameters <code>AssociationName</code>, <code>DocumentVersion</code>, <code>MaxErrors</code>, <code>MaxConcurrency</code>, <code>OutputLocation</code>, or <code>ScheduleExpression</code>. To use these parameters, you must use the <code>Targets</code> parameter.</p> </note>",
          }),
      )
      .exactOptional(),
    Parameters: z
      .intersection(
        ParametersSchema,
        z.any().meta({ description: 'A description of the parameters for a document. ' }),
      )
      .exactOptional(),
    AutomationTargetParameterName: z
      .intersection(
        AutomationTargetParameterNameSchema,
        z
          .any()
          .meta({
            description:
              'Specify the target for the association. This target is required for associations that use an Automation runbook and target resources by using rate controls. Automation is a capability of Amazon Web Services Systems Manager.',
          }),
      )
      .exactOptional(),
    DocumentVersion: z
      .intersection(DocumentVersionSchema, z.any().meta({ description: 'The document version.' }))
      .exactOptional(),
    Targets: z
      .intersection(
        TargetsSchema,
        z.any().meta({ description: 'The managed nodes targeted by the request.' }),
      )
      .exactOptional(),
    ScheduleExpression: z
      .intersection(
        ScheduleExpressionSchema,
        z
          .any()
          .meta({
            description: 'A cron expression that specifies a schedule when the association runs.',
          }),
      )
      .exactOptional(),
    OutputLocation: z
      .intersection(
        InstanceAssociationOutputLocationSchema,
        z
          .any()
          .meta({
            description: 'An S3 bucket where you want to store the results of this request.',
          }),
      )
      .exactOptional(),
    AssociationName: z
      .intersection(
        AssociationNameSchema,
        z.any().meta({ description: 'Specify a descriptive name for the association.' }),
      )
      .exactOptional(),
    MaxErrors: z
      .intersection(
        MaxErrorsSchema,
        z
          .any()
          .meta({
            description:
              "<p>The number of errors that are allowed before the system stops sending requests to run the association on additional targets. You can specify either an absolute number of errors, for example 10, or a percentage of the target set, for example 10%. If you specify 3, for example, the system stops sending requests when the fourth error is received. If you specify 0, then the system stops sending requests after the first error is returned. If you run an association on 50 managed nodes and set <code>MaxError</code> to 10%, then the system stops sending the request when the sixth error is received.</p> <p>Executions that are already running an association when <code>MaxErrors</code> is reached are allowed to complete, but some of these executions may fail as well. If you need to ensure that there won't be more than max-errors failed executions, set <code>MaxConcurrency</code> to 1 so that executions proceed one at a time.</p>",
          }),
      )
      .exactOptional(),
    MaxConcurrency: z
      .intersection(
        MaxConcurrencySchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum number of targets allowed to run the association at the same time. You can specify a number, for example 10, or a percentage of the target set, for example 10%. The default value is 100%, which means all targets run the association at the same time.</p> <p>If a new managed node starts and attempts to run an association while Systems Manager is running <code>MaxConcurrency</code> associations, the association is allowed to run. During the next association interval, the new managed node will process its association within the limit specified for <code>MaxConcurrency</code>.</p>',
          }),
      )
      .exactOptional(),
    ComplianceSeverity: z
      .intersection(
        AssociationComplianceSeveritySchema,
        z.any().meta({ description: 'The severity level to assign to the association.' }),
      )
      .exactOptional(),
    SyncCompliance: z
      .intersection(
        AssociationSyncComplianceSchema,
        z
          .any()
          .meta({
            description:
              "<p>The mode for generating association compliance. You can specify <code>AUTO</code> or <code>MANUAL</code>. In <code>AUTO</code> mode, the system uses the status of the association execution to determine the compliance status. If the association execution runs successfully, then the association is <code>COMPLIANT</code>. If the association execution doesn't run successfully, the association is <code>NON-COMPLIANT</code>. </p> <p>In <code>MANUAL</code> mode, you must specify the <code>AssociationId</code> as a parameter for the <a>PutComplianceItems</a> API operation. In this case, compliance data isn't managed by State Manager, a capability of Amazon Web Services Systems Manager. It is managed by your direct call to the <a>PutComplianceItems</a> API operation.</p> <p>By default, all associations use <code>AUTO</code> mode.</p>",
          }),
      )
      .exactOptional(),
    ApplyOnlyAtCronInterval: z
      .intersection(
        ApplyOnlyAtCronIntervalSchema,
        z
          .any()
          .meta({
            description:
              "By default, when you create a new associations, the system runs it immediately after it is created and then according to the schedule you specified. Specify this option if you don't want an association to run immediately after you create it. This parameter isn't supported for rate expressions.",
          }),
      )
      .exactOptional(),
    CalendarNames: z
      .intersection(
        CalendarNameOrARNListSchema,
        z
          .any()
          .meta({
            description:
              'The names or Amazon Resource Names (ARNs) of the Change Calendar type documents your associations are gated under. The associations only run when that Change Calendar is open. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-change-calendar">Amazon Web Services Systems Manager Change Calendar</a>.',
          }),
      )
      .exactOptional(),
    TargetLocations: z
      .intersection(
        TargetLocationsSchema,
        z
          .any()
          .meta({
            description:
              'Use this action to create an association in multiple Regions and multiple accounts.',
          }),
      )
      .exactOptional(),
    ScheduleOffset: z
      .intersection(
        ScheduleOffsetSchema,
        z
          .any()
          .meta({
            description: 'Number of days to wait after the scheduled day to run an association.',
          }),
      )
      .exactOptional(),
    TargetMaps: z
      .intersection(
        TargetMapsSchema,
        z
          .any()
          .meta({
            description:
              "A key-value mapping of document parameters to target resources. Both Targets and TargetMaps can't be specified together.",
          }),
      )
      .exactOptional(),
    AlarmConfiguration: AlarmConfigurationSchema.exactOptional(),
  })
  .meta({
    description:
      'Describes the association of a Amazon Web Services Systems Manager document (SSM document) and a managed node.',
  })

export type CreateAssociationBatchRequestEntry = z.infer<
  typeof CreateAssociationBatchRequestEntrySchema
>

export const BatchErrorMessageSchema = z.string()

export type BatchErrorMessage = z.infer<typeof BatchErrorMessageSchema>

export const FaultSchema = z.enum(['Client', 'Server', 'Unknown'])

export type Fault = z.infer<typeof FaultSchema>

export const FailedCreateAssociationSchema = z
  .object({
    Entry: z
      .intersection(
        CreateAssociationBatchRequestEntrySchema,
        z.any().meta({ description: 'The association.' }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        BatchErrorMessageSchema,
        z.any().meta({ description: 'A description of the failure.' }),
      )
      .exactOptional(),
    Fault: z
      .intersection(FaultSchema, z.any().meta({ description: 'The source of the failure.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes a failed association.' })

export type FailedCreateAssociation = z.infer<typeof FailedCreateAssociationSchema>

export const FailedCreateAssociationListSchema = z.array(FailedCreateAssociationSchema)

export type FailedCreateAssociationList = z.infer<typeof FailedCreateAssociationListSchema>

export const CreateAssociationBatchResultSchema = z.object({
  Successful: z
    .intersection(
      AssociationDescriptionListSchema,
      z.any().meta({ description: 'Information about the associations that succeeded.' }),
    )
    .exactOptional(),
  Failed: z
    .intersection(
      FailedCreateAssociationListSchema,
      z.any().meta({ description: 'Information about the associations that failed.' }),
    )
    .exactOptional(),
})

export type CreateAssociationBatchResult = z.infer<typeof CreateAssociationBatchResultSchema>

export const CreateAssociationBatchRequestEntriesSchema = z
  .array(CreateAssociationBatchRequestEntrySchema)
  .min(1)

export type CreateAssociationBatchRequestEntries = z.infer<
  typeof CreateAssociationBatchRequestEntriesSchema
>

export const CreateAssociationBatchRequestSchema = z.object({
  Entries: z.intersection(
    CreateAssociationBatchRequestEntriesSchema,
    z.any().meta({ description: 'One or more associations.' }),
  ),
})

export type CreateAssociationBatchRequest = z.infer<typeof CreateAssociationBatchRequestSchema>

export const DocumentSha1Schema = z.string()

export type DocumentSha1 = z.infer<typeof DocumentSha1Schema>

export const DocumentHashSchema = z.string().max(256)

export type DocumentHash = z.infer<typeof DocumentHashSchema>

export const DocumentHashTypeSchema = z.enum(['Sha256', 'Sha1'])

export type DocumentHashType = z.infer<typeof DocumentHashTypeSchema>

export const DocumentDisplayNameSchema = z
  .string()
  .regex(/^[\w\.\-\:\/ ]*$/)
  .max(1024)

export type DocumentDisplayName = z.infer<typeof DocumentDisplayNameSchema>

export const DocumentVersionNameSchema = z.string().regex(/^[a-zA-Z0-9_\-.]{1,128}$/)

export type DocumentVersionName = z.infer<typeof DocumentVersionNameSchema>

export const DocumentOwnerSchema = z.string()

export type DocumentOwner = z.infer<typeof DocumentOwnerSchema>

export const DocumentStatusSchema = z
  .enum(['Creating', 'Active', 'Updating', 'Deleting', 'Failed'])
  .meta({ description: 'The status of a document.' })

export type DocumentStatus = z.infer<typeof DocumentStatusSchema>

export const DocumentStatusInformationSchema = z.string()

export type DocumentStatusInformation = z.infer<typeof DocumentStatusInformationSchema>

export const DescriptionInDocumentSchema = z.string()

export type DescriptionInDocument = z.infer<typeof DescriptionInDocumentSchema>

export const DocumentParameterNameSchema = z.string()

export type DocumentParameterName = z.infer<typeof DocumentParameterNameSchema>

export const DocumentParameterTypeSchema = z.enum(['String', 'StringList'])

export type DocumentParameterType = z.infer<typeof DocumentParameterTypeSchema>

export const DocumentParameterDescrptionSchema = z.string()

export type DocumentParameterDescrption = z.infer<typeof DocumentParameterDescrptionSchema>

export const DocumentParameterDefaultValueSchema = z.string()

export type DocumentParameterDefaultValue = z.infer<typeof DocumentParameterDefaultValueSchema>

export const DocumentParameterSchema = z
  .object({
    Name: z
      .intersection(
        DocumentParameterNameSchema,
        z.any().meta({ description: 'The name of the parameter.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        DocumentParameterTypeSchema,
        z
          .any()
          .meta({
            description: 'The type of parameter. The type can be either String or StringList.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DocumentParameterDescrptionSchema,
        z
          .any()
          .meta({
            description:
              'A description of what the parameter does, how to use it, the default value, and whether or not the parameter is optional.',
          }),
      )
      .exactOptional(),
    DefaultValue: z
      .intersection(
        DocumentParameterDefaultValueSchema,
        z
          .any()
          .meta({
            description:
              'If specified, the default values for the parameters. Parameters without a default value are required. Parameters with a default value are optional.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Parameters specified in a Systems Manager document that run on the server when the command is run. ',
  })

export type DocumentParameter = z.infer<typeof DocumentParameterSchema>

export const DocumentParameterListSchema = z.array(DocumentParameterSchema)

export type DocumentParameterList = z.infer<typeof DocumentParameterListSchema>

export const PlatformTypeSchema = z.enum(['Windows', 'Linux', 'MacOS'])

export type PlatformType = z.infer<typeof PlatformTypeSchema>

export const PlatformTypeListSchema = z.array(PlatformTypeSchema)

export type PlatformTypeList = z.infer<typeof PlatformTypeListSchema>

export const DocumentTypeSchema = z.enum([
  'Command',
  'Policy',
  'Automation',
  'Session',
  'Package',
  'ApplicationConfiguration',
  'ApplicationConfigurationSchema',
  'DeploymentStrategy',
  'ChangeCalendar',
  'Automation.ChangeTemplate',
  'ProblemAnalysis',
  'ProblemAnalysisTemplate',
  'CloudFormation',
  'ConformancePackTemplate',
  'QuickSetup',
])

export type DocumentType = z.infer<typeof DocumentTypeSchema>

export const DocumentSchemaVersionSchema = z.string().regex(/([0-9]+)\.([0-9]+)/)

export type DocumentSchemaVersion = z.infer<typeof DocumentSchemaVersionSchema>

export const DocumentFormatSchema = z.enum(['YAML', 'JSON', 'TEXT'])

export type DocumentFormat = z.infer<typeof DocumentFormatSchema>

export const TargetTypeSchema = z
  .string()
  .regex(/^\/[\w\.\-\:\/]*$/)
  .max(200)

export type TargetType = z.infer<typeof TargetTypeSchema>

export const AttachmentNameSchema = z.string().regex(/^[a-zA-Z0-9_\-.]{3,128}$/)

export type AttachmentName = z.infer<typeof AttachmentNameSchema>

export const AttachmentInformationSchema = z
  .object({
    Name: z
      .intersection(
        AttachmentNameSchema,
        z.any().meta({ description: 'The name of the attachment.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An attribute of an attachment, such as the attachment name.' })

export type AttachmentInformation = z.infer<typeof AttachmentInformationSchema>

export const AttachmentInformationListSchema = z.array(AttachmentInformationSchema)

export type AttachmentInformationList = z.infer<typeof AttachmentInformationListSchema>

export const RequireTypeSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_\-.]{1,128}$/)
  .max(128)

export type RequireType = z.infer<typeof RequireTypeSchema>

export const DocumentRequiresSchema = z
  .object({
    Name: z.intersection(
      DocumentARNSchema,
      z
        .any()
        .meta({
          description:
            'The name of the required SSM document. The name can be an Amazon Resource Name (ARN).',
        }),
    ),
    Version: z
      .intersection(
        DocumentVersionSchema,
        z.any().meta({ description: 'The document version required by the current document.' }),
      )
      .exactOptional(),
    RequireType: z
      .intersection(
        RequireTypeSchema,
        z.any().meta({ description: 'The document type of the required SSM document.' }),
      )
      .exactOptional(),
    VersionName: z
      .intersection(
        DocumentVersionNameSchema,
        z
          .any()
          .meta({
            description:
              'An optional field specifying the version of the artifact associated with the document. For example, "Release 12, Update 6". This value is unique across all versions of a document, and can\'t be changed.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An SSM document required by the current document.' })

export type DocumentRequires = z.infer<typeof DocumentRequiresSchema>

export const DocumentRequiresListSchema = z.array(DocumentRequiresSchema).min(1)

export type DocumentRequiresList = z.infer<typeof DocumentRequiresListSchema>

export const DocumentAuthorSchema = z.string()

export type DocumentAuthor = z.infer<typeof DocumentAuthorSchema>

export const ReviewStatusSchema = z.enum(['APPROVED', 'NOT_REVIEWED', 'PENDING', 'REJECTED'])

export type ReviewStatus = z.infer<typeof ReviewStatusSchema>

export const ReviewerSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_\-.]{1,128}$/)
  .max(50)

export type Reviewer = z.infer<typeof ReviewerSchema>

export const ReviewInformationSchema = z
  .object({
    ReviewedTime: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description: 'The time that the reviewer took action on the document review request.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ReviewStatusSchema,
        z.any().meta({ description: 'The current status of the document review request.' }),
      )
      .exactOptional(),
    Reviewer: z
      .intersection(
        ReviewerSchema,
        z
          .any()
          .meta({
            description: 'The reviewer assigned to take action on the document review request.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the result of a document review request.' })

export type ReviewInformation = z.infer<typeof ReviewInformationSchema>

export const ReviewInformationListSchema = z.array(ReviewInformationSchema).min(1)

export type ReviewInformationList = z.infer<typeof ReviewInformationListSchema>

export const CategorySchema = z.string().max(128)

export type Category = z.infer<typeof CategorySchema>

export const CategoryListSchema = z.array(CategorySchema).min(0).max(3)

export type CategoryList = z.infer<typeof CategoryListSchema>

export const CategoryEnumListSchema = z.array(CategorySchema).min(0).max(3)

export type CategoryEnumList = z.infer<typeof CategoryEnumListSchema>

export const DocumentDescriptionSchema = z
  .object({
    Sha1: z
      .intersection(
        DocumentSha1Schema,
        z
          .any()
          .meta({
            description: 'The SHA1 hash of the document, which you can use for verification.',
          }),
      )
      .exactOptional(),
    Hash: z
      .intersection(
        DocumentHashSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Sha256 or Sha1 hash created by the system when the document was created. </p> <note> <p>Sha1 hashes have been deprecated.</p> </note>',
          }),
      )
      .exactOptional(),
    HashType: z
      .intersection(
        DocumentHashTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The hash type of the document. Valid values include <code>Sha256</code> or <code>Sha1</code>.</p> <note> <p>Sha1 hashes have been deprecated.</p> </note>',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        DocumentARNSchema,
        z.any().meta({ description: 'The name of the SSM document.' }),
      )
      .exactOptional(),
    DisplayName: z
      .intersection(
        DocumentDisplayNameSchema,
        z
          .any()
          .meta({
            description:
              'The friendly name of the SSM document. This value can differ for each version of the document. If you want to update this value, see <a>UpdateDocument</a>.',
          }),
      )
      .exactOptional(),
    VersionName: z
      .intersection(
        DocumentVersionNameSchema,
        z.any().meta({ description: 'The version of the artifact associated with the document.' }),
      )
      .exactOptional(),
    Owner: z
      .intersection(
        DocumentOwnerSchema,
        z.any().meta({ description: 'The Amazon Web Services user that created the document.' }),
      )
      .exactOptional(),
    CreatedDate: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date when the document was created.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        DocumentStatusSchema,
        z.any().meta({ description: 'The status of the SSM document.' }),
      )
      .exactOptional(),
    StatusInformation: z
      .intersection(
        DocumentStatusInformationSchema,
        z
          .any()
          .meta({
            description:
              'A message returned by Amazon Web Services Systems Manager that explains the <code>Status</code> value. For example, a <code>Failed</code> status might be explained by the <code>StatusInformation</code> message, "The specified S3 bucket doesn\'t exist. Verify that the URL of the S3 bucket is correct."',
          }),
      )
      .exactOptional(),
    DocumentVersion: z
      .intersection(DocumentVersionSchema, z.any().meta({ description: 'The document version.' }))
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionInDocumentSchema,
        z.any().meta({ description: 'A description of the document. ' }),
      )
      .exactOptional(),
    Parameters: z
      .intersection(
        DocumentParameterListSchema,
        z.any().meta({ description: 'A description of the parameters for a document.' }),
      )
      .exactOptional(),
    PlatformTypes: z
      .intersection(
        PlatformTypeListSchema,
        z
          .any()
          .meta({
            description:
              'The list of operating system (OS) platforms compatible with this SSM document. ',
          }),
      )
      .exactOptional(),
    DocumentType: z
      .intersection(DocumentTypeSchema, z.any().meta({ description: 'The type of document.' }))
      .exactOptional(),
    SchemaVersion: z
      .intersection(
        DocumentSchemaVersionSchema,
        z.any().meta({ description: 'The schema version.' }),
      )
      .exactOptional(),
    LatestVersion: z
      .intersection(
        DocumentVersionSchema,
        z.any().meta({ description: 'The latest version of the document.' }),
      )
      .exactOptional(),
    DefaultVersion: z
      .intersection(DocumentVersionSchema, z.any().meta({ description: 'The default version.' }))
      .exactOptional(),
    DocumentFormat: z
      .intersection(
        DocumentFormatSchema,
        z.any().meta({ description: 'The document format, either JSON or YAML.' }),
      )
      .exactOptional(),
    TargetType: z
      .intersection(
        TargetTypeSchema,
        z
          .any()
          .meta({
            description:
              'The target type which defines the kinds of resources the document can run on. For example, <code>/AWS::EC2::Instance</code>. For a list of valid resource types, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services resource and property types reference</a> in the <i>CloudFormation User Guide</i>. ',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({ description: 'The tags, or metadata, that have been applied to the document.' }),
      )
      .exactOptional(),
    AttachmentsInformation: z
      .intersection(
        AttachmentInformationListSchema,
        z
          .any()
          .meta({
            description:
              'Details about the document attachments, including names, locations, sizes, and so on.',
          }),
      )
      .exactOptional(),
    Requires: z
      .intersection(
        DocumentRequiresListSchema,
        z
          .any()
          .meta({
            description:
              'A list of SSM documents required by a document. For example, an <code>ApplicationConfiguration</code> document requires an <code>ApplicationConfigurationSchema</code> document.',
          }),
      )
      .exactOptional(),
    Author: z
      .intersection(
        DocumentAuthorSchema,
        z.any().meta({ description: 'The user in your organization who created the document.' }),
      )
      .exactOptional(),
    ReviewInformation: z
      .intersection(
        ReviewInformationListSchema,
        z.any().meta({ description: 'Details about the review of a document.' }),
      )
      .exactOptional(),
    ApprovedVersion: z
      .intersection(
        DocumentVersionSchema,
        z
          .any()
          .meta({
            description:
              'The version of the document currently approved for use in the organization.',
          }),
      )
      .exactOptional(),
    PendingReviewVersion: z
      .intersection(
        DocumentVersionSchema,
        z
          .any()
          .meta({ description: 'The version of the document that is currently under review.' }),
      )
      .exactOptional(),
    ReviewStatus: z
      .intersection(
        ReviewStatusSchema,
        z.any().meta({ description: 'The current status of the review.' }),
      )
      .exactOptional(),
    Category: z
      .intersection(
        CategoryListSchema,
        z
          .any()
          .meta({
            description:
              'The classification of a document to help you identify and categorize its use.',
          }),
      )
      .exactOptional(),
    CategoryEnum: z
      .intersection(
        CategoryEnumListSchema,
        z.any().meta({ description: "The value that identifies a document's category." }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Describes an Amazon Web Services Systems Manager document (SSM document). ',
  })

export type DocumentDescription = z.infer<typeof DocumentDescriptionSchema>

export const CreateDocumentResultSchema = z.object({
  DocumentDescription: z
    .intersection(
      DocumentDescriptionSchema,
      z.any().meta({ description: 'Information about the SSM document.' }),
    )
    .exactOptional(),
})

export type CreateDocumentResult = z.infer<typeof CreateDocumentResultSchema>

export const DocumentContentSchema = z.string().min(1)

export type DocumentContent = z.infer<typeof DocumentContentSchema>

export const AttachmentsSourceKeySchema = z.enum(['SourceUrl', 'S3FileUrl', 'AttachmentReference'])

export type AttachmentsSourceKey = z.infer<typeof AttachmentsSourceKeySchema>

export const AttachmentsSourceValueSchema = z.string().min(1).max(1024)

export type AttachmentsSourceValue = z.infer<typeof AttachmentsSourceValueSchema>

export const AttachmentsSourceValuesSchema = z.array(AttachmentsSourceValueSchema).length(1)

export type AttachmentsSourceValues = z.infer<typeof AttachmentsSourceValuesSchema>

export const AttachmentIdentifierSchema = z.string().regex(/^[a-zA-Z0-9_\-.]{3,128}$/)

export type AttachmentIdentifier = z.infer<typeof AttachmentIdentifierSchema>

export const AttachmentsSourceSchema = z
  .object({
    Key: z
      .intersection(
        AttachmentsSourceKeySchema,
        z
          .any()
          .meta({
            description:
              'The key of a key-value pair that identifies the location of an attachment to a document.',
          }),
      )
      .exactOptional(),
    Values: z
      .intersection(
        AttachmentsSourceValuesSchema,
        z
          .any()
          .meta({
            description:
              '<p>The value of a key-value pair that identifies the location of an attachment to a document. The format for <b>Value</b> depends on the type of key you specify.</p> <ul> <li> <p>For the key <i>SourceUrl</i>, the value is an S3 bucket location. For example:</p> <p> <code>"Values": [ "s3://doc-example-bucket/my-folder" ]</code> </p> </li> <li> <p>For the key <i>S3FileUrl</i>, the value is a file in an S3 bucket. For example:</p> <p> <code>"Values": [ "s3://doc-example-bucket/my-folder/my-file.py" ]</code> </p> </li> <li> <p>For the key <i>AttachmentReference</i>, the value is constructed from the name of another SSM document in your account, a version number of that document, and a file attached to that document version that you want to reuse. For example:</p> <p> <code>"Values": [ "MyOtherDocument/3/my-other-file.py" ]</code> </p> <p>However, if the SSM document is shared with you from another account, the full SSM document ARN must be specified instead of the document name only. For example:</p> <p> <code>"Values": [ "arn:aws:ssm:us-east-2:111122223333:document/OtherAccountDocument/3/their-file.py" ]</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        AttachmentIdentifierSchema,
        z.any().meta({ description: 'The name of the document attachment file.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Identifying information about a document attachment, including the file name and a key-value pair that identifies the location of an attachment to a document.',
  })

export type AttachmentsSource = z.infer<typeof AttachmentsSourceSchema>

export const AttachmentsSourceListSchema = z.array(AttachmentsSourceSchema).min(0).max(20)

export type AttachmentsSourceList = z.infer<typeof AttachmentsSourceListSchema>

export const DocumentNameSchema = z.string().regex(/^[a-zA-Z0-9_\-.]{3,128}$/)

export type DocumentName = z.infer<typeof DocumentNameSchema>

export const CreateDocumentRequestSchema = z.object({
  Content: z.intersection(
    DocumentContentSchema,
    z
      .any()
      .meta({
        description:
          '<p>The content for the new SSM document in JSON or YAML format. The content of the document must not exceed 64KB. This quota also includes the content specified for input parameters at runtime. We recommend storing the contents for your new document in an external JSON or YAML file and referencing the file in a command.</p> <p>For examples, see the following topics in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/create-ssm-document-api.html">Create an SSM document (Amazon Web Services API)</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/create-ssm-document-cli.html">Create an SSM document (Amazon Web Services CLI)</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/create-ssm-document-api.html">Create an SSM document (API)</a> </p> </li> </ul>',
      }),
  ),
  Requires: z
    .intersection(
      DocumentRequiresListSchema,
      z
        .any()
        .meta({
          description:
            'A list of SSM documents required by a document. This parameter is used exclusively by AppConfig. When a user creates an AppConfig configuration in an SSM document, the user must also specify a required document for validation purposes. In this case, an <code>ApplicationConfiguration</code> document requires an <code>ApplicationConfigurationSchema</code> document for validation purposes. For more information, see <a href="https://docs.aws.amazon.com/appconfig/latest/userguide/what-is-appconfig.html">What is AppConfig?</a> in the <i>AppConfig User Guide</i>.',
        }),
    )
    .exactOptional(),
  Attachments: z
    .intersection(
      AttachmentsSourceListSchema,
      z
        .any()
        .meta({
          description:
            'A list of key-value pairs that describe attachments to a version of a document.',
        }),
    )
    .exactOptional(),
  Name: z.intersection(
    DocumentNameSchema,
    z
      .any()
      .meta({
        description:
          "<p>A name for the SSM document.</p> <important> <p>You can't use the following strings as document name prefixes. These are reserved by Amazon Web Services for use as document name prefixes:</p> <ul> <li> <p> <code>aws</code> </p> </li> <li> <p> <code>amazon</code> </p> </li> <li> <p> <code>amzn</code> </p> </li> </ul> </important>",
      }),
  ),
  DisplayName: z
    .intersection(
      DocumentDisplayNameSchema,
      z
        .any()
        .meta({
          description:
            'An optional field where you can specify a friendly name for the SSM document. This value can differ for each version of the document. You can update this value at a later time using the <a>UpdateDocument</a> operation.',
        }),
    )
    .exactOptional(),
  VersionName: z
    .intersection(
      DocumentVersionNameSchema,
      z
        .any()
        .meta({
          description:
            "An optional field specifying the version of the artifact you are creating with the document. For example, <code>Release12.1</code>. This value is unique across all versions of a document, and can't be changed.",
        }),
    )
    .exactOptional(),
  DocumentType: z
    .intersection(
      DocumentTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of document to create.</p> <note> <p>The <code>DeploymentStrategy</code> document type is an internal-use-only document type reserved for AppConfig.</p> </note>',
        }),
    )
    .exactOptional(),
  DocumentFormat: z
    .intersection(
      DocumentFormatSchema,
      z
        .any()
        .meta({
          description:
            'Specify the document format for the request. The document format can be JSON, YAML, or TEXT. JSON is the default format.',
        }),
    )
    .exactOptional(),
  TargetType: z
    .intersection(
      TargetTypeSchema,
      z
        .any()
        .meta({
          description:
            "Specify a target type to define the kinds of resources the document can run on. For example, to run a document on EC2 instances, specify the following value: <code>/AWS::EC2::Instance</code>. If you specify a value of '/' the document can run on all types of resources. If you don't specify a value, the document can't run on any resources. For a list of valid resource types, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html\">Amazon Web Services resource and property types reference</a> in the <i>CloudFormation User Guide</i>. ",
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            '<p>Optional metadata that you assign to a resource. Tags enable you to categorize a resource in different ways, such as by purpose, owner, or environment. For example, you might want to tag an SSM document to identify the types of targets or the environment where it will run. In this case, you could specify the following key-value pairs:</p> <ul> <li> <p> <code>Key=OS,Value=Windows</code> </p> </li> <li> <p> <code>Key=Environment,Value=Production</code> </p> </li> </ul> <note> <p>To add tags to an existing SSM document, use the <a>AddTagsToResource</a> operation.</p> </note>',
        }),
    )
    .exactOptional(),
})

export type CreateDocumentRequest = z.infer<typeof CreateDocumentRequestSchema>

export const DocumentAlreadyExistsSchema = z.any()

export type DocumentAlreadyExists = z.infer<typeof DocumentAlreadyExistsSchema>

export const MaxDocumentSizeExceededSchema = z.any()

export type MaxDocumentSizeExceeded = z.infer<typeof MaxDocumentSizeExceededSchema>

export const InvalidDocumentContentSchema = z.any()

export type InvalidDocumentContent = z.infer<typeof InvalidDocumentContentSchema>

export const DocumentLimitExceededSchema = z.any()

export type DocumentLimitExceeded = z.infer<typeof DocumentLimitExceededSchema>

export const InvalidDocumentSchemaVersionSchema = z.any()

export type InvalidDocumentSchemaVersion = z.infer<typeof InvalidDocumentSchemaVersionSchema>

export const MaintenanceWindowIdSchema = z
  .string()
  .regex(/^mw-[0-9a-f]{17}$/)
  .length(20)

export type MaintenanceWindowId = z.infer<typeof MaintenanceWindowIdSchema>

export const CreateMaintenanceWindowResultSchema = z.object({
  WindowId: z
    .intersection(
      MaintenanceWindowIdSchema,
      z.any().meta({ description: 'The ID of the created maintenance window.' }),
    )
    .exactOptional(),
})

export type CreateMaintenanceWindowResult = z.infer<typeof CreateMaintenanceWindowResultSchema>

export const MaintenanceWindowNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_\-.]{3,128}$/)
  .min(3)
  .max(128)

export type MaintenanceWindowName = z.infer<typeof MaintenanceWindowNameSchema>

export const MaintenanceWindowDescriptionSchema = z.string().min(1).max(128)

export type MaintenanceWindowDescription = z.infer<typeof MaintenanceWindowDescriptionSchema>

export const MaintenanceWindowStringDateTimeSchema = z.string()

export type MaintenanceWindowStringDateTime = z.infer<typeof MaintenanceWindowStringDateTimeSchema>

export const MaintenanceWindowScheduleSchema = z.string().min(1).max(256)

export type MaintenanceWindowSchedule = z.infer<typeof MaintenanceWindowScheduleSchema>

export const MaintenanceWindowTimezoneSchema = z.string()

export type MaintenanceWindowTimezone = z.infer<typeof MaintenanceWindowTimezoneSchema>

export const MaintenanceWindowOffsetSchema = z.int().min(1).max(6)

export type MaintenanceWindowOffset = z.infer<typeof MaintenanceWindowOffsetSchema>

export const MaintenanceWindowDurationHoursSchema = z.int().min(1).max(24)

export type MaintenanceWindowDurationHours = z.infer<typeof MaintenanceWindowDurationHoursSchema>

export const MaintenanceWindowCutoffSchema = z.int().min(0).max(23)

export type MaintenanceWindowCutoff = z.infer<typeof MaintenanceWindowCutoffSchema>

export const MaintenanceWindowAllowUnassociatedTargetsSchema = z.boolean()

export type MaintenanceWindowAllowUnassociatedTargets = z.infer<
  typeof MaintenanceWindowAllowUnassociatedTargetsSchema
>

export const ClientTokenSchema = z.string().min(1).max(64)

export type ClientToken = z.infer<typeof ClientTokenSchema>

export const CreateMaintenanceWindowRequestSchema = z.object({
  Name: z.intersection(
    MaintenanceWindowNameSchema,
    z.any().meta({ description: 'The name of the maintenance window.' }),
  ),
  Description: z
    .intersection(
      MaintenanceWindowDescriptionSchema,
      z
        .any()
        .meta({
          description:
            'An optional description for the maintenance window. We recommend specifying a description to help you organize your maintenance windows. ',
        }),
    )
    .exactOptional(),
  StartDate: z
    .intersection(
      MaintenanceWindowStringDateTimeSchema,
      z
        .any()
        .meta({
          description:
            'The date and time, in ISO-8601 Extended format, for when you want the maintenance window to become active. <code>StartDate</code> allows you to delay activation of the maintenance window until the specified future date.',
        }),
    )
    .exactOptional(),
  EndDate: z
    .intersection(
      MaintenanceWindowStringDateTimeSchema,
      z
        .any()
        .meta({
          description:
            'The date and time, in ISO-8601 Extended format, for when you want the maintenance window to become inactive. <code>EndDate</code> allows you to set a date and time in the future when the maintenance window will no longer run.',
        }),
    )
    .exactOptional(),
  Schedule: z.intersection(
    MaintenanceWindowScheduleSchema,
    z
      .any()
      .meta({
        description:
          'The schedule of the maintenance window in the form of a cron or rate expression.',
      }),
  ),
  ScheduleTimezone: z
    .intersection(
      MaintenanceWindowTimezoneSchema,
      z
        .any()
        .meta({
          description:
            'The time zone that the scheduled maintenance window executions are based on, in Internet Assigned Numbers Authority (IANA) format. For example: "America/Los_Angeles", "UTC", or "Asia/Seoul". For more information, see the <a href="https://www.iana.org/time-zones">Time Zone Database</a> on the IANA website.',
        }),
    )
    .exactOptional(),
  ScheduleOffset: z
    .intersection(
      MaintenanceWindowOffsetSchema,
      z
        .any()
        .meta({
          description:
            "<p>The number of days to wait after the date and time specified by a cron expression before running the maintenance window.</p> <p>For example, the following cron expression schedules a maintenance window to run on the third Tuesday of every month at 11:30 PM.</p> <p> <code>cron(30 23 ? * TUE#3 *)</code> </p> <p>If the schedule offset is <code>2</code>, the maintenance window won't run until two days later.</p>",
        }),
    )
    .exactOptional(),
  Duration: z.intersection(
    MaintenanceWindowDurationHoursSchema,
    z.any().meta({ description: 'The duration of the maintenance window in hours.' }),
  ),
  Cutoff: z.intersection(
    MaintenanceWindowCutoffSchema,
    z
      .any()
      .meta({
        description:
          'The number of hours before the end of the maintenance window that Amazon Web Services Systems Manager stops scheduling new tasks for execution.',
      }),
  ),
  AllowUnassociatedTargets: z.intersection(
    MaintenanceWindowAllowUnassociatedTargetsSchema,
    z
      .any()
      .meta({
        description:
          "<p>Enables a maintenance window task to run on managed nodes, even if you haven't registered those nodes as targets. If enabled, then you must specify the unregistered managed nodes (by node ID) when you register a task with the maintenance window.</p> <p>If you don't enable this option, then you must specify previously-registered targets when you register a task with the maintenance window.</p>",
      }),
  ),
  ClientToken: z
    .intersection(
      ClientTokenSchema,
      z.any().meta({ description: 'User-provided idempotency token.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            '<p>Optional metadata that you assign to a resource. Tags enable you to categorize a resource in different ways, such as by purpose, owner, or environment. For example, you might want to tag a maintenance window to identify the type of tasks it will run, the types of targets, and the environment it will run in. In this case, you could specify the following key-value pairs:</p> <ul> <li> <p> <code>Key=TaskType,Value=AgentUpdate</code> </p> </li> <li> <p> <code>Key=OS,Value=Windows</code> </p> </li> <li> <p> <code>Key=Environment,Value=Production</code> </p> </li> </ul> <note> <p>To add tags to an existing maintenance window, use the <a>AddTagsToResource</a> operation.</p> </note>',
        }),
    )
    .exactOptional(),
})

export type CreateMaintenanceWindowRequest = z.infer<typeof CreateMaintenanceWindowRequestSchema>

export const IdempotentParameterMismatchSchema = z.any()

export type IdempotentParameterMismatch = z.infer<typeof IdempotentParameterMismatchSchema>

export const ResourceLimitExceededExceptionSchema = z.any()

export type ResourceLimitExceededException = z.infer<typeof ResourceLimitExceededExceptionSchema>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const OpsItemArnSchema = z
  .string()
  .regex(/arn:(aws[a-zA-Z-]*)?:ssm:[a-z0-9-\.]{0,63}:[0-9]{12}:opsitem.*/)
  .min(20)
  .max(2048)

export type OpsItemArn = z.infer<typeof OpsItemArnSchema>

export const CreateOpsItemResponseSchema = z.object({
  OpsItemId: z
    .intersection(StringSchema, z.any().meta({ description: 'The ID of the OpsItem.' }))
    .exactOptional(),
  OpsItemArn: z
    .intersection(
      OpsItemArnSchema,
      z.any().meta({ description: 'The OpsItem Amazon Resource Name (ARN).' }),
    )
    .exactOptional(),
})

export type CreateOpsItemResponse = z.infer<typeof CreateOpsItemResponseSchema>

export const OpsItemDescriptionSchema = z
  .string()
  .regex(/[\s\S]*\S[\s\S]*/)
  .min(1)
  .max(2048)

export type OpsItemDescription = z.infer<typeof OpsItemDescriptionSchema>

export const OpsItemTypeSchema = z.string()

export type OpsItemType = z.infer<typeof OpsItemTypeSchema>

export const OpsItemDataValueStringSchema = z.string().regex(/[\s\S]*\S[\s\S]*/)

export type OpsItemDataValueString = z.infer<typeof OpsItemDataValueStringSchema>

export const OpsItemDataTypeSchema = z.enum(['SearchableString', 'String'])

export type OpsItemDataType = z.infer<typeof OpsItemDataTypeSchema>

export const OpsItemDataValueSchema = z
  .object({
    Value: z
      .intersection(
        OpsItemDataValueStringSchema,
        z.any().meta({ description: 'The value of the OperationalData key.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        OpsItemDataTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of key-value pair. Valid types include <code>SearchableString</code> and <code>String</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that defines the value of the key and its type in the OperationalData map.',
  })

export type OpsItemDataValue = z.infer<typeof OpsItemDataValueSchema>

export const OpsItemOperationalDataSchema = z.record(z.string(), OpsItemDataValueSchema)

export type OpsItemOperationalData = z.infer<typeof OpsItemOperationalDataSchema>

export const OpsItemNotificationSchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of an Amazon Simple Notification Service (Amazon SNS) topic where notifications are sent when this OpsItem is edited or changed.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A notification about the OpsItem.' })

export type OpsItemNotification = z.infer<typeof OpsItemNotificationSchema>

export const OpsItemNotificationsSchema = z.array(OpsItemNotificationSchema)

export type OpsItemNotifications = z.infer<typeof OpsItemNotificationsSchema>

export const OpsItemPrioritySchema = z.int().min(1).max(5)

export type OpsItemPriority = z.infer<typeof OpsItemPrioritySchema>

export const RelatedOpsItemSchema = z
  .object({
    OpsItemId: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The ID of an OpsItem related to the current OpsItem.' }),
    ),
  })
  .meta({
    description:
      'An OpsItems that shares something in common with the current OpsItem. For example, related OpsItems can include OpsItems with similar error messages, impacted resources, or statuses for the impacted resource.',
  })

export type RelatedOpsItem = z.infer<typeof RelatedOpsItemSchema>

export const RelatedOpsItemsSchema = z.array(RelatedOpsItemSchema)

export type RelatedOpsItems = z.infer<typeof RelatedOpsItemsSchema>

export const OpsItemSourceSchema = z
  .string()
  .regex(/^(?!\s*$).+/)
  .min(1)
  .max(128)

export type OpsItemSource = z.infer<typeof OpsItemSourceSchema>

export const OpsItemTitleSchema = z
  .string()
  .regex(/^(?!\s*$).+/)
  .min(1)
  .max(1024)

export type OpsItemTitle = z.infer<typeof OpsItemTitleSchema>

export const OpsItemCategorySchema = z
  .string()
  .regex(/^(?!\s*$).+/)
  .min(1)
  .max(64)

export type OpsItemCategory = z.infer<typeof OpsItemCategorySchema>

export const OpsItemSeveritySchema = z
  .string()
  .regex(/^(?!\s*$).+/)
  .min(1)
  .max(64)

export type OpsItemSeverity = z.infer<typeof OpsItemSeveritySchema>

export const OpsItemAccountIdSchema = z.string().regex(/^[0-9]{12}$/)

export type OpsItemAccountId = z.infer<typeof OpsItemAccountIdSchema>

export const CreateOpsItemRequestSchema = z.object({
  Description: z.intersection(
    OpsItemDescriptionSchema,
    z.any().meta({ description: 'Information about the OpsItem. ' }),
  ),
  OpsItemType: z
    .intersection(
      OpsItemTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of OpsItem to create. Systems Manager supports the following types of OpsItems:</p> <ul> <li> <p> <code>/aws/issue</code> </p> <p>This type of OpsItem is used for default OpsItems created by OpsCenter. </p> </li> <li> <p> <code>/aws/changerequest</code> </p> <p>This type of OpsItem is used by Change Manager for reviewing and approving or rejecting change requests. </p> </li> <li> <p> <code>/aws/insights</code> </p> <p>This type of OpsItem is used by OpsCenter for aggregating and reporting on duplicate OpsItems. </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  OperationalData: z
    .intersection(
      OpsItemOperationalDataSchema,
      z
        .any()
        .meta({
          description:
            '<p>Operational data is custom data that provides useful reference details about the OpsItem. For example, you can specify log files, error strings, license keys, troubleshooting tips, or other relevant data. You enter operational data as key-value pairs. The key has a maximum length of 128 characters. The value has a maximum size of 20 KB.</p> <important> <p>Operational data keys <i>can\'t</i> begin with the following: <code>amazon</code>, <code>aws</code>, <code>amzn</code>, <code>ssm</code>, <code>/amazon</code>, <code>/aws</code>, <code>/amzn</code>, <code>/ssm</code>.</p> </important> <p>You can choose to make the data searchable by other users in the account or you can restrict search access. Searchable data means that all users with access to the OpsItem Overview page (as provided by the <a>DescribeOpsItems</a> API operation) can view and search on the specified data. Operational data that isn\'t searchable is only viewable by users who have access to the OpsItem (as provided by the <a>GetOpsItem</a> API operation).</p> <p>Use the <code>/aws/resources</code> key in OperationalData to specify a related resource in the request. Use the <code>/aws/automations</code> key in OperationalData to associate an Automation runbook with the OpsItem. To view Amazon Web Services CLI example commands that use these keys, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/OpsCenter-manually-create-OpsItems.html">Creating OpsItems manually</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  Notifications: z
    .intersection(
      OpsItemNotificationsSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of an SNS topic where notifications are sent when this OpsItem is edited or changed.',
        }),
    )
    .exactOptional(),
  Priority: z
    .intersection(
      OpsItemPrioritySchema,
      z
        .any()
        .meta({
          description:
            'The importance of this OpsItem in relation to other OpsItems in the system.',
        }),
    )
    .exactOptional(),
  RelatedOpsItems: z
    .intersection(
      RelatedOpsItemsSchema,
      z
        .any()
        .meta({
          description:
            'One or more OpsItems that share something in common with the current OpsItems. For example, related OpsItems can include OpsItems with similar error messages, impacted resources, or statuses for the impacted resource.',
        }),
    )
    .exactOptional(),
  Source: z.intersection(
    OpsItemSourceSchema,
    z
      .any()
      .meta({
        description:
          "<p>The origin of the OpsItem, such as Amazon EC2 or Systems Manager.</p> <note> <p>The source name can't contain the following strings: <code>aws</code>, <code>amazon</code>, and <code>amzn</code>. </p> </note>",
      }),
  ),
  Title: z.intersection(
    OpsItemTitleSchema,
    z
      .any()
      .meta({
        description:
          'A short heading that describes the nature of the OpsItem and the impacted resource.',
      }),
  ),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            '<p>Optional metadata that you assign to a resource.</p> <p>Tags use a key-value pair. For example:</p> <p> <code>Key=Department,Value=Finance</code> </p> <important> <p>To add tags to a new OpsItem, a user must have IAM permissions for both the <code>ssm:CreateOpsItems</code> operation and the <code>ssm:AddTagsToResource</code> operation. To add tags to an existing OpsItem, use the <a>AddTagsToResource</a> operation.</p> </important>',
        }),
    )
    .exactOptional(),
  Category: z
    .intersection(
      OpsItemCategorySchema,
      z.any().meta({ description: 'Specify a category to assign to an OpsItem. ' }),
    )
    .exactOptional(),
  Severity: z
    .intersection(
      OpsItemSeveritySchema,
      z.any().meta({ description: 'Specify a severity to assign to an OpsItem.' }),
    )
    .exactOptional(),
  ActualStartTime: z
    .intersection(
      DateTimeSchema,
      z
        .any()
        .meta({
          description:
            'The time a runbook workflow started. Currently reported only for the OpsItem type <code>/aws/changerequest</code>.',
        }),
    )
    .exactOptional(),
  ActualEndTime: z
    .intersection(
      DateTimeSchema,
      z
        .any()
        .meta({
          description:
            'The time a runbook workflow ended. Currently reported only for the OpsItem type <code>/aws/changerequest</code>.',
        }),
    )
    .exactOptional(),
  PlannedStartTime: z
    .intersection(
      DateTimeSchema,
      z
        .any()
        .meta({
          description:
            'The time specified in a change request for a runbook workflow to start. Currently supported only for the OpsItem type <code>/aws/changerequest</code>.',
        }),
    )
    .exactOptional(),
  PlannedEndTime: z
    .intersection(
      DateTimeSchema,
      z
        .any()
        .meta({
          description:
            'The time specified in a change request for a runbook workflow to end. Currently supported only for the OpsItem type <code>/aws/changerequest</code>.',
        }),
    )
    .exactOptional(),
  AccountId: z
    .intersection(
      OpsItemAccountIdSchema,
      z
        .any()
        .meta({
          description:
            'The target Amazon Web Services account where you want to create an OpsItem. To make this call, your account must be configured to work with OpsItems across accounts. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/OpsCenter-setup.html">Set up OpsCenter</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
        }),
    )
    .exactOptional(),
})

export type CreateOpsItemRequest = z.infer<typeof CreateOpsItemRequestSchema>

export const OpsItemAlreadyExistsExceptionSchema = z.any()

export type OpsItemAlreadyExistsException = z.infer<typeof OpsItemAlreadyExistsExceptionSchema>

export const OpsItemAccessDeniedExceptionSchema = z.any()

export type OpsItemAccessDeniedException = z.infer<typeof OpsItemAccessDeniedExceptionSchema>

export const OpsMetadataArnSchema = z
  .string()
  .regex(
    /arn:(aws[a-zA-Z-]*)?:ssm:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:opsmetadata\/([a-zA-Z0-9-_\.\/]*)/,
  )
  .min(1)
  .max(1011)

export type OpsMetadataArn = z.infer<typeof OpsMetadataArnSchema>

export const CreateOpsMetadataResultSchema = z.object({
  OpsMetadataArn: z
    .intersection(
      OpsMetadataArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the OpsMetadata Object or blob created by the call.',
        }),
    )
    .exactOptional(),
})

export type CreateOpsMetadataResult = z.infer<typeof CreateOpsMetadataResultSchema>

export const OpsMetadataResourceIdSchema = z
  .string()
  .regex(/^(?!\s*$).+/)
  .min(1)
  .max(1024)

export type OpsMetadataResourceId = z.infer<typeof OpsMetadataResourceIdSchema>

export const MetadataValueStringSchema = z.string().min(1).max(4096)

export type MetadataValueString = z.infer<typeof MetadataValueStringSchema>

export const MetadataValueSchema = z
  .object({
    Value: z
      .intersection(
        MetadataValueStringSchema,
        z
          .any()
          .meta({ description: 'Metadata value to assign to an Application Manager application.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Metadata to assign to an Application Manager application.' })

export type MetadataValue = z.infer<typeof MetadataValueSchema>

export const MetadataMapSchema = z.record(z.string(), MetadataValueSchema)

export type MetadataMap = z.infer<typeof MetadataMapSchema>

export const CreateOpsMetadataRequestSchema = z.object({
  ResourceId: z.intersection(
    OpsMetadataResourceIdSchema,
    z.any().meta({ description: 'A resource ID for a new Application Manager application.' }),
  ),
  Metadata: z
    .intersection(
      MetadataMapSchema,
      z.any().meta({ description: 'Metadata for a new Application Manager application. ' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            '<p>Optional metadata that you assign to a resource. You can specify a maximum of five tags for an OpsMetadata object. Tags enable you to categorize a resource in different ways, such as by purpose, owner, or environment. For example, you might want to tag an OpsMetadata object to identify an environment or target Amazon Web Services Region. In this case, you could specify the following key-value pairs:</p> <ul> <li> <p> <code>Key=Environment,Value=Production</code> </p> </li> <li> <p> <code>Key=Region,Value=us-east-2</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type CreateOpsMetadataRequest = z.infer<typeof CreateOpsMetadataRequestSchema>

export const OpsMetadataAlreadyExistsExceptionSchema = z.any()

export type OpsMetadataAlreadyExistsException = z.infer<
  typeof OpsMetadataAlreadyExistsExceptionSchema
>

export const OpsMetadataTooManyUpdatesExceptionSchema = z.any()

export type OpsMetadataTooManyUpdatesException = z.infer<
  typeof OpsMetadataTooManyUpdatesExceptionSchema
>

export const OpsMetadataInvalidArgumentExceptionSchema = z.any()

export type OpsMetadataInvalidArgumentException = z.infer<
  typeof OpsMetadataInvalidArgumentExceptionSchema
>

export const OpsMetadataLimitExceededExceptionSchema = z.any()

export type OpsMetadataLimitExceededException = z.infer<
  typeof OpsMetadataLimitExceededExceptionSchema
>

export const BaselineIdSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_\-:\/]{20,128}$/)
  .min(20)
  .max(128)

export type BaselineId = z.infer<typeof BaselineIdSchema>

export const CreatePatchBaselineResultSchema = z.object({
  BaselineId: z
    .intersection(
      BaselineIdSchema,
      z.any().meta({ description: 'The ID of the created patch baseline.' }),
    )
    .exactOptional(),
})

export type CreatePatchBaselineResult = z.infer<typeof CreatePatchBaselineResultSchema>

export const OperatingSystemSchema = z.enum([
  'WINDOWS',
  'AMAZON_LINUX',
  'AMAZON_LINUX_2',
  'AMAZON_LINUX_2022',
  'UBUNTU',
  'REDHAT_ENTERPRISE_LINUX',
  'SUSE',
  'CENTOS',
  'ORACLE_LINUX',
  'DEBIAN',
  'MACOS',
  'RASPBIAN',
  'ROCKY_LINUX',
  'ALMA_LINUX',
  'AMAZON_LINUX_2023',
])

export type OperatingSystem = z.infer<typeof OperatingSystemSchema>

export const BaselineNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_\-.]{3,128}$/)
  .min(3)
  .max(128)

export type BaselineName = z.infer<typeof BaselineNameSchema>

export const PatchFilterKeySchema = z.enum([
  'ARCH',
  'ADVISORY_ID',
  'BUGZILLA_ID',
  'PATCH_SET',
  'PRODUCT',
  'PRODUCT_FAMILY',
  'CLASSIFICATION',
  'CVE_ID',
  'EPOCH',
  'MSRC_SEVERITY',
  'NAME',
  'PATCH_ID',
  'SECTION',
  'PRIORITY',
  'REPOSITORY',
  'RELEASE',
  'SEVERITY',
  'SECURITY',
  'VERSION',
])

export type PatchFilterKey = z.infer<typeof PatchFilterKeySchema>

export const PatchFilterValueSchema = z.string().min(1).max(64)

export type PatchFilterValue = z.infer<typeof PatchFilterValueSchema>

export const PatchFilterValueListSchema = z.array(PatchFilterValueSchema).min(1).max(20)

export type PatchFilterValueList = z.infer<typeof PatchFilterValueListSchema>

export const PatchFilterSchema = z
  .object({
    Key: z.intersection(
      PatchFilterKeySchema,
      z
        .any()
        .meta({
          description:
            '<p>The key for the filter.</p> <p>Run the <a>DescribePatchProperties</a> command to view lists of valid keys for each operating system type.</p>',
        }),
    ),
    Values: z.intersection(
      PatchFilterValueListSchema,
      z
        .any()
        .meta({
          description:
            '<p>The value for the filter key.</p> <p>Run the <a>DescribePatchProperties</a> command to view lists of valid values for each key based on operating system type.</p>',
        }),
    ),
  })
  .meta({
    description:
      '<p> Defines which patches should be included in a patch baseline.</p> <p>A patch filter consists of a key and a set of values. The filter key is a patch property. For example, the available filter keys for <code>WINDOWS</code> are <code>PATCH_SET</code>, <code>PRODUCT</code>, <code>PRODUCT_FAMILY</code>, <code>CLASSIFICATION</code>, and <code>MSRC_SEVERITY</code>.</p> <p>The filter values define a matching criterion for the patch property indicated by the key. For example, if the filter key is <code>PRODUCT</code> and the filter values are <code>["Office 2013", "Office 2016"]</code>, then the filter accepts all patches where product name is either "Office 2013" or "Office 2016". The filter values can be exact values for the patch property given as a key, or a wildcard (*), which matches all values.</p> <p>You can view lists of valid values for the patch properties by running the <code>DescribePatchProperties</code> command. For information about which patch properties can be used with each major operating system, see <a>DescribePatchProperties</a>.</p>',
  })

export type PatchFilter = z.infer<typeof PatchFilterSchema>

export const PatchFilterListSchema = z.array(PatchFilterSchema).min(0).max(4)

export type PatchFilterList = z.infer<typeof PatchFilterListSchema>

export const PatchFilterGroupSchema = z
  .object({
    PatchFilters: z.intersection(
      PatchFilterListSchema,
      z.any().meta({ description: 'The set of patch filters that make up the group.' }),
    ),
  })
  .meta({ description: 'A set of patch filters, typically used for approval rules.' })

export type PatchFilterGroup = z.infer<typeof PatchFilterGroupSchema>

export const PatchComplianceLevelSchema = z.enum([
  'CRITICAL',
  'HIGH',
  'MEDIUM',
  'LOW',
  'INFORMATIONAL',
  'UNSPECIFIED',
])

export type PatchComplianceLevel = z.infer<typeof PatchComplianceLevelSchema>

export const ApproveAfterDaysSchema = z.int().min(0).max(360)

export type ApproveAfterDays = z.infer<typeof ApproveAfterDaysSchema>

export const PatchStringDateTimeSchema = z.string().min(1).max(10)

export type PatchStringDateTime = z.infer<typeof PatchStringDateTimeSchema>

export const PatchRuleSchema = z
  .object({
    PatchFilterGroup: z.intersection(
      PatchFilterGroupSchema,
      z
        .any()
        .meta({ description: 'The patch filter group that defines the criteria for the rule.' }),
    ),
    ComplianceLevel: z
      .intersection(
        PatchComplianceLevelSchema,
        z
          .any()
          .meta({
            description:
              'A compliance severity level for all approved patches in a patch baseline.',
          }),
      )
      .exactOptional(),
    ApproveAfterDays: z
      .intersection(
        ApproveAfterDaysSchema,
        z
          .any()
          .meta({
            description:
              'The number of days after the release date of each patch matched by the rule that the patch is marked as approved in the patch baseline. For example, a value of <code>7</code> means that patches are approved seven days after they are released. Not supported on Debian Server or Ubuntu Server.',
          }),
      )
      .exactOptional(),
    ApproveUntilDate: z
      .intersection(
        PatchStringDateTimeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The cutoff date for auto approval of released patches. Any patches released on or before this date are installed automatically. Not supported on Debian Server or Ubuntu Server.</p> <p>Enter dates in the format <code>YYYY-MM-DD</code>. For example, <code>2021-12-31</code>.</p>',
          }),
      )
      .exactOptional(),
    EnableNonSecurity: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'For managed nodes identified by the approval rule filters, enables a patch baseline to apply non-security updates available in the specified repository. The default value is <code>false</code>. Applies to Linux managed nodes only.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Defines an approval rule for a patch baseline.' })

export type PatchRule = z.infer<typeof PatchRuleSchema>

export const PatchRuleListSchema = z.array(PatchRuleSchema).min(0).max(10)

export type PatchRuleList = z.infer<typeof PatchRuleListSchema>

export const PatchRuleGroupSchema = z
  .object({
    PatchRules: z.intersection(
      PatchRuleListSchema,
      z.any().meta({ description: 'The rules that make up the rule group.' }),
    ),
  })
  .meta({ description: 'A set of rules defining the approval rules for a patch baseline.' })

export type PatchRuleGroup = z.infer<typeof PatchRuleGroupSchema>

export const PatchIdSchema = z.string().min(1).max(100)

export type PatchId = z.infer<typeof PatchIdSchema>

export const PatchIdListSchema = z.array(PatchIdSchema).min(0).max(50)

export type PatchIdList = z.infer<typeof PatchIdListSchema>

export const PatchActionSchema = z.enum(['ALLOW_AS_DEPENDENCY', 'BLOCK'])

export type PatchAction = z.infer<typeof PatchActionSchema>

export const BaselineDescriptionSchema = z.string().min(1).max(1024)

export type BaselineDescription = z.infer<typeof BaselineDescriptionSchema>

export const PatchSourceNameSchema = z.string().regex(/^[a-zA-Z0-9_\-.]{3,50}$/)

export type PatchSourceName = z.infer<typeof PatchSourceNameSchema>

export const PatchSourceProductSchema = z.string().min(1).max(128)

export type PatchSourceProduct = z.infer<typeof PatchSourceProductSchema>

export const PatchSourceProductListSchema = z.array(PatchSourceProductSchema).min(1).max(20)

export type PatchSourceProductList = z.infer<typeof PatchSourceProductListSchema>

export const PatchSourceConfigurationSchema = z.string().min(1).max(1024)

export type PatchSourceConfiguration = z.infer<typeof PatchSourceConfigurationSchema>

export const PatchSourceSchema = z
  .object({
    Name: z.intersection(
      PatchSourceNameSchema,
      z.any().meta({ description: 'The name specified to identify the patch source.' }),
    ),
    Products: z.intersection(
      PatchSourceProductListSchema,
      z
        .any()
        .meta({
          description:
            'The specific operating system versions a patch repository applies to, such as "Ubuntu16.04", "AmazonLinux2016.09", "RedhatEnterpriseLinux7.2" or "Suse12.7". For lists of supported product values, see <a>PatchFilter</a>.',
        }),
    ),
    Configuration: z.intersection(
      PatchSourceConfigurationSchema,
      z
        .any()
        .meta({
          description:
            '<p>The value of the yum repo configuration. For example:</p> <p> <code>[main]</code> </p> <p> <code>name=MyCustomRepository</code> </p> <p> <code>baseurl=https://my-custom-repository</code> </p> <p> <code>enabled=1</code> </p> <note> <p>For information about other options available for your yum repository configuration, see <a href="https://man7.org/linux/man-pages/man5/dnf.conf.5.html">dnf.conf(5)</a>.</p> </note>',
        }),
    ),
  })
  .meta({
    description:
      'Information about the patches to use to update the managed nodes, including target operating systems and source repository. Applies to Linux managed nodes only.',
  })

export type PatchSource = z.infer<typeof PatchSourceSchema>

export const PatchSourceListSchema = z.array(PatchSourceSchema).min(0).max(20)

export type PatchSourceList = z.infer<typeof PatchSourceListSchema>

export const CreatePatchBaselineRequestSchema = z.object({
  OperatingSystem: z
    .intersection(
      OperatingSystemSchema,
      z
        .any()
        .meta({
          description:
            'Defines the operating system the patch baseline applies to. The default value is <code>WINDOWS</code>.',
        }),
    )
    .exactOptional(),
  Name: z.intersection(
    BaselineNameSchema,
    z.any().meta({ description: 'The name of the patch baseline.' }),
  ),
  GlobalFilters: z
    .intersection(
      PatchFilterGroupSchema,
      z
        .any()
        .meta({ description: 'A set of global filters used to include patches in the baseline.' }),
    )
    .exactOptional(),
  ApprovalRules: z
    .intersection(
      PatchRuleGroupSchema,
      z.any().meta({ description: 'A set of rules used to include patches in the baseline.' }),
    )
    .exactOptional(),
  ApprovedPatches: z
    .intersection(
      PatchIdListSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of explicitly approved patches for the baseline.</p> <p>For information about accepted formats for lists of approved patches and rejected patches, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager-approved-rejected-package-name-formats.html">About package name formats for approved and rejected patch lists</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  ApprovedPatchesComplianceLevel: z
    .intersection(
      PatchComplianceLevelSchema,
      z
        .any()
        .meta({
          description:
            'Defines the compliance level for approved patches. When an approved patch is reported as missing, this value describes the severity of the compliance violation. The default value is <code>UNSPECIFIED</code>.',
        }),
    )
    .exactOptional(),
  ApprovedPatchesEnableNonSecurity: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether the list of approved patches includes non-security updates that should be applied to the managed nodes. The default value is <code>false</code>. Applies to Linux managed nodes only.',
        }),
    )
    .exactOptional(),
  RejectedPatches: z
    .intersection(
      PatchIdListSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of explicitly rejected patches for the baseline.</p> <p>For information about accepted formats for lists of approved patches and rejected patches, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager-approved-rejected-package-name-formats.html">About package name formats for approved and rejected patch lists</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  RejectedPatchesAction: z
    .intersection(
      PatchActionSchema,
      z
        .any()
        .meta({
          description:
            "<p>The action for Patch Manager to take on patches included in the <code>RejectedPackages</code> list.</p> <ul> <li> <p> <b> <code>ALLOW_AS_DEPENDENCY</code> </b>: A package in the <code>Rejected</code> patches list is installed only if it is a dependency of another package. It is considered compliant with the patch baseline, and its status is reported as <code>InstalledOther</code>. This is the default action if no option is specified.</p> </li> <li> <p> <b> <code>BLOCK</code> </b>: Packages in the <code>RejectedPatches</code> list, and packages that include them as dependencies, aren't installed under any circumstances. If a package was installed before it was added to the Rejected patches list, it is considered non-compliant with the patch baseline, and its status is reported as <code>InstalledRejected</code>.</p> </li> </ul>",
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      BaselineDescriptionSchema,
      z.any().meta({ description: 'A description of the patch baseline.' }),
    )
    .exactOptional(),
  Sources: z
    .intersection(
      PatchSourceListSchema,
      z
        .any()
        .meta({
          description:
            'Information about the patches to use to update the managed nodes, including target operating systems and source repositories. Applies to Linux managed nodes only.',
        }),
    )
    .exactOptional(),
  ClientToken: z
    .intersection(
      ClientTokenSchema,
      z.any().meta({ description: 'User-provided idempotency token.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            '<p>Optional metadata that you assign to a resource. Tags enable you to categorize a resource in different ways, such as by purpose, owner, or environment. For example, you might want to tag a patch baseline to identify the severity level of patches it specifies and the operating system family it applies to. In this case, you could specify the following key-value pairs:</p> <ul> <li> <p> <code>Key=PatchSeverity,Value=Critical</code> </p> </li> <li> <p> <code>Key=OS,Value=Windows</code> </p> </li> </ul> <note> <p>To add tags to an existing patch baseline, use the <a>AddTagsToResource</a> operation.</p> </note>',
        }),
    )
    .exactOptional(),
})

export type CreatePatchBaselineRequest = z.infer<typeof CreatePatchBaselineRequestSchema>

export const CreateResourceDataSyncResultSchema = z.object({})

export type CreateResourceDataSyncResult = z.infer<typeof CreateResourceDataSyncResultSchema>

export const ResourceDataSyncNameSchema = z.string().min(1).max(64)

export type ResourceDataSyncName = z.infer<typeof ResourceDataSyncNameSchema>

export const ResourceDataSyncS3BucketNameSchema = z.string().min(1).max(2048)

export type ResourceDataSyncS3BucketName = z.infer<typeof ResourceDataSyncS3BucketNameSchema>

export const ResourceDataSyncS3PrefixSchema = z.string().min(1).max(256)

export type ResourceDataSyncS3Prefix = z.infer<typeof ResourceDataSyncS3PrefixSchema>

export const ResourceDataSyncS3FormatSchema = z.literal('JsonSerDe')

export type ResourceDataSyncS3Format = z.infer<typeof ResourceDataSyncS3FormatSchema>

export const ResourceDataSyncS3RegionSchema = z.string().min(1).max(64)

export type ResourceDataSyncS3Region = z.infer<typeof ResourceDataSyncS3RegionSchema>

export const ResourceDataSyncAWSKMSKeyARNSchema = z
  .string()
  .regex(/arn:.*/)
  .min(1)
  .max(512)

export type ResourceDataSyncAWSKMSKeyARN = z.infer<typeof ResourceDataSyncAWSKMSKeyARNSchema>

export const ResourceDataSyncDestinationDataSharingTypeSchema = z.string().min(1).max(64)

export type ResourceDataSyncDestinationDataSharingType = z.infer<
  typeof ResourceDataSyncDestinationDataSharingTypeSchema
>

export const ResourceDataSyncDestinationDataSharingSchema = z
  .object({
    DestinationDataSharingType: z
      .intersection(
        ResourceDataSyncDestinationDataSharingTypeSchema,
        z
          .any()
          .meta({
            description: 'The sharing data type. Only <code>Organization</code> is supported.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Synchronize Amazon Web Services Systems Manager Inventory data from multiple Amazon Web Services accounts defined in Organizations to a centralized Amazon S3 bucket. Data is synchronized to individual key prefixes in the central bucket. Each key prefix represents a different Amazon Web Services account ID.',
  })

export type ResourceDataSyncDestinationDataSharing = z.infer<
  typeof ResourceDataSyncDestinationDataSharingSchema
>

export const ResourceDataSyncS3DestinationSchema = z
  .object({
    BucketName: z.intersection(
      ResourceDataSyncS3BucketNameSchema,
      z
        .any()
        .meta({ description: 'The name of the S3 bucket where the aggregated data is stored.' }),
    ),
    Prefix: z
      .intersection(
        ResourceDataSyncS3PrefixSchema,
        z.any().meta({ description: 'An Amazon S3 prefix for the bucket.' }),
      )
      .exactOptional(),
    SyncFormat: z.intersection(
      ResourceDataSyncS3FormatSchema,
      z
        .any()
        .meta({
          description:
            'A supported sync format. The following format is currently supported: JsonSerDe',
        }),
    ),
    Region: z.intersection(
      ResourceDataSyncS3RegionSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services Region with the S3 bucket targeted by the resource data sync.',
        }),
    ),
    AWSKMSKeyARN: z
      .intersection(
        ResourceDataSyncAWSKMSKeyARNSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of an encryption key for a destination in Amazon S3. Must belong to the same Region as the destination S3 bucket.',
          }),
      )
      .exactOptional(),
    DestinationDataSharing: z
      .intersection(
        ResourceDataSyncDestinationDataSharingSchema,
        z
          .any()
          .meta({
            description:
              'Enables destination data sharing. By default, this field is <code>null</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the target S3 bucket for the resource data sync.' })

export type ResourceDataSyncS3Destination = z.infer<typeof ResourceDataSyncS3DestinationSchema>

export const ResourceDataSyncTypeSchema = z.string().min(1).max(64)

export type ResourceDataSyncType = z.infer<typeof ResourceDataSyncTypeSchema>

export const ResourceDataSyncSourceTypeSchema = z.string().min(1).max(64)

export type ResourceDataSyncSourceType = z.infer<typeof ResourceDataSyncSourceTypeSchema>

export const ResourceDataSyncOrganizationSourceTypeSchema = z.string().min(1).max(64)

export type ResourceDataSyncOrganizationSourceType = z.infer<
  typeof ResourceDataSyncOrganizationSourceTypeSchema
>

export const ResourceDataSyncOrganizationalUnitIdSchema = z
  .string()
  .regex(/^ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$/)
  .min(1)
  .max(128)

export type ResourceDataSyncOrganizationalUnitId = z.infer<
  typeof ResourceDataSyncOrganizationalUnitIdSchema
>

export const ResourceDataSyncOrganizationalUnitSchema = z
  .object({
    OrganizationalUnitId: z
      .intersection(
        ResourceDataSyncOrganizationalUnitIdSchema,
        z.any().meta({ description: 'The Organizations unit ID data source for the sync.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The Organizations organizational unit data source for the sync.' })

export type ResourceDataSyncOrganizationalUnit = z.infer<
  typeof ResourceDataSyncOrganizationalUnitSchema
>

export const ResourceDataSyncOrganizationalUnitListSchema = z
  .array(ResourceDataSyncOrganizationalUnitSchema)
  .min(1)
  .max(1000)

export type ResourceDataSyncOrganizationalUnitList = z.infer<
  typeof ResourceDataSyncOrganizationalUnitListSchema
>

export const ResourceDataSyncAwsOrganizationsSourceSchema = z
  .object({
    OrganizationSourceType: z.intersection(
      ResourceDataSyncOrganizationSourceTypeSchema,
      z
        .any()
        .meta({
          description:
            'If an Amazon Web Services organization is present, this is either <code>OrganizationalUnits</code> or <code>EntireOrganization</code>. For <code>OrganizationalUnits</code>, the data is aggregated from a set of organization units. For <code>EntireOrganization</code>, the data is aggregated from the entire Amazon Web Services organization.',
        }),
    ),
    OrganizationalUnits: z
      .intersection(
        ResourceDataSyncOrganizationalUnitListSchema,
        z.any().meta({ description: 'The Organizations organization units included in the sync.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Information about the <code>AwsOrganizationsSource</code> resource data sync source. A sync source of this type can synchronize data from Organizations or, if an Amazon Web Services organization isn't present, from multiple Amazon Web Services Regions.",
  })

export type ResourceDataSyncAwsOrganizationsSource = z.infer<
  typeof ResourceDataSyncAwsOrganizationsSourceSchema
>

export const ResourceDataSyncSourceRegionSchema = z.string().min(1).max(64)

export type ResourceDataSyncSourceRegion = z.infer<typeof ResourceDataSyncSourceRegionSchema>

export const ResourceDataSyncSourceRegionListSchema = z.array(ResourceDataSyncSourceRegionSchema)

export type ResourceDataSyncSourceRegionList = z.infer<
  typeof ResourceDataSyncSourceRegionListSchema
>

export const ResourceDataSyncIncludeFutureRegionsSchema = z.boolean()

export type ResourceDataSyncIncludeFutureRegions = z.infer<
  typeof ResourceDataSyncIncludeFutureRegionsSchema
>

export const ResourceDataSyncEnableAllOpsDataSourcesSchema = z.boolean()

export type ResourceDataSyncEnableAllOpsDataSources = z.infer<
  typeof ResourceDataSyncEnableAllOpsDataSourcesSchema
>

export const ResourceDataSyncSourceSchema = z
  .object({
    SourceType: z.intersection(
      ResourceDataSyncSourceTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of data source for the resource data sync. <code>SourceType</code> is either <code>AwsOrganizations</code> (if an organization is present in Organizations) or <code>SingleAccountMultiRegions</code>.',
        }),
    ),
    AwsOrganizationsSource: z
      .intersection(
        ResourceDataSyncAwsOrganizationsSourceSchema,
        z
          .any()
          .meta({
            description:
              'Information about the <code>AwsOrganizationsSource</code> resource data sync source. A sync source of this type can synchronize data from Organizations.',
          }),
      )
      .exactOptional(),
    SourceRegions: z.intersection(
      ResourceDataSyncSourceRegionListSchema,
      z
        .any()
        .meta({
          description:
            'The <code>SyncSource</code> Amazon Web Services Regions included in the resource data sync.',
        }),
    ),
    IncludeFutureRegions: z
      .intersection(
        ResourceDataSyncIncludeFutureRegionsSchema,
        z
          .any()
          .meta({
            description:
              'Whether to automatically synchronize and aggregate data from new Amazon Web Services Regions when those Regions come online.',
          }),
      )
      .exactOptional(),
    EnableAllOpsDataSources: z
      .intersection(
        ResourceDataSyncEnableAllOpsDataSourcesSchema,
        z
          .any()
          .meta({
            description:
              'When you create a resource data sync, if you choose one of the Organizations options, then Systems Manager automatically enables all OpsData sources in the selected Amazon Web Services Regions for all Amazon Web Services accounts in your organization (or in the selected organization units). For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/Explorer-resouce-data-sync-multiple-accounts-and-regions.html">About multiple account and Region resource data syncs</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Information about the source of the data included in the resource data sync.',
  })

export type ResourceDataSyncSource = z.infer<typeof ResourceDataSyncSourceSchema>

export const CreateResourceDataSyncRequestSchema = z.object({
  SyncName: z.intersection(
    ResourceDataSyncNameSchema,
    z.any().meta({ description: 'A name for the configuration.' }),
  ),
  S3Destination: z
    .intersection(
      ResourceDataSyncS3DestinationSchema,
      z
        .any()
        .meta({
          description:
            'Amazon S3 configuration details for the sync. This parameter is required if the <code>SyncType</code> value is SyncToDestination.',
        }),
    )
    .exactOptional(),
  SyncType: z
    .intersection(
      ResourceDataSyncTypeSchema,
      z
        .any()
        .meta({
          description:
            'Specify <code>SyncToDestination</code> to create a resource data sync that synchronizes data to an S3 bucket for Inventory. If you specify <code>SyncToDestination</code>, you must provide a value for <code>S3Destination</code>. Specify <code>SyncFromSource</code> to synchronize data from a single account and multiple Regions, or multiple Amazon Web Services accounts and Amazon Web Services Regions, as listed in Organizations for Explorer. If you specify <code>SyncFromSource</code>, you must provide a value for <code>SyncSource</code>. The default value is <code>SyncToDestination</code>.',
        }),
    )
    .exactOptional(),
  SyncSource: z
    .intersection(
      ResourceDataSyncSourceSchema,
      z
        .any()
        .meta({
          description:
            'Specify information about the data sources to synchronize. This parameter is required if the <code>SyncType</code> value is SyncFromSource.',
        }),
    )
    .exactOptional(),
})

export type CreateResourceDataSyncRequest = z.infer<typeof CreateResourceDataSyncRequestSchema>

export const ResourceDataSyncCountExceededExceptionSchema = z.any()

export type ResourceDataSyncCountExceededException = z.infer<
  typeof ResourceDataSyncCountExceededExceptionSchema
>

export const ResourceDataSyncAlreadyExistsExceptionSchema = z.any()

export type ResourceDataSyncAlreadyExistsException = z.infer<
  typeof ResourceDataSyncAlreadyExistsExceptionSchema
>

export const ResourceDataSyncInvalidConfigurationExceptionSchema = z.any()

export type ResourceDataSyncInvalidConfigurationException = z.infer<
  typeof ResourceDataSyncInvalidConfigurationExceptionSchema
>

export const DeleteActivationResultSchema = z.object({})

export type DeleteActivationResult = z.infer<typeof DeleteActivationResultSchema>

export const DeleteActivationRequestSchema = z.object({
  ActivationId: z.intersection(
    ActivationIdSchema,
    z.any().meta({ description: 'The ID of the activation that you want to delete.' }),
  ),
})

export type DeleteActivationRequest = z.infer<typeof DeleteActivationRequestSchema>

export const InvalidActivationIdSchema = z.any()

export type InvalidActivationId = z.infer<typeof InvalidActivationIdSchema>

export const InvalidActivationSchema = z.any()

export type InvalidActivation = z.infer<typeof InvalidActivationSchema>

export const DeleteAssociationResultSchema = z.object({})

export type DeleteAssociationResult = z.infer<typeof DeleteAssociationResultSchema>

export const DeleteAssociationRequestSchema = z.object({
  Name: z
    .intersection(DocumentARNSchema, z.any().meta({ description: 'The name of the SSM document.' }))
    .exactOptional(),
  InstanceId: z
    .intersection(
      InstanceIdSchema,
      z
        .any()
        .meta({
          description:
            "<p>The managed node ID.</p> <note> <p> <code>InstanceId</code> has been deprecated. To specify a managed node ID for an association, use the <code>Targets</code> parameter. Requests that include the parameter <code>InstanceID</code> with Systems Manager documents (SSM documents) that use schema version 2.0 or later will fail. In addition, if you use the parameter <code>InstanceId</code>, you can't use the parameters <code>AssociationName</code>, <code>DocumentVersion</code>, <code>MaxErrors</code>, <code>MaxConcurrency</code>, <code>OutputLocation</code>, or <code>ScheduleExpression</code>. To use these parameters, you must use the <code>Targets</code> parameter.</p> </note>",
        }),
    )
    .exactOptional(),
  AssociationId: z
    .intersection(
      AssociationIdSchema,
      z.any().meta({ description: 'The association ID that you want to delete.' }),
    )
    .exactOptional(),
})

export type DeleteAssociationRequest = z.infer<typeof DeleteAssociationRequestSchema>

export const AssociationDoesNotExistSchema = z.any()

export type AssociationDoesNotExist = z.infer<typeof AssociationDoesNotExistSchema>

export const DeleteDocumentResultSchema = z.object({})

export type DeleteDocumentResult = z.infer<typeof DeleteDocumentResultSchema>

export const DeleteDocumentRequestSchema = z.object({
  Name: z.intersection(
    DocumentNameSchema,
    z.any().meta({ description: 'The name of the document.' }),
  ),
  DocumentVersion: z
    .intersection(
      DocumentVersionSchema,
      z
        .any()
        .meta({
          description:
            'The version of the document that you want to delete. If not provided, all versions of the document are deleted.',
        }),
    )
    .exactOptional(),
  VersionName: z
    .intersection(
      DocumentVersionNameSchema,
      z
        .any()
        .meta({
          description:
            'The version name of the document that you want to delete. If not provided, all versions of the document are deleted.',
        }),
    )
    .exactOptional(),
  Force: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Some SSM document types require that you specify a <code>Force</code> flag before you can delete the document. For example, you must specify a <code>Force</code> flag to delete a document of type <code>ApplicationConfigurationSchema</code>. You can restrict access to the <code>Force</code> flag in an Identity and Access Management (IAM) policy.',
        }),
    )
    .exactOptional(),
})

export type DeleteDocumentRequest = z.infer<typeof DeleteDocumentRequestSchema>

export const InvalidDocumentOperationSchema = z.any()

export type InvalidDocumentOperation = z.infer<typeof InvalidDocumentOperationSchema>

export const AssociatedInstancesSchema = z.any()

export type AssociatedInstances = z.infer<typeof AssociatedInstancesSchema>

export const UUIDSchema = z
  .string()
  .regex(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/)

export type UUID = z.infer<typeof UUIDSchema>

export const InventoryItemTypeNameSchema = z
  .string()
  .regex(/^(AWS|Custom):.*$/)
  .min(1)
  .max(100)

export type InventoryItemTypeName = z.infer<typeof InventoryItemTypeNameSchema>

export const TotalCountSchema = z.int()

export type TotalCount = z.infer<typeof TotalCountSchema>

export const RemainingCountSchema = z.int()

export type RemainingCount = z.infer<typeof RemainingCountSchema>

export const InventoryItemSchemaVersionSchema = z.string().regex(/^([0-9]{1,6})(\.[0-9]{1,6})$/)

export type InventoryItemSchemaVersion = z.infer<typeof InventoryItemSchemaVersionSchema>

export const ResourceCountSchema = z.int()

export type ResourceCount = z.infer<typeof ResourceCountSchema>

export const InventoryDeletionSummaryItemSchema = z
  .object({
    Version: z
      .intersection(
        InventoryItemSchemaVersionSchema,
        z.any().meta({ description: 'The inventory type version.' }),
      )
      .exactOptional(),
    Count: z
      .intersection(
        ResourceCountSchema,
        z.any().meta({ description: 'A count of the number of deleted items.' }),
      )
      .exactOptional(),
    RemainingCount: z
      .intersection(
        RemainingCountSchema,
        z.any().meta({ description: 'The remaining number of items to delete.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Either a count, remaining count, or a version number in a delete inventory summary.',
  })

export type InventoryDeletionSummaryItem = z.infer<typeof InventoryDeletionSummaryItemSchema>

export const InventoryDeletionSummaryItemsSchema = z.array(InventoryDeletionSummaryItemSchema)

export type InventoryDeletionSummaryItems = z.infer<typeof InventoryDeletionSummaryItemsSchema>

export const InventoryDeletionSummarySchema = z
  .object({
    TotalCount: z
      .intersection(
        TotalCountSchema,
        z
          .any()
          .meta({
            description:
              "The total number of items to delete. This count doesn't change during the delete operation.",
          }),
      )
      .exactOptional(),
    RemainingCount: z
      .intersection(
        RemainingCountSchema,
        z.any().meta({ description: 'Remaining number of items to delete.' }),
      )
      .exactOptional(),
    SummaryItems: z
      .intersection(
        InventoryDeletionSummaryItemsSchema,
        z.any().meta({ description: 'A list of counts and versions for deleted items.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the delete operation.' })

export type InventoryDeletionSummary = z.infer<typeof InventoryDeletionSummarySchema>

export const DeleteInventoryResultSchema = z.object({
  DeletionId: z
    .intersection(
      UUIDSchema,
      z
        .any()
        .meta({
          description:
            'Every <code>DeleteInventory</code> operation is assigned a unique ID. This option returns a unique ID. You can use this ID to query the status of a delete operation. This option is useful for ensuring that a delete operation has completed before you begin other operations. ',
        }),
    )
    .exactOptional(),
  TypeName: z
    .intersection(
      InventoryItemTypeNameSchema,
      z
        .any()
        .meta({ description: 'The name of the inventory data type specified in the request.' }),
    )
    .exactOptional(),
  DeletionSummary: z
    .intersection(
      InventoryDeletionSummarySchema,
      z
        .any()
        .meta({
          description:
            'A summary of the delete operation. For more information about this summary, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-inventory-custom.html#sysman-inventory-delete-summary">Deleting custom inventory</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
        }),
    )
    .exactOptional(),
})

export type DeleteInventoryResult = z.infer<typeof DeleteInventoryResultSchema>

export const InventorySchemaDeleteOptionSchema = z.enum(['DisableSchema', 'DeleteSchema'])

export type InventorySchemaDeleteOption = z.infer<typeof InventorySchemaDeleteOptionSchema>

export const DryRunSchema = z.boolean()

export type DryRun = z.infer<typeof DryRunSchema>

export const DeleteInventoryRequestSchema = z.object({
  TypeName: z.intersection(
    InventoryItemTypeNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the custom inventory type for which you want to delete either all previously collected data or the inventory type itself. ',
      }),
  ),
  SchemaDeleteOption: z
    .intersection(
      InventorySchemaDeleteOptionSchema,
      z
        .any()
        .meta({
          description:
            "<p>Use the <code>SchemaDeleteOption</code> to delete a custom inventory type (schema). If you don't choose this option, the system only deletes existing inventory data associated with the custom inventory type. Choose one of the following options:</p> <p>DisableSchema: If you choose this option, the system ignores all inventory data for the specified version, and any earlier versions. To enable this schema again, you must call the <code>PutInventory</code> operation for a version greater than the disabled version.</p> <p>DeleteSchema: This option deletes the specified custom type from the Inventory service. You can recreate the schema later, if you want.</p>",
        }),
    )
    .exactOptional(),
  DryRun: z
    .intersection(
      DryRunSchema,
      z
        .any()
        .meta({
          description:
            'Use this option to view a summary of the deletion request without deleting any data or the data type. This option is useful when you only want to understand what will be deleted. Once you validate that the data to be deleted is what you intend to delete, you can run the same command without specifying the <code>DryRun</code> option.',
        }),
    )
    .exactOptional(),
  ClientToken: z
    .intersection(UUIDSchema, z.any().meta({ description: 'User-provided idempotency token.' }))
    .exactOptional(),
})

export type DeleteInventoryRequest = z.infer<typeof DeleteInventoryRequestSchema>

export const InvalidTypeNameExceptionSchema = z.any()

export type InvalidTypeNameException = z.infer<typeof InvalidTypeNameExceptionSchema>

export const InvalidOptionExceptionSchema = z.any()

export type InvalidOptionException = z.infer<typeof InvalidOptionExceptionSchema>

export const InvalidDeleteInventoryParametersExceptionSchema = z.any()

export type InvalidDeleteInventoryParametersException = z.infer<
  typeof InvalidDeleteInventoryParametersExceptionSchema
>

export const InvalidInventoryRequestExceptionSchema = z.any()

export type InvalidInventoryRequestException = z.infer<
  typeof InvalidInventoryRequestExceptionSchema
>

export const DeleteMaintenanceWindowResultSchema = z.object({
  WindowId: z
    .intersection(
      MaintenanceWindowIdSchema,
      z.any().meta({ description: 'The ID of the deleted maintenance window.' }),
    )
    .exactOptional(),
})

export type DeleteMaintenanceWindowResult = z.infer<typeof DeleteMaintenanceWindowResultSchema>

export const DeleteMaintenanceWindowRequestSchema = z.object({
  WindowId: z.intersection(
    MaintenanceWindowIdSchema,
    z.any().meta({ description: 'The ID of the maintenance window to delete.' }),
  ),
})

export type DeleteMaintenanceWindowRequest = z.infer<typeof DeleteMaintenanceWindowRequestSchema>

export const DeleteOpsMetadataResultSchema = z.object({})

export type DeleteOpsMetadataResult = z.infer<typeof DeleteOpsMetadataResultSchema>

export const DeleteOpsMetadataRequestSchema = z.object({
  OpsMetadataArn: z.intersection(
    OpsMetadataArnSchema,
    z
      .any()
      .meta({ description: 'The Amazon Resource Name (ARN) of an OpsMetadata Object to delete.' }),
  ),
})

export type DeleteOpsMetadataRequest = z.infer<typeof DeleteOpsMetadataRequestSchema>

export const OpsMetadataNotFoundExceptionSchema = z.any()

export type OpsMetadataNotFoundException = z.infer<typeof OpsMetadataNotFoundExceptionSchema>

export const DeleteParameterResultSchema = z.object({})

export type DeleteParameterResult = z.infer<typeof DeleteParameterResultSchema>

export const PSParameterNameSchema = z.string().min(1).max(2048)

export type PSParameterName = z.infer<typeof PSParameterNameSchema>

export const DeleteParameterRequestSchema = z.object({
  Name: z.intersection(
    PSParameterNameSchema,
    z.any().meta({ description: 'The name of the parameter to delete.' }),
  ),
})

export type DeleteParameterRequest = z.infer<typeof DeleteParameterRequestSchema>

export const ParameterNotFoundSchema = z.any()

export type ParameterNotFound = z.infer<typeof ParameterNotFoundSchema>

export const ParameterNameListSchema = z.array(PSParameterNameSchema).min(1).max(10)

export type ParameterNameList = z.infer<typeof ParameterNameListSchema>

export const DeleteParametersResultSchema = z.object({
  DeletedParameters: z
    .intersection(
      ParameterNameListSchema,
      z.any().meta({ description: 'The names of the deleted parameters.' }),
    )
    .exactOptional(),
  InvalidParameters: z
    .intersection(
      ParameterNameListSchema,
      z
        .any()
        .meta({
          description:
            "The names of parameters that weren't deleted because the parameters aren't valid.",
        }),
    )
    .exactOptional(),
})

export type DeleteParametersResult = z.infer<typeof DeleteParametersResultSchema>

export const DeleteParametersRequestSchema = z.object({
  Names: z.intersection(
    ParameterNameListSchema,
    z
      .any()
      .meta({
        description:
          'The names of the parameters to delete. After deleting a parameter, wait for at least 30 seconds to create a parameter with the same name.',
      }),
  ),
})

export type DeleteParametersRequest = z.infer<typeof DeleteParametersRequestSchema>

export const DeletePatchBaselineResultSchema = z.object({
  BaselineId: z
    .intersection(
      BaselineIdSchema,
      z.any().meta({ description: 'The ID of the deleted patch baseline.' }),
    )
    .exactOptional(),
})

export type DeletePatchBaselineResult = z.infer<typeof DeletePatchBaselineResultSchema>

export const DeletePatchBaselineRequestSchema = z.object({
  BaselineId: z.intersection(
    BaselineIdSchema,
    z.any().meta({ description: 'The ID of the patch baseline to delete.' }),
  ),
})

export type DeletePatchBaselineRequest = z.infer<typeof DeletePatchBaselineRequestSchema>

export const ResourceInUseExceptionSchema = z.any()

export type ResourceInUseException = z.infer<typeof ResourceInUseExceptionSchema>

export const DeleteResourceDataSyncResultSchema = z.object({})

export type DeleteResourceDataSyncResult = z.infer<typeof DeleteResourceDataSyncResultSchema>

export const DeleteResourceDataSyncRequestSchema = z.object({
  SyncName: z.intersection(
    ResourceDataSyncNameSchema,
    z.any().meta({ description: 'The name of the configuration to delete.' }),
  ),
  SyncType: z
    .intersection(
      ResourceDataSyncTypeSchema,
      z.any().meta({ description: 'Specify the type of resource data sync to delete.' }),
    )
    .exactOptional(),
})

export type DeleteResourceDataSyncRequest = z.infer<typeof DeleteResourceDataSyncRequestSchema>

export const ResourceDataSyncNotFoundExceptionSchema = z.any()

export type ResourceDataSyncNotFoundException = z.infer<
  typeof ResourceDataSyncNotFoundExceptionSchema
>

export const DeleteResourcePolicyResponseSchema = z.object({})

export type DeleteResourcePolicyResponse = z.infer<typeof DeleteResourcePolicyResponseSchema>

export const ResourceArnStringSchema = z.string().min(20).max(2048)

export type ResourceArnString = z.infer<typeof ResourceArnStringSchema>

export const PolicyIdSchema = z.string()

export type PolicyId = z.infer<typeof PolicyIdSchema>

export const PolicyHashSchema = z.string()

export type PolicyHash = z.infer<typeof PolicyHashSchema>

export const DeleteResourcePolicyRequestSchema = z.object({
  ResourceArn: z.intersection(
    ResourceArnStringSchema,
    z
      .any()
      .meta({
        description:
          'Amazon Resource Name (ARN) of the resource to which the policies are attached.',
      }),
  ),
  PolicyId: z.intersection(PolicyIdSchema, z.any().meta({ description: 'The policy ID.' })),
  PolicyHash: z.intersection(
    PolicyHashSchema,
    z
      .any()
      .meta({
        description:
          'ID of the current policy version. The hash helps to prevent multiple calls from attempting to overwrite a policy.',
      }),
  ),
})

export type DeleteResourcePolicyRequest = z.infer<typeof DeleteResourcePolicyRequestSchema>

export const ResourcePolicyInvalidParameterExceptionSchema = z.any()

export type ResourcePolicyInvalidParameterException = z.infer<
  typeof ResourcePolicyInvalidParameterExceptionSchema
>

export const ResourcePolicyConflictExceptionSchema = z.any()

export type ResourcePolicyConflictException = z.infer<typeof ResourcePolicyConflictExceptionSchema>

export const DeregisterManagedInstanceResultSchema = z.object({})

export type DeregisterManagedInstanceResult = z.infer<typeof DeregisterManagedInstanceResultSchema>

export const ManagedInstanceIdSchema = z
  .string()
  .regex(/(^mi-[0-9a-f]{17}$)|(^eks_c:[0-9A-Za-z][A-Za-z0-9\-_]{0,99}_\w{17}$)/)
  .min(20)
  .max(124)

export type ManagedInstanceId = z.infer<typeof ManagedInstanceIdSchema>

export const DeregisterManagedInstanceRequestSchema = z.object({
  InstanceId: z.intersection(
    ManagedInstanceIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID assigned to the managed node when you registered it using the activation process. ',
      }),
  ),
})

export type DeregisterManagedInstanceRequest = z.infer<
  typeof DeregisterManagedInstanceRequestSchema
>

export const PatchGroupSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(256)

export type PatchGroup = z.infer<typeof PatchGroupSchema>

export const DeregisterPatchBaselineForPatchGroupResultSchema = z.object({
  BaselineId: z
    .intersection(
      BaselineIdSchema,
      z
        .any()
        .meta({
          description: 'The ID of the patch baseline the patch group was deregistered from.',
        }),
    )
    .exactOptional(),
  PatchGroup: z
    .intersection(
      PatchGroupSchema,
      z
        .any()
        .meta({ description: 'The name of the patch group deregistered from the patch baseline.' }),
    )
    .exactOptional(),
})

export type DeregisterPatchBaselineForPatchGroupResult = z.infer<
  typeof DeregisterPatchBaselineForPatchGroupResultSchema
>

export const DeregisterPatchBaselineForPatchGroupRequestSchema = z.object({
  BaselineId: z.intersection(
    BaselineIdSchema,
    z
      .any()
      .meta({ description: 'The ID of the patch baseline to deregister the patch group from.' }),
  ),
  PatchGroup: z.intersection(
    PatchGroupSchema,
    z
      .any()
      .meta({
        description:
          'The name of the patch group that should be deregistered from the patch baseline.',
      }),
  ),
})

export type DeregisterPatchBaselineForPatchGroupRequest = z.infer<
  typeof DeregisterPatchBaselineForPatchGroupRequestSchema
>

export const MaintenanceWindowTargetIdSchema = z
  .string()
  .regex(/^[0-9a-fA-F]{8}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{12}$/)
  .length(36)

export type MaintenanceWindowTargetId = z.infer<typeof MaintenanceWindowTargetIdSchema>

export const DeregisterTargetFromMaintenanceWindowResultSchema = z.object({
  WindowId: z
    .intersection(
      MaintenanceWindowIdSchema,
      z
        .any()
        .meta({ description: 'The ID of the maintenance window the target was removed from.' }),
    )
    .exactOptional(),
  WindowTargetId: z
    .intersection(
      MaintenanceWindowTargetIdSchema,
      z.any().meta({ description: 'The ID of the removed target definition.' }),
    )
    .exactOptional(),
})

export type DeregisterTargetFromMaintenanceWindowResult = z.infer<
  typeof DeregisterTargetFromMaintenanceWindowResultSchema
>

export const DeregisterTargetFromMaintenanceWindowRequestSchema = z.object({
  WindowId: z.intersection(
    MaintenanceWindowIdSchema,
    z
      .any()
      .meta({ description: 'The ID of the maintenance window the target should be removed from.' }),
  ),
  WindowTargetId: z.intersection(
    MaintenanceWindowTargetIdSchema,
    z.any().meta({ description: 'The ID of the target definition to remove.' }),
  ),
  Safe: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "The system checks if the target is being referenced by a task. If the target is being referenced, the system returns an error and doesn't deregister the target from the maintenance window.",
        }),
    )
    .exactOptional(),
})

export type DeregisterTargetFromMaintenanceWindowRequest = z.infer<
  typeof DeregisterTargetFromMaintenanceWindowRequestSchema
>

export const TargetInUseExceptionSchema = z.any()

export type TargetInUseException = z.infer<typeof TargetInUseExceptionSchema>

export const MaintenanceWindowTaskIdSchema = z
  .string()
  .regex(/^[0-9a-fA-F]{8}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{12}$/)
  .length(36)

export type MaintenanceWindowTaskId = z.infer<typeof MaintenanceWindowTaskIdSchema>

export const DeregisterTaskFromMaintenanceWindowResultSchema = z.object({
  WindowId: z
    .intersection(
      MaintenanceWindowIdSchema,
      z.any().meta({ description: 'The ID of the maintenance window the task was removed from.' }),
    )
    .exactOptional(),
  WindowTaskId: z
    .intersection(
      MaintenanceWindowTaskIdSchema,
      z.any().meta({ description: 'The ID of the task removed from the maintenance window.' }),
    )
    .exactOptional(),
})

export type DeregisterTaskFromMaintenanceWindowResult = z.infer<
  typeof DeregisterTaskFromMaintenanceWindowResultSchema
>

export const DeregisterTaskFromMaintenanceWindowRequestSchema = z.object({
  WindowId: z.intersection(
    MaintenanceWindowIdSchema,
    z
      .any()
      .meta({ description: 'The ID of the maintenance window the task should be removed from.' }),
  ),
  WindowTaskId: z.intersection(
    MaintenanceWindowTaskIdSchema,
    z.any().meta({ description: 'The ID of the task to remove from the maintenance window.' }),
  ),
})

export type DeregisterTaskFromMaintenanceWindowRequest = z.infer<
  typeof DeregisterTaskFromMaintenanceWindowRequestSchema
>

export const RegistrationsCountSchema = z.int().min(1).max(1000)

export type RegistrationsCount = z.infer<typeof RegistrationsCountSchema>

export const CreatedDateSchema = z.iso.datetime({ offset: true })

export type CreatedDate = z.infer<typeof CreatedDateSchema>

export const ActivationSchema = z
  .object({
    ActivationId: z
      .intersection(
        ActivationIdSchema,
        z
          .any()
          .meta({
            description: 'The ID created by Systems Manager when you submitted the activation.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        ActivationDescriptionSchema,
        z.any().meta({ description: 'A user defined description of the activation.' }),
      )
      .exactOptional(),
    DefaultInstanceName: z
      .intersection(
        DefaultInstanceNameSchema,
        z.any().meta({ description: 'A name for the managed node when it is created.' }),
      )
      .exactOptional(),
    IamRole: z
      .intersection(
        IamRoleSchema,
        z
          .any()
          .meta({
            description:
              'The Identity and Access Management (IAM) role to assign to the managed node.',
          }),
      )
      .exactOptional(),
    RegistrationLimit: z
      .intersection(
        RegistrationLimitSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of managed nodes that can be registered using this activation.',
          }),
      )
      .exactOptional(),
    RegistrationsCount: z
      .intersection(
        RegistrationsCountSchema,
        z
          .any()
          .meta({
            description: 'The number of managed nodes already registered with this activation.',
          }),
      )
      .exactOptional(),
    ExpirationDate: z
      .intersection(
        ExpirationDateSchema,
        z
          .any()
          .meta({
            description:
              'The date when this activation can no longer be used to register managed nodes.',
          }),
      )
      .exactOptional(),
    Expired: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether or not the activation is expired.' }),
      )
      .exactOptional(),
    CreatedDate: z
      .intersection(
        CreatedDateSchema,
        z.any().meta({ description: 'The date the activation was created.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'Tags assigned to the activation.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An activation registers one or more on-premises servers or virtual machines (VMs) with Amazon Web Services so that you can configure those servers or VMs using Run Command. A server or VM that has been registered with Amazon Web Services Systems Manager is called a managed node.',
  })

export type Activation = z.infer<typeof ActivationSchema>

export const ActivationListSchema = z.array(ActivationSchema)

export type ActivationList = z.infer<typeof ActivationListSchema>

export const NextTokenSchema = z.string()

export type NextToken = z.infer<typeof NextTokenSchema>

export const DescribeActivationsResultSchema = z.object({
  ActivationList: z
    .intersection(
      ActivationListSchema,
      z.any().meta({ description: 'A list of activations for your Amazon Web Services account.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. Use this token to get the next set of results. ',
        }),
    )
    .exactOptional(),
})

export type DescribeActivationsResult = z.infer<typeof DescribeActivationsResultSchema>

export const DescribeActivationsFilterKeysSchema = z.enum([
  'ActivationIds',
  'DefaultInstanceName',
  'IamRole',
])

export type DescribeActivationsFilterKeys = z.infer<typeof DescribeActivationsFilterKeysSchema>

export const StringListSchema = z.array(StringSchema)

export type StringList = z.infer<typeof StringListSchema>

export const DescribeActivationsFilterSchema = z
  .object({
    FilterKey: z
      .intersection(
        DescribeActivationsFilterKeysSchema,
        z.any().meta({ description: 'The name of the filter.' }),
      )
      .exactOptional(),
    FilterValues: z
      .intersection(StringListSchema, z.any().meta({ description: 'The filter values.' }))
      .exactOptional(),
  })
  .meta({ description: 'Filter for the DescribeActivation API.' })

export type DescribeActivationsFilter = z.infer<typeof DescribeActivationsFilterSchema>

export const DescribeActivationsFilterListSchema = z.array(DescribeActivationsFilterSchema)

export type DescribeActivationsFilterList = z.infer<typeof DescribeActivationsFilterListSchema>

export const MaxResultsSchema = z.int().min(1).max(50)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const DescribeActivationsRequestSchema = z.object({
  Filters: z
    .intersection(
      DescribeActivationsFilterListSchema,
      z.any().meta({ description: 'A filter to view information about your activations.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description: 'A token to start the list. Use this token to get the next set of results. ',
        }),
    )
    .exactOptional(),
})

export type DescribeActivationsRequest = z.infer<typeof DescribeActivationsRequestSchema>

export const InvalidFilterSchema = z.any()

export type InvalidFilter = z.infer<typeof InvalidFilterSchema>

export const InvalidNextTokenSchema = z.any()

export type InvalidNextToken = z.infer<typeof InvalidNextTokenSchema>

export const DescribeAssociationResultSchema = z.object({
  AssociationDescription: z
    .intersection(
      AssociationDescriptionSchema,
      z.any().meta({ description: 'Information about the association.' }),
    )
    .exactOptional(),
})

export type DescribeAssociationResult = z.infer<typeof DescribeAssociationResultSchema>

export const DescribeAssociationRequestSchema = z.object({
  Name: z
    .intersection(DocumentARNSchema, z.any().meta({ description: 'The name of the SSM document.' }))
    .exactOptional(),
  InstanceId: z
    .intersection(InstanceIdSchema, z.any().meta({ description: 'The managed node ID.' }))
    .exactOptional(),
  AssociationId: z
    .intersection(
      AssociationIdSchema,
      z.any().meta({ description: 'The association ID for which you want information.' }),
    )
    .exactOptional(),
  AssociationVersion: z
    .intersection(
      AssociationVersionSchema,
      z
        .any()
        .meta({
          description:
            'Specify the association version to retrieve. To view the latest version, either specify <code>$LATEST</code> for this parameter, or omit this parameter. To view a list of all associations for a managed node, use <a>ListAssociations</a>. To get a list of versions for a specific association, use <a>ListAssociationVersions</a>. ',
        }),
    )
    .exactOptional(),
})

export type DescribeAssociationRequest = z.infer<typeof DescribeAssociationRequestSchema>

export const InvalidAssociationVersionSchema = z.any()

export type InvalidAssociationVersion = z.infer<typeof InvalidAssociationVersionSchema>

export const AssociationExecutionIdSchema = z
  .string()
  .regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)

export type AssociationExecutionId = z.infer<typeof AssociationExecutionIdSchema>

export const AssociationResourceIdSchema = z.string().min(1).max(100)

export type AssociationResourceId = z.infer<typeof AssociationResourceIdSchema>

export const AssociationResourceTypeSchema = z.string().min(1).max(50)

export type AssociationResourceType = z.infer<typeof AssociationResourceTypeSchema>

export const OutputSourceIdSchema = z.string().length(36)

export type OutputSourceId = z.infer<typeof OutputSourceIdSchema>

export const OutputSourceTypeSchema = z.string()

export type OutputSourceType = z.infer<typeof OutputSourceTypeSchema>

export const OutputSourceSchema = z
  .object({
    OutputSourceId: z
      .intersection(
        OutputSourceIdSchema,
        z
          .any()
          .meta({
            description: 'The ID of the output source, for example the URL of an S3 bucket.',
          }),
      )
      .exactOptional(),
    OutputSourceType: z
      .intersection(
        OutputSourceTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of source where the association execution details are stored, for example, Amazon S3.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Information about the source where the association execution details are stored.',
  })

export type OutputSource = z.infer<typeof OutputSourceSchema>

export const AssociationExecutionTargetSchema = z
  .object({
    AssociationId: z
      .intersection(AssociationIdSchema, z.any().meta({ description: 'The association ID.' }))
      .exactOptional(),
    AssociationVersion: z
      .intersection(
        AssociationVersionSchema,
        z.any().meta({ description: 'The association version.' }),
      )
      .exactOptional(),
    ExecutionId: z
      .intersection(
        AssociationExecutionIdSchema,
        z.any().meta({ description: 'The execution ID.' }),
      )
      .exactOptional(),
    ResourceId: z
      .intersection(
        AssociationResourceIdSchema,
        z
          .any()
          .meta({
            description:
              'The resource ID, for example, the managed node ID where the association ran.',
          }),
      )
      .exactOptional(),
    ResourceType: z
      .intersection(
        AssociationResourceTypeSchema,
        z.any().meta({ description: 'The resource type, for example, EC2.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StatusNameSchema,
        z.any().meta({ description: 'The association execution status.' }),
      )
      .exactOptional(),
    DetailedStatus: z
      .intersection(
        StatusNameSchema,
        z.any().meta({ description: 'Detailed information about the execution status.' }),
      )
      .exactOptional(),
    LastExecutionDate: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date of the last execution.' }),
      )
      .exactOptional(),
    OutputSource: z
      .intersection(
        OutputSourceSchema,
        z.any().meta({ description: 'The location where the association details are saved.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Includes information about the specified association execution.' })

export type AssociationExecutionTarget = z.infer<typeof AssociationExecutionTargetSchema>

export const AssociationExecutionTargetsListSchema = z.array(AssociationExecutionTargetSchema)

export type AssociationExecutionTargetsList = z.infer<typeof AssociationExecutionTargetsListSchema>

export const DescribeAssociationExecutionTargetsResultSchema = z.object({
  AssociationExecutionTargets: z
    .intersection(
      AssociationExecutionTargetsListSchema,
      z.any().meta({ description: 'Information about the execution.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. Use this token to get the next set of results.',
        }),
    )
    .exactOptional(),
})

export type DescribeAssociationExecutionTargetsResult = z.infer<
  typeof DescribeAssociationExecutionTargetsResultSchema
>

export const AssociationExecutionTargetsFilterKeySchema = z.enum([
  'Status',
  'ResourceId',
  'ResourceType',
])

export type AssociationExecutionTargetsFilterKey = z.infer<
  typeof AssociationExecutionTargetsFilterKeySchema
>

export const AssociationExecutionTargetsFilterValueSchema = z.string().min(1)

export type AssociationExecutionTargetsFilterValue = z.infer<
  typeof AssociationExecutionTargetsFilterValueSchema
>

export const AssociationExecutionTargetsFilterSchema = z
  .object({
    Key: z.intersection(
      AssociationExecutionTargetsFilterKeySchema,
      z.any().meta({ description: 'The key value used in the request.' }),
    ),
    Value: z.intersection(
      AssociationExecutionTargetsFilterValueSchema,
      z.any().meta({ description: 'The value specified for the key.' }),
    ),
  })
  .meta({ description: 'Filters for the association execution.' })

export type AssociationExecutionTargetsFilter = z.infer<
  typeof AssociationExecutionTargetsFilterSchema
>

export const AssociationExecutionTargetsFilterListSchema = z
  .array(AssociationExecutionTargetsFilterSchema)
  .min(1)

export type AssociationExecutionTargetsFilterList = z.infer<
  typeof AssociationExecutionTargetsFilterListSchema
>

export const DescribeAssociationExecutionTargetsRequestSchema = z.object({
  AssociationId: z.intersection(
    AssociationIdSchema,
    z
      .any()
      .meta({
        description:
          'The association ID that includes the execution for which you want to view details.',
      }),
  ),
  ExecutionId: z.intersection(
    AssociationExecutionIdSchema,
    z.any().meta({ description: 'The execution ID for which you want to view details.' }),
  ),
  Filters: z
    .intersection(
      AssociationExecutionTargetsFilterListSchema,
      z
        .any()
        .meta({
          description:
            '<p>Filters for the request. You can specify the following filters and values.</p> <p>Status (EQUAL)</p> <p>ResourceId (EQUAL)</p> <p>ResourceType (EQUAL)</p>',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description: 'A token to start the list. Use this token to get the next set of results. ',
        }),
    )
    .exactOptional(),
})

export type DescribeAssociationExecutionTargetsRequest = z.infer<
  typeof DescribeAssociationExecutionTargetsRequestSchema
>

export const AssociationExecutionDoesNotExistSchema = z.any()

export type AssociationExecutionDoesNotExist = z.infer<
  typeof AssociationExecutionDoesNotExistSchema
>

export const ResourceCountByStatusSchema = z.string()

export type ResourceCountByStatus = z.infer<typeof ResourceCountByStatusSchema>

export const AssociationExecutionSchema = z
  .object({
    AssociationId: z
      .intersection(AssociationIdSchema, z.any().meta({ description: 'The association ID.' }))
      .exactOptional(),
    AssociationVersion: z
      .intersection(
        AssociationVersionSchema,
        z.any().meta({ description: 'The association version.' }),
      )
      .exactOptional(),
    ExecutionId: z
      .intersection(
        AssociationExecutionIdSchema,
        z.any().meta({ description: 'The execution ID for the association.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StatusNameSchema,
        z.any().meta({ description: 'The status of the association execution.' }),
      )
      .exactOptional(),
    DetailedStatus: z
      .intersection(
        StatusNameSchema,
        z.any().meta({ description: 'Detailed status information about the execution.' }),
      )
      .exactOptional(),
    CreatedTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The time the execution started.' }),
      )
      .exactOptional(),
    LastExecutionDate: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date of the last execution.' }),
      )
      .exactOptional(),
    ResourceCountByStatus: z
      .intersection(
        ResourceCountByStatusSchema,
        z
          .any()
          .meta({
            description:
              'An aggregate status of the resources in the execution based on the status type.',
          }),
      )
      .exactOptional(),
    AlarmConfiguration: AlarmConfigurationSchema.exactOptional(),
    TriggeredAlarms: z
      .intersection(
        AlarmStateInformationListSchema,
        z
          .any()
          .meta({ description: 'The CloudWatch alarms that were invoked by the association.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Includes information about the specified association.' })

export type AssociationExecution = z.infer<typeof AssociationExecutionSchema>

export const AssociationExecutionsListSchema = z.array(AssociationExecutionSchema)

export type AssociationExecutionsList = z.infer<typeof AssociationExecutionsListSchema>

export const DescribeAssociationExecutionsResultSchema = z.object({
  AssociationExecutions: z
    .intersection(
      AssociationExecutionsListSchema,
      z.any().meta({ description: 'A list of the executions for the specified association ID.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. Use this token to get the next set of results.',
        }),
    )
    .exactOptional(),
})

export type DescribeAssociationExecutionsResult = z.infer<
  typeof DescribeAssociationExecutionsResultSchema
>

export const AssociationExecutionFilterKeySchema = z.enum(['ExecutionId', 'Status', 'CreatedTime'])

export type AssociationExecutionFilterKey = z.infer<typeof AssociationExecutionFilterKeySchema>

export const AssociationExecutionFilterValueSchema = z.string().min(1)

export type AssociationExecutionFilterValue = z.infer<typeof AssociationExecutionFilterValueSchema>

export const AssociationFilterOperatorTypeSchema = z.enum(['EQUAL', 'LESS_THAN', 'GREATER_THAN'])

export type AssociationFilterOperatorType = z.infer<typeof AssociationFilterOperatorTypeSchema>

export const AssociationExecutionFilterSchema = z
  .object({
    Key: z.intersection(
      AssociationExecutionFilterKeySchema,
      z.any().meta({ description: 'The key value used in the request.' }),
    ),
    Value: z.intersection(
      AssociationExecutionFilterValueSchema,
      z.any().meta({ description: 'The value specified for the key.' }),
    ),
    Type: z.intersection(
      AssociationFilterOperatorTypeSchema,
      z.any().meta({ description: 'The filter type specified in the request.' }),
    ),
  })
  .meta({ description: 'Filters used in the request.' })

export type AssociationExecutionFilter = z.infer<typeof AssociationExecutionFilterSchema>

export const AssociationExecutionFilterListSchema = z.array(AssociationExecutionFilterSchema).min(1)

export type AssociationExecutionFilterList = z.infer<typeof AssociationExecutionFilterListSchema>

export const DescribeAssociationExecutionsRequestSchema = z.object({
  AssociationId: z.intersection(
    AssociationIdSchema,
    z
      .any()
      .meta({
        description: 'The association ID for which you want to view execution history details.',
      }),
  ),
  Filters: z
    .intersection(
      AssociationExecutionFilterListSchema,
      z
        .any()
        .meta({
          description:
            '<p>Filters for the request. You can specify the following filters and values.</p> <p>ExecutionId (EQUAL)</p> <p>Status (EQUAL)</p> <p>CreatedTime (EQUAL, GREATER_THAN, LESS_THAN)</p>',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description: 'A token to start the list. Use this token to get the next set of results. ',
        }),
    )
    .exactOptional(),
})

export type DescribeAssociationExecutionsRequest = z.infer<
  typeof DescribeAssociationExecutionsRequestSchema
>

export const AutomationExecutionIdSchema = z.string().length(36)

export type AutomationExecutionId = z.infer<typeof AutomationExecutionIdSchema>

export const AutomationExecutionStatusSchema = z.enum([
  'Pending',
  'InProgress',
  'Waiting',
  'Success',
  'TimedOut',
  'Cancelling',
  'Cancelled',
  'Failed',
  'PendingApproval',
  'Approved',
  'Rejected',
  'Scheduled',
  'RunbookInProgress',
  'PendingChangeCalendarOverride',
  'ChangeCalendarOverrideApproved',
  'ChangeCalendarOverrideRejected',
  'CompletedWithSuccess',
  'CompletedWithFailure',
])

export type AutomationExecutionStatus = z.infer<typeof AutomationExecutionStatusSchema>

export const AutomationParameterValueSchema = z.string().min(1).max(512)

export type AutomationParameterValue = z.infer<typeof AutomationParameterValueSchema>

export const AutomationParameterValueListSchema = z
  .array(AutomationParameterValueSchema)
  .min(0)
  .max(50)

export type AutomationParameterValueList = z.infer<typeof AutomationParameterValueListSchema>

export const AutomationParameterMapSchema = z.record(z.string(), AutomationParameterValueListSchema)

export type AutomationParameterMap = z.infer<typeof AutomationParameterMapSchema>

export const ExecutionModeSchema = z.enum(['Auto', 'Interactive'])

export type ExecutionMode = z.infer<typeof ExecutionModeSchema>

export const AutomationParameterKeySchema = z.string().min(1).max(50)

export type AutomationParameterKey = z.infer<typeof AutomationParameterKeySchema>

export const TargetParameterListSchema = z.array(ParameterValueSchema)

export type TargetParameterList = z.infer<typeof TargetParameterListSchema>

export const ResolvedTargetsSchema = z
  .object({
    ParameterValues: z
      .intersection(
        TargetParameterListSchema,
        z
          .any()
          .meta({
            description:
              'A list of parameter values sent to targets that resolved during the Automation execution.',
          }),
      )
      .exactOptional(),
    Truncated: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A boolean value indicating whether the resolved target list is truncated.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about targets that resolved during the Automation execution.' })

export type ResolvedTargets = z.infer<typeof ResolvedTargetsSchema>

export const AutomationTypeSchema = z.enum(['CrossAccount', 'Local'])

export type AutomationType = z.infer<typeof AutomationTypeSchema>

export const AutomationSubtypeSchema = z.literal('ChangeRequest')

export type AutomationSubtype = z.infer<typeof AutomationSubtypeSchema>

export const RunbookSchema = z
  .object({
    DocumentName: z.intersection(
      DocumentARNSchema,
      z
        .any()
        .meta({ description: 'The name of the Automation runbook used in a runbook workflow.' }),
    ),
    DocumentVersion: z
      .intersection(
        DocumentVersionSchema,
        z
          .any()
          .meta({
            description: 'The version of the Automation runbook used in a runbook workflow.',
          }),
      )
      .exactOptional(),
    Parameters: z
      .intersection(
        AutomationParameterMapSchema,
        z
          .any()
          .meta({
            description:
              'The key-value map of execution parameters, which were supplied when calling <code>StartChangeRequestExecution</code>.',
          }),
      )
      .exactOptional(),
    TargetParameterName: z
      .intersection(
        AutomationParameterKeySchema,
        z
          .any()
          .meta({
            description:
              'The name of the parameter used as the target resource for the rate-controlled runbook workflow. Required if you specify <code>Targets</code>. ',
          }),
      )
      .exactOptional(),
    Targets: z
      .intersection(
        TargetsSchema,
        z
          .any()
          .meta({
            description:
              'A key-value mapping to target resources that the runbook operation performs tasks on. Required if you specify <code>TargetParameterName</code>.',
          }),
      )
      .exactOptional(),
    TargetMaps: z
      .intersection(
        TargetMapsSchema,
        z
          .any()
          .meta({
            description:
              "A key-value mapping of runbook parameters to target resources. Both Targets and TargetMaps can't be specified together.",
          }),
      )
      .exactOptional(),
    MaxConcurrency: z
      .intersection(
        MaxConcurrencySchema,
        z
          .any()
          .meta({
            description:
              'The <code>MaxConcurrency</code> value specified by the user when the operation started, indicating the maximum number of resources that the runbook operation can run on at the same time.',
          }),
      )
      .exactOptional(),
    MaxErrors: z
      .intersection(
        MaxErrorsSchema,
        z
          .any()
          .meta({
            description:
              'The <code>MaxErrors</code> value specified by the user when the execution started, indicating the maximum number of errors that can occur during the operation before the updates are stopped or rolled back.',
          }),
      )
      .exactOptional(),
    TargetLocations: z
      .intersection(
        TargetLocationsSchema,
        z
          .any()
          .meta({
            description:
              'Information about the Amazon Web Services Regions and Amazon Web Services accounts targeted by the current Runbook operation.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>Information about an Automation runbook used in a runbook workflow in Change Manager.</p> <note> <p>The Automation runbooks specified for the runbook workflow can't run until all required approvals for the change request have been received.</p> </note>",
  })

export type Runbook = z.infer<typeof RunbookSchema>

export const RunbooksSchema = z.array(RunbookSchema).length(1)

export type Runbooks = z.infer<typeof RunbooksSchema>

export const ChangeRequestNameSchema = z.string().min(1).max(1024)

export type ChangeRequestName = z.infer<typeof ChangeRequestNameSchema>

export const AutomationExecutionMetadataSchema = z
  .object({
    AutomationExecutionId: z
      .intersection(AutomationExecutionIdSchema, z.any().meta({ description: 'The execution ID.' }))
      .exactOptional(),
    DocumentName: z
      .intersection(
        DocumentNameSchema,
        z.any().meta({ description: 'The name of the Automation runbook used during execution.' }),
      )
      .exactOptional(),
    DocumentVersion: z
      .intersection(
        DocumentVersionSchema,
        z.any().meta({ description: 'The document version used during the execution.' }),
      )
      .exactOptional(),
    AutomationExecutionStatus: z
      .intersection(
        AutomationExecutionStatusSchema,
        z.any().meta({ description: 'The status of the execution.' }),
      )
      .exactOptional(),
    ExecutionStartTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The time the execution started.' }),
      )
      .exactOptional(),
    ExecutionEndTime: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description:
              "The time the execution finished. This isn't populated if the execution is still in progress.",
          }),
      )
      .exactOptional(),
    ExecutedBy: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The IAM role ARN of the user who ran the automation.' }),
      )
      .exactOptional(),
    LogFile: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'An S3 bucket where execution information is stored.' }),
      )
      .exactOptional(),
    Outputs: z
      .intersection(
        AutomationParameterMapSchema,
        z
          .any()
          .meta({
            description: 'The list of execution outputs as defined in the Automation runbook.',
          }),
      )
      .exactOptional(),
    Mode: z
      .intersection(
        ExecutionModeSchema,
        z.any().meta({ description: 'The Automation execution mode.' }),
      )
      .exactOptional(),
    ParentAutomationExecutionId: z
      .intersection(
        AutomationExecutionIdSchema,
        z.any().meta({ description: 'The execution ID of the parent automation.' }),
      )
      .exactOptional(),
    CurrentStepName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the step that is currently running.' }),
      )
      .exactOptional(),
    CurrentAction: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The action of the step that is currently running.' }),
      )
      .exactOptional(),
    FailureMessage: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The list of execution outputs as defined in the Automation runbook.',
          }),
      )
      .exactOptional(),
    TargetParameterName: z
      .intersection(
        AutomationParameterKeySchema,
        z
          .any()
          .meta({
            description: 'The list of execution outputs as defined in the Automation runbook.',
          }),
      )
      .exactOptional(),
    Targets: z
      .intersection(
        TargetsSchema,
        z
          .any()
          .meta({ description: 'The targets defined by the user when starting the automation.' }),
      )
      .exactOptional(),
    TargetMaps: z
      .intersection(
        TargetMapsSchema,
        z
          .any()
          .meta({
            description:
              'The specified key-value mapping of document parameters to target resources.',
          }),
      )
      .exactOptional(),
    ResolvedTargets: z
      .intersection(
        ResolvedTargetsSchema,
        z.any().meta({ description: 'A list of targets that resolved during the execution.' }),
      )
      .exactOptional(),
    MaxConcurrency: z
      .intersection(
        MaxConcurrencySchema,
        z
          .any()
          .meta({
            description:
              'The <code>MaxConcurrency</code> value specified by the user when starting the automation.',
          }),
      )
      .exactOptional(),
    MaxErrors: z
      .intersection(
        MaxErrorsSchema,
        z
          .any()
          .meta({
            description:
              'The <code>MaxErrors</code> value specified by the user when starting the automation.',
          }),
      )
      .exactOptional(),
    Target: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The list of execution outputs as defined in the Automation runbook.',
          }),
      )
      .exactOptional(),
    AutomationType: z
      .intersection(
        AutomationTypeSchema,
        z
          .any()
          .meta({
            description:
              'Use this filter with <a>DescribeAutomationExecutions</a>. Specify either Local or CrossAccount. CrossAccount is an Automation that runs in multiple Amazon Web Services Regions and Amazon Web Services accounts. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-automation-multiple-accounts-and-regions.html">Running Automation workflows in multiple Amazon Web Services Regions and accounts</a> in the <i>Amazon Web Services Systems Manager User Guide</i>. ',
          }),
      )
      .exactOptional(),
    AlarmConfiguration: z
      .intersection(
        AlarmConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The details for the CloudWatch alarm applied to your automation.',
          }),
      )
      .exactOptional(),
    TriggeredAlarms: z
      .intersection(
        AlarmStateInformationListSchema,
        z.any().meta({ description: 'The CloudWatch alarm that was invoked by the automation.' }),
      )
      .exactOptional(),
    AutomationSubtype: z
      .intersection(
        AutomationSubtypeSchema,
        z
          .any()
          .meta({
            description:
              'The subtype of the Automation operation. Currently, the only supported value is <code>ChangeRequest</code>.',
          }),
      )
      .exactOptional(),
    ScheduledTime: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description: 'The date and time the Automation operation is scheduled to start.',
          }),
      )
      .exactOptional(),
    Runbooks: z
      .intersection(
        RunbooksSchema,
        z
          .any()
          .meta({
            description:
              "<p>Information about the Automation runbooks that are run during a runbook workflow in Change Manager.</p> <note> <p>The Automation runbooks specified for the runbook workflow can't run until all required approvals for the change request have been received.</p> </note>",
          }),
      )
      .exactOptional(),
    OpsItemId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The ID of an OpsItem that is created to represent a Change Manager change request.',
          }),
      )
      .exactOptional(),
    AssociationId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The ID of a State Manager association used in the Automation operation.',
          }),
      )
      .exactOptional(),
    ChangeRequestName: z
      .intersection(
        ChangeRequestNameSchema,
        z.any().meta({ description: 'The name of the Change Manager change request.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details about a specific Automation execution.' })

export type AutomationExecutionMetadata = z.infer<typeof AutomationExecutionMetadataSchema>

export const AutomationExecutionMetadataListSchema = z.array(AutomationExecutionMetadataSchema)

export type AutomationExecutionMetadataList = z.infer<typeof AutomationExecutionMetadataListSchema>

export const DescribeAutomationExecutionsResultSchema = z.object({
  AutomationExecutionMetadataList: z
    .intersection(
      AutomationExecutionMetadataListSchema,
      z
        .any()
        .meta({
          description:
            'The list of details about each automation execution which has occurred which matches the filter specification, if any.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        }),
    )
    .exactOptional(),
})

export type DescribeAutomationExecutionsResult = z.infer<
  typeof DescribeAutomationExecutionsResultSchema
>

export const AutomationExecutionFilterKeySchema = z.enum([
  'DocumentNamePrefix',
  'ExecutionStatus',
  'ExecutionId',
  'ParentExecutionId',
  'CurrentAction',
  'StartTimeBefore',
  'StartTimeAfter',
  'AutomationType',
  'TagKey',
  'TargetResourceGroup',
  'AutomationSubtype',
  'OpsItemId',
])

export type AutomationExecutionFilterKey = z.infer<typeof AutomationExecutionFilterKeySchema>

export const AutomationExecutionFilterValueSchema = z.string().min(1).max(150)

export type AutomationExecutionFilterValue = z.infer<typeof AutomationExecutionFilterValueSchema>

export const AutomationExecutionFilterValueListSchema = z
  .array(AutomationExecutionFilterValueSchema)
  .min(1)
  .max(10)

export type AutomationExecutionFilterValueList = z.infer<
  typeof AutomationExecutionFilterValueListSchema
>

export const AutomationExecutionFilterSchema = z
  .object({
    Key: z.intersection(
      AutomationExecutionFilterKeySchema,
      z.any().meta({ description: 'One or more keys to limit the results.' }),
    ),
    Values: z.intersection(
      AutomationExecutionFilterValueListSchema,
      z
        .any()
        .meta({
          description:
            "The values used to limit the execution information associated with the filter's key.",
        }),
    ),
  })
  .meta({
    description:
      'A filter used to match specific automation executions. This is used to limit the scope of Automation execution information returned.',
  })

export type AutomationExecutionFilter = z.infer<typeof AutomationExecutionFilterSchema>

export const AutomationExecutionFilterListSchema = z
  .array(AutomationExecutionFilterSchema)
  .min(1)
  .max(10)

export type AutomationExecutionFilterList = z.infer<typeof AutomationExecutionFilterListSchema>

export const DescribeAutomationExecutionsRequestSchema = z.object({
  Filters: z
    .intersection(
      AutomationExecutionFilterListSchema,
      z
        .any()
        .meta({ description: 'Filters used to limit the scope of executions that are requested.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
})

export type DescribeAutomationExecutionsRequest = z.infer<
  typeof DescribeAutomationExecutionsRequestSchema
>

export const InvalidFilterKeySchema = z.any()

export type InvalidFilterKey = z.infer<typeof InvalidFilterKeySchema>

export const InvalidFilterValueSchema = z.any()

export type InvalidFilterValue = z.infer<typeof InvalidFilterValueSchema>

export const AutomationActionNameSchema = z.string().regex(/^aws:[a-zA-Z]{3,25}$/)

export type AutomationActionName = z.infer<typeof AutomationActionNameSchema>

export const LongSchema = z.int()

export type Long = z.infer<typeof LongSchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const NormalStringMapSchema = z.record(z.string(), StringSchema)

export type NormalStringMap = z.infer<typeof NormalStringMapSchema>

export const FailureDetailsSchema = z
  .object({
    FailureStage: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The stage of the Automation execution when the failure occurred. The stages include the following: InputValidation, PreVerification, Invocation, PostVerification.',
          }),
      )
      .exactOptional(),
    FailureType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The type of Automation failure. Failure types include the following: Action, Permission, Throttling, Verification, Internal.',
          }),
      )
      .exactOptional(),
    Details: z
      .intersection(
        AutomationParameterMapSchema,
        z.any().meta({ description: 'Detailed information about the Automation step failure.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about an Automation failure.' })

export type FailureDetails = z.infer<typeof FailureDetailsSchema>

export const ValidNextStepSchema = z.string().min(1).max(65535)

export type ValidNextStep = z.infer<typeof ValidNextStepSchema>

export const ValidNextStepListSchema = z.array(ValidNextStepSchema)

export type ValidNextStepList = z.infer<typeof ValidNextStepListSchema>

export const StepExecutionSchema = z
  .object({
    StepName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of this execution step.' }))
      .exactOptional(),
    Action: z
      .intersection(
        AutomationActionNameSchema,
        z
          .any()
          .meta({
            description:
              'The action this step performs. The action determines the behavior of the step.',
          }),
      )
      .exactOptional(),
    TimeoutSeconds: z
      .intersection(LongSchema, z.any().meta({ description: 'The timeout seconds of the step.' }))
      .exactOptional(),
    OnFailure: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The action to take if the step fails. The default value is <code>Abort</code>.',
          }),
      )
      .exactOptional(),
    MaxAttempts: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of tries to run the action of the step. The default value is <code>1</code>.',
          }),
      )
      .exactOptional(),
    ExecutionStartTime: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description:
              "If a step has begun execution, this contains the time the step started. If the step is in Pending status, this field isn't populated.",
          }),
      )
      .exactOptional(),
    ExecutionEndTime: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description:
              "If a step has finished execution, this contains the time the execution ended. If the step hasn't yet concluded, this field isn't populated.",
          }),
      )
      .exactOptional(),
    StepStatus: z
      .intersection(
        AutomationExecutionStatusSchema,
        z.any().meta({ description: 'The execution status for this step.' }),
      )
      .exactOptional(),
    ResponseCode: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The response code returned by the execution of the step.' }),
      )
      .exactOptional(),
    Inputs: z
      .intersection(
        NormalStringMapSchema,
        z
          .any()
          .meta({ description: 'Fully-resolved values passed into the step before execution.' }),
      )
      .exactOptional(),
    Outputs: z
      .intersection(
        AutomationParameterMapSchema,
        z.any().meta({ description: 'Returned values from the execution of the step.' }),
      )
      .exactOptional(),
    Response: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'A message associated with the response code for an execution.' }),
      )
      .exactOptional(),
    FailureMessage: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'If a step failed, this message explains why the execution failed.',
          }),
      )
      .exactOptional(),
    FailureDetails: z
      .intersection(
        FailureDetailsSchema,
        z.any().meta({ description: 'Information about the Automation failure.' }),
      )
      .exactOptional(),
    StepExecutionId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The unique ID of a step execution.' }),
      )
      .exactOptional(),
    OverriddenParameters: z
      .intersection(
        AutomationParameterMapSchema,
        z
          .any()
          .meta({
            description: 'A user-specified list of parameters to override when running a step.',
          }),
      )
      .exactOptional(),
    IsEnd: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'The flag which can be used to end automation no matter whether the step succeeds or fails.',
          }),
      )
      .exactOptional(),
    NextStep: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The next step after the step succeeds.' }),
      )
      .exactOptional(),
    IsCritical: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'The flag which can be used to help decide whether the failure of current step leads to the Automation failure.',
          }),
      )
      .exactOptional(),
    ValidNextSteps: z
      .intersection(
        ValidNextStepListSchema,
        z
          .any()
          .meta({
            description:
              'Strategies used when step fails, we support Continue and Abort. Abort will fail the automation when the step fails. Continue will ignore the failure of current step and allow automation to run the next step. With conditional branching, we add step:stepName to support the automation to go to another specific step.',
          }),
      )
      .exactOptional(),
    Targets: z
      .intersection(
        TargetsSchema,
        z.any().meta({ description: 'The targets for the step execution.' }),
      )
      .exactOptional(),
    TargetLocation: z
      .intersection(
        TargetLocationSchema,
        z
          .any()
          .meta({
            description:
              'The combination of Amazon Web Services Regions and Amazon Web Services accounts targeted by the current Automation execution.',
          }),
      )
      .exactOptional(),
    TriggeredAlarms: z
      .intersection(
        AlarmStateInformationListSchema,
        z.any().meta({ description: 'The CloudWatch alarms that were invoked by the automation.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Detailed information about an the execution state of an Automation step.' })

export type StepExecution = z.infer<typeof StepExecutionSchema>

export const StepExecutionListSchema = z.array(StepExecutionSchema)

export type StepExecutionList = z.infer<typeof StepExecutionListSchema>

export const DescribeAutomationStepExecutionsResultSchema = z.object({
  StepExecutions: z
    .intersection(
      StepExecutionListSchema,
      z
        .any()
        .meta({
          description:
            'A list of details about the current state of all steps that make up an execution.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        }),
    )
    .exactOptional(),
})

export type DescribeAutomationStepExecutionsResult = z.infer<
  typeof DescribeAutomationStepExecutionsResultSchema
>

export const StepExecutionFilterKeySchema = z.enum([
  'StartTimeBefore',
  'StartTimeAfter',
  'StepExecutionStatus',
  'StepExecutionId',
  'StepName',
  'Action',
])

export type StepExecutionFilterKey = z.infer<typeof StepExecutionFilterKeySchema>

export const StepExecutionFilterValueSchema = z.string().min(1).max(150)

export type StepExecutionFilterValue = z.infer<typeof StepExecutionFilterValueSchema>

export const StepExecutionFilterValueListSchema = z
  .array(StepExecutionFilterValueSchema)
  .min(1)
  .max(10)

export type StepExecutionFilterValueList = z.infer<typeof StepExecutionFilterValueListSchema>

export const StepExecutionFilterSchema = z
  .object({
    Key: z.intersection(
      StepExecutionFilterKeySchema,
      z
        .any()
        .meta({
          description:
            'One or more keys to limit the results. Valid filter keys include the following: StepName, Action, StepExecutionId, StepExecutionStatus, StartTimeBefore, StartTimeAfter.',
        }),
    ),
    Values: z.intersection(
      StepExecutionFilterValueListSchema,
      z.any().meta({ description: 'The values of the filter key.' }),
    ),
  })
  .meta({
    description: 'A filter to limit the amount of step execution information returned by the call.',
  })

export type StepExecutionFilter = z.infer<typeof StepExecutionFilterSchema>

export const StepExecutionFilterListSchema = z.array(StepExecutionFilterSchema).min(1).max(6)

export type StepExecutionFilterList = z.infer<typeof StepExecutionFilterListSchema>

export const DescribeAutomationStepExecutionsRequestSchema = z.object({
  AutomationExecutionId: z.intersection(
    AutomationExecutionIdSchema,
    z
      .any()
      .meta({
        description: 'The Automation execution ID for which you want step execution descriptions.',
      }),
  ),
  Filters: z
    .intersection(
      StepExecutionFilterListSchema,
      z
        .any()
        .meta({
          description:
            'One or more filters to limit the number of step executions returned by the request.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
    )
    .exactOptional(),
  ReverseOrder: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "Indicates whether to list step executions in reverse order by start time. The default value is 'false'.",
        }),
    )
    .exactOptional(),
})

export type DescribeAutomationStepExecutionsRequest = z.infer<
  typeof DescribeAutomationStepExecutionsRequestSchema
>

export const AutomationExecutionNotFoundExceptionSchema = z.any()

export type AutomationExecutionNotFoundException = z.infer<
  typeof AutomationExecutionNotFoundExceptionSchema
>

export const PatchTitleSchema = z.string()

export type PatchTitle = z.infer<typeof PatchTitleSchema>

export const PatchDescriptionSchema = z.string()

export type PatchDescription = z.infer<typeof PatchDescriptionSchema>

export const PatchContentUrlSchema = z.string()

export type PatchContentUrl = z.infer<typeof PatchContentUrlSchema>

export const PatchVendorSchema = z.string()

export type PatchVendor = z.infer<typeof PatchVendorSchema>

export const PatchProductFamilySchema = z.string()

export type PatchProductFamily = z.infer<typeof PatchProductFamilySchema>

export const PatchProductSchema = z.string()

export type PatchProduct = z.infer<typeof PatchProductSchema>

export const PatchClassificationSchema = z.string()

export type PatchClassification = z.infer<typeof PatchClassificationSchema>

export const PatchMsrcSeveritySchema = z.string()

export type PatchMsrcSeverity = z.infer<typeof PatchMsrcSeveritySchema>

export const PatchKbNumberSchema = z.string()

export type PatchKbNumber = z.infer<typeof PatchKbNumberSchema>

export const PatchMsrcNumberSchema = z.string()

export type PatchMsrcNumber = z.infer<typeof PatchMsrcNumberSchema>

export const PatchLanguageSchema = z.string()

export type PatchLanguage = z.infer<typeof PatchLanguageSchema>

export const PatchAdvisoryIdSchema = z.string()

export type PatchAdvisoryId = z.infer<typeof PatchAdvisoryIdSchema>

export const PatchAdvisoryIdListSchema = z.array(PatchAdvisoryIdSchema)

export type PatchAdvisoryIdList = z.infer<typeof PatchAdvisoryIdListSchema>

export const PatchBugzillaIdSchema = z.string()

export type PatchBugzillaId = z.infer<typeof PatchBugzillaIdSchema>

export const PatchBugzillaIdListSchema = z.array(PatchBugzillaIdSchema)

export type PatchBugzillaIdList = z.infer<typeof PatchBugzillaIdListSchema>

export const PatchCVEIdSchema = z.string()

export type PatchCVEId = z.infer<typeof PatchCVEIdSchema>

export const PatchCVEIdListSchema = z.array(PatchCVEIdSchema)

export type PatchCVEIdList = z.infer<typeof PatchCVEIdListSchema>

export const PatchNameSchema = z.string()

export type PatchName = z.infer<typeof PatchNameSchema>

export const PatchEpochSchema = z.int()

export type PatchEpoch = z.infer<typeof PatchEpochSchema>

export const PatchVersionSchema = z.string()

export type PatchVersion = z.infer<typeof PatchVersionSchema>

export const PatchReleaseSchema = z.string()

export type PatchRelease = z.infer<typeof PatchReleaseSchema>

export const PatchArchSchema = z.string()

export type PatchArch = z.infer<typeof PatchArchSchema>

export const PatchSeveritySchema = z.string()

export type PatchSeverity = z.infer<typeof PatchSeveritySchema>

export const PatchRepositorySchema = z.string()

export type PatchRepository = z.infer<typeof PatchRepositorySchema>

export const PatchSchema = z
  .object({
    Id: z
      .intersection(
        PatchIdSchema,
        z
          .any()
          .meta({
            description:
              "<p>The ID of the patch. Applies to Windows patches only.</p> <note> <p>This ID isn't the same as the Microsoft Knowledge Base ID.</p> </note>",
          }),
      )
      .exactOptional(),
    ReleaseDate: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date the patch was released.' }),
      )
      .exactOptional(),
    Title: z
      .intersection(PatchTitleSchema, z.any().meta({ description: 'The title of the patch.' }))
      .exactOptional(),
    Description: z
      .intersection(
        PatchDescriptionSchema,
        z.any().meta({ description: 'The description of the patch.' }),
      )
      .exactOptional(),
    ContentUrl: z
      .intersection(
        PatchContentUrlSchema,
        z
          .any()
          .meta({ description: 'The URL where more information can be obtained about the patch.' }),
      )
      .exactOptional(),
    Vendor: z
      .intersection(
        PatchVendorSchema,
        z.any().meta({ description: 'The name of the vendor providing the patch.' }),
      )
      .exactOptional(),
    ProductFamily: z
      .intersection(
        PatchProductFamilySchema,
        z
          .any()
          .meta({
            description:
              'The product family the patch is applicable for. For example, <code>Windows</code> or <code>Amazon Linux 2</code>.',
          }),
      )
      .exactOptional(),
    Product: z
      .intersection(
        PatchProductSchema,
        z
          .any()
          .meta({
            description:
              'The specific product the patch is applicable for. For example, <code>WindowsServer2016</code> or <code>AmazonLinux2018.03</code>.',
          }),
      )
      .exactOptional(),
    Classification: z
      .intersection(
        PatchClassificationSchema,
        z
          .any()
          .meta({
            description:
              'The classification of the patch. For example, <code>SecurityUpdates</code>, <code>Updates</code>, or <code>CriticalUpdates</code>.',
          }),
      )
      .exactOptional(),
    MsrcSeverity: z
      .intersection(
        PatchMsrcSeveritySchema,
        z
          .any()
          .meta({
            description:
              'The severity of the patch, such as <code>Critical</code>, <code>Important</code>, or <code>Moderate</code>. Applies to Windows patches only.',
          }),
      )
      .exactOptional(),
    KbNumber: z
      .intersection(
        PatchKbNumberSchema,
        z
          .any()
          .meta({
            description:
              'The Microsoft Knowledge Base ID of the patch. Applies to Windows patches only.',
          }),
      )
      .exactOptional(),
    MsrcNumber: z
      .intersection(
        PatchMsrcNumberSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the Microsoft Security Response Center (MSRC) bulletin the patch is related to. For example, <code>MS14-045</code>. Applies to Windows patches only.',
          }),
      )
      .exactOptional(),
    Language: z
      .intersection(
        PatchLanguageSchema,
        z.any().meta({ description: "The language of the patch if it's language-specific." }),
      )
      .exactOptional(),
    AdvisoryIds: z
      .intersection(
        PatchAdvisoryIdListSchema,
        z
          .any()
          .meta({
            description:
              'The Advisory ID of the patch. For example, <code>RHSA-2020:3779</code>. Applies to Linux-based managed nodes only.',
          }),
      )
      .exactOptional(),
    BugzillaIds: z
      .intersection(
        PatchBugzillaIdListSchema,
        z
          .any()
          .meta({
            description:
              'The Bugzilla ID of the patch. For example, <code>1600646</code>. Applies to Linux-based managed nodes only.',
          }),
      )
      .exactOptional(),
    CVEIds: z
      .intersection(
        PatchCVEIdListSchema,
        z
          .any()
          .meta({
            description:
              'The Common Vulnerabilities and Exposures (CVE) ID of the patch. For example, <code>CVE-2011-3192</code>. Applies to Linux-based managed nodes only.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        PatchNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the patch. Applies to Linux-based managed nodes only.',
          }),
      )
      .exactOptional(),
    Epoch: z
      .intersection(
        PatchEpochSchema,
        z
          .any()
          .meta({
            description:
              'The epoch of the patch. For example in <code>pkg-example-EE-20180914-2.2.amzn1.noarch</code>, the epoch value is <code>20180914-2</code>. Applies to Linux-based managed nodes only.',
          }),
      )
      .exactOptional(),
    Version: z
      .intersection(
        PatchVersionSchema,
        z
          .any()
          .meta({
            description:
              'The version number of the patch. For example, in <code>example-pkg-1.710.10-2.7.abcd.x86_64</code>, the version number is indicated by <code>-1</code>. Applies to Linux-based managed nodes only.',
          }),
      )
      .exactOptional(),
    Release: z
      .intersection(
        PatchReleaseSchema,
        z
          .any()
          .meta({
            description:
              'The particular release of a patch. For example, in <code>pkg-example-EE-20180914-2.2.amzn1.noarch</code>, the release is <code>2.amaz1</code>. Applies to Linux-based managed nodes only.',
          }),
      )
      .exactOptional(),
    Arch: z
      .intersection(
        PatchArchSchema,
        z
          .any()
          .meta({
            description:
              'The architecture of the patch. For example, in <code>example-pkg-0.710.10-2.7.abcd.x86_64</code>, the architecture is indicated by <code>x86_64</code>. Applies to Linux-based managed nodes only.',
          }),
      )
      .exactOptional(),
    Severity: z
      .intersection(
        PatchSeveritySchema,
        z
          .any()
          .meta({
            description:
              'The severity level of the patch. For example, <code>CRITICAL</code> or <code>MODERATE</code>.',
          }),
      )
      .exactOptional(),
    Repository: z
      .intersection(
        PatchRepositorySchema,
        z
          .any()
          .meta({
            description:
              'The source patch repository for the operating system and version, such as <code>trusty-security</code> for Ubuntu Server 14.04 LTE and <code>focal-security</code> for Ubuntu Server 20.04 LTE. Applies to Linux-based managed nodes only.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents metadata about a patch.' })

export type Patch = z.infer<typeof PatchSchema>

export const PatchListSchema = z.array(PatchSchema)

export type PatchList = z.infer<typeof PatchListSchema>

export const DescribeAvailablePatchesResultSchema = z.object({
  Patches: z
    .intersection(
      PatchListSchema,
      z
        .any()
        .meta({
          description: 'An array of patches. Each entry in the array is a patch structure.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        }),
    )
    .exactOptional(),
})

export type DescribeAvailablePatchesResult = z.infer<typeof DescribeAvailablePatchesResultSchema>

export const PatchOrchestratorFilterKeySchema = z.string().min(1).max(128)

export type PatchOrchestratorFilterKey = z.infer<typeof PatchOrchestratorFilterKeySchema>

export const PatchOrchestratorFilterValueSchema = z.string().min(1).max(256)

export type PatchOrchestratorFilterValue = z.infer<typeof PatchOrchestratorFilterValueSchema>

export const PatchOrchestratorFilterValuesSchema = z.array(PatchOrchestratorFilterValueSchema)

export type PatchOrchestratorFilterValues = z.infer<typeof PatchOrchestratorFilterValuesSchema>

export const PatchOrchestratorFilterSchema = z
  .object({
    Key: z
      .intersection(
        PatchOrchestratorFilterKeySchema,
        z.any().meta({ description: 'The key for the filter.' }),
      )
      .exactOptional(),
    Values: z
      .intersection(
        PatchOrchestratorFilterValuesSchema,
        z.any().meta({ description: 'The value for the filter.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Defines a filter used in Patch Manager APIs. Supported filter keys depend on the API operation that includes the filter. Patch Manager API operations that use <code>PatchOrchestratorFilter</code> include the following:</p> <ul> <li> <p> <a>DescribeAvailablePatches</a> </p> </li> <li> <p> <a>DescribeInstancePatches</a> </p> </li> <li> <p> <a>DescribePatchBaselines</a> </p> </li> <li> <p> <a>DescribePatchGroups</a> </p> </li> </ul>',
  })

export type PatchOrchestratorFilter = z.infer<typeof PatchOrchestratorFilterSchema>

export const PatchOrchestratorFilterListSchema = z
  .array(PatchOrchestratorFilterSchema)
  .min(0)
  .max(5)

export type PatchOrchestratorFilterList = z.infer<typeof PatchOrchestratorFilterListSchema>

export const PatchBaselineMaxResultsSchema = z.int().min(1).max(100)

export type PatchBaselineMaxResults = z.infer<typeof PatchBaselineMaxResultsSchema>

export const DescribeAvailablePatchesRequestSchema = z.object({
  Filters: z
    .intersection(
      PatchOrchestratorFilterListSchema,
      z
        .any()
        .meta({
          description:
            '<p>Each element in the array is a structure containing a key-value pair.</p> <p> <b>Windows Server</b> </p> <p>Supported keys for Windows Server managed node patches include the following:</p> <ul> <li> <p> <b> <code>PATCH_SET</code> </b> </p> <p>Sample values: <code>OS</code> | <code>APPLICATION</code> </p> </li> <li> <p> <b> <code>PRODUCT</code> </b> </p> <p>Sample values: <code>WindowsServer2012</code> | <code>Office 2010</code> | <code>MicrosoftDefenderAntivirus</code> </p> </li> <li> <p> <b> <code>PRODUCT_FAMILY</code> </b> </p> <p>Sample values: <code>Windows</code> | <code>Office</code> </p> </li> <li> <p> <b> <code>MSRC_SEVERITY</code> </b> </p> <p>Sample values: <code>ServicePacks</code> | <code>Important</code> | <code>Moderate</code> </p> </li> <li> <p> <b> <code>CLASSIFICATION</code> </b> </p> <p>Sample values: <code>ServicePacks</code> | <code>SecurityUpdates</code> | <code>DefinitionUpdates</code> </p> </li> <li> <p> <b> <code>PATCH_ID</code> </b> </p> <p>Sample values: <code>KB123456</code> | <code>KB4516046</code> </p> </li> </ul> <p> <b>Linux</b> </p> <important> <p>When specifying filters for Linux patches, you must specify a key-pair for <code>PRODUCT</code>. For example, using the Command Line Interface (CLI), the following command fails:</p> <p> <code>aws ssm describe-available-patches --filters Key=CVE_ID,Values=CVE-2018-3615</code> </p> <p>However, the following command succeeds:</p> <p> <code>aws ssm describe-available-patches --filters Key=PRODUCT,Values=AmazonLinux2018.03 Key=CVE_ID,Values=CVE-2018-3615</code> </p> </important> <p>Supported keys for Linux managed node patches include the following:</p> <ul> <li> <p> <b> <code>PRODUCT</code> </b> </p> <p>Sample values: <code>AmazonLinux2018.03</code> | <code>AmazonLinux2.0</code> </p> </li> <li> <p> <b> <code>NAME</code> </b> </p> <p>Sample values: <code>kernel-headers</code> | <code>samba-python</code> | <code>php</code> </p> </li> <li> <p> <b> <code>SEVERITY</code> </b> </p> <p>Sample values: <code>Critical</code> | <code>Important</code> | <code>Medium</code> | <code>Low</code> </p> </li> <li> <p> <b> <code>EPOCH</code> </b> </p> <p>Sample values: <code>0</code> | <code>1</code> </p> </li> <li> <p> <b> <code>VERSION</code> </b> </p> <p>Sample values: <code>78.6.1</code> | <code>4.10.16</code> </p> </li> <li> <p> <b> <code>RELEASE</code> </b> </p> <p>Sample values: <code>9.56.amzn1</code> | <code>1.amzn2</code> </p> </li> <li> <p> <b> <code>ARCH</code> </b> </p> <p>Sample values: <code>i686</code> | <code>x86_64</code> </p> </li> <li> <p> <b> <code>REPOSITORY</code> </b> </p> <p>Sample values: <code>Core</code> | <code>Updates</code> </p> </li> <li> <p> <b> <code>ADVISORY_ID</code> </b> </p> <p>Sample values: <code>ALAS-2018-1058</code> | <code>ALAS2-2021-1594</code> </p> </li> <li> <p> <b> <code>CVE_ID</code> </b> </p> <p>Sample values: <code>CVE-2018-3615</code> | <code>CVE-2020-1472</code> </p> </li> <li> <p> <b> <code>BUGZILLA_ID</code> </b> </p> <p>Sample values: <code>1463241</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PatchBaselineMaxResultsSchema,
      z.any().meta({ description: 'The maximum number of patches to return (per page).' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
})

export type DescribeAvailablePatchesRequest = z.infer<typeof DescribeAvailablePatchesRequestSchema>

export const DescribeDocumentResultSchema = z.object({
  Document: z
    .intersection(
      DocumentDescriptionSchema,
      z.any().meta({ description: 'Information about the SSM document.' }),
    )
    .exactOptional(),
})

export type DescribeDocumentResult = z.infer<typeof DescribeDocumentResultSchema>

export const DescribeDocumentRequestSchema = z.object({
  Name: z.intersection(
    DocumentARNSchema,
    z.any().meta({ description: 'The name of the SSM document.' }),
  ),
  DocumentVersion: z
    .intersection(
      DocumentVersionSchema,
      z
        .any()
        .meta({
          description:
            'The document version for which you want information. Can be a specific version or the default version.',
        }),
    )
    .exactOptional(),
  VersionName: z
    .intersection(
      DocumentVersionNameSchema,
      z
        .any()
        .meta({
          description:
            'An optional field specifying the version of the artifact associated with the document. For example, "Release 12, Update 6". This value is unique across all versions of a document, and can\'t be changed.',
        }),
    )
    .exactOptional(),
})

export type DescribeDocumentRequest = z.infer<typeof DescribeDocumentRequestSchema>

export const AccountIdSchema = z.string().regex(/\(\?i\)all\|[0-9]\{12\}/)

export type AccountId = z.infer<typeof AccountIdSchema>

export const AccountIdListSchema = z.array(AccountIdSchema).max(20)

export type AccountIdList = z.infer<typeof AccountIdListSchema>

export const SharedDocumentVersionSchema = z
  .string()
  .regex(/([$]LATEST|[$]DEFAULT|[$]ALL)/)
  .max(8)
  .meta({
    description:
      'The document version shared with other Amazon Web Services accounts. You can share <code>Latest</code>, <code>Default</code> or <code>All versions</code>.',
  })

export type SharedDocumentVersion = z.infer<typeof SharedDocumentVersionSchema>

export const AccountSharingInfoSchema = z
  .object({
    AccountId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Web Services account ID where the current document is shared.',
          }),
      )
      .exactOptional(),
    SharedDocumentVersion: z
      .intersection(
        SharedDocumentVersionSchema,
        z
          .any()
          .meta({ description: 'The version of the current document shared with the account.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information includes the Amazon Web Services account ID where the current document is shared and the version shared with that account.',
  })

export type AccountSharingInfo = z.infer<typeof AccountSharingInfoSchema>

export const AccountSharingInfoListSchema = z
  .array(AccountSharingInfoSchema)
  .meta({
    description:
      'A list of Amazon Web Services accounts where the current document is shared and the version shared with each account.',
  })

export type AccountSharingInfoList = z.infer<typeof AccountSharingInfoListSchema>

export const DescribeDocumentPermissionResponseSchema = z.object({
  AccountIds: z
    .intersection(
      AccountIdListSchema,
      z
        .any()
        .meta({
          description:
            'The account IDs that have permission to use this document. The ID can be either an Amazon Web Services account or <i>All</i>.',
        }),
    )
    .exactOptional(),
  AccountSharingInfoList: z
    .intersection(
      AccountSharingInfoListSchema,
      z
        .any()
        .meta({
          description:
            'A list of Amazon Web Services accounts where the current document is shared and the version shared with each account.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. Use this token to get the next set of results.',
        }),
    )
    .exactOptional(),
})

export type DescribeDocumentPermissionResponse = z.infer<
  typeof DescribeDocumentPermissionResponseSchema
>

export const DocumentPermissionTypeSchema = z.literal('Share')

export type DocumentPermissionType = z.infer<typeof DocumentPermissionTypeSchema>

export const DocumentPermissionMaxResultsSchema = z.int().min(1).max(200)

export type DocumentPermissionMaxResults = z.infer<typeof DocumentPermissionMaxResultsSchema>

export const DescribeDocumentPermissionRequestSchema = z.object({
  Name: z.intersection(
    DocumentNameSchema,
    z.any().meta({ description: 'The name of the document for which you are the owner.' }),
  ),
  PermissionType: z.intersection(
    DocumentPermissionTypeSchema,
    z
      .any()
      .meta({
        description:
          'The permission type for the document. The permission type can be <i>Share</i>.',
      }),
  ),
  MaxResults: z
    .intersection(
      DocumentPermissionMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
})

export type DescribeDocumentPermissionRequest = z.infer<
  typeof DescribeDocumentPermissionRequestSchema
>

export const InvalidPermissionTypeSchema = z.any()

export type InvalidPermissionType = z.infer<typeof InvalidPermissionTypeSchema>

export const InstanceAssociationSchema = z
  .object({
    AssociationId: z
      .intersection(AssociationIdSchema, z.any().meta({ description: 'The association ID.' }))
      .exactOptional(),
    InstanceId: z
      .intersection(InstanceIdSchema, z.any().meta({ description: 'The managed node ID.' }))
      .exactOptional(),
    Content: z
      .intersection(
        DocumentContentSchema,
        z
          .any()
          .meta({
            description: 'The content of the association document for the managed node(s).',
          }),
      )
      .exactOptional(),
    AssociationVersion: z
      .intersection(
        AssociationVersionSchema,
        z
          .any()
          .meta({ description: 'Version information for the association on the managed node.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'One or more association documents on the managed node. ' })

export type InstanceAssociation = z.infer<typeof InstanceAssociationSchema>

export const InstanceAssociationListSchema = z.array(InstanceAssociationSchema)

export type InstanceAssociationList = z.infer<typeof InstanceAssociationListSchema>

export const DescribeEffectiveInstanceAssociationsResultSchema = z.object({
  Associations: z
    .intersection(
      InstanceAssociationListSchema,
      z.any().meta({ description: 'The associations for the requested managed node.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        }),
    )
    .exactOptional(),
})

export type DescribeEffectiveInstanceAssociationsResult = z.infer<
  typeof DescribeEffectiveInstanceAssociationsResultSchema
>

export const EffectiveInstanceAssociationMaxResultsSchema = z.int().min(1).max(5)

export type EffectiveInstanceAssociationMaxResults = z.infer<
  typeof EffectiveInstanceAssociationMaxResultsSchema
>

export const DescribeEffectiveInstanceAssociationsRequestSchema = z.object({
  InstanceId: z.intersection(
    InstanceIdSchema,
    z
      .any()
      .meta({ description: 'The managed node ID for which you want to view all associations.' }),
  ),
  MaxResults: z
    .intersection(
      EffectiveInstanceAssociationMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
})

export type DescribeEffectiveInstanceAssociationsRequest = z.infer<
  typeof DescribeEffectiveInstanceAssociationsRequestSchema
>

export const PatchDeploymentStatusSchema = z.enum([
  'APPROVED',
  'PENDING_APPROVAL',
  'EXPLICIT_APPROVED',
  'EXPLICIT_REJECTED',
])

export type PatchDeploymentStatus = z.infer<typeof PatchDeploymentStatusSchema>

export const PatchStatusSchema = z
  .object({
    DeploymentStatus: z
      .intersection(
        PatchDeploymentStatusSchema,
        z.any().meta({ description: 'The approval status of a patch.' }),
      )
      .exactOptional(),
    ComplianceLevel: z
      .intersection(
        PatchComplianceLevelSchema,
        z.any().meta({ description: 'The compliance severity level for a patch.' }),
      )
      .exactOptional(),
    ApprovalDate: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description:
              'The date the patch was approved (or will be approved if the status is <code>PENDING_APPROVAL</code>).',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the approval status of a patch.' })

export type PatchStatus = z.infer<typeof PatchStatusSchema>

export const EffectivePatchSchema = z
  .object({
    Patch: z
      .intersection(
        PatchSchema,
        z
          .any()
          .meta({
            description:
              'Provides metadata for a patch, including information such as the KB ID, severity, classification and a URL for where more information can be obtained about the patch.',
          }),
      )
      .exactOptional(),
    PatchStatus: z
      .intersection(
        PatchStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of the patch in a patch baseline. This includes information about whether the patch is currently approved, due to be approved by a rule, explicitly approved, or explicitly rejected and the date the patch was or will be approved.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The <code>EffectivePatch</code> structure defines metadata about a patch along with the approval state of the patch in a particular patch baseline. The approval state includes information about whether the patch is currently approved, due to be approved by a rule, explicitly approved, or explicitly rejected and the date the patch was or will be approved.',
  })

export type EffectivePatch = z.infer<typeof EffectivePatchSchema>

export const EffectivePatchListSchema = z.array(EffectivePatchSchema)

export type EffectivePatchList = z.infer<typeof EffectivePatchListSchema>

export const DescribeEffectivePatchesForPatchBaselineResultSchema = z.object({
  EffectivePatches: z
    .intersection(
      EffectivePatchListSchema,
      z.any().meta({ description: 'An array of patches and patch status.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        }),
    )
    .exactOptional(),
})

export type DescribeEffectivePatchesForPatchBaselineResult = z.infer<
  typeof DescribeEffectivePatchesForPatchBaselineResultSchema
>

export const DescribeEffectivePatchesForPatchBaselineRequestSchema = z.object({
  BaselineId: z.intersection(
    BaselineIdSchema,
    z
      .any()
      .meta({ description: 'The ID of the patch baseline to retrieve the effective patches for.' }),
  ),
  MaxResults: z
    .intersection(
      PatchBaselineMaxResultsSchema,
      z.any().meta({ description: 'The maximum number of patches to return (per page).' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
})

export type DescribeEffectivePatchesForPatchBaselineRequest = z.infer<
  typeof DescribeEffectivePatchesForPatchBaselineRequestSchema
>

export const UnsupportedOperatingSystemSchema = z.any()

export type UnsupportedOperatingSystem = z.infer<typeof UnsupportedOperatingSystemSchema>

export const InstanceAssociationExecutionSummarySchema = z.string().min(1).max(512)

export type InstanceAssociationExecutionSummary = z.infer<
  typeof InstanceAssociationExecutionSummarySchema
>

export const AgentErrorCodeSchema = z.string().max(10)

export type AgentErrorCode = z.infer<typeof AgentErrorCodeSchema>

export const UrlSchema = z.string()

export type Url = z.infer<typeof UrlSchema>

export const S3OutputUrlSchema = z
  .object({
    OutputUrl: z
      .intersection(
        UrlSchema,
        z
          .any()
          .meta({
            description:
              'A URL for an S3 bucket where you want to store the results of this request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A URL for the Amazon Web Services Systems Manager (Systems Manager) bucket where you want to store the results of this request.',
  })

export type S3OutputUrl = z.infer<typeof S3OutputUrlSchema>

export const InstanceAssociationOutputUrlSchema = z
  .object({
    S3OutputUrl: z
      .intersection(
        S3OutputUrlSchema,
        z
          .any()
          .meta({
            description:
              'The URL of S3 bucket where you want to store the results of this request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The URL of S3 bucket where you want to store the results of this request.',
  })

export type InstanceAssociationOutputUrl = z.infer<typeof InstanceAssociationOutputUrlSchema>

export const InstanceAssociationStatusInfoSchema = z
  .object({
    AssociationId: z
      .intersection(AssociationIdSchema, z.any().meta({ description: 'The association ID.' }))
      .exactOptional(),
    Name: z
      .intersection(
        DocumentARNSchema,
        z.any().meta({ description: 'The name of the association.' }),
      )
      .exactOptional(),
    DocumentVersion: z
      .intersection(
        DocumentVersionSchema,
        z.any().meta({ description: 'The association document versions.' }),
      )
      .exactOptional(),
    AssociationVersion: z
      .intersection(
        AssociationVersionSchema,
        z
          .any()
          .meta({ description: 'The version of the association applied to the managed node.' }),
      )
      .exactOptional(),
    InstanceId: z
      .intersection(
        InstanceIdSchema,
        z.any().meta({ description: 'The managed node ID where the association was created.' }),
      )
      .exactOptional(),
    ExecutionDate: z
      .intersection(DateTimeSchema, z.any().meta({ description: 'The date the association ran. ' }))
      .exactOptional(),
    Status: z
      .intersection(
        StatusNameSchema,
        z.any().meta({ description: 'Status information about the association.' }),
      )
      .exactOptional(),
    DetailedStatus: z
      .intersection(
        StatusNameSchema,
        z.any().meta({ description: 'Detailed status information about the association.' }),
      )
      .exactOptional(),
    ExecutionSummary: z
      .intersection(
        InstanceAssociationExecutionSummarySchema,
        z.any().meta({ description: 'Summary information about association execution.' }),
      )
      .exactOptional(),
    ErrorCode: z
      .intersection(
        AgentErrorCodeSchema,
        z
          .any()
          .meta({
            description: 'An error code returned by the request to create the association.',
          }),
      )
      .exactOptional(),
    OutputUrl: z
      .intersection(
        InstanceAssociationOutputUrlSchema,
        z
          .any()
          .meta({
            description:
              'A URL for an S3 bucket where you want to store the results of this request.',
          }),
      )
      .exactOptional(),
    AssociationName: z
      .intersection(
        AssociationNameSchema,
        z.any().meta({ description: 'The name of the association applied to the managed node.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Status information about the association.' })

export type InstanceAssociationStatusInfo = z.infer<typeof InstanceAssociationStatusInfoSchema>

export const InstanceAssociationStatusInfosSchema = z.array(InstanceAssociationStatusInfoSchema)

export type InstanceAssociationStatusInfos = z.infer<typeof InstanceAssociationStatusInfosSchema>

export const DescribeInstanceAssociationsStatusResultSchema = z.object({
  InstanceAssociationStatusInfos: z
    .intersection(
      InstanceAssociationStatusInfosSchema,
      z.any().meta({ description: 'Status information about the association.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        }),
    )
    .exactOptional(),
})

export type DescribeInstanceAssociationsStatusResult = z.infer<
  typeof DescribeInstanceAssociationsStatusResultSchema
>

export const DescribeInstanceAssociationsStatusRequestSchema = z.object({
  InstanceId: z.intersection(
    InstanceIdSchema,
    z
      .any()
      .meta({
        description: 'The managed node IDs for which you want association status information.',
      }),
  ),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
})

export type DescribeInstanceAssociationsStatusRequest = z.infer<
  typeof DescribeInstanceAssociationsStatusRequestSchema
>

export const PingStatusSchema = z.enum(['Online', 'ConnectionLost', 'Inactive'])

export type PingStatus = z.infer<typeof PingStatusSchema>

export const VersionSchema = z.string().regex(/^[0-9]{1,6}(\.[0-9]{1,6}){2,3}$/)

export type Version = z.infer<typeof VersionSchema>

export const ResourceTypeSchema = z.enum(['ManagedInstance', 'Document', 'EC2Instance'])

export type ResourceType = z.infer<typeof ResourceTypeSchema>

export const IPAddressSchema = z.string().min(1).max(46)

export type IPAddress = z.infer<typeof IPAddressSchema>

export const ComputerNameSchema = z.string().min(1).max(255)

export type ComputerName = z.infer<typeof ComputerNameSchema>

export const InstanceAssociationStatusAggregatedCountSchema = z.record(
  z.string(),
  InstanceCountSchema,
)

export type InstanceAssociationStatusAggregatedCount = z.infer<
  typeof InstanceAssociationStatusAggregatedCountSchema
>

export const InstanceAggregatedAssociationOverviewSchema = z
  .object({
    DetailedStatus: z
      .intersection(
        StatusNameSchema,
        z
          .any()
          .meta({ description: 'Detailed status information about the aggregated associations.' }),
      )
      .exactOptional(),
    InstanceAssociationStatusAggregatedCount: z
      .intersection(
        InstanceAssociationStatusAggregatedCountSchema,
        z.any().meta({ description: 'The number of associations for the managed node(s).' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Status information about the aggregated associations.' })

export type InstanceAggregatedAssociationOverview = z.infer<
  typeof InstanceAggregatedAssociationOverviewSchema
>

export const SourceIdSchema = z
  .string()
  .regex(/^[a-zA-Z0-9:_-]*$/)
  .min(0)
  .max(128)

export type SourceId = z.infer<typeof SourceIdSchema>

export const SourceTypeSchema = z.enum([
  'AWS::EC2::Instance',
  'AWS::IoT::Thing',
  'AWS::SSM::ManagedInstance',
])

export type SourceType = z.infer<typeof SourceTypeSchema>

export const InstanceInformationSchema = z
  .object({
    InstanceId: z
      .intersection(InstanceIdSchema, z.any().meta({ description: 'The managed node ID. ' }))
      .exactOptional(),
    PingStatus: z
      .intersection(
        PingStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>Connection status of SSM Agent. </p> <note> <p>The status <code>Inactive</code> has been deprecated and is no longer in use.</p> </note>',
          }),
      )
      .exactOptional(),
    LastPingDateTime: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description:
              'The date and time when the agent last pinged the Systems Manager service. ',
          }),
      )
      .exactOptional(),
    AgentVersion: z
      .intersection(
        VersionSchema,
        z
          .any()
          .meta({ description: 'The version of SSM Agent running on your Linux managed node. ' }),
      )
      .exactOptional(),
    IsLatestVersion: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "Indicates whether the latest version of SSM Agent is running on your Linux managed node. This field doesn't indicate whether or not the latest version is installed on Windows managed nodes, because some older versions of Windows Server use the EC2Config service to process Systems Manager requests.",
          }),
      )
      .exactOptional(),
    PlatformType: z
      .intersection(
        PlatformTypeSchema,
        z.any().meta({ description: 'The operating system platform type. ' }),
      )
      .exactOptional(),
    PlatformName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The name of the operating system platform running on your managed node. ',
          }),
      )
      .exactOptional(),
    PlatformVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The version of the OS platform running on your managed node. ' }),
      )
      .exactOptional(),
    ActivationId: z
      .intersection(
        ActivationIdSchema,
        z
          .any()
          .meta({
            description:
              'The activation ID created by Amazon Web Services Systems Manager when the server or virtual machine (VM) was registered.',
          }),
      )
      .exactOptional(),
    IamRole: z
      .intersection(
        IamRoleSchema,
        z
          .any()
          .meta({
            description:
              'The Identity and Access Management (IAM) role assigned to the on-premises Systems Manager managed node. This call doesn\'t return the IAM role for Amazon Elastic Compute Cloud (Amazon EC2) instances. To retrieve the IAM role for an EC2 instance, use the Amazon EC2 <code>DescribeInstances</code> operation. For information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeInstances.html">DescribeInstances</a> in the <i>Amazon EC2 API Reference</i> or <a href="https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-instances.html">describe-instances</a> in the <i>Amazon Web Services CLI Command Reference</i>.',
          }),
      )
      .exactOptional(),
    RegistrationDate: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description:
              'The date the server or VM was registered with Amazon Web Services as a managed node.',
          }),
      )
      .exactOptional(),
    ResourceType: z
      .intersection(
        ResourceTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of instance. Instances are either EC2 instances or managed instances. ',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name assigned to an on-premises server, edge device, or virtual machine (VM) when it is activated as a Systems Manager managed node. The name is specified as the <code>DefaultInstanceName</code> property using the <a>CreateActivation</a> command. It is applied to the managed node by specifying the Activation Code and Activation ID when you install SSM Agent on the node, as explained in <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-install-managed-linux.html">Install SSM Agent for a hybrid environment (Linux)</a> and <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-install-managed-win.html">Install SSM Agent for a hybrid environment (Windows)</a>. To retrieve the <code>Name</code> tag of an EC2 instance, use the Amazon EC2 <code>DescribeInstances</code> operation. For information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeInstances.html">DescribeInstances</a> in the <i>Amazon EC2 API Reference</i> or <a href="https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-instances.html">describe-instances</a> in the <i>Amazon Web Services CLI Command Reference</i>.',
          }),
      )
      .exactOptional(),
    IPAddress: z
      .intersection(
        IPAddressSchema,
        z.any().meta({ description: 'The IP address of the managed node.' }),
      )
      .exactOptional(),
    ComputerName: z
      .intersection(
        ComputerNameSchema,
        z.any().meta({ description: 'The fully qualified host name of the managed node.' }),
      )
      .exactOptional(),
    AssociationStatus: z
      .intersection(
        StatusNameSchema,
        z.any().meta({ description: 'The status of the association.' }),
      )
      .exactOptional(),
    LastAssociationExecutionDate: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date the association was last run.' }),
      )
      .exactOptional(),
    LastSuccessfulAssociationExecutionDate: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The last date the association was successfully run.' }),
      )
      .exactOptional(),
    AssociationOverview: z
      .intersection(
        InstanceAggregatedAssociationOverviewSchema,
        z.any().meta({ description: 'Information about the association.' }),
      )
      .exactOptional(),
    SourceId: z
      .intersection(
        SourceIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the source resource. For IoT Greengrass devices, <code>SourceId</code> is the Thing name. ',
          }),
      )
      .exactOptional(),
    SourceType: z
      .intersection(
        SourceTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of the source resource. For IoT Greengrass devices, <code>SourceType</code> is <code>AWS::IoT::Thing</code>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a filter for a specific list of managed nodes. ' })

export type InstanceInformation = z.infer<typeof InstanceInformationSchema>

export const InstanceInformationListSchema = z.array(InstanceInformationSchema)

export type InstanceInformationList = z.infer<typeof InstanceInformationListSchema>

export const DescribeInstanceInformationResultSchema = z.object({
  InstanceInformationList: z
    .intersection(
      InstanceInformationListSchema,
      z.any().meta({ description: 'The managed node information list.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty. ',
        }),
    )
    .exactOptional(),
})

export type DescribeInstanceInformationResult = z.infer<
  typeof DescribeInstanceInformationResultSchema
>

export const InstanceInformationFilterKeySchema = z.enum([
  'InstanceIds',
  'AgentVersion',
  'PingStatus',
  'PlatformTypes',
  'ActivationIds',
  'IamRole',
  'ResourceType',
  'AssociationStatus',
])

export type InstanceInformationFilterKey = z.infer<typeof InstanceInformationFilterKeySchema>

export const InstanceInformationFilterValueSchema = z.string().min(1)

export type InstanceInformationFilterValue = z.infer<typeof InstanceInformationFilterValueSchema>

export const InstanceInformationFilterValueSetSchema = z
  .array(InstanceInformationFilterValueSchema)
  .min(1)
  .max(100)

export type InstanceInformationFilterValueSet = z.infer<
  typeof InstanceInformationFilterValueSetSchema
>

export const InstanceInformationFilterSchema = z
  .object({
    key: z.intersection(
      InstanceInformationFilterKeySchema,
      z.any().meta({ description: 'The name of the filter. ' }),
    ),
    valueSet: z.intersection(
      InstanceInformationFilterValueSetSchema,
      z.any().meta({ description: 'The filter values.' }),
    ),
  })
  .meta({
    description:
      "<p>Describes a filter for a specific list of managed nodes. You can filter node information by using tags. You specify tags by using a key-value mapping.</p> <p>Use this operation instead of the <a>DescribeInstanceInformationRequest$InstanceInformationFilterList</a> method. The <code>InstanceInformationFilterList</code> method is a legacy method and doesn't support tags. </p>",
  })

export type InstanceInformationFilter = z.infer<typeof InstanceInformationFilterSchema>

export const InstanceInformationFilterListSchema = z.array(InstanceInformationFilterSchema).min(0)

export type InstanceInformationFilterList = z.infer<typeof InstanceInformationFilterListSchema>

export const InstanceInformationStringFilterKeySchema = z.string().min(1)

export type InstanceInformationStringFilterKey = z.infer<
  typeof InstanceInformationStringFilterKeySchema
>

export const InstanceInformationStringFilterSchema = z
  .object({
    Key: z.intersection(
      InstanceInformationStringFilterKeySchema,
      z
        .any()
        .meta({
          description:
            '<p>The filter key name to describe your managed nodes.</p> <p>Valid filter key values: ActivationIds | AgentVersion | AssociationStatus | IamRole | InstanceIds | PingStatus | PlatformTypes | ResourceType | SourceIds | SourceTypes | "tag-key" | "tag:<code>{keyname}</code> </p> <ul> <li> <p>Valid values for the <code>AssociationStatus</code> filter key: Success | Pending | Failed</p> </li> <li> <p>Valid values for the <code>PingStatus</code> filter key: Online | ConnectionLost | Inactive (deprecated)</p> </li> <li> <p>Valid values for the <code>PlatformType</code> filter key: Windows | Linux | MacOS</p> </li> <li> <p>Valid values for the <code>ResourceType</code> filter key: EC2Instance | ManagedInstance</p> </li> <li> <p>Valid values for the <code>SourceType</code> filter key: AWS::EC2::Instance | AWS::SSM::ManagedInstance | AWS::IoT::Thing</p> </li> <li> <p>Valid tag examples: <code>Key=tag-key,Values=Purpose</code> | <code>Key=tag:Purpose,Values=Test</code>.</p> </li> </ul>',
        }),
    ),
    Values: z.intersection(
      InstanceInformationFilterValueSetSchema,
      z.any().meta({ description: 'The filter values.' }),
    ),
  })
  .meta({ description: 'The filters to describe or get information about your managed nodes.' })

export type InstanceInformationStringFilter = z.infer<typeof InstanceInformationStringFilterSchema>

export const InstanceInformationStringFilterListSchema = z
  .array(InstanceInformationStringFilterSchema)
  .min(0)

export type InstanceInformationStringFilterList = z.infer<
  typeof InstanceInformationStringFilterListSchema
>

export const MaxResultsEC2CompatibleSchema = z.int().min(5).max(50)

export type MaxResultsEC2Compatible = z.infer<typeof MaxResultsEC2CompatibleSchema>

export const DescribeInstanceInformationRequestSchema = z.object({
  InstanceInformationFilterList: z
    .intersection(
      InstanceInformationFilterListSchema,
      z
        .any()
        .meta({
          description:
            "<p>This is a legacy method. We recommend that you don't use this method. Instead, use the <code>Filters</code> data type. <code>Filters</code> enables you to return node information by filtering based on tags applied to managed nodes.</p> <note> <p>Attempting to use <code>InstanceInformationFilterList</code> and <code>Filters</code> leads to an exception error. </p> </note>",
        }),
    )
    .exactOptional(),
  Filters: z
    .intersection(
      InstanceInformationStringFilterListSchema,
      z
        .any()
        .meta({
          description:
            "One or more filters. Use a filter to return a more specific list of managed nodes. You can filter based on tags applied to your managed nodes. Tag filters can't be combined with other filter types. Use this <code>Filters</code> data type instead of <code>InstanceInformationFilterList</code>, which is deprecated.",
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsEC2CompatibleSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results. The default value is 10 items. ',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
})

export type DescribeInstanceInformationRequest = z.infer<
  typeof DescribeInstanceInformationRequestSchema
>

export const InvalidInstanceInformationFilterValueSchema = z.any()

export type InvalidInstanceInformationFilterValue = z.infer<
  typeof InvalidInstanceInformationFilterValueSchema
>

export const SnapshotIdSchema = z
  .string()
  .regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/)
  .length(36)

export type SnapshotId = z.infer<typeof SnapshotIdSchema>

export const InstallOverrideListSchema = z
  .string()
  .regex(/^https:\/\/.+$|^s3:\/\/([^\/]+)\/(.*?([^\/]+))$/)
  .min(1)
  .max(256)

export type InstallOverrideList = z.infer<typeof InstallOverrideListSchema>

export const OwnerInformationSchema = z.string().min(1).max(128)

export type OwnerInformation = z.infer<typeof OwnerInformationSchema>

export const PatchInstalledCountSchema = z.int()

export type PatchInstalledCount = z.infer<typeof PatchInstalledCountSchema>

export const PatchInstalledOtherCountSchema = z.int()

export type PatchInstalledOtherCount = z.infer<typeof PatchInstalledOtherCountSchema>

export const PatchInstalledPendingRebootCountSchema = z.int()

export type PatchInstalledPendingRebootCount = z.infer<
  typeof PatchInstalledPendingRebootCountSchema
>

export const PatchInstalledRejectedCountSchema = z.int()

export type PatchInstalledRejectedCount = z.infer<typeof PatchInstalledRejectedCountSchema>

export const PatchMissingCountSchema = z.int()

export type PatchMissingCount = z.infer<typeof PatchMissingCountSchema>

export const PatchFailedCountSchema = z.int()

export type PatchFailedCount = z.infer<typeof PatchFailedCountSchema>

export const PatchUnreportedNotApplicableCountSchema = z.int()

export type PatchUnreportedNotApplicableCount = z.infer<
  typeof PatchUnreportedNotApplicableCountSchema
>

export const PatchNotApplicableCountSchema = z.int()

export type PatchNotApplicableCount = z.infer<typeof PatchNotApplicableCountSchema>

export const PatchOperationTypeSchema = z.enum(['Scan', 'Install'])

export type PatchOperationType = z.infer<typeof PatchOperationTypeSchema>

export const RebootOptionSchema = z.enum(['RebootIfNeeded', 'NoReboot'])

export type RebootOption = z.infer<typeof RebootOptionSchema>

export const PatchCriticalNonCompliantCountSchema = z.int()

export type PatchCriticalNonCompliantCount = z.infer<typeof PatchCriticalNonCompliantCountSchema>

export const PatchSecurityNonCompliantCountSchema = z.int()

export type PatchSecurityNonCompliantCount = z.infer<typeof PatchSecurityNonCompliantCountSchema>

export const PatchOtherNonCompliantCountSchema = z.int()

export type PatchOtherNonCompliantCount = z.infer<typeof PatchOtherNonCompliantCountSchema>

export const InstancePatchStateSchema = z
  .object({
    InstanceId: z.intersection(
      InstanceIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the managed node the high-level patch compliance information was collected for.',
        }),
    ),
    PatchGroup: z.intersection(
      PatchGroupSchema,
      z.any().meta({ description: 'The name of the patch group the managed node belongs to.' }),
    ),
    BaselineId: z.intersection(
      BaselineIdSchema,
      z.any().meta({ description: 'The ID of the patch baseline used to patch the managed node.' }),
    ),
    SnapshotId: z
      .intersection(
        SnapshotIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the patch baseline snapshot used during the patching operation when this compliance data was collected.',
          }),
      )
      .exactOptional(),
    InstallOverrideList: z
      .intersection(
        InstallOverrideListSchema,
        z
          .any()
          .meta({
            description:
              '<p>An https URL or an Amazon Simple Storage Service (Amazon S3) path-style URL to a list of patches to be installed. This patch installation list, which you maintain in an S3 bucket in YAML format and specify in the SSM document <code>AWS-RunPatchBaseline</code>, overrides the patches specified by the default patch baseline.</p> <p>For more information about the <code>InstallOverrideList</code> parameter, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager-about-aws-runpatchbaseline.html">About the <code>AWS-RunPatchBaseline</code> </a> SSM document in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    OwnerInformation: z
      .intersection(
        OwnerInformationSchema,
        z
          .any()
          .meta({
            description:
              'Placeholder information. This field will always be empty in the current release of the service.',
          }),
      )
      .exactOptional(),
    InstalledCount: z
      .intersection(
        PatchInstalledCountSchema,
        z
          .any()
          .meta({
            description:
              'The number of patches from the patch baseline that are installed on the managed node.',
          }),
      )
      .exactOptional(),
    InstalledOtherCount: z
      .intersection(
        PatchInstalledOtherCountSchema,
        z
          .any()
          .meta({
            description:
              'The number of patches not specified in the patch baseline that are installed on the managed node.',
          }),
      )
      .exactOptional(),
    InstalledPendingRebootCount: z
      .intersection(
        PatchInstalledPendingRebootCountSchema,
        z
          .any()
          .meta({
            description:
              'The number of patches installed by Patch Manager since the last time the managed node was rebooted.',
          }),
      )
      .exactOptional(),
    InstalledRejectedCount: z
      .intersection(
        PatchInstalledRejectedCountSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of patches installed on a managed node that are specified in a <code>RejectedPatches</code> list. Patches with a status of <code>InstalledRejected</code> were typically installed before they were added to a <code>RejectedPatches</code> list.</p> <note> <p>If <code>ALLOW_AS_DEPENDENCY</code> is the specified option for <code>RejectedPatchesAction</code>, the value of <code>InstalledRejectedCount</code> will always be <code>0</code> (zero).</p> </note>',
          }),
      )
      .exactOptional(),
    MissingCount: z
      .intersection(
        PatchMissingCountSchema,
        z
          .any()
          .meta({
            description:
              "The number of patches from the patch baseline that are applicable for the managed node but aren't currently installed.",
          }),
      )
      .exactOptional(),
    FailedCount: z
      .intersection(
        PatchFailedCountSchema,
        z
          .any()
          .meta({
            description:
              'The number of patches from the patch baseline that were attempted to be installed during the last patching operation, but failed to install.',
          }),
      )
      .exactOptional(),
    UnreportedNotApplicableCount: z
      .intersection(
        PatchUnreportedNotApplicableCountSchema,
        z
          .any()
          .meta({
            description:
              "The number of patches beyond the supported limit of <code>NotApplicableCount</code> that aren't reported by name to Inventory. Inventory is a capability of Amazon Web Services Systems Manager.",
          }),
      )
      .exactOptional(),
    NotApplicableCount: z
      .intersection(
        PatchNotApplicableCountSchema,
        z
          .any()
          .meta({
            description:
              "The number of patches from the patch baseline that aren't applicable for the managed node and therefore aren't installed on the node. This number may be truncated if the list of patch names is very large. The number of patches beyond this limit are reported in <code>UnreportedNotApplicableCount</code>.",
          }),
      )
      .exactOptional(),
    OperationStartTime: z.intersection(
      DateTimeSchema,
      z
        .any()
        .meta({
          description:
            'The time the most recent patching operation was started on the managed node.',
        }),
    ),
    OperationEndTime: z.intersection(
      DateTimeSchema,
      z
        .any()
        .meta({
          description: 'The time the most recent patching operation completed on the managed node.',
        }),
    ),
    Operation: z.intersection(
      PatchOperationTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of patching operation that was performed: or </p> <ul> <li> <p> <code>SCAN</code> assesses the patch compliance state.</p> </li> <li> <p> <code>INSTALL</code> installs missing patches.</p> </li> </ul>',
        }),
    ),
    LastNoRebootInstallOperationTime: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description:
              'The time of the last attempt to patch the managed node with <code>NoReboot</code> specified as the reboot option.',
          }),
      )
      .exactOptional(),
    RebootOption: z
      .intersection(
        RebootOptionSchema,
        z
          .any()
          .meta({
            description:
              "<p>Indicates the reboot option specified in the patch baseline.</p> <note> <p>Reboot options apply to <code>Install</code> operations only. Reboots aren't attempted for Patch Manager <code>Scan</code> operations.</p> </note> <ul> <li> <p> <code>RebootIfNeeded</code>: Patch Manager tries to reboot the managed node if it installed any patches, or if any patches are detected with a status of <code>InstalledPendingReboot</code>.</p> </li> <li> <p> <code>NoReboot</code>: Patch Manager attempts to install missing packages without trying to reboot the system. Patches installed with this option are assigned a status of <code>InstalledPendingReboot</code>. These patches might not be in effect until a reboot is performed.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    CriticalNonCompliantCount: z
      .intersection(
        PatchCriticalNonCompliantCountSchema,
        z
          .any()
          .meta({
            description:
              "The number of patches per node that are specified as <code>Critical</code> for compliance reporting in the patch baseline aren't installed. These patches might be missing, have failed installation, were rejected, or were installed but awaiting a required managed node reboot. The status of these managed nodes is <code>NON_COMPLIANT</code>.",
          }),
      )
      .exactOptional(),
    SecurityNonCompliantCount: z
      .intersection(
        PatchSecurityNonCompliantCountSchema,
        z
          .any()
          .meta({
            description:
              "The number of patches per node that are specified as <code>Security</code> in a patch advisory aren't installed. These patches might be missing, have failed installation, were rejected, or were installed but awaiting a required managed node reboot. The status of these managed nodes is <code>NON_COMPLIANT</code>.",
          }),
      )
      .exactOptional(),
    OtherNonCompliantCount: z
      .intersection(
        PatchOtherNonCompliantCountSchema,
        z
          .any()
          .meta({
            description:
              "The number of patches per node that are specified as other than <code>Critical</code> or <code>Security</code> but aren't compliant with the patch baseline. The status of these managed nodes is <code>NON_COMPLIANT</code>.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Defines the high-level patch compliance state for a managed node, providing information about the number of installed, missing, not applicable, and failed patches along with metadata about the operation when this information was gathered for the managed node.',
  })

export type InstancePatchState = z.infer<typeof InstancePatchStateSchema>

export const InstancePatchStateListSchema = z.array(InstancePatchStateSchema)

export type InstancePatchStateList = z.infer<typeof InstancePatchStateListSchema>

export const DescribeInstancePatchStatesResultSchema = z.object({
  InstancePatchStates: z
    .intersection(
      InstancePatchStateListSchema,
      z.any().meta({ description: 'The high-level patch state for the requested managed nodes.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        }),
    )
    .exactOptional(),
})

export type DescribeInstancePatchStatesResult = z.infer<
  typeof DescribeInstancePatchStatesResultSchema
>

export const PatchComplianceMaxResultsSchema = z.int().min(10).max(100)

export type PatchComplianceMaxResults = z.infer<typeof PatchComplianceMaxResultsSchema>

export const DescribeInstancePatchStatesRequestSchema = z.object({
  InstanceIds: z.intersection(
    InstanceIdListSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the managed node for which patch state information should be retrieved.',
      }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PatchComplianceMaxResultsSchema,
      z.any().meta({ description: 'The maximum number of managed nodes to return (per page).' }),
    )
    .exactOptional(),
})

export type DescribeInstancePatchStatesRequest = z.infer<
  typeof DescribeInstancePatchStatesRequestSchema
>

export const InstancePatchStatesListSchema = z.array(InstancePatchStateSchema).min(1).max(5)

export type InstancePatchStatesList = z.infer<typeof InstancePatchStatesListSchema>

export const DescribeInstancePatchStatesForPatchGroupResultSchema = z.object({
  InstancePatchStates: z
    .intersection(
      InstancePatchStatesListSchema,
      z.any().meta({ description: 'The high-level patch state for the requested managed nodes. ' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        }),
    )
    .exactOptional(),
})

export type DescribeInstancePatchStatesForPatchGroupResult = z.infer<
  typeof DescribeInstancePatchStatesForPatchGroupResultSchema
>

export const InstancePatchStateFilterKeySchema = z.string().min(1).max(200)

export type InstancePatchStateFilterKey = z.infer<typeof InstancePatchStateFilterKeySchema>

export const InstancePatchStateFilterValueSchema = z.string()

export type InstancePatchStateFilterValue = z.infer<typeof InstancePatchStateFilterValueSchema>

export const InstancePatchStateFilterValuesSchema = z
  .array(InstancePatchStateFilterValueSchema)
  .length(1)

export type InstancePatchStateFilterValues = z.infer<typeof InstancePatchStateFilterValuesSchema>

export const InstancePatchStateOperatorTypeSchema = z.enum([
  'Equal',
  'NotEqual',
  'LessThan',
  'GreaterThan',
])

export type InstancePatchStateOperatorType = z.infer<typeof InstancePatchStateOperatorTypeSchema>

export const InstancePatchStateFilterSchema = z
  .object({
    Key: z.intersection(
      InstancePatchStateFilterKeySchema,
      z
        .any()
        .meta({
          description:
            '<p>The key for the filter. Supported values include the following:</p> <ul> <li> <p> <code>InstalledCount</code> </p> </li> <li> <p> <code>InstalledOtherCount</code> </p> </li> <li> <p> <code>InstalledPendingRebootCount</code> </p> </li> <li> <p> <code>InstalledRejectedCount</code> </p> </li> <li> <p> <code>MissingCount</code> </p> </li> <li> <p> <code>FailedCount</code> </p> </li> <li> <p> <code>UnreportedNotApplicableCount</code> </p> </li> <li> <p> <code>NotApplicableCount</code> </p> </li> </ul>',
        }),
    ),
    Values: z.intersection(
      InstancePatchStateFilterValuesSchema,
      z
        .any()
        .meta({
          description: 'The value for the filter. Must be an integer greater than or equal to 0.',
        }),
    ),
    Type: z.intersection(
      InstancePatchStateOperatorTypeSchema,
      z
        .any()
        .meta({ description: 'The type of comparison that should be performed for the value.' }),
    ),
  })
  .meta({
    description:
      '<p>Defines a filter used in <a>DescribeInstancePatchStatesForPatchGroup</a> to scope down the information returned by the API.</p> <p> <b>Example</b>: To filter for all managed nodes in a patch group having more than three patches with a <code>FailedCount</code> status, use the following for the filter:</p> <ul> <li> <p>Value for <code>Key</code>: <code>FailedCount</code> </p> </li> <li> <p>Value for <code>Type</code>: <code>GreaterThan</code> </p> </li> <li> <p>Value for <code>Values</code>: <code>3</code> </p> </li> </ul>',
  })

export type InstancePatchStateFilter = z.infer<typeof InstancePatchStateFilterSchema>

export const InstancePatchStateFilterListSchema = z
  .array(InstancePatchStateFilterSchema)
  .min(0)
  .max(4)

export type InstancePatchStateFilterList = z.infer<typeof InstancePatchStateFilterListSchema>

export const DescribeInstancePatchStatesForPatchGroupRequestSchema = z.object({
  PatchGroup: z.intersection(
    PatchGroupSchema,
    z
      .any()
      .meta({
        description:
          'The name of the patch group for which the patch state information should be retrieved.',
      }),
  ),
  Filters: z
    .intersection(
      InstancePatchStateFilterListSchema,
      z
        .any()
        .meta({
          description:
            '<p>Each entry in the array is a structure containing:</p> <ul> <li> <p>Key (string between 1 and 200 characters)</p> </li> <li> <p>Values (array containing a single string)</p> </li> <li> <p>Type (string "Equal", "NotEqual", "LessThan", "GreaterThan")</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PatchComplianceMaxResultsSchema,
      z.any().meta({ description: 'The maximum number of patches to return (per page).' }),
    )
    .exactOptional(),
})

export type DescribeInstancePatchStatesForPatchGroupRequest = z.infer<
  typeof DescribeInstancePatchStatesForPatchGroupRequestSchema
>

export const PatchComplianceDataStateSchema = z.enum([
  'INSTALLED',
  'INSTALLED_OTHER',
  'INSTALLED_PENDING_REBOOT',
  'INSTALLED_REJECTED',
  'MISSING',
  'NOT_APPLICABLE',
  'FAILED',
])

export type PatchComplianceDataState = z.infer<typeof PatchComplianceDataStateSchema>

export const PatchCVEIdsSchema = z.string()

export type PatchCVEIds = z.infer<typeof PatchCVEIdsSchema>

export const PatchComplianceDataSchema = z
  .object({
    Title: z.intersection(
      PatchTitleSchema,
      z.any().meta({ description: 'The title of the patch.' }),
    ),
    KBId: z.intersection(
      PatchKbNumberSchema,
      z.any().meta({ description: 'The operating system-specific ID of the patch.' }),
    ),
    Classification: z.intersection(
      PatchClassificationSchema,
      z
        .any()
        .meta({
          description:
            'The classification of the patch, such as <code>SecurityUpdates</code>, <code>Updates</code>, and <code>CriticalUpdates</code>.',
        }),
    ),
    Severity: z.intersection(
      PatchSeveritySchema,
      z
        .any()
        .meta({
          description:
            'The severity of the patch such as <code>Critical</code>, <code>Important</code>, and <code>Moderate</code>.',
        }),
    ),
    State: z.intersection(
      PatchComplianceDataStateSchema,
      z
        .any()
        .meta({
          description:
            '<p>The state of the patch on the managed node, such as INSTALLED or FAILED.</p> <p>For descriptions of each patch state, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-compliance-about.html#sysman-compliance-monitor-patch">About patch compliance</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
        }),
    ),
    InstalledTime: z.intersection(
      DateTimeSchema,
      z
        .any()
        .meta({
          description:
            'The date/time the patch was installed on the managed node. Not all operating systems provide this level of information.',
        }),
    ),
    CVEIds: z
      .intersection(
        PatchCVEIdsSchema,
        z
          .any()
          .meta({
            description:
              'The IDs of one or more Common Vulnerabilities and Exposure (CVE) issues that are resolved by the patch.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about the state of a patch on a particular managed node as it relates to the patch baseline used to patch the node.',
  })

export type PatchComplianceData = z.infer<typeof PatchComplianceDataSchema>

export const PatchComplianceDataListSchema = z.array(PatchComplianceDataSchema)

export type PatchComplianceDataList = z.infer<typeof PatchComplianceDataListSchema>

export const DescribeInstancePatchesResultSchema = z.object({
  Patches: z
    .intersection(
      PatchComplianceDataListSchema,
      z
        .any()
        .meta({
          description:
            '<p>Each entry in the array is a structure containing:</p> <ul> <li> <p>Title (string)</p> </li> <li> <p>KBId (string)</p> </li> <li> <p>Classification (string)</p> </li> <li> <p>Severity (string)</p> </li> <li> <p>State (string, such as "INSTALLED" or "FAILED")</p> </li> <li> <p>InstalledTime (DateTime)</p> </li> <li> <p>InstalledBy (string)</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        }),
    )
    .exactOptional(),
})

export type DescribeInstancePatchesResult = z.infer<typeof DescribeInstancePatchesResultSchema>

export const DescribeInstancePatchesRequestSchema = z.object({
  InstanceId: z.intersection(
    InstanceIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the managed node whose patch state information should be retrieved.',
      }),
  ),
  Filters: z
    .intersection(
      PatchOrchestratorFilterListSchema,
      z
        .any()
        .meta({
          description:
            '<p>Each element in the array is a structure containing a key-value pair.</p> <p>Supported keys for <code>DescribeInstancePatches</code>include the following:</p> <ul> <li> <p> <b> <code>Classification</code> </b> </p> <p>Sample values: <code>Security</code> | <code>SecurityUpdates</code> </p> </li> <li> <p> <b> <code>KBId</code> </b> </p> <p>Sample values: <code>KB4480056</code> | <code>java-1.7.0-openjdk.x86_64</code> </p> </li> <li> <p> <b> <code>Severity</code> </b> </p> <p>Sample values: <code>Important</code> | <code>Medium</code> | <code>Low</code> </p> </li> <li> <p> <b> <code>State</code> </b> </p> <p>Sample values: <code>Installed</code> | <code>InstalledOther</code> | <code>InstalledPendingReboot</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PatchComplianceMaxResultsSchema,
      z.any().meta({ description: 'The maximum number of patches to return (per page).' }),
    )
    .exactOptional(),
})

export type DescribeInstancePatchesRequest = z.infer<typeof DescribeInstancePatchesRequestSchema>

export const InventoryDeletionStartTimeSchema = z.iso.datetime({ offset: true })

export type InventoryDeletionStartTime = z.infer<typeof InventoryDeletionStartTimeSchema>

export const InventoryDeletionStatusSchema = z.enum(['InProgress', 'Complete'])

export type InventoryDeletionStatus = z.infer<typeof InventoryDeletionStatusSchema>

export const InventoryDeletionLastStatusMessageSchema = z.string()

export type InventoryDeletionLastStatusMessage = z.infer<
  typeof InventoryDeletionLastStatusMessageSchema
>

export const InventoryDeletionLastStatusUpdateTimeSchema = z.iso.datetime({ offset: true })

export type InventoryDeletionLastStatusUpdateTime = z.infer<
  typeof InventoryDeletionLastStatusUpdateTimeSchema
>

export const InventoryDeletionStatusItemSchema = z
  .object({
    DeletionId: z
      .intersection(
        UUIDSchema,
        z
          .any()
          .meta({
            description: 'The deletion ID returned by the <code>DeleteInventory</code> operation.',
          }),
      )
      .exactOptional(),
    TypeName: z
      .intersection(
        InventoryItemTypeNameSchema,
        z.any().meta({ description: 'The name of the inventory data type.' }),
      )
      .exactOptional(),
    DeletionStartTime: z
      .intersection(
        InventoryDeletionStartTimeSchema,
        z.any().meta({ description: 'The UTC timestamp when the delete operation started.' }),
      )
      .exactOptional(),
    LastStatus: z
      .intersection(
        InventoryDeletionStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of the operation. Possible values are InProgress and Complete.',
          }),
      )
      .exactOptional(),
    LastStatusMessage: z
      .intersection(
        InventoryDeletionLastStatusMessageSchema,
        z.any().meta({ description: 'Information about the status.' }),
      )
      .exactOptional(),
    DeletionSummary: z
      .intersection(
        InventoryDeletionSummarySchema,
        z
          .any()
          .meta({
            description:
              'Information about the delete operation. For more information about this summary, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-inventory-custom.html#sysman-inventory-delete">Understanding the delete inventory summary</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
          }),
      )
      .exactOptional(),
    LastStatusUpdateTime: z
      .intersection(
        InventoryDeletionLastStatusUpdateTimeSchema,
        z.any().meta({ description: 'The UTC timestamp of when the last status report.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Status information returned by the <code>DeleteInventory</code> operation.',
  })

export type InventoryDeletionStatusItem = z.infer<typeof InventoryDeletionStatusItemSchema>

export const InventoryDeletionsListSchema = z.array(InventoryDeletionStatusItemSchema)

export type InventoryDeletionsList = z.infer<typeof InventoryDeletionsListSchema>

export const DescribeInventoryDeletionsResultSchema = z.object({
  InventoryDeletions: z
    .intersection(
      InventoryDeletionsListSchema,
      z.any().meta({ description: 'A list of status items for deleted inventory.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. Use this token to get the next set of results.',
        }),
    )
    .exactOptional(),
})

export type DescribeInventoryDeletionsResult = z.infer<
  typeof DescribeInventoryDeletionsResultSchema
>

export const DescribeInventoryDeletionsRequestSchema = z.object({
  DeletionId: z
    .intersection(
      UUIDSchema,
      z
        .any()
        .meta({
          description:
            'Specify the delete inventory ID for which you want information. This ID was returned by the <code>DeleteInventory</code> operation.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description: 'A token to start the list. Use this token to get the next set of results. ',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
    )
    .exactOptional(),
})

export type DescribeInventoryDeletionsRequest = z.infer<
  typeof DescribeInventoryDeletionsRequestSchema
>

export const InvalidDeletionIdExceptionSchema = z.any()

export type InvalidDeletionIdException = z.infer<typeof InvalidDeletionIdExceptionSchema>

export const MaintenanceWindowExecutionTaskIdSchema = z
  .string()
  .regex(/^[0-9a-fA-F]{8}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{12}$/)
  .length(36)

export type MaintenanceWindowExecutionTaskId = z.infer<
  typeof MaintenanceWindowExecutionTaskIdSchema
>

export const MaintenanceWindowExecutionTaskInvocationIdSchema = z
  .string()
  .regex(/^[0-9a-fA-F]{8}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{12}$/)
  .length(36)

export type MaintenanceWindowExecutionTaskInvocationId = z.infer<
  typeof MaintenanceWindowExecutionTaskInvocationIdSchema
>

export const MaintenanceWindowExecutionTaskExecutionIdSchema = z.string()

export type MaintenanceWindowExecutionTaskExecutionId = z.infer<
  typeof MaintenanceWindowExecutionTaskExecutionIdSchema
>

export const MaintenanceWindowTaskTypeSchema = z.enum([
  'RUN_COMMAND',
  'AUTOMATION',
  'STEP_FUNCTIONS',
  'LAMBDA',
])

export type MaintenanceWindowTaskType = z.infer<typeof MaintenanceWindowTaskTypeSchema>

export const MaintenanceWindowExecutionTaskInvocationParametersSchema = z.string()

export type MaintenanceWindowExecutionTaskInvocationParameters = z.infer<
  typeof MaintenanceWindowExecutionTaskInvocationParametersSchema
>

export const MaintenanceWindowExecutionStatusSchema = z.enum([
  'PENDING',
  'IN_PROGRESS',
  'SUCCESS',
  'FAILED',
  'TIMED_OUT',
  'CANCELLING',
  'CANCELLED',
  'SKIPPED_OVERLAPPING',
])

export type MaintenanceWindowExecutionStatus = z.infer<
  typeof MaintenanceWindowExecutionStatusSchema
>

export const MaintenanceWindowExecutionStatusDetailsSchema = z.string().min(0).max(250)

export type MaintenanceWindowExecutionStatusDetails = z.infer<
  typeof MaintenanceWindowExecutionStatusDetailsSchema
>

export const MaintenanceWindowTaskTargetIdSchema = z.string().max(36)

export type MaintenanceWindowTaskTargetId = z.infer<typeof MaintenanceWindowTaskTargetIdSchema>

export const MaintenanceWindowExecutionTaskInvocationIdentitySchema = z
  .object({
    WindowExecutionId: z
      .intersection(
        MaintenanceWindowExecutionIdSchema,
        z
          .any()
          .meta({ description: 'The ID of the maintenance window execution that ran the task.' }),
      )
      .exactOptional(),
    TaskExecutionId: z
      .intersection(
        MaintenanceWindowExecutionTaskIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the specific task execution in the maintenance window execution.',
          }),
      )
      .exactOptional(),
    InvocationId: z
      .intersection(
        MaintenanceWindowExecutionTaskInvocationIdSchema,
        z.any().meta({ description: 'The ID of the task invocation.' }),
      )
      .exactOptional(),
    ExecutionId: z
      .intersection(
        MaintenanceWindowExecutionTaskExecutionIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the action performed in the service that actually handled the task invocation. If the task type is <code>RUN_COMMAND</code>, this value is the command ID.',
          }),
      )
      .exactOptional(),
    TaskType: z
      .intersection(
        MaintenanceWindowTaskTypeSchema,
        z.any().meta({ description: 'The task type.' }),
      )
      .exactOptional(),
    Parameters: z
      .intersection(
        MaintenanceWindowExecutionTaskInvocationParametersSchema,
        z
          .any()
          .meta({
            description: 'The parameters that were provided for the invocation when it was run.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        MaintenanceWindowExecutionStatusSchema,
        z.any().meta({ description: 'The status of the task invocation.' }),
      )
      .exactOptional(),
    StatusDetails: z
      .intersection(
        MaintenanceWindowExecutionStatusDetailsSchema,
        z
          .any()
          .meta({
            description:
              'The details explaining the status of the task invocation. Not available for all status values. ',
          }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The time the invocation started.' }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The time the invocation finished.' }),
      )
      .exactOptional(),
    OwnerInformation: z
      .intersection(
        OwnerInformationSchema,
        z
          .any()
          .meta({
            description:
              'User-provided value that was specified when the target was registered with the maintenance window. This was also included in any Amazon CloudWatch Events events raised during the task invocation.',
          }),
      )
      .exactOptional(),
    WindowTargetId: z
      .intersection(
        MaintenanceWindowTaskTargetIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the target definition in this maintenance window the invocation was performed for.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the information about a task invocation for a particular target as part of a task execution performed as part of a maintenance window execution.',
  })

export type MaintenanceWindowExecutionTaskInvocationIdentity = z.infer<
  typeof MaintenanceWindowExecutionTaskInvocationIdentitySchema
>

export const MaintenanceWindowExecutionTaskInvocationIdentityListSchema = z.array(
  MaintenanceWindowExecutionTaskInvocationIdentitySchema,
)

export type MaintenanceWindowExecutionTaskInvocationIdentityList = z.infer<
  typeof MaintenanceWindowExecutionTaskInvocationIdentityListSchema
>

export const DescribeMaintenanceWindowExecutionTaskInvocationsResultSchema = z.object({
  WindowExecutionTaskInvocationIdentities: z
    .intersection(
      MaintenanceWindowExecutionTaskInvocationIdentityListSchema,
      z
        .any()
        .meta({ description: 'Information about the task invocation results per invocation.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        }),
    )
    .exactOptional(),
})

export type DescribeMaintenanceWindowExecutionTaskInvocationsResult = z.infer<
  typeof DescribeMaintenanceWindowExecutionTaskInvocationsResultSchema
>

export const MaintenanceWindowFilterKeySchema = z.string().min(1).max(128)

export type MaintenanceWindowFilterKey = z.infer<typeof MaintenanceWindowFilterKeySchema>

export const MaintenanceWindowFilterValueSchema = z.string().min(1).max(256)

export type MaintenanceWindowFilterValue = z.infer<typeof MaintenanceWindowFilterValueSchema>

export const MaintenanceWindowFilterValuesSchema = z.array(MaintenanceWindowFilterValueSchema)

export type MaintenanceWindowFilterValues = z.infer<typeof MaintenanceWindowFilterValuesSchema>

export const MaintenanceWindowFilterSchema = z
  .object({
    Key: z
      .intersection(
        MaintenanceWindowFilterKeySchema,
        z.any().meta({ description: 'The name of the filter.' }),
      )
      .exactOptional(),
    Values: z
      .intersection(
        MaintenanceWindowFilterValuesSchema,
        z.any().meta({ description: 'The filter values.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Filter used in the request. Supported filter keys depend on the API operation that includes the filter. API operations that use <code>MaintenanceWindowFilter&gt;</code> include the following:</p> <ul> <li> <p> <a>DescribeMaintenanceWindowExecutions</a> </p> </li> <li> <p> <a>DescribeMaintenanceWindowExecutionTaskInvocations</a> </p> </li> <li> <p> <a>DescribeMaintenanceWindowExecutionTasks</a> </p> </li> <li> <p> <a>DescribeMaintenanceWindows</a> </p> </li> <li> <p> <a>DescribeMaintenanceWindowTargets</a> </p> </li> <li> <p> <a>DescribeMaintenanceWindowTasks</a> </p> </li> </ul>',
  })

export type MaintenanceWindowFilter = z.infer<typeof MaintenanceWindowFilterSchema>

export const MaintenanceWindowFilterListSchema = z
  .array(MaintenanceWindowFilterSchema)
  .min(0)
  .max(5)

export type MaintenanceWindowFilterList = z.infer<typeof MaintenanceWindowFilterListSchema>

export const MaintenanceWindowMaxResultsSchema = z.int().min(10).max(100)

export type MaintenanceWindowMaxResults = z.infer<typeof MaintenanceWindowMaxResultsSchema>

export const DescribeMaintenanceWindowExecutionTaskInvocationsRequestSchema = z.object({
  WindowExecutionId: z.intersection(
    MaintenanceWindowExecutionIdSchema,
    z
      .any()
      .meta({ description: 'The ID of the maintenance window execution the task is part of.' }),
  ),
  TaskId: z.intersection(
    MaintenanceWindowExecutionTaskIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the specific task in the maintenance window task that should be retrieved.',
      }),
  ),
  Filters: z
    .intersection(
      MaintenanceWindowFilterListSchema,
      z
        .any()
        .meta({
          description:
            'Optional filters used to scope down the returned task invocations. The supported filter key is <code>STATUS</code> with the corresponding values <code>PENDING</code>, <code>IN_PROGRESS</code>, <code>SUCCESS</code>, <code>FAILED</code>, <code>TIMED_OUT</code>, <code>CANCELLING</code>, and <code>CANCELLED</code>.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaintenanceWindowMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
})

export type DescribeMaintenanceWindowExecutionTaskInvocationsRequest = z.infer<
  typeof DescribeMaintenanceWindowExecutionTaskInvocationsRequestSchema
>

export const MaintenanceWindowTaskArnSchema = z.string().min(1).max(1600)

export type MaintenanceWindowTaskArn = z.infer<typeof MaintenanceWindowTaskArnSchema>

export const MaintenanceWindowExecutionTaskIdentitySchema = z
  .object({
    WindowExecutionId: z
      .intersection(
        MaintenanceWindowExecutionIdSchema,
        z
          .any()
          .meta({ description: 'The ID of the maintenance window execution that ran the task.' }),
      )
      .exactOptional(),
    TaskExecutionId: z
      .intersection(
        MaintenanceWindowExecutionTaskIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the specific task execution in the maintenance window execution.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        MaintenanceWindowExecutionStatusSchema,
        z.any().meta({ description: 'The status of the task execution.' }),
      )
      .exactOptional(),
    StatusDetails: z
      .intersection(
        MaintenanceWindowExecutionStatusDetailsSchema,
        z
          .any()
          .meta({
            description:
              'The details explaining the status of the task execution. Not available for all status values.',
          }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The time the task execution started.' }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The time the task execution finished.' }),
      )
      .exactOptional(),
    TaskArn: z
      .intersection(
        MaintenanceWindowTaskArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the task that ran.' }),
      )
      .exactOptional(),
    TaskType: z
      .intersection(
        MaintenanceWindowTaskTypeSchema,
        z.any().meta({ description: 'The type of task that ran.' }),
      )
      .exactOptional(),
    AlarmConfiguration: z
      .intersection(
        AlarmConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The details for the CloudWatch alarm applied to your maintenance window task.',
          }),
      )
      .exactOptional(),
    TriggeredAlarms: z
      .intersection(
        AlarmStateInformationListSchema,
        z
          .any()
          .meta({
            description: 'The CloudWatch alarm that was invoked by the maintenance window task.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about a task execution performed as part of a maintenance window execution.',
  })

export type MaintenanceWindowExecutionTaskIdentity = z.infer<
  typeof MaintenanceWindowExecutionTaskIdentitySchema
>

export const MaintenanceWindowExecutionTaskIdentityListSchema = z.array(
  MaintenanceWindowExecutionTaskIdentitySchema,
)

export type MaintenanceWindowExecutionTaskIdentityList = z.infer<
  typeof MaintenanceWindowExecutionTaskIdentityListSchema
>

export const DescribeMaintenanceWindowExecutionTasksResultSchema = z.object({
  WindowExecutionTaskIdentities: z
    .intersection(
      MaintenanceWindowExecutionTaskIdentityListSchema,
      z.any().meta({ description: 'Information about the task executions.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        }),
    )
    .exactOptional(),
})

export type DescribeMaintenanceWindowExecutionTasksResult = z.infer<
  typeof DescribeMaintenanceWindowExecutionTasksResultSchema
>

export const DescribeMaintenanceWindowExecutionTasksRequestSchema = z.object({
  WindowExecutionId: z.intersection(
    MaintenanceWindowExecutionIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the maintenance window execution whose task executions should be retrieved.',
      }),
  ),
  Filters: z
    .intersection(
      MaintenanceWindowFilterListSchema,
      z
        .any()
        .meta({
          description:
            'Optional filters used to scope down the returned tasks. The supported filter key is <code>STATUS</code> with the corresponding values <code>PENDING</code>, <code>IN_PROGRESS</code>, <code>SUCCESS</code>, <code>FAILED</code>, <code>TIMED_OUT</code>, <code>CANCELLING</code>, and <code>CANCELLED</code>.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaintenanceWindowMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
})

export type DescribeMaintenanceWindowExecutionTasksRequest = z.infer<
  typeof DescribeMaintenanceWindowExecutionTasksRequestSchema
>

export const MaintenanceWindowExecutionSchema = z
  .object({
    WindowId: z
      .intersection(
        MaintenanceWindowIdSchema,
        z.any().meta({ description: 'The ID of the maintenance window.' }),
      )
      .exactOptional(),
    WindowExecutionId: z
      .intersection(
        MaintenanceWindowExecutionIdSchema,
        z.any().meta({ description: 'The ID of the maintenance window execution.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        MaintenanceWindowExecutionStatusSchema,
        z.any().meta({ description: 'The status of the execution.' }),
      )
      .exactOptional(),
    StatusDetails: z
      .intersection(
        MaintenanceWindowExecutionStatusDetailsSchema,
        z
          .any()
          .meta({
            description: 'The details explaining the status. Not available for all status values.',
          }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The time the execution started.' }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The time the execution finished.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the information about an execution of a maintenance window. ' })

export type MaintenanceWindowExecution = z.infer<typeof MaintenanceWindowExecutionSchema>

export const MaintenanceWindowExecutionListSchema = z.array(MaintenanceWindowExecutionSchema)

export type MaintenanceWindowExecutionList = z.infer<typeof MaintenanceWindowExecutionListSchema>

export const DescribeMaintenanceWindowExecutionsResultSchema = z.object({
  WindowExecutions: z
    .intersection(
      MaintenanceWindowExecutionListSchema,
      z.any().meta({ description: 'Information about the maintenance window executions.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        }),
    )
    .exactOptional(),
})

export type DescribeMaintenanceWindowExecutionsResult = z.infer<
  typeof DescribeMaintenanceWindowExecutionsResultSchema
>

export const DescribeMaintenanceWindowExecutionsRequestSchema = z.object({
  WindowId: z.intersection(
    MaintenanceWindowIdSchema,
    z
      .any()
      .meta({
        description: 'The ID of the maintenance window whose executions should be retrieved.',
      }),
  ),
  Filters: z
    .intersection(
      MaintenanceWindowFilterListSchema,
      z
        .any()
        .meta({
          description:
            '<p>Each entry in the array is a structure containing:</p> <ul> <li> <p>Key. A string between 1 and 128 characters. Supported keys include <code>ExecutedBefore</code> and <code>ExecutedAfter</code>.</p> </li> <li> <p>Values. An array of strings, each between 1 and 256 characters. Supported values are date/time strings in a valid ISO 8601 date/time format, such as <code>2021-11-04T05:00:00Z</code>.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaintenanceWindowMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
})

export type DescribeMaintenanceWindowExecutionsRequest = z.infer<
  typeof DescribeMaintenanceWindowExecutionsRequestSchema
>

export const ScheduledWindowExecutionSchema = z
  .object({
    WindowId: z
      .intersection(
        MaintenanceWindowIdSchema,
        z.any().meta({ description: 'The ID of the maintenance window to be run.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        MaintenanceWindowNameSchema,
        z.any().meta({ description: 'The name of the maintenance window to be run.' }),
      )
      .exactOptional(),
    ExecutionTime: z
      .intersection(
        MaintenanceWindowStringDateTimeSchema,
        z
          .any()
          .meta({
            description:
              'The time, in ISO-8601 Extended format, that the maintenance window is scheduled to be run.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a scheduled execution for a maintenance window.' })

export type ScheduledWindowExecution = z.infer<typeof ScheduledWindowExecutionSchema>

export const ScheduledWindowExecutionListSchema = z.array(ScheduledWindowExecutionSchema)

export type ScheduledWindowExecutionList = z.infer<typeof ScheduledWindowExecutionListSchema>

export const DescribeMaintenanceWindowScheduleResultSchema = z.object({
  ScheduledWindowExecutions: z
    .intersection(
      ScheduledWindowExecutionListSchema,
      z
        .any()
        .meta({
          description:
            'Information about maintenance window executions scheduled for the specified time range.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. (You use this token in the next call.)',
        }),
    )
    .exactOptional(),
})

export type DescribeMaintenanceWindowScheduleResult = z.infer<
  typeof DescribeMaintenanceWindowScheduleResultSchema
>

export const MaintenanceWindowResourceTypeSchema = z.enum(['INSTANCE', 'RESOURCE_GROUP'])

export type MaintenanceWindowResourceType = z.infer<typeof MaintenanceWindowResourceTypeSchema>

export const MaintenanceWindowSearchMaxResultsSchema = z.int().min(1)

export type MaintenanceWindowSearchMaxResults = z.infer<
  typeof MaintenanceWindowSearchMaxResultsSchema
>

export const DescribeMaintenanceWindowScheduleRequestSchema = z.object({
  WindowId: z
    .intersection(
      MaintenanceWindowIdSchema,
      z
        .any()
        .meta({ description: 'The ID of the maintenance window to retrieve information about.' }),
    )
    .exactOptional(),
  Targets: z
    .intersection(
      TargetsSchema,
      z
        .any()
        .meta({
          description: 'The managed node ID or key-value pair to retrieve information about.',
        }),
    )
    .exactOptional(),
  ResourceType: z
    .intersection(
      MaintenanceWindowResourceTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of resource you want to retrieve information about. For example, <code>INSTANCE</code>.',
        }),
    )
    .exactOptional(),
  Filters: z
    .intersection(
      PatchOrchestratorFilterListSchema,
      z
        .any()
        .meta({
          description:
            'Filters used to limit the range of results. For example, you can limit maintenance window executions to only those scheduled before or after a certain date and time.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaintenanceWindowSearchMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
})

export type DescribeMaintenanceWindowScheduleRequest = z.infer<
  typeof DescribeMaintenanceWindowScheduleRequestSchema
>

export const MaintenanceWindowTargetSchema = z
  .object({
    WindowId: z
      .intersection(
        MaintenanceWindowIdSchema,
        z
          .any()
          .meta({ description: 'The ID of the maintenance window to register the target with.' }),
      )
      .exactOptional(),
    WindowTargetId: z
      .intersection(
        MaintenanceWindowTargetIdSchema,
        z.any().meta({ description: 'The ID of the target.' }),
      )
      .exactOptional(),
    ResourceType: z
      .intersection(
        MaintenanceWindowResourceTypeSchema,
        z
          .any()
          .meta({
            description: 'The type of target that is being registered with the maintenance window.',
          }),
      )
      .exactOptional(),
    Targets: z
      .intersection(
        TargetsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The targets, either managed nodes or tags.</p> <p>Specify managed nodes using the following format:</p> <p> <code>Key=instanceids,Values=&lt;instanceid1&gt;,&lt;instanceid2&gt;</code> </p> <p>Tags are specified using the following format:</p> <p> <code>Key=&lt;tag name&gt;,Values=&lt;tag value&gt;</code>.</p>',
          }),
      )
      .exactOptional(),
    OwnerInformation: z
      .intersection(
        OwnerInformationSchema,
        z
          .any()
          .meta({
            description:
              'A user-provided value that will be included in any Amazon CloudWatch Events events that are raised while running tasks for these targets in this maintenance window.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        MaintenanceWindowNameSchema,
        z.any().meta({ description: 'The name for the maintenance window target.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        MaintenanceWindowDescriptionSchema,
        z.any().meta({ description: 'A description for the target.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The target registered with the maintenance window.' })

export type MaintenanceWindowTarget = z.infer<typeof MaintenanceWindowTargetSchema>

export const MaintenanceWindowTargetListSchema = z.array(MaintenanceWindowTargetSchema)

export type MaintenanceWindowTargetList = z.infer<typeof MaintenanceWindowTargetListSchema>

export const DescribeMaintenanceWindowTargetsResultSchema = z.object({
  Targets: z
    .intersection(
      MaintenanceWindowTargetListSchema,
      z.any().meta({ description: 'Information about the targets in the maintenance window.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        }),
    )
    .exactOptional(),
})

export type DescribeMaintenanceWindowTargetsResult = z.infer<
  typeof DescribeMaintenanceWindowTargetsResultSchema
>

export const DescribeMaintenanceWindowTargetsRequestSchema = z.object({
  WindowId: z.intersection(
    MaintenanceWindowIdSchema,
    z
      .any()
      .meta({ description: 'The ID of the maintenance window whose targets should be retrieved.' }),
  ),
  Filters: z
    .intersection(
      MaintenanceWindowFilterListSchema,
      z
        .any()
        .meta({
          description:
            'Optional filters that can be used to narrow down the scope of the returned window targets. The supported filter keys are <code>Type</code>, <code>WindowTargetId</code>, and <code>OwnerInformation</code>.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaintenanceWindowMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
})

export type DescribeMaintenanceWindowTargetsRequest = z.infer<
  typeof DescribeMaintenanceWindowTargetsRequestSchema
>

export const MaintenanceWindowTaskParameterValueSchema = z.string().min(1).max(255)

export type MaintenanceWindowTaskParameterValue = z.infer<
  typeof MaintenanceWindowTaskParameterValueSchema
>

export const MaintenanceWindowTaskParameterValueListSchema = z.array(
  MaintenanceWindowTaskParameterValueSchema,
)

export type MaintenanceWindowTaskParameterValueList = z.infer<
  typeof MaintenanceWindowTaskParameterValueListSchema
>

export const MaintenanceWindowTaskParameterValueExpressionSchema = z
  .object({
    Values: z
      .intersection(
        MaintenanceWindowTaskParameterValueListSchema,
        z
          .any()
          .meta({
            description:
              'This field contains an array of 0 or more strings, each 1 to 255 characters in length.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Defines the values for a task parameter.' })

export type MaintenanceWindowTaskParameterValueExpression = z.infer<
  typeof MaintenanceWindowTaskParameterValueExpressionSchema
>

export const MaintenanceWindowTaskParametersSchema = z.record(
  z.string(),
  MaintenanceWindowTaskParameterValueExpressionSchema,
)

export type MaintenanceWindowTaskParameters = z.infer<typeof MaintenanceWindowTaskParametersSchema>

export const MaintenanceWindowTaskPrioritySchema = z.int().min(0)

export type MaintenanceWindowTaskPriority = z.infer<typeof MaintenanceWindowTaskPrioritySchema>

export const LoggingInfoSchema = z
  .object({
    S3BucketName: z.intersection(
      S3BucketNameSchema,
      z.any().meta({ description: 'The name of an S3 bucket where execution logs are stored.' }),
    ),
    S3KeyPrefix: z
      .intersection(
        S3KeyPrefixSchema,
        z.any().meta({ description: '(Optional) The S3 bucket subfolder. ' }),
      )
      .exactOptional(),
    S3Region: z.intersection(
      S3RegionSchema,
      z
        .any()
        .meta({ description: 'The Amazon Web Services Region where the S3 bucket is located.' }),
    ),
  })
  .meta({
    description:
      '<p>Information about an Amazon Simple Storage Service (Amazon S3) bucket to write managed node-level logs to.</p> <note> <p> <code>LoggingInfo</code> has been deprecated. To specify an Amazon Simple Storage Service (Amazon S3) bucket to contain logs, instead use the <code>OutputS3BucketName</code> and <code>OutputS3KeyPrefix</code> options in the <code>TaskInvocationParameters</code> structure. For information about how Amazon Web Services Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> </note>',
  })

export type LoggingInfo = z.infer<typeof LoggingInfoSchema>

export const ServiceRoleSchema = z.string()

export type ServiceRole = z.infer<typeof ServiceRoleSchema>

export const MaintenanceWindowTaskCutoffBehaviorSchema = z.enum(['CONTINUE_TASK', 'CANCEL_TASK'])

export type MaintenanceWindowTaskCutoffBehavior = z.infer<
  typeof MaintenanceWindowTaskCutoffBehaviorSchema
>

export const MaintenanceWindowTaskSchema = z
  .object({
    WindowId: z
      .intersection(
        MaintenanceWindowIdSchema,
        z
          .any()
          .meta({ description: 'The ID of the maintenance window where the task is registered.' }),
      )
      .exactOptional(),
    WindowTaskId: z
      .intersection(MaintenanceWindowTaskIdSchema, z.any().meta({ description: 'The task ID.' }))
      .exactOptional(),
    TaskArn: z
      .intersection(
        MaintenanceWindowTaskArnSchema,
        z
          .any()
          .meta({
            description:
              "The resource that the task uses during execution. For <code>RUN_COMMAND</code> and <code>AUTOMATION</code> task types, <code>TaskArn</code> is the Amazon Web Services Systems Manager (SSM document) name or ARN. For <code>LAMBDA</code> tasks, it's the function name or ARN. For <code>STEP_FUNCTIONS</code> tasks, it's the state machine ARN.",
          }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        MaintenanceWindowTaskTypeSchema,
        z.any().meta({ description: 'The type of task.' }),
      )
      .exactOptional(),
    Targets: z
      .intersection(
        TargetsSchema,
        z
          .any()
          .meta({
            description:
              'The targets (either managed nodes or tags). Managed nodes are specified using <code>Key=instanceids,Values=&lt;instanceid1&gt;,&lt;instanceid2&gt;</code>. Tags are specified using <code>Key=&lt;tag name&gt;,Values=&lt;tag value&gt;</code>.',
          }),
      )
      .exactOptional(),
    TaskParameters: z
      .intersection(
        MaintenanceWindowTaskParametersSchema,
        z
          .any()
          .meta({
            description:
              '<p>The parameters that should be passed to the task when it is run.</p> <note> <p> <code>TaskParameters</code> has been deprecated. To specify parameters to pass to a task when it runs, instead use the <code>Parameters</code> option in the <code>TaskInvocationParameters</code> structure. For information about how Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> </note>',
          }),
      )
      .exactOptional(),
    Priority: z
      .intersection(
        MaintenanceWindowTaskPrioritySchema,
        z
          .any()
          .meta({
            description:
              'The priority of the task in the maintenance window. The lower the number, the higher the priority. Tasks that have the same priority are scheduled in parallel.',
          }),
      )
      .exactOptional(),
    LoggingInfo: z
      .intersection(
        LoggingInfoSchema,
        z
          .any()
          .meta({
            description:
              '<p>Information about an S3 bucket to write task-level logs to.</p> <note> <p> <code>LoggingInfo</code> has been deprecated. To specify an Amazon Simple Storage Service (Amazon S3) bucket to contain logs, instead use the <code>OutputS3BucketName</code> and <code>OutputS3KeyPrefix</code> options in the <code>TaskInvocationParameters</code> structure. For information about how Amazon Web Services Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> </note>',
          }),
      )
      .exactOptional(),
    ServiceRoleArn: z
      .intersection(
        ServiceRoleSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) service role to use to publish Amazon Simple Notification Service (Amazon SNS) notifications for maintenance window Run Command tasks.',
          }),
      )
      .exactOptional(),
    MaxConcurrency: z
      .intersection(
        MaxConcurrencySchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum number of targets this task can be run for, in parallel.</p> <note> <p>Although this element is listed as "Required: No", a value can be omitted only when you are registering or updating a <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/maintenance-windows-targetless-tasks.html">targetless task</a> You must provide a value in all other cases.</p> <p>For maintenance window tasks without a target specified, you can\'t supply a value for this option. Instead, the system inserts a placeholder value of <code>1</code>. This value doesn\'t affect the running of your task.</p> </note>',
          }),
      )
      .exactOptional(),
    MaxErrors: z
      .intersection(
        MaxErrorsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum number of errors allowed before this task stops being scheduled.</p> <note> <p>Although this element is listed as "Required: No", a value can be omitted only when you are registering or updating a <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/maintenance-windows-targetless-tasks.html">targetless task</a> You must provide a value in all other cases.</p> <p>For maintenance window tasks without a target specified, you can\'t supply a value for this option. Instead, the system inserts a placeholder value of <code>1</code>. This value doesn\'t affect the running of your task.</p> </note>',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(MaintenanceWindowNameSchema, z.any().meta({ description: 'The task name.' }))
      .exactOptional(),
    Description: z
      .intersection(
        MaintenanceWindowDescriptionSchema,
        z.any().meta({ description: 'A description of the task.' }),
      )
      .exactOptional(),
    CutoffBehavior: z
      .intersection(
        MaintenanceWindowTaskCutoffBehaviorSchema,
        z
          .any()
          .meta({
            description:
              'The specification for whether tasks should continue to run after the cutoff time specified in the maintenance windows is reached. ',
          }),
      )
      .exactOptional(),
    AlarmConfiguration: z
      .intersection(
        AlarmConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The details for the CloudWatch alarm applied to your maintenance window task.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a task defined for a maintenance window.' })

export type MaintenanceWindowTask = z.infer<typeof MaintenanceWindowTaskSchema>

export const MaintenanceWindowTaskListSchema = z.array(MaintenanceWindowTaskSchema)

export type MaintenanceWindowTaskList = z.infer<typeof MaintenanceWindowTaskListSchema>

export const DescribeMaintenanceWindowTasksResultSchema = z.object({
  Tasks: z
    .intersection(
      MaintenanceWindowTaskListSchema,
      z.any().meta({ description: 'Information about the tasks in the maintenance window.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        }),
    )
    .exactOptional(),
})

export type DescribeMaintenanceWindowTasksResult = z.infer<
  typeof DescribeMaintenanceWindowTasksResultSchema
>

export const DescribeMaintenanceWindowTasksRequestSchema = z.object({
  WindowId: z.intersection(
    MaintenanceWindowIdSchema,
    z
      .any()
      .meta({ description: 'The ID of the maintenance window whose tasks should be retrieved.' }),
  ),
  Filters: z
    .intersection(
      MaintenanceWindowFilterListSchema,
      z
        .any()
        .meta({
          description:
            'Optional filters used to narrow down the scope of the returned tasks. The supported filter keys are <code>WindowTaskId</code>, <code>TaskArn</code>, <code>Priority</code>, and <code>TaskType</code>.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaintenanceWindowMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
})

export type DescribeMaintenanceWindowTasksRequest = z.infer<
  typeof DescribeMaintenanceWindowTasksRequestSchema
>

export const MaintenanceWindowEnabledSchema = z.boolean()

export type MaintenanceWindowEnabled = z.infer<typeof MaintenanceWindowEnabledSchema>

export const MaintenanceWindowIdentitySchema = z
  .object({
    WindowId: z
      .intersection(
        MaintenanceWindowIdSchema,
        z.any().meta({ description: 'The ID of the maintenance window.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        MaintenanceWindowNameSchema,
        z.any().meta({ description: 'The name of the maintenance window.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        MaintenanceWindowDescriptionSchema,
        z.any().meta({ description: 'A description of the maintenance window.' }),
      )
      .exactOptional(),
    Enabled: z
      .intersection(
        MaintenanceWindowEnabledSchema,
        z.any().meta({ description: 'Indicates whether the maintenance window is enabled.' }),
      )
      .exactOptional(),
    Duration: z
      .intersection(
        MaintenanceWindowDurationHoursSchema,
        z.any().meta({ description: 'The duration of the maintenance window in hours.' }),
      )
      .exactOptional(),
    Cutoff: z
      .intersection(
        MaintenanceWindowCutoffSchema,
        z
          .any()
          .meta({
            description:
              'The number of hours before the end of the maintenance window that Amazon Web Services Systems Manager stops scheduling new tasks for execution.',
          }),
      )
      .exactOptional(),
    Schedule: z
      .intersection(
        MaintenanceWindowScheduleSchema,
        z
          .any()
          .meta({
            description:
              'The schedule of the maintenance window in the form of a cron or rate expression.',
          }),
      )
      .exactOptional(),
    ScheduleTimezone: z
      .intersection(
        MaintenanceWindowTimezoneSchema,
        z
          .any()
          .meta({
            description:
              'The time zone that the scheduled maintenance window executions are based on, in Internet Assigned Numbers Authority (IANA) format.',
          }),
      )
      .exactOptional(),
    ScheduleOffset: z
      .intersection(
        MaintenanceWindowOffsetSchema,
        z
          .any()
          .meta({
            description:
              'The number of days to wait to run a maintenance window after the scheduled cron expression date and time.',
          }),
      )
      .exactOptional(),
    EndDate: z
      .intersection(
        MaintenanceWindowStringDateTimeSchema,
        z
          .any()
          .meta({
            description:
              'The date and time, in ISO-8601 Extended format, for when the maintenance window is scheduled to become inactive.',
          }),
      )
      .exactOptional(),
    StartDate: z
      .intersection(
        MaintenanceWindowStringDateTimeSchema,
        z
          .any()
          .meta({
            description:
              'The date and time, in ISO-8601 Extended format, for when the maintenance window is scheduled to become active.',
          }),
      )
      .exactOptional(),
    NextExecutionTime: z
      .intersection(
        MaintenanceWindowStringDateTimeSchema,
        z
          .any()
          .meta({
            description:
              'The next time the maintenance window will actually run, taking into account any specified times for the maintenance window to become active or inactive.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the maintenance window.' })

export type MaintenanceWindowIdentity = z.infer<typeof MaintenanceWindowIdentitySchema>

export const MaintenanceWindowIdentityListSchema = z.array(MaintenanceWindowIdentitySchema)

export type MaintenanceWindowIdentityList = z.infer<typeof MaintenanceWindowIdentityListSchema>

export const DescribeMaintenanceWindowsResultSchema = z.object({
  WindowIdentities: z
    .intersection(
      MaintenanceWindowIdentityListSchema,
      z.any().meta({ description: 'Information about the maintenance windows.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        }),
    )
    .exactOptional(),
})

export type DescribeMaintenanceWindowsResult = z.infer<
  typeof DescribeMaintenanceWindowsResultSchema
>

export const DescribeMaintenanceWindowsRequestSchema = z.object({
  Filters: z
    .intersection(
      MaintenanceWindowFilterListSchema,
      z
        .any()
        .meta({
          description:
            'Optional filters used to narrow down the scope of the returned maintenance windows. Supported filter keys are <code>Name</code> and <code>Enabled</code>. For example, <code>Name=MyMaintenanceWindow</code> and <code>Enabled=True</code>.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaintenanceWindowMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
})

export type DescribeMaintenanceWindowsRequest = z.infer<
  typeof DescribeMaintenanceWindowsRequestSchema
>

export const MaintenanceWindowIdentityForTargetSchema = z
  .object({
    WindowId: z
      .intersection(
        MaintenanceWindowIdSchema,
        z.any().meta({ description: 'The ID of the maintenance window.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        MaintenanceWindowNameSchema,
        z.any().meta({ description: 'The name of the maintenance window.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The maintenance window to which the specified target belongs.' })

export type MaintenanceWindowIdentityForTarget = z.infer<
  typeof MaintenanceWindowIdentityForTargetSchema
>

export const MaintenanceWindowsForTargetListSchema = z.array(
  MaintenanceWindowIdentityForTargetSchema,
)

export type MaintenanceWindowsForTargetList = z.infer<typeof MaintenanceWindowsForTargetListSchema>

export const DescribeMaintenanceWindowsForTargetResultSchema = z.object({
  WindowIdentities: z
    .intersection(
      MaintenanceWindowsForTargetListSchema,
      z
        .any()
        .meta({
          description:
            'Information about the maintenance window targets and tasks a managed node is associated with.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. (You use this token in the next call.)',
        }),
    )
    .exactOptional(),
})

export type DescribeMaintenanceWindowsForTargetResult = z.infer<
  typeof DescribeMaintenanceWindowsForTargetResultSchema
>

export const DescribeMaintenanceWindowsForTargetRequestSchema = z.object({
  Targets: z.intersection(
    TargetsSchema,
    z
      .any()
      .meta({
        description: 'The managed node ID or key-value pair to retrieve information about.',
      }),
  ),
  ResourceType: z.intersection(
    MaintenanceWindowResourceTypeSchema,
    z
      .any()
      .meta({
        description:
          'The type of resource you want to retrieve information about. For example, <code>INSTANCE</code>.',
      }),
  ),
  MaxResults: z
    .intersection(
      MaintenanceWindowSearchMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
})

export type DescribeMaintenanceWindowsForTargetRequest = z.infer<
  typeof DescribeMaintenanceWindowsForTargetRequestSchema
>

export const OpsItemStatusSchema = z.enum([
  'Open',
  'InProgress',
  'Resolved',
  'Pending',
  'TimedOut',
  'Cancelling',
  'Cancelled',
  'Failed',
  'CompletedWithSuccess',
  'CompletedWithFailure',
  'Scheduled',
  'RunbookInProgress',
  'PendingChangeCalendarOverride',
  'ChangeCalendarOverrideApproved',
  'ChangeCalendarOverrideRejected',
  'PendingApproval',
  'Approved',
  'Rejected',
  'Closed',
])

export type OpsItemStatus = z.infer<typeof OpsItemStatusSchema>

export const OpsItemSummarySchema = z
  .object({
    CreatedBy: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the IAM entity that created the OpsItem.',
          }),
      )
      .exactOptional(),
    CreatedTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date and time the OpsItem was created.' }),
      )
      .exactOptional(),
    LastModifiedBy: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the IAM entity that created the OpsItem.',
          }),
      )
      .exactOptional(),
    LastModifiedTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date and time the OpsItem was last updated.' }),
      )
      .exactOptional(),
    Priority: z
      .intersection(
        OpsItemPrioritySchema,
        z
          .any()
          .meta({
            description:
              'The importance of this OpsItem in relation to other OpsItems in the system.',
          }),
      )
      .exactOptional(),
    Source: z
      .intersection(
        OpsItemSourceSchema,
        z.any().meta({ description: 'The impacted Amazon Web Services resource.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        OpsItemStatusSchema,
        z
          .any()
          .meta({
            description:
              'The OpsItem status. Status can be <code>Open</code>, <code>In Progress</code>, or <code>Resolved</code>.',
          }),
      )
      .exactOptional(),
    OpsItemId: z
      .intersection(OpsItemIdSchema, z.any().meta({ description: 'The ID of the OpsItem.' }))
      .exactOptional(),
    Title: z
      .intersection(
        OpsItemTitleSchema,
        z
          .any()
          .meta({
            description:
              'A short heading that describes the nature of the OpsItem and the impacted resource.',
          }),
      )
      .exactOptional(),
    OperationalData: z
      .intersection(
        OpsItemOperationalDataSchema,
        z
          .any()
          .meta({
            description:
              'Operational data is custom data that provides useful reference details about the OpsItem. ',
          }),
      )
      .exactOptional(),
    Category: z
      .intersection(
        OpsItemCategorySchema,
        z.any().meta({ description: 'A list of OpsItems by category.' }),
      )
      .exactOptional(),
    Severity: z
      .intersection(
        OpsItemSeveritySchema,
        z.any().meta({ description: 'A list of OpsItems by severity.' }),
      )
      .exactOptional(),
    OpsItemType: z
      .intersection(
        OpsItemTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of OpsItem. Systems Manager supports the following types of OpsItems:</p> <ul> <li> <p> <code>/aws/issue</code> </p> <p>This type of OpsItem is used for default OpsItems created by OpsCenter. </p> </li> <li> <p> <code>/aws/changerequest</code> </p> <p>This type of OpsItem is used by Change Manager for reviewing and approving or rejecting change requests. </p> </li> <li> <p> <code>/aws/insights</code> </p> <p>This type of OpsItem is used by OpsCenter for aggregating and reporting on duplicate OpsItems. </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ActualStartTime: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description:
              'The time a runbook workflow started. Currently reported only for the OpsItem type <code>/aws/changerequest</code>.',
          }),
      )
      .exactOptional(),
    ActualEndTime: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description:
              'The time a runbook workflow ended. Currently reported only for the OpsItem type <code>/aws/changerequest</code>.',
          }),
      )
      .exactOptional(),
    PlannedStartTime: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description:
              'The time specified in a change request for a runbook workflow to start. Currently supported only for the OpsItem type <code>/aws/changerequest</code>.',
          }),
      )
      .exactOptional(),
    PlannedEndTime: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description:
              'The time specified in a change request for a runbook workflow to end. Currently supported only for the OpsItem type <code>/aws/changerequest</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A count of OpsItems.' })

export type OpsItemSummary = z.infer<typeof OpsItemSummarySchema>

export const OpsItemSummariesSchema = z.array(OpsItemSummarySchema)

export type OpsItemSummaries = z.infer<typeof OpsItemSummariesSchema>

export const DescribeOpsItemsResponseSchema = z.object({
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. Use this token to get the next set of results.',
        }),
    )
    .exactOptional(),
  OpsItemSummaries: z
    .intersection(OpsItemSummariesSchema, z.any().meta({ description: 'A list of OpsItems.' }))
    .exactOptional(),
})

export type DescribeOpsItemsResponse = z.infer<typeof DescribeOpsItemsResponseSchema>

export const OpsItemFilterKeySchema = z.enum([
  'Status',
  'CreatedBy',
  'Source',
  'Priority',
  'Title',
  'OpsItemId',
  'CreatedTime',
  'LastModifiedTime',
  'ActualStartTime',
  'ActualEndTime',
  'PlannedStartTime',
  'PlannedEndTime',
  'OperationalData',
  'OperationalDataKey',
  'OperationalDataValue',
  'ResourceId',
  'AutomationId',
  'Category',
  'Severity',
  'OpsItemType',
  'ChangeRequestByRequesterArn',
  'ChangeRequestByRequesterName',
  'ChangeRequestByApproverArn',
  'ChangeRequestByApproverName',
  'ChangeRequestByTemplate',
  'ChangeRequestByTargetsResourceGroup',
  'InsightByType',
  'AccountId',
])

export type OpsItemFilterKey = z.infer<typeof OpsItemFilterKeySchema>

export const OpsItemFilterValueSchema = z.string()

export type OpsItemFilterValue = z.infer<typeof OpsItemFilterValueSchema>

export const OpsItemFilterValuesSchema = z.array(OpsItemFilterValueSchema)

export type OpsItemFilterValues = z.infer<typeof OpsItemFilterValuesSchema>

export const OpsItemFilterOperatorSchema = z.enum(['Equal', 'Contains', 'GreaterThan', 'LessThan'])

export type OpsItemFilterOperator = z.infer<typeof OpsItemFilterOperatorSchema>

export const OpsItemFilterSchema = z
  .object({
    Key: z.intersection(
      OpsItemFilterKeySchema,
      z.any().meta({ description: 'The name of the filter.' }),
    ),
    Values: z.intersection(
      OpsItemFilterValuesSchema,
      z.any().meta({ description: 'The filter value.' }),
    ),
    Operator: z.intersection(
      OpsItemFilterOperatorSchema,
      z.any().meta({ description: 'The operator used by the filter call.' }),
    ),
  })
  .meta({ description: 'Describes an OpsItem filter.' })

export type OpsItemFilter = z.infer<typeof OpsItemFilterSchema>

export const OpsItemFiltersSchema = z.array(OpsItemFilterSchema)

export type OpsItemFilters = z.infer<typeof OpsItemFiltersSchema>

export const OpsItemMaxResultsSchema = z.int().min(1).max(50)

export type OpsItemMaxResults = z.infer<typeof OpsItemMaxResultsSchema>

export const DescribeOpsItemsRequestSchema = z.object({
  OpsItemFilters: z
    .intersection(
      OpsItemFiltersSchema,
      z
        .any()
        .meta({
          description:
            '<p>One or more filters to limit the response.</p> <ul> <li> <p>Key: CreatedTime</p> <p>Operations: GreaterThan, LessThan</p> </li> <li> <p>Key: LastModifiedBy</p> <p>Operations: Contains, Equals</p> </li> <li> <p>Key: LastModifiedTime</p> <p>Operations: GreaterThan, LessThan</p> </li> <li> <p>Key: Priority</p> <p>Operations: Equals</p> </li> <li> <p>Key: Source</p> <p>Operations: Contains, Equals</p> </li> <li> <p>Key: Status</p> <p>Operations: Equals</p> </li> <li> <p>Key: Title*</p> <p>Operations: Equals,Contains</p> </li> <li> <p>Key: OperationalData**</p> <p>Operations: Equals</p> </li> <li> <p>Key: OperationalDataKey</p> <p>Operations: Equals</p> </li> <li> <p>Key: OperationalDataValue</p> <p>Operations: Equals, Contains</p> </li> <li> <p>Key: OpsItemId</p> <p>Operations: Equals</p> </li> <li> <p>Key: ResourceId</p> <p>Operations: Contains</p> </li> <li> <p>Key: AutomationId</p> <p>Operations: Equals</p> </li> <li> <p>Key: AccountId</p> <p>Operations: Equals</p> </li> </ul> <p>*The Equals operator for Title matches the first 100 characters. If you specify more than 100 characters, they system returns an error that the filter value exceeds the length limit.</p> <p>**If you filter the response by using the OperationalData operator, specify a key-value pair by using the following JSON format: {"key":"key_name","value":"a_value"}</p>',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      OpsItemMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'A token to start the list. Use this token to get the next set of results.',
        }),
    )
    .exactOptional(),
})

export type DescribeOpsItemsRequest = z.infer<typeof DescribeOpsItemsRequestSchema>

export const ParameterTypeSchema = z.enum(['String', 'StringList', 'SecureString'])

export type ParameterType = z.infer<typeof ParameterTypeSchema>

export const ParameterKeyIdSchema = z
  .string()
  .regex(/^([a-zA-Z0-9:\/_-]+)$/)
  .min(1)
  .max(256)

export type ParameterKeyId = z.infer<typeof ParameterKeyIdSchema>

export const ParameterDescriptionSchema = z.string().min(0).max(1024)

export type ParameterDescription = z.infer<typeof ParameterDescriptionSchema>

export const AllowedPatternSchema = z.string().min(0).max(1024)

export type AllowedPattern = z.infer<typeof AllowedPatternSchema>

export const PSParameterVersionSchema = z.int()

export type PSParameterVersion = z.infer<typeof PSParameterVersionSchema>

export const ParameterTierSchema = z.enum(['Standard', 'Advanced', 'Intelligent-Tiering'])

export type ParameterTier = z.infer<typeof ParameterTierSchema>

export const ParameterInlinePolicySchema = z
  .object({
    PolicyText: z
      .intersection(StringSchema, z.any().meta({ description: 'The JSON text of the policy.' }))
      .exactOptional(),
    PolicyType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The type of policy. Parameter Store, a capability of Amazon Web Services Systems Manager, supports the following policy types: Expiration, ExpirationNotification, and NoChangeNotification. ',
          }),
      )
      .exactOptional(),
    PolicyStatus: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The status of the policy. Policies report the following statuses: Pending (the policy hasn't been enforced or applied yet), Finished (the policy was applied), Failed (the policy wasn't applied), or InProgress (the policy is being applied now). ",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'One or more policies assigned to a parameter.' })

export type ParameterInlinePolicy = z.infer<typeof ParameterInlinePolicySchema>

export const ParameterPolicyListSchema = z.array(ParameterInlinePolicySchema)

export type ParameterPolicyList = z.infer<typeof ParameterPolicyListSchema>

export const ParameterDataTypeSchema = z.string().min(0).max(128)

export type ParameterDataType = z.infer<typeof ParameterDataTypeSchema>

export const ParameterMetadataSchema = z
  .object({
    Name: z
      .intersection(PSParameterNameSchema, z.any().meta({ description: 'The parameter name.' }))
      .exactOptional(),
    Type: z
      .intersection(
        ParameterTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of parameter. Valid parameter types include the following: <code>String</code>, <code>StringList</code>, and <code>SecureString</code>.',
          }),
      )
      .exactOptional(),
    KeyId: z
      .intersection(
        ParameterKeyIdSchema,
        z.any().meta({ description: 'The ID of the query key used for this parameter.' }),
      )
      .exactOptional(),
    LastModifiedDate: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'Date the parameter was last changed or updated.' }),
      )
      .exactOptional(),
    LastModifiedUser: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Amazon Resource Name (ARN) of the Amazon Web Services user who last changed the parameter.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        ParameterDescriptionSchema,
        z.any().meta({ description: 'Description of the parameter actions.' }),
      )
      .exactOptional(),
    AllowedPattern: z
      .intersection(
        AllowedPatternSchema,
        z
          .any()
          .meta({
            description:
              '<p>A parameter name can include only the following letters and symbols.</p> <p>a-zA-Z0-9_.-</p>',
          }),
      )
      .exactOptional(),
    Version: z
      .intersection(
        PSParameterVersionSchema,
        z.any().meta({ description: 'The parameter version.' }),
      )
      .exactOptional(),
    Tier: z
      .intersection(ParameterTierSchema, z.any().meta({ description: 'The parameter tier.' }))
      .exactOptional(),
    Policies: z
      .intersection(
        ParameterPolicyListSchema,
        z.any().meta({ description: 'A list of policies associated with a parameter.' }),
      )
      .exactOptional(),
    DataType: z
      .intersection(
        ParameterDataTypeSchema,
        z
          .any()
          .meta({
            description:
              'The data type of the parameter, such as <code>text</code> or <code>aws:ec2:image</code>. The default is <code>text</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Metadata includes information like the ARN of the last user and the date/time the parameter was last used.',
  })

export type ParameterMetadata = z.infer<typeof ParameterMetadataSchema>

export const ParameterMetadataListSchema = z.array(ParameterMetadataSchema)

export type ParameterMetadataList = z.infer<typeof ParameterMetadataListSchema>

export const DescribeParametersResultSchema = z.object({
  Parameters: z
    .intersection(
      ParameterMetadataListSchema,
      z.any().meta({ description: 'Parameters returned by the request.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'The token to use when requesting the next set of items.' }),
    )
    .exactOptional(),
})

export type DescribeParametersResult = z.infer<typeof DescribeParametersResultSchema>

export const ParametersFilterKeySchema = z.enum(['Name', 'Type', 'KeyId'])

export type ParametersFilterKey = z.infer<typeof ParametersFilterKeySchema>

export const ParametersFilterValueSchema = z.string().min(1).max(1024)

export type ParametersFilterValue = z.infer<typeof ParametersFilterValueSchema>

export const ParametersFilterValueListSchema = z.array(ParametersFilterValueSchema).min(1).max(50)

export type ParametersFilterValueList = z.infer<typeof ParametersFilterValueListSchema>

export const ParametersFilterSchema = z
  .object({
    Key: z.intersection(
      ParametersFilterKeySchema,
      z.any().meta({ description: 'The name of the filter.' }),
    ),
    Values: z.intersection(
      ParametersFilterValueListSchema,
      z.any().meta({ description: 'The filter values.' }),
    ),
  })
  .meta({ description: 'This data type is deprecated. Instead, use <a>ParameterStringFilter</a>.' })

export type ParametersFilter = z.infer<typeof ParametersFilterSchema>

export const ParametersFilterListSchema = z.array(ParametersFilterSchema)

export type ParametersFilterList = z.infer<typeof ParametersFilterListSchema>

export const ParameterStringFilterKeySchema = z
  .string()
  .regex(/tag:.+|Name|Type|KeyId|Path|Label|Tier|DataType/)
  .min(1)
  .max(132)

export type ParameterStringFilterKey = z.infer<typeof ParameterStringFilterKeySchema>

export const ParameterStringQueryOptionSchema = z.string().min(1).max(10)

export type ParameterStringQueryOption = z.infer<typeof ParameterStringQueryOptionSchema>

export const ParameterStringFilterValueSchema = z.string().min(1).max(1024)

export type ParameterStringFilterValue = z.infer<typeof ParameterStringFilterValueSchema>

export const ParameterStringFilterValueListSchema = z
  .array(ParameterStringFilterValueSchema)
  .min(1)
  .max(50)

export type ParameterStringFilterValueList = z.infer<typeof ParameterStringFilterValueListSchema>

export const ParameterStringFilterSchema = z
  .object({
    Key: z.intersection(
      ParameterStringFilterKeySchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the filter.</p> <p>The <code>ParameterStringFilter</code> object is used by the <a>DescribeParameters</a> and <a>GetParametersByPath</a> API operations. However, not all of the pattern values listed for <code>Key</code> can be used with both operations.</p> <p>For <code>DescribeParameters</code>, all of the listed patterns are valid except <code>Label</code>.</p> <p>For <code>GetParametersByPath</code>, the following patterns listed for <code>Key</code> aren\'t valid: <code>tag</code>, <code>DataType</code>, <code>Name</code>, <code>Path</code>, and <code>Tier</code>.</p> <p>For examples of Amazon Web Services CLI commands demonstrating valid parameter filter constructions, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-search.html">Searching for Systems Manager parameters</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
        }),
    ),
    Option: z
      .intersection(
        ParameterStringQueryOptionSchema,
        z
          .any()
          .meta({
            description:
              '<p>For all filters used with <a>DescribeParameters</a>, valid options include <code>Equals</code> and <code>BeginsWith</code>. The <code>Name</code> filter additionally supports the <code>Contains</code> option. (Exception: For filters using the key <code>Path</code>, valid options include <code>Recursive</code> and <code>OneLevel</code>.)</p> <p>For filters used with <a>GetParametersByPath</a>, valid options include <code>Equals</code> and <code>BeginsWith</code>. (Exception: For filters using <code>Label</code> as the Key name, the only valid option is <code>Equals</code>.)</p>',
          }),
      )
      .exactOptional(),
    Values: z
      .intersection(
        ParameterStringFilterValueListSchema,
        z.any().meta({ description: 'The value you want to search for.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'One or more filters. Use a filter to return a more specific list of results.',
  })

export type ParameterStringFilter = z.infer<typeof ParameterStringFilterSchema>

export const ParameterStringFilterListSchema = z.array(ParameterStringFilterSchema)

export type ParameterStringFilterList = z.infer<typeof ParameterStringFilterListSchema>

export const DescribeParametersRequestSchema = z.object({
  Filters: z
    .intersection(
      ParametersFilterListSchema,
      z
        .any()
        .meta({
          description: 'This data type is deprecated. Instead, use <code>ParameterFilters</code>.',
        }),
    )
    .exactOptional(),
  ParameterFilters: z
    .intersection(
      ParameterStringFilterListSchema,
      z.any().meta({ description: 'Filters to limit the request results.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
})

export type DescribeParametersRequest = z.infer<typeof DescribeParametersRequestSchema>

export const InvalidFilterOptionSchema = z.any()

export type InvalidFilterOption = z.infer<typeof InvalidFilterOptionSchema>

export const DefaultBaselineSchema = z.boolean()

export type DefaultBaseline = z.infer<typeof DefaultBaselineSchema>

export const PatchBaselineIdentitySchema = z
  .object({
    BaselineId: z
      .intersection(
        BaselineIdSchema,
        z.any().meta({ description: 'The ID of the patch baseline.' }),
      )
      .exactOptional(),
    BaselineName: z
      .intersection(
        BaselineNameSchema,
        z.any().meta({ description: 'The name of the patch baseline.' }),
      )
      .exactOptional(),
    OperatingSystem: z
      .intersection(
        OperatingSystemSchema,
        z
          .any()
          .meta({
            description:
              'Defines the operating system the patch baseline applies to. The default value is <code>WINDOWS</code>. ',
          }),
      )
      .exactOptional(),
    BaselineDescription: z
      .intersection(
        BaselineDescriptionSchema,
        z.any().meta({ description: 'The description of the patch baseline.' }),
      )
      .exactOptional(),
    DefaultBaseline: z
      .intersection(
        DefaultBaselineSchema,
        z
          .any()
          .meta({
            description:
              'Whether this is the default baseline. Amazon Web Services Systems Manager supports creating multiple default patch baselines. For example, you can create a default patch baseline for each operating system.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Defines the basic information about a patch baseline.' })

export type PatchBaselineIdentity = z.infer<typeof PatchBaselineIdentitySchema>

export const PatchBaselineIdentityListSchema = z.array(PatchBaselineIdentitySchema)

export type PatchBaselineIdentityList = z.infer<typeof PatchBaselineIdentityListSchema>

export const DescribePatchBaselinesResultSchema = z.object({
  BaselineIdentities: z
    .intersection(
      PatchBaselineIdentityListSchema,
      z.any().meta({ description: 'An array of <code>PatchBaselineIdentity</code> elements.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        }),
    )
    .exactOptional(),
})

export type DescribePatchBaselinesResult = z.infer<typeof DescribePatchBaselinesResultSchema>

export const DescribePatchBaselinesRequestSchema = z.object({
  Filters: z
    .intersection(
      PatchOrchestratorFilterListSchema,
      z
        .any()
        .meta({
          description:
            '<p>Each element in the array is a structure containing a key-value pair.</p> <p>Supported keys for <code>DescribePatchBaselines</code> include the following:</p> <ul> <li> <p> <b> <code>NAME_PREFIX</code> </b> </p> <p>Sample values: <code>AWS-</code> | <code>My-</code> </p> </li> <li> <p> <b> <code>OWNER</code> </b> </p> <p>Sample values: <code>AWS</code> | <code>Self</code> </p> </li> <li> <p> <b> <code>OPERATING_SYSTEM</code> </b> </p> <p>Sample values: <code>AMAZON_LINUX</code> | <code>SUSE</code> | <code>WINDOWS</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PatchBaselineMaxResultsSchema,
      z.any().meta({ description: 'The maximum number of patch baselines to return (per page).' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
})

export type DescribePatchBaselinesRequest = z.infer<typeof DescribePatchBaselinesRequestSchema>

export const InstancesCountSchema = z.int()

export type InstancesCount = z.infer<typeof InstancesCountSchema>

export const DescribePatchGroupStateResultSchema = z.object({
  Instances: z
    .intersection(
      IntegerSchema,
      z.any().meta({ description: 'The number of managed nodes in the patch group.' }),
    )
    .exactOptional(),
  InstancesWithInstalledPatches: z
    .intersection(
      IntegerSchema,
      z.any().meta({ description: 'The number of managed nodes with installed patches.' }),
    )
    .exactOptional(),
  InstancesWithInstalledOtherPatches: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            "The number of managed nodes with patches installed that aren't defined in the patch baseline.",
        }),
    )
    .exactOptional(),
  InstancesWithInstalledPendingRebootPatches: z
    .intersection(
      InstancesCountSchema,
      z
        .any()
        .meta({
          description:
            "The number of managed nodes with patches installed by Patch Manager that haven't been rebooted after the patch installation. The status of these managed nodes is <code>NON_COMPLIANT</code>.",
        }),
    )
    .exactOptional(),
  InstancesWithInstalledRejectedPatches: z
    .intersection(
      InstancesCountSchema,
      z
        .any()
        .meta({
          description:
            '<p>The number of managed nodes with patches installed that are specified in a <code>RejectedPatches</code> list. Patches with a status of <code>INSTALLED_REJECTED</code> were typically installed before they were added to a <code>RejectedPatches</code> list.</p> <note> <p>If <code>ALLOW_AS_DEPENDENCY</code> is the specified option for <code>RejectedPatchesAction</code>, the value of <code>InstancesWithInstalledRejectedPatches</code> will always be <code>0</code> (zero).</p> </note>',
        }),
    )
    .exactOptional(),
  InstancesWithMissingPatches: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description: 'The number of managed nodes with missing patches from the patch baseline.',
        }),
    )
    .exactOptional(),
  InstancesWithFailedPatches: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The number of managed nodes with patches from the patch baseline that failed to install.',
        }),
    )
    .exactOptional(),
  InstancesWithNotApplicablePatches: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({ description: "The number of managed nodes with patches that aren't applicable." }),
    )
    .exactOptional(),
  InstancesWithUnreportedNotApplicablePatches: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            "The number of managed nodes with <code>NotApplicable</code> patches beyond the supported limit, which aren't reported by name to Inventory. Inventory is a capability of Amazon Web Services Systems Manager.",
        }),
    )
    .exactOptional(),
  InstancesWithCriticalNonCompliantPatches: z
    .intersection(
      InstancesCountSchema,
      z
        .any()
        .meta({
          description:
            "The number of managed nodes where patches that are specified as <code>Critical</code> for compliance reporting in the patch baseline aren't installed. These patches might be missing, have failed installation, were rejected, or were installed but awaiting a required managed node reboot. The status of these managed nodes is <code>NON_COMPLIANT</code>.",
        }),
    )
    .exactOptional(),
  InstancesWithSecurityNonCompliantPatches: z
    .intersection(
      InstancesCountSchema,
      z
        .any()
        .meta({
          description:
            "The number of managed nodes where patches that are specified as <code>Security</code> in a patch advisory aren't installed. These patches might be missing, have failed installation, were rejected, or were installed but awaiting a required managed node reboot. The status of these managed nodes is <code>NON_COMPLIANT</code>.",
        }),
    )
    .exactOptional(),
  InstancesWithOtherNonCompliantPatches: z
    .intersection(
      InstancesCountSchema,
      z
        .any()
        .meta({
          description:
            "The number of managed nodes with patches installed that are specified as other than <code>Critical</code> or <code>Security</code> but aren't compliant with the patch baseline. The status of these managed nodes is <code>NON_COMPLIANT</code>.",
        }),
    )
    .exactOptional(),
})

export type DescribePatchGroupStateResult = z.infer<typeof DescribePatchGroupStateResultSchema>

export const DescribePatchGroupStateRequestSchema = z.object({
  PatchGroup: z.intersection(
    PatchGroupSchema,
    z
      .any()
      .meta({
        description: 'The name of the patch group whose patch snapshot should be retrieved.',
      }),
  ),
})

export type DescribePatchGroupStateRequest = z.infer<typeof DescribePatchGroupStateRequestSchema>

export const PatchGroupPatchBaselineMappingSchema = z
  .object({
    PatchGroup: z
      .intersection(
        PatchGroupSchema,
        z
          .any()
          .meta({ description: 'The name of the patch group registered with the patch baseline.' }),
      )
      .exactOptional(),
    BaselineIdentity: z
      .intersection(
        PatchBaselineIdentitySchema,
        z.any().meta({ description: 'The patch baseline the patch group is registered with.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The mapping between a patch group and the patch baseline the patch group is registered with.',
  })

export type PatchGroupPatchBaselineMapping = z.infer<typeof PatchGroupPatchBaselineMappingSchema>

export const PatchGroupPatchBaselineMappingListSchema = z.array(
  PatchGroupPatchBaselineMappingSchema,
)

export type PatchGroupPatchBaselineMappingList = z.infer<
  typeof PatchGroupPatchBaselineMappingListSchema
>

export const DescribePatchGroupsResultSchema = z.object({
  Mappings: z
    .intersection(
      PatchGroupPatchBaselineMappingListSchema,
      z
        .any()
        .meta({
          description:
            '<p>Each entry in the array contains:</p> <ul> <li> <p> <code>PatchGroup</code>: string (between 1 and 256 characters. Regex: <code>^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$)</code> </p> </li> <li> <p> <code>PatchBaselineIdentity</code>: A <code>PatchBaselineIdentity</code> element.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        }),
    )
    .exactOptional(),
})

export type DescribePatchGroupsResult = z.infer<typeof DescribePatchGroupsResultSchema>

export const DescribePatchGroupsRequestSchema = z.object({
  MaxResults: z
    .intersection(
      PatchBaselineMaxResultsSchema,
      z.any().meta({ description: 'The maximum number of patch groups to return (per page).' }),
    )
    .exactOptional(),
  Filters: z
    .intersection(
      PatchOrchestratorFilterListSchema,
      z
        .any()
        .meta({
          description:
            '<p>Each element in the array is a structure containing a key-value pair.</p> <p>Supported keys for <code>DescribePatchGroups</code> include the following:</p> <ul> <li> <p> <b> <code>NAME_PREFIX</code> </b> </p> <p>Sample values: <code>AWS-</code> | <code>My-</code>.</p> </li> <li> <p> <b> <code>OPERATING_SYSTEM</code> </b> </p> <p>Sample values: <code>AMAZON_LINUX</code> | <code>SUSE</code> | <code>WINDOWS</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
})

export type DescribePatchGroupsRequest = z.infer<typeof DescribePatchGroupsRequestSchema>

export const AttributeValueSchema = z.string().min(0).max(4096)

export type AttributeValue = z.infer<typeof AttributeValueSchema>

export const PatchPropertyEntrySchema = z.record(z.string(), AttributeValueSchema)

export type PatchPropertyEntry = z.infer<typeof PatchPropertyEntrySchema>

export const PatchPropertiesListSchema = z.array(PatchPropertyEntrySchema)

export type PatchPropertiesList = z.infer<typeof PatchPropertiesListSchema>

export const DescribePatchPropertiesResultSchema = z.object({
  Properties: z
    .intersection(
      PatchPropertiesListSchema,
      z
        .any()
        .meta({
          description:
            'A list of the properties for patches matching the filter request parameters.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. (You use this token in the next call.)',
        }),
    )
    .exactOptional(),
})

export type DescribePatchPropertiesResult = z.infer<typeof DescribePatchPropertiesResultSchema>

export const PatchPropertySchema = z.enum([
  'PRODUCT',
  'PRODUCT_FAMILY',
  'CLASSIFICATION',
  'MSRC_SEVERITY',
  'PRIORITY',
  'SEVERITY',
])

export type PatchProperty = z.infer<typeof PatchPropertySchema>

export const PatchSetSchema = z.enum(['OS', 'APPLICATION'])

export type PatchSet = z.infer<typeof PatchSetSchema>

export const DescribePatchPropertiesRequestSchema = z.object({
  OperatingSystem: z.intersection(
    OperatingSystemSchema,
    z.any().meta({ description: 'The operating system type for which to list patches.' }),
  ),
  Property: z.intersection(
    PatchPropertySchema,
    z.any().meta({ description: 'The patch property for which you want to view patch details. ' }),
  ),
  PatchSet: z
    .intersection(
      PatchSetSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether to list patches for the Windows operating system or for applications released by Microsoft. Not applicable for the Linux or macOS operating systems.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
})

export type DescribePatchPropertiesRequest = z.infer<typeof DescribePatchPropertiesRequestSchema>

export const SessionIdSchema = z.string().min(1).max(96)

export type SessionId = z.infer<typeof SessionIdSchema>

export const SessionTargetSchema = z.string().min(1).max(400)

export type SessionTarget = z.infer<typeof SessionTargetSchema>

export const SessionStatusSchema = z.enum([
  'Connected',
  'Connecting',
  'Disconnected',
  'Terminated',
  'Terminating',
  'Failed',
])

export type SessionStatus = z.infer<typeof SessionStatusSchema>

export const SessionOwnerSchema = z.string().min(1).max(256)

export type SessionOwner = z.infer<typeof SessionOwnerSchema>

export const SessionReasonSchema = z
  .string()
  .regex(/^.{1,256}$/)
  .min(1)
  .max(256)

export type SessionReason = z.infer<typeof SessionReasonSchema>

export const SessionDetailsSchema = z.string().min(1).max(1024)

export type SessionDetails = z.infer<typeof SessionDetailsSchema>

export const SessionManagerS3OutputUrlSchema = z.string().min(1).max(2083)

export type SessionManagerS3OutputUrl = z.infer<typeof SessionManagerS3OutputUrlSchema>

export const SessionManagerCloudWatchOutputUrlSchema = z.string().min(1).max(2083)

export type SessionManagerCloudWatchOutputUrl = z.infer<
  typeof SessionManagerCloudWatchOutputUrlSchema
>

export const SessionManagerOutputUrlSchema = z
  .object({
    S3OutputUrl: z
      .intersection(
        SessionManagerS3OutputUrlSchema,
        z.any().meta({ description: 'Reserved for future use.' }),
      )
      .exactOptional(),
    CloudWatchOutputUrl: z
      .intersection(
        SessionManagerCloudWatchOutputUrlSchema,
        z.any().meta({ description: 'Reserved for future use.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Reserved for future use.' })

export type SessionManagerOutputUrl = z.infer<typeof SessionManagerOutputUrlSchema>

export const MaxSessionDurationSchema = z
  .string()
  .regex(/^([1-9]|[1-9][0-9]|[1-9][0-9][0-9]|1[0-4][0-3][0-9]|1440)$/)
  .min(1)
  .max(4)

export type MaxSessionDuration = z.infer<typeof MaxSessionDurationSchema>

export const SessionSchema = z
  .object({
    SessionId: z
      .intersection(SessionIdSchema, z.any().meta({ description: 'The ID of the session.' }))
      .exactOptional(),
    Target: z
      .intersection(
        SessionTargetSchema,
        z
          .any()
          .meta({ description: 'The managed node that the Session Manager session connected to.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        SessionStatusSchema,
        z
          .any()
          .meta({
            description: 'The status of the session. For example, "Connected" or "Terminated".',
          }),
      )
      .exactOptional(),
    StartDate: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description: 'The date and time, in ISO-8601 Extended format, when the session began.',
          }),
      )
      .exactOptional(),
    EndDate: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description:
              'The date and time, in ISO-8601 Extended format, when the session was terminated.',
          }),
      )
      .exactOptional(),
    DocumentName: z
      .intersection(
        DocumentNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the Session Manager SSM document used to define the parameters and plugin settings for the session. For example, <code>SSM-SessionManagerRunShell</code>.',
          }),
      )
      .exactOptional(),
    Owner: z
      .intersection(
        SessionOwnerSchema,
        z
          .any()
          .meta({
            description: 'The ID of the Amazon Web Services user that started the session.',
          }),
      )
      .exactOptional(),
    Reason: z
      .intersection(
        SessionReasonSchema,
        z.any().meta({ description: 'The reason for connecting to the instance.' }),
      )
      .exactOptional(),
    Details: z
      .intersection(SessionDetailsSchema, z.any().meta({ description: 'Reserved for future use.' }))
      .exactOptional(),
    OutputUrl: z
      .intersection(
        SessionManagerOutputUrlSchema,
        z.any().meta({ description: 'Reserved for future use.' }),
      )
      .exactOptional(),
    MaxSessionDuration: z
      .intersection(
        MaxSessionDurationSchema,
        z.any().meta({ description: 'The maximum duration of a session before it terminates.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a Session Manager connection to a managed node.' })

export type Session = z.infer<typeof SessionSchema>

export const SessionListSchema = z.array(SessionSchema)

export type SessionList = z.infer<typeof SessionListSchema>

export const DescribeSessionsResponseSchema = z.object({
  Sessions: z
    .intersection(
      SessionListSchema,
      z.any().meta({ description: 'A list of sessions meeting the request parameters.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
})

export type DescribeSessionsResponse = z.infer<typeof DescribeSessionsResponseSchema>

export const SessionStateSchema = z.enum(['Active', 'History'])

export type SessionState = z.infer<typeof SessionStateSchema>

export const SessionMaxResultsSchema = z.int().min(1).max(200)

export type SessionMaxResults = z.infer<typeof SessionMaxResultsSchema>

export const SessionFilterKeySchema = z.enum([
  'InvokedAfter',
  'InvokedBefore',
  'Target',
  'Owner',
  'Status',
  'SessionId',
])

export type SessionFilterKey = z.infer<typeof SessionFilterKeySchema>

export const SessionFilterValueSchema = z.string().min(1).max(400)

export type SessionFilterValue = z.infer<typeof SessionFilterValueSchema>

export const SessionFilterSchema = z
  .object({
    key: z.intersection(
      SessionFilterKeySchema,
      z.any().meta({ description: 'The name of the filter.' }),
    ),
    value: z.intersection(
      SessionFilterValueSchema,
      z
        .any()
        .meta({
          description:
            '<p>The filter value. Valid values for each filter key are as follows:</p> <ul> <li> <p>InvokedAfter: Specify a timestamp to limit your results. For example, specify 2018-08-29T00:00:00Z to see sessions that started August 29, 2018, and later.</p> </li> <li> <p>InvokedBefore: Specify a timestamp to limit your results. For example, specify 2018-08-29T00:00:00Z to see sessions that started before August 29, 2018.</p> </li> <li> <p>Target: Specify a managed node to which session connections have been made.</p> </li> <li> <p>Owner: Specify an Amazon Web Services user to see a list of sessions started by that user.</p> </li> <li> <p>Status: Specify a valid session status to see a list of all sessions with that status. Status values you can specify include:</p> <ul> <li> <p>Connected</p> </li> <li> <p>Connecting</p> </li> <li> <p>Disconnected</p> </li> <li> <p>Terminated</p> </li> <li> <p>Terminating</p> </li> <li> <p>Failed</p> </li> </ul> </li> <li> <p>SessionId: Specify a session ID to return details about the session.</p> </li> </ul>',
        }),
    ),
  })
  .meta({ description: 'Describes a filter for Session Manager information.' })

export type SessionFilter = z.infer<typeof SessionFilterSchema>

export const SessionFilterListSchema = z.array(SessionFilterSchema).min(1).max(6)

export type SessionFilterList = z.infer<typeof SessionFilterListSchema>

export const DescribeSessionsRequestSchema = z.object({
  State: z.intersection(
    SessionStateSchema,
    z
      .any()
      .meta({
        description:
          'The session status to retrieve a list of sessions for. For example, "Active".',
      }),
  ),
  MaxResults: z
    .intersection(
      SessionMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
  Filters: z
    .intersection(
      SessionFilterListSchema,
      z
        .any()
        .meta({
          description: 'One or more filters to limit the type of sessions returned by the request.',
        }),
    )
    .exactOptional(),
})

export type DescribeSessionsRequest = z.infer<typeof DescribeSessionsRequestSchema>

export const DisassociateOpsItemRelatedItemResponseSchema = z.object({})

export type DisassociateOpsItemRelatedItemResponse = z.infer<
  typeof DisassociateOpsItemRelatedItemResponseSchema
>

export const DisassociateOpsItemRelatedItemRequestSchema = z.object({
  OpsItemId: z.intersection(
    OpsItemIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the OpsItem for which you want to delete an association between the OpsItem and a related item.',
      }),
  ),
  AssociationId: z.intersection(
    OpsItemRelatedItemAssociationIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the association for which you want to delete an association between the OpsItem and a related item.',
      }),
  ),
})

export type DisassociateOpsItemRelatedItemRequest = z.infer<
  typeof DisassociateOpsItemRelatedItemRequestSchema
>

export const OpsItemRelatedItemAssociationNotFoundExceptionSchema = z.any()

export type OpsItemRelatedItemAssociationNotFoundException = z.infer<
  typeof OpsItemRelatedItemAssociationNotFoundExceptionSchema
>

export const ProgressCountersSchema = z
  .object({
    TotalSteps: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The total number of steps run in all specified Amazon Web Services Regions and Amazon Web Services accounts for the current Automation execution.',
          }),
      )
      .exactOptional(),
    SuccessSteps: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The total number of steps that successfully completed in all specified Amazon Web Services Regions and Amazon Web Services accounts for the current Automation execution.',
          }),
      )
      .exactOptional(),
    FailedSteps: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The total number of steps that failed to run in all specified Amazon Web Services Regions and Amazon Web Services accounts for the current Automation execution.',
          }),
      )
      .exactOptional(),
    CancelledSteps: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The total number of steps that the system cancelled in all specified Amazon Web Services Regions and Amazon Web Services accounts for the current Automation execution.',
          }),
      )
      .exactOptional(),
    TimedOutSteps: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The total number of steps that timed out in all specified Amazon Web Services Regions and Amazon Web Services accounts for the current Automation execution.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An aggregate of step execution statuses displayed in the Amazon Web Services Systems Manager console for a multi-Region and multi-account Automation execution.',
  })

export type ProgressCounters = z.infer<typeof ProgressCountersSchema>

export const AutomationExecutionSchema = z
  .object({
    AutomationExecutionId: z
      .intersection(AutomationExecutionIdSchema, z.any().meta({ description: 'The execution ID.' }))
      .exactOptional(),
    DocumentName: z
      .intersection(
        DocumentNameSchema,
        z
          .any()
          .meta({ description: 'The name of the Automation runbook used during the execution.' }),
      )
      .exactOptional(),
    DocumentVersion: z
      .intersection(
        DocumentVersionSchema,
        z.any().meta({ description: 'The version of the document to use during execution.' }),
      )
      .exactOptional(),
    ExecutionStartTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The time the execution started.' }),
      )
      .exactOptional(),
    ExecutionEndTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The time the execution finished.' }),
      )
      .exactOptional(),
    AutomationExecutionStatus: z
      .intersection(
        AutomationExecutionStatusSchema,
        z.any().meta({ description: 'The execution status of the Automation.' }),
      )
      .exactOptional(),
    StepExecutions: z
      .intersection(
        StepExecutionListSchema,
        z
          .any()
          .meta({
            description:
              'A list of details about the current state of all steps that comprise an execution. An Automation runbook contains a list of steps that are run in order.',
          }),
      )
      .exactOptional(),
    StepExecutionsTruncated: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A boolean value that indicates if the response contains the full list of the Automation step executions. If true, use the DescribeAutomationStepExecutions API operation to get the full list of step executions.',
          }),
      )
      .exactOptional(),
    Parameters: z
      .intersection(
        AutomationParameterMapSchema,
        z
          .any()
          .meta({
            description:
              'The key-value map of execution parameters, which were supplied when calling <a>StartAutomationExecution</a>.',
          }),
      )
      .exactOptional(),
    Outputs: z
      .intersection(
        AutomationParameterMapSchema,
        z
          .any()
          .meta({
            description: 'The list of execution outputs as defined in the Automation runbook.',
          }),
      )
      .exactOptional(),
    FailureMessage: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A message describing why an execution has failed, if the status is set to Failed.',
          }),
      )
      .exactOptional(),
    Mode: z
      .intersection(
        ExecutionModeSchema,
        z.any().meta({ description: 'The automation execution mode.' }),
      )
      .exactOptional(),
    ParentAutomationExecutionId: z
      .intersection(
        AutomationExecutionIdSchema,
        z.any().meta({ description: 'The AutomationExecutionId of the parent automation.' }),
      )
      .exactOptional(),
    ExecutedBy: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the user who ran the automation.',
          }),
      )
      .exactOptional(),
    CurrentStepName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the step that is currently running.' }),
      )
      .exactOptional(),
    CurrentAction: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The action of the step that is currently running.' }),
      )
      .exactOptional(),
    TargetParameterName: z
      .intersection(
        AutomationParameterKeySchema,
        z.any().meta({ description: 'The parameter name.' }),
      )
      .exactOptional(),
    Targets: z
      .intersection(TargetsSchema, z.any().meta({ description: 'The specified targets.' }))
      .exactOptional(),
    TargetMaps: z
      .intersection(
        TargetMapsSchema,
        z
          .any()
          .meta({
            description:
              'The specified key-value mapping of document parameters to target resources.',
          }),
      )
      .exactOptional(),
    ResolvedTargets: z
      .intersection(
        ResolvedTargetsSchema,
        z.any().meta({ description: 'A list of resolved targets in the rate control execution.' }),
      )
      .exactOptional(),
    MaxConcurrency: z
      .intersection(
        MaxConcurrencySchema,
        z
          .any()
          .meta({
            description:
              'The <code>MaxConcurrency</code> value specified by the user when the execution started.',
          }),
      )
      .exactOptional(),
    MaxErrors: z
      .intersection(
        MaxErrorsSchema,
        z
          .any()
          .meta({
            description: 'The MaxErrors value specified by the user when the execution started.',
          }),
      )
      .exactOptional(),
    Target: z
      .intersection(StringSchema, z.any().meta({ description: 'The target of the execution.' }))
      .exactOptional(),
    TargetLocations: z
      .intersection(
        TargetLocationsSchema,
        z
          .any()
          .meta({
            description:
              'The combination of Amazon Web Services Regions and/or Amazon Web Services accounts where you want to run the Automation.',
          }),
      )
      .exactOptional(),
    ProgressCounters: z
      .intersection(
        ProgressCountersSchema,
        z
          .any()
          .meta({
            description:
              'An aggregate of step execution statuses displayed in the Amazon Web Services Systems Manager console for a multi-Region and multi-account Automation execution.',
          }),
      )
      .exactOptional(),
    AlarmConfiguration: z
      .intersection(
        AlarmConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The details for the CloudWatch alarm applied to your automation.',
          }),
      )
      .exactOptional(),
    TriggeredAlarms: z
      .intersection(
        AlarmStateInformationListSchema,
        z.any().meta({ description: 'The CloudWatch alarm that was invoked by the automation.' }),
      )
      .exactOptional(),
    AutomationSubtype: z
      .intersection(
        AutomationSubtypeSchema,
        z
          .any()
          .meta({
            description:
              'The subtype of the Automation operation. Currently, the only supported value is <code>ChangeRequest</code>.',
          }),
      )
      .exactOptional(),
    ScheduledTime: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description: 'The date and time the Automation operation is scheduled to start.',
          }),
      )
      .exactOptional(),
    Runbooks: z
      .intersection(
        RunbooksSchema,
        z
          .any()
          .meta({
            description:
              "<p>Information about the Automation runbooks that are run as part of a runbook workflow.</p> <note> <p>The Automation runbooks specified for the runbook workflow can't run until all required approvals for the change request have been received.</p> </note>",
          }),
      )
      .exactOptional(),
    OpsItemId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The ID of an OpsItem that is created to represent a Change Manager change request.',
          }),
      )
      .exactOptional(),
    AssociationId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The ID of a State Manager association used in the Automation operation.',
          }),
      )
      .exactOptional(),
    ChangeRequestName: z
      .intersection(
        ChangeRequestNameSchema,
        z.any().meta({ description: 'The name of the Change Manager change request.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Detailed information about the current state of an individual Automation execution.',
  })

export type AutomationExecution = z.infer<typeof AutomationExecutionSchema>

export const GetAutomationExecutionResultSchema = z.object({
  AutomationExecution: z
    .intersection(
      AutomationExecutionSchema,
      z
        .any()
        .meta({
          description: 'Detailed information about the current state of an automation execution.',
        }),
    )
    .exactOptional(),
})

export type GetAutomationExecutionResult = z.infer<typeof GetAutomationExecutionResultSchema>

export const GetAutomationExecutionRequestSchema = z.object({
  AutomationExecutionId: z.intersection(
    AutomationExecutionIdSchema,
    z
      .any()
      .meta({
        description:
          'The unique identifier for an existing automation execution to examine. The execution ID is returned by StartAutomationExecution when the execution of an Automation runbook is initiated.',
      }),
  ),
})

export type GetAutomationExecutionRequest = z.infer<typeof GetAutomationExecutionRequestSchema>

export const CalendarStateSchema = z.enum(['OPEN', 'CLOSED'])

export type CalendarState = z.infer<typeof CalendarStateSchema>

export const ISO8601StringSchema = z.string()

export type ISO8601String = z.infer<typeof ISO8601StringSchema>

export const GetCalendarStateResponseSchema = z.object({
  State: z
    .intersection(
      CalendarStateSchema,
      z
        .any()
        .meta({
          description:
            "The state of the calendar. An <code>OPEN</code> calendar indicates that actions are allowed to proceed, and a <code>CLOSED</code> calendar indicates that actions aren't allowed to proceed.",
        }),
    )
    .exactOptional(),
  AtTime: z
    .intersection(
      ISO8601StringSchema,
      z
        .any()
        .meta({
          description:
            'The time, as an <a href="https://en.wikipedia.org/wiki/ISO_8601">ISO 8601</a> string, that you specified in your command. If you don\'t specify a time, <code>GetCalendarState</code> uses the current time.',
        }),
    )
    .exactOptional(),
  NextTransitionTime: z
    .intersection(
      ISO8601StringSchema,
      z
        .any()
        .meta({
          description:
            'The time, as an <a href="https://en.wikipedia.org/wiki/ISO_8601">ISO 8601</a> string, that the calendar state will change. If the current calendar state is <code>OPEN</code>, <code>NextTransitionTime</code> indicates when the calendar state changes to <code>CLOSED</code>, and vice-versa.',
        }),
    )
    .exactOptional(),
})

export type GetCalendarStateResponse = z.infer<typeof GetCalendarStateResponseSchema>

export const GetCalendarStateRequestSchema = z.object({
  CalendarNames: z.intersection(
    CalendarNameOrARNListSchema,
    z
      .any()
      .meta({
        description:
          'The names or Amazon Resource Names (ARNs) of the Systems Manager documents (SSM documents) that represent the calendar entries for which you want to get the state.',
      }),
  ),
  AtTime: z
    .intersection(
      ISO8601StringSchema,
      z
        .any()
        .meta({
          description:
            '(Optional) The specific time for which you want to get calendar state information, in <a href="https://en.wikipedia.org/wiki/ISO_8601">ISO 8601</a> format. If you don\'t specify a value or <code>AtTime</code>, the current time is used.',
        }),
    )
    .exactOptional(),
})

export type GetCalendarStateRequest = z.infer<typeof GetCalendarStateRequestSchema>

export const InvalidDocumentTypeSchema = z.any()

export type InvalidDocumentType = z.infer<typeof InvalidDocumentTypeSchema>

export const UnsupportedCalendarExceptionSchema = z.any()

export type UnsupportedCalendarException = z.infer<typeof UnsupportedCalendarExceptionSchema>

export const CommentSchema = z.string().max(100)

export type Comment = z.infer<typeof CommentSchema>

export const CommandPluginNameSchema = z.string().min(4)

export type CommandPluginName = z.infer<typeof CommandPluginNameSchema>

export const ResponseCodeSchema = z.int()

export type ResponseCode = z.infer<typeof ResponseCodeSchema>

export const StringDateTimeSchema = z
  .string()
  .regex(
    /^([\-]?\d{4}(?!\d{2}\b))((-?)((0[1-9]|1[0-2])(\3([12]\d|0[1-9]|3[01]))?|W([0-4]\d|5[0-2])(-?[1-7])?|(00[1-9]|0[1-9]\d|[12]\d{2}|3([0-5]\d|6[1-6])))([T\s]((([01]\d|2[0-3])((:?)[0-5]\d)?|24\:?00)([\.,]\d(?!:))?)?(\17[0-5]\d([\.,]\d)?)?([zZ]|([\-])([01]\d|2[0-3]):?([0-5]\d)?)?)?)?$/,
  )

export type StringDateTime = z.infer<typeof StringDateTimeSchema>

export const CommandInvocationStatusSchema = z.enum([
  'Pending',
  'InProgress',
  'Delayed',
  'Success',
  'Cancelled',
  'TimedOut',
  'Failed',
  'Cancelling',
])

export type CommandInvocationStatus = z.infer<typeof CommandInvocationStatusSchema>

export const StatusDetailsSchema = z.string().min(0).max(100)

export type StatusDetails = z.infer<typeof StatusDetailsSchema>

export const StandardOutputContentSchema = z.string().max(24000)

export type StandardOutputContent = z.infer<typeof StandardOutputContentSchema>

export const StandardErrorContentSchema = z.string().max(8000)

export type StandardErrorContent = z.infer<typeof StandardErrorContentSchema>

export const CloudWatchLogGroupNameSchema = z.string().min(1).max(512)

export type CloudWatchLogGroupName = z.infer<typeof CloudWatchLogGroupNameSchema>

export const CloudWatchOutputEnabledSchema = z.boolean()

export type CloudWatchOutputEnabled = z.infer<typeof CloudWatchOutputEnabledSchema>

export const CloudWatchOutputConfigSchema = z
  .object({
    CloudWatchLogGroupName: z
      .intersection(
        CloudWatchLogGroupNameSchema,
        z
          .any()
          .meta({
            description:
              "<p>The name of the CloudWatch Logs log group where you want to send command output. If you don't specify a group name, Amazon Web Services Systems Manager automatically creates a log group for you. The log group uses the following naming format:</p> <p> <code>aws/ssm/<i>SystemsManagerDocumentName</i> </code> </p>",
          }),
      )
      .exactOptional(),
    CloudWatchOutputEnabled: z
      .intersection(
        CloudWatchOutputEnabledSchema,
        z
          .any()
          .meta({
            description: 'Enables Systems Manager to send command output to CloudWatch Logs.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Configuration options for sending command output to Amazon CloudWatch Logs.',
  })

export type CloudWatchOutputConfig = z.infer<typeof CloudWatchOutputConfigSchema>

export const GetCommandInvocationResultSchema = z.object({
  CommandId: z
    .intersection(
      CommandIdSchema,
      z.any().meta({ description: 'The parent command ID of the invocation plugin.' }),
    )
    .exactOptional(),
  InstanceId: z
    .intersection(
      InstanceIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the managed node targeted by the command. A <i>managed node</i> can be an Amazon Elastic Compute Cloud (Amazon EC2) instance, edge device, or on-premises server or VM in your hybrid environment that is configured for Amazon Web Services Systems Manager.',
        }),
    )
    .exactOptional(),
  Comment: z
    .intersection(CommentSchema, z.any().meta({ description: 'The comment text for the command.' }))
    .exactOptional(),
  DocumentName: z
    .intersection(
      DocumentNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the document that was run. For example, <code>AWS-RunShellScript</code>.',
        }),
    )
    .exactOptional(),
  DocumentVersion: z
    .intersection(
      DocumentVersionSchema,
      z
        .any()
        .meta({
          description: 'The Systems Manager document (SSM document) version used in the request.',
        }),
    )
    .exactOptional(),
  PluginName: z
    .intersection(
      CommandPluginNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the plugin, or <i>step name</i>, for which details are reported. For example, <code>aws:RunShellScript</code> is a plugin.',
        }),
    )
    .exactOptional(),
  ResponseCode: z
    .intersection(
      ResponseCodeSchema,
      z
        .any()
        .meta({
          description:
            "The error level response code for the plugin script. If the response code is <code>-1</code>, then the command hasn't started running on the managed node, or it wasn't received by the node.",
        }),
    )
    .exactOptional(),
  ExecutionStartDateTime: z
    .intersection(
      StringDateTimeSchema,
      z
        .any()
        .meta({
          description:
            "<p>The date and time the plugin started running. Date and time are written in ISO 8601 format. For example, June 7, 2017 is represented as 2017-06-7. The following sample Amazon Web Services CLI command uses the <code>InvokedBefore</code> filter.</p> <p> <code>aws ssm list-commands --filters key=InvokedBefore,value=2017-06-07T00:00:00Z</code> </p> <p>If the plugin hasn't started to run, the string is empty.</p>",
        }),
    )
    .exactOptional(),
  ExecutionElapsedTime: z
    .intersection(
      StringDateTimeSchema,
      z.any().meta({ description: 'Duration since <code>ExecutionStartDateTime</code>.' }),
    )
    .exactOptional(),
  ExecutionEndDateTime: z
    .intersection(
      StringDateTimeSchema,
      z
        .any()
        .meta({
          description:
            "<p>The date and time the plugin finished running. Date and time are written in ISO 8601 format. For example, June 7, 2017 is represented as 2017-06-7. The following sample Amazon Web Services CLI command uses the <code>InvokedAfter</code> filter.</p> <p> <code>aws ssm list-commands --filters key=InvokedAfter,value=2017-06-07T00:00:00Z</code> </p> <p>If the plugin hasn't started to run, the string is empty.</p>",
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      CommandInvocationStatusSchema,
      z
        .any()
        .meta({
          description:
            'The status of this invocation plugin. This status can be different than <code>StatusDetails</code>.',
        }),
    )
    .exactOptional(),
  StatusDetails: z
    .intersection(
      StatusDetailsSchema,
      z
        .any()
        .meta({
          description:
            "<p>A detailed status of the command execution for an invocation. <code>StatusDetails</code> includes more information than <code>Status</code> because it includes states resulting from error and concurrency control parameters. <code>StatusDetails</code> can show different results than <code>Status</code>. For more information about these statuses, see <a href=\"https://docs.aws.amazon.com/systems-manager/latest/userguide/monitor-commands.html\">Understanding command statuses</a> in the <i>Amazon Web Services Systems Manager User Guide</i>. <code>StatusDetails</code> can be one of the following values:</p> <ul> <li> <p>Pending: The command hasn't been sent to the managed node.</p> </li> <li> <p>In Progress: The command has been sent to the managed node but hasn't reached a terminal state.</p> </li> <li> <p>Delayed: The system attempted to send the command to the target, but the target wasn't available. The managed node might not be available because of network issues, because the node was stopped, or for similar reasons. The system will try to send the command again.</p> </li> <li> <p>Success: The command or plugin ran successfully. This is a terminal state.</p> </li> <li> <p>Delivery Timed Out: The command wasn't delivered to the managed node before the delivery timeout expired. Delivery timeouts don't count against the parent command's <code>MaxErrors</code> limit, but they do contribute to whether the parent command status is Success or Incomplete. This is a terminal state.</p> </li> <li> <p>Execution Timed Out: The command started to run on the managed node, but the execution wasn't complete before the timeout expired. Execution timeouts count against the <code>MaxErrors</code> limit of the parent command. This is a terminal state.</p> </li> <li> <p>Failed: The command wasn't run successfully on the managed node. For a plugin, this indicates that the result code wasn't zero. For a command invocation, this indicates that the result code for one or more plugins wasn't zero. Invocation failures count against the <code>MaxErrors</code> limit of the parent command. This is a terminal state.</p> </li> <li> <p>Cancelled: The command was terminated before it was completed. This is a terminal state.</p> </li> <li> <p>Undeliverable: The command can't be delivered to the managed node. The node might not exist or might not be responding. Undeliverable invocations don't count against the parent command's <code>MaxErrors</code> limit and don't contribute to whether the parent command status is Success or Incomplete. This is a terminal state.</p> </li> <li> <p>Terminated: The parent command exceeded its <code>MaxErrors</code> limit and subsequent command invocations were canceled by the system. This is a terminal state.</p> </li> </ul>",
        }),
    )
    .exactOptional(),
  StandardOutputContent: z
    .intersection(
      StandardOutputContentSchema,
      z
        .any()
        .meta({
          description:
            "The first 24,000 characters written by the plugin to <code>stdout</code>. If the command hasn't finished running, if <code>ExecutionStatus</code> is neither Succeeded nor Failed, then this string is empty.",
        }),
    )
    .exactOptional(),
  StandardOutputUrl: z
    .intersection(
      UrlSchema,
      z
        .any()
        .meta({
          description:
            "The URL for the complete text written by the plugin to <code>stdout</code> in Amazon Simple Storage Service (Amazon S3). If an S3 bucket wasn't specified, then this string is empty.",
        }),
    )
    .exactOptional(),
  StandardErrorContent: z
    .intersection(
      StandardErrorContentSchema,
      z
        .any()
        .meta({
          description:
            "The first 8,000 characters written by the plugin to <code>stderr</code>. If the command hasn't finished running, then this string is empty.",
        }),
    )
    .exactOptional(),
  StandardErrorUrl: z
    .intersection(
      UrlSchema,
      z
        .any()
        .meta({
          description:
            "The URL for the complete text written by the plugin to <code>stderr</code>. If the command hasn't finished running, then this string is empty.",
        }),
    )
    .exactOptional(),
  CloudWatchOutputConfig: z
    .intersection(
      CloudWatchOutputConfigSchema,
      z
        .any()
        .meta({
          description:
            'Amazon CloudWatch Logs information where Systems Manager sent the command output.',
        }),
    )
    .exactOptional(),
})

export type GetCommandInvocationResult = z.infer<typeof GetCommandInvocationResultSchema>

export const GetCommandInvocationRequestSchema = z.object({
  CommandId: z.intersection(
    CommandIdSchema,
    z.any().meta({ description: '(Required) The parent command ID of the invocation plugin.' }),
  ),
  InstanceId: z.intersection(
    InstanceIdSchema,
    z
      .any()
      .meta({
        description:
          '(Required) The ID of the managed node targeted by the command. A <i>managed node</i> can be an Amazon Elastic Compute Cloud (Amazon EC2) instance, edge device, and on-premises server or VM in your hybrid environment that is configured for Amazon Web Services Systems Manager.',
      }),
  ),
  PluginName: z
    .intersection(
      CommandPluginNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the step for which you want detailed results. If the document contains only one step, you can omit the name and details for that step. If the document contains more than one step, you must specify the name of the step for which you want to view details. Be sure to specify the name of the step, not the name of a plugin like <code>aws:RunShellScript</code>.</p> <p>To find the <code>PluginName</code>, check the document content and find the name of the step you want details for. Alternatively, use <a>ListCommandInvocations</a> with the <code>CommandId</code> and <code>Details</code> parameters. The <code>PluginName</code> is the <code>Name</code> attribute of the <code>CommandPlugin</code> object in the <code>CommandPlugins</code> list.</p>',
        }),
    )
    .exactOptional(),
})

export type GetCommandInvocationRequest = z.infer<typeof GetCommandInvocationRequestSchema>

export const InvalidPluginNameSchema = z.any()

export type InvalidPluginName = z.infer<typeof InvalidPluginNameSchema>

export const InvocationDoesNotExistSchema = z.any()

export type InvocationDoesNotExist = z.infer<typeof InvocationDoesNotExistSchema>

export const ConnectionStatusSchema = z.enum(['Connected', 'NotConnected'])

export type ConnectionStatus = z.infer<typeof ConnectionStatusSchema>

export const GetConnectionStatusResponseSchema = z.object({
  Target: z
    .intersection(
      SessionTargetSchema,
      z.any().meta({ description: 'The ID of the managed node to check connection status. ' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      ConnectionStatusSchema,
      z
        .any()
        .meta({
          description:
            "The status of the connection to the managed node. For example, 'Connected' or 'Not Connected'.",
        }),
    )
    .exactOptional(),
})

export type GetConnectionStatusResponse = z.infer<typeof GetConnectionStatusResponseSchema>

export const GetConnectionStatusRequestSchema = z.object({
  Target: z.intersection(
    SessionTargetSchema,
    z.any().meta({ description: 'The managed node ID.' }),
  ),
})

export type GetConnectionStatusRequest = z.infer<typeof GetConnectionStatusRequestSchema>

export const GetDefaultPatchBaselineResultSchema = z.object({
  BaselineId: z
    .intersection(
      BaselineIdSchema,
      z.any().meta({ description: 'The ID of the default patch baseline.' }),
    )
    .exactOptional(),
  OperatingSystem: z
    .intersection(
      OperatingSystemSchema,
      z.any().meta({ description: 'The operating system for the returned patch baseline. ' }),
    )
    .exactOptional(),
})

export type GetDefaultPatchBaselineResult = z.infer<typeof GetDefaultPatchBaselineResultSchema>

export const GetDefaultPatchBaselineRequestSchema = z.object({
  OperatingSystem: z
    .intersection(
      OperatingSystemSchema,
      z
        .any()
        .meta({
          description: 'Returns the default patch baseline for the specified operating system.',
        }),
    )
    .exactOptional(),
})

export type GetDefaultPatchBaselineRequest = z.infer<typeof GetDefaultPatchBaselineRequestSchema>

export const SnapshotDownloadUrlSchema = z.string()

export type SnapshotDownloadUrl = z.infer<typeof SnapshotDownloadUrlSchema>

export const ProductSchema = z.string()

export type Product = z.infer<typeof ProductSchema>

export const GetDeployablePatchSnapshotForInstanceResultSchema = z.object({
  InstanceId: z
    .intersection(InstanceIdSchema, z.any().meta({ description: 'The managed node ID.' }))
    .exactOptional(),
  SnapshotId: z
    .intersection(SnapshotIdSchema, z.any().meta({ description: 'The user-defined snapshot ID.' }))
    .exactOptional(),
  SnapshotDownloadUrl: z
    .intersection(
      SnapshotDownloadUrlSchema,
      z
        .any()
        .meta({
          description:
            'A pre-signed Amazon Simple Storage Service (Amazon S3) URL that can be used to download the patch snapshot.',
        }),
    )
    .exactOptional(),
  Product: z
    .intersection(
      ProductSchema,
      z
        .any()
        .meta({
          description:
            'Returns the specific operating system (for example Windows Server 2012 or Amazon Linux 2015.09) on the managed node for the specified patch snapshot.',
        }),
    )
    .exactOptional(),
})

export type GetDeployablePatchSnapshotForInstanceResult = z.infer<
  typeof GetDeployablePatchSnapshotForInstanceResultSchema
>

export const BaselineOverrideSchema = z
  .object({
    OperatingSystem: z
      .intersection(
        OperatingSystemSchema,
        z
          .any()
          .meta({ description: 'The operating system rule used by the patch baseline override.' }),
      )
      .exactOptional(),
    GlobalFilters: PatchFilterGroupSchema.exactOptional(),
    ApprovalRules: PatchRuleGroupSchema.exactOptional(),
    ApprovedPatches: z
      .intersection(
        PatchIdListSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of explicitly approved patches for the baseline.</p> <p>For information about accepted formats for lists of approved patches and rejected patches, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager-approved-rejected-package-name-formats.html">About package name formats for approved and rejected patch lists</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    ApprovedPatchesComplianceLevel: z
      .intersection(
        PatchComplianceLevelSchema,
        z
          .any()
          .meta({
            description:
              'Defines the compliance level for approved patches. When an approved patch is reported as missing, this value describes the severity of the compliance violation.',
          }),
      )
      .exactOptional(),
    RejectedPatches: z
      .intersection(
        PatchIdListSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of explicitly rejected patches for the baseline.</p> <p>For information about accepted formats for lists of approved patches and rejected patches, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager-approved-rejected-package-name-formats.html">About package name formats for approved and rejected patch lists</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    RejectedPatchesAction: z
      .intersection(
        PatchActionSchema,
        z
          .any()
          .meta({
            description:
              'The action for Patch Manager to take on patches included in the <code>RejectedPackages</code> list. A patch can be allowed only if it is a dependency of another package, or blocked entirely along with packages that include it as a dependency.',
          }),
      )
      .exactOptional(),
    ApprovedPatchesEnableNonSecurity: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the list of approved patches includes non-security updates that should be applied to the managed nodes. The default value is <code>false</code>. Applies to Linux managed nodes only.',
          }),
      )
      .exactOptional(),
    Sources: z
      .intersection(
        PatchSourceListSchema,
        z
          .any()
          .meta({
            description:
              'Information about the patches to use to update the managed nodes, including target operating systems and source repositories. Applies to Linux managed nodes only.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Defines the basic information about a patch baseline override.' })

export type BaselineOverride = z.infer<typeof BaselineOverrideSchema>

export const GetDeployablePatchSnapshotForInstanceRequestSchema = z.object({
  InstanceId: z.intersection(
    InstanceIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the managed node for which the appropriate patch snapshot should be retrieved.',
      }),
  ),
  SnapshotId: z.intersection(
    SnapshotIdSchema,
    z
      .any()
      .meta({
        description:
          'The snapshot ID provided by the user when running <code>AWS-RunPatchBaseline</code>.',
      }),
  ),
  BaselineOverride: z
    .intersection(
      BaselineOverrideSchema,
      z
        .any()
        .meta({ description: 'Defines the basic information about a patch baseline override.' }),
    )
    .exactOptional(),
})

export type GetDeployablePatchSnapshotForInstanceRequest = z.infer<
  typeof GetDeployablePatchSnapshotForInstanceRequestSchema
>

export const UnsupportedFeatureRequiredExceptionSchema = z.any()

export type UnsupportedFeatureRequiredException = z.infer<
  typeof UnsupportedFeatureRequiredExceptionSchema
>

export const ContentLengthSchema = z.int()

export type ContentLength = z.infer<typeof ContentLengthSchema>

export const AttachmentHashSchema = z.string().max(256)

export type AttachmentHash = z.infer<typeof AttachmentHashSchema>

export const AttachmentHashTypeSchema = z.literal('Sha256')

export type AttachmentHashType = z.infer<typeof AttachmentHashTypeSchema>

export const AttachmentUrlSchema = z.string()

export type AttachmentUrl = z.infer<typeof AttachmentUrlSchema>

export const AttachmentContentSchema = z
  .object({
    Name: z
      .intersection(
        AttachmentNameSchema,
        z.any().meta({ description: 'The name of an attachment.' }),
      )
      .exactOptional(),
    Size: z
      .intersection(
        ContentLengthSchema,
        z.any().meta({ description: 'The size of an attachment in bytes.' }),
      )
      .exactOptional(),
    Hash: z
      .intersection(
        AttachmentHashSchema,
        z.any().meta({ description: 'The cryptographic hash value of the document content.' }),
      )
      .exactOptional(),
    HashType: z
      .intersection(
        AttachmentHashTypeSchema,
        z.any().meta({ description: 'The hash algorithm used to calculate the hash value.' }),
      )
      .exactOptional(),
    Url: z
      .intersection(
        AttachmentUrlSchema,
        z.any().meta({ description: 'The URL location of the attachment content.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'A structure that includes attributes that describe a document attachment.',
  })

export type AttachmentContent = z.infer<typeof AttachmentContentSchema>

export const AttachmentContentListSchema = z.array(AttachmentContentSchema)

export type AttachmentContentList = z.infer<typeof AttachmentContentListSchema>

export const GetDocumentResultSchema = z.object({
  Name: z
    .intersection(DocumentARNSchema, z.any().meta({ description: 'The name of the SSM document.' }))
    .exactOptional(),
  CreatedDate: z
    .intersection(
      DateTimeSchema,
      z.any().meta({ description: 'The date the SSM document was created.' }),
    )
    .exactOptional(),
  DisplayName: z
    .intersection(
      DocumentDisplayNameSchema,
      z
        .any()
        .meta({
          description:
            'The friendly name of the SSM document. This value can differ for each version of the document. If you want to update this value, see <a>UpdateDocument</a>.',
        }),
    )
    .exactOptional(),
  VersionName: z
    .intersection(
      DocumentVersionNameSchema,
      z
        .any()
        .meta({
          description:
            'The version of the artifact associated with the document. For example, "Release 12, Update 6". This value is unique across all versions of a document, and can\'t be changed.',
        }),
    )
    .exactOptional(),
  DocumentVersion: z
    .intersection(DocumentVersionSchema, z.any().meta({ description: 'The document version.' }))
    .exactOptional(),
  Status: z
    .intersection(
      DocumentStatusSchema,
      z
        .any()
        .meta({
          description:
            'The status of the SSM document, such as <code>Creating</code>, <code>Active</code>, <code>Updating</code>, <code>Failed</code>, and <code>Deleting</code>.',
        }),
    )
    .exactOptional(),
  StatusInformation: z
    .intersection(
      DocumentStatusInformationSchema,
      z
        .any()
        .meta({
          description:
            'A message returned by Amazon Web Services Systems Manager that explains the <code>Status</code> value. For example, a <code>Failed</code> status might be explained by the <code>StatusInformation</code> message, "The specified S3 bucket doesn\'t exist. Verify that the URL of the S3 bucket is correct."',
        }),
    )
    .exactOptional(),
  Content: z
    .intersection(
      DocumentContentSchema,
      z.any().meta({ description: 'The contents of the SSM document.' }),
    )
    .exactOptional(),
  DocumentType: z
    .intersection(DocumentTypeSchema, z.any().meta({ description: 'The document type.' }))
    .exactOptional(),
  DocumentFormat: z
    .intersection(
      DocumentFormatSchema,
      z.any().meta({ description: 'The document format, either JSON or YAML.' }),
    )
    .exactOptional(),
  Requires: z
    .intersection(
      DocumentRequiresListSchema,
      z
        .any()
        .meta({
          description:
            'A list of SSM documents required by a document. For example, an <code>ApplicationConfiguration</code> document requires an <code>ApplicationConfigurationSchema</code> document.',
        }),
    )
    .exactOptional(),
  AttachmentsContent: z
    .intersection(
      AttachmentContentListSchema,
      z
        .any()
        .meta({
          description:
            'A description of the document attachments, including names, locations, sizes, and so on.',
        }),
    )
    .exactOptional(),
  ReviewStatus: z
    .intersection(
      ReviewStatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>The current review status of a new custom Systems Manager document (SSM document) created by a member of your organization, or of the latest version of an existing SSM document.</p> <p>Only one version of an SSM document can be in the APPROVED state at a time. When a new version is approved, the status of the previous version changes to REJECTED.</p> <p>Only one version of an SSM document can be in review, or PENDING, at a time.</p>',
        }),
    )
    .exactOptional(),
})

export type GetDocumentResult = z.infer<typeof GetDocumentResultSchema>

export const GetDocumentRequestSchema = z.object({
  Name: z.intersection(
    DocumentARNSchema,
    z.any().meta({ description: 'The name of the SSM document.' }),
  ),
  VersionName: z
    .intersection(
      DocumentVersionNameSchema,
      z
        .any()
        .meta({
          description:
            'An optional field specifying the version of the artifact associated with the document. For example, "Release 12, Update 6". This value is unique across all versions of a document and can\'t be changed.',
        }),
    )
    .exactOptional(),
  DocumentVersion: z
    .intersection(
      DocumentVersionSchema,
      z.any().meta({ description: 'The document version for which you want information.' }),
    )
    .exactOptional(),
  DocumentFormat: z
    .intersection(
      DocumentFormatSchema,
      z
        .any()
        .meta({
          description:
            'Returns the document in the specified format. The document format can be either JSON or YAML. JSON is the default format.',
        }),
    )
    .exactOptional(),
})

export type GetDocumentRequest = z.infer<typeof GetDocumentRequestSchema>

export const InventoryResultEntityIdSchema = z.string()

export type InventoryResultEntityId = z.infer<typeof InventoryResultEntityIdSchema>

export const InventoryItemCaptureTimeSchema = z
  .string()
  .regex(
    /^(20)[0-9][0-9]-(0[1-9]|1[012])-([12][0-9]|3[01]|0[1-9])(T)(2[0-3]|[0-1][0-9])(:[0-5][0-9])(:[0-5][0-9])(Z)$/,
  )

export type InventoryItemCaptureTime = z.infer<typeof InventoryItemCaptureTimeSchema>

export const InventoryItemContentHashSchema = z.string().max(256)

export type InventoryItemContentHash = z.infer<typeof InventoryItemContentHashSchema>

export const InventoryItemEntrySchema = z.record(z.string(), AttributeValueSchema)

export type InventoryItemEntry = z.infer<typeof InventoryItemEntrySchema>

export const InventoryItemEntryListSchema = z.array(InventoryItemEntrySchema).min(0).max(10000)

export type InventoryItemEntryList = z.infer<typeof InventoryItemEntryListSchema>

export const InventoryResultItemSchema = z
  .object({
    TypeName: z.intersection(
      InventoryItemTypeNameSchema,
      z.any().meta({ description: 'The name of the inventory result item type.' }),
    ),
    SchemaVersion: z.intersection(
      InventoryItemSchemaVersionSchema,
      z.any().meta({ description: 'The schema version for the inventory result item/' }),
    ),
    CaptureTime: z
      .intersection(
        InventoryItemCaptureTimeSchema,
        z.any().meta({ description: 'The time inventory item data was captured.' }),
      )
      .exactOptional(),
    ContentHash: z
      .intersection(
        InventoryItemContentHashSchema,
        z
          .any()
          .meta({
            description:
              "MD5 hash of the inventory item type contents. The content hash is used to determine whether to update inventory information. The PutInventory API doesn't update the inventory item type contents if the MD5 hash hasn't changed since last update. ",
          }),
      )
      .exactOptional(),
    Content: z.intersection(
      InventoryItemEntryListSchema,
      z
        .any()
        .meta({
          description:
            'Contains all the inventory data of the item type. Results include attribute names and values. ',
        }),
    ),
  })
  .meta({ description: 'The inventory result item.' })

export type InventoryResultItem = z.infer<typeof InventoryResultItemSchema>

export const InventoryResultItemMapSchema = z.record(z.string(), InventoryResultItemSchema)

export type InventoryResultItemMap = z.infer<typeof InventoryResultItemMapSchema>

export const InventoryResultEntitySchema = z
  .object({
    Id: z
      .intersection(
        InventoryResultEntityIdSchema,
        z
          .any()
          .meta({
            description:
              'ID of the inventory result entity. For example, for managed node inventory the result will be the managed node ID. For EC2 instance inventory, the result will be the instance ID. ',
          }),
      )
      .exactOptional(),
    Data: z
      .intersection(
        InventoryResultItemMapSchema,
        z.any().meta({ description: 'The data section in the inventory result entity JSON.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Inventory query results.' })

export type InventoryResultEntity = z.infer<typeof InventoryResultEntitySchema>

export const InventoryResultEntityListSchema = z.array(InventoryResultEntitySchema)

export type InventoryResultEntityList = z.infer<typeof InventoryResultEntityListSchema>

export const GetInventoryResultSchema = z.object({
  Entities: z
    .intersection(
      InventoryResultEntityListSchema,
      z
        .any()
        .meta({
          description:
            'Collection of inventory entities such as a collection of managed node inventory. ',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        }),
    )
    .exactOptional(),
})

export type GetInventoryResult = z.infer<typeof GetInventoryResultSchema>

export const InventoryFilterKeySchema = z.string().min(1).max(200)

export type InventoryFilterKey = z.infer<typeof InventoryFilterKeySchema>

export const InventoryFilterValueSchema = z.string()

export type InventoryFilterValue = z.infer<typeof InventoryFilterValueSchema>

export const InventoryFilterValueListSchema = z.array(InventoryFilterValueSchema).min(1).max(40)

export type InventoryFilterValueList = z.infer<typeof InventoryFilterValueListSchema>

export const InventoryQueryOperatorTypeSchema = z.enum([
  'Equal',
  'NotEqual',
  'BeginWith',
  'LessThan',
  'GreaterThan',
  'Exists',
])

export type InventoryQueryOperatorType = z.infer<typeof InventoryQueryOperatorTypeSchema>

export const InventoryFilterSchema = z
  .object({
    Key: z.intersection(
      InventoryFilterKeySchema,
      z.any().meta({ description: 'The name of the filter key.' }),
    ),
    Values: z.intersection(
      InventoryFilterValueListSchema,
      z
        .any()
        .meta({
          description:
            'Inventory filter values. Example: inventory filter where managed node IDs are specified as values <code>Key=AWS:InstanceInformation.InstanceId,Values= i-a12b3c4d5e6g, i-1a2b3c4d5e6,Type=Equal</code>. ',
        }),
    ),
    Type: z
      .intersection(
        InventoryQueryOperatorTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of filter.</p> <note> <p>The <code>Exists</code> filter must be used with aggregators. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-inventory-aggregate.html">Aggregating inventory data</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'One or more filters. Use a filter to return a more specific list of results.',
  })

export type InventoryFilter = z.infer<typeof InventoryFilterSchema>

export const InventoryFilterListSchema = z.array(InventoryFilterSchema).min(1).max(5)

export type InventoryFilterList = z.infer<typeof InventoryFilterListSchema>

export const InventoryAggregatorExpressionSchema = z.string().min(1).max(1000)

export type InventoryAggregatorExpression = z.infer<typeof InventoryAggregatorExpressionSchema>

export const InventoryGroupNameSchema = z.string().min(1).max(200)

export type InventoryGroupName = z.infer<typeof InventoryGroupNameSchema>

export const InventoryGroupSchema = z
  .object({
    Name: z.intersection(
      InventoryGroupNameSchema,
      z.any().meta({ description: 'The name of the group.' }),
    ),
    Filters: z.intersection(
      InventoryFilterListSchema,
      z
        .any()
        .meta({
          description:
            "Filters define the criteria for the group. The <code>matchingCount</code> field displays the number of resources that match the criteria. The <code>notMatchingCount</code> field displays the number of resources that don't match the criteria. ",
        }),
    ),
  })
  .meta({
    description:
      "A user-defined set of one or more filters on which to aggregate inventory data. Groups return a count of resources that match and don't match the specified criteria.",
  })

export type InventoryGroup = z.infer<typeof InventoryGroupSchema>

export const InventoryGroupListSchema = z.array(InventoryGroupSchema).min(1).max(15)

export type InventoryGroupList = z.infer<typeof InventoryGroupListSchema>

type InventoryAggregatorListType = z.infer<typeof InventoryAggregatorSchema>[]

export const InventoryAggregatorListSchema: z.ZodType<InventoryAggregatorListType> = z
  .array(z.lazy(() => InventoryAggregatorSchema))
  .min(1)
  .max(10)

export type InventoryAggregatorList = z.infer<typeof InventoryAggregatorListSchema>

type InventoryAggregatorType = {
  Expression?: z.infer<typeof InventoryAggregatorExpressionSchema> & { [key: string]: unknown }
  Aggregators?: z.infer<typeof InventoryAggregatorListSchema> & { [key: string]: unknown }
  Groups?: z.infer<typeof InventoryGroupListSchema> & { [key: string]: unknown }
}

export const InventoryAggregatorSchema: z.ZodType<InventoryAggregatorType> = z
  .object({
    Expression: z
      .intersection(
        InventoryAggregatorExpressionSchema,
        z.any().meta({ description: 'The inventory type and attribute name for aggregation.' }),
      )
      .exactOptional(),
    Aggregators: z
      .intersection(
        z.lazy(() => InventoryAggregatorListSchema),
        z
          .any()
          .meta({
            description: 'Nested aggregators to further refine aggregation for an inventory type.',
          }),
      )
      .exactOptional(),
    Groups: z
      .intersection(
        InventoryGroupListSchema,
        z
          .any()
          .meta({
            description:
              "A user-defined set of one or more filters on which to aggregate inventory data. Groups return a count of resources that match and don't match the specified criteria.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Specifies the inventory type and attribute for the aggregation execution.',
  })

export type InventoryAggregator = z.infer<typeof InventoryAggregatorSchema>

export const ResultAttributeSchema = z
  .object({
    TypeName: z.intersection(
      InventoryItemTypeNameSchema,
      z
        .any()
        .meta({
          description:
            'Name of the inventory item type. Valid value: <code>AWS:InstanceInformation</code>. Default Value: <code>AWS:InstanceInformation</code>.',
        }),
    ),
  })
  .meta({ description: 'The inventory item result attribute.' })

export type ResultAttribute = z.infer<typeof ResultAttributeSchema>

export const ResultAttributeListSchema = z.array(ResultAttributeSchema).length(1)

export type ResultAttributeList = z.infer<typeof ResultAttributeListSchema>

export const GetInventoryRequestSchema = z.object({
  Filters: z
    .intersection(
      InventoryFilterListSchema,
      z
        .any()
        .meta({
          description:
            'One or more filters. Use a filter to return a more specific list of results.',
        }),
    )
    .exactOptional(),
  Aggregators: z
    .intersection(
      InventoryAggregatorListSchema,
      z
        .any()
        .meta({
          description:
            'Returns counts of inventory types based on one or more expressions. For example, if you aggregate by using an expression that uses the <code>AWS:InstanceInformation.PlatformType</code> type, you can see a count of how many Windows and Linux managed nodes exist in your inventoried fleet.',
        }),
    )
    .exactOptional(),
  ResultAttributes: z
    .intersection(
      ResultAttributeListSchema,
      z.any().meta({ description: 'The list of inventory item types to return.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
    )
    .exactOptional(),
})

export type GetInventoryRequest = z.infer<typeof GetInventoryRequestSchema>

export const InvalidInventoryGroupExceptionSchema = z.any()

export type InvalidInventoryGroupException = z.infer<typeof InvalidInventoryGroupExceptionSchema>

export const InvalidAggregatorExceptionSchema = z.any()

export type InvalidAggregatorException = z.infer<typeof InvalidAggregatorExceptionSchema>

export const InvalidResultAttributeExceptionSchema = z.any()

export type InvalidResultAttributeException = z.infer<typeof InvalidResultAttributeExceptionSchema>

export const InventoryItemAttributeNameSchema = z.string()

export type InventoryItemAttributeName = z.infer<typeof InventoryItemAttributeNameSchema>

export const InventoryAttributeDataTypeSchema = z.enum(['string', 'number'])

export type InventoryAttributeDataType = z.infer<typeof InventoryAttributeDataTypeSchema>

export const InventoryItemAttributeSchema = z
  .object({
    Name: z.intersection(
      InventoryItemAttributeNameSchema,
      z.any().meta({ description: 'Name of the inventory item attribute.' }),
    ),
    DataType: z.intersection(
      InventoryAttributeDataTypeSchema,
      z.any().meta({ description: 'The data type of the inventory item attribute. ' }),
    ),
  })
  .meta({
    description:
      'Attributes are the entries within the inventory item content. It contains name and value.',
  })

export type InventoryItemAttribute = z.infer<typeof InventoryItemAttributeSchema>

export const InventoryItemAttributeListSchema = z.array(InventoryItemAttributeSchema).min(1).max(50)

export type InventoryItemAttributeList = z.infer<typeof InventoryItemAttributeListSchema>

export const InventoryTypeDisplayNameSchema = z.string()

export type InventoryTypeDisplayName = z.infer<typeof InventoryTypeDisplayNameSchema>

export const InventoryItemSchemaSchema = z
  .object({
    TypeName: z.intersection(
      InventoryItemTypeNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the inventory type. Default inventory item type names start with Amazon Web Services. Custom inventory type names will start with Custom. Default inventory item types include the following: <code>AWS:AWSComponent</code>, <code>AWS:Application</code>, <code>AWS:InstanceInformation</code>, <code>AWS:Network</code>, and <code>AWS:WindowsUpdate</code>.',
        }),
    ),
    Version: z
      .intersection(
        InventoryItemSchemaVersionSchema,
        z.any().meta({ description: 'The schema version for the inventory item.' }),
      )
      .exactOptional(),
    Attributes: z.intersection(
      InventoryItemAttributeListSchema,
      z
        .any()
        .meta({
          description:
            'The schema attributes for inventory. This contains data type and attribute name.',
        }),
    ),
    DisplayName: z
      .intersection(
        InventoryTypeDisplayNameSchema,
        z
          .any()
          .meta({
            description:
              'The alias name of the inventory type. The alias name is used for display purposes.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The inventory item schema definition. Users can use this to compose inventory query filters.',
  })

export type InventoryItemSchema = z.infer<typeof InventoryItemSchemaSchema>

export const InventoryItemSchemaResultListSchema = z.array(InventoryItemSchemaSchema)

export type InventoryItemSchemaResultList = z.infer<typeof InventoryItemSchemaResultListSchema>

export const GetInventorySchemaResultSchema = z.object({
  Schemas: z
    .intersection(
      InventoryItemSchemaResultListSchema,
      z.any().meta({ description: 'Inventory schemas returned by the request.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        }),
    )
    .exactOptional(),
})

export type GetInventorySchemaResult = z.infer<typeof GetInventorySchemaResultSchema>

export const InventoryItemTypeNameFilterSchema = z.string().min(0).max(100)

export type InventoryItemTypeNameFilter = z.infer<typeof InventoryItemTypeNameFilterSchema>

export const GetInventorySchemaMaxResultsSchema = z.int().min(50).max(200)

export type GetInventorySchemaMaxResults = z.infer<typeof GetInventorySchemaMaxResultsSchema>

export const AggregatorSchemaOnlySchema = z.boolean()

export type AggregatorSchemaOnly = z.infer<typeof AggregatorSchemaOnlySchema>

export const IsSubTypeSchemaSchema = z.boolean()

export type IsSubTypeSchema = z.infer<typeof IsSubTypeSchemaSchema>

export const GetInventorySchemaRequestSchema = z.object({
  TypeName: z
    .intersection(
      InventoryItemTypeNameFilterSchema,
      z.any().meta({ description: 'The type of inventory item to return.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      GetInventorySchemaMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
    )
    .exactOptional(),
  Aggregator: z
    .intersection(
      AggregatorSchemaOnlySchema,
      z
        .any()
        .meta({
          description:
            'Returns inventory schemas that support aggregation. For example, this call returns the <code>AWS:InstanceInformation</code> type, because it supports aggregation based on the <code>PlatformName</code>, <code>PlatformType</code>, and <code>PlatformVersion</code> attributes.',
        }),
    )
    .exactOptional(),
  SubType: z
    .intersection(
      IsSubTypeSchemaSchema,
      z.any().meta({ description: 'Returns the sub-type schema for a specified inventory type.' }),
    )
    .exactOptional(),
})

export type GetInventorySchemaRequest = z.infer<typeof GetInventorySchemaRequestSchema>

export const GetMaintenanceWindowResultSchema = z.object({
  WindowId: z
    .intersection(
      MaintenanceWindowIdSchema,
      z.any().meta({ description: 'The ID of the created maintenance window.' }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      MaintenanceWindowNameSchema,
      z.any().meta({ description: 'The name of the maintenance window.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      MaintenanceWindowDescriptionSchema,
      z.any().meta({ description: 'The description of the maintenance window.' }),
    )
    .exactOptional(),
  StartDate: z
    .intersection(
      MaintenanceWindowStringDateTimeSchema,
      z
        .any()
        .meta({
          description:
            "The date and time, in ISO-8601 Extended format, for when the maintenance window is scheduled to become active. The maintenance window won't run before this specified time.",
        }),
    )
    .exactOptional(),
  EndDate: z
    .intersection(
      MaintenanceWindowStringDateTimeSchema,
      z
        .any()
        .meta({
          description:
            "The date and time, in ISO-8601 Extended format, for when the maintenance window is scheduled to become inactive. The maintenance window won't run after this specified time.",
        }),
    )
    .exactOptional(),
  Schedule: z
    .intersection(
      MaintenanceWindowScheduleSchema,
      z
        .any()
        .meta({
          description:
            'The schedule of the maintenance window in the form of a cron or rate expression.',
        }),
    )
    .exactOptional(),
  ScheduleTimezone: z
    .intersection(
      MaintenanceWindowTimezoneSchema,
      z
        .any()
        .meta({
          description:
            'The time zone that the scheduled maintenance window executions are based on, in Internet Assigned Numbers Authority (IANA) format. For example: "America/Los_Angeles", "UTC", or "Asia/Seoul". For more information, see the <a href="https://www.iana.org/time-zones">Time Zone Database</a> on the IANA website.',
        }),
    )
    .exactOptional(),
  ScheduleOffset: z
    .intersection(
      MaintenanceWindowOffsetSchema,
      z
        .any()
        .meta({
          description:
            'The number of days to wait to run a maintenance window after the scheduled cron expression date and time.',
        }),
    )
    .exactOptional(),
  NextExecutionTime: z
    .intersection(
      MaintenanceWindowStringDateTimeSchema,
      z
        .any()
        .meta({
          description:
            'The next time the maintenance window will actually run, taking into account any specified times for the maintenance window to become active or inactive.',
        }),
    )
    .exactOptional(),
  Duration: z
    .intersection(
      MaintenanceWindowDurationHoursSchema,
      z.any().meta({ description: 'The duration of the maintenance window in hours.' }),
    )
    .exactOptional(),
  Cutoff: z
    .intersection(
      MaintenanceWindowCutoffSchema,
      z
        .any()
        .meta({
          description:
            'The number of hours before the end of the maintenance window that Amazon Web Services Systems Manager stops scheduling new tasks for execution.',
        }),
    )
    .exactOptional(),
  AllowUnassociatedTargets: z
    .intersection(
      MaintenanceWindowAllowUnassociatedTargetsSchema,
      z
        .any()
        .meta({
          description:
            'Whether targets must be registered with the maintenance window before tasks can be defined for those targets.',
        }),
    )
    .exactOptional(),
  Enabled: z
    .intersection(
      MaintenanceWindowEnabledSchema,
      z.any().meta({ description: 'Indicates whether the maintenance window is enabled.' }),
    )
    .exactOptional(),
  CreatedDate: z
    .intersection(
      DateTimeSchema,
      z.any().meta({ description: 'The date the maintenance window was created.' }),
    )
    .exactOptional(),
  ModifiedDate: z
    .intersection(
      DateTimeSchema,
      z.any().meta({ description: 'The date the maintenance window was last modified.' }),
    )
    .exactOptional(),
})

export type GetMaintenanceWindowResult = z.infer<typeof GetMaintenanceWindowResultSchema>

export const GetMaintenanceWindowRequestSchema = z.object({
  WindowId: z.intersection(
    MaintenanceWindowIdSchema,
    z
      .any()
      .meta({
        description: 'The ID of the maintenance window for which you want to retrieve information.',
      }),
  ),
})

export type GetMaintenanceWindowRequest = z.infer<typeof GetMaintenanceWindowRequestSchema>

export const MaintenanceWindowExecutionTaskIdListSchema = z.array(
  MaintenanceWindowExecutionTaskIdSchema,
)

export type MaintenanceWindowExecutionTaskIdList = z.infer<
  typeof MaintenanceWindowExecutionTaskIdListSchema
>

export const GetMaintenanceWindowExecutionResultSchema = z.object({
  WindowExecutionId: z
    .intersection(
      MaintenanceWindowExecutionIdSchema,
      z.any().meta({ description: 'The ID of the maintenance window execution.' }),
    )
    .exactOptional(),
  TaskIds: z
    .intersection(
      MaintenanceWindowExecutionTaskIdListSchema,
      z
        .any()
        .meta({
          description: 'The ID of the task executions from the maintenance window execution.',
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      MaintenanceWindowExecutionStatusSchema,
      z.any().meta({ description: 'The status of the maintenance window execution.' }),
    )
    .exactOptional(),
  StatusDetails: z
    .intersection(
      MaintenanceWindowExecutionStatusDetailsSchema,
      z
        .any()
        .meta({
          description: 'The details explaining the status. Not available for all status values.',
        }),
    )
    .exactOptional(),
  StartTime: z
    .intersection(
      DateTimeSchema,
      z.any().meta({ description: 'The time the maintenance window started running.' }),
    )
    .exactOptional(),
  EndTime: z
    .intersection(
      DateTimeSchema,
      z.any().meta({ description: 'The time the maintenance window finished running.' }),
    )
    .exactOptional(),
})

export type GetMaintenanceWindowExecutionResult = z.infer<
  typeof GetMaintenanceWindowExecutionResultSchema
>

export const GetMaintenanceWindowExecutionRequestSchema = z.object({
  WindowExecutionId: z.intersection(
    MaintenanceWindowExecutionIdSchema,
    z
      .any()
      .meta({ description: 'The ID of the maintenance window execution that includes the task.' }),
  ),
})

export type GetMaintenanceWindowExecutionRequest = z.infer<
  typeof GetMaintenanceWindowExecutionRequestSchema
>

export const MaintenanceWindowTaskParametersListSchema = z.array(
  MaintenanceWindowTaskParametersSchema,
)

export type MaintenanceWindowTaskParametersList = z.infer<
  typeof MaintenanceWindowTaskParametersListSchema
>

export const GetMaintenanceWindowExecutionTaskResultSchema = z.object({
  WindowExecutionId: z
    .intersection(
      MaintenanceWindowExecutionIdSchema,
      z
        .any()
        .meta({
          description: 'The ID of the maintenance window execution that includes the task.',
        }),
    )
    .exactOptional(),
  TaskExecutionId: z
    .intersection(
      MaintenanceWindowExecutionTaskIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the specific task execution in the maintenance window task that was retrieved.',
        }),
    )
    .exactOptional(),
  TaskArn: z
    .intersection(
      MaintenanceWindowTaskArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the task that ran.' }),
    )
    .exactOptional(),
  ServiceRole: z
    .intersection(
      ServiceRoleSchema,
      z.any().meta({ description: 'The role that was assumed when running the task.' }),
    )
    .exactOptional(),
  Type: z
    .intersection(
      MaintenanceWindowTaskTypeSchema,
      z.any().meta({ description: 'The type of task that was run.' }),
    )
    .exactOptional(),
  TaskParameters: z
    .intersection(
      MaintenanceWindowTaskParametersListSchema,
      z
        .any()
        .meta({
          description:
            '<p>The parameters passed to the task when it was run.</p> <note> <p> <code>TaskParameters</code> has been deprecated. To specify parameters to pass to a task when it runs, instead use the <code>Parameters</code> option in the <code>TaskInvocationParameters</code> structure. For information about how Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> </note> <p>The map has the following format:</p> <ul> <li> <p> <code>Key</code>: string, between 1 and 255 characters</p> </li> <li> <p> <code>Value</code>: an array of strings, each between 1 and 255 characters</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  Priority: z
    .intersection(
      MaintenanceWindowTaskPrioritySchema,
      z.any().meta({ description: 'The priority of the task.' }),
    )
    .exactOptional(),
  MaxConcurrency: z
    .intersection(
      MaxConcurrencySchema,
      z
        .any()
        .meta({
          description:
            'The defined maximum number of task executions that could be run in parallel.',
        }),
    )
    .exactOptional(),
  MaxErrors: z
    .intersection(
      MaxErrorsSchema,
      z
        .any()
        .meta({
          description:
            'The defined maximum number of task execution errors allowed before scheduling of the task execution would have been stopped.',
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      MaintenanceWindowExecutionStatusSchema,
      z.any().meta({ description: 'The status of the task.' }),
    )
    .exactOptional(),
  StatusDetails: z
    .intersection(
      MaintenanceWindowExecutionStatusDetailsSchema,
      z
        .any()
        .meta({
          description: 'The details explaining the status. Not available for all status values.',
        }),
    )
    .exactOptional(),
  StartTime: z
    .intersection(
      DateTimeSchema,
      z.any().meta({ description: 'The time the task execution started.' }),
    )
    .exactOptional(),
  EndTime: z
    .intersection(
      DateTimeSchema,
      z.any().meta({ description: 'The time the task execution completed.' }),
    )
    .exactOptional(),
  AlarmConfiguration: z
    .intersection(
      AlarmConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The details for the CloudWatch alarm you applied to your maintenance window task.',
        }),
    )
    .exactOptional(),
  TriggeredAlarms: z
    .intersection(
      AlarmStateInformationListSchema,
      z
        .any()
        .meta({
          description: 'The CloudWatch alarms that were invoked by the maintenance window task.',
        }),
    )
    .exactOptional(),
})

export type GetMaintenanceWindowExecutionTaskResult = z.infer<
  typeof GetMaintenanceWindowExecutionTaskResultSchema
>

export const GetMaintenanceWindowExecutionTaskRequestSchema = z.object({
  WindowExecutionId: z.intersection(
    MaintenanceWindowExecutionIdSchema,
    z
      .any()
      .meta({ description: 'The ID of the maintenance window execution that includes the task.' }),
  ),
  TaskId: z.intersection(
    MaintenanceWindowExecutionTaskIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the specific task execution in the maintenance window task that should be retrieved.',
      }),
  ),
})

export type GetMaintenanceWindowExecutionTaskRequest = z.infer<
  typeof GetMaintenanceWindowExecutionTaskRequestSchema
>

export const GetMaintenanceWindowExecutionTaskInvocationResultSchema = z.object({
  WindowExecutionId: z
    .intersection(
      MaintenanceWindowExecutionIdSchema,
      z.any().meta({ description: 'The maintenance window execution ID.' }),
    )
    .exactOptional(),
  TaskExecutionId: z
    .intersection(
      MaintenanceWindowExecutionTaskIdSchema,
      z.any().meta({ description: 'The task execution ID.' }),
    )
    .exactOptional(),
  InvocationId: z
    .intersection(
      MaintenanceWindowExecutionTaskInvocationIdSchema,
      z.any().meta({ description: 'The invocation ID.' }),
    )
    .exactOptional(),
  ExecutionId: z
    .intersection(
      MaintenanceWindowExecutionTaskExecutionIdSchema,
      z.any().meta({ description: 'The execution ID.' }),
    )
    .exactOptional(),
  TaskType: z
    .intersection(
      MaintenanceWindowTaskTypeSchema,
      z.any().meta({ description: 'Retrieves the task type for a maintenance window.' }),
    )
    .exactOptional(),
  Parameters: z
    .intersection(
      MaintenanceWindowExecutionTaskInvocationParametersSchema,
      z.any().meta({ description: 'The parameters used at the time that the task ran.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      MaintenanceWindowExecutionStatusSchema,
      z.any().meta({ description: 'The task status for an invocation.' }),
    )
    .exactOptional(),
  StatusDetails: z
    .intersection(
      MaintenanceWindowExecutionStatusDetailsSchema,
      z
        .any()
        .meta({
          description:
            'The details explaining the status. Details are only available for certain status values.',
        }),
    )
    .exactOptional(),
  StartTime: z
    .intersection(
      DateTimeSchema,
      z.any().meta({ description: 'The time that the task started running on the target.' }),
    )
    .exactOptional(),
  EndTime: z
    .intersection(
      DateTimeSchema,
      z.any().meta({ description: 'The time that the task finished running on the target.' }),
    )
    .exactOptional(),
  OwnerInformation: z
    .intersection(
      OwnerInformationSchema,
      z
        .any()
        .meta({
          description:
            'User-provided value to be included in any Amazon CloudWatch Events or Amazon EventBridge events raised while running tasks for these targets in this maintenance window.',
        }),
    )
    .exactOptional(),
  WindowTargetId: z
    .intersection(
      MaintenanceWindowTaskTargetIdSchema,
      z.any().meta({ description: 'The maintenance window target ID.' }),
    )
    .exactOptional(),
})

export type GetMaintenanceWindowExecutionTaskInvocationResult = z.infer<
  typeof GetMaintenanceWindowExecutionTaskInvocationResultSchema
>

export const GetMaintenanceWindowExecutionTaskInvocationRequestSchema = z.object({
  WindowExecutionId: z.intersection(
    MaintenanceWindowExecutionIdSchema,
    z
      .any()
      .meta({
        description: 'The ID of the maintenance window execution for which the task is a part.',
      }),
  ),
  TaskId: z.intersection(
    MaintenanceWindowExecutionTaskIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the specific task in the maintenance window task that should be retrieved. ',
      }),
  ),
  InvocationId: z.intersection(
    MaintenanceWindowExecutionTaskInvocationIdSchema,
    z.any().meta({ description: 'The invocation ID to retrieve.' }),
  ),
})

export type GetMaintenanceWindowExecutionTaskInvocationRequest = z.infer<
  typeof GetMaintenanceWindowExecutionTaskInvocationRequestSchema
>

export const NotificationArnSchema = z.string()

export type NotificationArn = z.infer<typeof NotificationArnSchema>

export const NotificationEventSchema = z.enum([
  'All',
  'InProgress',
  'Success',
  'TimedOut',
  'Cancelled',
  'Failed',
])

export type NotificationEvent = z.infer<typeof NotificationEventSchema>

export const NotificationEventListSchema = z.array(NotificationEventSchema)

export type NotificationEventList = z.infer<typeof NotificationEventListSchema>

export const NotificationTypeSchema = z.enum(['Command', 'Invocation'])

export type NotificationType = z.infer<typeof NotificationTypeSchema>

export const NotificationConfigSchema = z
  .object({
    NotificationArn: z
      .intersection(
        NotificationArnSchema,
        z
          .any()
          .meta({
            description:
              'An Amazon Resource Name (ARN) for an Amazon Simple Notification Service (Amazon SNS) topic. Run Command pushes notifications about command status changes to this topic.',
          }),
      )
      .exactOptional(),
    NotificationEvents: z
      .intersection(
        NotificationEventListSchema,
        z
          .any()
          .meta({
            description:
              'The different events for which you can receive notifications. To learn more about these events, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/monitoring-sns-notifications.html">Monitoring Systems Manager status changes using Amazon SNS notifications</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
          }),
      )
      .exactOptional(),
    NotificationType: z
      .intersection(
        NotificationTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of notification.</p> <ul> <li> <p> <code>Command</code>: Receive notification when the status of a command changes.</p> </li> <li> <p> <code>Invocation</code>: For commands sent to multiple managed nodes, receive notification on a per-node basis when the status of a command changes. </p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Configurations for sending notifications.' })

export type NotificationConfig = z.infer<typeof NotificationConfigSchema>

export const TimeoutSecondsSchema = z.int().min(30).max(2592000)

export type TimeoutSeconds = z.infer<typeof TimeoutSecondsSchema>

export const MaintenanceWindowRunCommandParametersSchema = z
  .object({
    Comment: z
      .intersection(
        CommentSchema,
        z.any().meta({ description: 'Information about the commands to run.' }),
      )
      .exactOptional(),
    CloudWatchOutputConfig: CloudWatchOutputConfigSchema.exactOptional(),
    DocumentHash: z
      .intersection(
        DocumentHashSchema,
        z
          .any()
          .meta({
            description:
              'The SHA-256 or SHA-1 hash created by the system when the document was created. SHA-1 hashes have been deprecated.',
          }),
      )
      .exactOptional(),
    DocumentHashType: z
      .intersection(
        DocumentHashTypeSchema,
        z.any().meta({ description: 'SHA-256 or SHA-1. SHA-1 hashes have been deprecated.' }),
      )
      .exactOptional(),
    DocumentVersion: z
      .intersection(
        DocumentVersionSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Web Services Systems Manager document (SSM document) version to use in the request. You can specify <code>$DEFAULT</code>, <code>$LATEST</code>, or a specific version number. If you run commands by using the Amazon Web Services CLI, then you must escape the first two options by using a backslash. If you specify a version number, then you don\'t need to use the backslash. For example:</p> <p> <code>--document-version "\\$DEFAULT"</code> </p> <p> <code>--document-version "\\$LATEST"</code> </p> <p> <code>--document-version "3"</code> </p>',
          }),
      )
      .exactOptional(),
    NotificationConfig: z
      .intersection(
        NotificationConfigSchema,
        z
          .any()
          .meta({
            description:
              'Configurations for sending notifications about command status changes on a per-managed node basis.',
          }),
      )
      .exactOptional(),
    OutputS3BucketName: z
      .intersection(
        S3BucketNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the Amazon Simple Storage Service (Amazon S3) bucket.',
          }),
      )
      .exactOptional(),
    OutputS3KeyPrefix: z
      .intersection(S3KeyPrefixSchema, z.any().meta({ description: 'The S3 bucket subfolder.' }))
      .exactOptional(),
    Parameters: z
      .intersection(
        ParametersSchema,
        z
          .any()
          .meta({ description: 'The parameters for the <code>RUN_COMMAND</code> task execution.' }),
      )
      .exactOptional(),
    ServiceRoleArn: z
      .intersection(
        ServiceRoleSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) service role to use to publish Amazon Simple Notification Service (Amazon SNS) notifications for maintenance window Run Command tasks.',
          }),
      )
      .exactOptional(),
    TimeoutSeconds: z
      .intersection(
        TimeoutSecondsSchema,
        z
          .any()
          .meta({
            description:
              "If this time is reached and the command hasn't already started running, it doesn't run.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The parameters for a <code>RUN_COMMAND</code> task type.</p> <p>For information about specifying and updating task parameters, see <a>RegisterTaskWithMaintenanceWindow</a> and <a>UpdateMaintenanceWindowTask</a>.</p> <note> <p> <code>LoggingInfo</code> has been deprecated. To specify an Amazon Simple Storage Service (Amazon S3) bucket to contain logs, instead use the <code>OutputS3BucketName</code> and <code>OutputS3KeyPrefix</code> options in the <code>TaskInvocationParameters</code> structure. For information about how Amazon Web Services Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> <p> <code>TaskParameters</code> has been deprecated. To specify parameters to pass to a task when it runs, instead use the <code>Parameters</code> option in the <code>TaskInvocationParameters</code> structure. For information about how Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> <p>For <code>RUN_COMMAND</code> tasks, Systems Manager uses specified values for <code>TaskParameters</code> and <code>LoggingInfo</code> only if no values are specified for <code>TaskInvocationParameters</code>. </p> </note>',
  })

export type MaintenanceWindowRunCommandParameters = z.infer<
  typeof MaintenanceWindowRunCommandParametersSchema
>

export const MaintenanceWindowAutomationParametersSchema = z
  .object({
    DocumentVersion: z
      .intersection(
        DocumentVersionSchema,
        z
          .any()
          .meta({
            description: 'The version of an Automation runbook to use during task execution.',
          }),
      )
      .exactOptional(),
    Parameters: z
      .intersection(
        AutomationParameterMapSchema,
        z
          .any()
          .meta({
            description:
              '<p>The parameters for the <code>AUTOMATION</code> task.</p> <p>For information about specifying and updating task parameters, see <a>RegisterTaskWithMaintenanceWindow</a> and <a>UpdateMaintenanceWindowTask</a>.</p> <note> <p> <code>LoggingInfo</code> has been deprecated. To specify an Amazon Simple Storage Service (Amazon S3) bucket to contain logs, instead use the <code>OutputS3BucketName</code> and <code>OutputS3KeyPrefix</code> options in the <code>TaskInvocationParameters</code> structure. For information about how Amazon Web Services Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> <p> <code>TaskParameters</code> has been deprecated. To specify parameters to pass to a task when it runs, instead use the <code>Parameters</code> option in the <code>TaskInvocationParameters</code> structure. For information about how Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> <p>For <code>AUTOMATION</code> task types, Amazon Web Services Systems Manager ignores any values specified for these parameters.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The parameters for an <code>AUTOMATION</code> task type.' })

export type MaintenanceWindowAutomationParameters = z.infer<
  typeof MaintenanceWindowAutomationParametersSchema
>

export const MaintenanceWindowStepFunctionsInputSchema = z.string().max(4096)

export type MaintenanceWindowStepFunctionsInput = z.infer<
  typeof MaintenanceWindowStepFunctionsInputSchema
>

export const MaintenanceWindowStepFunctionsNameSchema = z.string().min(1).max(80)

export type MaintenanceWindowStepFunctionsName = z.infer<
  typeof MaintenanceWindowStepFunctionsNameSchema
>

export const MaintenanceWindowStepFunctionsParametersSchema = z
  .object({
    Input: z
      .intersection(
        MaintenanceWindowStepFunctionsInputSchema,
        z.any().meta({ description: 'The inputs for the <code>STEP_FUNCTIONS</code> task.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        MaintenanceWindowStepFunctionsNameSchema,
        z.any().meta({ description: 'The name of the <code>STEP_FUNCTIONS</code> task.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The parameters for a <code>STEP_FUNCTIONS</code> task.</p> <p>For information about specifying and updating task parameters, see <a>RegisterTaskWithMaintenanceWindow</a> and <a>UpdateMaintenanceWindowTask</a>.</p> <note> <p> <code>LoggingInfo</code> has been deprecated. To specify an Amazon Simple Storage Service (Amazon S3) bucket to contain logs, instead use the <code>OutputS3BucketName</code> and <code>OutputS3KeyPrefix</code> options in the <code>TaskInvocationParameters</code> structure. For information about how Amazon Web Services Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> <p> <code>TaskParameters</code> has been deprecated. To specify parameters to pass to a task when it runs, instead use the <code>Parameters</code> option in the <code>TaskInvocationParameters</code> structure. For information about how Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> <p>For Step Functions tasks, Systems Manager ignores any values specified for <code>TaskParameters</code> and <code>LoggingInfo</code>.</p> </note>',
  })

export type MaintenanceWindowStepFunctionsParameters = z.infer<
  typeof MaintenanceWindowStepFunctionsParametersSchema
>

export const MaintenanceWindowLambdaClientContextSchema = z.string().min(1).max(8000)

export type MaintenanceWindowLambdaClientContext = z.infer<
  typeof MaintenanceWindowLambdaClientContextSchema
>

export const MaintenanceWindowLambdaQualifierSchema = z.string().min(1).max(128)

export type MaintenanceWindowLambdaQualifier = z.infer<
  typeof MaintenanceWindowLambdaQualifierSchema
>

export const MaintenanceWindowLambdaPayloadSchema = z.string().max(4096)

export type MaintenanceWindowLambdaPayload = z.infer<typeof MaintenanceWindowLambdaPayloadSchema>

export const MaintenanceWindowLambdaParametersSchema = z
  .object({
    ClientContext: z
      .intersection(
        MaintenanceWindowLambdaClientContextSchema,
        z
          .any()
          .meta({
            description:
              'Pass client-specific information to the Lambda function that you are invoking. You can then process the client information in your Lambda function as you choose through the context variable.',
          }),
      )
      .exactOptional(),
    Qualifier: z
      .intersection(
        MaintenanceWindowLambdaQualifierSchema,
        z
          .any()
          .meta({
            description:
              '(Optional) Specify an Lambda function version or alias name. If you specify a function version, the operation uses the qualified function Amazon Resource Name (ARN) to invoke a specific Lambda function. If you specify an alias name, the operation uses the alias ARN to invoke the Lambda function version to which the alias points.',
          }),
      )
      .exactOptional(),
    Payload: z
      .intersection(
        MaintenanceWindowLambdaPayloadSchema,
        z.any().meta({ description: 'JSON to provide to your Lambda function as input.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The parameters for a <code>LAMBDA</code> task type.</p> <p>For information about specifying and updating task parameters, see <a>RegisterTaskWithMaintenanceWindow</a> and <a>UpdateMaintenanceWindowTask</a>.</p> <note> <p> <code>LoggingInfo</code> has been deprecated. To specify an Amazon Simple Storage Service (Amazon S3) bucket to contain logs, instead use the <code>OutputS3BucketName</code> and <code>OutputS3KeyPrefix</code> options in the <code>TaskInvocationParameters</code> structure. For information about how Amazon Web Services Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> <p> <code>TaskParameters</code> has been deprecated. To specify parameters to pass to a task when it runs, instead use the <code>Parameters</code> option in the <code>TaskInvocationParameters</code> structure. For information about how Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> <p>For Lambda tasks, Systems Manager ignores any values specified for TaskParameters and LoggingInfo.</p> </note>',
  })

export type MaintenanceWindowLambdaParameters = z.infer<
  typeof MaintenanceWindowLambdaParametersSchema
>

export const MaintenanceWindowTaskInvocationParametersSchema = z
  .object({
    RunCommand: z
      .intersection(
        MaintenanceWindowRunCommandParametersSchema,
        z.any().meta({ description: 'The parameters for a <code>RUN_COMMAND</code> task type.' }),
      )
      .exactOptional(),
    Automation: z
      .intersection(
        MaintenanceWindowAutomationParametersSchema,
        z.any().meta({ description: 'The parameters for an <code>AUTOMATION</code> task type.' }),
      )
      .exactOptional(),
    StepFunctions: z
      .intersection(
        MaintenanceWindowStepFunctionsParametersSchema,
        z
          .any()
          .meta({ description: 'The parameters for a <code>STEP_FUNCTIONS</code> task type.' }),
      )
      .exactOptional(),
    Lambda: z
      .intersection(
        MaintenanceWindowLambdaParametersSchema,
        z.any().meta({ description: 'The parameters for a <code>LAMBDA</code> task type.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The parameters for task execution.' })

export type MaintenanceWindowTaskInvocationParameters = z.infer<
  typeof MaintenanceWindowTaskInvocationParametersSchema
>

export const GetMaintenanceWindowTaskResultSchema = z.object({
  WindowId: z
    .intersection(
      MaintenanceWindowIdSchema,
      z.any().meta({ description: 'The retrieved maintenance window ID.' }),
    )
    .exactOptional(),
  WindowTaskId: z
    .intersection(
      MaintenanceWindowTaskIdSchema,
      z.any().meta({ description: 'The retrieved maintenance window task ID.' }),
    )
    .exactOptional(),
  Targets: z
    .intersection(
      TargetsSchema,
      z.any().meta({ description: 'The targets where the task should run.' }),
    )
    .exactOptional(),
  TaskArn: z
    .intersection(
      MaintenanceWindowTaskArnSchema,
      z
        .any()
        .meta({
          description:
            'The resource that the task used during execution. For <code>RUN_COMMAND</code> and <code>AUTOMATION</code> task types, the value of <code>TaskArn</code> is the SSM document name/ARN. For <code>LAMBDA</code> tasks, the value is the function name/ARN. For <code>STEP_FUNCTIONS</code> tasks, the value is the state machine ARN.',
        }),
    )
    .exactOptional(),
  ServiceRoleArn: z
    .intersection(
      ServiceRoleSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) service role to use to publish Amazon Simple Notification Service (Amazon SNS) notifications for maintenance window Run Command tasks.',
        }),
    )
    .exactOptional(),
  TaskType: z
    .intersection(
      MaintenanceWindowTaskTypeSchema,
      z.any().meta({ description: 'The type of task to run.' }),
    )
    .exactOptional(),
  TaskParameters: z
    .intersection(
      MaintenanceWindowTaskParametersSchema,
      z
        .any()
        .meta({
          description:
            '<p>The parameters to pass to the task when it runs.</p> <note> <p> <code>TaskParameters</code> has been deprecated. To specify parameters to pass to a task when it runs, instead use the <code>Parameters</code> option in the <code>TaskInvocationParameters</code> structure. For information about how Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> </note>',
        }),
    )
    .exactOptional(),
  TaskInvocationParameters: z
    .intersection(
      MaintenanceWindowTaskInvocationParametersSchema,
      z.any().meta({ description: 'The parameters to pass to the task when it runs.' }),
    )
    .exactOptional(),
  Priority: z
    .intersection(
      MaintenanceWindowTaskPrioritySchema,
      z
        .any()
        .meta({
          description:
            'The priority of the task when it runs. The lower the number, the higher the priority. Tasks that have the same priority are scheduled in parallel.',
        }),
    )
    .exactOptional(),
  MaxConcurrency: z
    .intersection(
      MaxConcurrencySchema,
      z
        .any()
        .meta({
          description:
            "<p>The maximum number of targets allowed to run this task in parallel.</p> <note> <p>For maintenance window tasks without a target specified, you can't supply a value for this option. Instead, the system inserts a placeholder value of <code>1</code>, which may be reported in the response to this command. This value doesn't affect the running of your task and can be ignored.</p> </note>",
        }),
    )
    .exactOptional(),
  MaxErrors: z
    .intersection(
      MaxErrorsSchema,
      z
        .any()
        .meta({
          description:
            "<p>The maximum number of errors allowed before the task stops being scheduled.</p> <note> <p>For maintenance window tasks without a target specified, you can't supply a value for this option. Instead, the system inserts a placeholder value of <code>1</code>, which may be reported in the response to this command. This value doesn't affect the running of your task and can be ignored.</p> </note>",
        }),
    )
    .exactOptional(),
  LoggingInfo: z
    .intersection(
      LoggingInfoSchema,
      z
        .any()
        .meta({
          description:
            '<p>The location in Amazon Simple Storage Service (Amazon S3) where the task results are logged.</p> <note> <p> <code>LoggingInfo</code> has been deprecated. To specify an Amazon Simple Storage Service (Amazon S3) bucket to contain logs, instead use the <code>OutputS3BucketName</code> and <code>OutputS3KeyPrefix</code> options in the <code>TaskInvocationParameters</code> structure. For information about how Amazon Web Services Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> </note>',
        }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      MaintenanceWindowNameSchema,
      z.any().meta({ description: 'The retrieved task name.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      MaintenanceWindowDescriptionSchema,
      z.any().meta({ description: 'The retrieved task description.' }),
    )
    .exactOptional(),
  CutoffBehavior: z
    .intersection(
      MaintenanceWindowTaskCutoffBehaviorSchema,
      z
        .any()
        .meta({
          description:
            'The action to take on tasks when the maintenance window cutoff time is reached. <code>CONTINUE_TASK</code> means that tasks continue to run. For Automation, Lambda, Step Functions tasks, <code>CANCEL_TASK</code> means that currently running task invocations continue, but no new task invocations are started. For Run Command tasks, <code>CANCEL_TASK</code> means the system attempts to stop the task by sending a <code>CancelCommand</code> operation.',
        }),
    )
    .exactOptional(),
  AlarmConfiguration: z
    .intersection(
      AlarmConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The details for the CloudWatch alarm you applied to your maintenance window task.',
        }),
    )
    .exactOptional(),
})

export type GetMaintenanceWindowTaskResult = z.infer<typeof GetMaintenanceWindowTaskResultSchema>

export const GetMaintenanceWindowTaskRequestSchema = z.object({
  WindowId: z.intersection(
    MaintenanceWindowIdSchema,
    z.any().meta({ description: 'The maintenance window ID that includes the task to retrieve.' }),
  ),
  WindowTaskId: z.intersection(
    MaintenanceWindowTaskIdSchema,
    z.any().meta({ description: 'The maintenance window task ID to retrieve.' }),
  ),
})

export type GetMaintenanceWindowTaskRequest = z.infer<typeof GetMaintenanceWindowTaskRequestSchema>

export const OpsItemSchema = z
  .object({
    CreatedBy: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The ARN of the Amazon Web Services account that created the OpsItem.',
          }),
      )
      .exactOptional(),
    OpsItemType: z
      .intersection(
        OpsItemTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of OpsItem. Systems Manager supports the following types of OpsItems:</p> <ul> <li> <p> <code>/aws/issue</code> </p> <p>This type of OpsItem is used for default OpsItems created by OpsCenter. </p> </li> <li> <p> <code>/aws/changerequest</code> </p> <p>This type of OpsItem is used by Change Manager for reviewing and approving or rejecting change requests. </p> </li> <li> <p> <code>/aws/insights</code> </p> <p>This type of OpsItem is used by OpsCenter for aggregating and reporting on duplicate OpsItems. </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    CreatedTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date and time the OpsItem was created.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        OpsItemDescriptionSchema,
        z.any().meta({ description: 'The OpsItem description.' }),
      )
      .exactOptional(),
    LastModifiedBy: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the Amazon Web Services account that last updated the OpsItem.',
          }),
      )
      .exactOptional(),
    LastModifiedTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date and time the OpsItem was last updated.' }),
      )
      .exactOptional(),
    Notifications: z
      .intersection(
        OpsItemNotificationsSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of an Amazon Simple Notification Service (Amazon SNS) topic where notifications are sent when this OpsItem is edited or changed.',
          }),
      )
      .exactOptional(),
    Priority: z
      .intersection(
        OpsItemPrioritySchema,
        z
          .any()
          .meta({
            description:
              'The importance of this OpsItem in relation to other OpsItems in the system.',
          }),
      )
      .exactOptional(),
    RelatedOpsItems: z
      .intersection(
        RelatedOpsItemsSchema,
        z
          .any()
          .meta({
            description:
              'One or more OpsItems that share something in common with the current OpsItem. For example, related OpsItems can include OpsItems with similar error messages, impacted resources, or statuses for the impacted resource.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        OpsItemStatusSchema,
        z
          .any()
          .meta({
            description:
              'The OpsItem status. Status can be <code>Open</code>, <code>In Progress</code>, or <code>Resolved</code>. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/OpsCenter-working-with-OpsItems-editing-details.html">Editing OpsItem details</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
          }),
      )
      .exactOptional(),
    OpsItemId: z
      .intersection(OpsItemIdSchema, z.any().meta({ description: 'The ID of the OpsItem.' }))
      .exactOptional(),
    Version: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The version of this OpsItem. Each time the OpsItem is edited the version number increments by one.',
          }),
      )
      .exactOptional(),
    Title: z
      .intersection(
        OpsItemTitleSchema,
        z
          .any()
          .meta({
            description:
              'A short heading that describes the nature of the OpsItem and the impacted resource.',
          }),
      )
      .exactOptional(),
    Source: z
      .intersection(
        OpsItemSourceSchema,
        z
          .any()
          .meta({
            description:
              'The origin of the OpsItem, such as Amazon EC2 or Systems Manager. The impacted resource is a subset of source.',
          }),
      )
      .exactOptional(),
    OperationalData: z
      .intersection(
        OpsItemOperationalDataSchema,
        z
          .any()
          .meta({
            description:
              '<p>Operational data is custom data that provides useful reference details about the OpsItem. For example, you can specify log files, error strings, license keys, troubleshooting tips, or other relevant data. You enter operational data as key-value pairs. The key has a maximum length of 128 characters. The value has a maximum size of 20 KB.</p> <important> <p>Operational data keys <i>can\'t</i> begin with the following: <code>amazon</code>, <code>aws</code>, <code>amzn</code>, <code>ssm</code>, <code>/amazon</code>, <code>/aws</code>, <code>/amzn</code>, <code>/ssm</code>.</p> </important> <p>You can choose to make the data searchable by other users in the account or you can restrict search access. Searchable data means that all users with access to the OpsItem Overview page (as provided by the <a>DescribeOpsItems</a> API operation) can view and search on the specified data. Operational data that isn\'t searchable is only viewable by users who have access to the OpsItem (as provided by the <a>GetOpsItem</a> API operation).</p> <p>Use the <code>/aws/resources</code> key in OperationalData to specify a related resource in the request. Use the <code>/aws/automations</code> key in OperationalData to associate an Automation runbook with the OpsItem. To view Amazon Web Services CLI example commands that use these keys, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/OpsCenter-manually-create-OpsItems.html">Creating OpsItems manually</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    Category: z
      .intersection(
        OpsItemCategorySchema,
        z
          .any()
          .meta({
            description:
              'An OpsItem category. Category options include: Availability, Cost, Performance, Recovery, Security.',
          }),
      )
      .exactOptional(),
    Severity: z
      .intersection(
        OpsItemSeveritySchema,
        z
          .any()
          .meta({
            description: 'The severity of the OpsItem. Severity options range from 1 to 4.',
          }),
      )
      .exactOptional(),
    ActualStartTime: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description:
              'The time a runbook workflow started. Currently reported only for the OpsItem type <code>/aws/changerequest</code>.',
          }),
      )
      .exactOptional(),
    ActualEndTime: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description:
              'The time a runbook workflow ended. Currently reported only for the OpsItem type <code>/aws/changerequest</code>.',
          }),
      )
      .exactOptional(),
    PlannedStartTime: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description:
              'The time specified in a change request for a runbook workflow to start. Currently supported only for the OpsItem type <code>/aws/changerequest</code>.',
          }),
      )
      .exactOptional(),
    PlannedEndTime: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description:
              'The time specified in a change request for a runbook workflow to end. Currently supported only for the OpsItem type <code>/aws/changerequest</code>.',
          }),
      )
      .exactOptional(),
    OpsItemArn: z
      .intersection(
        OpsItemArnSchema,
        z.any().meta({ description: 'The OpsItem Amazon Resource Name (ARN).' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Operations engineers and IT professionals use Amazon Web Services Systems Manager OpsCenter to view, investigate, and remediate operational work items (OpsItems) impacting the performance and health of their Amazon Web Services resources. OpsCenter is integrated with Amazon EventBridge and Amazon CloudWatch. This means you can configure these services to automatically create an OpsItem in OpsCenter when a CloudWatch alarm enters the ALARM state or when EventBridge processes an event from any Amazon Web Services service that publishes events. Configuring Amazon CloudWatch alarms and EventBridge events to automatically create OpsItems allows you to quickly diagnose and remediate issues with Amazon Web Services resources from a single console.</p> <p>To help you diagnose issues, each OpsItem includes contextually relevant information such as the name and ID of the Amazon Web Services resource that generated the OpsItem, alarm or event details, alarm history, and an alarm timeline graph. For the Amazon Web Services resource, OpsCenter aggregates information from Config, CloudTrail logs, and EventBridge, so you don\'t have to navigate across multiple console pages during your investigation. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/OpsCenter.html">OpsCenter</a> in the <i>Amazon Web Services Systems Manager User Guide</i>. </p>',
  })

export type OpsItem = z.infer<typeof OpsItemSchema>

export const GetOpsItemResponseSchema = z.object({
  OpsItem: z
    .intersection(OpsItemSchema, z.any().meta({ description: 'The OpsItem.' }))
    .exactOptional(),
})

export type GetOpsItemResponse = z.infer<typeof GetOpsItemResponseSchema>

export const GetOpsItemRequestSchema = z.object({
  OpsItemId: z.intersection(
    OpsItemIdSchema,
    z.any().meta({ description: 'The ID of the OpsItem that you want to get.' }),
  ),
  OpsItemArn: z
    .intersection(
      OpsItemArnSchema,
      z.any().meta({ description: 'The OpsItem Amazon Resource Name (ARN).' }),
    )
    .exactOptional(),
})

export type GetOpsItemRequest = z.infer<typeof GetOpsItemRequestSchema>

export const GetOpsMetadataResultSchema = z.object({
  ResourceId: z
    .intersection(
      OpsMetadataResourceIdSchema,
      z.any().meta({ description: 'The resource ID of the Application Manager application.' }),
    )
    .exactOptional(),
  Metadata: z
    .intersection(
      MetadataMapSchema,
      z.any().meta({ description: 'OpsMetadata for an Application Manager application.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. Use this token to get the next set of results.',
        }),
    )
    .exactOptional(),
})

export type GetOpsMetadataResult = z.infer<typeof GetOpsMetadataResultSchema>

export const GetOpsMetadataMaxResultsSchema = z.int().min(1).max(10)

export type GetOpsMetadataMaxResults = z.infer<typeof GetOpsMetadataMaxResultsSchema>

export const GetOpsMetadataRequestSchema = z.object({
  OpsMetadataArn: z.intersection(
    OpsMetadataArnSchema,
    z
      .any()
      .meta({ description: 'The Amazon Resource Name (ARN) of an OpsMetadata Object to view.' }),
  ),
  MaxResults: z
    .intersection(
      GetOpsMetadataMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description: 'A token to start the list. Use this token to get the next set of results.',
        }),
    )
    .exactOptional(),
})

export type GetOpsMetadataRequest = z.infer<typeof GetOpsMetadataRequestSchema>

export const OpsEntityIdSchema = z.string()

export type OpsEntityId = z.infer<typeof OpsEntityIdSchema>

export const OpsEntityItemCaptureTimeSchema = z
  .string()
  .regex(
    /^(20)[0-9][0-9]-(0[1-9]|1[012])-([12][0-9]|3[01]|0[1-9])(T)(2[0-3]|[0-1][0-9])(:[0-5][0-9])(:[0-5][0-9])(Z)$/,
  )

export type OpsEntityItemCaptureTime = z.infer<typeof OpsEntityItemCaptureTimeSchema>

export const OpsEntityItemEntrySchema = z.record(z.string(), AttributeValueSchema)

export type OpsEntityItemEntry = z.infer<typeof OpsEntityItemEntrySchema>

export const OpsEntityItemEntryListSchema = z.array(OpsEntityItemEntrySchema).min(0).max(10000)

export type OpsEntityItemEntryList = z.infer<typeof OpsEntityItemEntryListSchema>

export const OpsEntityItemSchema = z
  .object({
    CaptureTime: z
      .intersection(
        OpsEntityItemCaptureTimeSchema,
        z.any().meta({ description: 'The time the OpsData was captured.' }),
      )
      .exactOptional(),
    Content: z
      .intersection(
        OpsEntityItemEntryListSchema,
        z.any().meta({ description: 'The details of an OpsData summary.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The OpsData summary.' })

export type OpsEntityItem = z.infer<typeof OpsEntityItemSchema>

export const OpsEntityItemMapSchema = z.record(z.string(), OpsEntityItemSchema)

export type OpsEntityItemMap = z.infer<typeof OpsEntityItemMapSchema>

export const OpsEntitySchema = z
  .object({
    Id: z
      .intersection(OpsEntityIdSchema, z.any().meta({ description: 'The query ID.' }))
      .exactOptional(),
    Data: z
      .intersection(
        OpsEntityItemMapSchema,
        z.any().meta({ description: 'The data returned by the query.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The result of the query.' })

export type OpsEntity = z.infer<typeof OpsEntitySchema>

export const OpsEntityListSchema = z.array(OpsEntitySchema)

export type OpsEntityList = z.infer<typeof OpsEntityListSchema>

export const GetOpsSummaryResultSchema = z.object({
  Entities: z
    .intersection(
      OpsEntityListSchema,
      z.any().meta({ description: 'The list of aggregated details and filtered OpsData.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. Use this token to get the next set of results.',
        }),
    )
    .exactOptional(),
})

export type GetOpsSummaryResult = z.infer<typeof GetOpsSummaryResultSchema>

export const OpsFilterKeySchema = z.string().min(1).max(200)

export type OpsFilterKey = z.infer<typeof OpsFilterKeySchema>

export const OpsFilterValueSchema = z.string().min(0).max(256)

export type OpsFilterValue = z.infer<typeof OpsFilterValueSchema>

export const OpsFilterValueListSchema = z.array(OpsFilterValueSchema).min(1).max(40)

export type OpsFilterValueList = z.infer<typeof OpsFilterValueListSchema>

export const OpsFilterOperatorTypeSchema = z.enum([
  'Equal',
  'NotEqual',
  'BeginWith',
  'LessThan',
  'GreaterThan',
  'Exists',
])

export type OpsFilterOperatorType = z.infer<typeof OpsFilterOperatorTypeSchema>

export const OpsFilterSchema = z
  .object({
    Key: z.intersection(
      OpsFilterKeySchema,
      z.any().meta({ description: 'The name of the filter.' }),
    ),
    Values: z.intersection(
      OpsFilterValueListSchema,
      z.any().meta({ description: 'The filter value.' }),
    ),
    Type: z
      .intersection(
        OpsFilterOperatorTypeSchema,
        z.any().meta({ description: 'The type of filter.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A filter for viewing OpsData summaries.' })

export type OpsFilter = z.infer<typeof OpsFilterSchema>

export const OpsFilterListSchema = z.array(OpsFilterSchema).min(1).max(5)

export type OpsFilterList = z.infer<typeof OpsFilterListSchema>

export const OpsAggregatorTypeSchema = z
  .string()
  .regex(/^(range|count|sum)/)
  .min(1)
  .max(20)

export type OpsAggregatorType = z.infer<typeof OpsAggregatorTypeSchema>

export const OpsDataTypeNameSchema = z
  .string()
  .regex(/^(AWS|Custom):.*$/)
  .min(1)
  .max(100)

export type OpsDataTypeName = z.infer<typeof OpsDataTypeNameSchema>

export const OpsDataAttributeNameSchema = z.string().min(1).max(128)

export type OpsDataAttributeName = z.infer<typeof OpsDataAttributeNameSchema>

export const OpsAggregatorValueSchema = z.string().min(0).max(2048)

export type OpsAggregatorValue = z.infer<typeof OpsAggregatorValueSchema>

export const OpsAggregatorValueMapSchema = z.record(z.string(), OpsAggregatorValueSchema)

export type OpsAggregatorValueMap = z.infer<typeof OpsAggregatorValueMapSchema>

type OpsAggregatorListType = z.infer<typeof OpsAggregatorSchema>[]

export const OpsAggregatorListSchema: z.ZodType<OpsAggregatorListType> = z
  .array(z.lazy(() => OpsAggregatorSchema))
  .min(1)
  .max(12)

export type OpsAggregatorList = z.infer<typeof OpsAggregatorListSchema>

type OpsAggregatorType2 = {
  AggregatorType?: z.infer<typeof OpsAggregatorTypeSchema> & { [key: string]: unknown }
  TypeName?: z.infer<typeof OpsDataTypeNameSchema> & { [key: string]: unknown }
  AttributeName?: z.infer<typeof OpsDataAttributeNameSchema> & { [key: string]: unknown }
  Values?: z.infer<typeof OpsAggregatorValueMapSchema> & { [key: string]: unknown }
  Filters?: z.infer<typeof OpsFilterListSchema> & { [key: string]: unknown }
  Aggregators?: z.infer<typeof OpsAggregatorListSchema> & { [key: string]: unknown }
}

export const OpsAggregatorSchema: z.ZodType<OpsAggregatorType2> = z
  .object({
    AggregatorType: z
      .intersection(
        OpsAggregatorTypeSchema,
        z
          .any()
          .meta({
            description:
              'Either a <code>Range</code> or <code>Count</code> aggregator for limiting an OpsData summary.',
          }),
      )
      .exactOptional(),
    TypeName: z
      .intersection(
        OpsDataTypeNameSchema,
        z.any().meta({ description: 'The data type name to use for viewing counts of OpsData.' }),
      )
      .exactOptional(),
    AttributeName: z
      .intersection(
        OpsDataAttributeNameSchema,
        z
          .any()
          .meta({
            description: 'The name of an OpsData attribute on which to limit the count of OpsData.',
          }),
      )
      .exactOptional(),
    Values: z
      .intersection(
        OpsAggregatorValueMapSchema,
        z.any().meta({ description: 'The aggregator value.' }),
      )
      .exactOptional(),
    Filters: z
      .intersection(OpsFilterListSchema, z.any().meta({ description: 'The aggregator filters.' }))
      .exactOptional(),
    Aggregators: z
      .intersection(
        z.lazy(() => OpsAggregatorListSchema),
        z.any().meta({ description: 'A nested aggregator for viewing counts of OpsData.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'One or more aggregators for viewing counts of OpsData using different dimensions such as <code>Source</code>, <code>CreatedTime</code>, or <code>Source and CreatedTime</code>, to name a few.',
  })

export type OpsAggregator = z.infer<typeof OpsAggregatorSchema>

export const OpsResultAttributeSchema = z
  .object({
    TypeName: z.intersection(
      OpsDataTypeNameSchema,
      z
        .any()
        .meta({
          description:
            'Name of the data type. Valid value: <code>AWS:OpsItem</code>, <code>AWS:EC2InstanceInformation</code>, <code>AWS:OpsItemTrendline</code>, or <code>AWS:ComplianceSummary</code>.',
        }),
    ),
  })
  .meta({ description: 'The OpsItem data type to return.' })

export type OpsResultAttribute = z.infer<typeof OpsResultAttributeSchema>

export const OpsResultAttributeListSchema = z.array(OpsResultAttributeSchema).min(1)

export type OpsResultAttributeList = z.infer<typeof OpsResultAttributeListSchema>

export const GetOpsSummaryRequestSchema = z.object({
  SyncName: z
    .intersection(
      ResourceDataSyncNameSchema,
      z.any().meta({ description: 'Specify the name of a resource data sync to get.' }),
    )
    .exactOptional(),
  Filters: z
    .intersection(
      OpsFilterListSchema,
      z.any().meta({ description: 'Optional filters used to scope down the returned OpsData. ' }),
    )
    .exactOptional(),
  Aggregators: z
    .intersection(
      OpsAggregatorListSchema,
      z
        .any()
        .meta({
          description:
            'Optional aggregators that return counts of OpsData based on one or more expressions.',
        }),
    )
    .exactOptional(),
  ResultAttributes: z
    .intersection(
      OpsResultAttributeListSchema,
      z.any().meta({ description: 'The OpsData data type to return.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description: 'A token to start the list. Use this token to get the next set of results. ',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
    )
    .exactOptional(),
})

export type GetOpsSummaryRequest = z.infer<typeof GetOpsSummaryRequestSchema>

export const PSParameterValueSchema = z.string()

export type PSParameterValue = z.infer<typeof PSParameterValueSchema>

export const PSParameterSelectorSchema = z.string().min(0).max(128)

export type PSParameterSelector = z.infer<typeof PSParameterSelectorSchema>

export const ParameterSchema = z
  .object({
    Name: z
      .intersection(
        PSParameterNameSchema,
        z.any().meta({ description: 'The name of the parameter.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        ParameterTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of parameter. Valid values include the following: <code>String</code>, <code>StringList</code>, and <code>SecureString</code>.</p> <note> <p>If type is <code>StringList</code>, the system returns a comma-separated string with no spaces between commas in the <code>Value</code> field.</p> </note>',
          }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        PSParameterValueSchema,
        z
          .any()
          .meta({
            description:
              '<p>The parameter value.</p> <note> <p>If type is <code>StringList</code>, the system returns a comma-separated string with no spaces between commas in the <code>Value</code> field.</p> </note>',
          }),
      )
      .exactOptional(),
    Version: z
      .intersection(
        PSParameterVersionSchema,
        z.any().meta({ description: 'The parameter version.' }),
      )
      .exactOptional(),
    Selector: z
      .intersection(
        PSParameterSelectorSchema,
        z
          .any()
          .meta({
            description:
              '<p>Either the version number or the label used to retrieve the parameter value. Specify selectors by using one of the following formats:</p> <p>parameter_name:version</p> <p>parameter_name:label</p>',
          }),
      )
      .exactOptional(),
    SourceResult: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Applies to parameters that reference information in other Amazon Web Services services. <code>SourceResult</code> is the raw result or response from the source.',
          }),
      )
      .exactOptional(),
    LastModifiedDate: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description:
              'Date the parameter was last changed or updated and the parameter version was created.',
          }),
      )
      .exactOptional(),
    ARN: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the parameter.' }),
      )
      .exactOptional(),
    DataType: z
      .intersection(
        ParameterDataTypeSchema,
        z
          .any()
          .meta({
            description:
              'The data type of the parameter, such as <code>text</code> or <code>aws:ec2:image</code>. The default is <code>text</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An Amazon Web Services Systems Manager parameter in Parameter Store.' })

export type Parameter = z.infer<typeof ParameterSchema>

export const GetParameterResultSchema = z.object({
  Parameter: z
    .intersection(ParameterSchema, z.any().meta({ description: 'Information about a parameter.' }))
    .exactOptional(),
})

export type GetParameterResult = z.infer<typeof GetParameterResultSchema>

export const GetParameterRequestSchema = z.object({
  Name: z.intersection(
    PSParameterNameSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the parameter you want to query.</p> <p>To query by parameter label, use <code>"Name": "name:label"</code>. To query by parameter version, use <code>"Name": "name:version"</code>.</p>',
      }),
  ),
  WithDecryption: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Return decrypted values for secure string parameters. This flag is ignored for <code>String</code> and <code>StringList</code> parameter types.',
        }),
    )
    .exactOptional(),
})

export type GetParameterRequest = z.infer<typeof GetParameterRequestSchema>

export const InvalidKeyIdSchema = z.any()

export type InvalidKeyId = z.infer<typeof InvalidKeyIdSchema>

export const ParameterVersionNotFoundSchema = z.any()

export type ParameterVersionNotFound = z.infer<typeof ParameterVersionNotFoundSchema>

export const ParameterLabelSchema = z.string().min(1).max(100)

export type ParameterLabel = z.infer<typeof ParameterLabelSchema>

export const ParameterLabelListSchema = z.array(ParameterLabelSchema).min(1).max(10)

export type ParameterLabelList = z.infer<typeof ParameterLabelListSchema>

export const ParameterHistorySchema = z
  .object({
    Name: z
      .intersection(
        PSParameterNameSchema,
        z.any().meta({ description: 'The name of the parameter.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        ParameterTypeSchema,
        z.any().meta({ description: 'The type of parameter used.' }),
      )
      .exactOptional(),
    KeyId: z
      .intersection(
        ParameterKeyIdSchema,
        z.any().meta({ description: 'The ID of the query key used for this parameter.' }),
      )
      .exactOptional(),
    LastModifiedDate: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'Date the parameter was last changed or updated.' }),
      )
      .exactOptional(),
    LastModifiedUser: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Amazon Resource Name (ARN) of the Amazon Web Services user who last changed the parameter.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        ParameterDescriptionSchema,
        z.any().meta({ description: 'Information about the parameter.' }),
      )
      .exactOptional(),
    Value: z
      .intersection(PSParameterValueSchema, z.any().meta({ description: 'The parameter value.' }))
      .exactOptional(),
    AllowedPattern: z
      .intersection(
        AllowedPatternSchema,
        z
          .any()
          .meta({
            description:
              '<p>Parameter names can include the following letters and symbols.</p> <p>a-zA-Z0-9_.-</p>',
          }),
      )
      .exactOptional(),
    Version: z
      .intersection(
        PSParameterVersionSchema,
        z.any().meta({ description: 'The parameter version.' }),
      )
      .exactOptional(),
    Labels: z
      .intersection(
        ParameterLabelListSchema,
        z.any().meta({ description: 'Labels assigned to the parameter version.' }),
      )
      .exactOptional(),
    Tier: z
      .intersection(ParameterTierSchema, z.any().meta({ description: 'The parameter tier.' }))
      .exactOptional(),
    Policies: z
      .intersection(
        ParameterPolicyListSchema,
        z
          .any()
          .meta({
            description:
              '<p>Information about the policies assigned to a parameter.</p> <p> <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-policies.html">Assigning parameter policies</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    DataType: z
      .intersection(
        ParameterDataTypeSchema,
        z
          .any()
          .meta({
            description:
              'The data type of the parameter, such as <code>text</code> or <code>aws:ec2:image</code>. The default is <code>text</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about parameter usage.' })

export type ParameterHistory = z.infer<typeof ParameterHistorySchema>

export const ParameterHistoryListSchema = z.array(ParameterHistorySchema)

export type ParameterHistoryList = z.infer<typeof ParameterHistoryListSchema>

export const GetParameterHistoryResultSchema = z.object({
  Parameters: z
    .intersection(
      ParameterHistoryListSchema,
      z.any().meta({ description: 'A list of parameters returned by the request.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        }),
    )
    .exactOptional(),
})

export type GetParameterHistoryResult = z.infer<typeof GetParameterHistoryResultSchema>

export const GetParameterHistoryRequestSchema = z.object({
  Name: z.intersection(
    PSParameterNameSchema,
    z
      .any()
      .meta({ description: 'The name of the parameter for which you want to review history.' }),
  ),
  WithDecryption: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Return decrypted values for secure string parameters. This flag is ignored for <code>String</code> and <code>StringList</code> parameter types.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
})

export type GetParameterHistoryRequest = z.infer<typeof GetParameterHistoryRequestSchema>

export const ParameterListSchema = z.array(ParameterSchema)

export type ParameterList = z.infer<typeof ParameterListSchema>

export const GetParametersResultSchema = z.object({
  Parameters: z
    .intersection(
      ParameterListSchema,
      z.any().meta({ description: 'A list of details for a parameter.' }),
    )
    .exactOptional(),
  InvalidParameters: z
    .intersection(
      ParameterNameListSchema,
      z
        .any()
        .meta({
          description:
            "A list of parameters that aren't formatted correctly or don't run during an execution.",
        }),
    )
    .exactOptional(),
})

export type GetParametersResult = z.infer<typeof GetParametersResultSchema>

export const GetParametersRequestSchema = z.object({
  Names: z.intersection(
    ParameterNameListSchema,
    z
      .any()
      .meta({
        description:
          '<p>Names of the parameters for which you want to query information.</p> <p>To query by parameter label, use <code>"Name": "name:label"</code>. To query by parameter version, use <code>"Name": "name:version"</code>.</p>',
      }),
  ),
  WithDecryption: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Return decrypted secure string value. Return decrypted values for secure string parameters. This flag is ignored for <code>String</code> and <code>StringList</code> parameter types.',
        }),
    )
    .exactOptional(),
})

export type GetParametersRequest = z.infer<typeof GetParametersRequestSchema>

export const GetParametersByPathResultSchema = z.object({
  Parameters: z
    .intersection(
      ParameterListSchema,
      z.any().meta({ description: 'A list of parameters found in the specified hierarchy.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. Use this token to get the next set of results.',
        }),
    )
    .exactOptional(),
})

export type GetParametersByPathResult = z.infer<typeof GetParametersByPathResultSchema>

export const GetParametersByPathMaxResultsSchema = z.int().min(1).max(10)

export type GetParametersByPathMaxResults = z.infer<typeof GetParametersByPathMaxResultsSchema>

export const GetParametersByPathRequestSchema = z.object({
  Path: z.intersection(
    PSParameterNameSchema,
    z
      .any()
      .meta({
        description:
          "The hierarchy for the parameter. Hierarchies start with a forward slash (/). The hierarchy is the parameter name except the last part of the parameter. For the API call to succeed, the last part of the parameter name can't be in the path. A parameter name hierarchy can have a maximum of 15 levels. Here is an example of a hierarchy: <code>/Finance/Prod/IAD/WinServ2016/license33 </code> ",
      }),
  ),
  Recursive: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>Retrieve all parameters within a hierarchy.</p> <important> <p>If a user has access to a path, then the user can access all levels of that path. For example, if a user has permission to access path <code>/a</code>, then the user can also access <code>/a/b</code>. Even if a user has explicitly been denied access in IAM for parameter <code>/a/b</code>, they can still call the GetParametersByPath API operation recursively for <code>/a</code> and view <code>/a/b</code>.</p> </important>',
        }),
    )
    .exactOptional(),
  ParameterFilters: z
    .intersection(
      ParameterStringFilterListSchema,
      z
        .any()
        .meta({
          description:
            "<p>Filters to limit the request results.</p> <note> <p>The following <code>Key</code> values are supported for <code>GetParametersByPath</code>: <code>Type</code>, <code>KeyId</code>, and <code>Label</code>.</p> <p>The following <code>Key</code> values aren't supported for <code>GetParametersByPath</code>: <code>tag</code>, <code>DataType</code>, <code>Name</code>, <code>Path</code>, and <code>Tier</code>.</p> </note>",
        }),
    )
    .exactOptional(),
  WithDecryption: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description: 'Retrieve all parameters in a hierarchy with their value decrypted.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      GetParametersByPathMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description: 'A token to start the list. Use this token to get the next set of results. ',
        }),
    )
    .exactOptional(),
})

export type GetParametersByPathRequest = z.infer<typeof GetParametersByPathRequestSchema>

export const PatchGroupListSchema = z.array(PatchGroupSchema)

export type PatchGroupList = z.infer<typeof PatchGroupListSchema>

export const GetPatchBaselineResultSchema = z.object({
  BaselineId: z
    .intersection(
      BaselineIdSchema,
      z.any().meta({ description: 'The ID of the retrieved patch baseline.' }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      BaselineNameSchema,
      z.any().meta({ description: 'The name of the patch baseline.' }),
    )
    .exactOptional(),
  OperatingSystem: z
    .intersection(
      OperatingSystemSchema,
      z
        .any()
        .meta({ description: 'Returns the operating system specified for the patch baseline.' }),
    )
    .exactOptional(),
  GlobalFilters: z
    .intersection(
      PatchFilterGroupSchema,
      z
        .any()
        .meta({
          description: 'A set of global filters used to exclude patches from the baseline.',
        }),
    )
    .exactOptional(),
  ApprovalRules: z
    .intersection(
      PatchRuleGroupSchema,
      z.any().meta({ description: 'A set of rules used to include patches in the baseline.' }),
    )
    .exactOptional(),
  ApprovedPatches: z
    .intersection(
      PatchIdListSchema,
      z.any().meta({ description: 'A list of explicitly approved patches for the baseline.' }),
    )
    .exactOptional(),
  ApprovedPatchesComplianceLevel: z
    .intersection(
      PatchComplianceLevelSchema,
      z
        .any()
        .meta({
          description:
            'Returns the specified compliance severity level for approved patches in the patch baseline.',
        }),
    )
    .exactOptional(),
  ApprovedPatchesEnableNonSecurity: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether the list of approved patches includes non-security updates that should be applied to the managed nodes. The default value is <code>false</code>. Applies to Linux managed nodes only.',
        }),
    )
    .exactOptional(),
  RejectedPatches: z
    .intersection(
      PatchIdListSchema,
      z.any().meta({ description: 'A list of explicitly rejected patches for the baseline.' }),
    )
    .exactOptional(),
  RejectedPatchesAction: z
    .intersection(
      PatchActionSchema,
      z
        .any()
        .meta({
          description:
            'The action specified to take on patches included in the <code>RejectedPatches</code> list. A patch can be allowed only if it is a dependency of another package, or blocked entirely along with packages that include it as a dependency.',
        }),
    )
    .exactOptional(),
  PatchGroups: z
    .intersection(
      PatchGroupListSchema,
      z.any().meta({ description: 'Patch groups included in the patch baseline.' }),
    )
    .exactOptional(),
  CreatedDate: z
    .intersection(
      DateTimeSchema,
      z.any().meta({ description: 'The date the patch baseline was created.' }),
    )
    .exactOptional(),
  ModifiedDate: z
    .intersection(
      DateTimeSchema,
      z.any().meta({ description: 'The date the patch baseline was last modified.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      BaselineDescriptionSchema,
      z.any().meta({ description: 'A description of the patch baseline.' }),
    )
    .exactOptional(),
  Sources: z
    .intersection(
      PatchSourceListSchema,
      z
        .any()
        .meta({
          description:
            'Information about the patches to use to update the managed nodes, including target operating systems and source repositories. Applies to Linux managed nodes only.',
        }),
    )
    .exactOptional(),
})

export type GetPatchBaselineResult = z.infer<typeof GetPatchBaselineResultSchema>

export const GetPatchBaselineRequestSchema = z.object({
  BaselineId: z.intersection(
    BaselineIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ID of the patch baseline to retrieve.</p> <note> <p>To retrieve information about an Amazon Web Services managed patch baseline, specify the full Amazon Resource Name (ARN) of the baseline. For example, for the baseline <code>AWS-AmazonLinuxDefaultPatchBaseline</code>, specify <code>arn:aws:ssm:us-east-2:733109147000:patchbaseline/pb-0e392de35e7c563b7</code> instead of <code>pb-0e392de35e7c563b7</code>.</p> </note>',
      }),
  ),
})

export type GetPatchBaselineRequest = z.infer<typeof GetPatchBaselineRequestSchema>

export const GetPatchBaselineForPatchGroupResultSchema = z.object({
  BaselineId: z
    .intersection(
      BaselineIdSchema,
      z
        .any()
        .meta({
          description: 'The ID of the patch baseline that should be used for the patch group.',
        }),
    )
    .exactOptional(),
  PatchGroup: z
    .intersection(PatchGroupSchema, z.any().meta({ description: 'The name of the patch group.' }))
    .exactOptional(),
  OperatingSystem: z
    .intersection(
      OperatingSystemSchema,
      z
        .any()
        .meta({
          description:
            'The operating system rule specified for patch groups using the patch baseline.',
        }),
    )
    .exactOptional(),
})

export type GetPatchBaselineForPatchGroupResult = z.infer<
  typeof GetPatchBaselineForPatchGroupResultSchema
>

export const GetPatchBaselineForPatchGroupRequestSchema = z.object({
  PatchGroup: z.intersection(
    PatchGroupSchema,
    z
      .any()
      .meta({
        description: 'The name of the patch group whose patch baseline should be retrieved.',
      }),
  ),
  OperatingSystem: z
    .intersection(
      OperatingSystemSchema,
      z
        .any()
        .meta({
          description:
            'Returns the operating system rule specified for patch groups using the patch baseline.',
        }),
    )
    .exactOptional(),
})

export type GetPatchBaselineForPatchGroupRequest = z.infer<
  typeof GetPatchBaselineForPatchGroupRequestSchema
>

export const PolicySchema = z.string().regex(/\S+/)

export type Policy = z.infer<typeof PolicySchema>

export const GetResourcePoliciesResponseEntrySchema = z
  .object({
    PolicyId: z
      .intersection(PolicyIdSchema, z.any().meta({ description: 'A policy ID.' }))
      .exactOptional(),
    PolicyHash: z
      .intersection(
        PolicyHashSchema,
        z
          .any()
          .meta({
            description:
              'ID of the current policy version. The hash helps to prevent a situation where multiple users attempt to overwrite a policy. You must provide this hash when updating or deleting a policy.',
          }),
      )
      .exactOptional(),
    Policy: z
      .intersection(
        PolicySchema,
        z
          .any()
          .meta({
            description:
              'A resource policy helps you to define the IAM entity (for example, an Amazon Web Services account) that can manage your Systems Manager resources. Currently, <code>OpsItemGroup</code> is the only resource that supports Systems Manager resource policies. The resource policy for <code>OpsItemGroup</code> enables Amazon Web Services accounts to view and interact with OpsCenter operational work items (OpsItems).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A resource policy helps you to define the IAM entity (for example, an Amazon Web Services account) that can manage your Systems Manager resources. Currently, <code>OpsItemGroup</code> is the only resource that supports Systems Manager resource policies. The resource policy for <code>OpsItemGroup</code> enables Amazon Web Services accounts to view and interact with OpsCenter operational work items (OpsItems).',
  })

export type GetResourcePoliciesResponseEntry = z.infer<
  typeof GetResourcePoliciesResponseEntrySchema
>

export const GetResourcePoliciesResponseEntriesSchema = z.array(
  GetResourcePoliciesResponseEntrySchema,
)

export type GetResourcePoliciesResponseEntries = z.infer<
  typeof GetResourcePoliciesResponseEntriesSchema
>

export const GetResourcePoliciesResponseSchema = z.object({
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. Use this token to get the next set of results.',
        }),
    )
    .exactOptional(),
  Policies: z
    .intersection(
      GetResourcePoliciesResponseEntriesSchema,
      z.any().meta({ description: 'An array of the <code>Policy</code> object.' }),
    )
    .exactOptional(),
})

export type GetResourcePoliciesResponse = z.infer<typeof GetResourcePoliciesResponseSchema>

export const ResourcePolicyMaxResultsSchema = z.int().min(1).max(50)

export type ResourcePolicyMaxResults = z.infer<typeof ResourcePolicyMaxResultsSchema>

export const GetResourcePoliciesRequestSchema = z.object({
  ResourceArn: z.intersection(
    ResourceArnStringSchema,
    z
      .any()
      .meta({
        description:
          'Amazon Resource Name (ARN) of the resource to which the policies are attached.',
      }),
  ),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'A token to start the list. Use this token to get the next set of results.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      ResourcePolicyMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
    )
    .exactOptional(),
})

export type GetResourcePoliciesRequest = z.infer<typeof GetResourcePoliciesRequestSchema>

export const ServiceSettingIdSchema = z.string().min(1).max(1000)

export type ServiceSettingId = z.infer<typeof ServiceSettingIdSchema>

export const ServiceSettingValueSchema = z.string().min(1).max(4096)

export type ServiceSettingValue = z.infer<typeof ServiceSettingValueSchema>

export const ServiceSettingSchema = z
  .object({
    SettingId: z
      .intersection(
        ServiceSettingIdSchema,
        z.any().meta({ description: 'The ID of the service setting.' }),
      )
      .exactOptional(),
    SettingValue: z
      .intersection(
        ServiceSettingValueSchema,
        z.any().meta({ description: 'The value of the service setting.' }),
      )
      .exactOptional(),
    LastModifiedDate: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The last time the service setting was modified.' }),
      )
      .exactOptional(),
    LastModifiedUser: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the last modified user. This field is populated only if the setting value was overwritten.',
          }),
      )
      .exactOptional(),
    ARN: z
      .intersection(StringSchema, z.any().meta({ description: 'The ARN of the service setting.' }))
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the service setting. The value can be Default, Customized or PendingUpdate.</p> <ul> <li> <p>Default: The current setting uses a default value provisioned by the Amazon Web Services service team.</p> </li> <li> <p>Customized: The current setting use a custom value specified by the customer.</p> </li> <li> <p>PendingUpdate: The current setting uses a default or custom value, but a setting change request is pending approval.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The service setting data structure.</p> <p> <code>ServiceSetting</code> is an account-level setting for an Amazon Web Services service. This setting defines how a user interacts with or uses a service or a feature of a service. For example, if an Amazon Web Services service charges money to the account based on feature or service usage, then the Amazon Web Services service team might create a default setting of "false". This means the user can\'t use this feature unless they change the setting to "true" and intentionally opt in for a paid feature.</p> <p>Services map a <code>SettingId</code> object to a setting value. Amazon Web Services services teams define the default value for a <code>SettingId</code>. You can\'t create a new <code>SettingId</code>, but you can overwrite the default value if you have the <code>ssm:UpdateServiceSetting</code> permission for the setting. Use the <a>UpdateServiceSetting</a> API operation to change the default setting. Or, use the <a>ResetServiceSetting</a> to change the value back to the original value defined by the Amazon Web Services service team.</p>',
  })

export type ServiceSetting = z.infer<typeof ServiceSettingSchema>

export const GetServiceSettingResultSchema = z
  .object({
    ServiceSetting: z
      .intersection(
        ServiceSettingSchema,
        z.any().meta({ description: 'The query result of the current service setting.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The query result body of the GetServiceSetting API operation.' })

export type GetServiceSettingResult = z.infer<typeof GetServiceSettingResultSchema>

export const GetServiceSettingRequestSchema = z
  .object({
    SettingId: z.intersection(
      ServiceSettingIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>The ID of the service setting to get. The setting ID can be one of the following.</p> <ul> <li> <p> <code>/ssm/managed-instance/default-ec2-instance-management-role</code> </p> </li> <li> <p> <code>/ssm/automation/customer-script-log-destination</code> </p> </li> <li> <p> <code>/ssm/automation/customer-script-log-group-name</code> </p> </li> <li> <p> <code>/ssm/documents/console/public-sharing-permission</code> </p> </li> <li> <p> <code>/ssm/managed-instance/activation-tier</code> </p> </li> <li> <p> <code>/ssm/opsinsights/opscenter</code> </p> </li> <li> <p> <code>/ssm/parameter-store/default-parameter-tier</code> </p> </li> <li> <p> <code>/ssm/parameter-store/high-throughput-enabled</code> </p> </li> </ul>',
        }),
    ),
  })
  .meta({ description: 'The request body of the GetServiceSetting API operation.' })

export type GetServiceSettingRequest = z.infer<typeof GetServiceSettingRequestSchema>

export const ServiceSettingNotFoundSchema = z.any()

export type ServiceSettingNotFound = z.infer<typeof ServiceSettingNotFoundSchema>

export const LabelParameterVersionResultSchema = z.object({
  InvalidLabels: z
    .intersection(
      ParameterLabelListSchema,
      z
        .any()
        .meta({
          description:
            'The label doesn\'t meet the requirements. For information about parameter label requirements, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-labels.html">Labeling parameters</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
        }),
    )
    .exactOptional(),
  ParameterVersion: z
    .intersection(
      PSParameterVersionSchema,
      z.any().meta({ description: 'The version of the parameter that has been labeled.' }),
    )
    .exactOptional(),
})

export type LabelParameterVersionResult = z.infer<typeof LabelParameterVersionResultSchema>

export const LabelParameterVersionRequestSchema = z.object({
  Name: z.intersection(
    PSParameterNameSchema,
    z
      .any()
      .meta({ description: 'The parameter name on which you want to attach one or more labels.' }),
  ),
  ParameterVersion: z
    .intersection(
      PSParameterVersionSchema,
      z
        .any()
        .meta({
          description:
            'The specific version of the parameter on which you want to attach one or more labels. If no version is specified, the system attaches the label to the latest version.',
        }),
    )
    .exactOptional(),
  Labels: z.intersection(
    ParameterLabelListSchema,
    z
      .any()
      .meta({ description: 'One or more labels to attach to the specified parameter version.' }),
  ),
})

export type LabelParameterVersionRequest = z.infer<typeof LabelParameterVersionRequestSchema>

export const ParameterVersionLabelLimitExceededSchema = z.any()

export type ParameterVersionLabelLimitExceeded = z.infer<
  typeof ParameterVersionLabelLimitExceededSchema
>

export const AssociationVersionInfoSchema = z
  .object({
    AssociationId: z
      .intersection(
        AssociationIdSchema,
        z
          .any()
          .meta({ description: 'The ID created by the system when the association was created.' }),
      )
      .exactOptional(),
    AssociationVersion: z
      .intersection(
        AssociationVersionSchema,
        z.any().meta({ description: 'The association version.' }),
      )
      .exactOptional(),
    CreatedDate: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date the association version was created.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        DocumentARNSchema,
        z.any().meta({ description: 'The name specified when the association was created.' }),
      )
      .exactOptional(),
    DocumentVersion: z
      .intersection(
        DocumentVersionSchema,
        z
          .any()
          .meta({
            description:
              'The version of an Amazon Web Services Systems Manager document (SSM document) used when the association version was created.',
          }),
      )
      .exactOptional(),
    Parameters: z
      .intersection(
        ParametersSchema,
        z
          .any()
          .meta({ description: 'Parameters specified when the association version was created.' }),
      )
      .exactOptional(),
    Targets: z
      .intersection(
        TargetsSchema,
        z
          .any()
          .meta({
            description:
              'The targets specified for the association when the association version was created. ',
          }),
      )
      .exactOptional(),
    ScheduleExpression: z
      .intersection(
        ScheduleExpressionSchema,
        z
          .any()
          .meta({
            description:
              'The cron or rate schedule specified for the association when the association version was created.',
          }),
      )
      .exactOptional(),
    OutputLocation: z
      .intersection(
        InstanceAssociationOutputLocationSchema,
        z
          .any()
          .meta({
            description:
              'The location in Amazon S3 specified for the association when the association version was created.',
          }),
      )
      .exactOptional(),
    AssociationName: z
      .intersection(
        AssociationNameSchema,
        z
          .any()
          .meta({
            description:
              'The name specified for the association version when the association version was created.',
          }),
      )
      .exactOptional(),
    MaxErrors: z
      .intersection(
        MaxErrorsSchema,
        z
          .any()
          .meta({
            description:
              "<p>The number of errors that are allowed before the system stops sending requests to run the association on additional targets. You can specify either an absolute number of errors, for example 10, or a percentage of the target set, for example 10%. If you specify 3, for example, the system stops sending requests when the fourth error is received. If you specify 0, then the system stops sending requests after the first error is returned. If you run an association on 50 managed nodes and set <code>MaxError</code> to 10%, then the system stops sending the request when the sixth error is received.</p> <p>Executions that are already running an association when <code>MaxErrors</code> is reached are allowed to complete, but some of these executions may fail as well. If you need to ensure that there won't be more than max-errors failed executions, set <code>MaxConcurrency</code> to 1 so that executions proceed one at a time.</p>",
          }),
      )
      .exactOptional(),
    MaxConcurrency: z
      .intersection(
        MaxConcurrencySchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum number of targets allowed to run the association at the same time. You can specify a number, for example 10, or a percentage of the target set, for example 10%. The default value is 100%, which means all targets run the association at the same time.</p> <p>If a new managed node starts and attempts to run an association while Systems Manager is running <code>MaxConcurrency</code> associations, the association is allowed to run. During the next association interval, the new managed node will process its association within the limit specified for <code>MaxConcurrency</code>.</p>',
          }),
      )
      .exactOptional(),
    ComplianceSeverity: z
      .intersection(
        AssociationComplianceSeveritySchema,
        z.any().meta({ description: 'The severity level that is assigned to the association.' }),
      )
      .exactOptional(),
    SyncCompliance: z
      .intersection(
        AssociationSyncComplianceSchema,
        z
          .any()
          .meta({
            description:
              "<p>The mode for generating association compliance. You can specify <code>AUTO</code> or <code>MANUAL</code>. In <code>AUTO</code> mode, the system uses the status of the association execution to determine the compliance status. If the association execution runs successfully, then the association is <code>COMPLIANT</code>. If the association execution doesn't run successfully, the association is <code>NON-COMPLIANT</code>.</p> <p>In <code>MANUAL</code> mode, you must specify the <code>AssociationId</code> as a parameter for the <a>PutComplianceItems</a> API operation. In this case, compliance data isn't managed by State Manager, a capability of Amazon Web Services Systems Manager. It is managed by your direct call to the <a>PutComplianceItems</a> API operation.</p> <p>By default, all associations use <code>AUTO</code> mode.</p>",
          }),
      )
      .exactOptional(),
    ApplyOnlyAtCronInterval: z
      .intersection(
        ApplyOnlyAtCronIntervalSchema,
        z
          .any()
          .meta({
            description:
              "By default, when you create a new associations, the system runs it immediately after it is created and then according to the schedule you specified. Specify this option if you don't want an association to run immediately after you create it. This parameter isn't supported for rate expressions.",
          }),
      )
      .exactOptional(),
    CalendarNames: z
      .intersection(
        CalendarNameOrARNListSchema,
        z
          .any()
          .meta({
            description:
              'The names or Amazon Resource Names (ARNs) of the Change Calendar type documents your associations are gated under. The associations for this version only run when that Change Calendar is open. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-change-calendar">Amazon Web Services Systems Manager Change Calendar</a>.',
          }),
      )
      .exactOptional(),
    TargetLocations: z
      .intersection(
        TargetLocationsSchema,
        z
          .any()
          .meta({
            description:
              'The combination of Amazon Web Services Regions and Amazon Web Services accounts where you wanted to run the association when this association version was created.',
          }),
      )
      .exactOptional(),
    ScheduleOffset: z
      .intersection(
        ScheduleOffsetSchema,
        z
          .any()
          .meta({
            description: 'Number of days to wait after the scheduled day to run an association.',
          }),
      )
      .exactOptional(),
    TargetMaps: z
      .intersection(
        TargetMapsSchema,
        z
          .any()
          .meta({
            description:
              "A key-value mapping of document parameters to target resources. Both Targets and TargetMaps can't be specified together.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the association version.' })

export type AssociationVersionInfo = z.infer<typeof AssociationVersionInfoSchema>

export const AssociationVersionListSchema = z.array(AssociationVersionInfoSchema).min(1)

export type AssociationVersionList = z.infer<typeof AssociationVersionListSchema>

export const ListAssociationVersionsResultSchema = z.object({
  AssociationVersions: z
    .intersection(
      AssociationVersionListSchema,
      z
        .any()
        .meta({
          description:
            'Information about all versions of the association for the specified association ID.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. Use this token to get the next set of results.',
        }),
    )
    .exactOptional(),
})

export type ListAssociationVersionsResult = z.infer<typeof ListAssociationVersionsResultSchema>

export const ListAssociationVersionsRequestSchema = z.object({
  AssociationId: z.intersection(
    AssociationIdSchema,
    z.any().meta({ description: 'The association ID for which you want to view all versions.' }),
  ),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description: 'A token to start the list. Use this token to get the next set of results. ',
        }),
    )
    .exactOptional(),
})

export type ListAssociationVersionsRequest = z.infer<typeof ListAssociationVersionsRequestSchema>

export const AssociationSchema = z
  .object({
    Name: z
      .intersection(
        DocumentARNSchema,
        z.any().meta({ description: 'The name of the SSM document.' }),
      )
      .exactOptional(),
    InstanceId: z
      .intersection(InstanceIdSchema, z.any().meta({ description: 'The managed node ID.' }))
      .exactOptional(),
    AssociationId: z
      .intersection(
        AssociationIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID created by the system when you create an association. An association is a binding between a document and a set of targets with a schedule.',
          }),
      )
      .exactOptional(),
    AssociationVersion: z
      .intersection(
        AssociationVersionSchema,
        z.any().meta({ description: 'The association version.' }),
      )
      .exactOptional(),
    DocumentVersion: z
      .intersection(
        DocumentVersionSchema,
        z
          .any()
          .meta({
            description:
              "<p>The version of the document used in the association. If you change a document version for a State Manager association, Systems Manager immediately runs the association unless you previously specifed the <code>apply-only-at-cron-interval</code> parameter.</p> <important> <p>State Manager doesn't support running associations that use a new version of a document if that document is shared from another account. State Manager always runs the <code>default</code> version of a document if shared from another account, even though the Systems Manager console shows that a new version was processed. If you want to run an association using a new version of a document shared form another account, you must set the document version to <code>default</code>.</p> </important>",
          }),
      )
      .exactOptional(),
    Targets: z
      .intersection(
        TargetsSchema,
        z
          .any()
          .meta({
            description:
              'The managed nodes targeted by the request to create an association. You can target all managed nodes in an Amazon Web Services account by specifying the <code>InstanceIds</code> key with a value of <code>*</code>.',
          }),
      )
      .exactOptional(),
    LastExecutionDate: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date on which the association was last run.' }),
      )
      .exactOptional(),
    Overview: z
      .intersection(
        AssociationOverviewSchema,
        z.any().meta({ description: 'Information about the association.' }),
      )
      .exactOptional(),
    ScheduleExpression: z
      .intersection(
        ScheduleExpressionSchema,
        z
          .any()
          .meta({
            description:
              'A cron expression that specifies a schedule when the association runs. The schedule runs in Coordinated Universal Time (UTC).',
          }),
      )
      .exactOptional(),
    AssociationName: z
      .intersection(AssociationNameSchema, z.any().meta({ description: 'The association name.' }))
      .exactOptional(),
    ScheduleOffset: z
      .intersection(
        ScheduleOffsetSchema,
        z
          .any()
          .meta({
            description: 'Number of days to wait after the scheduled day to run an association.',
          }),
      )
      .exactOptional(),
    TargetMaps: z
      .intersection(
        TargetMapsSchema,
        z
          .any()
          .meta({
            description:
              "A key-value mapping of document parameters to target resources. Both Targets and TargetMaps can't be specified together.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes an association of a Amazon Web Services Systems Manager document (SSM document) and a managed node.',
  })

export type Association = z.infer<typeof AssociationSchema>

export const AssociationListSchema = z.array(AssociationSchema)

export type AssociationList = z.infer<typeof AssociationListSchema>

export const ListAssociationsResultSchema = z.object({
  Associations: z
    .intersection(AssociationListSchema, z.any().meta({ description: 'The associations.' }))
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        }),
    )
    .exactOptional(),
})

export type ListAssociationsResult = z.infer<typeof ListAssociationsResultSchema>

export const AssociationFilterKeySchema = z.enum([
  'InstanceId',
  'Name',
  'AssociationId',
  'AssociationStatusName',
  'LastExecutedBefore',
  'LastExecutedAfter',
  'AssociationName',
  'ResourceGroupName',
])

export type AssociationFilterKey = z.infer<typeof AssociationFilterKeySchema>

export const AssociationFilterValueSchema = z.string().min(1)

export type AssociationFilterValue = z.infer<typeof AssociationFilterValueSchema>

export const AssociationFilterSchema = z
  .object({
    key: z.intersection(
      AssociationFilterKeySchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the filter.</p> <note> <p> <code>InstanceId</code> has been deprecated.</p> </note>',
        }),
    ),
    value: z.intersection(
      AssociationFilterValueSchema,
      z.any().meta({ description: 'The filter value.' }),
    ),
  })
  .meta({ description: 'Describes a filter.' })

export type AssociationFilter = z.infer<typeof AssociationFilterSchema>

export const AssociationFilterListSchema = z.array(AssociationFilterSchema).min(1)

export type AssociationFilterList = z.infer<typeof AssociationFilterListSchema>

export const ListAssociationsRequestSchema = z.object({
  AssociationFilterList: z
    .intersection(
      AssociationFilterListSchema,
      z
        .any()
        .meta({
          description:
            "<p>One or more filters. Use a filter to return a more specific list of results.</p> <note> <p>Filtering associations using the <code>InstanceID</code> attribute only returns legacy associations created using the <code>InstanceID</code> attribute. Associations targeting the managed node that are part of the Target Attributes <code>ResourceGroup</code> or <code>Tags</code> aren't returned.</p> </note>",
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
})

export type ListAssociationsRequest = z.infer<typeof ListAssociationsRequestSchema>

export const InstanceTagNameSchema = z.string().max(255)

export type InstanceTagName = z.infer<typeof InstanceTagNameSchema>

export const InvocationTraceOutputSchema = z.string().max(2500)

export type InvocationTraceOutput = z.infer<typeof InvocationTraceOutputSchema>

export const CommandPluginStatusSchema = z.enum([
  'Pending',
  'InProgress',
  'Success',
  'TimedOut',
  'Cancelled',
  'Failed',
])

export type CommandPluginStatus = z.infer<typeof CommandPluginStatusSchema>

export const CommandPluginOutputSchema = z.string().max(2500)

export type CommandPluginOutput = z.infer<typeof CommandPluginOutputSchema>

export const CommandPluginSchema = z
  .object({
    Name: z
      .intersection(
        CommandPluginNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the plugin. Must be one of the following: <code>aws:updateAgent</code>, <code>aws:domainjoin</code>, <code>aws:applications</code>, <code>aws:runPowerShellScript</code>, <code>aws:psmodule</code>, <code>aws:cloudWatch</code>, <code>aws:runShellScript</code>, or <code>aws:updateSSMAgent</code>. ',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        CommandPluginStatusSchema,
        z
          .any()
          .meta({
            description: 'The status of this plugin. You can run a document with multiple plugins.',
          }),
      )
      .exactOptional(),
    StatusDetails: z
      .intersection(
        StatusDetailsSchema,
        z
          .any()
          .meta({
            description:
              "<p>A detailed status of the plugin execution. <code>StatusDetails</code> includes more information than Status because it includes states resulting from error and concurrency control parameters. StatusDetails can show different results than Status. For more information about these statuses, see <a href=\"https://docs.aws.amazon.com/systems-manager/latest/userguide/monitor-commands.html\">Understanding command statuses</a> in the <i>Amazon Web Services Systems Manager User Guide</i>. StatusDetails can be one of the following values:</p> <ul> <li> <p>Pending: The command hasn't been sent to the managed node.</p> </li> <li> <p>In Progress: The command has been sent to the managed node but hasn't reached a terminal state.</p> </li> <li> <p>Success: The execution of the command or plugin was successfully completed. This is a terminal state.</p> </li> <li> <p>Delivery Timed Out: The command wasn't delivered to the managed node before the delivery timeout expired. Delivery timeouts don't count against the parent command's <code>MaxErrors</code> limit, but they do contribute to whether the parent command status is Success or Incomplete. This is a terminal state.</p> </li> <li> <p>Execution Timed Out: Command execution started on the managed node, but the execution wasn't complete before the execution timeout expired. Execution timeouts count against the <code>MaxErrors</code> limit of the parent command. This is a terminal state.</p> </li> <li> <p>Failed: The command wasn't successful on the managed node. For a plugin, this indicates that the result code wasn't zero. For a command invocation, this indicates that the result code for one or more plugins wasn't zero. Invocation failures count against the MaxErrors limit of the parent command. This is a terminal state.</p> </li> <li> <p>Cancelled: The command was terminated before it was completed. This is a terminal state.</p> </li> <li> <p>Undeliverable: The command can't be delivered to the managed node. The managed node might not exist, or it might not be responding. Undeliverable invocations don't count against the parent command's MaxErrors limit, and they don't contribute to whether the parent command status is Success or Incomplete. This is a terminal state.</p> </li> <li> <p>Terminated: The parent command exceeded its MaxErrors limit and subsequent command invocations were canceled by the system. This is a terminal state.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    ResponseCode: z
      .intersection(
        ResponseCodeSchema,
        z
          .any()
          .meta({ description: 'A numeric response code generated after running the plugin. ' }),
      )
      .exactOptional(),
    ResponseStartDateTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The time the plugin started running. ' }),
      )
      .exactOptional(),
    ResponseFinishDateTime: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description:
              'The time the plugin stopped running. Could stop prematurely if, for example, a cancel command was sent. ',
          }),
      )
      .exactOptional(),
    Output: z
      .intersection(
        CommandPluginOutputSchema,
        z.any().meta({ description: 'Output of the plugin execution.' }),
      )
      .exactOptional(),
    StandardOutputUrl: z
      .intersection(
        UrlSchema,
        z
          .any()
          .meta({
            description:
              "The URL for the complete text written by the plugin to stdout in Amazon S3. If the S3 bucket for the command wasn't specified, then this string is empty.",
          }),
      )
      .exactOptional(),
    StandardErrorUrl: z
      .intersection(
        UrlSchema,
        z
          .any()
          .meta({
            description:
              "The URL for the complete text written by the plugin to stderr. If execution isn't yet complete, then this string is empty.",
          }),
      )
      .exactOptional(),
    OutputS3Region: z
      .intersection(
        S3RegionSchema,
        z
          .any()
          .meta({
            description:
              '(Deprecated) You can no longer specify this parameter. The system ignores it. Instead, Amazon Web Services Systems Manager automatically determines the S3 bucket region.',
          }),
      )
      .exactOptional(),
    OutputS3BucketName: z
      .intersection(
        S3BucketNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The S3 bucket where the responses to the command executions should be stored. This was requested when issuing the command. For example, in the following response:</p> <p> <code>doc-example-bucket/ab19cb99-a030-46dd-9dfc-8eSAMPLEPre-Fix/i-02573cafcfEXAMPLE/awsrunShellScript</code> </p> <p> <code>doc-example-bucket</code> is the name of the S3 bucket;</p> <p> <code>ab19cb99-a030-46dd-9dfc-8eSAMPLEPre-Fix</code> is the name of the S3 prefix;</p> <p> <code>i-02573cafcfEXAMPLE</code> is the managed node ID;</p> <p> <code>awsrunShellScript</code> is the name of the plugin.</p>',
          }),
      )
      .exactOptional(),
    OutputS3KeyPrefix: z
      .intersection(
        S3KeyPrefixSchema,
        z
          .any()
          .meta({
            description:
              '<p>The S3 directory path inside the bucket where the responses to the command executions should be stored. This was requested when issuing the command. For example, in the following response:</p> <p> <code>doc-example-bucket/ab19cb99-a030-46dd-9dfc-8eSAMPLEPre-Fix/i-02573cafcfEXAMPLE/awsrunShellScript</code> </p> <p> <code>doc-example-bucket</code> is the name of the S3 bucket;</p> <p> <code>ab19cb99-a030-46dd-9dfc-8eSAMPLEPre-Fix</code> is the name of the S3 prefix;</p> <p> <code>i-02573cafcfEXAMPLE</code> is the managed node ID;</p> <p> <code>awsrunShellScript</code> is the name of the plugin.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes plugin details.' })

export type CommandPlugin = z.infer<typeof CommandPluginSchema>

export const CommandPluginListSchema = z.array(CommandPluginSchema)

export type CommandPluginList = z.infer<typeof CommandPluginListSchema>

export const CommandInvocationSchema = z
  .object({
    CommandId: z
      .intersection(
        CommandIdSchema,
        z.any().meta({ description: 'The command against which this invocation was requested.' }),
      )
      .exactOptional(),
    InstanceId: z
      .intersection(
        InstanceIdSchema,
        z
          .any()
          .meta({ description: 'The managed node ID in which this invocation was requested.' }),
      )
      .exactOptional(),
    InstanceName: z
      .intersection(
        InstanceTagNameSchema,
        z.any().meta({ description: 'The fully qualified host name of the managed node.' }),
      )
      .exactOptional(),
    Comment: z
      .intersection(
        CommentSchema,
        z
          .any()
          .meta({
            description:
              'User-specified information about the command, such as a brief description of what the command should do.',
          }),
      )
      .exactOptional(),
    DocumentName: z
      .intersection(
        DocumentNameSchema,
        z.any().meta({ description: 'The document name that was requested for execution.' }),
      )
      .exactOptional(),
    DocumentVersion: z
      .intersection(
        DocumentVersionSchema,
        z.any().meta({ description: 'The Systems Manager document (SSM document) version.' }),
      )
      .exactOptional(),
    RequestedDateTime: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({ description: 'The time and date the request was sent to this managed node.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        CommandInvocationStatusSchema,
        z
          .any()
          .meta({ description: 'Whether or not the invocation succeeded, failed, or is pending.' }),
      )
      .exactOptional(),
    StatusDetails: z
      .intersection(
        StatusDetailsSchema,
        z
          .any()
          .meta({
            description:
              "<p>A detailed status of the command execution for each invocation (each managed node targeted by the command). StatusDetails includes more information than Status because it includes states resulting from error and concurrency control parameters. StatusDetails can show different results than Status. For more information about these statuses, see <a href=\"https://docs.aws.amazon.com/systems-manager/latest/userguide/monitor-commands.html\">Understanding command statuses</a> in the <i>Amazon Web Services Systems Manager User Guide</i>. StatusDetails can be one of the following values:</p> <ul> <li> <p>Pending: The command hasn't been sent to the managed node.</p> </li> <li> <p>In Progress: The command has been sent to the managed node but hasn't reached a terminal state.</p> </li> <li> <p>Success: The execution of the command or plugin was successfully completed. This is a terminal state.</p> </li> <li> <p>Delivery Timed Out: The command wasn't delivered to the managed node before the delivery timeout expired. Delivery timeouts don't count against the parent command's <code>MaxErrors</code> limit, but they do contribute to whether the parent command status is Success or Incomplete. This is a terminal state.</p> </li> <li> <p>Execution Timed Out: Command execution started on the managed node, but the execution wasn't complete before the execution timeout expired. Execution timeouts count against the <code>MaxErrors</code> limit of the parent command. This is a terminal state.</p> </li> <li> <p>Failed: The command wasn't successful on the managed node. For a plugin, this indicates that the result code wasn't zero. For a command invocation, this indicates that the result code for one or more plugins wasn't zero. Invocation failures count against the <code>MaxErrors</code> limit of the parent command. This is a terminal state.</p> </li> <li> <p>Cancelled: The command was terminated before it was completed. This is a terminal state.</p> </li> <li> <p>Undeliverable: The command can't be delivered to the managed node. The managed node might not exist or might not be responding. Undeliverable invocations don't count against the parent command's MaxErrors limit and don't contribute to whether the parent command status is Success or Incomplete. This is a terminal state.</p> </li> <li> <p>Terminated: The parent command exceeded its MaxErrors limit and subsequent command invocations were canceled by the system. This is a terminal state.</p> </li> <li> <p>Delayed: The system attempted to send the command to the managed node but wasn't successful. The system retries again.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    TraceOutput: z
      .intersection(
        InvocationTraceOutputSchema,
        z.any().meta({ description: ' Gets the trace output sent by the agent. ' }),
      )
      .exactOptional(),
    StandardOutputUrl: z
      .intersection(
        UrlSchema,
        z
          .any()
          .meta({
            description:
              "The URL to the plugin's StdOut file in Amazon Simple Storage Service (Amazon S3), if the S3 bucket was defined for the parent command. For an invocation, <code>StandardOutputUrl</code> is populated if there is just one plugin defined for the command, and the S3 bucket was defined for the command.",
          }),
      )
      .exactOptional(),
    StandardErrorUrl: z
      .intersection(
        UrlSchema,
        z
          .any()
          .meta({
            description:
              "The URL to the plugin's StdErr file in Amazon Simple Storage Service (Amazon S3), if the S3 bucket was defined for the parent command. For an invocation, <code>StandardErrorUrl</code> is populated if there is just one plugin defined for the command, and the S3 bucket was defined for the command.",
          }),
      )
      .exactOptional(),
    CommandPlugins: z
      .intersection(
        CommandPluginListSchema,
        z.any().meta({ description: 'Plugins processed by the command.' }),
      )
      .exactOptional(),
    ServiceRole: z
      .intersection(
        ServiceRoleSchema,
        z
          .any()
          .meta({
            description:
              'The Identity and Access Management (IAM) service role that Run Command, a capability of Amazon Web Services Systems Manager, uses to act on your behalf when sending notifications about command status changes on a per managed node basis.',
          }),
      )
      .exactOptional(),
    NotificationConfig: z
      .intersection(
        NotificationConfigSchema,
        z
          .any()
          .meta({
            description:
              'Configurations for sending notifications about command status changes on a per managed node basis.',
          }),
      )
      .exactOptional(),
    CloudWatchOutputConfig: z
      .intersection(
        CloudWatchOutputConfigSchema,
        z
          .any()
          .meta({
            description:
              'Amazon CloudWatch Logs information where you want Amazon Web Services Systems Manager to send the command output.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An invocation is a copy of a command sent to a specific managed node. A command can apply to one or more managed nodes. A command invocation applies to one managed node. For example, if a user runs <code>SendCommand</code> against three managed nodes, then a command invocation is created for each requested managed node ID. A command invocation returns status and detail information about a command you ran. ',
  })

export type CommandInvocation = z.infer<typeof CommandInvocationSchema>

export const CommandInvocationListSchema = z.array(CommandInvocationSchema)

export type CommandInvocationList = z.infer<typeof CommandInvocationListSchema>

export const ListCommandInvocationsResultSchema = z.object({
  CommandInvocations: z
    .intersection(
      CommandInvocationListSchema,
      z.any().meta({ description: '(Optional) A list of all invocations. ' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            '(Optional) The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
})

export type ListCommandInvocationsResult = z.infer<typeof ListCommandInvocationsResultSchema>

export const CommandMaxResultsSchema = z.int().min(1).max(50)

export type CommandMaxResults = z.infer<typeof CommandMaxResultsSchema>

export const CommandFilterKeySchema = z.enum([
  'InvokedAfter',
  'InvokedBefore',
  'Status',
  'ExecutionStage',
  'DocumentName',
])

export type CommandFilterKey = z.infer<typeof CommandFilterKeySchema>

export const CommandFilterValueSchema = z.string().min(1).max(128)

export type CommandFilterValue = z.infer<typeof CommandFilterValueSchema>

export const CommandFilterSchema = z
  .object({
    key: z.intersection(
      CommandFilterKeySchema,
      z
        .any()
        .meta({
          description:
            "<p>The name of the filter.</p> <note> <p>The <code>ExecutionStage</code> filter can't be used with the <code>ListCommandInvocations</code> operation, only with <code>ListCommands</code>.</p> </note>",
        }),
    ),
    value: z.intersection(
      CommandFilterValueSchema,
      z
        .any()
        .meta({
          description:
            '<p>The filter value. Valid values for each filter key are as follows:</p> <ul> <li> <p> <b>InvokedAfter</b>: Specify a timestamp to limit your results. For example, specify <code>2021-07-07T00:00:00Z</code> to see a list of command executions occurring July 7, 2021, and later.</p> </li> <li> <p> <b>InvokedBefore</b>: Specify a timestamp to limit your results. For example, specify <code>2021-07-07T00:00:00Z</code> to see a list of command executions from before July 7, 2021.</p> </li> <li> <p> <b>Status</b>: Specify a valid command status to see a list of all command executions with that status. The status choices depend on the API you call.</p> <p>The status values you can specify for <code>ListCommands</code> are:</p> <ul> <li> <p> <code>Pending</code> </p> </li> <li> <p> <code>InProgress</code> </p> </li> <li> <p> <code>Success</code> </p> </li> <li> <p> <code>Cancelled</code> </p> </li> <li> <p> <code>Failed</code> </p> </li> <li> <p> <code>TimedOut</code> (this includes both Delivery and Execution time outs) </p> </li> <li> <p> <code>AccessDenied</code> </p> </li> <li> <p> <code>DeliveryTimedOut</code> </p> </li> <li> <p> <code>ExecutionTimedOut</code> </p> </li> <li> <p> <code>Incomplete</code> </p> </li> <li> <p> <code>NoInstancesInTag</code> </p> </li> <li> <p> <code>LimitExceeded</code> </p> </li> </ul> <p>The status values you can specify for <code>ListCommandInvocations</code> are:</p> <ul> <li> <p> <code>Pending</code> </p> </li> <li> <p> <code>InProgress</code> </p> </li> <li> <p> <code>Delayed</code> </p> </li> <li> <p> <code>Success</code> </p> </li> <li> <p> <code>Cancelled</code> </p> </li> <li> <p> <code>Failed</code> </p> </li> <li> <p> <code>TimedOut</code> (this includes both Delivery and Execution time outs) </p> </li> <li> <p> <code>AccessDenied</code> </p> </li> <li> <p> <code>DeliveryTimedOut</code> </p> </li> <li> <p> <code>ExecutionTimedOut</code> </p> </li> <li> <p> <code>Undeliverable</code> </p> </li> <li> <p> <code>InvalidPlatform</code> </p> </li> <li> <p> <code>Terminated</code> </p> </li> </ul> </li> <li> <p> <b>DocumentName</b>: Specify name of the Amazon Web Services Systems Manager document (SSM document) for which you want to see command execution results. For example, specify <code>AWS-RunPatchBaseline</code> to see command executions that used this SSM document to perform security patching operations on managed nodes. </p> </li> <li> <p> <b>ExecutionStage</b>: Specify one of the following values (<code>ListCommands</code> operations only):</p> <ul> <li> <p> <code>Executing</code>: Returns a list of command executions that are currently still running.</p> </li> <li> <p> <code>Complete</code>: Returns a list of command executions that have already completed. </p> </li> </ul> </li> </ul>',
        }),
    ),
  })
  .meta({
    description:
      "<p>Describes a command filter.</p> <note> <p>A managed node ID can't be specified when a command status is <code>Pending</code> because the command hasn't run on the node yet.</p> </note>",
  })

export type CommandFilter = z.infer<typeof CommandFilterSchema>

export const CommandFilterListSchema = z.array(CommandFilterSchema).min(1).max(5)

export type CommandFilterList = z.infer<typeof CommandFilterListSchema>

export const ListCommandInvocationsRequestSchema = z.object({
  CommandId: z
    .intersection(
      CommandIdSchema,
      z.any().meta({ description: '(Optional) The invocations for a specific command ID.' }),
    )
    .exactOptional(),
  InstanceId: z
    .intersection(
      InstanceIdSchema,
      z
        .any()
        .meta({
          description: '(Optional) The command execution details for a specific managed node ID.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      CommandMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            '(Optional) The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            '(Optional) The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
  Filters: z
    .intersection(
      CommandFilterListSchema,
      z
        .any()
        .meta({
          description:
            '(Optional) One or more filters. Use a filter to return a more specific list of results.',
        }),
    )
    .exactOptional(),
  Details: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            '(Optional) If set this returns the response of the command executions and any command output. The default value is <code>false</code>. ',
        }),
    )
    .exactOptional(),
})

export type ListCommandInvocationsRequest = z.infer<typeof ListCommandInvocationsRequestSchema>

export const CommandStatusSchema = z.enum([
  'Pending',
  'InProgress',
  'Success',
  'Cancelled',
  'Failed',
  'TimedOut',
  'Cancelling',
])

export type CommandStatus = z.infer<typeof CommandStatusSchema>

export const TargetCountSchema = z.int()

export type TargetCount = z.infer<typeof TargetCountSchema>

export const CompletedCountSchema = z.int()

export type CompletedCount = z.infer<typeof CompletedCountSchema>

export const ErrorCountSchema = z.int()

export type ErrorCount = z.infer<typeof ErrorCountSchema>

export const DeliveryTimedOutCountSchema = z.int()

export type DeliveryTimedOutCount = z.infer<typeof DeliveryTimedOutCountSchema>

export const CommandSchema = z
  .object({
    CommandId: z
      .intersection(
        CommandIdSchema,
        z.any().meta({ description: 'A unique identifier for this command.' }),
      )
      .exactOptional(),
    DocumentName: z
      .intersection(
        DocumentNameSchema,
        z.any().meta({ description: 'The name of the document requested for execution.' }),
      )
      .exactOptional(),
    DocumentVersion: z
      .intersection(
        DocumentVersionSchema,
        z.any().meta({ description: 'The Systems Manager document (SSM document) version.' }),
      )
      .exactOptional(),
    Comment: z
      .intersection(
        CommentSchema,
        z
          .any()
          .meta({
            description:
              'User-specified information about the command, such as a brief description of what the command should do.',
          }),
      )
      .exactOptional(),
    ExpiresAfter: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description:
              'If a command expires, it changes status to <code>DeliveryTimedOut</code> for all invocations that have the status <code>InProgress</code>, <code>Pending</code>, or <code>Delayed</code>. <code>ExpiresAfter</code> is calculated based on the total timeout for the overall command. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/monitor-commands.html?icmpid=docs_ec2_console#monitor-about-status-timeouts">Understanding command timeout values</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
          }),
      )
      .exactOptional(),
    Parameters: z
      .intersection(
        ParametersSchema,
        z
          .any()
          .meta({
            description:
              'The parameter values to be inserted in the document when running the command.',
          }),
      )
      .exactOptional(),
    InstanceIds: z
      .intersection(
        InstanceIdListSchema,
        z
          .any()
          .meta({ description: 'The managed node IDs against which this command was requested.' }),
      )
      .exactOptional(),
    Targets: z
      .intersection(
        TargetsSchema,
        z
          .any()
          .meta({
            description:
              "An array of search criteria that targets managed nodes using a Key,Value combination that you specify. Targets is required if you don't provide one or more managed node IDs in the call.",
          }),
      )
      .exactOptional(),
    RequestedDateTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date and time the command was requested.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        CommandStatusSchema,
        z.any().meta({ description: 'The status of the command.' }),
      )
      .exactOptional(),
    StatusDetails: z
      .intersection(
        StatusDetailsSchema,
        z
          .any()
          .meta({
            description:
              "<p>A detailed status of the command execution. <code>StatusDetails</code> includes more information than <code>Status</code> because it includes states resulting from error and concurrency control parameters. <code>StatusDetails</code> can show different results than Status. For more information about these statuses, see <a href=\"https://docs.aws.amazon.com/systems-manager/latest/userguide/monitor-commands.html\">Understanding command statuses</a> in the <i>Amazon Web Services Systems Manager User Guide</i>. StatusDetails can be one of the following values:</p> <ul> <li> <p>Pending: The command hasn't been sent to any managed nodes.</p> </li> <li> <p>In Progress: The command has been sent to at least one managed node but hasn't reached a final state on all managed nodes.</p> </li> <li> <p>Success: The command successfully ran on all invocations. This is a terminal state.</p> </li> <li> <p>Delivery Timed Out: The value of MaxErrors or more command invocations shows a status of Delivery Timed Out. This is a terminal state.</p> </li> <li> <p>Execution Timed Out: The value of MaxErrors or more command invocations shows a status of Execution Timed Out. This is a terminal state.</p> </li> <li> <p>Failed: The value of MaxErrors or more command invocations shows a status of Failed. This is a terminal state.</p> </li> <li> <p>Incomplete: The command was attempted on all managed nodes and one or more invocations doesn't have a value of Success but not enough invocations failed for the status to be Failed. This is a terminal state.</p> </li> <li> <p>Cancelled: The command was terminated before it was completed. This is a terminal state.</p> </li> <li> <p>Rate Exceeded: The number of managed nodes targeted by the command exceeded the account limit for pending invocations. The system has canceled the command before running it on any managed node. This is a terminal state.</p> </li> <li> <p>Delayed: The system attempted to send the command to the managed node but wasn't successful. The system retries again.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    OutputS3Region: z
      .intersection(
        S3RegionSchema,
        z
          .any()
          .meta({
            description:
              '(Deprecated) You can no longer specify this parameter. The system ignores it. Instead, Systems Manager automatically determines the Amazon Web Services Region of the S3 bucket.',
          }),
      )
      .exactOptional(),
    OutputS3BucketName: z
      .intersection(
        S3BucketNameSchema,
        z
          .any()
          .meta({
            description:
              'The S3 bucket where the responses to the command executions should be stored. This was requested when issuing the command.',
          }),
      )
      .exactOptional(),
    OutputS3KeyPrefix: z
      .intersection(
        S3KeyPrefixSchema,
        z
          .any()
          .meta({
            description:
              'The S3 directory path inside the bucket where the responses to the command executions should be stored. This was requested when issuing the command.',
          }),
      )
      .exactOptional(),
    MaxConcurrency: z
      .intersection(
        MaxConcurrencySchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of managed nodes that are allowed to run the command at the same time. You can specify a number of managed nodes, such as 10, or a percentage of nodes, such as 10%. The default value is 50. For more information about how to use <code>MaxConcurrency</code>, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/run-command.html">Running commands using Systems Manager Run Command</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
          }),
      )
      .exactOptional(),
    MaxErrors: z
      .intersection(
        MaxErrorsSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of errors allowed before the system stops sending the command to additional targets. You can specify a number of errors, such as 10, or a percentage or errors, such as 10%. The default value is <code>0</code>. For more information about how to use <code>MaxErrors</code>, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/run-command.html">Running commands using Systems Manager Run Command</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
          }),
      )
      .exactOptional(),
    TargetCount: z
      .intersection(
        TargetCountSchema,
        z.any().meta({ description: 'The number of targets for the command.' }),
      )
      .exactOptional(),
    CompletedCount: z
      .intersection(
        CompletedCountSchema,
        z
          .any()
          .meta({
            description:
              'The number of targets for which the command invocation reached a terminal state. Terminal states include the following: Success, Failed, Execution Timed Out, Delivery Timed Out, Cancelled, Terminated, or Undeliverable.',
          }),
      )
      .exactOptional(),
    ErrorCount: z
      .intersection(
        ErrorCountSchema,
        z
          .any()
          .meta({
            description:
              'The number of targets for which the status is Failed or Execution Timed Out.',
          }),
      )
      .exactOptional(),
    DeliveryTimedOutCount: z
      .intersection(
        DeliveryTimedOutCountSchema,
        z
          .any()
          .meta({
            description: 'The number of targets for which the status is Delivery Timed Out.',
          }),
      )
      .exactOptional(),
    ServiceRole: z
      .intersection(
        ServiceRoleSchema,
        z
          .any()
          .meta({
            description:
              'The Identity and Access Management (IAM) service role that Run Command, a capability of Amazon Web Services Systems Manager, uses to act on your behalf when sending notifications about command status changes. ',
          }),
      )
      .exactOptional(),
    NotificationConfig: z
      .intersection(
        NotificationConfigSchema,
        z
          .any()
          .meta({
            description: 'Configurations for sending notifications about command status changes. ',
          }),
      )
      .exactOptional(),
    CloudWatchOutputConfig: z
      .intersection(
        CloudWatchOutputConfigSchema,
        z
          .any()
          .meta({
            description:
              'Amazon CloudWatch Logs information where you want Amazon Web Services Systems Manager to send the command output.',
          }),
      )
      .exactOptional(),
    TimeoutSeconds: z
      .intersection(
        TimeoutSecondsSchema,
        z
          .any()
          .meta({ description: 'The <code>TimeoutSeconds</code> value specified for a command.' }),
      )
      .exactOptional(),
    AlarmConfiguration: z
      .intersection(
        AlarmConfigurationSchema,
        z
          .any()
          .meta({ description: 'The details for the CloudWatch alarm applied to your command.' }),
      )
      .exactOptional(),
    TriggeredAlarms: z
      .intersection(
        AlarmStateInformationListSchema,
        z.any().meta({ description: 'The CloudWatch alarm that was invoked by the command.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a command request.' })

export type Command = z.infer<typeof CommandSchema>

export const CommandListSchema = z.array(CommandSchema)

export type CommandList = z.infer<typeof CommandListSchema>

export const ListCommandsResultSchema = z.object({
  Commands: z
    .intersection(
      CommandListSchema,
      z.any().meta({ description: '(Optional) The list of commands requested by the user. ' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            '(Optional) The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
})

export type ListCommandsResult = z.infer<typeof ListCommandsResultSchema>

export const ListCommandsRequestSchema = z.object({
  CommandId: z
    .intersection(
      CommandIdSchema,
      z.any().meta({ description: '(Optional) If provided, lists only the specified command.' }),
    )
    .exactOptional(),
  InstanceId: z
    .intersection(
      InstanceIdSchema,
      z
        .any()
        .meta({
          description:
            "<p>(Optional) Lists commands issued against this managed node ID.</p> <note> <p>You can't specify a managed node ID in the same command that you specify <code>Status</code> = <code>Pending</code>. This is because the command hasn't reached the managed node yet.</p> </note>",
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      CommandMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            '(Optional) The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            '(Optional) The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
  Filters: z
    .intersection(
      CommandFilterListSchema,
      z
        .any()
        .meta({
          description:
            '(Optional) One or more filters. Use a filter to return a more specific list of results. ',
        }),
    )
    .exactOptional(),
})

export type ListCommandsRequest = z.infer<typeof ListCommandsRequestSchema>

export const ComplianceTypeNameSchema = z
  .string()
  .regex(/[A-Za-z0-9_\-]\w+|Custom:[a-zA-Z0-9_\-]\w+/)
  .min(1)
  .max(100)

export type ComplianceTypeName = z.infer<typeof ComplianceTypeNameSchema>

export const ComplianceResourceTypeSchema = z.string().min(1).max(50)

export type ComplianceResourceType = z.infer<typeof ComplianceResourceTypeSchema>

export const ComplianceResourceIdSchema = z.string().min(1).max(100)

export type ComplianceResourceId = z.infer<typeof ComplianceResourceIdSchema>

export const ComplianceItemIdSchema = z.string()

export type ComplianceItemId = z.infer<typeof ComplianceItemIdSchema>

export const ComplianceItemTitleSchema = z.string().max(500)

export type ComplianceItemTitle = z.infer<typeof ComplianceItemTitleSchema>

export const ComplianceStatusSchema = z.enum(['COMPLIANT', 'NON_COMPLIANT'])

export type ComplianceStatus = z.infer<typeof ComplianceStatusSchema>

export const ComplianceSeveritySchema = z.enum([
  'CRITICAL',
  'HIGH',
  'MEDIUM',
  'LOW',
  'INFORMATIONAL',
  'UNSPECIFIED',
])

export type ComplianceSeverity = z.infer<typeof ComplianceSeveritySchema>

export const ComplianceExecutionIdSchema = z.string().max(100)

export type ComplianceExecutionId = z.infer<typeof ComplianceExecutionIdSchema>

export const ComplianceExecutionTypeSchema = z.string().max(50)

export type ComplianceExecutionType = z.infer<typeof ComplianceExecutionTypeSchema>

export const ComplianceExecutionSummarySchema = z
  .object({
    ExecutionTime: z.intersection(
      DateTimeSchema,
      z
        .any()
        .meta({
          description:
            "The time the execution ran as a datetime object that is saved in the following format: yyyy-MM-dd'T'HH:mm:ss'Z'.",
        }),
    ),
    ExecutionId: z
      .intersection(
        ComplianceExecutionIdSchema,
        z
          .any()
          .meta({
            description:
              'An ID created by the system when <code>PutComplianceItems</code> was called. For example, <code>CommandID</code> is a valid execution ID. You can use this ID in subsequent calls.',
          }),
      )
      .exactOptional(),
    ExecutionType: z
      .intersection(
        ComplianceExecutionTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of execution. For example, <code>Command</code> is a valid execution type.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "A summary of the call execution that includes an execution ID, the type of execution (for example, <code>Command</code>), and the date/time of the execution using a datetime object that is saved in the following format: yyyy-MM-dd'T'HH:mm:ss'Z'.",
  })

export type ComplianceExecutionSummary = z.infer<typeof ComplianceExecutionSummarySchema>

export const ComplianceItemDetailsSchema = z.record(z.string(), AttributeValueSchema)

export type ComplianceItemDetails = z.infer<typeof ComplianceItemDetailsSchema>

export const ComplianceItemSchema = z
  .object({
    ComplianceType: z
      .intersection(
        ComplianceTypeNameSchema,
        z
          .any()
          .meta({
            description:
              'The compliance type. For example, Association (for a State Manager association), Patch, or Custom:<code>string</code> are all valid compliance types.',
          }),
      )
      .exactOptional(),
    ResourceType: z
      .intersection(
        ComplianceResourceTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of resource. <code>ManagedInstance</code> is currently the only supported resource type.',
          }),
      )
      .exactOptional(),
    ResourceId: z
      .intersection(
        ComplianceResourceIdSchema,
        z
          .any()
          .meta({
            description: 'An ID for the resource. For a managed node, this is the node ID.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        ComplianceItemIdSchema,
        z
          .any()
          .meta({
            description:
              'An ID for the compliance item. For example, if the compliance item is a Windows patch, the ID could be the number of the KB article; for example: KB4010320.',
          }),
      )
      .exactOptional(),
    Title: z
      .intersection(
        ComplianceItemTitleSchema,
        z
          .any()
          .meta({
            description:
              'A title for the compliance item. For example, if the compliance item is a Windows patch, the title could be the title of the KB article for the patch; for example: Security Update for Active Directory Federation Services.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ComplianceStatusSchema,
        z
          .any()
          .meta({
            description:
              "The status of the compliance item. An item is either COMPLIANT, NON_COMPLIANT, or an empty string (for Windows patches that aren't applicable).",
          }),
      )
      .exactOptional(),
    Severity: z
      .intersection(
        ComplianceSeveritySchema,
        z
          .any()
          .meta({
            description:
              'The severity of the compliance status. Severity can be one of the following: Critical, High, Medium, Low, Informational, Unspecified.',
          }),
      )
      .exactOptional(),
    ExecutionSummary: z
      .intersection(
        ComplianceExecutionSummarySchema,
        z
          .any()
          .meta({
            description:
              'A summary for the compliance item. The summary includes an execution ID, the execution type (for example, command), and the execution time.',
          }),
      )
      .exactOptional(),
    Details: z
      .intersection(
        ComplianceItemDetailsSchema,
        z.any().meta({ description: 'A "Key": "Value" tag combination for the compliance item.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about the compliance as defined by the resource type. For example, for a patch resource type, <code>Items</code> includes information about the PatchSeverity, Classification, and so on.',
  })

export type ComplianceItem = z.infer<typeof ComplianceItemSchema>

export const ComplianceItemListSchema = z.array(ComplianceItemSchema)

export type ComplianceItemList = z.infer<typeof ComplianceItemListSchema>

export const ListComplianceItemsResultSchema = z.object({
  ComplianceItems: z
    .intersection(
      ComplianceItemListSchema,
      z
        .any()
        .meta({ description: 'A list of compliance information for the specified resource ID. ' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. Use this token to get the next set of results.',
        }),
    )
    .exactOptional(),
})

export type ListComplianceItemsResult = z.infer<typeof ListComplianceItemsResultSchema>

export const ComplianceStringFilterKeySchema = z.string().min(1).max(200)

export type ComplianceStringFilterKey = z.infer<typeof ComplianceStringFilterKeySchema>

export const ComplianceFilterValueSchema = z.string()

export type ComplianceFilterValue = z.infer<typeof ComplianceFilterValueSchema>

export const ComplianceStringFilterValueListSchema = z
  .array(ComplianceFilterValueSchema)
  .min(1)
  .max(20)

export type ComplianceStringFilterValueList = z.infer<typeof ComplianceStringFilterValueListSchema>

export const ComplianceQueryOperatorTypeSchema = z.enum([
  'EQUAL',
  'NOT_EQUAL',
  'BEGIN_WITH',
  'LESS_THAN',
  'GREATER_THAN',
])

export type ComplianceQueryOperatorType = z.infer<typeof ComplianceQueryOperatorTypeSchema>

export const ComplianceStringFilterSchema = z
  .object({
    Key: z
      .intersection(
        ComplianceStringFilterKeySchema,
        z.any().meta({ description: 'The name of the filter.' }),
      )
      .exactOptional(),
    Values: z
      .intersection(
        ComplianceStringFilterValueListSchema,
        z.any().meta({ description: 'The value for which to search.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        ComplianceQueryOperatorTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of comparison that should be performed for the value: Equal, NotEqual, BeginWith, LessThan, or GreaterThan.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'One or more filters. Use a filter to return a more specific list of results.',
  })

export type ComplianceStringFilter = z.infer<typeof ComplianceStringFilterSchema>

export const ComplianceStringFilterListSchema = z.array(ComplianceStringFilterSchema)

export type ComplianceStringFilterList = z.infer<typeof ComplianceStringFilterListSchema>

export const ComplianceResourceIdListSchema = z.array(ComplianceResourceIdSchema).min(1)

export type ComplianceResourceIdList = z.infer<typeof ComplianceResourceIdListSchema>

export const ComplianceResourceTypeListSchema = z.array(ComplianceResourceTypeSchema).min(1)

export type ComplianceResourceTypeList = z.infer<typeof ComplianceResourceTypeListSchema>

export const ListComplianceItemsRequestSchema = z.object({
  Filters: z
    .intersection(
      ComplianceStringFilterListSchema,
      z
        .any()
        .meta({
          description:
            'One or more compliance filters. Use a filter to return a more specific list of results.',
        }),
    )
    .exactOptional(),
  ResourceIds: z
    .intersection(
      ComplianceResourceIdListSchema,
      z
        .any()
        .meta({
          description:
            'The ID for the resources from which to get compliance information. Currently, you can only specify one resource ID.',
        }),
    )
    .exactOptional(),
  ResourceTypes: z
    .intersection(
      ComplianceResourceTypeListSchema,
      z
        .any()
        .meta({
          description:
            'The type of resource from which to get compliance information. Currently, the only supported resource type is <code>ManagedInstance</code>.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description: 'A token to start the list. Use this token to get the next set of results. ',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
    )
    .exactOptional(),
})

export type ListComplianceItemsRequest = z.infer<typeof ListComplianceItemsRequestSchema>

export const ComplianceSummaryCountSchema = z.int()

export type ComplianceSummaryCount = z.infer<typeof ComplianceSummaryCountSchema>

export const SeveritySummarySchema = z
  .object({
    CriticalCount: z
      .intersection(
        ComplianceSummaryCountSchema,
        z
          .any()
          .meta({
            description:
              'The total number of resources or compliance items that have a severity level of <code>Critical</code>. Critical severity is determined by the organization that published the compliance items.',
          }),
      )
      .exactOptional(),
    HighCount: z
      .intersection(
        ComplianceSummaryCountSchema,
        z
          .any()
          .meta({
            description:
              'The total number of resources or compliance items that have a severity level of high. High severity is determined by the organization that published the compliance items.',
          }),
      )
      .exactOptional(),
    MediumCount: z
      .intersection(
        ComplianceSummaryCountSchema,
        z
          .any()
          .meta({
            description:
              'The total number of resources or compliance items that have a severity level of medium. Medium severity is determined by the organization that published the compliance items.',
          }),
      )
      .exactOptional(),
    LowCount: z
      .intersection(
        ComplianceSummaryCountSchema,
        z
          .any()
          .meta({
            description:
              'The total number of resources or compliance items that have a severity level of low. Low severity is determined by the organization that published the compliance items.',
          }),
      )
      .exactOptional(),
    InformationalCount: z
      .intersection(
        ComplianceSummaryCountSchema,
        z
          .any()
          .meta({
            description:
              'The total number of resources or compliance items that have a severity level of informational. Informational severity is determined by the organization that published the compliance items.',
          }),
      )
      .exactOptional(),
    UnspecifiedCount: z
      .intersection(
        ComplianceSummaryCountSchema,
        z
          .any()
          .meta({
            description:
              'The total number of resources or compliance items that have a severity level of unspecified. Unspecified severity is determined by the organization that published the compliance items.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The number of managed nodes found for each patch severity level defined in the request filter.',
  })

export type SeveritySummary = z.infer<typeof SeveritySummarySchema>

export const CompliantSummarySchema = z
  .object({
    CompliantCount: z
      .intersection(
        ComplianceSummaryCountSchema,
        z.any().meta({ description: 'The total number of resources that are compliant.' }),
      )
      .exactOptional(),
    SeveritySummary: z
      .intersection(
        SeveritySummarySchema,
        z.any().meta({ description: 'A summary of the compliance severity by compliance type.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A summary of resources that are compliant. The summary is organized according to the resource count for each compliance type.',
  })

export type CompliantSummary = z.infer<typeof CompliantSummarySchema>

export const NonCompliantSummarySchema = z
  .object({
    NonCompliantCount: z
      .intersection(
        ComplianceSummaryCountSchema,
        z
          .any()
          .meta({ description: "The total number of compliance items that aren't compliant." }),
      )
      .exactOptional(),
    SeveritySummary: z
      .intersection(
        SeveritySummarySchema,
        z
          .any()
          .meta({ description: 'A summary of the non-compliance severity by compliance type' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "A summary of resources that aren't compliant. The summary is organized according to resource type.",
  })

export type NonCompliantSummary = z.infer<typeof NonCompliantSummarySchema>

export const ComplianceSummaryItemSchema = z
  .object({
    ComplianceType: z
      .intersection(
        ComplianceTypeNameSchema,
        z
          .any()
          .meta({
            description:
              'The type of compliance item. For example, the compliance type can be Association, Patch, or Custom:string.',
          }),
      )
      .exactOptional(),
    CompliantSummary: z
      .intersection(
        CompliantSummarySchema,
        z
          .any()
          .meta({ description: 'A list of COMPLIANT items for the specified compliance type.' }),
      )
      .exactOptional(),
    NonCompliantSummary: z
      .intersection(
        NonCompliantSummarySchema,
        z
          .any()
          .meta({
            description: 'A list of NON_COMPLIANT items for the specified compliance type.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A summary of compliance information by compliance type.' })

export type ComplianceSummaryItem = z.infer<typeof ComplianceSummaryItemSchema>

export const ComplianceSummaryItemListSchema = z.array(ComplianceSummaryItemSchema)

export type ComplianceSummaryItemList = z.infer<typeof ComplianceSummaryItemListSchema>

export const ListComplianceSummariesResultSchema = z.object({
  ComplianceSummaryItems: z
    .intersection(
      ComplianceSummaryItemListSchema,
      z
        .any()
        .meta({
          description:
            'A list of compliant and non-compliant summary counts based on compliance types. For example, this call returns State Manager associations, patches, or custom compliance types according to the filter criteria that you specified.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. Use this token to get the next set of results.',
        }),
    )
    .exactOptional(),
})

export type ListComplianceSummariesResult = z.infer<typeof ListComplianceSummariesResultSchema>

export const ListComplianceSummariesRequestSchema = z.object({
  Filters: z
    .intersection(
      ComplianceStringFilterListSchema,
      z
        .any()
        .meta({
          description:
            'One or more compliance or inventory filters. Use a filter to return a more specific list of results.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description: 'A token to start the list. Use this token to get the next set of results. ',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return for this call. Currently, you can specify null or 50. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
    )
    .exactOptional(),
})

export type ListComplianceSummariesRequest = z.infer<typeof ListComplianceSummariesRequestSchema>

export const DocumentReviewCommentTypeSchema = z.literal('Comment')

export type DocumentReviewCommentType = z.infer<typeof DocumentReviewCommentTypeSchema>

export const DocumentReviewCommentSchema = z
  .string()
  .regex(/^(?!\s*$).+/)
  .min(1)
  .max(1024)

export type DocumentReviewComment = z.infer<typeof DocumentReviewCommentSchema>

export const DocumentReviewCommentSourceSchema = z
  .object({
    Type: z
      .intersection(
        DocumentReviewCommentTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of information added to a review request. Currently, only the value <code>Comment</code> is supported.',
          }),
      )
      .exactOptional(),
    Content: z
      .intersection(
        DocumentReviewCommentSchema,
        z
          .any()
          .meta({
            description:
              'The content of a comment entered by a user who requests a review of a new document version, or who reviews the new version.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about comments added to a document review request.' })

export type DocumentReviewCommentSource = z.infer<typeof DocumentReviewCommentSourceSchema>

export const DocumentReviewCommentListSchema = z
  .array(DocumentReviewCommentSourceSchema)
  .min(0)
  .max(1)

export type DocumentReviewCommentList = z.infer<typeof DocumentReviewCommentListSchema>

export const DocumentReviewerResponseSourceSchema = z
  .object({
    CreateTime: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description:
              'The date and time that a reviewer entered a response to a document review request.',
          }),
      )
      .exactOptional(),
    UpdatedTime: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description:
              'The date and time that a reviewer last updated a response to a document review request.',
          }),
      )
      .exactOptional(),
    ReviewStatus: z
      .intersection(
        ReviewStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The current review status of a new custom SSM document created by a member of your organization, or of the latest version of an existing SSM document.</p> <p>Only one version of a document can be in the APPROVED state at a time. When a new version is approved, the status of the previous version changes to REJECTED.</p> <p>Only one version of a document can be in review, or PENDING, at a time.</p>',
          }),
      )
      .exactOptional(),
    Comment: z
      .intersection(
        DocumentReviewCommentListSchema,
        z
          .any()
          .meta({
            description:
              'The comment entered by a reviewer as part of their document review response.',
          }),
      )
      .exactOptional(),
    Reviewer: z
      .intersection(
        ReviewerSchema,
        z
          .any()
          .meta({
            description: 'The user in your organization assigned to review a document request.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: "Information about a reviewer's response to a document review request." })

export type DocumentReviewerResponseSource = z.infer<typeof DocumentReviewerResponseSourceSchema>

export const DocumentReviewerResponseListSchema = z.array(DocumentReviewerResponseSourceSchema)

export type DocumentReviewerResponseList = z.infer<typeof DocumentReviewerResponseListSchema>

export const DocumentMetadataResponseInfoSchema = z
  .object({
    ReviewerResponse: z
      .intersection(
        DocumentReviewerResponseListSchema,
        z
          .any()
          .meta({
            description: "Details about a reviewer's response to a document review request.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details about the response to a document review request.' })

export type DocumentMetadataResponseInfo = z.infer<typeof DocumentMetadataResponseInfoSchema>

export const ListDocumentMetadataHistoryResponseSchema = z.object({
  Name: z
    .intersection(
      DocumentNameSchema,
      z.any().meta({ description: 'The name of the change template.' }),
    )
    .exactOptional(),
  DocumentVersion: z
    .intersection(
      DocumentVersionSchema,
      z.any().meta({ description: 'The version of the change template.' }),
    )
    .exactOptional(),
  Author: z
    .intersection(
      DocumentAuthorSchema,
      z
        .any()
        .meta({
          description:
            'The user ID of the person in the organization who requested the review of the change template.',
        }),
    )
    .exactOptional(),
  Metadata: z
    .intersection(
      DocumentMetadataResponseInfoSchema,
      z
        .any()
        .meta({
          description: 'Information about the response to the change template approval request.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
    )
    .exactOptional(),
})

export type ListDocumentMetadataHistoryResponse = z.infer<
  typeof ListDocumentMetadataHistoryResponseSchema
>

export const DocumentMetadataEnumSchema = z.literal('DocumentReviews')

export type DocumentMetadataEnum = z.infer<typeof DocumentMetadataEnumSchema>

export const ListDocumentMetadataHistoryRequestSchema = z.object({
  Name: z.intersection(
    DocumentNameSchema,
    z.any().meta({ description: 'The name of the change template.' }),
  ),
  DocumentVersion: z
    .intersection(
      DocumentVersionSchema,
      z.any().meta({ description: 'The version of the change template.' }),
    )
    .exactOptional(),
  Metadata: z.intersection(
    DocumentMetadataEnumSchema,
    z
      .any()
      .meta({
        description:
          'The type of data for which details are being requested. Currently, the only supported value is <code>DocumentReviews</code>.',
      }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
    )
    .exactOptional(),
})

export type ListDocumentMetadataHistoryRequest = z.infer<
  typeof ListDocumentMetadataHistoryRequestSchema
>

export const DocumentVersionInfoSchema = z
  .object({
    Name: z
      .intersection(DocumentNameSchema, z.any().meta({ description: 'The document name.' }))
      .exactOptional(),
    DisplayName: z
      .intersection(
        DocumentDisplayNameSchema,
        z
          .any()
          .meta({
            description:
              'The friendly name of the SSM document. This value can differ for each version of the document. If you want to update this value, see <a>UpdateDocument</a>.',
          }),
      )
      .exactOptional(),
    DocumentVersion: z
      .intersection(DocumentVersionSchema, z.any().meta({ description: 'The document version.' }))
      .exactOptional(),
    VersionName: z
      .intersection(
        DocumentVersionNameSchema,
        z
          .any()
          .meta({
            description:
              'The version of the artifact associated with the document. For example, "Release 12, Update 6". This value is unique across all versions of a document, and can\'t be changed.',
          }),
      )
      .exactOptional(),
    CreatedDate: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date the document was created.' }),
      )
      .exactOptional(),
    IsDefaultVersion: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'An identifier for the default version of the document.' }),
      )
      .exactOptional(),
    DocumentFormat: z
      .intersection(
        DocumentFormatSchema,
        z.any().meta({ description: 'The document format, either JSON or YAML.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        DocumentStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of the SSM document, such as <code>Creating</code>, <code>Active</code>, <code>Failed</code>, and <code>Deleting</code>.',
          }),
      )
      .exactOptional(),
    StatusInformation: z
      .intersection(
        DocumentStatusInformationSchema,
        z
          .any()
          .meta({
            description:
              'A message returned by Amazon Web Services Systems Manager that explains the <code>Status</code> value. For example, a <code>Failed</code> status might be explained by the <code>StatusInformation</code> message, "The specified S3 bucket doesn\'t exist. Verify that the URL of the S3 bucket is correct."',
          }),
      )
      .exactOptional(),
    ReviewStatus: z
      .intersection(
        ReviewStatusSchema,
        z
          .any()
          .meta({
            description:
              'The current status of the approval review for the latest version of the document.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Version information about the document.' })

export type DocumentVersionInfo = z.infer<typeof DocumentVersionInfoSchema>

export const DocumentVersionListSchema = z.array(DocumentVersionInfoSchema).min(1)

export type DocumentVersionList = z.infer<typeof DocumentVersionListSchema>

export const ListDocumentVersionsResultSchema = z.object({
  DocumentVersions: z
    .intersection(
      DocumentVersionListSchema,
      z.any().meta({ description: 'The document versions.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        }),
    )
    .exactOptional(),
})

export type ListDocumentVersionsResult = z.infer<typeof ListDocumentVersionsResultSchema>

export const ListDocumentVersionsRequestSchema = z.object({
  Name: z.intersection(
    DocumentARNSchema,
    z
      .any()
      .meta({
        description: 'The name of the document. You can specify an Amazon Resource Name (ARN).',
      }),
  ),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
})

export type ListDocumentVersionsRequest = z.infer<typeof ListDocumentVersionsRequestSchema>

export const DocumentIdentifierSchema = z
  .object({
    Name: z
      .intersection(
        DocumentARNSchema,
        z.any().meta({ description: 'The name of the SSM document.' }),
      )
      .exactOptional(),
    CreatedDate: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date the SSM document was created.' }),
      )
      .exactOptional(),
    DisplayName: z
      .intersection(
        DocumentDisplayNameSchema,
        z
          .any()
          .meta({
            description:
              'An optional field where you can specify a friendly name for the SSM document. This value can differ for each version of the document. If you want to update this value, see <a>UpdateDocument</a>.',
          }),
      )
      .exactOptional(),
    Owner: z
      .intersection(
        DocumentOwnerSchema,
        z.any().meta({ description: 'The Amazon Web Services user that created the document.' }),
      )
      .exactOptional(),
    VersionName: z
      .intersection(
        DocumentVersionNameSchema,
        z
          .any()
          .meta({
            description:
              'An optional field specifying the version of the artifact associated with the document. For example, "Release 12, Update 6". This value is unique across all versions of a document, and can\'t be changed.',
          }),
      )
      .exactOptional(),
    PlatformTypes: z
      .intersection(
        PlatformTypeListSchema,
        z.any().meta({ description: 'The operating system platform. ' }),
      )
      .exactOptional(),
    DocumentVersion: z
      .intersection(DocumentVersionSchema, z.any().meta({ description: 'The document version.' }))
      .exactOptional(),
    DocumentType: z
      .intersection(DocumentTypeSchema, z.any().meta({ description: 'The document type.' }))
      .exactOptional(),
    SchemaVersion: z
      .intersection(
        DocumentSchemaVersionSchema,
        z.any().meta({ description: 'The schema version.' }),
      )
      .exactOptional(),
    DocumentFormat: z
      .intersection(
        DocumentFormatSchema,
        z.any().meta({ description: 'The document format, either JSON or YAML.' }),
      )
      .exactOptional(),
    TargetType: z
      .intersection(
        TargetTypeSchema,
        z
          .any()
          .meta({
            description:
              'The target type which defines the kinds of resources the document can run on. For example, <code>/AWS::EC2::Instance</code>. For a list of valid resource types, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services resource and property types reference</a> in the <i>CloudFormation User Guide</i>. ',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({ description: 'The tags, or metadata, that have been applied to the document.' }),
      )
      .exactOptional(),
    Requires: z
      .intersection(
        DocumentRequiresListSchema,
        z
          .any()
          .meta({
            description:
              'A list of SSM documents required by a document. For example, an <code>ApplicationConfiguration</code> document requires an <code>ApplicationConfigurationSchema</code> document.',
          }),
      )
      .exactOptional(),
    ReviewStatus: z
      .intersection(
        ReviewStatusSchema,
        z.any().meta({ description: 'The current status of a document review.' }),
      )
      .exactOptional(),
    Author: z
      .intersection(
        DocumentAuthorSchema,
        z.any().meta({ description: 'The user in your organization who created the document.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the name of a SSM document.' })

export type DocumentIdentifier = z.infer<typeof DocumentIdentifierSchema>

export const DocumentIdentifierListSchema = z.array(DocumentIdentifierSchema)

export type DocumentIdentifierList = z.infer<typeof DocumentIdentifierListSchema>

export const ListDocumentsResultSchema = z.object({
  DocumentIdentifiers: z
    .intersection(
      DocumentIdentifierListSchema,
      z.any().meta({ description: 'The names of the SSM documents.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        }),
    )
    .exactOptional(),
})

export type ListDocumentsResult = z.infer<typeof ListDocumentsResultSchema>

export const DocumentFilterKeySchema = z.enum(['Name', 'Owner', 'PlatformTypes', 'DocumentType'])

export type DocumentFilterKey = z.infer<typeof DocumentFilterKeySchema>

export const DocumentFilterValueSchema = z.string().min(1)

export type DocumentFilterValue = z.infer<typeof DocumentFilterValueSchema>

export const DocumentFilterSchema = z
  .object({
    key: z.intersection(
      DocumentFilterKeySchema,
      z.any().meta({ description: 'The name of the filter.' }),
    ),
    value: z.intersection(
      DocumentFilterValueSchema,
      z.any().meta({ description: 'The value of the filter.' }),
    ),
  })
  .meta({
    description: 'This data type is deprecated. Instead, use <a>DocumentKeyValuesFilter</a>.',
  })

export type DocumentFilter = z.infer<typeof DocumentFilterSchema>

export const DocumentFilterListSchema = z.array(DocumentFilterSchema).min(1)

export type DocumentFilterList = z.infer<typeof DocumentFilterListSchema>

export const DocumentKeyValuesFilterKeySchema = z.string().min(1).max(128)

export type DocumentKeyValuesFilterKey = z.infer<typeof DocumentKeyValuesFilterKeySchema>

export const DocumentKeyValuesFilterValueSchema = z.string().min(1).max(256)

export type DocumentKeyValuesFilterValue = z.infer<typeof DocumentKeyValuesFilterValueSchema>

export const DocumentKeyValuesFilterValuesSchema = z.array(DocumentKeyValuesFilterValueSchema)

export type DocumentKeyValuesFilterValues = z.infer<typeof DocumentKeyValuesFilterValuesSchema>

export const DocumentKeyValuesFilterSchema = z
  .object({
    Key: z
      .intersection(
        DocumentKeyValuesFilterKeySchema,
        z.any().meta({ description: 'The name of the filter key.' }),
      )
      .exactOptional(),
    Values: z
      .intersection(
        DocumentKeyValuesFilterValuesSchema,
        z.any().meta({ description: 'The value for the filter key.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>One or more filters. Use a filter to return a more specific list of documents.</p> <p>For keys, you can specify one or more tags that have been applied to a document. </p> <p>You can also use Amazon Web Services-provided keys, some of which have specific allowed values. These keys and their associated values are as follows:</p> <dl> <dt>DocumentType</dt> <dd> <ul> <li> <p> <code>ApplicationConfiguration</code> </p> </li> <li> <p> <code>ApplicationConfigurationSchema</code> </p> </li> <li> <p> <code>Automation</code> </p> </li> <li> <p> <code>ChangeCalendar</code> </p> </li> <li> <p> <code>Command</code> </p> </li> <li> <p> <code>Package</code> </p> </li> <li> <p> <code>Policy</code> </p> </li> <li> <p> <code>Session</code> </p> </li> </ul> </dd> <dt>Owner</dt> <dd> <p>Note that only one <code>Owner</code> can be specified in a request. For example: <code>Key=Owner,Values=Self</code>.</p> <ul> <li> <p> <code>Amazon</code> </p> </li> <li> <p> <code>Private</code> </p> </li> <li> <p> <code>Public</code> </p> </li> <li> <p> <code>Self</code> </p> </li> <li> <p> <code>ThirdParty</code> </p> </li> </ul> </dd> <dt>PlatformTypes</dt> <dd> <ul> <li> <p> <code>Linux</code> </p> </li> <li> <p> <code>Windows</code> </p> </li> </ul> </dd> </dl> <p> <code>Name</code> is another Amazon Web Services-provided key. If you use <code>Name</code> as a key, you can use a name prefix to return a list of documents. For example, in the Amazon Web Services CLI, to return a list of all documents that begin with <code>Te</code>, run the following command:</p> <p> <code>aws ssm list-documents --filters Key=Name,Values=Te</code> </p> <p>You can also use the <code>TargetType</code> Amazon Web Services-provided key. For a list of valid resource type values that can be used with this key, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services resource and property types reference</a> in the <i>CloudFormation User Guide</i>.</p> <p>If you specify more than two keys, only documents that are identified by all the tags are returned in the results. If you specify more than two values for a key, documents that are identified by any of the values are returned in the results.</p> <p>To specify a custom key-value pair, use the format <code>Key=tag:tagName,Values=valueName</code>.</p> <p>For example, if you created a key called region and are using the Amazon Web Services CLI to call the <code>list-documents</code> command: </p> <p> <code>aws ssm list-documents --filters Key=tag:region,Values=east,west Key=Owner,Values=Self</code> </p>',
  })

export type DocumentKeyValuesFilter = z.infer<typeof DocumentKeyValuesFilterSchema>

export const DocumentKeyValuesFilterListSchema = z
  .array(DocumentKeyValuesFilterSchema)
  .min(0)
  .max(6)

export type DocumentKeyValuesFilterList = z.infer<typeof DocumentKeyValuesFilterListSchema>

export const ListDocumentsRequestSchema = z.object({
  DocumentFilterList: z
    .intersection(
      DocumentFilterListSchema,
      z
        .any()
        .meta({ description: 'This data type is deprecated. Instead, use <code>Filters</code>.' }),
    )
    .exactOptional(),
  Filters: z
    .intersection(
      DocumentKeyValuesFilterListSchema,
      z
        .any()
        .meta({
          description:
            '<p>One or more <code>DocumentKeyValuesFilter</code> objects. Use a filter to return a more specific list of results. For keys, you can specify one or more key-value pair tags that have been applied to a document. Other valid keys include <code>Owner</code>, <code>Name</code>, <code>PlatformTypes</code>, <code>DocumentType</code>, and <code>TargetType</code>. For example, to return documents you own use <code>Key=Owner,Values=Self</code>. To specify a custom key-value pair, use the format <code>Key=tag:tagName,Values=valueName</code>.</p> <note> <p>This API operation only supports filtering documents by using a single tag key and one or more tag values. For example: <code>Key=tag:tagName,Values=valueName1,valueName2</code> </p> </note>',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
})

export type ListDocumentsRequest = z.infer<typeof ListDocumentsRequestSchema>

export const ListInventoryEntriesResultSchema = z.object({
  TypeName: z
    .intersection(
      InventoryItemTypeNameSchema,
      z.any().meta({ description: 'The type of inventory item returned by the request.' }),
    )
    .exactOptional(),
  InstanceId: z
    .intersection(
      InstanceIdSchema,
      z
        .any()
        .meta({
          description:
            'The managed node ID targeted by the request to query inventory information.',
        }),
    )
    .exactOptional(),
  SchemaVersion: z
    .intersection(
      InventoryItemSchemaVersionSchema,
      z.any().meta({ description: 'The inventory schema version used by the managed node(s).' }),
    )
    .exactOptional(),
  CaptureTime: z
    .intersection(
      InventoryItemCaptureTimeSchema,
      z
        .any()
        .meta({
          description: 'The time that inventory information was collected for the managed node(s).',
        }),
    )
    .exactOptional(),
  Entries: z
    .intersection(
      InventoryItemEntryListSchema,
      z.any().meta({ description: 'A list of inventory items on the managed node(s).' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        }),
    )
    .exactOptional(),
})

export type ListInventoryEntriesResult = z.infer<typeof ListInventoryEntriesResultSchema>

export const ListInventoryEntriesRequestSchema = z.object({
  InstanceId: z.intersection(
    InstanceIdSchema,
    z.any().meta({ description: 'The managed node ID for which you want inventory information.' }),
  ),
  TypeName: z.intersection(
    InventoryItemTypeNameSchema,
    z.any().meta({ description: 'The type of inventory item for which you want information.' }),
  ),
  Filters: z
    .intersection(
      InventoryFilterListSchema,
      z
        .any()
        .meta({
          description:
            'One or more filters. Use a filter to return a more specific list of results.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
    )
    .exactOptional(),
})

export type ListInventoryEntriesRequest = z.infer<typeof ListInventoryEntriesRequestSchema>

export const OpsItemIdentitySchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the IAM entity that created the OpsItem event.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the user or resource that created an OpsItem event.' })

export type OpsItemIdentity = z.infer<typeof OpsItemIdentitySchema>

export const OpsItemEventSummarySchema = z
  .object({
    OpsItemId: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the OpsItem.' }))
      .exactOptional(),
    EventId: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the OpsItem event.' }))
      .exactOptional(),
    Source: z
      .intersection(StringSchema, z.any().meta({ description: 'The source of the OpsItem event.' }))
      .exactOptional(),
    DetailType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The type of information provided as a detail.' }),
      )
      .exactOptional(),
    Detail: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Specific information about the OpsItem event.' }),
      )
      .exactOptional(),
    CreatedBy: z
      .intersection(
        OpsItemIdentitySchema,
        z
          .any()
          .meta({
            description: 'Information about the user or resource that created the OpsItem event.',
          }),
      )
      .exactOptional(),
    CreatedTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date and time the OpsItem event was created.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Summary information about an OpsItem event or that associated an OpsItem with a related item.',
  })

export type OpsItemEventSummary = z.infer<typeof OpsItemEventSummarySchema>

export const OpsItemEventSummariesSchema = z.array(OpsItemEventSummarySchema)

export type OpsItemEventSummaries = z.infer<typeof OpsItemEventSummariesSchema>

export const ListOpsItemEventsResponseSchema = z.object({
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. Use this token to get the next set of results. ',
        }),
    )
    .exactOptional(),
  Summaries: z
    .intersection(
      OpsItemEventSummariesSchema,
      z.any().meta({ description: 'A list of event information for the specified OpsItems.' }),
    )
    .exactOptional(),
})

export type ListOpsItemEventsResponse = z.infer<typeof ListOpsItemEventsResponseSchema>

export const OpsItemEventFilterKeySchema = z.literal('OpsItemId')

export type OpsItemEventFilterKey = z.infer<typeof OpsItemEventFilterKeySchema>

export const OpsItemEventFilterValueSchema = z
  .string()
  .regex(/^(oi)-[0-9a-f]{12}$/)
  .min(1)
  .max(15)

export type OpsItemEventFilterValue = z.infer<typeof OpsItemEventFilterValueSchema>

export const OpsItemEventFilterValuesSchema = z.array(OpsItemEventFilterValueSchema)

export type OpsItemEventFilterValues = z.infer<typeof OpsItemEventFilterValuesSchema>

export const OpsItemEventFilterOperatorSchema = z.literal('Equal')

export type OpsItemEventFilterOperator = z.infer<typeof OpsItemEventFilterOperatorSchema>

export const OpsItemEventFilterSchema = z
  .object({
    Key: z.intersection(
      OpsItemEventFilterKeySchema,
      z
        .any()
        .meta({
          description:
            'The name of the filter key. Currently, the only supported value is <code>OpsItemId</code>.',
        }),
    ),
    Values: z.intersection(
      OpsItemEventFilterValuesSchema,
      z
        .any()
        .meta({ description: 'The values for the filter, consisting of one or more OpsItem IDs.' }),
    ),
    Operator: z.intersection(
      OpsItemEventFilterOperatorSchema,
      z
        .any()
        .meta({
          description:
            'The operator used by the filter call. Currently, the only supported value is <code>Equal</code>.',
        }),
    ),
  })
  .meta({
    description:
      'Describes a filter for a specific list of OpsItem events. You can filter event information by using tags. You specify tags by using a key-value pair mapping. ',
  })

export type OpsItemEventFilter = z.infer<typeof OpsItemEventFilterSchema>

export const OpsItemEventFiltersSchema = z.array(OpsItemEventFilterSchema)

export type OpsItemEventFilters = z.infer<typeof OpsItemEventFiltersSchema>

export const OpsItemEventMaxResultsSchema = z.int().min(1).max(50)

export type OpsItemEventMaxResults = z.infer<typeof OpsItemEventMaxResultsSchema>

export const ListOpsItemEventsRequestSchema = z.object({
  Filters: z
    .intersection(
      OpsItemEventFiltersSchema,
      z
        .any()
        .meta({
          description:
            'One or more OpsItem filters. Use a filter to return a more specific list of results. ',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      OpsItemEventMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results. ',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'A token to start the list. Use this token to get the next set of results. ',
        }),
    )
    .exactOptional(),
})

export type ListOpsItemEventsRequest = z.infer<typeof ListOpsItemEventsRequestSchema>

export const OpsItemRelatedItemSummarySchema = z
  .object({
    OpsItemId: z
      .intersection(OpsItemIdSchema, z.any().meta({ description: 'The OpsItem ID.' }))
      .exactOptional(),
    AssociationId: z
      .intersection(
        OpsItemRelatedItemAssociationIdSchema,
        z.any().meta({ description: 'The association ID.' }),
      )
      .exactOptional(),
    ResourceType: z
      .intersection(
        OpsItemRelatedItemAssociationResourceTypeSchema,
        z.any().meta({ description: 'The resource type.' }),
      )
      .exactOptional(),
    AssociationType: z
      .intersection(
        OpsItemRelatedItemAssociationTypeSchema,
        z.any().meta({ description: 'The association type.' }),
      )
      .exactOptional(),
    ResourceUri: z
      .intersection(
        OpsItemRelatedItemAssociationResourceUriSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) of the related-item resource.' }),
      )
      .exactOptional(),
    CreatedBy: OpsItemIdentitySchema.exactOptional(),
    CreatedTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The time the related-item association was created.' }),
      )
      .exactOptional(),
    LastModifiedBy: OpsItemIdentitySchema.exactOptional(),
    LastModifiedTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The time the related-item association was last updated.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Summary information about related-item resources for an OpsItem.' })

export type OpsItemRelatedItemSummary = z.infer<typeof OpsItemRelatedItemSummarySchema>

export const OpsItemRelatedItemSummariesSchema = z.array(OpsItemRelatedItemSummarySchema)

export type OpsItemRelatedItemSummaries = z.infer<typeof OpsItemRelatedItemSummariesSchema>

export const ListOpsItemRelatedItemsResponseSchema = z.object({
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. Use this token to get the next set of results.',
        }),
    )
    .exactOptional(),
  Summaries: z
    .intersection(
      OpsItemRelatedItemSummariesSchema,
      z.any().meta({ description: 'A list of related-item resources for the specified OpsItem.' }),
    )
    .exactOptional(),
})

export type ListOpsItemRelatedItemsResponse = z.infer<typeof ListOpsItemRelatedItemsResponseSchema>

export const OpsItemRelatedItemsFilterKeySchema = z.enum([
  'ResourceType',
  'AssociationId',
  'ResourceUri',
])

export type OpsItemRelatedItemsFilterKey = z.infer<typeof OpsItemRelatedItemsFilterKeySchema>

export const OpsItemRelatedItemsFilterValueSchema = z.string()

export type OpsItemRelatedItemsFilterValue = z.infer<typeof OpsItemRelatedItemsFilterValueSchema>

export const OpsItemRelatedItemsFilterValuesSchema = z.array(OpsItemRelatedItemsFilterValueSchema)

export type OpsItemRelatedItemsFilterValues = z.infer<typeof OpsItemRelatedItemsFilterValuesSchema>

export const OpsItemRelatedItemsFilterOperatorSchema = z.literal('Equal')

export type OpsItemRelatedItemsFilterOperator = z.infer<
  typeof OpsItemRelatedItemsFilterOperatorSchema
>

export const OpsItemRelatedItemsFilterSchema = z
  .object({
    Key: z.intersection(
      OpsItemRelatedItemsFilterKeySchema,
      z
        .any()
        .meta({
          description:
            'The name of the filter key. Supported values include <code>ResourceUri</code>, <code>ResourceType</code>, or <code>AssociationId</code>.',
        }),
    ),
    Values: z.intersection(
      OpsItemRelatedItemsFilterValuesSchema,
      z.any().meta({ description: 'The values for the filter.' }),
    ),
    Operator: z.intersection(
      OpsItemRelatedItemsFilterOperatorSchema,
      z
        .any()
        .meta({
          description:
            'The operator used by the filter call. The only supported operator is <code>EQUAL</code>.',
        }),
    ),
  })
  .meta({ description: 'Describes a filter for a specific list of related-item resources. ' })

export type OpsItemRelatedItemsFilter = z.infer<typeof OpsItemRelatedItemsFilterSchema>

export const OpsItemRelatedItemsFiltersSchema = z.array(OpsItemRelatedItemsFilterSchema)

export type OpsItemRelatedItemsFilters = z.infer<typeof OpsItemRelatedItemsFiltersSchema>

export const OpsItemRelatedItemsMaxResultsSchema = z.int().min(1).max(50)

export type OpsItemRelatedItemsMaxResults = z.infer<typeof OpsItemRelatedItemsMaxResultsSchema>

export const ListOpsItemRelatedItemsRequestSchema = z.object({
  OpsItemId: z
    .intersection(
      OpsItemIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the OpsItem for which you want to list all related-item resources.',
        }),
    )
    .exactOptional(),
  Filters: z
    .intersection(
      OpsItemRelatedItemsFiltersSchema,
      z
        .any()
        .meta({
          description:
            'One or more OpsItem filters. Use a filter to return a more specific list of results. ',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      OpsItemRelatedItemsMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
})

export type ListOpsItemRelatedItemsRequest = z.infer<typeof ListOpsItemRelatedItemsRequestSchema>

export const OpsMetadataSchema = z
  .object({
    ResourceId: z
      .intersection(
        OpsMetadataResourceIdSchema,
        z.any().meta({ description: 'The ID of the Application Manager application.' }),
      )
      .exactOptional(),
    OpsMetadataArn: z
      .intersection(
        OpsMetadataArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the OpsMetadata Object or blob.',
          }),
      )
      .exactOptional(),
    LastModifiedDate: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date the OpsMetadata object was last updated.' }),
      )
      .exactOptional(),
    LastModifiedUser: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The user name who last updated the OpsMetadata object.' }),
      )
      .exactOptional(),
    CreationDate: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date the OpsMetadata objects was created.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Operational metadata for an application in Application Manager.' })

export type OpsMetadata = z.infer<typeof OpsMetadataSchema>

export const OpsMetadataListSchema = z.array(OpsMetadataSchema).min(1).max(50)

export type OpsMetadataList = z.infer<typeof OpsMetadataListSchema>

export const ListOpsMetadataResultSchema = z.object({
  OpsMetadataList: z
    .intersection(
      OpsMetadataListSchema,
      z.any().meta({ description: 'Returns a list of OpsMetadata objects.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. Use this token to get the next set of results.',
        }),
    )
    .exactOptional(),
})

export type ListOpsMetadataResult = z.infer<typeof ListOpsMetadataResultSchema>

export const OpsMetadataFilterKeySchema = z
  .string()
  .regex(/^(?!\s*$).+/)
  .min(1)
  .max(128)

export type OpsMetadataFilterKey = z.infer<typeof OpsMetadataFilterKeySchema>

export const OpsMetadataFilterValueSchema = z.string().min(1).max(1024)

export type OpsMetadataFilterValue = z.infer<typeof OpsMetadataFilterValueSchema>

export const OpsMetadataFilterValueListSchema = z.array(OpsMetadataFilterValueSchema).min(1).max(10)

export type OpsMetadataFilterValueList = z.infer<typeof OpsMetadataFilterValueListSchema>

export const OpsMetadataFilterSchema = z
  .object({
    Key: z.intersection(OpsMetadataFilterKeySchema, z.any().meta({ description: 'A filter key.' })),
    Values: z.intersection(
      OpsMetadataFilterValueListSchema,
      z.any().meta({ description: 'A filter value.' }),
    ),
  })
  .meta({ description: 'A filter to limit the number of OpsMetadata objects displayed.' })

export type OpsMetadataFilter = z.infer<typeof OpsMetadataFilterSchema>

export const OpsMetadataFilterListSchema = z.array(OpsMetadataFilterSchema).min(0).max(10)

export type OpsMetadataFilterList = z.infer<typeof OpsMetadataFilterListSchema>

export const ListOpsMetadataMaxResultsSchema = z.int().min(1).max(50)

export type ListOpsMetadataMaxResults = z.infer<typeof ListOpsMetadataMaxResultsSchema>

export const ListOpsMetadataRequestSchema = z.object({
  Filters: z
    .intersection(
      OpsMetadataFilterListSchema,
      z
        .any()
        .meta({
          description:
            'One or more filters to limit the number of OpsMetadata objects returned by the call.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      ListOpsMetadataMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description: 'A token to start the list. Use this token to get the next set of results.',
        }),
    )
    .exactOptional(),
})

export type ListOpsMetadataRequest = z.infer<typeof ListOpsMetadataRequestSchema>

export const ResourceComplianceSummaryItemSchema = z
  .object({
    ComplianceType: z
      .intersection(ComplianceTypeNameSchema, z.any().meta({ description: 'The compliance type.' }))
      .exactOptional(),
    ResourceType: z
      .intersection(
        ComplianceResourceTypeSchema,
        z.any().meta({ description: 'The resource type.' }),
      )
      .exactOptional(),
    ResourceId: z
      .intersection(ComplianceResourceIdSchema, z.any().meta({ description: 'The resource ID.' }))
      .exactOptional(),
    Status: z
      .intersection(
        ComplianceStatusSchema,
        z.any().meta({ description: 'The compliance status for the resource.' }),
      )
      .exactOptional(),
    OverallSeverity: z
      .intersection(
        ComplianceSeveritySchema,
        z
          .any()
          .meta({
            description:
              'The highest severity item found for the resource. The resource is compliant for this item.',
          }),
      )
      .exactOptional(),
    ExecutionSummary: z
      .intersection(
        ComplianceExecutionSummarySchema,
        z.any().meta({ description: 'Information about the execution.' }),
      )
      .exactOptional(),
    CompliantSummary: z
      .intersection(
        CompliantSummarySchema,
        z.any().meta({ description: 'A list of items that are compliant for the resource.' }),
      )
      .exactOptional(),
    NonCompliantSummary: z
      .intersection(
        NonCompliantSummarySchema,
        z.any().meta({ description: "A list of items that aren't compliant for the resource." }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Compliance summary information for a specific resource. ' })

export type ResourceComplianceSummaryItem = z.infer<typeof ResourceComplianceSummaryItemSchema>

export const ResourceComplianceSummaryItemListSchema = z.array(ResourceComplianceSummaryItemSchema)

export type ResourceComplianceSummaryItemList = z.infer<
  typeof ResourceComplianceSummaryItemListSchema
>

export const ListResourceComplianceSummariesResultSchema = z.object({
  ResourceComplianceSummaryItems: z
    .intersection(
      ResourceComplianceSummaryItemListSchema,
      z
        .any()
        .meta({
          description:
            'A summary count for specified or targeted managed nodes. Summary count includes information about compliant and non-compliant State Manager associations, patch status, or custom items according to the filter criteria that you specify. ',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. Use this token to get the next set of results.',
        }),
    )
    .exactOptional(),
})

export type ListResourceComplianceSummariesResult = z.infer<
  typeof ListResourceComplianceSummariesResultSchema
>

export const ListResourceComplianceSummariesRequestSchema = z.object({
  Filters: z
    .intersection(
      ComplianceStringFilterListSchema,
      z
        .any()
        .meta({
          description:
            'One or more filters. Use a filter to return a more specific list of results.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description: 'A token to start the list. Use this token to get the next set of results. ',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
    )
    .exactOptional(),
})

export type ListResourceComplianceSummariesRequest = z.infer<
  typeof ListResourceComplianceSummariesRequestSchema
>

export const ResourceDataSyncStateSchema = z.string().min(1).max(64)

export type ResourceDataSyncState = z.infer<typeof ResourceDataSyncStateSchema>

export const ResourceDataSyncSourceWithStateSchema = z
  .object({
    SourceType: z
      .intersection(
        ResourceDataSyncSourceTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of data source for the resource data sync. <code>SourceType</code> is either <code>AwsOrganizations</code> (if an organization is present in Organizations) or <code>singleAccountMultiRegions</code>.',
          }),
      )
      .exactOptional(),
    AwsOrganizationsSource: z
      .intersection(
        ResourceDataSyncAwsOrganizationsSourceSchema,
        z
          .any()
          .meta({
            description:
              'The field name in <code>SyncSource</code> for the <code>ResourceDataSyncAwsOrganizationsSource</code> type.',
          }),
      )
      .exactOptional(),
    SourceRegions: z
      .intersection(
        ResourceDataSyncSourceRegionListSchema,
        z
          .any()
          .meta({
            description:
              'The <code>SyncSource</code> Amazon Web Services Regions included in the resource data sync.',
          }),
      )
      .exactOptional(),
    IncludeFutureRegions: z
      .intersection(
        ResourceDataSyncIncludeFutureRegionsSchema,
        z
          .any()
          .meta({
            description:
              'Whether to automatically synchronize and aggregate data from new Amazon Web Services Regions when those Regions come online.',
          }),
      )
      .exactOptional(),
    State: z
      .intersection(
        ResourceDataSyncStateSchema,
        z
          .any()
          .meta({
            description:
              "<p>The data type name for including resource data sync state. There are four sync states:</p> <p> <code>OrganizationNotExists</code>: Your organization doesn't exist.</p> <p> <code>NoPermissions</code>: The system can't locate the service-linked role. This role is automatically created when a user creates a resource data sync in Explorer.</p> <p> <code>InvalidOrganizationalUnit</code>: You specified or selected an invalid unit in the resource data sync configuration.</p> <p> <code>TrustedAccessDisabled</code>: You disabled Systems Manager access in the organization in Organizations.</p>",
          }),
      )
      .exactOptional(),
    EnableAllOpsDataSources: z
      .intersection(
        ResourceDataSyncEnableAllOpsDataSourcesSchema,
        z
          .any()
          .meta({
            description:
              'When you create a resource data sync, if you choose one of the Organizations options, then Systems Manager automatically enables all OpsData sources in the selected Amazon Web Services Regions for all Amazon Web Services accounts in your organization (or in the selected organization units). For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/Explorer-resouce-data-sync-multiple-accounts-and-regions.html">About multiple account and Region resource data syncs</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>The data type name for including resource data sync state. There are four sync states:</p> <p> <code>OrganizationNotExists</code> (Your organization doesn't exist)</p> <p> <code>NoPermissions</code> (The system can't locate the service-linked role. This role is automatically created when a user creates a resource data sync in Amazon Web Services Systems Manager Explorer.)</p> <p> <code>InvalidOrganizationalUnit</code> (You specified or selected an invalid unit in the resource data sync configuration.)</p> <p> <code>TrustedAccessDisabled</code> (You disabled Systems Manager access in the organization in Organizations.)</p>",
  })

export type ResourceDataSyncSourceWithState = z.infer<typeof ResourceDataSyncSourceWithStateSchema>

export const LastResourceDataSyncTimeSchema = z.iso.datetime({ offset: true })

export type LastResourceDataSyncTime = z.infer<typeof LastResourceDataSyncTimeSchema>

export const LastSuccessfulResourceDataSyncTimeSchema = z.iso.datetime({ offset: true })

export type LastSuccessfulResourceDataSyncTime = z.infer<
  typeof LastSuccessfulResourceDataSyncTimeSchema
>

export const ResourceDataSyncLastModifiedTimeSchema = z.iso.datetime({ offset: true })

export type ResourceDataSyncLastModifiedTime = z.infer<
  typeof ResourceDataSyncLastModifiedTimeSchema
>

export const LastResourceDataSyncStatusSchema = z.enum(['Successful', 'Failed', 'InProgress'])

export type LastResourceDataSyncStatus = z.infer<typeof LastResourceDataSyncStatusSchema>

export const ResourceDataSyncCreatedTimeSchema = z.iso.datetime({ offset: true })

export type ResourceDataSyncCreatedTime = z.infer<typeof ResourceDataSyncCreatedTimeSchema>

export const LastResourceDataSyncMessageSchema = z.string()

export type LastResourceDataSyncMessage = z.infer<typeof LastResourceDataSyncMessageSchema>

export const ResourceDataSyncItemSchema = z
  .object({
    SyncName: z
      .intersection(
        ResourceDataSyncNameSchema,
        z.any().meta({ description: 'The name of the resource data sync.' }),
      )
      .exactOptional(),
    SyncType: z
      .intersection(
        ResourceDataSyncTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of resource data sync. If <code>SyncType</code> is <code>SyncToDestination</code>, then the resource data sync synchronizes data to an S3 bucket. If the <code>SyncType</code> is <code>SyncFromSource</code> then the resource data sync synchronizes data from Organizations or from multiple Amazon Web Services Regions.',
          }),
      )
      .exactOptional(),
    SyncSource: z
      .intersection(
        ResourceDataSyncSourceWithStateSchema,
        z
          .any()
          .meta({ description: 'Information about the source where the data was synchronized. ' }),
      )
      .exactOptional(),
    S3Destination: z
      .intersection(
        ResourceDataSyncS3DestinationSchema,
        z.any().meta({ description: 'Configuration information for the target S3 bucket.' }),
      )
      .exactOptional(),
    LastSyncTime: z
      .intersection(
        LastResourceDataSyncTimeSchema,
        z.any().meta({ description: 'The last time the configuration attempted to sync (UTC).' }),
      )
      .exactOptional(),
    LastSuccessfulSyncTime: z
      .intersection(
        LastSuccessfulResourceDataSyncTimeSchema,
        z
          .any()
          .meta({
            description:
              'The last time the sync operations returned a status of <code>SUCCESSFUL</code> (UTC).',
          }),
      )
      .exactOptional(),
    SyncLastModifiedTime: z
      .intersection(
        ResourceDataSyncLastModifiedTimeSchema,
        z.any().meta({ description: 'The date and time the resource data sync was changed. ' }),
      )
      .exactOptional(),
    LastStatus: z
      .intersection(
        LastResourceDataSyncStatusSchema,
        z.any().meta({ description: 'The status reported by the last sync.' }),
      )
      .exactOptional(),
    SyncCreatedTime: z
      .intersection(
        ResourceDataSyncCreatedTimeSchema,
        z.any().meta({ description: 'The date and time the configuration was created (UTC).' }),
      )
      .exactOptional(),
    LastSyncStatusMessage: z
      .intersection(
        LastResourceDataSyncMessageSchema,
        z.any().meta({ description: 'The status message details reported by the last sync.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about a resource data sync configuration, including its current status and last successful sync.',
  })

export type ResourceDataSyncItem = z.infer<typeof ResourceDataSyncItemSchema>

export const ResourceDataSyncItemListSchema = z.array(ResourceDataSyncItemSchema)

export type ResourceDataSyncItemList = z.infer<typeof ResourceDataSyncItemListSchema>

export const ListResourceDataSyncResultSchema = z.object({
  ResourceDataSyncItems: z
    .intersection(
      ResourceDataSyncItemListSchema,
      z
        .any()
        .meta({
          description:
            'A list of your current resource data sync configurations and their statuses.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. Use this token to get the next set of results.',
        }),
    )
    .exactOptional(),
})

export type ListResourceDataSyncResult = z.infer<typeof ListResourceDataSyncResultSchema>

export const ListResourceDataSyncRequestSchema = z.object({
  SyncType: z
    .intersection(
      ResourceDataSyncTypeSchema,
      z
        .any()
        .meta({
          description:
            'View a list of resource data syncs according to the sync type. Specify <code>SyncToDestination</code> to view resource data syncs that synchronize data to an Amazon S3 bucket. Specify <code>SyncFromSource</code> to view resource data syncs from Organizations or from multiple Amazon Web Services Regions.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description: 'A token to start the list. Use this token to get the next set of results. ',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
    )
    .exactOptional(),
})

export type ListResourceDataSyncRequest = z.infer<typeof ListResourceDataSyncRequestSchema>

export const ListTagsForResourceResultSchema = z.object({
  TagList: z
    .intersection(TagListSchema, z.any().meta({ description: 'A list of tags.' }))
    .exactOptional(),
})

export type ListTagsForResourceResult = z.infer<typeof ListTagsForResourceResultSchema>

export const ListTagsForResourceRequestSchema = z.object({
  ResourceType: z.intersection(
    ResourceTypeForTaggingSchema,
    z.any().meta({ description: 'Returns a list of tags for a specific resource type.' }),
  ),
  ResourceId: z.intersection(
    ResourceIdSchema,
    z.any().meta({ description: 'The resource ID for which you want to see a list of tags.' }),
  ),
})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const ModifyDocumentPermissionResponseSchema = z.object({})

export type ModifyDocumentPermissionResponse = z.infer<
  typeof ModifyDocumentPermissionResponseSchema
>

export const ModifyDocumentPermissionRequestSchema = z.object({
  Name: z.intersection(
    DocumentNameSchema,
    z.any().meta({ description: 'The name of the document that you want to share.' }),
  ),
  PermissionType: z.intersection(
    DocumentPermissionTypeSchema,
    z
      .any()
      .meta({
        description:
          'The permission type for the document. The permission type can be <i>Share</i>.',
      }),
  ),
  AccountIdsToAdd: z
    .intersection(
      AccountIdListSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services users that should have access to the document. The account IDs can either be a group of account IDs or <i>All</i>.',
        }),
    )
    .exactOptional(),
  AccountIdsToRemove: z
    .intersection(
      AccountIdListSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services users that should no longer have access to the document. The Amazon Web Services user can either be a group of account IDs or <i>All</i>. This action has a higher priority than <i>AccountIdsToAdd</i>. If you specify an ID to add and the same ID to remove, the system removes access to the document.',
        }),
    )
    .exactOptional(),
  SharedDocumentVersion: z
    .intersection(
      SharedDocumentVersionSchema,
      z
        .any()
        .meta({
          description:
            "(Optional) The version of the document to share. If it isn't specified, the system choose the <code>Default</code> version to share.",
        }),
    )
    .exactOptional(),
})

export type ModifyDocumentPermissionRequest = z.infer<typeof ModifyDocumentPermissionRequestSchema>

export const DocumentPermissionLimitSchema = z.any()

export type DocumentPermissionLimit = z.infer<typeof DocumentPermissionLimitSchema>

export const PutComplianceItemsResultSchema = z.object({})

export type PutComplianceItemsResult = z.infer<typeof PutComplianceItemsResultSchema>

export const ComplianceItemEntrySchema = z
  .object({
    Id: z
      .intersection(
        ComplianceItemIdSchema,
        z
          .any()
          .meta({
            description:
              'The compliance item ID. For example, if the compliance item is a Windows patch, the ID could be the number of the KB article.',
          }),
      )
      .exactOptional(),
    Title: z
      .intersection(
        ComplianceItemTitleSchema,
        z
          .any()
          .meta({
            description:
              'The title of the compliance item. For example, if the compliance item is a Windows patch, the title could be the title of the KB article for the patch; for example: Security Update for Active Directory Federation Services. ',
          }),
      )
      .exactOptional(),
    Severity: z.intersection(
      ComplianceSeveritySchema,
      z
        .any()
        .meta({
          description:
            'The severity of the compliance status. Severity can be one of the following: Critical, High, Medium, Low, Informational, Unspecified.',
        }),
    ),
    Status: z.intersection(
      ComplianceStatusSchema,
      z
        .any()
        .meta({
          description:
            'The status of the compliance item. An item is either COMPLIANT or NON_COMPLIANT.',
        }),
    ),
    Details: z
      .intersection(
        ComplianceItemDetailsSchema,
        z.any().meta({ description: 'A "Key": "Value" tag combination for the compliance item.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a compliance item.' })

export type ComplianceItemEntry = z.infer<typeof ComplianceItemEntrySchema>

export const ComplianceItemEntryListSchema = z.array(ComplianceItemEntrySchema).min(0).max(10000)

export type ComplianceItemEntryList = z.infer<typeof ComplianceItemEntryListSchema>

export const ComplianceItemContentHashSchema = z.string().max(256)

export type ComplianceItemContentHash = z.infer<typeof ComplianceItemContentHashSchema>

export const ComplianceUploadTypeSchema = z.enum(['COMPLETE', 'PARTIAL'])

export type ComplianceUploadType = z.infer<typeof ComplianceUploadTypeSchema>

export const PutComplianceItemsRequestSchema = z.object({
  ResourceId: z.intersection(
    ComplianceResourceIdSchema,
    z
      .any()
      .meta({
        description: 'Specify an ID for this resource. For a managed node, this is the node ID.',
      }),
  ),
  ResourceType: z.intersection(
    ComplianceResourceTypeSchema,
    z
      .any()
      .meta({
        description:
          'Specify the type of resource. <code>ManagedInstance</code> is currently the only supported resource type.',
      }),
  ),
  ComplianceType: z.intersection(
    ComplianceTypeNameSchema,
    z
      .any()
      .meta({
        description:
          'Specify the compliance type. For example, specify Association (for a State Manager association), Patch, or Custom:<code>string</code>.',
      }),
  ),
  ExecutionSummary: z.intersection(
    ComplianceExecutionSummarySchema,
    z
      .any()
      .meta({
        description:
          "A summary of the call execution that includes an execution ID, the type of execution (for example, <code>Command</code>), and the date/time of the execution using a datetime object that is saved in the following format: yyyy-MM-dd'T'HH:mm:ss'Z'.",
      }),
  ),
  Items: z.intersection(
    ComplianceItemEntryListSchema,
    z
      .any()
      .meta({
        description:
          'Information about the compliance as defined by the resource type. For example, for a patch compliance type, <code>Items</code> includes information about the PatchSeverity, Classification, and so on.',
      }),
  ),
  ItemContentHash: z
    .intersection(
      ComplianceItemContentHashSchema,
      z
        .any()
        .meta({
          description:
            'MD5 or SHA-256 content hash. The content hash is used to determine if existing information should be overwritten or ignored. If the content hashes match, the request to put compliance information is ignored.',
        }),
    )
    .exactOptional(),
  UploadType: z
    .intersection(
      ComplianceUploadTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The mode for uploading compliance items. You can specify <code>COMPLETE</code> or <code>PARTIAL</code>. In <code>COMPLETE</code> mode, the system overwrites all existing compliance information for the resource. You must provide a full list of compliance items each time you send the request.</p> <p>In <code>PARTIAL</code> mode, the system overwrites compliance information for a specific association. The association must be configured with <code>SyncCompliance</code> set to <code>MANUAL</code>. By default, all requests use <code>COMPLETE</code> mode.</p> <note> <p>This attribute is only valid for association compliance.</p> </note>',
        }),
    )
    .exactOptional(),
})

export type PutComplianceItemsRequest = z.infer<typeof PutComplianceItemsRequestSchema>

export const InvalidItemContentExceptionSchema = z.any()

export type InvalidItemContentException = z.infer<typeof InvalidItemContentExceptionSchema>

export const TotalSizeLimitExceededExceptionSchema = z.any()

export type TotalSizeLimitExceededException = z.infer<typeof TotalSizeLimitExceededExceptionSchema>

export const ItemSizeLimitExceededExceptionSchema = z.any()

export type ItemSizeLimitExceededException = z.infer<typeof ItemSizeLimitExceededExceptionSchema>

export const ComplianceTypeCountLimitExceededExceptionSchema = z.any()

export type ComplianceTypeCountLimitExceededException = z.infer<
  typeof ComplianceTypeCountLimitExceededExceptionSchema
>

export const PutInventoryMessageSchema = z.string()

export type PutInventoryMessage = z.infer<typeof PutInventoryMessageSchema>

export const PutInventoryResultSchema = z.object({
  Message: z
    .intersection(
      PutInventoryMessageSchema,
      z.any().meta({ description: 'Information about the request.' }),
    )
    .exactOptional(),
})

export type PutInventoryResult = z.infer<typeof PutInventoryResultSchema>

export const InventoryItemContentContextSchema = z.record(z.string(), AttributeValueSchema)

export type InventoryItemContentContext = z.infer<typeof InventoryItemContentContextSchema>

export const InventoryItemSchema = z
  .object({
    TypeName: z.intersection(
      InventoryItemTypeNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the inventory type. Default inventory item type names start with <code>AWS</code>. Custom inventory type names will start with Custom. Default inventory item types include the following: <code>AWS:AWSComponent</code>, <code>AWS:Application</code>, <code>AWS:InstanceInformation</code>, <code>AWS:Network</code>, and <code>AWS:WindowsUpdate</code>.',
        }),
    ),
    SchemaVersion: z.intersection(
      InventoryItemSchemaVersionSchema,
      z.any().meta({ description: 'The schema version for the inventory item.' }),
    ),
    CaptureTime: z.intersection(
      InventoryItemCaptureTimeSchema,
      z.any().meta({ description: 'The time the inventory information was collected.' }),
    ),
    ContentHash: z
      .intersection(
        InventoryItemContentHashSchema,
        z
          .any()
          .meta({
            description:
              "MD5 hash of the inventory item type contents. The content hash is used to determine whether to update inventory information. The PutInventory API doesn't update the inventory item type contents if the MD5 hash hasn't changed since last update. ",
          }),
      )
      .exactOptional(),
    Content: z
      .intersection(
        InventoryItemEntryListSchema,
        z.any().meta({ description: 'The inventory data of the inventory type.' }),
      )
      .exactOptional(),
    Context: z
      .intersection(
        InventoryItemContentContextSchema,
        z
          .any()
          .meta({
            description:
              'A map of associated properties for a specified inventory type. For example, with this attribute, you can specify the <code>ExecutionId</code>, <code>ExecutionType</code>, <code>ComplianceType</code> properties of the <code>AWS:ComplianceItem</code> type.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Information collected from managed nodes based on your inventory policy document',
  })

export type InventoryItem = z.infer<typeof InventoryItemSchema>

export const InventoryItemListSchema = z.array(InventoryItemSchema).min(1).max(30)

export type InventoryItemList = z.infer<typeof InventoryItemListSchema>

export const PutInventoryRequestSchema = z.object({
  InstanceId: z.intersection(
    InstanceIdSchema,
    z
      .any()
      .meta({ description: 'An managed node ID where you want to add or update inventory items.' }),
  ),
  Items: z.intersection(
    InventoryItemListSchema,
    z
      .any()
      .meta({
        description: 'The inventory items that you want to add or update on managed nodes.',
      }),
  ),
})

export type PutInventoryRequest = z.infer<typeof PutInventoryRequestSchema>

export const ItemContentMismatchExceptionSchema = z.any()

export type ItemContentMismatchException = z.infer<typeof ItemContentMismatchExceptionSchema>

export const CustomSchemaCountLimitExceededExceptionSchema = z.any()

export type CustomSchemaCountLimitExceededException = z.infer<
  typeof CustomSchemaCountLimitExceededExceptionSchema
>

export const UnsupportedInventorySchemaVersionExceptionSchema = z.any()

export type UnsupportedInventorySchemaVersionException = z.infer<
  typeof UnsupportedInventorySchemaVersionExceptionSchema
>

export const UnsupportedInventoryItemContextExceptionSchema = z.any()

export type UnsupportedInventoryItemContextException = z.infer<
  typeof UnsupportedInventoryItemContextExceptionSchema
>

export const InvalidInventoryItemContextExceptionSchema = z.any()

export type InvalidInventoryItemContextException = z.infer<
  typeof InvalidInventoryItemContextExceptionSchema
>

export const SubTypeCountLimitExceededExceptionSchema = z.any()

export type SubTypeCountLimitExceededException = z.infer<
  typeof SubTypeCountLimitExceededExceptionSchema
>

export const PutParameterResultSchema = z.object({
  Version: z
    .intersection(
      PSParameterVersionSchema,
      z
        .any()
        .meta({
          description:
            "The new version number of a parameter. If you edit a parameter value, Parameter Store automatically creates a new version and assigns this new version a unique ID. You can reference a parameter version ID in API operations or in Systems Manager documents (SSM documents). By default, if you don't specify a specific version, the system returns the latest parameter value when a parameter is called.",
        }),
    )
    .exactOptional(),
  Tier: z
    .intersection(
      ParameterTierSchema,
      z.any().meta({ description: 'The tier assigned to the parameter.' }),
    )
    .exactOptional(),
})

export type PutParameterResult = z.infer<typeof PutParameterResultSchema>

export const ParameterPoliciesSchema = z.string().min(1).max(4096)

export type ParameterPolicies = z.infer<typeof ParameterPoliciesSchema>

export const PutParameterRequestSchema = z.object({
  Name: z.intersection(
    PSParameterNameSchema,
    z
      .any()
      .meta({
        description:
          '<p>The fully qualified name of the parameter that you want to add to the system. The fully qualified name includes the complete hierarchy of the parameter path and name. For parameters in a hierarchy, you must include a leading forward slash character (/) when you create or reference a parameter. For example: <code>/Dev/DBServer/MySQL/db-string13</code> </p> <p>Naming Constraints:</p> <ul> <li> <p>Parameter names are case sensitive.</p> </li> <li> <p>A parameter name must be unique within an Amazon Web Services Region</p> </li> <li> <p>A parameter name can\'t be prefixed with "<code>aws</code>" or "<code>ssm</code>" (case-insensitive).</p> </li> <li> <p>Parameter names can include only the following symbols and letters: <code>a-zA-Z0-9_.-</code> </p> <p>In addition, the slash character ( / ) is used to delineate hierarchies in parameter names. For example: <code>/Dev/Production/East/Project-ABC/MyParameter</code> </p> </li> <li> <p>A parameter name can\'t include spaces.</p> </li> <li> <p>Parameter hierarchies are limited to a maximum depth of fifteen levels.</p> </li> </ul> <p>For additional information about valid values for parameter names, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-su-create.html">Creating Systems Manager parameters</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> <note> <p>The maximum length constraint of 2048 characters listed below includes 1037 characters reserved for internal use by Systems Manager. The maximum length for a parameter name that you create is 1011 characters. This includes the characters in the ARN that precede the name you specify, such as <code>arn:aws:ssm:us-east-2:111122223333:parameter/</code>.</p> </note>',
      }),
  ),
  Description: z
    .intersection(
      ParameterDescriptionSchema,
      z
        .any()
        .meta({
          description:
            "<p>Information about the parameter that you want to add to the system. Optional but recommended.</p> <important> <p>Don't enter personally identifiable information in this field.</p> </important>",
        }),
    )
    .exactOptional(),
  Value: z.intersection(
    PSParameterValueSchema,
    z
      .any()
      .meta({
        description:
          "<p>The parameter value that you want to add to the system. Standard parameters have a value limit of 4 KB. Advanced parameters have a value limit of 8 KB.</p> <note> <p>Parameters can't be referenced or nested in the values of other parameters. You can't include <code>{{}}</code> or <code>{{ssm:<i>parameter-name</i>}}</code> in a parameter value.</p> </note>",
      }),
  ),
  Type: z
    .intersection(
      ParameterTypeSchema,
      z
        .any()
        .meta({
          description:
            "<p>The type of parameter that you want to add to the system.</p> <note> <p> <code>SecureString</code> isn't currently supported for CloudFormation templates.</p> </note> <p>Items in a <code>StringList</code> must be separated by a comma (,). You can't use other punctuation or special character to escape items in the list. If you have a parameter value that requires a comma, then use the <code>String</code> data type.</p> <important> <p>Specifying a parameter type isn't required when updating a parameter. You must specify a parameter type when creating a parameter.</p> </important>",
        }),
    )
    .exactOptional(),
  KeyId: z
    .intersection(
      ParameterKeyIdSchema,
      z
        .any()
        .meta({
          description:
            "<p>The Key Management Service (KMS) ID that you want to use to encrypt a parameter. Use a custom key for better security. Required for parameters that use the <code>SecureString</code> data type.</p> <p>If you don't specify a key ID, the system uses the default key associated with your Amazon Web Services account which is not as secure as using a custom key.</p> <ul> <li> <p>To use a custom KMS key, choose the <code>SecureString</code> data type with the <code>Key ID</code> parameter.</p> </li> </ul>",
        }),
    )
    .exactOptional(),
  Overwrite: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description: 'Overwrite an existing parameter. The default value is <code>false</code>.',
        }),
    )
    .exactOptional(),
  AllowedPattern: z
    .intersection(
      AllowedPatternSchema,
      z
        .any()
        .meta({
          description:
            'A regular expression used to validate the parameter value. For example, for String types with values restricted to numbers, you can specify the following: AllowedPattern=^\\d+$ ',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            '<p>Optional metadata that you assign to a resource. Tags enable you to categorize a resource in different ways, such as by purpose, owner, or environment. For example, you might want to tag a Systems Manager parameter to identify the type of resource to which it applies, the environment, or the type of configuration data referenced by the parameter. In this case, you could specify the following key-value pairs:</p> <ul> <li> <p> <code>Key=Resource,Value=S3bucket</code> </p> </li> <li> <p> <code>Key=OS,Value=Windows</code> </p> </li> <li> <p> <code>Key=ParameterType,Value=LicenseKey</code> </p> </li> </ul> <note> <p>To add tags to an existing Systems Manager parameter, use the <a>AddTagsToResource</a> operation.</p> </note>',
        }),
    )
    .exactOptional(),
  Tier: z
    .intersection(
      ParameterTierSchema,
      z
        .any()
        .meta({
          description:
            '<p>The parameter tier to assign to a parameter.</p> <p>Parameter Store offers a standard tier and an advanced tier for parameters. Standard parameters have a content size limit of 4 KB and can\'t be configured to use parameter policies. You can create a maximum of 10,000 standard parameters for each Region in an Amazon Web Services account. Standard parameters are offered at no additional cost. </p> <p>Advanced parameters have a content size limit of 8 KB and can be configured to use parameter policies. You can create a maximum of 100,000 advanced parameters for each Region in an Amazon Web Services account. Advanced parameters incur a charge. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-advanced-parameters.html">Standard and advanced parameter tiers</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> <p>You can change a standard parameter to an advanced parameter any time. But you can\'t revert an advanced parameter to a standard parameter. Reverting an advanced parameter to a standard parameter would result in data loss because the system would truncate the size of the parameter from 8 KB to 4 KB. Reverting would also remove any policies attached to the parameter. Lastly, advanced parameters use a different form of encryption than standard parameters. </p> <p>If you no longer need an advanced parameter, or if you no longer want to incur charges for an advanced parameter, you must delete it and recreate it as a new standard parameter. </p> <p> <b>Using the Default Tier Configuration</b> </p> <p>In <code>PutParameter</code> requests, you can specify the tier to create the parameter in. Whenever you specify a tier in the request, Parameter Store creates or updates the parameter according to that request. However, if you don\'t specify a tier in a request, Parameter Store assigns the tier based on the current Parameter Store default tier configuration.</p> <p>The default tier when you begin using Parameter Store is the standard-parameter tier. If you use the advanced-parameter tier, you can specify one of the following as the default:</p> <ul> <li> <p> <b>Advanced</b>: With this option, Parameter Store evaluates all requests as advanced parameters. </p> </li> <li> <p> <b>Intelligent-Tiering</b>: With this option, Parameter Store evaluates each request to determine if the parameter is standard or advanced. </p> <p>If the request doesn\'t include any options that require an advanced parameter, the parameter is created in the standard-parameter tier. If one or more options requiring an advanced parameter are included in the request, Parameter Store create a parameter in the advanced-parameter tier.</p> <p>This approach helps control your parameter-related costs by always creating standard parameters unless an advanced parameter is necessary. </p> </li> </ul> <p>Options that require an advanced parameter include the following:</p> <ul> <li> <p>The content size of the parameter is more than 4 KB.</p> </li> <li> <p>The parameter uses a parameter policy.</p> </li> <li> <p>More than 10,000 parameters already exist in your Amazon Web Services account in the current Amazon Web Services Region.</p> </li> </ul> <p>For more information about configuring the default tier option, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/ps-default-tier.html">Specifying a default parameter tier</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  Policies: z
    .intersection(
      ParameterPoliciesSchema,
      z
        .any()
        .meta({
          description:
            "<p>One or more policies to apply to a parameter. This operation takes a JSON array. Parameter Store, a capability of Amazon Web Services Systems Manager supports the following policy types:</p> <p>Expiration: This policy deletes the parameter after it expires. When you create the policy, you specify the expiration date. You can update the expiration date and time by updating the policy. Updating the <i>parameter</i> doesn't affect the expiration date and time. When the expiration time is reached, Parameter Store deletes the parameter.</p> <p>ExpirationNotification: This policy initiates an event in Amazon CloudWatch Events that notifies you about the expiration. By using this policy, you can receive notification before or after the expiration time is reached, in units of days or hours.</p> <p>NoChangeNotification: This policy initiates a CloudWatch Events event if a parameter hasn't been modified for a specified period of time. This policy type is useful when, for example, a secret needs to be changed within a period of time, but it hasn't been changed.</p> <p>All existing policies are preserved until you send new policies or an empty policy. For more information about parameter policies, see <a href=\"https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-policies.html\">Assigning parameter policies</a>. </p>",
        }),
    )
    .exactOptional(),
  DataType: z
    .intersection(
      ParameterDataTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The data type for a <code>String</code> parameter. Supported data types include plain text and Amazon Machine Image (AMI) IDs.</p> <p> <b>The following data type values are supported.</b> </p> <ul> <li> <p> <code>text</code> </p> </li> <li> <p> <code>aws:ec2:image</code> </p> </li> <li> <p> <code>aws:ssm:integration</code> </p> </li> </ul> <p>When you create a <code>String</code> parameter and specify <code>aws:ec2:image</code>, Amazon Web Services Systems Manager validates the parameter value is in the required format, such as <code>ami-12345abcdeEXAMPLE</code>, and that the specified AMI is available in your Amazon Web Services account.</p> <note> <p>If the action is successful, the service sends back an HTTP 200 response which indicates a successful <code>PutParameter</code> call for all cases except for data type <code>aws:ec2:image</code>. If you call <code>PutParameter</code> with <code>aws:ec2:image</code> data type, a successful HTTP 200 response does not guarantee that your parameter was successfully created or updated. The <code>aws:ec2:image</code> value is validated asynchronously, and the <code>PutParameter</code> call returns before the validation is complete. If you submit an invalid AMI value, the PutParameter operation will return success, but the asynchronous validation will fail and the parameter will not be created or updated. To monitor whether your <code>aws:ec2:image</code> parameters are created successfully, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-cwe.html">Setting up notifications or trigger actions based on Parameter Store events</a>. For more information about AMI format validation , see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-ec2-aliases.html">Native parameter support for Amazon Machine Image (AMI) IDs</a>. </p> </note>',
        }),
    )
    .exactOptional(),
})

export type PutParameterRequest = z.infer<typeof PutParameterRequestSchema>

export const ParameterLimitExceededSchema = z.any()

export type ParameterLimitExceeded = z.infer<typeof ParameterLimitExceededSchema>

export const ParameterAlreadyExistsSchema = z.any()

export type ParameterAlreadyExists = z.infer<typeof ParameterAlreadyExistsSchema>

export const HierarchyLevelLimitExceededExceptionSchema = z.any()

export type HierarchyLevelLimitExceededException = z.infer<
  typeof HierarchyLevelLimitExceededExceptionSchema
>

export const HierarchyTypeMismatchExceptionSchema = z.any()

export type HierarchyTypeMismatchException = z.infer<typeof HierarchyTypeMismatchExceptionSchema>

export const InvalidAllowedPatternExceptionSchema = z.any()

export type InvalidAllowedPatternException = z.infer<typeof InvalidAllowedPatternExceptionSchema>

export const ParameterMaxVersionLimitExceededSchema = z.any()

export type ParameterMaxVersionLimitExceeded = z.infer<
  typeof ParameterMaxVersionLimitExceededSchema
>

export const ParameterPatternMismatchExceptionSchema = z.any()

export type ParameterPatternMismatchException = z.infer<
  typeof ParameterPatternMismatchExceptionSchema
>

export const UnsupportedParameterTypeSchema = z.any()

export type UnsupportedParameterType = z.infer<typeof UnsupportedParameterTypeSchema>

export const PoliciesLimitExceededExceptionSchema = z.any()

export type PoliciesLimitExceededException = z.infer<typeof PoliciesLimitExceededExceptionSchema>

export const InvalidPolicyTypeExceptionSchema = z.any()

export type InvalidPolicyTypeException = z.infer<typeof InvalidPolicyTypeExceptionSchema>

export const InvalidPolicyAttributeExceptionSchema = z.any()

export type InvalidPolicyAttributeException = z.infer<typeof InvalidPolicyAttributeExceptionSchema>

export const IncompatiblePolicyExceptionSchema = z.any()

export type IncompatiblePolicyException = z.infer<typeof IncompatiblePolicyExceptionSchema>

export const PutResourcePolicyResponseSchema = z.object({
  PolicyId: z
    .intersection(
      PolicyIdSchema,
      z
        .any()
        .meta({
          description:
            'The policy ID. To update a policy, you must specify <code>PolicyId</code> and <code>PolicyHash</code>.',
        }),
    )
    .exactOptional(),
  PolicyHash: z
    .intersection(
      PolicyHashSchema,
      z.any().meta({ description: 'ID of the current policy version.' }),
    )
    .exactOptional(),
})

export type PutResourcePolicyResponse = z.infer<typeof PutResourcePolicyResponseSchema>

export const PutResourcePolicyRequestSchema = z.object({
  ResourceArn: z.intersection(
    ResourceArnStringSchema,
    z
      .any()
      .meta({
        description:
          'Amazon Resource Name (ARN) of the resource to which you want to attach a policy.',
      }),
  ),
  Policy: z.intersection(
    PolicySchema,
    z.any().meta({ description: 'A policy you want to associate with a resource.' }),
  ),
  PolicyId: z
    .intersection(PolicyIdSchema, z.any().meta({ description: 'The policy ID.' }))
    .exactOptional(),
  PolicyHash: z
    .intersection(
      PolicyHashSchema,
      z
        .any()
        .meta({
          description:
            'ID of the current policy version. The hash helps to prevent a situation where multiple users attempt to overwrite a policy. You must provide this hash when updating or deleting a policy.',
        }),
    )
    .exactOptional(),
})

export type PutResourcePolicyRequest = z.infer<typeof PutResourcePolicyRequestSchema>

export const ResourcePolicyLimitExceededExceptionSchema = z.any()

export type ResourcePolicyLimitExceededException = z.infer<
  typeof ResourcePolicyLimitExceededExceptionSchema
>

export const RegisterDefaultPatchBaselineResultSchema = z.object({
  BaselineId: z
    .intersection(
      BaselineIdSchema,
      z.any().meta({ description: 'The ID of the default patch baseline.' }),
    )
    .exactOptional(),
})

export type RegisterDefaultPatchBaselineResult = z.infer<
  typeof RegisterDefaultPatchBaselineResultSchema
>

export const RegisterDefaultPatchBaselineRequestSchema = z.object({
  BaselineId: z.intersection(
    BaselineIdSchema,
    z
      .any()
      .meta({
        description: 'The ID of the patch baseline that should be the default patch baseline.',
      }),
  ),
})

export type RegisterDefaultPatchBaselineRequest = z.infer<
  typeof RegisterDefaultPatchBaselineRequestSchema
>

export const RegisterPatchBaselineForPatchGroupResultSchema = z.object({
  BaselineId: z
    .intersection(
      BaselineIdSchema,
      z
        .any()
        .meta({ description: 'The ID of the patch baseline the patch group was registered with.' }),
    )
    .exactOptional(),
  PatchGroup: z
    .intersection(
      PatchGroupSchema,
      z
        .any()
        .meta({ description: 'The name of the patch group registered with the patch baseline.' }),
    )
    .exactOptional(),
})

export type RegisterPatchBaselineForPatchGroupResult = z.infer<
  typeof RegisterPatchBaselineForPatchGroupResultSchema
>

export const RegisterPatchBaselineForPatchGroupRequestSchema = z.object({
  BaselineId: z.intersection(
    BaselineIdSchema,
    z.any().meta({ description: 'The ID of the patch baseline to register with the patch group.' }),
  ),
  PatchGroup: z.intersection(
    PatchGroupSchema,
    z
      .any()
      .meta({
        description: 'The name of the patch group to be registered with the patch baseline.',
      }),
  ),
})

export type RegisterPatchBaselineForPatchGroupRequest = z.infer<
  typeof RegisterPatchBaselineForPatchGroupRequestSchema
>

export const AlreadyExistsExceptionSchema = z.any()

export type AlreadyExistsException = z.infer<typeof AlreadyExistsExceptionSchema>

export const RegisterTargetWithMaintenanceWindowResultSchema = z.object({
  WindowTargetId: z
    .intersection(
      MaintenanceWindowTargetIdSchema,
      z.any().meta({ description: 'The ID of the target definition in this maintenance window.' }),
    )
    .exactOptional(),
})

export type RegisterTargetWithMaintenanceWindowResult = z.infer<
  typeof RegisterTargetWithMaintenanceWindowResultSchema
>

export const RegisterTargetWithMaintenanceWindowRequestSchema = z.object({
  WindowId: z.intersection(
    MaintenanceWindowIdSchema,
    z
      .any()
      .meta({
        description: 'The ID of the maintenance window the target should be registered with.',
      }),
  ),
  ResourceType: z.intersection(
    MaintenanceWindowResourceTypeSchema,
    z
      .any()
      .meta({ description: 'The type of target being registered with the maintenance window.' }),
  ),
  Targets: z.intersection(
    TargetsSchema,
    z
      .any()
      .meta({
        description:
          '<p>The targets to register with the maintenance window. In other words, the managed nodes to run commands on when the maintenance window runs.</p> <note> <p>If a single maintenance window task is registered with multiple targets, its task invocations occur sequentially and not in parallel. If your task must run on multiple targets at the same time, register a task for each target individually and assign each task the same priority level.</p> </note> <p>You can specify targets using managed node IDs, resource group names, or tags that have been applied to managed nodes.</p> <p> <b>Example 1</b>: Specify managed node IDs</p> <p> <code>Key=InstanceIds,Values=&lt;instance-id-1&gt;,&lt;instance-id-2&gt;,&lt;instance-id-3&gt;</code> </p> <p> <b>Example 2</b>: Use tag key-pairs applied to managed nodes</p> <p> <code>Key=tag:&lt;my-tag-key&gt;,Values=&lt;my-tag-value-1&gt;,&lt;my-tag-value-2&gt;</code> </p> <p> <b>Example 3</b>: Use tag-keys applied to managed nodes</p> <p> <code>Key=tag-key,Values=&lt;my-tag-key-1&gt;,&lt;my-tag-key-2&gt;</code> </p> <p> <b>Example 4</b>: Use resource group names</p> <p> <code>Key=resource-groups:Name,Values=&lt;resource-group-name&gt;</code> </p> <p> <b>Example 5</b>: Use filters for resource group types</p> <p> <code>Key=resource-groups:ResourceTypeFilters,Values=&lt;resource-type-1&gt;,&lt;resource-type-2&gt;</code> </p> <note> <p>For <code>Key=resource-groups:ResourceTypeFilters</code>, specify resource types in the following format</p> <p> <code>Key=resource-groups:ResourceTypeFilters,Values=AWS::EC2::INSTANCE,AWS::EC2::VPC</code> </p> </note> <p>For more information about these examples formats, including the best use case for each one, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/mw-cli-tutorial-targets-examples.html">Examples: Register targets with a maintenance window</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
      }),
  ),
  OwnerInformation: z
    .intersection(
      OwnerInformationSchema,
      z
        .any()
        .meta({
          description:
            'User-provided value that will be included in any Amazon CloudWatch Events events raised while running tasks for these targets in this maintenance window.',
        }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      MaintenanceWindowNameSchema,
      z.any().meta({ description: 'An optional name for the target.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      MaintenanceWindowDescriptionSchema,
      z.any().meta({ description: 'An optional description for the target.' }),
    )
    .exactOptional(),
  ClientToken: z
    .intersection(
      ClientTokenSchema,
      z.any().meta({ description: 'User-provided idempotency token.' }),
    )
    .exactOptional(),
})

export type RegisterTargetWithMaintenanceWindowRequest = z.infer<
  typeof RegisterTargetWithMaintenanceWindowRequestSchema
>

export const RegisterTaskWithMaintenanceWindowResultSchema = z.object({
  WindowTaskId: z
    .intersection(
      MaintenanceWindowTaskIdSchema,
      z.any().meta({ description: 'The ID of the task in the maintenance window.' }),
    )
    .exactOptional(),
})

export type RegisterTaskWithMaintenanceWindowResult = z.infer<
  typeof RegisterTaskWithMaintenanceWindowResultSchema
>

export const RegisterTaskWithMaintenanceWindowRequestSchema = z.object({
  WindowId: z.intersection(
    MaintenanceWindowIdSchema,
    z.any().meta({ description: 'The ID of the maintenance window the task should be added to.' }),
  ),
  Targets: z
    .intersection(
      TargetsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The targets (either managed nodes or maintenance window targets).</p> <note> <p>One or more targets must be specified for maintenance window Run Command-type tasks. Depending on the task, targets are optional for other maintenance window task types (Automation, Lambda, and Step Functions). For more information about running tasks that don\'t specify targets, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/maintenance-windows-targetless-tasks.html">Registering maintenance window tasks without targets</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> </note> <p>Specify managed nodes using the following format: </p> <p> <code>Key=InstanceIds,Values=&lt;instance-id-1&gt;,&lt;instance-id-2&gt;</code> </p> <p>Specify maintenance window targets using the following format:</p> <p> <code>Key=WindowTargetIds,Values=&lt;window-target-id-1&gt;,&lt;window-target-id-2&gt;</code> </p>',
        }),
    )
    .exactOptional(),
  TaskArn: z.intersection(
    MaintenanceWindowTaskArnSchema,
    z.any().meta({ description: 'The ARN of the task to run.' }),
  ),
  ServiceRoleArn: z
    .intersection(
      ServiceRoleSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the IAM service role for Amazon Web Services Systems Manager to assume when running a maintenance window task. If you do not specify a service role ARN, Systems Manager uses your account\'s service-linked role. If no service-linked role for Systems Manager exists in your account, it is created when you run <code>RegisterTaskWithMaintenanceWindow</code>.</p> <p>For more information, see the following topics in the in the <i>Amazon Web Services Systems Manager User Guide</i>:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/using-service-linked-roles.html#slr-permissions">Using service-linked roles for Systems Manager</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-maintenance-permissions.html#maintenance-window-tasks-service-role">Should I use a service-linked role or a custom service role to run maintenance window tasks? </a> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  TaskType: z.intersection(
    MaintenanceWindowTaskTypeSchema,
    z.any().meta({ description: 'The type of task being registered.' }),
  ),
  TaskParameters: z
    .intersection(
      MaintenanceWindowTaskParametersSchema,
      z
        .any()
        .meta({
          description:
            '<p>The parameters that should be passed to the task when it is run.</p> <note> <p> <code>TaskParameters</code> has been deprecated. To specify parameters to pass to a task when it runs, instead use the <code>Parameters</code> option in the <code>TaskInvocationParameters</code> structure. For information about how Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> </note>',
        }),
    )
    .exactOptional(),
  TaskInvocationParameters: z
    .intersection(
      MaintenanceWindowTaskInvocationParametersSchema,
      z
        .any()
        .meta({
          description:
            'The parameters that the task should use during execution. Populate only the fields that match the task type. All other fields should be empty. ',
        }),
    )
    .exactOptional(),
  Priority: z
    .intersection(
      MaintenanceWindowTaskPrioritySchema,
      z
        .any()
        .meta({
          description:
            'The priority of the task in the maintenance window, the lower the number the higher the priority. Tasks in a maintenance window are scheduled in priority order with tasks that have the same priority scheduled in parallel.',
        }),
    )
    .exactOptional(),
  MaxConcurrency: z
    .intersection(
      MaxConcurrencySchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum number of targets this task can be run for, in parallel.</p> <note> <p>Although this element is listed as "Required: No", a value can be omitted only when you are registering or updating a <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/maintenance-windows-targetless-tasks.html">targetless task</a> You must provide a value in all other cases.</p> <p>For maintenance window tasks without a target specified, you can\'t supply a value for this option. Instead, the system inserts a placeholder value of <code>1</code>. This value doesn\'t affect the running of your task.</p> </note>',
        }),
    )
    .exactOptional(),
  MaxErrors: z
    .intersection(
      MaxErrorsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum number of errors allowed before this task stops being scheduled.</p> <note> <p>Although this element is listed as "Required: No", a value can be omitted only when you are registering or updating a <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/maintenance-windows-targetless-tasks.html">targetless task</a> You must provide a value in all other cases.</p> <p>For maintenance window tasks without a target specified, you can\'t supply a value for this option. Instead, the system inserts a placeholder value of <code>1</code>. This value doesn\'t affect the running of your task.</p> </note>',
        }),
    )
    .exactOptional(),
  LoggingInfo: z
    .intersection(
      LoggingInfoSchema,
      z
        .any()
        .meta({
          description:
            '<p>A structure containing information about an Amazon Simple Storage Service (Amazon S3) bucket to write managed node-level logs to. </p> <note> <p> <code>LoggingInfo</code> has been deprecated. To specify an Amazon Simple Storage Service (Amazon S3) bucket to contain logs, instead use the <code>OutputS3BucketName</code> and <code>OutputS3KeyPrefix</code> options in the <code>TaskInvocationParameters</code> structure. For information about how Amazon Web Services Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> </note>',
        }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      MaintenanceWindowNameSchema,
      z.any().meta({ description: 'An optional name for the task.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      MaintenanceWindowDescriptionSchema,
      z.any().meta({ description: 'An optional description for the task.' }),
    )
    .exactOptional(),
  ClientToken: z
    .intersection(
      ClientTokenSchema,
      z.any().meta({ description: 'User-provided idempotency token.' }),
    )
    .exactOptional(),
  CutoffBehavior: z
    .intersection(
      MaintenanceWindowTaskCutoffBehaviorSchema,
      z
        .any()
        .meta({
          description:
            '<p>Indicates whether tasks should continue to run after the cutoff time specified in the maintenance windows is reached. </p> <ul> <li> <p> <code>CONTINUE_TASK</code>: When the cutoff time is reached, any tasks that are running continue. The default value.</p> </li> <li> <p> <code>CANCEL_TASK</code>:</p> <ul> <li> <p>For Automation, Lambda, Step Functions tasks: When the cutoff time is reached, any task invocations that are already running continue, but no new task invocations are started.</p> </li> <li> <p>For Run Command tasks: When the cutoff time is reached, the system sends a <a>CancelCommand</a> operation that attempts to cancel the command associated with the task. However, there is no guarantee that the command will be terminated and the underlying process stopped.</p> </li> </ul> <p>The status for tasks that are not completed is <code>TIMED_OUT</code>.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  AlarmConfiguration: z
    .intersection(
      AlarmConfigurationSchema,
      z
        .any()
        .meta({
          description: 'The CloudWatch alarm you want to apply to your maintenance window task.',
        }),
    )
    .exactOptional(),
})

export type RegisterTaskWithMaintenanceWindowRequest = z.infer<
  typeof RegisterTaskWithMaintenanceWindowRequestSchema
>

export const FeatureNotAvailableExceptionSchema = z.any()

export type FeatureNotAvailableException = z.infer<typeof FeatureNotAvailableExceptionSchema>

export const RemoveTagsFromResourceResultSchema = z.object({})

export type RemoveTagsFromResourceResult = z.infer<typeof RemoveTagsFromResourceResultSchema>

export const KeyListSchema = z.array(TagKeySchema)

export type KeyList = z.infer<typeof KeyListSchema>

export const RemoveTagsFromResourceRequestSchema = z.object({
  ResourceType: z.intersection(
    ResourceTypeForTaggingSchema,
    z
      .any()
      .meta({
        description:
          '<p>The type of resource from which you want to remove a tag.</p> <note> <p>The <code>ManagedInstance</code> type for this API operation is only for on-premises managed nodes. Specify the name of the managed node in the following format: <code>mi-<i>ID_number</i> </code>. For example, <code>mi-1a2b3c4d5e6f</code>.</p> </note>',
      }),
  ),
  ResourceId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ID of the resource from which you want to remove tags. For example:</p> <p>ManagedInstance: mi-012345abcde</p> <p>MaintenanceWindow: mw-012345abcde</p> <p> <code>Automation</code>: <code>example-c160-4567-8519-012345abcde</code> </p> <p>PatchBaseline: pb-012345abcde</p> <p>OpsMetadata object: <code>ResourceID</code> for tagging is created from the Amazon Resource Name (ARN) for the object. Specifically, <code>ResourceID</code> is created from the strings that come after the word <code>opsmetadata</code> in the ARN. For example, an OpsMetadata object with an ARN of <code>arn:aws:ssm:us-east-2:1234567890:opsmetadata/aws/ssm/MyGroup/appmanager</code> has a <code>ResourceID</code> of either <code>aws/ssm/MyGroup/appmanager</code> or <code>/aws/ssm/MyGroup/appmanager</code>.</p> <p>For the Document and Parameter values, use the name of the resource.</p> <note> <p>The <code>ManagedInstance</code> type for this API operation is only for on-premises managed nodes. Specify the name of the managed node in the following format: mi-ID_number. For example, mi-1a2b3c4d5e6f.</p> </note>',
      }),
  ),
  TagKeys: z.intersection(
    KeyListSchema,
    z.any().meta({ description: 'Tag keys that you want to remove from the specified resource.' }),
  ),
})

export type RemoveTagsFromResourceRequest = z.infer<typeof RemoveTagsFromResourceRequestSchema>

export const ResetServiceSettingResultSchema = z
  .object({
    ServiceSetting: z
      .intersection(
        ServiceSettingSchema,
        z
          .any()
          .meta({
            description:
              'The current, effective service setting after calling the ResetServiceSetting API operation.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The result body of the ResetServiceSetting API operation.' })

export type ResetServiceSettingResult = z.infer<typeof ResetServiceSettingResultSchema>

export const ResetServiceSettingRequestSchema = z
  .object({
    SettingId: z.intersection(
      ServiceSettingIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the service setting to reset. The setting ID can be one of the following.</p> <ul> <li> <p> <code>/ssm/managed-instance/default-ec2-instance-management-role</code> </p> </li> <li> <p> <code>/ssm/automation/customer-script-log-destination</code> </p> </li> <li> <p> <code>/ssm/automation/customer-script-log-group-name</code> </p> </li> <li> <p> <code>/ssm/documents/console/public-sharing-permission</code> </p> </li> <li> <p> <code>/ssm/managed-instance/activation-tier</code> </p> </li> <li> <p> <code>/ssm/opsinsights/opscenter</code> </p> </li> <li> <p> <code>/ssm/parameter-store/default-parameter-tier</code> </p> </li> <li> <p> <code>/ssm/parameter-store/high-throughput-enabled</code> </p> </li> </ul>',
        }),
    ),
  })
  .meta({ description: 'The request body of the ResetServiceSetting API operation.' })

export type ResetServiceSettingRequest = z.infer<typeof ResetServiceSettingRequestSchema>

export const TokenValueSchema = z.string().min(0).max(300)

export type TokenValue = z.infer<typeof TokenValueSchema>

export const StreamUrlSchema = z.string()

export type StreamUrl = z.infer<typeof StreamUrlSchema>

export const ResumeSessionResponseSchema = z.object({
  SessionId: z
    .intersection(SessionIdSchema, z.any().meta({ description: 'The ID of the session.' }))
    .exactOptional(),
  TokenValue: z
    .intersection(
      TokenValueSchema,
      z
        .any()
        .meta({
          description:
            'An encrypted token value containing session and caller information. Used to authenticate the connection to the managed node.',
        }),
    )
    .exactOptional(),
  StreamUrl: z
    .intersection(
      StreamUrlSchema,
      z
        .any()
        .meta({
          description:
            '<p>A URL back to SSM Agent on the managed node that the Session Manager client uses to send commands and receive output from the managed node. Format: <code>wss://ssmmessages.<b>region</b>.amazonaws.com/v1/data-channel/<b>session-id</b>?stream=(input|output)</code>.</p> <p> <b>region</b> represents the Region identifier for an Amazon Web Services Region supported by Amazon Web Services Systems Manager, such as <code>us-east-2</code> for the US East (Ohio) Region. For a list of supported <b>region</b> values, see the <b>Region</b> column in <a href="https://docs.aws.amazon.com/general/latest/gr/ssm.html#ssm_region">Systems Manager service endpoints</a> in the <i>Amazon Web Services General Reference</i>.</p> <p> <b>session-id</b> represents the ID of a Session Manager session, such as <code>1a2b3c4dEXAMPLE</code>.</p>',
        }),
    )
    .exactOptional(),
})

export type ResumeSessionResponse = z.infer<typeof ResumeSessionResponseSchema>

export const ResumeSessionRequestSchema = z.object({
  SessionId: z.intersection(
    SessionIdSchema,
    z.any().meta({ description: 'The ID of the disconnected session to resume.' }),
  ),
})

export type ResumeSessionRequest = z.infer<typeof ResumeSessionRequestSchema>

export const SendAutomationSignalResultSchema = z.object({})

export type SendAutomationSignalResult = z.infer<typeof SendAutomationSignalResultSchema>

export const SignalTypeSchema = z.enum(['Approve', 'Reject', 'StartStep', 'StopStep', 'Resume'])

export type SignalType = z.infer<typeof SignalTypeSchema>

export const SendAutomationSignalRequestSchema = z.object({
  AutomationExecutionId: z.intersection(
    AutomationExecutionIdSchema,
    z
      .any()
      .meta({
        description:
          'The unique identifier for an existing Automation execution that you want to send the signal to.',
      }),
  ),
  SignalType: z.intersection(
    SignalTypeSchema,
    z.any().meta({ description: 'The type of signal to send to an Automation execution. ' }),
  ),
  Payload: z
    .intersection(
      AutomationParameterMapSchema,
      z
        .any()
        .meta({
          description:
            '<p>The data sent with the signal. The data schema depends on the type of signal used in the request.</p> <p>For <code>Approve</code> and <code>Reject</code> signal types, the payload is an optional comment that you can send with the signal type. For example:</p> <p> <code>Comment="Looks good"</code> </p> <p>For <code>StartStep</code> and <code>Resume</code> signal types, you must send the name of the Automation step to start or resume as the payload. For example:</p> <p> <code>StepName="step1"</code> </p> <p>For the <code>StopStep</code> signal type, you must send the step execution ID as the payload. For example:</p> <p> <code>StepExecutionId="97fff367-fc5a-4299-aed8-0123456789ab"</code> </p>',
        }),
    )
    .exactOptional(),
})

export type SendAutomationSignalRequest = z.infer<typeof SendAutomationSignalRequestSchema>

export const AutomationStepNotFoundExceptionSchema = z.any()

export type AutomationStepNotFoundException = z.infer<typeof AutomationStepNotFoundExceptionSchema>

export const InvalidAutomationSignalExceptionSchema = z.any()

export type InvalidAutomationSignalException = z.infer<
  typeof InvalidAutomationSignalExceptionSchema
>

export const SendCommandResultSchema = z.object({
  Command: z
    .intersection(
      CommandSchema,
      z
        .any()
        .meta({
          description:
            'The request as it was received by Systems Manager. Also provides the command ID which can be used future references to this request.',
        }),
    )
    .exactOptional(),
})

export type SendCommandResult = z.infer<typeof SendCommandResultSchema>

export const SendCommandRequestSchema = z.object({
  InstanceIds: z
    .intersection(
      InstanceIdListSchema,
      z
        .any()
        .meta({
          description:
            '<p>The IDs of the managed nodes where the command should run. Specifying managed node IDs is most useful when you are targeting a limited number of managed nodes, though you can specify up to 50 IDs.</p> <p>To target a larger number of managed nodes, or if you prefer not to list individual node IDs, we recommend using the <code>Targets</code> option instead. Using <code>Targets</code>, which accepts tag key-value pairs to identify the managed nodes to send commands to, you can a send command to tens, hundreds, or thousands of nodes at once.</p> <p>For more information about how to use targets, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/send-commands-multiple.html">Using targets and rate controls to send commands to a fleet</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  Targets: z
    .intersection(
      TargetsSchema,
      z
        .any()
        .meta({
          description:
            '<p>An array of search criteria that targets managed nodes using a <code>Key,Value</code> combination that you specify. Specifying targets is most useful when you want to send a command to a large number of managed nodes at once. Using <code>Targets</code>, which accepts tag key-value pairs to identify managed nodes, you can send a command to tens, hundreds, or thousands of nodes at once.</p> <p>To send a command to a smaller number of managed nodes, you can use the <code>InstanceIds</code> option instead.</p> <p>For more information about how to use targets, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/send-commands-multiple.html">Sending commands to a fleet</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  DocumentName: z.intersection(
    DocumentARNSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the Amazon Web Services Systems Manager document (SSM document) to run. This can be a public document or a custom document. To run a shared document belonging to another account, specify the document Amazon Resource Name (ARN). For more information about how to use shared documents, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/ssm-using-shared.html">Using shared SSM documents</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> <note> <p>If you specify a document name or ARN that hasn\'t been shared with your account, you receive an <code>InvalidDocument</code> error. </p> </note>',
      }),
  ),
  DocumentVersion: z
    .intersection(
      DocumentVersionSchema,
      z
        .any()
        .meta({
          description:
            '<p>The SSM document version to use in the request. You can specify $DEFAULT, $LATEST, or a specific version number. If you run commands by using the Command Line Interface (Amazon Web Services CLI), then you must escape the first two options by using a backslash. If you specify a version number, then you don\'t need to use the backslash. For example:</p> <p>--document-version "\\$DEFAULT"</p> <p>--document-version "\\$LATEST"</p> <p>--document-version "3"</p>',
        }),
    )
    .exactOptional(),
  DocumentHash: z
    .intersection(
      DocumentHashSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Sha256 or Sha1 hash created by the system when the document was created. </p> <note> <p>Sha1 hashes have been deprecated.</p> </note>',
        }),
    )
    .exactOptional(),
  DocumentHashType: z
    .intersection(
      DocumentHashTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Sha256 or Sha1.</p> <note> <p>Sha1 hashes have been deprecated.</p> </note>',
        }),
    )
    .exactOptional(),
  TimeoutSeconds: z
    .intersection(
      TimeoutSecondsSchema,
      z
        .any()
        .meta({
          description:
            "If this time is reached and the command hasn't already started running, it won't run.",
        }),
    )
    .exactOptional(),
  Comment: z
    .intersection(
      CommentSchema,
      z
        .any()
        .meta({
          description:
            'User-specified information about the command, such as a brief description of what the command should do.',
        }),
    )
    .exactOptional(),
  Parameters: z
    .intersection(
      ParametersSchema,
      z
        .any()
        .meta({
          description: 'The required and optional parameters specified in the document being run.',
        }),
    )
    .exactOptional(),
  OutputS3Region: z
    .intersection(
      S3RegionSchema,
      z
        .any()
        .meta({
          description:
            '(Deprecated) You can no longer specify this parameter. The system ignores it. Instead, Systems Manager automatically determines the Amazon Web Services Region of the S3 bucket.',
        }),
    )
    .exactOptional(),
  OutputS3BucketName: z
    .intersection(
      S3BucketNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the S3 bucket where command execution responses should be stored.',
        }),
    )
    .exactOptional(),
  OutputS3KeyPrefix: z
    .intersection(
      S3KeyPrefixSchema,
      z
        .any()
        .meta({
          description:
            'The directory structure within the S3 bucket where the responses should be stored.',
        }),
    )
    .exactOptional(),
  MaxConcurrency: z
    .intersection(
      MaxConcurrencySchema,
      z
        .any()
        .meta({
          description:
            '(Optional) The maximum number of managed nodes that are allowed to run the command at the same time. You can specify a number such as 10 or a percentage such as 10%. The default value is <code>50</code>. For more information about how to use <code>MaxConcurrency</code>, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/send-commands-multiple.html#send-commands-velocity">Using concurrency controls</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
        }),
    )
    .exactOptional(),
  MaxErrors: z
    .intersection(
      MaxErrorsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of errors allowed without the command failing. When the command fails one more time beyond the value of <code>MaxErrors</code>, the systems stops sending the command to additional targets. You can specify a number like 10 or a percentage like 10%. The default value is <code>0</code>. For more information about how to use <code>MaxErrors</code>, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/send-commands-multiple.html#send-commands-maxerrors">Using error controls</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
        }),
    )
    .exactOptional(),
  ServiceRoleArn: z
    .intersection(
      ServiceRoleSchema,
      z
        .any()
        .meta({
          description:
            '<p>The ARN of the Identity and Access Management (IAM) service role to use to publish Amazon Simple Notification Service (Amazon SNS) notifications for Run Command commands.</p> <p>This role must provide the <code>sns:Publish</code> permission for your notification topic. For information about creating and using this service role, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/monitoring-sns-notifications.html">Monitoring Systems Manager status changes using Amazon SNS notifications</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  NotificationConfig: z
    .intersection(
      NotificationConfigSchema,
      z.any().meta({ description: 'Configurations for sending notifications.' }),
    )
    .exactOptional(),
  CloudWatchOutputConfig: z
    .intersection(
      CloudWatchOutputConfigSchema,
      z
        .any()
        .meta({
          description:
            'Enables Amazon Web Services Systems Manager to send Run Command output to Amazon CloudWatch Logs. Run Command is a capability of Amazon Web Services Systems Manager.',
        }),
    )
    .exactOptional(),
  AlarmConfiguration: z
    .intersection(
      AlarmConfigurationSchema,
      z.any().meta({ description: 'The CloudWatch alarm you want to apply to your command.' }),
    )
    .exactOptional(),
})

export type SendCommandRequest = z.infer<typeof SendCommandRequestSchema>

export const InvalidOutputFolderSchema = z.any()

export type InvalidOutputFolder = z.infer<typeof InvalidOutputFolderSchema>

export const InvalidRoleSchema = z.any()

export type InvalidRole = z.infer<typeof InvalidRoleSchema>

export const InvalidNotificationConfigSchema = z.any()

export type InvalidNotificationConfig = z.infer<typeof InvalidNotificationConfigSchema>

export const StartAssociationsOnceResultSchema = z.object({})

export type StartAssociationsOnceResult = z.infer<typeof StartAssociationsOnceResultSchema>

export const AssociationIdListSchema = z.array(AssociationIdSchema).min(1).max(10)

export type AssociationIdList = z.infer<typeof AssociationIdListSchema>

export const StartAssociationsOnceRequestSchema = z.object({
  AssociationIds: z.intersection(
    AssociationIdListSchema,
    z
      .any()
      .meta({
        description: 'The association IDs that you want to run immediately and only one time.',
      }),
  ),
})

export type StartAssociationsOnceRequest = z.infer<typeof StartAssociationsOnceRequestSchema>

export const InvalidAssociationSchema = z.any()

export type InvalidAssociation = z.infer<typeof InvalidAssociationSchema>

export const StartAutomationExecutionResultSchema = z.object({
  AutomationExecutionId: z
    .intersection(
      AutomationExecutionIdSchema,
      z.any().meta({ description: 'The unique ID of a newly scheduled automation execution.' }),
    )
    .exactOptional(),
})

export type StartAutomationExecutionResult = z.infer<typeof StartAutomationExecutionResultSchema>

export const IdempotencyTokenSchema = z
  .string()
  .regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/)
  .length(36)

export type IdempotencyToken = z.infer<typeof IdempotencyTokenSchema>

export const StartAutomationExecutionRequestSchema = z.object({
  DocumentName: z.intersection(
    DocumentARNSchema,
    z
      .any()
      .meta({
        description:
          'The name of the SSM document to run. This can be a public document or a custom document. To run a shared document belonging to another account, specify the document ARN. For more information about how to use shared documents, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/ssm-using-shared.html">Using shared SSM documents</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
      }),
  ),
  DocumentVersion: z
    .intersection(
      DocumentVersionSchema,
      z
        .any()
        .meta({ description: 'The version of the Automation runbook to use for this execution.' }),
    )
    .exactOptional(),
  Parameters: z
    .intersection(
      AutomationParameterMapSchema,
      z
        .any()
        .meta({
          description:
            'A key-value map of execution parameters, which match the declared parameters in the Automation runbook.',
        }),
    )
    .exactOptional(),
  ClientToken: z
    .intersection(
      IdempotencyTokenSchema,
      z
        .any()
        .meta({
          description:
            "User-provided idempotency token. The token must be unique, is case insensitive, enforces the UUID format, and can't be reused.",
        }),
    )
    .exactOptional(),
  Mode: z
    .intersection(
      ExecutionModeSchema,
      z
        .any()
        .meta({
          description:
            'The execution mode of the automation. Valid modes include the following: Auto and Interactive. The default mode is Auto.',
        }),
    )
    .exactOptional(),
  TargetParameterName: z
    .intersection(
      AutomationParameterKeySchema,
      z
        .any()
        .meta({
          description:
            'The name of the parameter used as the target resource for the rate-controlled execution. Required if you specify targets.',
        }),
    )
    .exactOptional(),
  Targets: z
    .intersection(
      TargetsSchema,
      z
        .any()
        .meta({
          description:
            'A key-value mapping to target resources. Required if you specify TargetParameterName.',
        }),
    )
    .exactOptional(),
  TargetMaps: z
    .intersection(
      TargetMapsSchema,
      z
        .any()
        .meta({
          description:
            "A key-value mapping of document parameters to target resources. Both Targets and TargetMaps can't be specified together.",
        }),
    )
    .exactOptional(),
  MaxConcurrency: z
    .intersection(
      MaxConcurrencySchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of targets allowed to run this task in parallel. You can specify a number, such as 10, or a percentage, such as 10%. The default value is <code>10</code>.',
        }),
    )
    .exactOptional(),
  MaxErrors: z
    .intersection(
      MaxErrorsSchema,
      z
        .any()
        .meta({
          description:
            "<p>The number of errors that are allowed before the system stops running the automation on additional targets. You can specify either an absolute number of errors, for example 10, or a percentage of the target set, for example 10%. If you specify 3, for example, the system stops running the automation when the fourth error is received. If you specify 0, then the system stops running the automation on additional targets after the first error result is returned. If you run an automation on 50 resources and set max-errors to 10%, then the system stops running the automation on additional targets when the sixth error is received.</p> <p>Executions that are already running an automation when max-errors is reached are allowed to complete, but some of these executions may fail as well. If you need to ensure that there won't be more than max-errors failed executions, set max-concurrency to 1 so the executions proceed one at a time.</p>",
        }),
    )
    .exactOptional(),
  TargetLocations: z
    .intersection(
      TargetLocationsSchema,
      z
        .any()
        .meta({
          description:
            'A location is a combination of Amazon Web Services Regions and/or Amazon Web Services accounts where you want to run the automation. Use this operation to start an automation in multiple Amazon Web Services Regions and multiple Amazon Web Services accounts. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-automation-multiple-accounts-and-regions.html">Running Automation workflows in multiple Amazon Web Services Regions and Amazon Web Services accounts</a> in the <i>Amazon Web Services Systems Manager User Guide</i>. ',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            '<p>Optional metadata that you assign to a resource. You can specify a maximum of five tags for an automation. Tags enable you to categorize a resource in different ways, such as by purpose, owner, or environment. For example, you might want to tag an automation to identify an environment or operating system. In this case, you could specify the following key-value pairs:</p> <ul> <li> <p> <code>Key=environment,Value=test</code> </p> </li> <li> <p> <code>Key=OS,Value=Windows</code> </p> </li> </ul> <note> <p>To add tags to an existing automation, use the <a>AddTagsToResource</a> operation.</p> </note>',
        }),
    )
    .exactOptional(),
  AlarmConfiguration: z
    .intersection(
      AlarmConfigurationSchema,
      z.any().meta({ description: 'The CloudWatch alarm you want to apply to your automation.' }),
    )
    .exactOptional(),
})

export type StartAutomationExecutionRequest = z.infer<typeof StartAutomationExecutionRequestSchema>

export const AutomationDefinitionNotFoundExceptionSchema = z.any()

export type AutomationDefinitionNotFoundException = z.infer<
  typeof AutomationDefinitionNotFoundExceptionSchema
>

export const InvalidAutomationExecutionParametersExceptionSchema = z.any()

export type InvalidAutomationExecutionParametersException = z.infer<
  typeof InvalidAutomationExecutionParametersExceptionSchema
>

export const AutomationExecutionLimitExceededExceptionSchema = z.any()

export type AutomationExecutionLimitExceededException = z.infer<
  typeof AutomationExecutionLimitExceededExceptionSchema
>

export const AutomationDefinitionVersionNotFoundExceptionSchema = z.any()

export type AutomationDefinitionVersionNotFoundException = z.infer<
  typeof AutomationDefinitionVersionNotFoundExceptionSchema
>

export const StartChangeRequestExecutionResultSchema = z.object({
  AutomationExecutionId: z
    .intersection(
      AutomationExecutionIdSchema,
      z
        .any()
        .meta({
          description:
            'The unique ID of a runbook workflow operation. (A runbook workflow is a type of Automation operation.) ',
        }),
    )
    .exactOptional(),
})

export type StartChangeRequestExecutionResult = z.infer<
  typeof StartChangeRequestExecutionResultSchema
>

export const ChangeDetailsValueSchema = z.string().min(1).max(32768)

export type ChangeDetailsValue = z.infer<typeof ChangeDetailsValueSchema>

export const StartChangeRequestExecutionRequestSchema = z.object({
  ScheduledTime: z
    .intersection(
      DateTimeSchema,
      z
        .any()
        .meta({
          description:
            "<p>The date and time specified in the change request to run the Automation runbooks.</p> <note> <p>The Automation runbooks specified for the runbook workflow can't run until all required approvals for the change request have been received.</p> </note>",
        }),
    )
    .exactOptional(),
  DocumentName: z.intersection(
    DocumentARNSchema,
    z
      .any()
      .meta({
        description: 'The name of the change template document to run during the runbook workflow.',
      }),
  ),
  DocumentVersion: z
    .intersection(
      DocumentVersionSchema,
      z
        .any()
        .meta({
          description:
            'The version of the change template document to run during the runbook workflow.',
        }),
    )
    .exactOptional(),
  Parameters: z
    .intersection(
      AutomationParameterMapSchema,
      z
        .any()
        .meta({
          description:
            'A key-value map of parameters that match the declared parameters in the change template document.',
        }),
    )
    .exactOptional(),
  ChangeRequestName: z
    .intersection(
      ChangeRequestNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the change request associated with the runbook workflow to be run.',
        }),
    )
    .exactOptional(),
  ClientToken: z
    .intersection(
      IdempotencyTokenSchema,
      z
        .any()
        .meta({
          description:
            "The user-provided idempotency token. The token must be unique, is case insensitive, enforces the UUID format, and can't be reused.",
        }),
    )
    .exactOptional(),
  AutoApprove: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "<p>Indicates whether the change request can be approved automatically without the need for manual approvals.</p> <p>If <code>AutoApprovable</code> is enabled in a change template, then setting <code>AutoApprove</code> to <code>true</code> in <code>StartChangeRequestExecution</code> creates a change request that bypasses approver review.</p> <note> <p>Change Calendar restrictions are not bypassed in this scenario. If the state of an associated calendar is <code>CLOSED</code>, change freeze approvers must still grant permission for this change request to run. If they don't, the change won't be processed until the calendar state is again <code>OPEN</code>. </p> </note>",
        }),
    )
    .exactOptional(),
  Runbooks: z.intersection(
    RunbooksSchema,
    z
      .any()
      .meta({
        description:
          "<p>Information about the Automation runbooks that are run during the runbook workflow.</p> <note> <p>The Automation runbooks specified for the runbook workflow can't run until all required approvals for the change request have been received.</p> </note>",
      }),
  ),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            '<p>Optional metadata that you assign to a resource. You can specify a maximum of five tags for a change request. Tags enable you to categorize a resource in different ways, such as by purpose, owner, or environment. For example, you might want to tag a change request to identify an environment or target Amazon Web Services Region. In this case, you could specify the following key-value pairs:</p> <ul> <li> <p> <code>Key=Environment,Value=Production</code> </p> </li> <li> <p> <code>Key=Region,Value=us-east-2</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  ScheduledEndTime: z
    .intersection(
      DateTimeSchema,
      z
        .any()
        .meta({
          description:
            'The time that the requester expects the runbook workflow related to the change request to complete. The time is an estimate only that the requester provides for reviewers.',
        }),
    )
    .exactOptional(),
  ChangeDetails: z
    .intersection(
      ChangeDetailsValueSchema,
      z
        .any()
        .meta({
          description:
            'User-provided details about the change. If no details are provided, content specified in the <b>Template information</b> section of the associated change template is added.',
        }),
    )
    .exactOptional(),
})

export type StartChangeRequestExecutionRequest = z.infer<
  typeof StartChangeRequestExecutionRequestSchema
>

export const AutomationDefinitionNotApprovedExceptionSchema = z.any()

export type AutomationDefinitionNotApprovedException = z.infer<
  typeof AutomationDefinitionNotApprovedExceptionSchema
>

export const StartSessionResponseSchema = z.object({
  SessionId: z
    .intersection(SessionIdSchema, z.any().meta({ description: 'The ID of the session.' }))
    .exactOptional(),
  TokenValue: z
    .intersection(
      TokenValueSchema,
      z
        .any()
        .meta({
          description:
            "An encrypted token value containing session and caller information. This token is used to authenticate the connection to the managed node, and is valid only long enough to ensure the connection is successful. Never share your session's token.",
        }),
    )
    .exactOptional(),
  StreamUrl: z
    .intersection(
      StreamUrlSchema,
      z
        .any()
        .meta({
          description:
            '<p>A URL back to SSM Agent on the managed node that the Session Manager client uses to send commands and receive output from the node. Format: <code>wss://ssmmessages.<b>region</b>.amazonaws.com/v1/data-channel/<b>session-id</b>?stream=(input|output)</code> </p> <p> <b>region</b> represents the Region identifier for an Amazon Web Services Region supported by Amazon Web Services Systems Manager, such as <code>us-east-2</code> for the US East (Ohio) Region. For a list of supported <b>region</b> values, see the <b>Region</b> column in <a href="https://docs.aws.amazon.com/general/latest/gr/ssm.html#ssm_region">Systems Manager service endpoints</a> in the <i>Amazon Web Services General Reference</i>.</p> <p> <b>session-id</b> represents the ID of a Session Manager session, such as <code>1a2b3c4dEXAMPLE</code>.</p>',
        }),
    )
    .exactOptional(),
})

export type StartSessionResponse = z.infer<typeof StartSessionResponseSchema>

export const SessionManagerParameterValueSchema = z.string().min(1).max(65535)

export type SessionManagerParameterValue = z.infer<typeof SessionManagerParameterValueSchema>

export const SessionManagerParameterValueListSchema = z.array(SessionManagerParameterValueSchema)

export type SessionManagerParameterValueList = z.infer<
  typeof SessionManagerParameterValueListSchema
>

export const SessionManagerParametersSchema = z.record(
  z.string(),
  SessionManagerParameterValueListSchema,
)

export type SessionManagerParameters = z.infer<typeof SessionManagerParametersSchema>

export const StartSessionRequestSchema = z.object({
  Target: z.intersection(
    SessionTargetSchema,
    z.any().meta({ description: 'The managed node to connect to for the session.' }),
  ),
  DocumentName: z
    .intersection(
      DocumentARNSchema,
      z
        .any()
        .meta({
          description:
            'The name of the SSM document you want to use to define the type of session, input parameters, or preferences for the session. For example, <code>SSM-SessionManagerRunShell</code>. You can call the <a>GetDocument</a> API to verify the document exists before attempting to start a session. If no document name is provided, a shell to the managed node is launched by default. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-working-with-sessions-start.html">Start a session</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
        }),
    )
    .exactOptional(),
  Reason: z
    .intersection(
      SessionReasonSchema,
      z
        .any()
        .meta({
          description:
            'The reason for connecting to the instance. This value is included in the details for the Amazon CloudWatch Events event created when you start the session.',
        }),
    )
    .exactOptional(),
  Parameters: z
    .intersection(
      SessionManagerParametersSchema,
      z
        .any()
        .meta({
          description:
            'The values you want to specify for the parameters defined in the Session document.',
        }),
    )
    .exactOptional(),
})

export type StartSessionRequest = z.infer<typeof StartSessionRequestSchema>

export const TargetNotConnectedSchema = z.any()

export type TargetNotConnected = z.infer<typeof TargetNotConnectedSchema>

export const StopAutomationExecutionResultSchema = z.object({})

export type StopAutomationExecutionResult = z.infer<typeof StopAutomationExecutionResultSchema>

export const StopTypeSchema = z.enum(['Complete', 'Cancel'])

export type StopType = z.infer<typeof StopTypeSchema>

export const StopAutomationExecutionRequestSchema = z.object({
  AutomationExecutionId: z.intersection(
    AutomationExecutionIdSchema,
    z.any().meta({ description: 'The execution ID of the Automation to stop.' }),
  ),
  Type: z
    .intersection(
      StopTypeSchema,
      z
        .any()
        .meta({
          description:
            'The stop request type. Valid types include the following: Cancel and Complete. The default type is Cancel.',
        }),
    )
    .exactOptional(),
})

export type StopAutomationExecutionRequest = z.infer<typeof StopAutomationExecutionRequestSchema>

export const InvalidAutomationStatusUpdateExceptionSchema = z.any()

export type InvalidAutomationStatusUpdateException = z.infer<
  typeof InvalidAutomationStatusUpdateExceptionSchema
>

export const TerminateSessionResponseSchema = z.object({
  SessionId: z
    .intersection(
      SessionIdSchema,
      z.any().meta({ description: 'The ID of the session that has been terminated.' }),
    )
    .exactOptional(),
})

export type TerminateSessionResponse = z.infer<typeof TerminateSessionResponseSchema>

export const TerminateSessionRequestSchema = z.object({
  SessionId: z.intersection(
    SessionIdSchema,
    z.any().meta({ description: 'The ID of the session to terminate.' }),
  ),
})

export type TerminateSessionRequest = z.infer<typeof TerminateSessionRequestSchema>

export const UnlabelParameterVersionResultSchema = z.object({
  RemovedLabels: z
    .intersection(
      ParameterLabelListSchema,
      z.any().meta({ description: 'A list of all labels deleted from the parameter.' }),
    )
    .exactOptional(),
  InvalidLabels: z
    .intersection(
      ParameterLabelListSchema,
      z
        .any()
        .meta({ description: "The labels that aren't attached to the given parameter version." }),
    )
    .exactOptional(),
})

export type UnlabelParameterVersionResult = z.infer<typeof UnlabelParameterVersionResultSchema>

export const UnlabelParameterVersionRequestSchema = z.object({
  Name: z.intersection(
    PSParameterNameSchema,
    z
      .any()
      .meta({
        description: 'The name of the parameter from which you want to delete one or more labels.',
      }),
  ),
  ParameterVersion: z.intersection(
    PSParameterVersionSchema,
    z
      .any()
      .meta({
        description:
          "The specific version of the parameter which you want to delete one or more labels from. If it isn't present, the call will fail.",
      }),
  ),
  Labels: z.intersection(
    ParameterLabelListSchema,
    z
      .any()
      .meta({ description: 'One or more labels to delete from the specified parameter version.' }),
  ),
})

export type UnlabelParameterVersionRequest = z.infer<typeof UnlabelParameterVersionRequestSchema>

export const UpdateAssociationResultSchema = z.object({
  AssociationDescription: z
    .intersection(
      AssociationDescriptionSchema,
      z.any().meta({ description: 'The description of the association that was updated.' }),
    )
    .exactOptional(),
})

export type UpdateAssociationResult = z.infer<typeof UpdateAssociationResultSchema>

export const UpdateAssociationRequestSchema = z.object({
  AssociationId: z.intersection(
    AssociationIdSchema,
    z.any().meta({ description: 'The ID of the association you want to update. ' }),
  ),
  Parameters: z
    .intersection(
      ParametersSchema,
      z
        .any()
        .meta({
          description:
            'The parameters you want to update for the association. If you create a parameter using Parameter Store, a capability of Amazon Web Services Systems Manager, you can reference the parameter using <code>{{ssm:parameter-name}}</code>.',
        }),
    )
    .exactOptional(),
  DocumentVersion: z
    .intersection(
      DocumentVersionSchema,
      z
        .any()
        .meta({
          description:
            "<p>The document version you want update for the association. </p> <important> <p>State Manager doesn't support running associations that use a new version of a document if that document is shared from another account. State Manager always runs the <code>default</code> version of a document if shared from another account, even though the Systems Manager console shows that a new version was processed. If you want to run an association using a new version of a document shared form another account, you must set the document version to <code>default</code>.</p> </important>",
        }),
    )
    .exactOptional(),
  ScheduleExpression: z
    .intersection(
      ScheduleExpressionSchema,
      z
        .any()
        .meta({
          description:
            'The cron expression used to schedule the association that you want to update.',
        }),
    )
    .exactOptional(),
  OutputLocation: z
    .intersection(
      InstanceAssociationOutputLocationSchema,
      z
        .any()
        .meta({ description: 'An S3 bucket where you want to store the results of this request.' }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      DocumentARNSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the SSM Command document or Automation runbook that contains the configuration information for the managed node.</p> <p>You can specify Amazon Web Services-predefined documents, documents you created, or a document that is shared with you from another account.</p> <p>For Systems Manager document (SSM document) that are shared with you from other Amazon Web Services accounts, you must specify the complete SSM document ARN, in the following format:</p> <p> <code>arn:aws:ssm:<i>region</i>:<i>account-id</i>:document/<i>document-name</i> </code> </p> <p>For example:</p> <p> <code>arn:aws:ssm:us-east-2:12345678912:document/My-Shared-Document</code> </p> <p>For Amazon Web Services-predefined documents and SSM documents you created in your account, you only need to specify the document name. For example, <code>AWS-ApplyPatchBaseline</code> or <code>My-Document</code>.</p>',
        }),
    )
    .exactOptional(),
  Targets: z
    .intersection(TargetsSchema, z.any().meta({ description: 'The targets of the association.' }))
    .exactOptional(),
  AssociationName: z
    .intersection(
      AssociationNameSchema,
      z.any().meta({ description: 'The name of the association that you want to update.' }),
    )
    .exactOptional(),
  AssociationVersion: z
    .intersection(
      AssociationVersionSchema,
      z
        .any()
        .meta({
          description:
            'This parameter is provided for concurrency control purposes. You must specify the latest association version in the service. If you want to ensure that this request succeeds, either specify <code>$LATEST</code>, or omit this parameter.',
        }),
    )
    .exactOptional(),
  AutomationTargetParameterName: z
    .intersection(
      AutomationTargetParameterNameSchema,
      z
        .any()
        .meta({
          description:
            'Choose the parameter that will define how your automation will branch out. This target is required for associations that use an Automation runbook and target resources by using rate controls. Automation is a capability of Amazon Web Services Systems Manager.',
        }),
    )
    .exactOptional(),
  MaxErrors: z
    .intersection(
      MaxErrorsSchema,
      z
        .any()
        .meta({
          description:
            "<p>The number of errors that are allowed before the system stops sending requests to run the association on additional targets. You can specify either an absolute number of errors, for example 10, or a percentage of the target set, for example 10%. If you specify 3, for example, the system stops sending requests when the fourth error is received. If you specify 0, then the system stops sending requests after the first error is returned. If you run an association on 50 managed nodes and set <code>MaxError</code> to 10%, then the system stops sending the request when the sixth error is received.</p> <p>Executions that are already running an association when <code>MaxErrors</code> is reached are allowed to complete, but some of these executions may fail as well. If you need to ensure that there won't be more than max-errors failed executions, set <code>MaxConcurrency</code> to 1 so that executions proceed one at a time.</p>",
        }),
    )
    .exactOptional(),
  MaxConcurrency: z
    .intersection(
      MaxConcurrencySchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum number of targets allowed to run the association at the same time. You can specify a number, for example 10, or a percentage of the target set, for example 10%. The default value is 100%, which means all targets run the association at the same time.</p> <p>If a new managed node starts and attempts to run an association while Systems Manager is running <code>MaxConcurrency</code> associations, the association is allowed to run. During the next association interval, the new managed node will process its association within the limit specified for <code>MaxConcurrency</code>.</p>',
        }),
    )
    .exactOptional(),
  ComplianceSeverity: z
    .intersection(
      AssociationComplianceSeveritySchema,
      z.any().meta({ description: 'The severity level to assign to the association.' }),
    )
    .exactOptional(),
  SyncCompliance: z
    .intersection(
      AssociationSyncComplianceSchema,
      z
        .any()
        .meta({
          description:
            "<p>The mode for generating association compliance. You can specify <code>AUTO</code> or <code>MANUAL</code>. In <code>AUTO</code> mode, the system uses the status of the association execution to determine the compliance status. If the association execution runs successfully, then the association is <code>COMPLIANT</code>. If the association execution doesn't run successfully, the association is <code>NON-COMPLIANT</code>.</p> <p>In <code>MANUAL</code> mode, you must specify the <code>AssociationId</code> as a parameter for the <a>PutComplianceItems</a> API operation. In this case, compliance data isn't managed by State Manager, a capability of Amazon Web Services Systems Manager. It is managed by your direct call to the <a>PutComplianceItems</a> API operation.</p> <p>By default, all associations use <code>AUTO</code> mode.</p>",
        }),
    )
    .exactOptional(),
  ApplyOnlyAtCronInterval: z
    .intersection(
      ApplyOnlyAtCronIntervalSchema,
      z
        .any()
        .meta({
          description:
            "<p>By default, when you update an association, the system runs it immediately after it is updated and then according to the schedule you specified. Specify this option if you don't want an association to run immediately after you update it. This parameter isn't supported for rate expressions.</p> <p>If you chose this option when you created an association and later you edit that association or you make changes to the SSM document on which that association is based (by using the Documents page in the console), State Manager applies the association at the next specified cron interval. For example, if you chose the <code>Latest</code> version of an SSM document when you created an association and you edit the association by choosing a different document version on the Documents page, State Manager applies the association at the next specified cron interval if you previously selected this option. If this option wasn't selected, State Manager immediately runs the association.</p> <p>You can reset this option. To do so, specify the <code>no-apply-only-at-cron-interval</code> parameter when you update the association from the command line. This parameter forces the association to run immediately after updating it and according to the interval specified.</p>",
        }),
    )
    .exactOptional(),
  CalendarNames: z
    .intersection(
      CalendarNameOrARNListSchema,
      z
        .any()
        .meta({
          description:
            'The names or Amazon Resource Names (ARNs) of the Change Calendar type documents you want to gate your associations under. The associations only run when that change calendar is open. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-change-calendar">Amazon Web Services Systems Manager Change Calendar</a>.',
        }),
    )
    .exactOptional(),
  TargetLocations: z
    .intersection(
      TargetLocationsSchema,
      z
        .any()
        .meta({
          description:
            'A location is a combination of Amazon Web Services Regions and Amazon Web Services accounts where you want to run the association. Use this action to update an association in multiple Regions and multiple accounts.',
        }),
    )
    .exactOptional(),
  ScheduleOffset: z
    .intersection(
      ScheduleOffsetSchema,
      z
        .any()
        .meta({
          description:
            '<p>Number of days to wait after the scheduled day to run an association. For example, if you specified a cron schedule of <code>cron(0 0 ? * THU#2 *)</code>, you could specify an offset of 3 to run the association each Sunday after the second Thursday of the month. For more information about cron schedules for associations, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/reference-cron-and-rate-expressions.html">Reference: Cron and rate expressions for Systems Manager</a> in the <i>Amazon Web Services Systems Manager User Guide</i>. </p> <note> <p>To use offsets, you must specify the <code>ApplyOnlyAtCronInterval</code> parameter. This option tells the system not to run an association immediately after you create it. </p> </note>',
        }),
    )
    .exactOptional(),
  TargetMaps: z
    .intersection(
      TargetMapsSchema,
      z
        .any()
        .meta({
          description:
            "A key-value mapping of document parameters to target resources. Both Targets and TargetMaps can't be specified together.",
        }),
    )
    .exactOptional(),
  AlarmConfiguration: AlarmConfigurationSchema.exactOptional(),
})

export type UpdateAssociationRequest = z.infer<typeof UpdateAssociationRequestSchema>

export const InvalidUpdateSchema = z.any()

export type InvalidUpdate = z.infer<typeof InvalidUpdateSchema>

export const AssociationVersionLimitExceededSchema = z.any()

export type AssociationVersionLimitExceeded = z.infer<typeof AssociationVersionLimitExceededSchema>

export const UpdateAssociationStatusResultSchema = z.object({
  AssociationDescription: z
    .intersection(
      AssociationDescriptionSchema,
      z.any().meta({ description: 'Information about the association.' }),
    )
    .exactOptional(),
})

export type UpdateAssociationStatusResult = z.infer<typeof UpdateAssociationStatusResultSchema>

export const UpdateAssociationStatusRequestSchema = z.object({
  Name: z.intersection(
    DocumentARNSchema,
    z.any().meta({ description: 'The name of the SSM document.' }),
  ),
  InstanceId: z.intersection(
    InstanceIdSchema,
    z.any().meta({ description: 'The managed node ID.' }),
  ),
  AssociationStatus: z.intersection(
    AssociationStatusSchema,
    z.any().meta({ description: 'The association status.' }),
  ),
})

export type UpdateAssociationStatusRequest = z.infer<typeof UpdateAssociationStatusRequestSchema>

export const StatusUnchangedSchema = z.any()

export type StatusUnchanged = z.infer<typeof StatusUnchangedSchema>

export const UpdateDocumentResultSchema = z.object({
  DocumentDescription: z
    .intersection(
      DocumentDescriptionSchema,
      z.any().meta({ description: 'A description of the document that was updated.' }),
    )
    .exactOptional(),
})

export type UpdateDocumentResult = z.infer<typeof UpdateDocumentResultSchema>

export const UpdateDocumentRequestSchema = z.object({
  Content: z.intersection(
    DocumentContentSchema,
    z.any().meta({ description: 'A valid JSON or YAML string.' }),
  ),
  Attachments: z
    .intersection(
      AttachmentsSourceListSchema,
      z
        .any()
        .meta({
          description:
            'A list of key-value pairs that describe attachments to a version of a document.',
        }),
    )
    .exactOptional(),
  Name: z.intersection(
    DocumentNameSchema,
    z.any().meta({ description: 'The name of the SSM document that you want to update.' }),
  ),
  DisplayName: z
    .intersection(
      DocumentDisplayNameSchema,
      z
        .any()
        .meta({
          description:
            "The friendly name of the SSM document that you want to update. This value can differ for each version of the document. If you don't specify a value for this parameter in your request, the existing value is applied to the new document version.",
        }),
    )
    .exactOptional(),
  VersionName: z
    .intersection(
      DocumentVersionNameSchema,
      z
        .any()
        .meta({
          description:
            'An optional field specifying the version of the artifact you are updating with the document. For example, "Release 12, Update 6". This value is unique across all versions of a document, and can\'t be changed.',
        }),
    )
    .exactOptional(),
  DocumentVersion: z
    .intersection(
      DocumentVersionSchema,
      z
        .any()
        .meta({
          description:
            '<p>The version of the document that you want to update. Currently, Systems Manager supports updating only the latest version of the document. You can specify the version number of the latest version or use the <code>$LATEST</code> variable.</p> <note> <p>If you change a document version for a State Manager association, Systems Manager immediately runs the association unless you previously specifed the <code>apply-only-at-cron-interval</code> parameter.</p> </note>',
        }),
    )
    .exactOptional(),
  DocumentFormat: z
    .intersection(
      DocumentFormatSchema,
      z
        .any()
        .meta({
          description:
            'Specify the document format for the new document version. Systems Manager supports JSON and YAML documents. JSON is the default format.',
        }),
    )
    .exactOptional(),
  TargetType: z
    .intersection(
      TargetTypeSchema,
      z.any().meta({ description: 'Specify a new target type for the document.' }),
    )
    .exactOptional(),
})

export type UpdateDocumentRequest = z.infer<typeof UpdateDocumentRequestSchema>

export const DocumentVersionLimitExceededSchema = z.any()

export type DocumentVersionLimitExceeded = z.infer<typeof DocumentVersionLimitExceededSchema>

export const DuplicateDocumentContentSchema = z.any()

export type DuplicateDocumentContent = z.infer<typeof DuplicateDocumentContentSchema>

export const DuplicateDocumentVersionNameSchema = z.any()

export type DuplicateDocumentVersionName = z.infer<typeof DuplicateDocumentVersionNameSchema>

export const DocumentDefaultVersionDescriptionSchema = z
  .object({
    Name: z
      .intersection(DocumentNameSchema, z.any().meta({ description: 'The name of the document.' }))
      .exactOptional(),
    DefaultVersion: z
      .intersection(
        DocumentVersionSchema,
        z.any().meta({ description: 'The default version of the document.' }),
      )
      .exactOptional(),
    DefaultVersionName: z
      .intersection(
        DocumentVersionNameSchema,
        z
          .any()
          .meta({
            description: 'The default version of the artifact associated with the document.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A default version of a document.' })

export type DocumentDefaultVersionDescription = z.infer<
  typeof DocumentDefaultVersionDescriptionSchema
>

export const UpdateDocumentDefaultVersionResultSchema = z.object({
  Description: z
    .intersection(
      DocumentDefaultVersionDescriptionSchema,
      z
        .any()
        .meta({
          description:
            'The description of a custom document that you want to set as the default version.',
        }),
    )
    .exactOptional(),
})

export type UpdateDocumentDefaultVersionResult = z.infer<
  typeof UpdateDocumentDefaultVersionResultSchema
>

export const DocumentVersionNumberSchema = z.string().regex(/(^[1-9][0-9]*$)/)

export type DocumentVersionNumber = z.infer<typeof DocumentVersionNumberSchema>

export const UpdateDocumentDefaultVersionRequestSchema = z.object({
  Name: z.intersection(
    DocumentNameSchema,
    z
      .any()
      .meta({
        description: 'The name of a custom document that you want to set as the default version.',
      }),
  ),
  DocumentVersion: z.intersection(
    DocumentVersionNumberSchema,
    z
      .any()
      .meta({
        description:
          'The version of a custom document that you want to set as the default version.',
      }),
  ),
})

export type UpdateDocumentDefaultVersionRequest = z.infer<
  typeof UpdateDocumentDefaultVersionRequestSchema
>

export const UpdateDocumentMetadataResponseSchema = z.object({})

export type UpdateDocumentMetadataResponse = z.infer<typeof UpdateDocumentMetadataResponseSchema>

export const DocumentReviewActionSchema = z.enum([
  'SendForReview',
  'UpdateReview',
  'Approve',
  'Reject',
])

export type DocumentReviewAction = z.infer<typeof DocumentReviewActionSchema>

export const DocumentReviewsSchema = z
  .object({
    Action: z.intersection(
      DocumentReviewActionSchema,
      z.any().meta({ description: 'The action to take on a document approval review request.' }),
    ),
    Comment: z
      .intersection(
        DocumentReviewCommentListSchema,
        z
          .any()
          .meta({
            description:
              'A comment entered by a user in your organization about the document review request.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a document approval review.' })

export type DocumentReviews = z.infer<typeof DocumentReviewsSchema>

export const UpdateDocumentMetadataRequestSchema = z.object({
  Name: z.intersection(
    DocumentNameSchema,
    z
      .any()
      .meta({
        description:
          "The name of the change template for which a version's metadata is to be updated.",
      }),
  ),
  DocumentVersion: z
    .intersection(
      DocumentVersionSchema,
      z
        .any()
        .meta({
          description: 'The version of a change template in which to update approval metadata.',
        }),
    )
    .exactOptional(),
  DocumentReviews: z.intersection(
    DocumentReviewsSchema,
    z.any().meta({ description: 'The change template review details to update.' }),
  ),
})

export type UpdateDocumentMetadataRequest = z.infer<typeof UpdateDocumentMetadataRequestSchema>

export const UpdateMaintenanceWindowResultSchema = z.object({
  WindowId: z
    .intersection(
      MaintenanceWindowIdSchema,
      z.any().meta({ description: 'The ID of the created maintenance window.' }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      MaintenanceWindowNameSchema,
      z.any().meta({ description: 'The name of the maintenance window.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      MaintenanceWindowDescriptionSchema,
      z.any().meta({ description: 'An optional description of the update.' }),
    )
    .exactOptional(),
  StartDate: z
    .intersection(
      MaintenanceWindowStringDateTimeSchema,
      z
        .any()
        .meta({
          description:
            "The date and time, in ISO-8601 Extended format, for when the maintenance window is scheduled to become active. The maintenance window won't run before this specified time.",
        }),
    )
    .exactOptional(),
  EndDate: z
    .intersection(
      MaintenanceWindowStringDateTimeSchema,
      z
        .any()
        .meta({
          description:
            "The date and time, in ISO-8601 Extended format, for when the maintenance window is scheduled to become inactive. The maintenance window won't run after this specified time.",
        }),
    )
    .exactOptional(),
  Schedule: z
    .intersection(
      MaintenanceWindowScheduleSchema,
      z
        .any()
        .meta({
          description:
            'The schedule of the maintenance window in the form of a cron or rate expression.',
        }),
    )
    .exactOptional(),
  ScheduleTimezone: z
    .intersection(
      MaintenanceWindowTimezoneSchema,
      z
        .any()
        .meta({
          description:
            'The time zone that the scheduled maintenance window executions are based on, in Internet Assigned Numbers Authority (IANA) format. For example: "America/Los_Angeles", "UTC", or "Asia/Seoul". For more information, see the <a href="https://www.iana.org/time-zones">Time Zone Database</a> on the IANA website.',
        }),
    )
    .exactOptional(),
  ScheduleOffset: z
    .intersection(
      MaintenanceWindowOffsetSchema,
      z
        .any()
        .meta({
          description:
            'The number of days to wait to run a maintenance window after the scheduled cron expression date and time.',
        }),
    )
    .exactOptional(),
  Duration: z
    .intersection(
      MaintenanceWindowDurationHoursSchema,
      z.any().meta({ description: 'The duration of the maintenance window in hours.' }),
    )
    .exactOptional(),
  Cutoff: z
    .intersection(
      MaintenanceWindowCutoffSchema,
      z
        .any()
        .meta({
          description:
            'The number of hours before the end of the maintenance window that Amazon Web Services Systems Manager stops scheduling new tasks for execution.',
        }),
    )
    .exactOptional(),
  AllowUnassociatedTargets: z
    .intersection(
      MaintenanceWindowAllowUnassociatedTargetsSchema,
      z
        .any()
        .meta({
          description:
            'Whether targets must be registered with the maintenance window before tasks can be defined for those targets.',
        }),
    )
    .exactOptional(),
  Enabled: z
    .intersection(
      MaintenanceWindowEnabledSchema,
      z.any().meta({ description: 'Whether the maintenance window is enabled.' }),
    )
    .exactOptional(),
})

export type UpdateMaintenanceWindowResult = z.infer<typeof UpdateMaintenanceWindowResultSchema>

export const UpdateMaintenanceWindowRequestSchema = z.object({
  WindowId: z.intersection(
    MaintenanceWindowIdSchema,
    z.any().meta({ description: 'The ID of the maintenance window to update.' }),
  ),
  Name: z
    .intersection(
      MaintenanceWindowNameSchema,
      z.any().meta({ description: 'The name of the maintenance window.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      MaintenanceWindowDescriptionSchema,
      z.any().meta({ description: 'An optional description for the update request.' }),
    )
    .exactOptional(),
  StartDate: z
    .intersection(
      MaintenanceWindowStringDateTimeSchema,
      z
        .any()
        .meta({
          description:
            'The date and time, in ISO-8601 Extended format, for when you want the maintenance window to become active. <code>StartDate</code> allows you to delay activation of the maintenance window until the specified future date.',
        }),
    )
    .exactOptional(),
  EndDate: z
    .intersection(
      MaintenanceWindowStringDateTimeSchema,
      z
        .any()
        .meta({
          description:
            'The date and time, in ISO-8601 Extended format, for when you want the maintenance window to become inactive. <code>EndDate</code> allows you to set a date and time in the future when the maintenance window will no longer run.',
        }),
    )
    .exactOptional(),
  Schedule: z
    .intersection(
      MaintenanceWindowScheduleSchema,
      z
        .any()
        .meta({
          description:
            'The schedule of the maintenance window in the form of a cron or rate expression.',
        }),
    )
    .exactOptional(),
  ScheduleTimezone: z
    .intersection(
      MaintenanceWindowTimezoneSchema,
      z
        .any()
        .meta({
          description:
            'The time zone that the scheduled maintenance window executions are based on, in Internet Assigned Numbers Authority (IANA) format. For example: "America/Los_Angeles", "UTC", or "Asia/Seoul". For more information, see the <a href="https://www.iana.org/time-zones">Time Zone Database</a> on the IANA website.',
        }),
    )
    .exactOptional(),
  ScheduleOffset: z
    .intersection(
      MaintenanceWindowOffsetSchema,
      z
        .any()
        .meta({
          description:
            "<p>The number of days to wait after the date and time specified by a cron expression before running the maintenance window.</p> <p>For example, the following cron expression schedules a maintenance window to run the third Tuesday of every month at 11:30 PM.</p> <p> <code>cron(30 23 ? * TUE#3 *)</code> </p> <p>If the schedule offset is <code>2</code>, the maintenance window won't run until two days later.</p>",
        }),
    )
    .exactOptional(),
  Duration: z
    .intersection(
      MaintenanceWindowDurationHoursSchema,
      z.any().meta({ description: 'The duration of the maintenance window in hours.' }),
    )
    .exactOptional(),
  Cutoff: z
    .intersection(
      MaintenanceWindowCutoffSchema,
      z
        .any()
        .meta({
          description:
            'The number of hours before the end of the maintenance window that Amazon Web Services Systems Manager stops scheduling new tasks for execution.',
        }),
    )
    .exactOptional(),
  AllowUnassociatedTargets: z
    .intersection(
      MaintenanceWindowAllowUnassociatedTargetsSchema,
      z
        .any()
        .meta({
          description:
            'Whether targets must be registered with the maintenance window before tasks can be defined for those targets.',
        }),
    )
    .exactOptional(),
  Enabled: z
    .intersection(
      MaintenanceWindowEnabledSchema,
      z.any().meta({ description: 'Whether the maintenance window is enabled.' }),
    )
    .exactOptional(),
  Replace: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "If <code>True</code>, then all fields that are required by the <a>CreateMaintenanceWindow</a> operation are also required for this API request. Optional fields that aren't specified are set to null. ",
        }),
    )
    .exactOptional(),
})

export type UpdateMaintenanceWindowRequest = z.infer<typeof UpdateMaintenanceWindowRequestSchema>

export const UpdateMaintenanceWindowTargetResultSchema = z.object({
  WindowId: z
    .intersection(
      MaintenanceWindowIdSchema,
      z.any().meta({ description: 'The maintenance window ID specified in the update request.' }),
    )
    .exactOptional(),
  WindowTargetId: z
    .intersection(
      MaintenanceWindowTargetIdSchema,
      z.any().meta({ description: 'The target ID specified in the update request.' }),
    )
    .exactOptional(),
  Targets: z
    .intersection(TargetsSchema, z.any().meta({ description: 'The updated targets.' }))
    .exactOptional(),
  OwnerInformation: z
    .intersection(OwnerInformationSchema, z.any().meta({ description: 'The updated owner.' }))
    .exactOptional(),
  Name: z
    .intersection(MaintenanceWindowNameSchema, z.any().meta({ description: 'The updated name.' }))
    .exactOptional(),
  Description: z
    .intersection(
      MaintenanceWindowDescriptionSchema,
      z.any().meta({ description: 'The updated description.' }),
    )
    .exactOptional(),
})

export type UpdateMaintenanceWindowTargetResult = z.infer<
  typeof UpdateMaintenanceWindowTargetResultSchema
>

export const UpdateMaintenanceWindowTargetRequestSchema = z.object({
  WindowId: z.intersection(
    MaintenanceWindowIdSchema,
    z.any().meta({ description: 'The maintenance window ID with which to modify the target.' }),
  ),
  WindowTargetId: z.intersection(
    MaintenanceWindowTargetIdSchema,
    z.any().meta({ description: 'The target ID to modify.' }),
  ),
  Targets: z
    .intersection(TargetsSchema, z.any().meta({ description: 'The targets to add or replace.' }))
    .exactOptional(),
  OwnerInformation: z
    .intersection(
      OwnerInformationSchema,
      z
        .any()
        .meta({
          description:
            'User-provided value that will be included in any Amazon CloudWatch Events events raised while running tasks for these targets in this maintenance window.',
        }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      MaintenanceWindowNameSchema,
      z.any().meta({ description: 'A name for the update.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      MaintenanceWindowDescriptionSchema,
      z.any().meta({ description: 'An optional description for the update.' }),
    )
    .exactOptional(),
  Replace: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "If <code>True</code>, then all fields that are required by the <a>RegisterTargetWithMaintenanceWindow</a> operation are also required for this API request. Optional fields that aren't specified are set to null.",
        }),
    )
    .exactOptional(),
})

export type UpdateMaintenanceWindowTargetRequest = z.infer<
  typeof UpdateMaintenanceWindowTargetRequestSchema
>

export const UpdateMaintenanceWindowTaskResultSchema = z.object({
  WindowId: z
    .intersection(
      MaintenanceWindowIdSchema,
      z.any().meta({ description: 'The ID of the maintenance window that was updated.' }),
    )
    .exactOptional(),
  WindowTaskId: z
    .intersection(
      MaintenanceWindowTaskIdSchema,
      z.any().meta({ description: 'The task ID of the maintenance window that was updated.' }),
    )
    .exactOptional(),
  Targets: z
    .intersection(TargetsSchema, z.any().meta({ description: 'The updated target values.' }))
    .exactOptional(),
  TaskArn: z
    .intersection(
      MaintenanceWindowTaskArnSchema,
      z.any().meta({ description: 'The updated task ARN value.' }),
    )
    .exactOptional(),
  ServiceRoleArn: z
    .intersection(
      ServiceRoleSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) service role to use to publish Amazon Simple Notification Service (Amazon SNS) notifications for maintenance window Run Command tasks.',
        }),
    )
    .exactOptional(),
  TaskParameters: z
    .intersection(
      MaintenanceWindowTaskParametersSchema,
      z
        .any()
        .meta({
          description:
            '<p>The updated parameter values.</p> <note> <p> <code>TaskParameters</code> has been deprecated. To specify parameters to pass to a task when it runs, instead use the <code>Parameters</code> option in the <code>TaskInvocationParameters</code> structure. For information about how Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> </note>',
        }),
    )
    .exactOptional(),
  TaskInvocationParameters: z
    .intersection(
      MaintenanceWindowTaskInvocationParametersSchema,
      z.any().meta({ description: 'The updated parameter values.' }),
    )
    .exactOptional(),
  Priority: z
    .intersection(
      MaintenanceWindowTaskPrioritySchema,
      z.any().meta({ description: 'The updated priority value.' }),
    )
    .exactOptional(),
  MaxConcurrency: z
    .intersection(
      MaxConcurrencySchema,
      z.any().meta({ description: 'The updated <code>MaxConcurrency</code> value.' }),
    )
    .exactOptional(),
  MaxErrors: z
    .intersection(
      MaxErrorsSchema,
      z.any().meta({ description: 'The updated <code>MaxErrors</code> value.' }),
    )
    .exactOptional(),
  LoggingInfo: z
    .intersection(
      LoggingInfoSchema,
      z
        .any()
        .meta({
          description:
            '<p>The updated logging information in Amazon S3.</p> <note> <p> <code>LoggingInfo</code> has been deprecated. To specify an Amazon Simple Storage Service (Amazon S3) bucket to contain logs, instead use the <code>OutputS3BucketName</code> and <code>OutputS3KeyPrefix</code> options in the <code>TaskInvocationParameters</code> structure. For information about how Amazon Web Services Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> </note>',
        }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      MaintenanceWindowNameSchema,
      z.any().meta({ description: 'The updated task name.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      MaintenanceWindowDescriptionSchema,
      z.any().meta({ description: 'The updated task description.' }),
    )
    .exactOptional(),
  CutoffBehavior: z
    .intersection(
      MaintenanceWindowTaskCutoffBehaviorSchema,
      z
        .any()
        .meta({
          description:
            'The specification for whether tasks should continue to run after the cutoff time specified in the maintenance windows is reached. ',
        }),
    )
    .exactOptional(),
  AlarmConfiguration: z
    .intersection(
      AlarmConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The details for the CloudWatch alarm you applied to your maintenance window task.',
        }),
    )
    .exactOptional(),
})

export type UpdateMaintenanceWindowTaskResult = z.infer<
  typeof UpdateMaintenanceWindowTaskResultSchema
>

export const UpdateMaintenanceWindowTaskRequestSchema = z.object({
  WindowId: z.intersection(
    MaintenanceWindowIdSchema,
    z.any().meta({ description: 'The maintenance window ID that contains the task to modify.' }),
  ),
  WindowTaskId: z.intersection(
    MaintenanceWindowTaskIdSchema,
    z.any().meta({ description: 'The task ID to modify.' }),
  ),
  Targets: z
    .intersection(
      TargetsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The targets (either managed nodes or tags) to modify. Managed nodes are specified using the format <code>Key=instanceids,Values=instanceID_1,instanceID_2</code>. Tags are specified using the format <code> Key=tag_name,Values=tag_value</code>. </p> <note> <p>One or more targets must be specified for maintenance window Run Command-type tasks. Depending on the task, targets are optional for other maintenance window task types (Automation, Lambda, and Step Functions). For more information about running tasks that don\'t specify targets, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/maintenance-windows-targetless-tasks.html">Registering maintenance window tasks without targets</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> </note>',
        }),
    )
    .exactOptional(),
  TaskArn: z
    .intersection(
      MaintenanceWindowTaskArnSchema,
      z.any().meta({ description: 'The task ARN to modify.' }),
    )
    .exactOptional(),
  ServiceRoleArn: z
    .intersection(
      ServiceRoleSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the IAM service role for Amazon Web Services Systems Manager to assume when running a maintenance window task. If you do not specify a service role ARN, Systems Manager uses your account\'s service-linked role. If no service-linked role for Systems Manager exists in your account, it is created when you run <code>RegisterTaskWithMaintenanceWindow</code>.</p> <p>For more information, see the following topics in the in the <i>Amazon Web Services Systems Manager User Guide</i>:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/using-service-linked-roles.html#slr-permissions">Using service-linked roles for Systems Manager</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-maintenance-permissions.html#maintenance-window-tasks-service-role">Should I use a service-linked role or a custom service role to run maintenance window tasks? </a> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  TaskParameters: z
    .intersection(
      MaintenanceWindowTaskParametersSchema,
      z
        .any()
        .meta({
          description:
            '<p>The parameters to modify.</p> <note> <p> <code>TaskParameters</code> has been deprecated. To specify parameters to pass to a task when it runs, instead use the <code>Parameters</code> option in the <code>TaskInvocationParameters</code> structure. For information about how Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> </note> <p>The map has the following format:</p> <p>Key: string, between 1 and 255 characters</p> <p>Value: an array of strings, each string is between 1 and 255 characters</p>',
        }),
    )
    .exactOptional(),
  TaskInvocationParameters: z
    .intersection(
      MaintenanceWindowTaskInvocationParametersSchema,
      z
        .any()
        .meta({
          description:
            "<p>The parameters that the task should use during execution. Populate only the fields that match the task type. All other fields should be empty.</p> <important> <p>When you update a maintenance window task that has options specified in <code>TaskInvocationParameters</code>, you must provide again all the <code>TaskInvocationParameters</code> values that you want to retain. The values you don't specify again are removed. For example, suppose that when you registered a Run Command task, you specified <code>TaskInvocationParameters</code> values for <code>Comment</code>, <code>NotificationConfig</code>, and <code>OutputS3BucketName</code>. If you update the maintenance window task and specify only a different <code>OutputS3BucketName</code> value, the values for <code>Comment</code> and <code>NotificationConfig</code> are removed.</p> </important>",
        }),
    )
    .exactOptional(),
  Priority: z
    .intersection(
      MaintenanceWindowTaskPrioritySchema,
      z
        .any()
        .meta({
          description:
            'The new task priority to specify. The lower the number, the higher the priority. Tasks that have the same priority are scheduled in parallel.',
        }),
    )
    .exactOptional(),
  MaxConcurrency: z
    .intersection(
      MaxConcurrencySchema,
      z
        .any()
        .meta({
          description:
            '<p>The new <code>MaxConcurrency</code> value you want to specify. <code>MaxConcurrency</code> is the number of targets that are allowed to run this task, in parallel.</p> <note> <p>Although this element is listed as "Required: No", a value can be omitted only when you are registering or updating a <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/maintenance-windows-targetless-tasks.html">targetless task</a> You must provide a value in all other cases.</p> <p>For maintenance window tasks without a target specified, you can\'t supply a value for this option. Instead, the system inserts a placeholder value of <code>1</code>. This value doesn\'t affect the running of your task.</p> </note>',
        }),
    )
    .exactOptional(),
  MaxErrors: z
    .intersection(
      MaxErrorsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The new <code>MaxErrors</code> value to specify. <code>MaxErrors</code> is the maximum number of errors that are allowed before the task stops being scheduled.</p> <note> <p>Although this element is listed as "Required: No", a value can be omitted only when you are registering or updating a <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/maintenance-windows-targetless-tasks.html">targetless task</a> You must provide a value in all other cases.</p> <p>For maintenance window tasks without a target specified, you can\'t supply a value for this option. Instead, the system inserts a placeholder value of <code>1</code>. This value doesn\'t affect the running of your task.</p> </note>',
        }),
    )
    .exactOptional(),
  LoggingInfo: z
    .intersection(
      LoggingInfoSchema,
      z
        .any()
        .meta({
          description:
            '<p>The new logging location in Amazon S3 to specify.</p> <note> <p> <code>LoggingInfo</code> has been deprecated. To specify an Amazon Simple Storage Service (Amazon S3) bucket to contain logs, instead use the <code>OutputS3BucketName</code> and <code>OutputS3KeyPrefix</code> options in the <code>TaskInvocationParameters</code> structure. For information about how Amazon Web Services Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> </note>',
        }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      MaintenanceWindowNameSchema,
      z.any().meta({ description: 'The new task name to specify.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      MaintenanceWindowDescriptionSchema,
      z.any().meta({ description: 'The new task description to specify.' }),
    )
    .exactOptional(),
  Replace: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "If True, then all fields that are required by the <a>RegisterTaskWithMaintenanceWindow</a> operation are also required for this API request. Optional fields that aren't specified are set to null.",
        }),
    )
    .exactOptional(),
  CutoffBehavior: z
    .intersection(
      MaintenanceWindowTaskCutoffBehaviorSchema,
      z
        .any()
        .meta({
          description:
            '<p>Indicates whether tasks should continue to run after the cutoff time specified in the maintenance windows is reached. </p> <ul> <li> <p> <code>CONTINUE_TASK</code>: When the cutoff time is reached, any tasks that are running continue. The default value.</p> </li> <li> <p> <code>CANCEL_TASK</code>:</p> <ul> <li> <p>For Automation, Lambda, Step Functions tasks: When the cutoff time is reached, any task invocations that are already running continue, but no new task invocations are started.</p> </li> <li> <p>For Run Command tasks: When the cutoff time is reached, the system sends a <a>CancelCommand</a> operation that attempts to cancel the command associated with the task. However, there is no guarantee that the command will be terminated and the underlying process stopped.</p> </li> </ul> <p>The status for tasks that are not completed is <code>TIMED_OUT</code>.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  AlarmConfiguration: z
    .intersection(
      AlarmConfigurationSchema,
      z
        .any()
        .meta({
          description: 'The CloudWatch alarm you want to apply to your maintenance window task.',
        }),
    )
    .exactOptional(),
})

export type UpdateMaintenanceWindowTaskRequest = z.infer<
  typeof UpdateMaintenanceWindowTaskRequestSchema
>

export const UpdateManagedInstanceRoleResultSchema = z.object({})

export type UpdateManagedInstanceRoleResult = z.infer<typeof UpdateManagedInstanceRoleResultSchema>

export const UpdateManagedInstanceRoleRequestSchema = z.object({
  InstanceId: z.intersection(
    ManagedInstanceIdSchema,
    z.any().meta({ description: 'The ID of the managed node where you want to update the role.' }),
  ),
  IamRole: z.intersection(
    IamRoleSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the Identity and Access Management (IAM) role that you want to assign to the managed node. This IAM role must provide AssumeRole permissions for the Amazon Web Services Systems Manager service principal <code>ssm.amazonaws.com</code>. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-service-role.html">Create an IAM service role for a hybrid environment</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> <note> <p>You can\'t specify an IAM service-linked role for this parameter. You must create a unique role.</p> </note>',
      }),
  ),
})

export type UpdateManagedInstanceRoleRequest = z.infer<
  typeof UpdateManagedInstanceRoleRequestSchema
>

export const UpdateOpsItemResponseSchema = z.object({})

export type UpdateOpsItemResponse = z.infer<typeof UpdateOpsItemResponseSchema>

export const OpsItemOpsDataKeysListSchema = z.array(StringSchema)

export type OpsItemOpsDataKeysList = z.infer<typeof OpsItemOpsDataKeysListSchema>

export const UpdateOpsItemRequestSchema = z.object({
  Description: z
    .intersection(
      OpsItemDescriptionSchema,
      z
        .any()
        .meta({
          description:
            'Update the information about the OpsItem. Provide enough information so that users reading this OpsItem for the first time understand the issue. ',
        }),
    )
    .exactOptional(),
  OperationalData: z
    .intersection(
      OpsItemOperationalDataSchema,
      z
        .any()
        .meta({
          description:
            '<p>Add new keys or edit existing key-value pairs of the OperationalData map in the OpsItem object.</p> <p>Operational data is custom data that provides useful reference details about the OpsItem. For example, you can specify log files, error strings, license keys, troubleshooting tips, or other relevant data. You enter operational data as key-value pairs. The key has a maximum length of 128 characters. The value has a maximum size of 20 KB.</p> <important> <p>Operational data keys <i>can\'t</i> begin with the following: <code>amazon</code>, <code>aws</code>, <code>amzn</code>, <code>ssm</code>, <code>/amazon</code>, <code>/aws</code>, <code>/amzn</code>, <code>/ssm</code>.</p> </important> <p>You can choose to make the data searchable by other users in the account or you can restrict search access. Searchable data means that all users with access to the OpsItem Overview page (as provided by the <a>DescribeOpsItems</a> API operation) can view and search on the specified data. Operational data that isn\'t searchable is only viewable by users who have access to the OpsItem (as provided by the <a>GetOpsItem</a> API operation).</p> <p>Use the <code>/aws/resources</code> key in OperationalData to specify a related resource in the request. Use the <code>/aws/automations</code> key in OperationalData to associate an Automation runbook with the OpsItem. To view Amazon Web Services CLI example commands that use these keys, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/OpsCenter-manually-create-OpsItems.html">Creating OpsItems manually</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  OperationalDataToDelete: z
    .intersection(
      OpsItemOpsDataKeysListSchema,
      z.any().meta({ description: 'Keys that you want to remove from the OperationalData map.' }),
    )
    .exactOptional(),
  Notifications: z
    .intersection(
      OpsItemNotificationsSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of an SNS topic where notifications are sent when this OpsItem is edited or changed.',
        }),
    )
    .exactOptional(),
  Priority: z
    .intersection(
      OpsItemPrioritySchema,
      z
        .any()
        .meta({
          description:
            'The importance of this OpsItem in relation to other OpsItems in the system.',
        }),
    )
    .exactOptional(),
  RelatedOpsItems: z
    .intersection(
      RelatedOpsItemsSchema,
      z
        .any()
        .meta({
          description:
            'One or more OpsItems that share something in common with the current OpsItems. For example, related OpsItems can include OpsItems with similar error messages, impacted resources, or statuses for the impacted resource.',
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      OpsItemStatusSchema,
      z
        .any()
        .meta({
          description:
            'The OpsItem status. Status can be <code>Open</code>, <code>In Progress</code>, or <code>Resolved</code>. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/OpsCenter-working-with-OpsItems-editing-details.html">Editing OpsItem details</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
        }),
    )
    .exactOptional(),
  OpsItemId: z.intersection(
    OpsItemIdSchema,
    z.any().meta({ description: 'The ID of the OpsItem.' }),
  ),
  Title: z
    .intersection(
      OpsItemTitleSchema,
      z
        .any()
        .meta({
          description:
            'A short heading that describes the nature of the OpsItem and the impacted resource.',
        }),
    )
    .exactOptional(),
  Category: z
    .intersection(
      OpsItemCategorySchema,
      z.any().meta({ description: 'Specify a new category for an OpsItem.' }),
    )
    .exactOptional(),
  Severity: z
    .intersection(
      OpsItemSeveritySchema,
      z.any().meta({ description: 'Specify a new severity for an OpsItem.' }),
    )
    .exactOptional(),
  ActualStartTime: z
    .intersection(
      DateTimeSchema,
      z
        .any()
        .meta({
          description:
            'The time a runbook workflow started. Currently reported only for the OpsItem type <code>/aws/changerequest</code>.',
        }),
    )
    .exactOptional(),
  ActualEndTime: z
    .intersection(
      DateTimeSchema,
      z
        .any()
        .meta({
          description:
            'The time a runbook workflow ended. Currently reported only for the OpsItem type <code>/aws/changerequest</code>.',
        }),
    )
    .exactOptional(),
  PlannedStartTime: z
    .intersection(
      DateTimeSchema,
      z
        .any()
        .meta({
          description:
            'The time specified in a change request for a runbook workflow to start. Currently supported only for the OpsItem type <code>/aws/changerequest</code>.',
        }),
    )
    .exactOptional(),
  PlannedEndTime: z
    .intersection(
      DateTimeSchema,
      z
        .any()
        .meta({
          description:
            'The time specified in a change request for a runbook workflow to end. Currently supported only for the OpsItem type <code>/aws/changerequest</code>.',
        }),
    )
    .exactOptional(),
  OpsItemArn: z
    .intersection(
      OpsItemArnSchema,
      z.any().meta({ description: 'The OpsItem Amazon Resource Name (ARN).' }),
    )
    .exactOptional(),
})

export type UpdateOpsItemRequest = z.infer<typeof UpdateOpsItemRequestSchema>

export const UpdateOpsMetadataResultSchema = z.object({
  OpsMetadataArn: z
    .intersection(
      OpsMetadataArnSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the OpsMetadata Object that was updated.',
        }),
    )
    .exactOptional(),
})

export type UpdateOpsMetadataResult = z.infer<typeof UpdateOpsMetadataResultSchema>

export const MetadataKeySchema = z
  .string()
  .regex(/^(?!\s*$).+/)
  .min(1)
  .max(256)

export type MetadataKey = z.infer<typeof MetadataKeySchema>

export const MetadataKeysToDeleteListSchema = z.array(MetadataKeySchema).min(1).max(10)

export type MetadataKeysToDeleteList = z.infer<typeof MetadataKeysToDeleteListSchema>

export const UpdateOpsMetadataRequestSchema = z.object({
  OpsMetadataArn: z.intersection(
    OpsMetadataArnSchema,
    z
      .any()
      .meta({ description: 'The Amazon Resource Name (ARN) of the OpsMetadata Object to update.' }),
  ),
  MetadataToUpdate: z
    .intersection(
      MetadataMapSchema,
      z.any().meta({ description: 'Metadata to add to an OpsMetadata object.' }),
    )
    .exactOptional(),
  KeysToDelete: z
    .intersection(
      MetadataKeysToDeleteListSchema,
      z.any().meta({ description: 'The metadata keys to delete from the OpsMetadata object. ' }),
    )
    .exactOptional(),
})

export type UpdateOpsMetadataRequest = z.infer<typeof UpdateOpsMetadataRequestSchema>

export const OpsMetadataKeyLimitExceededExceptionSchema = z.any()

export type OpsMetadataKeyLimitExceededException = z.infer<
  typeof OpsMetadataKeyLimitExceededExceptionSchema
>

export const UpdatePatchBaselineResultSchema = z.object({
  BaselineId: z
    .intersection(
      BaselineIdSchema,
      z.any().meta({ description: 'The ID of the deleted patch baseline.' }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      BaselineNameSchema,
      z.any().meta({ description: 'The name of the patch baseline.' }),
    )
    .exactOptional(),
  OperatingSystem: z
    .intersection(
      OperatingSystemSchema,
      z
        .any()
        .meta({ description: 'The operating system rule used by the updated patch baseline.' }),
    )
    .exactOptional(),
  GlobalFilters: z
    .intersection(
      PatchFilterGroupSchema,
      z
        .any()
        .meta({
          description: 'A set of global filters used to exclude patches from the baseline.',
        }),
    )
    .exactOptional(),
  ApprovalRules: z
    .intersection(
      PatchRuleGroupSchema,
      z.any().meta({ description: 'A set of rules used to include patches in the baseline.' }),
    )
    .exactOptional(),
  ApprovedPatches: z
    .intersection(
      PatchIdListSchema,
      z.any().meta({ description: 'A list of explicitly approved patches for the baseline.' }),
    )
    .exactOptional(),
  ApprovedPatchesComplianceLevel: z
    .intersection(
      PatchComplianceLevelSchema,
      z
        .any()
        .meta({
          description:
            'The compliance severity level assigned to the patch baseline after the update completed.',
        }),
    )
    .exactOptional(),
  ApprovedPatchesEnableNonSecurity: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether the list of approved patches includes non-security updates that should be applied to the managed nodes. The default value is <code>false</code>. Applies to Linux managed nodes only.',
        }),
    )
    .exactOptional(),
  RejectedPatches: z
    .intersection(
      PatchIdListSchema,
      z.any().meta({ description: 'A list of explicitly rejected patches for the baseline.' }),
    )
    .exactOptional(),
  RejectedPatchesAction: z
    .intersection(
      PatchActionSchema,
      z
        .any()
        .meta({
          description:
            'The action specified to take on patches included in the <code>RejectedPatches</code> list. A patch can be allowed only if it is a dependency of another package, or blocked entirely along with packages that include it as a dependency.',
        }),
    )
    .exactOptional(),
  CreatedDate: z
    .intersection(
      DateTimeSchema,
      z.any().meta({ description: 'The date when the patch baseline was created.' }),
    )
    .exactOptional(),
  ModifiedDate: z
    .intersection(
      DateTimeSchema,
      z.any().meta({ description: 'The date when the patch baseline was last modified.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      BaselineDescriptionSchema,
      z.any().meta({ description: 'A description of the patch baseline.' }),
    )
    .exactOptional(),
  Sources: z
    .intersection(
      PatchSourceListSchema,
      z
        .any()
        .meta({
          description:
            'Information about the patches to use to update the managed nodes, including target operating systems and source repositories. Applies to Linux managed nodes only.',
        }),
    )
    .exactOptional(),
})

export type UpdatePatchBaselineResult = z.infer<typeof UpdatePatchBaselineResultSchema>

export const UpdatePatchBaselineRequestSchema = z.object({
  BaselineId: z.intersection(
    BaselineIdSchema,
    z.any().meta({ description: 'The ID of the patch baseline to update.' }),
  ),
  Name: z
    .intersection(
      BaselineNameSchema,
      z.any().meta({ description: 'The name of the patch baseline.' }),
    )
    .exactOptional(),
  GlobalFilters: z
    .intersection(
      PatchFilterGroupSchema,
      z
        .any()
        .meta({ description: 'A set of global filters used to include patches in the baseline.' }),
    )
    .exactOptional(),
  ApprovalRules: z
    .intersection(
      PatchRuleGroupSchema,
      z.any().meta({ description: 'A set of rules used to include patches in the baseline.' }),
    )
    .exactOptional(),
  ApprovedPatches: z
    .intersection(
      PatchIdListSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of explicitly approved patches for the baseline.</p> <p>For information about accepted formats for lists of approved patches and rejected patches, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager-approved-rejected-package-name-formats.html">About package name formats for approved and rejected patch lists</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  ApprovedPatchesComplianceLevel: z
    .intersection(
      PatchComplianceLevelSchema,
      z
        .any()
        .meta({
          description: 'Assigns a new compliance severity level to an existing patch baseline.',
        }),
    )
    .exactOptional(),
  ApprovedPatchesEnableNonSecurity: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether the list of approved patches includes non-security updates that should be applied to the managed nodes. The default value is <code>false</code>. Applies to Linux managed nodes only.',
        }),
    )
    .exactOptional(),
  RejectedPatches: z
    .intersection(
      PatchIdListSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of explicitly rejected patches for the baseline.</p> <p>For information about accepted formats for lists of approved patches and rejected patches, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager-approved-rejected-package-name-formats.html">About package name formats for approved and rejected patch lists</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  RejectedPatchesAction: z
    .intersection(
      PatchActionSchema,
      z
        .any()
        .meta({
          description:
            "<p>The action for Patch Manager to take on patches included in the <code>RejectedPackages</code> list.</p> <ul> <li> <p> <b> <code>ALLOW_AS_DEPENDENCY</code> </b>: A package in the <code>Rejected</code> patches list is installed only if it is a dependency of another package. It is considered compliant with the patch baseline, and its status is reported as <code>InstalledOther</code>. This is the default action if no option is specified.</p> </li> <li> <p> <b> <code>BLOCK</code> </b>: Packages in the <code>RejectedPatches</code> list, and packages that include them as dependencies, aren't installed under any circumstances. If a package was installed before it was added to the <code>Rejected</code> patches list, it is considered non-compliant with the patch baseline, and its status is reported as <code>InstalledRejected</code>.</p> </li> </ul>",
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      BaselineDescriptionSchema,
      z.any().meta({ description: 'A description of the patch baseline.' }),
    )
    .exactOptional(),
  Sources: z
    .intersection(
      PatchSourceListSchema,
      z
        .any()
        .meta({
          description:
            'Information about the patches to use to update the managed nodes, including target operating systems and source repositories. Applies to Linux managed nodes only.',
        }),
    )
    .exactOptional(),
  Replace: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "If True, then all fields that are required by the <a>CreatePatchBaseline</a> operation are also required for this API request. Optional fields that aren't specified are set to null.",
        }),
    )
    .exactOptional(),
})

export type UpdatePatchBaselineRequest = z.infer<typeof UpdatePatchBaselineRequestSchema>

export const UpdateResourceDataSyncResultSchema = z.object({})

export type UpdateResourceDataSyncResult = z.infer<typeof UpdateResourceDataSyncResultSchema>

export const UpdateResourceDataSyncRequestSchema = z.object({
  SyncName: z.intersection(
    ResourceDataSyncNameSchema,
    z.any().meta({ description: 'The name of the resource data sync you want to update.' }),
  ),
  SyncType: z.intersection(
    ResourceDataSyncTypeSchema,
    z
      .any()
      .meta({
        description:
          'The type of resource data sync. The supported <code>SyncType</code> is SyncFromSource.',
      }),
  ),
  SyncSource: z.intersection(
    ResourceDataSyncSourceSchema,
    z.any().meta({ description: 'Specify information about the data sources to synchronize.' }),
  ),
})

export type UpdateResourceDataSyncRequest = z.infer<typeof UpdateResourceDataSyncRequestSchema>

export const ResourceDataSyncConflictExceptionSchema = z.any()

export type ResourceDataSyncConflictException = z.infer<
  typeof ResourceDataSyncConflictExceptionSchema
>

export const UpdateServiceSettingResultSchema = z
  .object({})
  .meta({ description: 'The result body of the UpdateServiceSetting API operation.' })

export type UpdateServiceSettingResult = z.infer<typeof UpdateServiceSettingResultSchema>

export const UpdateServiceSettingRequestSchema = z
  .object({
    SettingId: z.intersection(
      ServiceSettingIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the service setting to update. For example, <code>arn:aws:ssm:us-east-1:111122223333:servicesetting/ssm/parameter-store/high-throughput-enabled</code>. The setting ID can be one of the following.</p> <ul> <li> <p> <code>/ssm/managed-instance/default-ec2-instance-management-role</code> </p> </li> <li> <p> <code>/ssm/automation/customer-script-log-destination</code> </p> </li> <li> <p> <code>/ssm/automation/customer-script-log-group-name</code> </p> </li> <li> <p> <code>/ssm/documents/console/public-sharing-permission</code> </p> </li> <li> <p> <code>/ssm/managed-instance/activation-tier</code> </p> </li> <li> <p> <code>/ssm/opsinsights/opscenter</code> </p> </li> <li> <p> <code>/ssm/parameter-store/default-parameter-tier</code> </p> </li> <li> <p> <code>/ssm/parameter-store/high-throughput-enabled</code> </p> </li> </ul> <note> <p>Permissions to update the <code>/ssm/managed-instance/default-ec2-instance-management-role</code> setting should only be provided to administrators. Implement least privilege access when allowing individuals to configure or modify the Default Host Management Configuration.</p> </note>',
        }),
    ),
    SettingValue: z.intersection(
      ServiceSettingValueSchema,
      z
        .any()
        .meta({
          description:
            '<p>The new value to specify for the service setting. The following list specifies the available values for each setting.</p> <ul> <li> <p> <code>/ssm/managed-instance/default-ec2-instance-management-role: The name of an IAM role</code> </p> </li> <li> <p> <code>/ssm/automation/customer-script-log-destination</code>: <code>CloudWatch</code> </p> </li> <li> <p> <code>/ssm/automation/customer-script-log-group-name</code>: The name of an Amazon CloudWatch Logs log group</p> </li> <li> <p> <code>/ssm/documents/console/public-sharing-permission</code>: <code>Enable</code> or <code>Disable</code> </p> </li> <li> <p> <code>/ssm/managed-instance/activation-tier</code>: <code>standard</code> or <code>advanced</code> </p> </li> <li> <p> <code>/ssm/opsinsights/opscenter</code>: <code>Enabled</code> or <code>Disabled</code> </p> </li> <li> <p> <code>/ssm/parameter-store/default-parameter-tier</code>: <code>Standard</code>, <code>Advanced</code>, <code>Intelligent-Tiering</code> </p> </li> <li> <p> <code>/ssm/parameter-store/high-throughput-enabled</code>: <code>true</code> or <code>false</code> </p> </li> </ul>',
        }),
    ),
  })
  .meta({ description: 'The request body of the UpdateServiceSetting API operation.' })

export type UpdateServiceSettingRequest = z.infer<typeof UpdateServiceSettingRequestSchema>

export const AttributeNameSchema = z.string().min(1).max(64)

export type AttributeName = z.infer<typeof AttributeNameSchema>

export const InventoryResultItemKeySchema = z.string()

export type InventoryResultItemKey = z.infer<typeof InventoryResultItemKeySchema>

export const MaintenanceWindowTaskParameterNameSchema = z.string().min(1).max(255)

export type MaintenanceWindowTaskParameterName = z.infer<
  typeof MaintenanceWindowTaskParameterNameSchema
>

export const OpsAggregatorValueKeySchema = z.string().min(1).max(32)

export type OpsAggregatorValueKey = z.infer<typeof OpsAggregatorValueKeySchema>

export const OpsEntityItemKeySchema = z.string()

export type OpsEntityItemKey = z.infer<typeof OpsEntityItemKeySchema>

export const OpsItemDataKeySchema = z
  .string()
  .regex(/^(?!\s*$).+/)
  .min(1)
  .max(128)

export type OpsItemDataKey = z.infer<typeof OpsItemDataKeySchema>

export const ParameterNameSchema = z.string()

export type ParameterName = z.infer<typeof ParameterNameSchema>

export const SessionManagerParameterNameSchema = z.string().min(1).max(255)

export type SessionManagerParameterName = z.infer<typeof SessionManagerParameterNameSchema>

export const TargetMapKeySchema = z.string().min(1).max(50)

export type TargetMapKey = z.infer<typeof TargetMapKeySchema>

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

export const postXAmzTargetAmazonSSMAddTagsToResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.AddTagsToResource'),
  }),
  json: AddTagsToResourceRequestSchema,
  response: AddTagsToResourceResultSchema,
})

export const postXAmzTargetAmazonSSMAssociateOpsItemRelatedItemHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.AssociateOpsItemRelatedItem'),
  }),
  json: AssociateOpsItemRelatedItemRequestSchema,
  response: AssociateOpsItemRelatedItemResponseSchema,
})

export const postXAmzTargetAmazonSSMCancelCommandHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.CancelCommand'),
  }),
  json: CancelCommandRequestSchema,
  response: CancelCommandResultSchema,
})

export const postXAmzTargetAmazonSSMCancelMaintenanceWindowExecutionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.CancelMaintenanceWindowExecution'),
  }),
  json: CancelMaintenanceWindowExecutionRequestSchema,
  response: CancelMaintenanceWindowExecutionResultSchema,
})

export const postXAmzTargetAmazonSSMCreateActivationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.CreateActivation'),
  }),
  json: CreateActivationRequestSchema,
  response: CreateActivationResultSchema,
})

export const postXAmzTargetAmazonSSMCreateAssociationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.CreateAssociation'),
  }),
  json: CreateAssociationRequestSchema,
  response: CreateAssociationResultSchema,
})

export const postXAmzTargetAmazonSSMCreateAssociationBatchHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.CreateAssociationBatch'),
  }),
  json: CreateAssociationBatchRequestSchema,
  response: CreateAssociationBatchResultSchema,
})

export const postXAmzTargetAmazonSSMCreateDocumentHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.CreateDocument'),
  }),
  json: CreateDocumentRequestSchema,
  response: CreateDocumentResultSchema,
})

export const postXAmzTargetAmazonSSMCreateMaintenanceWindowHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.CreateMaintenanceWindow'),
  }),
  json: CreateMaintenanceWindowRequestSchema,
  response: CreateMaintenanceWindowResultSchema,
})

export const postXAmzTargetAmazonSSMCreateOpsItemHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.CreateOpsItem'),
  }),
  json: CreateOpsItemRequestSchema,
  response: CreateOpsItemResponseSchema,
})

export const postXAmzTargetAmazonSSMCreateOpsMetadataHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.CreateOpsMetadata'),
  }),
  json: CreateOpsMetadataRequestSchema,
  response: CreateOpsMetadataResultSchema,
})

export const postXAmzTargetAmazonSSMCreatePatchBaselineHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.CreatePatchBaseline'),
  }),
  json: CreatePatchBaselineRequestSchema,
  response: CreatePatchBaselineResultSchema,
})

export const postXAmzTargetAmazonSSMCreateResourceDataSyncHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.CreateResourceDataSync'),
  }),
  json: CreateResourceDataSyncRequestSchema,
  response: CreateResourceDataSyncResultSchema,
})

export const postXAmzTargetAmazonSSMDeleteActivationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.DeleteActivation'),
  }),
  json: DeleteActivationRequestSchema,
  response: DeleteActivationResultSchema,
})

export const postXAmzTargetAmazonSSMDeleteAssociationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.DeleteAssociation'),
  }),
  json: DeleteAssociationRequestSchema,
  response: DeleteAssociationResultSchema,
})

export const postXAmzTargetAmazonSSMDeleteDocumentHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.DeleteDocument'),
  }),
  json: DeleteDocumentRequestSchema,
  response: DeleteDocumentResultSchema,
})

export const postXAmzTargetAmazonSSMDeleteInventoryHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.DeleteInventory'),
  }),
  json: DeleteInventoryRequestSchema,
  response: DeleteInventoryResultSchema,
})

export const postXAmzTargetAmazonSSMDeleteMaintenanceWindowHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.DeleteMaintenanceWindow'),
  }),
  json: DeleteMaintenanceWindowRequestSchema,
  response: DeleteMaintenanceWindowResultSchema,
})

export const postXAmzTargetAmazonSSMDeleteOpsMetadataHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.DeleteOpsMetadata'),
  }),
  json: DeleteOpsMetadataRequestSchema,
  response: DeleteOpsMetadataResultSchema,
})

export const postXAmzTargetAmazonSSMDeleteParameterHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.DeleteParameter'),
  }),
  json: DeleteParameterRequestSchema,
  response: DeleteParameterResultSchema,
})

export const postXAmzTargetAmazonSSMDeleteParametersHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.DeleteParameters'),
  }),
  json: DeleteParametersRequestSchema,
  response: DeleteParametersResultSchema,
})

export const postXAmzTargetAmazonSSMDeletePatchBaselineHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.DeletePatchBaseline'),
  }),
  json: DeletePatchBaselineRequestSchema,
  response: DeletePatchBaselineResultSchema,
})

export const postXAmzTargetAmazonSSMDeleteResourceDataSyncHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.DeleteResourceDataSync'),
  }),
  json: DeleteResourceDataSyncRequestSchema,
  response: DeleteResourceDataSyncResultSchema,
})

export const postXAmzTargetAmazonSSMDeleteResourcePolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.DeleteResourcePolicy'),
  }),
  json: DeleteResourcePolicyRequestSchema,
  response: DeleteResourcePolicyResponseSchema,
})

export const postXAmzTargetAmazonSSMDeregisterManagedInstanceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.DeregisterManagedInstance'),
  }),
  json: DeregisterManagedInstanceRequestSchema,
  response: DeregisterManagedInstanceResultSchema,
})

export const postXAmzTargetAmazonSSMDeregisterPatchBaselineForPatchGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.DeregisterPatchBaselineForPatchGroup'),
  }),
  json: DeregisterPatchBaselineForPatchGroupRequestSchema,
  response: DeregisterPatchBaselineForPatchGroupResultSchema,
})

export const postXAmzTargetAmazonSSMDeregisterTargetFromMaintenanceWindowHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.DeregisterTargetFromMaintenanceWindow'),
  }),
  json: DeregisterTargetFromMaintenanceWindowRequestSchema,
  response: DeregisterTargetFromMaintenanceWindowResultSchema,
})

export const postXAmzTargetAmazonSSMDeregisterTaskFromMaintenanceWindowHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.DeregisterTaskFromMaintenanceWindow'),
  }),
  json: DeregisterTaskFromMaintenanceWindowRequestSchema,
  response: DeregisterTaskFromMaintenanceWindowResultSchema,
})

export const postXAmzTargetAmazonSSMDescribeActivationsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.DescribeActivations'),
  }),
  json: DescribeActivationsRequestSchema,
  response: DescribeActivationsResultSchema,
})

export const postXAmzTargetAmazonSSMDescribeAssociationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.DescribeAssociation'),
  }),
  json: DescribeAssociationRequestSchema,
  response: DescribeAssociationResultSchema,
})

export const postXAmzTargetAmazonSSMDescribeAssociationExecutionTargetsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.DescribeAssociationExecutionTargets'),
  }),
  json: DescribeAssociationExecutionTargetsRequestSchema,
  response: DescribeAssociationExecutionTargetsResultSchema,
})

export const postXAmzTargetAmazonSSMDescribeAssociationExecutionsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.DescribeAssociationExecutions'),
  }),
  json: DescribeAssociationExecutionsRequestSchema,
  response: DescribeAssociationExecutionsResultSchema,
})

export const postXAmzTargetAmazonSSMDescribeAutomationExecutionsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.DescribeAutomationExecutions'),
  }),
  json: DescribeAutomationExecutionsRequestSchema,
  response: DescribeAutomationExecutionsResultSchema,
})

export const postXAmzTargetAmazonSSMDescribeAutomationStepExecutionsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.DescribeAutomationStepExecutions'),
  }),
  json: DescribeAutomationStepExecutionsRequestSchema,
  response: DescribeAutomationStepExecutionsResultSchema,
})

export const postXAmzTargetAmazonSSMDescribeAvailablePatchesHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.DescribeAvailablePatches'),
  }),
  json: DescribeAvailablePatchesRequestSchema,
  response: DescribeAvailablePatchesResultSchema,
})

export const postXAmzTargetAmazonSSMDescribeDocumentHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.DescribeDocument'),
  }),
  json: DescribeDocumentRequestSchema,
  response: DescribeDocumentResultSchema,
})

export const postXAmzTargetAmazonSSMDescribeDocumentPermissionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.DescribeDocumentPermission'),
  }),
  json: DescribeDocumentPermissionRequestSchema,
  response: DescribeDocumentPermissionResponseSchema,
})

export const postXAmzTargetAmazonSSMDescribeEffectiveInstanceAssociationsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.DescribeEffectiveInstanceAssociations'),
  }),
  json: DescribeEffectiveInstanceAssociationsRequestSchema,
  response: DescribeEffectiveInstanceAssociationsResultSchema,
})

export const postXAmzTargetAmazonSSMDescribeEffectivePatchesForPatchBaselineHandler = defineHandler(
  {
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonSSM.DescribeEffectivePatchesForPatchBaseline'),
    }),
    json: DescribeEffectivePatchesForPatchBaselineRequestSchema,
    response: DescribeEffectivePatchesForPatchBaselineResultSchema,
  },
)

export const postXAmzTargetAmazonSSMDescribeInstanceAssociationsStatusHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.DescribeInstanceAssociationsStatus'),
  }),
  json: DescribeInstanceAssociationsStatusRequestSchema,
  response: DescribeInstanceAssociationsStatusResultSchema,
})

export const postXAmzTargetAmazonSSMDescribeInstanceInformationHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.DescribeInstanceInformation'),
  }),
  json: DescribeInstanceInformationRequestSchema,
  response: DescribeInstanceInformationResultSchema,
})

export const postXAmzTargetAmazonSSMDescribeInstancePatchStatesHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.DescribeInstancePatchStates'),
  }),
  json: DescribeInstancePatchStatesRequestSchema,
  response: DescribeInstancePatchStatesResultSchema,
})

export const postXAmzTargetAmazonSSMDescribeInstancePatchStatesForPatchGroupHandler = defineHandler(
  {
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonSSM.DescribeInstancePatchStatesForPatchGroup'),
    }),
    json: DescribeInstancePatchStatesForPatchGroupRequestSchema,
    response: DescribeInstancePatchStatesForPatchGroupResultSchema,
  },
)

export const postXAmzTargetAmazonSSMDescribeInstancePatchesHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.DescribeInstancePatches'),
  }),
  json: DescribeInstancePatchesRequestSchema,
  response: DescribeInstancePatchesResultSchema,
})

export const postXAmzTargetAmazonSSMDescribeInventoryDeletionsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.DescribeInventoryDeletions'),
  }),
  json: DescribeInventoryDeletionsRequestSchema,
  response: DescribeInventoryDeletionsResultSchema,
})

export const postXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionTaskInvocationsHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonSSM.DescribeMaintenanceWindowExecutionTaskInvocations'),
    }),
    json: DescribeMaintenanceWindowExecutionTaskInvocationsRequestSchema,
    response: DescribeMaintenanceWindowExecutionTaskInvocationsResultSchema,
  })

export const postXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionTasksHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.DescribeMaintenanceWindowExecutionTasks'),
  }),
  json: DescribeMaintenanceWindowExecutionTasksRequestSchema,
  response: DescribeMaintenanceWindowExecutionTasksResultSchema,
})

export const postXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.DescribeMaintenanceWindowExecutions'),
  }),
  json: DescribeMaintenanceWindowExecutionsRequestSchema,
  response: DescribeMaintenanceWindowExecutionsResultSchema,
})

export const postXAmzTargetAmazonSSMDescribeMaintenanceWindowScheduleHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.DescribeMaintenanceWindowSchedule'),
  }),
  json: DescribeMaintenanceWindowScheduleRequestSchema,
  response: DescribeMaintenanceWindowScheduleResultSchema,
})

export const postXAmzTargetAmazonSSMDescribeMaintenanceWindowTargetsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.DescribeMaintenanceWindowTargets'),
  }),
  json: DescribeMaintenanceWindowTargetsRequestSchema,
  response: DescribeMaintenanceWindowTargetsResultSchema,
})

export const postXAmzTargetAmazonSSMDescribeMaintenanceWindowTasksHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.DescribeMaintenanceWindowTasks'),
  }),
  json: DescribeMaintenanceWindowTasksRequestSchema,
  response: DescribeMaintenanceWindowTasksResultSchema,
})

export const postXAmzTargetAmazonSSMDescribeMaintenanceWindowsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.DescribeMaintenanceWindows'),
  }),
  json: DescribeMaintenanceWindowsRequestSchema,
  response: DescribeMaintenanceWindowsResultSchema,
})

export const postXAmzTargetAmazonSSMDescribeMaintenanceWindowsForTargetHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.DescribeMaintenanceWindowsForTarget'),
  }),
  json: DescribeMaintenanceWindowsForTargetRequestSchema,
  response: DescribeMaintenanceWindowsForTargetResultSchema,
})

export const postXAmzTargetAmazonSSMDescribeOpsItemsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.DescribeOpsItems'),
  }),
  json: DescribeOpsItemsRequestSchema,
  response: DescribeOpsItemsResponseSchema,
})

export const postXAmzTargetAmazonSSMDescribeParametersHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.DescribeParameters'),
  }),
  json: DescribeParametersRequestSchema,
  response: DescribeParametersResultSchema,
})

export const postXAmzTargetAmazonSSMDescribePatchBaselinesHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.DescribePatchBaselines'),
  }),
  json: DescribePatchBaselinesRequestSchema,
  response: DescribePatchBaselinesResultSchema,
})

export const postXAmzTargetAmazonSSMDescribePatchGroupStateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.DescribePatchGroupState'),
  }),
  json: DescribePatchGroupStateRequestSchema,
  response: DescribePatchGroupStateResultSchema,
})

export const postXAmzTargetAmazonSSMDescribePatchGroupsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.DescribePatchGroups'),
  }),
  json: DescribePatchGroupsRequestSchema,
  response: DescribePatchGroupsResultSchema,
})

export const postXAmzTargetAmazonSSMDescribePatchPropertiesHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.DescribePatchProperties'),
  }),
  json: DescribePatchPropertiesRequestSchema,
  response: DescribePatchPropertiesResultSchema,
})

export const postXAmzTargetAmazonSSMDescribeSessionsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.DescribeSessions'),
  }),
  json: DescribeSessionsRequestSchema,
  response: DescribeSessionsResponseSchema,
})

export const postXAmzTargetAmazonSSMDisassociateOpsItemRelatedItemHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.DisassociateOpsItemRelatedItem'),
  }),
  json: DisassociateOpsItemRelatedItemRequestSchema,
  response: DisassociateOpsItemRelatedItemResponseSchema,
})

export const postXAmzTargetAmazonSSMGetAutomationExecutionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.GetAutomationExecution'),
  }),
  json: GetAutomationExecutionRequestSchema,
  response: GetAutomationExecutionResultSchema,
})

export const postXAmzTargetAmazonSSMGetCalendarStateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.GetCalendarState'),
  }),
  json: GetCalendarStateRequestSchema,
  response: GetCalendarStateResponseSchema,
})

export const postXAmzTargetAmazonSSMGetCommandInvocationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.GetCommandInvocation'),
  }),
  json: GetCommandInvocationRequestSchema,
  response: GetCommandInvocationResultSchema,
})

export const postXAmzTargetAmazonSSMGetConnectionStatusHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.GetConnectionStatus'),
  }),
  json: GetConnectionStatusRequestSchema,
  response: GetConnectionStatusResponseSchema,
})

export const postXAmzTargetAmazonSSMGetDefaultPatchBaselineHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.GetDefaultPatchBaseline'),
  }),
  json: GetDefaultPatchBaselineRequestSchema,
  response: GetDefaultPatchBaselineResultSchema,
})

export const postXAmzTargetAmazonSSMGetDeployablePatchSnapshotForInstanceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.GetDeployablePatchSnapshotForInstance'),
  }),
  json: GetDeployablePatchSnapshotForInstanceRequestSchema,
  response: GetDeployablePatchSnapshotForInstanceResultSchema,
})

export const postXAmzTargetAmazonSSMGetDocumentHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.GetDocument'),
  }),
  json: GetDocumentRequestSchema,
  response: GetDocumentResultSchema,
})

export const postXAmzTargetAmazonSSMGetInventoryHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.GetInventory'),
  }),
  json: GetInventoryRequestSchema,
  response: GetInventoryResultSchema,
})

export const postXAmzTargetAmazonSSMGetInventorySchemaHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.GetInventorySchema'),
  }),
  json: GetInventorySchemaRequestSchema,
  response: GetInventorySchemaResultSchema,
})

export const postXAmzTargetAmazonSSMGetMaintenanceWindowHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.GetMaintenanceWindow'),
  }),
  json: GetMaintenanceWindowRequestSchema,
  response: GetMaintenanceWindowResultSchema,
})

export const postXAmzTargetAmazonSSMGetMaintenanceWindowExecutionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.GetMaintenanceWindowExecution'),
  }),
  json: GetMaintenanceWindowExecutionRequestSchema,
  response: GetMaintenanceWindowExecutionResultSchema,
})

export const postXAmzTargetAmazonSSMGetMaintenanceWindowExecutionTaskHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.GetMaintenanceWindowExecutionTask'),
  }),
  json: GetMaintenanceWindowExecutionTaskRequestSchema,
  response: GetMaintenanceWindowExecutionTaskResultSchema,
})

export const postXAmzTargetAmazonSSMGetMaintenanceWindowExecutionTaskInvocationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonSSM.GetMaintenanceWindowExecutionTaskInvocation'),
    }),
    json: GetMaintenanceWindowExecutionTaskInvocationRequestSchema,
    response: GetMaintenanceWindowExecutionTaskInvocationResultSchema,
  })

export const postXAmzTargetAmazonSSMGetMaintenanceWindowTaskHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.GetMaintenanceWindowTask'),
  }),
  json: GetMaintenanceWindowTaskRequestSchema,
  response: GetMaintenanceWindowTaskResultSchema,
})

export const postXAmzTargetAmazonSSMGetOpsItemHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.GetOpsItem'),
  }),
  json: GetOpsItemRequestSchema,
  response: GetOpsItemResponseSchema,
})

export const postXAmzTargetAmazonSSMGetOpsMetadataHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.GetOpsMetadata'),
  }),
  json: GetOpsMetadataRequestSchema,
  response: GetOpsMetadataResultSchema,
})

export const postXAmzTargetAmazonSSMGetOpsSummaryHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.GetOpsSummary'),
  }),
  json: GetOpsSummaryRequestSchema,
  response: GetOpsSummaryResultSchema,
})

export const postXAmzTargetAmazonSSMGetParameterHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.GetParameter'),
  }),
  json: GetParameterRequestSchema,
  response: GetParameterResultSchema,
})

export const postXAmzTargetAmazonSSMGetParameterHistoryHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.GetParameterHistory'),
  }),
  json: GetParameterHistoryRequestSchema,
  response: GetParameterHistoryResultSchema,
})

export const postXAmzTargetAmazonSSMGetParametersHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.GetParameters'),
  }),
  json: GetParametersRequestSchema,
  response: GetParametersResultSchema,
})

export const postXAmzTargetAmazonSSMGetParametersByPathHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.GetParametersByPath'),
  }),
  json: GetParametersByPathRequestSchema,
  response: GetParametersByPathResultSchema,
})

export const postXAmzTargetAmazonSSMGetPatchBaselineHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.GetPatchBaseline'),
  }),
  json: GetPatchBaselineRequestSchema,
  response: GetPatchBaselineResultSchema,
})

export const postXAmzTargetAmazonSSMGetPatchBaselineForPatchGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.GetPatchBaselineForPatchGroup'),
  }),
  json: GetPatchBaselineForPatchGroupRequestSchema,
  response: GetPatchBaselineForPatchGroupResultSchema,
})

export const postXAmzTargetAmazonSSMGetResourcePoliciesHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.GetResourcePolicies'),
  }),
  json: GetResourcePoliciesRequestSchema,
  response: GetResourcePoliciesResponseSchema,
})

export const postXAmzTargetAmazonSSMGetServiceSettingHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.GetServiceSetting'),
  }),
  json: GetServiceSettingRequestSchema,
  response: GetServiceSettingResultSchema,
})

export const postXAmzTargetAmazonSSMLabelParameterVersionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.LabelParameterVersion'),
  }),
  json: LabelParameterVersionRequestSchema,
  response: LabelParameterVersionResultSchema,
})

export const postXAmzTargetAmazonSSMListAssociationVersionsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.ListAssociationVersions'),
  }),
  json: ListAssociationVersionsRequestSchema,
  response: ListAssociationVersionsResultSchema,
})

export const postXAmzTargetAmazonSSMListAssociationsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.ListAssociations'),
  }),
  json: ListAssociationsRequestSchema,
  response: ListAssociationsResultSchema,
})

export const postXAmzTargetAmazonSSMListCommandInvocationsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.ListCommandInvocations'),
  }),
  json: ListCommandInvocationsRequestSchema,
  response: ListCommandInvocationsResultSchema,
})

export const postXAmzTargetAmazonSSMListCommandsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.ListCommands'),
  }),
  json: ListCommandsRequestSchema,
  response: ListCommandsResultSchema,
})

export const postXAmzTargetAmazonSSMListComplianceItemsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.ListComplianceItems'),
  }),
  json: ListComplianceItemsRequestSchema,
  response: ListComplianceItemsResultSchema,
})

export const postXAmzTargetAmazonSSMListComplianceSummariesHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.ListComplianceSummaries'),
  }),
  json: ListComplianceSummariesRequestSchema,
  response: ListComplianceSummariesResultSchema,
})

export const postXAmzTargetAmazonSSMListDocumentMetadataHistoryHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.ListDocumentMetadataHistory'),
  }),
  json: ListDocumentMetadataHistoryRequestSchema,
  response: ListDocumentMetadataHistoryResponseSchema,
})

export const postXAmzTargetAmazonSSMListDocumentVersionsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.ListDocumentVersions'),
  }),
  json: ListDocumentVersionsRequestSchema,
  response: ListDocumentVersionsResultSchema,
})

export const postXAmzTargetAmazonSSMListDocumentsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.ListDocuments'),
  }),
  json: ListDocumentsRequestSchema,
  response: ListDocumentsResultSchema,
})

export const postXAmzTargetAmazonSSMListInventoryEntriesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.ListInventoryEntries'),
  }),
  json: ListInventoryEntriesRequestSchema,
  response: ListInventoryEntriesResultSchema,
})

export const postXAmzTargetAmazonSSMListOpsItemEventsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.ListOpsItemEvents'),
  }),
  json: ListOpsItemEventsRequestSchema,
  response: ListOpsItemEventsResponseSchema,
})

export const postXAmzTargetAmazonSSMListOpsItemRelatedItemsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.ListOpsItemRelatedItems'),
  }),
  json: ListOpsItemRelatedItemsRequestSchema,
  response: ListOpsItemRelatedItemsResponseSchema,
})

export const postXAmzTargetAmazonSSMListOpsMetadataHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.ListOpsMetadata'),
  }),
  json: ListOpsMetadataRequestSchema,
  response: ListOpsMetadataResultSchema,
})

export const postXAmzTargetAmazonSSMListResourceComplianceSummariesHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.ListResourceComplianceSummaries'),
  }),
  json: ListResourceComplianceSummariesRequestSchema,
  response: ListResourceComplianceSummariesResultSchema,
})

export const postXAmzTargetAmazonSSMListResourceDataSyncHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.ListResourceDataSync'),
  }),
  json: ListResourceDataSyncRequestSchema,
  response: ListResourceDataSyncResultSchema,
})

export const postXAmzTargetAmazonSSMListTagsForResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResultSchema,
})

export const postXAmzTargetAmazonSSMModifyDocumentPermissionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.ModifyDocumentPermission'),
  }),
  json: ModifyDocumentPermissionRequestSchema,
  response: ModifyDocumentPermissionResponseSchema,
})

export const postXAmzTargetAmazonSSMPutComplianceItemsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.PutComplianceItems'),
  }),
  json: PutComplianceItemsRequestSchema,
  response: PutComplianceItemsResultSchema,
})

export const postXAmzTargetAmazonSSMPutInventoryHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.PutInventory'),
  }),
  json: PutInventoryRequestSchema,
  response: PutInventoryResultSchema,
})

export const postXAmzTargetAmazonSSMPutParameterHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.PutParameter'),
  }),
  json: PutParameterRequestSchema,
  response: PutParameterResultSchema,
})

export const postXAmzTargetAmazonSSMPutResourcePolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.PutResourcePolicy'),
  }),
  json: PutResourcePolicyRequestSchema,
  response: PutResourcePolicyResponseSchema,
})

export const postXAmzTargetAmazonSSMRegisterDefaultPatchBaselineHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.RegisterDefaultPatchBaseline'),
  }),
  json: RegisterDefaultPatchBaselineRequestSchema,
  response: RegisterDefaultPatchBaselineResultSchema,
})

export const postXAmzTargetAmazonSSMRegisterPatchBaselineForPatchGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.RegisterPatchBaselineForPatchGroup'),
  }),
  json: RegisterPatchBaselineForPatchGroupRequestSchema,
  response: RegisterPatchBaselineForPatchGroupResultSchema,
})

export const postXAmzTargetAmazonSSMRegisterTargetWithMaintenanceWindowHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.RegisterTargetWithMaintenanceWindow'),
  }),
  json: RegisterTargetWithMaintenanceWindowRequestSchema,
  response: RegisterTargetWithMaintenanceWindowResultSchema,
})

export const postXAmzTargetAmazonSSMRegisterTaskWithMaintenanceWindowHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.RegisterTaskWithMaintenanceWindow'),
  }),
  json: RegisterTaskWithMaintenanceWindowRequestSchema,
  response: RegisterTaskWithMaintenanceWindowResultSchema,
})

export const postXAmzTargetAmazonSSMRemoveTagsFromResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.RemoveTagsFromResource'),
  }),
  json: RemoveTagsFromResourceRequestSchema,
  response: RemoveTagsFromResourceResultSchema,
})

export const postXAmzTargetAmazonSSMResetServiceSettingHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.ResetServiceSetting'),
  }),
  json: ResetServiceSettingRequestSchema,
  response: ResetServiceSettingResultSchema,
})

export const postXAmzTargetAmazonSSMResumeSessionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.ResumeSession'),
  }),
  json: ResumeSessionRequestSchema,
  response: ResumeSessionResponseSchema,
})

export const postXAmzTargetAmazonSSMSendAutomationSignalHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.SendAutomationSignal'),
  }),
  json: SendAutomationSignalRequestSchema,
  response: SendAutomationSignalResultSchema,
})

export const postXAmzTargetAmazonSSMSendCommandHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.SendCommand'),
  }),
  json: SendCommandRequestSchema,
  response: SendCommandResultSchema,
})

export const postXAmzTargetAmazonSSMStartAssociationsOnceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.StartAssociationsOnce'),
  }),
  json: StartAssociationsOnceRequestSchema,
  response: StartAssociationsOnceResultSchema,
})

export const postXAmzTargetAmazonSSMStartAutomationExecutionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.StartAutomationExecution'),
  }),
  json: StartAutomationExecutionRequestSchema,
  response: StartAutomationExecutionResultSchema,
})

export const postXAmzTargetAmazonSSMStartChangeRequestExecutionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.StartChangeRequestExecution'),
  }),
  json: StartChangeRequestExecutionRequestSchema,
  response: StartChangeRequestExecutionResultSchema,
})

export const postXAmzTargetAmazonSSMStartSessionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.StartSession'),
  }),
  json: StartSessionRequestSchema,
  response: StartSessionResponseSchema,
})

export const postXAmzTargetAmazonSSMStopAutomationExecutionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.StopAutomationExecution'),
  }),
  json: StopAutomationExecutionRequestSchema,
  response: StopAutomationExecutionResultSchema,
})

export const postXAmzTargetAmazonSSMTerminateSessionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.TerminateSession'),
  }),
  json: TerminateSessionRequestSchema,
  response: TerminateSessionResponseSchema,
})

export const postXAmzTargetAmazonSSMUnlabelParameterVersionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.UnlabelParameterVersion'),
  }),
  json: UnlabelParameterVersionRequestSchema,
  response: UnlabelParameterVersionResultSchema,
})

export const postXAmzTargetAmazonSSMUpdateAssociationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.UpdateAssociation'),
  }),
  json: UpdateAssociationRequestSchema,
  response: UpdateAssociationResultSchema,
})

export const postXAmzTargetAmazonSSMUpdateAssociationStatusHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.UpdateAssociationStatus'),
  }),
  json: UpdateAssociationStatusRequestSchema,
  response: UpdateAssociationStatusResultSchema,
})

export const postXAmzTargetAmazonSSMUpdateDocumentHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.UpdateDocument'),
  }),
  json: UpdateDocumentRequestSchema,
  response: UpdateDocumentResultSchema,
})

export const postXAmzTargetAmazonSSMUpdateDocumentDefaultVersionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.UpdateDocumentDefaultVersion'),
  }),
  json: UpdateDocumentDefaultVersionRequestSchema,
  response: UpdateDocumentDefaultVersionResultSchema,
})

export const postXAmzTargetAmazonSSMUpdateDocumentMetadataHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.UpdateDocumentMetadata'),
  }),
  json: UpdateDocumentMetadataRequestSchema,
  response: UpdateDocumentMetadataResponseSchema,
})

export const postXAmzTargetAmazonSSMUpdateMaintenanceWindowHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.UpdateMaintenanceWindow'),
  }),
  json: UpdateMaintenanceWindowRequestSchema,
  response: UpdateMaintenanceWindowResultSchema,
})

export const postXAmzTargetAmazonSSMUpdateMaintenanceWindowTargetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.UpdateMaintenanceWindowTarget'),
  }),
  json: UpdateMaintenanceWindowTargetRequestSchema,
  response: UpdateMaintenanceWindowTargetResultSchema,
})

export const postXAmzTargetAmazonSSMUpdateMaintenanceWindowTaskHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.UpdateMaintenanceWindowTask'),
  }),
  json: UpdateMaintenanceWindowTaskRequestSchema,
  response: UpdateMaintenanceWindowTaskResultSchema,
})

export const postXAmzTargetAmazonSSMUpdateManagedInstanceRoleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.UpdateManagedInstanceRole'),
  }),
  json: UpdateManagedInstanceRoleRequestSchema,
  response: UpdateManagedInstanceRoleResultSchema,
})

export const postXAmzTargetAmazonSSMUpdateOpsItemHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.UpdateOpsItem'),
  }),
  json: UpdateOpsItemRequestSchema,
  response: UpdateOpsItemResponseSchema,
})

export const postXAmzTargetAmazonSSMUpdateOpsMetadataHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.UpdateOpsMetadata'),
  }),
  json: UpdateOpsMetadataRequestSchema,
  response: UpdateOpsMetadataResultSchema,
})

export const postXAmzTargetAmazonSSMUpdatePatchBaselineHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.UpdatePatchBaseline'),
  }),
  json: UpdatePatchBaselineRequestSchema,
  response: UpdatePatchBaselineResultSchema,
})

export const postXAmzTargetAmazonSSMUpdateResourceDataSyncHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.UpdateResourceDataSync'),
  }),
  json: UpdateResourceDataSyncRequestSchema,
  response: UpdateResourceDataSyncResultSchema,
})

export const postXAmzTargetAmazonSSMUpdateServiceSettingHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonSSM.UpdateServiceSetting'),
  }),
  json: UpdateServiceSettingRequestSchema,
  response: UpdateServiceSettingResultSchema,
})
