import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const AddTagsToResourceResultSchema = type({})

export type AddTagsToResourceResult = typeof AddTagsToResourceResultSchema.infer

export const ResourceTypeForTaggingSchema = type(
  "'Document' | 'ManagedInstance' | 'MaintenanceWindow' | 'Parameter' | 'PatchBaseline' | 'OpsItem' | 'OpsMetadata' | 'Automation' | 'Association'",
)

export type ResourceTypeForTagging = typeof ResourceTypeForTaggingSchema.infer

export const ResourceIdSchema = type('string')

export type ResourceId = typeof ResourceIdSchema.infer

export const TagKeySchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(type('unknown').describe('The name of the tag.')),
  Value: type(TagValueSchema).and(type('unknown').describe('The value of the tag.')),
}).describe(
  'Metadata that you assign to your Amazon Web Services resources. Tags enable you to categorize your resources in different ways, for example, by purpose, owner, or environment. In Amazon Web Services Systems Manager, you can apply tags to Systems Manager documents (SSM documents), managed nodes, maintenance windows, parameters, patch baselines, OpsItems, and OpsMetadata.',
)

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(type(TagSchema).array()).and(type('unknown[] <= 1000'))

export type TagList = typeof TagListSchema.infer

export const AddTagsToResourceRequestSchema = type({
  ResourceType: type(ResourceTypeForTaggingSchema).and(
    type('unknown').describe(
      '<p>Specifies the type of resource you are tagging.</p> <note> <p>The <code>ManagedInstance</code> type for this API operation is for on-premises managed nodes. You must specify the name of the managed node in the following format: <code>mi-<i>ID_number</i> </code>. For example, <code>mi-1a2b3c4d5e6f</code>.</p> </note>',
    ),
  ),
  ResourceId: type(ResourceIdSchema).and(
    type('unknown').describe(
      "<p>The resource ID you want to tag.</p> <p>Use the ID of the resource. Here are some examples:</p> <p> <code>MaintenanceWindow</code>: <code>mw-012345abcde</code> </p> <p> <code>PatchBaseline</code>: <code>pb-012345abcde</code> </p> <p> <code>Automation</code>: <code>example-c160-4567-8519-012345abcde</code> </p> <p> <code>OpsMetadata</code> object: <code>ResourceID</code> for tagging is created from the Amazon Resource Name (ARN) for the object. Specifically, <code>ResourceID</code> is created from the strings that come after the word <code>opsmetadata</code> in the ARN. For example, an OpsMetadata object with an ARN of <code>arn:aws:ssm:us-east-2:1234567890:opsmetadata/aws/ssm/MyGroup/appmanager</code> has a <code>ResourceID</code> of either <code>aws/ssm/MyGroup/appmanager</code> or <code>/aws/ssm/MyGroup/appmanager</code>.</p> <p>For the <code>Document</code> and <code>Parameter</code> values, use the name of the resource. If you're tagging a shared document, you must use the full ARN of the document.</p> <p> <code>ManagedInstance</code>: <code>mi-012345abcde</code> </p> <note> <p>The <code>ManagedInstance</code> type for this API operation is only for on-premises managed nodes. You must specify the name of the managed node in the following format: <code>mi-<i>ID_number</i> </code>. For example, <code>mi-1a2b3c4d5e6f</code>.</p> </note>",
    ),
  ),
  Tags: type(TagListSchema).and(
    type('unknown').describe(
      "<p>One or more tags. The value parameter is required.</p> <important> <p>Don't enter personally identifiable information in this field.</p> </important>",
    ),
  ),
})

export type AddTagsToResourceRequest = typeof AddTagsToResourceRequestSchema.infer

export const InvalidResourceTypeSchema = type('unknown')

export type InvalidResourceType = typeof InvalidResourceTypeSchema.infer

export const InvalidResourceIdSchema = type('unknown')

export type InvalidResourceId = typeof InvalidResourceIdSchema.infer

export const InternalServerErrorSchema = type('unknown')

export type InternalServerError = typeof InternalServerErrorSchema.infer

export const TooManyTagsErrorSchema = type('unknown')

export type TooManyTagsError = typeof TooManyTagsErrorSchema.infer

export const TooManyUpdatesSchema = type('unknown')

export type TooManyUpdates = typeof TooManyUpdatesSchema.infer

export const OpsItemRelatedItemAssociationIdSchema = type('string')

export type OpsItemRelatedItemAssociationId = typeof OpsItemRelatedItemAssociationIdSchema.infer

export const AssociateOpsItemRelatedItemResponseSchema = type({
  'AssociationId?': type(OpsItemRelatedItemAssociationIdSchema).and(
    type('unknown').describe('The association ID.'),
  ),
})

export type AssociateOpsItemRelatedItemResponse =
  typeof AssociateOpsItemRelatedItemResponseSchema.infer

export const OpsItemIdSchema = type('string').and(/^(oi)-[0-9a-f]{12}$/)

export type OpsItemId = typeof OpsItemIdSchema.infer

export const OpsItemRelatedItemAssociationTypeSchema = type('string')

export type OpsItemRelatedItemAssociationType = typeof OpsItemRelatedItemAssociationTypeSchema.infer

export const OpsItemRelatedItemAssociationResourceTypeSchema = type('string')

export type OpsItemRelatedItemAssociationResourceType =
  typeof OpsItemRelatedItemAssociationResourceTypeSchema.infer

export const OpsItemRelatedItemAssociationResourceUriSchema = type('string')

export type OpsItemRelatedItemAssociationResourceUri =
  typeof OpsItemRelatedItemAssociationResourceUriSchema.infer

export const AssociateOpsItemRelatedItemRequestSchema = type({
  OpsItemId: type(OpsItemIdSchema).and(
    type('unknown').describe(
      'The ID of the OpsItem to which you want to associate a resource as a related item.',
    ),
  ),
  AssociationType: type(OpsItemRelatedItemAssociationTypeSchema).and(
    type('unknown').describe(
      'The type of association that you want to create between an OpsItem and a resource. OpsCenter supports <code>IsParentOf</code> and <code>RelatesTo</code> association types.',
    ),
  ),
  ResourceType: type(OpsItemRelatedItemAssociationResourceTypeSchema).and(
    type('unknown').describe(
      '<p>The type of resource that you want to associate with an OpsItem. OpsCenter supports the following types:</p> <p> <code>AWS::SSMIncidents::IncidentRecord</code>: an Incident Manager incident. </p> <p> <code>AWS::SSM::Document</code>: a Systems Manager (SSM) document.</p>',
    ),
  ),
  ResourceUri: type(OpsItemRelatedItemAssociationResourceUriSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon Web Services resource that you want to associate with the OpsItem.',
    ),
  ),
})

export type AssociateOpsItemRelatedItemRequest =
  typeof AssociateOpsItemRelatedItemRequestSchema.infer

export const OpsItemNotFoundExceptionSchema = type('unknown')

export type OpsItemNotFoundException = typeof OpsItemNotFoundExceptionSchema.infer

export const OpsItemLimitExceededExceptionSchema = type('unknown')

export type OpsItemLimitExceededException = typeof OpsItemLimitExceededExceptionSchema.infer

export const OpsItemInvalidParameterExceptionSchema = type('unknown')

export type OpsItemInvalidParameterException = typeof OpsItemInvalidParameterExceptionSchema.infer

export const OpsItemRelatedItemAlreadyExistsExceptionSchema = type('unknown')

export type OpsItemRelatedItemAlreadyExistsException =
  typeof OpsItemRelatedItemAlreadyExistsExceptionSchema.infer

export const CancelCommandResultSchema = type({}).describe(
  'Whether or not the command was successfully canceled. There is no guarantee that a request can be canceled.',
)

export type CancelCommandResult = typeof CancelCommandResultSchema.infer

export const CommandIdSchema = type('string').narrow(
  (data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'),
)

export type CommandId = typeof CommandIdSchema.infer

export const InstanceIdSchema = type('string').and(/(^i-(\w{8}|\w{17})$)|(^mi-\w{17}$)/)

export type InstanceId = typeof InstanceIdSchema.infer

export const InstanceIdListSchema = type(type(InstanceIdSchema).array()).and(
  type('0 <= unknown[] <= 50'),
)

export type InstanceIdList = typeof InstanceIdListSchema.infer

export const CancelCommandRequestSchema = type({
  CommandId: type(CommandIdSchema).and(
    type('unknown').describe('The ID of the command you want to cancel.'),
  ),
  'InstanceIds?': type(InstanceIdListSchema).and(
    type('unknown').describe(
      '(Optional) A list of managed node IDs on which you want to cancel the command. If not provided, the command is canceled on every node on which it was requested.',
    ),
  ),
}).describe('<p/>')

export type CancelCommandRequest = typeof CancelCommandRequestSchema.infer

export const InvalidCommandIdSchema = type('unknown')

export type InvalidCommandId = typeof InvalidCommandIdSchema.infer

export const InvalidInstanceIdSchema = type('unknown')

export type InvalidInstanceId = typeof InvalidInstanceIdSchema.infer

export const DuplicateInstanceIdSchema = type('unknown')

export type DuplicateInstanceId = typeof DuplicateInstanceIdSchema.infer

export const MaintenanceWindowExecutionIdSchema = type('string')
  .and(/^[0-9a-fA-F]{8}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{12}$/)
  .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))

export type MaintenanceWindowExecutionId = typeof MaintenanceWindowExecutionIdSchema.infer

export const CancelMaintenanceWindowExecutionResultSchema = type({
  'WindowExecutionId?': type(MaintenanceWindowExecutionIdSchema).and(
    type('unknown').describe('The ID of the maintenance window execution that has been stopped.'),
  ),
})

export type CancelMaintenanceWindowExecutionResult =
  typeof CancelMaintenanceWindowExecutionResultSchema.infer

export const CancelMaintenanceWindowExecutionRequestSchema = type({
  WindowExecutionId: type(MaintenanceWindowExecutionIdSchema).and(
    type('unknown').describe('The ID of the maintenance window execution to stop.'),
  ),
})

export type CancelMaintenanceWindowExecutionRequest =
  typeof CancelMaintenanceWindowExecutionRequestSchema.infer

export const DoesNotExistExceptionSchema = type('unknown')

export type DoesNotExistException = typeof DoesNotExistExceptionSchema.infer

export const ActivationIdSchema = type('string').and(
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/,
)

export type ActivationId = typeof ActivationIdSchema.infer

export const ActivationCodeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))

export type ActivationCode = typeof ActivationCodeSchema.infer

export const CreateActivationResultSchema = type({
  'ActivationId?': type(ActivationIdSchema).and(
    type('unknown').describe(
      'The ID number generated by the system when it processed the activation. The activation ID functions like a user name.',
    ),
  ),
  'ActivationCode?': type(ActivationCodeSchema).and(
    type('unknown').describe(
      'The code the system generates when it processes the activation. The activation code functions like a password to validate the activation ID. ',
    ),
  ),
})

export type CreateActivationResult = typeof CreateActivationResultSchema.infer

export const ActivationDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ActivationDescription = typeof ActivationDescriptionSchema.infer

export const DefaultInstanceNameSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type DefaultInstanceName = typeof DefaultInstanceNameSchema.infer

export const IamRoleSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
)

export type IamRole = typeof IamRoleSchema.infer

export const RegistrationLimitSchema = type('number.integer >= 1 & number.integer <= 1000')

export type RegistrationLimit = typeof RegistrationLimitSchema.infer

export const ExpirationDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type ExpirationDate = typeof ExpirationDateSchema.infer

export const RegistrationMetadataKeySchema = type('string')
  .and(/^(?!\s*$).+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type RegistrationMetadataKey = typeof RegistrationMetadataKeySchema.infer

export const RegistrationMetadataValueSchema = type('string')
  .and(/^(?!\s*$).+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type RegistrationMetadataValue = typeof RegistrationMetadataValueSchema.infer

export const RegistrationMetadataItemSchema = type({
  Key: type(RegistrationMetadataKeySchema).and(
    type('unknown').describe('Reserved for internal use.'),
  ),
  Value: type(RegistrationMetadataValueSchema).and(
    type('unknown').describe('Reserved for internal use.'),
  ),
}).describe('Reserved for internal use.')

export type RegistrationMetadataItem = typeof RegistrationMetadataItemSchema.infer

export const RegistrationMetadataListSchema = type(RegistrationMetadataItemSchema).array()

export type RegistrationMetadataList = typeof RegistrationMetadataListSchema.infer

export const CreateActivationRequestSchema = type({
  'Description?': type(ActivationDescriptionSchema).and(
    type('unknown').describe(
      "<p>A user-defined description of the resource that you want to register with Systems Manager. </p> <important> <p>Don't enter personally identifiable information in this field.</p> </important>",
    ),
  ),
  'DefaultInstanceName?': type(DefaultInstanceNameSchema).and(
    type('unknown').describe(
      "<p>The name of the registered, managed node as it will appear in the Amazon Web Services Systems Manager console or when you use the Amazon Web Services command line tools to list Systems Manager resources.</p> <important> <p>Don't enter personally identifiable information in this field.</p> </important>",
    ),
  ),
  IamRole: type(IamRoleSchema).and(
    type('unknown').describe(
      '<p>The name of the Identity and Access Management (IAM) role that you want to assign to the managed node. This IAM role must provide AssumeRole permissions for the Amazon Web Services Systems Manager service principal <code>ssm.amazonaws.com</code>. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-service-role.html">Create an IAM service role for a hybrid environment</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> <note> <p>You can\'t specify an IAM service-linked role for this parameter. You must create a unique role.</p> </note>',
    ),
  ),
  'RegistrationLimit?': type(RegistrationLimitSchema).and(
    type('unknown').describe(
      'Specify the maximum number of managed nodes you want to register. The default value is <code>1</code>.',
    ),
  ),
  'ExpirationDate?': type(ExpirationDateSchema).and(
    type('unknown').describe(
      'The date by which this activation request should expire, in timestamp format, such as "2021-07-07T00:00:00". You can specify a date up to 30 days in advance. If you don\'t provide an expiration date, the activation code expires in 24 hours.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      '<p>Optional metadata that you assign to a resource. Tags enable you to categorize a resource in different ways, such as by purpose, owner, or environment. For example, you might want to tag an activation to identify which servers or virtual machines (VMs) in your on-premises environment you intend to activate. In this case, you could specify the following key-value pairs:</p> <ul> <li> <p> <code>Key=OS,Value=Windows</code> </p> </li> <li> <p> <code>Key=Environment,Value=Production</code> </p> </li> </ul> <important> <p>When you install SSM Agent on your on-premises servers and VMs, you specify an activation ID and code. When you specify the activation ID and code, tags assigned to the activation are automatically applied to the on-premises servers or VMs.</p> </important> <p>You can\'t add tags to or delete tags from an existing activation. You can tag your on-premises servers, edge devices, and VMs after they connect to Systems Manager for the first time and are assigned a managed node ID. This means they are listed in the Amazon Web Services Systems Manager console with an ID that is prefixed with "mi-". For information about how to add tags to your managed nodes, see <a>AddTagsToResource</a>. For information about how to remove tags from your managed nodes, see <a>RemoveTagsFromResource</a>.</p>',
    ),
  ),
  'RegistrationMetadata?': type(RegistrationMetadataListSchema).and(
    type('unknown').describe('Reserved for internal use.'),
  ),
})

export type CreateActivationRequest = typeof CreateActivationRequestSchema.infer

export const InvalidParametersSchema = type('unknown')

export type InvalidParameters = typeof InvalidParametersSchema.infer

export const DocumentARNSchema = type('string').and(/^[a-zA-Z0-9_\-.:\/]{3,128}$/)

export type DocumentARN = typeof DocumentARNSchema.infer

export const AssociationVersionSchema = type('string').and(/([$]LATEST)|([1-9][0-9]*)/)

export type AssociationVersion = typeof AssociationVersionSchema.infer

export const DateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type DateTime = typeof DateTimeSchema.infer

export const AssociationStatusNameSchema = type("'Pending' | 'Success' | 'Failed'")

export type AssociationStatusName = typeof AssociationStatusNameSchema.infer

export const StatusMessageSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type StatusMessage = typeof StatusMessageSchema.infer

export const StatusAdditionalInfoSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
)

export type StatusAdditionalInfo = typeof StatusAdditionalInfoSchema.infer

export const AssociationStatusSchema = type({
  Date: type(DateTimeSchema).and(type('unknown').describe('The date when the status changed.')),
  Name: type(AssociationStatusNameSchema).and(type('unknown').describe('The status.')),
  Message: type(StatusMessageSchema).and(type('unknown').describe('The reason for the status.')),
  'AdditionalInfo?': type(StatusAdditionalInfoSchema).and(
    type('unknown').describe('A user-defined string.'),
  ),
}).describe('Describes an association status.')

export type AssociationStatus = typeof AssociationStatusSchema.infer

export const StatusNameSchema = type('string')

export type StatusName = typeof StatusNameSchema.infer

export const InstanceCountSchema = type('number.integer')

export type InstanceCount = typeof InstanceCountSchema.infer

export const AssociationStatusAggregatedCountSchema = type({ '[string]': InstanceCountSchema })

export type AssociationStatusAggregatedCount = typeof AssociationStatusAggregatedCountSchema.infer

export const AssociationOverviewSchema = type({
  'Status?': type(StatusNameSchema).and(
    type('unknown').describe(
      'The status of the association. Status can be: Pending, Success, or Failed.',
    ),
  ),
  'DetailedStatus?': type(StatusNameSchema).and(
    type('unknown').describe('A detailed status of the association.'),
  ),
  'AssociationStatusAggregatedCount?': type(AssociationStatusAggregatedCountSchema).and(
    type('unknown').describe(
      'Returns the number of targets for the association status. For example, if you created an association with two managed nodes, and one of them was successful, this would return the count of managed nodes by status.',
    ),
  ),
}).describe('Information about the association.')

export type AssociationOverview = typeof AssociationOverviewSchema.infer

export const DocumentVersionSchema = type('string').and(/([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)/)

export type DocumentVersion = typeof DocumentVersionSchema.infer

export const AutomationTargetParameterNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type AutomationTargetParameterName = typeof AutomationTargetParameterNameSchema.infer

export const ParameterValueSchema = type('string')

export type ParameterValue = typeof ParameterValueSchema.infer

export const ParameterValueListSchema = type(ParameterValueSchema).array()

export type ParameterValueList = typeof ParameterValueListSchema.infer

export const ParametersSchema = type({ '[string]': ParameterValueListSchema })

export type Parameters = typeof ParametersSchema.infer

export const AssociationIdSchema = type('string').and(
  /[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/,
)

export type AssociationId = typeof AssociationIdSchema.infer

export const TargetKeySchema = type('string')
  .and(/^[\p{L}\p{Z}\p{N}_.:\/=\-@]*$|resource-groups:ResourceTypeFilters|resource-groups:Name/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 163 || ctx.mustBe('at most 163 characters'))

export type TargetKey = typeof TargetKeySchema.infer

export const TargetValueSchema = type('string')

export type TargetValue = typeof TargetValueSchema.infer

export const TargetValuesSchema = type(type(TargetValueSchema).array()).and(
  type('0 <= unknown[] <= 50'),
)

export type TargetValues = typeof TargetValuesSchema.infer

export const TargetSchema = type({
  'Key?': type(TargetKeySchema).and(
    type('unknown').describe(
      'User-defined criteria for sending commands that target managed nodes that meet the criteria.',
    ),
  ),
  'Values?': type(TargetValuesSchema).and(
    type('unknown').describe(
      '<p>User-defined criteria that maps to <code>Key</code>. For example, if you specified <code>tag:ServerRole</code>, you could specify <code>value:WebServer</code> to run a command on instances that include EC2 tags of <code>ServerRole,WebServer</code>. </p> <p>Depending on the type of target, the maximum number of values for a key might be lower than the global maximum of 50.</p>',
    ),
  ),
}).describe(
  '<p>An array of search criteria that targets managed nodes using a key-value pair that you specify.</p> <note> <p> One or more targets must be specified for maintenance window Run Command-type tasks. Depending on the task, targets are optional for other maintenance window task types (Automation, Lambda, and Step Functions). For more information about running tasks that don\'t specify targets, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/maintenance-windows-targetless-tasks.html">Registering maintenance window tasks without targets</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> </note> <p>Supported formats include the following.</p> <ul> <li> <p> <code>Key=InstanceIds,Values=&lt;instance-id-1&gt;,&lt;instance-id-2&gt;,&lt;instance-id-3&gt;</code> </p> </li> <li> <p> <code>Key=tag:&lt;my-tag-key&gt;,Values=&lt;my-tag-value-1&gt;,&lt;my-tag-value-2&gt;</code> </p> </li> <li> <p> <code>Key=tag-key,Values=&lt;my-tag-key-1&gt;,&lt;my-tag-key-2&gt;</code> </p> </li> <li> <p> <b>Run Command and Maintenance window targets only</b>: <code>Key=resource-groups:Name,Values=&lt;resource-group-name&gt;</code> </p> </li> <li> <p> <b>Maintenance window targets only</b>: <code>Key=resource-groups:ResourceTypeFilters,Values=&lt;resource-type-1&gt;,&lt;resource-type-2&gt;</code> </p> </li> <li> <p> <b>Automation targets only</b>: <code>Key=ResourceGroup;Values=&lt;resource-group-name&gt;</code> </p> </li> </ul> <p>For example:</p> <ul> <li> <p> <code>Key=InstanceIds,Values=i-02573cafcfEXAMPLE,i-0471e04240EXAMPLE,i-07782c72faEXAMPLE</code> </p> </li> <li> <p> <code>Key=tag:CostCenter,Values=CostCenter1,CostCenter2,CostCenter3</code> </p> </li> <li> <p> <code>Key=tag-key,Values=Name,Instance-Type,CostCenter</code> </p> </li> <li> <p> <b>Run Command and Maintenance window targets only</b>: <code>Key=resource-groups:Name,Values=ProductionResourceGroup</code> </p> <p>This example demonstrates how to target all resources in the resource group <b>ProductionResourceGroup</b> in your maintenance window.</p> </li> <li> <p> <b>Maintenance window targets only</b>: <code>Key=resource-groups:ResourceTypeFilters,Values=AWS::EC2::INSTANCE,AWS::EC2::VPC</code> </p> <p>This example demonstrates how to target only Amazon Elastic Compute Cloud (Amazon EC2) instances and VPCs in your maintenance window.</p> </li> <li> <p> <b>Automation targets only</b>: <code>Key=ResourceGroup,Values=MyResourceGroup</code> </p> </li> <li> <p> <b>State Manager association targets only</b>: <code>Key=InstanceIds,Values=*</code> </p> <p>This example demonstrates how to target all managed instances in the Amazon Web Services Region where the association was created.</p> </li> </ul> <p>For more information about how to send commands that target managed nodes using <code>Key,Value</code> parameters, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/send-commands-multiple.html#send-commands-targeting">Targeting multiple instances</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
)

export type Target = typeof TargetSchema.infer

export const TargetsSchema = type(type(TargetSchema).array()).and(type('0 <= unknown[] <= 5'))

export type Targets = typeof TargetsSchema.infer

export const ScheduleExpressionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ScheduleExpression = typeof ScheduleExpressionSchema.infer

export const S3RegionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))

export type S3Region = typeof S3RegionSchema.infer

export const S3BucketNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type S3BucketName = typeof S3BucketNameSchema.infer

export const S3KeyPrefixSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
)

export type S3KeyPrefix = typeof S3KeyPrefixSchema.infer

export const S3OutputLocationSchema = type({
  'OutputS3Region?': type(S3RegionSchema).and(
    type('unknown').describe('The Amazon Web Services Region of the S3 bucket.'),
  ),
  'OutputS3BucketName?': type(S3BucketNameSchema).and(
    type('unknown').describe('The name of the S3 bucket.'),
  ),
  'OutputS3KeyPrefix?': type(S3KeyPrefixSchema).and(
    type('unknown').describe('The S3 bucket subfolder.'),
  ),
}).describe('An S3 bucket where you want to store the results of this request.')

export type S3OutputLocation = typeof S3OutputLocationSchema.infer

export const InstanceAssociationOutputLocationSchema = type({
  'S3Location?': type(S3OutputLocationSchema).and(
    type('unknown').describe('An S3 bucket where you want to store the results of this request.'),
  ),
}).describe(
  '<p>An S3 bucket where you want to store the results of this request.</p> <p>For the minimal permissions required to enable Amazon S3 output for an association, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-state-assoc.html">Creating associations</a> in the <i>Systems Manager User Guide</i>. </p>',
)

export type InstanceAssociationOutputLocation = typeof InstanceAssociationOutputLocationSchema.infer

export const AssociationNameSchema = type('string').and(/^[a-zA-Z0-9_\-.]{3,128}$/)

export type AssociationName = typeof AssociationNameSchema.infer

export const MaxErrorsSchema = type('string')
  .and(/^([1-9][0-9]*|[0]|[1-9][0-9]%|[0-9]%|100%)$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 7 || ctx.mustBe('at most 7 characters'))

export type MaxErrors = typeof MaxErrorsSchema.infer

export const MaxConcurrencySchema = type('string')
  .and(/^([1-9][0-9]*|[1-9][0-9]%|[1-9]%|100%)$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 7 || ctx.mustBe('at most 7 characters'))

export type MaxConcurrency = typeof MaxConcurrencySchema.infer

export const AssociationComplianceSeveritySchema = type(
  "'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' | 'UNSPECIFIED'",
)

export type AssociationComplianceSeverity = typeof AssociationComplianceSeveritySchema.infer

export const AssociationSyncComplianceSchema = type("'AUTO' | 'MANUAL'")

export type AssociationSyncCompliance = typeof AssociationSyncComplianceSchema.infer

export const ApplyOnlyAtCronIntervalSchema = type('boolean')

export type ApplyOnlyAtCronInterval = typeof ApplyOnlyAtCronIntervalSchema.infer

export const CalendarNameOrARNSchema = type('string')

export type CalendarNameOrARN = typeof CalendarNameOrARNSchema.infer

export const CalendarNameOrARNListSchema = type(CalendarNameOrARNSchema).array()

export type CalendarNameOrARNList = typeof CalendarNameOrARNListSchema.infer

export const AccountSchema = type('string')

export type Account = typeof AccountSchema.infer

export const AccountsSchema = type(type(AccountSchema).array()).and(type('1 <= unknown[] <= 50'))

export type Accounts = typeof AccountsSchema.infer

export const RegionSchema = type('string')

export type Region = typeof RegionSchema.infer

export const RegionsSchema = type(type(RegionSchema).array()).and(type('1 <= unknown[] <= 50'))

export type Regions = typeof RegionsSchema.infer

export const ExecutionRoleNameSchema = type('string')
  .and(/[\w+=,.@\/-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ExecutionRoleName = typeof ExecutionRoleNameSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const AlarmNameSchema = type('string')
  .and(/^(?!\s*$).+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type AlarmName = typeof AlarmNameSchema.infer

export const AlarmSchema = type({
  Name: type(AlarmNameSchema).and(type('unknown').describe('The name of your CloudWatch alarm.')),
}).describe('A CloudWatch alarm you apply to an automation or command.')

export type Alarm = typeof AlarmSchema.infer

export const AlarmListSchema = type(type(AlarmSchema).array()).and(type('unknown[] == 1'))

export type AlarmList = typeof AlarmListSchema.infer

export const AlarmConfigurationSchema = type({
  'IgnorePollAlarmFailure?': type(BooleanSchema).and(
    type('unknown').describe(
      'When this value is <i>true</i>, your automation or command continues to run in cases where we can’t retrieve alarm status information from CloudWatch. In cases where we successfully retrieve an alarm status of OK or INSUFFICIENT_DATA, the automation or command continues to run, regardless of this value. Default is <i>false</i>.',
    ),
  ),
  Alarms: type(AlarmListSchema).and(
    type('unknown').describe('The name of the CloudWatch alarm specified in the configuration.'),
  ),
}).describe('The details for the CloudWatch alarm you want to apply to an automation or command.')

export type AlarmConfiguration = typeof AlarmConfigurationSchema.infer

export const TargetLocationSchema = type({
  'Accounts?': type(AccountsSchema).and(
    type('unknown').describe(
      'The Amazon Web Services accounts targeted by the current Automation execution.',
    ),
  ),
  'Regions?': type(RegionsSchema).and(
    type('unknown').describe(
      'The Amazon Web Services Regions targeted by the current Automation execution.',
    ),
  ),
  'TargetLocationMaxConcurrency?': type(MaxConcurrencySchema).and(
    type('unknown').describe(
      'The maximum number of Amazon Web Services Regions and Amazon Web Services accounts allowed to run the Automation concurrently.',
    ),
  ),
  'TargetLocationMaxErrors?': type(MaxErrorsSchema).and(
    type('unknown').describe(
      'The maximum number of errors allowed before the system stops queueing additional Automation executions for the currently running Automation.',
    ),
  ),
  'ExecutionRoleName?': type(ExecutionRoleNameSchema).and(
    type('unknown').describe(
      'The Automation execution role used by the currently running Automation. If not specified, the default value is <code>AWS-SystemsManager-AutomationExecutionRole</code>.',
    ),
  ),
  'TargetLocationAlarmConfiguration?': AlarmConfigurationSchema,
}).describe(
  'The combination of Amazon Web Services Regions and Amazon Web Services accounts targeted by the current Automation execution.',
)

export type TargetLocation = typeof TargetLocationSchema.infer

export const TargetLocationsSchema = type(type(TargetLocationSchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type TargetLocations = typeof TargetLocationsSchema.infer

export const ScheduleOffsetSchema = type('number.integer >= 1 & number.integer <= 6')

export type ScheduleOffset = typeof ScheduleOffsetSchema.infer

export const TargetMapValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type TargetMapValue = typeof TargetMapValueSchema.infer

export const TargetMapValueListSchema = type(type(TargetMapValueSchema).array()).and(
  type('0 <= unknown[] <= 25'),
)

export type TargetMapValueList = typeof TargetMapValueListSchema.infer

export const TargetMapSchema = type({ '[string]': TargetMapValueListSchema })

export type TargetMap = typeof TargetMapSchema.infer

export const TargetMapsSchema = type(type(TargetMapSchema).array()).and(
  type('0 <= unknown[] <= 300'),
)

export type TargetMaps = typeof TargetMapsSchema.infer

export const ExternalAlarmStateSchema = type("'UNKNOWN' | 'ALARM'")

export type ExternalAlarmState = typeof ExternalAlarmStateSchema.infer

export const AlarmStateInformationSchema = type({
  Name: type(AlarmNameSchema).and(type('unknown').describe('The name of your CloudWatch alarm.')),
  State: type(ExternalAlarmStateSchema).and(
    type('unknown').describe('The state of your CloudWatch alarm.'),
  ),
}).describe('The details about the state of your CloudWatch alarm.')

export type AlarmStateInformation = typeof AlarmStateInformationSchema.infer

export const AlarmStateInformationListSchema = type(type(AlarmStateInformationSchema).array()).and(
  type('unknown[] == 1'),
)

export type AlarmStateInformationList = typeof AlarmStateInformationListSchema.infer

export const AssociationDescriptionSchema = type({
  'Name?': type(DocumentARNSchema).and(type('unknown').describe('The name of the SSM document.')),
  'InstanceId?': type(InstanceIdSchema).and(type('unknown').describe('The managed node ID.')),
  'AssociationVersion?': type(AssociationVersionSchema).and(
    type('unknown').describe('The association version.'),
  ),
  'Date?': type(DateTimeSchema).and(
    type('unknown').describe('The date when the association was made.'),
  ),
  'LastUpdateAssociationDate?': type(DateTimeSchema).and(
    type('unknown').describe('The date when the association was last updated.'),
  ),
  'Status?': type(AssociationStatusSchema).and(type('unknown').describe('The association status.')),
  'Overview?': type(AssociationOverviewSchema).and(
    type('unknown').describe('Information about the association.'),
  ),
  'DocumentVersion?': type(DocumentVersionSchema).and(
    type('unknown').describe('The document version.'),
  ),
  'AutomationTargetParameterName?': type(AutomationTargetParameterNameSchema).and(
    type('unknown').describe(
      'Choose the parameter that will define how your automation will branch out. This target is required for associations that use an Automation runbook and target resources by using rate controls. Automation is a capability of Amazon Web Services Systems Manager.',
    ),
  ),
  'Parameters?': type(ParametersSchema).and(
    type('unknown').describe('A description of the parameters for a document. '),
  ),
  'AssociationId?': type(AssociationIdSchema).and(type('unknown').describe('The association ID.')),
  'Targets?': type(TargetsSchema).and(
    type('unknown').describe('The managed nodes targeted by the request. '),
  ),
  'ScheduleExpression?': type(ScheduleExpressionSchema).and(
    type('unknown').describe(
      'A cron expression that specifies a schedule when the association runs.',
    ),
  ),
  'OutputLocation?': type(InstanceAssociationOutputLocationSchema).and(
    type('unknown').describe(
      'An S3 bucket where you want to store the output details of the request.',
    ),
  ),
  'LastExecutionDate?': type(DateTimeSchema).and(
    type('unknown').describe('The date on which the association was last run.'),
  ),
  'LastSuccessfulExecutionDate?': type(DateTimeSchema).and(
    type('unknown').describe('The last date on which the association was successfully run.'),
  ),
  'AssociationName?': type(AssociationNameSchema).and(
    type('unknown').describe('The association name.'),
  ),
  'MaxErrors?': type(MaxErrorsSchema).and(
    type('unknown').describe(
      "<p>The number of errors that are allowed before the system stops sending requests to run the association on additional targets. You can specify either an absolute number of errors, for example 10, or a percentage of the target set, for example 10%. If you specify 3, for example, the system stops sending requests when the fourth error is received. If you specify 0, then the system stops sending requests after the first error is returned. If you run an association on 50 managed nodes and set <code>MaxError</code> to 10%, then the system stops sending the request when the sixth error is received.</p> <p>Executions that are already running an association when <code>MaxErrors</code> is reached are allowed to complete, but some of these executions may fail as well. If you need to ensure that there won't be more than max-errors failed executions, set <code>MaxConcurrency</code> to 1 so that executions proceed one at a time.</p>",
    ),
  ),
  'MaxConcurrency?': type(MaxConcurrencySchema).and(
    type('unknown').describe(
      '<p>The maximum number of targets allowed to run the association at the same time. You can specify a number, for example 10, or a percentage of the target set, for example 10%. The default value is 100%, which means all targets run the association at the same time.</p> <p>If a new managed node starts and attempts to run an association while Systems Manager is running <code>MaxConcurrency</code> associations, the association is allowed to run. During the next association interval, the new managed node will process its association within the limit specified for <code>MaxConcurrency</code>.</p>',
    ),
  ),
  'ComplianceSeverity?': type(AssociationComplianceSeveritySchema).and(
    type('unknown').describe('The severity level that is assigned to the association.'),
  ),
  'SyncCompliance?': type(AssociationSyncComplianceSchema).and(
    type('unknown').describe(
      "<p>The mode for generating association compliance. You can specify <code>AUTO</code> or <code>MANUAL</code>. In <code>AUTO</code> mode, the system uses the status of the association execution to determine the compliance status. If the association execution runs successfully, then the association is <code>COMPLIANT</code>. If the association execution doesn't run successfully, the association is <code>NON-COMPLIANT</code>.</p> <p>In <code>MANUAL</code> mode, you must specify the <code>AssociationId</code> as a parameter for the <a>PutComplianceItems</a> API operation. In this case, compliance data isn't managed by State Manager, a capability of Amazon Web Services Systems Manager. It is managed by your direct call to the <a>PutComplianceItems</a> API operation.</p> <p>By default, all associations use <code>AUTO</code> mode.</p>",
    ),
  ),
  'ApplyOnlyAtCronInterval?': type(ApplyOnlyAtCronIntervalSchema).and(
    type('unknown').describe(
      "By default, when you create a new associations, the system runs it immediately after it is created and then according to the schedule you specified. Specify this option if you don't want an association to run immediately after you create it. This parameter isn't supported for rate expressions.",
    ),
  ),
  'CalendarNames?': type(CalendarNameOrARNListSchema).and(
    type('unknown').describe(
      'The names or Amazon Resource Names (ARNs) of the Change Calendar type documents your associations are gated under. The associations only run when that change calendar is open. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-change-calendar">Amazon Web Services Systems Manager Change Calendar</a>.',
    ),
  ),
  'TargetLocations?': type(TargetLocationsSchema).and(
    type('unknown').describe(
      'The combination of Amazon Web Services Regions and Amazon Web Services accounts where you want to run the association.',
    ),
  ),
  'ScheduleOffset?': type(ScheduleOffsetSchema).and(
    type('unknown').describe(
      'Number of days to wait after the scheduled day to run an association.',
    ),
  ),
  'TargetMaps?': type(TargetMapsSchema).and(
    type('unknown').describe(
      "A key-value mapping of document parameters to target resources. Both Targets and TargetMaps can't be specified together.",
    ),
  ),
  'AlarmConfiguration?': AlarmConfigurationSchema,
  'TriggeredAlarms?': type(AlarmStateInformationListSchema).and(
    type('unknown').describe('The CloudWatch alarm that was invoked during the association.'),
  ),
}).describe('Describes the parameters for a document.')

export type AssociationDescription = typeof AssociationDescriptionSchema.infer

export const CreateAssociationResultSchema = type({
  'AssociationDescription?': type(AssociationDescriptionSchema).and(
    type('unknown').describe('Information about the association.'),
  ),
})

export type CreateAssociationResult = typeof CreateAssociationResultSchema.infer

export const CreateAssociationRequestSchema = type({
  Name: type(DocumentARNSchema).and(
    type('unknown').describe(
      '<p>The name of the SSM Command document or Automation runbook that contains the configuration information for the managed node.</p> <p>You can specify Amazon Web Services-predefined documents, documents you created, or a document that is shared with you from another Amazon Web Services account.</p> <p>For Systems Manager documents (SSM documents) that are shared with you from other Amazon Web Services accounts, you must specify the complete SSM document ARN, in the following format:</p> <p> <code>arn:<i>partition</i>:ssm:<i>region</i>:<i>account-id</i>:document/<i>document-name</i> </code> </p> <p>For example:</p> <p> <code>arn:aws:ssm:us-east-2:12345678912:document/My-Shared-Document</code> </p> <p>For Amazon Web Services-predefined documents and SSM documents you created in your account, you only need to specify the document name. For example, <code>AWS-ApplyPatchBaseline</code> or <code>My-Document</code>.</p>',
    ),
  ),
  'DocumentVersion?': type(DocumentVersionSchema).and(
    type('unknown').describe(
      "<p>The document version you want to associate with the target(s). Can be a specific version or the default version.</p> <important> <p>State Manager doesn't support running associations that use a new version of a document if that document is shared from another account. State Manager always runs the <code>default</code> version of a document if shared from another account, even though the Systems Manager console shows that a new version was processed. If you want to run an association using a new version of a document shared form another account, you must set the document version to <code>default</code>.</p> </important>",
    ),
  ),
  'InstanceId?': type(InstanceIdSchema).and(
    type('unknown').describe(
      "<p>The managed node ID.</p> <note> <p> <code>InstanceId</code> has been deprecated. To specify a managed node ID for an association, use the <code>Targets</code> parameter. Requests that include the parameter <code>InstanceID</code> with Systems Manager documents (SSM documents) that use schema version 2.0 or later will fail. In addition, if you use the parameter <code>InstanceId</code>, you can't use the parameters <code>AssociationName</code>, <code>DocumentVersion</code>, <code>MaxErrors</code>, <code>MaxConcurrency</code>, <code>OutputLocation</code>, or <code>ScheduleExpression</code>. To use these parameters, you must use the <code>Targets</code> parameter.</p> </note>",
    ),
  ),
  'Parameters?': type(ParametersSchema).and(
    type('unknown').describe('The parameters for the runtime configuration of the document.'),
  ),
  'Targets?': type(TargetsSchema).and(
    type('unknown').describe(
      'The targets for the association. You can target managed nodes by using tags, Amazon Web Services resource groups, all managed nodes in an Amazon Web Services account, or individual managed node IDs. You can target all managed nodes in an Amazon Web Services account by specifying the <code>InstanceIds</code> key with a value of <code>*</code>. For more information about choosing targets for an association, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-state-manager-targets-and-rate-controls.html">Using targets and rate controls with State Manager associations</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
    ),
  ),
  'ScheduleExpression?': type(ScheduleExpressionSchema).and(
    type('unknown').describe(
      'A cron expression when the association will be applied to the target(s).',
    ),
  ),
  'OutputLocation?': type(InstanceAssociationOutputLocationSchema).and(
    type('unknown').describe(
      'An Amazon Simple Storage Service (Amazon S3) bucket where you want to store the output details of the request.',
    ),
  ),
  'AssociationName?': type(AssociationNameSchema).and(
    type('unknown').describe('Specify a descriptive name for the association.'),
  ),
  'AutomationTargetParameterName?': type(AutomationTargetParameterNameSchema).and(
    type('unknown').describe(
      'Choose the parameter that will define how your automation will branch out. This target is required for associations that use an Automation runbook and target resources by using rate controls. Automation is a capability of Amazon Web Services Systems Manager.',
    ),
  ),
  'MaxErrors?': type(MaxErrorsSchema).and(
    type('unknown').describe(
      "<p>The number of errors that are allowed before the system stops sending requests to run the association on additional targets. You can specify either an absolute number of errors, for example 10, or a percentage of the target set, for example 10%. If you specify 3, for example, the system stops sending requests when the fourth error is received. If you specify 0, then the system stops sending requests after the first error is returned. If you run an association on 50 managed nodes and set <code>MaxError</code> to 10%, then the system stops sending the request when the sixth error is received.</p> <p>Executions that are already running an association when <code>MaxErrors</code> is reached are allowed to complete, but some of these executions may fail as well. If you need to ensure that there won't be more than max-errors failed executions, set <code>MaxConcurrency</code> to 1 so that executions proceed one at a time.</p>",
    ),
  ),
  'MaxConcurrency?': type(MaxConcurrencySchema).and(
    type('unknown').describe(
      '<p>The maximum number of targets allowed to run the association at the same time. You can specify a number, for example 10, or a percentage of the target set, for example 10%. The default value is 100%, which means all targets run the association at the same time.</p> <p>If a new managed node starts and attempts to run an association while Systems Manager is running <code>MaxConcurrency</code> associations, the association is allowed to run. During the next association interval, the new managed node will process its association within the limit specified for <code>MaxConcurrency</code>.</p>',
    ),
  ),
  'ComplianceSeverity?': type(AssociationComplianceSeveritySchema).and(
    type('unknown').describe('The severity level to assign to the association.'),
  ),
  'SyncCompliance?': type(AssociationSyncComplianceSchema).and(
    type('unknown').describe(
      "<p>The mode for generating association compliance. You can specify <code>AUTO</code> or <code>MANUAL</code>. In <code>AUTO</code> mode, the system uses the status of the association execution to determine the compliance status. If the association execution runs successfully, then the association is <code>COMPLIANT</code>. If the association execution doesn't run successfully, the association is <code>NON-COMPLIANT</code>.</p> <p>In <code>MANUAL</code> mode, you must specify the <code>AssociationId</code> as a parameter for the <a>PutComplianceItems</a> API operation. In this case, compliance data isn't managed by State Manager. It is managed by your direct call to the <a>PutComplianceItems</a> API operation.</p> <p>By default, all associations use <code>AUTO</code> mode.</p>",
    ),
  ),
  'ApplyOnlyAtCronInterval?': type(ApplyOnlyAtCronIntervalSchema).and(
    type('unknown').describe(
      "By default, when you create a new association, the system runs it immediately after it is created and then according to the schedule you specified. Specify this option if you don't want an association to run immediately after you create it. This parameter isn't supported for rate expressions.",
    ),
  ),
  'CalendarNames?': type(CalendarNameOrARNListSchema).and(
    type('unknown').describe(
      'The names or Amazon Resource Names (ARNs) of the Change Calendar type documents you want to gate your associations under. The associations only run when that change calendar is open. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-change-calendar">Amazon Web Services Systems Manager Change Calendar</a>.',
    ),
  ),
  'TargetLocations?': type(TargetLocationsSchema).and(
    type('unknown').describe(
      'A location is a combination of Amazon Web Services Regions and Amazon Web Services accounts where you want to run the association. Use this action to create an association in multiple Regions and multiple accounts.',
    ),
  ),
  'ScheduleOffset?': type(ScheduleOffsetSchema).and(
    type('unknown').describe(
      '<p>Number of days to wait after the scheduled day to run an association. For example, if you specified a cron schedule of <code>cron(0 0 ? * THU#2 *)</code>, you could specify an offset of 3 to run the association each Sunday after the second Thursday of the month. For more information about cron schedules for associations, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/reference-cron-and-rate-expressions.html">Reference: Cron and rate expressions for Systems Manager</a> in the <i>Amazon Web Services Systems Manager User Guide</i>. </p> <note> <p>To use offsets, you must specify the <code>ApplyOnlyAtCronInterval</code> parameter. This option tells the system not to run an association immediately after you create it. </p> </note>',
    ),
  ),
  'TargetMaps?': type(TargetMapsSchema).and(
    type('unknown').describe(
      "A key-value mapping of document parameters to target resources. Both Targets and TargetMaps can't be specified together.",
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'Adds or overwrites one or more tags for a State Manager association. <i>Tags</i> are metadata that you can assign to your Amazon Web Services resources. Tags enable you to categorize your resources in different ways, for example, by purpose, owner, or environment. Each tag consists of a key and an optional value, both of which you define. ',
    ),
  ),
  'AlarmConfiguration?': AlarmConfigurationSchema,
})

export type CreateAssociationRequest = typeof CreateAssociationRequestSchema.infer

export const AssociationAlreadyExistsSchema = type('unknown')

export type AssociationAlreadyExists = typeof AssociationAlreadyExistsSchema.infer

export const AssociationLimitExceededSchema = type('unknown')

export type AssociationLimitExceeded = typeof AssociationLimitExceededSchema.infer

export const InvalidDocumentSchema = type('unknown')

export type InvalidDocument = typeof InvalidDocumentSchema.infer

export const InvalidDocumentVersionSchema = type('unknown')

export type InvalidDocumentVersion = typeof InvalidDocumentVersionSchema.infer

export const UnsupportedPlatformTypeSchema = type('unknown')

export type UnsupportedPlatformType = typeof UnsupportedPlatformTypeSchema.infer

export const InvalidOutputLocationSchema = type('unknown')

export type InvalidOutputLocation = typeof InvalidOutputLocationSchema.infer

export const InvalidTargetSchema = type('unknown')

export type InvalidTarget = typeof InvalidTargetSchema.infer

export const InvalidScheduleSchema = type('unknown')

export type InvalidSchedule = typeof InvalidScheduleSchema.infer

export const InvalidTargetMapsSchema = type('unknown')

export type InvalidTargetMaps = typeof InvalidTargetMapsSchema.infer

export const InvalidTagSchema = type('unknown')

export type InvalidTag = typeof InvalidTagSchema.infer

export const AssociationDescriptionListSchema = type(AssociationDescriptionSchema).array()

export type AssociationDescriptionList = typeof AssociationDescriptionListSchema.infer

export const CreateAssociationBatchRequestEntrySchema = type({
  Name: type(DocumentARNSchema).and(
    type('unknown').describe(
      '<p>The name of the SSM document that contains the configuration information for the managed node. You can specify Command or Automation runbooks.</p> <p>You can specify Amazon Web Services-predefined documents, documents you created, or a document that is shared with you from another account.</p> <p>For SSM documents that are shared with you from other Amazon Web Services accounts, you must specify the complete SSM document ARN, in the following format:</p> <p> <code>arn:aws:ssm:<i>region</i>:<i>account-id</i>:document/<i>document-name</i> </code> </p> <p>For example:</p> <p> <code>arn:aws:ssm:us-east-2:12345678912:document/My-Shared-Document</code> </p> <p>For Amazon Web Services-predefined documents and SSM documents you created in your account, you only need to specify the document name. For example, <code>AWS-ApplyPatchBaseline</code> or <code>My-Document</code>.</p>',
    ),
  ),
  'InstanceId?': type(InstanceIdSchema).and(
    type('unknown').describe(
      "<p>The managed node ID.</p> <note> <p> <code>InstanceId</code> has been deprecated. To specify a managed node ID for an association, use the <code>Targets</code> parameter. Requests that include the parameter <code>InstanceID</code> with Systems Manager documents (SSM documents) that use schema version 2.0 or later will fail. In addition, if you use the parameter <code>InstanceId</code>, you can't use the parameters <code>AssociationName</code>, <code>DocumentVersion</code>, <code>MaxErrors</code>, <code>MaxConcurrency</code>, <code>OutputLocation</code>, or <code>ScheduleExpression</code>. To use these parameters, you must use the <code>Targets</code> parameter.</p> </note>",
    ),
  ),
  'Parameters?': type(ParametersSchema).and(
    type('unknown').describe('A description of the parameters for a document. '),
  ),
  'AutomationTargetParameterName?': type(AutomationTargetParameterNameSchema).and(
    type('unknown').describe(
      'Specify the target for the association. This target is required for associations that use an Automation runbook and target resources by using rate controls. Automation is a capability of Amazon Web Services Systems Manager.',
    ),
  ),
  'DocumentVersion?': type(DocumentVersionSchema).and(
    type('unknown').describe('The document version.'),
  ),
  'Targets?': type(TargetsSchema).and(
    type('unknown').describe('The managed nodes targeted by the request.'),
  ),
  'ScheduleExpression?': type(ScheduleExpressionSchema).and(
    type('unknown').describe(
      'A cron expression that specifies a schedule when the association runs.',
    ),
  ),
  'OutputLocation?': type(InstanceAssociationOutputLocationSchema).and(
    type('unknown').describe('An S3 bucket where you want to store the results of this request.'),
  ),
  'AssociationName?': type(AssociationNameSchema).and(
    type('unknown').describe('Specify a descriptive name for the association.'),
  ),
  'MaxErrors?': type(MaxErrorsSchema).and(
    type('unknown').describe(
      "<p>The number of errors that are allowed before the system stops sending requests to run the association on additional targets. You can specify either an absolute number of errors, for example 10, or a percentage of the target set, for example 10%. If you specify 3, for example, the system stops sending requests when the fourth error is received. If you specify 0, then the system stops sending requests after the first error is returned. If you run an association on 50 managed nodes and set <code>MaxError</code> to 10%, then the system stops sending the request when the sixth error is received.</p> <p>Executions that are already running an association when <code>MaxErrors</code> is reached are allowed to complete, but some of these executions may fail as well. If you need to ensure that there won't be more than max-errors failed executions, set <code>MaxConcurrency</code> to 1 so that executions proceed one at a time.</p>",
    ),
  ),
  'MaxConcurrency?': type(MaxConcurrencySchema).and(
    type('unknown').describe(
      '<p>The maximum number of targets allowed to run the association at the same time. You can specify a number, for example 10, or a percentage of the target set, for example 10%. The default value is 100%, which means all targets run the association at the same time.</p> <p>If a new managed node starts and attempts to run an association while Systems Manager is running <code>MaxConcurrency</code> associations, the association is allowed to run. During the next association interval, the new managed node will process its association within the limit specified for <code>MaxConcurrency</code>.</p>',
    ),
  ),
  'ComplianceSeverity?': type(AssociationComplianceSeveritySchema).and(
    type('unknown').describe('The severity level to assign to the association.'),
  ),
  'SyncCompliance?': type(AssociationSyncComplianceSchema).and(
    type('unknown').describe(
      "<p>The mode for generating association compliance. You can specify <code>AUTO</code> or <code>MANUAL</code>. In <code>AUTO</code> mode, the system uses the status of the association execution to determine the compliance status. If the association execution runs successfully, then the association is <code>COMPLIANT</code>. If the association execution doesn't run successfully, the association is <code>NON-COMPLIANT</code>. </p> <p>In <code>MANUAL</code> mode, you must specify the <code>AssociationId</code> as a parameter for the <a>PutComplianceItems</a> API operation. In this case, compliance data isn't managed by State Manager, a capability of Amazon Web Services Systems Manager. It is managed by your direct call to the <a>PutComplianceItems</a> API operation.</p> <p>By default, all associations use <code>AUTO</code> mode.</p>",
    ),
  ),
  'ApplyOnlyAtCronInterval?': type(ApplyOnlyAtCronIntervalSchema).and(
    type('unknown').describe(
      "By default, when you create a new associations, the system runs it immediately after it is created and then according to the schedule you specified. Specify this option if you don't want an association to run immediately after you create it. This parameter isn't supported for rate expressions.",
    ),
  ),
  'CalendarNames?': type(CalendarNameOrARNListSchema).and(
    type('unknown').describe(
      'The names or Amazon Resource Names (ARNs) of the Change Calendar type documents your associations are gated under. The associations only run when that Change Calendar is open. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-change-calendar">Amazon Web Services Systems Manager Change Calendar</a>.',
    ),
  ),
  'TargetLocations?': type(TargetLocationsSchema).and(
    type('unknown').describe(
      'Use this action to create an association in multiple Regions and multiple accounts.',
    ),
  ),
  'ScheduleOffset?': type(ScheduleOffsetSchema).and(
    type('unknown').describe(
      'Number of days to wait after the scheduled day to run an association.',
    ),
  ),
  'TargetMaps?': type(TargetMapsSchema).and(
    type('unknown').describe(
      "A key-value mapping of document parameters to target resources. Both Targets and TargetMaps can't be specified together.",
    ),
  ),
  'AlarmConfiguration?': AlarmConfigurationSchema,
}).describe(
  'Describes the association of a Amazon Web Services Systems Manager document (SSM document) and a managed node.',
)

export type CreateAssociationBatchRequestEntry =
  typeof CreateAssociationBatchRequestEntrySchema.infer

export const BatchErrorMessageSchema = type('string')

export type BatchErrorMessage = typeof BatchErrorMessageSchema.infer

export const FaultSchema = type("'Client' | 'Server' | 'Unknown'")

export type Fault = typeof FaultSchema.infer

export const FailedCreateAssociationSchema = type({
  'Entry?': type(CreateAssociationBatchRequestEntrySchema).and(
    type('unknown').describe('The association.'),
  ),
  'Message?': type(BatchErrorMessageSchema).and(
    type('unknown').describe('A description of the failure.'),
  ),
  'Fault?': type(FaultSchema).and(type('unknown').describe('The source of the failure.')),
}).describe('Describes a failed association.')

export type FailedCreateAssociation = typeof FailedCreateAssociationSchema.infer

export const FailedCreateAssociationListSchema = type(FailedCreateAssociationSchema).array()

export type FailedCreateAssociationList = typeof FailedCreateAssociationListSchema.infer

export const CreateAssociationBatchResultSchema = type({
  'Successful?': type(AssociationDescriptionListSchema).and(
    type('unknown').describe('Information about the associations that succeeded.'),
  ),
  'Failed?': type(FailedCreateAssociationListSchema).and(
    type('unknown').describe('Information about the associations that failed.'),
  ),
})

export type CreateAssociationBatchResult = typeof CreateAssociationBatchResultSchema.infer

export const CreateAssociationBatchRequestEntriesSchema = type(
  type(CreateAssociationBatchRequestEntrySchema).array(),
).and(type('unknown[] >= 1'))

export type CreateAssociationBatchRequestEntries =
  typeof CreateAssociationBatchRequestEntriesSchema.infer

export const CreateAssociationBatchRequestSchema = type({
  Entries: type(CreateAssociationBatchRequestEntriesSchema).and(
    type('unknown').describe('One or more associations.'),
  ),
})

export type CreateAssociationBatchRequest = typeof CreateAssociationBatchRequestSchema.infer

export const DocumentSha1Schema = type('string')

export type DocumentSha1 = typeof DocumentSha1Schema.infer

export const DocumentHashSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type DocumentHash = typeof DocumentHashSchema.infer

export const DocumentHashTypeSchema = type("'Sha256' | 'Sha1'")

export type DocumentHashType = typeof DocumentHashTypeSchema.infer

export const DocumentDisplayNameSchema = type('string')
  .and(/^[\w\.\-\:\/ ]*$/)
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type DocumentDisplayName = typeof DocumentDisplayNameSchema.infer

export const DocumentVersionNameSchema = type('string').and(/^[a-zA-Z0-9_\-.]{1,128}$/)

export type DocumentVersionName = typeof DocumentVersionNameSchema.infer

export const DocumentOwnerSchema = type('string')

export type DocumentOwner = typeof DocumentOwnerSchema.infer

export const DocumentStatusSchema = type(
  "'Creating' | 'Active' | 'Updating' | 'Deleting' | 'Failed'",
).describe('The status of a document.')

export type DocumentStatus = typeof DocumentStatusSchema.infer

export const DocumentStatusInformationSchema = type('string')

export type DocumentStatusInformation = typeof DocumentStatusInformationSchema.infer

export const DescriptionInDocumentSchema = type('string')

export type DescriptionInDocument = typeof DescriptionInDocumentSchema.infer

export const DocumentParameterNameSchema = type('string')

export type DocumentParameterName = typeof DocumentParameterNameSchema.infer

export const DocumentParameterTypeSchema = type("'String' | 'StringList'")

export type DocumentParameterType = typeof DocumentParameterTypeSchema.infer

export const DocumentParameterDescrptionSchema = type('string')

export type DocumentParameterDescrption = typeof DocumentParameterDescrptionSchema.infer

export const DocumentParameterDefaultValueSchema = type('string')

export type DocumentParameterDefaultValue = typeof DocumentParameterDefaultValueSchema.infer

export const DocumentParameterSchema = type({
  'Name?': type(DocumentParameterNameSchema).and(
    type('unknown').describe('The name of the parameter.'),
  ),
  'Type?': type(DocumentParameterTypeSchema).and(
    type('unknown').describe('The type of parameter. The type can be either String or StringList.'),
  ),
  'Description?': type(DocumentParameterDescrptionSchema).and(
    type('unknown').describe(
      'A description of what the parameter does, how to use it, the default value, and whether or not the parameter is optional.',
    ),
  ),
  'DefaultValue?': type(DocumentParameterDefaultValueSchema).and(
    type('unknown').describe(
      'If specified, the default values for the parameters. Parameters without a default value are required. Parameters with a default value are optional.',
    ),
  ),
}).describe(
  'Parameters specified in a Systems Manager document that run on the server when the command is run. ',
)

export type DocumentParameter = typeof DocumentParameterSchema.infer

export const DocumentParameterListSchema = type(DocumentParameterSchema).array()

export type DocumentParameterList = typeof DocumentParameterListSchema.infer

export const PlatformTypeSchema = type("'Windows' | 'Linux' | 'MacOS'")

export type PlatformType = typeof PlatformTypeSchema.infer

export const PlatformTypeListSchema = type(PlatformTypeSchema).array()

export type PlatformTypeList = typeof PlatformTypeListSchema.infer

export const DocumentTypeSchema = type(
  "'Command' | 'Policy' | 'Automation' | 'Session' | 'Package' | 'ApplicationConfiguration' | 'ApplicationConfigurationSchema' | 'DeploymentStrategy' | 'ChangeCalendar' | 'Automation.ChangeTemplate' | 'ProblemAnalysis' | 'ProblemAnalysisTemplate' | 'CloudFormation' | 'ConformancePackTemplate' | 'QuickSetup'",
)

export type DocumentType = typeof DocumentTypeSchema.infer

export const DocumentSchemaVersionSchema = type('string').and(/([0-9]+)\.([0-9]+)/)

export type DocumentSchemaVersion = typeof DocumentSchemaVersionSchema.infer

export const DocumentFormatSchema = type("'YAML' | 'JSON' | 'TEXT'")

export type DocumentFormat = typeof DocumentFormatSchema.infer

export const TargetTypeSchema = type('string')
  .and(/^\/[\w\.\-\:\/]*$/)
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type TargetType = typeof TargetTypeSchema.infer

export const AttachmentNameSchema = type('string').and(/^[a-zA-Z0-9_\-.]{3,128}$/)

export type AttachmentName = typeof AttachmentNameSchema.infer

export const AttachmentInformationSchema = type({
  'Name?': type(AttachmentNameSchema).and(type('unknown').describe('The name of the attachment.')),
}).describe('An attribute of an attachment, such as the attachment name.')

export type AttachmentInformation = typeof AttachmentInformationSchema.infer

export const AttachmentInformationListSchema = type(AttachmentInformationSchema).array()

export type AttachmentInformationList = typeof AttachmentInformationListSchema.infer

export const RequireTypeSchema = type('string')
  .and(/^[a-zA-Z0-9_\-.]{1,128}$/)
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type RequireType = typeof RequireTypeSchema.infer

export const DocumentRequiresSchema = type({
  Name: type(DocumentARNSchema).and(
    type('unknown').describe(
      'The name of the required SSM document. The name can be an Amazon Resource Name (ARN).',
    ),
  ),
  'Version?': type(DocumentVersionSchema).and(
    type('unknown').describe('The document version required by the current document.'),
  ),
  'RequireType?': type(RequireTypeSchema).and(
    type('unknown').describe('The document type of the required SSM document.'),
  ),
  'VersionName?': type(DocumentVersionNameSchema).and(
    type('unknown').describe(
      'An optional field specifying the version of the artifact associated with the document. For example, "Release 12, Update 6". This value is unique across all versions of a document, and can\'t be changed.',
    ),
  ),
}).describe('An SSM document required by the current document.')

export type DocumentRequires = typeof DocumentRequiresSchema.infer

export const DocumentRequiresListSchema = type(type(DocumentRequiresSchema).array()).and(
  type('unknown[] >= 1'),
)

export type DocumentRequiresList = typeof DocumentRequiresListSchema.infer

export const DocumentAuthorSchema = type('string')

export type DocumentAuthor = typeof DocumentAuthorSchema.infer

export const ReviewStatusSchema = type("'APPROVED' | 'NOT_REVIEWED' | 'PENDING' | 'REJECTED'")

export type ReviewStatus = typeof ReviewStatusSchema.infer

export const ReviewerSchema = type('string')
  .and(/^[a-zA-Z0-9_\-.]{1,128}$/)
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type Reviewer = typeof ReviewerSchema.infer

export const ReviewInformationSchema = type({
  'ReviewedTime?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The time that the reviewer took action on the document review request.',
    ),
  ),
  'Status?': type(ReviewStatusSchema).and(
    type('unknown').describe('The current status of the document review request.'),
  ),
  'Reviewer?': type(ReviewerSchema).and(
    type('unknown').describe(
      'The reviewer assigned to take action on the document review request.',
    ),
  ),
}).describe('Information about the result of a document review request.')

export type ReviewInformation = typeof ReviewInformationSchema.infer

export const ReviewInformationListSchema = type(type(ReviewInformationSchema).array()).and(
  type('unknown[] >= 1'),
)

export type ReviewInformationList = typeof ReviewInformationListSchema.infer

export const CategorySchema = type('string').narrow(
  (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
)

export type Category = typeof CategorySchema.infer

export const CategoryListSchema = type(type(CategorySchema).array()).and(
  type('0 <= unknown[] <= 3'),
)

export type CategoryList = typeof CategoryListSchema.infer

export const CategoryEnumListSchema = type(type(CategorySchema).array()).and(
  type('0 <= unknown[] <= 3'),
)

export type CategoryEnumList = typeof CategoryEnumListSchema.infer

export const DocumentDescriptionSchema = type({
  'Sha1?': type(DocumentSha1Schema).and(
    type('unknown').describe('The SHA1 hash of the document, which you can use for verification.'),
  ),
  'Hash?': type(DocumentHashSchema).and(
    type('unknown').describe(
      '<p>The Sha256 or Sha1 hash created by the system when the document was created. </p> <note> <p>Sha1 hashes have been deprecated.</p> </note>',
    ),
  ),
  'HashType?': type(DocumentHashTypeSchema).and(
    type('unknown').describe(
      '<p>The hash type of the document. Valid values include <code>Sha256</code> or <code>Sha1</code>.</p> <note> <p>Sha1 hashes have been deprecated.</p> </note>',
    ),
  ),
  'Name?': type(DocumentARNSchema).and(type('unknown').describe('The name of the SSM document.')),
  'DisplayName?': type(DocumentDisplayNameSchema).and(
    type('unknown').describe(
      'The friendly name of the SSM document. This value can differ for each version of the document. If you want to update this value, see <a>UpdateDocument</a>.',
    ),
  ),
  'VersionName?': type(DocumentVersionNameSchema).and(
    type('unknown').describe('The version of the artifact associated with the document.'),
  ),
  'Owner?': type(DocumentOwnerSchema).and(
    type('unknown').describe('The Amazon Web Services user that created the document.'),
  ),
  'CreatedDate?': type(DateTimeSchema).and(
    type('unknown').describe('The date when the document was created.'),
  ),
  'Status?': type(DocumentStatusSchema).and(
    type('unknown').describe('The status of the SSM document.'),
  ),
  'StatusInformation?': type(DocumentStatusInformationSchema).and(
    type('unknown').describe(
      'A message returned by Amazon Web Services Systems Manager that explains the <code>Status</code> value. For example, a <code>Failed</code> status might be explained by the <code>StatusInformation</code> message, "The specified S3 bucket doesn\'t exist. Verify that the URL of the S3 bucket is correct."',
    ),
  ),
  'DocumentVersion?': type(DocumentVersionSchema).and(
    type('unknown').describe('The document version.'),
  ),
  'Description?': type(DescriptionInDocumentSchema).and(
    type('unknown').describe('A description of the document. '),
  ),
  'Parameters?': type(DocumentParameterListSchema).and(
    type('unknown').describe('A description of the parameters for a document.'),
  ),
  'PlatformTypes?': type(PlatformTypeListSchema).and(
    type('unknown').describe(
      'The list of operating system (OS) platforms compatible with this SSM document. ',
    ),
  ),
  'DocumentType?': type(DocumentTypeSchema).and(type('unknown').describe('The type of document.')),
  'SchemaVersion?': type(DocumentSchemaVersionSchema).and(
    type('unknown').describe('The schema version.'),
  ),
  'LatestVersion?': type(DocumentVersionSchema).and(
    type('unknown').describe('The latest version of the document.'),
  ),
  'DefaultVersion?': type(DocumentVersionSchema).and(
    type('unknown').describe('The default version.'),
  ),
  'DocumentFormat?': type(DocumentFormatSchema).and(
    type('unknown').describe('The document format, either JSON or YAML.'),
  ),
  'TargetType?': type(TargetTypeSchema).and(
    type('unknown').describe(
      'The target type which defines the kinds of resources the document can run on. For example, <code>/AWS::EC2::Instance</code>. For a list of valid resource types, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services resource and property types reference</a> in the <i>CloudFormation User Guide</i>. ',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The tags, or metadata, that have been applied to the document.'),
  ),
  'AttachmentsInformation?': type(AttachmentInformationListSchema).and(
    type('unknown').describe(
      'Details about the document attachments, including names, locations, sizes, and so on.',
    ),
  ),
  'Requires?': type(DocumentRequiresListSchema).and(
    type('unknown').describe(
      'A list of SSM documents required by a document. For example, an <code>ApplicationConfiguration</code> document requires an <code>ApplicationConfigurationSchema</code> document.',
    ),
  ),
  'Author?': type(DocumentAuthorSchema).and(
    type('unknown').describe('The user in your organization who created the document.'),
  ),
  'ReviewInformation?': type(ReviewInformationListSchema).and(
    type('unknown').describe('Details about the review of a document.'),
  ),
  'ApprovedVersion?': type(DocumentVersionSchema).and(
    type('unknown').describe(
      'The version of the document currently approved for use in the organization.',
    ),
  ),
  'PendingReviewVersion?': type(DocumentVersionSchema).and(
    type('unknown').describe('The version of the document that is currently under review.'),
  ),
  'ReviewStatus?': type(ReviewStatusSchema).and(
    type('unknown').describe('The current status of the review.'),
  ),
  'Category?': type(CategoryListSchema).and(
    type('unknown').describe(
      'The classification of a document to help you identify and categorize its use.',
    ),
  ),
  'CategoryEnum?': type(CategoryEnumListSchema).and(
    type('unknown').describe("The value that identifies a document's category."),
  ),
}).describe('Describes an Amazon Web Services Systems Manager document (SSM document). ')

export type DocumentDescription = typeof DocumentDescriptionSchema.infer

export const CreateDocumentResultSchema = type({
  'DocumentDescription?': type(DocumentDescriptionSchema).and(
    type('unknown').describe('Information about the SSM document.'),
  ),
})

export type CreateDocumentResult = typeof CreateDocumentResultSchema.infer

export const DocumentContentSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type DocumentContent = typeof DocumentContentSchema.infer

export const AttachmentsSourceKeySchema = type("'SourceUrl' | 'S3FileUrl' | 'AttachmentReference'")

export type AttachmentsSourceKey = typeof AttachmentsSourceKeySchema.infer

export const AttachmentsSourceValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type AttachmentsSourceValue = typeof AttachmentsSourceValueSchema.infer

export const AttachmentsSourceValuesSchema = type(type(AttachmentsSourceValueSchema).array()).and(
  type('unknown[] == 1'),
)

export type AttachmentsSourceValues = typeof AttachmentsSourceValuesSchema.infer

export const AttachmentIdentifierSchema = type('string').and(/^[a-zA-Z0-9_\-.]{3,128}$/)

export type AttachmentIdentifier = typeof AttachmentIdentifierSchema.infer

export const AttachmentsSourceSchema = type({
  'Key?': type(AttachmentsSourceKeySchema).and(
    type('unknown').describe(
      'The key of a key-value pair that identifies the location of an attachment to a document.',
    ),
  ),
  'Values?': type(AttachmentsSourceValuesSchema).and(
    type('unknown').describe(
      '<p>The value of a key-value pair that identifies the location of an attachment to a document. The format for <b>Value</b> depends on the type of key you specify.</p> <ul> <li> <p>For the key <i>SourceUrl</i>, the value is an S3 bucket location. For example:</p> <p> <code>"Values": [ "s3://doc-example-bucket/my-folder" ]</code> </p> </li> <li> <p>For the key <i>S3FileUrl</i>, the value is a file in an S3 bucket. For example:</p> <p> <code>"Values": [ "s3://doc-example-bucket/my-folder/my-file.py" ]</code> </p> </li> <li> <p>For the key <i>AttachmentReference</i>, the value is constructed from the name of another SSM document in your account, a version number of that document, and a file attached to that document version that you want to reuse. For example:</p> <p> <code>"Values": [ "MyOtherDocument/3/my-other-file.py" ]</code> </p> <p>However, if the SSM document is shared with you from another account, the full SSM document ARN must be specified instead of the document name only. For example:</p> <p> <code>"Values": [ "arn:aws:ssm:us-east-2:111122223333:document/OtherAccountDocument/3/their-file.py" ]</code> </p> </li> </ul>',
    ),
  ),
  'Name?': type(AttachmentIdentifierSchema).and(
    type('unknown').describe('The name of the document attachment file.'),
  ),
}).describe(
  'Identifying information about a document attachment, including the file name and a key-value pair that identifies the location of an attachment to a document.',
)

export type AttachmentsSource = typeof AttachmentsSourceSchema.infer

export const AttachmentsSourceListSchema = type(type(AttachmentsSourceSchema).array()).and(
  type('0 <= unknown[] <= 20'),
)

export type AttachmentsSourceList = typeof AttachmentsSourceListSchema.infer

export const DocumentNameSchema = type('string').and(/^[a-zA-Z0-9_\-.]{3,128}$/)

export type DocumentName = typeof DocumentNameSchema.infer

export const CreateDocumentRequestSchema = type({
  Content: type(DocumentContentSchema).and(
    type('unknown').describe(
      '<p>The content for the new SSM document in JSON or YAML format. The content of the document must not exceed 64KB. This quota also includes the content specified for input parameters at runtime. We recommend storing the contents for your new document in an external JSON or YAML file and referencing the file in a command.</p> <p>For examples, see the following topics in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/create-ssm-document-api.html">Create an SSM document (Amazon Web Services API)</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/create-ssm-document-cli.html">Create an SSM document (Amazon Web Services CLI)</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/create-ssm-document-api.html">Create an SSM document (API)</a> </p> </li> </ul>',
    ),
  ),
  'Requires?': type(DocumentRequiresListSchema).and(
    type('unknown').describe(
      'A list of SSM documents required by a document. This parameter is used exclusively by AppConfig. When a user creates an AppConfig configuration in an SSM document, the user must also specify a required document for validation purposes. In this case, an <code>ApplicationConfiguration</code> document requires an <code>ApplicationConfigurationSchema</code> document for validation purposes. For more information, see <a href="https://docs.aws.amazon.com/appconfig/latest/userguide/what-is-appconfig.html">What is AppConfig?</a> in the <i>AppConfig User Guide</i>.',
    ),
  ),
  'Attachments?': type(AttachmentsSourceListSchema).and(
    type('unknown').describe(
      'A list of key-value pairs that describe attachments to a version of a document.',
    ),
  ),
  Name: type(DocumentNameSchema).and(
    type('unknown').describe(
      "<p>A name for the SSM document.</p> <important> <p>You can't use the following strings as document name prefixes. These are reserved by Amazon Web Services for use as document name prefixes:</p> <ul> <li> <p> <code>aws</code> </p> </li> <li> <p> <code>amazon</code> </p> </li> <li> <p> <code>amzn</code> </p> </li> </ul> </important>",
    ),
  ),
  'DisplayName?': type(DocumentDisplayNameSchema).and(
    type('unknown').describe(
      'An optional field where you can specify a friendly name for the SSM document. This value can differ for each version of the document. You can update this value at a later time using the <a>UpdateDocument</a> operation.',
    ),
  ),
  'VersionName?': type(DocumentVersionNameSchema).and(
    type('unknown').describe(
      "An optional field specifying the version of the artifact you are creating with the document. For example, <code>Release12.1</code>. This value is unique across all versions of a document, and can't be changed.",
    ),
  ),
  'DocumentType?': type(DocumentTypeSchema).and(
    type('unknown').describe(
      '<p>The type of document to create.</p> <note> <p>The <code>DeploymentStrategy</code> document type is an internal-use-only document type reserved for AppConfig.</p> </note>',
    ),
  ),
  'DocumentFormat?': type(DocumentFormatSchema).and(
    type('unknown').describe(
      'Specify the document format for the request. The document format can be JSON, YAML, or TEXT. JSON is the default format.',
    ),
  ),
  'TargetType?': type(TargetTypeSchema).and(
    type('unknown').describe(
      "Specify a target type to define the kinds of resources the document can run on. For example, to run a document on EC2 instances, specify the following value: <code>/AWS::EC2::Instance</code>. If you specify a value of '/' the document can run on all types of resources. If you don't specify a value, the document can't run on any resources. For a list of valid resource types, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html\">Amazon Web Services resource and property types reference</a> in the <i>CloudFormation User Guide</i>. ",
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      '<p>Optional metadata that you assign to a resource. Tags enable you to categorize a resource in different ways, such as by purpose, owner, or environment. For example, you might want to tag an SSM document to identify the types of targets or the environment where it will run. In this case, you could specify the following key-value pairs:</p> <ul> <li> <p> <code>Key=OS,Value=Windows</code> </p> </li> <li> <p> <code>Key=Environment,Value=Production</code> </p> </li> </ul> <note> <p>To add tags to an existing SSM document, use the <a>AddTagsToResource</a> operation.</p> </note>',
    ),
  ),
})

export type CreateDocumentRequest = typeof CreateDocumentRequestSchema.infer

export const DocumentAlreadyExistsSchema = type('unknown')

export type DocumentAlreadyExists = typeof DocumentAlreadyExistsSchema.infer

export const MaxDocumentSizeExceededSchema = type('unknown')

export type MaxDocumentSizeExceeded = typeof MaxDocumentSizeExceededSchema.infer

export const InvalidDocumentContentSchema = type('unknown')

export type InvalidDocumentContent = typeof InvalidDocumentContentSchema.infer

export const DocumentLimitExceededSchema = type('unknown')

export type DocumentLimitExceeded = typeof DocumentLimitExceededSchema.infer

export const InvalidDocumentSchemaVersionSchema = type('unknown')

export type InvalidDocumentSchemaVersion = typeof InvalidDocumentSchemaVersionSchema.infer

export const MaintenanceWindowIdSchema = type('string')
  .and(/^mw-[0-9a-f]{17}$/)
  .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters'))

export type MaintenanceWindowId = typeof MaintenanceWindowIdSchema.infer

export const CreateMaintenanceWindowResultSchema = type({
  'WindowId?': type(MaintenanceWindowIdSchema).and(
    type('unknown').describe('The ID of the created maintenance window.'),
  ),
})

export type CreateMaintenanceWindowResult = typeof CreateMaintenanceWindowResultSchema.infer

export const MaintenanceWindowNameSchema = type('string')
  .and(/^[a-zA-Z0-9_\-.]{3,128}$/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type MaintenanceWindowName = typeof MaintenanceWindowNameSchema.infer

export const MaintenanceWindowDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type MaintenanceWindowDescription = typeof MaintenanceWindowDescriptionSchema.infer

export const MaintenanceWindowStringDateTimeSchema = type('string')

export type MaintenanceWindowStringDateTime = typeof MaintenanceWindowStringDateTimeSchema.infer

export const MaintenanceWindowScheduleSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type MaintenanceWindowSchedule = typeof MaintenanceWindowScheduleSchema.infer

export const MaintenanceWindowTimezoneSchema = type('string')

export type MaintenanceWindowTimezone = typeof MaintenanceWindowTimezoneSchema.infer

export const MaintenanceWindowOffsetSchema = type('number.integer >= 1 & number.integer <= 6')

export type MaintenanceWindowOffset = typeof MaintenanceWindowOffsetSchema.infer

export const MaintenanceWindowDurationHoursSchema = type(
  'number.integer >= 1 & number.integer <= 24',
)

export type MaintenanceWindowDurationHours = typeof MaintenanceWindowDurationHoursSchema.infer

export const MaintenanceWindowCutoffSchema = type('number.integer >= 0 & number.integer <= 23')

export type MaintenanceWindowCutoff = typeof MaintenanceWindowCutoffSchema.infer

export const MaintenanceWindowAllowUnassociatedTargetsSchema = type('boolean')

export type MaintenanceWindowAllowUnassociatedTargets =
  typeof MaintenanceWindowAllowUnassociatedTargetsSchema.infer

export const ClientTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ClientToken = typeof ClientTokenSchema.infer

export const CreateMaintenanceWindowRequestSchema = type({
  Name: type(MaintenanceWindowNameSchema).and(
    type('unknown').describe('The name of the maintenance window.'),
  ),
  'Description?': type(MaintenanceWindowDescriptionSchema).and(
    type('unknown').describe(
      'An optional description for the maintenance window. We recommend specifying a description to help you organize your maintenance windows. ',
    ),
  ),
  'StartDate?': type(MaintenanceWindowStringDateTimeSchema).and(
    type('unknown').describe(
      'The date and time, in ISO-8601 Extended format, for when you want the maintenance window to become active. <code>StartDate</code> allows you to delay activation of the maintenance window until the specified future date.',
    ),
  ),
  'EndDate?': type(MaintenanceWindowStringDateTimeSchema).and(
    type('unknown').describe(
      'The date and time, in ISO-8601 Extended format, for when you want the maintenance window to become inactive. <code>EndDate</code> allows you to set a date and time in the future when the maintenance window will no longer run.',
    ),
  ),
  Schedule: type(MaintenanceWindowScheduleSchema).and(
    type('unknown').describe(
      'The schedule of the maintenance window in the form of a cron or rate expression.',
    ),
  ),
  'ScheduleTimezone?': type(MaintenanceWindowTimezoneSchema).and(
    type('unknown').describe(
      'The time zone that the scheduled maintenance window executions are based on, in Internet Assigned Numbers Authority (IANA) format. For example: "America/Los_Angeles", "UTC", or "Asia/Seoul". For more information, see the <a href="https://www.iana.org/time-zones">Time Zone Database</a> on the IANA website.',
    ),
  ),
  'ScheduleOffset?': type(MaintenanceWindowOffsetSchema).and(
    type('unknown').describe(
      "<p>The number of days to wait after the date and time specified by a cron expression before running the maintenance window.</p> <p>For example, the following cron expression schedules a maintenance window to run on the third Tuesday of every month at 11:30 PM.</p> <p> <code>cron(30 23 ? * TUE#3 *)</code> </p> <p>If the schedule offset is <code>2</code>, the maintenance window won't run until two days later.</p>",
    ),
  ),
  Duration: type(MaintenanceWindowDurationHoursSchema).and(
    type('unknown').describe('The duration of the maintenance window in hours.'),
  ),
  Cutoff: type(MaintenanceWindowCutoffSchema).and(
    type('unknown').describe(
      'The number of hours before the end of the maintenance window that Amazon Web Services Systems Manager stops scheduling new tasks for execution.',
    ),
  ),
  AllowUnassociatedTargets: type(MaintenanceWindowAllowUnassociatedTargetsSchema).and(
    type('unknown').describe(
      "<p>Enables a maintenance window task to run on managed nodes, even if you haven't registered those nodes as targets. If enabled, then you must specify the unregistered managed nodes (by node ID) when you register a task with the maintenance window.</p> <p>If you don't enable this option, then you must specify previously-registered targets when you register a task with the maintenance window.</p>",
    ),
  ),
  'ClientToken?': type(ClientTokenSchema).and(
    type('unknown').describe('User-provided idempotency token.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      '<p>Optional metadata that you assign to a resource. Tags enable you to categorize a resource in different ways, such as by purpose, owner, or environment. For example, you might want to tag a maintenance window to identify the type of tasks it will run, the types of targets, and the environment it will run in. In this case, you could specify the following key-value pairs:</p> <ul> <li> <p> <code>Key=TaskType,Value=AgentUpdate</code> </p> </li> <li> <p> <code>Key=OS,Value=Windows</code> </p> </li> <li> <p> <code>Key=Environment,Value=Production</code> </p> </li> </ul> <note> <p>To add tags to an existing maintenance window, use the <a>AddTagsToResource</a> operation.</p> </note>',
    ),
  ),
})

export type CreateMaintenanceWindowRequest = typeof CreateMaintenanceWindowRequestSchema.infer

export const IdempotentParameterMismatchSchema = type('unknown')

export type IdempotentParameterMismatch = typeof IdempotentParameterMismatchSchema.infer

export const ResourceLimitExceededExceptionSchema = type('unknown')

export type ResourceLimitExceededException = typeof ResourceLimitExceededExceptionSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const OpsItemArnSchema = type('string')
  .and(/arn:(aws[a-zA-Z-]*)?:ssm:[a-z0-9-\.]{0,63}:[0-9]{12}:opsitem.*/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type OpsItemArn = typeof OpsItemArnSchema.infer

export const CreateOpsItemResponseSchema = type({
  'OpsItemId?': type(StringSchema).and(type('unknown').describe('The ID of the OpsItem.')),
  'OpsItemArn?': type(OpsItemArnSchema).and(
    type('unknown').describe('The OpsItem Amazon Resource Name (ARN).'),
  ),
})

export type CreateOpsItemResponse = typeof CreateOpsItemResponseSchema.infer

export const OpsItemDescriptionSchema = type('string')
  .and(/[\s\S]*\S[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type OpsItemDescription = typeof OpsItemDescriptionSchema.infer

export const OpsItemTypeSchema = type('string')

export type OpsItemType = typeof OpsItemTypeSchema.infer

export const OpsItemDataValueStringSchema = type('string').and(/[\s\S]*\S[\s\S]*/)

export type OpsItemDataValueString = typeof OpsItemDataValueStringSchema.infer

export const OpsItemDataTypeSchema = type("'SearchableString' | 'String'")

export type OpsItemDataType = typeof OpsItemDataTypeSchema.infer

export const OpsItemDataValueSchema = type({
  'Value?': type(OpsItemDataValueStringSchema).and(
    type('unknown').describe('The value of the OperationalData key.'),
  ),
  'Type?': type(OpsItemDataTypeSchema).and(
    type('unknown').describe(
      'The type of key-value pair. Valid types include <code>SearchableString</code> and <code>String</code>.',
    ),
  ),
}).describe('An object that defines the value of the key and its type in the OperationalData map.')

export type OpsItemDataValue = typeof OpsItemDataValueSchema.infer

export const OpsItemOperationalDataSchema = type({ '[string]': OpsItemDataValueSchema })

export type OpsItemOperationalData = typeof OpsItemOperationalDataSchema.infer

export const OpsItemNotificationSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an Amazon Simple Notification Service (Amazon SNS) topic where notifications are sent when this OpsItem is edited or changed.',
    ),
  ),
}).describe('A notification about the OpsItem.')

export type OpsItemNotification = typeof OpsItemNotificationSchema.infer

export const OpsItemNotificationsSchema = type(OpsItemNotificationSchema).array()

export type OpsItemNotifications = typeof OpsItemNotificationsSchema.infer

export const OpsItemPrioritySchema = type('number.integer >= 1 & number.integer <= 5')

export type OpsItemPriority = typeof OpsItemPrioritySchema.infer

export const RelatedOpsItemSchema = type({
  OpsItemId: type(StringSchema).and(
    type('unknown').describe('The ID of an OpsItem related to the current OpsItem.'),
  ),
}).describe(
  'An OpsItems that shares something in common with the current OpsItem. For example, related OpsItems can include OpsItems with similar error messages, impacted resources, or statuses for the impacted resource.',
)

export type RelatedOpsItem = typeof RelatedOpsItemSchema.infer

export const RelatedOpsItemsSchema = type(RelatedOpsItemSchema).array()

export type RelatedOpsItems = typeof RelatedOpsItemsSchema.infer

export const OpsItemSourceSchema = type('string')
  .and(/^(?!\s*$).+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type OpsItemSource = typeof OpsItemSourceSchema.infer

export const OpsItemTitleSchema = type('string')
  .and(/^(?!\s*$).+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type OpsItemTitle = typeof OpsItemTitleSchema.infer

export const OpsItemCategorySchema = type('string')
  .and(/^(?!\s*$).+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type OpsItemCategory = typeof OpsItemCategorySchema.infer

export const OpsItemSeveritySchema = type('string')
  .and(/^(?!\s*$).+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type OpsItemSeverity = typeof OpsItemSeveritySchema.infer

export const OpsItemAccountIdSchema = type('string').and(/^[0-9]{12}$/)

export type OpsItemAccountId = typeof OpsItemAccountIdSchema.infer

export const CreateOpsItemRequestSchema = type({
  Description: type(OpsItemDescriptionSchema).and(
    type('unknown').describe('Information about the OpsItem. '),
  ),
  'OpsItemType?': type(OpsItemTypeSchema).and(
    type('unknown').describe(
      '<p>The type of OpsItem to create. Systems Manager supports the following types of OpsItems:</p> <ul> <li> <p> <code>/aws/issue</code> </p> <p>This type of OpsItem is used for default OpsItems created by OpsCenter. </p> </li> <li> <p> <code>/aws/changerequest</code> </p> <p>This type of OpsItem is used by Change Manager for reviewing and approving or rejecting change requests. </p> </li> <li> <p> <code>/aws/insights</code> </p> <p>This type of OpsItem is used by OpsCenter for aggregating and reporting on duplicate OpsItems. </p> </li> </ul>',
    ),
  ),
  'OperationalData?': type(OpsItemOperationalDataSchema).and(
    type('unknown').describe(
      '<p>Operational data is custom data that provides useful reference details about the OpsItem. For example, you can specify log files, error strings, license keys, troubleshooting tips, or other relevant data. You enter operational data as key-value pairs. The key has a maximum length of 128 characters. The value has a maximum size of 20 KB.</p> <important> <p>Operational data keys <i>can\'t</i> begin with the following: <code>amazon</code>, <code>aws</code>, <code>amzn</code>, <code>ssm</code>, <code>/amazon</code>, <code>/aws</code>, <code>/amzn</code>, <code>/ssm</code>.</p> </important> <p>You can choose to make the data searchable by other users in the account or you can restrict search access. Searchable data means that all users with access to the OpsItem Overview page (as provided by the <a>DescribeOpsItems</a> API operation) can view and search on the specified data. Operational data that isn\'t searchable is only viewable by users who have access to the OpsItem (as provided by the <a>GetOpsItem</a> API operation).</p> <p>Use the <code>/aws/resources</code> key in OperationalData to specify a related resource in the request. Use the <code>/aws/automations</code> key in OperationalData to associate an Automation runbook with the OpsItem. To view Amazon Web Services CLI example commands that use these keys, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/OpsCenter-manually-create-OpsItems.html">Creating OpsItems manually</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
    ),
  ),
  'Notifications?': type(OpsItemNotificationsSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an SNS topic where notifications are sent when this OpsItem is edited or changed.',
    ),
  ),
  'Priority?': type(OpsItemPrioritySchema).and(
    type('unknown').describe(
      'The importance of this OpsItem in relation to other OpsItems in the system.',
    ),
  ),
  'RelatedOpsItems?': type(RelatedOpsItemsSchema).and(
    type('unknown').describe(
      'One or more OpsItems that share something in common with the current OpsItems. For example, related OpsItems can include OpsItems with similar error messages, impacted resources, or statuses for the impacted resource.',
    ),
  ),
  Source: type(OpsItemSourceSchema).and(
    type('unknown').describe(
      "<p>The origin of the OpsItem, such as Amazon EC2 or Systems Manager.</p> <note> <p>The source name can't contain the following strings: <code>aws</code>, <code>amazon</code>, and <code>amzn</code>. </p> </note>",
    ),
  ),
  Title: type(OpsItemTitleSchema).and(
    type('unknown').describe(
      'A short heading that describes the nature of the OpsItem and the impacted resource.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      '<p>Optional metadata that you assign to a resource.</p> <p>Tags use a key-value pair. For example:</p> <p> <code>Key=Department,Value=Finance</code> </p> <important> <p>To add tags to a new OpsItem, a user must have IAM permissions for both the <code>ssm:CreateOpsItems</code> operation and the <code>ssm:AddTagsToResource</code> operation. To add tags to an existing OpsItem, use the <a>AddTagsToResource</a> operation.</p> </important>',
    ),
  ),
  'Category?': type(OpsItemCategorySchema).and(
    type('unknown').describe('Specify a category to assign to an OpsItem. '),
  ),
  'Severity?': type(OpsItemSeveritySchema).and(
    type('unknown').describe('Specify a severity to assign to an OpsItem.'),
  ),
  'ActualStartTime?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The time a runbook workflow started. Currently reported only for the OpsItem type <code>/aws/changerequest</code>.',
    ),
  ),
  'ActualEndTime?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The time a runbook workflow ended. Currently reported only for the OpsItem type <code>/aws/changerequest</code>.',
    ),
  ),
  'PlannedStartTime?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The time specified in a change request for a runbook workflow to start. Currently supported only for the OpsItem type <code>/aws/changerequest</code>.',
    ),
  ),
  'PlannedEndTime?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The time specified in a change request for a runbook workflow to end. Currently supported only for the OpsItem type <code>/aws/changerequest</code>.',
    ),
  ),
  'AccountId?': type(OpsItemAccountIdSchema).and(
    type('unknown').describe(
      'The target Amazon Web Services account where you want to create an OpsItem. To make this call, your account must be configured to work with OpsItems across accounts. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/OpsCenter-setup.html">Set up OpsCenter</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
    ),
  ),
})

export type CreateOpsItemRequest = typeof CreateOpsItemRequestSchema.infer

export const OpsItemAlreadyExistsExceptionSchema = type('unknown')

export type OpsItemAlreadyExistsException = typeof OpsItemAlreadyExistsExceptionSchema.infer

export const OpsItemAccessDeniedExceptionSchema = type('unknown')

export type OpsItemAccessDeniedException = typeof OpsItemAccessDeniedExceptionSchema.infer

export const OpsMetadataArnSchema = type('string')
  .and(
    /arn:(aws[a-zA-Z-]*)?:ssm:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:opsmetadata\/([a-zA-Z0-9-_\.\/]*)/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters'))

export type OpsMetadataArn = typeof OpsMetadataArnSchema.infer

export const CreateOpsMetadataResultSchema = type({
  'OpsMetadataArn?': type(OpsMetadataArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the OpsMetadata Object or blob created by the call.',
    ),
  ),
})

export type CreateOpsMetadataResult = typeof CreateOpsMetadataResultSchema.infer

export const OpsMetadataResourceIdSchema = type('string')
  .and(/^(?!\s*$).+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type OpsMetadataResourceId = typeof OpsMetadataResourceIdSchema.infer

export const MetadataValueStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type MetadataValueString = typeof MetadataValueStringSchema.infer

export const MetadataValueSchema = type({
  'Value?': type(MetadataValueStringSchema).and(
    type('unknown').describe('Metadata value to assign to an Application Manager application.'),
  ),
}).describe('Metadata to assign to an Application Manager application.')

export type MetadataValue = typeof MetadataValueSchema.infer

export const MetadataMapSchema = type({ '[string]': MetadataValueSchema })

export type MetadataMap = typeof MetadataMapSchema.infer

export const CreateOpsMetadataRequestSchema = type({
  ResourceId: type(OpsMetadataResourceIdSchema).and(
    type('unknown').describe('A resource ID for a new Application Manager application.'),
  ),
  'Metadata?': type(MetadataMapSchema).and(
    type('unknown').describe('Metadata for a new Application Manager application. '),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      '<p>Optional metadata that you assign to a resource. You can specify a maximum of five tags for an OpsMetadata object. Tags enable you to categorize a resource in different ways, such as by purpose, owner, or environment. For example, you might want to tag an OpsMetadata object to identify an environment or target Amazon Web Services Region. In this case, you could specify the following key-value pairs:</p> <ul> <li> <p> <code>Key=Environment,Value=Production</code> </p> </li> <li> <p> <code>Key=Region,Value=us-east-2</code> </p> </li> </ul>',
    ),
  ),
})

export type CreateOpsMetadataRequest = typeof CreateOpsMetadataRequestSchema.infer

export const OpsMetadataAlreadyExistsExceptionSchema = type('unknown')

export type OpsMetadataAlreadyExistsException = typeof OpsMetadataAlreadyExistsExceptionSchema.infer

export const OpsMetadataTooManyUpdatesExceptionSchema = type('unknown')

export type OpsMetadataTooManyUpdatesException =
  typeof OpsMetadataTooManyUpdatesExceptionSchema.infer

export const OpsMetadataInvalidArgumentExceptionSchema = type('unknown')

export type OpsMetadataInvalidArgumentException =
  typeof OpsMetadataInvalidArgumentExceptionSchema.infer

export const OpsMetadataLimitExceededExceptionSchema = type('unknown')

export type OpsMetadataLimitExceededException = typeof OpsMetadataLimitExceededExceptionSchema.infer

export const BaselineIdSchema = type('string')
  .and(/^[a-zA-Z0-9_\-:\/]{20,128}$/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type BaselineId = typeof BaselineIdSchema.infer

export const CreatePatchBaselineResultSchema = type({
  'BaselineId?': type(BaselineIdSchema).and(
    type('unknown').describe('The ID of the created patch baseline.'),
  ),
})

export type CreatePatchBaselineResult = typeof CreatePatchBaselineResultSchema.infer

export const OperatingSystemSchema = type(
  "'WINDOWS' | 'AMAZON_LINUX' | 'AMAZON_LINUX_2' | 'AMAZON_LINUX_2022' | 'UBUNTU' | 'REDHAT_ENTERPRISE_LINUX' | 'SUSE' | 'CENTOS' | 'ORACLE_LINUX' | 'DEBIAN' | 'MACOS' | 'RASPBIAN' | 'ROCKY_LINUX' | 'ALMA_LINUX' | 'AMAZON_LINUX_2023'",
)

export type OperatingSystem = typeof OperatingSystemSchema.infer

export const BaselineNameSchema = type('string')
  .and(/^[a-zA-Z0-9_\-.]{3,128}$/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type BaselineName = typeof BaselineNameSchema.infer

export const PatchFilterKeySchema = type.enumerated(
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
)

export type PatchFilterKey = typeof PatchFilterKeySchema.infer

export const PatchFilterValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type PatchFilterValue = typeof PatchFilterValueSchema.infer

export const PatchFilterValueListSchema = type(type(PatchFilterValueSchema).array()).and(
  type('1 <= unknown[] <= 20'),
)

export type PatchFilterValueList = typeof PatchFilterValueListSchema.infer

export const PatchFilterSchema = type({
  Key: type(PatchFilterKeySchema).and(
    type('unknown').describe(
      '<p>The key for the filter.</p> <p>Run the <a>DescribePatchProperties</a> command to view lists of valid keys for each operating system type.</p>',
    ),
  ),
  Values: type(PatchFilterValueListSchema).and(
    type('unknown').describe(
      '<p>The value for the filter key.</p> <p>Run the <a>DescribePatchProperties</a> command to view lists of valid values for each key based on operating system type.</p>',
    ),
  ),
}).describe(
  '<p> Defines which patches should be included in a patch baseline.</p> <p>A patch filter consists of a key and a set of values. The filter key is a patch property. For example, the available filter keys for <code>WINDOWS</code> are <code>PATCH_SET</code>, <code>PRODUCT</code>, <code>PRODUCT_FAMILY</code>, <code>CLASSIFICATION</code>, and <code>MSRC_SEVERITY</code>.</p> <p>The filter values define a matching criterion for the patch property indicated by the key. For example, if the filter key is <code>PRODUCT</code> and the filter values are <code>["Office 2013", "Office 2016"]</code>, then the filter accepts all patches where product name is either "Office 2013" or "Office 2016". The filter values can be exact values for the patch property given as a key, or a wildcard (*), which matches all values.</p> <p>You can view lists of valid values for the patch properties by running the <code>DescribePatchProperties</code> command. For information about which patch properties can be used with each major operating system, see <a>DescribePatchProperties</a>.</p>',
)

export type PatchFilter = typeof PatchFilterSchema.infer

export const PatchFilterListSchema = type(type(PatchFilterSchema).array()).and(
  type('0 <= unknown[] <= 4'),
)

export type PatchFilterList = typeof PatchFilterListSchema.infer

export const PatchFilterGroupSchema = type({
  PatchFilters: type(PatchFilterListSchema).and(
    type('unknown').describe('The set of patch filters that make up the group.'),
  ),
}).describe('A set of patch filters, typically used for approval rules.')

export type PatchFilterGroup = typeof PatchFilterGroupSchema.infer

export const PatchComplianceLevelSchema = type(
  "'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' | 'INFORMATIONAL' | 'UNSPECIFIED'",
)

export type PatchComplianceLevel = typeof PatchComplianceLevelSchema.infer

export const ApproveAfterDaysSchema = type('number.integer >= 0 & number.integer <= 360')

export type ApproveAfterDays = typeof ApproveAfterDaysSchema.infer

export const PatchStringDateTimeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type PatchStringDateTime = typeof PatchStringDateTimeSchema.infer

export const PatchRuleSchema = type({
  PatchFilterGroup: type(PatchFilterGroupSchema).and(
    type('unknown').describe('The patch filter group that defines the criteria for the rule.'),
  ),
  'ComplianceLevel?': type(PatchComplianceLevelSchema).and(
    type('unknown').describe(
      'A compliance severity level for all approved patches in a patch baseline.',
    ),
  ),
  'ApproveAfterDays?': type(ApproveAfterDaysSchema).and(
    type('unknown').describe(
      'The number of days after the release date of each patch matched by the rule that the patch is marked as approved in the patch baseline. For example, a value of <code>7</code> means that patches are approved seven days after they are released. Not supported on Debian Server or Ubuntu Server.',
    ),
  ),
  'ApproveUntilDate?': type(PatchStringDateTimeSchema).and(
    type('unknown').describe(
      '<p>The cutoff date for auto approval of released patches. Any patches released on or before this date are installed automatically. Not supported on Debian Server or Ubuntu Server.</p> <p>Enter dates in the format <code>YYYY-MM-DD</code>. For example, <code>2021-12-31</code>.</p>',
    ),
  ),
  'EnableNonSecurity?': type(BooleanSchema).and(
    type('unknown').describe(
      'For managed nodes identified by the approval rule filters, enables a patch baseline to apply non-security updates available in the specified repository. The default value is <code>false</code>. Applies to Linux managed nodes only.',
    ),
  ),
}).describe('Defines an approval rule for a patch baseline.')

export type PatchRule = typeof PatchRuleSchema.infer

export const PatchRuleListSchema = type(type(PatchRuleSchema).array()).and(
  type('0 <= unknown[] <= 10'),
)

export type PatchRuleList = typeof PatchRuleListSchema.infer

export const PatchRuleGroupSchema = type({
  PatchRules: type(PatchRuleListSchema).and(
    type('unknown').describe('The rules that make up the rule group.'),
  ),
}).describe('A set of rules defining the approval rules for a patch baseline.')

export type PatchRuleGroup = typeof PatchRuleGroupSchema.infer

export const PatchIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type PatchId = typeof PatchIdSchema.infer

export const PatchIdListSchema = type(type(PatchIdSchema).array()).and(type('0 <= unknown[] <= 50'))

export type PatchIdList = typeof PatchIdListSchema.infer

export const PatchActionSchema = type("'ALLOW_AS_DEPENDENCY' | 'BLOCK'")

export type PatchAction = typeof PatchActionSchema.infer

export const BaselineDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type BaselineDescription = typeof BaselineDescriptionSchema.infer

export const PatchSourceNameSchema = type('string').and(/^[a-zA-Z0-9_\-.]{3,50}$/)

export type PatchSourceName = typeof PatchSourceNameSchema.infer

export const PatchSourceProductSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type PatchSourceProduct = typeof PatchSourceProductSchema.infer

export const PatchSourceProductListSchema = type(type(PatchSourceProductSchema).array()).and(
  type('1 <= unknown[] <= 20'),
)

export type PatchSourceProductList = typeof PatchSourceProductListSchema.infer

export const PatchSourceConfigurationSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type PatchSourceConfiguration = typeof PatchSourceConfigurationSchema.infer

export const PatchSourceSchema = type({
  Name: type(PatchSourceNameSchema).and(
    type('unknown').describe('The name specified to identify the patch source.'),
  ),
  Products: type(PatchSourceProductListSchema).and(
    type('unknown').describe(
      'The specific operating system versions a patch repository applies to, such as "Ubuntu16.04", "AmazonLinux2016.09", "RedhatEnterpriseLinux7.2" or "Suse12.7". For lists of supported product values, see <a>PatchFilter</a>.',
    ),
  ),
  Configuration: type(PatchSourceConfigurationSchema).and(
    type('unknown').describe(
      '<p>The value of the yum repo configuration. For example:</p> <p> <code>[main]</code> </p> <p> <code>name=MyCustomRepository</code> </p> <p> <code>baseurl=https://my-custom-repository</code> </p> <p> <code>enabled=1</code> </p> <note> <p>For information about other options available for your yum repository configuration, see <a href="https://man7.org/linux/man-pages/man5/dnf.conf.5.html">dnf.conf(5)</a>.</p> </note>',
    ),
  ),
}).describe(
  'Information about the patches to use to update the managed nodes, including target operating systems and source repository. Applies to Linux managed nodes only.',
)

export type PatchSource = typeof PatchSourceSchema.infer

export const PatchSourceListSchema = type(type(PatchSourceSchema).array()).and(
  type('0 <= unknown[] <= 20'),
)

export type PatchSourceList = typeof PatchSourceListSchema.infer

export const CreatePatchBaselineRequestSchema = type({
  'OperatingSystem?': type(OperatingSystemSchema).and(
    type('unknown').describe(
      'Defines the operating system the patch baseline applies to. The default value is <code>WINDOWS</code>.',
    ),
  ),
  Name: type(BaselineNameSchema).and(type('unknown').describe('The name of the patch baseline.')),
  'GlobalFilters?': type(PatchFilterGroupSchema).and(
    type('unknown').describe('A set of global filters used to include patches in the baseline.'),
  ),
  'ApprovalRules?': type(PatchRuleGroupSchema).and(
    type('unknown').describe('A set of rules used to include patches in the baseline.'),
  ),
  'ApprovedPatches?': type(PatchIdListSchema).and(
    type('unknown').describe(
      '<p>A list of explicitly approved patches for the baseline.</p> <p>For information about accepted formats for lists of approved patches and rejected patches, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager-approved-rejected-package-name-formats.html">About package name formats for approved and rejected patch lists</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
    ),
  ),
  'ApprovedPatchesComplianceLevel?': type(PatchComplianceLevelSchema).and(
    type('unknown').describe(
      'Defines the compliance level for approved patches. When an approved patch is reported as missing, this value describes the severity of the compliance violation. The default value is <code>UNSPECIFIED</code>.',
    ),
  ),
  'ApprovedPatchesEnableNonSecurity?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether the list of approved patches includes non-security updates that should be applied to the managed nodes. The default value is <code>false</code>. Applies to Linux managed nodes only.',
    ),
  ),
  'RejectedPatches?': type(PatchIdListSchema).and(
    type('unknown').describe(
      '<p>A list of explicitly rejected patches for the baseline.</p> <p>For information about accepted formats for lists of approved patches and rejected patches, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager-approved-rejected-package-name-formats.html">About package name formats for approved and rejected patch lists</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
    ),
  ),
  'RejectedPatchesAction?': type(PatchActionSchema).and(
    type('unknown').describe(
      "<p>The action for Patch Manager to take on patches included in the <code>RejectedPackages</code> list.</p> <ul> <li> <p> <b> <code>ALLOW_AS_DEPENDENCY</code> </b>: A package in the <code>Rejected</code> patches list is installed only if it is a dependency of another package. It is considered compliant with the patch baseline, and its status is reported as <code>InstalledOther</code>. This is the default action if no option is specified.</p> </li> <li> <p> <b> <code>BLOCK</code> </b>: Packages in the <code>RejectedPatches</code> list, and packages that include them as dependencies, aren't installed under any circumstances. If a package was installed before it was added to the Rejected patches list, it is considered non-compliant with the patch baseline, and its status is reported as <code>InstalledRejected</code>.</p> </li> </ul>",
    ),
  ),
  'Description?': type(BaselineDescriptionSchema).and(
    type('unknown').describe('A description of the patch baseline.'),
  ),
  'Sources?': type(PatchSourceListSchema).and(
    type('unknown').describe(
      'Information about the patches to use to update the managed nodes, including target operating systems and source repositories. Applies to Linux managed nodes only.',
    ),
  ),
  'ClientToken?': type(ClientTokenSchema).and(
    type('unknown').describe('User-provided idempotency token.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      '<p>Optional metadata that you assign to a resource. Tags enable you to categorize a resource in different ways, such as by purpose, owner, or environment. For example, you might want to tag a patch baseline to identify the severity level of patches it specifies and the operating system family it applies to. In this case, you could specify the following key-value pairs:</p> <ul> <li> <p> <code>Key=PatchSeverity,Value=Critical</code> </p> </li> <li> <p> <code>Key=OS,Value=Windows</code> </p> </li> </ul> <note> <p>To add tags to an existing patch baseline, use the <a>AddTagsToResource</a> operation.</p> </note>',
    ),
  ),
})

export type CreatePatchBaselineRequest = typeof CreatePatchBaselineRequestSchema.infer

export const CreateResourceDataSyncResultSchema = type({})

export type CreateResourceDataSyncResult = typeof CreateResourceDataSyncResultSchema.infer

export const ResourceDataSyncNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ResourceDataSyncName = typeof ResourceDataSyncNameSchema.infer

export const ResourceDataSyncS3BucketNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type ResourceDataSyncS3BucketName = typeof ResourceDataSyncS3BucketNameSchema.infer

export const ResourceDataSyncS3PrefixSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ResourceDataSyncS3Prefix = typeof ResourceDataSyncS3PrefixSchema.infer

export const ResourceDataSyncS3FormatSchema = type("'JsonSerDe'")

export type ResourceDataSyncS3Format = typeof ResourceDataSyncS3FormatSchema.infer

export const ResourceDataSyncS3RegionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ResourceDataSyncS3Region = typeof ResourceDataSyncS3RegionSchema.infer

export const ResourceDataSyncAWSKMSKeyARNSchema = type('string')
  .and(/arn:.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type ResourceDataSyncAWSKMSKeyARN = typeof ResourceDataSyncAWSKMSKeyARNSchema.infer

export const ResourceDataSyncDestinationDataSharingTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ResourceDataSyncDestinationDataSharingType =
  typeof ResourceDataSyncDestinationDataSharingTypeSchema.infer

export const ResourceDataSyncDestinationDataSharingSchema = type({
  'DestinationDataSharingType?': type(ResourceDataSyncDestinationDataSharingTypeSchema).and(
    type('unknown').describe('The sharing data type. Only <code>Organization</code> is supported.'),
  ),
}).describe(
  'Synchronize Amazon Web Services Systems Manager Inventory data from multiple Amazon Web Services accounts defined in Organizations to a centralized Amazon S3 bucket. Data is synchronized to individual key prefixes in the central bucket. Each key prefix represents a different Amazon Web Services account ID.',
)

export type ResourceDataSyncDestinationDataSharing =
  typeof ResourceDataSyncDestinationDataSharingSchema.infer

export const ResourceDataSyncS3DestinationSchema = type({
  BucketName: type(ResourceDataSyncS3BucketNameSchema).and(
    type('unknown').describe('The name of the S3 bucket where the aggregated data is stored.'),
  ),
  'Prefix?': type(ResourceDataSyncS3PrefixSchema).and(
    type('unknown').describe('An Amazon S3 prefix for the bucket.'),
  ),
  SyncFormat: type(ResourceDataSyncS3FormatSchema).and(
    type('unknown').describe(
      'A supported sync format. The following format is currently supported: JsonSerDe',
    ),
  ),
  Region: type(ResourceDataSyncS3RegionSchema).and(
    type('unknown').describe(
      'The Amazon Web Services Region with the S3 bucket targeted by the resource data sync.',
    ),
  ),
  'AWSKMSKeyARN?': type(ResourceDataSyncAWSKMSKeyARNSchema).and(
    type('unknown').describe(
      'The ARN of an encryption key for a destination in Amazon S3. Must belong to the same Region as the destination S3 bucket.',
    ),
  ),
  'DestinationDataSharing?': type(ResourceDataSyncDestinationDataSharingSchema).and(
    type('unknown').describe(
      'Enables destination data sharing. By default, this field is <code>null</code>.',
    ),
  ),
}).describe('Information about the target S3 bucket for the resource data sync.')

export type ResourceDataSyncS3Destination = typeof ResourceDataSyncS3DestinationSchema.infer

export const ResourceDataSyncTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ResourceDataSyncType = typeof ResourceDataSyncTypeSchema.infer

export const ResourceDataSyncSourceTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ResourceDataSyncSourceType = typeof ResourceDataSyncSourceTypeSchema.infer

export const ResourceDataSyncOrganizationSourceTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ResourceDataSyncOrganizationSourceType =
  typeof ResourceDataSyncOrganizationSourceTypeSchema.infer

export const ResourceDataSyncOrganizationalUnitIdSchema = type('string')
  .and(/^ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ResourceDataSyncOrganizationalUnitId =
  typeof ResourceDataSyncOrganizationalUnitIdSchema.infer

export const ResourceDataSyncOrganizationalUnitSchema = type({
  'OrganizationalUnitId?': type(ResourceDataSyncOrganizationalUnitIdSchema).and(
    type('unknown').describe('The Organizations unit ID data source for the sync.'),
  ),
}).describe('The Organizations organizational unit data source for the sync.')

export type ResourceDataSyncOrganizationalUnit =
  typeof ResourceDataSyncOrganizationalUnitSchema.infer

export const ResourceDataSyncOrganizationalUnitListSchema = type(
  type(ResourceDataSyncOrganizationalUnitSchema).array(),
).and(type('1 <= unknown[] <= 1000'))

export type ResourceDataSyncOrganizationalUnitList =
  typeof ResourceDataSyncOrganizationalUnitListSchema.infer

export const ResourceDataSyncAwsOrganizationsSourceSchema = type({
  OrganizationSourceType: type(ResourceDataSyncOrganizationSourceTypeSchema).and(
    type('unknown').describe(
      'If an Amazon Web Services organization is present, this is either <code>OrganizationalUnits</code> or <code>EntireOrganization</code>. For <code>OrganizationalUnits</code>, the data is aggregated from a set of organization units. For <code>EntireOrganization</code>, the data is aggregated from the entire Amazon Web Services organization.',
    ),
  ),
  'OrganizationalUnits?': type(ResourceDataSyncOrganizationalUnitListSchema).and(
    type('unknown').describe('The Organizations organization units included in the sync.'),
  ),
}).describe(
  "Information about the <code>AwsOrganizationsSource</code> resource data sync source. A sync source of this type can synchronize data from Organizations or, if an Amazon Web Services organization isn't present, from multiple Amazon Web Services Regions.",
)

export type ResourceDataSyncAwsOrganizationsSource =
  typeof ResourceDataSyncAwsOrganizationsSourceSchema.infer

export const ResourceDataSyncSourceRegionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ResourceDataSyncSourceRegion = typeof ResourceDataSyncSourceRegionSchema.infer

export const ResourceDataSyncSourceRegionListSchema = type(
  ResourceDataSyncSourceRegionSchema,
).array()

export type ResourceDataSyncSourceRegionList = typeof ResourceDataSyncSourceRegionListSchema.infer

export const ResourceDataSyncIncludeFutureRegionsSchema = type('boolean')

export type ResourceDataSyncIncludeFutureRegions =
  typeof ResourceDataSyncIncludeFutureRegionsSchema.infer

export const ResourceDataSyncEnableAllOpsDataSourcesSchema = type('boolean')

export type ResourceDataSyncEnableAllOpsDataSources =
  typeof ResourceDataSyncEnableAllOpsDataSourcesSchema.infer

export const ResourceDataSyncSourceSchema = type({
  SourceType: type(ResourceDataSyncSourceTypeSchema).and(
    type('unknown').describe(
      'The type of data source for the resource data sync. <code>SourceType</code> is either <code>AwsOrganizations</code> (if an organization is present in Organizations) or <code>SingleAccountMultiRegions</code>.',
    ),
  ),
  'AwsOrganizationsSource?': type(ResourceDataSyncAwsOrganizationsSourceSchema).and(
    type('unknown').describe(
      'Information about the <code>AwsOrganizationsSource</code> resource data sync source. A sync source of this type can synchronize data from Organizations.',
    ),
  ),
  SourceRegions: type(ResourceDataSyncSourceRegionListSchema).and(
    type('unknown').describe(
      'The <code>SyncSource</code> Amazon Web Services Regions included in the resource data sync.',
    ),
  ),
  'IncludeFutureRegions?': type(ResourceDataSyncIncludeFutureRegionsSchema).and(
    type('unknown').describe(
      'Whether to automatically synchronize and aggregate data from new Amazon Web Services Regions when those Regions come online.',
    ),
  ),
  'EnableAllOpsDataSources?': type(ResourceDataSyncEnableAllOpsDataSourcesSchema).and(
    type('unknown').describe(
      'When you create a resource data sync, if you choose one of the Organizations options, then Systems Manager automatically enables all OpsData sources in the selected Amazon Web Services Regions for all Amazon Web Services accounts in your organization (or in the selected organization units). For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/Explorer-resouce-data-sync-multiple-accounts-and-regions.html">About multiple account and Region resource data syncs</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
    ),
  ),
}).describe('Information about the source of the data included in the resource data sync.')

export type ResourceDataSyncSource = typeof ResourceDataSyncSourceSchema.infer

export const CreateResourceDataSyncRequestSchema = type({
  SyncName: type(ResourceDataSyncNameSchema).and(
    type('unknown').describe('A name for the configuration.'),
  ),
  'S3Destination?': type(ResourceDataSyncS3DestinationSchema).and(
    type('unknown').describe(
      'Amazon S3 configuration details for the sync. This parameter is required if the <code>SyncType</code> value is SyncToDestination.',
    ),
  ),
  'SyncType?': type(ResourceDataSyncTypeSchema).and(
    type('unknown').describe(
      'Specify <code>SyncToDestination</code> to create a resource data sync that synchronizes data to an S3 bucket for Inventory. If you specify <code>SyncToDestination</code>, you must provide a value for <code>S3Destination</code>. Specify <code>SyncFromSource</code> to synchronize data from a single account and multiple Regions, or multiple Amazon Web Services accounts and Amazon Web Services Regions, as listed in Organizations for Explorer. If you specify <code>SyncFromSource</code>, you must provide a value for <code>SyncSource</code>. The default value is <code>SyncToDestination</code>.',
    ),
  ),
  'SyncSource?': type(ResourceDataSyncSourceSchema).and(
    type('unknown').describe(
      'Specify information about the data sources to synchronize. This parameter is required if the <code>SyncType</code> value is SyncFromSource.',
    ),
  ),
})

export type CreateResourceDataSyncRequest = typeof CreateResourceDataSyncRequestSchema.infer

export const ResourceDataSyncCountExceededExceptionSchema = type('unknown')

export type ResourceDataSyncCountExceededException =
  typeof ResourceDataSyncCountExceededExceptionSchema.infer

export const ResourceDataSyncAlreadyExistsExceptionSchema = type('unknown')

export type ResourceDataSyncAlreadyExistsException =
  typeof ResourceDataSyncAlreadyExistsExceptionSchema.infer

export const ResourceDataSyncInvalidConfigurationExceptionSchema = type('unknown')

export type ResourceDataSyncInvalidConfigurationException =
  typeof ResourceDataSyncInvalidConfigurationExceptionSchema.infer

export const DeleteActivationResultSchema = type({})

export type DeleteActivationResult = typeof DeleteActivationResultSchema.infer

export const DeleteActivationRequestSchema = type({
  ActivationId: type(ActivationIdSchema).and(
    type('unknown').describe('The ID of the activation that you want to delete.'),
  ),
})

export type DeleteActivationRequest = typeof DeleteActivationRequestSchema.infer

export const InvalidActivationIdSchema = type('unknown')

export type InvalidActivationId = typeof InvalidActivationIdSchema.infer

export const InvalidActivationSchema = type('unknown')

export type InvalidActivation = typeof InvalidActivationSchema.infer

export const DeleteAssociationResultSchema = type({})

export type DeleteAssociationResult = typeof DeleteAssociationResultSchema.infer

export const DeleteAssociationRequestSchema = type({
  'Name?': type(DocumentARNSchema).and(type('unknown').describe('The name of the SSM document.')),
  'InstanceId?': type(InstanceIdSchema).and(
    type('unknown').describe(
      "<p>The managed node ID.</p> <note> <p> <code>InstanceId</code> has been deprecated. To specify a managed node ID for an association, use the <code>Targets</code> parameter. Requests that include the parameter <code>InstanceID</code> with Systems Manager documents (SSM documents) that use schema version 2.0 or later will fail. In addition, if you use the parameter <code>InstanceId</code>, you can't use the parameters <code>AssociationName</code>, <code>DocumentVersion</code>, <code>MaxErrors</code>, <code>MaxConcurrency</code>, <code>OutputLocation</code>, or <code>ScheduleExpression</code>. To use these parameters, you must use the <code>Targets</code> parameter.</p> </note>",
    ),
  ),
  'AssociationId?': type(AssociationIdSchema).and(
    type('unknown').describe('The association ID that you want to delete.'),
  ),
})

export type DeleteAssociationRequest = typeof DeleteAssociationRequestSchema.infer

export const AssociationDoesNotExistSchema = type('unknown')

export type AssociationDoesNotExist = typeof AssociationDoesNotExistSchema.infer

export const DeleteDocumentResultSchema = type({})

export type DeleteDocumentResult = typeof DeleteDocumentResultSchema.infer

export const DeleteDocumentRequestSchema = type({
  Name: type(DocumentNameSchema).and(type('unknown').describe('The name of the document.')),
  'DocumentVersion?': type(DocumentVersionSchema).and(
    type('unknown').describe(
      'The version of the document that you want to delete. If not provided, all versions of the document are deleted.',
    ),
  ),
  'VersionName?': type(DocumentVersionNameSchema).and(
    type('unknown').describe(
      'The version name of the document that you want to delete. If not provided, all versions of the document are deleted.',
    ),
  ),
  'Force?': type(BooleanSchema).and(
    type('unknown').describe(
      'Some SSM document types require that you specify a <code>Force</code> flag before you can delete the document. For example, you must specify a <code>Force</code> flag to delete a document of type <code>ApplicationConfigurationSchema</code>. You can restrict access to the <code>Force</code> flag in an Identity and Access Management (IAM) policy.',
    ),
  ),
})

export type DeleteDocumentRequest = typeof DeleteDocumentRequestSchema.infer

export const InvalidDocumentOperationSchema = type('unknown')

export type InvalidDocumentOperation = typeof InvalidDocumentOperationSchema.infer

export const AssociatedInstancesSchema = type('unknown')

export type AssociatedInstances = typeof AssociatedInstancesSchema.infer

export const UUIDSchema = type('string').and(
  /[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/,
)

export type UUID = typeof UUIDSchema.infer

export const InventoryItemTypeNameSchema = type('string')
  .and(/^(AWS|Custom):.*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type InventoryItemTypeName = typeof InventoryItemTypeNameSchema.infer

export const TotalCountSchema = type('number.integer')

export type TotalCount = typeof TotalCountSchema.infer

export const RemainingCountSchema = type('number.integer')

export type RemainingCount = typeof RemainingCountSchema.infer

export const InventoryItemSchemaVersionSchema = type('string').and(/^([0-9]{1,6})(\.[0-9]{1,6})$/)

export type InventoryItemSchemaVersion = typeof InventoryItemSchemaVersionSchema.infer

export const ResourceCountSchema = type('number.integer')

export type ResourceCount = typeof ResourceCountSchema.infer

export const InventoryDeletionSummaryItemSchema = type({
  'Version?': type(InventoryItemSchemaVersionSchema).and(
    type('unknown').describe('The inventory type version.'),
  ),
  'Count?': type(ResourceCountSchema).and(
    type('unknown').describe('A count of the number of deleted items.'),
  ),
  'RemainingCount?': type(RemainingCountSchema).and(
    type('unknown').describe('The remaining number of items to delete.'),
  ),
}).describe('Either a count, remaining count, or a version number in a delete inventory summary.')

export type InventoryDeletionSummaryItem = typeof InventoryDeletionSummaryItemSchema.infer

export const InventoryDeletionSummaryItemsSchema = type(InventoryDeletionSummaryItemSchema).array()

export type InventoryDeletionSummaryItems = typeof InventoryDeletionSummaryItemsSchema.infer

export const InventoryDeletionSummarySchema = type({
  'TotalCount?': type(TotalCountSchema).and(
    type('unknown').describe(
      "The total number of items to delete. This count doesn't change during the delete operation.",
    ),
  ),
  'RemainingCount?': type(RemainingCountSchema).and(
    type('unknown').describe('Remaining number of items to delete.'),
  ),
  'SummaryItems?': type(InventoryDeletionSummaryItemsSchema).and(
    type('unknown').describe('A list of counts and versions for deleted items.'),
  ),
}).describe('Information about the delete operation.')

export type InventoryDeletionSummary = typeof InventoryDeletionSummarySchema.infer

export const DeleteInventoryResultSchema = type({
  'DeletionId?': type(UUIDSchema).and(
    type('unknown').describe(
      'Every <code>DeleteInventory</code> operation is assigned a unique ID. This option returns a unique ID. You can use this ID to query the status of a delete operation. This option is useful for ensuring that a delete operation has completed before you begin other operations. ',
    ),
  ),
  'TypeName?': type(InventoryItemTypeNameSchema).and(
    type('unknown').describe('The name of the inventory data type specified in the request.'),
  ),
  'DeletionSummary?': type(InventoryDeletionSummarySchema).and(
    type('unknown').describe(
      'A summary of the delete operation. For more information about this summary, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-inventory-custom.html#sysman-inventory-delete-summary">Deleting custom inventory</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
    ),
  ),
})

export type DeleteInventoryResult = typeof DeleteInventoryResultSchema.infer

export const InventorySchemaDeleteOptionSchema = type("'DisableSchema' | 'DeleteSchema'")

export type InventorySchemaDeleteOption = typeof InventorySchemaDeleteOptionSchema.infer

export const DryRunSchema = type('boolean')

export type DryRun = typeof DryRunSchema.infer

export const DeleteInventoryRequestSchema = type({
  TypeName: type(InventoryItemTypeNameSchema).and(
    type('unknown').describe(
      'The name of the custom inventory type for which you want to delete either all previously collected data or the inventory type itself. ',
    ),
  ),
  'SchemaDeleteOption?': type(InventorySchemaDeleteOptionSchema).and(
    type('unknown').describe(
      "<p>Use the <code>SchemaDeleteOption</code> to delete a custom inventory type (schema). If you don't choose this option, the system only deletes existing inventory data associated with the custom inventory type. Choose one of the following options:</p> <p>DisableSchema: If you choose this option, the system ignores all inventory data for the specified version, and any earlier versions. To enable this schema again, you must call the <code>PutInventory</code> operation for a version greater than the disabled version.</p> <p>DeleteSchema: This option deletes the specified custom type from the Inventory service. You can recreate the schema later, if you want.</p>",
    ),
  ),
  'DryRun?': type(DryRunSchema).and(
    type('unknown').describe(
      'Use this option to view a summary of the deletion request without deleting any data or the data type. This option is useful when you only want to understand what will be deleted. Once you validate that the data to be deleted is what you intend to delete, you can run the same command without specifying the <code>DryRun</code> option.',
    ),
  ),
  'ClientToken?': type(UUIDSchema).and(
    type('unknown').describe('User-provided idempotency token.'),
  ),
})

export type DeleteInventoryRequest = typeof DeleteInventoryRequestSchema.infer

export const InvalidTypeNameExceptionSchema = type('unknown')

export type InvalidTypeNameException = typeof InvalidTypeNameExceptionSchema.infer

export const InvalidOptionExceptionSchema = type('unknown')

export type InvalidOptionException = typeof InvalidOptionExceptionSchema.infer

export const InvalidDeleteInventoryParametersExceptionSchema = type('unknown')

export type InvalidDeleteInventoryParametersException =
  typeof InvalidDeleteInventoryParametersExceptionSchema.infer

export const InvalidInventoryRequestExceptionSchema = type('unknown')

export type InvalidInventoryRequestException = typeof InvalidInventoryRequestExceptionSchema.infer

export const DeleteMaintenanceWindowResultSchema = type({
  'WindowId?': type(MaintenanceWindowIdSchema).and(
    type('unknown').describe('The ID of the deleted maintenance window.'),
  ),
})

export type DeleteMaintenanceWindowResult = typeof DeleteMaintenanceWindowResultSchema.infer

export const DeleteMaintenanceWindowRequestSchema = type({
  WindowId: type(MaintenanceWindowIdSchema).and(
    type('unknown').describe('The ID of the maintenance window to delete.'),
  ),
})

export type DeleteMaintenanceWindowRequest = typeof DeleteMaintenanceWindowRequestSchema.infer

export const DeleteOpsMetadataResultSchema = type({})

export type DeleteOpsMetadataResult = typeof DeleteOpsMetadataResultSchema.infer

export const DeleteOpsMetadataRequestSchema = type({
  OpsMetadataArn: type(OpsMetadataArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of an OpsMetadata Object to delete.'),
  ),
})

export type DeleteOpsMetadataRequest = typeof DeleteOpsMetadataRequestSchema.infer

export const OpsMetadataNotFoundExceptionSchema = type('unknown')

export type OpsMetadataNotFoundException = typeof OpsMetadataNotFoundExceptionSchema.infer

export const DeleteParameterResultSchema = type({})

export type DeleteParameterResult = typeof DeleteParameterResultSchema.infer

export const PSParameterNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type PSParameterName = typeof PSParameterNameSchema.infer

export const DeleteParameterRequestSchema = type({
  Name: type(PSParameterNameSchema).and(
    type('unknown').describe('The name of the parameter to delete.'),
  ),
})

export type DeleteParameterRequest = typeof DeleteParameterRequestSchema.infer

export const ParameterNotFoundSchema = type('unknown')

export type ParameterNotFound = typeof ParameterNotFoundSchema.infer

export const ParameterNameListSchema = type(type(PSParameterNameSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type ParameterNameList = typeof ParameterNameListSchema.infer

export const DeleteParametersResultSchema = type({
  'DeletedParameters?': type(ParameterNameListSchema).and(
    type('unknown').describe('The names of the deleted parameters.'),
  ),
  'InvalidParameters?': type(ParameterNameListSchema).and(
    type('unknown').describe(
      "The names of parameters that weren't deleted because the parameters aren't valid.",
    ),
  ),
})

export type DeleteParametersResult = typeof DeleteParametersResultSchema.infer

export const DeleteParametersRequestSchema = type({
  Names: type(ParameterNameListSchema).and(
    type('unknown').describe(
      'The names of the parameters to delete. After deleting a parameter, wait for at least 30 seconds to create a parameter with the same name.',
    ),
  ),
})

export type DeleteParametersRequest = typeof DeleteParametersRequestSchema.infer

export const DeletePatchBaselineResultSchema = type({
  'BaselineId?': type(BaselineIdSchema).and(
    type('unknown').describe('The ID of the deleted patch baseline.'),
  ),
})

export type DeletePatchBaselineResult = typeof DeletePatchBaselineResultSchema.infer

export const DeletePatchBaselineRequestSchema = type({
  BaselineId: type(BaselineIdSchema).and(
    type('unknown').describe('The ID of the patch baseline to delete.'),
  ),
})

export type DeletePatchBaselineRequest = typeof DeletePatchBaselineRequestSchema.infer

export const ResourceInUseExceptionSchema = type('unknown')

export type ResourceInUseException = typeof ResourceInUseExceptionSchema.infer

export const DeleteResourceDataSyncResultSchema = type({})

export type DeleteResourceDataSyncResult = typeof DeleteResourceDataSyncResultSchema.infer

export const DeleteResourceDataSyncRequestSchema = type({
  SyncName: type(ResourceDataSyncNameSchema).and(
    type('unknown').describe('The name of the configuration to delete.'),
  ),
  'SyncType?': type(ResourceDataSyncTypeSchema).and(
    type('unknown').describe('Specify the type of resource data sync to delete.'),
  ),
})

export type DeleteResourceDataSyncRequest = typeof DeleteResourceDataSyncRequestSchema.infer

export const ResourceDataSyncNotFoundExceptionSchema = type('unknown')

export type ResourceDataSyncNotFoundException = typeof ResourceDataSyncNotFoundExceptionSchema.infer

export const DeleteResourcePolicyResponseSchema = type({})

export type DeleteResourcePolicyResponse = typeof DeleteResourcePolicyResponseSchema.infer

export const ResourceArnStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type ResourceArnString = typeof ResourceArnStringSchema.infer

export const PolicyIdSchema = type('string')

export type PolicyId = typeof PolicyIdSchema.infer

export const PolicyHashSchema = type('string')

export type PolicyHash = typeof PolicyHashSchema.infer

export const DeleteResourcePolicyRequestSchema = type({
  ResourceArn: type(ResourceArnStringSchema).and(
    type('unknown').describe(
      'Amazon Resource Name (ARN) of the resource to which the policies are attached.',
    ),
  ),
  PolicyId: type(PolicyIdSchema).and(type('unknown').describe('The policy ID.')),
  PolicyHash: type(PolicyHashSchema).and(
    type('unknown').describe(
      'ID of the current policy version. The hash helps to prevent multiple calls from attempting to overwrite a policy.',
    ),
  ),
})

export type DeleteResourcePolicyRequest = typeof DeleteResourcePolicyRequestSchema.infer

export const ResourcePolicyInvalidParameterExceptionSchema = type('unknown')

export type ResourcePolicyInvalidParameterException =
  typeof ResourcePolicyInvalidParameterExceptionSchema.infer

export const ResourcePolicyConflictExceptionSchema = type('unknown')

export type ResourcePolicyConflictException = typeof ResourcePolicyConflictExceptionSchema.infer

export const DeregisterManagedInstanceResultSchema = type({})

export type DeregisterManagedInstanceResult = typeof DeregisterManagedInstanceResultSchema.infer

export const ManagedInstanceIdSchema = type('string')
  .and(/(^mi-[0-9a-f]{17}$)|(^eks_c:[0-9A-Za-z][A-Za-z0-9\-_]{0,99}_\w{17}$)/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 124 || ctx.mustBe('at most 124 characters'))

export type ManagedInstanceId = typeof ManagedInstanceIdSchema.infer

export const DeregisterManagedInstanceRequestSchema = type({
  InstanceId: type(ManagedInstanceIdSchema).and(
    type('unknown').describe(
      'The ID assigned to the managed node when you registered it using the activation process. ',
    ),
  ),
})

export type DeregisterManagedInstanceRequest = typeof DeregisterManagedInstanceRequestSchema.infer

export const PatchGroupSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type PatchGroup = typeof PatchGroupSchema.infer

export const DeregisterPatchBaselineForPatchGroupResultSchema = type({
  'BaselineId?': type(BaselineIdSchema).and(
    type('unknown').describe('The ID of the patch baseline the patch group was deregistered from.'),
  ),
  'PatchGroup?': type(PatchGroupSchema).and(
    type('unknown').describe('The name of the patch group deregistered from the patch baseline.'),
  ),
})

export type DeregisterPatchBaselineForPatchGroupResult =
  typeof DeregisterPatchBaselineForPatchGroupResultSchema.infer

export const DeregisterPatchBaselineForPatchGroupRequestSchema = type({
  BaselineId: type(BaselineIdSchema).and(
    type('unknown').describe('The ID of the patch baseline to deregister the patch group from.'),
  ),
  PatchGroup: type(PatchGroupSchema).and(
    type('unknown').describe(
      'The name of the patch group that should be deregistered from the patch baseline.',
    ),
  ),
})

export type DeregisterPatchBaselineForPatchGroupRequest =
  typeof DeregisterPatchBaselineForPatchGroupRequestSchema.infer

export const MaintenanceWindowTargetIdSchema = type('string')
  .and(/^[0-9a-fA-F]{8}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{12}$/)
  .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))

export type MaintenanceWindowTargetId = typeof MaintenanceWindowTargetIdSchema.infer

export const DeregisterTargetFromMaintenanceWindowResultSchema = type({
  'WindowId?': type(MaintenanceWindowIdSchema).and(
    type('unknown').describe('The ID of the maintenance window the target was removed from.'),
  ),
  'WindowTargetId?': type(MaintenanceWindowTargetIdSchema).and(
    type('unknown').describe('The ID of the removed target definition.'),
  ),
})

export type DeregisterTargetFromMaintenanceWindowResult =
  typeof DeregisterTargetFromMaintenanceWindowResultSchema.infer

export const DeregisterTargetFromMaintenanceWindowRequestSchema = type({
  WindowId: type(MaintenanceWindowIdSchema).and(
    type('unknown').describe('The ID of the maintenance window the target should be removed from.'),
  ),
  WindowTargetId: type(MaintenanceWindowTargetIdSchema).and(
    type('unknown').describe('The ID of the target definition to remove.'),
  ),
  'Safe?': type(BooleanSchema).and(
    type('unknown').describe(
      "The system checks if the target is being referenced by a task. If the target is being referenced, the system returns an error and doesn't deregister the target from the maintenance window.",
    ),
  ),
})

export type DeregisterTargetFromMaintenanceWindowRequest =
  typeof DeregisterTargetFromMaintenanceWindowRequestSchema.infer

export const TargetInUseExceptionSchema = type('unknown')

export type TargetInUseException = typeof TargetInUseExceptionSchema.infer

export const MaintenanceWindowTaskIdSchema = type('string')
  .and(/^[0-9a-fA-F]{8}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{12}$/)
  .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))

export type MaintenanceWindowTaskId = typeof MaintenanceWindowTaskIdSchema.infer

export const DeregisterTaskFromMaintenanceWindowResultSchema = type({
  'WindowId?': type(MaintenanceWindowIdSchema).and(
    type('unknown').describe('The ID of the maintenance window the task was removed from.'),
  ),
  'WindowTaskId?': type(MaintenanceWindowTaskIdSchema).and(
    type('unknown').describe('The ID of the task removed from the maintenance window.'),
  ),
})

export type DeregisterTaskFromMaintenanceWindowResult =
  typeof DeregisterTaskFromMaintenanceWindowResultSchema.infer

export const DeregisterTaskFromMaintenanceWindowRequestSchema = type({
  WindowId: type(MaintenanceWindowIdSchema).and(
    type('unknown').describe('The ID of the maintenance window the task should be removed from.'),
  ),
  WindowTaskId: type(MaintenanceWindowTaskIdSchema).and(
    type('unknown').describe('The ID of the task to remove from the maintenance window.'),
  ),
})

export type DeregisterTaskFromMaintenanceWindowRequest =
  typeof DeregisterTaskFromMaintenanceWindowRequestSchema.infer

export const RegistrationsCountSchema = type('number.integer >= 1 & number.integer <= 1000')

export type RegistrationsCount = typeof RegistrationsCountSchema.infer

export const CreatedDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type CreatedDate = typeof CreatedDateSchema.infer

export const ActivationSchema = type({
  'ActivationId?': type(ActivationIdSchema).and(
    type('unknown').describe(
      'The ID created by Systems Manager when you submitted the activation.',
    ),
  ),
  'Description?': type(ActivationDescriptionSchema).and(
    type('unknown').describe('A user defined description of the activation.'),
  ),
  'DefaultInstanceName?': type(DefaultInstanceNameSchema).and(
    type('unknown').describe('A name for the managed node when it is created.'),
  ),
  'IamRole?': type(IamRoleSchema).and(
    type('unknown').describe(
      'The Identity and Access Management (IAM) role to assign to the managed node.',
    ),
  ),
  'RegistrationLimit?': type(RegistrationLimitSchema).and(
    type('unknown').describe(
      'The maximum number of managed nodes that can be registered using this activation.',
    ),
  ),
  'RegistrationsCount?': type(RegistrationsCountSchema).and(
    type('unknown').describe(
      'The number of managed nodes already registered with this activation.',
    ),
  ),
  'ExpirationDate?': type(ExpirationDateSchema).and(
    type('unknown').describe(
      'The date when this activation can no longer be used to register managed nodes.',
    ),
  ),
  'Expired?': type(BooleanSchema).and(
    type('unknown').describe('Whether or not the activation is expired.'),
  ),
  'CreatedDate?': type(CreatedDateSchema).and(
    type('unknown').describe('The date the activation was created.'),
  ),
  'Tags?': type(TagListSchema).and(type('unknown').describe('Tags assigned to the activation.')),
}).describe(
  'An activation registers one or more on-premises servers or virtual machines (VMs) with Amazon Web Services so that you can configure those servers or VMs using Run Command. A server or VM that has been registered with Amazon Web Services Systems Manager is called a managed node.',
)

export type Activation = typeof ActivationSchema.infer

export const ActivationListSchema = type(ActivationSchema).array()

export type ActivationList = typeof ActivationListSchema.infer

export const NextTokenSchema = type('string')

export type NextToken = typeof NextTokenSchema.infer

export const DescribeActivationsResultSchema = type({
  'ActivationList?': type(ActivationListSchema).and(
    type('unknown').describe('A list of activations for your Amazon Web Services account.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. Use this token to get the next set of results. ',
    ),
  ),
})

export type DescribeActivationsResult = typeof DescribeActivationsResultSchema.infer

export const DescribeActivationsFilterKeysSchema = type(
  "'ActivationIds' | 'DefaultInstanceName' | 'IamRole'",
)

export type DescribeActivationsFilterKeys = typeof DescribeActivationsFilterKeysSchema.infer

export const StringListSchema = type(StringSchema).array()

export type StringList = typeof StringListSchema.infer

export const DescribeActivationsFilterSchema = type({
  'FilterKey?': type(DescribeActivationsFilterKeysSchema).and(
    type('unknown').describe('The name of the filter.'),
  ),
  'FilterValues?': type(StringListSchema).and(type('unknown').describe('The filter values.')),
}).describe('Filter for the DescribeActivation API.')

export type DescribeActivationsFilter = typeof DescribeActivationsFilterSchema.infer

export const DescribeActivationsFilterListSchema = type(DescribeActivationsFilterSchema).array()

export type DescribeActivationsFilterList = typeof DescribeActivationsFilterListSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 50')

export type MaxResults = typeof MaxResultsSchema.infer

export const DescribeActivationsRequestSchema = type({
  'Filters?': type(DescribeActivationsFilterListSchema).and(
    type('unknown').describe('A filter to view information about your activations.'),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token to start the list. Use this token to get the next set of results. ',
    ),
  ),
})

export type DescribeActivationsRequest = typeof DescribeActivationsRequestSchema.infer

export const InvalidFilterSchema = type('unknown')

export type InvalidFilter = typeof InvalidFilterSchema.infer

export const InvalidNextTokenSchema = type('unknown')

export type InvalidNextToken = typeof InvalidNextTokenSchema.infer

export const DescribeAssociationResultSchema = type({
  'AssociationDescription?': type(AssociationDescriptionSchema).and(
    type('unknown').describe('Information about the association.'),
  ),
})

export type DescribeAssociationResult = typeof DescribeAssociationResultSchema.infer

export const DescribeAssociationRequestSchema = type({
  'Name?': type(DocumentARNSchema).and(type('unknown').describe('The name of the SSM document.')),
  'InstanceId?': type(InstanceIdSchema).and(type('unknown').describe('The managed node ID.')),
  'AssociationId?': type(AssociationIdSchema).and(
    type('unknown').describe('The association ID for which you want information.'),
  ),
  'AssociationVersion?': type(AssociationVersionSchema).and(
    type('unknown').describe(
      'Specify the association version to retrieve. To view the latest version, either specify <code>$LATEST</code> for this parameter, or omit this parameter. To view a list of all associations for a managed node, use <a>ListAssociations</a>. To get a list of versions for a specific association, use <a>ListAssociationVersions</a>. ',
    ),
  ),
})

export type DescribeAssociationRequest = typeof DescribeAssociationRequestSchema.infer

export const InvalidAssociationVersionSchema = type('unknown')

export type InvalidAssociationVersion = typeof InvalidAssociationVersionSchema.infer

export const AssociationExecutionIdSchema = type('string').and(
  /[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/,
)

export type AssociationExecutionId = typeof AssociationExecutionIdSchema.infer

export const AssociationResourceIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type AssociationResourceId = typeof AssociationResourceIdSchema.infer

export const AssociationResourceTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type AssociationResourceType = typeof AssociationResourceTypeSchema.infer

export const OutputSourceIdSchema = type('string').narrow(
  (data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'),
)

export type OutputSourceId = typeof OutputSourceIdSchema.infer

export const OutputSourceTypeSchema = type('string')

export type OutputSourceType = typeof OutputSourceTypeSchema.infer

export const OutputSourceSchema = type({
  'OutputSourceId?': type(OutputSourceIdSchema).and(
    type('unknown').describe('The ID of the output source, for example the URL of an S3 bucket.'),
  ),
  'OutputSourceType?': type(OutputSourceTypeSchema).and(
    type('unknown').describe(
      'The type of source where the association execution details are stored, for example, Amazon S3.',
    ),
  ),
}).describe('Information about the source where the association execution details are stored.')

export type OutputSource = typeof OutputSourceSchema.infer

export const AssociationExecutionTargetSchema = type({
  'AssociationId?': type(AssociationIdSchema).and(type('unknown').describe('The association ID.')),
  'AssociationVersion?': type(AssociationVersionSchema).and(
    type('unknown').describe('The association version.'),
  ),
  'ExecutionId?': type(AssociationExecutionIdSchema).and(
    type('unknown').describe('The execution ID.'),
  ),
  'ResourceId?': type(AssociationResourceIdSchema).and(
    type('unknown').describe(
      'The resource ID, for example, the managed node ID where the association ran.',
    ),
  ),
  'ResourceType?': type(AssociationResourceTypeSchema).and(
    type('unknown').describe('The resource type, for example, EC2.'),
  ),
  'Status?': type(StatusNameSchema).and(
    type('unknown').describe('The association execution status.'),
  ),
  'DetailedStatus?': type(StatusNameSchema).and(
    type('unknown').describe('Detailed information about the execution status.'),
  ),
  'LastExecutionDate?': type(DateTimeSchema).and(
    type('unknown').describe('The date of the last execution.'),
  ),
  'OutputSource?': type(OutputSourceSchema).and(
    type('unknown').describe('The location where the association details are saved.'),
  ),
}).describe('Includes information about the specified association execution.')

export type AssociationExecutionTarget = typeof AssociationExecutionTargetSchema.infer

export const AssociationExecutionTargetsListSchema = type(AssociationExecutionTargetSchema).array()

export type AssociationExecutionTargetsList = typeof AssociationExecutionTargetsListSchema.infer

export const DescribeAssociationExecutionTargetsResultSchema = type({
  'AssociationExecutionTargets?': type(AssociationExecutionTargetsListSchema).and(
    type('unknown').describe('Information about the execution.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. Use this token to get the next set of results.',
    ),
  ),
})

export type DescribeAssociationExecutionTargetsResult =
  typeof DescribeAssociationExecutionTargetsResultSchema.infer

export const AssociationExecutionTargetsFilterKeySchema = type(
  "'Status' | 'ResourceId' | 'ResourceType'",
)

export type AssociationExecutionTargetsFilterKey =
  typeof AssociationExecutionTargetsFilterKeySchema.infer

export const AssociationExecutionTargetsFilterValueSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type AssociationExecutionTargetsFilterValue =
  typeof AssociationExecutionTargetsFilterValueSchema.infer

export const AssociationExecutionTargetsFilterSchema = type({
  Key: type(AssociationExecutionTargetsFilterKeySchema).and(
    type('unknown').describe('The key value used in the request.'),
  ),
  Value: type(AssociationExecutionTargetsFilterValueSchema).and(
    type('unknown').describe('The value specified for the key.'),
  ),
}).describe('Filters for the association execution.')

export type AssociationExecutionTargetsFilter = typeof AssociationExecutionTargetsFilterSchema.infer

export const AssociationExecutionTargetsFilterListSchema = type(
  type(AssociationExecutionTargetsFilterSchema).array(),
).and(type('unknown[] >= 1'))

export type AssociationExecutionTargetsFilterList =
  typeof AssociationExecutionTargetsFilterListSchema.infer

export const DescribeAssociationExecutionTargetsRequestSchema = type({
  AssociationId: type(AssociationIdSchema).and(
    type('unknown').describe(
      'The association ID that includes the execution for which you want to view details.',
    ),
  ),
  ExecutionId: type(AssociationExecutionIdSchema).and(
    type('unknown').describe('The execution ID for which you want to view details.'),
  ),
  'Filters?': type(AssociationExecutionTargetsFilterListSchema).and(
    type('unknown').describe(
      '<p>Filters for the request. You can specify the following filters and values.</p> <p>Status (EQUAL)</p> <p>ResourceId (EQUAL)</p> <p>ResourceType (EQUAL)</p>',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token to start the list. Use this token to get the next set of results. ',
    ),
  ),
})

export type DescribeAssociationExecutionTargetsRequest =
  typeof DescribeAssociationExecutionTargetsRequestSchema.infer

export const AssociationExecutionDoesNotExistSchema = type('unknown')

export type AssociationExecutionDoesNotExist = typeof AssociationExecutionDoesNotExistSchema.infer

export const ResourceCountByStatusSchema = type('string')

export type ResourceCountByStatus = typeof ResourceCountByStatusSchema.infer

export const AssociationExecutionSchema = type({
  'AssociationId?': type(AssociationIdSchema).and(type('unknown').describe('The association ID.')),
  'AssociationVersion?': type(AssociationVersionSchema).and(
    type('unknown').describe('The association version.'),
  ),
  'ExecutionId?': type(AssociationExecutionIdSchema).and(
    type('unknown').describe('The execution ID for the association.'),
  ),
  'Status?': type(StatusNameSchema).and(
    type('unknown').describe('The status of the association execution.'),
  ),
  'DetailedStatus?': type(StatusNameSchema).and(
    type('unknown').describe('Detailed status information about the execution.'),
  ),
  'CreatedTime?': type(DateTimeSchema).and(
    type('unknown').describe('The time the execution started.'),
  ),
  'LastExecutionDate?': type(DateTimeSchema).and(
    type('unknown').describe('The date of the last execution.'),
  ),
  'ResourceCountByStatus?': type(ResourceCountByStatusSchema).and(
    type('unknown').describe(
      'An aggregate status of the resources in the execution based on the status type.',
    ),
  ),
  'AlarmConfiguration?': AlarmConfigurationSchema,
  'TriggeredAlarms?': type(AlarmStateInformationListSchema).and(
    type('unknown').describe('The CloudWatch alarms that were invoked by the association.'),
  ),
}).describe('Includes information about the specified association.')

export type AssociationExecution = typeof AssociationExecutionSchema.infer

export const AssociationExecutionsListSchema = type(AssociationExecutionSchema).array()

export type AssociationExecutionsList = typeof AssociationExecutionsListSchema.infer

export const DescribeAssociationExecutionsResultSchema = type({
  'AssociationExecutions?': type(AssociationExecutionsListSchema).and(
    type('unknown').describe('A list of the executions for the specified association ID.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. Use this token to get the next set of results.',
    ),
  ),
})

export type DescribeAssociationExecutionsResult =
  typeof DescribeAssociationExecutionsResultSchema.infer

export const AssociationExecutionFilterKeySchema = type("'ExecutionId' | 'Status' | 'CreatedTime'")

export type AssociationExecutionFilterKey = typeof AssociationExecutionFilterKeySchema.infer

export const AssociationExecutionFilterValueSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type AssociationExecutionFilterValue = typeof AssociationExecutionFilterValueSchema.infer

export const AssociationFilterOperatorTypeSchema = type("'EQUAL' | 'LESS_THAN' | 'GREATER_THAN'")

export type AssociationFilterOperatorType = typeof AssociationFilterOperatorTypeSchema.infer

export const AssociationExecutionFilterSchema = type({
  Key: type(AssociationExecutionFilterKeySchema).and(
    type('unknown').describe('The key value used in the request.'),
  ),
  Value: type(AssociationExecutionFilterValueSchema).and(
    type('unknown').describe('The value specified for the key.'),
  ),
  Type: type(AssociationFilterOperatorTypeSchema).and(
    type('unknown').describe('The filter type specified in the request.'),
  ),
}).describe('Filters used in the request.')

export type AssociationExecutionFilter = typeof AssociationExecutionFilterSchema.infer

export const AssociationExecutionFilterListSchema = type(
  type(AssociationExecutionFilterSchema).array(),
).and(type('unknown[] >= 1'))

export type AssociationExecutionFilterList = typeof AssociationExecutionFilterListSchema.infer

export const DescribeAssociationExecutionsRequestSchema = type({
  AssociationId: type(AssociationIdSchema).and(
    type('unknown').describe(
      'The association ID for which you want to view execution history details.',
    ),
  ),
  'Filters?': type(AssociationExecutionFilterListSchema).and(
    type('unknown').describe(
      '<p>Filters for the request. You can specify the following filters and values.</p> <p>ExecutionId (EQUAL)</p> <p>Status (EQUAL)</p> <p>CreatedTime (EQUAL, GREATER_THAN, LESS_THAN)</p>',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token to start the list. Use this token to get the next set of results. ',
    ),
  ),
})

export type DescribeAssociationExecutionsRequest =
  typeof DescribeAssociationExecutionsRequestSchema.infer

export const AutomationExecutionIdSchema = type('string').narrow(
  (data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'),
)

export type AutomationExecutionId = typeof AutomationExecutionIdSchema.infer

export const AutomationExecutionStatusSchema = type.enumerated(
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
)

export type AutomationExecutionStatus = typeof AutomationExecutionStatusSchema.infer

export const AutomationParameterValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type AutomationParameterValue = typeof AutomationParameterValueSchema.infer

export const AutomationParameterValueListSchema = type(
  type(AutomationParameterValueSchema).array(),
).and(type('0 <= unknown[] <= 50'))

export type AutomationParameterValueList = typeof AutomationParameterValueListSchema.infer

export const AutomationParameterMapSchema = type({ '[string]': AutomationParameterValueListSchema })

export type AutomationParameterMap = typeof AutomationParameterMapSchema.infer

export const ExecutionModeSchema = type("'Auto' | 'Interactive'")

export type ExecutionMode = typeof ExecutionModeSchema.infer

export const AutomationParameterKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type AutomationParameterKey = typeof AutomationParameterKeySchema.infer

export const TargetParameterListSchema = type(ParameterValueSchema).array()

export type TargetParameterList = typeof TargetParameterListSchema.infer

export const ResolvedTargetsSchema = type({
  'ParameterValues?': type(TargetParameterListSchema).and(
    type('unknown').describe(
      'A list of parameter values sent to targets that resolved during the Automation execution.',
    ),
  ),
  'Truncated?': type(BooleanSchema).and(
    type('unknown').describe(
      'A boolean value indicating whether the resolved target list is truncated.',
    ),
  ),
}).describe('Information about targets that resolved during the Automation execution.')

export type ResolvedTargets = typeof ResolvedTargetsSchema.infer

export const AutomationTypeSchema = type("'CrossAccount' | 'Local'")

export type AutomationType = typeof AutomationTypeSchema.infer

export const AutomationSubtypeSchema = type("'ChangeRequest'")

export type AutomationSubtype = typeof AutomationSubtypeSchema.infer

export const RunbookSchema = type({
  DocumentName: type(DocumentARNSchema).and(
    type('unknown').describe('The name of the Automation runbook used in a runbook workflow.'),
  ),
  'DocumentVersion?': type(DocumentVersionSchema).and(
    type('unknown').describe('The version of the Automation runbook used in a runbook workflow.'),
  ),
  'Parameters?': type(AutomationParameterMapSchema).and(
    type('unknown').describe(
      'The key-value map of execution parameters, which were supplied when calling <code>StartChangeRequestExecution</code>.',
    ),
  ),
  'TargetParameterName?': type(AutomationParameterKeySchema).and(
    type('unknown').describe(
      'The name of the parameter used as the target resource for the rate-controlled runbook workflow. Required if you specify <code>Targets</code>. ',
    ),
  ),
  'Targets?': type(TargetsSchema).and(
    type('unknown').describe(
      'A key-value mapping to target resources that the runbook operation performs tasks on. Required if you specify <code>TargetParameterName</code>.',
    ),
  ),
  'TargetMaps?': type(TargetMapsSchema).and(
    type('unknown').describe(
      "A key-value mapping of runbook parameters to target resources. Both Targets and TargetMaps can't be specified together.",
    ),
  ),
  'MaxConcurrency?': type(MaxConcurrencySchema).and(
    type('unknown').describe(
      'The <code>MaxConcurrency</code> value specified by the user when the operation started, indicating the maximum number of resources that the runbook operation can run on at the same time.',
    ),
  ),
  'MaxErrors?': type(MaxErrorsSchema).and(
    type('unknown').describe(
      'The <code>MaxErrors</code> value specified by the user when the execution started, indicating the maximum number of errors that can occur during the operation before the updates are stopped or rolled back.',
    ),
  ),
  'TargetLocations?': type(TargetLocationsSchema).and(
    type('unknown').describe(
      'Information about the Amazon Web Services Regions and Amazon Web Services accounts targeted by the current Runbook operation.',
    ),
  ),
}).describe(
  "<p>Information about an Automation runbook used in a runbook workflow in Change Manager.</p> <note> <p>The Automation runbooks specified for the runbook workflow can't run until all required approvals for the change request have been received.</p> </note>",
)

export type Runbook = typeof RunbookSchema.infer

export const RunbooksSchema = type(type(RunbookSchema).array()).and(type('unknown[] == 1'))

export type Runbooks = typeof RunbooksSchema.infer

export const ChangeRequestNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ChangeRequestName = typeof ChangeRequestNameSchema.infer

export const AutomationExecutionMetadataSchema = type({
  'AutomationExecutionId?': type(AutomationExecutionIdSchema).and(
    type('unknown').describe('The execution ID.'),
  ),
  'DocumentName?': type(DocumentNameSchema).and(
    type('unknown').describe('The name of the Automation runbook used during execution.'),
  ),
  'DocumentVersion?': type(DocumentVersionSchema).and(
    type('unknown').describe('The document version used during the execution.'),
  ),
  'AutomationExecutionStatus?': type(AutomationExecutionStatusSchema).and(
    type('unknown').describe('The status of the execution.'),
  ),
  'ExecutionStartTime?': type(DateTimeSchema).and(
    type('unknown').describe('The time the execution started.'),
  ),
  'ExecutionEndTime?': type(DateTimeSchema).and(
    type('unknown').describe(
      "The time the execution finished. This isn't populated if the execution is still in progress.",
    ),
  ),
  'ExecutedBy?': type(StringSchema).and(
    type('unknown').describe('The IAM role ARN of the user who ran the automation.'),
  ),
  'LogFile?': type(StringSchema).and(
    type('unknown').describe('An S3 bucket where execution information is stored.'),
  ),
  'Outputs?': type(AutomationParameterMapSchema).and(
    type('unknown').describe('The list of execution outputs as defined in the Automation runbook.'),
  ),
  'Mode?': type(ExecutionModeSchema).and(
    type('unknown').describe('The Automation execution mode.'),
  ),
  'ParentAutomationExecutionId?': type(AutomationExecutionIdSchema).and(
    type('unknown').describe('The execution ID of the parent automation.'),
  ),
  'CurrentStepName?': type(StringSchema).and(
    type('unknown').describe('The name of the step that is currently running.'),
  ),
  'CurrentAction?': type(StringSchema).and(
    type('unknown').describe('The action of the step that is currently running.'),
  ),
  'FailureMessage?': type(StringSchema).and(
    type('unknown').describe('The list of execution outputs as defined in the Automation runbook.'),
  ),
  'TargetParameterName?': type(AutomationParameterKeySchema).and(
    type('unknown').describe('The list of execution outputs as defined in the Automation runbook.'),
  ),
  'Targets?': type(TargetsSchema).and(
    type('unknown').describe('The targets defined by the user when starting the automation.'),
  ),
  'TargetMaps?': type(TargetMapsSchema).and(
    type('unknown').describe(
      'The specified key-value mapping of document parameters to target resources.',
    ),
  ),
  'ResolvedTargets?': type(ResolvedTargetsSchema).and(
    type('unknown').describe('A list of targets that resolved during the execution.'),
  ),
  'MaxConcurrency?': type(MaxConcurrencySchema).and(
    type('unknown').describe(
      'The <code>MaxConcurrency</code> value specified by the user when starting the automation.',
    ),
  ),
  'MaxErrors?': type(MaxErrorsSchema).and(
    type('unknown').describe(
      'The <code>MaxErrors</code> value specified by the user when starting the automation.',
    ),
  ),
  'Target?': type(StringSchema).and(
    type('unknown').describe('The list of execution outputs as defined in the Automation runbook.'),
  ),
  'AutomationType?': type(AutomationTypeSchema).and(
    type('unknown').describe(
      'Use this filter with <a>DescribeAutomationExecutions</a>. Specify either Local or CrossAccount. CrossAccount is an Automation that runs in multiple Amazon Web Services Regions and Amazon Web Services accounts. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-automation-multiple-accounts-and-regions.html">Running Automation workflows in multiple Amazon Web Services Regions and accounts</a> in the <i>Amazon Web Services Systems Manager User Guide</i>. ',
    ),
  ),
  'AlarmConfiguration?': type(AlarmConfigurationSchema).and(
    type('unknown').describe('The details for the CloudWatch alarm applied to your automation.'),
  ),
  'TriggeredAlarms?': type(AlarmStateInformationListSchema).and(
    type('unknown').describe('The CloudWatch alarm that was invoked by the automation.'),
  ),
  'AutomationSubtype?': type(AutomationSubtypeSchema).and(
    type('unknown').describe(
      'The subtype of the Automation operation. Currently, the only supported value is <code>ChangeRequest</code>.',
    ),
  ),
  'ScheduledTime?': type(DateTimeSchema).and(
    type('unknown').describe('The date and time the Automation operation is scheduled to start.'),
  ),
  'Runbooks?': type(RunbooksSchema).and(
    type('unknown').describe(
      "<p>Information about the Automation runbooks that are run during a runbook workflow in Change Manager.</p> <note> <p>The Automation runbooks specified for the runbook workflow can't run until all required approvals for the change request have been received.</p> </note>",
    ),
  ),
  'OpsItemId?': type(StringSchema).and(
    type('unknown').describe(
      'The ID of an OpsItem that is created to represent a Change Manager change request.',
    ),
  ),
  'AssociationId?': type(StringSchema).and(
    type('unknown').describe(
      'The ID of a State Manager association used in the Automation operation.',
    ),
  ),
  'ChangeRequestName?': type(ChangeRequestNameSchema).and(
    type('unknown').describe('The name of the Change Manager change request.'),
  ),
}).describe('Details about a specific Automation execution.')

export type AutomationExecutionMetadata = typeof AutomationExecutionMetadataSchema.infer

export const AutomationExecutionMetadataListSchema = type(AutomationExecutionMetadataSchema).array()

export type AutomationExecutionMetadataList = typeof AutomationExecutionMetadataListSchema.infer

export const DescribeAutomationExecutionsResultSchema = type({
  'AutomationExecutionMetadataList?': type(AutomationExecutionMetadataListSchema).and(
    type('unknown').describe(
      'The list of details about each automation execution which has occurred which matches the filter specification, if any.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
    ),
  ),
})

export type DescribeAutomationExecutionsResult =
  typeof DescribeAutomationExecutionsResultSchema.infer

export const AutomationExecutionFilterKeySchema = type(
  "'DocumentNamePrefix' | 'ExecutionStatus' | 'ExecutionId' | 'ParentExecutionId' | 'CurrentAction' | 'StartTimeBefore' | 'StartTimeAfter' | 'AutomationType' | 'TagKey' | 'TargetResourceGroup' | 'AutomationSubtype' | 'OpsItemId'",
)

export type AutomationExecutionFilterKey = typeof AutomationExecutionFilterKeySchema.infer

export const AutomationExecutionFilterValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))

export type AutomationExecutionFilterValue = typeof AutomationExecutionFilterValueSchema.infer

export const AutomationExecutionFilterValueListSchema = type(
  type(AutomationExecutionFilterValueSchema).array(),
).and(type('1 <= unknown[] <= 10'))

export type AutomationExecutionFilterValueList =
  typeof AutomationExecutionFilterValueListSchema.infer

export const AutomationExecutionFilterSchema = type({
  Key: type(AutomationExecutionFilterKeySchema).and(
    type('unknown').describe('One or more keys to limit the results.'),
  ),
  Values: type(AutomationExecutionFilterValueListSchema).and(
    type('unknown').describe(
      "The values used to limit the execution information associated with the filter's key.",
    ),
  ),
}).describe(
  'A filter used to match specific automation executions. This is used to limit the scope of Automation execution information returned.',
)

export type AutomationExecutionFilter = typeof AutomationExecutionFilterSchema.infer

export const AutomationExecutionFilterListSchema = type(
  type(AutomationExecutionFilterSchema).array(),
).and(type('1 <= unknown[] <= 10'))

export type AutomationExecutionFilterList = typeof AutomationExecutionFilterListSchema.infer

export const DescribeAutomationExecutionsRequestSchema = type({
  'Filters?': type(AutomationExecutionFilterListSchema).and(
    type('unknown').describe('Filters used to limit the scope of executions that are requested.'),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
})

export type DescribeAutomationExecutionsRequest =
  typeof DescribeAutomationExecutionsRequestSchema.infer

export const InvalidFilterKeySchema = type('unknown')

export type InvalidFilterKey = typeof InvalidFilterKeySchema.infer

export const InvalidFilterValueSchema = type('unknown')

export type InvalidFilterValue = typeof InvalidFilterValueSchema.infer

export const AutomationActionNameSchema = type('string').and(/^aws:[a-zA-Z]{3,25}$/)

export type AutomationActionName = typeof AutomationActionNameSchema.infer

export const LongSchema = type('number.integer')

export type Long = typeof LongSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const NormalStringMapSchema = type({ '[string]': StringSchema })

export type NormalStringMap = typeof NormalStringMapSchema.infer

export const FailureDetailsSchema = type({
  'FailureStage?': type(StringSchema).and(
    type('unknown').describe(
      'The stage of the Automation execution when the failure occurred. The stages include the following: InputValidation, PreVerification, Invocation, PostVerification.',
    ),
  ),
  'FailureType?': type(StringSchema).and(
    type('unknown').describe(
      'The type of Automation failure. Failure types include the following: Action, Permission, Throttling, Verification, Internal.',
    ),
  ),
  'Details?': type(AutomationParameterMapSchema).and(
    type('unknown').describe('Detailed information about the Automation step failure.'),
  ),
}).describe('Information about an Automation failure.')

export type FailureDetails = typeof FailureDetailsSchema.infer

export const ValidNextStepSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'))

export type ValidNextStep = typeof ValidNextStepSchema.infer

export const ValidNextStepListSchema = type(ValidNextStepSchema).array()

export type ValidNextStepList = typeof ValidNextStepListSchema.infer

export const StepExecutionSchema = type({
  'StepName?': type(StringSchema).and(type('unknown').describe('The name of this execution step.')),
  'Action?': type(AutomationActionNameSchema).and(
    type('unknown').describe(
      'The action this step performs. The action determines the behavior of the step.',
    ),
  ),
  'TimeoutSeconds?': type(LongSchema).and(
    type('unknown').describe('The timeout seconds of the step.'),
  ),
  'OnFailure?': type(StringSchema).and(
    type('unknown').describe(
      'The action to take if the step fails. The default value is <code>Abort</code>.',
    ),
  ),
  'MaxAttempts?': type(IntegerSchema).and(
    type('unknown').describe(
      'The maximum number of tries to run the action of the step. The default value is <code>1</code>.',
    ),
  ),
  'ExecutionStartTime?': type(DateTimeSchema).and(
    type('unknown').describe(
      "If a step has begun execution, this contains the time the step started. If the step is in Pending status, this field isn't populated.",
    ),
  ),
  'ExecutionEndTime?': type(DateTimeSchema).and(
    type('unknown').describe(
      "If a step has finished execution, this contains the time the execution ended. If the step hasn't yet concluded, this field isn't populated.",
    ),
  ),
  'StepStatus?': type(AutomationExecutionStatusSchema).and(
    type('unknown').describe('The execution status for this step.'),
  ),
  'ResponseCode?': type(StringSchema).and(
    type('unknown').describe('The response code returned by the execution of the step.'),
  ),
  'Inputs?': type(NormalStringMapSchema).and(
    type('unknown').describe('Fully-resolved values passed into the step before execution.'),
  ),
  'Outputs?': type(AutomationParameterMapSchema).and(
    type('unknown').describe('Returned values from the execution of the step.'),
  ),
  'Response?': type(StringSchema).and(
    type('unknown').describe('A message associated with the response code for an execution.'),
  ),
  'FailureMessage?': type(StringSchema).and(
    type('unknown').describe('If a step failed, this message explains why the execution failed.'),
  ),
  'FailureDetails?': type(FailureDetailsSchema).and(
    type('unknown').describe('Information about the Automation failure.'),
  ),
  'StepExecutionId?': type(StringSchema).and(
    type('unknown').describe('The unique ID of a step execution.'),
  ),
  'OverriddenParameters?': type(AutomationParameterMapSchema).and(
    type('unknown').describe(
      'A user-specified list of parameters to override when running a step.',
    ),
  ),
  'IsEnd?': type(BooleanSchema).and(
    type('unknown').describe(
      'The flag which can be used to end automation no matter whether the step succeeds or fails.',
    ),
  ),
  'NextStep?': type(StringSchema).and(
    type('unknown').describe('The next step after the step succeeds.'),
  ),
  'IsCritical?': type(BooleanSchema).and(
    type('unknown').describe(
      'The flag which can be used to help decide whether the failure of current step leads to the Automation failure.',
    ),
  ),
  'ValidNextSteps?': type(ValidNextStepListSchema).and(
    type('unknown').describe(
      'Strategies used when step fails, we support Continue and Abort. Abort will fail the automation when the step fails. Continue will ignore the failure of current step and allow automation to run the next step. With conditional branching, we add step:stepName to support the automation to go to another specific step.',
    ),
  ),
  'Targets?': type(TargetsSchema).and(
    type('unknown').describe('The targets for the step execution.'),
  ),
  'TargetLocation?': type(TargetLocationSchema).and(
    type('unknown').describe(
      'The combination of Amazon Web Services Regions and Amazon Web Services accounts targeted by the current Automation execution.',
    ),
  ),
  'TriggeredAlarms?': type(AlarmStateInformationListSchema).and(
    type('unknown').describe('The CloudWatch alarms that were invoked by the automation.'),
  ),
}).describe('Detailed information about an the execution state of an Automation step.')

export type StepExecution = typeof StepExecutionSchema.infer

export const StepExecutionListSchema = type(StepExecutionSchema).array()

export type StepExecutionList = typeof StepExecutionListSchema.infer

export const DescribeAutomationStepExecutionsResultSchema = type({
  'StepExecutions?': type(StepExecutionListSchema).and(
    type('unknown').describe(
      'A list of details about the current state of all steps that make up an execution.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
    ),
  ),
})

export type DescribeAutomationStepExecutionsResult =
  typeof DescribeAutomationStepExecutionsResultSchema.infer

export const StepExecutionFilterKeySchema = type(
  "'StartTimeBefore' | 'StartTimeAfter' | 'StepExecutionStatus' | 'StepExecutionId' | 'StepName' | 'Action'",
)

export type StepExecutionFilterKey = typeof StepExecutionFilterKeySchema.infer

export const StepExecutionFilterValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))

export type StepExecutionFilterValue = typeof StepExecutionFilterValueSchema.infer

export const StepExecutionFilterValueListSchema = type(
  type(StepExecutionFilterValueSchema).array(),
).and(type('1 <= unknown[] <= 10'))

export type StepExecutionFilterValueList = typeof StepExecutionFilterValueListSchema.infer

export const StepExecutionFilterSchema = type({
  Key: type(StepExecutionFilterKeySchema).and(
    type('unknown').describe(
      'One or more keys to limit the results. Valid filter keys include the following: StepName, Action, StepExecutionId, StepExecutionStatus, StartTimeBefore, StartTimeAfter.',
    ),
  ),
  Values: type(StepExecutionFilterValueListSchema).and(
    type('unknown').describe('The values of the filter key.'),
  ),
}).describe('A filter to limit the amount of step execution information returned by the call.')

export type StepExecutionFilter = typeof StepExecutionFilterSchema.infer

export const StepExecutionFilterListSchema = type(type(StepExecutionFilterSchema).array()).and(
  type('1 <= unknown[] <= 6'),
)

export type StepExecutionFilterList = typeof StepExecutionFilterListSchema.infer

export const DescribeAutomationStepExecutionsRequestSchema = type({
  AutomationExecutionId: type(AutomationExecutionIdSchema).and(
    type('unknown').describe(
      'The Automation execution ID for which you want step execution descriptions.',
    ),
  ),
  'Filters?': type(StepExecutionFilterListSchema).and(
    type('unknown').describe(
      'One or more filters to limit the number of step executions returned by the request.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
    ),
  ),
  'ReverseOrder?': type(BooleanSchema).and(
    type('unknown').describe(
      "Indicates whether to list step executions in reverse order by start time. The default value is 'false'.",
    ),
  ),
})

export type DescribeAutomationStepExecutionsRequest =
  typeof DescribeAutomationStepExecutionsRequestSchema.infer

export const AutomationExecutionNotFoundExceptionSchema = type('unknown')

export type AutomationExecutionNotFoundException =
  typeof AutomationExecutionNotFoundExceptionSchema.infer

export const PatchTitleSchema = type('string')

export type PatchTitle = typeof PatchTitleSchema.infer

export const PatchDescriptionSchema = type('string')

export type PatchDescription = typeof PatchDescriptionSchema.infer

export const PatchContentUrlSchema = type('string')

export type PatchContentUrl = typeof PatchContentUrlSchema.infer

export const PatchVendorSchema = type('string')

export type PatchVendor = typeof PatchVendorSchema.infer

export const PatchProductFamilySchema = type('string')

export type PatchProductFamily = typeof PatchProductFamilySchema.infer

export const PatchProductSchema = type('string')

export type PatchProduct = typeof PatchProductSchema.infer

export const PatchClassificationSchema = type('string')

export type PatchClassification = typeof PatchClassificationSchema.infer

export const PatchMsrcSeveritySchema = type('string')

export type PatchMsrcSeverity = typeof PatchMsrcSeveritySchema.infer

export const PatchKbNumberSchema = type('string')

export type PatchKbNumber = typeof PatchKbNumberSchema.infer

export const PatchMsrcNumberSchema = type('string')

export type PatchMsrcNumber = typeof PatchMsrcNumberSchema.infer

export const PatchLanguageSchema = type('string')

export type PatchLanguage = typeof PatchLanguageSchema.infer

export const PatchAdvisoryIdSchema = type('string')

export type PatchAdvisoryId = typeof PatchAdvisoryIdSchema.infer

export const PatchAdvisoryIdListSchema = type(PatchAdvisoryIdSchema).array()

export type PatchAdvisoryIdList = typeof PatchAdvisoryIdListSchema.infer

export const PatchBugzillaIdSchema = type('string')

export type PatchBugzillaId = typeof PatchBugzillaIdSchema.infer

export const PatchBugzillaIdListSchema = type(PatchBugzillaIdSchema).array()

export type PatchBugzillaIdList = typeof PatchBugzillaIdListSchema.infer

export const PatchCVEIdSchema = type('string')

export type PatchCVEId = typeof PatchCVEIdSchema.infer

export const PatchCVEIdListSchema = type(PatchCVEIdSchema).array()

export type PatchCVEIdList = typeof PatchCVEIdListSchema.infer

export const PatchNameSchema = type('string')

export type PatchName = typeof PatchNameSchema.infer

export const PatchEpochSchema = type('number.integer')

export type PatchEpoch = typeof PatchEpochSchema.infer

export const PatchVersionSchema = type('string')

export type PatchVersion = typeof PatchVersionSchema.infer

export const PatchReleaseSchema = type('string')

export type PatchRelease = typeof PatchReleaseSchema.infer

export const PatchArchSchema = type('string')

export type PatchArch = typeof PatchArchSchema.infer

export const PatchSeveritySchema = type('string')

export type PatchSeverity = typeof PatchSeveritySchema.infer

export const PatchRepositorySchema = type('string')

export type PatchRepository = typeof PatchRepositorySchema.infer

export const PatchSchema = type({
  'Id?': type(PatchIdSchema).and(
    type('unknown').describe(
      "<p>The ID of the patch. Applies to Windows patches only.</p> <note> <p>This ID isn't the same as the Microsoft Knowledge Base ID.</p> </note>",
    ),
  ),
  'ReleaseDate?': type(DateTimeSchema).and(
    type('unknown').describe('The date the patch was released.'),
  ),
  'Title?': type(PatchTitleSchema).and(type('unknown').describe('The title of the patch.')),
  'Description?': type(PatchDescriptionSchema).and(
    type('unknown').describe('The description of the patch.'),
  ),
  'ContentUrl?': type(PatchContentUrlSchema).and(
    type('unknown').describe('The URL where more information can be obtained about the patch.'),
  ),
  'Vendor?': type(PatchVendorSchema).and(
    type('unknown').describe('The name of the vendor providing the patch.'),
  ),
  'ProductFamily?': type(PatchProductFamilySchema).and(
    type('unknown').describe(
      'The product family the patch is applicable for. For example, <code>Windows</code> or <code>Amazon Linux 2</code>.',
    ),
  ),
  'Product?': type(PatchProductSchema).and(
    type('unknown').describe(
      'The specific product the patch is applicable for. For example, <code>WindowsServer2016</code> or <code>AmazonLinux2018.03</code>.',
    ),
  ),
  'Classification?': type(PatchClassificationSchema).and(
    type('unknown').describe(
      'The classification of the patch. For example, <code>SecurityUpdates</code>, <code>Updates</code>, or <code>CriticalUpdates</code>.',
    ),
  ),
  'MsrcSeverity?': type(PatchMsrcSeveritySchema).and(
    type('unknown').describe(
      'The severity of the patch, such as <code>Critical</code>, <code>Important</code>, or <code>Moderate</code>. Applies to Windows patches only.',
    ),
  ),
  'KbNumber?': type(PatchKbNumberSchema).and(
    type('unknown').describe(
      'The Microsoft Knowledge Base ID of the patch. Applies to Windows patches only.',
    ),
  ),
  'MsrcNumber?': type(PatchMsrcNumberSchema).and(
    type('unknown').describe(
      'The ID of the Microsoft Security Response Center (MSRC) bulletin the patch is related to. For example, <code>MS14-045</code>. Applies to Windows patches only.',
    ),
  ),
  'Language?': type(PatchLanguageSchema).and(
    type('unknown').describe("The language of the patch if it's language-specific."),
  ),
  'AdvisoryIds?': type(PatchAdvisoryIdListSchema).and(
    type('unknown').describe(
      'The Advisory ID of the patch. For example, <code>RHSA-2020:3779</code>. Applies to Linux-based managed nodes only.',
    ),
  ),
  'BugzillaIds?': type(PatchBugzillaIdListSchema).and(
    type('unknown').describe(
      'The Bugzilla ID of the patch. For example, <code>1600646</code>. Applies to Linux-based managed nodes only.',
    ),
  ),
  'CVEIds?': type(PatchCVEIdListSchema).and(
    type('unknown').describe(
      'The Common Vulnerabilities and Exposures (CVE) ID of the patch. For example, <code>CVE-2011-3192</code>. Applies to Linux-based managed nodes only.',
    ),
  ),
  'Name?': type(PatchNameSchema).and(
    type('unknown').describe('The name of the patch. Applies to Linux-based managed nodes only.'),
  ),
  'Epoch?': type(PatchEpochSchema).and(
    type('unknown').describe(
      'The epoch of the patch. For example in <code>pkg-example-EE-20180914-2.2.amzn1.noarch</code>, the epoch value is <code>20180914-2</code>. Applies to Linux-based managed nodes only.',
    ),
  ),
  'Version?': type(PatchVersionSchema).and(
    type('unknown').describe(
      'The version number of the patch. For example, in <code>example-pkg-1.710.10-2.7.abcd.x86_64</code>, the version number is indicated by <code>-1</code>. Applies to Linux-based managed nodes only.',
    ),
  ),
  'Release?': type(PatchReleaseSchema).and(
    type('unknown').describe(
      'The particular release of a patch. For example, in <code>pkg-example-EE-20180914-2.2.amzn1.noarch</code>, the release is <code>2.amaz1</code>. Applies to Linux-based managed nodes only.',
    ),
  ),
  'Arch?': type(PatchArchSchema).and(
    type('unknown').describe(
      'The architecture of the patch. For example, in <code>example-pkg-0.710.10-2.7.abcd.x86_64</code>, the architecture is indicated by <code>x86_64</code>. Applies to Linux-based managed nodes only.',
    ),
  ),
  'Severity?': type(PatchSeveritySchema).and(
    type('unknown').describe(
      'The severity level of the patch. For example, <code>CRITICAL</code> or <code>MODERATE</code>.',
    ),
  ),
  'Repository?': type(PatchRepositorySchema).and(
    type('unknown').describe(
      'The source patch repository for the operating system and version, such as <code>trusty-security</code> for Ubuntu Server 14.04 LTE and <code>focal-security</code> for Ubuntu Server 20.04 LTE. Applies to Linux-based managed nodes only.',
    ),
  ),
}).describe('Represents metadata about a patch.')

export type Patch = typeof PatchSchema.infer

export const PatchListSchema = type(PatchSchema).array()

export type PatchList = typeof PatchListSchema.infer

export const DescribeAvailablePatchesResultSchema = type({
  'Patches?': type(PatchListSchema).and(
    type('unknown').describe('An array of patches. Each entry in the array is a patch structure.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
    ),
  ),
})

export type DescribeAvailablePatchesResult = typeof DescribeAvailablePatchesResultSchema.infer

export const PatchOrchestratorFilterKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type PatchOrchestratorFilterKey = typeof PatchOrchestratorFilterKeySchema.infer

export const PatchOrchestratorFilterValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type PatchOrchestratorFilterValue = typeof PatchOrchestratorFilterValueSchema.infer

export const PatchOrchestratorFilterValuesSchema = type(PatchOrchestratorFilterValueSchema).array()

export type PatchOrchestratorFilterValues = typeof PatchOrchestratorFilterValuesSchema.infer

export const PatchOrchestratorFilterSchema = type({
  'Key?': type(PatchOrchestratorFilterKeySchema).and(
    type('unknown').describe('The key for the filter.'),
  ),
  'Values?': type(PatchOrchestratorFilterValuesSchema).and(
    type('unknown').describe('The value for the filter.'),
  ),
}).describe(
  '<p>Defines a filter used in Patch Manager APIs. Supported filter keys depend on the API operation that includes the filter. Patch Manager API operations that use <code>PatchOrchestratorFilter</code> include the following:</p> <ul> <li> <p> <a>DescribeAvailablePatches</a> </p> </li> <li> <p> <a>DescribeInstancePatches</a> </p> </li> <li> <p> <a>DescribePatchBaselines</a> </p> </li> <li> <p> <a>DescribePatchGroups</a> </p> </li> </ul>',
)

export type PatchOrchestratorFilter = typeof PatchOrchestratorFilterSchema.infer

export const PatchOrchestratorFilterListSchema = type(
  type(PatchOrchestratorFilterSchema).array(),
).and(type('0 <= unknown[] <= 5'))

export type PatchOrchestratorFilterList = typeof PatchOrchestratorFilterListSchema.infer

export const PatchBaselineMaxResultsSchema = type('number.integer >= 1 & number.integer <= 100')

export type PatchBaselineMaxResults = typeof PatchBaselineMaxResultsSchema.infer

export const DescribeAvailablePatchesRequestSchema = type({
  'Filters?': type(PatchOrchestratorFilterListSchema).and(
    type('unknown').describe(
      '<p>Each element in the array is a structure containing a key-value pair.</p> <p> <b>Windows Server</b> </p> <p>Supported keys for Windows Server managed node patches include the following:</p> <ul> <li> <p> <b> <code>PATCH_SET</code> </b> </p> <p>Sample values: <code>OS</code> | <code>APPLICATION</code> </p> </li> <li> <p> <b> <code>PRODUCT</code> </b> </p> <p>Sample values: <code>WindowsServer2012</code> | <code>Office 2010</code> | <code>MicrosoftDefenderAntivirus</code> </p> </li> <li> <p> <b> <code>PRODUCT_FAMILY</code> </b> </p> <p>Sample values: <code>Windows</code> | <code>Office</code> </p> </li> <li> <p> <b> <code>MSRC_SEVERITY</code> </b> </p> <p>Sample values: <code>ServicePacks</code> | <code>Important</code> | <code>Moderate</code> </p> </li> <li> <p> <b> <code>CLASSIFICATION</code> </b> </p> <p>Sample values: <code>ServicePacks</code> | <code>SecurityUpdates</code> | <code>DefinitionUpdates</code> </p> </li> <li> <p> <b> <code>PATCH_ID</code> </b> </p> <p>Sample values: <code>KB123456</code> | <code>KB4516046</code> </p> </li> </ul> <p> <b>Linux</b> </p> <important> <p>When specifying filters for Linux patches, you must specify a key-pair for <code>PRODUCT</code>. For example, using the Command Line Interface (CLI), the following command fails:</p> <p> <code>aws ssm describe-available-patches --filters Key=CVE_ID,Values=CVE-2018-3615</code> </p> <p>However, the following command succeeds:</p> <p> <code>aws ssm describe-available-patches --filters Key=PRODUCT,Values=AmazonLinux2018.03 Key=CVE_ID,Values=CVE-2018-3615</code> </p> </important> <p>Supported keys for Linux managed node patches include the following:</p> <ul> <li> <p> <b> <code>PRODUCT</code> </b> </p> <p>Sample values: <code>AmazonLinux2018.03</code> | <code>AmazonLinux2.0</code> </p> </li> <li> <p> <b> <code>NAME</code> </b> </p> <p>Sample values: <code>kernel-headers</code> | <code>samba-python</code> | <code>php</code> </p> </li> <li> <p> <b> <code>SEVERITY</code> </b> </p> <p>Sample values: <code>Critical</code> | <code>Important</code> | <code>Medium</code> | <code>Low</code> </p> </li> <li> <p> <b> <code>EPOCH</code> </b> </p> <p>Sample values: <code>0</code> | <code>1</code> </p> </li> <li> <p> <b> <code>VERSION</code> </b> </p> <p>Sample values: <code>78.6.1</code> | <code>4.10.16</code> </p> </li> <li> <p> <b> <code>RELEASE</code> </b> </p> <p>Sample values: <code>9.56.amzn1</code> | <code>1.amzn2</code> </p> </li> <li> <p> <b> <code>ARCH</code> </b> </p> <p>Sample values: <code>i686</code> | <code>x86_64</code> </p> </li> <li> <p> <b> <code>REPOSITORY</code> </b> </p> <p>Sample values: <code>Core</code> | <code>Updates</code> </p> </li> <li> <p> <b> <code>ADVISORY_ID</code> </b> </p> <p>Sample values: <code>ALAS-2018-1058</code> | <code>ALAS2-2021-1594</code> </p> </li> <li> <p> <b> <code>CVE_ID</code> </b> </p> <p>Sample values: <code>CVE-2018-3615</code> | <code>CVE-2020-1472</code> </p> </li> <li> <p> <b> <code>BUGZILLA_ID</code> </b> </p> <p>Sample values: <code>1463241</code> </p> </li> </ul>',
    ),
  ),
  'MaxResults?': type(PatchBaselineMaxResultsSchema).and(
    type('unknown').describe('The maximum number of patches to return (per page).'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
})

export type DescribeAvailablePatchesRequest = typeof DescribeAvailablePatchesRequestSchema.infer

export const DescribeDocumentResultSchema = type({
  'Document?': type(DocumentDescriptionSchema).and(
    type('unknown').describe('Information about the SSM document.'),
  ),
})

export type DescribeDocumentResult = typeof DescribeDocumentResultSchema.infer

export const DescribeDocumentRequestSchema = type({
  Name: type(DocumentARNSchema).and(type('unknown').describe('The name of the SSM document.')),
  'DocumentVersion?': type(DocumentVersionSchema).and(
    type('unknown').describe(
      'The document version for which you want information. Can be a specific version or the default version.',
    ),
  ),
  'VersionName?': type(DocumentVersionNameSchema).and(
    type('unknown').describe(
      'An optional field specifying the version of the artifact associated with the document. For example, "Release 12, Update 6". This value is unique across all versions of a document, and can\'t be changed.',
    ),
  ),
})

export type DescribeDocumentRequest = typeof DescribeDocumentRequestSchema.infer

export const AccountIdSchema = type('string').and(/\(\?i\)all\|[0-9]\{12\}/)

export type AccountId = typeof AccountIdSchema.infer

export const AccountIdListSchema = type(type(AccountIdSchema).array()).and(type('unknown[] <= 20'))

export type AccountIdList = typeof AccountIdListSchema.infer

export const SharedDocumentVersionSchema = type('string')
  .and(/([$]LATEST|[$]DEFAULT|[$]ALL)/)
  .narrow((data, ctx) => [...data].length <= 8 || ctx.mustBe('at most 8 characters'))
  .describe(
    'The document version shared with other Amazon Web Services accounts. You can share <code>Latest</code>, <code>Default</code> or <code>All versions</code>.',
  )

export type SharedDocumentVersion = typeof SharedDocumentVersionSchema.infer

export const AccountSharingInfoSchema = type({
  'AccountId?': type(AccountIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID where the current document is shared.',
    ),
  ),
  'SharedDocumentVersion?': type(SharedDocumentVersionSchema).and(
    type('unknown').describe('The version of the current document shared with the account.'),
  ),
}).describe(
  'Information includes the Amazon Web Services account ID where the current document is shared and the version shared with that account.',
)

export type AccountSharingInfo = typeof AccountSharingInfoSchema.infer

export const AccountSharingInfoListSchema = type(AccountSharingInfoSchema)
  .array()
  .describe(
    'A list of Amazon Web Services accounts where the current document is shared and the version shared with each account.',
  )

export type AccountSharingInfoList = typeof AccountSharingInfoListSchema.infer

export const DescribeDocumentPermissionResponseSchema = type({
  'AccountIds?': type(AccountIdListSchema).and(
    type('unknown').describe(
      'The account IDs that have permission to use this document. The ID can be either an Amazon Web Services account or <i>All</i>.',
    ),
  ),
  'AccountSharingInfoList?': type(AccountSharingInfoListSchema).and(
    type('unknown').describe(
      'A list of Amazon Web Services accounts where the current document is shared and the version shared with each account.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. Use this token to get the next set of results.',
    ),
  ),
})

export type DescribeDocumentPermissionResponse =
  typeof DescribeDocumentPermissionResponseSchema.infer

export const DocumentPermissionTypeSchema = type("'Share'")

export type DocumentPermissionType = typeof DocumentPermissionTypeSchema.infer

export const DocumentPermissionMaxResultsSchema = type(
  'number.integer >= 1 & number.integer <= 200',
)

export type DocumentPermissionMaxResults = typeof DocumentPermissionMaxResultsSchema.infer

export const DescribeDocumentPermissionRequestSchema = type({
  Name: type(DocumentNameSchema).and(
    type('unknown').describe('The name of the document for which you are the owner.'),
  ),
  PermissionType: type(DocumentPermissionTypeSchema).and(
    type('unknown').describe(
      'The permission type for the document. The permission type can be <i>Share</i>.',
    ),
  ),
  'MaxResults?': type(DocumentPermissionMaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
})

export type DescribeDocumentPermissionRequest = typeof DescribeDocumentPermissionRequestSchema.infer

export const InvalidPermissionTypeSchema = type('unknown')

export type InvalidPermissionType = typeof InvalidPermissionTypeSchema.infer

export const InstanceAssociationSchema = type({
  'AssociationId?': type(AssociationIdSchema).and(type('unknown').describe('The association ID.')),
  'InstanceId?': type(InstanceIdSchema).and(type('unknown').describe('The managed node ID.')),
  'Content?': type(DocumentContentSchema).and(
    type('unknown').describe('The content of the association document for the managed node(s).'),
  ),
  'AssociationVersion?': type(AssociationVersionSchema).and(
    type('unknown').describe('Version information for the association on the managed node.'),
  ),
}).describe('One or more association documents on the managed node. ')

export type InstanceAssociation = typeof InstanceAssociationSchema.infer

export const InstanceAssociationListSchema = type(InstanceAssociationSchema).array()

export type InstanceAssociationList = typeof InstanceAssociationListSchema.infer

export const DescribeEffectiveInstanceAssociationsResultSchema = type({
  'Associations?': type(InstanceAssociationListSchema).and(
    type('unknown').describe('The associations for the requested managed node.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
    ),
  ),
})

export type DescribeEffectiveInstanceAssociationsResult =
  typeof DescribeEffectiveInstanceAssociationsResultSchema.infer

export const EffectiveInstanceAssociationMaxResultsSchema = type(
  'number.integer >= 1 & number.integer <= 5',
)

export type EffectiveInstanceAssociationMaxResults =
  typeof EffectiveInstanceAssociationMaxResultsSchema.infer

export const DescribeEffectiveInstanceAssociationsRequestSchema = type({
  InstanceId: type(InstanceIdSchema).and(
    type('unknown').describe('The managed node ID for which you want to view all associations.'),
  ),
  'MaxResults?': type(EffectiveInstanceAssociationMaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
})

export type DescribeEffectiveInstanceAssociationsRequest =
  typeof DescribeEffectiveInstanceAssociationsRequestSchema.infer

export const PatchDeploymentStatusSchema = type(
  "'APPROVED' | 'PENDING_APPROVAL' | 'EXPLICIT_APPROVED' | 'EXPLICIT_REJECTED'",
)

export type PatchDeploymentStatus = typeof PatchDeploymentStatusSchema.infer

export const PatchStatusSchema = type({
  'DeploymentStatus?': type(PatchDeploymentStatusSchema).and(
    type('unknown').describe('The approval status of a patch.'),
  ),
  'ComplianceLevel?': type(PatchComplianceLevelSchema).and(
    type('unknown').describe('The compliance severity level for a patch.'),
  ),
  'ApprovalDate?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The date the patch was approved (or will be approved if the status is <code>PENDING_APPROVAL</code>).',
    ),
  ),
}).describe('Information about the approval status of a patch.')

export type PatchStatus = typeof PatchStatusSchema.infer

export const EffectivePatchSchema = type({
  'Patch?': type(PatchSchema).and(
    type('unknown').describe(
      'Provides metadata for a patch, including information such as the KB ID, severity, classification and a URL for where more information can be obtained about the patch.',
    ),
  ),
  'PatchStatus?': type(PatchStatusSchema).and(
    type('unknown').describe(
      'The status of the patch in a patch baseline. This includes information about whether the patch is currently approved, due to be approved by a rule, explicitly approved, or explicitly rejected and the date the patch was or will be approved.',
    ),
  ),
}).describe(
  'The <code>EffectivePatch</code> structure defines metadata about a patch along with the approval state of the patch in a particular patch baseline. The approval state includes information about whether the patch is currently approved, due to be approved by a rule, explicitly approved, or explicitly rejected and the date the patch was or will be approved.',
)

export type EffectivePatch = typeof EffectivePatchSchema.infer

export const EffectivePatchListSchema = type(EffectivePatchSchema).array()

export type EffectivePatchList = typeof EffectivePatchListSchema.infer

export const DescribeEffectivePatchesForPatchBaselineResultSchema = type({
  'EffectivePatches?': type(EffectivePatchListSchema).and(
    type('unknown').describe('An array of patches and patch status.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
    ),
  ),
})

export type DescribeEffectivePatchesForPatchBaselineResult =
  typeof DescribeEffectivePatchesForPatchBaselineResultSchema.infer

export const DescribeEffectivePatchesForPatchBaselineRequestSchema = type({
  BaselineId: type(BaselineIdSchema).and(
    type('unknown').describe('The ID of the patch baseline to retrieve the effective patches for.'),
  ),
  'MaxResults?': type(PatchBaselineMaxResultsSchema).and(
    type('unknown').describe('The maximum number of patches to return (per page).'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
})

export type DescribeEffectivePatchesForPatchBaselineRequest =
  typeof DescribeEffectivePatchesForPatchBaselineRequestSchema.infer

export const UnsupportedOperatingSystemSchema = type('unknown')

export type UnsupportedOperatingSystem = typeof UnsupportedOperatingSystemSchema.infer

export const InstanceAssociationExecutionSummarySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type InstanceAssociationExecutionSummary =
  typeof InstanceAssociationExecutionSummarySchema.infer

export const AgentErrorCodeSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
)

export type AgentErrorCode = typeof AgentErrorCodeSchema.infer

export const UrlSchema = type('string')

export type Url = typeof UrlSchema.infer

export const S3OutputUrlSchema = type({
  'OutputUrl?': type(UrlSchema).and(
    type('unknown').describe(
      'A URL for an S3 bucket where you want to store the results of this request.',
    ),
  ),
}).describe(
  'A URL for the Amazon Web Services Systems Manager (Systems Manager) bucket where you want to store the results of this request.',
)

export type S3OutputUrl = typeof S3OutputUrlSchema.infer

export const InstanceAssociationOutputUrlSchema = type({
  'S3OutputUrl?': type(S3OutputUrlSchema).and(
    type('unknown').describe(
      'The URL of S3 bucket where you want to store the results of this request.',
    ),
  ),
}).describe('The URL of S3 bucket where you want to store the results of this request.')

export type InstanceAssociationOutputUrl = typeof InstanceAssociationOutputUrlSchema.infer

export const InstanceAssociationStatusInfoSchema = type({
  'AssociationId?': type(AssociationIdSchema).and(type('unknown').describe('The association ID.')),
  'Name?': type(DocumentARNSchema).and(type('unknown').describe('The name of the association.')),
  'DocumentVersion?': type(DocumentVersionSchema).and(
    type('unknown').describe('The association document versions.'),
  ),
  'AssociationVersion?': type(AssociationVersionSchema).and(
    type('unknown').describe('The version of the association applied to the managed node.'),
  ),
  'InstanceId?': type(InstanceIdSchema).and(
    type('unknown').describe('The managed node ID where the association was created.'),
  ),
  'ExecutionDate?': type(DateTimeSchema).and(
    type('unknown').describe('The date the association ran. '),
  ),
  'Status?': type(StatusNameSchema).and(
    type('unknown').describe('Status information about the association.'),
  ),
  'DetailedStatus?': type(StatusNameSchema).and(
    type('unknown').describe('Detailed status information about the association.'),
  ),
  'ExecutionSummary?': type(InstanceAssociationExecutionSummarySchema).and(
    type('unknown').describe('Summary information about association execution.'),
  ),
  'ErrorCode?': type(AgentErrorCodeSchema).and(
    type('unknown').describe('An error code returned by the request to create the association.'),
  ),
  'OutputUrl?': type(InstanceAssociationOutputUrlSchema).and(
    type('unknown').describe(
      'A URL for an S3 bucket where you want to store the results of this request.',
    ),
  ),
  'AssociationName?': type(AssociationNameSchema).and(
    type('unknown').describe('The name of the association applied to the managed node.'),
  ),
}).describe('Status information about the association.')

export type InstanceAssociationStatusInfo = typeof InstanceAssociationStatusInfoSchema.infer

export const InstanceAssociationStatusInfosSchema = type(
  InstanceAssociationStatusInfoSchema,
).array()

export type InstanceAssociationStatusInfos = typeof InstanceAssociationStatusInfosSchema.infer

export const DescribeInstanceAssociationsStatusResultSchema = type({
  'InstanceAssociationStatusInfos?': type(InstanceAssociationStatusInfosSchema).and(
    type('unknown').describe('Status information about the association.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
    ),
  ),
})

export type DescribeInstanceAssociationsStatusResult =
  typeof DescribeInstanceAssociationsStatusResultSchema.infer

export const DescribeInstanceAssociationsStatusRequestSchema = type({
  InstanceId: type(InstanceIdSchema).and(
    type('unknown').describe(
      'The managed node IDs for which you want association status information.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
})

export type DescribeInstanceAssociationsStatusRequest =
  typeof DescribeInstanceAssociationsStatusRequestSchema.infer

export const PingStatusSchema = type("'Online' | 'ConnectionLost' | 'Inactive'")

export type PingStatus = typeof PingStatusSchema.infer

export const VersionSchema = type('string').and(/^[0-9]{1,6}(\.[0-9]{1,6}){2,3}$/)

export type Version = typeof VersionSchema.infer

export const ResourceTypeSchema = type("'ManagedInstance' | 'Document' | 'EC2Instance'")

export type ResourceType = typeof ResourceTypeSchema.infer

export const IPAddressSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 46 || ctx.mustBe('at most 46 characters'))

export type IPAddress = typeof IPAddressSchema.infer

export const ComputerNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type ComputerName = typeof ComputerNameSchema.infer

export const InstanceAssociationStatusAggregatedCountSchema = type({
  '[string]': InstanceCountSchema,
})

export type InstanceAssociationStatusAggregatedCount =
  typeof InstanceAssociationStatusAggregatedCountSchema.infer

export const InstanceAggregatedAssociationOverviewSchema = type({
  'DetailedStatus?': type(StatusNameSchema).and(
    type('unknown').describe('Detailed status information about the aggregated associations.'),
  ),
  'InstanceAssociationStatusAggregatedCount?': type(
    InstanceAssociationStatusAggregatedCountSchema,
  ).and(type('unknown').describe('The number of associations for the managed node(s).')),
}).describe('Status information about the aggregated associations.')

export type InstanceAggregatedAssociationOverview =
  typeof InstanceAggregatedAssociationOverviewSchema.infer

export const SourceIdSchema = type('string')
  .and(/^[a-zA-Z0-9:_-]*$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type SourceId = typeof SourceIdSchema.infer

export const SourceTypeSchema = type(
  "'AWS::EC2::Instance' | 'AWS::IoT::Thing' | 'AWS::SSM::ManagedInstance'",
)

export type SourceType = typeof SourceTypeSchema.infer

export const InstanceInformationSchema = type({
  'InstanceId?': type(InstanceIdSchema).and(type('unknown').describe('The managed node ID. ')),
  'PingStatus?': type(PingStatusSchema).and(
    type('unknown').describe(
      '<p>Connection status of SSM Agent. </p> <note> <p>The status <code>Inactive</code> has been deprecated and is no longer in use.</p> </note>',
    ),
  ),
  'LastPingDateTime?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The date and time when the agent last pinged the Systems Manager service. ',
    ),
  ),
  'AgentVersion?': type(VersionSchema).and(
    type('unknown').describe('The version of SSM Agent running on your Linux managed node. '),
  ),
  'IsLatestVersion?': type(BooleanSchema).and(
    type('unknown').describe(
      "Indicates whether the latest version of SSM Agent is running on your Linux managed node. This field doesn't indicate whether or not the latest version is installed on Windows managed nodes, because some older versions of Windows Server use the EC2Config service to process Systems Manager requests.",
    ),
  ),
  'PlatformType?': type(PlatformTypeSchema).and(
    type('unknown').describe('The operating system platform type. '),
  ),
  'PlatformName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the operating system platform running on your managed node. ',
    ),
  ),
  'PlatformVersion?': type(StringSchema).and(
    type('unknown').describe('The version of the OS platform running on your managed node. '),
  ),
  'ActivationId?': type(ActivationIdSchema).and(
    type('unknown').describe(
      'The activation ID created by Amazon Web Services Systems Manager when the server or virtual machine (VM) was registered.',
    ),
  ),
  'IamRole?': type(IamRoleSchema).and(
    type('unknown').describe(
      'The Identity and Access Management (IAM) role assigned to the on-premises Systems Manager managed node. This call doesn\'t return the IAM role for Amazon Elastic Compute Cloud (Amazon EC2) instances. To retrieve the IAM role for an EC2 instance, use the Amazon EC2 <code>DescribeInstances</code> operation. For information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeInstances.html">DescribeInstances</a> in the <i>Amazon EC2 API Reference</i> or <a href="https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-instances.html">describe-instances</a> in the <i>Amazon Web Services CLI Command Reference</i>.',
    ),
  ),
  'RegistrationDate?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The date the server or VM was registered with Amazon Web Services as a managed node.',
    ),
  ),
  'ResourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe(
      'The type of instance. Instances are either EC2 instances or managed instances. ',
    ),
  ),
  'Name?': type(StringSchema).and(
    type('unknown').describe(
      'The name assigned to an on-premises server, edge device, or virtual machine (VM) when it is activated as a Systems Manager managed node. The name is specified as the <code>DefaultInstanceName</code> property using the <a>CreateActivation</a> command. It is applied to the managed node by specifying the Activation Code and Activation ID when you install SSM Agent on the node, as explained in <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-install-managed-linux.html">Install SSM Agent for a hybrid environment (Linux)</a> and <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-install-managed-win.html">Install SSM Agent for a hybrid environment (Windows)</a>. To retrieve the <code>Name</code> tag of an EC2 instance, use the Amazon EC2 <code>DescribeInstances</code> operation. For information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeInstances.html">DescribeInstances</a> in the <i>Amazon EC2 API Reference</i> or <a href="https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-instances.html">describe-instances</a> in the <i>Amazon Web Services CLI Command Reference</i>.',
    ),
  ),
  'IPAddress?': type(IPAddressSchema).and(
    type('unknown').describe('The IP address of the managed node.'),
  ),
  'ComputerName?': type(ComputerNameSchema).and(
    type('unknown').describe('The fully qualified host name of the managed node.'),
  ),
  'AssociationStatus?': type(StatusNameSchema).and(
    type('unknown').describe('The status of the association.'),
  ),
  'LastAssociationExecutionDate?': type(DateTimeSchema).and(
    type('unknown').describe('The date the association was last run.'),
  ),
  'LastSuccessfulAssociationExecutionDate?': type(DateTimeSchema).and(
    type('unknown').describe('The last date the association was successfully run.'),
  ),
  'AssociationOverview?': type(InstanceAggregatedAssociationOverviewSchema).and(
    type('unknown').describe('Information about the association.'),
  ),
  'SourceId?': type(SourceIdSchema).and(
    type('unknown').describe(
      'The ID of the source resource. For IoT Greengrass devices, <code>SourceId</code> is the Thing name. ',
    ),
  ),
  'SourceType?': type(SourceTypeSchema).and(
    type('unknown').describe(
      'The type of the source resource. For IoT Greengrass devices, <code>SourceType</code> is <code>AWS::IoT::Thing</code>. ',
    ),
  ),
}).describe('Describes a filter for a specific list of managed nodes. ')

export type InstanceInformation = typeof InstanceInformationSchema.infer

export const InstanceInformationListSchema = type(InstanceInformationSchema).array()

export type InstanceInformationList = typeof InstanceInformationListSchema.infer

export const DescribeInstanceInformationResultSchema = type({
  'InstanceInformationList?': type(InstanceInformationListSchema).and(
    type('unknown').describe('The managed node information list.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty. ',
    ),
  ),
})

export type DescribeInstanceInformationResult = typeof DescribeInstanceInformationResultSchema.infer

export const InstanceInformationFilterKeySchema = type(
  "'InstanceIds' | 'AgentVersion' | 'PingStatus' | 'PlatformTypes' | 'ActivationIds' | 'IamRole' | 'ResourceType' | 'AssociationStatus'",
)

export type InstanceInformationFilterKey = typeof InstanceInformationFilterKeySchema.infer

export const InstanceInformationFilterValueSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type InstanceInformationFilterValue = typeof InstanceInformationFilterValueSchema.infer

export const InstanceInformationFilterValueSetSchema = type(
  type(InstanceInformationFilterValueSchema).array(),
).and(type('1 <= unknown[] <= 100'))

export type InstanceInformationFilterValueSet = typeof InstanceInformationFilterValueSetSchema.infer

export const InstanceInformationFilterSchema = type({
  key: type(InstanceInformationFilterKeySchema).and(
    type('unknown').describe('The name of the filter. '),
  ),
  valueSet: type(InstanceInformationFilterValueSetSchema).and(
    type('unknown').describe('The filter values.'),
  ),
}).describe(
  "<p>Describes a filter for a specific list of managed nodes. You can filter node information by using tags. You specify tags by using a key-value mapping.</p> <p>Use this operation instead of the <a>DescribeInstanceInformationRequest$InstanceInformationFilterList</a> method. The <code>InstanceInformationFilterList</code> method is a legacy method and doesn't support tags. </p>",
)

export type InstanceInformationFilter = typeof InstanceInformationFilterSchema.infer

export const InstanceInformationFilterListSchema = type(
  type(InstanceInformationFilterSchema).array(),
).and(type('unknown[] >= 0'))

export type InstanceInformationFilterList = typeof InstanceInformationFilterListSchema.infer

export const InstanceInformationStringFilterKeySchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type InstanceInformationStringFilterKey =
  typeof InstanceInformationStringFilterKeySchema.infer

export const InstanceInformationStringFilterSchema = type({
  Key: type(InstanceInformationStringFilterKeySchema).and(
    type('unknown').describe(
      '<p>The filter key name to describe your managed nodes.</p> <p>Valid filter key values: ActivationIds | AgentVersion | AssociationStatus | IamRole | InstanceIds | PingStatus | PlatformTypes | ResourceType | SourceIds | SourceTypes | "tag-key" | "tag:<code>{keyname}</code> </p> <ul> <li> <p>Valid values for the <code>AssociationStatus</code> filter key: Success | Pending | Failed</p> </li> <li> <p>Valid values for the <code>PingStatus</code> filter key: Online | ConnectionLost | Inactive (deprecated)</p> </li> <li> <p>Valid values for the <code>PlatformType</code> filter key: Windows | Linux | MacOS</p> </li> <li> <p>Valid values for the <code>ResourceType</code> filter key: EC2Instance | ManagedInstance</p> </li> <li> <p>Valid values for the <code>SourceType</code> filter key: AWS::EC2::Instance | AWS::SSM::ManagedInstance | AWS::IoT::Thing</p> </li> <li> <p>Valid tag examples: <code>Key=tag-key,Values=Purpose</code> | <code>Key=tag:Purpose,Values=Test</code>.</p> </li> </ul>',
    ),
  ),
  Values: type(InstanceInformationFilterValueSetSchema).and(
    type('unknown').describe('The filter values.'),
  ),
}).describe('The filters to describe or get information about your managed nodes.')

export type InstanceInformationStringFilter = typeof InstanceInformationStringFilterSchema.infer

export const InstanceInformationStringFilterListSchema = type(
  type(InstanceInformationStringFilterSchema).array(),
).and(type('unknown[] >= 0'))

export type InstanceInformationStringFilterList =
  typeof InstanceInformationStringFilterListSchema.infer

export const MaxResultsEC2CompatibleSchema = type('number.integer >= 5 & number.integer <= 50')

export type MaxResultsEC2Compatible = typeof MaxResultsEC2CompatibleSchema.infer

export const DescribeInstanceInformationRequestSchema = type({
  'InstanceInformationFilterList?': type(InstanceInformationFilterListSchema).and(
    type('unknown').describe(
      "<p>This is a legacy method. We recommend that you don't use this method. Instead, use the <code>Filters</code> data type. <code>Filters</code> enables you to return node information by filtering based on tags applied to managed nodes.</p> <note> <p>Attempting to use <code>InstanceInformationFilterList</code> and <code>Filters</code> leads to an exception error. </p> </note>",
    ),
  ),
  'Filters?': type(InstanceInformationStringFilterListSchema).and(
    type('unknown').describe(
      "One or more filters. Use a filter to return a more specific list of managed nodes. You can filter based on tags applied to your managed nodes. Tag filters can't be combined with other filter types. Use this <code>Filters</code> data type instead of <code>InstanceInformationFilterList</code>, which is deprecated.",
    ),
  ),
  'MaxResults?': type(MaxResultsEC2CompatibleSchema).and(
    type('unknown').describe(
      'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results. The default value is 10 items. ',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
})

export type DescribeInstanceInformationRequest =
  typeof DescribeInstanceInformationRequestSchema.infer

export const InvalidInstanceInformationFilterValueSchema = type('unknown')

export type InvalidInstanceInformationFilterValue =
  typeof InvalidInstanceInformationFilterValueSchema.infer

export const SnapshotIdSchema = type('string')
  .and(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/)
  .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))

export type SnapshotId = typeof SnapshotIdSchema.infer

export const InstallOverrideListSchema = type('string')
  .and(/^https:\/\/.+$|^s3:\/\/([^\/]+)\/(.*?([^\/]+))$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type InstallOverrideList = typeof InstallOverrideListSchema.infer

export const OwnerInformationSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type OwnerInformation = typeof OwnerInformationSchema.infer

export const PatchInstalledCountSchema = type('number.integer')

export type PatchInstalledCount = typeof PatchInstalledCountSchema.infer

export const PatchInstalledOtherCountSchema = type('number.integer')

export type PatchInstalledOtherCount = typeof PatchInstalledOtherCountSchema.infer

export const PatchInstalledPendingRebootCountSchema = type('number.integer')

export type PatchInstalledPendingRebootCount = typeof PatchInstalledPendingRebootCountSchema.infer

export const PatchInstalledRejectedCountSchema = type('number.integer')

export type PatchInstalledRejectedCount = typeof PatchInstalledRejectedCountSchema.infer

export const PatchMissingCountSchema = type('number.integer')

export type PatchMissingCount = typeof PatchMissingCountSchema.infer

export const PatchFailedCountSchema = type('number.integer')

export type PatchFailedCount = typeof PatchFailedCountSchema.infer

export const PatchUnreportedNotApplicableCountSchema = type('number.integer')

export type PatchUnreportedNotApplicableCount = typeof PatchUnreportedNotApplicableCountSchema.infer

export const PatchNotApplicableCountSchema = type('number.integer')

export type PatchNotApplicableCount = typeof PatchNotApplicableCountSchema.infer

export const PatchOperationTypeSchema = type("'Scan' | 'Install'")

export type PatchOperationType = typeof PatchOperationTypeSchema.infer

export const RebootOptionSchema = type("'RebootIfNeeded' | 'NoReboot'")

export type RebootOption = typeof RebootOptionSchema.infer

export const PatchCriticalNonCompliantCountSchema = type('number.integer')

export type PatchCriticalNonCompliantCount = typeof PatchCriticalNonCompliantCountSchema.infer

export const PatchSecurityNonCompliantCountSchema = type('number.integer')

export type PatchSecurityNonCompliantCount = typeof PatchSecurityNonCompliantCountSchema.infer

export const PatchOtherNonCompliantCountSchema = type('number.integer')

export type PatchOtherNonCompliantCount = typeof PatchOtherNonCompliantCountSchema.infer

export const InstancePatchStateSchema = type({
  InstanceId: type(InstanceIdSchema).and(
    type('unknown').describe(
      'The ID of the managed node the high-level patch compliance information was collected for.',
    ),
  ),
  PatchGroup: type(PatchGroupSchema).and(
    type('unknown').describe('The name of the patch group the managed node belongs to.'),
  ),
  BaselineId: type(BaselineIdSchema).and(
    type('unknown').describe('The ID of the patch baseline used to patch the managed node.'),
  ),
  'SnapshotId?': type(SnapshotIdSchema).and(
    type('unknown').describe(
      'The ID of the patch baseline snapshot used during the patching operation when this compliance data was collected.',
    ),
  ),
  'InstallOverrideList?': type(InstallOverrideListSchema).and(
    type('unknown').describe(
      '<p>An https URL or an Amazon Simple Storage Service (Amazon S3) path-style URL to a list of patches to be installed. This patch installation list, which you maintain in an S3 bucket in YAML format and specify in the SSM document <code>AWS-RunPatchBaseline</code>, overrides the patches specified by the default patch baseline.</p> <p>For more information about the <code>InstallOverrideList</code> parameter, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager-about-aws-runpatchbaseline.html">About the <code>AWS-RunPatchBaseline</code> </a> SSM document in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
    ),
  ),
  'OwnerInformation?': type(OwnerInformationSchema).and(
    type('unknown').describe(
      'Placeholder information. This field will always be empty in the current release of the service.',
    ),
  ),
  'InstalledCount?': type(PatchInstalledCountSchema).and(
    type('unknown').describe(
      'The number of patches from the patch baseline that are installed on the managed node.',
    ),
  ),
  'InstalledOtherCount?': type(PatchInstalledOtherCountSchema).and(
    type('unknown').describe(
      'The number of patches not specified in the patch baseline that are installed on the managed node.',
    ),
  ),
  'InstalledPendingRebootCount?': type(PatchInstalledPendingRebootCountSchema).and(
    type('unknown').describe(
      'The number of patches installed by Patch Manager since the last time the managed node was rebooted.',
    ),
  ),
  'InstalledRejectedCount?': type(PatchInstalledRejectedCountSchema).and(
    type('unknown').describe(
      '<p>The number of patches installed on a managed node that are specified in a <code>RejectedPatches</code> list. Patches with a status of <code>InstalledRejected</code> were typically installed before they were added to a <code>RejectedPatches</code> list.</p> <note> <p>If <code>ALLOW_AS_DEPENDENCY</code> is the specified option for <code>RejectedPatchesAction</code>, the value of <code>InstalledRejectedCount</code> will always be <code>0</code> (zero).</p> </note>',
    ),
  ),
  'MissingCount?': type(PatchMissingCountSchema).and(
    type('unknown').describe(
      "The number of patches from the patch baseline that are applicable for the managed node but aren't currently installed.",
    ),
  ),
  'FailedCount?': type(PatchFailedCountSchema).and(
    type('unknown').describe(
      'The number of patches from the patch baseline that were attempted to be installed during the last patching operation, but failed to install.',
    ),
  ),
  'UnreportedNotApplicableCount?': type(PatchUnreportedNotApplicableCountSchema).and(
    type('unknown').describe(
      "The number of patches beyond the supported limit of <code>NotApplicableCount</code> that aren't reported by name to Inventory. Inventory is a capability of Amazon Web Services Systems Manager.",
    ),
  ),
  'NotApplicableCount?': type(PatchNotApplicableCountSchema).and(
    type('unknown').describe(
      "The number of patches from the patch baseline that aren't applicable for the managed node and therefore aren't installed on the node. This number may be truncated if the list of patch names is very large. The number of patches beyond this limit are reported in <code>UnreportedNotApplicableCount</code>.",
    ),
  ),
  OperationStartTime: type(DateTimeSchema).and(
    type('unknown').describe(
      'The time the most recent patching operation was started on the managed node.',
    ),
  ),
  OperationEndTime: type(DateTimeSchema).and(
    type('unknown').describe(
      'The time the most recent patching operation completed on the managed node.',
    ),
  ),
  Operation: type(PatchOperationTypeSchema).and(
    type('unknown').describe(
      '<p>The type of patching operation that was performed: or </p> <ul> <li> <p> <code>SCAN</code> assesses the patch compliance state.</p> </li> <li> <p> <code>INSTALL</code> installs missing patches.</p> </li> </ul>',
    ),
  ),
  'LastNoRebootInstallOperationTime?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The time of the last attempt to patch the managed node with <code>NoReboot</code> specified as the reboot option.',
    ),
  ),
  'RebootOption?': type(RebootOptionSchema).and(
    type('unknown').describe(
      "<p>Indicates the reboot option specified in the patch baseline.</p> <note> <p>Reboot options apply to <code>Install</code> operations only. Reboots aren't attempted for Patch Manager <code>Scan</code> operations.</p> </note> <ul> <li> <p> <code>RebootIfNeeded</code>: Patch Manager tries to reboot the managed node if it installed any patches, or if any patches are detected with a status of <code>InstalledPendingReboot</code>.</p> </li> <li> <p> <code>NoReboot</code>: Patch Manager attempts to install missing packages without trying to reboot the system. Patches installed with this option are assigned a status of <code>InstalledPendingReboot</code>. These patches might not be in effect until a reboot is performed.</p> </li> </ul>",
    ),
  ),
  'CriticalNonCompliantCount?': type(PatchCriticalNonCompliantCountSchema).and(
    type('unknown').describe(
      "The number of patches per node that are specified as <code>Critical</code> for compliance reporting in the patch baseline aren't installed. These patches might be missing, have failed installation, were rejected, or were installed but awaiting a required managed node reboot. The status of these managed nodes is <code>NON_COMPLIANT</code>.",
    ),
  ),
  'SecurityNonCompliantCount?': type(PatchSecurityNonCompliantCountSchema).and(
    type('unknown').describe(
      "The number of patches per node that are specified as <code>Security</code> in a patch advisory aren't installed. These patches might be missing, have failed installation, were rejected, or were installed but awaiting a required managed node reboot. The status of these managed nodes is <code>NON_COMPLIANT</code>.",
    ),
  ),
  'OtherNonCompliantCount?': type(PatchOtherNonCompliantCountSchema).and(
    type('unknown').describe(
      "The number of patches per node that are specified as other than <code>Critical</code> or <code>Security</code> but aren't compliant with the patch baseline. The status of these managed nodes is <code>NON_COMPLIANT</code>.",
    ),
  ),
}).describe(
  'Defines the high-level patch compliance state for a managed node, providing information about the number of installed, missing, not applicable, and failed patches along with metadata about the operation when this information was gathered for the managed node.',
)

export type InstancePatchState = typeof InstancePatchStateSchema.infer

export const InstancePatchStateListSchema = type(InstancePatchStateSchema).array()

export type InstancePatchStateList = typeof InstancePatchStateListSchema.infer

export const DescribeInstancePatchStatesResultSchema = type({
  'InstancePatchStates?': type(InstancePatchStateListSchema).and(
    type('unknown').describe('The high-level patch state for the requested managed nodes.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
    ),
  ),
})

export type DescribeInstancePatchStatesResult = typeof DescribeInstancePatchStatesResultSchema.infer

export const PatchComplianceMaxResultsSchema = type('number.integer >= 10 & number.integer <= 100')

export type PatchComplianceMaxResults = typeof PatchComplianceMaxResultsSchema.infer

export const DescribeInstancePatchStatesRequestSchema = type({
  InstanceIds: type(InstanceIdListSchema).and(
    type('unknown').describe(
      'The ID of the managed node for which patch state information should be retrieved.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
  'MaxResults?': type(PatchComplianceMaxResultsSchema).and(
    type('unknown').describe('The maximum number of managed nodes to return (per page).'),
  ),
})

export type DescribeInstancePatchStatesRequest =
  typeof DescribeInstancePatchStatesRequestSchema.infer

export const InstancePatchStatesListSchema = type(type(InstancePatchStateSchema).array()).and(
  type('1 <= unknown[] <= 5'),
)

export type InstancePatchStatesList = typeof InstancePatchStatesListSchema.infer

export const DescribeInstancePatchStatesForPatchGroupResultSchema = type({
  'InstancePatchStates?': type(InstancePatchStatesListSchema).and(
    type('unknown').describe('The high-level patch state for the requested managed nodes. '),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
    ),
  ),
})

export type DescribeInstancePatchStatesForPatchGroupResult =
  typeof DescribeInstancePatchStatesForPatchGroupResultSchema.infer

export const InstancePatchStateFilterKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type InstancePatchStateFilterKey = typeof InstancePatchStateFilterKeySchema.infer

export const InstancePatchStateFilterValueSchema = type('string')

export type InstancePatchStateFilterValue = typeof InstancePatchStateFilterValueSchema.infer

export const InstancePatchStateFilterValuesSchema = type(
  type(InstancePatchStateFilterValueSchema).array(),
).and(type('unknown[] == 1'))

export type InstancePatchStateFilterValues = typeof InstancePatchStateFilterValuesSchema.infer

export const InstancePatchStateOperatorTypeSchema = type(
  "'Equal' | 'NotEqual' | 'LessThan' | 'GreaterThan'",
)

export type InstancePatchStateOperatorType = typeof InstancePatchStateOperatorTypeSchema.infer

export const InstancePatchStateFilterSchema = type({
  Key: type(InstancePatchStateFilterKeySchema).and(
    type('unknown').describe(
      '<p>The key for the filter. Supported values include the following:</p> <ul> <li> <p> <code>InstalledCount</code> </p> </li> <li> <p> <code>InstalledOtherCount</code> </p> </li> <li> <p> <code>InstalledPendingRebootCount</code> </p> </li> <li> <p> <code>InstalledRejectedCount</code> </p> </li> <li> <p> <code>MissingCount</code> </p> </li> <li> <p> <code>FailedCount</code> </p> </li> <li> <p> <code>UnreportedNotApplicableCount</code> </p> </li> <li> <p> <code>NotApplicableCount</code> </p> </li> </ul>',
    ),
  ),
  Values: type(InstancePatchStateFilterValuesSchema).and(
    type('unknown').describe(
      'The value for the filter. Must be an integer greater than or equal to 0.',
    ),
  ),
  Type: type(InstancePatchStateOperatorTypeSchema).and(
    type('unknown').describe('The type of comparison that should be performed for the value.'),
  ),
}).describe(
  '<p>Defines a filter used in <a>DescribeInstancePatchStatesForPatchGroup</a> to scope down the information returned by the API.</p> <p> <b>Example</b>: To filter for all managed nodes in a patch group having more than three patches with a <code>FailedCount</code> status, use the following for the filter:</p> <ul> <li> <p>Value for <code>Key</code>: <code>FailedCount</code> </p> </li> <li> <p>Value for <code>Type</code>: <code>GreaterThan</code> </p> </li> <li> <p>Value for <code>Values</code>: <code>3</code> </p> </li> </ul>',
)

export type InstancePatchStateFilter = typeof InstancePatchStateFilterSchema.infer

export const InstancePatchStateFilterListSchema = type(
  type(InstancePatchStateFilterSchema).array(),
).and(type('0 <= unknown[] <= 4'))

export type InstancePatchStateFilterList = typeof InstancePatchStateFilterListSchema.infer

export const DescribeInstancePatchStatesForPatchGroupRequestSchema = type({
  PatchGroup: type(PatchGroupSchema).and(
    type('unknown').describe(
      'The name of the patch group for which the patch state information should be retrieved.',
    ),
  ),
  'Filters?': type(InstancePatchStateFilterListSchema).and(
    type('unknown').describe(
      '<p>Each entry in the array is a structure containing:</p> <ul> <li> <p>Key (string between 1 and 200 characters)</p> </li> <li> <p>Values (array containing a single string)</p> </li> <li> <p>Type (string "Equal", "NotEqual", "LessThan", "GreaterThan")</p> </li> </ul>',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
  'MaxResults?': type(PatchComplianceMaxResultsSchema).and(
    type('unknown').describe('The maximum number of patches to return (per page).'),
  ),
})

export type DescribeInstancePatchStatesForPatchGroupRequest =
  typeof DescribeInstancePatchStatesForPatchGroupRequestSchema.infer

export const PatchComplianceDataStateSchema = type(
  "'INSTALLED' | 'INSTALLED_OTHER' | 'INSTALLED_PENDING_REBOOT' | 'INSTALLED_REJECTED' | 'MISSING' | 'NOT_APPLICABLE' | 'FAILED'",
)

export type PatchComplianceDataState = typeof PatchComplianceDataStateSchema.infer

export const PatchCVEIdsSchema = type('string')

export type PatchCVEIds = typeof PatchCVEIdsSchema.infer

export const PatchComplianceDataSchema = type({
  Title: type(PatchTitleSchema).and(type('unknown').describe('The title of the patch.')),
  KBId: type(PatchKbNumberSchema).and(
    type('unknown').describe('The operating system-specific ID of the patch.'),
  ),
  Classification: type(PatchClassificationSchema).and(
    type('unknown').describe(
      'The classification of the patch, such as <code>SecurityUpdates</code>, <code>Updates</code>, and <code>CriticalUpdates</code>.',
    ),
  ),
  Severity: type(PatchSeveritySchema).and(
    type('unknown').describe(
      'The severity of the patch such as <code>Critical</code>, <code>Important</code>, and <code>Moderate</code>.',
    ),
  ),
  State: type(PatchComplianceDataStateSchema).and(
    type('unknown').describe(
      '<p>The state of the patch on the managed node, such as INSTALLED or FAILED.</p> <p>For descriptions of each patch state, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-compliance-about.html#sysman-compliance-monitor-patch">About patch compliance</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
    ),
  ),
  InstalledTime: type(DateTimeSchema).and(
    type('unknown').describe(
      'The date/time the patch was installed on the managed node. Not all operating systems provide this level of information.',
    ),
  ),
  'CVEIds?': type(PatchCVEIdsSchema).and(
    type('unknown').describe(
      'The IDs of one or more Common Vulnerabilities and Exposure (CVE) issues that are resolved by the patch.',
    ),
  ),
}).describe(
  'Information about the state of a patch on a particular managed node as it relates to the patch baseline used to patch the node.',
)

export type PatchComplianceData = typeof PatchComplianceDataSchema.infer

export const PatchComplianceDataListSchema = type(PatchComplianceDataSchema).array()

export type PatchComplianceDataList = typeof PatchComplianceDataListSchema.infer

export const DescribeInstancePatchesResultSchema = type({
  'Patches?': type(PatchComplianceDataListSchema).and(
    type('unknown').describe(
      '<p>Each entry in the array is a structure containing:</p> <ul> <li> <p>Title (string)</p> </li> <li> <p>KBId (string)</p> </li> <li> <p>Classification (string)</p> </li> <li> <p>Severity (string)</p> </li> <li> <p>State (string, such as "INSTALLED" or "FAILED")</p> </li> <li> <p>InstalledTime (DateTime)</p> </li> <li> <p>InstalledBy (string)</p> </li> </ul>',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
    ),
  ),
})

export type DescribeInstancePatchesResult = typeof DescribeInstancePatchesResultSchema.infer

export const DescribeInstancePatchesRequestSchema = type({
  InstanceId: type(InstanceIdSchema).and(
    type('unknown').describe(
      'The ID of the managed node whose patch state information should be retrieved.',
    ),
  ),
  'Filters?': type(PatchOrchestratorFilterListSchema).and(
    type('unknown').describe(
      '<p>Each element in the array is a structure containing a key-value pair.</p> <p>Supported keys for <code>DescribeInstancePatches</code>include the following:</p> <ul> <li> <p> <b> <code>Classification</code> </b> </p> <p>Sample values: <code>Security</code> | <code>SecurityUpdates</code> </p> </li> <li> <p> <b> <code>KBId</code> </b> </p> <p>Sample values: <code>KB4480056</code> | <code>java-1.7.0-openjdk.x86_64</code> </p> </li> <li> <p> <b> <code>Severity</code> </b> </p> <p>Sample values: <code>Important</code> | <code>Medium</code> | <code>Low</code> </p> </li> <li> <p> <b> <code>State</code> </b> </p> <p>Sample values: <code>Installed</code> | <code>InstalledOther</code> | <code>InstalledPendingReboot</code> </p> </li> </ul>',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
  'MaxResults?': type(PatchComplianceMaxResultsSchema).and(
    type('unknown').describe('The maximum number of patches to return (per page).'),
  ),
})

export type DescribeInstancePatchesRequest = typeof DescribeInstancePatchesRequestSchema.infer

export const InventoryDeletionStartTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type InventoryDeletionStartTime = typeof InventoryDeletionStartTimeSchema.infer

export const InventoryDeletionStatusSchema = type("'InProgress' | 'Complete'")

export type InventoryDeletionStatus = typeof InventoryDeletionStatusSchema.infer

export const InventoryDeletionLastStatusMessageSchema = type('string')

export type InventoryDeletionLastStatusMessage =
  typeof InventoryDeletionLastStatusMessageSchema.infer

export const InventoryDeletionLastStatusUpdateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type InventoryDeletionLastStatusUpdateTime =
  typeof InventoryDeletionLastStatusUpdateTimeSchema.infer

export const InventoryDeletionStatusItemSchema = type({
  'DeletionId?': type(UUIDSchema).and(
    type('unknown').describe(
      'The deletion ID returned by the <code>DeleteInventory</code> operation.',
    ),
  ),
  'TypeName?': type(InventoryItemTypeNameSchema).and(
    type('unknown').describe('The name of the inventory data type.'),
  ),
  'DeletionStartTime?': type(InventoryDeletionStartTimeSchema).and(
    type('unknown').describe('The UTC timestamp when the delete operation started.'),
  ),
  'LastStatus?': type(InventoryDeletionStatusSchema).and(
    type('unknown').describe(
      'The status of the operation. Possible values are InProgress and Complete.',
    ),
  ),
  'LastStatusMessage?': type(InventoryDeletionLastStatusMessageSchema).and(
    type('unknown').describe('Information about the status.'),
  ),
  'DeletionSummary?': type(InventoryDeletionSummarySchema).and(
    type('unknown').describe(
      'Information about the delete operation. For more information about this summary, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-inventory-custom.html#sysman-inventory-delete">Understanding the delete inventory summary</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
    ),
  ),
  'LastStatusUpdateTime?': type(InventoryDeletionLastStatusUpdateTimeSchema).and(
    type('unknown').describe('The UTC timestamp of when the last status report.'),
  ),
}).describe('Status information returned by the <code>DeleteInventory</code> operation.')

export type InventoryDeletionStatusItem = typeof InventoryDeletionStatusItemSchema.infer

export const InventoryDeletionsListSchema = type(InventoryDeletionStatusItemSchema).array()

export type InventoryDeletionsList = typeof InventoryDeletionsListSchema.infer

export const DescribeInventoryDeletionsResultSchema = type({
  'InventoryDeletions?': type(InventoryDeletionsListSchema).and(
    type('unknown').describe('A list of status items for deleted inventory.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. Use this token to get the next set of results.',
    ),
  ),
})

export type DescribeInventoryDeletionsResult = typeof DescribeInventoryDeletionsResultSchema.infer

export const DescribeInventoryDeletionsRequestSchema = type({
  'DeletionId?': type(UUIDSchema).and(
    type('unknown').describe(
      'Specify the delete inventory ID for which you want information. This ID was returned by the <code>DeleteInventory</code> operation.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token to start the list. Use this token to get the next set of results. ',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
    ),
  ),
})

export type DescribeInventoryDeletionsRequest = typeof DescribeInventoryDeletionsRequestSchema.infer

export const InvalidDeletionIdExceptionSchema = type('unknown')

export type InvalidDeletionIdException = typeof InvalidDeletionIdExceptionSchema.infer

export const MaintenanceWindowExecutionTaskIdSchema = type('string')
  .and(/^[0-9a-fA-F]{8}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{12}$/)
  .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))

export type MaintenanceWindowExecutionTaskId = typeof MaintenanceWindowExecutionTaskIdSchema.infer

export const MaintenanceWindowExecutionTaskInvocationIdSchema = type('string')
  .and(/^[0-9a-fA-F]{8}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{12}$/)
  .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))

export type MaintenanceWindowExecutionTaskInvocationId =
  typeof MaintenanceWindowExecutionTaskInvocationIdSchema.infer

export const MaintenanceWindowExecutionTaskExecutionIdSchema = type('string')

export type MaintenanceWindowExecutionTaskExecutionId =
  typeof MaintenanceWindowExecutionTaskExecutionIdSchema.infer

export const MaintenanceWindowTaskTypeSchema = type(
  "'RUN_COMMAND' | 'AUTOMATION' | 'STEP_FUNCTIONS' | 'LAMBDA'",
)

export type MaintenanceWindowTaskType = typeof MaintenanceWindowTaskTypeSchema.infer

export const MaintenanceWindowExecutionTaskInvocationParametersSchema = type('string')

export type MaintenanceWindowExecutionTaskInvocationParameters =
  typeof MaintenanceWindowExecutionTaskInvocationParametersSchema.infer

export const MaintenanceWindowExecutionStatusSchema = type(
  "'PENDING' | 'IN_PROGRESS' | 'SUCCESS' | 'FAILED' | 'TIMED_OUT' | 'CANCELLING' | 'CANCELLED' | 'SKIPPED_OVERLAPPING'",
)

export type MaintenanceWindowExecutionStatus = typeof MaintenanceWindowExecutionStatusSchema.infer

export const MaintenanceWindowExecutionStatusDetailsSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))

export type MaintenanceWindowExecutionStatusDetails =
  typeof MaintenanceWindowExecutionStatusDetailsSchema.infer

export const MaintenanceWindowTaskTargetIdSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'),
)

export type MaintenanceWindowTaskTargetId = typeof MaintenanceWindowTaskTargetIdSchema.infer

export const MaintenanceWindowExecutionTaskInvocationIdentitySchema = type({
  'WindowExecutionId?': type(MaintenanceWindowExecutionIdSchema).and(
    type('unknown').describe('The ID of the maintenance window execution that ran the task.'),
  ),
  'TaskExecutionId?': type(MaintenanceWindowExecutionTaskIdSchema).and(
    type('unknown').describe(
      'The ID of the specific task execution in the maintenance window execution.',
    ),
  ),
  'InvocationId?': type(MaintenanceWindowExecutionTaskInvocationIdSchema).and(
    type('unknown').describe('The ID of the task invocation.'),
  ),
  'ExecutionId?': type(MaintenanceWindowExecutionTaskExecutionIdSchema).and(
    type('unknown').describe(
      'The ID of the action performed in the service that actually handled the task invocation. If the task type is <code>RUN_COMMAND</code>, this value is the command ID.',
    ),
  ),
  'TaskType?': type(MaintenanceWindowTaskTypeSchema).and(
    type('unknown').describe('The task type.'),
  ),
  'Parameters?': type(MaintenanceWindowExecutionTaskInvocationParametersSchema).and(
    type('unknown').describe(
      'The parameters that were provided for the invocation when it was run.',
    ),
  ),
  'Status?': type(MaintenanceWindowExecutionStatusSchema).and(
    type('unknown').describe('The status of the task invocation.'),
  ),
  'StatusDetails?': type(MaintenanceWindowExecutionStatusDetailsSchema).and(
    type('unknown').describe(
      'The details explaining the status of the task invocation. Not available for all status values. ',
    ),
  ),
  'StartTime?': type(DateTimeSchema).and(
    type('unknown').describe('The time the invocation started.'),
  ),
  'EndTime?': type(DateTimeSchema).and(
    type('unknown').describe('The time the invocation finished.'),
  ),
  'OwnerInformation?': type(OwnerInformationSchema).and(
    type('unknown').describe(
      'User-provided value that was specified when the target was registered with the maintenance window. This was also included in any Amazon CloudWatch Events events raised during the task invocation.',
    ),
  ),
  'WindowTargetId?': type(MaintenanceWindowTaskTargetIdSchema).and(
    type('unknown').describe(
      'The ID of the target definition in this maintenance window the invocation was performed for.',
    ),
  ),
}).describe(
  'Describes the information about a task invocation for a particular target as part of a task execution performed as part of a maintenance window execution.',
)

export type MaintenanceWindowExecutionTaskInvocationIdentity =
  typeof MaintenanceWindowExecutionTaskInvocationIdentitySchema.infer

export const MaintenanceWindowExecutionTaskInvocationIdentityListSchema = type(
  MaintenanceWindowExecutionTaskInvocationIdentitySchema,
).array()

export type MaintenanceWindowExecutionTaskInvocationIdentityList =
  typeof MaintenanceWindowExecutionTaskInvocationIdentityListSchema.infer

export const DescribeMaintenanceWindowExecutionTaskInvocationsResultSchema = type({
  'WindowExecutionTaskInvocationIdentities?': type(
    MaintenanceWindowExecutionTaskInvocationIdentityListSchema,
  ).and(type('unknown').describe('Information about the task invocation results per invocation.')),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
    ),
  ),
})

export type DescribeMaintenanceWindowExecutionTaskInvocationsResult =
  typeof DescribeMaintenanceWindowExecutionTaskInvocationsResultSchema.infer

export const MaintenanceWindowFilterKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type MaintenanceWindowFilterKey = typeof MaintenanceWindowFilterKeySchema.infer

export const MaintenanceWindowFilterValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type MaintenanceWindowFilterValue = typeof MaintenanceWindowFilterValueSchema.infer

export const MaintenanceWindowFilterValuesSchema = type(MaintenanceWindowFilterValueSchema).array()

export type MaintenanceWindowFilterValues = typeof MaintenanceWindowFilterValuesSchema.infer

export const MaintenanceWindowFilterSchema = type({
  'Key?': type(MaintenanceWindowFilterKeySchema).and(
    type('unknown').describe('The name of the filter.'),
  ),
  'Values?': type(MaintenanceWindowFilterValuesSchema).and(
    type('unknown').describe('The filter values.'),
  ),
}).describe(
  '<p>Filter used in the request. Supported filter keys depend on the API operation that includes the filter. API operations that use <code>MaintenanceWindowFilter&gt;</code> include the following:</p> <ul> <li> <p> <a>DescribeMaintenanceWindowExecutions</a> </p> </li> <li> <p> <a>DescribeMaintenanceWindowExecutionTaskInvocations</a> </p> </li> <li> <p> <a>DescribeMaintenanceWindowExecutionTasks</a> </p> </li> <li> <p> <a>DescribeMaintenanceWindows</a> </p> </li> <li> <p> <a>DescribeMaintenanceWindowTargets</a> </p> </li> <li> <p> <a>DescribeMaintenanceWindowTasks</a> </p> </li> </ul>',
)

export type MaintenanceWindowFilter = typeof MaintenanceWindowFilterSchema.infer

export const MaintenanceWindowFilterListSchema = type(
  type(MaintenanceWindowFilterSchema).array(),
).and(type('0 <= unknown[] <= 5'))

export type MaintenanceWindowFilterList = typeof MaintenanceWindowFilterListSchema.infer

export const MaintenanceWindowMaxResultsSchema = type(
  'number.integer >= 10 & number.integer <= 100',
)

export type MaintenanceWindowMaxResults = typeof MaintenanceWindowMaxResultsSchema.infer

export const DescribeMaintenanceWindowExecutionTaskInvocationsRequestSchema = type({
  WindowExecutionId: type(MaintenanceWindowExecutionIdSchema).and(
    type('unknown').describe('The ID of the maintenance window execution the task is part of.'),
  ),
  TaskId: type(MaintenanceWindowExecutionTaskIdSchema).and(
    type('unknown').describe(
      'The ID of the specific task in the maintenance window task that should be retrieved.',
    ),
  ),
  'Filters?': type(MaintenanceWindowFilterListSchema).and(
    type('unknown').describe(
      'Optional filters used to scope down the returned task invocations. The supported filter key is <code>STATUS</code> with the corresponding values <code>PENDING</code>, <code>IN_PROGRESS</code>, <code>SUCCESS</code>, <code>FAILED</code>, <code>TIMED_OUT</code>, <code>CANCELLING</code>, and <code>CANCELLED</code>.',
    ),
  ),
  'MaxResults?': type(MaintenanceWindowMaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
})

export type DescribeMaintenanceWindowExecutionTaskInvocationsRequest =
  typeof DescribeMaintenanceWindowExecutionTaskInvocationsRequestSchema.infer

export const MaintenanceWindowTaskArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))

export type MaintenanceWindowTaskArn = typeof MaintenanceWindowTaskArnSchema.infer

export const MaintenanceWindowExecutionTaskIdentitySchema = type({
  'WindowExecutionId?': type(MaintenanceWindowExecutionIdSchema).and(
    type('unknown').describe('The ID of the maintenance window execution that ran the task.'),
  ),
  'TaskExecutionId?': type(MaintenanceWindowExecutionTaskIdSchema).and(
    type('unknown').describe(
      'The ID of the specific task execution in the maintenance window execution.',
    ),
  ),
  'Status?': type(MaintenanceWindowExecutionStatusSchema).and(
    type('unknown').describe('The status of the task execution.'),
  ),
  'StatusDetails?': type(MaintenanceWindowExecutionStatusDetailsSchema).and(
    type('unknown').describe(
      'The details explaining the status of the task execution. Not available for all status values.',
    ),
  ),
  'StartTime?': type(DateTimeSchema).and(
    type('unknown').describe('The time the task execution started.'),
  ),
  'EndTime?': type(DateTimeSchema).and(
    type('unknown').describe('The time the task execution finished.'),
  ),
  'TaskArn?': type(MaintenanceWindowTaskArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the task that ran.'),
  ),
  'TaskType?': type(MaintenanceWindowTaskTypeSchema).and(
    type('unknown').describe('The type of task that ran.'),
  ),
  'AlarmConfiguration?': type(AlarmConfigurationSchema).and(
    type('unknown').describe(
      'The details for the CloudWatch alarm applied to your maintenance window task.',
    ),
  ),
  'TriggeredAlarms?': type(AlarmStateInformationListSchema).and(
    type('unknown').describe(
      'The CloudWatch alarm that was invoked by the maintenance window task.',
    ),
  ),
}).describe(
  'Information about a task execution performed as part of a maintenance window execution.',
)

export type MaintenanceWindowExecutionTaskIdentity =
  typeof MaintenanceWindowExecutionTaskIdentitySchema.infer

export const MaintenanceWindowExecutionTaskIdentityListSchema = type(
  MaintenanceWindowExecutionTaskIdentitySchema,
).array()

export type MaintenanceWindowExecutionTaskIdentityList =
  typeof MaintenanceWindowExecutionTaskIdentityListSchema.infer

export const DescribeMaintenanceWindowExecutionTasksResultSchema = type({
  'WindowExecutionTaskIdentities?': type(MaintenanceWindowExecutionTaskIdentityListSchema).and(
    type('unknown').describe('Information about the task executions.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
    ),
  ),
})

export type DescribeMaintenanceWindowExecutionTasksResult =
  typeof DescribeMaintenanceWindowExecutionTasksResultSchema.infer

export const DescribeMaintenanceWindowExecutionTasksRequestSchema = type({
  WindowExecutionId: type(MaintenanceWindowExecutionIdSchema).and(
    type('unknown').describe(
      'The ID of the maintenance window execution whose task executions should be retrieved.',
    ),
  ),
  'Filters?': type(MaintenanceWindowFilterListSchema).and(
    type('unknown').describe(
      'Optional filters used to scope down the returned tasks. The supported filter key is <code>STATUS</code> with the corresponding values <code>PENDING</code>, <code>IN_PROGRESS</code>, <code>SUCCESS</code>, <code>FAILED</code>, <code>TIMED_OUT</code>, <code>CANCELLING</code>, and <code>CANCELLED</code>.',
    ),
  ),
  'MaxResults?': type(MaintenanceWindowMaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
})

export type DescribeMaintenanceWindowExecutionTasksRequest =
  typeof DescribeMaintenanceWindowExecutionTasksRequestSchema.infer

export const MaintenanceWindowExecutionSchema = type({
  'WindowId?': type(MaintenanceWindowIdSchema).and(
    type('unknown').describe('The ID of the maintenance window.'),
  ),
  'WindowExecutionId?': type(MaintenanceWindowExecutionIdSchema).and(
    type('unknown').describe('The ID of the maintenance window execution.'),
  ),
  'Status?': type(MaintenanceWindowExecutionStatusSchema).and(
    type('unknown').describe('The status of the execution.'),
  ),
  'StatusDetails?': type(MaintenanceWindowExecutionStatusDetailsSchema).and(
    type('unknown').describe(
      'The details explaining the status. Not available for all status values.',
    ),
  ),
  'StartTime?': type(DateTimeSchema).and(
    type('unknown').describe('The time the execution started.'),
  ),
  'EndTime?': type(DateTimeSchema).and(
    type('unknown').describe('The time the execution finished.'),
  ),
}).describe('Describes the information about an execution of a maintenance window. ')

export type MaintenanceWindowExecution = typeof MaintenanceWindowExecutionSchema.infer

export const MaintenanceWindowExecutionListSchema = type(MaintenanceWindowExecutionSchema).array()

export type MaintenanceWindowExecutionList = typeof MaintenanceWindowExecutionListSchema.infer

export const DescribeMaintenanceWindowExecutionsResultSchema = type({
  'WindowExecutions?': type(MaintenanceWindowExecutionListSchema).and(
    type('unknown').describe('Information about the maintenance window executions.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
    ),
  ),
})

export type DescribeMaintenanceWindowExecutionsResult =
  typeof DescribeMaintenanceWindowExecutionsResultSchema.infer

export const DescribeMaintenanceWindowExecutionsRequestSchema = type({
  WindowId: type(MaintenanceWindowIdSchema).and(
    type('unknown').describe(
      'The ID of the maintenance window whose executions should be retrieved.',
    ),
  ),
  'Filters?': type(MaintenanceWindowFilterListSchema).and(
    type('unknown').describe(
      '<p>Each entry in the array is a structure containing:</p> <ul> <li> <p>Key. A string between 1 and 128 characters. Supported keys include <code>ExecutedBefore</code> and <code>ExecutedAfter</code>.</p> </li> <li> <p>Values. An array of strings, each between 1 and 256 characters. Supported values are date/time strings in a valid ISO 8601 date/time format, such as <code>2021-11-04T05:00:00Z</code>.</p> </li> </ul>',
    ),
  ),
  'MaxResults?': type(MaintenanceWindowMaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
})

export type DescribeMaintenanceWindowExecutionsRequest =
  typeof DescribeMaintenanceWindowExecutionsRequestSchema.infer

export const ScheduledWindowExecutionSchema = type({
  'WindowId?': type(MaintenanceWindowIdSchema).and(
    type('unknown').describe('The ID of the maintenance window to be run.'),
  ),
  'Name?': type(MaintenanceWindowNameSchema).and(
    type('unknown').describe('The name of the maintenance window to be run.'),
  ),
  'ExecutionTime?': type(MaintenanceWindowStringDateTimeSchema).and(
    type('unknown').describe(
      'The time, in ISO-8601 Extended format, that the maintenance window is scheduled to be run.',
    ),
  ),
}).describe('Information about a scheduled execution for a maintenance window.')

export type ScheduledWindowExecution = typeof ScheduledWindowExecutionSchema.infer

export const ScheduledWindowExecutionListSchema = type(ScheduledWindowExecutionSchema).array()

export type ScheduledWindowExecutionList = typeof ScheduledWindowExecutionListSchema.infer

export const DescribeMaintenanceWindowScheduleResultSchema = type({
  'ScheduledWindowExecutions?': type(ScheduledWindowExecutionListSchema).and(
    type('unknown').describe(
      'Information about maintenance window executions scheduled for the specified time range.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You use this token in the next call.)',
    ),
  ),
})

export type DescribeMaintenanceWindowScheduleResult =
  typeof DescribeMaintenanceWindowScheduleResultSchema.infer

export const MaintenanceWindowResourceTypeSchema = type("'INSTANCE' | 'RESOURCE_GROUP'")

export type MaintenanceWindowResourceType = typeof MaintenanceWindowResourceTypeSchema.infer

export const MaintenanceWindowSearchMaxResultsSchema = type('number.integer >= 1')

export type MaintenanceWindowSearchMaxResults = typeof MaintenanceWindowSearchMaxResultsSchema.infer

export const DescribeMaintenanceWindowScheduleRequestSchema = type({
  'WindowId?': type(MaintenanceWindowIdSchema).and(
    type('unknown').describe('The ID of the maintenance window to retrieve information about.'),
  ),
  'Targets?': type(TargetsSchema).and(
    type('unknown').describe(
      'The managed node ID or key-value pair to retrieve information about.',
    ),
  ),
  'ResourceType?': type(MaintenanceWindowResourceTypeSchema).and(
    type('unknown').describe(
      'The type of resource you want to retrieve information about. For example, <code>INSTANCE</code>.',
    ),
  ),
  'Filters?': type(PatchOrchestratorFilterListSchema).and(
    type('unknown').describe(
      'Filters used to limit the range of results. For example, you can limit maintenance window executions to only those scheduled before or after a certain date and time.',
    ),
  ),
  'MaxResults?': type(MaintenanceWindowSearchMaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
})

export type DescribeMaintenanceWindowScheduleRequest =
  typeof DescribeMaintenanceWindowScheduleRequestSchema.infer

export const MaintenanceWindowTargetSchema = type({
  'WindowId?': type(MaintenanceWindowIdSchema).and(
    type('unknown').describe('The ID of the maintenance window to register the target with.'),
  ),
  'WindowTargetId?': type(MaintenanceWindowTargetIdSchema).and(
    type('unknown').describe('The ID of the target.'),
  ),
  'ResourceType?': type(MaintenanceWindowResourceTypeSchema).and(
    type('unknown').describe(
      'The type of target that is being registered with the maintenance window.',
    ),
  ),
  'Targets?': type(TargetsSchema).and(
    type('unknown').describe(
      '<p>The targets, either managed nodes or tags.</p> <p>Specify managed nodes using the following format:</p> <p> <code>Key=instanceids,Values=&lt;instanceid1&gt;,&lt;instanceid2&gt;</code> </p> <p>Tags are specified using the following format:</p> <p> <code>Key=&lt;tag name&gt;,Values=&lt;tag value&gt;</code>.</p>',
    ),
  ),
  'OwnerInformation?': type(OwnerInformationSchema).and(
    type('unknown').describe(
      'A user-provided value that will be included in any Amazon CloudWatch Events events that are raised while running tasks for these targets in this maintenance window.',
    ),
  ),
  'Name?': type(MaintenanceWindowNameSchema).and(
    type('unknown').describe('The name for the maintenance window target.'),
  ),
  'Description?': type(MaintenanceWindowDescriptionSchema).and(
    type('unknown').describe('A description for the target.'),
  ),
}).describe('The target registered with the maintenance window.')

export type MaintenanceWindowTarget = typeof MaintenanceWindowTargetSchema.infer

export const MaintenanceWindowTargetListSchema = type(MaintenanceWindowTargetSchema).array()

export type MaintenanceWindowTargetList = typeof MaintenanceWindowTargetListSchema.infer

export const DescribeMaintenanceWindowTargetsResultSchema = type({
  'Targets?': type(MaintenanceWindowTargetListSchema).and(
    type('unknown').describe('Information about the targets in the maintenance window.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
    ),
  ),
})

export type DescribeMaintenanceWindowTargetsResult =
  typeof DescribeMaintenanceWindowTargetsResultSchema.infer

export const DescribeMaintenanceWindowTargetsRequestSchema = type({
  WindowId: type(MaintenanceWindowIdSchema).and(
    type('unknown').describe('The ID of the maintenance window whose targets should be retrieved.'),
  ),
  'Filters?': type(MaintenanceWindowFilterListSchema).and(
    type('unknown').describe(
      'Optional filters that can be used to narrow down the scope of the returned window targets. The supported filter keys are <code>Type</code>, <code>WindowTargetId</code>, and <code>OwnerInformation</code>.',
    ),
  ),
  'MaxResults?': type(MaintenanceWindowMaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
})

export type DescribeMaintenanceWindowTargetsRequest =
  typeof DescribeMaintenanceWindowTargetsRequestSchema.infer

export const MaintenanceWindowTaskParameterValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type MaintenanceWindowTaskParameterValue =
  typeof MaintenanceWindowTaskParameterValueSchema.infer

export const MaintenanceWindowTaskParameterValueListSchema = type(
  MaintenanceWindowTaskParameterValueSchema,
).array()

export type MaintenanceWindowTaskParameterValueList =
  typeof MaintenanceWindowTaskParameterValueListSchema.infer

export const MaintenanceWindowTaskParameterValueExpressionSchema = type({
  'Values?': type(MaintenanceWindowTaskParameterValueListSchema).and(
    type('unknown').describe(
      'This field contains an array of 0 or more strings, each 1 to 255 characters in length.',
    ),
  ),
}).describe('Defines the values for a task parameter.')

export type MaintenanceWindowTaskParameterValueExpression =
  typeof MaintenanceWindowTaskParameterValueExpressionSchema.infer

export const MaintenanceWindowTaskParametersSchema = type({
  '[string]': MaintenanceWindowTaskParameterValueExpressionSchema,
})

export type MaintenanceWindowTaskParameters = typeof MaintenanceWindowTaskParametersSchema.infer

export const MaintenanceWindowTaskPrioritySchema = type('number.integer >= 0')

export type MaintenanceWindowTaskPriority = typeof MaintenanceWindowTaskPrioritySchema.infer

export const LoggingInfoSchema = type({
  S3BucketName: type(S3BucketNameSchema).and(
    type('unknown').describe('The name of an S3 bucket where execution logs are stored.'),
  ),
  'S3KeyPrefix?': type(S3KeyPrefixSchema).and(
    type('unknown').describe('(Optional) The S3 bucket subfolder. '),
  ),
  S3Region: type(S3RegionSchema).and(
    type('unknown').describe('The Amazon Web Services Region where the S3 bucket is located.'),
  ),
}).describe(
  '<p>Information about an Amazon Simple Storage Service (Amazon S3) bucket to write managed node-level logs to.</p> <note> <p> <code>LoggingInfo</code> has been deprecated. To specify an Amazon Simple Storage Service (Amazon S3) bucket to contain logs, instead use the <code>OutputS3BucketName</code> and <code>OutputS3KeyPrefix</code> options in the <code>TaskInvocationParameters</code> structure. For information about how Amazon Web Services Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> </note>',
)

export type LoggingInfo = typeof LoggingInfoSchema.infer

export const ServiceRoleSchema = type('string')

export type ServiceRole = typeof ServiceRoleSchema.infer

export const MaintenanceWindowTaskCutoffBehaviorSchema = type("'CONTINUE_TASK' | 'CANCEL_TASK'")

export type MaintenanceWindowTaskCutoffBehavior =
  typeof MaintenanceWindowTaskCutoffBehaviorSchema.infer

export const MaintenanceWindowTaskSchema = type({
  'WindowId?': type(MaintenanceWindowIdSchema).and(
    type('unknown').describe('The ID of the maintenance window where the task is registered.'),
  ),
  'WindowTaskId?': type(MaintenanceWindowTaskIdSchema).and(
    type('unknown').describe('The task ID.'),
  ),
  'TaskArn?': type(MaintenanceWindowTaskArnSchema).and(
    type('unknown').describe(
      "The resource that the task uses during execution. For <code>RUN_COMMAND</code> and <code>AUTOMATION</code> task types, <code>TaskArn</code> is the Amazon Web Services Systems Manager (SSM document) name or ARN. For <code>LAMBDA</code> tasks, it's the function name or ARN. For <code>STEP_FUNCTIONS</code> tasks, it's the state machine ARN.",
    ),
  ),
  'Type?': type(MaintenanceWindowTaskTypeSchema).and(type('unknown').describe('The type of task.')),
  'Targets?': type(TargetsSchema).and(
    type('unknown').describe(
      'The targets (either managed nodes or tags). Managed nodes are specified using <code>Key=instanceids,Values=&lt;instanceid1&gt;,&lt;instanceid2&gt;</code>. Tags are specified using <code>Key=&lt;tag name&gt;,Values=&lt;tag value&gt;</code>.',
    ),
  ),
  'TaskParameters?': type(MaintenanceWindowTaskParametersSchema).and(
    type('unknown').describe(
      '<p>The parameters that should be passed to the task when it is run.</p> <note> <p> <code>TaskParameters</code> has been deprecated. To specify parameters to pass to a task when it runs, instead use the <code>Parameters</code> option in the <code>TaskInvocationParameters</code> structure. For information about how Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> </note>',
    ),
  ),
  'Priority?': type(MaintenanceWindowTaskPrioritySchema).and(
    type('unknown').describe(
      'The priority of the task in the maintenance window. The lower the number, the higher the priority. Tasks that have the same priority are scheduled in parallel.',
    ),
  ),
  'LoggingInfo?': type(LoggingInfoSchema).and(
    type('unknown').describe(
      '<p>Information about an S3 bucket to write task-level logs to.</p> <note> <p> <code>LoggingInfo</code> has been deprecated. To specify an Amazon Simple Storage Service (Amazon S3) bucket to contain logs, instead use the <code>OutputS3BucketName</code> and <code>OutputS3KeyPrefix</code> options in the <code>TaskInvocationParameters</code> structure. For information about how Amazon Web Services Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> </note>',
    ),
  ),
  'ServiceRoleArn?': type(ServiceRoleSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) service role to use to publish Amazon Simple Notification Service (Amazon SNS) notifications for maintenance window Run Command tasks.',
    ),
  ),
  'MaxConcurrency?': type(MaxConcurrencySchema).and(
    type('unknown').describe(
      '<p>The maximum number of targets this task can be run for, in parallel.</p> <note> <p>Although this element is listed as "Required: No", a value can be omitted only when you are registering or updating a <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/maintenance-windows-targetless-tasks.html">targetless task</a> You must provide a value in all other cases.</p> <p>For maintenance window tasks without a target specified, you can\'t supply a value for this option. Instead, the system inserts a placeholder value of <code>1</code>. This value doesn\'t affect the running of your task.</p> </note>',
    ),
  ),
  'MaxErrors?': type(MaxErrorsSchema).and(
    type('unknown').describe(
      '<p>The maximum number of errors allowed before this task stops being scheduled.</p> <note> <p>Although this element is listed as "Required: No", a value can be omitted only when you are registering or updating a <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/maintenance-windows-targetless-tasks.html">targetless task</a> You must provide a value in all other cases.</p> <p>For maintenance window tasks without a target specified, you can\'t supply a value for this option. Instead, the system inserts a placeholder value of <code>1</code>. This value doesn\'t affect the running of your task.</p> </note>',
    ),
  ),
  'Name?': type(MaintenanceWindowNameSchema).and(type('unknown').describe('The task name.')),
  'Description?': type(MaintenanceWindowDescriptionSchema).and(
    type('unknown').describe('A description of the task.'),
  ),
  'CutoffBehavior?': type(MaintenanceWindowTaskCutoffBehaviorSchema).and(
    type('unknown').describe(
      'The specification for whether tasks should continue to run after the cutoff time specified in the maintenance windows is reached. ',
    ),
  ),
  'AlarmConfiguration?': type(AlarmConfigurationSchema).and(
    type('unknown').describe(
      'The details for the CloudWatch alarm applied to your maintenance window task.',
    ),
  ),
}).describe('Information about a task defined for a maintenance window.')

export type MaintenanceWindowTask = typeof MaintenanceWindowTaskSchema.infer

export const MaintenanceWindowTaskListSchema = type(MaintenanceWindowTaskSchema).array()

export type MaintenanceWindowTaskList = typeof MaintenanceWindowTaskListSchema.infer

export const DescribeMaintenanceWindowTasksResultSchema = type({
  'Tasks?': type(MaintenanceWindowTaskListSchema).and(
    type('unknown').describe('Information about the tasks in the maintenance window.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
    ),
  ),
})

export type DescribeMaintenanceWindowTasksResult =
  typeof DescribeMaintenanceWindowTasksResultSchema.infer

export const DescribeMaintenanceWindowTasksRequestSchema = type({
  WindowId: type(MaintenanceWindowIdSchema).and(
    type('unknown').describe('The ID of the maintenance window whose tasks should be retrieved.'),
  ),
  'Filters?': type(MaintenanceWindowFilterListSchema).and(
    type('unknown').describe(
      'Optional filters used to narrow down the scope of the returned tasks. The supported filter keys are <code>WindowTaskId</code>, <code>TaskArn</code>, <code>Priority</code>, and <code>TaskType</code>.',
    ),
  ),
  'MaxResults?': type(MaintenanceWindowMaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
})

export type DescribeMaintenanceWindowTasksRequest =
  typeof DescribeMaintenanceWindowTasksRequestSchema.infer

export const MaintenanceWindowEnabledSchema = type('boolean')

export type MaintenanceWindowEnabled = typeof MaintenanceWindowEnabledSchema.infer

export const MaintenanceWindowIdentitySchema = type({
  'WindowId?': type(MaintenanceWindowIdSchema).and(
    type('unknown').describe('The ID of the maintenance window.'),
  ),
  'Name?': type(MaintenanceWindowNameSchema).and(
    type('unknown').describe('The name of the maintenance window.'),
  ),
  'Description?': type(MaintenanceWindowDescriptionSchema).and(
    type('unknown').describe('A description of the maintenance window.'),
  ),
  'Enabled?': type(MaintenanceWindowEnabledSchema).and(
    type('unknown').describe('Indicates whether the maintenance window is enabled.'),
  ),
  'Duration?': type(MaintenanceWindowDurationHoursSchema).and(
    type('unknown').describe('The duration of the maintenance window in hours.'),
  ),
  'Cutoff?': type(MaintenanceWindowCutoffSchema).and(
    type('unknown').describe(
      'The number of hours before the end of the maintenance window that Amazon Web Services Systems Manager stops scheduling new tasks for execution.',
    ),
  ),
  'Schedule?': type(MaintenanceWindowScheduleSchema).and(
    type('unknown').describe(
      'The schedule of the maintenance window in the form of a cron or rate expression.',
    ),
  ),
  'ScheduleTimezone?': type(MaintenanceWindowTimezoneSchema).and(
    type('unknown').describe(
      'The time zone that the scheduled maintenance window executions are based on, in Internet Assigned Numbers Authority (IANA) format.',
    ),
  ),
  'ScheduleOffset?': type(MaintenanceWindowOffsetSchema).and(
    type('unknown').describe(
      'The number of days to wait to run a maintenance window after the scheduled cron expression date and time.',
    ),
  ),
  'EndDate?': type(MaintenanceWindowStringDateTimeSchema).and(
    type('unknown').describe(
      'The date and time, in ISO-8601 Extended format, for when the maintenance window is scheduled to become inactive.',
    ),
  ),
  'StartDate?': type(MaintenanceWindowStringDateTimeSchema).and(
    type('unknown').describe(
      'The date and time, in ISO-8601 Extended format, for when the maintenance window is scheduled to become active.',
    ),
  ),
  'NextExecutionTime?': type(MaintenanceWindowStringDateTimeSchema).and(
    type('unknown').describe(
      'The next time the maintenance window will actually run, taking into account any specified times for the maintenance window to become active or inactive.',
    ),
  ),
}).describe('Information about the maintenance window.')

export type MaintenanceWindowIdentity = typeof MaintenanceWindowIdentitySchema.infer

export const MaintenanceWindowIdentityListSchema = type(MaintenanceWindowIdentitySchema).array()

export type MaintenanceWindowIdentityList = typeof MaintenanceWindowIdentityListSchema.infer

export const DescribeMaintenanceWindowsResultSchema = type({
  'WindowIdentities?': type(MaintenanceWindowIdentityListSchema).and(
    type('unknown').describe('Information about the maintenance windows.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
    ),
  ),
})

export type DescribeMaintenanceWindowsResult = typeof DescribeMaintenanceWindowsResultSchema.infer

export const DescribeMaintenanceWindowsRequestSchema = type({
  'Filters?': type(MaintenanceWindowFilterListSchema).and(
    type('unknown').describe(
      'Optional filters used to narrow down the scope of the returned maintenance windows. Supported filter keys are <code>Name</code> and <code>Enabled</code>. For example, <code>Name=MyMaintenanceWindow</code> and <code>Enabled=True</code>.',
    ),
  ),
  'MaxResults?': type(MaintenanceWindowMaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
})

export type DescribeMaintenanceWindowsRequest = typeof DescribeMaintenanceWindowsRequestSchema.infer

export const MaintenanceWindowIdentityForTargetSchema = type({
  'WindowId?': type(MaintenanceWindowIdSchema).and(
    type('unknown').describe('The ID of the maintenance window.'),
  ),
  'Name?': type(MaintenanceWindowNameSchema).and(
    type('unknown').describe('The name of the maintenance window.'),
  ),
}).describe('The maintenance window to which the specified target belongs.')

export type MaintenanceWindowIdentityForTarget =
  typeof MaintenanceWindowIdentityForTargetSchema.infer

export const MaintenanceWindowsForTargetListSchema = type(
  MaintenanceWindowIdentityForTargetSchema,
).array()

export type MaintenanceWindowsForTargetList = typeof MaintenanceWindowsForTargetListSchema.infer

export const DescribeMaintenanceWindowsForTargetResultSchema = type({
  'WindowIdentities?': type(MaintenanceWindowsForTargetListSchema).and(
    type('unknown').describe(
      'Information about the maintenance window targets and tasks a managed node is associated with.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You use this token in the next call.)',
    ),
  ),
})

export type DescribeMaintenanceWindowsForTargetResult =
  typeof DescribeMaintenanceWindowsForTargetResultSchema.infer

export const DescribeMaintenanceWindowsForTargetRequestSchema = type({
  Targets: type(TargetsSchema).and(
    type('unknown').describe(
      'The managed node ID or key-value pair to retrieve information about.',
    ),
  ),
  ResourceType: type(MaintenanceWindowResourceTypeSchema).and(
    type('unknown').describe(
      'The type of resource you want to retrieve information about. For example, <code>INSTANCE</code>.',
    ),
  ),
  'MaxResults?': type(MaintenanceWindowSearchMaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
})

export type DescribeMaintenanceWindowsForTargetRequest =
  typeof DescribeMaintenanceWindowsForTargetRequestSchema.infer

export const OpsItemStatusSchema = type.enumerated(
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
)

export type OpsItemStatus = typeof OpsItemStatusSchema.infer

export const OpsItemSummarySchema = type({
  'CreatedBy?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM entity that created the OpsItem.',
    ),
  ),
  'CreatedTime?': type(DateTimeSchema).and(
    type('unknown').describe('The date and time the OpsItem was created.'),
  ),
  'LastModifiedBy?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM entity that created the OpsItem.',
    ),
  ),
  'LastModifiedTime?': type(DateTimeSchema).and(
    type('unknown').describe('The date and time the OpsItem was last updated.'),
  ),
  'Priority?': type(OpsItemPrioritySchema).and(
    type('unknown').describe(
      'The importance of this OpsItem in relation to other OpsItems in the system.',
    ),
  ),
  'Source?': type(OpsItemSourceSchema).and(
    type('unknown').describe('The impacted Amazon Web Services resource.'),
  ),
  'Status?': type(OpsItemStatusSchema).and(
    type('unknown').describe(
      'The OpsItem status. Status can be <code>Open</code>, <code>In Progress</code>, or <code>Resolved</code>.',
    ),
  ),
  'OpsItemId?': type(OpsItemIdSchema).and(type('unknown').describe('The ID of the OpsItem.')),
  'Title?': type(OpsItemTitleSchema).and(
    type('unknown').describe(
      'A short heading that describes the nature of the OpsItem and the impacted resource.',
    ),
  ),
  'OperationalData?': type(OpsItemOperationalDataSchema).and(
    type('unknown').describe(
      'Operational data is custom data that provides useful reference details about the OpsItem. ',
    ),
  ),
  'Category?': type(OpsItemCategorySchema).and(
    type('unknown').describe('A list of OpsItems by category.'),
  ),
  'Severity?': type(OpsItemSeveritySchema).and(
    type('unknown').describe('A list of OpsItems by severity.'),
  ),
  'OpsItemType?': type(OpsItemTypeSchema).and(
    type('unknown').describe(
      '<p>The type of OpsItem. Systems Manager supports the following types of OpsItems:</p> <ul> <li> <p> <code>/aws/issue</code> </p> <p>This type of OpsItem is used for default OpsItems created by OpsCenter. </p> </li> <li> <p> <code>/aws/changerequest</code> </p> <p>This type of OpsItem is used by Change Manager for reviewing and approving or rejecting change requests. </p> </li> <li> <p> <code>/aws/insights</code> </p> <p>This type of OpsItem is used by OpsCenter for aggregating and reporting on duplicate OpsItems. </p> </li> </ul>',
    ),
  ),
  'ActualStartTime?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The time a runbook workflow started. Currently reported only for the OpsItem type <code>/aws/changerequest</code>.',
    ),
  ),
  'ActualEndTime?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The time a runbook workflow ended. Currently reported only for the OpsItem type <code>/aws/changerequest</code>.',
    ),
  ),
  'PlannedStartTime?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The time specified in a change request for a runbook workflow to start. Currently supported only for the OpsItem type <code>/aws/changerequest</code>.',
    ),
  ),
  'PlannedEndTime?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The time specified in a change request for a runbook workflow to end. Currently supported only for the OpsItem type <code>/aws/changerequest</code>.',
    ),
  ),
}).describe('A count of OpsItems.')

export type OpsItemSummary = typeof OpsItemSummarySchema.infer

export const OpsItemSummariesSchema = type(OpsItemSummarySchema).array()

export type OpsItemSummaries = typeof OpsItemSummariesSchema.infer

export const DescribeOpsItemsResponseSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. Use this token to get the next set of results.',
    ),
  ),
  'OpsItemSummaries?': type(OpsItemSummariesSchema).and(
    type('unknown').describe('A list of OpsItems.'),
  ),
})

export type DescribeOpsItemsResponse = typeof DescribeOpsItemsResponseSchema.infer

export const OpsItemFilterKeySchema = type.enumerated(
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
)

export type OpsItemFilterKey = typeof OpsItemFilterKeySchema.infer

export const OpsItemFilterValueSchema = type('string')

export type OpsItemFilterValue = typeof OpsItemFilterValueSchema.infer

export const OpsItemFilterValuesSchema = type(OpsItemFilterValueSchema).array()

export type OpsItemFilterValues = typeof OpsItemFilterValuesSchema.infer

export const OpsItemFilterOperatorSchema = type("'Equal' | 'Contains' | 'GreaterThan' | 'LessThan'")

export type OpsItemFilterOperator = typeof OpsItemFilterOperatorSchema.infer

export const OpsItemFilterSchema = type({
  Key: type(OpsItemFilterKeySchema).and(type('unknown').describe('The name of the filter.')),
  Values: type(OpsItemFilterValuesSchema).and(type('unknown').describe('The filter value.')),
  Operator: type(OpsItemFilterOperatorSchema).and(
    type('unknown').describe('The operator used by the filter call.'),
  ),
}).describe('Describes an OpsItem filter.')

export type OpsItemFilter = typeof OpsItemFilterSchema.infer

export const OpsItemFiltersSchema = type(OpsItemFilterSchema).array()

export type OpsItemFilters = typeof OpsItemFiltersSchema.infer

export const OpsItemMaxResultsSchema = type('number.integer >= 1 & number.integer <= 50')

export type OpsItemMaxResults = typeof OpsItemMaxResultsSchema.infer

export const DescribeOpsItemsRequestSchema = type({
  'OpsItemFilters?': type(OpsItemFiltersSchema).and(
    type('unknown').describe(
      '<p>One or more filters to limit the response.</p> <ul> <li> <p>Key: CreatedTime</p> <p>Operations: GreaterThan, LessThan</p> </li> <li> <p>Key: LastModifiedBy</p> <p>Operations: Contains, Equals</p> </li> <li> <p>Key: LastModifiedTime</p> <p>Operations: GreaterThan, LessThan</p> </li> <li> <p>Key: Priority</p> <p>Operations: Equals</p> </li> <li> <p>Key: Source</p> <p>Operations: Contains, Equals</p> </li> <li> <p>Key: Status</p> <p>Operations: Equals</p> </li> <li> <p>Key: Title*</p> <p>Operations: Equals,Contains</p> </li> <li> <p>Key: OperationalData**</p> <p>Operations: Equals</p> </li> <li> <p>Key: OperationalDataKey</p> <p>Operations: Equals</p> </li> <li> <p>Key: OperationalDataValue</p> <p>Operations: Equals, Contains</p> </li> <li> <p>Key: OpsItemId</p> <p>Operations: Equals</p> </li> <li> <p>Key: ResourceId</p> <p>Operations: Contains</p> </li> <li> <p>Key: AutomationId</p> <p>Operations: Equals</p> </li> <li> <p>Key: AccountId</p> <p>Operations: Equals</p> </li> </ul> <p>*The Equals operator for Title matches the first 100 characters. If you specify more than 100 characters, they system returns an error that the filter value exceeds the length limit.</p> <p>**If you filter the response by using the OperationalData operator, specify a key-value pair by using the following JSON format: {"key":"key_name","value":"a_value"}</p>',
    ),
  ),
  'MaxResults?': type(OpsItemMaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'A token to start the list. Use this token to get the next set of results.',
    ),
  ),
})

export type DescribeOpsItemsRequest = typeof DescribeOpsItemsRequestSchema.infer

export const ParameterTypeSchema = type("'String' | 'StringList' | 'SecureString'")

export type ParameterType = typeof ParameterTypeSchema.infer

export const ParameterKeyIdSchema = type('string')
  .and(/^([a-zA-Z0-9:\/_-]+)$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ParameterKeyId = typeof ParameterKeyIdSchema.infer

export const ParameterDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ParameterDescription = typeof ParameterDescriptionSchema.infer

export const AllowedPatternSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type AllowedPattern = typeof AllowedPatternSchema.infer

export const PSParameterVersionSchema = type('number.integer')

export type PSParameterVersion = typeof PSParameterVersionSchema.infer

export const ParameterTierSchema = type("'Standard' | 'Advanced' | 'Intelligent-Tiering'")

export type ParameterTier = typeof ParameterTierSchema.infer

export const ParameterInlinePolicySchema = type({
  'PolicyText?': type(StringSchema).and(type('unknown').describe('The JSON text of the policy.')),
  'PolicyType?': type(StringSchema).and(
    type('unknown').describe(
      'The type of policy. Parameter Store, a capability of Amazon Web Services Systems Manager, supports the following policy types: Expiration, ExpirationNotification, and NoChangeNotification. ',
    ),
  ),
  'PolicyStatus?': type(StringSchema).and(
    type('unknown').describe(
      "The status of the policy. Policies report the following statuses: Pending (the policy hasn't been enforced or applied yet), Finished (the policy was applied), Failed (the policy wasn't applied), or InProgress (the policy is being applied now). ",
    ),
  ),
}).describe('One or more policies assigned to a parameter.')

export type ParameterInlinePolicy = typeof ParameterInlinePolicySchema.infer

export const ParameterPolicyListSchema = type(ParameterInlinePolicySchema).array()

export type ParameterPolicyList = typeof ParameterPolicyListSchema.infer

export const ParameterDataTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ParameterDataType = typeof ParameterDataTypeSchema.infer

export const ParameterMetadataSchema = type({
  'Name?': type(PSParameterNameSchema).and(type('unknown').describe('The parameter name.')),
  'Type?': type(ParameterTypeSchema).and(
    type('unknown').describe(
      'The type of parameter. Valid parameter types include the following: <code>String</code>, <code>StringList</code>, and <code>SecureString</code>.',
    ),
  ),
  'KeyId?': type(ParameterKeyIdSchema).and(
    type('unknown').describe('The ID of the query key used for this parameter.'),
  ),
  'LastModifiedDate?': type(DateTimeSchema).and(
    type('unknown').describe('Date the parameter was last changed or updated.'),
  ),
  'LastModifiedUser?': type(StringSchema).and(
    type('unknown').describe(
      'Amazon Resource Name (ARN) of the Amazon Web Services user who last changed the parameter.',
    ),
  ),
  'Description?': type(ParameterDescriptionSchema).and(
    type('unknown').describe('Description of the parameter actions.'),
  ),
  'AllowedPattern?': type(AllowedPatternSchema).and(
    type('unknown').describe(
      '<p>A parameter name can include only the following letters and symbols.</p> <p>a-zA-Z0-9_.-</p>',
    ),
  ),
  'Version?': type(PSParameterVersionSchema).and(
    type('unknown').describe('The parameter version.'),
  ),
  'Tier?': type(ParameterTierSchema).and(type('unknown').describe('The parameter tier.')),
  'Policies?': type(ParameterPolicyListSchema).and(
    type('unknown').describe('A list of policies associated with a parameter.'),
  ),
  'DataType?': type(ParameterDataTypeSchema).and(
    type('unknown').describe(
      'The data type of the parameter, such as <code>text</code> or <code>aws:ec2:image</code>. The default is <code>text</code>.',
    ),
  ),
}).describe(
  'Metadata includes information like the ARN of the last user and the date/time the parameter was last used.',
)

export type ParameterMetadata = typeof ParameterMetadataSchema.infer

export const ParameterMetadataListSchema = type(ParameterMetadataSchema).array()

export type ParameterMetadataList = typeof ParameterMetadataListSchema.infer

export const DescribeParametersResultSchema = type({
  'Parameters?': type(ParameterMetadataListSchema).and(
    type('unknown').describe('Parameters returned by the request.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token to use when requesting the next set of items.'),
  ),
})

export type DescribeParametersResult = typeof DescribeParametersResultSchema.infer

export const ParametersFilterKeySchema = type("'Name' | 'Type' | 'KeyId'")

export type ParametersFilterKey = typeof ParametersFilterKeySchema.infer

export const ParametersFilterValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ParametersFilterValue = typeof ParametersFilterValueSchema.infer

export const ParametersFilterValueListSchema = type(type(ParametersFilterValueSchema).array()).and(
  type('1 <= unknown[] <= 50'),
)

export type ParametersFilterValueList = typeof ParametersFilterValueListSchema.infer

export const ParametersFilterSchema = type({
  Key: type(ParametersFilterKeySchema).and(type('unknown').describe('The name of the filter.')),
  Values: type(ParametersFilterValueListSchema).and(type('unknown').describe('The filter values.')),
}).describe('This data type is deprecated. Instead, use <a>ParameterStringFilter</a>.')

export type ParametersFilter = typeof ParametersFilterSchema.infer

export const ParametersFilterListSchema = type(ParametersFilterSchema).array()

export type ParametersFilterList = typeof ParametersFilterListSchema.infer

export const ParameterStringFilterKeySchema = type('string')
  .and(/tag:.+|Name|Type|KeyId|Path|Label|Tier|DataType/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 132 || ctx.mustBe('at most 132 characters'))

export type ParameterStringFilterKey = typeof ParameterStringFilterKeySchema.infer

export const ParameterStringQueryOptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type ParameterStringQueryOption = typeof ParameterStringQueryOptionSchema.infer

export const ParameterStringFilterValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ParameterStringFilterValue = typeof ParameterStringFilterValueSchema.infer

export const ParameterStringFilterValueListSchema = type(
  type(ParameterStringFilterValueSchema).array(),
).and(type('1 <= unknown[] <= 50'))

export type ParameterStringFilterValueList = typeof ParameterStringFilterValueListSchema.infer

export const ParameterStringFilterSchema = type({
  Key: type(ParameterStringFilterKeySchema).and(
    type('unknown').describe(
      '<p>The name of the filter.</p> <p>The <code>ParameterStringFilter</code> object is used by the <a>DescribeParameters</a> and <a>GetParametersByPath</a> API operations. However, not all of the pattern values listed for <code>Key</code> can be used with both operations.</p> <p>For <code>DescribeParameters</code>, all of the listed patterns are valid except <code>Label</code>.</p> <p>For <code>GetParametersByPath</code>, the following patterns listed for <code>Key</code> aren\'t valid: <code>tag</code>, <code>DataType</code>, <code>Name</code>, <code>Path</code>, and <code>Tier</code>.</p> <p>For examples of Amazon Web Services CLI commands demonstrating valid parameter filter constructions, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-search.html">Searching for Systems Manager parameters</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
    ),
  ),
  'Option?': type(ParameterStringQueryOptionSchema).and(
    type('unknown').describe(
      '<p>For all filters used with <a>DescribeParameters</a>, valid options include <code>Equals</code> and <code>BeginsWith</code>. The <code>Name</code> filter additionally supports the <code>Contains</code> option. (Exception: For filters using the key <code>Path</code>, valid options include <code>Recursive</code> and <code>OneLevel</code>.)</p> <p>For filters used with <a>GetParametersByPath</a>, valid options include <code>Equals</code> and <code>BeginsWith</code>. (Exception: For filters using <code>Label</code> as the Key name, the only valid option is <code>Equals</code>.)</p>',
    ),
  ),
  'Values?': type(ParameterStringFilterValueListSchema).and(
    type('unknown').describe('The value you want to search for.'),
  ),
}).describe('One or more filters. Use a filter to return a more specific list of results.')

export type ParameterStringFilter = typeof ParameterStringFilterSchema.infer

export const ParameterStringFilterListSchema = type(ParameterStringFilterSchema).array()

export type ParameterStringFilterList = typeof ParameterStringFilterListSchema.infer

export const DescribeParametersRequestSchema = type({
  'Filters?': type(ParametersFilterListSchema).and(
    type('unknown').describe(
      'This data type is deprecated. Instead, use <code>ParameterFilters</code>.',
    ),
  ),
  'ParameterFilters?': type(ParameterStringFilterListSchema).and(
    type('unknown').describe('Filters to limit the request results.'),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
})

export type DescribeParametersRequest = typeof DescribeParametersRequestSchema.infer

export const InvalidFilterOptionSchema = type('unknown')

export type InvalidFilterOption = typeof InvalidFilterOptionSchema.infer

export const DefaultBaselineSchema = type('boolean')

export type DefaultBaseline = typeof DefaultBaselineSchema.infer

export const PatchBaselineIdentitySchema = type({
  'BaselineId?': type(BaselineIdSchema).and(
    type('unknown').describe('The ID of the patch baseline.'),
  ),
  'BaselineName?': type(BaselineNameSchema).and(
    type('unknown').describe('The name of the patch baseline.'),
  ),
  'OperatingSystem?': type(OperatingSystemSchema).and(
    type('unknown').describe(
      'Defines the operating system the patch baseline applies to. The default value is <code>WINDOWS</code>. ',
    ),
  ),
  'BaselineDescription?': type(BaselineDescriptionSchema).and(
    type('unknown').describe('The description of the patch baseline.'),
  ),
  'DefaultBaseline?': type(DefaultBaselineSchema).and(
    type('unknown').describe(
      'Whether this is the default baseline. Amazon Web Services Systems Manager supports creating multiple default patch baselines. For example, you can create a default patch baseline for each operating system.',
    ),
  ),
}).describe('Defines the basic information about a patch baseline.')

export type PatchBaselineIdentity = typeof PatchBaselineIdentitySchema.infer

export const PatchBaselineIdentityListSchema = type(PatchBaselineIdentitySchema).array()

export type PatchBaselineIdentityList = typeof PatchBaselineIdentityListSchema.infer

export const DescribePatchBaselinesResultSchema = type({
  'BaselineIdentities?': type(PatchBaselineIdentityListSchema).and(
    type('unknown').describe('An array of <code>PatchBaselineIdentity</code> elements.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
    ),
  ),
})

export type DescribePatchBaselinesResult = typeof DescribePatchBaselinesResultSchema.infer

export const DescribePatchBaselinesRequestSchema = type({
  'Filters?': type(PatchOrchestratorFilterListSchema).and(
    type('unknown').describe(
      '<p>Each element in the array is a structure containing a key-value pair.</p> <p>Supported keys for <code>DescribePatchBaselines</code> include the following:</p> <ul> <li> <p> <b> <code>NAME_PREFIX</code> </b> </p> <p>Sample values: <code>AWS-</code> | <code>My-</code> </p> </li> <li> <p> <b> <code>OWNER</code> </b> </p> <p>Sample values: <code>AWS</code> | <code>Self</code> </p> </li> <li> <p> <b> <code>OPERATING_SYSTEM</code> </b> </p> <p>Sample values: <code>AMAZON_LINUX</code> | <code>SUSE</code> | <code>WINDOWS</code> </p> </li> </ul>',
    ),
  ),
  'MaxResults?': type(PatchBaselineMaxResultsSchema).and(
    type('unknown').describe('The maximum number of patch baselines to return (per page).'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
})

export type DescribePatchBaselinesRequest = typeof DescribePatchBaselinesRequestSchema.infer

export const InstancesCountSchema = type('number.integer')

export type InstancesCount = typeof InstancesCountSchema.infer

export const DescribePatchGroupStateResultSchema = type({
  'Instances?': type(IntegerSchema).and(
    type('unknown').describe('The number of managed nodes in the patch group.'),
  ),
  'InstancesWithInstalledPatches?': type(IntegerSchema).and(
    type('unknown').describe('The number of managed nodes with installed patches.'),
  ),
  'InstancesWithInstalledOtherPatches?': type(IntegerSchema).and(
    type('unknown').describe(
      "The number of managed nodes with patches installed that aren't defined in the patch baseline.",
    ),
  ),
  'InstancesWithInstalledPendingRebootPatches?': type(InstancesCountSchema).and(
    type('unknown').describe(
      "The number of managed nodes with patches installed by Patch Manager that haven't been rebooted after the patch installation. The status of these managed nodes is <code>NON_COMPLIANT</code>.",
    ),
  ),
  'InstancesWithInstalledRejectedPatches?': type(InstancesCountSchema).and(
    type('unknown').describe(
      '<p>The number of managed nodes with patches installed that are specified in a <code>RejectedPatches</code> list. Patches with a status of <code>INSTALLED_REJECTED</code> were typically installed before they were added to a <code>RejectedPatches</code> list.</p> <note> <p>If <code>ALLOW_AS_DEPENDENCY</code> is the specified option for <code>RejectedPatchesAction</code>, the value of <code>InstancesWithInstalledRejectedPatches</code> will always be <code>0</code> (zero).</p> </note>',
    ),
  ),
  'InstancesWithMissingPatches?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of managed nodes with missing patches from the patch baseline.',
    ),
  ),
  'InstancesWithFailedPatches?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of managed nodes with patches from the patch baseline that failed to install.',
    ),
  ),
  'InstancesWithNotApplicablePatches?': type(IntegerSchema).and(
    type('unknown').describe("The number of managed nodes with patches that aren't applicable."),
  ),
  'InstancesWithUnreportedNotApplicablePatches?': type(IntegerSchema).and(
    type('unknown').describe(
      "The number of managed nodes with <code>NotApplicable</code> patches beyond the supported limit, which aren't reported by name to Inventory. Inventory is a capability of Amazon Web Services Systems Manager.",
    ),
  ),
  'InstancesWithCriticalNonCompliantPatches?': type(InstancesCountSchema).and(
    type('unknown').describe(
      "The number of managed nodes where patches that are specified as <code>Critical</code> for compliance reporting in the patch baseline aren't installed. These patches might be missing, have failed installation, were rejected, or were installed but awaiting a required managed node reboot. The status of these managed nodes is <code>NON_COMPLIANT</code>.",
    ),
  ),
  'InstancesWithSecurityNonCompliantPatches?': type(InstancesCountSchema).and(
    type('unknown').describe(
      "The number of managed nodes where patches that are specified as <code>Security</code> in a patch advisory aren't installed. These patches might be missing, have failed installation, were rejected, or were installed but awaiting a required managed node reboot. The status of these managed nodes is <code>NON_COMPLIANT</code>.",
    ),
  ),
  'InstancesWithOtherNonCompliantPatches?': type(InstancesCountSchema).and(
    type('unknown').describe(
      "The number of managed nodes with patches installed that are specified as other than <code>Critical</code> or <code>Security</code> but aren't compliant with the patch baseline. The status of these managed nodes is <code>NON_COMPLIANT</code>.",
    ),
  ),
})

export type DescribePatchGroupStateResult = typeof DescribePatchGroupStateResultSchema.infer

export const DescribePatchGroupStateRequestSchema = type({
  PatchGroup: type(PatchGroupSchema).and(
    type('unknown').describe(
      'The name of the patch group whose patch snapshot should be retrieved.',
    ),
  ),
})

export type DescribePatchGroupStateRequest = typeof DescribePatchGroupStateRequestSchema.infer

export const PatchGroupPatchBaselineMappingSchema = type({
  'PatchGroup?': type(PatchGroupSchema).and(
    type('unknown').describe('The name of the patch group registered with the patch baseline.'),
  ),
  'BaselineIdentity?': type(PatchBaselineIdentitySchema).and(
    type('unknown').describe('The patch baseline the patch group is registered with.'),
  ),
}).describe(
  'The mapping between a patch group and the patch baseline the patch group is registered with.',
)

export type PatchGroupPatchBaselineMapping = typeof PatchGroupPatchBaselineMappingSchema.infer

export const PatchGroupPatchBaselineMappingListSchema = type(
  PatchGroupPatchBaselineMappingSchema,
).array()

export type PatchGroupPatchBaselineMappingList =
  typeof PatchGroupPatchBaselineMappingListSchema.infer

export const DescribePatchGroupsResultSchema = type({
  'Mappings?': type(PatchGroupPatchBaselineMappingListSchema).and(
    type('unknown').describe(
      '<p>Each entry in the array contains:</p> <ul> <li> <p> <code>PatchGroup</code>: string (between 1 and 256 characters. Regex: <code>^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$)</code> </p> </li> <li> <p> <code>PatchBaselineIdentity</code>: A <code>PatchBaselineIdentity</code> element.</p> </li> </ul>',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
    ),
  ),
})

export type DescribePatchGroupsResult = typeof DescribePatchGroupsResultSchema.infer

export const DescribePatchGroupsRequestSchema = type({
  'MaxResults?': type(PatchBaselineMaxResultsSchema).and(
    type('unknown').describe('The maximum number of patch groups to return (per page).'),
  ),
  'Filters?': type(PatchOrchestratorFilterListSchema).and(
    type('unknown').describe(
      '<p>Each element in the array is a structure containing a key-value pair.</p> <p>Supported keys for <code>DescribePatchGroups</code> include the following:</p> <ul> <li> <p> <b> <code>NAME_PREFIX</code> </b> </p> <p>Sample values: <code>AWS-</code> | <code>My-</code>.</p> </li> <li> <p> <b> <code>OPERATING_SYSTEM</code> </b> </p> <p>Sample values: <code>AMAZON_LINUX</code> | <code>SUSE</code> | <code>WINDOWS</code> </p> </li> </ul>',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
})

export type DescribePatchGroupsRequest = typeof DescribePatchGroupsRequestSchema.infer

export const AttributeValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type AttributeValue = typeof AttributeValueSchema.infer

export const PatchPropertyEntrySchema = type({ '[string]': AttributeValueSchema })

export type PatchPropertyEntry = typeof PatchPropertyEntrySchema.infer

export const PatchPropertiesListSchema = type(PatchPropertyEntrySchema).array()

export type PatchPropertiesList = typeof PatchPropertiesListSchema.infer

export const DescribePatchPropertiesResultSchema = type({
  'Properties?': type(PatchPropertiesListSchema).and(
    type('unknown').describe(
      'A list of the properties for patches matching the filter request parameters.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You use this token in the next call.)',
    ),
  ),
})

export type DescribePatchPropertiesResult = typeof DescribePatchPropertiesResultSchema.infer

export const PatchPropertySchema = type(
  "'PRODUCT' | 'PRODUCT_FAMILY' | 'CLASSIFICATION' | 'MSRC_SEVERITY' | 'PRIORITY' | 'SEVERITY'",
)

export type PatchProperty = typeof PatchPropertySchema.infer

export const PatchSetSchema = type("'OS' | 'APPLICATION'")

export type PatchSet = typeof PatchSetSchema.infer

export const DescribePatchPropertiesRequestSchema = type({
  OperatingSystem: type(OperatingSystemSchema).and(
    type('unknown').describe('The operating system type for which to list patches.'),
  ),
  Property: type(PatchPropertySchema).and(
    type('unknown').describe('The patch property for which you want to view patch details. '),
  ),
  'PatchSet?': type(PatchSetSchema).and(
    type('unknown').describe(
      'Indicates whether to list patches for the Windows operating system or for applications released by Microsoft. Not applicable for the Linux or macOS operating systems.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
})

export type DescribePatchPropertiesRequest = typeof DescribePatchPropertiesRequestSchema.infer

export const SessionIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 96 || ctx.mustBe('at most 96 characters'))

export type SessionId = typeof SessionIdSchema.infer

export const SessionTargetSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 400 || ctx.mustBe('at most 400 characters'))

export type SessionTarget = typeof SessionTargetSchema.infer

export const SessionStatusSchema = type(
  "'Connected' | 'Connecting' | 'Disconnected' | 'Terminated' | 'Terminating' | 'Failed'",
)

export type SessionStatus = typeof SessionStatusSchema.infer

export const SessionOwnerSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type SessionOwner = typeof SessionOwnerSchema.infer

export const SessionReasonSchema = type('string')
  .and(/^.{1,256}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type SessionReason = typeof SessionReasonSchema.infer

export const SessionDetailsSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type SessionDetails = typeof SessionDetailsSchema.infer

export const SessionManagerS3OutputUrlSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2083 || ctx.mustBe('at most 2083 characters'))

export type SessionManagerS3OutputUrl = typeof SessionManagerS3OutputUrlSchema.infer

export const SessionManagerCloudWatchOutputUrlSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2083 || ctx.mustBe('at most 2083 characters'))

export type SessionManagerCloudWatchOutputUrl = typeof SessionManagerCloudWatchOutputUrlSchema.infer

export const SessionManagerOutputUrlSchema = type({
  'S3OutputUrl?': type(SessionManagerS3OutputUrlSchema).and(
    type('unknown').describe('Reserved for future use.'),
  ),
  'CloudWatchOutputUrl?': type(SessionManagerCloudWatchOutputUrlSchema).and(
    type('unknown').describe('Reserved for future use.'),
  ),
}).describe('Reserved for future use.')

export type SessionManagerOutputUrl = typeof SessionManagerOutputUrlSchema.infer

export const MaxSessionDurationSchema = type('string')
  .and(/^([1-9]|[1-9][0-9]|[1-9][0-9][0-9]|1[0-4][0-3][0-9]|1440)$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))

export type MaxSessionDuration = typeof MaxSessionDurationSchema.infer

export const SessionSchema = type({
  'SessionId?': type(SessionIdSchema).and(type('unknown').describe('The ID of the session.')),
  'Target?': type(SessionTargetSchema).and(
    type('unknown').describe('The managed node that the Session Manager session connected to.'),
  ),
  'Status?': type(SessionStatusSchema).and(
    type('unknown').describe(
      'The status of the session. For example, "Connected" or "Terminated".',
    ),
  ),
  'StartDate?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The date and time, in ISO-8601 Extended format, when the session began.',
    ),
  ),
  'EndDate?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The date and time, in ISO-8601 Extended format, when the session was terminated.',
    ),
  ),
  'DocumentName?': type(DocumentNameSchema).and(
    type('unknown').describe(
      'The name of the Session Manager SSM document used to define the parameters and plugin settings for the session. For example, <code>SSM-SessionManagerRunShell</code>.',
    ),
  ),
  'Owner?': type(SessionOwnerSchema).and(
    type('unknown').describe('The ID of the Amazon Web Services user that started the session.'),
  ),
  'Reason?': type(SessionReasonSchema).and(
    type('unknown').describe('The reason for connecting to the instance.'),
  ),
  'Details?': type(SessionDetailsSchema).and(type('unknown').describe('Reserved for future use.')),
  'OutputUrl?': type(SessionManagerOutputUrlSchema).and(
    type('unknown').describe('Reserved for future use.'),
  ),
  'MaxSessionDuration?': type(MaxSessionDurationSchema).and(
    type('unknown').describe('The maximum duration of a session before it terminates.'),
  ),
}).describe('Information about a Session Manager connection to a managed node.')

export type Session = typeof SessionSchema.infer

export const SessionListSchema = type(SessionSchema).array()

export type SessionList = typeof SessionListSchema.infer

export const DescribeSessionsResponseSchema = type({
  'Sessions?': type(SessionListSchema).and(
    type('unknown').describe('A list of sessions meeting the request parameters.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
})

export type DescribeSessionsResponse = typeof DescribeSessionsResponseSchema.infer

export const SessionStateSchema = type("'Active' | 'History'")

export type SessionState = typeof SessionStateSchema.infer

export const SessionMaxResultsSchema = type('number.integer >= 1 & number.integer <= 200')

export type SessionMaxResults = typeof SessionMaxResultsSchema.infer

export const SessionFilterKeySchema = type(
  "'InvokedAfter' | 'InvokedBefore' | 'Target' | 'Owner' | 'Status' | 'SessionId'",
)

export type SessionFilterKey = typeof SessionFilterKeySchema.infer

export const SessionFilterValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 400 || ctx.mustBe('at most 400 characters'))

export type SessionFilterValue = typeof SessionFilterValueSchema.infer

export const SessionFilterSchema = type({
  key: type(SessionFilterKeySchema).and(type('unknown').describe('The name of the filter.')),
  value: type(SessionFilterValueSchema).and(
    type('unknown').describe(
      '<p>The filter value. Valid values for each filter key are as follows:</p> <ul> <li> <p>InvokedAfter: Specify a timestamp to limit your results. For example, specify 2018-08-29T00:00:00Z to see sessions that started August 29, 2018, and later.</p> </li> <li> <p>InvokedBefore: Specify a timestamp to limit your results. For example, specify 2018-08-29T00:00:00Z to see sessions that started before August 29, 2018.</p> </li> <li> <p>Target: Specify a managed node to which session connections have been made.</p> </li> <li> <p>Owner: Specify an Amazon Web Services user to see a list of sessions started by that user.</p> </li> <li> <p>Status: Specify a valid session status to see a list of all sessions with that status. Status values you can specify include:</p> <ul> <li> <p>Connected</p> </li> <li> <p>Connecting</p> </li> <li> <p>Disconnected</p> </li> <li> <p>Terminated</p> </li> <li> <p>Terminating</p> </li> <li> <p>Failed</p> </li> </ul> </li> <li> <p>SessionId: Specify a session ID to return details about the session.</p> </li> </ul>',
    ),
  ),
}).describe('Describes a filter for Session Manager information.')

export type SessionFilter = typeof SessionFilterSchema.infer

export const SessionFilterListSchema = type(type(SessionFilterSchema).array()).and(
  type('1 <= unknown[] <= 6'),
)

export type SessionFilterList = typeof SessionFilterListSchema.infer

export const DescribeSessionsRequestSchema = type({
  State: type(SessionStateSchema).and(
    type('unknown').describe(
      'The session status to retrieve a list of sessions for. For example, "Active".',
    ),
  ),
  'MaxResults?': type(SessionMaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
  'Filters?': type(SessionFilterListSchema).and(
    type('unknown').describe(
      'One or more filters to limit the type of sessions returned by the request.',
    ),
  ),
})

export type DescribeSessionsRequest = typeof DescribeSessionsRequestSchema.infer

export const DisassociateOpsItemRelatedItemResponseSchema = type({})

export type DisassociateOpsItemRelatedItemResponse =
  typeof DisassociateOpsItemRelatedItemResponseSchema.infer

export const DisassociateOpsItemRelatedItemRequestSchema = type({
  OpsItemId: type(OpsItemIdSchema).and(
    type('unknown').describe(
      'The ID of the OpsItem for which you want to delete an association between the OpsItem and a related item.',
    ),
  ),
  AssociationId: type(OpsItemRelatedItemAssociationIdSchema).and(
    type('unknown').describe(
      'The ID of the association for which you want to delete an association between the OpsItem and a related item.',
    ),
  ),
})

export type DisassociateOpsItemRelatedItemRequest =
  typeof DisassociateOpsItemRelatedItemRequestSchema.infer

export const OpsItemRelatedItemAssociationNotFoundExceptionSchema = type('unknown')

export type OpsItemRelatedItemAssociationNotFoundException =
  typeof OpsItemRelatedItemAssociationNotFoundExceptionSchema.infer

export const ProgressCountersSchema = type({
  'TotalSteps?': type(IntegerSchema).and(
    type('unknown').describe(
      'The total number of steps run in all specified Amazon Web Services Regions and Amazon Web Services accounts for the current Automation execution.',
    ),
  ),
  'SuccessSteps?': type(IntegerSchema).and(
    type('unknown').describe(
      'The total number of steps that successfully completed in all specified Amazon Web Services Regions and Amazon Web Services accounts for the current Automation execution.',
    ),
  ),
  'FailedSteps?': type(IntegerSchema).and(
    type('unknown').describe(
      'The total number of steps that failed to run in all specified Amazon Web Services Regions and Amazon Web Services accounts for the current Automation execution.',
    ),
  ),
  'CancelledSteps?': type(IntegerSchema).and(
    type('unknown').describe(
      'The total number of steps that the system cancelled in all specified Amazon Web Services Regions and Amazon Web Services accounts for the current Automation execution.',
    ),
  ),
  'TimedOutSteps?': type(IntegerSchema).and(
    type('unknown').describe(
      'The total number of steps that timed out in all specified Amazon Web Services Regions and Amazon Web Services accounts for the current Automation execution.',
    ),
  ),
}).describe(
  'An aggregate of step execution statuses displayed in the Amazon Web Services Systems Manager console for a multi-Region and multi-account Automation execution.',
)

export type ProgressCounters = typeof ProgressCountersSchema.infer

export const AutomationExecutionSchema = type({
  'AutomationExecutionId?': type(AutomationExecutionIdSchema).and(
    type('unknown').describe('The execution ID.'),
  ),
  'DocumentName?': type(DocumentNameSchema).and(
    type('unknown').describe('The name of the Automation runbook used during the execution.'),
  ),
  'DocumentVersion?': type(DocumentVersionSchema).and(
    type('unknown').describe('The version of the document to use during execution.'),
  ),
  'ExecutionStartTime?': type(DateTimeSchema).and(
    type('unknown').describe('The time the execution started.'),
  ),
  'ExecutionEndTime?': type(DateTimeSchema).and(
    type('unknown').describe('The time the execution finished.'),
  ),
  'AutomationExecutionStatus?': type(AutomationExecutionStatusSchema).and(
    type('unknown').describe('The execution status of the Automation.'),
  ),
  'StepExecutions?': type(StepExecutionListSchema).and(
    type('unknown').describe(
      'A list of details about the current state of all steps that comprise an execution. An Automation runbook contains a list of steps that are run in order.',
    ),
  ),
  'StepExecutionsTruncated?': type(BooleanSchema).and(
    type('unknown').describe(
      'A boolean value that indicates if the response contains the full list of the Automation step executions. If true, use the DescribeAutomationStepExecutions API operation to get the full list of step executions.',
    ),
  ),
  'Parameters?': type(AutomationParameterMapSchema).and(
    type('unknown').describe(
      'The key-value map of execution parameters, which were supplied when calling <a>StartAutomationExecution</a>.',
    ),
  ),
  'Outputs?': type(AutomationParameterMapSchema).and(
    type('unknown').describe('The list of execution outputs as defined in the Automation runbook.'),
  ),
  'FailureMessage?': type(StringSchema).and(
    type('unknown').describe(
      'A message describing why an execution has failed, if the status is set to Failed.',
    ),
  ),
  'Mode?': type(ExecutionModeSchema).and(
    type('unknown').describe('The automation execution mode.'),
  ),
  'ParentAutomationExecutionId?': type(AutomationExecutionIdSchema).and(
    type('unknown').describe('The AutomationExecutionId of the parent automation.'),
  ),
  'ExecutedBy?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the user who ran the automation.'),
  ),
  'CurrentStepName?': type(StringSchema).and(
    type('unknown').describe('The name of the step that is currently running.'),
  ),
  'CurrentAction?': type(StringSchema).and(
    type('unknown').describe('The action of the step that is currently running.'),
  ),
  'TargetParameterName?': type(AutomationParameterKeySchema).and(
    type('unknown').describe('The parameter name.'),
  ),
  'Targets?': type(TargetsSchema).and(type('unknown').describe('The specified targets.')),
  'TargetMaps?': type(TargetMapsSchema).and(
    type('unknown').describe(
      'The specified key-value mapping of document parameters to target resources.',
    ),
  ),
  'ResolvedTargets?': type(ResolvedTargetsSchema).and(
    type('unknown').describe('A list of resolved targets in the rate control execution.'),
  ),
  'MaxConcurrency?': type(MaxConcurrencySchema).and(
    type('unknown').describe(
      'The <code>MaxConcurrency</code> value specified by the user when the execution started.',
    ),
  ),
  'MaxErrors?': type(MaxErrorsSchema).and(
    type('unknown').describe(
      'The MaxErrors value specified by the user when the execution started.',
    ),
  ),
  'Target?': type(StringSchema).and(type('unknown').describe('The target of the execution.')),
  'TargetLocations?': type(TargetLocationsSchema).and(
    type('unknown').describe(
      'The combination of Amazon Web Services Regions and/or Amazon Web Services accounts where you want to run the Automation.',
    ),
  ),
  'ProgressCounters?': type(ProgressCountersSchema).and(
    type('unknown').describe(
      'An aggregate of step execution statuses displayed in the Amazon Web Services Systems Manager console for a multi-Region and multi-account Automation execution.',
    ),
  ),
  'AlarmConfiguration?': type(AlarmConfigurationSchema).and(
    type('unknown').describe('The details for the CloudWatch alarm applied to your automation.'),
  ),
  'TriggeredAlarms?': type(AlarmStateInformationListSchema).and(
    type('unknown').describe('The CloudWatch alarm that was invoked by the automation.'),
  ),
  'AutomationSubtype?': type(AutomationSubtypeSchema).and(
    type('unknown').describe(
      'The subtype of the Automation operation. Currently, the only supported value is <code>ChangeRequest</code>.',
    ),
  ),
  'ScheduledTime?': type(DateTimeSchema).and(
    type('unknown').describe('The date and time the Automation operation is scheduled to start.'),
  ),
  'Runbooks?': type(RunbooksSchema).and(
    type('unknown').describe(
      "<p>Information about the Automation runbooks that are run as part of a runbook workflow.</p> <note> <p>The Automation runbooks specified for the runbook workflow can't run until all required approvals for the change request have been received.</p> </note>",
    ),
  ),
  'OpsItemId?': type(StringSchema).and(
    type('unknown').describe(
      'The ID of an OpsItem that is created to represent a Change Manager change request.',
    ),
  ),
  'AssociationId?': type(StringSchema).and(
    type('unknown').describe(
      'The ID of a State Manager association used in the Automation operation.',
    ),
  ),
  'ChangeRequestName?': type(ChangeRequestNameSchema).and(
    type('unknown').describe('The name of the Change Manager change request.'),
  ),
}).describe('Detailed information about the current state of an individual Automation execution.')

export type AutomationExecution = typeof AutomationExecutionSchema.infer

export const GetAutomationExecutionResultSchema = type({
  'AutomationExecution?': type(AutomationExecutionSchema).and(
    type('unknown').describe(
      'Detailed information about the current state of an automation execution.',
    ),
  ),
})

export type GetAutomationExecutionResult = typeof GetAutomationExecutionResultSchema.infer

export const GetAutomationExecutionRequestSchema = type({
  AutomationExecutionId: type(AutomationExecutionIdSchema).and(
    type('unknown').describe(
      'The unique identifier for an existing automation execution to examine. The execution ID is returned by StartAutomationExecution when the execution of an Automation runbook is initiated.',
    ),
  ),
})

export type GetAutomationExecutionRequest = typeof GetAutomationExecutionRequestSchema.infer

export const CalendarStateSchema = type("'OPEN' | 'CLOSED'")

export type CalendarState = typeof CalendarStateSchema.infer

export const ISO8601StringSchema = type('string')

export type ISO8601String = typeof ISO8601StringSchema.infer

export const GetCalendarStateResponseSchema = type({
  'State?': type(CalendarStateSchema).and(
    type('unknown').describe(
      "The state of the calendar. An <code>OPEN</code> calendar indicates that actions are allowed to proceed, and a <code>CLOSED</code> calendar indicates that actions aren't allowed to proceed.",
    ),
  ),
  'AtTime?': type(ISO8601StringSchema).and(
    type('unknown').describe(
      'The time, as an <a href="https://en.wikipedia.org/wiki/ISO_8601">ISO 8601</a> string, that you specified in your command. If you don\'t specify a time, <code>GetCalendarState</code> uses the current time.',
    ),
  ),
  'NextTransitionTime?': type(ISO8601StringSchema).and(
    type('unknown').describe(
      'The time, as an <a href="https://en.wikipedia.org/wiki/ISO_8601">ISO 8601</a> string, that the calendar state will change. If the current calendar state is <code>OPEN</code>, <code>NextTransitionTime</code> indicates when the calendar state changes to <code>CLOSED</code>, and vice-versa.',
    ),
  ),
})

export type GetCalendarStateResponse = typeof GetCalendarStateResponseSchema.infer

export const GetCalendarStateRequestSchema = type({
  CalendarNames: type(CalendarNameOrARNListSchema).and(
    type('unknown').describe(
      'The names or Amazon Resource Names (ARNs) of the Systems Manager documents (SSM documents) that represent the calendar entries for which you want to get the state.',
    ),
  ),
  'AtTime?': type(ISO8601StringSchema).and(
    type('unknown').describe(
      '(Optional) The specific time for which you want to get calendar state information, in <a href="https://en.wikipedia.org/wiki/ISO_8601">ISO 8601</a> format. If you don\'t specify a value or <code>AtTime</code>, the current time is used.',
    ),
  ),
})

export type GetCalendarStateRequest = typeof GetCalendarStateRequestSchema.infer

export const InvalidDocumentTypeSchema = type('unknown')

export type InvalidDocumentType = typeof InvalidDocumentTypeSchema.infer

export const UnsupportedCalendarExceptionSchema = type('unknown')

export type UnsupportedCalendarException = typeof UnsupportedCalendarExceptionSchema.infer

export const CommentSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
)

export type Comment = typeof CommentSchema.infer

export const CommandPluginNameSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
)

export type CommandPluginName = typeof CommandPluginNameSchema.infer

export const ResponseCodeSchema = type('number.integer')

export type ResponseCode = typeof ResponseCodeSchema.infer

export const StringDateTimeSchema = type('string').and(
  /^([\-]?\d{4}(?!\d{2}\b))((-?)((0[1-9]|1[0-2])(\3([12]\d|0[1-9]|3[01]))?|W([0-4]\d|5[0-2])(-?[1-7])?|(00[1-9]|0[1-9]\d|[12]\d{2}|3([0-5]\d|6[1-6])))([T\s]((([01]\d|2[0-3])((:?)[0-5]\d)?|24\:?00)([\.,]\d(?!:))?)?(\17[0-5]\d([\.,]\d)?)?([zZ]|([\-])([01]\d|2[0-3]):?([0-5]\d)?)?)?)?$/,
)

export type StringDateTime = typeof StringDateTimeSchema.infer

export const CommandInvocationStatusSchema = type(
  "'Pending' | 'InProgress' | 'Delayed' | 'Success' | 'Cancelled' | 'TimedOut' | 'Failed' | 'Cancelling'",
)

export type CommandInvocationStatus = typeof CommandInvocationStatusSchema.infer

export const StatusDetailsSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type StatusDetails = typeof StatusDetailsSchema.infer

export const StandardOutputContentSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 24000 || ctx.mustBe('at most 24000 characters'),
)

export type StandardOutputContent = typeof StandardOutputContentSchema.infer

export const StandardErrorContentSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 8000 || ctx.mustBe('at most 8000 characters'),
)

export type StandardErrorContent = typeof StandardErrorContentSchema.infer

export const CloudWatchLogGroupNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type CloudWatchLogGroupName = typeof CloudWatchLogGroupNameSchema.infer

export const CloudWatchOutputEnabledSchema = type('boolean')

export type CloudWatchOutputEnabled = typeof CloudWatchOutputEnabledSchema.infer

export const CloudWatchOutputConfigSchema = type({
  'CloudWatchLogGroupName?': type(CloudWatchLogGroupNameSchema).and(
    type('unknown').describe(
      "<p>The name of the CloudWatch Logs log group where you want to send command output. If you don't specify a group name, Amazon Web Services Systems Manager automatically creates a log group for you. The log group uses the following naming format:</p> <p> <code>aws/ssm/<i>SystemsManagerDocumentName</i> </code> </p>",
    ),
  ),
  'CloudWatchOutputEnabled?': type(CloudWatchOutputEnabledSchema).and(
    type('unknown').describe('Enables Systems Manager to send command output to CloudWatch Logs.'),
  ),
}).describe('Configuration options for sending command output to Amazon CloudWatch Logs.')

export type CloudWatchOutputConfig = typeof CloudWatchOutputConfigSchema.infer

export const GetCommandInvocationResultSchema = type({
  'CommandId?': type(CommandIdSchema).and(
    type('unknown').describe('The parent command ID of the invocation plugin.'),
  ),
  'InstanceId?': type(InstanceIdSchema).and(
    type('unknown').describe(
      'The ID of the managed node targeted by the command. A <i>managed node</i> can be an Amazon Elastic Compute Cloud (Amazon EC2) instance, edge device, or on-premises server or VM in your hybrid environment that is configured for Amazon Web Services Systems Manager.',
    ),
  ),
  'Comment?': type(CommentSchema).and(
    type('unknown').describe('The comment text for the command.'),
  ),
  'DocumentName?': type(DocumentNameSchema).and(
    type('unknown').describe(
      'The name of the document that was run. For example, <code>AWS-RunShellScript</code>.',
    ),
  ),
  'DocumentVersion?': type(DocumentVersionSchema).and(
    type('unknown').describe(
      'The Systems Manager document (SSM document) version used in the request.',
    ),
  ),
  'PluginName?': type(CommandPluginNameSchema).and(
    type('unknown').describe(
      'The name of the plugin, or <i>step name</i>, for which details are reported. For example, <code>aws:RunShellScript</code> is a plugin.',
    ),
  ),
  'ResponseCode?': type(ResponseCodeSchema).and(
    type('unknown').describe(
      "The error level response code for the plugin script. If the response code is <code>-1</code>, then the command hasn't started running on the managed node, or it wasn't received by the node.",
    ),
  ),
  'ExecutionStartDateTime?': type(StringDateTimeSchema).and(
    type('unknown').describe(
      "<p>The date and time the plugin started running. Date and time are written in ISO 8601 format. For example, June 7, 2017 is represented as 2017-06-7. The following sample Amazon Web Services CLI command uses the <code>InvokedBefore</code> filter.</p> <p> <code>aws ssm list-commands --filters key=InvokedBefore,value=2017-06-07T00:00:00Z</code> </p> <p>If the plugin hasn't started to run, the string is empty.</p>",
    ),
  ),
  'ExecutionElapsedTime?': type(StringDateTimeSchema).and(
    type('unknown').describe('Duration since <code>ExecutionStartDateTime</code>.'),
  ),
  'ExecutionEndDateTime?': type(StringDateTimeSchema).and(
    type('unknown').describe(
      "<p>The date and time the plugin finished running. Date and time are written in ISO 8601 format. For example, June 7, 2017 is represented as 2017-06-7. The following sample Amazon Web Services CLI command uses the <code>InvokedAfter</code> filter.</p> <p> <code>aws ssm list-commands --filters key=InvokedAfter,value=2017-06-07T00:00:00Z</code> </p> <p>If the plugin hasn't started to run, the string is empty.</p>",
    ),
  ),
  'Status?': type(CommandInvocationStatusSchema).and(
    type('unknown').describe(
      'The status of this invocation plugin. This status can be different than <code>StatusDetails</code>.',
    ),
  ),
  'StatusDetails?': type(StatusDetailsSchema).and(
    type('unknown').describe(
      "<p>A detailed status of the command execution for an invocation. <code>StatusDetails</code> includes more information than <code>Status</code> because it includes states resulting from error and concurrency control parameters. <code>StatusDetails</code> can show different results than <code>Status</code>. For more information about these statuses, see <a href=\"https://docs.aws.amazon.com/systems-manager/latest/userguide/monitor-commands.html\">Understanding command statuses</a> in the <i>Amazon Web Services Systems Manager User Guide</i>. <code>StatusDetails</code> can be one of the following values:</p> <ul> <li> <p>Pending: The command hasn't been sent to the managed node.</p> </li> <li> <p>In Progress: The command has been sent to the managed node but hasn't reached a terminal state.</p> </li> <li> <p>Delayed: The system attempted to send the command to the target, but the target wasn't available. The managed node might not be available because of network issues, because the node was stopped, or for similar reasons. The system will try to send the command again.</p> </li> <li> <p>Success: The command or plugin ran successfully. This is a terminal state.</p> </li> <li> <p>Delivery Timed Out: The command wasn't delivered to the managed node before the delivery timeout expired. Delivery timeouts don't count against the parent command's <code>MaxErrors</code> limit, but they do contribute to whether the parent command status is Success or Incomplete. This is a terminal state.</p> </li> <li> <p>Execution Timed Out: The command started to run on the managed node, but the execution wasn't complete before the timeout expired. Execution timeouts count against the <code>MaxErrors</code> limit of the parent command. This is a terminal state.</p> </li> <li> <p>Failed: The command wasn't run successfully on the managed node. For a plugin, this indicates that the result code wasn't zero. For a command invocation, this indicates that the result code for one or more plugins wasn't zero. Invocation failures count against the <code>MaxErrors</code> limit of the parent command. This is a terminal state.</p> </li> <li> <p>Cancelled: The command was terminated before it was completed. This is a terminal state.</p> </li> <li> <p>Undeliverable: The command can't be delivered to the managed node. The node might not exist or might not be responding. Undeliverable invocations don't count against the parent command's <code>MaxErrors</code> limit and don't contribute to whether the parent command status is Success or Incomplete. This is a terminal state.</p> </li> <li> <p>Terminated: The parent command exceeded its <code>MaxErrors</code> limit and subsequent command invocations were canceled by the system. This is a terminal state.</p> </li> </ul>",
    ),
  ),
  'StandardOutputContent?': type(StandardOutputContentSchema).and(
    type('unknown').describe(
      "The first 24,000 characters written by the plugin to <code>stdout</code>. If the command hasn't finished running, if <code>ExecutionStatus</code> is neither Succeeded nor Failed, then this string is empty.",
    ),
  ),
  'StandardOutputUrl?': type(UrlSchema).and(
    type('unknown').describe(
      "The URL for the complete text written by the plugin to <code>stdout</code> in Amazon Simple Storage Service (Amazon S3). If an S3 bucket wasn't specified, then this string is empty.",
    ),
  ),
  'StandardErrorContent?': type(StandardErrorContentSchema).and(
    type('unknown').describe(
      "The first 8,000 characters written by the plugin to <code>stderr</code>. If the command hasn't finished running, then this string is empty.",
    ),
  ),
  'StandardErrorUrl?': type(UrlSchema).and(
    type('unknown').describe(
      "The URL for the complete text written by the plugin to <code>stderr</code>. If the command hasn't finished running, then this string is empty.",
    ),
  ),
  'CloudWatchOutputConfig?': type(CloudWatchOutputConfigSchema).and(
    type('unknown').describe(
      'Amazon CloudWatch Logs information where Systems Manager sent the command output.',
    ),
  ),
})

export type GetCommandInvocationResult = typeof GetCommandInvocationResultSchema.infer

export const GetCommandInvocationRequestSchema = type({
  CommandId: type(CommandIdSchema).and(
    type('unknown').describe('(Required) The parent command ID of the invocation plugin.'),
  ),
  InstanceId: type(InstanceIdSchema).and(
    type('unknown').describe(
      '(Required) The ID of the managed node targeted by the command. A <i>managed node</i> can be an Amazon Elastic Compute Cloud (Amazon EC2) instance, edge device, and on-premises server or VM in your hybrid environment that is configured for Amazon Web Services Systems Manager.',
    ),
  ),
  'PluginName?': type(CommandPluginNameSchema).and(
    type('unknown').describe(
      '<p>The name of the step for which you want detailed results. If the document contains only one step, you can omit the name and details for that step. If the document contains more than one step, you must specify the name of the step for which you want to view details. Be sure to specify the name of the step, not the name of a plugin like <code>aws:RunShellScript</code>.</p> <p>To find the <code>PluginName</code>, check the document content and find the name of the step you want details for. Alternatively, use <a>ListCommandInvocations</a> with the <code>CommandId</code> and <code>Details</code> parameters. The <code>PluginName</code> is the <code>Name</code> attribute of the <code>CommandPlugin</code> object in the <code>CommandPlugins</code> list.</p>',
    ),
  ),
})

export type GetCommandInvocationRequest = typeof GetCommandInvocationRequestSchema.infer

export const InvalidPluginNameSchema = type('unknown')

export type InvalidPluginName = typeof InvalidPluginNameSchema.infer

export const InvocationDoesNotExistSchema = type('unknown')

export type InvocationDoesNotExist = typeof InvocationDoesNotExistSchema.infer

export const ConnectionStatusSchema = type("'Connected' | 'NotConnected'")

export type ConnectionStatus = typeof ConnectionStatusSchema.infer

export const GetConnectionStatusResponseSchema = type({
  'Target?': type(SessionTargetSchema).and(
    type('unknown').describe('The ID of the managed node to check connection status. '),
  ),
  'Status?': type(ConnectionStatusSchema).and(
    type('unknown').describe(
      "The status of the connection to the managed node. For example, 'Connected' or 'Not Connected'.",
    ),
  ),
})

export type GetConnectionStatusResponse = typeof GetConnectionStatusResponseSchema.infer

export const GetConnectionStatusRequestSchema = type({
  Target: type(SessionTargetSchema).and(type('unknown').describe('The managed node ID.')),
})

export type GetConnectionStatusRequest = typeof GetConnectionStatusRequestSchema.infer

export const GetDefaultPatchBaselineResultSchema = type({
  'BaselineId?': type(BaselineIdSchema).and(
    type('unknown').describe('The ID of the default patch baseline.'),
  ),
  'OperatingSystem?': type(OperatingSystemSchema).and(
    type('unknown').describe('The operating system for the returned patch baseline. '),
  ),
})

export type GetDefaultPatchBaselineResult = typeof GetDefaultPatchBaselineResultSchema.infer

export const GetDefaultPatchBaselineRequestSchema = type({
  'OperatingSystem?': type(OperatingSystemSchema).and(
    type('unknown').describe(
      'Returns the default patch baseline for the specified operating system.',
    ),
  ),
})

export type GetDefaultPatchBaselineRequest = typeof GetDefaultPatchBaselineRequestSchema.infer

export const SnapshotDownloadUrlSchema = type('string')

export type SnapshotDownloadUrl = typeof SnapshotDownloadUrlSchema.infer

export const ProductSchema = type('string')

export type Product = typeof ProductSchema.infer

export const GetDeployablePatchSnapshotForInstanceResultSchema = type({
  'InstanceId?': type(InstanceIdSchema).and(type('unknown').describe('The managed node ID.')),
  'SnapshotId?': type(SnapshotIdSchema).and(
    type('unknown').describe('The user-defined snapshot ID.'),
  ),
  'SnapshotDownloadUrl?': type(SnapshotDownloadUrlSchema).and(
    type('unknown').describe(
      'A pre-signed Amazon Simple Storage Service (Amazon S3) URL that can be used to download the patch snapshot.',
    ),
  ),
  'Product?': type(ProductSchema).and(
    type('unknown').describe(
      'Returns the specific operating system (for example Windows Server 2012 or Amazon Linux 2015.09) on the managed node for the specified patch snapshot.',
    ),
  ),
})

export type GetDeployablePatchSnapshotForInstanceResult =
  typeof GetDeployablePatchSnapshotForInstanceResultSchema.infer

export const BaselineOverrideSchema = type({
  'OperatingSystem?': type(OperatingSystemSchema).and(
    type('unknown').describe('The operating system rule used by the patch baseline override.'),
  ),
  'GlobalFilters?': PatchFilterGroupSchema,
  'ApprovalRules?': PatchRuleGroupSchema,
  'ApprovedPatches?': type(PatchIdListSchema).and(
    type('unknown').describe(
      '<p>A list of explicitly approved patches for the baseline.</p> <p>For information about accepted formats for lists of approved patches and rejected patches, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager-approved-rejected-package-name-formats.html">About package name formats for approved and rejected patch lists</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
    ),
  ),
  'ApprovedPatchesComplianceLevel?': type(PatchComplianceLevelSchema).and(
    type('unknown').describe(
      'Defines the compliance level for approved patches. When an approved patch is reported as missing, this value describes the severity of the compliance violation.',
    ),
  ),
  'RejectedPatches?': type(PatchIdListSchema).and(
    type('unknown').describe(
      '<p>A list of explicitly rejected patches for the baseline.</p> <p>For information about accepted formats for lists of approved patches and rejected patches, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager-approved-rejected-package-name-formats.html">About package name formats for approved and rejected patch lists</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
    ),
  ),
  'RejectedPatchesAction?': type(PatchActionSchema).and(
    type('unknown').describe(
      'The action for Patch Manager to take on patches included in the <code>RejectedPackages</code> list. A patch can be allowed only if it is a dependency of another package, or blocked entirely along with packages that include it as a dependency.',
    ),
  ),
  'ApprovedPatchesEnableNonSecurity?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether the list of approved patches includes non-security updates that should be applied to the managed nodes. The default value is <code>false</code>. Applies to Linux managed nodes only.',
    ),
  ),
  'Sources?': type(PatchSourceListSchema).and(
    type('unknown').describe(
      'Information about the patches to use to update the managed nodes, including target operating systems and source repositories. Applies to Linux managed nodes only.',
    ),
  ),
}).describe('Defines the basic information about a patch baseline override.')

export type BaselineOverride = typeof BaselineOverrideSchema.infer

export const GetDeployablePatchSnapshotForInstanceRequestSchema = type({
  InstanceId: type(InstanceIdSchema).and(
    type('unknown').describe(
      'The ID of the managed node for which the appropriate patch snapshot should be retrieved.',
    ),
  ),
  SnapshotId: type(SnapshotIdSchema).and(
    type('unknown').describe(
      'The snapshot ID provided by the user when running <code>AWS-RunPatchBaseline</code>.',
    ),
  ),
  'BaselineOverride?': type(BaselineOverrideSchema).and(
    type('unknown').describe('Defines the basic information about a patch baseline override.'),
  ),
})

export type GetDeployablePatchSnapshotForInstanceRequest =
  typeof GetDeployablePatchSnapshotForInstanceRequestSchema.infer

export const UnsupportedFeatureRequiredExceptionSchema = type('unknown')

export type UnsupportedFeatureRequiredException =
  typeof UnsupportedFeatureRequiredExceptionSchema.infer

export const ContentLengthSchema = type('number.integer')

export type ContentLength = typeof ContentLengthSchema.infer

export const AttachmentHashSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type AttachmentHash = typeof AttachmentHashSchema.infer

export const AttachmentHashTypeSchema = type("'Sha256'")

export type AttachmentHashType = typeof AttachmentHashTypeSchema.infer

export const AttachmentUrlSchema = type('string')

export type AttachmentUrl = typeof AttachmentUrlSchema.infer

export const AttachmentContentSchema = type({
  'Name?': type(AttachmentNameSchema).and(type('unknown').describe('The name of an attachment.')),
  'Size?': type(ContentLengthSchema).and(
    type('unknown').describe('The size of an attachment in bytes.'),
  ),
  'Hash?': type(AttachmentHashSchema).and(
    type('unknown').describe('The cryptographic hash value of the document content.'),
  ),
  'HashType?': type(AttachmentHashTypeSchema).and(
    type('unknown').describe('The hash algorithm used to calculate the hash value.'),
  ),
  'Url?': type(AttachmentUrlSchema).and(
    type('unknown').describe('The URL location of the attachment content.'),
  ),
}).describe('A structure that includes attributes that describe a document attachment.')

export type AttachmentContent = typeof AttachmentContentSchema.infer

export const AttachmentContentListSchema = type(AttachmentContentSchema).array()

export type AttachmentContentList = typeof AttachmentContentListSchema.infer

export const GetDocumentResultSchema = type({
  'Name?': type(DocumentARNSchema).and(type('unknown').describe('The name of the SSM document.')),
  'CreatedDate?': type(DateTimeSchema).and(
    type('unknown').describe('The date the SSM document was created.'),
  ),
  'DisplayName?': type(DocumentDisplayNameSchema).and(
    type('unknown').describe(
      'The friendly name of the SSM document. This value can differ for each version of the document. If you want to update this value, see <a>UpdateDocument</a>.',
    ),
  ),
  'VersionName?': type(DocumentVersionNameSchema).and(
    type('unknown').describe(
      'The version of the artifact associated with the document. For example, "Release 12, Update 6". This value is unique across all versions of a document, and can\'t be changed.',
    ),
  ),
  'DocumentVersion?': type(DocumentVersionSchema).and(
    type('unknown').describe('The document version.'),
  ),
  'Status?': type(DocumentStatusSchema).and(
    type('unknown').describe(
      'The status of the SSM document, such as <code>Creating</code>, <code>Active</code>, <code>Updating</code>, <code>Failed</code>, and <code>Deleting</code>.',
    ),
  ),
  'StatusInformation?': type(DocumentStatusInformationSchema).and(
    type('unknown').describe(
      'A message returned by Amazon Web Services Systems Manager that explains the <code>Status</code> value. For example, a <code>Failed</code> status might be explained by the <code>StatusInformation</code> message, "The specified S3 bucket doesn\'t exist. Verify that the URL of the S3 bucket is correct."',
    ),
  ),
  'Content?': type(DocumentContentSchema).and(
    type('unknown').describe('The contents of the SSM document.'),
  ),
  'DocumentType?': type(DocumentTypeSchema).and(type('unknown').describe('The document type.')),
  'DocumentFormat?': type(DocumentFormatSchema).and(
    type('unknown').describe('The document format, either JSON or YAML.'),
  ),
  'Requires?': type(DocumentRequiresListSchema).and(
    type('unknown').describe(
      'A list of SSM documents required by a document. For example, an <code>ApplicationConfiguration</code> document requires an <code>ApplicationConfigurationSchema</code> document.',
    ),
  ),
  'AttachmentsContent?': type(AttachmentContentListSchema).and(
    type('unknown').describe(
      'A description of the document attachments, including names, locations, sizes, and so on.',
    ),
  ),
  'ReviewStatus?': type(ReviewStatusSchema).and(
    type('unknown').describe(
      '<p>The current review status of a new custom Systems Manager document (SSM document) created by a member of your organization, or of the latest version of an existing SSM document.</p> <p>Only one version of an SSM document can be in the APPROVED state at a time. When a new version is approved, the status of the previous version changes to REJECTED.</p> <p>Only one version of an SSM document can be in review, or PENDING, at a time.</p>',
    ),
  ),
})

export type GetDocumentResult = typeof GetDocumentResultSchema.infer

export const GetDocumentRequestSchema = type({
  Name: type(DocumentARNSchema).and(type('unknown').describe('The name of the SSM document.')),
  'VersionName?': type(DocumentVersionNameSchema).and(
    type('unknown').describe(
      'An optional field specifying the version of the artifact associated with the document. For example, "Release 12, Update 6". This value is unique across all versions of a document and can\'t be changed.',
    ),
  ),
  'DocumentVersion?': type(DocumentVersionSchema).and(
    type('unknown').describe('The document version for which you want information.'),
  ),
  'DocumentFormat?': type(DocumentFormatSchema).and(
    type('unknown').describe(
      'Returns the document in the specified format. The document format can be either JSON or YAML. JSON is the default format.',
    ),
  ),
})

export type GetDocumentRequest = typeof GetDocumentRequestSchema.infer

export const InventoryResultEntityIdSchema = type('string')

export type InventoryResultEntityId = typeof InventoryResultEntityIdSchema.infer

export const InventoryItemCaptureTimeSchema = type('string').and(
  /^(20)[0-9][0-9]-(0[1-9]|1[012])-([12][0-9]|3[01]|0[1-9])(T)(2[0-3]|[0-1][0-9])(:[0-5][0-9])(:[0-5][0-9])(Z)$/,
)

export type InventoryItemCaptureTime = typeof InventoryItemCaptureTimeSchema.infer

export const InventoryItemContentHashSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type InventoryItemContentHash = typeof InventoryItemContentHashSchema.infer

export const InventoryItemEntrySchema = type({ '[string]': AttributeValueSchema })

export type InventoryItemEntry = typeof InventoryItemEntrySchema.infer

export const InventoryItemEntryListSchema = type(type(InventoryItemEntrySchema).array()).and(
  type('0 <= unknown[] <= 10000'),
)

export type InventoryItemEntryList = typeof InventoryItemEntryListSchema.infer

export const InventoryResultItemSchema = type({
  TypeName: type(InventoryItemTypeNameSchema).and(
    type('unknown').describe('The name of the inventory result item type.'),
  ),
  SchemaVersion: type(InventoryItemSchemaVersionSchema).and(
    type('unknown').describe('The schema version for the inventory result item/'),
  ),
  'CaptureTime?': type(InventoryItemCaptureTimeSchema).and(
    type('unknown').describe('The time inventory item data was captured.'),
  ),
  'ContentHash?': type(InventoryItemContentHashSchema).and(
    type('unknown').describe(
      "MD5 hash of the inventory item type contents. The content hash is used to determine whether to update inventory information. The PutInventory API doesn't update the inventory item type contents if the MD5 hash hasn't changed since last update. ",
    ),
  ),
  Content: type(InventoryItemEntryListSchema).and(
    type('unknown').describe(
      'Contains all the inventory data of the item type. Results include attribute names and values. ',
    ),
  ),
}).describe('The inventory result item.')

export type InventoryResultItem = typeof InventoryResultItemSchema.infer

export const InventoryResultItemMapSchema = type({ '[string]': InventoryResultItemSchema })

export type InventoryResultItemMap = typeof InventoryResultItemMapSchema.infer

export const InventoryResultEntitySchema = type({
  'Id?': type(InventoryResultEntityIdSchema).and(
    type('unknown').describe(
      'ID of the inventory result entity. For example, for managed node inventory the result will be the managed node ID. For EC2 instance inventory, the result will be the instance ID. ',
    ),
  ),
  'Data?': type(InventoryResultItemMapSchema).and(
    type('unknown').describe('The data section in the inventory result entity JSON.'),
  ),
}).describe('Inventory query results.')

export type InventoryResultEntity = typeof InventoryResultEntitySchema.infer

export const InventoryResultEntityListSchema = type(InventoryResultEntitySchema).array()

export type InventoryResultEntityList = typeof InventoryResultEntityListSchema.infer

export const GetInventoryResultSchema = type({
  'Entities?': type(InventoryResultEntityListSchema).and(
    type('unknown').describe(
      'Collection of inventory entities such as a collection of managed node inventory. ',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
    ),
  ),
})

export type GetInventoryResult = typeof GetInventoryResultSchema.infer

export const InventoryFilterKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type InventoryFilterKey = typeof InventoryFilterKeySchema.infer

export const InventoryFilterValueSchema = type('string')

export type InventoryFilterValue = typeof InventoryFilterValueSchema.infer

export const InventoryFilterValueListSchema = type(type(InventoryFilterValueSchema).array()).and(
  type('1 <= unknown[] <= 40'),
)

export type InventoryFilterValueList = typeof InventoryFilterValueListSchema.infer

export const InventoryQueryOperatorTypeSchema = type(
  "'Equal' | 'NotEqual' | 'BeginWith' | 'LessThan' | 'GreaterThan' | 'Exists'",
)

export type InventoryQueryOperatorType = typeof InventoryQueryOperatorTypeSchema.infer

export const InventoryFilterSchema = type({
  Key: type(InventoryFilterKeySchema).and(type('unknown').describe('The name of the filter key.')),
  Values: type(InventoryFilterValueListSchema).and(
    type('unknown').describe(
      'Inventory filter values. Example: inventory filter where managed node IDs are specified as values <code>Key=AWS:InstanceInformation.InstanceId,Values= i-a12b3c4d5e6g, i-1a2b3c4d5e6,Type=Equal</code>. ',
    ),
  ),
  'Type?': type(InventoryQueryOperatorTypeSchema).and(
    type('unknown').describe(
      '<p>The type of filter.</p> <note> <p>The <code>Exists</code> filter must be used with aggregators. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-inventory-aggregate.html">Aggregating inventory data</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> </note>',
    ),
  ),
}).describe('One or more filters. Use a filter to return a more specific list of results.')

export type InventoryFilter = typeof InventoryFilterSchema.infer

export const InventoryFilterListSchema = type(type(InventoryFilterSchema).array()).and(
  type('1 <= unknown[] <= 5'),
)

export type InventoryFilterList = typeof InventoryFilterListSchema.infer

export const InventoryAggregatorExpressionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type InventoryAggregatorExpression = typeof InventoryAggregatorExpressionSchema.infer

export const InventoryGroupNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type InventoryGroupName = typeof InventoryGroupNameSchema.infer

export const InventoryGroupSchema = type({
  Name: type(InventoryGroupNameSchema).and(type('unknown').describe('The name of the group.')),
  Filters: type(InventoryFilterListSchema).and(
    type('unknown').describe(
      "Filters define the criteria for the group. The <code>matchingCount</code> field displays the number of resources that match the criteria. The <code>notMatchingCount</code> field displays the number of resources that don't match the criteria. ",
    ),
  ),
}).describe(
  "A user-defined set of one or more filters on which to aggregate inventory data. Groups return a count of resources that match and don't match the specified criteria.",
)

export type InventoryGroup = typeof InventoryGroupSchema.infer

export const InventoryGroupListSchema = type(type(InventoryGroupSchema).array()).and(
  type('1 <= unknown[] <= 15'),
)

export type InventoryGroupList = typeof InventoryGroupListSchema.infer

export const InventoryAggregatorListSchema = scope({
  InventoryAggregatorExpressionSchema: InventoryAggregatorExpressionSchema,
  InventoryGroupListSchema: InventoryGroupListSchema,
  InventoryAggregatorSchema: [
    {
      'Expression?': [
        'InventoryAggregatorExpressionSchema',
        '&',
        ['unknown', '@', 'The inventory type and attribute name for aggregation.'],
      ],
      'Aggregators?': [
        'InventoryAggregatorListSchema',
        '&',
        ['unknown', '@', 'Nested aggregators to further refine aggregation for an inventory type.'],
      ],
      'Groups?': [
        'InventoryGroupListSchema',
        '&',
        [
          'unknown',
          '@',
          "A user-defined set of one or more filters on which to aggregate inventory data. Groups return a count of resources that match and don't match the specified criteria.",
        ],
      ],
    },
    '@',
    'Specifies the inventory type and attribute for the aggregation execution.',
  ],
  InventoryAggregatorListSchema: ['InventoryAggregatorSchema[]', '&', '1 <= unknown[] <= 10'],
}).export().InventoryAggregatorListSchema

export type InventoryAggregatorList = typeof InventoryAggregatorListSchema.infer

export const InventoryAggregatorSchema = scope({
  InventoryAggregatorExpressionSchema: InventoryAggregatorExpressionSchema,
  InventoryGroupListSchema: InventoryGroupListSchema,
  InventoryAggregatorSchema: [
    {
      'Expression?': [
        'InventoryAggregatorExpressionSchema',
        '&',
        ['unknown', '@', 'The inventory type and attribute name for aggregation.'],
      ],
      'Aggregators?': [
        'InventoryAggregatorListSchema',
        '&',
        ['unknown', '@', 'Nested aggregators to further refine aggregation for an inventory type.'],
      ],
      'Groups?': [
        'InventoryGroupListSchema',
        '&',
        [
          'unknown',
          '@',
          "A user-defined set of one or more filters on which to aggregate inventory data. Groups return a count of resources that match and don't match the specified criteria.",
        ],
      ],
    },
    '@',
    'Specifies the inventory type and attribute for the aggregation execution.',
  ],
  InventoryAggregatorListSchema: ['InventoryAggregatorSchema[]', '&', '1 <= unknown[] <= 10'],
}).export().InventoryAggregatorSchema

export type InventoryAggregator = typeof InventoryAggregatorSchema.infer

export const ResultAttributeSchema = type({
  TypeName: type(InventoryItemTypeNameSchema).and(
    type('unknown').describe(
      'Name of the inventory item type. Valid value: <code>AWS:InstanceInformation</code>. Default Value: <code>AWS:InstanceInformation</code>.',
    ),
  ),
}).describe('The inventory item result attribute.')

export type ResultAttribute = typeof ResultAttributeSchema.infer

export const ResultAttributeListSchema = type(type(ResultAttributeSchema).array()).and(
  type('unknown[] == 1'),
)

export type ResultAttributeList = typeof ResultAttributeListSchema.infer

export const GetInventoryRequestSchema = type({
  'Filters?': type(InventoryFilterListSchema).and(
    type('unknown').describe(
      'One or more filters. Use a filter to return a more specific list of results.',
    ),
  ),
  'Aggregators?': type(InventoryAggregatorListSchema).and(
    type('unknown').describe(
      'Returns counts of inventory types based on one or more expressions. For example, if you aggregate by using an expression that uses the <code>AWS:InstanceInformation.PlatformType</code> type, you can see a count of how many Windows and Linux managed nodes exist in your inventoried fleet.',
    ),
  ),
  'ResultAttributes?': type(ResultAttributeListSchema).and(
    type('unknown').describe('The list of inventory item types to return.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
    ),
  ),
})

export type GetInventoryRequest = typeof GetInventoryRequestSchema.infer

export const InvalidInventoryGroupExceptionSchema = type('unknown')

export type InvalidInventoryGroupException = typeof InvalidInventoryGroupExceptionSchema.infer

export const InvalidAggregatorExceptionSchema = type('unknown')

export type InvalidAggregatorException = typeof InvalidAggregatorExceptionSchema.infer

export const InvalidResultAttributeExceptionSchema = type('unknown')

export type InvalidResultAttributeException = typeof InvalidResultAttributeExceptionSchema.infer

export const InventoryItemAttributeNameSchema = type('string')

export type InventoryItemAttributeName = typeof InventoryItemAttributeNameSchema.infer

export const InventoryAttributeDataTypeSchema = type("'string' | 'number'")

export type InventoryAttributeDataType = typeof InventoryAttributeDataTypeSchema.infer

export const InventoryItemAttributeSchema = type({
  Name: type(InventoryItemAttributeNameSchema).and(
    type('unknown').describe('Name of the inventory item attribute.'),
  ),
  DataType: type(InventoryAttributeDataTypeSchema).and(
    type('unknown').describe('The data type of the inventory item attribute. '),
  ),
}).describe(
  'Attributes are the entries within the inventory item content. It contains name and value.',
)

export type InventoryItemAttribute = typeof InventoryItemAttributeSchema.infer

export const InventoryItemAttributeListSchema = type(
  type(InventoryItemAttributeSchema).array(),
).and(type('1 <= unknown[] <= 50'))

export type InventoryItemAttributeList = typeof InventoryItemAttributeListSchema.infer

export const InventoryTypeDisplayNameSchema = type('string')

export type InventoryTypeDisplayName = typeof InventoryTypeDisplayNameSchema.infer

export const InventoryItemSchemaSchema = type({
  TypeName: type(InventoryItemTypeNameSchema).and(
    type('unknown').describe(
      'The name of the inventory type. Default inventory item type names start with Amazon Web Services. Custom inventory type names will start with Custom. Default inventory item types include the following: <code>AWS:AWSComponent</code>, <code>AWS:Application</code>, <code>AWS:InstanceInformation</code>, <code>AWS:Network</code>, and <code>AWS:WindowsUpdate</code>.',
    ),
  ),
  'Version?': type(InventoryItemSchemaVersionSchema).and(
    type('unknown').describe('The schema version for the inventory item.'),
  ),
  Attributes: type(InventoryItemAttributeListSchema).and(
    type('unknown').describe(
      'The schema attributes for inventory. This contains data type and attribute name.',
    ),
  ),
  'DisplayName?': type(InventoryTypeDisplayNameSchema).and(
    type('unknown').describe(
      'The alias name of the inventory type. The alias name is used for display purposes.',
    ),
  ),
}).describe(
  'The inventory item schema definition. Users can use this to compose inventory query filters.',
)

export type InventoryItemSchema = typeof InventoryItemSchemaSchema.infer

export const InventoryItemSchemaResultListSchema = type(InventoryItemSchemaSchema).array()

export type InventoryItemSchemaResultList = typeof InventoryItemSchemaResultListSchema.infer

export const GetInventorySchemaResultSchema = type({
  'Schemas?': type(InventoryItemSchemaResultListSchema).and(
    type('unknown').describe('Inventory schemas returned by the request.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
    ),
  ),
})

export type GetInventorySchemaResult = typeof GetInventorySchemaResultSchema.infer

export const InventoryItemTypeNameFilterSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type InventoryItemTypeNameFilter = typeof InventoryItemTypeNameFilterSchema.infer

export const GetInventorySchemaMaxResultsSchema = type(
  'number.integer >= 50 & number.integer <= 200',
)

export type GetInventorySchemaMaxResults = typeof GetInventorySchemaMaxResultsSchema.infer

export const AggregatorSchemaOnlySchema = type('boolean')

export type AggregatorSchemaOnly = typeof AggregatorSchemaOnlySchema.infer

export const IsSubTypeSchemaSchema = type('boolean')

export type IsSubTypeSchema = typeof IsSubTypeSchemaSchema.infer

export const GetInventorySchemaRequestSchema = type({
  'TypeName?': type(InventoryItemTypeNameFilterSchema).and(
    type('unknown').describe('The type of inventory item to return.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
  'MaxResults?': type(GetInventorySchemaMaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
    ),
  ),
  'Aggregator?': type(AggregatorSchemaOnlySchema).and(
    type('unknown').describe(
      'Returns inventory schemas that support aggregation. For example, this call returns the <code>AWS:InstanceInformation</code> type, because it supports aggregation based on the <code>PlatformName</code>, <code>PlatformType</code>, and <code>PlatformVersion</code> attributes.',
    ),
  ),
  'SubType?': type(IsSubTypeSchemaSchema).and(
    type('unknown').describe('Returns the sub-type schema for a specified inventory type.'),
  ),
})

export type GetInventorySchemaRequest = typeof GetInventorySchemaRequestSchema.infer

export const GetMaintenanceWindowResultSchema = type({
  'WindowId?': type(MaintenanceWindowIdSchema).and(
    type('unknown').describe('The ID of the created maintenance window.'),
  ),
  'Name?': type(MaintenanceWindowNameSchema).and(
    type('unknown').describe('The name of the maintenance window.'),
  ),
  'Description?': type(MaintenanceWindowDescriptionSchema).and(
    type('unknown').describe('The description of the maintenance window.'),
  ),
  'StartDate?': type(MaintenanceWindowStringDateTimeSchema).and(
    type('unknown').describe(
      "The date and time, in ISO-8601 Extended format, for when the maintenance window is scheduled to become active. The maintenance window won't run before this specified time.",
    ),
  ),
  'EndDate?': type(MaintenanceWindowStringDateTimeSchema).and(
    type('unknown').describe(
      "The date and time, in ISO-8601 Extended format, for when the maintenance window is scheduled to become inactive. The maintenance window won't run after this specified time.",
    ),
  ),
  'Schedule?': type(MaintenanceWindowScheduleSchema).and(
    type('unknown').describe(
      'The schedule of the maintenance window in the form of a cron or rate expression.',
    ),
  ),
  'ScheduleTimezone?': type(MaintenanceWindowTimezoneSchema).and(
    type('unknown').describe(
      'The time zone that the scheduled maintenance window executions are based on, in Internet Assigned Numbers Authority (IANA) format. For example: "America/Los_Angeles", "UTC", or "Asia/Seoul". For more information, see the <a href="https://www.iana.org/time-zones">Time Zone Database</a> on the IANA website.',
    ),
  ),
  'ScheduleOffset?': type(MaintenanceWindowOffsetSchema).and(
    type('unknown').describe(
      'The number of days to wait to run a maintenance window after the scheduled cron expression date and time.',
    ),
  ),
  'NextExecutionTime?': type(MaintenanceWindowStringDateTimeSchema).and(
    type('unknown').describe(
      'The next time the maintenance window will actually run, taking into account any specified times for the maintenance window to become active or inactive.',
    ),
  ),
  'Duration?': type(MaintenanceWindowDurationHoursSchema).and(
    type('unknown').describe('The duration of the maintenance window in hours.'),
  ),
  'Cutoff?': type(MaintenanceWindowCutoffSchema).and(
    type('unknown').describe(
      'The number of hours before the end of the maintenance window that Amazon Web Services Systems Manager stops scheduling new tasks for execution.',
    ),
  ),
  'AllowUnassociatedTargets?': type(MaintenanceWindowAllowUnassociatedTargetsSchema).and(
    type('unknown').describe(
      'Whether targets must be registered with the maintenance window before tasks can be defined for those targets.',
    ),
  ),
  'Enabled?': type(MaintenanceWindowEnabledSchema).and(
    type('unknown').describe('Indicates whether the maintenance window is enabled.'),
  ),
  'CreatedDate?': type(DateTimeSchema).and(
    type('unknown').describe('The date the maintenance window was created.'),
  ),
  'ModifiedDate?': type(DateTimeSchema).and(
    type('unknown').describe('The date the maintenance window was last modified.'),
  ),
})

export type GetMaintenanceWindowResult = typeof GetMaintenanceWindowResultSchema.infer

export const GetMaintenanceWindowRequestSchema = type({
  WindowId: type(MaintenanceWindowIdSchema).and(
    type('unknown').describe(
      'The ID of the maintenance window for which you want to retrieve information.',
    ),
  ),
})

export type GetMaintenanceWindowRequest = typeof GetMaintenanceWindowRequestSchema.infer

export const MaintenanceWindowExecutionTaskIdListSchema = type(
  MaintenanceWindowExecutionTaskIdSchema,
).array()

export type MaintenanceWindowExecutionTaskIdList =
  typeof MaintenanceWindowExecutionTaskIdListSchema.infer

export const GetMaintenanceWindowExecutionResultSchema = type({
  'WindowExecutionId?': type(MaintenanceWindowExecutionIdSchema).and(
    type('unknown').describe('The ID of the maintenance window execution.'),
  ),
  'TaskIds?': type(MaintenanceWindowExecutionTaskIdListSchema).and(
    type('unknown').describe(
      'The ID of the task executions from the maintenance window execution.',
    ),
  ),
  'Status?': type(MaintenanceWindowExecutionStatusSchema).and(
    type('unknown').describe('The status of the maintenance window execution.'),
  ),
  'StatusDetails?': type(MaintenanceWindowExecutionStatusDetailsSchema).and(
    type('unknown').describe(
      'The details explaining the status. Not available for all status values.',
    ),
  ),
  'StartTime?': type(DateTimeSchema).and(
    type('unknown').describe('The time the maintenance window started running.'),
  ),
  'EndTime?': type(DateTimeSchema).and(
    type('unknown').describe('The time the maintenance window finished running.'),
  ),
})

export type GetMaintenanceWindowExecutionResult =
  typeof GetMaintenanceWindowExecutionResultSchema.infer

export const GetMaintenanceWindowExecutionRequestSchema = type({
  WindowExecutionId: type(MaintenanceWindowExecutionIdSchema).and(
    type('unknown').describe('The ID of the maintenance window execution that includes the task.'),
  ),
})

export type GetMaintenanceWindowExecutionRequest =
  typeof GetMaintenanceWindowExecutionRequestSchema.infer

export const MaintenanceWindowTaskParametersListSchema = type(
  MaintenanceWindowTaskParametersSchema,
).array()

export type MaintenanceWindowTaskParametersList =
  typeof MaintenanceWindowTaskParametersListSchema.infer

export const GetMaintenanceWindowExecutionTaskResultSchema = type({
  'WindowExecutionId?': type(MaintenanceWindowExecutionIdSchema).and(
    type('unknown').describe('The ID of the maintenance window execution that includes the task.'),
  ),
  'TaskExecutionId?': type(MaintenanceWindowExecutionTaskIdSchema).and(
    type('unknown').describe(
      'The ID of the specific task execution in the maintenance window task that was retrieved.',
    ),
  ),
  'TaskArn?': type(MaintenanceWindowTaskArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the task that ran.'),
  ),
  'ServiceRole?': type(ServiceRoleSchema).and(
    type('unknown').describe('The role that was assumed when running the task.'),
  ),
  'Type?': type(MaintenanceWindowTaskTypeSchema).and(
    type('unknown').describe('The type of task that was run.'),
  ),
  'TaskParameters?': type(MaintenanceWindowTaskParametersListSchema).and(
    type('unknown').describe(
      '<p>The parameters passed to the task when it was run.</p> <note> <p> <code>TaskParameters</code> has been deprecated. To specify parameters to pass to a task when it runs, instead use the <code>Parameters</code> option in the <code>TaskInvocationParameters</code> structure. For information about how Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> </note> <p>The map has the following format:</p> <ul> <li> <p> <code>Key</code>: string, between 1 and 255 characters</p> </li> <li> <p> <code>Value</code>: an array of strings, each between 1 and 255 characters</p> </li> </ul>',
    ),
  ),
  'Priority?': type(MaintenanceWindowTaskPrioritySchema).and(
    type('unknown').describe('The priority of the task.'),
  ),
  'MaxConcurrency?': type(MaxConcurrencySchema).and(
    type('unknown').describe(
      'The defined maximum number of task executions that could be run in parallel.',
    ),
  ),
  'MaxErrors?': type(MaxErrorsSchema).and(
    type('unknown').describe(
      'The defined maximum number of task execution errors allowed before scheduling of the task execution would have been stopped.',
    ),
  ),
  'Status?': type(MaintenanceWindowExecutionStatusSchema).and(
    type('unknown').describe('The status of the task.'),
  ),
  'StatusDetails?': type(MaintenanceWindowExecutionStatusDetailsSchema).and(
    type('unknown').describe(
      'The details explaining the status. Not available for all status values.',
    ),
  ),
  'StartTime?': type(DateTimeSchema).and(
    type('unknown').describe('The time the task execution started.'),
  ),
  'EndTime?': type(DateTimeSchema).and(
    type('unknown').describe('The time the task execution completed.'),
  ),
  'AlarmConfiguration?': type(AlarmConfigurationSchema).and(
    type('unknown').describe(
      'The details for the CloudWatch alarm you applied to your maintenance window task.',
    ),
  ),
  'TriggeredAlarms?': type(AlarmStateInformationListSchema).and(
    type('unknown').describe(
      'The CloudWatch alarms that were invoked by the maintenance window task.',
    ),
  ),
})

export type GetMaintenanceWindowExecutionTaskResult =
  typeof GetMaintenanceWindowExecutionTaskResultSchema.infer

export const GetMaintenanceWindowExecutionTaskRequestSchema = type({
  WindowExecutionId: type(MaintenanceWindowExecutionIdSchema).and(
    type('unknown').describe('The ID of the maintenance window execution that includes the task.'),
  ),
  TaskId: type(MaintenanceWindowExecutionTaskIdSchema).and(
    type('unknown').describe(
      'The ID of the specific task execution in the maintenance window task that should be retrieved.',
    ),
  ),
})

export type GetMaintenanceWindowExecutionTaskRequest =
  typeof GetMaintenanceWindowExecutionTaskRequestSchema.infer

export const GetMaintenanceWindowExecutionTaskInvocationResultSchema = type({
  'WindowExecutionId?': type(MaintenanceWindowExecutionIdSchema).and(
    type('unknown').describe('The maintenance window execution ID.'),
  ),
  'TaskExecutionId?': type(MaintenanceWindowExecutionTaskIdSchema).and(
    type('unknown').describe('The task execution ID.'),
  ),
  'InvocationId?': type(MaintenanceWindowExecutionTaskInvocationIdSchema).and(
    type('unknown').describe('The invocation ID.'),
  ),
  'ExecutionId?': type(MaintenanceWindowExecutionTaskExecutionIdSchema).and(
    type('unknown').describe('The execution ID.'),
  ),
  'TaskType?': type(MaintenanceWindowTaskTypeSchema).and(
    type('unknown').describe('Retrieves the task type for a maintenance window.'),
  ),
  'Parameters?': type(MaintenanceWindowExecutionTaskInvocationParametersSchema).and(
    type('unknown').describe('The parameters used at the time that the task ran.'),
  ),
  'Status?': type(MaintenanceWindowExecutionStatusSchema).and(
    type('unknown').describe('The task status for an invocation.'),
  ),
  'StatusDetails?': type(MaintenanceWindowExecutionStatusDetailsSchema).and(
    type('unknown').describe(
      'The details explaining the status. Details are only available for certain status values.',
    ),
  ),
  'StartTime?': type(DateTimeSchema).and(
    type('unknown').describe('The time that the task started running on the target.'),
  ),
  'EndTime?': type(DateTimeSchema).and(
    type('unknown').describe('The time that the task finished running on the target.'),
  ),
  'OwnerInformation?': type(OwnerInformationSchema).and(
    type('unknown').describe(
      'User-provided value to be included in any Amazon CloudWatch Events or Amazon EventBridge events raised while running tasks for these targets in this maintenance window.',
    ),
  ),
  'WindowTargetId?': type(MaintenanceWindowTaskTargetIdSchema).and(
    type('unknown').describe('The maintenance window target ID.'),
  ),
})

export type GetMaintenanceWindowExecutionTaskInvocationResult =
  typeof GetMaintenanceWindowExecutionTaskInvocationResultSchema.infer

export const GetMaintenanceWindowExecutionTaskInvocationRequestSchema = type({
  WindowExecutionId: type(MaintenanceWindowExecutionIdSchema).and(
    type('unknown').describe(
      'The ID of the maintenance window execution for which the task is a part.',
    ),
  ),
  TaskId: type(MaintenanceWindowExecutionTaskIdSchema).and(
    type('unknown').describe(
      'The ID of the specific task in the maintenance window task that should be retrieved. ',
    ),
  ),
  InvocationId: type(MaintenanceWindowExecutionTaskInvocationIdSchema).and(
    type('unknown').describe('The invocation ID to retrieve.'),
  ),
})

export type GetMaintenanceWindowExecutionTaskInvocationRequest =
  typeof GetMaintenanceWindowExecutionTaskInvocationRequestSchema.infer

export const NotificationArnSchema = type('string')

export type NotificationArn = typeof NotificationArnSchema.infer

export const NotificationEventSchema = type(
  "'All' | 'InProgress' | 'Success' | 'TimedOut' | 'Cancelled' | 'Failed'",
)

export type NotificationEvent = typeof NotificationEventSchema.infer

export const NotificationEventListSchema = type(NotificationEventSchema).array()

export type NotificationEventList = typeof NotificationEventListSchema.infer

export const NotificationTypeSchema = type("'Command' | 'Invocation'")

export type NotificationType = typeof NotificationTypeSchema.infer

export const NotificationConfigSchema = type({
  'NotificationArn?': type(NotificationArnSchema).and(
    type('unknown').describe(
      'An Amazon Resource Name (ARN) for an Amazon Simple Notification Service (Amazon SNS) topic. Run Command pushes notifications about command status changes to this topic.',
    ),
  ),
  'NotificationEvents?': type(NotificationEventListSchema).and(
    type('unknown').describe(
      'The different events for which you can receive notifications. To learn more about these events, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/monitoring-sns-notifications.html">Monitoring Systems Manager status changes using Amazon SNS notifications</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
    ),
  ),
  'NotificationType?': type(NotificationTypeSchema).and(
    type('unknown').describe(
      '<p>The type of notification.</p> <ul> <li> <p> <code>Command</code>: Receive notification when the status of a command changes.</p> </li> <li> <p> <code>Invocation</code>: For commands sent to multiple managed nodes, receive notification on a per-node basis when the status of a command changes. </p> </li> </ul>',
    ),
  ),
}).describe('Configurations for sending notifications.')

export type NotificationConfig = typeof NotificationConfigSchema.infer

export const TimeoutSecondsSchema = type('number.integer >= 30 & number.integer <= 2592000')

export type TimeoutSeconds = typeof TimeoutSecondsSchema.infer

export const MaintenanceWindowRunCommandParametersSchema = type({
  'Comment?': type(CommentSchema).and(
    type('unknown').describe('Information about the commands to run.'),
  ),
  'CloudWatchOutputConfig?': CloudWatchOutputConfigSchema,
  'DocumentHash?': type(DocumentHashSchema).and(
    type('unknown').describe(
      'The SHA-256 or SHA-1 hash created by the system when the document was created. SHA-1 hashes have been deprecated.',
    ),
  ),
  'DocumentHashType?': type(DocumentHashTypeSchema).and(
    type('unknown').describe('SHA-256 or SHA-1. SHA-1 hashes have been deprecated.'),
  ),
  'DocumentVersion?': type(DocumentVersionSchema).and(
    type('unknown').describe(
      '<p>The Amazon Web Services Systems Manager document (SSM document) version to use in the request. You can specify <code>$DEFAULT</code>, <code>$LATEST</code>, or a specific version number. If you run commands by using the Amazon Web Services CLI, then you must escape the first two options by using a backslash. If you specify a version number, then you don\'t need to use the backslash. For example:</p> <p> <code>--document-version "\\$DEFAULT"</code> </p> <p> <code>--document-version "\\$LATEST"</code> </p> <p> <code>--document-version "3"</code> </p>',
    ),
  ),
  'NotificationConfig?': type(NotificationConfigSchema).and(
    type('unknown').describe(
      'Configurations for sending notifications about command status changes on a per-managed node basis.',
    ),
  ),
  'OutputS3BucketName?': type(S3BucketNameSchema).and(
    type('unknown').describe('The name of the Amazon Simple Storage Service (Amazon S3) bucket.'),
  ),
  'OutputS3KeyPrefix?': type(S3KeyPrefixSchema).and(
    type('unknown').describe('The S3 bucket subfolder.'),
  ),
  'Parameters?': type(ParametersSchema).and(
    type('unknown').describe('The parameters for the <code>RUN_COMMAND</code> task execution.'),
  ),
  'ServiceRoleArn?': type(ServiceRoleSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) service role to use to publish Amazon Simple Notification Service (Amazon SNS) notifications for maintenance window Run Command tasks.',
    ),
  ),
  'TimeoutSeconds?': type(TimeoutSecondsSchema).and(
    type('unknown').describe(
      "If this time is reached and the command hasn't already started running, it doesn't run.",
    ),
  ),
}).describe(
  '<p>The parameters for a <code>RUN_COMMAND</code> task type.</p> <p>For information about specifying and updating task parameters, see <a>RegisterTaskWithMaintenanceWindow</a> and <a>UpdateMaintenanceWindowTask</a>.</p> <note> <p> <code>LoggingInfo</code> has been deprecated. To specify an Amazon Simple Storage Service (Amazon S3) bucket to contain logs, instead use the <code>OutputS3BucketName</code> and <code>OutputS3KeyPrefix</code> options in the <code>TaskInvocationParameters</code> structure. For information about how Amazon Web Services Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> <p> <code>TaskParameters</code> has been deprecated. To specify parameters to pass to a task when it runs, instead use the <code>Parameters</code> option in the <code>TaskInvocationParameters</code> structure. For information about how Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> <p>For <code>RUN_COMMAND</code> tasks, Systems Manager uses specified values for <code>TaskParameters</code> and <code>LoggingInfo</code> only if no values are specified for <code>TaskInvocationParameters</code>. </p> </note>',
)

export type MaintenanceWindowRunCommandParameters =
  typeof MaintenanceWindowRunCommandParametersSchema.infer

export const MaintenanceWindowAutomationParametersSchema = type({
  'DocumentVersion?': type(DocumentVersionSchema).and(
    type('unknown').describe('The version of an Automation runbook to use during task execution.'),
  ),
  'Parameters?': type(AutomationParameterMapSchema).and(
    type('unknown').describe(
      '<p>The parameters for the <code>AUTOMATION</code> task.</p> <p>For information about specifying and updating task parameters, see <a>RegisterTaskWithMaintenanceWindow</a> and <a>UpdateMaintenanceWindowTask</a>.</p> <note> <p> <code>LoggingInfo</code> has been deprecated. To specify an Amazon Simple Storage Service (Amazon S3) bucket to contain logs, instead use the <code>OutputS3BucketName</code> and <code>OutputS3KeyPrefix</code> options in the <code>TaskInvocationParameters</code> structure. For information about how Amazon Web Services Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> <p> <code>TaskParameters</code> has been deprecated. To specify parameters to pass to a task when it runs, instead use the <code>Parameters</code> option in the <code>TaskInvocationParameters</code> structure. For information about how Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> <p>For <code>AUTOMATION</code> task types, Amazon Web Services Systems Manager ignores any values specified for these parameters.</p> </note>',
    ),
  ),
}).describe('The parameters for an <code>AUTOMATION</code> task type.')

export type MaintenanceWindowAutomationParameters =
  typeof MaintenanceWindowAutomationParametersSchema.infer

export const MaintenanceWindowStepFunctionsInputSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
)

export type MaintenanceWindowStepFunctionsInput =
  typeof MaintenanceWindowStepFunctionsInputSchema.infer

export const MaintenanceWindowStepFunctionsNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))

export type MaintenanceWindowStepFunctionsName =
  typeof MaintenanceWindowStepFunctionsNameSchema.infer

export const MaintenanceWindowStepFunctionsParametersSchema = type({
  'Input?': type(MaintenanceWindowStepFunctionsInputSchema).and(
    type('unknown').describe('The inputs for the <code>STEP_FUNCTIONS</code> task.'),
  ),
  'Name?': type(MaintenanceWindowStepFunctionsNameSchema).and(
    type('unknown').describe('The name of the <code>STEP_FUNCTIONS</code> task.'),
  ),
}).describe(
  '<p>The parameters for a <code>STEP_FUNCTIONS</code> task.</p> <p>For information about specifying and updating task parameters, see <a>RegisterTaskWithMaintenanceWindow</a> and <a>UpdateMaintenanceWindowTask</a>.</p> <note> <p> <code>LoggingInfo</code> has been deprecated. To specify an Amazon Simple Storage Service (Amazon S3) bucket to contain logs, instead use the <code>OutputS3BucketName</code> and <code>OutputS3KeyPrefix</code> options in the <code>TaskInvocationParameters</code> structure. For information about how Amazon Web Services Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> <p> <code>TaskParameters</code> has been deprecated. To specify parameters to pass to a task when it runs, instead use the <code>Parameters</code> option in the <code>TaskInvocationParameters</code> structure. For information about how Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> <p>For Step Functions tasks, Systems Manager ignores any values specified for <code>TaskParameters</code> and <code>LoggingInfo</code>.</p> </note>',
)

export type MaintenanceWindowStepFunctionsParameters =
  typeof MaintenanceWindowStepFunctionsParametersSchema.infer

export const MaintenanceWindowLambdaClientContextSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 8000 || ctx.mustBe('at most 8000 characters'))

export type MaintenanceWindowLambdaClientContext =
  typeof MaintenanceWindowLambdaClientContextSchema.infer

export const MaintenanceWindowLambdaQualifierSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type MaintenanceWindowLambdaQualifier = typeof MaintenanceWindowLambdaQualifierSchema.infer

export const MaintenanceWindowLambdaPayloadSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
)

export type MaintenanceWindowLambdaPayload = typeof MaintenanceWindowLambdaPayloadSchema.infer

export const MaintenanceWindowLambdaParametersSchema = type({
  'ClientContext?': type(MaintenanceWindowLambdaClientContextSchema).and(
    type('unknown').describe(
      'Pass client-specific information to the Lambda function that you are invoking. You can then process the client information in your Lambda function as you choose through the context variable.',
    ),
  ),
  'Qualifier?': type(MaintenanceWindowLambdaQualifierSchema).and(
    type('unknown').describe(
      '(Optional) Specify an Lambda function version or alias name. If you specify a function version, the operation uses the qualified function Amazon Resource Name (ARN) to invoke a specific Lambda function. If you specify an alias name, the operation uses the alias ARN to invoke the Lambda function version to which the alias points.',
    ),
  ),
  'Payload?': type(MaintenanceWindowLambdaPayloadSchema).and(
    type('unknown').describe('JSON to provide to your Lambda function as input.'),
  ),
}).describe(
  '<p>The parameters for a <code>LAMBDA</code> task type.</p> <p>For information about specifying and updating task parameters, see <a>RegisterTaskWithMaintenanceWindow</a> and <a>UpdateMaintenanceWindowTask</a>.</p> <note> <p> <code>LoggingInfo</code> has been deprecated. To specify an Amazon Simple Storage Service (Amazon S3) bucket to contain logs, instead use the <code>OutputS3BucketName</code> and <code>OutputS3KeyPrefix</code> options in the <code>TaskInvocationParameters</code> structure. For information about how Amazon Web Services Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> <p> <code>TaskParameters</code> has been deprecated. To specify parameters to pass to a task when it runs, instead use the <code>Parameters</code> option in the <code>TaskInvocationParameters</code> structure. For information about how Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> <p>For Lambda tasks, Systems Manager ignores any values specified for TaskParameters and LoggingInfo.</p> </note>',
)

export type MaintenanceWindowLambdaParameters = typeof MaintenanceWindowLambdaParametersSchema.infer

export const MaintenanceWindowTaskInvocationParametersSchema = type({
  'RunCommand?': type(MaintenanceWindowRunCommandParametersSchema).and(
    type('unknown').describe('The parameters for a <code>RUN_COMMAND</code> task type.'),
  ),
  'Automation?': type(MaintenanceWindowAutomationParametersSchema).and(
    type('unknown').describe('The parameters for an <code>AUTOMATION</code> task type.'),
  ),
  'StepFunctions?': type(MaintenanceWindowStepFunctionsParametersSchema).and(
    type('unknown').describe('The parameters for a <code>STEP_FUNCTIONS</code> task type.'),
  ),
  'Lambda?': type(MaintenanceWindowLambdaParametersSchema).and(
    type('unknown').describe('The parameters for a <code>LAMBDA</code> task type.'),
  ),
}).describe('The parameters for task execution.')

export type MaintenanceWindowTaskInvocationParameters =
  typeof MaintenanceWindowTaskInvocationParametersSchema.infer

export const GetMaintenanceWindowTaskResultSchema = type({
  'WindowId?': type(MaintenanceWindowIdSchema).and(
    type('unknown').describe('The retrieved maintenance window ID.'),
  ),
  'WindowTaskId?': type(MaintenanceWindowTaskIdSchema).and(
    type('unknown').describe('The retrieved maintenance window task ID.'),
  ),
  'Targets?': type(TargetsSchema).and(
    type('unknown').describe('The targets where the task should run.'),
  ),
  'TaskArn?': type(MaintenanceWindowTaskArnSchema).and(
    type('unknown').describe(
      'The resource that the task used during execution. For <code>RUN_COMMAND</code> and <code>AUTOMATION</code> task types, the value of <code>TaskArn</code> is the SSM document name/ARN. For <code>LAMBDA</code> tasks, the value is the function name/ARN. For <code>STEP_FUNCTIONS</code> tasks, the value is the state machine ARN.',
    ),
  ),
  'ServiceRoleArn?': type(ServiceRoleSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) service role to use to publish Amazon Simple Notification Service (Amazon SNS) notifications for maintenance window Run Command tasks.',
    ),
  ),
  'TaskType?': type(MaintenanceWindowTaskTypeSchema).and(
    type('unknown').describe('The type of task to run.'),
  ),
  'TaskParameters?': type(MaintenanceWindowTaskParametersSchema).and(
    type('unknown').describe(
      '<p>The parameters to pass to the task when it runs.</p> <note> <p> <code>TaskParameters</code> has been deprecated. To specify parameters to pass to a task when it runs, instead use the <code>Parameters</code> option in the <code>TaskInvocationParameters</code> structure. For information about how Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> </note>',
    ),
  ),
  'TaskInvocationParameters?': type(MaintenanceWindowTaskInvocationParametersSchema).and(
    type('unknown').describe('The parameters to pass to the task when it runs.'),
  ),
  'Priority?': type(MaintenanceWindowTaskPrioritySchema).and(
    type('unknown').describe(
      'The priority of the task when it runs. The lower the number, the higher the priority. Tasks that have the same priority are scheduled in parallel.',
    ),
  ),
  'MaxConcurrency?': type(MaxConcurrencySchema).and(
    type('unknown').describe(
      "<p>The maximum number of targets allowed to run this task in parallel.</p> <note> <p>For maintenance window tasks without a target specified, you can't supply a value for this option. Instead, the system inserts a placeholder value of <code>1</code>, which may be reported in the response to this command. This value doesn't affect the running of your task and can be ignored.</p> </note>",
    ),
  ),
  'MaxErrors?': type(MaxErrorsSchema).and(
    type('unknown').describe(
      "<p>The maximum number of errors allowed before the task stops being scheduled.</p> <note> <p>For maintenance window tasks without a target specified, you can't supply a value for this option. Instead, the system inserts a placeholder value of <code>1</code>, which may be reported in the response to this command. This value doesn't affect the running of your task and can be ignored.</p> </note>",
    ),
  ),
  'LoggingInfo?': type(LoggingInfoSchema).and(
    type('unknown').describe(
      '<p>The location in Amazon Simple Storage Service (Amazon S3) where the task results are logged.</p> <note> <p> <code>LoggingInfo</code> has been deprecated. To specify an Amazon Simple Storage Service (Amazon S3) bucket to contain logs, instead use the <code>OutputS3BucketName</code> and <code>OutputS3KeyPrefix</code> options in the <code>TaskInvocationParameters</code> structure. For information about how Amazon Web Services Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> </note>',
    ),
  ),
  'Name?': type(MaintenanceWindowNameSchema).and(
    type('unknown').describe('The retrieved task name.'),
  ),
  'Description?': type(MaintenanceWindowDescriptionSchema).and(
    type('unknown').describe('The retrieved task description.'),
  ),
  'CutoffBehavior?': type(MaintenanceWindowTaskCutoffBehaviorSchema).and(
    type('unknown').describe(
      'The action to take on tasks when the maintenance window cutoff time is reached. <code>CONTINUE_TASK</code> means that tasks continue to run. For Automation, Lambda, Step Functions tasks, <code>CANCEL_TASK</code> means that currently running task invocations continue, but no new task invocations are started. For Run Command tasks, <code>CANCEL_TASK</code> means the system attempts to stop the task by sending a <code>CancelCommand</code> operation.',
    ),
  ),
  'AlarmConfiguration?': type(AlarmConfigurationSchema).and(
    type('unknown').describe(
      'The details for the CloudWatch alarm you applied to your maintenance window task.',
    ),
  ),
})

export type GetMaintenanceWindowTaskResult = typeof GetMaintenanceWindowTaskResultSchema.infer

export const GetMaintenanceWindowTaskRequestSchema = type({
  WindowId: type(MaintenanceWindowIdSchema).and(
    type('unknown').describe('The maintenance window ID that includes the task to retrieve.'),
  ),
  WindowTaskId: type(MaintenanceWindowTaskIdSchema).and(
    type('unknown').describe('The maintenance window task ID to retrieve.'),
  ),
})

export type GetMaintenanceWindowTaskRequest = typeof GetMaintenanceWindowTaskRequestSchema.infer

export const OpsItemSchema = type({
  'CreatedBy?': type(StringSchema).and(
    type('unknown').describe(
      'The ARN of the Amazon Web Services account that created the OpsItem.',
    ),
  ),
  'OpsItemType?': type(OpsItemTypeSchema).and(
    type('unknown').describe(
      '<p>The type of OpsItem. Systems Manager supports the following types of OpsItems:</p> <ul> <li> <p> <code>/aws/issue</code> </p> <p>This type of OpsItem is used for default OpsItems created by OpsCenter. </p> </li> <li> <p> <code>/aws/changerequest</code> </p> <p>This type of OpsItem is used by Change Manager for reviewing and approving or rejecting change requests. </p> </li> <li> <p> <code>/aws/insights</code> </p> <p>This type of OpsItem is used by OpsCenter for aggregating and reporting on duplicate OpsItems. </p> </li> </ul>',
    ),
  ),
  'CreatedTime?': type(DateTimeSchema).and(
    type('unknown').describe('The date and time the OpsItem was created.'),
  ),
  'Description?': type(OpsItemDescriptionSchema).and(
    type('unknown').describe('The OpsItem description.'),
  ),
  'LastModifiedBy?': type(StringSchema).and(
    type('unknown').describe(
      'The ARN of the Amazon Web Services account that last updated the OpsItem.',
    ),
  ),
  'LastModifiedTime?': type(DateTimeSchema).and(
    type('unknown').describe('The date and time the OpsItem was last updated.'),
  ),
  'Notifications?': type(OpsItemNotificationsSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an Amazon Simple Notification Service (Amazon SNS) topic where notifications are sent when this OpsItem is edited or changed.',
    ),
  ),
  'Priority?': type(OpsItemPrioritySchema).and(
    type('unknown').describe(
      'The importance of this OpsItem in relation to other OpsItems in the system.',
    ),
  ),
  'RelatedOpsItems?': type(RelatedOpsItemsSchema).and(
    type('unknown').describe(
      'One or more OpsItems that share something in common with the current OpsItem. For example, related OpsItems can include OpsItems with similar error messages, impacted resources, or statuses for the impacted resource.',
    ),
  ),
  'Status?': type(OpsItemStatusSchema).and(
    type('unknown').describe(
      'The OpsItem status. Status can be <code>Open</code>, <code>In Progress</code>, or <code>Resolved</code>. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/OpsCenter-working-with-OpsItems-editing-details.html">Editing OpsItem details</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
    ),
  ),
  'OpsItemId?': type(OpsItemIdSchema).and(type('unknown').describe('The ID of the OpsItem.')),
  'Version?': type(StringSchema).and(
    type('unknown').describe(
      'The version of this OpsItem. Each time the OpsItem is edited the version number increments by one.',
    ),
  ),
  'Title?': type(OpsItemTitleSchema).and(
    type('unknown').describe(
      'A short heading that describes the nature of the OpsItem and the impacted resource.',
    ),
  ),
  'Source?': type(OpsItemSourceSchema).and(
    type('unknown').describe(
      'The origin of the OpsItem, such as Amazon EC2 or Systems Manager. The impacted resource is a subset of source.',
    ),
  ),
  'OperationalData?': type(OpsItemOperationalDataSchema).and(
    type('unknown').describe(
      '<p>Operational data is custom data that provides useful reference details about the OpsItem. For example, you can specify log files, error strings, license keys, troubleshooting tips, or other relevant data. You enter operational data as key-value pairs. The key has a maximum length of 128 characters. The value has a maximum size of 20 KB.</p> <important> <p>Operational data keys <i>can\'t</i> begin with the following: <code>amazon</code>, <code>aws</code>, <code>amzn</code>, <code>ssm</code>, <code>/amazon</code>, <code>/aws</code>, <code>/amzn</code>, <code>/ssm</code>.</p> </important> <p>You can choose to make the data searchable by other users in the account or you can restrict search access. Searchable data means that all users with access to the OpsItem Overview page (as provided by the <a>DescribeOpsItems</a> API operation) can view and search on the specified data. Operational data that isn\'t searchable is only viewable by users who have access to the OpsItem (as provided by the <a>GetOpsItem</a> API operation).</p> <p>Use the <code>/aws/resources</code> key in OperationalData to specify a related resource in the request. Use the <code>/aws/automations</code> key in OperationalData to associate an Automation runbook with the OpsItem. To view Amazon Web Services CLI example commands that use these keys, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/OpsCenter-manually-create-OpsItems.html">Creating OpsItems manually</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
    ),
  ),
  'Category?': type(OpsItemCategorySchema).and(
    type('unknown').describe(
      'An OpsItem category. Category options include: Availability, Cost, Performance, Recovery, Security.',
    ),
  ),
  'Severity?': type(OpsItemSeveritySchema).and(
    type('unknown').describe('The severity of the OpsItem. Severity options range from 1 to 4.'),
  ),
  'ActualStartTime?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The time a runbook workflow started. Currently reported only for the OpsItem type <code>/aws/changerequest</code>.',
    ),
  ),
  'ActualEndTime?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The time a runbook workflow ended. Currently reported only for the OpsItem type <code>/aws/changerequest</code>.',
    ),
  ),
  'PlannedStartTime?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The time specified in a change request for a runbook workflow to start. Currently supported only for the OpsItem type <code>/aws/changerequest</code>.',
    ),
  ),
  'PlannedEndTime?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The time specified in a change request for a runbook workflow to end. Currently supported only for the OpsItem type <code>/aws/changerequest</code>.',
    ),
  ),
  'OpsItemArn?': type(OpsItemArnSchema).and(
    type('unknown').describe('The OpsItem Amazon Resource Name (ARN).'),
  ),
}).describe(
  '<p>Operations engineers and IT professionals use Amazon Web Services Systems Manager OpsCenter to view, investigate, and remediate operational work items (OpsItems) impacting the performance and health of their Amazon Web Services resources. OpsCenter is integrated with Amazon EventBridge and Amazon CloudWatch. This means you can configure these services to automatically create an OpsItem in OpsCenter when a CloudWatch alarm enters the ALARM state or when EventBridge processes an event from any Amazon Web Services service that publishes events. Configuring Amazon CloudWatch alarms and EventBridge events to automatically create OpsItems allows you to quickly diagnose and remediate issues with Amazon Web Services resources from a single console.</p> <p>To help you diagnose issues, each OpsItem includes contextually relevant information such as the name and ID of the Amazon Web Services resource that generated the OpsItem, alarm or event details, alarm history, and an alarm timeline graph. For the Amazon Web Services resource, OpsCenter aggregates information from Config, CloudTrail logs, and EventBridge, so you don\'t have to navigate across multiple console pages during your investigation. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/OpsCenter.html">OpsCenter</a> in the <i>Amazon Web Services Systems Manager User Guide</i>. </p>',
)

export type OpsItem = typeof OpsItemSchema.infer

export const GetOpsItemResponseSchema = type({
  'OpsItem?': type(OpsItemSchema).and(type('unknown').describe('The OpsItem.')),
})

export type GetOpsItemResponse = typeof GetOpsItemResponseSchema.infer

export const GetOpsItemRequestSchema = type({
  OpsItemId: type(OpsItemIdSchema).and(
    type('unknown').describe('The ID of the OpsItem that you want to get.'),
  ),
  'OpsItemArn?': type(OpsItemArnSchema).and(
    type('unknown').describe('The OpsItem Amazon Resource Name (ARN).'),
  ),
})

export type GetOpsItemRequest = typeof GetOpsItemRequestSchema.infer

export const GetOpsMetadataResultSchema = type({
  'ResourceId?': type(OpsMetadataResourceIdSchema).and(
    type('unknown').describe('The resource ID of the Application Manager application.'),
  ),
  'Metadata?': type(MetadataMapSchema).and(
    type('unknown').describe('OpsMetadata for an Application Manager application.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. Use this token to get the next set of results.',
    ),
  ),
})

export type GetOpsMetadataResult = typeof GetOpsMetadataResultSchema.infer

export const GetOpsMetadataMaxResultsSchema = type('number.integer >= 1 & number.integer <= 10')

export type GetOpsMetadataMaxResults = typeof GetOpsMetadataMaxResultsSchema.infer

export const GetOpsMetadataRequestSchema = type({
  OpsMetadataArn: type(OpsMetadataArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of an OpsMetadata Object to view.'),
  ),
  'MaxResults?': type(GetOpsMetadataMaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token to start the list. Use this token to get the next set of results.',
    ),
  ),
})

export type GetOpsMetadataRequest = typeof GetOpsMetadataRequestSchema.infer

export const OpsEntityIdSchema = type('string')

export type OpsEntityId = typeof OpsEntityIdSchema.infer

export const OpsEntityItemCaptureTimeSchema = type('string').and(
  /^(20)[0-9][0-9]-(0[1-9]|1[012])-([12][0-9]|3[01]|0[1-9])(T)(2[0-3]|[0-1][0-9])(:[0-5][0-9])(:[0-5][0-9])(Z)$/,
)

export type OpsEntityItemCaptureTime = typeof OpsEntityItemCaptureTimeSchema.infer

export const OpsEntityItemEntrySchema = type({ '[string]': AttributeValueSchema })

export type OpsEntityItemEntry = typeof OpsEntityItemEntrySchema.infer

export const OpsEntityItemEntryListSchema = type(type(OpsEntityItemEntrySchema).array()).and(
  type('0 <= unknown[] <= 10000'),
)

export type OpsEntityItemEntryList = typeof OpsEntityItemEntryListSchema.infer

export const OpsEntityItemSchema = type({
  'CaptureTime?': type(OpsEntityItemCaptureTimeSchema).and(
    type('unknown').describe('The time the OpsData was captured.'),
  ),
  'Content?': type(OpsEntityItemEntryListSchema).and(
    type('unknown').describe('The details of an OpsData summary.'),
  ),
}).describe('The OpsData summary.')

export type OpsEntityItem = typeof OpsEntityItemSchema.infer

export const OpsEntityItemMapSchema = type({ '[string]': OpsEntityItemSchema })

export type OpsEntityItemMap = typeof OpsEntityItemMapSchema.infer

export const OpsEntitySchema = type({
  'Id?': type(OpsEntityIdSchema).and(type('unknown').describe('The query ID.')),
  'Data?': type(OpsEntityItemMapSchema).and(
    type('unknown').describe('The data returned by the query.'),
  ),
}).describe('The result of the query.')

export type OpsEntity = typeof OpsEntitySchema.infer

export const OpsEntityListSchema = type(OpsEntitySchema).array()

export type OpsEntityList = typeof OpsEntityListSchema.infer

export const GetOpsSummaryResultSchema = type({
  'Entities?': type(OpsEntityListSchema).and(
    type('unknown').describe('The list of aggregated details and filtered OpsData.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. Use this token to get the next set of results.',
    ),
  ),
})

export type GetOpsSummaryResult = typeof GetOpsSummaryResultSchema.infer

export const OpsFilterKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type OpsFilterKey = typeof OpsFilterKeySchema.infer

export const OpsFilterValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type OpsFilterValue = typeof OpsFilterValueSchema.infer

export const OpsFilterValueListSchema = type(type(OpsFilterValueSchema).array()).and(
  type('1 <= unknown[] <= 40'),
)

export type OpsFilterValueList = typeof OpsFilterValueListSchema.infer

export const OpsFilterOperatorTypeSchema = type(
  "'Equal' | 'NotEqual' | 'BeginWith' | 'LessThan' | 'GreaterThan' | 'Exists'",
)

export type OpsFilterOperatorType = typeof OpsFilterOperatorTypeSchema.infer

export const OpsFilterSchema = type({
  Key: type(OpsFilterKeySchema).and(type('unknown').describe('The name of the filter.')),
  Values: type(OpsFilterValueListSchema).and(type('unknown').describe('The filter value.')),
  'Type?': type(OpsFilterOperatorTypeSchema).and(type('unknown').describe('The type of filter.')),
}).describe('A filter for viewing OpsData summaries.')

export type OpsFilter = typeof OpsFilterSchema.infer

export const OpsFilterListSchema = type(type(OpsFilterSchema).array()).and(
  type('1 <= unknown[] <= 5'),
)

export type OpsFilterList = typeof OpsFilterListSchema.infer

export const OpsAggregatorTypeSchema = type('string')
  .and(/^(range|count|sum)/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))

export type OpsAggregatorType = typeof OpsAggregatorTypeSchema.infer

export const OpsDataTypeNameSchema = type('string')
  .and(/^(AWS|Custom):.*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type OpsDataTypeName = typeof OpsDataTypeNameSchema.infer

export const OpsDataAttributeNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type OpsDataAttributeName = typeof OpsDataAttributeNameSchema.infer

export const OpsAggregatorValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type OpsAggregatorValue = typeof OpsAggregatorValueSchema.infer

export const OpsAggregatorValueMapSchema = type({ '[string]': OpsAggregatorValueSchema })

export type OpsAggregatorValueMap = typeof OpsAggregatorValueMapSchema.infer

export const OpsAggregatorListSchema = scope({
  OpsAggregatorTypeSchema: OpsAggregatorTypeSchema,
  OpsDataTypeNameSchema: OpsDataTypeNameSchema,
  OpsDataAttributeNameSchema: OpsDataAttributeNameSchema,
  OpsAggregatorValueMapSchema: OpsAggregatorValueMapSchema,
  OpsFilterListSchema: OpsFilterListSchema,
  OpsAggregatorSchema: [
    {
      'AggregatorType?': [
        'OpsAggregatorTypeSchema',
        '&',
        [
          'unknown',
          '@',
          'Either a <code>Range</code> or <code>Count</code> aggregator for limiting an OpsData summary.',
        ],
      ],
      'TypeName?': [
        'OpsDataTypeNameSchema',
        '&',
        ['unknown', '@', 'The data type name to use for viewing counts of OpsData.'],
      ],
      'AttributeName?': [
        'OpsDataAttributeNameSchema',
        '&',
        [
          'unknown',
          '@',
          'The name of an OpsData attribute on which to limit the count of OpsData.',
        ],
      ],
      'Values?': ['OpsAggregatorValueMapSchema', '&', ['unknown', '@', 'The aggregator value.']],
      'Filters?': ['OpsFilterListSchema', '&', ['unknown', '@', 'The aggregator filters.']],
      'Aggregators?': [
        'OpsAggregatorListSchema',
        '&',
        ['unknown', '@', 'A nested aggregator for viewing counts of OpsData.'],
      ],
    },
    '@',
    'One or more aggregators for viewing counts of OpsData using different dimensions such as <code>Source</code>, <code>CreatedTime</code>, or <code>Source and CreatedTime</code>, to name a few.',
  ],
  OpsAggregatorListSchema: ['OpsAggregatorSchema[]', '&', '1 <= unknown[] <= 12'],
}).export().OpsAggregatorListSchema

export type OpsAggregatorList = typeof OpsAggregatorListSchema.infer

export const OpsAggregatorSchema = scope({
  OpsAggregatorTypeSchema: OpsAggregatorTypeSchema,
  OpsDataTypeNameSchema: OpsDataTypeNameSchema,
  OpsDataAttributeNameSchema: OpsDataAttributeNameSchema,
  OpsAggregatorValueMapSchema: OpsAggregatorValueMapSchema,
  OpsFilterListSchema: OpsFilterListSchema,
  OpsAggregatorSchema: [
    {
      'AggregatorType?': [
        'OpsAggregatorTypeSchema',
        '&',
        [
          'unknown',
          '@',
          'Either a <code>Range</code> or <code>Count</code> aggregator for limiting an OpsData summary.',
        ],
      ],
      'TypeName?': [
        'OpsDataTypeNameSchema',
        '&',
        ['unknown', '@', 'The data type name to use for viewing counts of OpsData.'],
      ],
      'AttributeName?': [
        'OpsDataAttributeNameSchema',
        '&',
        [
          'unknown',
          '@',
          'The name of an OpsData attribute on which to limit the count of OpsData.',
        ],
      ],
      'Values?': ['OpsAggregatorValueMapSchema', '&', ['unknown', '@', 'The aggregator value.']],
      'Filters?': ['OpsFilterListSchema', '&', ['unknown', '@', 'The aggregator filters.']],
      'Aggregators?': [
        'OpsAggregatorListSchema',
        '&',
        ['unknown', '@', 'A nested aggregator for viewing counts of OpsData.'],
      ],
    },
    '@',
    'One or more aggregators for viewing counts of OpsData using different dimensions such as <code>Source</code>, <code>CreatedTime</code>, or <code>Source and CreatedTime</code>, to name a few.',
  ],
  OpsAggregatorListSchema: ['OpsAggregatorSchema[]', '&', '1 <= unknown[] <= 12'],
}).export().OpsAggregatorSchema

export type OpsAggregator = typeof OpsAggregatorSchema.infer

export const OpsResultAttributeSchema = type({
  TypeName: type(OpsDataTypeNameSchema).and(
    type('unknown').describe(
      'Name of the data type. Valid value: <code>AWS:OpsItem</code>, <code>AWS:EC2InstanceInformation</code>, <code>AWS:OpsItemTrendline</code>, or <code>AWS:ComplianceSummary</code>.',
    ),
  ),
}).describe('The OpsItem data type to return.')

export type OpsResultAttribute = typeof OpsResultAttributeSchema.infer

export const OpsResultAttributeListSchema = type(type(OpsResultAttributeSchema).array()).and(
  type('unknown[] >= 1'),
)

export type OpsResultAttributeList = typeof OpsResultAttributeListSchema.infer

export const GetOpsSummaryRequestSchema = type({
  'SyncName?': type(ResourceDataSyncNameSchema).and(
    type('unknown').describe('Specify the name of a resource data sync to get.'),
  ),
  'Filters?': type(OpsFilterListSchema).and(
    type('unknown').describe('Optional filters used to scope down the returned OpsData. '),
  ),
  'Aggregators?': type(OpsAggregatorListSchema).and(
    type('unknown').describe(
      'Optional aggregators that return counts of OpsData based on one or more expressions.',
    ),
  ),
  'ResultAttributes?': type(OpsResultAttributeListSchema).and(
    type('unknown').describe('The OpsData data type to return.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token to start the list. Use this token to get the next set of results. ',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
    ),
  ),
})

export type GetOpsSummaryRequest = typeof GetOpsSummaryRequestSchema.infer

export const PSParameterValueSchema = type('string')

export type PSParameterValue = typeof PSParameterValueSchema.infer

export const PSParameterSelectorSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type PSParameterSelector = typeof PSParameterSelectorSchema.infer

export const ParameterSchema = type({
  'Name?': type(PSParameterNameSchema).and(type('unknown').describe('The name of the parameter.')),
  'Type?': type(ParameterTypeSchema).and(
    type('unknown').describe(
      '<p>The type of parameter. Valid values include the following: <code>String</code>, <code>StringList</code>, and <code>SecureString</code>.</p> <note> <p>If type is <code>StringList</code>, the system returns a comma-separated string with no spaces between commas in the <code>Value</code> field.</p> </note>',
    ),
  ),
  'Value?': type(PSParameterValueSchema).and(
    type('unknown').describe(
      '<p>The parameter value.</p> <note> <p>If type is <code>StringList</code>, the system returns a comma-separated string with no spaces between commas in the <code>Value</code> field.</p> </note>',
    ),
  ),
  'Version?': type(PSParameterVersionSchema).and(
    type('unknown').describe('The parameter version.'),
  ),
  'Selector?': type(PSParameterSelectorSchema).and(
    type('unknown').describe(
      '<p>Either the version number or the label used to retrieve the parameter value. Specify selectors by using one of the following formats:</p> <p>parameter_name:version</p> <p>parameter_name:label</p>',
    ),
  ),
  'SourceResult?': type(StringSchema).and(
    type('unknown').describe(
      'Applies to parameters that reference information in other Amazon Web Services services. <code>SourceResult</code> is the raw result or response from the source.',
    ),
  ),
  'LastModifiedDate?': type(DateTimeSchema).and(
    type('unknown').describe(
      'Date the parameter was last changed or updated and the parameter version was created.',
    ),
  ),
  'ARN?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the parameter.'),
  ),
  'DataType?': type(ParameterDataTypeSchema).and(
    type('unknown').describe(
      'The data type of the parameter, such as <code>text</code> or <code>aws:ec2:image</code>. The default is <code>text</code>.',
    ),
  ),
}).describe('An Amazon Web Services Systems Manager parameter in Parameter Store.')

export type Parameter = typeof ParameterSchema.infer

export const GetParameterResultSchema = type({
  'Parameter?': type(ParameterSchema).and(
    type('unknown').describe('Information about a parameter.'),
  ),
})

export type GetParameterResult = typeof GetParameterResultSchema.infer

export const GetParameterRequestSchema = type({
  Name: type(PSParameterNameSchema).and(
    type('unknown').describe(
      '<p>The name of the parameter you want to query.</p> <p>To query by parameter label, use <code>"Name": "name:label"</code>. To query by parameter version, use <code>"Name": "name:version"</code>.</p>',
    ),
  ),
  'WithDecryption?': type(BooleanSchema).and(
    type('unknown').describe(
      'Return decrypted values for secure string parameters. This flag is ignored for <code>String</code> and <code>StringList</code> parameter types.',
    ),
  ),
})

export type GetParameterRequest = typeof GetParameterRequestSchema.infer

export const InvalidKeyIdSchema = type('unknown')

export type InvalidKeyId = typeof InvalidKeyIdSchema.infer

export const ParameterVersionNotFoundSchema = type('unknown')

export type ParameterVersionNotFound = typeof ParameterVersionNotFoundSchema.infer

export const ParameterLabelSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type ParameterLabel = typeof ParameterLabelSchema.infer

export const ParameterLabelListSchema = type(type(ParameterLabelSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type ParameterLabelList = typeof ParameterLabelListSchema.infer

export const ParameterHistorySchema = type({
  'Name?': type(PSParameterNameSchema).and(type('unknown').describe('The name of the parameter.')),
  'Type?': type(ParameterTypeSchema).and(type('unknown').describe('The type of parameter used.')),
  'KeyId?': type(ParameterKeyIdSchema).and(
    type('unknown').describe('The ID of the query key used for this parameter.'),
  ),
  'LastModifiedDate?': type(DateTimeSchema).and(
    type('unknown').describe('Date the parameter was last changed or updated.'),
  ),
  'LastModifiedUser?': type(StringSchema).and(
    type('unknown').describe(
      'Amazon Resource Name (ARN) of the Amazon Web Services user who last changed the parameter.',
    ),
  ),
  'Description?': type(ParameterDescriptionSchema).and(
    type('unknown').describe('Information about the parameter.'),
  ),
  'Value?': type(PSParameterValueSchema).and(type('unknown').describe('The parameter value.')),
  'AllowedPattern?': type(AllowedPatternSchema).and(
    type('unknown').describe(
      '<p>Parameter names can include the following letters and symbols.</p> <p>a-zA-Z0-9_.-</p>',
    ),
  ),
  'Version?': type(PSParameterVersionSchema).and(
    type('unknown').describe('The parameter version.'),
  ),
  'Labels?': type(ParameterLabelListSchema).and(
    type('unknown').describe('Labels assigned to the parameter version.'),
  ),
  'Tier?': type(ParameterTierSchema).and(type('unknown').describe('The parameter tier.')),
  'Policies?': type(ParameterPolicyListSchema).and(
    type('unknown').describe(
      '<p>Information about the policies assigned to a parameter.</p> <p> <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-policies.html">Assigning parameter policies</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
    ),
  ),
  'DataType?': type(ParameterDataTypeSchema).and(
    type('unknown').describe(
      'The data type of the parameter, such as <code>text</code> or <code>aws:ec2:image</code>. The default is <code>text</code>.',
    ),
  ),
}).describe('Information about parameter usage.')

export type ParameterHistory = typeof ParameterHistorySchema.infer

export const ParameterHistoryListSchema = type(ParameterHistorySchema).array()

export type ParameterHistoryList = typeof ParameterHistoryListSchema.infer

export const GetParameterHistoryResultSchema = type({
  'Parameters?': type(ParameterHistoryListSchema).and(
    type('unknown').describe('A list of parameters returned by the request.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
    ),
  ),
})

export type GetParameterHistoryResult = typeof GetParameterHistoryResultSchema.infer

export const GetParameterHistoryRequestSchema = type({
  Name: type(PSParameterNameSchema).and(
    type('unknown').describe('The name of the parameter for which you want to review history.'),
  ),
  'WithDecryption?': type(BooleanSchema).and(
    type('unknown').describe(
      'Return decrypted values for secure string parameters. This flag is ignored for <code>String</code> and <code>StringList</code> parameter types.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
})

export type GetParameterHistoryRequest = typeof GetParameterHistoryRequestSchema.infer

export const ParameterListSchema = type(ParameterSchema).array()

export type ParameterList = typeof ParameterListSchema.infer

export const GetParametersResultSchema = type({
  'Parameters?': type(ParameterListSchema).and(
    type('unknown').describe('A list of details for a parameter.'),
  ),
  'InvalidParameters?': type(ParameterNameListSchema).and(
    type('unknown').describe(
      "A list of parameters that aren't formatted correctly or don't run during an execution.",
    ),
  ),
})

export type GetParametersResult = typeof GetParametersResultSchema.infer

export const GetParametersRequestSchema = type({
  Names: type(ParameterNameListSchema).and(
    type('unknown').describe(
      '<p>Names of the parameters for which you want to query information.</p> <p>To query by parameter label, use <code>"Name": "name:label"</code>. To query by parameter version, use <code>"Name": "name:version"</code>.</p>',
    ),
  ),
  'WithDecryption?': type(BooleanSchema).and(
    type('unknown').describe(
      'Return decrypted secure string value. Return decrypted values for secure string parameters. This flag is ignored for <code>String</code> and <code>StringList</code> parameter types.',
    ),
  ),
})

export type GetParametersRequest = typeof GetParametersRequestSchema.infer

export const GetParametersByPathResultSchema = type({
  'Parameters?': type(ParameterListSchema).and(
    type('unknown').describe('A list of parameters found in the specified hierarchy.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. Use this token to get the next set of results.',
    ),
  ),
})

export type GetParametersByPathResult = typeof GetParametersByPathResultSchema.infer

export const GetParametersByPathMaxResultsSchema = type(
  'number.integer >= 1 & number.integer <= 10',
)

export type GetParametersByPathMaxResults = typeof GetParametersByPathMaxResultsSchema.infer

export const GetParametersByPathRequestSchema = type({
  Path: type(PSParameterNameSchema).and(
    type('unknown').describe(
      "The hierarchy for the parameter. Hierarchies start with a forward slash (/). The hierarchy is the parameter name except the last part of the parameter. For the API call to succeed, the last part of the parameter name can't be in the path. A parameter name hierarchy can have a maximum of 15 levels. Here is an example of a hierarchy: <code>/Finance/Prod/IAD/WinServ2016/license33 </code> ",
    ),
  ),
  'Recursive?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Retrieve all parameters within a hierarchy.</p> <important> <p>If a user has access to a path, then the user can access all levels of that path. For example, if a user has permission to access path <code>/a</code>, then the user can also access <code>/a/b</code>. Even if a user has explicitly been denied access in IAM for parameter <code>/a/b</code>, they can still call the GetParametersByPath API operation recursively for <code>/a</code> and view <code>/a/b</code>.</p> </important>',
    ),
  ),
  'ParameterFilters?': type(ParameterStringFilterListSchema).and(
    type('unknown').describe(
      "<p>Filters to limit the request results.</p> <note> <p>The following <code>Key</code> values are supported for <code>GetParametersByPath</code>: <code>Type</code>, <code>KeyId</code>, and <code>Label</code>.</p> <p>The following <code>Key</code> values aren't supported for <code>GetParametersByPath</code>: <code>tag</code>, <code>DataType</code>, <code>Name</code>, <code>Path</code>, and <code>Tier</code>.</p> </note>",
    ),
  ),
  'WithDecryption?': type(BooleanSchema).and(
    type('unknown').describe('Retrieve all parameters in a hierarchy with their value decrypted.'),
  ),
  'MaxResults?': type(GetParametersByPathMaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token to start the list. Use this token to get the next set of results. ',
    ),
  ),
})

export type GetParametersByPathRequest = typeof GetParametersByPathRequestSchema.infer

export const PatchGroupListSchema = type(PatchGroupSchema).array()

export type PatchGroupList = typeof PatchGroupListSchema.infer

export const GetPatchBaselineResultSchema = type({
  'BaselineId?': type(BaselineIdSchema).and(
    type('unknown').describe('The ID of the retrieved patch baseline.'),
  ),
  'Name?': type(BaselineNameSchema).and(
    type('unknown').describe('The name of the patch baseline.'),
  ),
  'OperatingSystem?': type(OperatingSystemSchema).and(
    type('unknown').describe('Returns the operating system specified for the patch baseline.'),
  ),
  'GlobalFilters?': type(PatchFilterGroupSchema).and(
    type('unknown').describe('A set of global filters used to exclude patches from the baseline.'),
  ),
  'ApprovalRules?': type(PatchRuleGroupSchema).and(
    type('unknown').describe('A set of rules used to include patches in the baseline.'),
  ),
  'ApprovedPatches?': type(PatchIdListSchema).and(
    type('unknown').describe('A list of explicitly approved patches for the baseline.'),
  ),
  'ApprovedPatchesComplianceLevel?': type(PatchComplianceLevelSchema).and(
    type('unknown').describe(
      'Returns the specified compliance severity level for approved patches in the patch baseline.',
    ),
  ),
  'ApprovedPatchesEnableNonSecurity?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether the list of approved patches includes non-security updates that should be applied to the managed nodes. The default value is <code>false</code>. Applies to Linux managed nodes only.',
    ),
  ),
  'RejectedPatches?': type(PatchIdListSchema).and(
    type('unknown').describe('A list of explicitly rejected patches for the baseline.'),
  ),
  'RejectedPatchesAction?': type(PatchActionSchema).and(
    type('unknown').describe(
      'The action specified to take on patches included in the <code>RejectedPatches</code> list. A patch can be allowed only if it is a dependency of another package, or blocked entirely along with packages that include it as a dependency.',
    ),
  ),
  'PatchGroups?': type(PatchGroupListSchema).and(
    type('unknown').describe('Patch groups included in the patch baseline.'),
  ),
  'CreatedDate?': type(DateTimeSchema).and(
    type('unknown').describe('The date the patch baseline was created.'),
  ),
  'ModifiedDate?': type(DateTimeSchema).and(
    type('unknown').describe('The date the patch baseline was last modified.'),
  ),
  'Description?': type(BaselineDescriptionSchema).and(
    type('unknown').describe('A description of the patch baseline.'),
  ),
  'Sources?': type(PatchSourceListSchema).and(
    type('unknown').describe(
      'Information about the patches to use to update the managed nodes, including target operating systems and source repositories. Applies to Linux managed nodes only.',
    ),
  ),
})

export type GetPatchBaselineResult = typeof GetPatchBaselineResultSchema.infer

export const GetPatchBaselineRequestSchema = type({
  BaselineId: type(BaselineIdSchema).and(
    type('unknown').describe(
      '<p>The ID of the patch baseline to retrieve.</p> <note> <p>To retrieve information about an Amazon Web Services managed patch baseline, specify the full Amazon Resource Name (ARN) of the baseline. For example, for the baseline <code>AWS-AmazonLinuxDefaultPatchBaseline</code>, specify <code>arn:aws:ssm:us-east-2:733109147000:patchbaseline/pb-0e392de35e7c563b7</code> instead of <code>pb-0e392de35e7c563b7</code>.</p> </note>',
    ),
  ),
})

export type GetPatchBaselineRequest = typeof GetPatchBaselineRequestSchema.infer

export const GetPatchBaselineForPatchGroupResultSchema = type({
  'BaselineId?': type(BaselineIdSchema).and(
    type('unknown').describe(
      'The ID of the patch baseline that should be used for the patch group.',
    ),
  ),
  'PatchGroup?': type(PatchGroupSchema).and(
    type('unknown').describe('The name of the patch group.'),
  ),
  'OperatingSystem?': type(OperatingSystemSchema).and(
    type('unknown').describe(
      'The operating system rule specified for patch groups using the patch baseline.',
    ),
  ),
})

export type GetPatchBaselineForPatchGroupResult =
  typeof GetPatchBaselineForPatchGroupResultSchema.infer

export const GetPatchBaselineForPatchGroupRequestSchema = type({
  PatchGroup: type(PatchGroupSchema).and(
    type('unknown').describe(
      'The name of the patch group whose patch baseline should be retrieved.',
    ),
  ),
  'OperatingSystem?': type(OperatingSystemSchema).and(
    type('unknown').describe(
      'Returns the operating system rule specified for patch groups using the patch baseline.',
    ),
  ),
})

export type GetPatchBaselineForPatchGroupRequest =
  typeof GetPatchBaselineForPatchGroupRequestSchema.infer

export const PolicySchema = type('string').and(/\S+/)

export type Policy = typeof PolicySchema.infer

export const GetResourcePoliciesResponseEntrySchema = type({
  'PolicyId?': type(PolicyIdSchema).and(type('unknown').describe('A policy ID.')),
  'PolicyHash?': type(PolicyHashSchema).and(
    type('unknown').describe(
      'ID of the current policy version. The hash helps to prevent a situation where multiple users attempt to overwrite a policy. You must provide this hash when updating or deleting a policy.',
    ),
  ),
  'Policy?': type(PolicySchema).and(
    type('unknown').describe(
      'A resource policy helps you to define the IAM entity (for example, an Amazon Web Services account) that can manage your Systems Manager resources. Currently, <code>OpsItemGroup</code> is the only resource that supports Systems Manager resource policies. The resource policy for <code>OpsItemGroup</code> enables Amazon Web Services accounts to view and interact with OpsCenter operational work items (OpsItems).',
    ),
  ),
}).describe(
  'A resource policy helps you to define the IAM entity (for example, an Amazon Web Services account) that can manage your Systems Manager resources. Currently, <code>OpsItemGroup</code> is the only resource that supports Systems Manager resource policies. The resource policy for <code>OpsItemGroup</code> enables Amazon Web Services accounts to view and interact with OpsCenter operational work items (OpsItems).',
)

export type GetResourcePoliciesResponseEntry = typeof GetResourcePoliciesResponseEntrySchema.infer

export const GetResourcePoliciesResponseEntriesSchema = type(
  GetResourcePoliciesResponseEntrySchema,
).array()

export type GetResourcePoliciesResponseEntries =
  typeof GetResourcePoliciesResponseEntriesSchema.infer

export const GetResourcePoliciesResponseSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. Use this token to get the next set of results.',
    ),
  ),
  'Policies?': type(GetResourcePoliciesResponseEntriesSchema).and(
    type('unknown').describe('An array of the <code>Policy</code> object.'),
  ),
})

export type GetResourcePoliciesResponse = typeof GetResourcePoliciesResponseSchema.infer

export const ResourcePolicyMaxResultsSchema = type('number.integer >= 1 & number.integer <= 50')

export type ResourcePolicyMaxResults = typeof ResourcePolicyMaxResultsSchema.infer

export const GetResourcePoliciesRequestSchema = type({
  ResourceArn: type(ResourceArnStringSchema).and(
    type('unknown').describe(
      'Amazon Resource Name (ARN) of the resource to which the policies are attached.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'A token to start the list. Use this token to get the next set of results.',
    ),
  ),
  'MaxResults?': type(ResourcePolicyMaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
    ),
  ),
})

export type GetResourcePoliciesRequest = typeof GetResourcePoliciesRequestSchema.infer

export const ServiceSettingIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type ServiceSettingId = typeof ServiceSettingIdSchema.infer

export const ServiceSettingValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type ServiceSettingValue = typeof ServiceSettingValueSchema.infer

export const ServiceSettingSchema = type({
  'SettingId?': type(ServiceSettingIdSchema).and(
    type('unknown').describe('The ID of the service setting.'),
  ),
  'SettingValue?': type(ServiceSettingValueSchema).and(
    type('unknown').describe('The value of the service setting.'),
  ),
  'LastModifiedDate?': type(DateTimeSchema).and(
    type('unknown').describe('The last time the service setting was modified.'),
  ),
  'LastModifiedUser?': type(StringSchema).and(
    type('unknown').describe(
      'The ARN of the last modified user. This field is populated only if the setting value was overwritten.',
    ),
  ),
  'ARN?': type(StringSchema).and(type('unknown').describe('The ARN of the service setting.')),
  'Status?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The status of the service setting. The value can be Default, Customized or PendingUpdate.</p> <ul> <li> <p>Default: The current setting uses a default value provisioned by the Amazon Web Services service team.</p> </li> <li> <p>Customized: The current setting use a custom value specified by the customer.</p> </li> <li> <p>PendingUpdate: The current setting uses a default or custom value, but a setting change request is pending approval.</p> </li> </ul>',
    ),
  ),
}).describe(
  '<p>The service setting data structure.</p> <p> <code>ServiceSetting</code> is an account-level setting for an Amazon Web Services service. This setting defines how a user interacts with or uses a service or a feature of a service. For example, if an Amazon Web Services service charges money to the account based on feature or service usage, then the Amazon Web Services service team might create a default setting of "false". This means the user can\'t use this feature unless they change the setting to "true" and intentionally opt in for a paid feature.</p> <p>Services map a <code>SettingId</code> object to a setting value. Amazon Web Services services teams define the default value for a <code>SettingId</code>. You can\'t create a new <code>SettingId</code>, but you can overwrite the default value if you have the <code>ssm:UpdateServiceSetting</code> permission for the setting. Use the <a>UpdateServiceSetting</a> API operation to change the default setting. Or, use the <a>ResetServiceSetting</a> to change the value back to the original value defined by the Amazon Web Services service team.</p>',
)

export type ServiceSetting = typeof ServiceSettingSchema.infer

export const GetServiceSettingResultSchema = type({
  'ServiceSetting?': type(ServiceSettingSchema).and(
    type('unknown').describe('The query result of the current service setting.'),
  ),
}).describe('The query result body of the GetServiceSetting API operation.')

export type GetServiceSettingResult = typeof GetServiceSettingResultSchema.infer

export const GetServiceSettingRequestSchema = type({
  SettingId: type(ServiceSettingIdSchema).and(
    type('unknown').describe(
      '<p>The ID of the service setting to get. The setting ID can be one of the following.</p> <ul> <li> <p> <code>/ssm/managed-instance/default-ec2-instance-management-role</code> </p> </li> <li> <p> <code>/ssm/automation/customer-script-log-destination</code> </p> </li> <li> <p> <code>/ssm/automation/customer-script-log-group-name</code> </p> </li> <li> <p> <code>/ssm/documents/console/public-sharing-permission</code> </p> </li> <li> <p> <code>/ssm/managed-instance/activation-tier</code> </p> </li> <li> <p> <code>/ssm/opsinsights/opscenter</code> </p> </li> <li> <p> <code>/ssm/parameter-store/default-parameter-tier</code> </p> </li> <li> <p> <code>/ssm/parameter-store/high-throughput-enabled</code> </p> </li> </ul>',
    ),
  ),
}).describe('The request body of the GetServiceSetting API operation.')

export type GetServiceSettingRequest = typeof GetServiceSettingRequestSchema.infer

export const ServiceSettingNotFoundSchema = type('unknown')

export type ServiceSettingNotFound = typeof ServiceSettingNotFoundSchema.infer

export const LabelParameterVersionResultSchema = type({
  'InvalidLabels?': type(ParameterLabelListSchema).and(
    type('unknown').describe(
      'The label doesn\'t meet the requirements. For information about parameter label requirements, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-labels.html">Labeling parameters</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
    ),
  ),
  'ParameterVersion?': type(PSParameterVersionSchema).and(
    type('unknown').describe('The version of the parameter that has been labeled.'),
  ),
})

export type LabelParameterVersionResult = typeof LabelParameterVersionResultSchema.infer

export const LabelParameterVersionRequestSchema = type({
  Name: type(PSParameterNameSchema).and(
    type('unknown').describe('The parameter name on which you want to attach one or more labels.'),
  ),
  'ParameterVersion?': type(PSParameterVersionSchema).and(
    type('unknown').describe(
      'The specific version of the parameter on which you want to attach one or more labels. If no version is specified, the system attaches the label to the latest version.',
    ),
  ),
  Labels: type(ParameterLabelListSchema).and(
    type('unknown').describe('One or more labels to attach to the specified parameter version.'),
  ),
})

export type LabelParameterVersionRequest = typeof LabelParameterVersionRequestSchema.infer

export const ParameterVersionLabelLimitExceededSchema = type('unknown')

export type ParameterVersionLabelLimitExceeded =
  typeof ParameterVersionLabelLimitExceededSchema.infer

export const AssociationVersionInfoSchema = type({
  'AssociationId?': type(AssociationIdSchema).and(
    type('unknown').describe('The ID created by the system when the association was created.'),
  ),
  'AssociationVersion?': type(AssociationVersionSchema).and(
    type('unknown').describe('The association version.'),
  ),
  'CreatedDate?': type(DateTimeSchema).and(
    type('unknown').describe('The date the association version was created.'),
  ),
  'Name?': type(DocumentARNSchema).and(
    type('unknown').describe('The name specified when the association was created.'),
  ),
  'DocumentVersion?': type(DocumentVersionSchema).and(
    type('unknown').describe(
      'The version of an Amazon Web Services Systems Manager document (SSM document) used when the association version was created.',
    ),
  ),
  'Parameters?': type(ParametersSchema).and(
    type('unknown').describe('Parameters specified when the association version was created.'),
  ),
  'Targets?': type(TargetsSchema).and(
    type('unknown').describe(
      'The targets specified for the association when the association version was created. ',
    ),
  ),
  'ScheduleExpression?': type(ScheduleExpressionSchema).and(
    type('unknown').describe(
      'The cron or rate schedule specified for the association when the association version was created.',
    ),
  ),
  'OutputLocation?': type(InstanceAssociationOutputLocationSchema).and(
    type('unknown').describe(
      'The location in Amazon S3 specified for the association when the association version was created.',
    ),
  ),
  'AssociationName?': type(AssociationNameSchema).and(
    type('unknown').describe(
      'The name specified for the association version when the association version was created.',
    ),
  ),
  'MaxErrors?': type(MaxErrorsSchema).and(
    type('unknown').describe(
      "<p>The number of errors that are allowed before the system stops sending requests to run the association on additional targets. You can specify either an absolute number of errors, for example 10, or a percentage of the target set, for example 10%. If you specify 3, for example, the system stops sending requests when the fourth error is received. If you specify 0, then the system stops sending requests after the first error is returned. If you run an association on 50 managed nodes and set <code>MaxError</code> to 10%, then the system stops sending the request when the sixth error is received.</p> <p>Executions that are already running an association when <code>MaxErrors</code> is reached are allowed to complete, but some of these executions may fail as well. If you need to ensure that there won't be more than max-errors failed executions, set <code>MaxConcurrency</code> to 1 so that executions proceed one at a time.</p>",
    ),
  ),
  'MaxConcurrency?': type(MaxConcurrencySchema).and(
    type('unknown').describe(
      '<p>The maximum number of targets allowed to run the association at the same time. You can specify a number, for example 10, or a percentage of the target set, for example 10%. The default value is 100%, which means all targets run the association at the same time.</p> <p>If a new managed node starts and attempts to run an association while Systems Manager is running <code>MaxConcurrency</code> associations, the association is allowed to run. During the next association interval, the new managed node will process its association within the limit specified for <code>MaxConcurrency</code>.</p>',
    ),
  ),
  'ComplianceSeverity?': type(AssociationComplianceSeveritySchema).and(
    type('unknown').describe('The severity level that is assigned to the association.'),
  ),
  'SyncCompliance?': type(AssociationSyncComplianceSchema).and(
    type('unknown').describe(
      "<p>The mode for generating association compliance. You can specify <code>AUTO</code> or <code>MANUAL</code>. In <code>AUTO</code> mode, the system uses the status of the association execution to determine the compliance status. If the association execution runs successfully, then the association is <code>COMPLIANT</code>. If the association execution doesn't run successfully, the association is <code>NON-COMPLIANT</code>.</p> <p>In <code>MANUAL</code> mode, you must specify the <code>AssociationId</code> as a parameter for the <a>PutComplianceItems</a> API operation. In this case, compliance data isn't managed by State Manager, a capability of Amazon Web Services Systems Manager. It is managed by your direct call to the <a>PutComplianceItems</a> API operation.</p> <p>By default, all associations use <code>AUTO</code> mode.</p>",
    ),
  ),
  'ApplyOnlyAtCronInterval?': type(ApplyOnlyAtCronIntervalSchema).and(
    type('unknown').describe(
      "By default, when you create a new associations, the system runs it immediately after it is created and then according to the schedule you specified. Specify this option if you don't want an association to run immediately after you create it. This parameter isn't supported for rate expressions.",
    ),
  ),
  'CalendarNames?': type(CalendarNameOrARNListSchema).and(
    type('unknown').describe(
      'The names or Amazon Resource Names (ARNs) of the Change Calendar type documents your associations are gated under. The associations for this version only run when that Change Calendar is open. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-change-calendar">Amazon Web Services Systems Manager Change Calendar</a>.',
    ),
  ),
  'TargetLocations?': type(TargetLocationsSchema).and(
    type('unknown').describe(
      'The combination of Amazon Web Services Regions and Amazon Web Services accounts where you wanted to run the association when this association version was created.',
    ),
  ),
  'ScheduleOffset?': type(ScheduleOffsetSchema).and(
    type('unknown').describe(
      'Number of days to wait after the scheduled day to run an association.',
    ),
  ),
  'TargetMaps?': type(TargetMapsSchema).and(
    type('unknown').describe(
      "A key-value mapping of document parameters to target resources. Both Targets and TargetMaps can't be specified together.",
    ),
  ),
}).describe('Information about the association version.')

export type AssociationVersionInfo = typeof AssociationVersionInfoSchema.infer

export const AssociationVersionListSchema = type(type(AssociationVersionInfoSchema).array()).and(
  type('unknown[] >= 1'),
)

export type AssociationVersionList = typeof AssociationVersionListSchema.infer

export const ListAssociationVersionsResultSchema = type({
  'AssociationVersions?': type(AssociationVersionListSchema).and(
    type('unknown').describe(
      'Information about all versions of the association for the specified association ID.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. Use this token to get the next set of results.',
    ),
  ),
})

export type ListAssociationVersionsResult = typeof ListAssociationVersionsResultSchema.infer

export const ListAssociationVersionsRequestSchema = type({
  AssociationId: type(AssociationIdSchema).and(
    type('unknown').describe('The association ID for which you want to view all versions.'),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token to start the list. Use this token to get the next set of results. ',
    ),
  ),
})

export type ListAssociationVersionsRequest = typeof ListAssociationVersionsRequestSchema.infer

export const AssociationSchema = type({
  'Name?': type(DocumentARNSchema).and(type('unknown').describe('The name of the SSM document.')),
  'InstanceId?': type(InstanceIdSchema).and(type('unknown').describe('The managed node ID.')),
  'AssociationId?': type(AssociationIdSchema).and(
    type('unknown').describe(
      'The ID created by the system when you create an association. An association is a binding between a document and a set of targets with a schedule.',
    ),
  ),
  'AssociationVersion?': type(AssociationVersionSchema).and(
    type('unknown').describe('The association version.'),
  ),
  'DocumentVersion?': type(DocumentVersionSchema).and(
    type('unknown').describe(
      "<p>The version of the document used in the association. If you change a document version for a State Manager association, Systems Manager immediately runs the association unless you previously specifed the <code>apply-only-at-cron-interval</code> parameter.</p> <important> <p>State Manager doesn't support running associations that use a new version of a document if that document is shared from another account. State Manager always runs the <code>default</code> version of a document if shared from another account, even though the Systems Manager console shows that a new version was processed. If you want to run an association using a new version of a document shared form another account, you must set the document version to <code>default</code>.</p> </important>",
    ),
  ),
  'Targets?': type(TargetsSchema).and(
    type('unknown').describe(
      'The managed nodes targeted by the request to create an association. You can target all managed nodes in an Amazon Web Services account by specifying the <code>InstanceIds</code> key with a value of <code>*</code>.',
    ),
  ),
  'LastExecutionDate?': type(DateTimeSchema).and(
    type('unknown').describe('The date on which the association was last run.'),
  ),
  'Overview?': type(AssociationOverviewSchema).and(
    type('unknown').describe('Information about the association.'),
  ),
  'ScheduleExpression?': type(ScheduleExpressionSchema).and(
    type('unknown').describe(
      'A cron expression that specifies a schedule when the association runs. The schedule runs in Coordinated Universal Time (UTC).',
    ),
  ),
  'AssociationName?': type(AssociationNameSchema).and(
    type('unknown').describe('The association name.'),
  ),
  'ScheduleOffset?': type(ScheduleOffsetSchema).and(
    type('unknown').describe(
      'Number of days to wait after the scheduled day to run an association.',
    ),
  ),
  'TargetMaps?': type(TargetMapsSchema).and(
    type('unknown').describe(
      "A key-value mapping of document parameters to target resources. Both Targets and TargetMaps can't be specified together.",
    ),
  ),
}).describe(
  'Describes an association of a Amazon Web Services Systems Manager document (SSM document) and a managed node.',
)

export type Association = typeof AssociationSchema.infer

export const AssociationListSchema = type(AssociationSchema).array()

export type AssociationList = typeof AssociationListSchema.infer

export const ListAssociationsResultSchema = type({
  'Associations?': type(AssociationListSchema).and(type('unknown').describe('The associations.')),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
    ),
  ),
})

export type ListAssociationsResult = typeof ListAssociationsResultSchema.infer

export const AssociationFilterKeySchema = type(
  "'InstanceId' | 'Name' | 'AssociationId' | 'AssociationStatusName' | 'LastExecutedBefore' | 'LastExecutedAfter' | 'AssociationName' | 'ResourceGroupName'",
)

export type AssociationFilterKey = typeof AssociationFilterKeySchema.infer

export const AssociationFilterValueSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type AssociationFilterValue = typeof AssociationFilterValueSchema.infer

export const AssociationFilterSchema = type({
  key: type(AssociationFilterKeySchema).and(
    type('unknown').describe(
      '<p>The name of the filter.</p> <note> <p> <code>InstanceId</code> has been deprecated.</p> </note>',
    ),
  ),
  value: type(AssociationFilterValueSchema).and(type('unknown').describe('The filter value.')),
}).describe('Describes a filter.')

export type AssociationFilter = typeof AssociationFilterSchema.infer

export const AssociationFilterListSchema = type(type(AssociationFilterSchema).array()).and(
  type('unknown[] >= 1'),
)

export type AssociationFilterList = typeof AssociationFilterListSchema.infer

export const ListAssociationsRequestSchema = type({
  'AssociationFilterList?': type(AssociationFilterListSchema).and(
    type('unknown').describe(
      "<p>One or more filters. Use a filter to return a more specific list of results.</p> <note> <p>Filtering associations using the <code>InstanceID</code> attribute only returns legacy associations created using the <code>InstanceID</code> attribute. Associations targeting the managed node that are part of the Target Attributes <code>ResourceGroup</code> or <code>Tags</code> aren't returned.</p> </note>",
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
})

export type ListAssociationsRequest = typeof ListAssociationsRequestSchema.infer

export const InstanceTagNameSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type InstanceTagName = typeof InstanceTagNameSchema.infer

export const InvocationTraceOutputSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 2500 || ctx.mustBe('at most 2500 characters'),
)

export type InvocationTraceOutput = typeof InvocationTraceOutputSchema.infer

export const CommandPluginStatusSchema = type(
  "'Pending' | 'InProgress' | 'Success' | 'TimedOut' | 'Cancelled' | 'Failed'",
)

export type CommandPluginStatus = typeof CommandPluginStatusSchema.infer

export const CommandPluginOutputSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 2500 || ctx.mustBe('at most 2500 characters'),
)

export type CommandPluginOutput = typeof CommandPluginOutputSchema.infer

export const CommandPluginSchema = type({
  'Name?': type(CommandPluginNameSchema).and(
    type('unknown').describe(
      'The name of the plugin. Must be one of the following: <code>aws:updateAgent</code>, <code>aws:domainjoin</code>, <code>aws:applications</code>, <code>aws:runPowerShellScript</code>, <code>aws:psmodule</code>, <code>aws:cloudWatch</code>, <code>aws:runShellScript</code>, or <code>aws:updateSSMAgent</code>. ',
    ),
  ),
  'Status?': type(CommandPluginStatusSchema).and(
    type('unknown').describe(
      'The status of this plugin. You can run a document with multiple plugins.',
    ),
  ),
  'StatusDetails?': type(StatusDetailsSchema).and(
    type('unknown').describe(
      "<p>A detailed status of the plugin execution. <code>StatusDetails</code> includes more information than Status because it includes states resulting from error and concurrency control parameters. StatusDetails can show different results than Status. For more information about these statuses, see <a href=\"https://docs.aws.amazon.com/systems-manager/latest/userguide/monitor-commands.html\">Understanding command statuses</a> in the <i>Amazon Web Services Systems Manager User Guide</i>. StatusDetails can be one of the following values:</p> <ul> <li> <p>Pending: The command hasn't been sent to the managed node.</p> </li> <li> <p>In Progress: The command has been sent to the managed node but hasn't reached a terminal state.</p> </li> <li> <p>Success: The execution of the command or plugin was successfully completed. This is a terminal state.</p> </li> <li> <p>Delivery Timed Out: The command wasn't delivered to the managed node before the delivery timeout expired. Delivery timeouts don't count against the parent command's <code>MaxErrors</code> limit, but they do contribute to whether the parent command status is Success or Incomplete. This is a terminal state.</p> </li> <li> <p>Execution Timed Out: Command execution started on the managed node, but the execution wasn't complete before the execution timeout expired. Execution timeouts count against the <code>MaxErrors</code> limit of the parent command. This is a terminal state.</p> </li> <li> <p>Failed: The command wasn't successful on the managed node. For a plugin, this indicates that the result code wasn't zero. For a command invocation, this indicates that the result code for one or more plugins wasn't zero. Invocation failures count against the MaxErrors limit of the parent command. This is a terminal state.</p> </li> <li> <p>Cancelled: The command was terminated before it was completed. This is a terminal state.</p> </li> <li> <p>Undeliverable: The command can't be delivered to the managed node. The managed node might not exist, or it might not be responding. Undeliverable invocations don't count against the parent command's MaxErrors limit, and they don't contribute to whether the parent command status is Success or Incomplete. This is a terminal state.</p> </li> <li> <p>Terminated: The parent command exceeded its MaxErrors limit and subsequent command invocations were canceled by the system. This is a terminal state.</p> </li> </ul>",
    ),
  ),
  'ResponseCode?': type(ResponseCodeSchema).and(
    type('unknown').describe('A numeric response code generated after running the plugin. '),
  ),
  'ResponseStartDateTime?': type(DateTimeSchema).and(
    type('unknown').describe('The time the plugin started running. '),
  ),
  'ResponseFinishDateTime?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The time the plugin stopped running. Could stop prematurely if, for example, a cancel command was sent. ',
    ),
  ),
  'Output?': type(CommandPluginOutputSchema).and(
    type('unknown').describe('Output of the plugin execution.'),
  ),
  'StandardOutputUrl?': type(UrlSchema).and(
    type('unknown').describe(
      "The URL for the complete text written by the plugin to stdout in Amazon S3. If the S3 bucket for the command wasn't specified, then this string is empty.",
    ),
  ),
  'StandardErrorUrl?': type(UrlSchema).and(
    type('unknown').describe(
      "The URL for the complete text written by the plugin to stderr. If execution isn't yet complete, then this string is empty.",
    ),
  ),
  'OutputS3Region?': type(S3RegionSchema).and(
    type('unknown').describe(
      '(Deprecated) You can no longer specify this parameter. The system ignores it. Instead, Amazon Web Services Systems Manager automatically determines the S3 bucket region.',
    ),
  ),
  'OutputS3BucketName?': type(S3BucketNameSchema).and(
    type('unknown').describe(
      '<p>The S3 bucket where the responses to the command executions should be stored. This was requested when issuing the command. For example, in the following response:</p> <p> <code>doc-example-bucket/ab19cb99-a030-46dd-9dfc-8eSAMPLEPre-Fix/i-02573cafcfEXAMPLE/awsrunShellScript</code> </p> <p> <code>doc-example-bucket</code> is the name of the S3 bucket;</p> <p> <code>ab19cb99-a030-46dd-9dfc-8eSAMPLEPre-Fix</code> is the name of the S3 prefix;</p> <p> <code>i-02573cafcfEXAMPLE</code> is the managed node ID;</p> <p> <code>awsrunShellScript</code> is the name of the plugin.</p>',
    ),
  ),
  'OutputS3KeyPrefix?': type(S3KeyPrefixSchema).and(
    type('unknown').describe(
      '<p>The S3 directory path inside the bucket where the responses to the command executions should be stored. This was requested when issuing the command. For example, in the following response:</p> <p> <code>doc-example-bucket/ab19cb99-a030-46dd-9dfc-8eSAMPLEPre-Fix/i-02573cafcfEXAMPLE/awsrunShellScript</code> </p> <p> <code>doc-example-bucket</code> is the name of the S3 bucket;</p> <p> <code>ab19cb99-a030-46dd-9dfc-8eSAMPLEPre-Fix</code> is the name of the S3 prefix;</p> <p> <code>i-02573cafcfEXAMPLE</code> is the managed node ID;</p> <p> <code>awsrunShellScript</code> is the name of the plugin.</p>',
    ),
  ),
}).describe('Describes plugin details.')

export type CommandPlugin = typeof CommandPluginSchema.infer

export const CommandPluginListSchema = type(CommandPluginSchema).array()

export type CommandPluginList = typeof CommandPluginListSchema.infer

export const CommandInvocationSchema = type({
  'CommandId?': type(CommandIdSchema).and(
    type('unknown').describe('The command against which this invocation was requested.'),
  ),
  'InstanceId?': type(InstanceIdSchema).and(
    type('unknown').describe('The managed node ID in which this invocation was requested.'),
  ),
  'InstanceName?': type(InstanceTagNameSchema).and(
    type('unknown').describe('The fully qualified host name of the managed node.'),
  ),
  'Comment?': type(CommentSchema).and(
    type('unknown').describe(
      'User-specified information about the command, such as a brief description of what the command should do.',
    ),
  ),
  'DocumentName?': type(DocumentNameSchema).and(
    type('unknown').describe('The document name that was requested for execution.'),
  ),
  'DocumentVersion?': type(DocumentVersionSchema).and(
    type('unknown').describe('The Systems Manager document (SSM document) version.'),
  ),
  'RequestedDateTime?': type(DateTimeSchema).and(
    type('unknown').describe('The time and date the request was sent to this managed node.'),
  ),
  'Status?': type(CommandInvocationStatusSchema).and(
    type('unknown').describe('Whether or not the invocation succeeded, failed, or is pending.'),
  ),
  'StatusDetails?': type(StatusDetailsSchema).and(
    type('unknown').describe(
      "<p>A detailed status of the command execution for each invocation (each managed node targeted by the command). StatusDetails includes more information than Status because it includes states resulting from error and concurrency control parameters. StatusDetails can show different results than Status. For more information about these statuses, see <a href=\"https://docs.aws.amazon.com/systems-manager/latest/userguide/monitor-commands.html\">Understanding command statuses</a> in the <i>Amazon Web Services Systems Manager User Guide</i>. StatusDetails can be one of the following values:</p> <ul> <li> <p>Pending: The command hasn't been sent to the managed node.</p> </li> <li> <p>In Progress: The command has been sent to the managed node but hasn't reached a terminal state.</p> </li> <li> <p>Success: The execution of the command or plugin was successfully completed. This is a terminal state.</p> </li> <li> <p>Delivery Timed Out: The command wasn't delivered to the managed node before the delivery timeout expired. Delivery timeouts don't count against the parent command's <code>MaxErrors</code> limit, but they do contribute to whether the parent command status is Success or Incomplete. This is a terminal state.</p> </li> <li> <p>Execution Timed Out: Command execution started on the managed node, but the execution wasn't complete before the execution timeout expired. Execution timeouts count against the <code>MaxErrors</code> limit of the parent command. This is a terminal state.</p> </li> <li> <p>Failed: The command wasn't successful on the managed node. For a plugin, this indicates that the result code wasn't zero. For a command invocation, this indicates that the result code for one or more plugins wasn't zero. Invocation failures count against the <code>MaxErrors</code> limit of the parent command. This is a terminal state.</p> </li> <li> <p>Cancelled: The command was terminated before it was completed. This is a terminal state.</p> </li> <li> <p>Undeliverable: The command can't be delivered to the managed node. The managed node might not exist or might not be responding. Undeliverable invocations don't count against the parent command's MaxErrors limit and don't contribute to whether the parent command status is Success or Incomplete. This is a terminal state.</p> </li> <li> <p>Terminated: The parent command exceeded its MaxErrors limit and subsequent command invocations were canceled by the system. This is a terminal state.</p> </li> <li> <p>Delayed: The system attempted to send the command to the managed node but wasn't successful. The system retries again.</p> </li> </ul>",
    ),
  ),
  'TraceOutput?': type(InvocationTraceOutputSchema).and(
    type('unknown').describe(' Gets the trace output sent by the agent. '),
  ),
  'StandardOutputUrl?': type(UrlSchema).and(
    type('unknown').describe(
      "The URL to the plugin's StdOut file in Amazon Simple Storage Service (Amazon S3), if the S3 bucket was defined for the parent command. For an invocation, <code>StandardOutputUrl</code> is populated if there is just one plugin defined for the command, and the S3 bucket was defined for the command.",
    ),
  ),
  'StandardErrorUrl?': type(UrlSchema).and(
    type('unknown').describe(
      "The URL to the plugin's StdErr file in Amazon Simple Storage Service (Amazon S3), if the S3 bucket was defined for the parent command. For an invocation, <code>StandardErrorUrl</code> is populated if there is just one plugin defined for the command, and the S3 bucket was defined for the command.",
    ),
  ),
  'CommandPlugins?': type(CommandPluginListSchema).and(
    type('unknown').describe('Plugins processed by the command.'),
  ),
  'ServiceRole?': type(ServiceRoleSchema).and(
    type('unknown').describe(
      'The Identity and Access Management (IAM) service role that Run Command, a capability of Amazon Web Services Systems Manager, uses to act on your behalf when sending notifications about command status changes on a per managed node basis.',
    ),
  ),
  'NotificationConfig?': type(NotificationConfigSchema).and(
    type('unknown').describe(
      'Configurations for sending notifications about command status changes on a per managed node basis.',
    ),
  ),
  'CloudWatchOutputConfig?': type(CloudWatchOutputConfigSchema).and(
    type('unknown').describe(
      'Amazon CloudWatch Logs information where you want Amazon Web Services Systems Manager to send the command output.',
    ),
  ),
}).describe(
  'An invocation is a copy of a command sent to a specific managed node. A command can apply to one or more managed nodes. A command invocation applies to one managed node. For example, if a user runs <code>SendCommand</code> against three managed nodes, then a command invocation is created for each requested managed node ID. A command invocation returns status and detail information about a command you ran. ',
)

export type CommandInvocation = typeof CommandInvocationSchema.infer

export const CommandInvocationListSchema = type(CommandInvocationSchema).array()

export type CommandInvocationList = typeof CommandInvocationListSchema.infer

export const ListCommandInvocationsResultSchema = type({
  'CommandInvocations?': type(CommandInvocationListSchema).and(
    type('unknown').describe('(Optional) A list of all invocations. '),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '(Optional) The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
})

export type ListCommandInvocationsResult = typeof ListCommandInvocationsResultSchema.infer

export const CommandMaxResultsSchema = type('number.integer >= 1 & number.integer <= 50')

export type CommandMaxResults = typeof CommandMaxResultsSchema.infer

export const CommandFilterKeySchema = type(
  "'InvokedAfter' | 'InvokedBefore' | 'Status' | 'ExecutionStage' | 'DocumentName'",
)

export type CommandFilterKey = typeof CommandFilterKeySchema.infer

export const CommandFilterValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type CommandFilterValue = typeof CommandFilterValueSchema.infer

export const CommandFilterSchema = type({
  key: type(CommandFilterKeySchema).and(
    type('unknown').describe(
      "<p>The name of the filter.</p> <note> <p>The <code>ExecutionStage</code> filter can't be used with the <code>ListCommandInvocations</code> operation, only with <code>ListCommands</code>.</p> </note>",
    ),
  ),
  value: type(CommandFilterValueSchema).and(
    type('unknown').describe(
      '<p>The filter value. Valid values for each filter key are as follows:</p> <ul> <li> <p> <b>InvokedAfter</b>: Specify a timestamp to limit your results. For example, specify <code>2021-07-07T00:00:00Z</code> to see a list of command executions occurring July 7, 2021, and later.</p> </li> <li> <p> <b>InvokedBefore</b>: Specify a timestamp to limit your results. For example, specify <code>2021-07-07T00:00:00Z</code> to see a list of command executions from before July 7, 2021.</p> </li> <li> <p> <b>Status</b>: Specify a valid command status to see a list of all command executions with that status. The status choices depend on the API you call.</p> <p>The status values you can specify for <code>ListCommands</code> are:</p> <ul> <li> <p> <code>Pending</code> </p> </li> <li> <p> <code>InProgress</code> </p> </li> <li> <p> <code>Success</code> </p> </li> <li> <p> <code>Cancelled</code> </p> </li> <li> <p> <code>Failed</code> </p> </li> <li> <p> <code>TimedOut</code> (this includes both Delivery and Execution time outs) </p> </li> <li> <p> <code>AccessDenied</code> </p> </li> <li> <p> <code>DeliveryTimedOut</code> </p> </li> <li> <p> <code>ExecutionTimedOut</code> </p> </li> <li> <p> <code>Incomplete</code> </p> </li> <li> <p> <code>NoInstancesInTag</code> </p> </li> <li> <p> <code>LimitExceeded</code> </p> </li> </ul> <p>The status values you can specify for <code>ListCommandInvocations</code> are:</p> <ul> <li> <p> <code>Pending</code> </p> </li> <li> <p> <code>InProgress</code> </p> </li> <li> <p> <code>Delayed</code> </p> </li> <li> <p> <code>Success</code> </p> </li> <li> <p> <code>Cancelled</code> </p> </li> <li> <p> <code>Failed</code> </p> </li> <li> <p> <code>TimedOut</code> (this includes both Delivery and Execution time outs) </p> </li> <li> <p> <code>AccessDenied</code> </p> </li> <li> <p> <code>DeliveryTimedOut</code> </p> </li> <li> <p> <code>ExecutionTimedOut</code> </p> </li> <li> <p> <code>Undeliverable</code> </p> </li> <li> <p> <code>InvalidPlatform</code> </p> </li> <li> <p> <code>Terminated</code> </p> </li> </ul> </li> <li> <p> <b>DocumentName</b>: Specify name of the Amazon Web Services Systems Manager document (SSM document) for which you want to see command execution results. For example, specify <code>AWS-RunPatchBaseline</code> to see command executions that used this SSM document to perform security patching operations on managed nodes. </p> </li> <li> <p> <b>ExecutionStage</b>: Specify one of the following values (<code>ListCommands</code> operations only):</p> <ul> <li> <p> <code>Executing</code>: Returns a list of command executions that are currently still running.</p> </li> <li> <p> <code>Complete</code>: Returns a list of command executions that have already completed. </p> </li> </ul> </li> </ul>',
    ),
  ),
}).describe(
  "<p>Describes a command filter.</p> <note> <p>A managed node ID can't be specified when a command status is <code>Pending</code> because the command hasn't run on the node yet.</p> </note>",
)

export type CommandFilter = typeof CommandFilterSchema.infer

export const CommandFilterListSchema = type(type(CommandFilterSchema).array()).and(
  type('1 <= unknown[] <= 5'),
)

export type CommandFilterList = typeof CommandFilterListSchema.infer

export const ListCommandInvocationsRequestSchema = type({
  'CommandId?': type(CommandIdSchema).and(
    type('unknown').describe('(Optional) The invocations for a specific command ID.'),
  ),
  'InstanceId?': type(InstanceIdSchema).and(
    type('unknown').describe(
      '(Optional) The command execution details for a specific managed node ID.',
    ),
  ),
  'MaxResults?': type(CommandMaxResultsSchema).and(
    type('unknown').describe(
      '(Optional) The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '(Optional) The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
  'Filters?': type(CommandFilterListSchema).and(
    type('unknown').describe(
      '(Optional) One or more filters. Use a filter to return a more specific list of results.',
    ),
  ),
  'Details?': type(BooleanSchema).and(
    type('unknown').describe(
      '(Optional) If set this returns the response of the command executions and any command output. The default value is <code>false</code>. ',
    ),
  ),
})

export type ListCommandInvocationsRequest = typeof ListCommandInvocationsRequestSchema.infer

export const CommandStatusSchema = type(
  "'Pending' | 'InProgress' | 'Success' | 'Cancelled' | 'Failed' | 'TimedOut' | 'Cancelling'",
)

export type CommandStatus = typeof CommandStatusSchema.infer

export const TargetCountSchema = type('number.integer')

export type TargetCount = typeof TargetCountSchema.infer

export const CompletedCountSchema = type('number.integer')

export type CompletedCount = typeof CompletedCountSchema.infer

export const ErrorCountSchema = type('number.integer')

export type ErrorCount = typeof ErrorCountSchema.infer

export const DeliveryTimedOutCountSchema = type('number.integer')

export type DeliveryTimedOutCount = typeof DeliveryTimedOutCountSchema.infer

export const CommandSchema = type({
  'CommandId?': type(CommandIdSchema).and(
    type('unknown').describe('A unique identifier for this command.'),
  ),
  'DocumentName?': type(DocumentNameSchema).and(
    type('unknown').describe('The name of the document requested for execution.'),
  ),
  'DocumentVersion?': type(DocumentVersionSchema).and(
    type('unknown').describe('The Systems Manager document (SSM document) version.'),
  ),
  'Comment?': type(CommentSchema).and(
    type('unknown').describe(
      'User-specified information about the command, such as a brief description of what the command should do.',
    ),
  ),
  'ExpiresAfter?': type(DateTimeSchema).and(
    type('unknown').describe(
      'If a command expires, it changes status to <code>DeliveryTimedOut</code> for all invocations that have the status <code>InProgress</code>, <code>Pending</code>, or <code>Delayed</code>. <code>ExpiresAfter</code> is calculated based on the total timeout for the overall command. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/monitor-commands.html?icmpid=docs_ec2_console#monitor-about-status-timeouts">Understanding command timeout values</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
    ),
  ),
  'Parameters?': type(ParametersSchema).and(
    type('unknown').describe(
      'The parameter values to be inserted in the document when running the command.',
    ),
  ),
  'InstanceIds?': type(InstanceIdListSchema).and(
    type('unknown').describe('The managed node IDs against which this command was requested.'),
  ),
  'Targets?': type(TargetsSchema).and(
    type('unknown').describe(
      "An array of search criteria that targets managed nodes using a Key,Value combination that you specify. Targets is required if you don't provide one or more managed node IDs in the call.",
    ),
  ),
  'RequestedDateTime?': type(DateTimeSchema).and(
    type('unknown').describe('The date and time the command was requested.'),
  ),
  'Status?': type(CommandStatusSchema).and(type('unknown').describe('The status of the command.')),
  'StatusDetails?': type(StatusDetailsSchema).and(
    type('unknown').describe(
      "<p>A detailed status of the command execution. <code>StatusDetails</code> includes more information than <code>Status</code> because it includes states resulting from error and concurrency control parameters. <code>StatusDetails</code> can show different results than Status. For more information about these statuses, see <a href=\"https://docs.aws.amazon.com/systems-manager/latest/userguide/monitor-commands.html\">Understanding command statuses</a> in the <i>Amazon Web Services Systems Manager User Guide</i>. StatusDetails can be one of the following values:</p> <ul> <li> <p>Pending: The command hasn't been sent to any managed nodes.</p> </li> <li> <p>In Progress: The command has been sent to at least one managed node but hasn't reached a final state on all managed nodes.</p> </li> <li> <p>Success: The command successfully ran on all invocations. This is a terminal state.</p> </li> <li> <p>Delivery Timed Out: The value of MaxErrors or more command invocations shows a status of Delivery Timed Out. This is a terminal state.</p> </li> <li> <p>Execution Timed Out: The value of MaxErrors or more command invocations shows a status of Execution Timed Out. This is a terminal state.</p> </li> <li> <p>Failed: The value of MaxErrors or more command invocations shows a status of Failed. This is a terminal state.</p> </li> <li> <p>Incomplete: The command was attempted on all managed nodes and one or more invocations doesn't have a value of Success but not enough invocations failed for the status to be Failed. This is a terminal state.</p> </li> <li> <p>Cancelled: The command was terminated before it was completed. This is a terminal state.</p> </li> <li> <p>Rate Exceeded: The number of managed nodes targeted by the command exceeded the account limit for pending invocations. The system has canceled the command before running it on any managed node. This is a terminal state.</p> </li> <li> <p>Delayed: The system attempted to send the command to the managed node but wasn't successful. The system retries again.</p> </li> </ul>",
    ),
  ),
  'OutputS3Region?': type(S3RegionSchema).and(
    type('unknown').describe(
      '(Deprecated) You can no longer specify this parameter. The system ignores it. Instead, Systems Manager automatically determines the Amazon Web Services Region of the S3 bucket.',
    ),
  ),
  'OutputS3BucketName?': type(S3BucketNameSchema).and(
    type('unknown').describe(
      'The S3 bucket where the responses to the command executions should be stored. This was requested when issuing the command.',
    ),
  ),
  'OutputS3KeyPrefix?': type(S3KeyPrefixSchema).and(
    type('unknown').describe(
      'The S3 directory path inside the bucket where the responses to the command executions should be stored. This was requested when issuing the command.',
    ),
  ),
  'MaxConcurrency?': type(MaxConcurrencySchema).and(
    type('unknown').describe(
      'The maximum number of managed nodes that are allowed to run the command at the same time. You can specify a number of managed nodes, such as 10, or a percentage of nodes, such as 10%. The default value is 50. For more information about how to use <code>MaxConcurrency</code>, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/run-command.html">Running commands using Systems Manager Run Command</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
    ),
  ),
  'MaxErrors?': type(MaxErrorsSchema).and(
    type('unknown').describe(
      'The maximum number of errors allowed before the system stops sending the command to additional targets. You can specify a number of errors, such as 10, or a percentage or errors, such as 10%. The default value is <code>0</code>. For more information about how to use <code>MaxErrors</code>, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/run-command.html">Running commands using Systems Manager Run Command</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
    ),
  ),
  'TargetCount?': type(TargetCountSchema).and(
    type('unknown').describe('The number of targets for the command.'),
  ),
  'CompletedCount?': type(CompletedCountSchema).and(
    type('unknown').describe(
      'The number of targets for which the command invocation reached a terminal state. Terminal states include the following: Success, Failed, Execution Timed Out, Delivery Timed Out, Cancelled, Terminated, or Undeliverable.',
    ),
  ),
  'ErrorCount?': type(ErrorCountSchema).and(
    type('unknown').describe(
      'The number of targets for which the status is Failed or Execution Timed Out.',
    ),
  ),
  'DeliveryTimedOutCount?': type(DeliveryTimedOutCountSchema).and(
    type('unknown').describe('The number of targets for which the status is Delivery Timed Out.'),
  ),
  'ServiceRole?': type(ServiceRoleSchema).and(
    type('unknown').describe(
      'The Identity and Access Management (IAM) service role that Run Command, a capability of Amazon Web Services Systems Manager, uses to act on your behalf when sending notifications about command status changes. ',
    ),
  ),
  'NotificationConfig?': type(NotificationConfigSchema).and(
    type('unknown').describe(
      'Configurations for sending notifications about command status changes. ',
    ),
  ),
  'CloudWatchOutputConfig?': type(CloudWatchOutputConfigSchema).and(
    type('unknown').describe(
      'Amazon CloudWatch Logs information where you want Amazon Web Services Systems Manager to send the command output.',
    ),
  ),
  'TimeoutSeconds?': type(TimeoutSecondsSchema).and(
    type('unknown').describe('The <code>TimeoutSeconds</code> value specified for a command.'),
  ),
  'AlarmConfiguration?': type(AlarmConfigurationSchema).and(
    type('unknown').describe('The details for the CloudWatch alarm applied to your command.'),
  ),
  'TriggeredAlarms?': type(AlarmStateInformationListSchema).and(
    type('unknown').describe('The CloudWatch alarm that was invoked by the command.'),
  ),
}).describe('Describes a command request.')

export type Command = typeof CommandSchema.infer

export const CommandListSchema = type(CommandSchema).array()

export type CommandList = typeof CommandListSchema.infer

export const ListCommandsResultSchema = type({
  'Commands?': type(CommandListSchema).and(
    type('unknown').describe('(Optional) The list of commands requested by the user. '),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '(Optional) The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
})

export type ListCommandsResult = typeof ListCommandsResultSchema.infer

export const ListCommandsRequestSchema = type({
  'CommandId?': type(CommandIdSchema).and(
    type('unknown').describe('(Optional) If provided, lists only the specified command.'),
  ),
  'InstanceId?': type(InstanceIdSchema).and(
    type('unknown').describe(
      "<p>(Optional) Lists commands issued against this managed node ID.</p> <note> <p>You can't specify a managed node ID in the same command that you specify <code>Status</code> = <code>Pending</code>. This is because the command hasn't reached the managed node yet.</p> </note>",
    ),
  ),
  'MaxResults?': type(CommandMaxResultsSchema).and(
    type('unknown').describe(
      '(Optional) The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '(Optional) The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
  'Filters?': type(CommandFilterListSchema).and(
    type('unknown').describe(
      '(Optional) One or more filters. Use a filter to return a more specific list of results. ',
    ),
  ),
})

export type ListCommandsRequest = typeof ListCommandsRequestSchema.infer

export const ComplianceTypeNameSchema = type('string')
  .and(/[A-Za-z0-9_\-]\w+|Custom:[a-zA-Z0-9_\-]\w+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type ComplianceTypeName = typeof ComplianceTypeNameSchema.infer

export const ComplianceResourceTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type ComplianceResourceType = typeof ComplianceResourceTypeSchema.infer

export const ComplianceResourceIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type ComplianceResourceId = typeof ComplianceResourceIdSchema.infer

export const ComplianceItemIdSchema = type('string')

export type ComplianceItemId = typeof ComplianceItemIdSchema.infer

export const ComplianceItemTitleSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
)

export type ComplianceItemTitle = typeof ComplianceItemTitleSchema.infer

export const ComplianceStatusSchema = type("'COMPLIANT' | 'NON_COMPLIANT'")

export type ComplianceStatus = typeof ComplianceStatusSchema.infer

export const ComplianceSeveritySchema = type(
  "'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' | 'INFORMATIONAL' | 'UNSPECIFIED'",
)

export type ComplianceSeverity = typeof ComplianceSeveritySchema.infer

export const ComplianceExecutionIdSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
)

export type ComplianceExecutionId = typeof ComplianceExecutionIdSchema.infer

export const ComplianceExecutionTypeSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
)

export type ComplianceExecutionType = typeof ComplianceExecutionTypeSchema.infer

export const ComplianceExecutionSummarySchema = type({
  ExecutionTime: type(DateTimeSchema).and(
    type('unknown').describe(
      "The time the execution ran as a datetime object that is saved in the following format: yyyy-MM-dd'T'HH:mm:ss'Z'.",
    ),
  ),
  'ExecutionId?': type(ComplianceExecutionIdSchema).and(
    type('unknown').describe(
      'An ID created by the system when <code>PutComplianceItems</code> was called. For example, <code>CommandID</code> is a valid execution ID. You can use this ID in subsequent calls.',
    ),
  ),
  'ExecutionType?': type(ComplianceExecutionTypeSchema).and(
    type('unknown').describe(
      'The type of execution. For example, <code>Command</code> is a valid execution type.',
    ),
  ),
}).describe(
  "A summary of the call execution that includes an execution ID, the type of execution (for example, <code>Command</code>), and the date/time of the execution using a datetime object that is saved in the following format: yyyy-MM-dd'T'HH:mm:ss'Z'.",
)

export type ComplianceExecutionSummary = typeof ComplianceExecutionSummarySchema.infer

export const ComplianceItemDetailsSchema = type({ '[string]': AttributeValueSchema })

export type ComplianceItemDetails = typeof ComplianceItemDetailsSchema.infer

export const ComplianceItemSchema = type({
  'ComplianceType?': type(ComplianceTypeNameSchema).and(
    type('unknown').describe(
      'The compliance type. For example, Association (for a State Manager association), Patch, or Custom:<code>string</code> are all valid compliance types.',
    ),
  ),
  'ResourceType?': type(ComplianceResourceTypeSchema).and(
    type('unknown').describe(
      'The type of resource. <code>ManagedInstance</code> is currently the only supported resource type.',
    ),
  ),
  'ResourceId?': type(ComplianceResourceIdSchema).and(
    type('unknown').describe('An ID for the resource. For a managed node, this is the node ID.'),
  ),
  'Id?': type(ComplianceItemIdSchema).and(
    type('unknown').describe(
      'An ID for the compliance item. For example, if the compliance item is a Windows patch, the ID could be the number of the KB article; for example: KB4010320.',
    ),
  ),
  'Title?': type(ComplianceItemTitleSchema).and(
    type('unknown').describe(
      'A title for the compliance item. For example, if the compliance item is a Windows patch, the title could be the title of the KB article for the patch; for example: Security Update for Active Directory Federation Services.',
    ),
  ),
  'Status?': type(ComplianceStatusSchema).and(
    type('unknown').describe(
      "The status of the compliance item. An item is either COMPLIANT, NON_COMPLIANT, or an empty string (for Windows patches that aren't applicable).",
    ),
  ),
  'Severity?': type(ComplianceSeveritySchema).and(
    type('unknown').describe(
      'The severity of the compliance status. Severity can be one of the following: Critical, High, Medium, Low, Informational, Unspecified.',
    ),
  ),
  'ExecutionSummary?': type(ComplianceExecutionSummarySchema).and(
    type('unknown').describe(
      'A summary for the compliance item. The summary includes an execution ID, the execution type (for example, command), and the execution time.',
    ),
  ),
  'Details?': type(ComplianceItemDetailsSchema).and(
    type('unknown').describe('A "Key": "Value" tag combination for the compliance item.'),
  ),
}).describe(
  'Information about the compliance as defined by the resource type. For example, for a patch resource type, <code>Items</code> includes information about the PatchSeverity, Classification, and so on.',
)

export type ComplianceItem = typeof ComplianceItemSchema.infer

export const ComplianceItemListSchema = type(ComplianceItemSchema).array()

export type ComplianceItemList = typeof ComplianceItemListSchema.infer

export const ListComplianceItemsResultSchema = type({
  'ComplianceItems?': type(ComplianceItemListSchema).and(
    type('unknown').describe('A list of compliance information for the specified resource ID. '),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. Use this token to get the next set of results.',
    ),
  ),
})

export type ListComplianceItemsResult = typeof ListComplianceItemsResultSchema.infer

export const ComplianceStringFilterKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type ComplianceStringFilterKey = typeof ComplianceStringFilterKeySchema.infer

export const ComplianceFilterValueSchema = type('string')

export type ComplianceFilterValue = typeof ComplianceFilterValueSchema.infer

export const ComplianceStringFilterValueListSchema = type(
  type(ComplianceFilterValueSchema).array(),
).and(type('1 <= unknown[] <= 20'))

export type ComplianceStringFilterValueList = typeof ComplianceStringFilterValueListSchema.infer

export const ComplianceQueryOperatorTypeSchema = type(
  "'EQUAL' | 'NOT_EQUAL' | 'BEGIN_WITH' | 'LESS_THAN' | 'GREATER_THAN'",
)

export type ComplianceQueryOperatorType = typeof ComplianceQueryOperatorTypeSchema.infer

export const ComplianceStringFilterSchema = type({
  'Key?': type(ComplianceStringFilterKeySchema).and(
    type('unknown').describe('The name of the filter.'),
  ),
  'Values?': type(ComplianceStringFilterValueListSchema).and(
    type('unknown').describe('The value for which to search.'),
  ),
  'Type?': type(ComplianceQueryOperatorTypeSchema).and(
    type('unknown').describe(
      'The type of comparison that should be performed for the value: Equal, NotEqual, BeginWith, LessThan, or GreaterThan.',
    ),
  ),
}).describe('One or more filters. Use a filter to return a more specific list of results.')

export type ComplianceStringFilter = typeof ComplianceStringFilterSchema.infer

export const ComplianceStringFilterListSchema = type(ComplianceStringFilterSchema).array()

export type ComplianceStringFilterList = typeof ComplianceStringFilterListSchema.infer

export const ComplianceResourceIdListSchema = type(type(ComplianceResourceIdSchema).array()).and(
  type('unknown[] >= 1'),
)

export type ComplianceResourceIdList = typeof ComplianceResourceIdListSchema.infer

export const ComplianceResourceTypeListSchema = type(
  type(ComplianceResourceTypeSchema).array(),
).and(type('unknown[] >= 1'))

export type ComplianceResourceTypeList = typeof ComplianceResourceTypeListSchema.infer

export const ListComplianceItemsRequestSchema = type({
  'Filters?': type(ComplianceStringFilterListSchema).and(
    type('unknown').describe(
      'One or more compliance filters. Use a filter to return a more specific list of results.',
    ),
  ),
  'ResourceIds?': type(ComplianceResourceIdListSchema).and(
    type('unknown').describe(
      'The ID for the resources from which to get compliance information. Currently, you can only specify one resource ID.',
    ),
  ),
  'ResourceTypes?': type(ComplianceResourceTypeListSchema).and(
    type('unknown').describe(
      'The type of resource from which to get compliance information. Currently, the only supported resource type is <code>ManagedInstance</code>.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token to start the list. Use this token to get the next set of results. ',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
    ),
  ),
})

export type ListComplianceItemsRequest = typeof ListComplianceItemsRequestSchema.infer

export const ComplianceSummaryCountSchema = type('number.integer')

export type ComplianceSummaryCount = typeof ComplianceSummaryCountSchema.infer

export const SeveritySummarySchema = type({
  'CriticalCount?': type(ComplianceSummaryCountSchema).and(
    type('unknown').describe(
      'The total number of resources or compliance items that have a severity level of <code>Critical</code>. Critical severity is determined by the organization that published the compliance items.',
    ),
  ),
  'HighCount?': type(ComplianceSummaryCountSchema).and(
    type('unknown').describe(
      'The total number of resources or compliance items that have a severity level of high. High severity is determined by the organization that published the compliance items.',
    ),
  ),
  'MediumCount?': type(ComplianceSummaryCountSchema).and(
    type('unknown').describe(
      'The total number of resources or compliance items that have a severity level of medium. Medium severity is determined by the organization that published the compliance items.',
    ),
  ),
  'LowCount?': type(ComplianceSummaryCountSchema).and(
    type('unknown').describe(
      'The total number of resources or compliance items that have a severity level of low. Low severity is determined by the organization that published the compliance items.',
    ),
  ),
  'InformationalCount?': type(ComplianceSummaryCountSchema).and(
    type('unknown').describe(
      'The total number of resources or compliance items that have a severity level of informational. Informational severity is determined by the organization that published the compliance items.',
    ),
  ),
  'UnspecifiedCount?': type(ComplianceSummaryCountSchema).and(
    type('unknown').describe(
      'The total number of resources or compliance items that have a severity level of unspecified. Unspecified severity is determined by the organization that published the compliance items.',
    ),
  ),
}).describe(
  'The number of managed nodes found for each patch severity level defined in the request filter.',
)

export type SeveritySummary = typeof SeveritySummarySchema.infer

export const CompliantSummarySchema = type({
  'CompliantCount?': type(ComplianceSummaryCountSchema).and(
    type('unknown').describe('The total number of resources that are compliant.'),
  ),
  'SeveritySummary?': type(SeveritySummarySchema).and(
    type('unknown').describe('A summary of the compliance severity by compliance type.'),
  ),
}).describe(
  'A summary of resources that are compliant. The summary is organized according to the resource count for each compliance type.',
)

export type CompliantSummary = typeof CompliantSummarySchema.infer

export const NonCompliantSummarySchema = type({
  'NonCompliantCount?': type(ComplianceSummaryCountSchema).and(
    type('unknown').describe("The total number of compliance items that aren't compliant."),
  ),
  'SeveritySummary?': type(SeveritySummarySchema).and(
    type('unknown').describe('A summary of the non-compliance severity by compliance type'),
  ),
}).describe(
  "A summary of resources that aren't compliant. The summary is organized according to resource type.",
)

export type NonCompliantSummary = typeof NonCompliantSummarySchema.infer

export const ComplianceSummaryItemSchema = type({
  'ComplianceType?': type(ComplianceTypeNameSchema).and(
    type('unknown').describe(
      'The type of compliance item. For example, the compliance type can be Association, Patch, or Custom:string.',
    ),
  ),
  'CompliantSummary?': type(CompliantSummarySchema).and(
    type('unknown').describe('A list of COMPLIANT items for the specified compliance type.'),
  ),
  'NonCompliantSummary?': type(NonCompliantSummarySchema).and(
    type('unknown').describe('A list of NON_COMPLIANT items for the specified compliance type.'),
  ),
}).describe('A summary of compliance information by compliance type.')

export type ComplianceSummaryItem = typeof ComplianceSummaryItemSchema.infer

export const ComplianceSummaryItemListSchema = type(ComplianceSummaryItemSchema).array()

export type ComplianceSummaryItemList = typeof ComplianceSummaryItemListSchema.infer

export const ListComplianceSummariesResultSchema = type({
  'ComplianceSummaryItems?': type(ComplianceSummaryItemListSchema).and(
    type('unknown').describe(
      'A list of compliant and non-compliant summary counts based on compliance types. For example, this call returns State Manager associations, patches, or custom compliance types according to the filter criteria that you specified.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. Use this token to get the next set of results.',
    ),
  ),
})

export type ListComplianceSummariesResult = typeof ListComplianceSummariesResultSchema.infer

export const ListComplianceSummariesRequestSchema = type({
  'Filters?': type(ComplianceStringFilterListSchema).and(
    type('unknown').describe(
      'One or more compliance or inventory filters. Use a filter to return a more specific list of results.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token to start the list. Use this token to get the next set of results. ',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return for this call. Currently, you can specify null or 50. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
    ),
  ),
})

export type ListComplianceSummariesRequest = typeof ListComplianceSummariesRequestSchema.infer

export const DocumentReviewCommentTypeSchema = type("'Comment'")

export type DocumentReviewCommentType = typeof DocumentReviewCommentTypeSchema.infer

export const DocumentReviewCommentSchema = type('string')
  .and(/^(?!\s*$).+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type DocumentReviewComment = typeof DocumentReviewCommentSchema.infer

export const DocumentReviewCommentSourceSchema = type({
  'Type?': type(DocumentReviewCommentTypeSchema).and(
    type('unknown').describe(
      'The type of information added to a review request. Currently, only the value <code>Comment</code> is supported.',
    ),
  ),
  'Content?': type(DocumentReviewCommentSchema).and(
    type('unknown').describe(
      'The content of a comment entered by a user who requests a review of a new document version, or who reviews the new version.',
    ),
  ),
}).describe('Information about comments added to a document review request.')

export type DocumentReviewCommentSource = typeof DocumentReviewCommentSourceSchema.infer

export const DocumentReviewCommentListSchema = type(
  type(DocumentReviewCommentSourceSchema).array(),
).and(type('0 <= unknown[] <= 1'))

export type DocumentReviewCommentList = typeof DocumentReviewCommentListSchema.infer

export const DocumentReviewerResponseSourceSchema = type({
  'CreateTime?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The date and time that a reviewer entered a response to a document review request.',
    ),
  ),
  'UpdatedTime?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The date and time that a reviewer last updated a response to a document review request.',
    ),
  ),
  'ReviewStatus?': type(ReviewStatusSchema).and(
    type('unknown').describe(
      '<p>The current review status of a new custom SSM document created by a member of your organization, or of the latest version of an existing SSM document.</p> <p>Only one version of a document can be in the APPROVED state at a time. When a new version is approved, the status of the previous version changes to REJECTED.</p> <p>Only one version of a document can be in review, or PENDING, at a time.</p>',
    ),
  ),
  'Comment?': type(DocumentReviewCommentListSchema).and(
    type('unknown').describe(
      'The comment entered by a reviewer as part of their document review response.',
    ),
  ),
  'Reviewer?': type(ReviewerSchema).and(
    type('unknown').describe(
      'The user in your organization assigned to review a document request.',
    ),
  ),
}).describe("Information about a reviewer's response to a document review request.")

export type DocumentReviewerResponseSource = typeof DocumentReviewerResponseSourceSchema.infer

export const DocumentReviewerResponseListSchema = type(DocumentReviewerResponseSourceSchema).array()

export type DocumentReviewerResponseList = typeof DocumentReviewerResponseListSchema.infer

export const DocumentMetadataResponseInfoSchema = type({
  'ReviewerResponse?': type(DocumentReviewerResponseListSchema).and(
    type('unknown').describe("Details about a reviewer's response to a document review request."),
  ),
}).describe('Details about the response to a document review request.')

export type DocumentMetadataResponseInfo = typeof DocumentMetadataResponseInfoSchema.infer

export const ListDocumentMetadataHistoryResponseSchema = type({
  'Name?': type(DocumentNameSchema).and(
    type('unknown').describe('The name of the change template.'),
  ),
  'DocumentVersion?': type(DocumentVersionSchema).and(
    type('unknown').describe('The version of the change template.'),
  ),
  'Author?': type(DocumentAuthorSchema).and(
    type('unknown').describe(
      'The user ID of the person in the organization who requested the review of the change template.',
    ),
  ),
  'Metadata?': type(DocumentMetadataResponseInfoSchema).and(
    type('unknown').describe(
      'Information about the response to the change template approval request.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
    ),
  ),
})

export type ListDocumentMetadataHistoryResponse =
  typeof ListDocumentMetadataHistoryResponseSchema.infer

export const DocumentMetadataEnumSchema = type("'DocumentReviews'")

export type DocumentMetadataEnum = typeof DocumentMetadataEnumSchema.infer

export const ListDocumentMetadataHistoryRequestSchema = type({
  Name: type(DocumentNameSchema).and(type('unknown').describe('The name of the change template.')),
  'DocumentVersion?': type(DocumentVersionSchema).and(
    type('unknown').describe('The version of the change template.'),
  ),
  Metadata: type(DocumentMetadataEnumSchema).and(
    type('unknown').describe(
      'The type of data for which details are being requested. Currently, the only supported value is <code>DocumentReviews</code>.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
    ),
  ),
})

export type ListDocumentMetadataHistoryRequest =
  typeof ListDocumentMetadataHistoryRequestSchema.infer

export const DocumentVersionInfoSchema = type({
  'Name?': type(DocumentNameSchema).and(type('unknown').describe('The document name.')),
  'DisplayName?': type(DocumentDisplayNameSchema).and(
    type('unknown').describe(
      'The friendly name of the SSM document. This value can differ for each version of the document. If you want to update this value, see <a>UpdateDocument</a>.',
    ),
  ),
  'DocumentVersion?': type(DocumentVersionSchema).and(
    type('unknown').describe('The document version.'),
  ),
  'VersionName?': type(DocumentVersionNameSchema).and(
    type('unknown').describe(
      'The version of the artifact associated with the document. For example, "Release 12, Update 6". This value is unique across all versions of a document, and can\'t be changed.',
    ),
  ),
  'CreatedDate?': type(DateTimeSchema).and(
    type('unknown').describe('The date the document was created.'),
  ),
  'IsDefaultVersion?': type(BooleanSchema).and(
    type('unknown').describe('An identifier for the default version of the document.'),
  ),
  'DocumentFormat?': type(DocumentFormatSchema).and(
    type('unknown').describe('The document format, either JSON or YAML.'),
  ),
  'Status?': type(DocumentStatusSchema).and(
    type('unknown').describe(
      'The status of the SSM document, such as <code>Creating</code>, <code>Active</code>, <code>Failed</code>, and <code>Deleting</code>.',
    ),
  ),
  'StatusInformation?': type(DocumentStatusInformationSchema).and(
    type('unknown').describe(
      'A message returned by Amazon Web Services Systems Manager that explains the <code>Status</code> value. For example, a <code>Failed</code> status might be explained by the <code>StatusInformation</code> message, "The specified S3 bucket doesn\'t exist. Verify that the URL of the S3 bucket is correct."',
    ),
  ),
  'ReviewStatus?': type(ReviewStatusSchema).and(
    type('unknown').describe(
      'The current status of the approval review for the latest version of the document.',
    ),
  ),
}).describe('Version information about the document.')

export type DocumentVersionInfo = typeof DocumentVersionInfoSchema.infer

export const DocumentVersionListSchema = type(type(DocumentVersionInfoSchema).array()).and(
  type('unknown[] >= 1'),
)

export type DocumentVersionList = typeof DocumentVersionListSchema.infer

export const ListDocumentVersionsResultSchema = type({
  'DocumentVersions?': type(DocumentVersionListSchema).and(
    type('unknown').describe('The document versions.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
    ),
  ),
})

export type ListDocumentVersionsResult = typeof ListDocumentVersionsResultSchema.infer

export const ListDocumentVersionsRequestSchema = type({
  Name: type(DocumentARNSchema).and(
    type('unknown').describe(
      'The name of the document. You can specify an Amazon Resource Name (ARN).',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
})

export type ListDocumentVersionsRequest = typeof ListDocumentVersionsRequestSchema.infer

export const DocumentIdentifierSchema = type({
  'Name?': type(DocumentARNSchema).and(type('unknown').describe('The name of the SSM document.')),
  'CreatedDate?': type(DateTimeSchema).and(
    type('unknown').describe('The date the SSM document was created.'),
  ),
  'DisplayName?': type(DocumentDisplayNameSchema).and(
    type('unknown').describe(
      'An optional field where you can specify a friendly name for the SSM document. This value can differ for each version of the document. If you want to update this value, see <a>UpdateDocument</a>.',
    ),
  ),
  'Owner?': type(DocumentOwnerSchema).and(
    type('unknown').describe('The Amazon Web Services user that created the document.'),
  ),
  'VersionName?': type(DocumentVersionNameSchema).and(
    type('unknown').describe(
      'An optional field specifying the version of the artifact associated with the document. For example, "Release 12, Update 6". This value is unique across all versions of a document, and can\'t be changed.',
    ),
  ),
  'PlatformTypes?': type(PlatformTypeListSchema).and(
    type('unknown').describe('The operating system platform. '),
  ),
  'DocumentVersion?': type(DocumentVersionSchema).and(
    type('unknown').describe('The document version.'),
  ),
  'DocumentType?': type(DocumentTypeSchema).and(type('unknown').describe('The document type.')),
  'SchemaVersion?': type(DocumentSchemaVersionSchema).and(
    type('unknown').describe('The schema version.'),
  ),
  'DocumentFormat?': type(DocumentFormatSchema).and(
    type('unknown').describe('The document format, either JSON or YAML.'),
  ),
  'TargetType?': type(TargetTypeSchema).and(
    type('unknown').describe(
      'The target type which defines the kinds of resources the document can run on. For example, <code>/AWS::EC2::Instance</code>. For a list of valid resource types, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services resource and property types reference</a> in the <i>CloudFormation User Guide</i>. ',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The tags, or metadata, that have been applied to the document.'),
  ),
  'Requires?': type(DocumentRequiresListSchema).and(
    type('unknown').describe(
      'A list of SSM documents required by a document. For example, an <code>ApplicationConfiguration</code> document requires an <code>ApplicationConfigurationSchema</code> document.',
    ),
  ),
  'ReviewStatus?': type(ReviewStatusSchema).and(
    type('unknown').describe('The current status of a document review.'),
  ),
  'Author?': type(DocumentAuthorSchema).and(
    type('unknown').describe('The user in your organization who created the document.'),
  ),
}).describe('Describes the name of a SSM document.')

export type DocumentIdentifier = typeof DocumentIdentifierSchema.infer

export const DocumentIdentifierListSchema = type(DocumentIdentifierSchema).array()

export type DocumentIdentifierList = typeof DocumentIdentifierListSchema.infer

export const ListDocumentsResultSchema = type({
  'DocumentIdentifiers?': type(DocumentIdentifierListSchema).and(
    type('unknown').describe('The names of the SSM documents.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
    ),
  ),
})

export type ListDocumentsResult = typeof ListDocumentsResultSchema.infer

export const DocumentFilterKeySchema = type("'Name' | 'Owner' | 'PlatformTypes' | 'DocumentType'")

export type DocumentFilterKey = typeof DocumentFilterKeySchema.infer

export const DocumentFilterValueSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type DocumentFilterValue = typeof DocumentFilterValueSchema.infer

export const DocumentFilterSchema = type({
  key: type(DocumentFilterKeySchema).and(type('unknown').describe('The name of the filter.')),
  value: type(DocumentFilterValueSchema).and(type('unknown').describe('The value of the filter.')),
}).describe('This data type is deprecated. Instead, use <a>DocumentKeyValuesFilter</a>.')

export type DocumentFilter = typeof DocumentFilterSchema.infer

export const DocumentFilterListSchema = type(type(DocumentFilterSchema).array()).and(
  type('unknown[] >= 1'),
)

export type DocumentFilterList = typeof DocumentFilterListSchema.infer

export const DocumentKeyValuesFilterKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type DocumentKeyValuesFilterKey = typeof DocumentKeyValuesFilterKeySchema.infer

export const DocumentKeyValuesFilterValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type DocumentKeyValuesFilterValue = typeof DocumentKeyValuesFilterValueSchema.infer

export const DocumentKeyValuesFilterValuesSchema = type(DocumentKeyValuesFilterValueSchema).array()

export type DocumentKeyValuesFilterValues = typeof DocumentKeyValuesFilterValuesSchema.infer

export const DocumentKeyValuesFilterSchema = type({
  'Key?': type(DocumentKeyValuesFilterKeySchema).and(
    type('unknown').describe('The name of the filter key.'),
  ),
  'Values?': type(DocumentKeyValuesFilterValuesSchema).and(
    type('unknown').describe('The value for the filter key.'),
  ),
}).describe(
  '<p>One or more filters. Use a filter to return a more specific list of documents.</p> <p>For keys, you can specify one or more tags that have been applied to a document. </p> <p>You can also use Amazon Web Services-provided keys, some of which have specific allowed values. These keys and their associated values are as follows:</p> <dl> <dt>DocumentType</dt> <dd> <ul> <li> <p> <code>ApplicationConfiguration</code> </p> </li> <li> <p> <code>ApplicationConfigurationSchema</code> </p> </li> <li> <p> <code>Automation</code> </p> </li> <li> <p> <code>ChangeCalendar</code> </p> </li> <li> <p> <code>Command</code> </p> </li> <li> <p> <code>Package</code> </p> </li> <li> <p> <code>Policy</code> </p> </li> <li> <p> <code>Session</code> </p> </li> </ul> </dd> <dt>Owner</dt> <dd> <p>Note that only one <code>Owner</code> can be specified in a request. For example: <code>Key=Owner,Values=Self</code>.</p> <ul> <li> <p> <code>Amazon</code> </p> </li> <li> <p> <code>Private</code> </p> </li> <li> <p> <code>Public</code> </p> </li> <li> <p> <code>Self</code> </p> </li> <li> <p> <code>ThirdParty</code> </p> </li> </ul> </dd> <dt>PlatformTypes</dt> <dd> <ul> <li> <p> <code>Linux</code> </p> </li> <li> <p> <code>Windows</code> </p> </li> </ul> </dd> </dl> <p> <code>Name</code> is another Amazon Web Services-provided key. If you use <code>Name</code> as a key, you can use a name prefix to return a list of documents. For example, in the Amazon Web Services CLI, to return a list of all documents that begin with <code>Te</code>, run the following command:</p> <p> <code>aws ssm list-documents --filters Key=Name,Values=Te</code> </p> <p>You can also use the <code>TargetType</code> Amazon Web Services-provided key. For a list of valid resource type values that can be used with this key, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services resource and property types reference</a> in the <i>CloudFormation User Guide</i>.</p> <p>If you specify more than two keys, only documents that are identified by all the tags are returned in the results. If you specify more than two values for a key, documents that are identified by any of the values are returned in the results.</p> <p>To specify a custom key-value pair, use the format <code>Key=tag:tagName,Values=valueName</code>.</p> <p>For example, if you created a key called region and are using the Amazon Web Services CLI to call the <code>list-documents</code> command: </p> <p> <code>aws ssm list-documents --filters Key=tag:region,Values=east,west Key=Owner,Values=Self</code> </p>',
)

export type DocumentKeyValuesFilter = typeof DocumentKeyValuesFilterSchema.infer

export const DocumentKeyValuesFilterListSchema = type(
  type(DocumentKeyValuesFilterSchema).array(),
).and(type('0 <= unknown[] <= 6'))

export type DocumentKeyValuesFilterList = typeof DocumentKeyValuesFilterListSchema.infer

export const ListDocumentsRequestSchema = type({
  'DocumentFilterList?': type(DocumentFilterListSchema).and(
    type('unknown').describe('This data type is deprecated. Instead, use <code>Filters</code>.'),
  ),
  'Filters?': type(DocumentKeyValuesFilterListSchema).and(
    type('unknown').describe(
      '<p>One or more <code>DocumentKeyValuesFilter</code> objects. Use a filter to return a more specific list of results. For keys, you can specify one or more key-value pair tags that have been applied to a document. Other valid keys include <code>Owner</code>, <code>Name</code>, <code>PlatformTypes</code>, <code>DocumentType</code>, and <code>TargetType</code>. For example, to return documents you own use <code>Key=Owner,Values=Self</code>. To specify a custom key-value pair, use the format <code>Key=tag:tagName,Values=valueName</code>.</p> <note> <p>This API operation only supports filtering documents by using a single tag key and one or more tag values. For example: <code>Key=tag:tagName,Values=valueName1,valueName2</code> </p> </note>',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
})

export type ListDocumentsRequest = typeof ListDocumentsRequestSchema.infer

export const ListInventoryEntriesResultSchema = type({
  'TypeName?': type(InventoryItemTypeNameSchema).and(
    type('unknown').describe('The type of inventory item returned by the request.'),
  ),
  'InstanceId?': type(InstanceIdSchema).and(
    type('unknown').describe(
      'The managed node ID targeted by the request to query inventory information.',
    ),
  ),
  'SchemaVersion?': type(InventoryItemSchemaVersionSchema).and(
    type('unknown').describe('The inventory schema version used by the managed node(s).'),
  ),
  'CaptureTime?': type(InventoryItemCaptureTimeSchema).and(
    type('unknown').describe(
      'The time that inventory information was collected for the managed node(s).',
    ),
  ),
  'Entries?': type(InventoryItemEntryListSchema).and(
    type('unknown').describe('A list of inventory items on the managed node(s).'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
    ),
  ),
})

export type ListInventoryEntriesResult = typeof ListInventoryEntriesResultSchema.infer

export const ListInventoryEntriesRequestSchema = type({
  InstanceId: type(InstanceIdSchema).and(
    type('unknown').describe('The managed node ID for which you want inventory information.'),
  ),
  TypeName: type(InventoryItemTypeNameSchema).and(
    type('unknown').describe('The type of inventory item for which you want information.'),
  ),
  'Filters?': type(InventoryFilterListSchema).and(
    type('unknown').describe(
      'One or more filters. Use a filter to return a more specific list of results.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
    ),
  ),
})

export type ListInventoryEntriesRequest = typeof ListInventoryEntriesRequestSchema.infer

export const OpsItemIdentitySchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM entity that created the OpsItem event.',
    ),
  ),
}).describe('Information about the user or resource that created an OpsItem event.')

export type OpsItemIdentity = typeof OpsItemIdentitySchema.infer

export const OpsItemEventSummarySchema = type({
  'OpsItemId?': type(StringSchema).and(type('unknown').describe('The ID of the OpsItem.')),
  'EventId?': type(StringSchema).and(type('unknown').describe('The ID of the OpsItem event.')),
  'Source?': type(StringSchema).and(type('unknown').describe('The source of the OpsItem event.')),
  'DetailType?': type(StringSchema).and(
    type('unknown').describe('The type of information provided as a detail.'),
  ),
  'Detail?': type(StringSchema).and(
    type('unknown').describe('Specific information about the OpsItem event.'),
  ),
  'CreatedBy?': type(OpsItemIdentitySchema).and(
    type('unknown').describe(
      'Information about the user or resource that created the OpsItem event.',
    ),
  ),
  'CreatedTime?': type(DateTimeSchema).and(
    type('unknown').describe('The date and time the OpsItem event was created.'),
  ),
}).describe(
  'Summary information about an OpsItem event or that associated an OpsItem with a related item.',
)

export type OpsItemEventSummary = typeof OpsItemEventSummarySchema.infer

export const OpsItemEventSummariesSchema = type(OpsItemEventSummarySchema).array()

export type OpsItemEventSummaries = typeof OpsItemEventSummariesSchema.infer

export const ListOpsItemEventsResponseSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. Use this token to get the next set of results. ',
    ),
  ),
  'Summaries?': type(OpsItemEventSummariesSchema).and(
    type('unknown').describe('A list of event information for the specified OpsItems.'),
  ),
})

export type ListOpsItemEventsResponse = typeof ListOpsItemEventsResponseSchema.infer

export const OpsItemEventFilterKeySchema = type("'OpsItemId'")

export type OpsItemEventFilterKey = typeof OpsItemEventFilterKeySchema.infer

export const OpsItemEventFilterValueSchema = type('string')
  .and(/^(oi)-[0-9a-f]{12}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))

export type OpsItemEventFilterValue = typeof OpsItemEventFilterValueSchema.infer

export const OpsItemEventFilterValuesSchema = type(OpsItemEventFilterValueSchema).array()

export type OpsItemEventFilterValues = typeof OpsItemEventFilterValuesSchema.infer

export const OpsItemEventFilterOperatorSchema = type("'Equal'")

export type OpsItemEventFilterOperator = typeof OpsItemEventFilterOperatorSchema.infer

export const OpsItemEventFilterSchema = type({
  Key: type(OpsItemEventFilterKeySchema).and(
    type('unknown').describe(
      'The name of the filter key. Currently, the only supported value is <code>OpsItemId</code>.',
    ),
  ),
  Values: type(OpsItemEventFilterValuesSchema).and(
    type('unknown').describe('The values for the filter, consisting of one or more OpsItem IDs.'),
  ),
  Operator: type(OpsItemEventFilterOperatorSchema).and(
    type('unknown').describe(
      'The operator used by the filter call. Currently, the only supported value is <code>Equal</code>.',
    ),
  ),
}).describe(
  'Describes a filter for a specific list of OpsItem events. You can filter event information by using tags. You specify tags by using a key-value pair mapping. ',
)

export type OpsItemEventFilter = typeof OpsItemEventFilterSchema.infer

export const OpsItemEventFiltersSchema = type(OpsItemEventFilterSchema).array()

export type OpsItemEventFilters = typeof OpsItemEventFiltersSchema.infer

export const OpsItemEventMaxResultsSchema = type('number.integer >= 1 & number.integer <= 50')

export type OpsItemEventMaxResults = typeof OpsItemEventMaxResultsSchema.infer

export const ListOpsItemEventsRequestSchema = type({
  'Filters?': type(OpsItemEventFiltersSchema).and(
    type('unknown').describe(
      'One or more OpsItem filters. Use a filter to return a more specific list of results. ',
    ),
  ),
  'MaxResults?': type(OpsItemEventMaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results. ',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'A token to start the list. Use this token to get the next set of results. ',
    ),
  ),
})

export type ListOpsItemEventsRequest = typeof ListOpsItemEventsRequestSchema.infer

export const OpsItemRelatedItemSummarySchema = type({
  'OpsItemId?': type(OpsItemIdSchema).and(type('unknown').describe('The OpsItem ID.')),
  'AssociationId?': type(OpsItemRelatedItemAssociationIdSchema).and(
    type('unknown').describe('The association ID.'),
  ),
  'ResourceType?': type(OpsItemRelatedItemAssociationResourceTypeSchema).and(
    type('unknown').describe('The resource type.'),
  ),
  'AssociationType?': type(OpsItemRelatedItemAssociationTypeSchema).and(
    type('unknown').describe('The association type.'),
  ),
  'ResourceUri?': type(OpsItemRelatedItemAssociationResourceUriSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the related-item resource.'),
  ),
  'CreatedBy?': OpsItemIdentitySchema,
  'CreatedTime?': type(DateTimeSchema).and(
    type('unknown').describe('The time the related-item association was created.'),
  ),
  'LastModifiedBy?': OpsItemIdentitySchema,
  'LastModifiedTime?': type(DateTimeSchema).and(
    type('unknown').describe('The time the related-item association was last updated.'),
  ),
}).describe('Summary information about related-item resources for an OpsItem.')

export type OpsItemRelatedItemSummary = typeof OpsItemRelatedItemSummarySchema.infer

export const OpsItemRelatedItemSummariesSchema = type(OpsItemRelatedItemSummarySchema).array()

export type OpsItemRelatedItemSummaries = typeof OpsItemRelatedItemSummariesSchema.infer

export const ListOpsItemRelatedItemsResponseSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. Use this token to get the next set of results.',
    ),
  ),
  'Summaries?': type(OpsItemRelatedItemSummariesSchema).and(
    type('unknown').describe('A list of related-item resources for the specified OpsItem.'),
  ),
})

export type ListOpsItemRelatedItemsResponse = typeof ListOpsItemRelatedItemsResponseSchema.infer

export const OpsItemRelatedItemsFilterKeySchema = type(
  "'ResourceType' | 'AssociationId' | 'ResourceUri'",
)

export type OpsItemRelatedItemsFilterKey = typeof OpsItemRelatedItemsFilterKeySchema.infer

export const OpsItemRelatedItemsFilterValueSchema = type('string')

export type OpsItemRelatedItemsFilterValue = typeof OpsItemRelatedItemsFilterValueSchema.infer

export const OpsItemRelatedItemsFilterValuesSchema = type(
  OpsItemRelatedItemsFilterValueSchema,
).array()

export type OpsItemRelatedItemsFilterValues = typeof OpsItemRelatedItemsFilterValuesSchema.infer

export const OpsItemRelatedItemsFilterOperatorSchema = type("'Equal'")

export type OpsItemRelatedItemsFilterOperator = typeof OpsItemRelatedItemsFilterOperatorSchema.infer

export const OpsItemRelatedItemsFilterSchema = type({
  Key: type(OpsItemRelatedItemsFilterKeySchema).and(
    type('unknown').describe(
      'The name of the filter key. Supported values include <code>ResourceUri</code>, <code>ResourceType</code>, or <code>AssociationId</code>.',
    ),
  ),
  Values: type(OpsItemRelatedItemsFilterValuesSchema).and(
    type('unknown').describe('The values for the filter.'),
  ),
  Operator: type(OpsItemRelatedItemsFilterOperatorSchema).and(
    type('unknown').describe(
      'The operator used by the filter call. The only supported operator is <code>EQUAL</code>.',
    ),
  ),
}).describe('Describes a filter for a specific list of related-item resources. ')

export type OpsItemRelatedItemsFilter = typeof OpsItemRelatedItemsFilterSchema.infer

export const OpsItemRelatedItemsFiltersSchema = type(OpsItemRelatedItemsFilterSchema).array()

export type OpsItemRelatedItemsFilters = typeof OpsItemRelatedItemsFiltersSchema.infer

export const OpsItemRelatedItemsMaxResultsSchema = type(
  'number.integer >= 1 & number.integer <= 50',
)

export type OpsItemRelatedItemsMaxResults = typeof OpsItemRelatedItemsMaxResultsSchema.infer

export const ListOpsItemRelatedItemsRequestSchema = type({
  'OpsItemId?': type(OpsItemIdSchema).and(
    type('unknown').describe(
      'The ID of the OpsItem for which you want to list all related-item resources.',
    ),
  ),
  'Filters?': type(OpsItemRelatedItemsFiltersSchema).and(
    type('unknown').describe(
      'One or more OpsItem filters. Use a filter to return a more specific list of results. ',
    ),
  ),
  'MaxResults?': type(OpsItemRelatedItemsMaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
})

export type ListOpsItemRelatedItemsRequest = typeof ListOpsItemRelatedItemsRequestSchema.infer

export const OpsMetadataSchema = type({
  'ResourceId?': type(OpsMetadataResourceIdSchema).and(
    type('unknown').describe('The ID of the Application Manager application.'),
  ),
  'OpsMetadataArn?': type(OpsMetadataArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the OpsMetadata Object or blob.'),
  ),
  'LastModifiedDate?': type(DateTimeSchema).and(
    type('unknown').describe('The date the OpsMetadata object was last updated.'),
  ),
  'LastModifiedUser?': type(StringSchema).and(
    type('unknown').describe('The user name who last updated the OpsMetadata object.'),
  ),
  'CreationDate?': type(DateTimeSchema).and(
    type('unknown').describe('The date the OpsMetadata objects was created.'),
  ),
}).describe('Operational metadata for an application in Application Manager.')

export type OpsMetadata = typeof OpsMetadataSchema.infer

export const OpsMetadataListSchema = type(type(OpsMetadataSchema).array()).and(
  type('1 <= unknown[] <= 50'),
)

export type OpsMetadataList = typeof OpsMetadataListSchema.infer

export const ListOpsMetadataResultSchema = type({
  'OpsMetadataList?': type(OpsMetadataListSchema).and(
    type('unknown').describe('Returns a list of OpsMetadata objects.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. Use this token to get the next set of results.',
    ),
  ),
})

export type ListOpsMetadataResult = typeof ListOpsMetadataResultSchema.infer

export const OpsMetadataFilterKeySchema = type('string')
  .and(/^(?!\s*$).+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type OpsMetadataFilterKey = typeof OpsMetadataFilterKeySchema.infer

export const OpsMetadataFilterValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type OpsMetadataFilterValue = typeof OpsMetadataFilterValueSchema.infer

export const OpsMetadataFilterValueListSchema = type(
  type(OpsMetadataFilterValueSchema).array(),
).and(type('1 <= unknown[] <= 10'))

export type OpsMetadataFilterValueList = typeof OpsMetadataFilterValueListSchema.infer

export const OpsMetadataFilterSchema = type({
  Key: type(OpsMetadataFilterKeySchema).and(type('unknown').describe('A filter key.')),
  Values: type(OpsMetadataFilterValueListSchema).and(type('unknown').describe('A filter value.')),
}).describe('A filter to limit the number of OpsMetadata objects displayed.')

export type OpsMetadataFilter = typeof OpsMetadataFilterSchema.infer

export const OpsMetadataFilterListSchema = type(type(OpsMetadataFilterSchema).array()).and(
  type('0 <= unknown[] <= 10'),
)

export type OpsMetadataFilterList = typeof OpsMetadataFilterListSchema.infer

export const ListOpsMetadataMaxResultsSchema = type('number.integer >= 1 & number.integer <= 50')

export type ListOpsMetadataMaxResults = typeof ListOpsMetadataMaxResultsSchema.infer

export const ListOpsMetadataRequestSchema = type({
  'Filters?': type(OpsMetadataFilterListSchema).and(
    type('unknown').describe(
      'One or more filters to limit the number of OpsMetadata objects returned by the call.',
    ),
  ),
  'MaxResults?': type(ListOpsMetadataMaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token to start the list. Use this token to get the next set of results.',
    ),
  ),
})

export type ListOpsMetadataRequest = typeof ListOpsMetadataRequestSchema.infer

export const ResourceComplianceSummaryItemSchema = type({
  'ComplianceType?': type(ComplianceTypeNameSchema).and(
    type('unknown').describe('The compliance type.'),
  ),
  'ResourceType?': type(ComplianceResourceTypeSchema).and(
    type('unknown').describe('The resource type.'),
  ),
  'ResourceId?': type(ComplianceResourceIdSchema).and(type('unknown').describe('The resource ID.')),
  'Status?': type(ComplianceStatusSchema).and(
    type('unknown').describe('The compliance status for the resource.'),
  ),
  'OverallSeverity?': type(ComplianceSeveritySchema).and(
    type('unknown').describe(
      'The highest severity item found for the resource. The resource is compliant for this item.',
    ),
  ),
  'ExecutionSummary?': type(ComplianceExecutionSummarySchema).and(
    type('unknown').describe('Information about the execution.'),
  ),
  'CompliantSummary?': type(CompliantSummarySchema).and(
    type('unknown').describe('A list of items that are compliant for the resource.'),
  ),
  'NonCompliantSummary?': type(NonCompliantSummarySchema).and(
    type('unknown').describe("A list of items that aren't compliant for the resource."),
  ),
}).describe('Compliance summary information for a specific resource. ')

export type ResourceComplianceSummaryItem = typeof ResourceComplianceSummaryItemSchema.infer

export const ResourceComplianceSummaryItemListSchema = type(
  ResourceComplianceSummaryItemSchema,
).array()

export type ResourceComplianceSummaryItemList = typeof ResourceComplianceSummaryItemListSchema.infer

export const ListResourceComplianceSummariesResultSchema = type({
  'ResourceComplianceSummaryItems?': type(ResourceComplianceSummaryItemListSchema).and(
    type('unknown').describe(
      'A summary count for specified or targeted managed nodes. Summary count includes information about compliant and non-compliant State Manager associations, patch status, or custom items according to the filter criteria that you specify. ',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. Use this token to get the next set of results.',
    ),
  ),
})

export type ListResourceComplianceSummariesResult =
  typeof ListResourceComplianceSummariesResultSchema.infer

export const ListResourceComplianceSummariesRequestSchema = type({
  'Filters?': type(ComplianceStringFilterListSchema).and(
    type('unknown').describe(
      'One or more filters. Use a filter to return a more specific list of results.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token to start the list. Use this token to get the next set of results. ',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
    ),
  ),
})

export type ListResourceComplianceSummariesRequest =
  typeof ListResourceComplianceSummariesRequestSchema.infer

export const ResourceDataSyncStateSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ResourceDataSyncState = typeof ResourceDataSyncStateSchema.infer

export const ResourceDataSyncSourceWithStateSchema = type({
  'SourceType?': type(ResourceDataSyncSourceTypeSchema).and(
    type('unknown').describe(
      'The type of data source for the resource data sync. <code>SourceType</code> is either <code>AwsOrganizations</code> (if an organization is present in Organizations) or <code>singleAccountMultiRegions</code>.',
    ),
  ),
  'AwsOrganizationsSource?': type(ResourceDataSyncAwsOrganizationsSourceSchema).and(
    type('unknown').describe(
      'The field name in <code>SyncSource</code> for the <code>ResourceDataSyncAwsOrganizationsSource</code> type.',
    ),
  ),
  'SourceRegions?': type(ResourceDataSyncSourceRegionListSchema).and(
    type('unknown').describe(
      'The <code>SyncSource</code> Amazon Web Services Regions included in the resource data sync.',
    ),
  ),
  'IncludeFutureRegions?': type(ResourceDataSyncIncludeFutureRegionsSchema).and(
    type('unknown').describe(
      'Whether to automatically synchronize and aggregate data from new Amazon Web Services Regions when those Regions come online.',
    ),
  ),
  'State?': type(ResourceDataSyncStateSchema).and(
    type('unknown').describe(
      "<p>The data type name for including resource data sync state. There are four sync states:</p> <p> <code>OrganizationNotExists</code>: Your organization doesn't exist.</p> <p> <code>NoPermissions</code>: The system can't locate the service-linked role. This role is automatically created when a user creates a resource data sync in Explorer.</p> <p> <code>InvalidOrganizationalUnit</code>: You specified or selected an invalid unit in the resource data sync configuration.</p> <p> <code>TrustedAccessDisabled</code>: You disabled Systems Manager access in the organization in Organizations.</p>",
    ),
  ),
  'EnableAllOpsDataSources?': type(ResourceDataSyncEnableAllOpsDataSourcesSchema).and(
    type('unknown').describe(
      'When you create a resource data sync, if you choose one of the Organizations options, then Systems Manager automatically enables all OpsData sources in the selected Amazon Web Services Regions for all Amazon Web Services accounts in your organization (or in the selected organization units). For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/Explorer-resouce-data-sync-multiple-accounts-and-regions.html">About multiple account and Region resource data syncs</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
    ),
  ),
}).describe(
  "<p>The data type name for including resource data sync state. There are four sync states:</p> <p> <code>OrganizationNotExists</code> (Your organization doesn't exist)</p> <p> <code>NoPermissions</code> (The system can't locate the service-linked role. This role is automatically created when a user creates a resource data sync in Amazon Web Services Systems Manager Explorer.)</p> <p> <code>InvalidOrganizationalUnit</code> (You specified or selected an invalid unit in the resource data sync configuration.)</p> <p> <code>TrustedAccessDisabled</code> (You disabled Systems Manager access in the organization in Organizations.)</p>",
)

export type ResourceDataSyncSourceWithState = typeof ResourceDataSyncSourceWithStateSchema.infer

export const LastResourceDataSyncTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type LastResourceDataSyncTime = typeof LastResourceDataSyncTimeSchema.infer

export const LastSuccessfulResourceDataSyncTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type LastSuccessfulResourceDataSyncTime =
  typeof LastSuccessfulResourceDataSyncTimeSchema.infer

export const ResourceDataSyncLastModifiedTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type ResourceDataSyncLastModifiedTime = typeof ResourceDataSyncLastModifiedTimeSchema.infer

export const LastResourceDataSyncStatusSchema = type("'Successful' | 'Failed' | 'InProgress'")

export type LastResourceDataSyncStatus = typeof LastResourceDataSyncStatusSchema.infer

export const ResourceDataSyncCreatedTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type ResourceDataSyncCreatedTime = typeof ResourceDataSyncCreatedTimeSchema.infer

export const LastResourceDataSyncMessageSchema = type('string')

export type LastResourceDataSyncMessage = typeof LastResourceDataSyncMessageSchema.infer

export const ResourceDataSyncItemSchema = type({
  'SyncName?': type(ResourceDataSyncNameSchema).and(
    type('unknown').describe('The name of the resource data sync.'),
  ),
  'SyncType?': type(ResourceDataSyncTypeSchema).and(
    type('unknown').describe(
      'The type of resource data sync. If <code>SyncType</code> is <code>SyncToDestination</code>, then the resource data sync synchronizes data to an S3 bucket. If the <code>SyncType</code> is <code>SyncFromSource</code> then the resource data sync synchronizes data from Organizations or from multiple Amazon Web Services Regions.',
    ),
  ),
  'SyncSource?': type(ResourceDataSyncSourceWithStateSchema).and(
    type('unknown').describe('Information about the source where the data was synchronized. '),
  ),
  'S3Destination?': type(ResourceDataSyncS3DestinationSchema).and(
    type('unknown').describe('Configuration information for the target S3 bucket.'),
  ),
  'LastSyncTime?': type(LastResourceDataSyncTimeSchema).and(
    type('unknown').describe('The last time the configuration attempted to sync (UTC).'),
  ),
  'LastSuccessfulSyncTime?': type(LastSuccessfulResourceDataSyncTimeSchema).and(
    type('unknown').describe(
      'The last time the sync operations returned a status of <code>SUCCESSFUL</code> (UTC).',
    ),
  ),
  'SyncLastModifiedTime?': type(ResourceDataSyncLastModifiedTimeSchema).and(
    type('unknown').describe('The date and time the resource data sync was changed. '),
  ),
  'LastStatus?': type(LastResourceDataSyncStatusSchema).and(
    type('unknown').describe('The status reported by the last sync.'),
  ),
  'SyncCreatedTime?': type(ResourceDataSyncCreatedTimeSchema).and(
    type('unknown').describe('The date and time the configuration was created (UTC).'),
  ),
  'LastSyncStatusMessage?': type(LastResourceDataSyncMessageSchema).and(
    type('unknown').describe('The status message details reported by the last sync.'),
  ),
}).describe(
  'Information about a resource data sync configuration, including its current status and last successful sync.',
)

export type ResourceDataSyncItem = typeof ResourceDataSyncItemSchema.infer

export const ResourceDataSyncItemListSchema = type(ResourceDataSyncItemSchema).array()

export type ResourceDataSyncItemList = typeof ResourceDataSyncItemListSchema.infer

export const ListResourceDataSyncResultSchema = type({
  'ResourceDataSyncItems?': type(ResourceDataSyncItemListSchema).and(
    type('unknown').describe(
      'A list of your current resource data sync configurations and their statuses.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. Use this token to get the next set of results.',
    ),
  ),
})

export type ListResourceDataSyncResult = typeof ListResourceDataSyncResultSchema.infer

export const ListResourceDataSyncRequestSchema = type({
  'SyncType?': type(ResourceDataSyncTypeSchema).and(
    type('unknown').describe(
      'View a list of resource data syncs according to the sync type. Specify <code>SyncToDestination</code> to view resource data syncs that synchronize data to an Amazon S3 bucket. Specify <code>SyncFromSource</code> to view resource data syncs from Organizations or from multiple Amazon Web Services Regions.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token to start the list. Use this token to get the next set of results. ',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
    ),
  ),
})

export type ListResourceDataSyncRequest = typeof ListResourceDataSyncRequestSchema.infer

export const ListTagsForResourceResultSchema = type({
  'TagList?': type(TagListSchema).and(type('unknown').describe('A list of tags.')),
})

export type ListTagsForResourceResult = typeof ListTagsForResourceResultSchema.infer

export const ListTagsForResourceRequestSchema = type({
  ResourceType: type(ResourceTypeForTaggingSchema).and(
    type('unknown').describe('Returns a list of tags for a specific resource type.'),
  ),
  ResourceId: type(ResourceIdSchema).and(
    type('unknown').describe('The resource ID for which you want to see a list of tags.'),
  ),
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const ModifyDocumentPermissionResponseSchema = type({})

export type ModifyDocumentPermissionResponse = typeof ModifyDocumentPermissionResponseSchema.infer

export const ModifyDocumentPermissionRequestSchema = type({
  Name: type(DocumentNameSchema).and(
    type('unknown').describe('The name of the document that you want to share.'),
  ),
  PermissionType: type(DocumentPermissionTypeSchema).and(
    type('unknown').describe(
      'The permission type for the document. The permission type can be <i>Share</i>.',
    ),
  ),
  'AccountIdsToAdd?': type(AccountIdListSchema).and(
    type('unknown').describe(
      'The Amazon Web Services users that should have access to the document. The account IDs can either be a group of account IDs or <i>All</i>.',
    ),
  ),
  'AccountIdsToRemove?': type(AccountIdListSchema).and(
    type('unknown').describe(
      'The Amazon Web Services users that should no longer have access to the document. The Amazon Web Services user can either be a group of account IDs or <i>All</i>. This action has a higher priority than <i>AccountIdsToAdd</i>. If you specify an ID to add and the same ID to remove, the system removes access to the document.',
    ),
  ),
  'SharedDocumentVersion?': type(SharedDocumentVersionSchema).and(
    type('unknown').describe(
      "(Optional) The version of the document to share. If it isn't specified, the system choose the <code>Default</code> version to share.",
    ),
  ),
})

export type ModifyDocumentPermissionRequest = typeof ModifyDocumentPermissionRequestSchema.infer

export const DocumentPermissionLimitSchema = type('unknown')

export type DocumentPermissionLimit = typeof DocumentPermissionLimitSchema.infer

export const PutComplianceItemsResultSchema = type({})

export type PutComplianceItemsResult = typeof PutComplianceItemsResultSchema.infer

export const ComplianceItemEntrySchema = type({
  'Id?': type(ComplianceItemIdSchema).and(
    type('unknown').describe(
      'The compliance item ID. For example, if the compliance item is a Windows patch, the ID could be the number of the KB article.',
    ),
  ),
  'Title?': type(ComplianceItemTitleSchema).and(
    type('unknown').describe(
      'The title of the compliance item. For example, if the compliance item is a Windows patch, the title could be the title of the KB article for the patch; for example: Security Update for Active Directory Federation Services. ',
    ),
  ),
  Severity: type(ComplianceSeveritySchema).and(
    type('unknown').describe(
      'The severity of the compliance status. Severity can be one of the following: Critical, High, Medium, Low, Informational, Unspecified.',
    ),
  ),
  Status: type(ComplianceStatusSchema).and(
    type('unknown').describe(
      'The status of the compliance item. An item is either COMPLIANT or NON_COMPLIANT.',
    ),
  ),
  'Details?': type(ComplianceItemDetailsSchema).and(
    type('unknown').describe('A "Key": "Value" tag combination for the compliance item.'),
  ),
}).describe('Information about a compliance item.')

export type ComplianceItemEntry = typeof ComplianceItemEntrySchema.infer

export const ComplianceItemEntryListSchema = type(type(ComplianceItemEntrySchema).array()).and(
  type('0 <= unknown[] <= 10000'),
)

export type ComplianceItemEntryList = typeof ComplianceItemEntryListSchema.infer

export const ComplianceItemContentHashSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type ComplianceItemContentHash = typeof ComplianceItemContentHashSchema.infer

export const ComplianceUploadTypeSchema = type("'COMPLETE' | 'PARTIAL'")

export type ComplianceUploadType = typeof ComplianceUploadTypeSchema.infer

export const PutComplianceItemsRequestSchema = type({
  ResourceId: type(ComplianceResourceIdSchema).and(
    type('unknown').describe(
      'Specify an ID for this resource. For a managed node, this is the node ID.',
    ),
  ),
  ResourceType: type(ComplianceResourceTypeSchema).and(
    type('unknown').describe(
      'Specify the type of resource. <code>ManagedInstance</code> is currently the only supported resource type.',
    ),
  ),
  ComplianceType: type(ComplianceTypeNameSchema).and(
    type('unknown').describe(
      'Specify the compliance type. For example, specify Association (for a State Manager association), Patch, or Custom:<code>string</code>.',
    ),
  ),
  ExecutionSummary: type(ComplianceExecutionSummarySchema).and(
    type('unknown').describe(
      "A summary of the call execution that includes an execution ID, the type of execution (for example, <code>Command</code>), and the date/time of the execution using a datetime object that is saved in the following format: yyyy-MM-dd'T'HH:mm:ss'Z'.",
    ),
  ),
  Items: type(ComplianceItemEntryListSchema).and(
    type('unknown').describe(
      'Information about the compliance as defined by the resource type. For example, for a patch compliance type, <code>Items</code> includes information about the PatchSeverity, Classification, and so on.',
    ),
  ),
  'ItemContentHash?': type(ComplianceItemContentHashSchema).and(
    type('unknown').describe(
      'MD5 or SHA-256 content hash. The content hash is used to determine if existing information should be overwritten or ignored. If the content hashes match, the request to put compliance information is ignored.',
    ),
  ),
  'UploadType?': type(ComplianceUploadTypeSchema).and(
    type('unknown').describe(
      '<p>The mode for uploading compliance items. You can specify <code>COMPLETE</code> or <code>PARTIAL</code>. In <code>COMPLETE</code> mode, the system overwrites all existing compliance information for the resource. You must provide a full list of compliance items each time you send the request.</p> <p>In <code>PARTIAL</code> mode, the system overwrites compliance information for a specific association. The association must be configured with <code>SyncCompliance</code> set to <code>MANUAL</code>. By default, all requests use <code>COMPLETE</code> mode.</p> <note> <p>This attribute is only valid for association compliance.</p> </note>',
    ),
  ),
})

export type PutComplianceItemsRequest = typeof PutComplianceItemsRequestSchema.infer

export const InvalidItemContentExceptionSchema = type('unknown')

export type InvalidItemContentException = typeof InvalidItemContentExceptionSchema.infer

export const TotalSizeLimitExceededExceptionSchema = type('unknown')

export type TotalSizeLimitExceededException = typeof TotalSizeLimitExceededExceptionSchema.infer

export const ItemSizeLimitExceededExceptionSchema = type('unknown')

export type ItemSizeLimitExceededException = typeof ItemSizeLimitExceededExceptionSchema.infer

export const ComplianceTypeCountLimitExceededExceptionSchema = type('unknown')

export type ComplianceTypeCountLimitExceededException =
  typeof ComplianceTypeCountLimitExceededExceptionSchema.infer

export const PutInventoryMessageSchema = type('string')

export type PutInventoryMessage = typeof PutInventoryMessageSchema.infer

export const PutInventoryResultSchema = type({
  'Message?': type(PutInventoryMessageSchema).and(
    type('unknown').describe('Information about the request.'),
  ),
})

export type PutInventoryResult = typeof PutInventoryResultSchema.infer

export const InventoryItemContentContextSchema = type({ '[string]': AttributeValueSchema })

export type InventoryItemContentContext = typeof InventoryItemContentContextSchema.infer

export const InventoryItemSchema = type({
  TypeName: type(InventoryItemTypeNameSchema).and(
    type('unknown').describe(
      'The name of the inventory type. Default inventory item type names start with <code>AWS</code>. Custom inventory type names will start with Custom. Default inventory item types include the following: <code>AWS:AWSComponent</code>, <code>AWS:Application</code>, <code>AWS:InstanceInformation</code>, <code>AWS:Network</code>, and <code>AWS:WindowsUpdate</code>.',
    ),
  ),
  SchemaVersion: type(InventoryItemSchemaVersionSchema).and(
    type('unknown').describe('The schema version for the inventory item.'),
  ),
  CaptureTime: type(InventoryItemCaptureTimeSchema).and(
    type('unknown').describe('The time the inventory information was collected.'),
  ),
  'ContentHash?': type(InventoryItemContentHashSchema).and(
    type('unknown').describe(
      "MD5 hash of the inventory item type contents. The content hash is used to determine whether to update inventory information. The PutInventory API doesn't update the inventory item type contents if the MD5 hash hasn't changed since last update. ",
    ),
  ),
  'Content?': type(InventoryItemEntryListSchema).and(
    type('unknown').describe('The inventory data of the inventory type.'),
  ),
  'Context?': type(InventoryItemContentContextSchema).and(
    type('unknown').describe(
      'A map of associated properties for a specified inventory type. For example, with this attribute, you can specify the <code>ExecutionId</code>, <code>ExecutionType</code>, <code>ComplianceType</code> properties of the <code>AWS:ComplianceItem</code> type.',
    ),
  ),
}).describe('Information collected from managed nodes based on your inventory policy document')

export type InventoryItem = typeof InventoryItemSchema.infer

export const InventoryItemListSchema = type(type(InventoryItemSchema).array()).and(
  type('1 <= unknown[] <= 30'),
)

export type InventoryItemList = typeof InventoryItemListSchema.infer

export const PutInventoryRequestSchema = type({
  InstanceId: type(InstanceIdSchema).and(
    type('unknown').describe('An managed node ID where you want to add or update inventory items.'),
  ),
  Items: type(InventoryItemListSchema).and(
    type('unknown').describe(
      'The inventory items that you want to add or update on managed nodes.',
    ),
  ),
})

export type PutInventoryRequest = typeof PutInventoryRequestSchema.infer

export const ItemContentMismatchExceptionSchema = type('unknown')

export type ItemContentMismatchException = typeof ItemContentMismatchExceptionSchema.infer

export const CustomSchemaCountLimitExceededExceptionSchema = type('unknown')

export type CustomSchemaCountLimitExceededException =
  typeof CustomSchemaCountLimitExceededExceptionSchema.infer

export const UnsupportedInventorySchemaVersionExceptionSchema = type('unknown')

export type UnsupportedInventorySchemaVersionException =
  typeof UnsupportedInventorySchemaVersionExceptionSchema.infer

export const UnsupportedInventoryItemContextExceptionSchema = type('unknown')

export type UnsupportedInventoryItemContextException =
  typeof UnsupportedInventoryItemContextExceptionSchema.infer

export const InvalidInventoryItemContextExceptionSchema = type('unknown')

export type InvalidInventoryItemContextException =
  typeof InvalidInventoryItemContextExceptionSchema.infer

export const SubTypeCountLimitExceededExceptionSchema = type('unknown')

export type SubTypeCountLimitExceededException =
  typeof SubTypeCountLimitExceededExceptionSchema.infer

export const PutParameterResultSchema = type({
  'Version?': type(PSParameterVersionSchema).and(
    type('unknown').describe(
      "The new version number of a parameter. If you edit a parameter value, Parameter Store automatically creates a new version and assigns this new version a unique ID. You can reference a parameter version ID in API operations or in Systems Manager documents (SSM documents). By default, if you don't specify a specific version, the system returns the latest parameter value when a parameter is called.",
    ),
  ),
  'Tier?': type(ParameterTierSchema).and(
    type('unknown').describe('The tier assigned to the parameter.'),
  ),
})

export type PutParameterResult = typeof PutParameterResultSchema.infer

export const ParameterPoliciesSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type ParameterPolicies = typeof ParameterPoliciesSchema.infer

export const PutParameterRequestSchema = type({
  Name: type(PSParameterNameSchema).and(
    type('unknown').describe(
      '<p>The fully qualified name of the parameter that you want to add to the system. The fully qualified name includes the complete hierarchy of the parameter path and name. For parameters in a hierarchy, you must include a leading forward slash character (/) when you create or reference a parameter. For example: <code>/Dev/DBServer/MySQL/db-string13</code> </p> <p>Naming Constraints:</p> <ul> <li> <p>Parameter names are case sensitive.</p> </li> <li> <p>A parameter name must be unique within an Amazon Web Services Region</p> </li> <li> <p>A parameter name can\'t be prefixed with "<code>aws</code>" or "<code>ssm</code>" (case-insensitive).</p> </li> <li> <p>Parameter names can include only the following symbols and letters: <code>a-zA-Z0-9_.-</code> </p> <p>In addition, the slash character ( / ) is used to delineate hierarchies in parameter names. For example: <code>/Dev/Production/East/Project-ABC/MyParameter</code> </p> </li> <li> <p>A parameter name can\'t include spaces.</p> </li> <li> <p>Parameter hierarchies are limited to a maximum depth of fifteen levels.</p> </li> </ul> <p>For additional information about valid values for parameter names, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-su-create.html">Creating Systems Manager parameters</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> <note> <p>The maximum length constraint of 2048 characters listed below includes 1037 characters reserved for internal use by Systems Manager. The maximum length for a parameter name that you create is 1011 characters. This includes the characters in the ARN that precede the name you specify, such as <code>arn:aws:ssm:us-east-2:111122223333:parameter/</code>.</p> </note>',
    ),
  ),
  'Description?': type(ParameterDescriptionSchema).and(
    type('unknown').describe(
      "<p>Information about the parameter that you want to add to the system. Optional but recommended.</p> <important> <p>Don't enter personally identifiable information in this field.</p> </important>",
    ),
  ),
  Value: type(PSParameterValueSchema).and(
    type('unknown').describe(
      "<p>The parameter value that you want to add to the system. Standard parameters have a value limit of 4 KB. Advanced parameters have a value limit of 8 KB.</p> <note> <p>Parameters can't be referenced or nested in the values of other parameters. You can't include <code>{{}}</code> or <code>{{ssm:<i>parameter-name</i>}}</code> in a parameter value.</p> </note>",
    ),
  ),
  'Type?': type(ParameterTypeSchema).and(
    type('unknown').describe(
      "<p>The type of parameter that you want to add to the system.</p> <note> <p> <code>SecureString</code> isn't currently supported for CloudFormation templates.</p> </note> <p>Items in a <code>StringList</code> must be separated by a comma (,). You can't use other punctuation or special character to escape items in the list. If you have a parameter value that requires a comma, then use the <code>String</code> data type.</p> <important> <p>Specifying a parameter type isn't required when updating a parameter. You must specify a parameter type when creating a parameter.</p> </important>",
    ),
  ),
  'KeyId?': type(ParameterKeyIdSchema).and(
    type('unknown').describe(
      "<p>The Key Management Service (KMS) ID that you want to use to encrypt a parameter. Use a custom key for better security. Required for parameters that use the <code>SecureString</code> data type.</p> <p>If you don't specify a key ID, the system uses the default key associated with your Amazon Web Services account which is not as secure as using a custom key.</p> <ul> <li> <p>To use a custom KMS key, choose the <code>SecureString</code> data type with the <code>Key ID</code> parameter.</p> </li> </ul>",
    ),
  ),
  'Overwrite?': type(BooleanSchema).and(
    type('unknown').describe(
      'Overwrite an existing parameter. The default value is <code>false</code>.',
    ),
  ),
  'AllowedPattern?': type(AllowedPatternSchema).and(
    type('unknown').describe(
      'A regular expression used to validate the parameter value. For example, for String types with values restricted to numbers, you can specify the following: AllowedPattern=^\\d+$ ',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      '<p>Optional metadata that you assign to a resource. Tags enable you to categorize a resource in different ways, such as by purpose, owner, or environment. For example, you might want to tag a Systems Manager parameter to identify the type of resource to which it applies, the environment, or the type of configuration data referenced by the parameter. In this case, you could specify the following key-value pairs:</p> <ul> <li> <p> <code>Key=Resource,Value=S3bucket</code> </p> </li> <li> <p> <code>Key=OS,Value=Windows</code> </p> </li> <li> <p> <code>Key=ParameterType,Value=LicenseKey</code> </p> </li> </ul> <note> <p>To add tags to an existing Systems Manager parameter, use the <a>AddTagsToResource</a> operation.</p> </note>',
    ),
  ),
  'Tier?': type(ParameterTierSchema).and(
    type('unknown').describe(
      '<p>The parameter tier to assign to a parameter.</p> <p>Parameter Store offers a standard tier and an advanced tier for parameters. Standard parameters have a content size limit of 4 KB and can\'t be configured to use parameter policies. You can create a maximum of 10,000 standard parameters for each Region in an Amazon Web Services account. Standard parameters are offered at no additional cost. </p> <p>Advanced parameters have a content size limit of 8 KB and can be configured to use parameter policies. You can create a maximum of 100,000 advanced parameters for each Region in an Amazon Web Services account. Advanced parameters incur a charge. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-advanced-parameters.html">Standard and advanced parameter tiers</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> <p>You can change a standard parameter to an advanced parameter any time. But you can\'t revert an advanced parameter to a standard parameter. Reverting an advanced parameter to a standard parameter would result in data loss because the system would truncate the size of the parameter from 8 KB to 4 KB. Reverting would also remove any policies attached to the parameter. Lastly, advanced parameters use a different form of encryption than standard parameters. </p> <p>If you no longer need an advanced parameter, or if you no longer want to incur charges for an advanced parameter, you must delete it and recreate it as a new standard parameter. </p> <p> <b>Using the Default Tier Configuration</b> </p> <p>In <code>PutParameter</code> requests, you can specify the tier to create the parameter in. Whenever you specify a tier in the request, Parameter Store creates or updates the parameter according to that request. However, if you don\'t specify a tier in a request, Parameter Store assigns the tier based on the current Parameter Store default tier configuration.</p> <p>The default tier when you begin using Parameter Store is the standard-parameter tier. If you use the advanced-parameter tier, you can specify one of the following as the default:</p> <ul> <li> <p> <b>Advanced</b>: With this option, Parameter Store evaluates all requests as advanced parameters. </p> </li> <li> <p> <b>Intelligent-Tiering</b>: With this option, Parameter Store evaluates each request to determine if the parameter is standard or advanced. </p> <p>If the request doesn\'t include any options that require an advanced parameter, the parameter is created in the standard-parameter tier. If one or more options requiring an advanced parameter are included in the request, Parameter Store create a parameter in the advanced-parameter tier.</p> <p>This approach helps control your parameter-related costs by always creating standard parameters unless an advanced parameter is necessary. </p> </li> </ul> <p>Options that require an advanced parameter include the following:</p> <ul> <li> <p>The content size of the parameter is more than 4 KB.</p> </li> <li> <p>The parameter uses a parameter policy.</p> </li> <li> <p>More than 10,000 parameters already exist in your Amazon Web Services account in the current Amazon Web Services Region.</p> </li> </ul> <p>For more information about configuring the default tier option, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/ps-default-tier.html">Specifying a default parameter tier</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
    ),
  ),
  'Policies?': type(ParameterPoliciesSchema).and(
    type('unknown').describe(
      "<p>One or more policies to apply to a parameter. This operation takes a JSON array. Parameter Store, a capability of Amazon Web Services Systems Manager supports the following policy types:</p> <p>Expiration: This policy deletes the parameter after it expires. When you create the policy, you specify the expiration date. You can update the expiration date and time by updating the policy. Updating the <i>parameter</i> doesn't affect the expiration date and time. When the expiration time is reached, Parameter Store deletes the parameter.</p> <p>ExpirationNotification: This policy initiates an event in Amazon CloudWatch Events that notifies you about the expiration. By using this policy, you can receive notification before or after the expiration time is reached, in units of days or hours.</p> <p>NoChangeNotification: This policy initiates a CloudWatch Events event if a parameter hasn't been modified for a specified period of time. This policy type is useful when, for example, a secret needs to be changed within a period of time, but it hasn't been changed.</p> <p>All existing policies are preserved until you send new policies or an empty policy. For more information about parameter policies, see <a href=\"https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-policies.html\">Assigning parameter policies</a>. </p>",
    ),
  ),
  'DataType?': type(ParameterDataTypeSchema).and(
    type('unknown').describe(
      '<p>The data type for a <code>String</code> parameter. Supported data types include plain text and Amazon Machine Image (AMI) IDs.</p> <p> <b>The following data type values are supported.</b> </p> <ul> <li> <p> <code>text</code> </p> </li> <li> <p> <code>aws:ec2:image</code> </p> </li> <li> <p> <code>aws:ssm:integration</code> </p> </li> </ul> <p>When you create a <code>String</code> parameter and specify <code>aws:ec2:image</code>, Amazon Web Services Systems Manager validates the parameter value is in the required format, such as <code>ami-12345abcdeEXAMPLE</code>, and that the specified AMI is available in your Amazon Web Services account.</p> <note> <p>If the action is successful, the service sends back an HTTP 200 response which indicates a successful <code>PutParameter</code> call for all cases except for data type <code>aws:ec2:image</code>. If you call <code>PutParameter</code> with <code>aws:ec2:image</code> data type, a successful HTTP 200 response does not guarantee that your parameter was successfully created or updated. The <code>aws:ec2:image</code> value is validated asynchronously, and the <code>PutParameter</code> call returns before the validation is complete. If you submit an invalid AMI value, the PutParameter operation will return success, but the asynchronous validation will fail and the parameter will not be created or updated. To monitor whether your <code>aws:ec2:image</code> parameters are created successfully, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-cwe.html">Setting up notifications or trigger actions based on Parameter Store events</a>. For more information about AMI format validation , see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-ec2-aliases.html">Native parameter support for Amazon Machine Image (AMI) IDs</a>. </p> </note>',
    ),
  ),
})

export type PutParameterRequest = typeof PutParameterRequestSchema.infer

export const ParameterLimitExceededSchema = type('unknown')

export type ParameterLimitExceeded = typeof ParameterLimitExceededSchema.infer

export const ParameterAlreadyExistsSchema = type('unknown')

export type ParameterAlreadyExists = typeof ParameterAlreadyExistsSchema.infer

export const HierarchyLevelLimitExceededExceptionSchema = type('unknown')

export type HierarchyLevelLimitExceededException =
  typeof HierarchyLevelLimitExceededExceptionSchema.infer

export const HierarchyTypeMismatchExceptionSchema = type('unknown')

export type HierarchyTypeMismatchException = typeof HierarchyTypeMismatchExceptionSchema.infer

export const InvalidAllowedPatternExceptionSchema = type('unknown')

export type InvalidAllowedPatternException = typeof InvalidAllowedPatternExceptionSchema.infer

export const ParameterMaxVersionLimitExceededSchema = type('unknown')

export type ParameterMaxVersionLimitExceeded = typeof ParameterMaxVersionLimitExceededSchema.infer

export const ParameterPatternMismatchExceptionSchema = type('unknown')

export type ParameterPatternMismatchException = typeof ParameterPatternMismatchExceptionSchema.infer

export const UnsupportedParameterTypeSchema = type('unknown')

export type UnsupportedParameterType = typeof UnsupportedParameterTypeSchema.infer

export const PoliciesLimitExceededExceptionSchema = type('unknown')

export type PoliciesLimitExceededException = typeof PoliciesLimitExceededExceptionSchema.infer

export const InvalidPolicyTypeExceptionSchema = type('unknown')

export type InvalidPolicyTypeException = typeof InvalidPolicyTypeExceptionSchema.infer

export const InvalidPolicyAttributeExceptionSchema = type('unknown')

export type InvalidPolicyAttributeException = typeof InvalidPolicyAttributeExceptionSchema.infer

export const IncompatiblePolicyExceptionSchema = type('unknown')

export type IncompatiblePolicyException = typeof IncompatiblePolicyExceptionSchema.infer

export const PutResourcePolicyResponseSchema = type({
  'PolicyId?': type(PolicyIdSchema).and(
    type('unknown').describe(
      'The policy ID. To update a policy, you must specify <code>PolicyId</code> and <code>PolicyHash</code>.',
    ),
  ),
  'PolicyHash?': type(PolicyHashSchema).and(
    type('unknown').describe('ID of the current policy version.'),
  ),
})

export type PutResourcePolicyResponse = typeof PutResourcePolicyResponseSchema.infer

export const PutResourcePolicyRequestSchema = type({
  ResourceArn: type(ResourceArnStringSchema).and(
    type('unknown').describe(
      'Amazon Resource Name (ARN) of the resource to which you want to attach a policy.',
    ),
  ),
  Policy: type(PolicySchema).and(
    type('unknown').describe('A policy you want to associate with a resource.'),
  ),
  'PolicyId?': type(PolicyIdSchema).and(type('unknown').describe('The policy ID.')),
  'PolicyHash?': type(PolicyHashSchema).and(
    type('unknown').describe(
      'ID of the current policy version. The hash helps to prevent a situation where multiple users attempt to overwrite a policy. You must provide this hash when updating or deleting a policy.',
    ),
  ),
})

export type PutResourcePolicyRequest = typeof PutResourcePolicyRequestSchema.infer

export const ResourcePolicyLimitExceededExceptionSchema = type('unknown')

export type ResourcePolicyLimitExceededException =
  typeof ResourcePolicyLimitExceededExceptionSchema.infer

export const RegisterDefaultPatchBaselineResultSchema = type({
  'BaselineId?': type(BaselineIdSchema).and(
    type('unknown').describe('The ID of the default patch baseline.'),
  ),
})

export type RegisterDefaultPatchBaselineResult =
  typeof RegisterDefaultPatchBaselineResultSchema.infer

export const RegisterDefaultPatchBaselineRequestSchema = type({
  BaselineId: type(BaselineIdSchema).and(
    type('unknown').describe(
      'The ID of the patch baseline that should be the default patch baseline.',
    ),
  ),
})

export type RegisterDefaultPatchBaselineRequest =
  typeof RegisterDefaultPatchBaselineRequestSchema.infer

export const RegisterPatchBaselineForPatchGroupResultSchema = type({
  'BaselineId?': type(BaselineIdSchema).and(
    type('unknown').describe('The ID of the patch baseline the patch group was registered with.'),
  ),
  'PatchGroup?': type(PatchGroupSchema).and(
    type('unknown').describe('The name of the patch group registered with the patch baseline.'),
  ),
})

export type RegisterPatchBaselineForPatchGroupResult =
  typeof RegisterPatchBaselineForPatchGroupResultSchema.infer

export const RegisterPatchBaselineForPatchGroupRequestSchema = type({
  BaselineId: type(BaselineIdSchema).and(
    type('unknown').describe('The ID of the patch baseline to register with the patch group.'),
  ),
  PatchGroup: type(PatchGroupSchema).and(
    type('unknown').describe(
      'The name of the patch group to be registered with the patch baseline.',
    ),
  ),
})

export type RegisterPatchBaselineForPatchGroupRequest =
  typeof RegisterPatchBaselineForPatchGroupRequestSchema.infer

export const AlreadyExistsExceptionSchema = type('unknown')

export type AlreadyExistsException = typeof AlreadyExistsExceptionSchema.infer

export const RegisterTargetWithMaintenanceWindowResultSchema = type({
  'WindowTargetId?': type(MaintenanceWindowTargetIdSchema).and(
    type('unknown').describe('The ID of the target definition in this maintenance window.'),
  ),
})

export type RegisterTargetWithMaintenanceWindowResult =
  typeof RegisterTargetWithMaintenanceWindowResultSchema.infer

export const RegisterTargetWithMaintenanceWindowRequestSchema = type({
  WindowId: type(MaintenanceWindowIdSchema).and(
    type('unknown').describe(
      'The ID of the maintenance window the target should be registered with.',
    ),
  ),
  ResourceType: type(MaintenanceWindowResourceTypeSchema).and(
    type('unknown').describe('The type of target being registered with the maintenance window.'),
  ),
  Targets: type(TargetsSchema).and(
    type('unknown').describe(
      '<p>The targets to register with the maintenance window. In other words, the managed nodes to run commands on when the maintenance window runs.</p> <note> <p>If a single maintenance window task is registered with multiple targets, its task invocations occur sequentially and not in parallel. If your task must run on multiple targets at the same time, register a task for each target individually and assign each task the same priority level.</p> </note> <p>You can specify targets using managed node IDs, resource group names, or tags that have been applied to managed nodes.</p> <p> <b>Example 1</b>: Specify managed node IDs</p> <p> <code>Key=InstanceIds,Values=&lt;instance-id-1&gt;,&lt;instance-id-2&gt;,&lt;instance-id-3&gt;</code> </p> <p> <b>Example 2</b>: Use tag key-pairs applied to managed nodes</p> <p> <code>Key=tag:&lt;my-tag-key&gt;,Values=&lt;my-tag-value-1&gt;,&lt;my-tag-value-2&gt;</code> </p> <p> <b>Example 3</b>: Use tag-keys applied to managed nodes</p> <p> <code>Key=tag-key,Values=&lt;my-tag-key-1&gt;,&lt;my-tag-key-2&gt;</code> </p> <p> <b>Example 4</b>: Use resource group names</p> <p> <code>Key=resource-groups:Name,Values=&lt;resource-group-name&gt;</code> </p> <p> <b>Example 5</b>: Use filters for resource group types</p> <p> <code>Key=resource-groups:ResourceTypeFilters,Values=&lt;resource-type-1&gt;,&lt;resource-type-2&gt;</code> </p> <note> <p>For <code>Key=resource-groups:ResourceTypeFilters</code>, specify resource types in the following format</p> <p> <code>Key=resource-groups:ResourceTypeFilters,Values=AWS::EC2::INSTANCE,AWS::EC2::VPC</code> </p> </note> <p>For more information about these examples formats, including the best use case for each one, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/mw-cli-tutorial-targets-examples.html">Examples: Register targets with a maintenance window</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
    ),
  ),
  'OwnerInformation?': type(OwnerInformationSchema).and(
    type('unknown').describe(
      'User-provided value that will be included in any Amazon CloudWatch Events events raised while running tasks for these targets in this maintenance window.',
    ),
  ),
  'Name?': type(MaintenanceWindowNameSchema).and(
    type('unknown').describe('An optional name for the target.'),
  ),
  'Description?': type(MaintenanceWindowDescriptionSchema).and(
    type('unknown').describe('An optional description for the target.'),
  ),
  'ClientToken?': type(ClientTokenSchema).and(
    type('unknown').describe('User-provided idempotency token.'),
  ),
})

export type RegisterTargetWithMaintenanceWindowRequest =
  typeof RegisterTargetWithMaintenanceWindowRequestSchema.infer

export const RegisterTaskWithMaintenanceWindowResultSchema = type({
  'WindowTaskId?': type(MaintenanceWindowTaskIdSchema).and(
    type('unknown').describe('The ID of the task in the maintenance window.'),
  ),
})

export type RegisterTaskWithMaintenanceWindowResult =
  typeof RegisterTaskWithMaintenanceWindowResultSchema.infer

export const RegisterTaskWithMaintenanceWindowRequestSchema = type({
  WindowId: type(MaintenanceWindowIdSchema).and(
    type('unknown').describe('The ID of the maintenance window the task should be added to.'),
  ),
  'Targets?': type(TargetsSchema).and(
    type('unknown').describe(
      '<p>The targets (either managed nodes or maintenance window targets).</p> <note> <p>One or more targets must be specified for maintenance window Run Command-type tasks. Depending on the task, targets are optional for other maintenance window task types (Automation, Lambda, and Step Functions). For more information about running tasks that don\'t specify targets, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/maintenance-windows-targetless-tasks.html">Registering maintenance window tasks without targets</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> </note> <p>Specify managed nodes using the following format: </p> <p> <code>Key=InstanceIds,Values=&lt;instance-id-1&gt;,&lt;instance-id-2&gt;</code> </p> <p>Specify maintenance window targets using the following format:</p> <p> <code>Key=WindowTargetIds,Values=&lt;window-target-id-1&gt;,&lt;window-target-id-2&gt;</code> </p>',
    ),
  ),
  TaskArn: type(MaintenanceWindowTaskArnSchema).and(
    type('unknown').describe('The ARN of the task to run.'),
  ),
  'ServiceRoleArn?': type(ServiceRoleSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the IAM service role for Amazon Web Services Systems Manager to assume when running a maintenance window task. If you do not specify a service role ARN, Systems Manager uses your account\'s service-linked role. If no service-linked role for Systems Manager exists in your account, it is created when you run <code>RegisterTaskWithMaintenanceWindow</code>.</p> <p>For more information, see the following topics in the in the <i>Amazon Web Services Systems Manager User Guide</i>:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/using-service-linked-roles.html#slr-permissions">Using service-linked roles for Systems Manager</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-maintenance-permissions.html#maintenance-window-tasks-service-role">Should I use a service-linked role or a custom service role to run maintenance window tasks? </a> </p> </li> </ul>',
    ),
  ),
  TaskType: type(MaintenanceWindowTaskTypeSchema).and(
    type('unknown').describe('The type of task being registered.'),
  ),
  'TaskParameters?': type(MaintenanceWindowTaskParametersSchema).and(
    type('unknown').describe(
      '<p>The parameters that should be passed to the task when it is run.</p> <note> <p> <code>TaskParameters</code> has been deprecated. To specify parameters to pass to a task when it runs, instead use the <code>Parameters</code> option in the <code>TaskInvocationParameters</code> structure. For information about how Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> </note>',
    ),
  ),
  'TaskInvocationParameters?': type(MaintenanceWindowTaskInvocationParametersSchema).and(
    type('unknown').describe(
      'The parameters that the task should use during execution. Populate only the fields that match the task type. All other fields should be empty. ',
    ),
  ),
  'Priority?': type(MaintenanceWindowTaskPrioritySchema).and(
    type('unknown').describe(
      'The priority of the task in the maintenance window, the lower the number the higher the priority. Tasks in a maintenance window are scheduled in priority order with tasks that have the same priority scheduled in parallel.',
    ),
  ),
  'MaxConcurrency?': type(MaxConcurrencySchema).and(
    type('unknown').describe(
      '<p>The maximum number of targets this task can be run for, in parallel.</p> <note> <p>Although this element is listed as "Required: No", a value can be omitted only when you are registering or updating a <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/maintenance-windows-targetless-tasks.html">targetless task</a> You must provide a value in all other cases.</p> <p>For maintenance window tasks without a target specified, you can\'t supply a value for this option. Instead, the system inserts a placeholder value of <code>1</code>. This value doesn\'t affect the running of your task.</p> </note>',
    ),
  ),
  'MaxErrors?': type(MaxErrorsSchema).and(
    type('unknown').describe(
      '<p>The maximum number of errors allowed before this task stops being scheduled.</p> <note> <p>Although this element is listed as "Required: No", a value can be omitted only when you are registering or updating a <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/maintenance-windows-targetless-tasks.html">targetless task</a> You must provide a value in all other cases.</p> <p>For maintenance window tasks without a target specified, you can\'t supply a value for this option. Instead, the system inserts a placeholder value of <code>1</code>. This value doesn\'t affect the running of your task.</p> </note>',
    ),
  ),
  'LoggingInfo?': type(LoggingInfoSchema).and(
    type('unknown').describe(
      '<p>A structure containing information about an Amazon Simple Storage Service (Amazon S3) bucket to write managed node-level logs to. </p> <note> <p> <code>LoggingInfo</code> has been deprecated. To specify an Amazon Simple Storage Service (Amazon S3) bucket to contain logs, instead use the <code>OutputS3BucketName</code> and <code>OutputS3KeyPrefix</code> options in the <code>TaskInvocationParameters</code> structure. For information about how Amazon Web Services Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> </note>',
    ),
  ),
  'Name?': type(MaintenanceWindowNameSchema).and(
    type('unknown').describe('An optional name for the task.'),
  ),
  'Description?': type(MaintenanceWindowDescriptionSchema).and(
    type('unknown').describe('An optional description for the task.'),
  ),
  'ClientToken?': type(ClientTokenSchema).and(
    type('unknown').describe('User-provided idempotency token.'),
  ),
  'CutoffBehavior?': type(MaintenanceWindowTaskCutoffBehaviorSchema).and(
    type('unknown').describe(
      '<p>Indicates whether tasks should continue to run after the cutoff time specified in the maintenance windows is reached. </p> <ul> <li> <p> <code>CONTINUE_TASK</code>: When the cutoff time is reached, any tasks that are running continue. The default value.</p> </li> <li> <p> <code>CANCEL_TASK</code>:</p> <ul> <li> <p>For Automation, Lambda, Step Functions tasks: When the cutoff time is reached, any task invocations that are already running continue, but no new task invocations are started.</p> </li> <li> <p>For Run Command tasks: When the cutoff time is reached, the system sends a <a>CancelCommand</a> operation that attempts to cancel the command associated with the task. However, there is no guarantee that the command will be terminated and the underlying process stopped.</p> </li> </ul> <p>The status for tasks that are not completed is <code>TIMED_OUT</code>.</p> </li> </ul>',
    ),
  ),
  'AlarmConfiguration?': type(AlarmConfigurationSchema).and(
    type('unknown').describe(
      'The CloudWatch alarm you want to apply to your maintenance window task.',
    ),
  ),
})

export type RegisterTaskWithMaintenanceWindowRequest =
  typeof RegisterTaskWithMaintenanceWindowRequestSchema.infer

export const FeatureNotAvailableExceptionSchema = type('unknown')

export type FeatureNotAvailableException = typeof FeatureNotAvailableExceptionSchema.infer

export const RemoveTagsFromResourceResultSchema = type({})

export type RemoveTagsFromResourceResult = typeof RemoveTagsFromResourceResultSchema.infer

export const KeyListSchema = type(TagKeySchema).array()

export type KeyList = typeof KeyListSchema.infer

export const RemoveTagsFromResourceRequestSchema = type({
  ResourceType: type(ResourceTypeForTaggingSchema).and(
    type('unknown').describe(
      '<p>The type of resource from which you want to remove a tag.</p> <note> <p>The <code>ManagedInstance</code> type for this API operation is only for on-premises managed nodes. Specify the name of the managed node in the following format: <code>mi-<i>ID_number</i> </code>. For example, <code>mi-1a2b3c4d5e6f</code>.</p> </note>',
    ),
  ),
  ResourceId: type(ResourceIdSchema).and(
    type('unknown').describe(
      '<p>The ID of the resource from which you want to remove tags. For example:</p> <p>ManagedInstance: mi-012345abcde</p> <p>MaintenanceWindow: mw-012345abcde</p> <p> <code>Automation</code>: <code>example-c160-4567-8519-012345abcde</code> </p> <p>PatchBaseline: pb-012345abcde</p> <p>OpsMetadata object: <code>ResourceID</code> for tagging is created from the Amazon Resource Name (ARN) for the object. Specifically, <code>ResourceID</code> is created from the strings that come after the word <code>opsmetadata</code> in the ARN. For example, an OpsMetadata object with an ARN of <code>arn:aws:ssm:us-east-2:1234567890:opsmetadata/aws/ssm/MyGroup/appmanager</code> has a <code>ResourceID</code> of either <code>aws/ssm/MyGroup/appmanager</code> or <code>/aws/ssm/MyGroup/appmanager</code>.</p> <p>For the Document and Parameter values, use the name of the resource.</p> <note> <p>The <code>ManagedInstance</code> type for this API operation is only for on-premises managed nodes. Specify the name of the managed node in the following format: mi-ID_number. For example, mi-1a2b3c4d5e6f.</p> </note>',
    ),
  ),
  TagKeys: type(KeyListSchema).and(
    type('unknown').describe('Tag keys that you want to remove from the specified resource.'),
  ),
})

export type RemoveTagsFromResourceRequest = typeof RemoveTagsFromResourceRequestSchema.infer

export const ResetServiceSettingResultSchema = type({
  'ServiceSetting?': type(ServiceSettingSchema).and(
    type('unknown').describe(
      'The current, effective service setting after calling the ResetServiceSetting API operation.',
    ),
  ),
}).describe('The result body of the ResetServiceSetting API operation.')

export type ResetServiceSettingResult = typeof ResetServiceSettingResultSchema.infer

export const ResetServiceSettingRequestSchema = type({
  SettingId: type(ServiceSettingIdSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the service setting to reset. The setting ID can be one of the following.</p> <ul> <li> <p> <code>/ssm/managed-instance/default-ec2-instance-management-role</code> </p> </li> <li> <p> <code>/ssm/automation/customer-script-log-destination</code> </p> </li> <li> <p> <code>/ssm/automation/customer-script-log-group-name</code> </p> </li> <li> <p> <code>/ssm/documents/console/public-sharing-permission</code> </p> </li> <li> <p> <code>/ssm/managed-instance/activation-tier</code> </p> </li> <li> <p> <code>/ssm/opsinsights/opscenter</code> </p> </li> <li> <p> <code>/ssm/parameter-store/default-parameter-tier</code> </p> </li> <li> <p> <code>/ssm/parameter-store/high-throughput-enabled</code> </p> </li> </ul>',
    ),
  ),
}).describe('The request body of the ResetServiceSetting API operation.')

export type ResetServiceSettingRequest = typeof ResetServiceSettingRequestSchema.infer

export const TokenValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))

export type TokenValue = typeof TokenValueSchema.infer

export const StreamUrlSchema = type('string')

export type StreamUrl = typeof StreamUrlSchema.infer

export const ResumeSessionResponseSchema = type({
  'SessionId?': type(SessionIdSchema).and(type('unknown').describe('The ID of the session.')),
  'TokenValue?': type(TokenValueSchema).and(
    type('unknown').describe(
      'An encrypted token value containing session and caller information. Used to authenticate the connection to the managed node.',
    ),
  ),
  'StreamUrl?': type(StreamUrlSchema).and(
    type('unknown').describe(
      '<p>A URL back to SSM Agent on the managed node that the Session Manager client uses to send commands and receive output from the managed node. Format: <code>wss://ssmmessages.<b>region</b>.amazonaws.com/v1/data-channel/<b>session-id</b>?stream=(input|output)</code>.</p> <p> <b>region</b> represents the Region identifier for an Amazon Web Services Region supported by Amazon Web Services Systems Manager, such as <code>us-east-2</code> for the US East (Ohio) Region. For a list of supported <b>region</b> values, see the <b>Region</b> column in <a href="https://docs.aws.amazon.com/general/latest/gr/ssm.html#ssm_region">Systems Manager service endpoints</a> in the <i>Amazon Web Services General Reference</i>.</p> <p> <b>session-id</b> represents the ID of a Session Manager session, such as <code>1a2b3c4dEXAMPLE</code>.</p>',
    ),
  ),
})

export type ResumeSessionResponse = typeof ResumeSessionResponseSchema.infer

export const ResumeSessionRequestSchema = type({
  SessionId: type(SessionIdSchema).and(
    type('unknown').describe('The ID of the disconnected session to resume.'),
  ),
})

export type ResumeSessionRequest = typeof ResumeSessionRequestSchema.infer

export const SendAutomationSignalResultSchema = type({})

export type SendAutomationSignalResult = typeof SendAutomationSignalResultSchema.infer

export const SignalTypeSchema = type("'Approve' | 'Reject' | 'StartStep' | 'StopStep' | 'Resume'")

export type SignalType = typeof SignalTypeSchema.infer

export const SendAutomationSignalRequestSchema = type({
  AutomationExecutionId: type(AutomationExecutionIdSchema).and(
    type('unknown').describe(
      'The unique identifier for an existing Automation execution that you want to send the signal to.',
    ),
  ),
  SignalType: type(SignalTypeSchema).and(
    type('unknown').describe('The type of signal to send to an Automation execution. '),
  ),
  'Payload?': type(AutomationParameterMapSchema).and(
    type('unknown').describe(
      '<p>The data sent with the signal. The data schema depends on the type of signal used in the request.</p> <p>For <code>Approve</code> and <code>Reject</code> signal types, the payload is an optional comment that you can send with the signal type. For example:</p> <p> <code>Comment="Looks good"</code> </p> <p>For <code>StartStep</code> and <code>Resume</code> signal types, you must send the name of the Automation step to start or resume as the payload. For example:</p> <p> <code>StepName="step1"</code> </p> <p>For the <code>StopStep</code> signal type, you must send the step execution ID as the payload. For example:</p> <p> <code>StepExecutionId="97fff367-fc5a-4299-aed8-0123456789ab"</code> </p>',
    ),
  ),
})

export type SendAutomationSignalRequest = typeof SendAutomationSignalRequestSchema.infer

export const AutomationStepNotFoundExceptionSchema = type('unknown')

export type AutomationStepNotFoundException = typeof AutomationStepNotFoundExceptionSchema.infer

export const InvalidAutomationSignalExceptionSchema = type('unknown')

export type InvalidAutomationSignalException = typeof InvalidAutomationSignalExceptionSchema.infer

export const SendCommandResultSchema = type({
  'Command?': type(CommandSchema).and(
    type('unknown').describe(
      'The request as it was received by Systems Manager. Also provides the command ID which can be used future references to this request.',
    ),
  ),
})

export type SendCommandResult = typeof SendCommandResultSchema.infer

export const SendCommandRequestSchema = type({
  'InstanceIds?': type(InstanceIdListSchema).and(
    type('unknown').describe(
      '<p>The IDs of the managed nodes where the command should run. Specifying managed node IDs is most useful when you are targeting a limited number of managed nodes, though you can specify up to 50 IDs.</p> <p>To target a larger number of managed nodes, or if you prefer not to list individual node IDs, we recommend using the <code>Targets</code> option instead. Using <code>Targets</code>, which accepts tag key-value pairs to identify the managed nodes to send commands to, you can a send command to tens, hundreds, or thousands of nodes at once.</p> <p>For more information about how to use targets, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/send-commands-multiple.html">Using targets and rate controls to send commands to a fleet</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
    ),
  ),
  'Targets?': type(TargetsSchema).and(
    type('unknown').describe(
      '<p>An array of search criteria that targets managed nodes using a <code>Key,Value</code> combination that you specify. Specifying targets is most useful when you want to send a command to a large number of managed nodes at once. Using <code>Targets</code>, which accepts tag key-value pairs to identify managed nodes, you can send a command to tens, hundreds, or thousands of nodes at once.</p> <p>To send a command to a smaller number of managed nodes, you can use the <code>InstanceIds</code> option instead.</p> <p>For more information about how to use targets, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/send-commands-multiple.html">Sending commands to a fleet</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
    ),
  ),
  DocumentName: type(DocumentARNSchema).and(
    type('unknown').describe(
      '<p>The name of the Amazon Web Services Systems Manager document (SSM document) to run. This can be a public document or a custom document. To run a shared document belonging to another account, specify the document Amazon Resource Name (ARN). For more information about how to use shared documents, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/ssm-using-shared.html">Using shared SSM documents</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> <note> <p>If you specify a document name or ARN that hasn\'t been shared with your account, you receive an <code>InvalidDocument</code> error. </p> </note>',
    ),
  ),
  'DocumentVersion?': type(DocumentVersionSchema).and(
    type('unknown').describe(
      '<p>The SSM document version to use in the request. You can specify $DEFAULT, $LATEST, or a specific version number. If you run commands by using the Command Line Interface (Amazon Web Services CLI), then you must escape the first two options by using a backslash. If you specify a version number, then you don\'t need to use the backslash. For example:</p> <p>--document-version "\\$DEFAULT"</p> <p>--document-version "\\$LATEST"</p> <p>--document-version "3"</p>',
    ),
  ),
  'DocumentHash?': type(DocumentHashSchema).and(
    type('unknown').describe(
      '<p>The Sha256 or Sha1 hash created by the system when the document was created. </p> <note> <p>Sha1 hashes have been deprecated.</p> </note>',
    ),
  ),
  'DocumentHashType?': type(DocumentHashTypeSchema).and(
    type('unknown').describe(
      '<p>Sha256 or Sha1.</p> <note> <p>Sha1 hashes have been deprecated.</p> </note>',
    ),
  ),
  'TimeoutSeconds?': type(TimeoutSecondsSchema).and(
    type('unknown').describe(
      "If this time is reached and the command hasn't already started running, it won't run.",
    ),
  ),
  'Comment?': type(CommentSchema).and(
    type('unknown').describe(
      'User-specified information about the command, such as a brief description of what the command should do.',
    ),
  ),
  'Parameters?': type(ParametersSchema).and(
    type('unknown').describe(
      'The required and optional parameters specified in the document being run.',
    ),
  ),
  'OutputS3Region?': type(S3RegionSchema).and(
    type('unknown').describe(
      '(Deprecated) You can no longer specify this parameter. The system ignores it. Instead, Systems Manager automatically determines the Amazon Web Services Region of the S3 bucket.',
    ),
  ),
  'OutputS3BucketName?': type(S3BucketNameSchema).and(
    type('unknown').describe(
      'The name of the S3 bucket where command execution responses should be stored.',
    ),
  ),
  'OutputS3KeyPrefix?': type(S3KeyPrefixSchema).and(
    type('unknown').describe(
      'The directory structure within the S3 bucket where the responses should be stored.',
    ),
  ),
  'MaxConcurrency?': type(MaxConcurrencySchema).and(
    type('unknown').describe(
      '(Optional) The maximum number of managed nodes that are allowed to run the command at the same time. You can specify a number such as 10 or a percentage such as 10%. The default value is <code>50</code>. For more information about how to use <code>MaxConcurrency</code>, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/send-commands-multiple.html#send-commands-velocity">Using concurrency controls</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
    ),
  ),
  'MaxErrors?': type(MaxErrorsSchema).and(
    type('unknown').describe(
      'The maximum number of errors allowed without the command failing. When the command fails one more time beyond the value of <code>MaxErrors</code>, the systems stops sending the command to additional targets. You can specify a number like 10 or a percentage like 10%. The default value is <code>0</code>. For more information about how to use <code>MaxErrors</code>, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/send-commands-multiple.html#send-commands-maxerrors">Using error controls</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
    ),
  ),
  'ServiceRoleArn?': type(ServiceRoleSchema).and(
    type('unknown').describe(
      '<p>The ARN of the Identity and Access Management (IAM) service role to use to publish Amazon Simple Notification Service (Amazon SNS) notifications for Run Command commands.</p> <p>This role must provide the <code>sns:Publish</code> permission for your notification topic. For information about creating and using this service role, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/monitoring-sns-notifications.html">Monitoring Systems Manager status changes using Amazon SNS notifications</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
    ),
  ),
  'NotificationConfig?': type(NotificationConfigSchema).and(
    type('unknown').describe('Configurations for sending notifications.'),
  ),
  'CloudWatchOutputConfig?': type(CloudWatchOutputConfigSchema).and(
    type('unknown').describe(
      'Enables Amazon Web Services Systems Manager to send Run Command output to Amazon CloudWatch Logs. Run Command is a capability of Amazon Web Services Systems Manager.',
    ),
  ),
  'AlarmConfiguration?': type(AlarmConfigurationSchema).and(
    type('unknown').describe('The CloudWatch alarm you want to apply to your command.'),
  ),
})

export type SendCommandRequest = typeof SendCommandRequestSchema.infer

export const InvalidOutputFolderSchema = type('unknown')

export type InvalidOutputFolder = typeof InvalidOutputFolderSchema.infer

export const InvalidRoleSchema = type('unknown')

export type InvalidRole = typeof InvalidRoleSchema.infer

export const InvalidNotificationConfigSchema = type('unknown')

export type InvalidNotificationConfig = typeof InvalidNotificationConfigSchema.infer

export const StartAssociationsOnceResultSchema = type({})

export type StartAssociationsOnceResult = typeof StartAssociationsOnceResultSchema.infer

export const AssociationIdListSchema = type(type(AssociationIdSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type AssociationIdList = typeof AssociationIdListSchema.infer

export const StartAssociationsOnceRequestSchema = type({
  AssociationIds: type(AssociationIdListSchema).and(
    type('unknown').describe(
      'The association IDs that you want to run immediately and only one time.',
    ),
  ),
})

export type StartAssociationsOnceRequest = typeof StartAssociationsOnceRequestSchema.infer

export const InvalidAssociationSchema = type('unknown')

export type InvalidAssociation = typeof InvalidAssociationSchema.infer

export const StartAutomationExecutionResultSchema = type({
  'AutomationExecutionId?': type(AutomationExecutionIdSchema).and(
    type('unknown').describe('The unique ID of a newly scheduled automation execution.'),
  ),
})

export type StartAutomationExecutionResult = typeof StartAutomationExecutionResultSchema.infer

export const IdempotencyTokenSchema = type('string')
  .and(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/)
  .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))

export type IdempotencyToken = typeof IdempotencyTokenSchema.infer

export const StartAutomationExecutionRequestSchema = type({
  DocumentName: type(DocumentARNSchema).and(
    type('unknown').describe(
      'The name of the SSM document to run. This can be a public document or a custom document. To run a shared document belonging to another account, specify the document ARN. For more information about how to use shared documents, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/ssm-using-shared.html">Using shared SSM documents</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
    ),
  ),
  'DocumentVersion?': type(DocumentVersionSchema).and(
    type('unknown').describe('The version of the Automation runbook to use for this execution.'),
  ),
  'Parameters?': type(AutomationParameterMapSchema).and(
    type('unknown').describe(
      'A key-value map of execution parameters, which match the declared parameters in the Automation runbook.',
    ),
  ),
  'ClientToken?': type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      "User-provided idempotency token. The token must be unique, is case insensitive, enforces the UUID format, and can't be reused.",
    ),
  ),
  'Mode?': type(ExecutionModeSchema).and(
    type('unknown').describe(
      'The execution mode of the automation. Valid modes include the following: Auto and Interactive. The default mode is Auto.',
    ),
  ),
  'TargetParameterName?': type(AutomationParameterKeySchema).and(
    type('unknown').describe(
      'The name of the parameter used as the target resource for the rate-controlled execution. Required if you specify targets.',
    ),
  ),
  'Targets?': type(TargetsSchema).and(
    type('unknown').describe(
      'A key-value mapping to target resources. Required if you specify TargetParameterName.',
    ),
  ),
  'TargetMaps?': type(TargetMapsSchema).and(
    type('unknown').describe(
      "A key-value mapping of document parameters to target resources. Both Targets and TargetMaps can't be specified together.",
    ),
  ),
  'MaxConcurrency?': type(MaxConcurrencySchema).and(
    type('unknown').describe(
      'The maximum number of targets allowed to run this task in parallel. You can specify a number, such as 10, or a percentage, such as 10%. The default value is <code>10</code>.',
    ),
  ),
  'MaxErrors?': type(MaxErrorsSchema).and(
    type('unknown').describe(
      "<p>The number of errors that are allowed before the system stops running the automation on additional targets. You can specify either an absolute number of errors, for example 10, or a percentage of the target set, for example 10%. If you specify 3, for example, the system stops running the automation when the fourth error is received. If you specify 0, then the system stops running the automation on additional targets after the first error result is returned. If you run an automation on 50 resources and set max-errors to 10%, then the system stops running the automation on additional targets when the sixth error is received.</p> <p>Executions that are already running an automation when max-errors is reached are allowed to complete, but some of these executions may fail as well. If you need to ensure that there won't be more than max-errors failed executions, set max-concurrency to 1 so the executions proceed one at a time.</p>",
    ),
  ),
  'TargetLocations?': type(TargetLocationsSchema).and(
    type('unknown').describe(
      'A location is a combination of Amazon Web Services Regions and/or Amazon Web Services accounts where you want to run the automation. Use this operation to start an automation in multiple Amazon Web Services Regions and multiple Amazon Web Services accounts. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-automation-multiple-accounts-and-regions.html">Running Automation workflows in multiple Amazon Web Services Regions and Amazon Web Services accounts</a> in the <i>Amazon Web Services Systems Manager User Guide</i>. ',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      '<p>Optional metadata that you assign to a resource. You can specify a maximum of five tags for an automation. Tags enable you to categorize a resource in different ways, such as by purpose, owner, or environment. For example, you might want to tag an automation to identify an environment or operating system. In this case, you could specify the following key-value pairs:</p> <ul> <li> <p> <code>Key=environment,Value=test</code> </p> </li> <li> <p> <code>Key=OS,Value=Windows</code> </p> </li> </ul> <note> <p>To add tags to an existing automation, use the <a>AddTagsToResource</a> operation.</p> </note>',
    ),
  ),
  'AlarmConfiguration?': type(AlarmConfigurationSchema).and(
    type('unknown').describe('The CloudWatch alarm you want to apply to your automation.'),
  ),
})

export type StartAutomationExecutionRequest = typeof StartAutomationExecutionRequestSchema.infer

export const AutomationDefinitionNotFoundExceptionSchema = type('unknown')

export type AutomationDefinitionNotFoundException =
  typeof AutomationDefinitionNotFoundExceptionSchema.infer

export const InvalidAutomationExecutionParametersExceptionSchema = type('unknown')

export type InvalidAutomationExecutionParametersException =
  typeof InvalidAutomationExecutionParametersExceptionSchema.infer

export const AutomationExecutionLimitExceededExceptionSchema = type('unknown')

export type AutomationExecutionLimitExceededException =
  typeof AutomationExecutionLimitExceededExceptionSchema.infer

export const AutomationDefinitionVersionNotFoundExceptionSchema = type('unknown')

export type AutomationDefinitionVersionNotFoundException =
  typeof AutomationDefinitionVersionNotFoundExceptionSchema.infer

export const StartChangeRequestExecutionResultSchema = type({
  'AutomationExecutionId?': type(AutomationExecutionIdSchema).and(
    type('unknown').describe(
      'The unique ID of a runbook workflow operation. (A runbook workflow is a type of Automation operation.) ',
    ),
  ),
})

export type StartChangeRequestExecutionResult = typeof StartChangeRequestExecutionResultSchema.infer

export const ChangeDetailsValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32768 || ctx.mustBe('at most 32768 characters'))

export type ChangeDetailsValue = typeof ChangeDetailsValueSchema.infer

export const StartChangeRequestExecutionRequestSchema = type({
  'ScheduledTime?': type(DateTimeSchema).and(
    type('unknown').describe(
      "<p>The date and time specified in the change request to run the Automation runbooks.</p> <note> <p>The Automation runbooks specified for the runbook workflow can't run until all required approvals for the change request have been received.</p> </note>",
    ),
  ),
  DocumentName: type(DocumentARNSchema).and(
    type('unknown').describe(
      'The name of the change template document to run during the runbook workflow.',
    ),
  ),
  'DocumentVersion?': type(DocumentVersionSchema).and(
    type('unknown').describe(
      'The version of the change template document to run during the runbook workflow.',
    ),
  ),
  'Parameters?': type(AutomationParameterMapSchema).and(
    type('unknown').describe(
      'A key-value map of parameters that match the declared parameters in the change template document.',
    ),
  ),
  'ChangeRequestName?': type(ChangeRequestNameSchema).and(
    type('unknown').describe(
      'The name of the change request associated with the runbook workflow to be run.',
    ),
  ),
  'ClientToken?': type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      "The user-provided idempotency token. The token must be unique, is case insensitive, enforces the UUID format, and can't be reused.",
    ),
  ),
  'AutoApprove?': type(BooleanSchema).and(
    type('unknown').describe(
      "<p>Indicates whether the change request can be approved automatically without the need for manual approvals.</p> <p>If <code>AutoApprovable</code> is enabled in a change template, then setting <code>AutoApprove</code> to <code>true</code> in <code>StartChangeRequestExecution</code> creates a change request that bypasses approver review.</p> <note> <p>Change Calendar restrictions are not bypassed in this scenario. If the state of an associated calendar is <code>CLOSED</code>, change freeze approvers must still grant permission for this change request to run. If they don't, the change won't be processed until the calendar state is again <code>OPEN</code>. </p> </note>",
    ),
  ),
  Runbooks: type(RunbooksSchema).and(
    type('unknown').describe(
      "<p>Information about the Automation runbooks that are run during the runbook workflow.</p> <note> <p>The Automation runbooks specified for the runbook workflow can't run until all required approvals for the change request have been received.</p> </note>",
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      '<p>Optional metadata that you assign to a resource. You can specify a maximum of five tags for a change request. Tags enable you to categorize a resource in different ways, such as by purpose, owner, or environment. For example, you might want to tag a change request to identify an environment or target Amazon Web Services Region. In this case, you could specify the following key-value pairs:</p> <ul> <li> <p> <code>Key=Environment,Value=Production</code> </p> </li> <li> <p> <code>Key=Region,Value=us-east-2</code> </p> </li> </ul>',
    ),
  ),
  'ScheduledEndTime?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The time that the requester expects the runbook workflow related to the change request to complete. The time is an estimate only that the requester provides for reviewers.',
    ),
  ),
  'ChangeDetails?': type(ChangeDetailsValueSchema).and(
    type('unknown').describe(
      'User-provided details about the change. If no details are provided, content specified in the <b>Template information</b> section of the associated change template is added.',
    ),
  ),
})

export type StartChangeRequestExecutionRequest =
  typeof StartChangeRequestExecutionRequestSchema.infer

export const AutomationDefinitionNotApprovedExceptionSchema = type('unknown')

export type AutomationDefinitionNotApprovedException =
  typeof AutomationDefinitionNotApprovedExceptionSchema.infer

export const StartSessionResponseSchema = type({
  'SessionId?': type(SessionIdSchema).and(type('unknown').describe('The ID of the session.')),
  'TokenValue?': type(TokenValueSchema).and(
    type('unknown').describe(
      "An encrypted token value containing session and caller information. This token is used to authenticate the connection to the managed node, and is valid only long enough to ensure the connection is successful. Never share your session's token.",
    ),
  ),
  'StreamUrl?': type(StreamUrlSchema).and(
    type('unknown').describe(
      '<p>A URL back to SSM Agent on the managed node that the Session Manager client uses to send commands and receive output from the node. Format: <code>wss://ssmmessages.<b>region</b>.amazonaws.com/v1/data-channel/<b>session-id</b>?stream=(input|output)</code> </p> <p> <b>region</b> represents the Region identifier for an Amazon Web Services Region supported by Amazon Web Services Systems Manager, such as <code>us-east-2</code> for the US East (Ohio) Region. For a list of supported <b>region</b> values, see the <b>Region</b> column in <a href="https://docs.aws.amazon.com/general/latest/gr/ssm.html#ssm_region">Systems Manager service endpoints</a> in the <i>Amazon Web Services General Reference</i>.</p> <p> <b>session-id</b> represents the ID of a Session Manager session, such as <code>1a2b3c4dEXAMPLE</code>.</p>',
    ),
  ),
})

export type StartSessionResponse = typeof StartSessionResponseSchema.infer

export const SessionManagerParameterValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'))

export type SessionManagerParameterValue = typeof SessionManagerParameterValueSchema.infer

export const SessionManagerParameterValueListSchema = type(
  SessionManagerParameterValueSchema,
).array()

export type SessionManagerParameterValueList = typeof SessionManagerParameterValueListSchema.infer

export const SessionManagerParametersSchema = type({
  '[string]': SessionManagerParameterValueListSchema,
})

export type SessionManagerParameters = typeof SessionManagerParametersSchema.infer

export const StartSessionRequestSchema = type({
  Target: type(SessionTargetSchema).and(
    type('unknown').describe('The managed node to connect to for the session.'),
  ),
  'DocumentName?': type(DocumentARNSchema).and(
    type('unknown').describe(
      'The name of the SSM document you want to use to define the type of session, input parameters, or preferences for the session. For example, <code>SSM-SessionManagerRunShell</code>. You can call the <a>GetDocument</a> API to verify the document exists before attempting to start a session. If no document name is provided, a shell to the managed node is launched by default. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-working-with-sessions-start.html">Start a session</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
    ),
  ),
  'Reason?': type(SessionReasonSchema).and(
    type('unknown').describe(
      'The reason for connecting to the instance. This value is included in the details for the Amazon CloudWatch Events event created when you start the session.',
    ),
  ),
  'Parameters?': type(SessionManagerParametersSchema).and(
    type('unknown').describe(
      'The values you want to specify for the parameters defined in the Session document.',
    ),
  ),
})

export type StartSessionRequest = typeof StartSessionRequestSchema.infer

export const TargetNotConnectedSchema = type('unknown')

export type TargetNotConnected = typeof TargetNotConnectedSchema.infer

export const StopAutomationExecutionResultSchema = type({})

export type StopAutomationExecutionResult = typeof StopAutomationExecutionResultSchema.infer

export const StopTypeSchema = type("'Complete' | 'Cancel'")

export type StopType = typeof StopTypeSchema.infer

export const StopAutomationExecutionRequestSchema = type({
  AutomationExecutionId: type(AutomationExecutionIdSchema).and(
    type('unknown').describe('The execution ID of the Automation to stop.'),
  ),
  'Type?': type(StopTypeSchema).and(
    type('unknown').describe(
      'The stop request type. Valid types include the following: Cancel and Complete. The default type is Cancel.',
    ),
  ),
})

export type StopAutomationExecutionRequest = typeof StopAutomationExecutionRequestSchema.infer

export const InvalidAutomationStatusUpdateExceptionSchema = type('unknown')

export type InvalidAutomationStatusUpdateException =
  typeof InvalidAutomationStatusUpdateExceptionSchema.infer

export const TerminateSessionResponseSchema = type({
  'SessionId?': type(SessionIdSchema).and(
    type('unknown').describe('The ID of the session that has been terminated.'),
  ),
})

export type TerminateSessionResponse = typeof TerminateSessionResponseSchema.infer

export const TerminateSessionRequestSchema = type({
  SessionId: type(SessionIdSchema).and(
    type('unknown').describe('The ID of the session to terminate.'),
  ),
})

export type TerminateSessionRequest = typeof TerminateSessionRequestSchema.infer

export const UnlabelParameterVersionResultSchema = type({
  'RemovedLabels?': type(ParameterLabelListSchema).and(
    type('unknown').describe('A list of all labels deleted from the parameter.'),
  ),
  'InvalidLabels?': type(ParameterLabelListSchema).and(
    type('unknown').describe("The labels that aren't attached to the given parameter version."),
  ),
})

export type UnlabelParameterVersionResult = typeof UnlabelParameterVersionResultSchema.infer

export const UnlabelParameterVersionRequestSchema = type({
  Name: type(PSParameterNameSchema).and(
    type('unknown').describe(
      'The name of the parameter from which you want to delete one or more labels.',
    ),
  ),
  ParameterVersion: type(PSParameterVersionSchema).and(
    type('unknown').describe(
      "The specific version of the parameter which you want to delete one or more labels from. If it isn't present, the call will fail.",
    ),
  ),
  Labels: type(ParameterLabelListSchema).and(
    type('unknown').describe('One or more labels to delete from the specified parameter version.'),
  ),
})

export type UnlabelParameterVersionRequest = typeof UnlabelParameterVersionRequestSchema.infer

export const UpdateAssociationResultSchema = type({
  'AssociationDescription?': type(AssociationDescriptionSchema).and(
    type('unknown').describe('The description of the association that was updated.'),
  ),
})

export type UpdateAssociationResult = typeof UpdateAssociationResultSchema.infer

export const UpdateAssociationRequestSchema = type({
  AssociationId: type(AssociationIdSchema).and(
    type('unknown').describe('The ID of the association you want to update. '),
  ),
  'Parameters?': type(ParametersSchema).and(
    type('unknown').describe(
      'The parameters you want to update for the association. If you create a parameter using Parameter Store, a capability of Amazon Web Services Systems Manager, you can reference the parameter using <code>{{ssm:parameter-name}}</code>.',
    ),
  ),
  'DocumentVersion?': type(DocumentVersionSchema).and(
    type('unknown').describe(
      "<p>The document version you want update for the association. </p> <important> <p>State Manager doesn't support running associations that use a new version of a document if that document is shared from another account. State Manager always runs the <code>default</code> version of a document if shared from another account, even though the Systems Manager console shows that a new version was processed. If you want to run an association using a new version of a document shared form another account, you must set the document version to <code>default</code>.</p> </important>",
    ),
  ),
  'ScheduleExpression?': type(ScheduleExpressionSchema).and(
    type('unknown').describe(
      'The cron expression used to schedule the association that you want to update.',
    ),
  ),
  'OutputLocation?': type(InstanceAssociationOutputLocationSchema).and(
    type('unknown').describe('An S3 bucket where you want to store the results of this request.'),
  ),
  'Name?': type(DocumentARNSchema).and(
    type('unknown').describe(
      '<p>The name of the SSM Command document or Automation runbook that contains the configuration information for the managed node.</p> <p>You can specify Amazon Web Services-predefined documents, documents you created, or a document that is shared with you from another account.</p> <p>For Systems Manager document (SSM document) that are shared with you from other Amazon Web Services accounts, you must specify the complete SSM document ARN, in the following format:</p> <p> <code>arn:aws:ssm:<i>region</i>:<i>account-id</i>:document/<i>document-name</i> </code> </p> <p>For example:</p> <p> <code>arn:aws:ssm:us-east-2:12345678912:document/My-Shared-Document</code> </p> <p>For Amazon Web Services-predefined documents and SSM documents you created in your account, you only need to specify the document name. For example, <code>AWS-ApplyPatchBaseline</code> or <code>My-Document</code>.</p>',
    ),
  ),
  'Targets?': type(TargetsSchema).and(type('unknown').describe('The targets of the association.')),
  'AssociationName?': type(AssociationNameSchema).and(
    type('unknown').describe('The name of the association that you want to update.'),
  ),
  'AssociationVersion?': type(AssociationVersionSchema).and(
    type('unknown').describe(
      'This parameter is provided for concurrency control purposes. You must specify the latest association version in the service. If you want to ensure that this request succeeds, either specify <code>$LATEST</code>, or omit this parameter.',
    ),
  ),
  'AutomationTargetParameterName?': type(AutomationTargetParameterNameSchema).and(
    type('unknown').describe(
      'Choose the parameter that will define how your automation will branch out. This target is required for associations that use an Automation runbook and target resources by using rate controls. Automation is a capability of Amazon Web Services Systems Manager.',
    ),
  ),
  'MaxErrors?': type(MaxErrorsSchema).and(
    type('unknown').describe(
      "<p>The number of errors that are allowed before the system stops sending requests to run the association on additional targets. You can specify either an absolute number of errors, for example 10, or a percentage of the target set, for example 10%. If you specify 3, for example, the system stops sending requests when the fourth error is received. If you specify 0, then the system stops sending requests after the first error is returned. If you run an association on 50 managed nodes and set <code>MaxError</code> to 10%, then the system stops sending the request when the sixth error is received.</p> <p>Executions that are already running an association when <code>MaxErrors</code> is reached are allowed to complete, but some of these executions may fail as well. If you need to ensure that there won't be more than max-errors failed executions, set <code>MaxConcurrency</code> to 1 so that executions proceed one at a time.</p>",
    ),
  ),
  'MaxConcurrency?': type(MaxConcurrencySchema).and(
    type('unknown').describe(
      '<p>The maximum number of targets allowed to run the association at the same time. You can specify a number, for example 10, or a percentage of the target set, for example 10%. The default value is 100%, which means all targets run the association at the same time.</p> <p>If a new managed node starts and attempts to run an association while Systems Manager is running <code>MaxConcurrency</code> associations, the association is allowed to run. During the next association interval, the new managed node will process its association within the limit specified for <code>MaxConcurrency</code>.</p>',
    ),
  ),
  'ComplianceSeverity?': type(AssociationComplianceSeveritySchema).and(
    type('unknown').describe('The severity level to assign to the association.'),
  ),
  'SyncCompliance?': type(AssociationSyncComplianceSchema).and(
    type('unknown').describe(
      "<p>The mode for generating association compliance. You can specify <code>AUTO</code> or <code>MANUAL</code>. In <code>AUTO</code> mode, the system uses the status of the association execution to determine the compliance status. If the association execution runs successfully, then the association is <code>COMPLIANT</code>. If the association execution doesn't run successfully, the association is <code>NON-COMPLIANT</code>.</p> <p>In <code>MANUAL</code> mode, you must specify the <code>AssociationId</code> as a parameter for the <a>PutComplianceItems</a> API operation. In this case, compliance data isn't managed by State Manager, a capability of Amazon Web Services Systems Manager. It is managed by your direct call to the <a>PutComplianceItems</a> API operation.</p> <p>By default, all associations use <code>AUTO</code> mode.</p>",
    ),
  ),
  'ApplyOnlyAtCronInterval?': type(ApplyOnlyAtCronIntervalSchema).and(
    type('unknown').describe(
      "<p>By default, when you update an association, the system runs it immediately after it is updated and then according to the schedule you specified. Specify this option if you don't want an association to run immediately after you update it. This parameter isn't supported for rate expressions.</p> <p>If you chose this option when you created an association and later you edit that association or you make changes to the SSM document on which that association is based (by using the Documents page in the console), State Manager applies the association at the next specified cron interval. For example, if you chose the <code>Latest</code> version of an SSM document when you created an association and you edit the association by choosing a different document version on the Documents page, State Manager applies the association at the next specified cron interval if you previously selected this option. If this option wasn't selected, State Manager immediately runs the association.</p> <p>You can reset this option. To do so, specify the <code>no-apply-only-at-cron-interval</code> parameter when you update the association from the command line. This parameter forces the association to run immediately after updating it and according to the interval specified.</p>",
    ),
  ),
  'CalendarNames?': type(CalendarNameOrARNListSchema).and(
    type('unknown').describe(
      'The names or Amazon Resource Names (ARNs) of the Change Calendar type documents you want to gate your associations under. The associations only run when that change calendar is open. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-change-calendar">Amazon Web Services Systems Manager Change Calendar</a>.',
    ),
  ),
  'TargetLocations?': type(TargetLocationsSchema).and(
    type('unknown').describe(
      'A location is a combination of Amazon Web Services Regions and Amazon Web Services accounts where you want to run the association. Use this action to update an association in multiple Regions and multiple accounts.',
    ),
  ),
  'ScheduleOffset?': type(ScheduleOffsetSchema).and(
    type('unknown').describe(
      '<p>Number of days to wait after the scheduled day to run an association. For example, if you specified a cron schedule of <code>cron(0 0 ? * THU#2 *)</code>, you could specify an offset of 3 to run the association each Sunday after the second Thursday of the month. For more information about cron schedules for associations, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/reference-cron-and-rate-expressions.html">Reference: Cron and rate expressions for Systems Manager</a> in the <i>Amazon Web Services Systems Manager User Guide</i>. </p> <note> <p>To use offsets, you must specify the <code>ApplyOnlyAtCronInterval</code> parameter. This option tells the system not to run an association immediately after you create it. </p> </note>',
    ),
  ),
  'TargetMaps?': type(TargetMapsSchema).and(
    type('unknown').describe(
      "A key-value mapping of document parameters to target resources. Both Targets and TargetMaps can't be specified together.",
    ),
  ),
  'AlarmConfiguration?': AlarmConfigurationSchema,
})

export type UpdateAssociationRequest = typeof UpdateAssociationRequestSchema.infer

export const InvalidUpdateSchema = type('unknown')

export type InvalidUpdate = typeof InvalidUpdateSchema.infer

export const AssociationVersionLimitExceededSchema = type('unknown')

export type AssociationVersionLimitExceeded = typeof AssociationVersionLimitExceededSchema.infer

export const UpdateAssociationStatusResultSchema = type({
  'AssociationDescription?': type(AssociationDescriptionSchema).and(
    type('unknown').describe('Information about the association.'),
  ),
})

export type UpdateAssociationStatusResult = typeof UpdateAssociationStatusResultSchema.infer

export const UpdateAssociationStatusRequestSchema = type({
  Name: type(DocumentARNSchema).and(type('unknown').describe('The name of the SSM document.')),
  InstanceId: type(InstanceIdSchema).and(type('unknown').describe('The managed node ID.')),
  AssociationStatus: type(AssociationStatusSchema).and(
    type('unknown').describe('The association status.'),
  ),
})

export type UpdateAssociationStatusRequest = typeof UpdateAssociationStatusRequestSchema.infer

export const StatusUnchangedSchema = type('unknown')

export type StatusUnchanged = typeof StatusUnchangedSchema.infer

export const UpdateDocumentResultSchema = type({
  'DocumentDescription?': type(DocumentDescriptionSchema).and(
    type('unknown').describe('A description of the document that was updated.'),
  ),
})

export type UpdateDocumentResult = typeof UpdateDocumentResultSchema.infer

export const UpdateDocumentRequestSchema = type({
  Content: type(DocumentContentSchema).and(
    type('unknown').describe('A valid JSON or YAML string.'),
  ),
  'Attachments?': type(AttachmentsSourceListSchema).and(
    type('unknown').describe(
      'A list of key-value pairs that describe attachments to a version of a document.',
    ),
  ),
  Name: type(DocumentNameSchema).and(
    type('unknown').describe('The name of the SSM document that you want to update.'),
  ),
  'DisplayName?': type(DocumentDisplayNameSchema).and(
    type('unknown').describe(
      "The friendly name of the SSM document that you want to update. This value can differ for each version of the document. If you don't specify a value for this parameter in your request, the existing value is applied to the new document version.",
    ),
  ),
  'VersionName?': type(DocumentVersionNameSchema).and(
    type('unknown').describe(
      'An optional field specifying the version of the artifact you are updating with the document. For example, "Release 12, Update 6". This value is unique across all versions of a document, and can\'t be changed.',
    ),
  ),
  'DocumentVersion?': type(DocumentVersionSchema).and(
    type('unknown').describe(
      '<p>The version of the document that you want to update. Currently, Systems Manager supports updating only the latest version of the document. You can specify the version number of the latest version or use the <code>$LATEST</code> variable.</p> <note> <p>If you change a document version for a State Manager association, Systems Manager immediately runs the association unless you previously specifed the <code>apply-only-at-cron-interval</code> parameter.</p> </note>',
    ),
  ),
  'DocumentFormat?': type(DocumentFormatSchema).and(
    type('unknown').describe(
      'Specify the document format for the new document version. Systems Manager supports JSON and YAML documents. JSON is the default format.',
    ),
  ),
  'TargetType?': type(TargetTypeSchema).and(
    type('unknown').describe('Specify a new target type for the document.'),
  ),
})

export type UpdateDocumentRequest = typeof UpdateDocumentRequestSchema.infer

export const DocumentVersionLimitExceededSchema = type('unknown')

export type DocumentVersionLimitExceeded = typeof DocumentVersionLimitExceededSchema.infer

export const DuplicateDocumentContentSchema = type('unknown')

export type DuplicateDocumentContent = typeof DuplicateDocumentContentSchema.infer

export const DuplicateDocumentVersionNameSchema = type('unknown')

export type DuplicateDocumentVersionName = typeof DuplicateDocumentVersionNameSchema.infer

export const DocumentDefaultVersionDescriptionSchema = type({
  'Name?': type(DocumentNameSchema).and(type('unknown').describe('The name of the document.')),
  'DefaultVersion?': type(DocumentVersionSchema).and(
    type('unknown').describe('The default version of the document.'),
  ),
  'DefaultVersionName?': type(DocumentVersionNameSchema).and(
    type('unknown').describe('The default version of the artifact associated with the document.'),
  ),
}).describe('A default version of a document.')

export type DocumentDefaultVersionDescription = typeof DocumentDefaultVersionDescriptionSchema.infer

export const UpdateDocumentDefaultVersionResultSchema = type({
  'Description?': type(DocumentDefaultVersionDescriptionSchema).and(
    type('unknown').describe(
      'The description of a custom document that you want to set as the default version.',
    ),
  ),
})

export type UpdateDocumentDefaultVersionResult =
  typeof UpdateDocumentDefaultVersionResultSchema.infer

export const DocumentVersionNumberSchema = type('string').and(/(^[1-9][0-9]*$)/)

export type DocumentVersionNumber = typeof DocumentVersionNumberSchema.infer

export const UpdateDocumentDefaultVersionRequestSchema = type({
  Name: type(DocumentNameSchema).and(
    type('unknown').describe(
      'The name of a custom document that you want to set as the default version.',
    ),
  ),
  DocumentVersion: type(DocumentVersionNumberSchema).and(
    type('unknown').describe(
      'The version of a custom document that you want to set as the default version.',
    ),
  ),
})

export type UpdateDocumentDefaultVersionRequest =
  typeof UpdateDocumentDefaultVersionRequestSchema.infer

export const UpdateDocumentMetadataResponseSchema = type({})

export type UpdateDocumentMetadataResponse = typeof UpdateDocumentMetadataResponseSchema.infer

export const DocumentReviewActionSchema = type(
  "'SendForReview' | 'UpdateReview' | 'Approve' | 'Reject'",
)

export type DocumentReviewAction = typeof DocumentReviewActionSchema.infer

export const DocumentReviewsSchema = type({
  Action: type(DocumentReviewActionSchema).and(
    type('unknown').describe('The action to take on a document approval review request.'),
  ),
  'Comment?': type(DocumentReviewCommentListSchema).and(
    type('unknown').describe(
      'A comment entered by a user in your organization about the document review request.',
    ),
  ),
}).describe('Information about a document approval review.')

export type DocumentReviews = typeof DocumentReviewsSchema.infer

export const UpdateDocumentMetadataRequestSchema = type({
  Name: type(DocumentNameSchema).and(
    type('unknown').describe(
      "The name of the change template for which a version's metadata is to be updated.",
    ),
  ),
  'DocumentVersion?': type(DocumentVersionSchema).and(
    type('unknown').describe(
      'The version of a change template in which to update approval metadata.',
    ),
  ),
  DocumentReviews: type(DocumentReviewsSchema).and(
    type('unknown').describe('The change template review details to update.'),
  ),
})

export type UpdateDocumentMetadataRequest = typeof UpdateDocumentMetadataRequestSchema.infer

export const UpdateMaintenanceWindowResultSchema = type({
  'WindowId?': type(MaintenanceWindowIdSchema).and(
    type('unknown').describe('The ID of the created maintenance window.'),
  ),
  'Name?': type(MaintenanceWindowNameSchema).and(
    type('unknown').describe('The name of the maintenance window.'),
  ),
  'Description?': type(MaintenanceWindowDescriptionSchema).and(
    type('unknown').describe('An optional description of the update.'),
  ),
  'StartDate?': type(MaintenanceWindowStringDateTimeSchema).and(
    type('unknown').describe(
      "The date and time, in ISO-8601 Extended format, for when the maintenance window is scheduled to become active. The maintenance window won't run before this specified time.",
    ),
  ),
  'EndDate?': type(MaintenanceWindowStringDateTimeSchema).and(
    type('unknown').describe(
      "The date and time, in ISO-8601 Extended format, for when the maintenance window is scheduled to become inactive. The maintenance window won't run after this specified time.",
    ),
  ),
  'Schedule?': type(MaintenanceWindowScheduleSchema).and(
    type('unknown').describe(
      'The schedule of the maintenance window in the form of a cron or rate expression.',
    ),
  ),
  'ScheduleTimezone?': type(MaintenanceWindowTimezoneSchema).and(
    type('unknown').describe(
      'The time zone that the scheduled maintenance window executions are based on, in Internet Assigned Numbers Authority (IANA) format. For example: "America/Los_Angeles", "UTC", or "Asia/Seoul". For more information, see the <a href="https://www.iana.org/time-zones">Time Zone Database</a> on the IANA website.',
    ),
  ),
  'ScheduleOffset?': type(MaintenanceWindowOffsetSchema).and(
    type('unknown').describe(
      'The number of days to wait to run a maintenance window after the scheduled cron expression date and time.',
    ),
  ),
  'Duration?': type(MaintenanceWindowDurationHoursSchema).and(
    type('unknown').describe('The duration of the maintenance window in hours.'),
  ),
  'Cutoff?': type(MaintenanceWindowCutoffSchema).and(
    type('unknown').describe(
      'The number of hours before the end of the maintenance window that Amazon Web Services Systems Manager stops scheduling new tasks for execution.',
    ),
  ),
  'AllowUnassociatedTargets?': type(MaintenanceWindowAllowUnassociatedTargetsSchema).and(
    type('unknown').describe(
      'Whether targets must be registered with the maintenance window before tasks can be defined for those targets.',
    ),
  ),
  'Enabled?': type(MaintenanceWindowEnabledSchema).and(
    type('unknown').describe('Whether the maintenance window is enabled.'),
  ),
})

export type UpdateMaintenanceWindowResult = typeof UpdateMaintenanceWindowResultSchema.infer

export const UpdateMaintenanceWindowRequestSchema = type({
  WindowId: type(MaintenanceWindowIdSchema).and(
    type('unknown').describe('The ID of the maintenance window to update.'),
  ),
  'Name?': type(MaintenanceWindowNameSchema).and(
    type('unknown').describe('The name of the maintenance window.'),
  ),
  'Description?': type(MaintenanceWindowDescriptionSchema).and(
    type('unknown').describe('An optional description for the update request.'),
  ),
  'StartDate?': type(MaintenanceWindowStringDateTimeSchema).and(
    type('unknown').describe(
      'The date and time, in ISO-8601 Extended format, for when you want the maintenance window to become active. <code>StartDate</code> allows you to delay activation of the maintenance window until the specified future date.',
    ),
  ),
  'EndDate?': type(MaintenanceWindowStringDateTimeSchema).and(
    type('unknown').describe(
      'The date and time, in ISO-8601 Extended format, for when you want the maintenance window to become inactive. <code>EndDate</code> allows you to set a date and time in the future when the maintenance window will no longer run.',
    ),
  ),
  'Schedule?': type(MaintenanceWindowScheduleSchema).and(
    type('unknown').describe(
      'The schedule of the maintenance window in the form of a cron or rate expression.',
    ),
  ),
  'ScheduleTimezone?': type(MaintenanceWindowTimezoneSchema).and(
    type('unknown').describe(
      'The time zone that the scheduled maintenance window executions are based on, in Internet Assigned Numbers Authority (IANA) format. For example: "America/Los_Angeles", "UTC", or "Asia/Seoul". For more information, see the <a href="https://www.iana.org/time-zones">Time Zone Database</a> on the IANA website.',
    ),
  ),
  'ScheduleOffset?': type(MaintenanceWindowOffsetSchema).and(
    type('unknown').describe(
      "<p>The number of days to wait after the date and time specified by a cron expression before running the maintenance window.</p> <p>For example, the following cron expression schedules a maintenance window to run the third Tuesday of every month at 11:30 PM.</p> <p> <code>cron(30 23 ? * TUE#3 *)</code> </p> <p>If the schedule offset is <code>2</code>, the maintenance window won't run until two days later.</p>",
    ),
  ),
  'Duration?': type(MaintenanceWindowDurationHoursSchema).and(
    type('unknown').describe('The duration of the maintenance window in hours.'),
  ),
  'Cutoff?': type(MaintenanceWindowCutoffSchema).and(
    type('unknown').describe(
      'The number of hours before the end of the maintenance window that Amazon Web Services Systems Manager stops scheduling new tasks for execution.',
    ),
  ),
  'AllowUnassociatedTargets?': type(MaintenanceWindowAllowUnassociatedTargetsSchema).and(
    type('unknown').describe(
      'Whether targets must be registered with the maintenance window before tasks can be defined for those targets.',
    ),
  ),
  'Enabled?': type(MaintenanceWindowEnabledSchema).and(
    type('unknown').describe('Whether the maintenance window is enabled.'),
  ),
  'Replace?': type(BooleanSchema).and(
    type('unknown').describe(
      "If <code>True</code>, then all fields that are required by the <a>CreateMaintenanceWindow</a> operation are also required for this API request. Optional fields that aren't specified are set to null. ",
    ),
  ),
})

export type UpdateMaintenanceWindowRequest = typeof UpdateMaintenanceWindowRequestSchema.infer

export const UpdateMaintenanceWindowTargetResultSchema = type({
  'WindowId?': type(MaintenanceWindowIdSchema).and(
    type('unknown').describe('The maintenance window ID specified in the update request.'),
  ),
  'WindowTargetId?': type(MaintenanceWindowTargetIdSchema).and(
    type('unknown').describe('The target ID specified in the update request.'),
  ),
  'Targets?': type(TargetsSchema).and(type('unknown').describe('The updated targets.')),
  'OwnerInformation?': type(OwnerInformationSchema).and(
    type('unknown').describe('The updated owner.'),
  ),
  'Name?': type(MaintenanceWindowNameSchema).and(type('unknown').describe('The updated name.')),
  'Description?': type(MaintenanceWindowDescriptionSchema).and(
    type('unknown').describe('The updated description.'),
  ),
})

export type UpdateMaintenanceWindowTargetResult =
  typeof UpdateMaintenanceWindowTargetResultSchema.infer

export const UpdateMaintenanceWindowTargetRequestSchema = type({
  WindowId: type(MaintenanceWindowIdSchema).and(
    type('unknown').describe('The maintenance window ID with which to modify the target.'),
  ),
  WindowTargetId: type(MaintenanceWindowTargetIdSchema).and(
    type('unknown').describe('The target ID to modify.'),
  ),
  'Targets?': type(TargetsSchema).and(type('unknown').describe('The targets to add or replace.')),
  'OwnerInformation?': type(OwnerInformationSchema).and(
    type('unknown').describe(
      'User-provided value that will be included in any Amazon CloudWatch Events events raised while running tasks for these targets in this maintenance window.',
    ),
  ),
  'Name?': type(MaintenanceWindowNameSchema).and(
    type('unknown').describe('A name for the update.'),
  ),
  'Description?': type(MaintenanceWindowDescriptionSchema).and(
    type('unknown').describe('An optional description for the update.'),
  ),
  'Replace?': type(BooleanSchema).and(
    type('unknown').describe(
      "If <code>True</code>, then all fields that are required by the <a>RegisterTargetWithMaintenanceWindow</a> operation are also required for this API request. Optional fields that aren't specified are set to null.",
    ),
  ),
})

export type UpdateMaintenanceWindowTargetRequest =
  typeof UpdateMaintenanceWindowTargetRequestSchema.infer

export const UpdateMaintenanceWindowTaskResultSchema = type({
  'WindowId?': type(MaintenanceWindowIdSchema).and(
    type('unknown').describe('The ID of the maintenance window that was updated.'),
  ),
  'WindowTaskId?': type(MaintenanceWindowTaskIdSchema).and(
    type('unknown').describe('The task ID of the maintenance window that was updated.'),
  ),
  'Targets?': type(TargetsSchema).and(type('unknown').describe('The updated target values.')),
  'TaskArn?': type(MaintenanceWindowTaskArnSchema).and(
    type('unknown').describe('The updated task ARN value.'),
  ),
  'ServiceRoleArn?': type(ServiceRoleSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) service role to use to publish Amazon Simple Notification Service (Amazon SNS) notifications for maintenance window Run Command tasks.',
    ),
  ),
  'TaskParameters?': type(MaintenanceWindowTaskParametersSchema).and(
    type('unknown').describe(
      '<p>The updated parameter values.</p> <note> <p> <code>TaskParameters</code> has been deprecated. To specify parameters to pass to a task when it runs, instead use the <code>Parameters</code> option in the <code>TaskInvocationParameters</code> structure. For information about how Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> </note>',
    ),
  ),
  'TaskInvocationParameters?': type(MaintenanceWindowTaskInvocationParametersSchema).and(
    type('unknown').describe('The updated parameter values.'),
  ),
  'Priority?': type(MaintenanceWindowTaskPrioritySchema).and(
    type('unknown').describe('The updated priority value.'),
  ),
  'MaxConcurrency?': type(MaxConcurrencySchema).and(
    type('unknown').describe('The updated <code>MaxConcurrency</code> value.'),
  ),
  'MaxErrors?': type(MaxErrorsSchema).and(
    type('unknown').describe('The updated <code>MaxErrors</code> value.'),
  ),
  'LoggingInfo?': type(LoggingInfoSchema).and(
    type('unknown').describe(
      '<p>The updated logging information in Amazon S3.</p> <note> <p> <code>LoggingInfo</code> has been deprecated. To specify an Amazon Simple Storage Service (Amazon S3) bucket to contain logs, instead use the <code>OutputS3BucketName</code> and <code>OutputS3KeyPrefix</code> options in the <code>TaskInvocationParameters</code> structure. For information about how Amazon Web Services Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> </note>',
    ),
  ),
  'Name?': type(MaintenanceWindowNameSchema).and(
    type('unknown').describe('The updated task name.'),
  ),
  'Description?': type(MaintenanceWindowDescriptionSchema).and(
    type('unknown').describe('The updated task description.'),
  ),
  'CutoffBehavior?': type(MaintenanceWindowTaskCutoffBehaviorSchema).and(
    type('unknown').describe(
      'The specification for whether tasks should continue to run after the cutoff time specified in the maintenance windows is reached. ',
    ),
  ),
  'AlarmConfiguration?': type(AlarmConfigurationSchema).and(
    type('unknown').describe(
      'The details for the CloudWatch alarm you applied to your maintenance window task.',
    ),
  ),
})

export type UpdateMaintenanceWindowTaskResult = typeof UpdateMaintenanceWindowTaskResultSchema.infer

export const UpdateMaintenanceWindowTaskRequestSchema = type({
  WindowId: type(MaintenanceWindowIdSchema).and(
    type('unknown').describe('The maintenance window ID that contains the task to modify.'),
  ),
  WindowTaskId: type(MaintenanceWindowTaskIdSchema).and(
    type('unknown').describe('The task ID to modify.'),
  ),
  'Targets?': type(TargetsSchema).and(
    type('unknown').describe(
      '<p>The targets (either managed nodes or tags) to modify. Managed nodes are specified using the format <code>Key=instanceids,Values=instanceID_1,instanceID_2</code>. Tags are specified using the format <code> Key=tag_name,Values=tag_value</code>. </p> <note> <p>One or more targets must be specified for maintenance window Run Command-type tasks. Depending on the task, targets are optional for other maintenance window task types (Automation, Lambda, and Step Functions). For more information about running tasks that don\'t specify targets, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/maintenance-windows-targetless-tasks.html">Registering maintenance window tasks without targets</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> </note>',
    ),
  ),
  'TaskArn?': type(MaintenanceWindowTaskArnSchema).and(
    type('unknown').describe('The task ARN to modify.'),
  ),
  'ServiceRoleArn?': type(ServiceRoleSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the IAM service role for Amazon Web Services Systems Manager to assume when running a maintenance window task. If you do not specify a service role ARN, Systems Manager uses your account\'s service-linked role. If no service-linked role for Systems Manager exists in your account, it is created when you run <code>RegisterTaskWithMaintenanceWindow</code>.</p> <p>For more information, see the following topics in the in the <i>Amazon Web Services Systems Manager User Guide</i>:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/using-service-linked-roles.html#slr-permissions">Using service-linked roles for Systems Manager</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-maintenance-permissions.html#maintenance-window-tasks-service-role">Should I use a service-linked role or a custom service role to run maintenance window tasks? </a> </p> </li> </ul>',
    ),
  ),
  'TaskParameters?': type(MaintenanceWindowTaskParametersSchema).and(
    type('unknown').describe(
      '<p>The parameters to modify.</p> <note> <p> <code>TaskParameters</code> has been deprecated. To specify parameters to pass to a task when it runs, instead use the <code>Parameters</code> option in the <code>TaskInvocationParameters</code> structure. For information about how Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> </note> <p>The map has the following format:</p> <p>Key: string, between 1 and 255 characters</p> <p>Value: an array of strings, each string is between 1 and 255 characters</p>',
    ),
  ),
  'TaskInvocationParameters?': type(MaintenanceWindowTaskInvocationParametersSchema).and(
    type('unknown').describe(
      "<p>The parameters that the task should use during execution. Populate only the fields that match the task type. All other fields should be empty.</p> <important> <p>When you update a maintenance window task that has options specified in <code>TaskInvocationParameters</code>, you must provide again all the <code>TaskInvocationParameters</code> values that you want to retain. The values you don't specify again are removed. For example, suppose that when you registered a Run Command task, you specified <code>TaskInvocationParameters</code> values for <code>Comment</code>, <code>NotificationConfig</code>, and <code>OutputS3BucketName</code>. If you update the maintenance window task and specify only a different <code>OutputS3BucketName</code> value, the values for <code>Comment</code> and <code>NotificationConfig</code> are removed.</p> </important>",
    ),
  ),
  'Priority?': type(MaintenanceWindowTaskPrioritySchema).and(
    type('unknown').describe(
      'The new task priority to specify. The lower the number, the higher the priority. Tasks that have the same priority are scheduled in parallel.',
    ),
  ),
  'MaxConcurrency?': type(MaxConcurrencySchema).and(
    type('unknown').describe(
      '<p>The new <code>MaxConcurrency</code> value you want to specify. <code>MaxConcurrency</code> is the number of targets that are allowed to run this task, in parallel.</p> <note> <p>Although this element is listed as "Required: No", a value can be omitted only when you are registering or updating a <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/maintenance-windows-targetless-tasks.html">targetless task</a> You must provide a value in all other cases.</p> <p>For maintenance window tasks without a target specified, you can\'t supply a value for this option. Instead, the system inserts a placeholder value of <code>1</code>. This value doesn\'t affect the running of your task.</p> </note>',
    ),
  ),
  'MaxErrors?': type(MaxErrorsSchema).and(
    type('unknown').describe(
      '<p>The new <code>MaxErrors</code> value to specify. <code>MaxErrors</code> is the maximum number of errors that are allowed before the task stops being scheduled.</p> <note> <p>Although this element is listed as "Required: No", a value can be omitted only when you are registering or updating a <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/maintenance-windows-targetless-tasks.html">targetless task</a> You must provide a value in all other cases.</p> <p>For maintenance window tasks without a target specified, you can\'t supply a value for this option. Instead, the system inserts a placeholder value of <code>1</code>. This value doesn\'t affect the running of your task.</p> </note>',
    ),
  ),
  'LoggingInfo?': type(LoggingInfoSchema).and(
    type('unknown').describe(
      '<p>The new logging location in Amazon S3 to specify.</p> <note> <p> <code>LoggingInfo</code> has been deprecated. To specify an Amazon Simple Storage Service (Amazon S3) bucket to contain logs, instead use the <code>OutputS3BucketName</code> and <code>OutputS3KeyPrefix</code> options in the <code>TaskInvocationParameters</code> structure. For information about how Amazon Web Services Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> </note>',
    ),
  ),
  'Name?': type(MaintenanceWindowNameSchema).and(
    type('unknown').describe('The new task name to specify.'),
  ),
  'Description?': type(MaintenanceWindowDescriptionSchema).and(
    type('unknown').describe('The new task description to specify.'),
  ),
  'Replace?': type(BooleanSchema).and(
    type('unknown').describe(
      "If True, then all fields that are required by the <a>RegisterTaskWithMaintenanceWindow</a> operation are also required for this API request. Optional fields that aren't specified are set to null.",
    ),
  ),
  'CutoffBehavior?': type(MaintenanceWindowTaskCutoffBehaviorSchema).and(
    type('unknown').describe(
      '<p>Indicates whether tasks should continue to run after the cutoff time specified in the maintenance windows is reached. </p> <ul> <li> <p> <code>CONTINUE_TASK</code>: When the cutoff time is reached, any tasks that are running continue. The default value.</p> </li> <li> <p> <code>CANCEL_TASK</code>:</p> <ul> <li> <p>For Automation, Lambda, Step Functions tasks: When the cutoff time is reached, any task invocations that are already running continue, but no new task invocations are started.</p> </li> <li> <p>For Run Command tasks: When the cutoff time is reached, the system sends a <a>CancelCommand</a> operation that attempts to cancel the command associated with the task. However, there is no guarantee that the command will be terminated and the underlying process stopped.</p> </li> </ul> <p>The status for tasks that are not completed is <code>TIMED_OUT</code>.</p> </li> </ul>',
    ),
  ),
  'AlarmConfiguration?': type(AlarmConfigurationSchema).and(
    type('unknown').describe(
      'The CloudWatch alarm you want to apply to your maintenance window task.',
    ),
  ),
})

export type UpdateMaintenanceWindowTaskRequest =
  typeof UpdateMaintenanceWindowTaskRequestSchema.infer

export const UpdateManagedInstanceRoleResultSchema = type({})

export type UpdateManagedInstanceRoleResult = typeof UpdateManagedInstanceRoleResultSchema.infer

export const UpdateManagedInstanceRoleRequestSchema = type({
  InstanceId: type(ManagedInstanceIdSchema).and(
    type('unknown').describe('The ID of the managed node where you want to update the role.'),
  ),
  IamRole: type(IamRoleSchema).and(
    type('unknown').describe(
      '<p>The name of the Identity and Access Management (IAM) role that you want to assign to the managed node. This IAM role must provide AssumeRole permissions for the Amazon Web Services Systems Manager service principal <code>ssm.amazonaws.com</code>. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-service-role.html">Create an IAM service role for a hybrid environment</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> <note> <p>You can\'t specify an IAM service-linked role for this parameter. You must create a unique role.</p> </note>',
    ),
  ),
})

export type UpdateManagedInstanceRoleRequest = typeof UpdateManagedInstanceRoleRequestSchema.infer

export const UpdateOpsItemResponseSchema = type({})

export type UpdateOpsItemResponse = typeof UpdateOpsItemResponseSchema.infer

export const OpsItemOpsDataKeysListSchema = type(StringSchema).array()

export type OpsItemOpsDataKeysList = typeof OpsItemOpsDataKeysListSchema.infer

export const UpdateOpsItemRequestSchema = type({
  'Description?': type(OpsItemDescriptionSchema).and(
    type('unknown').describe(
      'Update the information about the OpsItem. Provide enough information so that users reading this OpsItem for the first time understand the issue. ',
    ),
  ),
  'OperationalData?': type(OpsItemOperationalDataSchema).and(
    type('unknown').describe(
      '<p>Add new keys or edit existing key-value pairs of the OperationalData map in the OpsItem object.</p> <p>Operational data is custom data that provides useful reference details about the OpsItem. For example, you can specify log files, error strings, license keys, troubleshooting tips, or other relevant data. You enter operational data as key-value pairs. The key has a maximum length of 128 characters. The value has a maximum size of 20 KB.</p> <important> <p>Operational data keys <i>can\'t</i> begin with the following: <code>amazon</code>, <code>aws</code>, <code>amzn</code>, <code>ssm</code>, <code>/amazon</code>, <code>/aws</code>, <code>/amzn</code>, <code>/ssm</code>.</p> </important> <p>You can choose to make the data searchable by other users in the account or you can restrict search access. Searchable data means that all users with access to the OpsItem Overview page (as provided by the <a>DescribeOpsItems</a> API operation) can view and search on the specified data. Operational data that isn\'t searchable is only viewable by users who have access to the OpsItem (as provided by the <a>GetOpsItem</a> API operation).</p> <p>Use the <code>/aws/resources</code> key in OperationalData to specify a related resource in the request. Use the <code>/aws/automations</code> key in OperationalData to associate an Automation runbook with the OpsItem. To view Amazon Web Services CLI example commands that use these keys, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/OpsCenter-manually-create-OpsItems.html">Creating OpsItems manually</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
    ),
  ),
  'OperationalDataToDelete?': type(OpsItemOpsDataKeysListSchema).and(
    type('unknown').describe('Keys that you want to remove from the OperationalData map.'),
  ),
  'Notifications?': type(OpsItemNotificationsSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an SNS topic where notifications are sent when this OpsItem is edited or changed.',
    ),
  ),
  'Priority?': type(OpsItemPrioritySchema).and(
    type('unknown').describe(
      'The importance of this OpsItem in relation to other OpsItems in the system.',
    ),
  ),
  'RelatedOpsItems?': type(RelatedOpsItemsSchema).and(
    type('unknown').describe(
      'One or more OpsItems that share something in common with the current OpsItems. For example, related OpsItems can include OpsItems with similar error messages, impacted resources, or statuses for the impacted resource.',
    ),
  ),
  'Status?': type(OpsItemStatusSchema).and(
    type('unknown').describe(
      'The OpsItem status. Status can be <code>Open</code>, <code>In Progress</code>, or <code>Resolved</code>. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/OpsCenter-working-with-OpsItems-editing-details.html">Editing OpsItem details</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
    ),
  ),
  OpsItemId: type(OpsItemIdSchema).and(type('unknown').describe('The ID of the OpsItem.')),
  'Title?': type(OpsItemTitleSchema).and(
    type('unknown').describe(
      'A short heading that describes the nature of the OpsItem and the impacted resource.',
    ),
  ),
  'Category?': type(OpsItemCategorySchema).and(
    type('unknown').describe('Specify a new category for an OpsItem.'),
  ),
  'Severity?': type(OpsItemSeveritySchema).and(
    type('unknown').describe('Specify a new severity for an OpsItem.'),
  ),
  'ActualStartTime?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The time a runbook workflow started. Currently reported only for the OpsItem type <code>/aws/changerequest</code>.',
    ),
  ),
  'ActualEndTime?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The time a runbook workflow ended. Currently reported only for the OpsItem type <code>/aws/changerequest</code>.',
    ),
  ),
  'PlannedStartTime?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The time specified in a change request for a runbook workflow to start. Currently supported only for the OpsItem type <code>/aws/changerequest</code>.',
    ),
  ),
  'PlannedEndTime?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The time specified in a change request for a runbook workflow to end. Currently supported only for the OpsItem type <code>/aws/changerequest</code>.',
    ),
  ),
  'OpsItemArn?': type(OpsItemArnSchema).and(
    type('unknown').describe('The OpsItem Amazon Resource Name (ARN).'),
  ),
})

export type UpdateOpsItemRequest = typeof UpdateOpsItemRequestSchema.infer

export const UpdateOpsMetadataResultSchema = type({
  'OpsMetadataArn?': type(OpsMetadataArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the OpsMetadata Object that was updated.',
    ),
  ),
})

export type UpdateOpsMetadataResult = typeof UpdateOpsMetadataResultSchema.infer

export const MetadataKeySchema = type('string')
  .and(/^(?!\s*$).+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type MetadataKey = typeof MetadataKeySchema.infer

export const MetadataKeysToDeleteListSchema = type(type(MetadataKeySchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type MetadataKeysToDeleteList = typeof MetadataKeysToDeleteListSchema.infer

export const UpdateOpsMetadataRequestSchema = type({
  OpsMetadataArn: type(OpsMetadataArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the OpsMetadata Object to update.'),
  ),
  'MetadataToUpdate?': type(MetadataMapSchema).and(
    type('unknown').describe('Metadata to add to an OpsMetadata object.'),
  ),
  'KeysToDelete?': type(MetadataKeysToDeleteListSchema).and(
    type('unknown').describe('The metadata keys to delete from the OpsMetadata object. '),
  ),
})

export type UpdateOpsMetadataRequest = typeof UpdateOpsMetadataRequestSchema.infer

export const OpsMetadataKeyLimitExceededExceptionSchema = type('unknown')

export type OpsMetadataKeyLimitExceededException =
  typeof OpsMetadataKeyLimitExceededExceptionSchema.infer

export const UpdatePatchBaselineResultSchema = type({
  'BaselineId?': type(BaselineIdSchema).and(
    type('unknown').describe('The ID of the deleted patch baseline.'),
  ),
  'Name?': type(BaselineNameSchema).and(
    type('unknown').describe('The name of the patch baseline.'),
  ),
  'OperatingSystem?': type(OperatingSystemSchema).and(
    type('unknown').describe('The operating system rule used by the updated patch baseline.'),
  ),
  'GlobalFilters?': type(PatchFilterGroupSchema).and(
    type('unknown').describe('A set of global filters used to exclude patches from the baseline.'),
  ),
  'ApprovalRules?': type(PatchRuleGroupSchema).and(
    type('unknown').describe('A set of rules used to include patches in the baseline.'),
  ),
  'ApprovedPatches?': type(PatchIdListSchema).and(
    type('unknown').describe('A list of explicitly approved patches for the baseline.'),
  ),
  'ApprovedPatchesComplianceLevel?': type(PatchComplianceLevelSchema).and(
    type('unknown').describe(
      'The compliance severity level assigned to the patch baseline after the update completed.',
    ),
  ),
  'ApprovedPatchesEnableNonSecurity?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether the list of approved patches includes non-security updates that should be applied to the managed nodes. The default value is <code>false</code>. Applies to Linux managed nodes only.',
    ),
  ),
  'RejectedPatches?': type(PatchIdListSchema).and(
    type('unknown').describe('A list of explicitly rejected patches for the baseline.'),
  ),
  'RejectedPatchesAction?': type(PatchActionSchema).and(
    type('unknown').describe(
      'The action specified to take on patches included in the <code>RejectedPatches</code> list. A patch can be allowed only if it is a dependency of another package, or blocked entirely along with packages that include it as a dependency.',
    ),
  ),
  'CreatedDate?': type(DateTimeSchema).and(
    type('unknown').describe('The date when the patch baseline was created.'),
  ),
  'ModifiedDate?': type(DateTimeSchema).and(
    type('unknown').describe('The date when the patch baseline was last modified.'),
  ),
  'Description?': type(BaselineDescriptionSchema).and(
    type('unknown').describe('A description of the patch baseline.'),
  ),
  'Sources?': type(PatchSourceListSchema).and(
    type('unknown').describe(
      'Information about the patches to use to update the managed nodes, including target operating systems and source repositories. Applies to Linux managed nodes only.',
    ),
  ),
})

export type UpdatePatchBaselineResult = typeof UpdatePatchBaselineResultSchema.infer

export const UpdatePatchBaselineRequestSchema = type({
  BaselineId: type(BaselineIdSchema).and(
    type('unknown').describe('The ID of the patch baseline to update.'),
  ),
  'Name?': type(BaselineNameSchema).and(
    type('unknown').describe('The name of the patch baseline.'),
  ),
  'GlobalFilters?': type(PatchFilterGroupSchema).and(
    type('unknown').describe('A set of global filters used to include patches in the baseline.'),
  ),
  'ApprovalRules?': type(PatchRuleGroupSchema).and(
    type('unknown').describe('A set of rules used to include patches in the baseline.'),
  ),
  'ApprovedPatches?': type(PatchIdListSchema).and(
    type('unknown').describe(
      '<p>A list of explicitly approved patches for the baseline.</p> <p>For information about accepted formats for lists of approved patches and rejected patches, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager-approved-rejected-package-name-formats.html">About package name formats for approved and rejected patch lists</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
    ),
  ),
  'ApprovedPatchesComplianceLevel?': type(PatchComplianceLevelSchema).and(
    type('unknown').describe(
      'Assigns a new compliance severity level to an existing patch baseline.',
    ),
  ),
  'ApprovedPatchesEnableNonSecurity?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether the list of approved patches includes non-security updates that should be applied to the managed nodes. The default value is <code>false</code>. Applies to Linux managed nodes only.',
    ),
  ),
  'RejectedPatches?': type(PatchIdListSchema).and(
    type('unknown').describe(
      '<p>A list of explicitly rejected patches for the baseline.</p> <p>For information about accepted formats for lists of approved patches and rejected patches, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager-approved-rejected-package-name-formats.html">About package name formats for approved and rejected patch lists</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
    ),
  ),
  'RejectedPatchesAction?': type(PatchActionSchema).and(
    type('unknown').describe(
      "<p>The action for Patch Manager to take on patches included in the <code>RejectedPackages</code> list.</p> <ul> <li> <p> <b> <code>ALLOW_AS_DEPENDENCY</code> </b>: A package in the <code>Rejected</code> patches list is installed only if it is a dependency of another package. It is considered compliant with the patch baseline, and its status is reported as <code>InstalledOther</code>. This is the default action if no option is specified.</p> </li> <li> <p> <b> <code>BLOCK</code> </b>: Packages in the <code>RejectedPatches</code> list, and packages that include them as dependencies, aren't installed under any circumstances. If a package was installed before it was added to the <code>Rejected</code> patches list, it is considered non-compliant with the patch baseline, and its status is reported as <code>InstalledRejected</code>.</p> </li> </ul>",
    ),
  ),
  'Description?': type(BaselineDescriptionSchema).and(
    type('unknown').describe('A description of the patch baseline.'),
  ),
  'Sources?': type(PatchSourceListSchema).and(
    type('unknown').describe(
      'Information about the patches to use to update the managed nodes, including target operating systems and source repositories. Applies to Linux managed nodes only.',
    ),
  ),
  'Replace?': type(BooleanSchema).and(
    type('unknown').describe(
      "If True, then all fields that are required by the <a>CreatePatchBaseline</a> operation are also required for this API request. Optional fields that aren't specified are set to null.",
    ),
  ),
})

export type UpdatePatchBaselineRequest = typeof UpdatePatchBaselineRequestSchema.infer

export const UpdateResourceDataSyncResultSchema = type({})

export type UpdateResourceDataSyncResult = typeof UpdateResourceDataSyncResultSchema.infer

export const UpdateResourceDataSyncRequestSchema = type({
  SyncName: type(ResourceDataSyncNameSchema).and(
    type('unknown').describe('The name of the resource data sync you want to update.'),
  ),
  SyncType: type(ResourceDataSyncTypeSchema).and(
    type('unknown').describe(
      'The type of resource data sync. The supported <code>SyncType</code> is SyncFromSource.',
    ),
  ),
  SyncSource: type(ResourceDataSyncSourceSchema).and(
    type('unknown').describe('Specify information about the data sources to synchronize.'),
  ),
})

export type UpdateResourceDataSyncRequest = typeof UpdateResourceDataSyncRequestSchema.infer

export const ResourceDataSyncConflictExceptionSchema = type('unknown')

export type ResourceDataSyncConflictException = typeof ResourceDataSyncConflictExceptionSchema.infer

export const UpdateServiceSettingResultSchema = type({}).describe(
  'The result body of the UpdateServiceSetting API operation.',
)

export type UpdateServiceSettingResult = typeof UpdateServiceSettingResultSchema.infer

export const UpdateServiceSettingRequestSchema = type({
  SettingId: type(ServiceSettingIdSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the service setting to update. For example, <code>arn:aws:ssm:us-east-1:111122223333:servicesetting/ssm/parameter-store/high-throughput-enabled</code>. The setting ID can be one of the following.</p> <ul> <li> <p> <code>/ssm/managed-instance/default-ec2-instance-management-role</code> </p> </li> <li> <p> <code>/ssm/automation/customer-script-log-destination</code> </p> </li> <li> <p> <code>/ssm/automation/customer-script-log-group-name</code> </p> </li> <li> <p> <code>/ssm/documents/console/public-sharing-permission</code> </p> </li> <li> <p> <code>/ssm/managed-instance/activation-tier</code> </p> </li> <li> <p> <code>/ssm/opsinsights/opscenter</code> </p> </li> <li> <p> <code>/ssm/parameter-store/default-parameter-tier</code> </p> </li> <li> <p> <code>/ssm/parameter-store/high-throughput-enabled</code> </p> </li> </ul> <note> <p>Permissions to update the <code>/ssm/managed-instance/default-ec2-instance-management-role</code> setting should only be provided to administrators. Implement least privilege access when allowing individuals to configure or modify the Default Host Management Configuration.</p> </note>',
    ),
  ),
  SettingValue: type(ServiceSettingValueSchema).and(
    type('unknown').describe(
      '<p>The new value to specify for the service setting. The following list specifies the available values for each setting.</p> <ul> <li> <p> <code>/ssm/managed-instance/default-ec2-instance-management-role: The name of an IAM role</code> </p> </li> <li> <p> <code>/ssm/automation/customer-script-log-destination</code>: <code>CloudWatch</code> </p> </li> <li> <p> <code>/ssm/automation/customer-script-log-group-name</code>: The name of an Amazon CloudWatch Logs log group</p> </li> <li> <p> <code>/ssm/documents/console/public-sharing-permission</code>: <code>Enable</code> or <code>Disable</code> </p> </li> <li> <p> <code>/ssm/managed-instance/activation-tier</code>: <code>standard</code> or <code>advanced</code> </p> </li> <li> <p> <code>/ssm/opsinsights/opscenter</code>: <code>Enabled</code> or <code>Disabled</code> </p> </li> <li> <p> <code>/ssm/parameter-store/default-parameter-tier</code>: <code>Standard</code>, <code>Advanced</code>, <code>Intelligent-Tiering</code> </p> </li> <li> <p> <code>/ssm/parameter-store/high-throughput-enabled</code>: <code>true</code> or <code>false</code> </p> </li> </ul>',
    ),
  ),
}).describe('The request body of the UpdateServiceSetting API operation.')

export type UpdateServiceSettingRequest = typeof UpdateServiceSettingRequestSchema.infer

export const AttributeNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type AttributeName = typeof AttributeNameSchema.infer

export const InventoryResultItemKeySchema = type('string')

export type InventoryResultItemKey = typeof InventoryResultItemKeySchema.infer

export const MaintenanceWindowTaskParameterNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type MaintenanceWindowTaskParameterName =
  typeof MaintenanceWindowTaskParameterNameSchema.infer

export const OpsAggregatorValueKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type OpsAggregatorValueKey = typeof OpsAggregatorValueKeySchema.infer

export const OpsEntityItemKeySchema = type('string')

export type OpsEntityItemKey = typeof OpsEntityItemKeySchema.infer

export const OpsItemDataKeySchema = type('string')
  .and(/^(?!\s*$).+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type OpsItemDataKey = typeof OpsItemDataKeySchema.infer

export const ParameterNameSchema = type('string')

export type ParameterName = typeof ParameterNameSchema.infer

export const SessionManagerParameterNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type SessionManagerParameterName = typeof SessionManagerParameterNameSchema.infer

export const TargetMapKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type TargetMapKey = typeof TargetMapKeySchema.infer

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

export const postXAmzTargetAmazonSSMAddTagsToResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.AddTagsToResource'",
    })['~standard'],
  },
  json: { '~standard': AddTagsToResourceRequestSchema['~standard'] },
  response: { '~standard': AddTagsToResourceResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMAssociateOpsItemRelatedItemHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.AssociateOpsItemRelatedItem'",
    })['~standard'],
  },
  json: { '~standard': AssociateOpsItemRelatedItemRequestSchema['~standard'] },
  response: { '~standard': AssociateOpsItemRelatedItemResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMCancelCommandHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.CancelCommand'",
    })['~standard'],
  },
  json: { '~standard': CancelCommandRequestSchema['~standard'] },
  response: { '~standard': CancelCommandResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMCancelMaintenanceWindowExecutionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.CancelMaintenanceWindowExecution'",
    })['~standard'],
  },
  json: { '~standard': CancelMaintenanceWindowExecutionRequestSchema['~standard'] },
  response: { '~standard': CancelMaintenanceWindowExecutionResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMCreateActivationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.CreateActivation'",
    })['~standard'],
  },
  json: { '~standard': CreateActivationRequestSchema['~standard'] },
  response: { '~standard': CreateActivationResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMCreateAssociationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.CreateAssociation'",
    })['~standard'],
  },
  json: { '~standard': CreateAssociationRequestSchema['~standard'] },
  response: { '~standard': CreateAssociationResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMCreateAssociationBatchHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.CreateAssociationBatch'",
    })['~standard'],
  },
  json: { '~standard': CreateAssociationBatchRequestSchema['~standard'] },
  response: { '~standard': CreateAssociationBatchResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMCreateDocumentHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.CreateDocument'",
    })['~standard'],
  },
  json: { '~standard': CreateDocumentRequestSchema['~standard'] },
  response: { '~standard': CreateDocumentResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMCreateMaintenanceWindowHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.CreateMaintenanceWindow'",
    })['~standard'],
  },
  json: { '~standard': CreateMaintenanceWindowRequestSchema['~standard'] },
  response: { '~standard': CreateMaintenanceWindowResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMCreateOpsItemHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.CreateOpsItem'",
    })['~standard'],
  },
  json: { '~standard': CreateOpsItemRequestSchema['~standard'] },
  response: { '~standard': CreateOpsItemResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMCreateOpsMetadataHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.CreateOpsMetadata'",
    })['~standard'],
  },
  json: { '~standard': CreateOpsMetadataRequestSchema['~standard'] },
  response: { '~standard': CreateOpsMetadataResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMCreatePatchBaselineHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.CreatePatchBaseline'",
    })['~standard'],
  },
  json: { '~standard': CreatePatchBaselineRequestSchema['~standard'] },
  response: { '~standard': CreatePatchBaselineResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMCreateResourceDataSyncHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.CreateResourceDataSync'",
    })['~standard'],
  },
  json: { '~standard': CreateResourceDataSyncRequestSchema['~standard'] },
  response: { '~standard': CreateResourceDataSyncResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMDeleteActivationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DeleteActivation'",
    })['~standard'],
  },
  json: { '~standard': DeleteActivationRequestSchema['~standard'] },
  response: { '~standard': DeleteActivationResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMDeleteAssociationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DeleteAssociation'",
    })['~standard'],
  },
  json: { '~standard': DeleteAssociationRequestSchema['~standard'] },
  response: { '~standard': DeleteAssociationResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMDeleteDocumentHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DeleteDocument'",
    })['~standard'],
  },
  json: { '~standard': DeleteDocumentRequestSchema['~standard'] },
  response: { '~standard': DeleteDocumentResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMDeleteInventoryHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DeleteInventory'",
    })['~standard'],
  },
  json: { '~standard': DeleteInventoryRequestSchema['~standard'] },
  response: { '~standard': DeleteInventoryResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMDeleteMaintenanceWindowHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DeleteMaintenanceWindow'",
    })['~standard'],
  },
  json: { '~standard': DeleteMaintenanceWindowRequestSchema['~standard'] },
  response: { '~standard': DeleteMaintenanceWindowResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMDeleteOpsMetadataHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DeleteOpsMetadata'",
    })['~standard'],
  },
  json: { '~standard': DeleteOpsMetadataRequestSchema['~standard'] },
  response: { '~standard': DeleteOpsMetadataResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMDeleteParameterHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DeleteParameter'",
    })['~standard'],
  },
  json: { '~standard': DeleteParameterRequestSchema['~standard'] },
  response: { '~standard': DeleteParameterResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMDeleteParametersHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DeleteParameters'",
    })['~standard'],
  },
  json: { '~standard': DeleteParametersRequestSchema['~standard'] },
  response: { '~standard': DeleteParametersResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMDeletePatchBaselineHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DeletePatchBaseline'",
    })['~standard'],
  },
  json: { '~standard': DeletePatchBaselineRequestSchema['~standard'] },
  response: { '~standard': DeletePatchBaselineResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMDeleteResourceDataSyncHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DeleteResourceDataSync'",
    })['~standard'],
  },
  json: { '~standard': DeleteResourceDataSyncRequestSchema['~standard'] },
  response: { '~standard': DeleteResourceDataSyncResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMDeleteResourcePolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DeleteResourcePolicy'",
    })['~standard'],
  },
  json: { '~standard': DeleteResourcePolicyRequestSchema['~standard'] },
  response: { '~standard': DeleteResourcePolicyResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMDeregisterManagedInstanceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DeregisterManagedInstance'",
    })['~standard'],
  },
  json: { '~standard': DeregisterManagedInstanceRequestSchema['~standard'] },
  response: { '~standard': DeregisterManagedInstanceResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMDeregisterPatchBaselineForPatchGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DeregisterPatchBaselineForPatchGroup'",
    })['~standard'],
  },
  json: { '~standard': DeregisterPatchBaselineForPatchGroupRequestSchema['~standard'] },
  response: { '~standard': DeregisterPatchBaselineForPatchGroupResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMDeregisterTargetFromMaintenanceWindowHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DeregisterTargetFromMaintenanceWindow'",
    })['~standard'],
  },
  json: { '~standard': DeregisterTargetFromMaintenanceWindowRequestSchema['~standard'] },
  response: { '~standard': DeregisterTargetFromMaintenanceWindowResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMDeregisterTaskFromMaintenanceWindowHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DeregisterTaskFromMaintenanceWindow'",
    })['~standard'],
  },
  json: { '~standard': DeregisterTaskFromMaintenanceWindowRequestSchema['~standard'] },
  response: { '~standard': DeregisterTaskFromMaintenanceWindowResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMDescribeActivationsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DescribeActivations'",
    })['~standard'],
  },
  json: { '~standard': DescribeActivationsRequestSchema['~standard'] },
  response: { '~standard': DescribeActivationsResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMDescribeAssociationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DescribeAssociation'",
    })['~standard'],
  },
  json: { '~standard': DescribeAssociationRequestSchema['~standard'] },
  response: { '~standard': DescribeAssociationResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMDescribeAssociationExecutionTargetsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DescribeAssociationExecutionTargets'",
    })['~standard'],
  },
  json: { '~standard': DescribeAssociationExecutionTargetsRequestSchema['~standard'] },
  response: { '~standard': DescribeAssociationExecutionTargetsResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMDescribeAssociationExecutionsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DescribeAssociationExecutions'",
    })['~standard'],
  },
  json: { '~standard': DescribeAssociationExecutionsRequestSchema['~standard'] },
  response: { '~standard': DescribeAssociationExecutionsResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMDescribeAutomationExecutionsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DescribeAutomationExecutions'",
    })['~standard'],
  },
  json: { '~standard': DescribeAutomationExecutionsRequestSchema['~standard'] },
  response: { '~standard': DescribeAutomationExecutionsResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMDescribeAutomationStepExecutionsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DescribeAutomationStepExecutions'",
    })['~standard'],
  },
  json: { '~standard': DescribeAutomationStepExecutionsRequestSchema['~standard'] },
  response: { '~standard': DescribeAutomationStepExecutionsResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMDescribeAvailablePatchesHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DescribeAvailablePatches'",
    })['~standard'],
  },
  json: { '~standard': DescribeAvailablePatchesRequestSchema['~standard'] },
  response: { '~standard': DescribeAvailablePatchesResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMDescribeDocumentHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DescribeDocument'",
    })['~standard'],
  },
  json: { '~standard': DescribeDocumentRequestSchema['~standard'] },
  response: { '~standard': DescribeDocumentResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMDescribeDocumentPermissionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DescribeDocumentPermission'",
    })['~standard'],
  },
  json: { '~standard': DescribeDocumentPermissionRequestSchema['~standard'] },
  response: { '~standard': DescribeDocumentPermissionResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMDescribeEffectiveInstanceAssociationsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DescribeEffectiveInstanceAssociations'",
    })['~standard'],
  },
  json: { '~standard': DescribeEffectiveInstanceAssociationsRequestSchema['~standard'] },
  response: { '~standard': DescribeEffectiveInstanceAssociationsResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMDescribeEffectivePatchesForPatchBaselineHandler = defineHandler(
  {
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AmazonSSM.DescribeEffectivePatchesForPatchBaseline'",
      })['~standard'],
    },
    json: { '~standard': DescribeEffectivePatchesForPatchBaselineRequestSchema['~standard'] },
    response: { '~standard': DescribeEffectivePatchesForPatchBaselineResultSchema['~standard'] },
  },
)

export const postXAmzTargetAmazonSSMDescribeInstanceAssociationsStatusHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DescribeInstanceAssociationsStatus'",
    })['~standard'],
  },
  json: { '~standard': DescribeInstanceAssociationsStatusRequestSchema['~standard'] },
  response: { '~standard': DescribeInstanceAssociationsStatusResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMDescribeInstanceInformationHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DescribeInstanceInformation'",
    })['~standard'],
  },
  json: { '~standard': DescribeInstanceInformationRequestSchema['~standard'] },
  response: { '~standard': DescribeInstanceInformationResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMDescribeInstancePatchStatesHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DescribeInstancePatchStates'",
    })['~standard'],
  },
  json: { '~standard': DescribeInstancePatchStatesRequestSchema['~standard'] },
  response: { '~standard': DescribeInstancePatchStatesResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMDescribeInstancePatchStatesForPatchGroupHandler = defineHandler(
  {
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AmazonSSM.DescribeInstancePatchStatesForPatchGroup'",
      })['~standard'],
    },
    json: { '~standard': DescribeInstancePatchStatesForPatchGroupRequestSchema['~standard'] },
    response: { '~standard': DescribeInstancePatchStatesForPatchGroupResultSchema['~standard'] },
  },
)

export const postXAmzTargetAmazonSSMDescribeInstancePatchesHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DescribeInstancePatches'",
    })['~standard'],
  },
  json: { '~standard': DescribeInstancePatchesRequestSchema['~standard'] },
  response: { '~standard': DescribeInstancePatchesResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMDescribeInventoryDeletionsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DescribeInventoryDeletions'",
    })['~standard'],
  },
  json: { '~standard': DescribeInventoryDeletionsRequestSchema['~standard'] },
  response: { '~standard': DescribeInventoryDeletionsResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionTaskInvocationsHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AmazonSSM.DescribeMaintenanceWindowExecutionTaskInvocations'",
      })['~standard'],
    },
    json: {
      '~standard': DescribeMaintenanceWindowExecutionTaskInvocationsRequestSchema['~standard'],
    },
    response: {
      '~standard': DescribeMaintenanceWindowExecutionTaskInvocationsResultSchema['~standard'],
    },
  })

export const postXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionTasksHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DescribeMaintenanceWindowExecutionTasks'",
    })['~standard'],
  },
  json: { '~standard': DescribeMaintenanceWindowExecutionTasksRequestSchema['~standard'] },
  response: { '~standard': DescribeMaintenanceWindowExecutionTasksResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DescribeMaintenanceWindowExecutions'",
    })['~standard'],
  },
  json: { '~standard': DescribeMaintenanceWindowExecutionsRequestSchema['~standard'] },
  response: { '~standard': DescribeMaintenanceWindowExecutionsResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMDescribeMaintenanceWindowScheduleHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DescribeMaintenanceWindowSchedule'",
    })['~standard'],
  },
  json: { '~standard': DescribeMaintenanceWindowScheduleRequestSchema['~standard'] },
  response: { '~standard': DescribeMaintenanceWindowScheduleResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMDescribeMaintenanceWindowTargetsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DescribeMaintenanceWindowTargets'",
    })['~standard'],
  },
  json: { '~standard': DescribeMaintenanceWindowTargetsRequestSchema['~standard'] },
  response: { '~standard': DescribeMaintenanceWindowTargetsResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMDescribeMaintenanceWindowTasksHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DescribeMaintenanceWindowTasks'",
    })['~standard'],
  },
  json: { '~standard': DescribeMaintenanceWindowTasksRequestSchema['~standard'] },
  response: { '~standard': DescribeMaintenanceWindowTasksResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMDescribeMaintenanceWindowsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DescribeMaintenanceWindows'",
    })['~standard'],
  },
  json: { '~standard': DescribeMaintenanceWindowsRequestSchema['~standard'] },
  response: { '~standard': DescribeMaintenanceWindowsResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMDescribeMaintenanceWindowsForTargetHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DescribeMaintenanceWindowsForTarget'",
    })['~standard'],
  },
  json: { '~standard': DescribeMaintenanceWindowsForTargetRequestSchema['~standard'] },
  response: { '~standard': DescribeMaintenanceWindowsForTargetResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMDescribeOpsItemsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DescribeOpsItems'",
    })['~standard'],
  },
  json: { '~standard': DescribeOpsItemsRequestSchema['~standard'] },
  response: { '~standard': DescribeOpsItemsResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMDescribeParametersHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DescribeParameters'",
    })['~standard'],
  },
  json: { '~standard': DescribeParametersRequestSchema['~standard'] },
  response: { '~standard': DescribeParametersResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMDescribePatchBaselinesHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DescribePatchBaselines'",
    })['~standard'],
  },
  json: { '~standard': DescribePatchBaselinesRequestSchema['~standard'] },
  response: { '~standard': DescribePatchBaselinesResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMDescribePatchGroupStateHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DescribePatchGroupState'",
    })['~standard'],
  },
  json: { '~standard': DescribePatchGroupStateRequestSchema['~standard'] },
  response: { '~standard': DescribePatchGroupStateResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMDescribePatchGroupsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DescribePatchGroups'",
    })['~standard'],
  },
  json: { '~standard': DescribePatchGroupsRequestSchema['~standard'] },
  response: { '~standard': DescribePatchGroupsResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMDescribePatchPropertiesHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DescribePatchProperties'",
    })['~standard'],
  },
  json: { '~standard': DescribePatchPropertiesRequestSchema['~standard'] },
  response: { '~standard': DescribePatchPropertiesResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMDescribeSessionsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DescribeSessions'",
    })['~standard'],
  },
  json: { '~standard': DescribeSessionsRequestSchema['~standard'] },
  response: { '~standard': DescribeSessionsResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMDisassociateOpsItemRelatedItemHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DisassociateOpsItemRelatedItem'",
    })['~standard'],
  },
  json: { '~standard': DisassociateOpsItemRelatedItemRequestSchema['~standard'] },
  response: { '~standard': DisassociateOpsItemRelatedItemResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMGetAutomationExecutionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.GetAutomationExecution'",
    })['~standard'],
  },
  json: { '~standard': GetAutomationExecutionRequestSchema['~standard'] },
  response: { '~standard': GetAutomationExecutionResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMGetCalendarStateHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.GetCalendarState'",
    })['~standard'],
  },
  json: { '~standard': GetCalendarStateRequestSchema['~standard'] },
  response: { '~standard': GetCalendarStateResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMGetCommandInvocationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.GetCommandInvocation'",
    })['~standard'],
  },
  json: { '~standard': GetCommandInvocationRequestSchema['~standard'] },
  response: { '~standard': GetCommandInvocationResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMGetConnectionStatusHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.GetConnectionStatus'",
    })['~standard'],
  },
  json: { '~standard': GetConnectionStatusRequestSchema['~standard'] },
  response: { '~standard': GetConnectionStatusResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMGetDefaultPatchBaselineHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.GetDefaultPatchBaseline'",
    })['~standard'],
  },
  json: { '~standard': GetDefaultPatchBaselineRequestSchema['~standard'] },
  response: { '~standard': GetDefaultPatchBaselineResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMGetDeployablePatchSnapshotForInstanceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.GetDeployablePatchSnapshotForInstance'",
    })['~standard'],
  },
  json: { '~standard': GetDeployablePatchSnapshotForInstanceRequestSchema['~standard'] },
  response: { '~standard': GetDeployablePatchSnapshotForInstanceResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMGetDocumentHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.GetDocument'",
    })['~standard'],
  },
  json: { '~standard': GetDocumentRequestSchema['~standard'] },
  response: { '~standard': GetDocumentResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMGetInventoryHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.GetInventory'",
    })['~standard'],
  },
  json: { '~standard': GetInventoryRequestSchema['~standard'] },
  response: { '~standard': GetInventoryResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMGetInventorySchemaHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.GetInventorySchema'",
    })['~standard'],
  },
  json: { '~standard': GetInventorySchemaRequestSchema['~standard'] },
  response: { '~standard': GetInventorySchemaResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMGetMaintenanceWindowHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.GetMaintenanceWindow'",
    })['~standard'],
  },
  json: { '~standard': GetMaintenanceWindowRequestSchema['~standard'] },
  response: { '~standard': GetMaintenanceWindowResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMGetMaintenanceWindowExecutionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.GetMaintenanceWindowExecution'",
    })['~standard'],
  },
  json: { '~standard': GetMaintenanceWindowExecutionRequestSchema['~standard'] },
  response: { '~standard': GetMaintenanceWindowExecutionResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMGetMaintenanceWindowExecutionTaskHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.GetMaintenanceWindowExecutionTask'",
    })['~standard'],
  },
  json: { '~standard': GetMaintenanceWindowExecutionTaskRequestSchema['~standard'] },
  response: { '~standard': GetMaintenanceWindowExecutionTaskResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMGetMaintenanceWindowExecutionTaskInvocationHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AmazonSSM.GetMaintenanceWindowExecutionTaskInvocation'",
      })['~standard'],
    },
    json: { '~standard': GetMaintenanceWindowExecutionTaskInvocationRequestSchema['~standard'] },
    response: { '~standard': GetMaintenanceWindowExecutionTaskInvocationResultSchema['~standard'] },
  })

export const postXAmzTargetAmazonSSMGetMaintenanceWindowTaskHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.GetMaintenanceWindowTask'",
    })['~standard'],
  },
  json: { '~standard': GetMaintenanceWindowTaskRequestSchema['~standard'] },
  response: { '~standard': GetMaintenanceWindowTaskResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMGetOpsItemHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.GetOpsItem'",
    })['~standard'],
  },
  json: { '~standard': GetOpsItemRequestSchema['~standard'] },
  response: { '~standard': GetOpsItemResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMGetOpsMetadataHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.GetOpsMetadata'",
    })['~standard'],
  },
  json: { '~standard': GetOpsMetadataRequestSchema['~standard'] },
  response: { '~standard': GetOpsMetadataResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMGetOpsSummaryHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.GetOpsSummary'",
    })['~standard'],
  },
  json: { '~standard': GetOpsSummaryRequestSchema['~standard'] },
  response: { '~standard': GetOpsSummaryResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMGetParameterHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.GetParameter'",
    })['~standard'],
  },
  json: { '~standard': GetParameterRequestSchema['~standard'] },
  response: { '~standard': GetParameterResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMGetParameterHistoryHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.GetParameterHistory'",
    })['~standard'],
  },
  json: { '~standard': GetParameterHistoryRequestSchema['~standard'] },
  response: { '~standard': GetParameterHistoryResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMGetParametersHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.GetParameters'",
    })['~standard'],
  },
  json: { '~standard': GetParametersRequestSchema['~standard'] },
  response: { '~standard': GetParametersResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMGetParametersByPathHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.GetParametersByPath'",
    })['~standard'],
  },
  json: { '~standard': GetParametersByPathRequestSchema['~standard'] },
  response: { '~standard': GetParametersByPathResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMGetPatchBaselineHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.GetPatchBaseline'",
    })['~standard'],
  },
  json: { '~standard': GetPatchBaselineRequestSchema['~standard'] },
  response: { '~standard': GetPatchBaselineResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMGetPatchBaselineForPatchGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.GetPatchBaselineForPatchGroup'",
    })['~standard'],
  },
  json: { '~standard': GetPatchBaselineForPatchGroupRequestSchema['~standard'] },
  response: { '~standard': GetPatchBaselineForPatchGroupResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMGetResourcePoliciesHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.GetResourcePolicies'",
    })['~standard'],
  },
  json: { '~standard': GetResourcePoliciesRequestSchema['~standard'] },
  response: { '~standard': GetResourcePoliciesResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMGetServiceSettingHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.GetServiceSetting'",
    })['~standard'],
  },
  json: { '~standard': GetServiceSettingRequestSchema['~standard'] },
  response: { '~standard': GetServiceSettingResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMLabelParameterVersionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.LabelParameterVersion'",
    })['~standard'],
  },
  json: { '~standard': LabelParameterVersionRequestSchema['~standard'] },
  response: { '~standard': LabelParameterVersionResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMListAssociationVersionsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.ListAssociationVersions'",
    })['~standard'],
  },
  json: { '~standard': ListAssociationVersionsRequestSchema['~standard'] },
  response: { '~standard': ListAssociationVersionsResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMListAssociationsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.ListAssociations'",
    })['~standard'],
  },
  json: { '~standard': ListAssociationsRequestSchema['~standard'] },
  response: { '~standard': ListAssociationsResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMListCommandInvocationsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.ListCommandInvocations'",
    })['~standard'],
  },
  json: { '~standard': ListCommandInvocationsRequestSchema['~standard'] },
  response: { '~standard': ListCommandInvocationsResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMListCommandsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.ListCommands'",
    })['~standard'],
  },
  json: { '~standard': ListCommandsRequestSchema['~standard'] },
  response: { '~standard': ListCommandsResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMListComplianceItemsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.ListComplianceItems'",
    })['~standard'],
  },
  json: { '~standard': ListComplianceItemsRequestSchema['~standard'] },
  response: { '~standard': ListComplianceItemsResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMListComplianceSummariesHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.ListComplianceSummaries'",
    })['~standard'],
  },
  json: { '~standard': ListComplianceSummariesRequestSchema['~standard'] },
  response: { '~standard': ListComplianceSummariesResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMListDocumentMetadataHistoryHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.ListDocumentMetadataHistory'",
    })['~standard'],
  },
  json: { '~standard': ListDocumentMetadataHistoryRequestSchema['~standard'] },
  response: { '~standard': ListDocumentMetadataHistoryResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMListDocumentVersionsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.ListDocumentVersions'",
    })['~standard'],
  },
  json: { '~standard': ListDocumentVersionsRequestSchema['~standard'] },
  response: { '~standard': ListDocumentVersionsResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMListDocumentsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.ListDocuments'",
    })['~standard'],
  },
  json: { '~standard': ListDocumentsRequestSchema['~standard'] },
  response: { '~standard': ListDocumentsResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMListInventoryEntriesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.ListInventoryEntries'",
    })['~standard'],
  },
  json: { '~standard': ListInventoryEntriesRequestSchema['~standard'] },
  response: { '~standard': ListInventoryEntriesResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMListOpsItemEventsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.ListOpsItemEvents'",
    })['~standard'],
  },
  json: { '~standard': ListOpsItemEventsRequestSchema['~standard'] },
  response: { '~standard': ListOpsItemEventsResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMListOpsItemRelatedItemsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.ListOpsItemRelatedItems'",
    })['~standard'],
  },
  json: { '~standard': ListOpsItemRelatedItemsRequestSchema['~standard'] },
  response: { '~standard': ListOpsItemRelatedItemsResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMListOpsMetadataHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.ListOpsMetadata'",
    })['~standard'],
  },
  json: { '~standard': ListOpsMetadataRequestSchema['~standard'] },
  response: { '~standard': ListOpsMetadataResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMListResourceComplianceSummariesHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.ListResourceComplianceSummaries'",
    })['~standard'],
  },
  json: { '~standard': ListResourceComplianceSummariesRequestSchema['~standard'] },
  response: { '~standard': ListResourceComplianceSummariesResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMListResourceDataSyncHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.ListResourceDataSync'",
    })['~standard'],
  },
  json: { '~standard': ListResourceDataSyncRequestSchema['~standard'] },
  response: { '~standard': ListResourceDataSyncResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMListTagsForResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.ListTagsForResource'",
    })['~standard'],
  },
  json: { '~standard': ListTagsForResourceRequestSchema['~standard'] },
  response: { '~standard': ListTagsForResourceResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMModifyDocumentPermissionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.ModifyDocumentPermission'",
    })['~standard'],
  },
  json: { '~standard': ModifyDocumentPermissionRequestSchema['~standard'] },
  response: { '~standard': ModifyDocumentPermissionResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMPutComplianceItemsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.PutComplianceItems'",
    })['~standard'],
  },
  json: { '~standard': PutComplianceItemsRequestSchema['~standard'] },
  response: { '~standard': PutComplianceItemsResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMPutInventoryHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.PutInventory'",
    })['~standard'],
  },
  json: { '~standard': PutInventoryRequestSchema['~standard'] },
  response: { '~standard': PutInventoryResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMPutParameterHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.PutParameter'",
    })['~standard'],
  },
  json: { '~standard': PutParameterRequestSchema['~standard'] },
  response: { '~standard': PutParameterResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMPutResourcePolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.PutResourcePolicy'",
    })['~standard'],
  },
  json: { '~standard': PutResourcePolicyRequestSchema['~standard'] },
  response: { '~standard': PutResourcePolicyResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMRegisterDefaultPatchBaselineHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.RegisterDefaultPatchBaseline'",
    })['~standard'],
  },
  json: { '~standard': RegisterDefaultPatchBaselineRequestSchema['~standard'] },
  response: { '~standard': RegisterDefaultPatchBaselineResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMRegisterPatchBaselineForPatchGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.RegisterPatchBaselineForPatchGroup'",
    })['~standard'],
  },
  json: { '~standard': RegisterPatchBaselineForPatchGroupRequestSchema['~standard'] },
  response: { '~standard': RegisterPatchBaselineForPatchGroupResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMRegisterTargetWithMaintenanceWindowHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.RegisterTargetWithMaintenanceWindow'",
    })['~standard'],
  },
  json: { '~standard': RegisterTargetWithMaintenanceWindowRequestSchema['~standard'] },
  response: { '~standard': RegisterTargetWithMaintenanceWindowResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMRegisterTaskWithMaintenanceWindowHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.RegisterTaskWithMaintenanceWindow'",
    })['~standard'],
  },
  json: { '~standard': RegisterTaskWithMaintenanceWindowRequestSchema['~standard'] },
  response: { '~standard': RegisterTaskWithMaintenanceWindowResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMRemoveTagsFromResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.RemoveTagsFromResource'",
    })['~standard'],
  },
  json: { '~standard': RemoveTagsFromResourceRequestSchema['~standard'] },
  response: { '~standard': RemoveTagsFromResourceResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMResetServiceSettingHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.ResetServiceSetting'",
    })['~standard'],
  },
  json: { '~standard': ResetServiceSettingRequestSchema['~standard'] },
  response: { '~standard': ResetServiceSettingResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMResumeSessionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.ResumeSession'",
    })['~standard'],
  },
  json: { '~standard': ResumeSessionRequestSchema['~standard'] },
  response: { '~standard': ResumeSessionResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMSendAutomationSignalHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.SendAutomationSignal'",
    })['~standard'],
  },
  json: { '~standard': SendAutomationSignalRequestSchema['~standard'] },
  response: { '~standard': SendAutomationSignalResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMSendCommandHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.SendCommand'",
    })['~standard'],
  },
  json: { '~standard': SendCommandRequestSchema['~standard'] },
  response: { '~standard': SendCommandResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMStartAssociationsOnceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.StartAssociationsOnce'",
    })['~standard'],
  },
  json: { '~standard': StartAssociationsOnceRequestSchema['~standard'] },
  response: { '~standard': StartAssociationsOnceResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMStartAutomationExecutionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.StartAutomationExecution'",
    })['~standard'],
  },
  json: { '~standard': StartAutomationExecutionRequestSchema['~standard'] },
  response: { '~standard': StartAutomationExecutionResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMStartChangeRequestExecutionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.StartChangeRequestExecution'",
    })['~standard'],
  },
  json: { '~standard': StartChangeRequestExecutionRequestSchema['~standard'] },
  response: { '~standard': StartChangeRequestExecutionResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMStartSessionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.StartSession'",
    })['~standard'],
  },
  json: { '~standard': StartSessionRequestSchema['~standard'] },
  response: { '~standard': StartSessionResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMStopAutomationExecutionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.StopAutomationExecution'",
    })['~standard'],
  },
  json: { '~standard': StopAutomationExecutionRequestSchema['~standard'] },
  response: { '~standard': StopAutomationExecutionResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMTerminateSessionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.TerminateSession'",
    })['~standard'],
  },
  json: { '~standard': TerminateSessionRequestSchema['~standard'] },
  response: { '~standard': TerminateSessionResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMUnlabelParameterVersionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.UnlabelParameterVersion'",
    })['~standard'],
  },
  json: { '~standard': UnlabelParameterVersionRequestSchema['~standard'] },
  response: { '~standard': UnlabelParameterVersionResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMUpdateAssociationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.UpdateAssociation'",
    })['~standard'],
  },
  json: { '~standard': UpdateAssociationRequestSchema['~standard'] },
  response: { '~standard': UpdateAssociationResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMUpdateAssociationStatusHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.UpdateAssociationStatus'",
    })['~standard'],
  },
  json: { '~standard': UpdateAssociationStatusRequestSchema['~standard'] },
  response: { '~standard': UpdateAssociationStatusResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMUpdateDocumentHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.UpdateDocument'",
    })['~standard'],
  },
  json: { '~standard': UpdateDocumentRequestSchema['~standard'] },
  response: { '~standard': UpdateDocumentResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMUpdateDocumentDefaultVersionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.UpdateDocumentDefaultVersion'",
    })['~standard'],
  },
  json: { '~standard': UpdateDocumentDefaultVersionRequestSchema['~standard'] },
  response: { '~standard': UpdateDocumentDefaultVersionResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMUpdateDocumentMetadataHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.UpdateDocumentMetadata'",
    })['~standard'],
  },
  json: { '~standard': UpdateDocumentMetadataRequestSchema['~standard'] },
  response: { '~standard': UpdateDocumentMetadataResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMUpdateMaintenanceWindowHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.UpdateMaintenanceWindow'",
    })['~standard'],
  },
  json: { '~standard': UpdateMaintenanceWindowRequestSchema['~standard'] },
  response: { '~standard': UpdateMaintenanceWindowResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMUpdateMaintenanceWindowTargetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.UpdateMaintenanceWindowTarget'",
    })['~standard'],
  },
  json: { '~standard': UpdateMaintenanceWindowTargetRequestSchema['~standard'] },
  response: { '~standard': UpdateMaintenanceWindowTargetResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMUpdateMaintenanceWindowTaskHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.UpdateMaintenanceWindowTask'",
    })['~standard'],
  },
  json: { '~standard': UpdateMaintenanceWindowTaskRequestSchema['~standard'] },
  response: { '~standard': UpdateMaintenanceWindowTaskResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMUpdateManagedInstanceRoleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.UpdateManagedInstanceRole'",
    })['~standard'],
  },
  json: { '~standard': UpdateManagedInstanceRoleRequestSchema['~standard'] },
  response: { '~standard': UpdateManagedInstanceRoleResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMUpdateOpsItemHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.UpdateOpsItem'",
    })['~standard'],
  },
  json: { '~standard': UpdateOpsItemRequestSchema['~standard'] },
  response: { '~standard': UpdateOpsItemResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMUpdateOpsMetadataHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.UpdateOpsMetadata'",
    })['~standard'],
  },
  json: { '~standard': UpdateOpsMetadataRequestSchema['~standard'] },
  response: { '~standard': UpdateOpsMetadataResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMUpdatePatchBaselineHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.UpdatePatchBaseline'",
    })['~standard'],
  },
  json: { '~standard': UpdatePatchBaselineRequestSchema['~standard'] },
  response: { '~standard': UpdatePatchBaselineResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMUpdateResourceDataSyncHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.UpdateResourceDataSync'",
    })['~standard'],
  },
  json: { '~standard': UpdateResourceDataSyncRequestSchema['~standard'] },
  response: { '~standard': UpdateResourceDataSyncResultSchema['~standard'] },
})

export const postXAmzTargetAmazonSSMUpdateServiceSettingHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.UpdateServiceSetting'",
    })['~standard'],
  },
  json: { '~standard': UpdateServiceSettingRequestSchema['~standard'] },
  response: { '~standard': UpdateServiceSettingResultSchema['~standard'] },
})
