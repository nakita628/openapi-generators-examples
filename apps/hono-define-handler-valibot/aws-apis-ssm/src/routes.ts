import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AddTagsToResourceResultSchema = v.partial(v.object({}))

export type AddTagsToResourceResult = v.InferOutput<typeof AddTagsToResourceResultSchema>

export const ResourceTypeForTaggingSchema = v.picklist([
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

export type ResourceTypeForTagging = v.InferOutput<typeof ResourceTypeForTaggingSchema>

export const ResourceIdSchema = v.string()

export type ResourceId = v.InferOutput<typeof ResourceIdSchema>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(0),
  v.maxCodePoints(256),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.object({
    Key: v.intersect([TagKeySchema, v.pipe(v.any(), v.description('The name of the tag.'))]),
    Value: v.intersect([TagValueSchema, v.pipe(v.any(), v.description('The value of the tag.'))]),
  }),
  v.description(
    'Metadata that you assign to your Amazon Web Services resources. Tags enable you to categorize your resources in different ways, for example, by purpose, owner, or environment. In Amazon Web Services Systems Manager, you can apply tags to Systems Manager documents (SSM documents), managed nodes, maintenance windows, parameters, patch baselines, OpsItems, and OpsMetadata.',
  ),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.pipe(v.array(TagSchema), v.maxLength(1000))

export type TagList = v.InferOutput<typeof TagListSchema>

export const AddTagsToResourceRequestSchema = v.object({
  ResourceType: v.intersect([
    ResourceTypeForTaggingSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Specifies the type of resource you are tagging.</p> <note> <p>The <code>ManagedInstance</code> type for this API operation is for on-premises managed nodes. You must specify the name of the managed node in the following format: <code>mi-<i>ID_number</i> </code>. For example, <code>mi-1a2b3c4d5e6f</code>.</p> </note>',
      ),
    ),
  ]),
  ResourceId: v.intersect([
    ResourceIdSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The resource ID you want to tag.</p> <p>Use the ID of the resource. Here are some examples:</p> <p> <code>MaintenanceWindow</code>: <code>mw-012345abcde</code> </p> <p> <code>PatchBaseline</code>: <code>pb-012345abcde</code> </p> <p> <code>Automation</code>: <code>example-c160-4567-8519-012345abcde</code> </p> <p> <code>OpsMetadata</code> object: <code>ResourceID</code> for tagging is created from the Amazon Resource Name (ARN) for the object. Specifically, <code>ResourceID</code> is created from the strings that come after the word <code>opsmetadata</code> in the ARN. For example, an OpsMetadata object with an ARN of <code>arn:aws:ssm:us-east-2:1234567890:opsmetadata/aws/ssm/MyGroup/appmanager</code> has a <code>ResourceID</code> of either <code>aws/ssm/MyGroup/appmanager</code> or <code>/aws/ssm/MyGroup/appmanager</code>.</p> <p>For the <code>Document</code> and <code>Parameter</code> values, use the name of the resource. If you're tagging a shared document, you must use the full ARN of the document.</p> <p> <code>ManagedInstance</code>: <code>mi-012345abcde</code> </p> <note> <p>The <code>ManagedInstance</code> type for this API operation is only for on-premises managed nodes. You must specify the name of the managed node in the following format: <code>mi-<i>ID_number</i> </code>. For example, <code>mi-1a2b3c4d5e6f</code>.</p> </note>",
      ),
    ),
  ]),
  Tags: v.intersect([
    TagListSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>One or more tags. The value parameter is required.</p> <important> <p>Don't enter personally identifiable information in this field.</p> </important>",
      ),
    ),
  ]),
})

export type AddTagsToResourceRequest = v.InferOutput<typeof AddTagsToResourceRequestSchema>

export const InvalidResourceTypeSchema = v.any()

export type InvalidResourceType = v.InferOutput<typeof InvalidResourceTypeSchema>

export const InvalidResourceIdSchema = v.any()

export type InvalidResourceId = v.InferOutput<typeof InvalidResourceIdSchema>

export const InternalServerErrorSchema = v.any()

export type InternalServerError = v.InferOutput<typeof InternalServerErrorSchema>

export const TooManyTagsErrorSchema = v.any()

export type TooManyTagsError = v.InferOutput<typeof TooManyTagsErrorSchema>

export const TooManyUpdatesSchema = v.any()

export type TooManyUpdates = v.InferOutput<typeof TooManyUpdatesSchema>

export const OpsItemRelatedItemAssociationIdSchema = v.string()

export type OpsItemRelatedItemAssociationId = v.InferOutput<
  typeof OpsItemRelatedItemAssociationIdSchema
>

export const AssociateOpsItemRelatedItemResponseSchema = v.partial(
  v.object({
    AssociationId: v.intersect([
      OpsItemRelatedItemAssociationIdSchema,
      v.pipe(v.any(), v.description('The association ID.')),
    ]),
  }),
)

export type AssociateOpsItemRelatedItemResponse = v.InferOutput<
  typeof AssociateOpsItemRelatedItemResponseSchema
>

export const OpsItemIdSchema = v.pipe(v.string(), v.regex(/^(oi)-[0-9a-f]{12}$/))

export type OpsItemId = v.InferOutput<typeof OpsItemIdSchema>

export const OpsItemRelatedItemAssociationTypeSchema = v.string()

export type OpsItemRelatedItemAssociationType = v.InferOutput<
  typeof OpsItemRelatedItemAssociationTypeSchema
>

export const OpsItemRelatedItemAssociationResourceTypeSchema = v.string()

export type OpsItemRelatedItemAssociationResourceType = v.InferOutput<
  typeof OpsItemRelatedItemAssociationResourceTypeSchema
>

export const OpsItemRelatedItemAssociationResourceUriSchema = v.string()

export type OpsItemRelatedItemAssociationResourceUri = v.InferOutput<
  typeof OpsItemRelatedItemAssociationResourceUriSchema
>

export const AssociateOpsItemRelatedItemRequestSchema = v.object({
  OpsItemId: v.intersect([
    OpsItemIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the OpsItem to which you want to associate a resource as a related item.',
      ),
    ),
  ]),
  AssociationType: v.intersect([
    OpsItemRelatedItemAssociationTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The type of association that you want to create between an OpsItem and a resource. OpsCenter supports <code>IsParentOf</code> and <code>RelatesTo</code> association types.',
      ),
    ),
  ]),
  ResourceType: v.intersect([
    OpsItemRelatedItemAssociationResourceTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The type of resource that you want to associate with an OpsItem. OpsCenter supports the following types:</p> <p> <code>AWS::SSMIncidents::IncidentRecord</code>: an Incident Manager incident. </p> <p> <code>AWS::SSM::Document</code>: a Systems Manager (SSM) document.</p>',
      ),
    ),
  ]),
  ResourceUri: v.intersect([
    OpsItemRelatedItemAssociationResourceUriSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the Amazon Web Services resource that you want to associate with the OpsItem.',
      ),
    ),
  ]),
})

export type AssociateOpsItemRelatedItemRequest = v.InferOutput<
  typeof AssociateOpsItemRelatedItemRequestSchema
>

export const OpsItemNotFoundExceptionSchema = v.any()

export type OpsItemNotFoundException = v.InferOutput<typeof OpsItemNotFoundExceptionSchema>

export const OpsItemLimitExceededExceptionSchema = v.any()

export type OpsItemLimitExceededException = v.InferOutput<
  typeof OpsItemLimitExceededExceptionSchema
>

export const OpsItemInvalidParameterExceptionSchema = v.any()

export type OpsItemInvalidParameterException = v.InferOutput<
  typeof OpsItemInvalidParameterExceptionSchema
>

export const OpsItemRelatedItemAlreadyExistsExceptionSchema = v.any()

export type OpsItemRelatedItemAlreadyExistsException = v.InferOutput<
  typeof OpsItemRelatedItemAlreadyExistsExceptionSchema
>

export const CancelCommandResultSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Whether or not the command was successfully canceled. There is no guarantee that a request can be canceled.',
  ),
)

export type CancelCommandResult = v.InferOutput<typeof CancelCommandResultSchema>

export const CommandIdSchema = v.pipe(v.string(), v.codePoints(36))

export type CommandId = v.InferOutput<typeof CommandIdSchema>

export const InstanceIdSchema = v.pipe(v.string(), v.regex(/(^i-(\w{8}|\w{17})$)|(^mi-\w{17}$)/))

export type InstanceId = v.InferOutput<typeof InstanceIdSchema>

export const InstanceIdListSchema = v.pipe(
  v.array(InstanceIdSchema),
  v.minLength(0),
  v.maxLength(50),
)

export type InstanceIdList = v.InferOutput<typeof InstanceIdListSchema>

export const CancelCommandRequestSchema = v.pipe(
  v.object({
    CommandId: v.intersect([
      CommandIdSchema,
      v.pipe(v.any(), v.description('The ID of the command you want to cancel.')),
    ]),
    InstanceIds: v.optional(
      v.intersect([
        InstanceIdListSchema,
        v.pipe(
          v.any(),
          v.description(
            '(Optional) A list of managed node IDs on which you want to cancel the command. If not provided, the command is canceled on every node on which it was requested.',
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type CancelCommandRequest = v.InferOutput<typeof CancelCommandRequestSchema>

export const InvalidCommandIdSchema = v.any()

export type InvalidCommandId = v.InferOutput<typeof InvalidCommandIdSchema>

export const InvalidInstanceIdSchema = v.any()

export type InvalidInstanceId = v.InferOutput<typeof InvalidInstanceIdSchema>

export const DuplicateInstanceIdSchema = v.any()

export type DuplicateInstanceId = v.InferOutput<typeof DuplicateInstanceIdSchema>

export const MaintenanceWindowExecutionIdSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9a-fA-F]{8}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{12}$/),
  v.codePoints(36),
)

export type MaintenanceWindowExecutionId = v.InferOutput<typeof MaintenanceWindowExecutionIdSchema>

export const CancelMaintenanceWindowExecutionResultSchema = v.partial(
  v.object({
    WindowExecutionId: v.intersect([
      MaintenanceWindowExecutionIdSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the maintenance window execution that has been stopped.'),
      ),
    ]),
  }),
)

export type CancelMaintenanceWindowExecutionResult = v.InferOutput<
  typeof CancelMaintenanceWindowExecutionResultSchema
>

export const CancelMaintenanceWindowExecutionRequestSchema = v.object({
  WindowExecutionId: v.intersect([
    MaintenanceWindowExecutionIdSchema,
    v.pipe(v.any(), v.description('The ID of the maintenance window execution to stop.')),
  ]),
})

export type CancelMaintenanceWindowExecutionRequest = v.InferOutput<
  typeof CancelMaintenanceWindowExecutionRequestSchema
>

export const DoesNotExistExceptionSchema = v.any()

export type DoesNotExistException = v.InferOutput<typeof DoesNotExistExceptionSchema>

export const ActivationIdSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
)

export type ActivationId = v.InferOutput<typeof ActivationIdSchema>

export const ActivationCodeSchema = v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(250))

export type ActivationCode = v.InferOutput<typeof ActivationCodeSchema>

export const CreateActivationResultSchema = v.partial(
  v.object({
    ActivationId: v.intersect([
      ActivationIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID number generated by the system when it processed the activation. The activation ID functions like a user name.',
        ),
      ),
    ]),
    ActivationCode: v.intersect([
      ActivationCodeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The code the system generates when it processes the activation. The activation code functions like a password to validate the activation ID. ',
        ),
      ),
    ]),
  }),
)

export type CreateActivationResult = v.InferOutput<typeof CreateActivationResultSchema>

export const ActivationDescriptionSchema = v.pipe(
  v.string(),
  v.minCodePoints(0),
  v.maxCodePoints(256),
)

export type ActivationDescription = v.InferOutput<typeof ActivationDescriptionSchema>

export const DefaultInstanceNameSchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(0),
  v.maxCodePoints(256),
)

export type DefaultInstanceName = v.InferOutput<typeof DefaultInstanceNameSchema>

export const IamRoleSchema = v.pipe(v.string(), v.maxCodePoints(64))

export type IamRole = v.InferOutput<typeof IamRoleSchema>

export const RegistrationLimitSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(1000),
)

export type RegistrationLimit = v.InferOutput<typeof RegistrationLimitSchema>

export const ExpirationDateSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type ExpirationDate = v.InferOutput<typeof ExpirationDateSchema>

export const RegistrationMetadataKeySchema = v.pipe(
  v.string(),
  v.regex(/^(?!\s*$).+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type RegistrationMetadataKey = v.InferOutput<typeof RegistrationMetadataKeySchema>

export const RegistrationMetadataValueSchema = v.pipe(
  v.string(),
  v.regex(/^(?!\s*$).+/),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type RegistrationMetadataValue = v.InferOutput<typeof RegistrationMetadataValueSchema>

export const RegistrationMetadataItemSchema = v.pipe(
  v.object({
    Key: v.intersect([
      RegistrationMetadataKeySchema,
      v.pipe(v.any(), v.description('Reserved for internal use.')),
    ]),
    Value: v.intersect([
      RegistrationMetadataValueSchema,
      v.pipe(v.any(), v.description('Reserved for internal use.')),
    ]),
  }),
  v.description('Reserved for internal use.'),
)

export type RegistrationMetadataItem = v.InferOutput<typeof RegistrationMetadataItemSchema>

export const RegistrationMetadataListSchema = v.array(RegistrationMetadataItemSchema)

export type RegistrationMetadataList = v.InferOutput<typeof RegistrationMetadataListSchema>

export const CreateActivationRequestSchema = v.object({
  Description: v.optional(
    v.intersect([
      ActivationDescriptionSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A user-defined description of the resource that you want to register with Systems Manager. </p> <important> <p>Don't enter personally identifiable information in this field.</p> </important>",
        ),
      ),
    ]),
  ),
  DefaultInstanceName: v.optional(
    v.intersect([
      DefaultInstanceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The name of the registered, managed node as it will appear in the Amazon Web Services Systems Manager console or when you use the Amazon Web Services command line tools to list Systems Manager resources.</p> <important> <p>Don't enter personally identifiable information in this field.</p> </important>",
        ),
      ),
    ]),
  ),
  IamRole: v.intersect([
    IamRoleSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the Identity and Access Management (IAM) role that you want to assign to the managed node. This IAM role must provide AssumeRole permissions for the Amazon Web Services Systems Manager service principal <code>ssm.amazonaws.com</code>. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-service-role.html">Create an IAM service role for a hybrid environment</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> <note> <p>You can\'t specify an IAM service-linked role for this parameter. You must create a unique role.</p> </note>',
      ),
    ),
  ]),
  RegistrationLimit: v.optional(
    v.intersect([
      RegistrationLimitSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specify the maximum number of managed nodes you want to register. The default value is <code>1</code>.',
        ),
      ),
    ]),
  ),
  ExpirationDate: v.optional(
    v.intersect([
      ExpirationDateSchema,
      v.pipe(
        v.any(),
        v.description(
          'The date by which this activation request should expire, in timestamp format, such as "2021-07-07T00:00:00". You can specify a date up to 30 days in advance. If you don\'t provide an expiration date, the activation code expires in 24 hours.',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Optional metadata that you assign to a resource. Tags enable you to categorize a resource in different ways, such as by purpose, owner, or environment. For example, you might want to tag an activation to identify which servers or virtual machines (VMs) in your on-premises environment you intend to activate. In this case, you could specify the following key-value pairs:</p> <ul> <li> <p> <code>Key=OS,Value=Windows</code> </p> </li> <li> <p> <code>Key=Environment,Value=Production</code> </p> </li> </ul> <important> <p>When you install SSM Agent on your on-premises servers and VMs, you specify an activation ID and code. When you specify the activation ID and code, tags assigned to the activation are automatically applied to the on-premises servers or VMs.</p> </important> <p>You can\'t add tags to or delete tags from an existing activation. You can tag your on-premises servers, edge devices, and VMs after they connect to Systems Manager for the first time and are assigned a managed node ID. This means they are listed in the Amazon Web Services Systems Manager console with an ID that is prefixed with "mi-". For information about how to add tags to your managed nodes, see <a>AddTagsToResource</a>. For information about how to remove tags from your managed nodes, see <a>RemoveTagsFromResource</a>.</p>',
        ),
      ),
    ]),
  ),
  RegistrationMetadata: v.optional(
    v.intersect([
      RegistrationMetadataListSchema,
      v.pipe(v.any(), v.description('Reserved for internal use.')),
    ]),
  ),
})

export type CreateActivationRequest = v.InferOutput<typeof CreateActivationRequestSchema>

export const InvalidParametersSchema = v.any()

export type InvalidParameters = v.InferOutput<typeof InvalidParametersSchema>

export const DocumentARNSchema = v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_\-.:\/]{3,128}$/))

export type DocumentARN = v.InferOutput<typeof DocumentARNSchema>

export const AssociationVersionSchema = v.pipe(v.string(), v.regex(/([$]LATEST)|([1-9][0-9]*)/))

export type AssociationVersion = v.InferOutput<typeof AssociationVersionSchema>

export const DateTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type DateTime = v.InferOutput<typeof DateTimeSchema>

export const AssociationStatusNameSchema = v.picklist(['Pending', 'Success', 'Failed'])

export type AssociationStatusName = v.InferOutput<typeof AssociationStatusNameSchema>

export const StatusMessageSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type StatusMessage = v.InferOutput<typeof StatusMessageSchema>

export const StatusAdditionalInfoSchema = v.pipe(v.string(), v.maxCodePoints(1024))

export type StatusAdditionalInfo = v.InferOutput<typeof StatusAdditionalInfoSchema>

export const AssociationStatusSchema = v.pipe(
  v.object({
    Date: v.intersect([
      DateTimeSchema,
      v.pipe(v.any(), v.description('The date when the status changed.')),
    ]),
    Name: v.intersect([AssociationStatusNameSchema, v.pipe(v.any(), v.description('The status.'))]),
    Message: v.intersect([
      StatusMessageSchema,
      v.pipe(v.any(), v.description('The reason for the status.')),
    ]),
    AdditionalInfo: v.optional(
      v.intersect([
        StatusAdditionalInfoSchema,
        v.pipe(v.any(), v.description('A user-defined string.')),
      ]),
    ),
  }),
  v.description('Describes an association status.'),
)

export type AssociationStatus = v.InferOutput<typeof AssociationStatusSchema>

export const StatusNameSchema = v.string()

export type StatusName = v.InferOutput<typeof StatusNameSchema>

export const InstanceCountSchema = v.pipe(v.number(), v.integer())

export type InstanceCount = v.InferOutput<typeof InstanceCountSchema>

export const AssociationStatusAggregatedCountSchema = v.record(v.string(), InstanceCountSchema)

export type AssociationStatusAggregatedCount = v.InferOutput<
  typeof AssociationStatusAggregatedCountSchema
>

export const AssociationOverviewSchema = v.pipe(
  v.partial(
    v.object({
      Status: v.intersect([
        StatusNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the association. Status can be: Pending, Success, or Failed.',
          ),
        ),
      ]),
      DetailedStatus: v.intersect([
        StatusNameSchema,
        v.pipe(v.any(), v.description('A detailed status of the association.')),
      ]),
      AssociationStatusAggregatedCount: v.intersect([
        AssociationStatusAggregatedCountSchema,
        v.pipe(
          v.any(),
          v.description(
            'Returns the number of targets for the association status. For example, if you created an association with two managed nodes, and one of them was successful, this would return the count of managed nodes by status.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about the association.'),
)

export type AssociationOverview = v.InferOutput<typeof AssociationOverviewSchema>

export const DocumentVersionSchema = v.pipe(
  v.string(),
  v.regex(/([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)/),
)

export type DocumentVersion = v.InferOutput<typeof DocumentVersionSchema>

export const AutomationTargetParameterNameSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(50),
)

export type AutomationTargetParameterName = v.InferOutput<
  typeof AutomationTargetParameterNameSchema
>

export const ParameterValueSchema = v.string()

export type ParameterValue = v.InferOutput<typeof ParameterValueSchema>

export const ParameterValueListSchema = v.array(ParameterValueSchema)

export type ParameterValueList = v.InferOutput<typeof ParameterValueListSchema>

export const ParametersSchema = v.record(v.string(), ParameterValueListSchema)

export type Parameters = v.InferOutput<typeof ParametersSchema>

export const AssociationIdSchema = v.pipe(
  v.string(),
  v.regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/),
)

export type AssociationId = v.InferOutput<typeof AssociationIdSchema>

export const TargetKeySchema = v.pipe(
  v.string(),
  v.regex(
    /^[\p{L}\p{Z}\p{N}_.:\/=\-@]*$|resource-groups:ResourceTypeFilters|resource-groups:Name/u,
  ),
  v.minCodePoints(1),
  v.maxCodePoints(163),
)

export type TargetKey = v.InferOutput<typeof TargetKeySchema>

export const TargetValueSchema = v.string()

export type TargetValue = v.InferOutput<typeof TargetValueSchema>

export const TargetValuesSchema = v.pipe(
  v.array(TargetValueSchema),
  v.minLength(0),
  v.maxLength(50),
)

export type TargetValues = v.InferOutput<typeof TargetValuesSchema>

export const TargetSchema = v.pipe(
  v.partial(
    v.object({
      Key: v.intersect([
        TargetKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'User-defined criteria for sending commands that target managed nodes that meet the criteria.',
          ),
        ),
      ]),
      Values: v.intersect([
        TargetValuesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>User-defined criteria that maps to <code>Key</code>. For example, if you specified <code>tag:ServerRole</code>, you could specify <code>value:WebServer</code> to run a command on instances that include EC2 tags of <code>ServerRole,WebServer</code>. </p> <p>Depending on the type of target, the maximum number of values for a key might be lower than the global maximum of 50.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>An array of search criteria that targets managed nodes using a key-value pair that you specify.</p> <note> <p> One or more targets must be specified for maintenance window Run Command-type tasks. Depending on the task, targets are optional for other maintenance window task types (Automation, Lambda, and Step Functions). For more information about running tasks that don\'t specify targets, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/maintenance-windows-targetless-tasks.html">Registering maintenance window tasks without targets</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> </note> <p>Supported formats include the following.</p> <ul> <li> <p> <code>Key=InstanceIds,Values=&lt;instance-id-1&gt;,&lt;instance-id-2&gt;,&lt;instance-id-3&gt;</code> </p> </li> <li> <p> <code>Key=tag:&lt;my-tag-key&gt;,Values=&lt;my-tag-value-1&gt;,&lt;my-tag-value-2&gt;</code> </p> </li> <li> <p> <code>Key=tag-key,Values=&lt;my-tag-key-1&gt;,&lt;my-tag-key-2&gt;</code> </p> </li> <li> <p> <b>Run Command and Maintenance window targets only</b>: <code>Key=resource-groups:Name,Values=&lt;resource-group-name&gt;</code> </p> </li> <li> <p> <b>Maintenance window targets only</b>: <code>Key=resource-groups:ResourceTypeFilters,Values=&lt;resource-type-1&gt;,&lt;resource-type-2&gt;</code> </p> </li> <li> <p> <b>Automation targets only</b>: <code>Key=ResourceGroup;Values=&lt;resource-group-name&gt;</code> </p> </li> </ul> <p>For example:</p> <ul> <li> <p> <code>Key=InstanceIds,Values=i-02573cafcfEXAMPLE,i-0471e04240EXAMPLE,i-07782c72faEXAMPLE</code> </p> </li> <li> <p> <code>Key=tag:CostCenter,Values=CostCenter1,CostCenter2,CostCenter3</code> </p> </li> <li> <p> <code>Key=tag-key,Values=Name,Instance-Type,CostCenter</code> </p> </li> <li> <p> <b>Run Command and Maintenance window targets only</b>: <code>Key=resource-groups:Name,Values=ProductionResourceGroup</code> </p> <p>This example demonstrates how to target all resources in the resource group <b>ProductionResourceGroup</b> in your maintenance window.</p> </li> <li> <p> <b>Maintenance window targets only</b>: <code>Key=resource-groups:ResourceTypeFilters,Values=AWS::EC2::INSTANCE,AWS::EC2::VPC</code> </p> <p>This example demonstrates how to target only Amazon Elastic Compute Cloud (Amazon EC2) instances and VPCs in your maintenance window.</p> </li> <li> <p> <b>Automation targets only</b>: <code>Key=ResourceGroup,Values=MyResourceGroup</code> </p> </li> <li> <p> <b>State Manager association targets only</b>: <code>Key=InstanceIds,Values=*</code> </p> <p>This example demonstrates how to target all managed instances in the Amazon Web Services Region where the association was created.</p> </li> </ul> <p>For more information about how to send commands that target managed nodes using <code>Key,Value</code> parameters, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/send-commands-multiple.html#send-commands-targeting">Targeting multiple instances</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
  ),
)

export type Target = v.InferOutput<typeof TargetSchema>

export const TargetsSchema = v.pipe(v.array(TargetSchema), v.minLength(0), v.maxLength(5))

export type Targets = v.InferOutput<typeof TargetsSchema>

export const ScheduleExpressionSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type ScheduleExpression = v.InferOutput<typeof ScheduleExpressionSchema>

export const S3RegionSchema = v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(20))

export type S3Region = v.InferOutput<typeof S3RegionSchema>

export const S3BucketNameSchema = v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(63))

export type S3BucketName = v.InferOutput<typeof S3BucketNameSchema>

export const S3KeyPrefixSchema = v.pipe(v.string(), v.maxCodePoints(500))

export type S3KeyPrefix = v.InferOutput<typeof S3KeyPrefixSchema>

export const S3OutputLocationSchema = v.pipe(
  v.partial(
    v.object({
      OutputS3Region: v.intersect([
        S3RegionSchema,
        v.pipe(v.any(), v.description('The Amazon Web Services Region of the S3 bucket.')),
      ]),
      OutputS3BucketName: v.intersect([
        S3BucketNameSchema,
        v.pipe(v.any(), v.description('The name of the S3 bucket.')),
      ]),
      OutputS3KeyPrefix: v.intersect([
        S3KeyPrefixSchema,
        v.pipe(v.any(), v.description('The S3 bucket subfolder.')),
      ]),
    }),
  ),
  v.description('An S3 bucket where you want to store the results of this request.'),
)

export type S3OutputLocation = v.InferOutput<typeof S3OutputLocationSchema>

export const InstanceAssociationOutputLocationSchema = v.pipe(
  v.partial(
    v.object({
      S3Location: v.intersect([
        S3OutputLocationSchema,
        v.pipe(
          v.any(),
          v.description('An S3 bucket where you want to store the results of this request.'),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>An S3 bucket where you want to store the results of this request.</p> <p>For the minimal permissions required to enable Amazon S3 output for an association, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-state-assoc.html">Creating associations</a> in the <i>Systems Manager User Guide</i>. </p>',
  ),
)

export type InstanceAssociationOutputLocation = v.InferOutput<
  typeof InstanceAssociationOutputLocationSchema
>

export const AssociationNameSchema = v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_\-.]{3,128}$/))

export type AssociationName = v.InferOutput<typeof AssociationNameSchema>

export const MaxErrorsSchema = v.pipe(
  v.string(),
  v.regex(/^([1-9][0-9]*|[0]|[1-9][0-9]%|[0-9]%|100%)$/),
  v.minCodePoints(1),
  v.maxCodePoints(7),
)

export type MaxErrors = v.InferOutput<typeof MaxErrorsSchema>

export const MaxConcurrencySchema = v.pipe(
  v.string(),
  v.regex(/^([1-9][0-9]*|[1-9][0-9]%|[1-9]%|100%)$/),
  v.minCodePoints(1),
  v.maxCodePoints(7),
)

export type MaxConcurrency = v.InferOutput<typeof MaxConcurrencySchema>

export const AssociationComplianceSeveritySchema = v.picklist([
  'CRITICAL',
  'HIGH',
  'MEDIUM',
  'LOW',
  'UNSPECIFIED',
])

export type AssociationComplianceSeverity = v.InferOutput<
  typeof AssociationComplianceSeveritySchema
>

export const AssociationSyncComplianceSchema = v.picklist(['AUTO', 'MANUAL'])

export type AssociationSyncCompliance = v.InferOutput<typeof AssociationSyncComplianceSchema>

export const ApplyOnlyAtCronIntervalSchema = v.boolean()

export type ApplyOnlyAtCronInterval = v.InferOutput<typeof ApplyOnlyAtCronIntervalSchema>

export const CalendarNameOrARNSchema = v.string()

export type CalendarNameOrARN = v.InferOutput<typeof CalendarNameOrARNSchema>

export const CalendarNameOrARNListSchema = v.array(CalendarNameOrARNSchema)

export type CalendarNameOrARNList = v.InferOutput<typeof CalendarNameOrARNListSchema>

export const AccountSchema = v.string()

export type Account = v.InferOutput<typeof AccountSchema>

export const AccountsSchema = v.pipe(v.array(AccountSchema), v.minLength(1), v.maxLength(50))

export type Accounts = v.InferOutput<typeof AccountsSchema>

export const RegionSchema = v.string()

export type Region = v.InferOutput<typeof RegionSchema>

export const RegionsSchema = v.pipe(v.array(RegionSchema), v.minLength(1), v.maxLength(50))

export type Regions = v.InferOutput<typeof RegionsSchema>

export const ExecutionRoleNameSchema = v.pipe(
  v.string(),
  v.regex(/[\w+=,.@\/-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type ExecutionRoleName = v.InferOutput<typeof ExecutionRoleNameSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const AlarmNameSchema = v.pipe(
  v.string(),
  v.regex(/^(?!\s*$).+/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type AlarmName = v.InferOutput<typeof AlarmNameSchema>

export const AlarmSchema = v.pipe(
  v.object({
    Name: v.intersect([
      AlarmNameSchema,
      v.pipe(v.any(), v.description('The name of your CloudWatch alarm.')),
    ]),
  }),
  v.description('A CloudWatch alarm you apply to an automation or command.'),
)

export type Alarm = v.InferOutput<typeof AlarmSchema>

export const AlarmListSchema = v.pipe(v.array(AlarmSchema), v.length(1))

export type AlarmList = v.InferOutput<typeof AlarmListSchema>

export const AlarmConfigurationSchema = v.pipe(
  v.object({
    IgnorePollAlarmFailure: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'When this value is <i>true</i>, your automation or command continues to run in cases where we can’t retrieve alarm status information from CloudWatch. In cases where we successfully retrieve an alarm status of OK or INSUFFICIENT_DATA, the automation or command continues to run, regardless of this value. Default is <i>false</i>.',
          ),
        ),
      ]),
    ),
    Alarms: v.intersect([
      AlarmListSchema,
      v.pipe(
        v.any(),
        v.description('The name of the CloudWatch alarm specified in the configuration.'),
      ),
    ]),
  }),
  v.description(
    'The details for the CloudWatch alarm you want to apply to an automation or command.',
  ),
)

export type AlarmConfiguration = v.InferOutput<typeof AlarmConfigurationSchema>

export const TargetLocationSchema = v.pipe(
  v.partial(
    v.object({
      Accounts: v.intersect([
        AccountsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services accounts targeted by the current Automation execution.',
          ),
        ),
      ]),
      Regions: v.intersect([
        RegionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services Regions targeted by the current Automation execution.',
          ),
        ),
      ]),
      TargetLocationMaxConcurrency: v.intersect([
        MaxConcurrencySchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of Amazon Web Services Regions and Amazon Web Services accounts allowed to run the Automation concurrently.',
          ),
        ),
      ]),
      TargetLocationMaxErrors: v.intersect([
        MaxErrorsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of errors allowed before the system stops queueing additional Automation executions for the currently running Automation.',
          ),
        ),
      ]),
      ExecutionRoleName: v.intersect([
        ExecutionRoleNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Automation execution role used by the currently running Automation. If not specified, the default value is <code>AWS-SystemsManager-AutomationExecutionRole</code>.',
          ),
        ),
      ]),
      TargetLocationAlarmConfiguration: AlarmConfigurationSchema,
    }),
  ),
  v.description(
    'The combination of Amazon Web Services Regions and Amazon Web Services accounts targeted by the current Automation execution.',
  ),
)

export type TargetLocation = v.InferOutput<typeof TargetLocationSchema>

export const TargetLocationsSchema = v.pipe(
  v.array(TargetLocationSchema),
  v.minLength(1),
  v.maxLength(100),
)

export type TargetLocations = v.InferOutput<typeof TargetLocationsSchema>

export const ScheduleOffsetSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(6))

export type ScheduleOffset = v.InferOutput<typeof ScheduleOffsetSchema>

export const TargetMapValueSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50))

export type TargetMapValue = v.InferOutput<typeof TargetMapValueSchema>

export const TargetMapValueListSchema = v.pipe(
  v.array(TargetMapValueSchema),
  v.minLength(0),
  v.maxLength(25),
)

export type TargetMapValueList = v.InferOutput<typeof TargetMapValueListSchema>

export const TargetMapSchema = v.record(v.string(), TargetMapValueListSchema)

export type TargetMap = v.InferOutput<typeof TargetMapSchema>

export const TargetMapsSchema = v.pipe(v.array(TargetMapSchema), v.minLength(0), v.maxLength(300))

export type TargetMaps = v.InferOutput<typeof TargetMapsSchema>

export const ExternalAlarmStateSchema = v.picklist(['UNKNOWN', 'ALARM'])

export type ExternalAlarmState = v.InferOutput<typeof ExternalAlarmStateSchema>

export const AlarmStateInformationSchema = v.pipe(
  v.object({
    Name: v.intersect([
      AlarmNameSchema,
      v.pipe(v.any(), v.description('The name of your CloudWatch alarm.')),
    ]),
    State: v.intersect([
      ExternalAlarmStateSchema,
      v.pipe(v.any(), v.description('The state of your CloudWatch alarm.')),
    ]),
  }),
  v.description('The details about the state of your CloudWatch alarm.'),
)

export type AlarmStateInformation = v.InferOutput<typeof AlarmStateInformationSchema>

export const AlarmStateInformationListSchema = v.pipe(
  v.array(AlarmStateInformationSchema),
  v.length(1),
)

export type AlarmStateInformationList = v.InferOutput<typeof AlarmStateInformationListSchema>

export const AssociationDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        DocumentARNSchema,
        v.pipe(v.any(), v.description('The name of the SSM document.')),
      ]),
      InstanceId: v.intersect([
        InstanceIdSchema,
        v.pipe(v.any(), v.description('The managed node ID.')),
      ]),
      AssociationVersion: v.intersect([
        AssociationVersionSchema,
        v.pipe(v.any(), v.description('The association version.')),
      ]),
      Date: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The date when the association was made.')),
      ]),
      LastUpdateAssociationDate: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The date when the association was last updated.')),
      ]),
      Status: v.intersect([
        AssociationStatusSchema,
        v.pipe(v.any(), v.description('The association status.')),
      ]),
      Overview: v.intersect([
        AssociationOverviewSchema,
        v.pipe(v.any(), v.description('Information about the association.')),
      ]),
      DocumentVersion: v.intersect([
        DocumentVersionSchema,
        v.pipe(v.any(), v.description('The document version.')),
      ]),
      AutomationTargetParameterName: v.intersect([
        AutomationTargetParameterNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'Choose the parameter that will define how your automation will branch out. This target is required for associations that use an Automation runbook and target resources by using rate controls. Automation is a capability of Amazon Web Services Systems Manager.',
          ),
        ),
      ]),
      Parameters: v.intersect([
        ParametersSchema,
        v.pipe(v.any(), v.description('A description of the parameters for a document. ')),
      ]),
      AssociationId: v.intersect([
        AssociationIdSchema,
        v.pipe(v.any(), v.description('The association ID.')),
      ]),
      Targets: v.intersect([
        TargetsSchema,
        v.pipe(v.any(), v.description('The managed nodes targeted by the request. ')),
      ]),
      ScheduleExpression: v.intersect([
        ScheduleExpressionSchema,
        v.pipe(
          v.any(),
          v.description('A cron expression that specifies a schedule when the association runs.'),
        ),
      ]),
      OutputLocation: v.intersect([
        InstanceAssociationOutputLocationSchema,
        v.pipe(
          v.any(),
          v.description('An S3 bucket where you want to store the output details of the request.'),
        ),
      ]),
      LastExecutionDate: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The date on which the association was last run.')),
      ]),
      LastSuccessfulExecutionDate: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description('The last date on which the association was successfully run.'),
        ),
      ]),
      AssociationName: v.intersect([
        AssociationNameSchema,
        v.pipe(v.any(), v.description('The association name.')),
      ]),
      MaxErrors: v.intersect([
        MaxErrorsSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The number of errors that are allowed before the system stops sending requests to run the association on additional targets. You can specify either an absolute number of errors, for example 10, or a percentage of the target set, for example 10%. If you specify 3, for example, the system stops sending requests when the fourth error is received. If you specify 0, then the system stops sending requests after the first error is returned. If you run an association on 50 managed nodes and set <code>MaxError</code> to 10%, then the system stops sending the request when the sixth error is received.</p> <p>Executions that are already running an association when <code>MaxErrors</code> is reached are allowed to complete, but some of these executions may fail as well. If you need to ensure that there won't be more than max-errors failed executions, set <code>MaxConcurrency</code> to 1 so that executions proceed one at a time.</p>",
          ),
        ),
      ]),
      MaxConcurrency: v.intersect([
        MaxConcurrencySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of targets allowed to run the association at the same time. You can specify a number, for example 10, or a percentage of the target set, for example 10%. The default value is 100%, which means all targets run the association at the same time.</p> <p>If a new managed node starts and attempts to run an association while Systems Manager is running <code>MaxConcurrency</code> associations, the association is allowed to run. During the next association interval, the new managed node will process its association within the limit specified for <code>MaxConcurrency</code>.</p>',
          ),
        ),
      ]),
      ComplianceSeverity: v.intersect([
        AssociationComplianceSeveritySchema,
        v.pipe(v.any(), v.description('The severity level that is assigned to the association.')),
      ]),
      SyncCompliance: v.intersect([
        AssociationSyncComplianceSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The mode for generating association compliance. You can specify <code>AUTO</code> or <code>MANUAL</code>. In <code>AUTO</code> mode, the system uses the status of the association execution to determine the compliance status. If the association execution runs successfully, then the association is <code>COMPLIANT</code>. If the association execution doesn't run successfully, the association is <code>NON-COMPLIANT</code>.</p> <p>In <code>MANUAL</code> mode, you must specify the <code>AssociationId</code> as a parameter for the <a>PutComplianceItems</a> API operation. In this case, compliance data isn't managed by State Manager, a capability of Amazon Web Services Systems Manager. It is managed by your direct call to the <a>PutComplianceItems</a> API operation.</p> <p>By default, all associations use <code>AUTO</code> mode.</p>",
          ),
        ),
      ]),
      ApplyOnlyAtCronInterval: v.intersect([
        ApplyOnlyAtCronIntervalSchema,
        v.pipe(
          v.any(),
          v.description(
            "By default, when you create a new associations, the system runs it immediately after it is created and then according to the schedule you specified. Specify this option if you don't want an association to run immediately after you create it. This parameter isn't supported for rate expressions.",
          ),
        ),
      ]),
      CalendarNames: v.intersect([
        CalendarNameOrARNListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The names or Amazon Resource Names (ARNs) of the Change Calendar type documents your associations are gated under. The associations only run when that change calendar is open. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-change-calendar">Amazon Web Services Systems Manager Change Calendar</a>.',
          ),
        ),
      ]),
      TargetLocations: v.intersect([
        TargetLocationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The combination of Amazon Web Services Regions and Amazon Web Services accounts where you want to run the association.',
          ),
        ),
      ]),
      ScheduleOffset: v.intersect([
        ScheduleOffsetSchema,
        v.pipe(
          v.any(),
          v.description('Number of days to wait after the scheduled day to run an association.'),
        ),
      ]),
      TargetMaps: v.intersect([
        TargetMapsSchema,
        v.pipe(
          v.any(),
          v.description(
            "A key-value mapping of document parameters to target resources. Both Targets and TargetMaps can't be specified together.",
          ),
        ),
      ]),
      AlarmConfiguration: AlarmConfigurationSchema,
      TriggeredAlarms: v.intersect([
        AlarmStateInformationListSchema,
        v.pipe(
          v.any(),
          v.description('The CloudWatch alarm that was invoked during the association.'),
        ),
      ]),
    }),
  ),
  v.description('Describes the parameters for a document.'),
)

export type AssociationDescription = v.InferOutput<typeof AssociationDescriptionSchema>

export const CreateAssociationResultSchema = v.partial(
  v.object({
    AssociationDescription: v.intersect([
      AssociationDescriptionSchema,
      v.pipe(v.any(), v.description('Information about the association.')),
    ]),
  }),
)

export type CreateAssociationResult = v.InferOutput<typeof CreateAssociationResultSchema>

export const CreateAssociationRequestSchema = v.object({
  Name: v.intersect([
    DocumentARNSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the SSM Command document or Automation runbook that contains the configuration information for the managed node.</p> <p>You can specify Amazon Web Services-predefined documents, documents you created, or a document that is shared with you from another Amazon Web Services account.</p> <p>For Systems Manager documents (SSM documents) that are shared with you from other Amazon Web Services accounts, you must specify the complete SSM document ARN, in the following format:</p> <p> <code>arn:<i>partition</i>:ssm:<i>region</i>:<i>account-id</i>:document/<i>document-name</i> </code> </p> <p>For example:</p> <p> <code>arn:aws:ssm:us-east-2:12345678912:document/My-Shared-Document</code> </p> <p>For Amazon Web Services-predefined documents and SSM documents you created in your account, you only need to specify the document name. For example, <code>AWS-ApplyPatchBaseline</code> or <code>My-Document</code>.</p>',
      ),
    ),
  ]),
  DocumentVersion: v.optional(
    v.intersect([
      DocumentVersionSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The document version you want to associate with the target(s). Can be a specific version or the default version.</p> <important> <p>State Manager doesn't support running associations that use a new version of a document if that document is shared from another account. State Manager always runs the <code>default</code> version of a document if shared from another account, even though the Systems Manager console shows that a new version was processed. If you want to run an association using a new version of a document shared form another account, you must set the document version to <code>default</code>.</p> </important>",
        ),
      ),
    ]),
  ),
  InstanceId: v.optional(
    v.intersect([
      InstanceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The managed node ID.</p> <note> <p> <code>InstanceId</code> has been deprecated. To specify a managed node ID for an association, use the <code>Targets</code> parameter. Requests that include the parameter <code>InstanceID</code> with Systems Manager documents (SSM documents) that use schema version 2.0 or later will fail. In addition, if you use the parameter <code>InstanceId</code>, you can't use the parameters <code>AssociationName</code>, <code>DocumentVersion</code>, <code>MaxErrors</code>, <code>MaxConcurrency</code>, <code>OutputLocation</code>, or <code>ScheduleExpression</code>. To use these parameters, you must use the <code>Targets</code> parameter.</p> </note>",
        ),
      ),
    ]),
  ),
  Parameters: v.optional(
    v.intersect([
      ParametersSchema,
      v.pipe(
        v.any(),
        v.description('The parameters for the runtime configuration of the document.'),
      ),
    ]),
  ),
  Targets: v.optional(
    v.intersect([
      TargetsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The targets for the association. You can target managed nodes by using tags, Amazon Web Services resource groups, all managed nodes in an Amazon Web Services account, or individual managed node IDs. You can target all managed nodes in an Amazon Web Services account by specifying the <code>InstanceIds</code> key with a value of <code>*</code>. For more information about choosing targets for an association, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-state-manager-targets-and-rate-controls.html">Using targets and rate controls with State Manager associations</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
        ),
      ),
    ]),
  ),
  ScheduleExpression: v.optional(
    v.intersect([
      ScheduleExpressionSchema,
      v.pipe(
        v.any(),
        v.description('A cron expression when the association will be applied to the target(s).'),
      ),
    ]),
  ),
  OutputLocation: v.optional(
    v.intersect([
      InstanceAssociationOutputLocationSchema,
      v.pipe(
        v.any(),
        v.description(
          'An Amazon Simple Storage Service (Amazon S3) bucket where you want to store the output details of the request.',
        ),
      ),
    ]),
  ),
  AssociationName: v.optional(
    v.intersect([
      AssociationNameSchema,
      v.pipe(v.any(), v.description('Specify a descriptive name for the association.')),
    ]),
  ),
  AutomationTargetParameterName: v.optional(
    v.intersect([
      AutomationTargetParameterNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'Choose the parameter that will define how your automation will branch out. This target is required for associations that use an Automation runbook and target resources by using rate controls. Automation is a capability of Amazon Web Services Systems Manager.',
        ),
      ),
    ]),
  ),
  MaxErrors: v.optional(
    v.intersect([
      MaxErrorsSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The number of errors that are allowed before the system stops sending requests to run the association on additional targets. You can specify either an absolute number of errors, for example 10, or a percentage of the target set, for example 10%. If you specify 3, for example, the system stops sending requests when the fourth error is received. If you specify 0, then the system stops sending requests after the first error is returned. If you run an association on 50 managed nodes and set <code>MaxError</code> to 10%, then the system stops sending the request when the sixth error is received.</p> <p>Executions that are already running an association when <code>MaxErrors</code> is reached are allowed to complete, but some of these executions may fail as well. If you need to ensure that there won't be more than max-errors failed executions, set <code>MaxConcurrency</code> to 1 so that executions proceed one at a time.</p>",
        ),
      ),
    ]),
  ),
  MaxConcurrency: v.optional(
    v.intersect([
      MaxConcurrencySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The maximum number of targets allowed to run the association at the same time. You can specify a number, for example 10, or a percentage of the target set, for example 10%. The default value is 100%, which means all targets run the association at the same time.</p> <p>If a new managed node starts and attempts to run an association while Systems Manager is running <code>MaxConcurrency</code> associations, the association is allowed to run. During the next association interval, the new managed node will process its association within the limit specified for <code>MaxConcurrency</code>.</p>',
        ),
      ),
    ]),
  ),
  ComplianceSeverity: v.optional(
    v.intersect([
      AssociationComplianceSeveritySchema,
      v.pipe(v.any(), v.description('The severity level to assign to the association.')),
    ]),
  ),
  SyncCompliance: v.optional(
    v.intersect([
      AssociationSyncComplianceSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The mode for generating association compliance. You can specify <code>AUTO</code> or <code>MANUAL</code>. In <code>AUTO</code> mode, the system uses the status of the association execution to determine the compliance status. If the association execution runs successfully, then the association is <code>COMPLIANT</code>. If the association execution doesn't run successfully, the association is <code>NON-COMPLIANT</code>.</p> <p>In <code>MANUAL</code> mode, you must specify the <code>AssociationId</code> as a parameter for the <a>PutComplianceItems</a> API operation. In this case, compliance data isn't managed by State Manager. It is managed by your direct call to the <a>PutComplianceItems</a> API operation.</p> <p>By default, all associations use <code>AUTO</code> mode.</p>",
        ),
      ),
    ]),
  ),
  ApplyOnlyAtCronInterval: v.optional(
    v.intersect([
      ApplyOnlyAtCronIntervalSchema,
      v.pipe(
        v.any(),
        v.description(
          "By default, when you create a new association, the system runs it immediately after it is created and then according to the schedule you specified. Specify this option if you don't want an association to run immediately after you create it. This parameter isn't supported for rate expressions.",
        ),
      ),
    ]),
  ),
  CalendarNames: v.optional(
    v.intersect([
      CalendarNameOrARNListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The names or Amazon Resource Names (ARNs) of the Change Calendar type documents you want to gate your associations under. The associations only run when that change calendar is open. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-change-calendar">Amazon Web Services Systems Manager Change Calendar</a>.',
        ),
      ),
    ]),
  ),
  TargetLocations: v.optional(
    v.intersect([
      TargetLocationsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A location is a combination of Amazon Web Services Regions and Amazon Web Services accounts where you want to run the association. Use this action to create an association in multiple Regions and multiple accounts.',
        ),
      ),
    ]),
  ),
  ScheduleOffset: v.optional(
    v.intersect([
      ScheduleOffsetSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Number of days to wait after the scheduled day to run an association. For example, if you specified a cron schedule of <code>cron(0 0 ? * THU#2 *)</code>, you could specify an offset of 3 to run the association each Sunday after the second Thursday of the month. For more information about cron schedules for associations, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/reference-cron-and-rate-expressions.html">Reference: Cron and rate expressions for Systems Manager</a> in the <i>Amazon Web Services Systems Manager User Guide</i>. </p> <note> <p>To use offsets, you must specify the <code>ApplyOnlyAtCronInterval</code> parameter. This option tells the system not to run an association immediately after you create it. </p> </note>',
        ),
      ),
    ]),
  ),
  TargetMaps: v.optional(
    v.intersect([
      TargetMapsSchema,
      v.pipe(
        v.any(),
        v.description(
          "A key-value mapping of document parameters to target resources. Both Targets and TargetMaps can't be specified together.",
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Adds or overwrites one or more tags for a State Manager association. <i>Tags</i> are metadata that you can assign to your Amazon Web Services resources. Tags enable you to categorize your resources in different ways, for example, by purpose, owner, or environment. Each tag consists of a key and an optional value, both of which you define. ',
        ),
      ),
    ]),
  ),
  AlarmConfiguration: v.optional(AlarmConfigurationSchema),
})

export type CreateAssociationRequest = v.InferOutput<typeof CreateAssociationRequestSchema>

export const AssociationAlreadyExistsSchema = v.any()

export type AssociationAlreadyExists = v.InferOutput<typeof AssociationAlreadyExistsSchema>

export const AssociationLimitExceededSchema = v.any()

export type AssociationLimitExceeded = v.InferOutput<typeof AssociationLimitExceededSchema>

export const InvalidDocumentSchema = v.any()

export type InvalidDocument = v.InferOutput<typeof InvalidDocumentSchema>

export const InvalidDocumentVersionSchema = v.any()

export type InvalidDocumentVersion = v.InferOutput<typeof InvalidDocumentVersionSchema>

export const UnsupportedPlatformTypeSchema = v.any()

export type UnsupportedPlatformType = v.InferOutput<typeof UnsupportedPlatformTypeSchema>

export const InvalidOutputLocationSchema = v.any()

export type InvalidOutputLocation = v.InferOutput<typeof InvalidOutputLocationSchema>

export const InvalidTargetSchema = v.any()

export type InvalidTarget = v.InferOutput<typeof InvalidTargetSchema>

export const InvalidScheduleSchema = v.any()

export type InvalidSchedule = v.InferOutput<typeof InvalidScheduleSchema>

export const InvalidTargetMapsSchema = v.any()

export type InvalidTargetMaps = v.InferOutput<typeof InvalidTargetMapsSchema>

export const InvalidTagSchema = v.any()

export type InvalidTag = v.InferOutput<typeof InvalidTagSchema>

export const AssociationDescriptionListSchema = v.array(AssociationDescriptionSchema)

export type AssociationDescriptionList = v.InferOutput<typeof AssociationDescriptionListSchema>

export const CreateAssociationBatchRequestEntrySchema = v.pipe(
  v.object({
    Name: v.intersect([
      DocumentARNSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the SSM document that contains the configuration information for the managed node. You can specify Command or Automation runbooks.</p> <p>You can specify Amazon Web Services-predefined documents, documents you created, or a document that is shared with you from another account.</p> <p>For SSM documents that are shared with you from other Amazon Web Services accounts, you must specify the complete SSM document ARN, in the following format:</p> <p> <code>arn:aws:ssm:<i>region</i>:<i>account-id</i>:document/<i>document-name</i> </code> </p> <p>For example:</p> <p> <code>arn:aws:ssm:us-east-2:12345678912:document/My-Shared-Document</code> </p> <p>For Amazon Web Services-predefined documents and SSM documents you created in your account, you only need to specify the document name. For example, <code>AWS-ApplyPatchBaseline</code> or <code>My-Document</code>.</p>',
        ),
      ),
    ]),
    InstanceId: v.optional(
      v.intersect([
        InstanceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The managed node ID.</p> <note> <p> <code>InstanceId</code> has been deprecated. To specify a managed node ID for an association, use the <code>Targets</code> parameter. Requests that include the parameter <code>InstanceID</code> with Systems Manager documents (SSM documents) that use schema version 2.0 or later will fail. In addition, if you use the parameter <code>InstanceId</code>, you can't use the parameters <code>AssociationName</code>, <code>DocumentVersion</code>, <code>MaxErrors</code>, <code>MaxConcurrency</code>, <code>OutputLocation</code>, or <code>ScheduleExpression</code>. To use these parameters, you must use the <code>Targets</code> parameter.</p> </note>",
          ),
        ),
      ]),
    ),
    Parameters: v.optional(
      v.intersect([
        ParametersSchema,
        v.pipe(v.any(), v.description('A description of the parameters for a document. ')),
      ]),
    ),
    AutomationTargetParameterName: v.optional(
      v.intersect([
        AutomationTargetParameterNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specify the target for the association. This target is required for associations that use an Automation runbook and target resources by using rate controls. Automation is a capability of Amazon Web Services Systems Manager.',
          ),
        ),
      ]),
    ),
    DocumentVersion: v.optional(
      v.intersect([DocumentVersionSchema, v.pipe(v.any(), v.description('The document version.'))]),
    ),
    Targets: v.optional(
      v.intersect([
        TargetsSchema,
        v.pipe(v.any(), v.description('The managed nodes targeted by the request.')),
      ]),
    ),
    ScheduleExpression: v.optional(
      v.intersect([
        ScheduleExpressionSchema,
        v.pipe(
          v.any(),
          v.description('A cron expression that specifies a schedule when the association runs.'),
        ),
      ]),
    ),
    OutputLocation: v.optional(
      v.intersect([
        InstanceAssociationOutputLocationSchema,
        v.pipe(
          v.any(),
          v.description('An S3 bucket where you want to store the results of this request.'),
        ),
      ]),
    ),
    AssociationName: v.optional(
      v.intersect([
        AssociationNameSchema,
        v.pipe(v.any(), v.description('Specify a descriptive name for the association.')),
      ]),
    ),
    MaxErrors: v.optional(
      v.intersect([
        MaxErrorsSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The number of errors that are allowed before the system stops sending requests to run the association on additional targets. You can specify either an absolute number of errors, for example 10, or a percentage of the target set, for example 10%. If you specify 3, for example, the system stops sending requests when the fourth error is received. If you specify 0, then the system stops sending requests after the first error is returned. If you run an association on 50 managed nodes and set <code>MaxError</code> to 10%, then the system stops sending the request when the sixth error is received.</p> <p>Executions that are already running an association when <code>MaxErrors</code> is reached are allowed to complete, but some of these executions may fail as well. If you need to ensure that there won't be more than max-errors failed executions, set <code>MaxConcurrency</code> to 1 so that executions proceed one at a time.</p>",
          ),
        ),
      ]),
    ),
    MaxConcurrency: v.optional(
      v.intersect([
        MaxConcurrencySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of targets allowed to run the association at the same time. You can specify a number, for example 10, or a percentage of the target set, for example 10%. The default value is 100%, which means all targets run the association at the same time.</p> <p>If a new managed node starts and attempts to run an association while Systems Manager is running <code>MaxConcurrency</code> associations, the association is allowed to run. During the next association interval, the new managed node will process its association within the limit specified for <code>MaxConcurrency</code>.</p>',
          ),
        ),
      ]),
    ),
    ComplianceSeverity: v.optional(
      v.intersect([
        AssociationComplianceSeveritySchema,
        v.pipe(v.any(), v.description('The severity level to assign to the association.')),
      ]),
    ),
    SyncCompliance: v.optional(
      v.intersect([
        AssociationSyncComplianceSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The mode for generating association compliance. You can specify <code>AUTO</code> or <code>MANUAL</code>. In <code>AUTO</code> mode, the system uses the status of the association execution to determine the compliance status. If the association execution runs successfully, then the association is <code>COMPLIANT</code>. If the association execution doesn't run successfully, the association is <code>NON-COMPLIANT</code>. </p> <p>In <code>MANUAL</code> mode, you must specify the <code>AssociationId</code> as a parameter for the <a>PutComplianceItems</a> API operation. In this case, compliance data isn't managed by State Manager, a capability of Amazon Web Services Systems Manager. It is managed by your direct call to the <a>PutComplianceItems</a> API operation.</p> <p>By default, all associations use <code>AUTO</code> mode.</p>",
          ),
        ),
      ]),
    ),
    ApplyOnlyAtCronInterval: v.optional(
      v.intersect([
        ApplyOnlyAtCronIntervalSchema,
        v.pipe(
          v.any(),
          v.description(
            "By default, when you create a new associations, the system runs it immediately after it is created and then according to the schedule you specified. Specify this option if you don't want an association to run immediately after you create it. This parameter isn't supported for rate expressions.",
          ),
        ),
      ]),
    ),
    CalendarNames: v.optional(
      v.intersect([
        CalendarNameOrARNListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The names or Amazon Resource Names (ARNs) of the Change Calendar type documents your associations are gated under. The associations only run when that Change Calendar is open. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-change-calendar">Amazon Web Services Systems Manager Change Calendar</a>.',
          ),
        ),
      ]),
    ),
    TargetLocations: v.optional(
      v.intersect([
        TargetLocationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Use this action to create an association in multiple Regions and multiple accounts.',
          ),
        ),
      ]),
    ),
    ScheduleOffset: v.optional(
      v.intersect([
        ScheduleOffsetSchema,
        v.pipe(
          v.any(),
          v.description('Number of days to wait after the scheduled day to run an association.'),
        ),
      ]),
    ),
    TargetMaps: v.optional(
      v.intersect([
        TargetMapsSchema,
        v.pipe(
          v.any(),
          v.description(
            "A key-value mapping of document parameters to target resources. Both Targets and TargetMaps can't be specified together.",
          ),
        ),
      ]),
    ),
    AlarmConfiguration: v.optional(AlarmConfigurationSchema),
  }),
  v.description(
    'Describes the association of a Amazon Web Services Systems Manager document (SSM document) and a managed node.',
  ),
)

export type CreateAssociationBatchRequestEntry = v.InferOutput<
  typeof CreateAssociationBatchRequestEntrySchema
>

export const BatchErrorMessageSchema = v.string()

export type BatchErrorMessage = v.InferOutput<typeof BatchErrorMessageSchema>

export const FaultSchema = v.picklist(['Client', 'Server', 'Unknown'])

export type Fault = v.InferOutput<typeof FaultSchema>

export const FailedCreateAssociationSchema = v.pipe(
  v.partial(
    v.object({
      Entry: v.intersect([
        CreateAssociationBatchRequestEntrySchema,
        v.pipe(v.any(), v.description('The association.')),
      ]),
      Message: v.intersect([
        BatchErrorMessageSchema,
        v.pipe(v.any(), v.description('A description of the failure.')),
      ]),
      Fault: v.intersect([
        FaultSchema,
        v.pipe(v.any(), v.description('The source of the failure.')),
      ]),
    }),
  ),
  v.description('Describes a failed association.'),
)

export type FailedCreateAssociation = v.InferOutput<typeof FailedCreateAssociationSchema>

export const FailedCreateAssociationListSchema = v.array(FailedCreateAssociationSchema)

export type FailedCreateAssociationList = v.InferOutput<typeof FailedCreateAssociationListSchema>

export const CreateAssociationBatchResultSchema = v.partial(
  v.object({
    Successful: v.intersect([
      AssociationDescriptionListSchema,
      v.pipe(v.any(), v.description('Information about the associations that succeeded.')),
    ]),
    Failed: v.intersect([
      FailedCreateAssociationListSchema,
      v.pipe(v.any(), v.description('Information about the associations that failed.')),
    ]),
  }),
)

export type CreateAssociationBatchResult = v.InferOutput<typeof CreateAssociationBatchResultSchema>

export const CreateAssociationBatchRequestEntriesSchema = v.pipe(
  v.array(CreateAssociationBatchRequestEntrySchema),
  v.minLength(1),
)

export type CreateAssociationBatchRequestEntries = v.InferOutput<
  typeof CreateAssociationBatchRequestEntriesSchema
>

export const CreateAssociationBatchRequestSchema = v.object({
  Entries: v.intersect([
    CreateAssociationBatchRequestEntriesSchema,
    v.pipe(v.any(), v.description('One or more associations.')),
  ]),
})

export type CreateAssociationBatchRequest = v.InferOutput<
  typeof CreateAssociationBatchRequestSchema
>

export const DocumentSha1Schema = v.string()

export type DocumentSha1 = v.InferOutput<typeof DocumentSha1Schema>

export const DocumentHashSchema = v.pipe(v.string(), v.maxCodePoints(256))

export type DocumentHash = v.InferOutput<typeof DocumentHashSchema>

export const DocumentHashTypeSchema = v.picklist(['Sha256', 'Sha1'])

export type DocumentHashType = v.InferOutput<typeof DocumentHashTypeSchema>

export const DocumentDisplayNameSchema = v.pipe(
  v.string(),
  v.regex(/^[\w\.\-\:\/ ]*$/),
  v.maxCodePoints(1024),
)

export type DocumentDisplayName = v.InferOutput<typeof DocumentDisplayNameSchema>

export const DocumentVersionNameSchema = v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_\-.]{1,128}$/))

export type DocumentVersionName = v.InferOutput<typeof DocumentVersionNameSchema>

export const DocumentOwnerSchema = v.string()

export type DocumentOwner = v.InferOutput<typeof DocumentOwnerSchema>

export const DocumentStatusSchema = v.pipe(
  v.picklist(['Creating', 'Active', 'Updating', 'Deleting', 'Failed']),
  v.description('The status of a document.'),
)

export type DocumentStatus = v.InferOutput<typeof DocumentStatusSchema>

export const DocumentStatusInformationSchema = v.string()

export type DocumentStatusInformation = v.InferOutput<typeof DocumentStatusInformationSchema>

export const DescriptionInDocumentSchema = v.string()

export type DescriptionInDocument = v.InferOutput<typeof DescriptionInDocumentSchema>

export const DocumentParameterNameSchema = v.string()

export type DocumentParameterName = v.InferOutput<typeof DocumentParameterNameSchema>

export const DocumentParameterTypeSchema = v.picklist(['String', 'StringList'])

export type DocumentParameterType = v.InferOutput<typeof DocumentParameterTypeSchema>

export const DocumentParameterDescrptionSchema = v.string()

export type DocumentParameterDescrption = v.InferOutput<typeof DocumentParameterDescrptionSchema>

export const DocumentParameterDefaultValueSchema = v.string()

export type DocumentParameterDefaultValue = v.InferOutput<
  typeof DocumentParameterDefaultValueSchema
>

export const DocumentParameterSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        DocumentParameterNameSchema,
        v.pipe(v.any(), v.description('The name of the parameter.')),
      ]),
      Type: v.intersect([
        DocumentParameterTypeSchema,
        v.pipe(
          v.any(),
          v.description('The type of parameter. The type can be either String or StringList.'),
        ),
      ]),
      Description: v.intersect([
        DocumentParameterDescrptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'A description of what the parameter does, how to use it, the default value, and whether or not the parameter is optional.',
          ),
        ),
      ]),
      DefaultValue: v.intersect([
        DocumentParameterDefaultValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'If specified, the default values for the parameters. Parameters without a default value are required. Parameters with a default value are optional.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Parameters specified in a Systems Manager document that run on the server when the command is run. ',
  ),
)

export type DocumentParameter = v.InferOutput<typeof DocumentParameterSchema>

export const DocumentParameterListSchema = v.array(DocumentParameterSchema)

export type DocumentParameterList = v.InferOutput<typeof DocumentParameterListSchema>

export const PlatformTypeSchema = v.picklist(['Windows', 'Linux', 'MacOS'])

export type PlatformType = v.InferOutput<typeof PlatformTypeSchema>

export const PlatformTypeListSchema = v.array(PlatformTypeSchema)

export type PlatformTypeList = v.InferOutput<typeof PlatformTypeListSchema>

export const DocumentTypeSchema = v.picklist([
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

export type DocumentType = v.InferOutput<typeof DocumentTypeSchema>

export const DocumentSchemaVersionSchema = v.pipe(v.string(), v.regex(/([0-9]+)\.([0-9]+)/))

export type DocumentSchemaVersion = v.InferOutput<typeof DocumentSchemaVersionSchema>

export const DocumentFormatSchema = v.picklist(['YAML', 'JSON', 'TEXT'])

export type DocumentFormat = v.InferOutput<typeof DocumentFormatSchema>

export const TargetTypeSchema = v.pipe(
  v.string(),
  v.regex(/^\/[\w\.\-\:\/]*$/),
  v.maxCodePoints(200),
)

export type TargetType = v.InferOutput<typeof TargetTypeSchema>

export const AttachmentNameSchema = v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_\-.]{3,128}$/))

export type AttachmentName = v.InferOutput<typeof AttachmentNameSchema>

export const AttachmentInformationSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        AttachmentNameSchema,
        v.pipe(v.any(), v.description('The name of the attachment.')),
      ]),
    }),
  ),
  v.description('An attribute of an attachment, such as the attachment name.'),
)

export type AttachmentInformation = v.InferOutput<typeof AttachmentInformationSchema>

export const AttachmentInformationListSchema = v.array(AttachmentInformationSchema)

export type AttachmentInformationList = v.InferOutput<typeof AttachmentInformationListSchema>

export const RequireTypeSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9_\-.]{1,128}$/),
  v.maxCodePoints(128),
)

export type RequireType = v.InferOutput<typeof RequireTypeSchema>

export const DocumentRequiresSchema = v.pipe(
  v.object({
    Name: v.intersect([
      DocumentARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the required SSM document. The name can be an Amazon Resource Name (ARN).',
        ),
      ),
    ]),
    Version: v.optional(
      v.intersect([
        DocumentVersionSchema,
        v.pipe(v.any(), v.description('The document version required by the current document.')),
      ]),
    ),
    RequireType: v.optional(
      v.intersect([
        RequireTypeSchema,
        v.pipe(v.any(), v.description('The document type of the required SSM document.')),
      ]),
    ),
    VersionName: v.optional(
      v.intersect([
        DocumentVersionNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional field specifying the version of the artifact associated with the document. For example, "Release 12, Update 6". This value is unique across all versions of a document, and can\'t be changed.',
          ),
        ),
      ]),
    ),
  }),
  v.description('An SSM document required by the current document.'),
)

export type DocumentRequires = v.InferOutput<typeof DocumentRequiresSchema>

export const DocumentRequiresListSchema = v.pipe(v.array(DocumentRequiresSchema), v.minLength(1))

export type DocumentRequiresList = v.InferOutput<typeof DocumentRequiresListSchema>

export const DocumentAuthorSchema = v.string()

export type DocumentAuthor = v.InferOutput<typeof DocumentAuthorSchema>

export const ReviewStatusSchema = v.picklist(['APPROVED', 'NOT_REVIEWED', 'PENDING', 'REJECTED'])

export type ReviewStatus = v.InferOutput<typeof ReviewStatusSchema>

export const ReviewerSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9_\-.]{1,128}$/),
  v.maxCodePoints(50),
)

export type Reviewer = v.InferOutput<typeof ReviewerSchema>

export const ReviewInformationSchema = v.pipe(
  v.partial(
    v.object({
      ReviewedTime: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description('The time that the reviewer took action on the document review request.'),
        ),
      ]),
      Status: v.intersect([
        ReviewStatusSchema,
        v.pipe(v.any(), v.description('The current status of the document review request.')),
      ]),
      Reviewer: v.intersect([
        ReviewerSchema,
        v.pipe(
          v.any(),
          v.description('The reviewer assigned to take action on the document review request.'),
        ),
      ]),
    }),
  ),
  v.description('Information about the result of a document review request.'),
)

export type ReviewInformation = v.InferOutput<typeof ReviewInformationSchema>

export const ReviewInformationListSchema = v.pipe(v.array(ReviewInformationSchema), v.minLength(1))

export type ReviewInformationList = v.InferOutput<typeof ReviewInformationListSchema>

export const CategorySchema = v.pipe(v.string(), v.maxCodePoints(128))

export type Category = v.InferOutput<typeof CategorySchema>

export const CategoryListSchema = v.pipe(v.array(CategorySchema), v.minLength(0), v.maxLength(3))

export type CategoryList = v.InferOutput<typeof CategoryListSchema>

export const CategoryEnumListSchema = v.pipe(
  v.array(CategorySchema),
  v.minLength(0),
  v.maxLength(3),
)

export type CategoryEnumList = v.InferOutput<typeof CategoryEnumListSchema>

export const DocumentDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      Sha1: v.intersect([
        DocumentSha1Schema,
        v.pipe(
          v.any(),
          v.description('The SHA1 hash of the document, which you can use for verification.'),
        ),
      ]),
      Hash: v.intersect([
        DocumentHashSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Sha256 or Sha1 hash created by the system when the document was created. </p> <note> <p>Sha1 hashes have been deprecated.</p> </note>',
          ),
        ),
      ]),
      HashType: v.intersect([
        DocumentHashTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The hash type of the document. Valid values include <code>Sha256</code> or <code>Sha1</code>.</p> <note> <p>Sha1 hashes have been deprecated.</p> </note>',
          ),
        ),
      ]),
      Name: v.intersect([
        DocumentARNSchema,
        v.pipe(v.any(), v.description('The name of the SSM document.')),
      ]),
      DisplayName: v.intersect([
        DocumentDisplayNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The friendly name of the SSM document. This value can differ for each version of the document. If you want to update this value, see <a>UpdateDocument</a>.',
          ),
        ),
      ]),
      VersionName: v.intersect([
        DocumentVersionNameSchema,
        v.pipe(v.any(), v.description('The version of the artifact associated with the document.')),
      ]),
      Owner: v.intersect([
        DocumentOwnerSchema,
        v.pipe(v.any(), v.description('The Amazon Web Services user that created the document.')),
      ]),
      CreatedDate: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The date when the document was created.')),
      ]),
      Status: v.intersect([
        DocumentStatusSchema,
        v.pipe(v.any(), v.description('The status of the SSM document.')),
      ]),
      StatusInformation: v.intersect([
        DocumentStatusInformationSchema,
        v.pipe(
          v.any(),
          v.description(
            'A message returned by Amazon Web Services Systems Manager that explains the <code>Status</code> value. For example, a <code>Failed</code> status might be explained by the <code>StatusInformation</code> message, "The specified S3 bucket doesn\'t exist. Verify that the URL of the S3 bucket is correct."',
          ),
        ),
      ]),
      DocumentVersion: v.intersect([
        DocumentVersionSchema,
        v.pipe(v.any(), v.description('The document version.')),
      ]),
      Description: v.intersect([
        DescriptionInDocumentSchema,
        v.pipe(v.any(), v.description('A description of the document. ')),
      ]),
      Parameters: v.intersect([
        DocumentParameterListSchema,
        v.pipe(v.any(), v.description('A description of the parameters for a document.')),
      ]),
      PlatformTypes: v.intersect([
        PlatformTypeListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of operating system (OS) platforms compatible with this SSM document. ',
          ),
        ),
      ]),
      DocumentType: v.intersect([
        DocumentTypeSchema,
        v.pipe(v.any(), v.description('The type of document.')),
      ]),
      SchemaVersion: v.intersect([
        DocumentSchemaVersionSchema,
        v.pipe(v.any(), v.description('The schema version.')),
      ]),
      LatestVersion: v.intersect([
        DocumentVersionSchema,
        v.pipe(v.any(), v.description('The latest version of the document.')),
      ]),
      DefaultVersion: v.intersect([
        DocumentVersionSchema,
        v.pipe(v.any(), v.description('The default version.')),
      ]),
      DocumentFormat: v.intersect([
        DocumentFormatSchema,
        v.pipe(v.any(), v.description('The document format, either JSON or YAML.')),
      ]),
      TargetType: v.intersect([
        TargetTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The target type which defines the kinds of resources the document can run on. For example, <code>/AWS::EC2::Instance</code>. For a list of valid resource types, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services resource and property types reference</a> in the <i>CloudFormation User Guide</i>. ',
          ),
        ),
      ]),
      Tags: v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description('The tags, or metadata, that have been applied to the document.'),
        ),
      ]),
      AttachmentsInformation: v.intersect([
        AttachmentInformationListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Details about the document attachments, including names, locations, sizes, and so on.',
          ),
        ),
      ]),
      Requires: v.intersect([
        DocumentRequiresListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of SSM documents required by a document. For example, an <code>ApplicationConfiguration</code> document requires an <code>ApplicationConfigurationSchema</code> document.',
          ),
        ),
      ]),
      Author: v.intersect([
        DocumentAuthorSchema,
        v.pipe(v.any(), v.description('The user in your organization who created the document.')),
      ]),
      ReviewInformation: v.intersect([
        ReviewInformationListSchema,
        v.pipe(v.any(), v.description('Details about the review of a document.')),
      ]),
      ApprovedVersion: v.intersect([
        DocumentVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version of the document currently approved for use in the organization.',
          ),
        ),
      ]),
      PendingReviewVersion: v.intersect([
        DocumentVersionSchema,
        v.pipe(
          v.any(),
          v.description('The version of the document that is currently under review.'),
        ),
      ]),
      ReviewStatus: v.intersect([
        ReviewStatusSchema,
        v.pipe(v.any(), v.description('The current status of the review.')),
      ]),
      Category: v.intersect([
        CategoryListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The classification of a document to help you identify and categorize its use.',
          ),
        ),
      ]),
      CategoryEnum: v.intersect([
        CategoryEnumListSchema,
        v.pipe(v.any(), v.description("The value that identifies a document's category.")),
      ]),
    }),
  ),
  v.description('Describes an Amazon Web Services Systems Manager document (SSM document). '),
)

export type DocumentDescription = v.InferOutput<typeof DocumentDescriptionSchema>

export const CreateDocumentResultSchema = v.partial(
  v.object({
    DocumentDescription: v.intersect([
      DocumentDescriptionSchema,
      v.pipe(v.any(), v.description('Information about the SSM document.')),
    ]),
  }),
)

export type CreateDocumentResult = v.InferOutput<typeof CreateDocumentResultSchema>

export const DocumentContentSchema = v.pipe(v.string(), v.minCodePoints(1))

export type DocumentContent = v.InferOutput<typeof DocumentContentSchema>

export const AttachmentsSourceKeySchema = v.picklist([
  'SourceUrl',
  'S3FileUrl',
  'AttachmentReference',
])

export type AttachmentsSourceKey = v.InferOutput<typeof AttachmentsSourceKeySchema>

export const AttachmentsSourceValueSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type AttachmentsSourceValue = v.InferOutput<typeof AttachmentsSourceValueSchema>

export const AttachmentsSourceValuesSchema = v.pipe(
  v.array(AttachmentsSourceValueSchema),
  v.length(1),
)

export type AttachmentsSourceValues = v.InferOutput<typeof AttachmentsSourceValuesSchema>

export const AttachmentIdentifierSchema = v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_\-.]{3,128}$/))

export type AttachmentIdentifier = v.InferOutput<typeof AttachmentIdentifierSchema>

export const AttachmentsSourceSchema = v.pipe(
  v.partial(
    v.object({
      Key: v.intersect([
        AttachmentsSourceKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'The key of a key-value pair that identifies the location of an attachment to a document.',
          ),
        ),
      ]),
      Values: v.intersect([
        AttachmentsSourceValuesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The value of a key-value pair that identifies the location of an attachment to a document. The format for <b>Value</b> depends on the type of key you specify.</p> <ul> <li> <p>For the key <i>SourceUrl</i>, the value is an S3 bucket location. For example:</p> <p> <code>"Values": [ "s3://doc-example-bucket/my-folder" ]</code> </p> </li> <li> <p>For the key <i>S3FileUrl</i>, the value is a file in an S3 bucket. For example:</p> <p> <code>"Values": [ "s3://doc-example-bucket/my-folder/my-file.py" ]</code> </p> </li> <li> <p>For the key <i>AttachmentReference</i>, the value is constructed from the name of another SSM document in your account, a version number of that document, and a file attached to that document version that you want to reuse. For example:</p> <p> <code>"Values": [ "MyOtherDocument/3/my-other-file.py" ]</code> </p> <p>However, if the SSM document is shared with you from another account, the full SSM document ARN must be specified instead of the document name only. For example:</p> <p> <code>"Values": [ "arn:aws:ssm:us-east-2:111122223333:document/OtherAccountDocument/3/their-file.py" ]</code> </p> </li> </ul>',
          ),
        ),
      ]),
      Name: v.intersect([
        AttachmentIdentifierSchema,
        v.pipe(v.any(), v.description('The name of the document attachment file.')),
      ]),
    }),
  ),
  v.description(
    'Identifying information about a document attachment, including the file name and a key-value pair that identifies the location of an attachment to a document.',
  ),
)

export type AttachmentsSource = v.InferOutput<typeof AttachmentsSourceSchema>

export const AttachmentsSourceListSchema = v.pipe(
  v.array(AttachmentsSourceSchema),
  v.minLength(0),
  v.maxLength(20),
)

export type AttachmentsSourceList = v.InferOutput<typeof AttachmentsSourceListSchema>

export const DocumentNameSchema = v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_\-.]{3,128}$/))

export type DocumentName = v.InferOutput<typeof DocumentNameSchema>

export const CreateDocumentRequestSchema = v.object({
  Content: v.intersect([
    DocumentContentSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The content for the new SSM document in JSON or YAML format. The content of the document must not exceed 64KB. This quota also includes the content specified for input parameters at runtime. We recommend storing the contents for your new document in an external JSON or YAML file and referencing the file in a command.</p> <p>For examples, see the following topics in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/create-ssm-document-api.html">Create an SSM document (Amazon Web Services API)</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/create-ssm-document-cli.html">Create an SSM document (Amazon Web Services CLI)</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/create-ssm-document-api.html">Create an SSM document (API)</a> </p> </li> </ul>',
      ),
    ),
  ]),
  Requires: v.optional(
    v.intersect([
      DocumentRequiresListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of SSM documents required by a document. This parameter is used exclusively by AppConfig. When a user creates an AppConfig configuration in an SSM document, the user must also specify a required document for validation purposes. In this case, an <code>ApplicationConfiguration</code> document requires an <code>ApplicationConfigurationSchema</code> document for validation purposes. For more information, see <a href="https://docs.aws.amazon.com/appconfig/latest/userguide/what-is-appconfig.html">What is AppConfig?</a> in the <i>AppConfig User Guide</i>.',
        ),
      ),
    ]),
  ),
  Attachments: v.optional(
    v.intersect([
      AttachmentsSourceListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of key-value pairs that describe attachments to a version of a document.',
        ),
      ),
    ]),
  ),
  Name: v.intersect([
    DocumentNameSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>A name for the SSM document.</p> <important> <p>You can't use the following strings as document name prefixes. These are reserved by Amazon Web Services for use as document name prefixes:</p> <ul> <li> <p> <code>aws</code> </p> </li> <li> <p> <code>amazon</code> </p> </li> <li> <p> <code>amzn</code> </p> </li> </ul> </important>",
      ),
    ),
  ]),
  DisplayName: v.optional(
    v.intersect([
      DocumentDisplayNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional field where you can specify a friendly name for the SSM document. This value can differ for each version of the document. You can update this value at a later time using the <a>UpdateDocument</a> operation.',
        ),
      ),
    ]),
  ),
  VersionName: v.optional(
    v.intersect([
      DocumentVersionNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "An optional field specifying the version of the artifact you are creating with the document. For example, <code>Release12.1</code>. This value is unique across all versions of a document, and can't be changed.",
        ),
      ),
    ]),
  ),
  DocumentType: v.optional(
    v.intersect([
      DocumentTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The type of document to create.</p> <note> <p>The <code>DeploymentStrategy</code> document type is an internal-use-only document type reserved for AppConfig.</p> </note>',
        ),
      ),
    ]),
  ),
  DocumentFormat: v.optional(
    v.intersect([
      DocumentFormatSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specify the document format for the request. The document format can be JSON, YAML, or TEXT. JSON is the default format.',
        ),
      ),
    ]),
  ),
  TargetType: v.optional(
    v.intersect([
      TargetTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specify a target type to define the kinds of resources the document can run on. For example, to run a document on EC2 instances, specify the following value: <code>/AWS::EC2::Instance</code>. If you specify a value of '/' the document can run on all types of resources. If you don't specify a value, the document can't run on any resources. For a list of valid resource types, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html\">Amazon Web Services resource and property types reference</a> in the <i>CloudFormation User Guide</i>. ",
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Optional metadata that you assign to a resource. Tags enable you to categorize a resource in different ways, such as by purpose, owner, or environment. For example, you might want to tag an SSM document to identify the types of targets or the environment where it will run. In this case, you could specify the following key-value pairs:</p> <ul> <li> <p> <code>Key=OS,Value=Windows</code> </p> </li> <li> <p> <code>Key=Environment,Value=Production</code> </p> </li> </ul> <note> <p>To add tags to an existing SSM document, use the <a>AddTagsToResource</a> operation.</p> </note>',
        ),
      ),
    ]),
  ),
})

export type CreateDocumentRequest = v.InferOutput<typeof CreateDocumentRequestSchema>

export const DocumentAlreadyExistsSchema = v.any()

export type DocumentAlreadyExists = v.InferOutput<typeof DocumentAlreadyExistsSchema>

export const MaxDocumentSizeExceededSchema = v.any()

export type MaxDocumentSizeExceeded = v.InferOutput<typeof MaxDocumentSizeExceededSchema>

export const InvalidDocumentContentSchema = v.any()

export type InvalidDocumentContent = v.InferOutput<typeof InvalidDocumentContentSchema>

export const DocumentLimitExceededSchema = v.any()

export type DocumentLimitExceeded = v.InferOutput<typeof DocumentLimitExceededSchema>

export const InvalidDocumentSchemaVersionSchema = v.any()

export type InvalidDocumentSchemaVersion = v.InferOutput<typeof InvalidDocumentSchemaVersionSchema>

export const MaintenanceWindowIdSchema = v.pipe(
  v.string(),
  v.regex(/^mw-[0-9a-f]{17}$/),
  v.codePoints(20),
)

export type MaintenanceWindowId = v.InferOutput<typeof MaintenanceWindowIdSchema>

export const CreateMaintenanceWindowResultSchema = v.partial(
  v.object({
    WindowId: v.intersect([
      MaintenanceWindowIdSchema,
      v.pipe(v.any(), v.description('The ID of the created maintenance window.')),
    ]),
  }),
)

export type CreateMaintenanceWindowResult = v.InferOutput<
  typeof CreateMaintenanceWindowResultSchema
>

export const MaintenanceWindowNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9_\-.]{3,128}$/),
  v.minCodePoints(3),
  v.maxCodePoints(128),
)

export type MaintenanceWindowName = v.InferOutput<typeof MaintenanceWindowNameSchema>

export const MaintenanceWindowDescriptionSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type MaintenanceWindowDescription = v.InferOutput<typeof MaintenanceWindowDescriptionSchema>

export const MaintenanceWindowStringDateTimeSchema = v.string()

export type MaintenanceWindowStringDateTime = v.InferOutput<
  typeof MaintenanceWindowStringDateTimeSchema
>

export const MaintenanceWindowScheduleSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type MaintenanceWindowSchedule = v.InferOutput<typeof MaintenanceWindowScheduleSchema>

export const MaintenanceWindowTimezoneSchema = v.string()

export type MaintenanceWindowTimezone = v.InferOutput<typeof MaintenanceWindowTimezoneSchema>

export const MaintenanceWindowOffsetSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(6),
)

export type MaintenanceWindowOffset = v.InferOutput<typeof MaintenanceWindowOffsetSchema>

export const MaintenanceWindowDurationHoursSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(24),
)

export type MaintenanceWindowDurationHours = v.InferOutput<
  typeof MaintenanceWindowDurationHoursSchema
>

export const MaintenanceWindowCutoffSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(23),
)

export type MaintenanceWindowCutoff = v.InferOutput<typeof MaintenanceWindowCutoffSchema>

export const MaintenanceWindowAllowUnassociatedTargetsSchema = v.boolean()

export type MaintenanceWindowAllowUnassociatedTargets = v.InferOutput<
  typeof MaintenanceWindowAllowUnassociatedTargetsSchema
>

export const ClientTokenSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))

export type ClientToken = v.InferOutput<typeof ClientTokenSchema>

export const CreateMaintenanceWindowRequestSchema = v.object({
  Name: v.intersect([
    MaintenanceWindowNameSchema,
    v.pipe(v.any(), v.description('The name of the maintenance window.')),
  ]),
  Description: v.optional(
    v.intersect([
      MaintenanceWindowDescriptionSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional description for the maintenance window. We recommend specifying a description to help you organize your maintenance windows. ',
        ),
      ),
    ]),
  ),
  StartDate: v.optional(
    v.intersect([
      MaintenanceWindowStringDateTimeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The date and time, in ISO-8601 Extended format, for when you want the maintenance window to become active. <code>StartDate</code> allows you to delay activation of the maintenance window until the specified future date.',
        ),
      ),
    ]),
  ),
  EndDate: v.optional(
    v.intersect([
      MaintenanceWindowStringDateTimeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The date and time, in ISO-8601 Extended format, for when you want the maintenance window to become inactive. <code>EndDate</code> allows you to set a date and time in the future when the maintenance window will no longer run.',
        ),
      ),
    ]),
  ),
  Schedule: v.intersect([
    MaintenanceWindowScheduleSchema,
    v.pipe(
      v.any(),
      v.description(
        'The schedule of the maintenance window in the form of a cron or rate expression.',
      ),
    ),
  ]),
  ScheduleTimezone: v.optional(
    v.intersect([
      MaintenanceWindowTimezoneSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time zone that the scheduled maintenance window executions are based on, in Internet Assigned Numbers Authority (IANA) format. For example: "America/Los_Angeles", "UTC", or "Asia/Seoul". For more information, see the <a href="https://www.iana.org/time-zones">Time Zone Database</a> on the IANA website.',
        ),
      ),
    ]),
  ),
  ScheduleOffset: v.optional(
    v.intersect([
      MaintenanceWindowOffsetSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The number of days to wait after the date and time specified by a cron expression before running the maintenance window.</p> <p>For example, the following cron expression schedules a maintenance window to run on the third Tuesday of every month at 11:30 PM.</p> <p> <code>cron(30 23 ? * TUE#3 *)</code> </p> <p>If the schedule offset is <code>2</code>, the maintenance window won't run until two days later.</p>",
        ),
      ),
    ]),
  ),
  Duration: v.intersect([
    MaintenanceWindowDurationHoursSchema,
    v.pipe(v.any(), v.description('The duration of the maintenance window in hours.')),
  ]),
  Cutoff: v.intersect([
    MaintenanceWindowCutoffSchema,
    v.pipe(
      v.any(),
      v.description(
        'The number of hours before the end of the maintenance window that Amazon Web Services Systems Manager stops scheduling new tasks for execution.',
      ),
    ),
  ]),
  AllowUnassociatedTargets: v.intersect([
    MaintenanceWindowAllowUnassociatedTargetsSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>Enables a maintenance window task to run on managed nodes, even if you haven't registered those nodes as targets. If enabled, then you must specify the unregistered managed nodes (by node ID) when you register a task with the maintenance window.</p> <p>If you don't enable this option, then you must specify previously-registered targets when you register a task with the maintenance window.</p>",
      ),
    ),
  ]),
  ClientToken: v.optional(
    v.intersect([
      ClientTokenSchema,
      v.pipe(v.any(), v.description('User-provided idempotency token.')),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Optional metadata that you assign to a resource. Tags enable you to categorize a resource in different ways, such as by purpose, owner, or environment. For example, you might want to tag a maintenance window to identify the type of tasks it will run, the types of targets, and the environment it will run in. In this case, you could specify the following key-value pairs:</p> <ul> <li> <p> <code>Key=TaskType,Value=AgentUpdate</code> </p> </li> <li> <p> <code>Key=OS,Value=Windows</code> </p> </li> <li> <p> <code>Key=Environment,Value=Production</code> </p> </li> </ul> <note> <p>To add tags to an existing maintenance window, use the <a>AddTagsToResource</a> operation.</p> </note>',
        ),
      ),
    ]),
  ),
})

export type CreateMaintenanceWindowRequest = v.InferOutput<
  typeof CreateMaintenanceWindowRequestSchema
>

export const IdempotentParameterMismatchSchema = v.any()

export type IdempotentParameterMismatch = v.InferOutput<typeof IdempotentParameterMismatchSchema>

export const ResourceLimitExceededExceptionSchema = v.any()

export type ResourceLimitExceededException = v.InferOutput<
  typeof ResourceLimitExceededExceptionSchema
>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const OpsItemArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:(aws[a-zA-Z-]*)?:ssm:[a-z0-9-\.]{0,63}:[0-9]{12}:opsitem.*/),
  v.minCodePoints(20),
  v.maxCodePoints(2048),
)

export type OpsItemArn = v.InferOutput<typeof OpsItemArnSchema>

export const CreateOpsItemResponseSchema = v.partial(
  v.object({
    OpsItemId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ID of the OpsItem.')),
    ]),
    OpsItemArn: v.intersect([
      OpsItemArnSchema,
      v.pipe(v.any(), v.description('The OpsItem Amazon Resource Name (ARN).')),
    ]),
  }),
)

export type CreateOpsItemResponse = v.InferOutput<typeof CreateOpsItemResponseSchema>

export const OpsItemDescriptionSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*\S[\s\S]*/),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type OpsItemDescription = v.InferOutput<typeof OpsItemDescriptionSchema>

export const OpsItemTypeSchema = v.string()

export type OpsItemType = v.InferOutput<typeof OpsItemTypeSchema>

export const OpsItemDataValueStringSchema = v.pipe(v.string(), v.regex(/[\s\S]*\S[\s\S]*/))

export type OpsItemDataValueString = v.InferOutput<typeof OpsItemDataValueStringSchema>

export const OpsItemDataTypeSchema = v.picklist(['SearchableString', 'String'])

export type OpsItemDataType = v.InferOutput<typeof OpsItemDataTypeSchema>

export const OpsItemDataValueSchema = v.pipe(
  v.partial(
    v.object({
      Value: v.intersect([
        OpsItemDataValueStringSchema,
        v.pipe(v.any(), v.description('The value of the OperationalData key.')),
      ]),
      Type: v.intersect([
        OpsItemDataTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of key-value pair. Valid types include <code>SearchableString</code> and <code>String</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An object that defines the value of the key and its type in the OperationalData map.',
  ),
)

export type OpsItemDataValue = v.InferOutput<typeof OpsItemDataValueSchema>

export const OpsItemOperationalDataSchema = v.record(v.string(), OpsItemDataValueSchema)

export type OpsItemOperationalData = v.InferOutput<typeof OpsItemOperationalDataSchema>

export const OpsItemNotificationSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of an Amazon Simple Notification Service (Amazon SNS) topic where notifications are sent when this OpsItem is edited or changed.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A notification about the OpsItem.'),
)

export type OpsItemNotification = v.InferOutput<typeof OpsItemNotificationSchema>

export const OpsItemNotificationsSchema = v.array(OpsItemNotificationSchema)

export type OpsItemNotifications = v.InferOutput<typeof OpsItemNotificationsSchema>

export const OpsItemPrioritySchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5))

export type OpsItemPriority = v.InferOutput<typeof OpsItemPrioritySchema>

export const RelatedOpsItemSchema = v.pipe(
  v.object({
    OpsItemId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ID of an OpsItem related to the current OpsItem.')),
    ]),
  }),
  v.description(
    'An OpsItems that shares something in common with the current OpsItem. For example, related OpsItems can include OpsItems with similar error messages, impacted resources, or statuses for the impacted resource.',
  ),
)

export type RelatedOpsItem = v.InferOutput<typeof RelatedOpsItemSchema>

export const RelatedOpsItemsSchema = v.array(RelatedOpsItemSchema)

export type RelatedOpsItems = v.InferOutput<typeof RelatedOpsItemsSchema>

export const OpsItemSourceSchema = v.pipe(
  v.string(),
  v.regex(/^(?!\s*$).+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type OpsItemSource = v.InferOutput<typeof OpsItemSourceSchema>

export const OpsItemTitleSchema = v.pipe(
  v.string(),
  v.regex(/^(?!\s*$).+/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type OpsItemTitle = v.InferOutput<typeof OpsItemTitleSchema>

export const OpsItemCategorySchema = v.pipe(
  v.string(),
  v.regex(/^(?!\s*$).+/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type OpsItemCategory = v.InferOutput<typeof OpsItemCategorySchema>

export const OpsItemSeveritySchema = v.pipe(
  v.string(),
  v.regex(/^(?!\s*$).+/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type OpsItemSeverity = v.InferOutput<typeof OpsItemSeveritySchema>

export const OpsItemAccountIdSchema = v.pipe(v.string(), v.regex(/^[0-9]{12}$/))

export type OpsItemAccountId = v.InferOutput<typeof OpsItemAccountIdSchema>

export const CreateOpsItemRequestSchema = v.object({
  Description: v.intersect([
    OpsItemDescriptionSchema,
    v.pipe(v.any(), v.description('Information about the OpsItem. ')),
  ]),
  OpsItemType: v.optional(
    v.intersect([
      OpsItemTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The type of OpsItem to create. Systems Manager supports the following types of OpsItems:</p> <ul> <li> <p> <code>/aws/issue</code> </p> <p>This type of OpsItem is used for default OpsItems created by OpsCenter. </p> </li> <li> <p> <code>/aws/changerequest</code> </p> <p>This type of OpsItem is used by Change Manager for reviewing and approving or rejecting change requests. </p> </li> <li> <p> <code>/aws/insights</code> </p> <p>This type of OpsItem is used by OpsCenter for aggregating and reporting on duplicate OpsItems. </p> </li> </ul>',
        ),
      ),
    ]),
  ),
  OperationalData: v.optional(
    v.intersect([
      OpsItemOperationalDataSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Operational data is custom data that provides useful reference details about the OpsItem. For example, you can specify log files, error strings, license keys, troubleshooting tips, or other relevant data. You enter operational data as key-value pairs. The key has a maximum length of 128 characters. The value has a maximum size of 20 KB.</p> <important> <p>Operational data keys <i>can\'t</i> begin with the following: <code>amazon</code>, <code>aws</code>, <code>amzn</code>, <code>ssm</code>, <code>/amazon</code>, <code>/aws</code>, <code>/amzn</code>, <code>/ssm</code>.</p> </important> <p>You can choose to make the data searchable by other users in the account or you can restrict search access. Searchable data means that all users with access to the OpsItem Overview page (as provided by the <a>DescribeOpsItems</a> API operation) can view and search on the specified data. Operational data that isn\'t searchable is only viewable by users who have access to the OpsItem (as provided by the <a>GetOpsItem</a> API operation).</p> <p>Use the <code>/aws/resources</code> key in OperationalData to specify a related resource in the request. Use the <code>/aws/automations</code> key in OperationalData to associate an Automation runbook with the OpsItem. To view Amazon Web Services CLI example commands that use these keys, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/OpsCenter-manually-create-OpsItems.html">Creating OpsItems manually</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
        ),
      ),
    ]),
  ),
  Notifications: v.optional(
    v.intersect([
      OpsItemNotificationsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of an SNS topic where notifications are sent when this OpsItem is edited or changed.',
        ),
      ),
    ]),
  ),
  Priority: v.optional(
    v.intersect([
      OpsItemPrioritySchema,
      v.pipe(
        v.any(),
        v.description(
          'The importance of this OpsItem in relation to other OpsItems in the system.',
        ),
      ),
    ]),
  ),
  RelatedOpsItems: v.optional(
    v.intersect([
      RelatedOpsItemsSchema,
      v.pipe(
        v.any(),
        v.description(
          'One or more OpsItems that share something in common with the current OpsItems. For example, related OpsItems can include OpsItems with similar error messages, impacted resources, or statuses for the impacted resource.',
        ),
      ),
    ]),
  ),
  Source: v.intersect([
    OpsItemSourceSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The origin of the OpsItem, such as Amazon EC2 or Systems Manager.</p> <note> <p>The source name can't contain the following strings: <code>aws</code>, <code>amazon</code>, and <code>amzn</code>. </p> </note>",
      ),
    ),
  ]),
  Title: v.intersect([
    OpsItemTitleSchema,
    v.pipe(
      v.any(),
      v.description(
        'A short heading that describes the nature of the OpsItem and the impacted resource.',
      ),
    ),
  ]),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Optional metadata that you assign to a resource.</p> <p>Tags use a key-value pair. For example:</p> <p> <code>Key=Department,Value=Finance</code> </p> <important> <p>To add tags to a new OpsItem, a user must have IAM permissions for both the <code>ssm:CreateOpsItems</code> operation and the <code>ssm:AddTagsToResource</code> operation. To add tags to an existing OpsItem, use the <a>AddTagsToResource</a> operation.</p> </important>',
        ),
      ),
    ]),
  ),
  Category: v.optional(
    v.intersect([
      OpsItemCategorySchema,
      v.pipe(v.any(), v.description('Specify a category to assign to an OpsItem. ')),
    ]),
  ),
  Severity: v.optional(
    v.intersect([
      OpsItemSeveritySchema,
      v.pipe(v.any(), v.description('Specify a severity to assign to an OpsItem.')),
    ]),
  ),
  ActualStartTime: v.optional(
    v.intersect([
      DateTimeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time a runbook workflow started. Currently reported only for the OpsItem type <code>/aws/changerequest</code>.',
        ),
      ),
    ]),
  ),
  ActualEndTime: v.optional(
    v.intersect([
      DateTimeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time a runbook workflow ended. Currently reported only for the OpsItem type <code>/aws/changerequest</code>.',
        ),
      ),
    ]),
  ),
  PlannedStartTime: v.optional(
    v.intersect([
      DateTimeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time specified in a change request for a runbook workflow to start. Currently supported only for the OpsItem type <code>/aws/changerequest</code>.',
        ),
      ),
    ]),
  ),
  PlannedEndTime: v.optional(
    v.intersect([
      DateTimeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time specified in a change request for a runbook workflow to end. Currently supported only for the OpsItem type <code>/aws/changerequest</code>.',
        ),
      ),
    ]),
  ),
  AccountId: v.optional(
    v.intersect([
      OpsItemAccountIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The target Amazon Web Services account where you want to create an OpsItem. To make this call, your account must be configured to work with OpsItems across accounts. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/OpsCenter-setup.html">Set up OpsCenter</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
        ),
      ),
    ]),
  ),
})

export type CreateOpsItemRequest = v.InferOutput<typeof CreateOpsItemRequestSchema>

export const OpsItemAlreadyExistsExceptionSchema = v.any()

export type OpsItemAlreadyExistsException = v.InferOutput<
  typeof OpsItemAlreadyExistsExceptionSchema
>

export const OpsItemAccessDeniedExceptionSchema = v.any()

export type OpsItemAccessDeniedException = v.InferOutput<typeof OpsItemAccessDeniedExceptionSchema>

export const OpsMetadataArnSchema = v.pipe(
  v.string(),
  v.regex(
    /arn:(aws[a-zA-Z-]*)?:ssm:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:opsmetadata\/([a-zA-Z0-9-_\.\/]*)/,
  ),
  v.minCodePoints(1),
  v.maxCodePoints(1011),
)

export type OpsMetadataArn = v.InferOutput<typeof OpsMetadataArnSchema>

export const CreateOpsMetadataResultSchema = v.partial(
  v.object({
    OpsMetadataArn: v.intersect([
      OpsMetadataArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the OpsMetadata Object or blob created by the call.',
        ),
      ),
    ]),
  }),
)

export type CreateOpsMetadataResult = v.InferOutput<typeof CreateOpsMetadataResultSchema>

export const OpsMetadataResourceIdSchema = v.pipe(
  v.string(),
  v.regex(/^(?!\s*$).+/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type OpsMetadataResourceId = v.InferOutput<typeof OpsMetadataResourceIdSchema>

export const MetadataValueStringSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(4096),
)

export type MetadataValueString = v.InferOutput<typeof MetadataValueStringSchema>

export const MetadataValueSchema = v.pipe(
  v.partial(
    v.object({
      Value: v.intersect([
        MetadataValueStringSchema,
        v.pipe(
          v.any(),
          v.description('Metadata value to assign to an Application Manager application.'),
        ),
      ]),
    }),
  ),
  v.description('Metadata to assign to an Application Manager application.'),
)

export type MetadataValue = v.InferOutput<typeof MetadataValueSchema>

export const MetadataMapSchema = v.record(v.string(), MetadataValueSchema)

export type MetadataMap = v.InferOutput<typeof MetadataMapSchema>

export const CreateOpsMetadataRequestSchema = v.object({
  ResourceId: v.intersect([
    OpsMetadataResourceIdSchema,
    v.pipe(v.any(), v.description('A resource ID for a new Application Manager application.')),
  ]),
  Metadata: v.optional(
    v.intersect([
      MetadataMapSchema,
      v.pipe(v.any(), v.description('Metadata for a new Application Manager application. ')),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Optional metadata that you assign to a resource. You can specify a maximum of five tags for an OpsMetadata object. Tags enable you to categorize a resource in different ways, such as by purpose, owner, or environment. For example, you might want to tag an OpsMetadata object to identify an environment or target Amazon Web Services Region. In this case, you could specify the following key-value pairs:</p> <ul> <li> <p> <code>Key=Environment,Value=Production</code> </p> </li> <li> <p> <code>Key=Region,Value=us-east-2</code> </p> </li> </ul>',
        ),
      ),
    ]),
  ),
})

export type CreateOpsMetadataRequest = v.InferOutput<typeof CreateOpsMetadataRequestSchema>

export const OpsMetadataAlreadyExistsExceptionSchema = v.any()

export type OpsMetadataAlreadyExistsException = v.InferOutput<
  typeof OpsMetadataAlreadyExistsExceptionSchema
>

export const OpsMetadataTooManyUpdatesExceptionSchema = v.any()

export type OpsMetadataTooManyUpdatesException = v.InferOutput<
  typeof OpsMetadataTooManyUpdatesExceptionSchema
>

export const OpsMetadataInvalidArgumentExceptionSchema = v.any()

export type OpsMetadataInvalidArgumentException = v.InferOutput<
  typeof OpsMetadataInvalidArgumentExceptionSchema
>

export const OpsMetadataLimitExceededExceptionSchema = v.any()

export type OpsMetadataLimitExceededException = v.InferOutput<
  typeof OpsMetadataLimitExceededExceptionSchema
>

export const BaselineIdSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9_\-:\/]{20,128}$/),
  v.minCodePoints(20),
  v.maxCodePoints(128),
)

export type BaselineId = v.InferOutput<typeof BaselineIdSchema>

export const CreatePatchBaselineResultSchema = v.partial(
  v.object({
    BaselineId: v.intersect([
      BaselineIdSchema,
      v.pipe(v.any(), v.description('The ID of the created patch baseline.')),
    ]),
  }),
)

export type CreatePatchBaselineResult = v.InferOutput<typeof CreatePatchBaselineResultSchema>

export const OperatingSystemSchema = v.picklist([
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

export type OperatingSystem = v.InferOutput<typeof OperatingSystemSchema>

export const BaselineNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9_\-.]{3,128}$/),
  v.minCodePoints(3),
  v.maxCodePoints(128),
)

export type BaselineName = v.InferOutput<typeof BaselineNameSchema>

export const PatchFilterKeySchema = v.picklist([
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

export type PatchFilterKey = v.InferOutput<typeof PatchFilterKeySchema>

export const PatchFilterValueSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))

export type PatchFilterValue = v.InferOutput<typeof PatchFilterValueSchema>

export const PatchFilterValueListSchema = v.pipe(
  v.array(PatchFilterValueSchema),
  v.minLength(1),
  v.maxLength(20),
)

export type PatchFilterValueList = v.InferOutput<typeof PatchFilterValueListSchema>

export const PatchFilterSchema = v.pipe(
  v.object({
    Key: v.intersect([
      PatchFilterKeySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The key for the filter.</p> <p>Run the <a>DescribePatchProperties</a> command to view lists of valid keys for each operating system type.</p>',
        ),
      ),
    ]),
    Values: v.intersect([
      PatchFilterValueListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The value for the filter key.</p> <p>Run the <a>DescribePatchProperties</a> command to view lists of valid values for each key based on operating system type.</p>',
        ),
      ),
    ]),
  }),
  v.description(
    '<p> Defines which patches should be included in a patch baseline.</p> <p>A patch filter consists of a key and a set of values. The filter key is a patch property. For example, the available filter keys for <code>WINDOWS</code> are <code>PATCH_SET</code>, <code>PRODUCT</code>, <code>PRODUCT_FAMILY</code>, <code>CLASSIFICATION</code>, and <code>MSRC_SEVERITY</code>.</p> <p>The filter values define a matching criterion for the patch property indicated by the key. For example, if the filter key is <code>PRODUCT</code> and the filter values are <code>["Office 2013", "Office 2016"]</code>, then the filter accepts all patches where product name is either "Office 2013" or "Office 2016". The filter values can be exact values for the patch property given as a key, or a wildcard (*), which matches all values.</p> <p>You can view lists of valid values for the patch properties by running the <code>DescribePatchProperties</code> command. For information about which patch properties can be used with each major operating system, see <a>DescribePatchProperties</a>.</p>',
  ),
)

export type PatchFilter = v.InferOutput<typeof PatchFilterSchema>

export const PatchFilterListSchema = v.pipe(
  v.array(PatchFilterSchema),
  v.minLength(0),
  v.maxLength(4),
)

export type PatchFilterList = v.InferOutput<typeof PatchFilterListSchema>

export const PatchFilterGroupSchema = v.pipe(
  v.object({
    PatchFilters: v.intersect([
      PatchFilterListSchema,
      v.pipe(v.any(), v.description('The set of patch filters that make up the group.')),
    ]),
  }),
  v.description('A set of patch filters, typically used for approval rules.'),
)

export type PatchFilterGroup = v.InferOutput<typeof PatchFilterGroupSchema>

export const PatchComplianceLevelSchema = v.picklist([
  'CRITICAL',
  'HIGH',
  'MEDIUM',
  'LOW',
  'INFORMATIONAL',
  'UNSPECIFIED',
])

export type PatchComplianceLevel = v.InferOutput<typeof PatchComplianceLevelSchema>

export const ApproveAfterDaysSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(360),
)

export type ApproveAfterDays = v.InferOutput<typeof ApproveAfterDaysSchema>

export const PatchStringDateTimeSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10))

export type PatchStringDateTime = v.InferOutput<typeof PatchStringDateTimeSchema>

export const PatchRuleSchema = v.pipe(
  v.object({
    PatchFilterGroup: v.intersect([
      PatchFilterGroupSchema,
      v.pipe(
        v.any(),
        v.description('The patch filter group that defines the criteria for the rule.'),
      ),
    ]),
    ComplianceLevel: v.optional(
      v.intersect([
        PatchComplianceLevelSchema,
        v.pipe(
          v.any(),
          v.description(
            'A compliance severity level for all approved patches in a patch baseline.',
          ),
        ),
      ]),
    ),
    ApproveAfterDays: v.optional(
      v.intersect([
        ApproveAfterDaysSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of days after the release date of each patch matched by the rule that the patch is marked as approved in the patch baseline. For example, a value of <code>7</code> means that patches are approved seven days after they are released. Not supported on Debian Server or Ubuntu Server.',
          ),
        ),
      ]),
    ),
    ApproveUntilDate: v.optional(
      v.intersect([
        PatchStringDateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The cutoff date for auto approval of released patches. Any patches released on or before this date are installed automatically. Not supported on Debian Server or Ubuntu Server.</p> <p>Enter dates in the format <code>YYYY-MM-DD</code>. For example, <code>2021-12-31</code>.</p>',
          ),
        ),
      ]),
    ),
    EnableNonSecurity: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'For managed nodes identified by the approval rule filters, enables a patch baseline to apply non-security updates available in the specified repository. The default value is <code>false</code>. Applies to Linux managed nodes only.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Defines an approval rule for a patch baseline.'),
)

export type PatchRule = v.InferOutput<typeof PatchRuleSchema>

export const PatchRuleListSchema = v.pipe(v.array(PatchRuleSchema), v.minLength(0), v.maxLength(10))

export type PatchRuleList = v.InferOutput<typeof PatchRuleListSchema>

export const PatchRuleGroupSchema = v.pipe(
  v.object({
    PatchRules: v.intersect([
      PatchRuleListSchema,
      v.pipe(v.any(), v.description('The rules that make up the rule group.')),
    ]),
  }),
  v.description('A set of rules defining the approval rules for a patch baseline.'),
)

export type PatchRuleGroup = v.InferOutput<typeof PatchRuleGroupSchema>

export const PatchIdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))

export type PatchId = v.InferOutput<typeof PatchIdSchema>

export const PatchIdListSchema = v.pipe(v.array(PatchIdSchema), v.minLength(0), v.maxLength(50))

export type PatchIdList = v.InferOutput<typeof PatchIdListSchema>

export const PatchActionSchema = v.picklist(['ALLOW_AS_DEPENDENCY', 'BLOCK'])

export type PatchAction = v.InferOutput<typeof PatchActionSchema>

export const BaselineDescriptionSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type BaselineDescription = v.InferOutput<typeof BaselineDescriptionSchema>

export const PatchSourceNameSchema = v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_\-.]{3,50}$/))

export type PatchSourceName = v.InferOutput<typeof PatchSourceNameSchema>

export const PatchSourceProductSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type PatchSourceProduct = v.InferOutput<typeof PatchSourceProductSchema>

export const PatchSourceProductListSchema = v.pipe(
  v.array(PatchSourceProductSchema),
  v.minLength(1),
  v.maxLength(20),
)

export type PatchSourceProductList = v.InferOutput<typeof PatchSourceProductListSchema>

export const PatchSourceConfigurationSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type PatchSourceConfiguration = v.InferOutput<typeof PatchSourceConfigurationSchema>

export const PatchSourceSchema = v.pipe(
  v.object({
    Name: v.intersect([
      PatchSourceNameSchema,
      v.pipe(v.any(), v.description('The name specified to identify the patch source.')),
    ]),
    Products: v.intersect([
      PatchSourceProductListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The specific operating system versions a patch repository applies to, such as "Ubuntu16.04", "AmazonLinux2016.09", "RedhatEnterpriseLinux7.2" or "Suse12.7". For lists of supported product values, see <a>PatchFilter</a>.',
        ),
      ),
    ]),
    Configuration: v.intersect([
      PatchSourceConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The value of the yum repo configuration. For example:</p> <p> <code>[main]</code> </p> <p> <code>name=MyCustomRepository</code> </p> <p> <code>baseurl=https://my-custom-repository</code> </p> <p> <code>enabled=1</code> </p> <note> <p>For information about other options available for your yum repository configuration, see <a href="https://man7.org/linux/man-pages/man5/dnf.conf.5.html">dnf.conf(5)</a>.</p> </note>',
        ),
      ),
    ]),
  }),
  v.description(
    'Information about the patches to use to update the managed nodes, including target operating systems and source repository. Applies to Linux managed nodes only.',
  ),
)

export type PatchSource = v.InferOutput<typeof PatchSourceSchema>

export const PatchSourceListSchema = v.pipe(
  v.array(PatchSourceSchema),
  v.minLength(0),
  v.maxLength(20),
)

export type PatchSourceList = v.InferOutput<typeof PatchSourceListSchema>

export const CreatePatchBaselineRequestSchema = v.object({
  OperatingSystem: v.optional(
    v.intersect([
      OperatingSystemSchema,
      v.pipe(
        v.any(),
        v.description(
          'Defines the operating system the patch baseline applies to. The default value is <code>WINDOWS</code>.',
        ),
      ),
    ]),
  ),
  Name: v.intersect([
    BaselineNameSchema,
    v.pipe(v.any(), v.description('The name of the patch baseline.')),
  ]),
  GlobalFilters: v.optional(
    v.intersect([
      PatchFilterGroupSchema,
      v.pipe(
        v.any(),
        v.description('A set of global filters used to include patches in the baseline.'),
      ),
    ]),
  ),
  ApprovalRules: v.optional(
    v.intersect([
      PatchRuleGroupSchema,
      v.pipe(v.any(), v.description('A set of rules used to include patches in the baseline.')),
    ]),
  ),
  ApprovedPatches: v.optional(
    v.intersect([
      PatchIdListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A list of explicitly approved patches for the baseline.</p> <p>For information about accepted formats for lists of approved patches and rejected patches, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager-approved-rejected-package-name-formats.html">About package name formats for approved and rejected patch lists</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
        ),
      ),
    ]),
  ),
  ApprovedPatchesComplianceLevel: v.optional(
    v.intersect([
      PatchComplianceLevelSchema,
      v.pipe(
        v.any(),
        v.description(
          'Defines the compliance level for approved patches. When an approved patch is reported as missing, this value describes the severity of the compliance violation. The default value is <code>UNSPECIFIED</code>.',
        ),
      ),
    ]),
  ),
  ApprovedPatchesEnableNonSecurity: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether the list of approved patches includes non-security updates that should be applied to the managed nodes. The default value is <code>false</code>. Applies to Linux managed nodes only.',
        ),
      ),
    ]),
  ),
  RejectedPatches: v.optional(
    v.intersect([
      PatchIdListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A list of explicitly rejected patches for the baseline.</p> <p>For information about accepted formats for lists of approved patches and rejected patches, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager-approved-rejected-package-name-formats.html">About package name formats for approved and rejected patch lists</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
        ),
      ),
    ]),
  ),
  RejectedPatchesAction: v.optional(
    v.intersect([
      PatchActionSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The action for Patch Manager to take on patches included in the <code>RejectedPackages</code> list.</p> <ul> <li> <p> <b> <code>ALLOW_AS_DEPENDENCY</code> </b>: A package in the <code>Rejected</code> patches list is installed only if it is a dependency of another package. It is considered compliant with the patch baseline, and its status is reported as <code>InstalledOther</code>. This is the default action if no option is specified.</p> </li> <li> <p> <b> <code>BLOCK</code> </b>: Packages in the <code>RejectedPatches</code> list, and packages that include them as dependencies, aren't installed under any circumstances. If a package was installed before it was added to the Rejected patches list, it is considered non-compliant with the patch baseline, and its status is reported as <code>InstalledRejected</code>.</p> </li> </ul>",
        ),
      ),
    ]),
  ),
  Description: v.optional(
    v.intersect([
      BaselineDescriptionSchema,
      v.pipe(v.any(), v.description('A description of the patch baseline.')),
    ]),
  ),
  Sources: v.optional(
    v.intersect([
      PatchSourceListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Information about the patches to use to update the managed nodes, including target operating systems and source repositories. Applies to Linux managed nodes only.',
        ),
      ),
    ]),
  ),
  ClientToken: v.optional(
    v.intersect([
      ClientTokenSchema,
      v.pipe(v.any(), v.description('User-provided idempotency token.')),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Optional metadata that you assign to a resource. Tags enable you to categorize a resource in different ways, such as by purpose, owner, or environment. For example, you might want to tag a patch baseline to identify the severity level of patches it specifies and the operating system family it applies to. In this case, you could specify the following key-value pairs:</p> <ul> <li> <p> <code>Key=PatchSeverity,Value=Critical</code> </p> </li> <li> <p> <code>Key=OS,Value=Windows</code> </p> </li> </ul> <note> <p>To add tags to an existing patch baseline, use the <a>AddTagsToResource</a> operation.</p> </note>',
        ),
      ),
    ]),
  ),
})

export type CreatePatchBaselineRequest = v.InferOutput<typeof CreatePatchBaselineRequestSchema>

export const CreateResourceDataSyncResultSchema = v.partial(v.object({}))

export type CreateResourceDataSyncResult = v.InferOutput<typeof CreateResourceDataSyncResultSchema>

export const ResourceDataSyncNameSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type ResourceDataSyncName = v.InferOutput<typeof ResourceDataSyncNameSchema>

export const ResourceDataSyncS3BucketNameSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type ResourceDataSyncS3BucketName = v.InferOutput<typeof ResourceDataSyncS3BucketNameSchema>

export const ResourceDataSyncS3PrefixSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type ResourceDataSyncS3Prefix = v.InferOutput<typeof ResourceDataSyncS3PrefixSchema>

export const ResourceDataSyncS3FormatSchema = v.literal('JsonSerDe')

export type ResourceDataSyncS3Format = v.InferOutput<typeof ResourceDataSyncS3FormatSchema>

export const ResourceDataSyncS3RegionSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type ResourceDataSyncS3Region = v.InferOutput<typeof ResourceDataSyncS3RegionSchema>

export const ResourceDataSyncAWSKMSKeyARNSchema = v.pipe(
  v.string(),
  v.regex(/arn:.*/),
  v.minCodePoints(1),
  v.maxCodePoints(512),
)

export type ResourceDataSyncAWSKMSKeyARN = v.InferOutput<typeof ResourceDataSyncAWSKMSKeyARNSchema>

export const ResourceDataSyncDestinationDataSharingTypeSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type ResourceDataSyncDestinationDataSharingType = v.InferOutput<
  typeof ResourceDataSyncDestinationDataSharingTypeSchema
>

export const ResourceDataSyncDestinationDataSharingSchema = v.pipe(
  v.partial(
    v.object({
      DestinationDataSharingType: v.intersect([
        ResourceDataSyncDestinationDataSharingTypeSchema,
        v.pipe(
          v.any(),
          v.description('The sharing data type. Only <code>Organization</code> is supported.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Synchronize Amazon Web Services Systems Manager Inventory data from multiple Amazon Web Services accounts defined in Organizations to a centralized Amazon S3 bucket. Data is synchronized to individual key prefixes in the central bucket. Each key prefix represents a different Amazon Web Services account ID.',
  ),
)

export type ResourceDataSyncDestinationDataSharing = v.InferOutput<
  typeof ResourceDataSyncDestinationDataSharingSchema
>

export const ResourceDataSyncS3DestinationSchema = v.pipe(
  v.object({
    BucketName: v.intersect([
      ResourceDataSyncS3BucketNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the S3 bucket where the aggregated data is stored.'),
      ),
    ]),
    Prefix: v.optional(
      v.intersect([
        ResourceDataSyncS3PrefixSchema,
        v.pipe(v.any(), v.description('An Amazon S3 prefix for the bucket.')),
      ]),
    ),
    SyncFormat: v.intersect([
      ResourceDataSyncS3FormatSchema,
      v.pipe(
        v.any(),
        v.description(
          'A supported sync format. The following format is currently supported: JsonSerDe',
        ),
      ),
    ]),
    Region: v.intersect([
      ResourceDataSyncS3RegionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services Region with the S3 bucket targeted by the resource data sync.',
        ),
      ),
    ]),
    AWSKMSKeyARN: v.optional(
      v.intersect([
        ResourceDataSyncAWSKMSKeyARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of an encryption key for a destination in Amazon S3. Must belong to the same Region as the destination S3 bucket.',
          ),
        ),
      ]),
    ),
    DestinationDataSharing: v.optional(
      v.intersect([
        ResourceDataSyncDestinationDataSharingSchema,
        v.pipe(
          v.any(),
          v.description(
            'Enables destination data sharing. By default, this field is <code>null</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Information about the target S3 bucket for the resource data sync.'),
)

export type ResourceDataSyncS3Destination = v.InferOutput<
  typeof ResourceDataSyncS3DestinationSchema
>

export const ResourceDataSyncTypeSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type ResourceDataSyncType = v.InferOutput<typeof ResourceDataSyncTypeSchema>

export const ResourceDataSyncSourceTypeSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type ResourceDataSyncSourceType = v.InferOutput<typeof ResourceDataSyncSourceTypeSchema>

export const ResourceDataSyncOrganizationSourceTypeSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type ResourceDataSyncOrganizationSourceType = v.InferOutput<
  typeof ResourceDataSyncOrganizationSourceTypeSchema
>

export const ResourceDataSyncOrganizationalUnitIdSchema = v.pipe(
  v.string(),
  v.regex(/^ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type ResourceDataSyncOrganizationalUnitId = v.InferOutput<
  typeof ResourceDataSyncOrganizationalUnitIdSchema
>

export const ResourceDataSyncOrganizationalUnitSchema = v.pipe(
  v.partial(
    v.object({
      OrganizationalUnitId: v.intersect([
        ResourceDataSyncOrganizationalUnitIdSchema,
        v.pipe(v.any(), v.description('The Organizations unit ID data source for the sync.')),
      ]),
    }),
  ),
  v.description('The Organizations organizational unit data source for the sync.'),
)

export type ResourceDataSyncOrganizationalUnit = v.InferOutput<
  typeof ResourceDataSyncOrganizationalUnitSchema
>

export const ResourceDataSyncOrganizationalUnitListSchema = v.pipe(
  v.array(ResourceDataSyncOrganizationalUnitSchema),
  v.minLength(1),
  v.maxLength(1000),
)

export type ResourceDataSyncOrganizationalUnitList = v.InferOutput<
  typeof ResourceDataSyncOrganizationalUnitListSchema
>

export const ResourceDataSyncAwsOrganizationsSourceSchema = v.pipe(
  v.object({
    OrganizationSourceType: v.intersect([
      ResourceDataSyncOrganizationSourceTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'If an Amazon Web Services organization is present, this is either <code>OrganizationalUnits</code> or <code>EntireOrganization</code>. For <code>OrganizationalUnits</code>, the data is aggregated from a set of organization units. For <code>EntireOrganization</code>, the data is aggregated from the entire Amazon Web Services organization.',
        ),
      ),
    ]),
    OrganizationalUnits: v.optional(
      v.intersect([
        ResourceDataSyncOrganizationalUnitListSchema,
        v.pipe(
          v.any(),
          v.description('The Organizations organization units included in the sync.'),
        ),
      ]),
    ),
  }),
  v.description(
    "Information about the <code>AwsOrganizationsSource</code> resource data sync source. A sync source of this type can synchronize data from Organizations or, if an Amazon Web Services organization isn't present, from multiple Amazon Web Services Regions.",
  ),
)

export type ResourceDataSyncAwsOrganizationsSource = v.InferOutput<
  typeof ResourceDataSyncAwsOrganizationsSourceSchema
>

export const ResourceDataSyncSourceRegionSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type ResourceDataSyncSourceRegion = v.InferOutput<typeof ResourceDataSyncSourceRegionSchema>

export const ResourceDataSyncSourceRegionListSchema = v.array(ResourceDataSyncSourceRegionSchema)

export type ResourceDataSyncSourceRegionList = v.InferOutput<
  typeof ResourceDataSyncSourceRegionListSchema
>

export const ResourceDataSyncIncludeFutureRegionsSchema = v.boolean()

export type ResourceDataSyncIncludeFutureRegions = v.InferOutput<
  typeof ResourceDataSyncIncludeFutureRegionsSchema
>

export const ResourceDataSyncEnableAllOpsDataSourcesSchema = v.boolean()

export type ResourceDataSyncEnableAllOpsDataSources = v.InferOutput<
  typeof ResourceDataSyncEnableAllOpsDataSourcesSchema
>

export const ResourceDataSyncSourceSchema = v.pipe(
  v.object({
    SourceType: v.intersect([
      ResourceDataSyncSourceTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of data source for the resource data sync. <code>SourceType</code> is either <code>AwsOrganizations</code> (if an organization is present in Organizations) or <code>SingleAccountMultiRegions</code>.',
        ),
      ),
    ]),
    AwsOrganizationsSource: v.optional(
      v.intersect([
        ResourceDataSyncAwsOrganizationsSourceSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the <code>AwsOrganizationsSource</code> resource data sync source. A sync source of this type can synchronize data from Organizations.',
          ),
        ),
      ]),
    ),
    SourceRegions: v.intersect([
      ResourceDataSyncSourceRegionListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>SyncSource</code> Amazon Web Services Regions included in the resource data sync.',
        ),
      ),
    ]),
    IncludeFutureRegions: v.optional(
      v.intersect([
        ResourceDataSyncIncludeFutureRegionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether to automatically synchronize and aggregate data from new Amazon Web Services Regions when those Regions come online.',
          ),
        ),
      ]),
    ),
    EnableAllOpsDataSources: v.optional(
      v.intersect([
        ResourceDataSyncEnableAllOpsDataSourcesSchema,
        v.pipe(
          v.any(),
          v.description(
            'When you create a resource data sync, if you choose one of the Organizations options, then Systems Manager automatically enables all OpsData sources in the selected Amazon Web Services Regions for all Amazon Web Services accounts in your organization (or in the selected organization units). For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/Explorer-resouce-data-sync-multiple-accounts-and-regions.html">About multiple account and Region resource data syncs</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Information about the source of the data included in the resource data sync.'),
)

export type ResourceDataSyncSource = v.InferOutput<typeof ResourceDataSyncSourceSchema>

export const CreateResourceDataSyncRequestSchema = v.object({
  SyncName: v.intersect([
    ResourceDataSyncNameSchema,
    v.pipe(v.any(), v.description('A name for the configuration.')),
  ]),
  S3Destination: v.optional(
    v.intersect([
      ResourceDataSyncS3DestinationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Amazon S3 configuration details for the sync. This parameter is required if the <code>SyncType</code> value is SyncToDestination.',
        ),
      ),
    ]),
  ),
  SyncType: v.optional(
    v.intersect([
      ResourceDataSyncTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specify <code>SyncToDestination</code> to create a resource data sync that synchronizes data to an S3 bucket for Inventory. If you specify <code>SyncToDestination</code>, you must provide a value for <code>S3Destination</code>. Specify <code>SyncFromSource</code> to synchronize data from a single account and multiple Regions, or multiple Amazon Web Services accounts and Amazon Web Services Regions, as listed in Organizations for Explorer. If you specify <code>SyncFromSource</code>, you must provide a value for <code>SyncSource</code>. The default value is <code>SyncToDestination</code>.',
        ),
      ),
    ]),
  ),
  SyncSource: v.optional(
    v.intersect([
      ResourceDataSyncSourceSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specify information about the data sources to synchronize. This parameter is required if the <code>SyncType</code> value is SyncFromSource.',
        ),
      ),
    ]),
  ),
})

export type CreateResourceDataSyncRequest = v.InferOutput<
  typeof CreateResourceDataSyncRequestSchema
>

export const ResourceDataSyncCountExceededExceptionSchema = v.any()

export type ResourceDataSyncCountExceededException = v.InferOutput<
  typeof ResourceDataSyncCountExceededExceptionSchema
>

export const ResourceDataSyncAlreadyExistsExceptionSchema = v.any()

export type ResourceDataSyncAlreadyExistsException = v.InferOutput<
  typeof ResourceDataSyncAlreadyExistsExceptionSchema
>

export const ResourceDataSyncInvalidConfigurationExceptionSchema = v.any()

export type ResourceDataSyncInvalidConfigurationException = v.InferOutput<
  typeof ResourceDataSyncInvalidConfigurationExceptionSchema
>

export const DeleteActivationResultSchema = v.partial(v.object({}))

export type DeleteActivationResult = v.InferOutput<typeof DeleteActivationResultSchema>

export const DeleteActivationRequestSchema = v.object({
  ActivationId: v.intersect([
    ActivationIdSchema,
    v.pipe(v.any(), v.description('The ID of the activation that you want to delete.')),
  ]),
})

export type DeleteActivationRequest = v.InferOutput<typeof DeleteActivationRequestSchema>

export const InvalidActivationIdSchema = v.any()

export type InvalidActivationId = v.InferOutput<typeof InvalidActivationIdSchema>

export const InvalidActivationSchema = v.any()

export type InvalidActivation = v.InferOutput<typeof InvalidActivationSchema>

export const DeleteAssociationResultSchema = v.partial(v.object({}))

export type DeleteAssociationResult = v.InferOutput<typeof DeleteAssociationResultSchema>

export const DeleteAssociationRequestSchema = v.partial(
  v.object({
    Name: v.intersect([
      DocumentARNSchema,
      v.pipe(v.any(), v.description('The name of the SSM document.')),
    ]),
    InstanceId: v.intersect([
      InstanceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The managed node ID.</p> <note> <p> <code>InstanceId</code> has been deprecated. To specify a managed node ID for an association, use the <code>Targets</code> parameter. Requests that include the parameter <code>InstanceID</code> with Systems Manager documents (SSM documents) that use schema version 2.0 or later will fail. In addition, if you use the parameter <code>InstanceId</code>, you can't use the parameters <code>AssociationName</code>, <code>DocumentVersion</code>, <code>MaxErrors</code>, <code>MaxConcurrency</code>, <code>OutputLocation</code>, or <code>ScheduleExpression</code>. To use these parameters, you must use the <code>Targets</code> parameter.</p> </note>",
        ),
      ),
    ]),
    AssociationId: v.intersect([
      AssociationIdSchema,
      v.pipe(v.any(), v.description('The association ID that you want to delete.')),
    ]),
  }),
)

export type DeleteAssociationRequest = v.InferOutput<typeof DeleteAssociationRequestSchema>

export const AssociationDoesNotExistSchema = v.any()

export type AssociationDoesNotExist = v.InferOutput<typeof AssociationDoesNotExistSchema>

export const DeleteDocumentResultSchema = v.partial(v.object({}))

export type DeleteDocumentResult = v.InferOutput<typeof DeleteDocumentResultSchema>

export const DeleteDocumentRequestSchema = v.object({
  Name: v.intersect([
    DocumentNameSchema,
    v.pipe(v.any(), v.description('The name of the document.')),
  ]),
  DocumentVersion: v.optional(
    v.intersect([
      DocumentVersionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The version of the document that you want to delete. If not provided, all versions of the document are deleted.',
        ),
      ),
    ]),
  ),
  VersionName: v.optional(
    v.intersect([
      DocumentVersionNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The version name of the document that you want to delete. If not provided, all versions of the document are deleted.',
        ),
      ),
    ]),
  ),
  Force: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Some SSM document types require that you specify a <code>Force</code> flag before you can delete the document. For example, you must specify a <code>Force</code> flag to delete a document of type <code>ApplicationConfigurationSchema</code>. You can restrict access to the <code>Force</code> flag in an Identity and Access Management (IAM) policy.',
        ),
      ),
    ]),
  ),
})

export type DeleteDocumentRequest = v.InferOutput<typeof DeleteDocumentRequestSchema>

export const InvalidDocumentOperationSchema = v.any()

export type InvalidDocumentOperation = v.InferOutput<typeof InvalidDocumentOperationSchema>

export const AssociatedInstancesSchema = v.any()

export type AssociatedInstances = v.InferOutput<typeof AssociatedInstancesSchema>

export const UUIDSchema = v.pipe(
  v.string(),
  v.regex(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/),
)

export type UUID = v.InferOutput<typeof UUIDSchema>

export const InventoryItemTypeNameSchema = v.pipe(
  v.string(),
  v.regex(/^(AWS|Custom):.*$/),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type InventoryItemTypeName = v.InferOutput<typeof InventoryItemTypeNameSchema>

export const TotalCountSchema = v.pipe(v.number(), v.integer())

export type TotalCount = v.InferOutput<typeof TotalCountSchema>

export const RemainingCountSchema = v.pipe(v.number(), v.integer())

export type RemainingCount = v.InferOutput<typeof RemainingCountSchema>

export const InventoryItemSchemaVersionSchema = v.pipe(
  v.string(),
  v.regex(/^([0-9]{1,6})(\.[0-9]{1,6})$/),
)

export type InventoryItemSchemaVersion = v.InferOutput<typeof InventoryItemSchemaVersionSchema>

export const ResourceCountSchema = v.pipe(v.number(), v.integer())

export type ResourceCount = v.InferOutput<typeof ResourceCountSchema>

export const InventoryDeletionSummaryItemSchema = v.pipe(
  v.partial(
    v.object({
      Version: v.intersect([
        InventoryItemSchemaVersionSchema,
        v.pipe(v.any(), v.description('The inventory type version.')),
      ]),
      Count: v.intersect([
        ResourceCountSchema,
        v.pipe(v.any(), v.description('A count of the number of deleted items.')),
      ]),
      RemainingCount: v.intersect([
        RemainingCountSchema,
        v.pipe(v.any(), v.description('The remaining number of items to delete.')),
      ]),
    }),
  ),
  v.description(
    'Either a count, remaining count, or a version number in a delete inventory summary.',
  ),
)

export type InventoryDeletionSummaryItem = v.InferOutput<typeof InventoryDeletionSummaryItemSchema>

export const InventoryDeletionSummaryItemsSchema = v.array(InventoryDeletionSummaryItemSchema)

export type InventoryDeletionSummaryItems = v.InferOutput<
  typeof InventoryDeletionSummaryItemsSchema
>

export const InventoryDeletionSummarySchema = v.pipe(
  v.partial(
    v.object({
      TotalCount: v.intersect([
        TotalCountSchema,
        v.pipe(
          v.any(),
          v.description(
            "The total number of items to delete. This count doesn't change during the delete operation.",
          ),
        ),
      ]),
      RemainingCount: v.intersect([
        RemainingCountSchema,
        v.pipe(v.any(), v.description('Remaining number of items to delete.')),
      ]),
      SummaryItems: v.intersect([
        InventoryDeletionSummaryItemsSchema,
        v.pipe(v.any(), v.description('A list of counts and versions for deleted items.')),
      ]),
    }),
  ),
  v.description('Information about the delete operation.'),
)

export type InventoryDeletionSummary = v.InferOutput<typeof InventoryDeletionSummarySchema>

export const DeleteInventoryResultSchema = v.partial(
  v.object({
    DeletionId: v.intersect([
      UUIDSchema,
      v.pipe(
        v.any(),
        v.description(
          'Every <code>DeleteInventory</code> operation is assigned a unique ID. This option returns a unique ID. You can use this ID to query the status of a delete operation. This option is useful for ensuring that a delete operation has completed before you begin other operations. ',
        ),
      ),
    ]),
    TypeName: v.intersect([
      InventoryItemTypeNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the inventory data type specified in the request.'),
      ),
    ]),
    DeletionSummary: v.intersect([
      InventoryDeletionSummarySchema,
      v.pipe(
        v.any(),
        v.description(
          'A summary of the delete operation. For more information about this summary, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-inventory-custom.html#sysman-inventory-delete-summary">Deleting custom inventory</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
        ),
      ),
    ]),
  }),
)

export type DeleteInventoryResult = v.InferOutput<typeof DeleteInventoryResultSchema>

export const InventorySchemaDeleteOptionSchema = v.picklist(['DisableSchema', 'DeleteSchema'])

export type InventorySchemaDeleteOption = v.InferOutput<typeof InventorySchemaDeleteOptionSchema>

export const DryRunSchema = v.boolean()

export type DryRun = v.InferOutput<typeof DryRunSchema>

export const DeleteInventoryRequestSchema = v.object({
  TypeName: v.intersect([
    InventoryItemTypeNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the custom inventory type for which you want to delete either all previously collected data or the inventory type itself. ',
      ),
    ),
  ]),
  SchemaDeleteOption: v.optional(
    v.intersect([
      InventorySchemaDeleteOptionSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Use the <code>SchemaDeleteOption</code> to delete a custom inventory type (schema). If you don't choose this option, the system only deletes existing inventory data associated with the custom inventory type. Choose one of the following options:</p> <p>DisableSchema: If you choose this option, the system ignores all inventory data for the specified version, and any earlier versions. To enable this schema again, you must call the <code>PutInventory</code> operation for a version greater than the disabled version.</p> <p>DeleteSchema: This option deletes the specified custom type from the Inventory service. You can recreate the schema later, if you want.</p>",
        ),
      ),
    ]),
  ),
  DryRun: v.optional(
    v.intersect([
      DryRunSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use this option to view a summary of the deletion request without deleting any data or the data type. This option is useful when you only want to understand what will be deleted. Once you validate that the data to be deleted is what you intend to delete, you can run the same command without specifying the <code>DryRun</code> option.',
        ),
      ),
    ]),
  ),
  ClientToken: v.optional(
    v.intersect([UUIDSchema, v.pipe(v.any(), v.description('User-provided idempotency token.'))]),
  ),
})

export type DeleteInventoryRequest = v.InferOutput<typeof DeleteInventoryRequestSchema>

export const InvalidTypeNameExceptionSchema = v.any()

export type InvalidTypeNameException = v.InferOutput<typeof InvalidTypeNameExceptionSchema>

export const InvalidOptionExceptionSchema = v.any()

export type InvalidOptionException = v.InferOutput<typeof InvalidOptionExceptionSchema>

export const InvalidDeleteInventoryParametersExceptionSchema = v.any()

export type InvalidDeleteInventoryParametersException = v.InferOutput<
  typeof InvalidDeleteInventoryParametersExceptionSchema
>

export const InvalidInventoryRequestExceptionSchema = v.any()

export type InvalidInventoryRequestException = v.InferOutput<
  typeof InvalidInventoryRequestExceptionSchema
>

export const DeleteMaintenanceWindowResultSchema = v.partial(
  v.object({
    WindowId: v.intersect([
      MaintenanceWindowIdSchema,
      v.pipe(v.any(), v.description('The ID of the deleted maintenance window.')),
    ]),
  }),
)

export type DeleteMaintenanceWindowResult = v.InferOutput<
  typeof DeleteMaintenanceWindowResultSchema
>

export const DeleteMaintenanceWindowRequestSchema = v.object({
  WindowId: v.intersect([
    MaintenanceWindowIdSchema,
    v.pipe(v.any(), v.description('The ID of the maintenance window to delete.')),
  ]),
})

export type DeleteMaintenanceWindowRequest = v.InferOutput<
  typeof DeleteMaintenanceWindowRequestSchema
>

export const DeleteOpsMetadataResultSchema = v.partial(v.object({}))

export type DeleteOpsMetadataResult = v.InferOutput<typeof DeleteOpsMetadataResultSchema>

export const DeleteOpsMetadataRequestSchema = v.object({
  OpsMetadataArn: v.intersect([
    OpsMetadataArnSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of an OpsMetadata Object to delete.'),
    ),
  ]),
})

export type DeleteOpsMetadataRequest = v.InferOutput<typeof DeleteOpsMetadataRequestSchema>

export const OpsMetadataNotFoundExceptionSchema = v.any()

export type OpsMetadataNotFoundException = v.InferOutput<typeof OpsMetadataNotFoundExceptionSchema>

export const DeleteParameterResultSchema = v.partial(v.object({}))

export type DeleteParameterResult = v.InferOutput<typeof DeleteParameterResultSchema>

export const PSParameterNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))

export type PSParameterName = v.InferOutput<typeof PSParameterNameSchema>

export const DeleteParameterRequestSchema = v.object({
  Name: v.intersect([
    PSParameterNameSchema,
    v.pipe(v.any(), v.description('The name of the parameter to delete.')),
  ]),
})

export type DeleteParameterRequest = v.InferOutput<typeof DeleteParameterRequestSchema>

export const ParameterNotFoundSchema = v.any()

export type ParameterNotFound = v.InferOutput<typeof ParameterNotFoundSchema>

export const ParameterNameListSchema = v.pipe(
  v.array(PSParameterNameSchema),
  v.minLength(1),
  v.maxLength(10),
)

export type ParameterNameList = v.InferOutput<typeof ParameterNameListSchema>

export const DeleteParametersResultSchema = v.partial(
  v.object({
    DeletedParameters: v.intersect([
      ParameterNameListSchema,
      v.pipe(v.any(), v.description('The names of the deleted parameters.')),
    ]),
    InvalidParameters: v.intersect([
      ParameterNameListSchema,
      v.pipe(
        v.any(),
        v.description(
          "The names of parameters that weren't deleted because the parameters aren't valid.",
        ),
      ),
    ]),
  }),
)

export type DeleteParametersResult = v.InferOutput<typeof DeleteParametersResultSchema>

export const DeleteParametersRequestSchema = v.object({
  Names: v.intersect([
    ParameterNameListSchema,
    v.pipe(
      v.any(),
      v.description(
        'The names of the parameters to delete. After deleting a parameter, wait for at least 30 seconds to create a parameter with the same name.',
      ),
    ),
  ]),
})

export type DeleteParametersRequest = v.InferOutput<typeof DeleteParametersRequestSchema>

export const DeletePatchBaselineResultSchema = v.partial(
  v.object({
    BaselineId: v.intersect([
      BaselineIdSchema,
      v.pipe(v.any(), v.description('The ID of the deleted patch baseline.')),
    ]),
  }),
)

export type DeletePatchBaselineResult = v.InferOutput<typeof DeletePatchBaselineResultSchema>

export const DeletePatchBaselineRequestSchema = v.object({
  BaselineId: v.intersect([
    BaselineIdSchema,
    v.pipe(v.any(), v.description('The ID of the patch baseline to delete.')),
  ]),
})

export type DeletePatchBaselineRequest = v.InferOutput<typeof DeletePatchBaselineRequestSchema>

export const ResourceInUseExceptionSchema = v.any()

export type ResourceInUseException = v.InferOutput<typeof ResourceInUseExceptionSchema>

export const DeleteResourceDataSyncResultSchema = v.partial(v.object({}))

export type DeleteResourceDataSyncResult = v.InferOutput<typeof DeleteResourceDataSyncResultSchema>

export const DeleteResourceDataSyncRequestSchema = v.object({
  SyncName: v.intersect([
    ResourceDataSyncNameSchema,
    v.pipe(v.any(), v.description('The name of the configuration to delete.')),
  ]),
  SyncType: v.optional(
    v.intersect([
      ResourceDataSyncTypeSchema,
      v.pipe(v.any(), v.description('Specify the type of resource data sync to delete.')),
    ]),
  ),
})

export type DeleteResourceDataSyncRequest = v.InferOutput<
  typeof DeleteResourceDataSyncRequestSchema
>

export const ResourceDataSyncNotFoundExceptionSchema = v.any()

export type ResourceDataSyncNotFoundException = v.InferOutput<
  typeof ResourceDataSyncNotFoundExceptionSchema
>

export const DeleteResourcePolicyResponseSchema = v.partial(v.object({}))

export type DeleteResourcePolicyResponse = v.InferOutput<typeof DeleteResourcePolicyResponseSchema>

export const ResourceArnStringSchema = v.pipe(
  v.string(),
  v.minCodePoints(20),
  v.maxCodePoints(2048),
)

export type ResourceArnString = v.InferOutput<typeof ResourceArnStringSchema>

export const PolicyIdSchema = v.string()

export type PolicyId = v.InferOutput<typeof PolicyIdSchema>

export const PolicyHashSchema = v.string()

export type PolicyHash = v.InferOutput<typeof PolicyHashSchema>

export const DeleteResourcePolicyRequestSchema = v.object({
  ResourceArn: v.intersect([
    ResourceArnStringSchema,
    v.pipe(
      v.any(),
      v.description(
        'Amazon Resource Name (ARN) of the resource to which the policies are attached.',
      ),
    ),
  ]),
  PolicyId: v.intersect([PolicyIdSchema, v.pipe(v.any(), v.description('The policy ID.'))]),
  PolicyHash: v.intersect([
    PolicyHashSchema,
    v.pipe(
      v.any(),
      v.description(
        'ID of the current policy version. The hash helps to prevent multiple calls from attempting to overwrite a policy.',
      ),
    ),
  ]),
})

export type DeleteResourcePolicyRequest = v.InferOutput<typeof DeleteResourcePolicyRequestSchema>

export const ResourcePolicyInvalidParameterExceptionSchema = v.any()

export type ResourcePolicyInvalidParameterException = v.InferOutput<
  typeof ResourcePolicyInvalidParameterExceptionSchema
>

export const ResourcePolicyConflictExceptionSchema = v.any()

export type ResourcePolicyConflictException = v.InferOutput<
  typeof ResourcePolicyConflictExceptionSchema
>

export const DeregisterManagedInstanceResultSchema = v.partial(v.object({}))

export type DeregisterManagedInstanceResult = v.InferOutput<
  typeof DeregisterManagedInstanceResultSchema
>

export const ManagedInstanceIdSchema = v.pipe(
  v.string(),
  v.regex(/(^mi-[0-9a-f]{17}$)|(^eks_c:[0-9A-Za-z][A-Za-z0-9\-_]{0,99}_\w{17}$)/),
  v.minCodePoints(20),
  v.maxCodePoints(124),
)

export type ManagedInstanceId = v.InferOutput<typeof ManagedInstanceIdSchema>

export const DeregisterManagedInstanceRequestSchema = v.object({
  InstanceId: v.intersect([
    ManagedInstanceIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID assigned to the managed node when you registered it using the activation process. ',
      ),
    ),
  ]),
})

export type DeregisterManagedInstanceRequest = v.InferOutput<
  typeof DeregisterManagedInstanceRequestSchema
>

export const PatchGroupSchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type PatchGroup = v.InferOutput<typeof PatchGroupSchema>

export const DeregisterPatchBaselineForPatchGroupResultSchema = v.partial(
  v.object({
    BaselineId: v.intersect([
      BaselineIdSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the patch baseline the patch group was deregistered from.'),
      ),
    ]),
    PatchGroup: v.intersect([
      PatchGroupSchema,
      v.pipe(
        v.any(),
        v.description('The name of the patch group deregistered from the patch baseline.'),
      ),
    ]),
  }),
)

export type DeregisterPatchBaselineForPatchGroupResult = v.InferOutput<
  typeof DeregisterPatchBaselineForPatchGroupResultSchema
>

export const DeregisterPatchBaselineForPatchGroupRequestSchema = v.object({
  BaselineId: v.intersect([
    BaselineIdSchema,
    v.pipe(
      v.any(),
      v.description('The ID of the patch baseline to deregister the patch group from.'),
    ),
  ]),
  PatchGroup: v.intersect([
    PatchGroupSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the patch group that should be deregistered from the patch baseline.',
      ),
    ),
  ]),
})

export type DeregisterPatchBaselineForPatchGroupRequest = v.InferOutput<
  typeof DeregisterPatchBaselineForPatchGroupRequestSchema
>

export const MaintenanceWindowTargetIdSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9a-fA-F]{8}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{12}$/),
  v.codePoints(36),
)

export type MaintenanceWindowTargetId = v.InferOutput<typeof MaintenanceWindowTargetIdSchema>

export const DeregisterTargetFromMaintenanceWindowResultSchema = v.partial(
  v.object({
    WindowId: v.intersect([
      MaintenanceWindowIdSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the maintenance window the target was removed from.'),
      ),
    ]),
    WindowTargetId: v.intersect([
      MaintenanceWindowTargetIdSchema,
      v.pipe(v.any(), v.description('The ID of the removed target definition.')),
    ]),
  }),
)

export type DeregisterTargetFromMaintenanceWindowResult = v.InferOutput<
  typeof DeregisterTargetFromMaintenanceWindowResultSchema
>

export const DeregisterTargetFromMaintenanceWindowRequestSchema = v.object({
  WindowId: v.intersect([
    MaintenanceWindowIdSchema,
    v.pipe(
      v.any(),
      v.description('The ID of the maintenance window the target should be removed from.'),
    ),
  ]),
  WindowTargetId: v.intersect([
    MaintenanceWindowTargetIdSchema,
    v.pipe(v.any(), v.description('The ID of the target definition to remove.')),
  ]),
  Safe: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "The system checks if the target is being referenced by a task. If the target is being referenced, the system returns an error and doesn't deregister the target from the maintenance window.",
        ),
      ),
    ]),
  ),
})

export type DeregisterTargetFromMaintenanceWindowRequest = v.InferOutput<
  typeof DeregisterTargetFromMaintenanceWindowRequestSchema
>

export const TargetInUseExceptionSchema = v.any()

export type TargetInUseException = v.InferOutput<typeof TargetInUseExceptionSchema>

export const MaintenanceWindowTaskIdSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9a-fA-F]{8}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{12}$/),
  v.codePoints(36),
)

export type MaintenanceWindowTaskId = v.InferOutput<typeof MaintenanceWindowTaskIdSchema>

export const DeregisterTaskFromMaintenanceWindowResultSchema = v.partial(
  v.object({
    WindowId: v.intersect([
      MaintenanceWindowIdSchema,
      v.pipe(v.any(), v.description('The ID of the maintenance window the task was removed from.')),
    ]),
    WindowTaskId: v.intersect([
      MaintenanceWindowTaskIdSchema,
      v.pipe(v.any(), v.description('The ID of the task removed from the maintenance window.')),
    ]),
  }),
)

export type DeregisterTaskFromMaintenanceWindowResult = v.InferOutput<
  typeof DeregisterTaskFromMaintenanceWindowResultSchema
>

export const DeregisterTaskFromMaintenanceWindowRequestSchema = v.object({
  WindowId: v.intersect([
    MaintenanceWindowIdSchema,
    v.pipe(
      v.any(),
      v.description('The ID of the maintenance window the task should be removed from.'),
    ),
  ]),
  WindowTaskId: v.intersect([
    MaintenanceWindowTaskIdSchema,
    v.pipe(v.any(), v.description('The ID of the task to remove from the maintenance window.')),
  ]),
})

export type DeregisterTaskFromMaintenanceWindowRequest = v.InferOutput<
  typeof DeregisterTaskFromMaintenanceWindowRequestSchema
>

export const RegistrationsCountSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(1000),
)

export type RegistrationsCount = v.InferOutput<typeof RegistrationsCountSchema>

export const CreatedDateSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type CreatedDate = v.InferOutput<typeof CreatedDateSchema>

export const ActivationSchema = v.pipe(
  v.partial(
    v.object({
      ActivationId: v.intersect([
        ActivationIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID created by Systems Manager when you submitted the activation.'),
        ),
      ]),
      Description: v.intersect([
        ActivationDescriptionSchema,
        v.pipe(v.any(), v.description('A user defined description of the activation.')),
      ]),
      DefaultInstanceName: v.intersect([
        DefaultInstanceNameSchema,
        v.pipe(v.any(), v.description('A name for the managed node when it is created.')),
      ]),
      IamRole: v.intersect([
        IamRoleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Identity and Access Management (IAM) role to assign to the managed node.',
          ),
        ),
      ]),
      RegistrationLimit: v.intersect([
        RegistrationLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of managed nodes that can be registered using this activation.',
          ),
        ),
      ]),
      RegistrationsCount: v.intersect([
        RegistrationsCountSchema,
        v.pipe(
          v.any(),
          v.description('The number of managed nodes already registered with this activation.'),
        ),
      ]),
      ExpirationDate: v.intersect([
        ExpirationDateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date when this activation can no longer be used to register managed nodes.',
          ),
        ),
      ]),
      Expired: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether or not the activation is expired.')),
      ]),
      CreatedDate: v.intersect([
        CreatedDateSchema,
        v.pipe(v.any(), v.description('The date the activation was created.')),
      ]),
      Tags: v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('Tags assigned to the activation.')),
      ]),
    }),
  ),
  v.description(
    'An activation registers one or more on-premises servers or virtual machines (VMs) with Amazon Web Services so that you can configure those servers or VMs using Run Command. A server or VM that has been registered with Amazon Web Services Systems Manager is called a managed node.',
  ),
)

export type Activation = v.InferOutput<typeof ActivationSchema>

export const ActivationListSchema = v.array(ActivationSchema)

export type ActivationList = v.InferOutput<typeof ActivationListSchema>

export const NextTokenSchema = v.string()

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const DescribeActivationsResultSchema = v.partial(
  v.object({
    ActivationList: v.intersect([
      ActivationListSchema,
      v.pipe(v.any(), v.description('A list of activations for your Amazon Web Services account.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. Use this token to get the next set of results. ',
        ),
      ),
    ]),
  }),
)

export type DescribeActivationsResult = v.InferOutput<typeof DescribeActivationsResultSchema>

export const DescribeActivationsFilterKeysSchema = v.picklist([
  'ActivationIds',
  'DefaultInstanceName',
  'IamRole',
])

export type DescribeActivationsFilterKeys = v.InferOutput<
  typeof DescribeActivationsFilterKeysSchema
>

export const StringListSchema = v.array(StringSchema)

export type StringList = v.InferOutput<typeof StringListSchema>

export const DescribeActivationsFilterSchema = v.pipe(
  v.partial(
    v.object({
      FilterKey: v.intersect([
        DescribeActivationsFilterKeysSchema,
        v.pipe(v.any(), v.description('The name of the filter.')),
      ]),
      FilterValues: v.intersect([
        StringListSchema,
        v.pipe(v.any(), v.description('The filter values.')),
      ]),
    }),
  ),
  v.description('Filter for the DescribeActivation API.'),
)

export type DescribeActivationsFilter = v.InferOutput<typeof DescribeActivationsFilterSchema>

export const DescribeActivationsFilterListSchema = v.array(DescribeActivationsFilterSchema)

export type DescribeActivationsFilterList = v.InferOutput<
  typeof DescribeActivationsFilterListSchema
>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50))

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const DescribeActivationsRequestSchema = v.partial(
  v.object({
    Filters: v.intersect([
      DescribeActivationsFilterListSchema,
      v.pipe(v.any(), v.description('A filter to view information about your activations.')),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('A token to start the list. Use this token to get the next set of results. '),
      ),
    ]),
  }),
)

export type DescribeActivationsRequest = v.InferOutput<typeof DescribeActivationsRequestSchema>

export const InvalidFilterSchema = v.any()

export type InvalidFilter = v.InferOutput<typeof InvalidFilterSchema>

export const InvalidNextTokenSchema = v.any()

export type InvalidNextToken = v.InferOutput<typeof InvalidNextTokenSchema>

export const DescribeAssociationResultSchema = v.partial(
  v.object({
    AssociationDescription: v.intersect([
      AssociationDescriptionSchema,
      v.pipe(v.any(), v.description('Information about the association.')),
    ]),
  }),
)

export type DescribeAssociationResult = v.InferOutput<typeof DescribeAssociationResultSchema>

export const DescribeAssociationRequestSchema = v.partial(
  v.object({
    Name: v.intersect([
      DocumentARNSchema,
      v.pipe(v.any(), v.description('The name of the SSM document.')),
    ]),
    InstanceId: v.intersect([
      InstanceIdSchema,
      v.pipe(v.any(), v.description('The managed node ID.')),
    ]),
    AssociationId: v.intersect([
      AssociationIdSchema,
      v.pipe(v.any(), v.description('The association ID for which you want information.')),
    ]),
    AssociationVersion: v.intersect([
      AssociationVersionSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specify the association version to retrieve. To view the latest version, either specify <code>$LATEST</code> for this parameter, or omit this parameter. To view a list of all associations for a managed node, use <a>ListAssociations</a>. To get a list of versions for a specific association, use <a>ListAssociationVersions</a>. ',
        ),
      ),
    ]),
  }),
)

export type DescribeAssociationRequest = v.InferOutput<typeof DescribeAssociationRequestSchema>

export const InvalidAssociationVersionSchema = v.any()

export type InvalidAssociationVersion = v.InferOutput<typeof InvalidAssociationVersionSchema>

export const AssociationExecutionIdSchema = v.pipe(
  v.string(),
  v.regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/),
)

export type AssociationExecutionId = v.InferOutput<typeof AssociationExecutionIdSchema>

export const AssociationResourceIdSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type AssociationResourceId = v.InferOutput<typeof AssociationResourceIdSchema>

export const AssociationResourceTypeSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(50),
)

export type AssociationResourceType = v.InferOutput<typeof AssociationResourceTypeSchema>

export const OutputSourceIdSchema = v.pipe(v.string(), v.codePoints(36))

export type OutputSourceId = v.InferOutput<typeof OutputSourceIdSchema>

export const OutputSourceTypeSchema = v.string()

export type OutputSourceType = v.InferOutput<typeof OutputSourceTypeSchema>

export const OutputSourceSchema = v.pipe(
  v.partial(
    v.object({
      OutputSourceId: v.intersect([
        OutputSourceIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the output source, for example the URL of an S3 bucket.'),
        ),
      ]),
      OutputSourceType: v.intersect([
        OutputSourceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of source where the association execution details are stored, for example, Amazon S3.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about the source where the association execution details are stored.'),
)

export type OutputSource = v.InferOutput<typeof OutputSourceSchema>

export const AssociationExecutionTargetSchema = v.pipe(
  v.partial(
    v.object({
      AssociationId: v.intersect([
        AssociationIdSchema,
        v.pipe(v.any(), v.description('The association ID.')),
      ]),
      AssociationVersion: v.intersect([
        AssociationVersionSchema,
        v.pipe(v.any(), v.description('The association version.')),
      ]),
      ExecutionId: v.intersect([
        AssociationExecutionIdSchema,
        v.pipe(v.any(), v.description('The execution ID.')),
      ]),
      ResourceId: v.intersect([
        AssociationResourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The resource ID, for example, the managed node ID where the association ran.',
          ),
        ),
      ]),
      ResourceType: v.intersect([
        AssociationResourceTypeSchema,
        v.pipe(v.any(), v.description('The resource type, for example, EC2.')),
      ]),
      Status: v.intersect([
        StatusNameSchema,
        v.pipe(v.any(), v.description('The association execution status.')),
      ]),
      DetailedStatus: v.intersect([
        StatusNameSchema,
        v.pipe(v.any(), v.description('Detailed information about the execution status.')),
      ]),
      LastExecutionDate: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The date of the last execution.')),
      ]),
      OutputSource: v.intersect([
        OutputSourceSchema,
        v.pipe(v.any(), v.description('The location where the association details are saved.')),
      ]),
    }),
  ),
  v.description('Includes information about the specified association execution.'),
)

export type AssociationExecutionTarget = v.InferOutput<typeof AssociationExecutionTargetSchema>

export const AssociationExecutionTargetsListSchema = v.array(AssociationExecutionTargetSchema)

export type AssociationExecutionTargetsList = v.InferOutput<
  typeof AssociationExecutionTargetsListSchema
>

export const DescribeAssociationExecutionTargetsResultSchema = v.partial(
  v.object({
    AssociationExecutionTargets: v.intersect([
      AssociationExecutionTargetsListSchema,
      v.pipe(v.any(), v.description('Information about the execution.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. Use this token to get the next set of results.',
        ),
      ),
    ]),
  }),
)

export type DescribeAssociationExecutionTargetsResult = v.InferOutput<
  typeof DescribeAssociationExecutionTargetsResultSchema
>

export const AssociationExecutionTargetsFilterKeySchema = v.picklist([
  'Status',
  'ResourceId',
  'ResourceType',
])

export type AssociationExecutionTargetsFilterKey = v.InferOutput<
  typeof AssociationExecutionTargetsFilterKeySchema
>

export const AssociationExecutionTargetsFilterValueSchema = v.pipe(v.string(), v.minCodePoints(1))

export type AssociationExecutionTargetsFilterValue = v.InferOutput<
  typeof AssociationExecutionTargetsFilterValueSchema
>

export const AssociationExecutionTargetsFilterSchema = v.pipe(
  v.object({
    Key: v.intersect([
      AssociationExecutionTargetsFilterKeySchema,
      v.pipe(v.any(), v.description('The key value used in the request.')),
    ]),
    Value: v.intersect([
      AssociationExecutionTargetsFilterValueSchema,
      v.pipe(v.any(), v.description('The value specified for the key.')),
    ]),
  }),
  v.description('Filters for the association execution.'),
)

export type AssociationExecutionTargetsFilter = v.InferOutput<
  typeof AssociationExecutionTargetsFilterSchema
>

export const AssociationExecutionTargetsFilterListSchema = v.pipe(
  v.array(AssociationExecutionTargetsFilterSchema),
  v.minLength(1),
)

export type AssociationExecutionTargetsFilterList = v.InferOutput<
  typeof AssociationExecutionTargetsFilterListSchema
>

export const DescribeAssociationExecutionTargetsRequestSchema = v.object({
  AssociationId: v.intersect([
    AssociationIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The association ID that includes the execution for which you want to view details.',
      ),
    ),
  ]),
  ExecutionId: v.intersect([
    AssociationExecutionIdSchema,
    v.pipe(v.any(), v.description('The execution ID for which you want to view details.')),
  ]),
  Filters: v.optional(
    v.intersect([
      AssociationExecutionTargetsFilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Filters for the request. You can specify the following filters and values.</p> <p>Status (EQUAL)</p> <p>ResourceId (EQUAL)</p> <p>ResourceType (EQUAL)</p>',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('A token to start the list. Use this token to get the next set of results. '),
      ),
    ]),
  ),
})

export type DescribeAssociationExecutionTargetsRequest = v.InferOutput<
  typeof DescribeAssociationExecutionTargetsRequestSchema
>

export const AssociationExecutionDoesNotExistSchema = v.any()

export type AssociationExecutionDoesNotExist = v.InferOutput<
  typeof AssociationExecutionDoesNotExistSchema
>

export const ResourceCountByStatusSchema = v.string()

export type ResourceCountByStatus = v.InferOutput<typeof ResourceCountByStatusSchema>

export const AssociationExecutionSchema = v.pipe(
  v.partial(
    v.object({
      AssociationId: v.intersect([
        AssociationIdSchema,
        v.pipe(v.any(), v.description('The association ID.')),
      ]),
      AssociationVersion: v.intersect([
        AssociationVersionSchema,
        v.pipe(v.any(), v.description('The association version.')),
      ]),
      ExecutionId: v.intersect([
        AssociationExecutionIdSchema,
        v.pipe(v.any(), v.description('The execution ID for the association.')),
      ]),
      Status: v.intersect([
        StatusNameSchema,
        v.pipe(v.any(), v.description('The status of the association execution.')),
      ]),
      DetailedStatus: v.intersect([
        StatusNameSchema,
        v.pipe(v.any(), v.description('Detailed status information about the execution.')),
      ]),
      CreatedTime: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The time the execution started.')),
      ]),
      LastExecutionDate: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The date of the last execution.')),
      ]),
      ResourceCountByStatus: v.intersect([
        ResourceCountByStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'An aggregate status of the resources in the execution based on the status type.',
          ),
        ),
      ]),
      AlarmConfiguration: AlarmConfigurationSchema,
      TriggeredAlarms: v.intersect([
        AlarmStateInformationListSchema,
        v.pipe(
          v.any(),
          v.description('The CloudWatch alarms that were invoked by the association.'),
        ),
      ]),
    }),
  ),
  v.description('Includes information about the specified association.'),
)

export type AssociationExecution = v.InferOutput<typeof AssociationExecutionSchema>

export const AssociationExecutionsListSchema = v.array(AssociationExecutionSchema)

export type AssociationExecutionsList = v.InferOutput<typeof AssociationExecutionsListSchema>

export const DescribeAssociationExecutionsResultSchema = v.partial(
  v.object({
    AssociationExecutions: v.intersect([
      AssociationExecutionsListSchema,
      v.pipe(v.any(), v.description('A list of the executions for the specified association ID.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. Use this token to get the next set of results.',
        ),
      ),
    ]),
  }),
)

export type DescribeAssociationExecutionsResult = v.InferOutput<
  typeof DescribeAssociationExecutionsResultSchema
>

export const AssociationExecutionFilterKeySchema = v.picklist([
  'ExecutionId',
  'Status',
  'CreatedTime',
])

export type AssociationExecutionFilterKey = v.InferOutput<
  typeof AssociationExecutionFilterKeySchema
>

export const AssociationExecutionFilterValueSchema = v.pipe(v.string(), v.minCodePoints(1))

export type AssociationExecutionFilterValue = v.InferOutput<
  typeof AssociationExecutionFilterValueSchema
>

export const AssociationFilterOperatorTypeSchema = v.picklist([
  'EQUAL',
  'LESS_THAN',
  'GREATER_THAN',
])

export type AssociationFilterOperatorType = v.InferOutput<
  typeof AssociationFilterOperatorTypeSchema
>

export const AssociationExecutionFilterSchema = v.pipe(
  v.object({
    Key: v.intersect([
      AssociationExecutionFilterKeySchema,
      v.pipe(v.any(), v.description('The key value used in the request.')),
    ]),
    Value: v.intersect([
      AssociationExecutionFilterValueSchema,
      v.pipe(v.any(), v.description('The value specified for the key.')),
    ]),
    Type: v.intersect([
      AssociationFilterOperatorTypeSchema,
      v.pipe(v.any(), v.description('The filter type specified in the request.')),
    ]),
  }),
  v.description('Filters used in the request.'),
)

export type AssociationExecutionFilter = v.InferOutput<typeof AssociationExecutionFilterSchema>

export const AssociationExecutionFilterListSchema = v.pipe(
  v.array(AssociationExecutionFilterSchema),
  v.minLength(1),
)

export type AssociationExecutionFilterList = v.InferOutput<
  typeof AssociationExecutionFilterListSchema
>

export const DescribeAssociationExecutionsRequestSchema = v.object({
  AssociationId: v.intersect([
    AssociationIdSchema,
    v.pipe(
      v.any(),
      v.description('The association ID for which you want to view execution history details.'),
    ),
  ]),
  Filters: v.optional(
    v.intersect([
      AssociationExecutionFilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Filters for the request. You can specify the following filters and values.</p> <p>ExecutionId (EQUAL)</p> <p>Status (EQUAL)</p> <p>CreatedTime (EQUAL, GREATER_THAN, LESS_THAN)</p>',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('A token to start the list. Use this token to get the next set of results. '),
      ),
    ]),
  ),
})

export type DescribeAssociationExecutionsRequest = v.InferOutput<
  typeof DescribeAssociationExecutionsRequestSchema
>

export const AutomationExecutionIdSchema = v.pipe(v.string(), v.codePoints(36))

export type AutomationExecutionId = v.InferOutput<typeof AutomationExecutionIdSchema>

export const AutomationExecutionStatusSchema = v.picklist([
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

export type AutomationExecutionStatus = v.InferOutput<typeof AutomationExecutionStatusSchema>

export const AutomationParameterValueSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(512),
)

export type AutomationParameterValue = v.InferOutput<typeof AutomationParameterValueSchema>

export const AutomationParameterValueListSchema = v.pipe(
  v.array(AutomationParameterValueSchema),
  v.minLength(0),
  v.maxLength(50),
)

export type AutomationParameterValueList = v.InferOutput<typeof AutomationParameterValueListSchema>

export const AutomationParameterMapSchema = v.record(v.string(), AutomationParameterValueListSchema)

export type AutomationParameterMap = v.InferOutput<typeof AutomationParameterMapSchema>

export const ExecutionModeSchema = v.picklist(['Auto', 'Interactive'])

export type ExecutionMode = v.InferOutput<typeof ExecutionModeSchema>

export const AutomationParameterKeySchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(50),
)

export type AutomationParameterKey = v.InferOutput<typeof AutomationParameterKeySchema>

export const TargetParameterListSchema = v.array(ParameterValueSchema)

export type TargetParameterList = v.InferOutput<typeof TargetParameterListSchema>

export const ResolvedTargetsSchema = v.pipe(
  v.partial(
    v.object({
      ParameterValues: v.intersect([
        TargetParameterListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of parameter values sent to targets that resolved during the Automation execution.',
          ),
        ),
      ]),
      Truncated: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A boolean value indicating whether the resolved target list is truncated.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about targets that resolved during the Automation execution.'),
)

export type ResolvedTargets = v.InferOutput<typeof ResolvedTargetsSchema>

export const AutomationTypeSchema = v.picklist(['CrossAccount', 'Local'])

export type AutomationType = v.InferOutput<typeof AutomationTypeSchema>

export const AutomationSubtypeSchema = v.literal('ChangeRequest')

export type AutomationSubtype = v.InferOutput<typeof AutomationSubtypeSchema>

export const RunbookSchema = v.pipe(
  v.object({
    DocumentName: v.intersect([
      DocumentARNSchema,
      v.pipe(
        v.any(),
        v.description('The name of the Automation runbook used in a runbook workflow.'),
      ),
    ]),
    DocumentVersion: v.optional(
      v.intersect([
        DocumentVersionSchema,
        v.pipe(
          v.any(),
          v.description('The version of the Automation runbook used in a runbook workflow.'),
        ),
      ]),
    ),
    Parameters: v.optional(
      v.intersect([
        AutomationParameterMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The key-value map of execution parameters, which were supplied when calling <code>StartChangeRequestExecution</code>.',
          ),
        ),
      ]),
    ),
    TargetParameterName: v.optional(
      v.intersect([
        AutomationParameterKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the parameter used as the target resource for the rate-controlled runbook workflow. Required if you specify <code>Targets</code>. ',
          ),
        ),
      ]),
    ),
    Targets: v.optional(
      v.intersect([
        TargetsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A key-value mapping to target resources that the runbook operation performs tasks on. Required if you specify <code>TargetParameterName</code>.',
          ),
        ),
      ]),
    ),
    TargetMaps: v.optional(
      v.intersect([
        TargetMapsSchema,
        v.pipe(
          v.any(),
          v.description(
            "A key-value mapping of runbook parameters to target resources. Both Targets and TargetMaps can't be specified together.",
          ),
        ),
      ]),
    ),
    MaxConcurrency: v.optional(
      v.intersect([
        MaxConcurrencySchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>MaxConcurrency</code> value specified by the user when the operation started, indicating the maximum number of resources that the runbook operation can run on at the same time.',
          ),
        ),
      ]),
    ),
    MaxErrors: v.optional(
      v.intersect([
        MaxErrorsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>MaxErrors</code> value specified by the user when the execution started, indicating the maximum number of errors that can occur during the operation before the updates are stopped or rolled back.',
          ),
        ),
      ]),
    ),
    TargetLocations: v.optional(
      v.intersect([
        TargetLocationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the Amazon Web Services Regions and Amazon Web Services accounts targeted by the current Runbook operation.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    "<p>Information about an Automation runbook used in a runbook workflow in Change Manager.</p> <note> <p>The Automation runbooks specified for the runbook workflow can't run until all required approvals for the change request have been received.</p> </note>",
  ),
)

export type Runbook = v.InferOutput<typeof RunbookSchema>

export const RunbooksSchema = v.pipe(v.array(RunbookSchema), v.length(1))

export type Runbooks = v.InferOutput<typeof RunbooksSchema>

export const ChangeRequestNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type ChangeRequestName = v.InferOutput<typeof ChangeRequestNameSchema>

export const AutomationExecutionMetadataSchema = v.pipe(
  v.partial(
    v.object({
      AutomationExecutionId: v.intersect([
        AutomationExecutionIdSchema,
        v.pipe(v.any(), v.description('The execution ID.')),
      ]),
      DocumentName: v.intersect([
        DocumentNameSchema,
        v.pipe(v.any(), v.description('The name of the Automation runbook used during execution.')),
      ]),
      DocumentVersion: v.intersect([
        DocumentVersionSchema,
        v.pipe(v.any(), v.description('The document version used during the execution.')),
      ]),
      AutomationExecutionStatus: v.intersect([
        AutomationExecutionStatusSchema,
        v.pipe(v.any(), v.description('The status of the execution.')),
      ]),
      ExecutionStartTime: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The time the execution started.')),
      ]),
      ExecutionEndTime: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The time the execution finished. This isn't populated if the execution is still in progress.",
          ),
        ),
      ]),
      ExecutedBy: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The IAM role ARN of the user who ran the automation.')),
      ]),
      LogFile: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('An S3 bucket where execution information is stored.')),
      ]),
      Outputs: v.intersect([
        AutomationParameterMapSchema,
        v.pipe(
          v.any(),
          v.description('The list of execution outputs as defined in the Automation runbook.'),
        ),
      ]),
      Mode: v.intersect([
        ExecutionModeSchema,
        v.pipe(v.any(), v.description('The Automation execution mode.')),
      ]),
      ParentAutomationExecutionId: v.intersect([
        AutomationExecutionIdSchema,
        v.pipe(v.any(), v.description('The execution ID of the parent automation.')),
      ]),
      CurrentStepName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the step that is currently running.')),
      ]),
      CurrentAction: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The action of the step that is currently running.')),
      ]),
      FailureMessage: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The list of execution outputs as defined in the Automation runbook.'),
        ),
      ]),
      TargetParameterName: v.intersect([
        AutomationParameterKeySchema,
        v.pipe(
          v.any(),
          v.description('The list of execution outputs as defined in the Automation runbook.'),
        ),
      ]),
      Targets: v.intersect([
        TargetsSchema,
        v.pipe(
          v.any(),
          v.description('The targets defined by the user when starting the automation.'),
        ),
      ]),
      TargetMaps: v.intersect([
        TargetMapsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The specified key-value mapping of document parameters to target resources.',
          ),
        ),
      ]),
      ResolvedTargets: v.intersect([
        ResolvedTargetsSchema,
        v.pipe(v.any(), v.description('A list of targets that resolved during the execution.')),
      ]),
      MaxConcurrency: v.intersect([
        MaxConcurrencySchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>MaxConcurrency</code> value specified by the user when starting the automation.',
          ),
        ),
      ]),
      MaxErrors: v.intersect([
        MaxErrorsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>MaxErrors</code> value specified by the user when starting the automation.',
          ),
        ),
      ]),
      Target: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The list of execution outputs as defined in the Automation runbook.'),
        ),
      ]),
      AutomationType: v.intersect([
        AutomationTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Use this filter with <a>DescribeAutomationExecutions</a>. Specify either Local or CrossAccount. CrossAccount is an Automation that runs in multiple Amazon Web Services Regions and Amazon Web Services accounts. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-automation-multiple-accounts-and-regions.html">Running Automation workflows in multiple Amazon Web Services Regions and accounts</a> in the <i>Amazon Web Services Systems Manager User Guide</i>. ',
          ),
        ),
      ]),
      AlarmConfiguration: v.intersect([
        AlarmConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The details for the CloudWatch alarm applied to your automation.'),
        ),
      ]),
      TriggeredAlarms: v.intersect([
        AlarmStateInformationListSchema,
        v.pipe(v.any(), v.description('The CloudWatch alarm that was invoked by the automation.')),
      ]),
      AutomationSubtype: v.intersect([
        AutomationSubtypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The subtype of the Automation operation. Currently, the only supported value is <code>ChangeRequest</code>.',
          ),
        ),
      ]),
      ScheduledTime: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description('The date and time the Automation operation is scheduled to start.'),
        ),
      ]),
      Runbooks: v.intersect([
        RunbooksSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Information about the Automation runbooks that are run during a runbook workflow in Change Manager.</p> <note> <p>The Automation runbooks specified for the runbook workflow can't run until all required approvals for the change request have been received.</p> </note>",
          ),
        ),
      ]),
      OpsItemId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of an OpsItem that is created to represent a Change Manager change request.',
          ),
        ),
      ]),
      AssociationId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ID of a State Manager association used in the Automation operation.'),
        ),
      ]),
      ChangeRequestName: v.intersect([
        ChangeRequestNameSchema,
        v.pipe(v.any(), v.description('The name of the Change Manager change request.')),
      ]),
    }),
  ),
  v.description('Details about a specific Automation execution.'),
)

export type AutomationExecutionMetadata = v.InferOutput<typeof AutomationExecutionMetadataSchema>

export const AutomationExecutionMetadataListSchema = v.array(AutomationExecutionMetadataSchema)

export type AutomationExecutionMetadataList = v.InferOutput<
  typeof AutomationExecutionMetadataListSchema
>

export const DescribeAutomationExecutionsResultSchema = v.partial(
  v.object({
    AutomationExecutionMetadataList: v.intersect([
      AutomationExecutionMetadataListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of details about each automation execution which has occurred which matches the filter specification, if any.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        ),
      ),
    ]),
  }),
)

export type DescribeAutomationExecutionsResult = v.InferOutput<
  typeof DescribeAutomationExecutionsResultSchema
>

export const AutomationExecutionFilterKeySchema = v.picklist([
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

export type AutomationExecutionFilterKey = v.InferOutput<typeof AutomationExecutionFilterKeySchema>

export const AutomationExecutionFilterValueSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(150),
)

export type AutomationExecutionFilterValue = v.InferOutput<
  typeof AutomationExecutionFilterValueSchema
>

export const AutomationExecutionFilterValueListSchema = v.pipe(
  v.array(AutomationExecutionFilterValueSchema),
  v.minLength(1),
  v.maxLength(10),
)

export type AutomationExecutionFilterValueList = v.InferOutput<
  typeof AutomationExecutionFilterValueListSchema
>

export const AutomationExecutionFilterSchema = v.pipe(
  v.object({
    Key: v.intersect([
      AutomationExecutionFilterKeySchema,
      v.pipe(v.any(), v.description('One or more keys to limit the results.')),
    ]),
    Values: v.intersect([
      AutomationExecutionFilterValueListSchema,
      v.pipe(
        v.any(),
        v.description(
          "The values used to limit the execution information associated with the filter's key.",
        ),
      ),
    ]),
  }),
  v.description(
    'A filter used to match specific automation executions. This is used to limit the scope of Automation execution information returned.',
  ),
)

export type AutomationExecutionFilter = v.InferOutput<typeof AutomationExecutionFilterSchema>

export const AutomationExecutionFilterListSchema = v.pipe(
  v.array(AutomationExecutionFilterSchema),
  v.minLength(1),
  v.maxLength(10),
)

export type AutomationExecutionFilterList = v.InferOutput<
  typeof AutomationExecutionFilterListSchema
>

export const DescribeAutomationExecutionsRequestSchema = v.partial(
  v.object({
    Filters: v.intersect([
      AutomationExecutionFilterListSchema,
      v.pipe(
        v.any(),
        v.description('Filters used to limit the scope of executions that are requested.'),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. (You received this token from a previous call.)',
        ),
      ),
    ]),
  }),
)

export type DescribeAutomationExecutionsRequest = v.InferOutput<
  typeof DescribeAutomationExecutionsRequestSchema
>

export const InvalidFilterKeySchema = v.any()

export type InvalidFilterKey = v.InferOutput<typeof InvalidFilterKeySchema>

export const InvalidFilterValueSchema = v.any()

export type InvalidFilterValue = v.InferOutput<typeof InvalidFilterValueSchema>

export const AutomationActionNameSchema = v.pipe(v.string(), v.regex(/^aws:[a-zA-Z]{3,25}$/))

export type AutomationActionName = v.InferOutput<typeof AutomationActionNameSchema>

export const LongSchema = v.pipe(v.number(), v.integer())

export type Long = v.InferOutput<typeof LongSchema>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type Integer = v.InferOutput<typeof IntegerSchema>

export const NormalStringMapSchema = v.record(v.string(), StringSchema)

export type NormalStringMap = v.InferOutput<typeof NormalStringMapSchema>

export const FailureDetailsSchema = v.pipe(
  v.partial(
    v.object({
      FailureStage: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The stage of the Automation execution when the failure occurred. The stages include the following: InputValidation, PreVerification, Invocation, PostVerification.',
          ),
        ),
      ]),
      FailureType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of Automation failure. Failure types include the following: Action, Permission, Throttling, Verification, Internal.',
          ),
        ),
      ]),
      Details: v.intersect([
        AutomationParameterMapSchema,
        v.pipe(v.any(), v.description('Detailed information about the Automation step failure.')),
      ]),
    }),
  ),
  v.description('Information about an Automation failure.'),
)

export type FailureDetails = v.InferOutput<typeof FailureDetailsSchema>

export const ValidNextStepSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65535))

export type ValidNextStep = v.InferOutput<typeof ValidNextStepSchema>

export const ValidNextStepListSchema = v.array(ValidNextStepSchema)

export type ValidNextStepList = v.InferOutput<typeof ValidNextStepListSchema>

export const StepExecutionSchema = v.pipe(
  v.partial(
    v.object({
      StepName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of this execution step.')),
      ]),
      Action: v.intersect([
        AutomationActionNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The action this step performs. The action determines the behavior of the step.',
          ),
        ),
      ]),
      TimeoutSeconds: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The timeout seconds of the step.')),
      ]),
      OnFailure: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The action to take if the step fails. The default value is <code>Abort</code>.',
          ),
        ),
      ]),
      MaxAttempts: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of tries to run the action of the step. The default value is <code>1</code>.',
          ),
        ),
      ]),
      ExecutionStartTime: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            "If a step has begun execution, this contains the time the step started. If the step is in Pending status, this field isn't populated.",
          ),
        ),
      ]),
      ExecutionEndTime: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            "If a step has finished execution, this contains the time the execution ended. If the step hasn't yet concluded, this field isn't populated.",
          ),
        ),
      ]),
      StepStatus: v.intersect([
        AutomationExecutionStatusSchema,
        v.pipe(v.any(), v.description('The execution status for this step.')),
      ]),
      ResponseCode: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The response code returned by the execution of the step.')),
      ]),
      Inputs: v.intersect([
        NormalStringMapSchema,
        v.pipe(
          v.any(),
          v.description('Fully-resolved values passed into the step before execution.'),
        ),
      ]),
      Outputs: v.intersect([
        AutomationParameterMapSchema,
        v.pipe(v.any(), v.description('Returned values from the execution of the step.')),
      ]),
      Response: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('A message associated with the response code for an execution.'),
        ),
      ]),
      FailureMessage: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('If a step failed, this message explains why the execution failed.'),
        ),
      ]),
      FailureDetails: v.intersect([
        FailureDetailsSchema,
        v.pipe(v.any(), v.description('Information about the Automation failure.')),
      ]),
      StepExecutionId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique ID of a step execution.')),
      ]),
      OverriddenParameters: v.intersect([
        AutomationParameterMapSchema,
        v.pipe(
          v.any(),
          v.description('A user-specified list of parameters to override when running a step.'),
        ),
      ]),
      IsEnd: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'The flag which can be used to end automation no matter whether the step succeeds or fails.',
          ),
        ),
      ]),
      NextStep: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The next step after the step succeeds.')),
      ]),
      IsCritical: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'The flag which can be used to help decide whether the failure of current step leads to the Automation failure.',
          ),
        ),
      ]),
      ValidNextSteps: v.intersect([
        ValidNextStepListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Strategies used when step fails, we support Continue and Abort. Abort will fail the automation when the step fails. Continue will ignore the failure of current step and allow automation to run the next step. With conditional branching, we add step:stepName to support the automation to go to another specific step.',
          ),
        ),
      ]),
      Targets: v.intersect([
        TargetsSchema,
        v.pipe(v.any(), v.description('The targets for the step execution.')),
      ]),
      TargetLocation: v.intersect([
        TargetLocationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The combination of Amazon Web Services Regions and Amazon Web Services accounts targeted by the current Automation execution.',
          ),
        ),
      ]),
      TriggeredAlarms: v.intersect([
        AlarmStateInformationListSchema,
        v.pipe(
          v.any(),
          v.description('The CloudWatch alarms that were invoked by the automation.'),
        ),
      ]),
    }),
  ),
  v.description('Detailed information about an the execution state of an Automation step.'),
)

export type StepExecution = v.InferOutput<typeof StepExecutionSchema>

export const StepExecutionListSchema = v.array(StepExecutionSchema)

export type StepExecutionList = v.InferOutput<typeof StepExecutionListSchema>

export const DescribeAutomationStepExecutionsResultSchema = v.partial(
  v.object({
    StepExecutions: v.intersect([
      StepExecutionListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of details about the current state of all steps that make up an execution.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        ),
      ),
    ]),
  }),
)

export type DescribeAutomationStepExecutionsResult = v.InferOutput<
  typeof DescribeAutomationStepExecutionsResultSchema
>

export const StepExecutionFilterKeySchema = v.picklist([
  'StartTimeBefore',
  'StartTimeAfter',
  'StepExecutionStatus',
  'StepExecutionId',
  'StepName',
  'Action',
])

export type StepExecutionFilterKey = v.InferOutput<typeof StepExecutionFilterKeySchema>

export const StepExecutionFilterValueSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(150),
)

export type StepExecutionFilterValue = v.InferOutput<typeof StepExecutionFilterValueSchema>

export const StepExecutionFilterValueListSchema = v.pipe(
  v.array(StepExecutionFilterValueSchema),
  v.minLength(1),
  v.maxLength(10),
)

export type StepExecutionFilterValueList = v.InferOutput<typeof StepExecutionFilterValueListSchema>

export const StepExecutionFilterSchema = v.pipe(
  v.object({
    Key: v.intersect([
      StepExecutionFilterKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'One or more keys to limit the results. Valid filter keys include the following: StepName, Action, StepExecutionId, StepExecutionStatus, StartTimeBefore, StartTimeAfter.',
        ),
      ),
    ]),
    Values: v.intersect([
      StepExecutionFilterValueListSchema,
      v.pipe(v.any(), v.description('The values of the filter key.')),
    ]),
  }),
  v.description('A filter to limit the amount of step execution information returned by the call.'),
)

export type StepExecutionFilter = v.InferOutput<typeof StepExecutionFilterSchema>

export const StepExecutionFilterListSchema = v.pipe(
  v.array(StepExecutionFilterSchema),
  v.minLength(1),
  v.maxLength(6),
)

export type StepExecutionFilterList = v.InferOutput<typeof StepExecutionFilterListSchema>

export const DescribeAutomationStepExecutionsRequestSchema = v.object({
  AutomationExecutionId: v.intersect([
    AutomationExecutionIdSchema,
    v.pipe(
      v.any(),
      v.description('The Automation execution ID for which you want step execution descriptions.'),
    ),
  ]),
  Filters: v.optional(
    v.intersect([
      StepExecutionFilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          'One or more filters to limit the number of step executions returned by the request.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. (You received this token from a previous call.)',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        ),
      ),
    ]),
  ),
  ReverseOrder: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "Indicates whether to list step executions in reverse order by start time. The default value is 'false'.",
        ),
      ),
    ]),
  ),
})

export type DescribeAutomationStepExecutionsRequest = v.InferOutput<
  typeof DescribeAutomationStepExecutionsRequestSchema
>

export const AutomationExecutionNotFoundExceptionSchema = v.any()

export type AutomationExecutionNotFoundException = v.InferOutput<
  typeof AutomationExecutionNotFoundExceptionSchema
>

export const PatchTitleSchema = v.string()

export type PatchTitle = v.InferOutput<typeof PatchTitleSchema>

export const PatchDescriptionSchema = v.string()

export type PatchDescription = v.InferOutput<typeof PatchDescriptionSchema>

export const PatchContentUrlSchema = v.string()

export type PatchContentUrl = v.InferOutput<typeof PatchContentUrlSchema>

export const PatchVendorSchema = v.string()

export type PatchVendor = v.InferOutput<typeof PatchVendorSchema>

export const PatchProductFamilySchema = v.string()

export type PatchProductFamily = v.InferOutput<typeof PatchProductFamilySchema>

export const PatchProductSchema = v.string()

export type PatchProduct = v.InferOutput<typeof PatchProductSchema>

export const PatchClassificationSchema = v.string()

export type PatchClassification = v.InferOutput<typeof PatchClassificationSchema>

export const PatchMsrcSeveritySchema = v.string()

export type PatchMsrcSeverity = v.InferOutput<typeof PatchMsrcSeveritySchema>

export const PatchKbNumberSchema = v.string()

export type PatchKbNumber = v.InferOutput<typeof PatchKbNumberSchema>

export const PatchMsrcNumberSchema = v.string()

export type PatchMsrcNumber = v.InferOutput<typeof PatchMsrcNumberSchema>

export const PatchLanguageSchema = v.string()

export type PatchLanguage = v.InferOutput<typeof PatchLanguageSchema>

export const PatchAdvisoryIdSchema = v.string()

export type PatchAdvisoryId = v.InferOutput<typeof PatchAdvisoryIdSchema>

export const PatchAdvisoryIdListSchema = v.array(PatchAdvisoryIdSchema)

export type PatchAdvisoryIdList = v.InferOutput<typeof PatchAdvisoryIdListSchema>

export const PatchBugzillaIdSchema = v.string()

export type PatchBugzillaId = v.InferOutput<typeof PatchBugzillaIdSchema>

export const PatchBugzillaIdListSchema = v.array(PatchBugzillaIdSchema)

export type PatchBugzillaIdList = v.InferOutput<typeof PatchBugzillaIdListSchema>

export const PatchCVEIdSchema = v.string()

export type PatchCVEId = v.InferOutput<typeof PatchCVEIdSchema>

export const PatchCVEIdListSchema = v.array(PatchCVEIdSchema)

export type PatchCVEIdList = v.InferOutput<typeof PatchCVEIdListSchema>

export const PatchNameSchema = v.string()

export type PatchName = v.InferOutput<typeof PatchNameSchema>

export const PatchEpochSchema = v.pipe(v.number(), v.integer())

export type PatchEpoch = v.InferOutput<typeof PatchEpochSchema>

export const PatchVersionSchema = v.string()

export type PatchVersion = v.InferOutput<typeof PatchVersionSchema>

export const PatchReleaseSchema = v.string()

export type PatchRelease = v.InferOutput<typeof PatchReleaseSchema>

export const PatchArchSchema = v.string()

export type PatchArch = v.InferOutput<typeof PatchArchSchema>

export const PatchSeveritySchema = v.string()

export type PatchSeverity = v.InferOutput<typeof PatchSeveritySchema>

export const PatchRepositorySchema = v.string()

export type PatchRepository = v.InferOutput<typeof PatchRepositorySchema>

export const PatchSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        PatchIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The ID of the patch. Applies to Windows patches only.</p> <note> <p>This ID isn't the same as the Microsoft Knowledge Base ID.</p> </note>",
          ),
        ),
      ]),
      ReleaseDate: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The date the patch was released.')),
      ]),
      Title: v.intersect([
        PatchTitleSchema,
        v.pipe(v.any(), v.description('The title of the patch.')),
      ]),
      Description: v.intersect([
        PatchDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the patch.')),
      ]),
      ContentUrl: v.intersect([
        PatchContentUrlSchema,
        v.pipe(
          v.any(),
          v.description('The URL where more information can be obtained about the patch.'),
        ),
      ]),
      Vendor: v.intersect([
        PatchVendorSchema,
        v.pipe(v.any(), v.description('The name of the vendor providing the patch.')),
      ]),
      ProductFamily: v.intersect([
        PatchProductFamilySchema,
        v.pipe(
          v.any(),
          v.description(
            'The product family the patch is applicable for. For example, <code>Windows</code> or <code>Amazon Linux 2</code>.',
          ),
        ),
      ]),
      Product: v.intersect([
        PatchProductSchema,
        v.pipe(
          v.any(),
          v.description(
            'The specific product the patch is applicable for. For example, <code>WindowsServer2016</code> or <code>AmazonLinux2018.03</code>.',
          ),
        ),
      ]),
      Classification: v.intersect([
        PatchClassificationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The classification of the patch. For example, <code>SecurityUpdates</code>, <code>Updates</code>, or <code>CriticalUpdates</code>.',
          ),
        ),
      ]),
      MsrcSeverity: v.intersect([
        PatchMsrcSeveritySchema,
        v.pipe(
          v.any(),
          v.description(
            'The severity of the patch, such as <code>Critical</code>, <code>Important</code>, or <code>Moderate</code>. Applies to Windows patches only.',
          ),
        ),
      ]),
      KbNumber: v.intersect([
        PatchKbNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Microsoft Knowledge Base ID of the patch. Applies to Windows patches only.',
          ),
        ),
      ]),
      MsrcNumber: v.intersect([
        PatchMsrcNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Microsoft Security Response Center (MSRC) bulletin the patch is related to. For example, <code>MS14-045</code>. Applies to Windows patches only.',
          ),
        ),
      ]),
      Language: v.intersect([
        PatchLanguageSchema,
        v.pipe(v.any(), v.description("The language of the patch if it's language-specific.")),
      ]),
      AdvisoryIds: v.intersect([
        PatchAdvisoryIdListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Advisory ID of the patch. For example, <code>RHSA-2020:3779</code>. Applies to Linux-based managed nodes only.',
          ),
        ),
      ]),
      BugzillaIds: v.intersect([
        PatchBugzillaIdListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Bugzilla ID of the patch. For example, <code>1600646</code>. Applies to Linux-based managed nodes only.',
          ),
        ),
      ]),
      CVEIds: v.intersect([
        PatchCVEIdListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Common Vulnerabilities and Exposures (CVE) ID of the patch. For example, <code>CVE-2011-3192</code>. Applies to Linux-based managed nodes only.',
          ),
        ),
      ]),
      Name: v.intersect([
        PatchNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the patch. Applies to Linux-based managed nodes only.'),
        ),
      ]),
      Epoch: v.intersect([
        PatchEpochSchema,
        v.pipe(
          v.any(),
          v.description(
            'The epoch of the patch. For example in <code>pkg-example-EE-20180914-2.2.amzn1.noarch</code>, the epoch value is <code>20180914-2</code>. Applies to Linux-based managed nodes only.',
          ),
        ),
      ]),
      Version: v.intersect([
        PatchVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version number of the patch. For example, in <code>example-pkg-1.710.10-2.7.abcd.x86_64</code>, the version number is indicated by <code>-1</code>. Applies to Linux-based managed nodes only.',
          ),
        ),
      ]),
      Release: v.intersect([
        PatchReleaseSchema,
        v.pipe(
          v.any(),
          v.description(
            'The particular release of a patch. For example, in <code>pkg-example-EE-20180914-2.2.amzn1.noarch</code>, the release is <code>2.amaz1</code>. Applies to Linux-based managed nodes only.',
          ),
        ),
      ]),
      Arch: v.intersect([
        PatchArchSchema,
        v.pipe(
          v.any(),
          v.description(
            'The architecture of the patch. For example, in <code>example-pkg-0.710.10-2.7.abcd.x86_64</code>, the architecture is indicated by <code>x86_64</code>. Applies to Linux-based managed nodes only.',
          ),
        ),
      ]),
      Severity: v.intersect([
        PatchSeveritySchema,
        v.pipe(
          v.any(),
          v.description(
            'The severity level of the patch. For example, <code>CRITICAL</code> or <code>MODERATE</code>.',
          ),
        ),
      ]),
      Repository: v.intersect([
        PatchRepositorySchema,
        v.pipe(
          v.any(),
          v.description(
            'The source patch repository for the operating system and version, such as <code>trusty-security</code> for Ubuntu Server 14.04 LTE and <code>focal-security</code> for Ubuntu Server 20.04 LTE. Applies to Linux-based managed nodes only.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents metadata about a patch.'),
)

export type Patch = v.InferOutput<typeof PatchSchema>

export const PatchListSchema = v.array(PatchSchema)

export type PatchList = v.InferOutput<typeof PatchListSchema>

export const DescribeAvailablePatchesResultSchema = v.partial(
  v.object({
    Patches: v.intersect([
      PatchListSchema,
      v.pipe(
        v.any(),
        v.description('An array of patches. Each entry in the array is a patch structure.'),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        ),
      ),
    ]),
  }),
)

export type DescribeAvailablePatchesResult = v.InferOutput<
  typeof DescribeAvailablePatchesResultSchema
>

export const PatchOrchestratorFilterKeySchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type PatchOrchestratorFilterKey = v.InferOutput<typeof PatchOrchestratorFilterKeySchema>

export const PatchOrchestratorFilterValueSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type PatchOrchestratorFilterValue = v.InferOutput<typeof PatchOrchestratorFilterValueSchema>

export const PatchOrchestratorFilterValuesSchema = v.array(PatchOrchestratorFilterValueSchema)

export type PatchOrchestratorFilterValues = v.InferOutput<
  typeof PatchOrchestratorFilterValuesSchema
>

export const PatchOrchestratorFilterSchema = v.pipe(
  v.partial(
    v.object({
      Key: v.intersect([
        PatchOrchestratorFilterKeySchema,
        v.pipe(v.any(), v.description('The key for the filter.')),
      ]),
      Values: v.intersect([
        PatchOrchestratorFilterValuesSchema,
        v.pipe(v.any(), v.description('The value for the filter.')),
      ]),
    }),
  ),
  v.description(
    '<p>Defines a filter used in Patch Manager APIs. Supported filter keys depend on the API operation that includes the filter. Patch Manager API operations that use <code>PatchOrchestratorFilter</code> include the following:</p> <ul> <li> <p> <a>DescribeAvailablePatches</a> </p> </li> <li> <p> <a>DescribeInstancePatches</a> </p> </li> <li> <p> <a>DescribePatchBaselines</a> </p> </li> <li> <p> <a>DescribePatchGroups</a> </p> </li> </ul>',
  ),
)

export type PatchOrchestratorFilter = v.InferOutput<typeof PatchOrchestratorFilterSchema>

export const PatchOrchestratorFilterListSchema = v.pipe(
  v.array(PatchOrchestratorFilterSchema),
  v.minLength(0),
  v.maxLength(5),
)

export type PatchOrchestratorFilterList = v.InferOutput<typeof PatchOrchestratorFilterListSchema>

export const PatchBaselineMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type PatchBaselineMaxResults = v.InferOutput<typeof PatchBaselineMaxResultsSchema>

export const DescribeAvailablePatchesRequestSchema = v.partial(
  v.object({
    Filters: v.intersect([
      PatchOrchestratorFilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Each element in the array is a structure containing a key-value pair.</p> <p> <b>Windows Server</b> </p> <p>Supported keys for Windows Server managed node patches include the following:</p> <ul> <li> <p> <b> <code>PATCH_SET</code> </b> </p> <p>Sample values: <code>OS</code> | <code>APPLICATION</code> </p> </li> <li> <p> <b> <code>PRODUCT</code> </b> </p> <p>Sample values: <code>WindowsServer2012</code> | <code>Office 2010</code> | <code>MicrosoftDefenderAntivirus</code> </p> </li> <li> <p> <b> <code>PRODUCT_FAMILY</code> </b> </p> <p>Sample values: <code>Windows</code> | <code>Office</code> </p> </li> <li> <p> <b> <code>MSRC_SEVERITY</code> </b> </p> <p>Sample values: <code>ServicePacks</code> | <code>Important</code> | <code>Moderate</code> </p> </li> <li> <p> <b> <code>CLASSIFICATION</code> </b> </p> <p>Sample values: <code>ServicePacks</code> | <code>SecurityUpdates</code> | <code>DefinitionUpdates</code> </p> </li> <li> <p> <b> <code>PATCH_ID</code> </b> </p> <p>Sample values: <code>KB123456</code> | <code>KB4516046</code> </p> </li> </ul> <p> <b>Linux</b> </p> <important> <p>When specifying filters for Linux patches, you must specify a key-pair for <code>PRODUCT</code>. For example, using the Command Line Interface (CLI), the following command fails:</p> <p> <code>aws ssm describe-available-patches --filters Key=CVE_ID,Values=CVE-2018-3615</code> </p> <p>However, the following command succeeds:</p> <p> <code>aws ssm describe-available-patches --filters Key=PRODUCT,Values=AmazonLinux2018.03 Key=CVE_ID,Values=CVE-2018-3615</code> </p> </important> <p>Supported keys for Linux managed node patches include the following:</p> <ul> <li> <p> <b> <code>PRODUCT</code> </b> </p> <p>Sample values: <code>AmazonLinux2018.03</code> | <code>AmazonLinux2.0</code> </p> </li> <li> <p> <b> <code>NAME</code> </b> </p> <p>Sample values: <code>kernel-headers</code> | <code>samba-python</code> | <code>php</code> </p> </li> <li> <p> <b> <code>SEVERITY</code> </b> </p> <p>Sample values: <code>Critical</code> | <code>Important</code> | <code>Medium</code> | <code>Low</code> </p> </li> <li> <p> <b> <code>EPOCH</code> </b> </p> <p>Sample values: <code>0</code> | <code>1</code> </p> </li> <li> <p> <b> <code>VERSION</code> </b> </p> <p>Sample values: <code>78.6.1</code> | <code>4.10.16</code> </p> </li> <li> <p> <b> <code>RELEASE</code> </b> </p> <p>Sample values: <code>9.56.amzn1</code> | <code>1.amzn2</code> </p> </li> <li> <p> <b> <code>ARCH</code> </b> </p> <p>Sample values: <code>i686</code> | <code>x86_64</code> </p> </li> <li> <p> <b> <code>REPOSITORY</code> </b> </p> <p>Sample values: <code>Core</code> | <code>Updates</code> </p> </li> <li> <p> <b> <code>ADVISORY_ID</code> </b> </p> <p>Sample values: <code>ALAS-2018-1058</code> | <code>ALAS2-2021-1594</code> </p> </li> <li> <p> <b> <code>CVE_ID</code> </b> </p> <p>Sample values: <code>CVE-2018-3615</code> | <code>CVE-2020-1472</code> </p> </li> <li> <p> <b> <code>BUGZILLA_ID</code> </b> </p> <p>Sample values: <code>1463241</code> </p> </li> </ul>',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      PatchBaselineMaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of patches to return (per page).')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. (You received this token from a previous call.)',
        ),
      ),
    ]),
  }),
)

export type DescribeAvailablePatchesRequest = v.InferOutput<
  typeof DescribeAvailablePatchesRequestSchema
>

export const DescribeDocumentResultSchema = v.partial(
  v.object({
    Document: v.intersect([
      DocumentDescriptionSchema,
      v.pipe(v.any(), v.description('Information about the SSM document.')),
    ]),
  }),
)

export type DescribeDocumentResult = v.InferOutput<typeof DescribeDocumentResultSchema>

export const DescribeDocumentRequestSchema = v.object({
  Name: v.intersect([
    DocumentARNSchema,
    v.pipe(v.any(), v.description('The name of the SSM document.')),
  ]),
  DocumentVersion: v.optional(
    v.intersect([
      DocumentVersionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The document version for which you want information. Can be a specific version or the default version.',
        ),
      ),
    ]),
  ),
  VersionName: v.optional(
    v.intersect([
      DocumentVersionNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional field specifying the version of the artifact associated with the document. For example, "Release 12, Update 6". This value is unique across all versions of a document, and can\'t be changed.',
        ),
      ),
    ]),
  ),
})

export type DescribeDocumentRequest = v.InferOutput<typeof DescribeDocumentRequestSchema>

export const AccountIdSchema = v.pipe(v.string(), v.regex(/\(\?i\)all\|[0-9]\{12\}/))

export type AccountId = v.InferOutput<typeof AccountIdSchema>

export const AccountIdListSchema = v.pipe(v.array(AccountIdSchema), v.maxLength(20))

export type AccountIdList = v.InferOutput<typeof AccountIdListSchema>

export const SharedDocumentVersionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/([$]LATEST|[$]DEFAULT|[$]ALL)/), v.maxCodePoints(8)),
  v.description(
    'The document version shared with other Amazon Web Services accounts. You can share <code>Latest</code>, <code>Default</code> or <code>All versions</code>.',
  ),
)

export type SharedDocumentVersion = v.InferOutput<typeof SharedDocumentVersionSchema>

export const AccountSharingInfoSchema = v.pipe(
  v.partial(
    v.object({
      AccountId: v.intersect([
        AccountIdSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Web Services account ID where the current document is shared.'),
        ),
      ]),
      SharedDocumentVersion: v.intersect([
        SharedDocumentVersionSchema,
        v.pipe(
          v.any(),
          v.description('The version of the current document shared with the account.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Information includes the Amazon Web Services account ID where the current document is shared and the version shared with that account.',
  ),
)

export type AccountSharingInfo = v.InferOutput<typeof AccountSharingInfoSchema>

export const AccountSharingInfoListSchema = v.pipe(
  v.array(AccountSharingInfoSchema),
  v.description(
    'A list of Amazon Web Services accounts where the current document is shared and the version shared with each account.',
  ),
)

export type AccountSharingInfoList = v.InferOutput<typeof AccountSharingInfoListSchema>

export const DescribeDocumentPermissionResponseSchema = v.partial(
  v.object({
    AccountIds: v.intersect([
      AccountIdListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The account IDs that have permission to use this document. The ID can be either an Amazon Web Services account or <i>All</i>.',
        ),
      ),
    ]),
    AccountSharingInfoList: v.intersect([
      AccountSharingInfoListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of Amazon Web Services accounts where the current document is shared and the version shared with each account.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. Use this token to get the next set of results.',
        ),
      ),
    ]),
  }),
)

export type DescribeDocumentPermissionResponse = v.InferOutput<
  typeof DescribeDocumentPermissionResponseSchema
>

export const DocumentPermissionTypeSchema = v.literal('Share')

export type DocumentPermissionType = v.InferOutput<typeof DocumentPermissionTypeSchema>

export const DocumentPermissionMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(200),
)

export type DocumentPermissionMaxResults = v.InferOutput<typeof DocumentPermissionMaxResultsSchema>

export const DescribeDocumentPermissionRequestSchema = v.object({
  Name: v.intersect([
    DocumentNameSchema,
    v.pipe(v.any(), v.description('The name of the document for which you are the owner.')),
  ]),
  PermissionType: v.intersect([
    DocumentPermissionTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The permission type for the document. The permission type can be <i>Share</i>.',
      ),
    ),
  ]),
  MaxResults: v.optional(
    v.intersect([
      DocumentPermissionMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. (You received this token from a previous call.)',
        ),
      ),
    ]),
  ),
})

export type DescribeDocumentPermissionRequest = v.InferOutput<
  typeof DescribeDocumentPermissionRequestSchema
>

export const InvalidPermissionTypeSchema = v.any()

export type InvalidPermissionType = v.InferOutput<typeof InvalidPermissionTypeSchema>

export const InstanceAssociationSchema = v.pipe(
  v.partial(
    v.object({
      AssociationId: v.intersect([
        AssociationIdSchema,
        v.pipe(v.any(), v.description('The association ID.')),
      ]),
      InstanceId: v.intersect([
        InstanceIdSchema,
        v.pipe(v.any(), v.description('The managed node ID.')),
      ]),
      Content: v.intersect([
        DocumentContentSchema,
        v.pipe(
          v.any(),
          v.description('The content of the association document for the managed node(s).'),
        ),
      ]),
      AssociationVersion: v.intersect([
        AssociationVersionSchema,
        v.pipe(
          v.any(),
          v.description('Version information for the association on the managed node.'),
        ),
      ]),
    }),
  ),
  v.description('One or more association documents on the managed node. '),
)

export type InstanceAssociation = v.InferOutput<typeof InstanceAssociationSchema>

export const InstanceAssociationListSchema = v.array(InstanceAssociationSchema)

export type InstanceAssociationList = v.InferOutput<typeof InstanceAssociationListSchema>

export const DescribeEffectiveInstanceAssociationsResultSchema = v.partial(
  v.object({
    Associations: v.intersect([
      InstanceAssociationListSchema,
      v.pipe(v.any(), v.description('The associations for the requested managed node.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        ),
      ),
    ]),
  }),
)

export type DescribeEffectiveInstanceAssociationsResult = v.InferOutput<
  typeof DescribeEffectiveInstanceAssociationsResultSchema
>

export const EffectiveInstanceAssociationMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(5),
)

export type EffectiveInstanceAssociationMaxResults = v.InferOutput<
  typeof EffectiveInstanceAssociationMaxResultsSchema
>

export const DescribeEffectiveInstanceAssociationsRequestSchema = v.object({
  InstanceId: v.intersect([
    InstanceIdSchema,
    v.pipe(
      v.any(),
      v.description('The managed node ID for which you want to view all associations.'),
    ),
  ]),
  MaxResults: v.optional(
    v.intersect([
      EffectiveInstanceAssociationMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. (You received this token from a previous call.)',
        ),
      ),
    ]),
  ),
})

export type DescribeEffectiveInstanceAssociationsRequest = v.InferOutput<
  typeof DescribeEffectiveInstanceAssociationsRequestSchema
>

export const PatchDeploymentStatusSchema = v.picklist([
  'APPROVED',
  'PENDING_APPROVAL',
  'EXPLICIT_APPROVED',
  'EXPLICIT_REJECTED',
])

export type PatchDeploymentStatus = v.InferOutput<typeof PatchDeploymentStatusSchema>

export const PatchStatusSchema = v.pipe(
  v.partial(
    v.object({
      DeploymentStatus: v.intersect([
        PatchDeploymentStatusSchema,
        v.pipe(v.any(), v.description('The approval status of a patch.')),
      ]),
      ComplianceLevel: v.intersect([
        PatchComplianceLevelSchema,
        v.pipe(v.any(), v.description('The compliance severity level for a patch.')),
      ]),
      ApprovalDate: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date the patch was approved (or will be approved if the status is <code>PENDING_APPROVAL</code>).',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about the approval status of a patch.'),
)

export type PatchStatus = v.InferOutput<typeof PatchStatusSchema>

export const EffectivePatchSchema = v.pipe(
  v.partial(
    v.object({
      Patch: v.intersect([
        PatchSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides metadata for a patch, including information such as the KB ID, severity, classification and a URL for where more information can be obtained about the patch.',
          ),
        ),
      ]),
      PatchStatus: v.intersect([
        PatchStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the patch in a patch baseline. This includes information about whether the patch is currently approved, due to be approved by a rule, explicitly approved, or explicitly rejected and the date the patch was or will be approved.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The <code>EffectivePatch</code> structure defines metadata about a patch along with the approval state of the patch in a particular patch baseline. The approval state includes information about whether the patch is currently approved, due to be approved by a rule, explicitly approved, or explicitly rejected and the date the patch was or will be approved.',
  ),
)

export type EffectivePatch = v.InferOutput<typeof EffectivePatchSchema>

export const EffectivePatchListSchema = v.array(EffectivePatchSchema)

export type EffectivePatchList = v.InferOutput<typeof EffectivePatchListSchema>

export const DescribeEffectivePatchesForPatchBaselineResultSchema = v.partial(
  v.object({
    EffectivePatches: v.intersect([
      EffectivePatchListSchema,
      v.pipe(v.any(), v.description('An array of patches and patch status.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        ),
      ),
    ]),
  }),
)

export type DescribeEffectivePatchesForPatchBaselineResult = v.InferOutput<
  typeof DescribeEffectivePatchesForPatchBaselineResultSchema
>

export const DescribeEffectivePatchesForPatchBaselineRequestSchema = v.object({
  BaselineId: v.intersect([
    BaselineIdSchema,
    v.pipe(
      v.any(),
      v.description('The ID of the patch baseline to retrieve the effective patches for.'),
    ),
  ]),
  MaxResults: v.optional(
    v.intersect([
      PatchBaselineMaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of patches to return (per page).')),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. (You received this token from a previous call.)',
        ),
      ),
    ]),
  ),
})

export type DescribeEffectivePatchesForPatchBaselineRequest = v.InferOutput<
  typeof DescribeEffectivePatchesForPatchBaselineRequestSchema
>

export const UnsupportedOperatingSystemSchema = v.any()

export type UnsupportedOperatingSystem = v.InferOutput<typeof UnsupportedOperatingSystemSchema>

export const InstanceAssociationExecutionSummarySchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(512),
)

export type InstanceAssociationExecutionSummary = v.InferOutput<
  typeof InstanceAssociationExecutionSummarySchema
>

export const AgentErrorCodeSchema = v.pipe(v.string(), v.maxCodePoints(10))

export type AgentErrorCode = v.InferOutput<typeof AgentErrorCodeSchema>

export const UrlSchema = v.string()

export type Url = v.InferOutput<typeof UrlSchema>

export const S3OutputUrlSchema = v.pipe(
  v.partial(
    v.object({
      OutputUrl: v.intersect([
        UrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'A URL for an S3 bucket where you want to store the results of this request.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A URL for the Amazon Web Services Systems Manager (Systems Manager) bucket where you want to store the results of this request.',
  ),
)

export type S3OutputUrl = v.InferOutput<typeof S3OutputUrlSchema>

export const InstanceAssociationOutputUrlSchema = v.pipe(
  v.partial(
    v.object({
      S3OutputUrl: v.intersect([
        S3OutputUrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL of S3 bucket where you want to store the results of this request.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The URL of S3 bucket where you want to store the results of this request.'),
)

export type InstanceAssociationOutputUrl = v.InferOutput<typeof InstanceAssociationOutputUrlSchema>

export const InstanceAssociationStatusInfoSchema = v.pipe(
  v.partial(
    v.object({
      AssociationId: v.intersect([
        AssociationIdSchema,
        v.pipe(v.any(), v.description('The association ID.')),
      ]),
      Name: v.intersect([
        DocumentARNSchema,
        v.pipe(v.any(), v.description('The name of the association.')),
      ]),
      DocumentVersion: v.intersect([
        DocumentVersionSchema,
        v.pipe(v.any(), v.description('The association document versions.')),
      ]),
      AssociationVersion: v.intersect([
        AssociationVersionSchema,
        v.pipe(
          v.any(),
          v.description('The version of the association applied to the managed node.'),
        ),
      ]),
      InstanceId: v.intersect([
        InstanceIdSchema,
        v.pipe(v.any(), v.description('The managed node ID where the association was created.')),
      ]),
      ExecutionDate: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The date the association ran. ')),
      ]),
      Status: v.intersect([
        StatusNameSchema,
        v.pipe(v.any(), v.description('Status information about the association.')),
      ]),
      DetailedStatus: v.intersect([
        StatusNameSchema,
        v.pipe(v.any(), v.description('Detailed status information about the association.')),
      ]),
      ExecutionSummary: v.intersect([
        InstanceAssociationExecutionSummarySchema,
        v.pipe(v.any(), v.description('Summary information about association execution.')),
      ]),
      ErrorCode: v.intersect([
        AgentErrorCodeSchema,
        v.pipe(
          v.any(),
          v.description('An error code returned by the request to create the association.'),
        ),
      ]),
      OutputUrl: v.intersect([
        InstanceAssociationOutputUrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'A URL for an S3 bucket where you want to store the results of this request.',
          ),
        ),
      ]),
      AssociationName: v.intersect([
        AssociationNameSchema,
        v.pipe(v.any(), v.description('The name of the association applied to the managed node.')),
      ]),
    }),
  ),
  v.description('Status information about the association.'),
)

export type InstanceAssociationStatusInfo = v.InferOutput<
  typeof InstanceAssociationStatusInfoSchema
>

export const InstanceAssociationStatusInfosSchema = v.array(InstanceAssociationStatusInfoSchema)

export type InstanceAssociationStatusInfos = v.InferOutput<
  typeof InstanceAssociationStatusInfosSchema
>

export const DescribeInstanceAssociationsStatusResultSchema = v.partial(
  v.object({
    InstanceAssociationStatusInfos: v.intersect([
      InstanceAssociationStatusInfosSchema,
      v.pipe(v.any(), v.description('Status information about the association.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        ),
      ),
    ]),
  }),
)

export type DescribeInstanceAssociationsStatusResult = v.InferOutput<
  typeof DescribeInstanceAssociationsStatusResultSchema
>

export const DescribeInstanceAssociationsStatusRequestSchema = v.object({
  InstanceId: v.intersect([
    InstanceIdSchema,
    v.pipe(
      v.any(),
      v.description('The managed node IDs for which you want association status information.'),
    ),
  ]),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. (You received this token from a previous call.)',
        ),
      ),
    ]),
  ),
})

export type DescribeInstanceAssociationsStatusRequest = v.InferOutput<
  typeof DescribeInstanceAssociationsStatusRequestSchema
>

export const PingStatusSchema = v.picklist(['Online', 'ConnectionLost', 'Inactive'])

export type PingStatus = v.InferOutput<typeof PingStatusSchema>

export const VersionSchema = v.pipe(v.string(), v.regex(/^[0-9]{1,6}(\.[0-9]{1,6}){2,3}$/))

export type Version = v.InferOutput<typeof VersionSchema>

export const ResourceTypeSchema = v.picklist(['ManagedInstance', 'Document', 'EC2Instance'])

export type ResourceType = v.InferOutput<typeof ResourceTypeSchema>

export const IPAddressSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(46))

export type IPAddress = v.InferOutput<typeof IPAddressSchema>

export const ComputerNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type ComputerName = v.InferOutput<typeof ComputerNameSchema>

export const InstanceAssociationStatusAggregatedCountSchema = v.record(
  v.string(),
  InstanceCountSchema,
)

export type InstanceAssociationStatusAggregatedCount = v.InferOutput<
  typeof InstanceAssociationStatusAggregatedCountSchema
>

export const InstanceAggregatedAssociationOverviewSchema = v.pipe(
  v.partial(
    v.object({
      DetailedStatus: v.intersect([
        StatusNameSchema,
        v.pipe(
          v.any(),
          v.description('Detailed status information about the aggregated associations.'),
        ),
      ]),
      InstanceAssociationStatusAggregatedCount: v.intersect([
        InstanceAssociationStatusAggregatedCountSchema,
        v.pipe(v.any(), v.description('The number of associations for the managed node(s).')),
      ]),
    }),
  ),
  v.description('Status information about the aggregated associations.'),
)

export type InstanceAggregatedAssociationOverview = v.InferOutput<
  typeof InstanceAggregatedAssociationOverviewSchema
>

export const SourceIdSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9:_-]*$/),
  v.minCodePoints(0),
  v.maxCodePoints(128),
)

export type SourceId = v.InferOutput<typeof SourceIdSchema>

export const SourceTypeSchema = v.picklist([
  'AWS::EC2::Instance',
  'AWS::IoT::Thing',
  'AWS::SSM::ManagedInstance',
])

export type SourceType = v.InferOutput<typeof SourceTypeSchema>

export const InstanceInformationSchema = v.pipe(
  v.partial(
    v.object({
      InstanceId: v.intersect([
        InstanceIdSchema,
        v.pipe(v.any(), v.description('The managed node ID. ')),
      ]),
      PingStatus: v.intersect([
        PingStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Connection status of SSM Agent. </p> <note> <p>The status <code>Inactive</code> has been deprecated and is no longer in use.</p> </note>',
          ),
        ),
      ]),
      LastPingDateTime: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time when the agent last pinged the Systems Manager service. ',
          ),
        ),
      ]),
      AgentVersion: v.intersect([
        VersionSchema,
        v.pipe(
          v.any(),
          v.description('The version of SSM Agent running on your Linux managed node. '),
        ),
      ]),
      IsLatestVersion: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "Indicates whether the latest version of SSM Agent is running on your Linux managed node. This field doesn't indicate whether or not the latest version is installed on Windows managed nodes, because some older versions of Windows Server use the EC2Config service to process Systems Manager requests.",
          ),
        ),
      ]),
      PlatformType: v.intersect([
        PlatformTypeSchema,
        v.pipe(v.any(), v.description('The operating system platform type. ')),
      ]),
      PlatformName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the operating system platform running on your managed node. '),
        ),
      ]),
      PlatformVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The version of the OS platform running on your managed node. '),
        ),
      ]),
      ActivationId: v.intersect([
        ActivationIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The activation ID created by Amazon Web Services Systems Manager when the server or virtual machine (VM) was registered.',
          ),
        ),
      ]),
      IamRole: v.intersect([
        IamRoleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Identity and Access Management (IAM) role assigned to the on-premises Systems Manager managed node. This call doesn\'t return the IAM role for Amazon Elastic Compute Cloud (Amazon EC2) instances. To retrieve the IAM role for an EC2 instance, use the Amazon EC2 <code>DescribeInstances</code> operation. For information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeInstances.html">DescribeInstances</a> in the <i>Amazon EC2 API Reference</i> or <a href="https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-instances.html">describe-instances</a> in the <i>Amazon Web Services CLI Command Reference</i>.',
          ),
        ),
      ]),
      RegistrationDate: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date the server or VM was registered with Amazon Web Services as a managed node.',
          ),
        ),
      ]),
      ResourceType: v.intersect([
        ResourceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of instance. Instances are either EC2 instances or managed instances. ',
          ),
        ),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name assigned to an on-premises server, edge device, or virtual machine (VM) when it is activated as a Systems Manager managed node. The name is specified as the <code>DefaultInstanceName</code> property using the <a>CreateActivation</a> command. It is applied to the managed node by specifying the Activation Code and Activation ID when you install SSM Agent on the node, as explained in <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-install-managed-linux.html">Install SSM Agent for a hybrid environment (Linux)</a> and <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-install-managed-win.html">Install SSM Agent for a hybrid environment (Windows)</a>. To retrieve the <code>Name</code> tag of an EC2 instance, use the Amazon EC2 <code>DescribeInstances</code> operation. For information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeInstances.html">DescribeInstances</a> in the <i>Amazon EC2 API Reference</i> or <a href="https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-instances.html">describe-instances</a> in the <i>Amazon Web Services CLI Command Reference</i>.',
          ),
        ),
      ]),
      IPAddress: v.intersect([
        IPAddressSchema,
        v.pipe(v.any(), v.description('The IP address of the managed node.')),
      ]),
      ComputerName: v.intersect([
        ComputerNameSchema,
        v.pipe(v.any(), v.description('The fully qualified host name of the managed node.')),
      ]),
      AssociationStatus: v.intersect([
        StatusNameSchema,
        v.pipe(v.any(), v.description('The status of the association.')),
      ]),
      LastAssociationExecutionDate: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The date the association was last run.')),
      ]),
      LastSuccessfulAssociationExecutionDate: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The last date the association was successfully run.')),
      ]),
      AssociationOverview: v.intersect([
        InstanceAggregatedAssociationOverviewSchema,
        v.pipe(v.any(), v.description('Information about the association.')),
      ]),
      SourceId: v.intersect([
        SourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the source resource. For IoT Greengrass devices, <code>SourceId</code> is the Thing name. ',
          ),
        ),
      ]),
      SourceType: v.intersect([
        SourceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of the source resource. For IoT Greengrass devices, <code>SourceType</code> is <code>AWS::IoT::Thing</code>. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes a filter for a specific list of managed nodes. '),
)

export type InstanceInformation = v.InferOutput<typeof InstanceInformationSchema>

export const InstanceInformationListSchema = v.array(InstanceInformationSchema)

export type InstanceInformationList = v.InferOutput<typeof InstanceInformationListSchema>

export const DescribeInstanceInformationResultSchema = v.partial(
  v.object({
    InstanceInformationList: v.intersect([
      InstanceInformationListSchema,
      v.pipe(v.any(), v.description('The managed node information list.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty. ',
        ),
      ),
    ]),
  }),
)

export type DescribeInstanceInformationResult = v.InferOutput<
  typeof DescribeInstanceInformationResultSchema
>

export const InstanceInformationFilterKeySchema = v.picklist([
  'InstanceIds',
  'AgentVersion',
  'PingStatus',
  'PlatformTypes',
  'ActivationIds',
  'IamRole',
  'ResourceType',
  'AssociationStatus',
])

export type InstanceInformationFilterKey = v.InferOutput<typeof InstanceInformationFilterKeySchema>

export const InstanceInformationFilterValueSchema = v.pipe(v.string(), v.minCodePoints(1))

export type InstanceInformationFilterValue = v.InferOutput<
  typeof InstanceInformationFilterValueSchema
>

export const InstanceInformationFilterValueSetSchema = v.pipe(
  v.array(InstanceInformationFilterValueSchema),
  v.minLength(1),
  v.maxLength(100),
)

export type InstanceInformationFilterValueSet = v.InferOutput<
  typeof InstanceInformationFilterValueSetSchema
>

export const InstanceInformationFilterSchema = v.pipe(
  v.object({
    key: v.intersect([
      InstanceInformationFilterKeySchema,
      v.pipe(v.any(), v.description('The name of the filter. ')),
    ]),
    valueSet: v.intersect([
      InstanceInformationFilterValueSetSchema,
      v.pipe(v.any(), v.description('The filter values.')),
    ]),
  }),
  v.description(
    "<p>Describes a filter for a specific list of managed nodes. You can filter node information by using tags. You specify tags by using a key-value mapping.</p> <p>Use this operation instead of the <a>DescribeInstanceInformationRequest$InstanceInformationFilterList</a> method. The <code>InstanceInformationFilterList</code> method is a legacy method and doesn't support tags. </p>",
  ),
)

export type InstanceInformationFilter = v.InferOutput<typeof InstanceInformationFilterSchema>

export const InstanceInformationFilterListSchema = v.pipe(
  v.array(InstanceInformationFilterSchema),
  v.minLength(0),
)

export type InstanceInformationFilterList = v.InferOutput<
  typeof InstanceInformationFilterListSchema
>

export const InstanceInformationStringFilterKeySchema = v.pipe(v.string(), v.minCodePoints(1))

export type InstanceInformationStringFilterKey = v.InferOutput<
  typeof InstanceInformationStringFilterKeySchema
>

export const InstanceInformationStringFilterSchema = v.pipe(
  v.object({
    Key: v.intersect([
      InstanceInformationStringFilterKeySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The filter key name to describe your managed nodes.</p> <p>Valid filter key values: ActivationIds | AgentVersion | AssociationStatus | IamRole | InstanceIds | PingStatus | PlatformTypes | ResourceType | SourceIds | SourceTypes | "tag-key" | "tag:<code>{keyname}</code> </p> <ul> <li> <p>Valid values for the <code>AssociationStatus</code> filter key: Success | Pending | Failed</p> </li> <li> <p>Valid values for the <code>PingStatus</code> filter key: Online | ConnectionLost | Inactive (deprecated)</p> </li> <li> <p>Valid values for the <code>PlatformType</code> filter key: Windows | Linux | MacOS</p> </li> <li> <p>Valid values for the <code>ResourceType</code> filter key: EC2Instance | ManagedInstance</p> </li> <li> <p>Valid values for the <code>SourceType</code> filter key: AWS::EC2::Instance | AWS::SSM::ManagedInstance | AWS::IoT::Thing</p> </li> <li> <p>Valid tag examples: <code>Key=tag-key,Values=Purpose</code> | <code>Key=tag:Purpose,Values=Test</code>.</p> </li> </ul>',
        ),
      ),
    ]),
    Values: v.intersect([
      InstanceInformationFilterValueSetSchema,
      v.pipe(v.any(), v.description('The filter values.')),
    ]),
  }),
  v.description('The filters to describe or get information about your managed nodes.'),
)

export type InstanceInformationStringFilter = v.InferOutput<
  typeof InstanceInformationStringFilterSchema
>

export const InstanceInformationStringFilterListSchema = v.pipe(
  v.array(InstanceInformationStringFilterSchema),
  v.minLength(0),
)

export type InstanceInformationStringFilterList = v.InferOutput<
  typeof InstanceInformationStringFilterListSchema
>

export const MaxResultsEC2CompatibleSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(5),
  v.maxValue(50),
)

export type MaxResultsEC2Compatible = v.InferOutput<typeof MaxResultsEC2CompatibleSchema>

export const DescribeInstanceInformationRequestSchema = v.partial(
  v.object({
    InstanceInformationFilterList: v.intersect([
      InstanceInformationFilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>This is a legacy method. We recommend that you don't use this method. Instead, use the <code>Filters</code> data type. <code>Filters</code> enables you to return node information by filtering based on tags applied to managed nodes.</p> <note> <p>Attempting to use <code>InstanceInformationFilterList</code> and <code>Filters</code> leads to an exception error. </p> </note>",
        ),
      ),
    ]),
    Filters: v.intersect([
      InstanceInformationStringFilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          "One or more filters. Use a filter to return a more specific list of managed nodes. You can filter based on tags applied to your managed nodes. Tag filters can't be combined with other filter types. Use this <code>Filters</code> data type instead of <code>InstanceInformationFilterList</code>, which is deprecated.",
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsEC2CompatibleSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results. The default value is 10 items. ',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. (You received this token from a previous call.)',
        ),
      ),
    ]),
  }),
)

export type DescribeInstanceInformationRequest = v.InferOutput<
  typeof DescribeInstanceInformationRequestSchema
>

export const InvalidInstanceInformationFilterValueSchema = v.any()

export type InvalidInstanceInformationFilterValue = v.InferOutput<
  typeof InvalidInstanceInformationFilterValueSchema
>

export const SnapshotIdSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/),
  v.codePoints(36),
)

export type SnapshotId = v.InferOutput<typeof SnapshotIdSchema>

export const InstallOverrideListSchema = v.pipe(
  v.string(),
  v.regex(/^https:\/\/.+$|^s3:\/\/([^\/]+)\/(.*?([^\/]+))$/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type InstallOverrideList = v.InferOutput<typeof InstallOverrideListSchema>

export const OwnerInformationSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type OwnerInformation = v.InferOutput<typeof OwnerInformationSchema>

export const PatchInstalledCountSchema = v.pipe(v.number(), v.integer())

export type PatchInstalledCount = v.InferOutput<typeof PatchInstalledCountSchema>

export const PatchInstalledOtherCountSchema = v.pipe(v.number(), v.integer())

export type PatchInstalledOtherCount = v.InferOutput<typeof PatchInstalledOtherCountSchema>

export const PatchInstalledPendingRebootCountSchema = v.pipe(v.number(), v.integer())

export type PatchInstalledPendingRebootCount = v.InferOutput<
  typeof PatchInstalledPendingRebootCountSchema
>

export const PatchInstalledRejectedCountSchema = v.pipe(v.number(), v.integer())

export type PatchInstalledRejectedCount = v.InferOutput<typeof PatchInstalledRejectedCountSchema>

export const PatchMissingCountSchema = v.pipe(v.number(), v.integer())

export type PatchMissingCount = v.InferOutput<typeof PatchMissingCountSchema>

export const PatchFailedCountSchema = v.pipe(v.number(), v.integer())

export type PatchFailedCount = v.InferOutput<typeof PatchFailedCountSchema>

export const PatchUnreportedNotApplicableCountSchema = v.pipe(v.number(), v.integer())

export type PatchUnreportedNotApplicableCount = v.InferOutput<
  typeof PatchUnreportedNotApplicableCountSchema
>

export const PatchNotApplicableCountSchema = v.pipe(v.number(), v.integer())

export type PatchNotApplicableCount = v.InferOutput<typeof PatchNotApplicableCountSchema>

export const PatchOperationTypeSchema = v.picklist(['Scan', 'Install'])

export type PatchOperationType = v.InferOutput<typeof PatchOperationTypeSchema>

export const RebootOptionSchema = v.picklist(['RebootIfNeeded', 'NoReboot'])

export type RebootOption = v.InferOutput<typeof RebootOptionSchema>

export const PatchCriticalNonCompliantCountSchema = v.pipe(v.number(), v.integer())

export type PatchCriticalNonCompliantCount = v.InferOutput<
  typeof PatchCriticalNonCompliantCountSchema
>

export const PatchSecurityNonCompliantCountSchema = v.pipe(v.number(), v.integer())

export type PatchSecurityNonCompliantCount = v.InferOutput<
  typeof PatchSecurityNonCompliantCountSchema
>

export const PatchOtherNonCompliantCountSchema = v.pipe(v.number(), v.integer())

export type PatchOtherNonCompliantCount = v.InferOutput<typeof PatchOtherNonCompliantCountSchema>

export const InstancePatchStateSchema = v.pipe(
  v.object({
    InstanceId: v.intersect([
      InstanceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the managed node the high-level patch compliance information was collected for.',
        ),
      ),
    ]),
    PatchGroup: v.intersect([
      PatchGroupSchema,
      v.pipe(v.any(), v.description('The name of the patch group the managed node belongs to.')),
    ]),
    BaselineId: v.intersect([
      BaselineIdSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the patch baseline used to patch the managed node.'),
      ),
    ]),
    SnapshotId: v.optional(
      v.intersect([
        SnapshotIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the patch baseline snapshot used during the patching operation when this compliance data was collected.',
          ),
        ),
      ]),
    ),
    InstallOverrideList: v.optional(
      v.intersect([
        InstallOverrideListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An https URL or an Amazon Simple Storage Service (Amazon S3) path-style URL to a list of patches to be installed. This patch installation list, which you maintain in an S3 bucket in YAML format and specify in the SSM document <code>AWS-RunPatchBaseline</code>, overrides the patches specified by the default patch baseline.</p> <p>For more information about the <code>InstallOverrideList</code> parameter, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager-about-aws-runpatchbaseline.html">About the <code>AWS-RunPatchBaseline</code> </a> SSM document in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    OwnerInformation: v.optional(
      v.intersect([
        OwnerInformationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Placeholder information. This field will always be empty in the current release of the service.',
          ),
        ),
      ]),
    ),
    InstalledCount: v.optional(
      v.intersect([
        PatchInstalledCountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of patches from the patch baseline that are installed on the managed node.',
          ),
        ),
      ]),
    ),
    InstalledOtherCount: v.optional(
      v.intersect([
        PatchInstalledOtherCountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of patches not specified in the patch baseline that are installed on the managed node.',
          ),
        ),
      ]),
    ),
    InstalledPendingRebootCount: v.optional(
      v.intersect([
        PatchInstalledPendingRebootCountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of patches installed by Patch Manager since the last time the managed node was rebooted.',
          ),
        ),
      ]),
    ),
    InstalledRejectedCount: v.optional(
      v.intersect([
        PatchInstalledRejectedCountSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of patches installed on a managed node that are specified in a <code>RejectedPatches</code> list. Patches with a status of <code>InstalledRejected</code> were typically installed before they were added to a <code>RejectedPatches</code> list.</p> <note> <p>If <code>ALLOW_AS_DEPENDENCY</code> is the specified option for <code>RejectedPatchesAction</code>, the value of <code>InstalledRejectedCount</code> will always be <code>0</code> (zero).</p> </note>',
          ),
        ),
      ]),
    ),
    MissingCount: v.optional(
      v.intersect([
        PatchMissingCountSchema,
        v.pipe(
          v.any(),
          v.description(
            "The number of patches from the patch baseline that are applicable for the managed node but aren't currently installed.",
          ),
        ),
      ]),
    ),
    FailedCount: v.optional(
      v.intersect([
        PatchFailedCountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of patches from the patch baseline that were attempted to be installed during the last patching operation, but failed to install.',
          ),
        ),
      ]),
    ),
    UnreportedNotApplicableCount: v.optional(
      v.intersect([
        PatchUnreportedNotApplicableCountSchema,
        v.pipe(
          v.any(),
          v.description(
            "The number of patches beyond the supported limit of <code>NotApplicableCount</code> that aren't reported by name to Inventory. Inventory is a capability of Amazon Web Services Systems Manager.",
          ),
        ),
      ]),
    ),
    NotApplicableCount: v.optional(
      v.intersect([
        PatchNotApplicableCountSchema,
        v.pipe(
          v.any(),
          v.description(
            "The number of patches from the patch baseline that aren't applicable for the managed node and therefore aren't installed on the node. This number may be truncated if the list of patch names is very large. The number of patches beyond this limit are reported in <code>UnreportedNotApplicableCount</code>.",
          ),
        ),
      ]),
    ),
    OperationStartTime: v.intersect([
      DateTimeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time the most recent patching operation was started on the managed node.',
        ),
      ),
    ]),
    OperationEndTime: v.intersect([
      DateTimeSchema,
      v.pipe(
        v.any(),
        v.description('The time the most recent patching operation completed on the managed node.'),
      ),
    ]),
    Operation: v.intersect([
      PatchOperationTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The type of patching operation that was performed: or </p> <ul> <li> <p> <code>SCAN</code> assesses the patch compliance state.</p> </li> <li> <p> <code>INSTALL</code> installs missing patches.</p> </li> </ul>',
        ),
      ),
    ]),
    LastNoRebootInstallOperationTime: v.optional(
      v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time of the last attempt to patch the managed node with <code>NoReboot</code> specified as the reboot option.',
          ),
        ),
      ]),
    ),
    RebootOption: v.optional(
      v.intersect([
        RebootOptionSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Indicates the reboot option specified in the patch baseline.</p> <note> <p>Reboot options apply to <code>Install</code> operations only. Reboots aren't attempted for Patch Manager <code>Scan</code> operations.</p> </note> <ul> <li> <p> <code>RebootIfNeeded</code>: Patch Manager tries to reboot the managed node if it installed any patches, or if any patches are detected with a status of <code>InstalledPendingReboot</code>.</p> </li> <li> <p> <code>NoReboot</code>: Patch Manager attempts to install missing packages without trying to reboot the system. Patches installed with this option are assigned a status of <code>InstalledPendingReboot</code>. These patches might not be in effect until a reboot is performed.</p> </li> </ul>",
          ),
        ),
      ]),
    ),
    CriticalNonCompliantCount: v.optional(
      v.intersect([
        PatchCriticalNonCompliantCountSchema,
        v.pipe(
          v.any(),
          v.description(
            "The number of patches per node that are specified as <code>Critical</code> for compliance reporting in the patch baseline aren't installed. These patches might be missing, have failed installation, were rejected, or were installed but awaiting a required managed node reboot. The status of these managed nodes is <code>NON_COMPLIANT</code>.",
          ),
        ),
      ]),
    ),
    SecurityNonCompliantCount: v.optional(
      v.intersect([
        PatchSecurityNonCompliantCountSchema,
        v.pipe(
          v.any(),
          v.description(
            "The number of patches per node that are specified as <code>Security</code> in a patch advisory aren't installed. These patches might be missing, have failed installation, were rejected, or were installed but awaiting a required managed node reboot. The status of these managed nodes is <code>NON_COMPLIANT</code>.",
          ),
        ),
      ]),
    ),
    OtherNonCompliantCount: v.optional(
      v.intersect([
        PatchOtherNonCompliantCountSchema,
        v.pipe(
          v.any(),
          v.description(
            "The number of patches per node that are specified as other than <code>Critical</code> or <code>Security</code> but aren't compliant with the patch baseline. The status of these managed nodes is <code>NON_COMPLIANT</code>.",
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Defines the high-level patch compliance state for a managed node, providing information about the number of installed, missing, not applicable, and failed patches along with metadata about the operation when this information was gathered for the managed node.',
  ),
)

export type InstancePatchState = v.InferOutput<typeof InstancePatchStateSchema>

export const InstancePatchStateListSchema = v.array(InstancePatchStateSchema)

export type InstancePatchStateList = v.InferOutput<typeof InstancePatchStateListSchema>

export const DescribeInstancePatchStatesResultSchema = v.partial(
  v.object({
    InstancePatchStates: v.intersect([
      InstancePatchStateListSchema,
      v.pipe(v.any(), v.description('The high-level patch state for the requested managed nodes.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        ),
      ),
    ]),
  }),
)

export type DescribeInstancePatchStatesResult = v.InferOutput<
  typeof DescribeInstancePatchStatesResultSchema
>

export const PatchComplianceMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(10),
  v.maxValue(100),
)

export type PatchComplianceMaxResults = v.InferOutput<typeof PatchComplianceMaxResultsSchema>

export const DescribeInstancePatchStatesRequestSchema = v.object({
  InstanceIds: v.intersect([
    InstanceIdListSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the managed node for which patch state information should be retrieved.',
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. (You received this token from a previous call.)',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      PatchComplianceMaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of managed nodes to return (per page).')),
    ]),
  ),
})

export type DescribeInstancePatchStatesRequest = v.InferOutput<
  typeof DescribeInstancePatchStatesRequestSchema
>

export const InstancePatchStatesListSchema = v.pipe(
  v.array(InstancePatchStateSchema),
  v.minLength(1),
  v.maxLength(5),
)

export type InstancePatchStatesList = v.InferOutput<typeof InstancePatchStatesListSchema>

export const DescribeInstancePatchStatesForPatchGroupResultSchema = v.partial(
  v.object({
    InstancePatchStates: v.intersect([
      InstancePatchStatesListSchema,
      v.pipe(
        v.any(),
        v.description('The high-level patch state for the requested managed nodes. '),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        ),
      ),
    ]),
  }),
)

export type DescribeInstancePatchStatesForPatchGroupResult = v.InferOutput<
  typeof DescribeInstancePatchStatesForPatchGroupResultSchema
>

export const InstancePatchStateFilterKeySchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(200),
)

export type InstancePatchStateFilterKey = v.InferOutput<typeof InstancePatchStateFilterKeySchema>

export const InstancePatchStateFilterValueSchema = v.string()

export type InstancePatchStateFilterValue = v.InferOutput<
  typeof InstancePatchStateFilterValueSchema
>

export const InstancePatchStateFilterValuesSchema = v.pipe(
  v.array(InstancePatchStateFilterValueSchema),
  v.length(1),
)

export type InstancePatchStateFilterValues = v.InferOutput<
  typeof InstancePatchStateFilterValuesSchema
>

export const InstancePatchStateOperatorTypeSchema = v.picklist([
  'Equal',
  'NotEqual',
  'LessThan',
  'GreaterThan',
])

export type InstancePatchStateOperatorType = v.InferOutput<
  typeof InstancePatchStateOperatorTypeSchema
>

export const InstancePatchStateFilterSchema = v.pipe(
  v.object({
    Key: v.intersect([
      InstancePatchStateFilterKeySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The key for the filter. Supported values include the following:</p> <ul> <li> <p> <code>InstalledCount</code> </p> </li> <li> <p> <code>InstalledOtherCount</code> </p> </li> <li> <p> <code>InstalledPendingRebootCount</code> </p> </li> <li> <p> <code>InstalledRejectedCount</code> </p> </li> <li> <p> <code>MissingCount</code> </p> </li> <li> <p> <code>FailedCount</code> </p> </li> <li> <p> <code>UnreportedNotApplicableCount</code> </p> </li> <li> <p> <code>NotApplicableCount</code> </p> </li> </ul>',
        ),
      ),
    ]),
    Values: v.intersect([
      InstancePatchStateFilterValuesSchema,
      v.pipe(
        v.any(),
        v.description('The value for the filter. Must be an integer greater than or equal to 0.'),
      ),
    ]),
    Type: v.intersect([
      InstancePatchStateOperatorTypeSchema,
      v.pipe(
        v.any(),
        v.description('The type of comparison that should be performed for the value.'),
      ),
    ]),
  }),
  v.description(
    '<p>Defines a filter used in <a>DescribeInstancePatchStatesForPatchGroup</a> to scope down the information returned by the API.</p> <p> <b>Example</b>: To filter for all managed nodes in a patch group having more than three patches with a <code>FailedCount</code> status, use the following for the filter:</p> <ul> <li> <p>Value for <code>Key</code>: <code>FailedCount</code> </p> </li> <li> <p>Value for <code>Type</code>: <code>GreaterThan</code> </p> </li> <li> <p>Value for <code>Values</code>: <code>3</code> </p> </li> </ul>',
  ),
)

export type InstancePatchStateFilter = v.InferOutput<typeof InstancePatchStateFilterSchema>

export const InstancePatchStateFilterListSchema = v.pipe(
  v.array(InstancePatchStateFilterSchema),
  v.minLength(0),
  v.maxLength(4),
)

export type InstancePatchStateFilterList = v.InferOutput<typeof InstancePatchStateFilterListSchema>

export const DescribeInstancePatchStatesForPatchGroupRequestSchema = v.object({
  PatchGroup: v.intersect([
    PatchGroupSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the patch group for which the patch state information should be retrieved.',
      ),
    ),
  ]),
  Filters: v.optional(
    v.intersect([
      InstancePatchStateFilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Each entry in the array is a structure containing:</p> <ul> <li> <p>Key (string between 1 and 200 characters)</p> </li> <li> <p>Values (array containing a single string)</p> </li> <li> <p>Type (string "Equal", "NotEqual", "LessThan", "GreaterThan")</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. (You received this token from a previous call.)',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      PatchComplianceMaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of patches to return (per page).')),
    ]),
  ),
})

export type DescribeInstancePatchStatesForPatchGroupRequest = v.InferOutput<
  typeof DescribeInstancePatchStatesForPatchGroupRequestSchema
>

export const PatchComplianceDataStateSchema = v.picklist([
  'INSTALLED',
  'INSTALLED_OTHER',
  'INSTALLED_PENDING_REBOOT',
  'INSTALLED_REJECTED',
  'MISSING',
  'NOT_APPLICABLE',
  'FAILED',
])

export type PatchComplianceDataState = v.InferOutput<typeof PatchComplianceDataStateSchema>

export const PatchCVEIdsSchema = v.string()

export type PatchCVEIds = v.InferOutput<typeof PatchCVEIdsSchema>

export const PatchComplianceDataSchema = v.pipe(
  v.object({
    Title: v.intersect([
      PatchTitleSchema,
      v.pipe(v.any(), v.description('The title of the patch.')),
    ]),
    KBId: v.intersect([
      PatchKbNumberSchema,
      v.pipe(v.any(), v.description('The operating system-specific ID of the patch.')),
    ]),
    Classification: v.intersect([
      PatchClassificationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The classification of the patch, such as <code>SecurityUpdates</code>, <code>Updates</code>, and <code>CriticalUpdates</code>.',
        ),
      ),
    ]),
    Severity: v.intersect([
      PatchSeveritySchema,
      v.pipe(
        v.any(),
        v.description(
          'The severity of the patch such as <code>Critical</code>, <code>Important</code>, and <code>Moderate</code>.',
        ),
      ),
    ]),
    State: v.intersect([
      PatchComplianceDataStateSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The state of the patch on the managed node, such as INSTALLED or FAILED.</p> <p>For descriptions of each patch state, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-compliance-about.html#sysman-compliance-monitor-patch">About patch compliance</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
        ),
      ),
    ]),
    InstalledTime: v.intersect([
      DateTimeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The date/time the patch was installed on the managed node. Not all operating systems provide this level of information.',
        ),
      ),
    ]),
    CVEIds: v.optional(
      v.intersect([
        PatchCVEIdsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The IDs of one or more Common Vulnerabilities and Exposure (CVE) issues that are resolved by the patch.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Information about the state of a patch on a particular managed node as it relates to the patch baseline used to patch the node.',
  ),
)

export type PatchComplianceData = v.InferOutput<typeof PatchComplianceDataSchema>

export const PatchComplianceDataListSchema = v.array(PatchComplianceDataSchema)

export type PatchComplianceDataList = v.InferOutput<typeof PatchComplianceDataListSchema>

export const DescribeInstancePatchesResultSchema = v.partial(
  v.object({
    Patches: v.intersect([
      PatchComplianceDataListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Each entry in the array is a structure containing:</p> <ul> <li> <p>Title (string)</p> </li> <li> <p>KBId (string)</p> </li> <li> <p>Classification (string)</p> </li> <li> <p>Severity (string)</p> </li> <li> <p>State (string, such as "INSTALLED" or "FAILED")</p> </li> <li> <p>InstalledTime (DateTime)</p> </li> <li> <p>InstalledBy (string)</p> </li> </ul>',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        ),
      ),
    ]),
  }),
)

export type DescribeInstancePatchesResult = v.InferOutput<
  typeof DescribeInstancePatchesResultSchema
>

export const DescribeInstancePatchesRequestSchema = v.object({
  InstanceId: v.intersect([
    InstanceIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the managed node whose patch state information should be retrieved.',
      ),
    ),
  ]),
  Filters: v.optional(
    v.intersect([
      PatchOrchestratorFilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Each element in the array is a structure containing a key-value pair.</p> <p>Supported keys for <code>DescribeInstancePatches</code>include the following:</p> <ul> <li> <p> <b> <code>Classification</code> </b> </p> <p>Sample values: <code>Security</code> | <code>SecurityUpdates</code> </p> </li> <li> <p> <b> <code>KBId</code> </b> </p> <p>Sample values: <code>KB4480056</code> | <code>java-1.7.0-openjdk.x86_64</code> </p> </li> <li> <p> <b> <code>Severity</code> </b> </p> <p>Sample values: <code>Important</code> | <code>Medium</code> | <code>Low</code> </p> </li> <li> <p> <b> <code>State</code> </b> </p> <p>Sample values: <code>Installed</code> | <code>InstalledOther</code> | <code>InstalledPendingReboot</code> </p> </li> </ul>',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. (You received this token from a previous call.)',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      PatchComplianceMaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of patches to return (per page).')),
    ]),
  ),
})

export type DescribeInstancePatchesRequest = v.InferOutput<
  typeof DescribeInstancePatchesRequestSchema
>

export const InventoryDeletionStartTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type InventoryDeletionStartTime = v.InferOutput<typeof InventoryDeletionStartTimeSchema>

export const InventoryDeletionStatusSchema = v.picklist(['InProgress', 'Complete'])

export type InventoryDeletionStatus = v.InferOutput<typeof InventoryDeletionStatusSchema>

export const InventoryDeletionLastStatusMessageSchema = v.string()

export type InventoryDeletionLastStatusMessage = v.InferOutput<
  typeof InventoryDeletionLastStatusMessageSchema
>

export const InventoryDeletionLastStatusUpdateTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type InventoryDeletionLastStatusUpdateTime = v.InferOutput<
  typeof InventoryDeletionLastStatusUpdateTimeSchema
>

export const InventoryDeletionStatusItemSchema = v.pipe(
  v.partial(
    v.object({
      DeletionId: v.intersect([
        UUIDSchema,
        v.pipe(
          v.any(),
          v.description('The deletion ID returned by the <code>DeleteInventory</code> operation.'),
        ),
      ]),
      TypeName: v.intersect([
        InventoryItemTypeNameSchema,
        v.pipe(v.any(), v.description('The name of the inventory data type.')),
      ]),
      DeletionStartTime: v.intersect([
        InventoryDeletionStartTimeSchema,
        v.pipe(v.any(), v.description('The UTC timestamp when the delete operation started.')),
      ]),
      LastStatus: v.intersect([
        InventoryDeletionStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the operation. Possible values are InProgress and Complete.',
          ),
        ),
      ]),
      LastStatusMessage: v.intersect([
        InventoryDeletionLastStatusMessageSchema,
        v.pipe(v.any(), v.description('Information about the status.')),
      ]),
      DeletionSummary: v.intersect([
        InventoryDeletionSummarySchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the delete operation. For more information about this summary, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-inventory-custom.html#sysman-inventory-delete">Understanding the delete inventory summary</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
          ),
        ),
      ]),
      LastStatusUpdateTime: v.intersect([
        InventoryDeletionLastStatusUpdateTimeSchema,
        v.pipe(v.any(), v.description('The UTC timestamp of when the last status report.')),
      ]),
    }),
  ),
  v.description('Status information returned by the <code>DeleteInventory</code> operation.'),
)

export type InventoryDeletionStatusItem = v.InferOutput<typeof InventoryDeletionStatusItemSchema>

export const InventoryDeletionsListSchema = v.array(InventoryDeletionStatusItemSchema)

export type InventoryDeletionsList = v.InferOutput<typeof InventoryDeletionsListSchema>

export const DescribeInventoryDeletionsResultSchema = v.partial(
  v.object({
    InventoryDeletions: v.intersect([
      InventoryDeletionsListSchema,
      v.pipe(v.any(), v.description('A list of status items for deleted inventory.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. Use this token to get the next set of results.',
        ),
      ),
    ]),
  }),
)

export type DescribeInventoryDeletionsResult = v.InferOutput<
  typeof DescribeInventoryDeletionsResultSchema
>

export const DescribeInventoryDeletionsRequestSchema = v.partial(
  v.object({
    DeletionId: v.intersect([
      UUIDSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specify the delete inventory ID for which you want information. This ID was returned by the <code>DeleteInventory</code> operation.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('A token to start the list. Use this token to get the next set of results. '),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        ),
      ),
    ]),
  }),
)

export type DescribeInventoryDeletionsRequest = v.InferOutput<
  typeof DescribeInventoryDeletionsRequestSchema
>

export const InvalidDeletionIdExceptionSchema = v.any()

export type InvalidDeletionIdException = v.InferOutput<typeof InvalidDeletionIdExceptionSchema>

export const MaintenanceWindowExecutionTaskIdSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9a-fA-F]{8}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{12}$/),
  v.codePoints(36),
)

export type MaintenanceWindowExecutionTaskId = v.InferOutput<
  typeof MaintenanceWindowExecutionTaskIdSchema
>

export const MaintenanceWindowExecutionTaskInvocationIdSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9a-fA-F]{8}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{12}$/),
  v.codePoints(36),
)

export type MaintenanceWindowExecutionTaskInvocationId = v.InferOutput<
  typeof MaintenanceWindowExecutionTaskInvocationIdSchema
>

export const MaintenanceWindowExecutionTaskExecutionIdSchema = v.string()

export type MaintenanceWindowExecutionTaskExecutionId = v.InferOutput<
  typeof MaintenanceWindowExecutionTaskExecutionIdSchema
>

export const MaintenanceWindowTaskTypeSchema = v.picklist([
  'RUN_COMMAND',
  'AUTOMATION',
  'STEP_FUNCTIONS',
  'LAMBDA',
])

export type MaintenanceWindowTaskType = v.InferOutput<typeof MaintenanceWindowTaskTypeSchema>

export const MaintenanceWindowExecutionTaskInvocationParametersSchema = v.string()

export type MaintenanceWindowExecutionTaskInvocationParameters = v.InferOutput<
  typeof MaintenanceWindowExecutionTaskInvocationParametersSchema
>

export const MaintenanceWindowExecutionStatusSchema = v.picklist([
  'PENDING',
  'IN_PROGRESS',
  'SUCCESS',
  'FAILED',
  'TIMED_OUT',
  'CANCELLING',
  'CANCELLED',
  'SKIPPED_OVERLAPPING',
])

export type MaintenanceWindowExecutionStatus = v.InferOutput<
  typeof MaintenanceWindowExecutionStatusSchema
>

export const MaintenanceWindowExecutionStatusDetailsSchema = v.pipe(
  v.string(),
  v.minCodePoints(0),
  v.maxCodePoints(250),
)

export type MaintenanceWindowExecutionStatusDetails = v.InferOutput<
  typeof MaintenanceWindowExecutionStatusDetailsSchema
>

export const MaintenanceWindowTaskTargetIdSchema = v.pipe(v.string(), v.maxCodePoints(36))

export type MaintenanceWindowTaskTargetId = v.InferOutput<
  typeof MaintenanceWindowTaskTargetIdSchema
>

export const MaintenanceWindowExecutionTaskInvocationIdentitySchema = v.pipe(
  v.partial(
    v.object({
      WindowExecutionId: v.intersect([
        MaintenanceWindowExecutionIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the maintenance window execution that ran the task.'),
        ),
      ]),
      TaskExecutionId: v.intersect([
        MaintenanceWindowExecutionTaskIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the specific task execution in the maintenance window execution.',
          ),
        ),
      ]),
      InvocationId: v.intersect([
        MaintenanceWindowExecutionTaskInvocationIdSchema,
        v.pipe(v.any(), v.description('The ID of the task invocation.')),
      ]),
      ExecutionId: v.intersect([
        MaintenanceWindowExecutionTaskExecutionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the action performed in the service that actually handled the task invocation. If the task type is <code>RUN_COMMAND</code>, this value is the command ID.',
          ),
        ),
      ]),
      TaskType: v.intersect([
        MaintenanceWindowTaskTypeSchema,
        v.pipe(v.any(), v.description('The task type.')),
      ]),
      Parameters: v.intersect([
        MaintenanceWindowExecutionTaskInvocationParametersSchema,
        v.pipe(
          v.any(),
          v.description('The parameters that were provided for the invocation when it was run.'),
        ),
      ]),
      Status: v.intersect([
        MaintenanceWindowExecutionStatusSchema,
        v.pipe(v.any(), v.description('The status of the task invocation.')),
      ]),
      StatusDetails: v.intersect([
        MaintenanceWindowExecutionStatusDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The details explaining the status of the task invocation. Not available for all status values. ',
          ),
        ),
      ]),
      StartTime: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The time the invocation started.')),
      ]),
      EndTime: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The time the invocation finished.')),
      ]),
      OwnerInformation: v.intersect([
        OwnerInformationSchema,
        v.pipe(
          v.any(),
          v.description(
            'User-provided value that was specified when the target was registered with the maintenance window. This was also included in any Amazon CloudWatch Events events raised during the task invocation.',
          ),
        ),
      ]),
      WindowTargetId: v.intersect([
        MaintenanceWindowTaskTargetIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the target definition in this maintenance window the invocation was performed for.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes the information about a task invocation for a particular target as part of a task execution performed as part of a maintenance window execution.',
  ),
)

export type MaintenanceWindowExecutionTaskInvocationIdentity = v.InferOutput<
  typeof MaintenanceWindowExecutionTaskInvocationIdentitySchema
>

export const MaintenanceWindowExecutionTaskInvocationIdentityListSchema = v.array(
  MaintenanceWindowExecutionTaskInvocationIdentitySchema,
)

export type MaintenanceWindowExecutionTaskInvocationIdentityList = v.InferOutput<
  typeof MaintenanceWindowExecutionTaskInvocationIdentityListSchema
>

export const DescribeMaintenanceWindowExecutionTaskInvocationsResultSchema = v.partial(
  v.object({
    WindowExecutionTaskInvocationIdentities: v.intersect([
      MaintenanceWindowExecutionTaskInvocationIdentityListSchema,
      v.pipe(
        v.any(),
        v.description('Information about the task invocation results per invocation.'),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        ),
      ),
    ]),
  }),
)

export type DescribeMaintenanceWindowExecutionTaskInvocationsResult = v.InferOutput<
  typeof DescribeMaintenanceWindowExecutionTaskInvocationsResultSchema
>

export const MaintenanceWindowFilterKeySchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type MaintenanceWindowFilterKey = v.InferOutput<typeof MaintenanceWindowFilterKeySchema>

export const MaintenanceWindowFilterValueSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type MaintenanceWindowFilterValue = v.InferOutput<typeof MaintenanceWindowFilterValueSchema>

export const MaintenanceWindowFilterValuesSchema = v.array(MaintenanceWindowFilterValueSchema)

export type MaintenanceWindowFilterValues = v.InferOutput<
  typeof MaintenanceWindowFilterValuesSchema
>

export const MaintenanceWindowFilterSchema = v.pipe(
  v.partial(
    v.object({
      Key: v.intersect([
        MaintenanceWindowFilterKeySchema,
        v.pipe(v.any(), v.description('The name of the filter.')),
      ]),
      Values: v.intersect([
        MaintenanceWindowFilterValuesSchema,
        v.pipe(v.any(), v.description('The filter values.')),
      ]),
    }),
  ),
  v.description(
    '<p>Filter used in the request. Supported filter keys depend on the API operation that includes the filter. API operations that use <code>MaintenanceWindowFilter&gt;</code> include the following:</p> <ul> <li> <p> <a>DescribeMaintenanceWindowExecutions</a> </p> </li> <li> <p> <a>DescribeMaintenanceWindowExecutionTaskInvocations</a> </p> </li> <li> <p> <a>DescribeMaintenanceWindowExecutionTasks</a> </p> </li> <li> <p> <a>DescribeMaintenanceWindows</a> </p> </li> <li> <p> <a>DescribeMaintenanceWindowTargets</a> </p> </li> <li> <p> <a>DescribeMaintenanceWindowTasks</a> </p> </li> </ul>',
  ),
)

export type MaintenanceWindowFilter = v.InferOutput<typeof MaintenanceWindowFilterSchema>

export const MaintenanceWindowFilterListSchema = v.pipe(
  v.array(MaintenanceWindowFilterSchema),
  v.minLength(0),
  v.maxLength(5),
)

export type MaintenanceWindowFilterList = v.InferOutput<typeof MaintenanceWindowFilterListSchema>

export const MaintenanceWindowMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(10),
  v.maxValue(100),
)

export type MaintenanceWindowMaxResults = v.InferOutput<typeof MaintenanceWindowMaxResultsSchema>

export const DescribeMaintenanceWindowExecutionTaskInvocationsRequestSchema = v.object({
  WindowExecutionId: v.intersect([
    MaintenanceWindowExecutionIdSchema,
    v.pipe(
      v.any(),
      v.description('The ID of the maintenance window execution the task is part of.'),
    ),
  ]),
  TaskId: v.intersect([
    MaintenanceWindowExecutionTaskIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the specific task in the maintenance window task that should be retrieved.',
      ),
    ),
  ]),
  Filters: v.optional(
    v.intersect([
      MaintenanceWindowFilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Optional filters used to scope down the returned task invocations. The supported filter key is <code>STATUS</code> with the corresponding values <code>PENDING</code>, <code>IN_PROGRESS</code>, <code>SUCCESS</code>, <code>FAILED</code>, <code>TIMED_OUT</code>, <code>CANCELLING</code>, and <code>CANCELLED</code>.',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaintenanceWindowMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. (You received this token from a previous call.)',
        ),
      ),
    ]),
  ),
})

export type DescribeMaintenanceWindowExecutionTaskInvocationsRequest = v.InferOutput<
  typeof DescribeMaintenanceWindowExecutionTaskInvocationsRequestSchema
>

export const MaintenanceWindowTaskArnSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(1600),
)

export type MaintenanceWindowTaskArn = v.InferOutput<typeof MaintenanceWindowTaskArnSchema>

export const MaintenanceWindowExecutionTaskIdentitySchema = v.pipe(
  v.partial(
    v.object({
      WindowExecutionId: v.intersect([
        MaintenanceWindowExecutionIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the maintenance window execution that ran the task.'),
        ),
      ]),
      TaskExecutionId: v.intersect([
        MaintenanceWindowExecutionTaskIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the specific task execution in the maintenance window execution.',
          ),
        ),
      ]),
      Status: v.intersect([
        MaintenanceWindowExecutionStatusSchema,
        v.pipe(v.any(), v.description('The status of the task execution.')),
      ]),
      StatusDetails: v.intersect([
        MaintenanceWindowExecutionStatusDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The details explaining the status of the task execution. Not available for all status values.',
          ),
        ),
      ]),
      StartTime: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The time the task execution started.')),
      ]),
      EndTime: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The time the task execution finished.')),
      ]),
      TaskArn: v.intersect([
        MaintenanceWindowTaskArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the task that ran.')),
      ]),
      TaskType: v.intersect([
        MaintenanceWindowTaskTypeSchema,
        v.pipe(v.any(), v.description('The type of task that ran.')),
      ]),
      AlarmConfiguration: v.intersect([
        AlarmConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The details for the CloudWatch alarm applied to your maintenance window task.',
          ),
        ),
      ]),
      TriggeredAlarms: v.intersect([
        AlarmStateInformationListSchema,
        v.pipe(
          v.any(),
          v.description('The CloudWatch alarm that was invoked by the maintenance window task.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Information about a task execution performed as part of a maintenance window execution.',
  ),
)

export type MaintenanceWindowExecutionTaskIdentity = v.InferOutput<
  typeof MaintenanceWindowExecutionTaskIdentitySchema
>

export const MaintenanceWindowExecutionTaskIdentityListSchema = v.array(
  MaintenanceWindowExecutionTaskIdentitySchema,
)

export type MaintenanceWindowExecutionTaskIdentityList = v.InferOutput<
  typeof MaintenanceWindowExecutionTaskIdentityListSchema
>

export const DescribeMaintenanceWindowExecutionTasksResultSchema = v.partial(
  v.object({
    WindowExecutionTaskIdentities: v.intersect([
      MaintenanceWindowExecutionTaskIdentityListSchema,
      v.pipe(v.any(), v.description('Information about the task executions.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        ),
      ),
    ]),
  }),
)

export type DescribeMaintenanceWindowExecutionTasksResult = v.InferOutput<
  typeof DescribeMaintenanceWindowExecutionTasksResultSchema
>

export const DescribeMaintenanceWindowExecutionTasksRequestSchema = v.object({
  WindowExecutionId: v.intersect([
    MaintenanceWindowExecutionIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the maintenance window execution whose task executions should be retrieved.',
      ),
    ),
  ]),
  Filters: v.optional(
    v.intersect([
      MaintenanceWindowFilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Optional filters used to scope down the returned tasks. The supported filter key is <code>STATUS</code> with the corresponding values <code>PENDING</code>, <code>IN_PROGRESS</code>, <code>SUCCESS</code>, <code>FAILED</code>, <code>TIMED_OUT</code>, <code>CANCELLING</code>, and <code>CANCELLED</code>.',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaintenanceWindowMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. (You received this token from a previous call.)',
        ),
      ),
    ]),
  ),
})

export type DescribeMaintenanceWindowExecutionTasksRequest = v.InferOutput<
  typeof DescribeMaintenanceWindowExecutionTasksRequestSchema
>

export const MaintenanceWindowExecutionSchema = v.pipe(
  v.partial(
    v.object({
      WindowId: v.intersect([
        MaintenanceWindowIdSchema,
        v.pipe(v.any(), v.description('The ID of the maintenance window.')),
      ]),
      WindowExecutionId: v.intersect([
        MaintenanceWindowExecutionIdSchema,
        v.pipe(v.any(), v.description('The ID of the maintenance window execution.')),
      ]),
      Status: v.intersect([
        MaintenanceWindowExecutionStatusSchema,
        v.pipe(v.any(), v.description('The status of the execution.')),
      ]),
      StatusDetails: v.intersect([
        MaintenanceWindowExecutionStatusDetailsSchema,
        v.pipe(
          v.any(),
          v.description('The details explaining the status. Not available for all status values.'),
        ),
      ]),
      StartTime: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The time the execution started.')),
      ]),
      EndTime: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The time the execution finished.')),
      ]),
    }),
  ),
  v.description('Describes the information about an execution of a maintenance window. '),
)

export type MaintenanceWindowExecution = v.InferOutput<typeof MaintenanceWindowExecutionSchema>

export const MaintenanceWindowExecutionListSchema = v.array(MaintenanceWindowExecutionSchema)

export type MaintenanceWindowExecutionList = v.InferOutput<
  typeof MaintenanceWindowExecutionListSchema
>

export const DescribeMaintenanceWindowExecutionsResultSchema = v.partial(
  v.object({
    WindowExecutions: v.intersect([
      MaintenanceWindowExecutionListSchema,
      v.pipe(v.any(), v.description('Information about the maintenance window executions.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        ),
      ),
    ]),
  }),
)

export type DescribeMaintenanceWindowExecutionsResult = v.InferOutput<
  typeof DescribeMaintenanceWindowExecutionsResultSchema
>

export const DescribeMaintenanceWindowExecutionsRequestSchema = v.object({
  WindowId: v.intersect([
    MaintenanceWindowIdSchema,
    v.pipe(
      v.any(),
      v.description('The ID of the maintenance window whose executions should be retrieved.'),
    ),
  ]),
  Filters: v.optional(
    v.intersect([
      MaintenanceWindowFilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Each entry in the array is a structure containing:</p> <ul> <li> <p>Key. A string between 1 and 128 characters. Supported keys include <code>ExecutedBefore</code> and <code>ExecutedAfter</code>.</p> </li> <li> <p>Values. An array of strings, each between 1 and 256 characters. Supported values are date/time strings in a valid ISO 8601 date/time format, such as <code>2021-11-04T05:00:00Z</code>.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaintenanceWindowMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. (You received this token from a previous call.)',
        ),
      ),
    ]),
  ),
})

export type DescribeMaintenanceWindowExecutionsRequest = v.InferOutput<
  typeof DescribeMaintenanceWindowExecutionsRequestSchema
>

export const ScheduledWindowExecutionSchema = v.pipe(
  v.partial(
    v.object({
      WindowId: v.intersect([
        MaintenanceWindowIdSchema,
        v.pipe(v.any(), v.description('The ID of the maintenance window to be run.')),
      ]),
      Name: v.intersect([
        MaintenanceWindowNameSchema,
        v.pipe(v.any(), v.description('The name of the maintenance window to be run.')),
      ]),
      ExecutionTime: v.intersect([
        MaintenanceWindowStringDateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in ISO-8601 Extended format, that the maintenance window is scheduled to be run.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about a scheduled execution for a maintenance window.'),
)

export type ScheduledWindowExecution = v.InferOutput<typeof ScheduledWindowExecutionSchema>

export const ScheduledWindowExecutionListSchema = v.array(ScheduledWindowExecutionSchema)

export type ScheduledWindowExecutionList = v.InferOutput<typeof ScheduledWindowExecutionListSchema>

export const DescribeMaintenanceWindowScheduleResultSchema = v.partial(
  v.object({
    ScheduledWindowExecutions: v.intersect([
      ScheduledWindowExecutionListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Information about maintenance window executions scheduled for the specified time range.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. (You use this token in the next call.)',
        ),
      ),
    ]),
  }),
)

export type DescribeMaintenanceWindowScheduleResult = v.InferOutput<
  typeof DescribeMaintenanceWindowScheduleResultSchema
>

export const MaintenanceWindowResourceTypeSchema = v.picklist(['INSTANCE', 'RESOURCE_GROUP'])

export type MaintenanceWindowResourceType = v.InferOutput<
  typeof MaintenanceWindowResourceTypeSchema
>

export const MaintenanceWindowSearchMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
)

export type MaintenanceWindowSearchMaxResults = v.InferOutput<
  typeof MaintenanceWindowSearchMaxResultsSchema
>

export const DescribeMaintenanceWindowScheduleRequestSchema = v.partial(
  v.object({
    WindowId: v.intersect([
      MaintenanceWindowIdSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the maintenance window to retrieve information about.'),
      ),
    ]),
    Targets: v.intersect([
      TargetsSchema,
      v.pipe(
        v.any(),
        v.description('The managed node ID or key-value pair to retrieve information about.'),
      ),
    ]),
    ResourceType: v.intersect([
      MaintenanceWindowResourceTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of resource you want to retrieve information about. For example, <code>INSTANCE</code>.',
        ),
      ),
    ]),
    Filters: v.intersect([
      PatchOrchestratorFilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Filters used to limit the range of results. For example, you can limit maintenance window executions to only those scheduled before or after a certain date and time.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaintenanceWindowSearchMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. (You received this token from a previous call.)',
        ),
      ),
    ]),
  }),
)

export type DescribeMaintenanceWindowScheduleRequest = v.InferOutput<
  typeof DescribeMaintenanceWindowScheduleRequestSchema
>

export const MaintenanceWindowTargetSchema = v.pipe(
  v.partial(
    v.object({
      WindowId: v.intersect([
        MaintenanceWindowIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the maintenance window to register the target with.'),
        ),
      ]),
      WindowTargetId: v.intersect([
        MaintenanceWindowTargetIdSchema,
        v.pipe(v.any(), v.description('The ID of the target.')),
      ]),
      ResourceType: v.intersect([
        MaintenanceWindowResourceTypeSchema,
        v.pipe(
          v.any(),
          v.description('The type of target that is being registered with the maintenance window.'),
        ),
      ]),
      Targets: v.intersect([
        TargetsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The targets, either managed nodes or tags.</p> <p>Specify managed nodes using the following format:</p> <p> <code>Key=instanceids,Values=&lt;instanceid1&gt;,&lt;instanceid2&gt;</code> </p> <p>Tags are specified using the following format:</p> <p> <code>Key=&lt;tag name&gt;,Values=&lt;tag value&gt;</code>.</p>',
          ),
        ),
      ]),
      OwnerInformation: v.intersect([
        OwnerInformationSchema,
        v.pipe(
          v.any(),
          v.description(
            'A user-provided value that will be included in any Amazon CloudWatch Events events that are raised while running tasks for these targets in this maintenance window.',
          ),
        ),
      ]),
      Name: v.intersect([
        MaintenanceWindowNameSchema,
        v.pipe(v.any(), v.description('The name for the maintenance window target.')),
      ]),
      Description: v.intersect([
        MaintenanceWindowDescriptionSchema,
        v.pipe(v.any(), v.description('A description for the target.')),
      ]),
    }),
  ),
  v.description('The target registered with the maintenance window.'),
)

export type MaintenanceWindowTarget = v.InferOutput<typeof MaintenanceWindowTargetSchema>

export const MaintenanceWindowTargetListSchema = v.array(MaintenanceWindowTargetSchema)

export type MaintenanceWindowTargetList = v.InferOutput<typeof MaintenanceWindowTargetListSchema>

export const DescribeMaintenanceWindowTargetsResultSchema = v.partial(
  v.object({
    Targets: v.intersect([
      MaintenanceWindowTargetListSchema,
      v.pipe(v.any(), v.description('Information about the targets in the maintenance window.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        ),
      ),
    ]),
  }),
)

export type DescribeMaintenanceWindowTargetsResult = v.InferOutput<
  typeof DescribeMaintenanceWindowTargetsResultSchema
>

export const DescribeMaintenanceWindowTargetsRequestSchema = v.object({
  WindowId: v.intersect([
    MaintenanceWindowIdSchema,
    v.pipe(
      v.any(),
      v.description('The ID of the maintenance window whose targets should be retrieved.'),
    ),
  ]),
  Filters: v.optional(
    v.intersect([
      MaintenanceWindowFilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Optional filters that can be used to narrow down the scope of the returned window targets. The supported filter keys are <code>Type</code>, <code>WindowTargetId</code>, and <code>OwnerInformation</code>.',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaintenanceWindowMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. (You received this token from a previous call.)',
        ),
      ),
    ]),
  ),
})

export type DescribeMaintenanceWindowTargetsRequest = v.InferOutput<
  typeof DescribeMaintenanceWindowTargetsRequestSchema
>

export const MaintenanceWindowTaskParameterValueSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type MaintenanceWindowTaskParameterValue = v.InferOutput<
  typeof MaintenanceWindowTaskParameterValueSchema
>

export const MaintenanceWindowTaskParameterValueListSchema = v.array(
  MaintenanceWindowTaskParameterValueSchema,
)

export type MaintenanceWindowTaskParameterValueList = v.InferOutput<
  typeof MaintenanceWindowTaskParameterValueListSchema
>

export const MaintenanceWindowTaskParameterValueExpressionSchema = v.pipe(
  v.partial(
    v.object({
      Values: v.intersect([
        MaintenanceWindowTaskParameterValueListSchema,
        v.pipe(
          v.any(),
          v.description(
            'This field contains an array of 0 or more strings, each 1 to 255 characters in length.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Defines the values for a task parameter.'),
)

export type MaintenanceWindowTaskParameterValueExpression = v.InferOutput<
  typeof MaintenanceWindowTaskParameterValueExpressionSchema
>

export const MaintenanceWindowTaskParametersSchema = v.record(
  v.string(),
  MaintenanceWindowTaskParameterValueExpressionSchema,
)

export type MaintenanceWindowTaskParameters = v.InferOutput<
  typeof MaintenanceWindowTaskParametersSchema
>

export const MaintenanceWindowTaskPrioritySchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type MaintenanceWindowTaskPriority = v.InferOutput<
  typeof MaintenanceWindowTaskPrioritySchema
>

export const LoggingInfoSchema = v.pipe(
  v.object({
    S3BucketName: v.intersect([
      S3BucketNameSchema,
      v.pipe(v.any(), v.description('The name of an S3 bucket where execution logs are stored.')),
    ]),
    S3KeyPrefix: v.optional(
      v.intersect([
        S3KeyPrefixSchema,
        v.pipe(v.any(), v.description('(Optional) The S3 bucket subfolder. ')),
      ]),
    ),
    S3Region: v.intersect([
      S3RegionSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Web Services Region where the S3 bucket is located.'),
      ),
    ]),
  }),
  v.description(
    '<p>Information about an Amazon Simple Storage Service (Amazon S3) bucket to write managed node-level logs to.</p> <note> <p> <code>LoggingInfo</code> has been deprecated. To specify an Amazon Simple Storage Service (Amazon S3) bucket to contain logs, instead use the <code>OutputS3BucketName</code> and <code>OutputS3KeyPrefix</code> options in the <code>TaskInvocationParameters</code> structure. For information about how Amazon Web Services Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> </note>',
  ),
)

export type LoggingInfo = v.InferOutput<typeof LoggingInfoSchema>

export const ServiceRoleSchema = v.string()

export type ServiceRole = v.InferOutput<typeof ServiceRoleSchema>

export const MaintenanceWindowTaskCutoffBehaviorSchema = v.picklist([
  'CONTINUE_TASK',
  'CANCEL_TASK',
])

export type MaintenanceWindowTaskCutoffBehavior = v.InferOutput<
  typeof MaintenanceWindowTaskCutoffBehaviorSchema
>

export const MaintenanceWindowTaskSchema = v.pipe(
  v.partial(
    v.object({
      WindowId: v.intersect([
        MaintenanceWindowIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the maintenance window where the task is registered.'),
        ),
      ]),
      WindowTaskId: v.intersect([
        MaintenanceWindowTaskIdSchema,
        v.pipe(v.any(), v.description('The task ID.')),
      ]),
      TaskArn: v.intersect([
        MaintenanceWindowTaskArnSchema,
        v.pipe(
          v.any(),
          v.description(
            "The resource that the task uses during execution. For <code>RUN_COMMAND</code> and <code>AUTOMATION</code> task types, <code>TaskArn</code> is the Amazon Web Services Systems Manager (SSM document) name or ARN. For <code>LAMBDA</code> tasks, it's the function name or ARN. For <code>STEP_FUNCTIONS</code> tasks, it's the state machine ARN.",
          ),
        ),
      ]),
      Type: v.intersect([
        MaintenanceWindowTaskTypeSchema,
        v.pipe(v.any(), v.description('The type of task.')),
      ]),
      Targets: v.intersect([
        TargetsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The targets (either managed nodes or tags). Managed nodes are specified using <code>Key=instanceids,Values=&lt;instanceid1&gt;,&lt;instanceid2&gt;</code>. Tags are specified using <code>Key=&lt;tag name&gt;,Values=&lt;tag value&gt;</code>.',
          ),
        ),
      ]),
      TaskParameters: v.intersect([
        MaintenanceWindowTaskParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The parameters that should be passed to the task when it is run.</p> <note> <p> <code>TaskParameters</code> has been deprecated. To specify parameters to pass to a task when it runs, instead use the <code>Parameters</code> option in the <code>TaskInvocationParameters</code> structure. For information about how Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> </note>',
          ),
        ),
      ]),
      Priority: v.intersect([
        MaintenanceWindowTaskPrioritySchema,
        v.pipe(
          v.any(),
          v.description(
            'The priority of the task in the maintenance window. The lower the number, the higher the priority. Tasks that have the same priority are scheduled in parallel.',
          ),
        ),
      ]),
      LoggingInfo: v.intersect([
        LoggingInfoSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Information about an S3 bucket to write task-level logs to.</p> <note> <p> <code>LoggingInfo</code> has been deprecated. To specify an Amazon Simple Storage Service (Amazon S3) bucket to contain logs, instead use the <code>OutputS3BucketName</code> and <code>OutputS3KeyPrefix</code> options in the <code>TaskInvocationParameters</code> structure. For information about how Amazon Web Services Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> </note>',
          ),
        ),
      ]),
      ServiceRoleArn: v.intersect([
        ServiceRoleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) service role to use to publish Amazon Simple Notification Service (Amazon SNS) notifications for maintenance window Run Command tasks.',
          ),
        ),
      ]),
      MaxConcurrency: v.intersect([
        MaxConcurrencySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of targets this task can be run for, in parallel.</p> <note> <p>Although this element is listed as "Required: No", a value can be omitted only when you are registering or updating a <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/maintenance-windows-targetless-tasks.html">targetless task</a> You must provide a value in all other cases.</p> <p>For maintenance window tasks without a target specified, you can\'t supply a value for this option. Instead, the system inserts a placeholder value of <code>1</code>. This value doesn\'t affect the running of your task.</p> </note>',
          ),
        ),
      ]),
      MaxErrors: v.intersect([
        MaxErrorsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of errors allowed before this task stops being scheduled.</p> <note> <p>Although this element is listed as "Required: No", a value can be omitted only when you are registering or updating a <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/maintenance-windows-targetless-tasks.html">targetless task</a> You must provide a value in all other cases.</p> <p>For maintenance window tasks without a target specified, you can\'t supply a value for this option. Instead, the system inserts a placeholder value of <code>1</code>. This value doesn\'t affect the running of your task.</p> </note>',
          ),
        ),
      ]),
      Name: v.intersect([
        MaintenanceWindowNameSchema,
        v.pipe(v.any(), v.description('The task name.')),
      ]),
      Description: v.intersect([
        MaintenanceWindowDescriptionSchema,
        v.pipe(v.any(), v.description('A description of the task.')),
      ]),
      CutoffBehavior: v.intersect([
        MaintenanceWindowTaskCutoffBehaviorSchema,
        v.pipe(
          v.any(),
          v.description(
            'The specification for whether tasks should continue to run after the cutoff time specified in the maintenance windows is reached. ',
          ),
        ),
      ]),
      AlarmConfiguration: v.intersect([
        AlarmConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The details for the CloudWatch alarm applied to your maintenance window task.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about a task defined for a maintenance window.'),
)

export type MaintenanceWindowTask = v.InferOutput<typeof MaintenanceWindowTaskSchema>

export const MaintenanceWindowTaskListSchema = v.array(MaintenanceWindowTaskSchema)

export type MaintenanceWindowTaskList = v.InferOutput<typeof MaintenanceWindowTaskListSchema>

export const DescribeMaintenanceWindowTasksResultSchema = v.partial(
  v.object({
    Tasks: v.intersect([
      MaintenanceWindowTaskListSchema,
      v.pipe(v.any(), v.description('Information about the tasks in the maintenance window.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        ),
      ),
    ]),
  }),
)

export type DescribeMaintenanceWindowTasksResult = v.InferOutput<
  typeof DescribeMaintenanceWindowTasksResultSchema
>

export const DescribeMaintenanceWindowTasksRequestSchema = v.object({
  WindowId: v.intersect([
    MaintenanceWindowIdSchema,
    v.pipe(
      v.any(),
      v.description('The ID of the maintenance window whose tasks should be retrieved.'),
    ),
  ]),
  Filters: v.optional(
    v.intersect([
      MaintenanceWindowFilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Optional filters used to narrow down the scope of the returned tasks. The supported filter keys are <code>WindowTaskId</code>, <code>TaskArn</code>, <code>Priority</code>, and <code>TaskType</code>.',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaintenanceWindowMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. (You received this token from a previous call.)',
        ),
      ),
    ]),
  ),
})

export type DescribeMaintenanceWindowTasksRequest = v.InferOutput<
  typeof DescribeMaintenanceWindowTasksRequestSchema
>

export const MaintenanceWindowEnabledSchema = v.boolean()

export type MaintenanceWindowEnabled = v.InferOutput<typeof MaintenanceWindowEnabledSchema>

export const MaintenanceWindowIdentitySchema = v.pipe(
  v.partial(
    v.object({
      WindowId: v.intersect([
        MaintenanceWindowIdSchema,
        v.pipe(v.any(), v.description('The ID of the maintenance window.')),
      ]),
      Name: v.intersect([
        MaintenanceWindowNameSchema,
        v.pipe(v.any(), v.description('The name of the maintenance window.')),
      ]),
      Description: v.intersect([
        MaintenanceWindowDescriptionSchema,
        v.pipe(v.any(), v.description('A description of the maintenance window.')),
      ]),
      Enabled: v.intersect([
        MaintenanceWindowEnabledSchema,
        v.pipe(v.any(), v.description('Indicates whether the maintenance window is enabled.')),
      ]),
      Duration: v.intersect([
        MaintenanceWindowDurationHoursSchema,
        v.pipe(v.any(), v.description('The duration of the maintenance window in hours.')),
      ]),
      Cutoff: v.intersect([
        MaintenanceWindowCutoffSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of hours before the end of the maintenance window that Amazon Web Services Systems Manager stops scheduling new tasks for execution.',
          ),
        ),
      ]),
      Schedule: v.intersect([
        MaintenanceWindowScheduleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The schedule of the maintenance window in the form of a cron or rate expression.',
          ),
        ),
      ]),
      ScheduleTimezone: v.intersect([
        MaintenanceWindowTimezoneSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time zone that the scheduled maintenance window executions are based on, in Internet Assigned Numbers Authority (IANA) format.',
          ),
        ),
      ]),
      ScheduleOffset: v.intersect([
        MaintenanceWindowOffsetSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of days to wait to run a maintenance window after the scheduled cron expression date and time.',
          ),
        ),
      ]),
      EndDate: v.intersect([
        MaintenanceWindowStringDateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in ISO-8601 Extended format, for when the maintenance window is scheduled to become inactive.',
          ),
        ),
      ]),
      StartDate: v.intersect([
        MaintenanceWindowStringDateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in ISO-8601 Extended format, for when the maintenance window is scheduled to become active.',
          ),
        ),
      ]),
      NextExecutionTime: v.intersect([
        MaintenanceWindowStringDateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The next time the maintenance window will actually run, taking into account any specified times for the maintenance window to become active or inactive.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about the maintenance window.'),
)

export type MaintenanceWindowIdentity = v.InferOutput<typeof MaintenanceWindowIdentitySchema>

export const MaintenanceWindowIdentityListSchema = v.array(MaintenanceWindowIdentitySchema)

export type MaintenanceWindowIdentityList = v.InferOutput<
  typeof MaintenanceWindowIdentityListSchema
>

export const DescribeMaintenanceWindowsResultSchema = v.partial(
  v.object({
    WindowIdentities: v.intersect([
      MaintenanceWindowIdentityListSchema,
      v.pipe(v.any(), v.description('Information about the maintenance windows.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        ),
      ),
    ]),
  }),
)

export type DescribeMaintenanceWindowsResult = v.InferOutput<
  typeof DescribeMaintenanceWindowsResultSchema
>

export const DescribeMaintenanceWindowsRequestSchema = v.partial(
  v.object({
    Filters: v.intersect([
      MaintenanceWindowFilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Optional filters used to narrow down the scope of the returned maintenance windows. Supported filter keys are <code>Name</code> and <code>Enabled</code>. For example, <code>Name=MyMaintenanceWindow</code> and <code>Enabled=True</code>.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaintenanceWindowMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. (You received this token from a previous call.)',
        ),
      ),
    ]),
  }),
)

export type DescribeMaintenanceWindowsRequest = v.InferOutput<
  typeof DescribeMaintenanceWindowsRequestSchema
>

export const MaintenanceWindowIdentityForTargetSchema = v.pipe(
  v.partial(
    v.object({
      WindowId: v.intersect([
        MaintenanceWindowIdSchema,
        v.pipe(v.any(), v.description('The ID of the maintenance window.')),
      ]),
      Name: v.intersect([
        MaintenanceWindowNameSchema,
        v.pipe(v.any(), v.description('The name of the maintenance window.')),
      ]),
    }),
  ),
  v.description('The maintenance window to which the specified target belongs.'),
)

export type MaintenanceWindowIdentityForTarget = v.InferOutput<
  typeof MaintenanceWindowIdentityForTargetSchema
>

export const MaintenanceWindowsForTargetListSchema = v.array(
  MaintenanceWindowIdentityForTargetSchema,
)

export type MaintenanceWindowsForTargetList = v.InferOutput<
  typeof MaintenanceWindowsForTargetListSchema
>

export const DescribeMaintenanceWindowsForTargetResultSchema = v.partial(
  v.object({
    WindowIdentities: v.intersect([
      MaintenanceWindowsForTargetListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Information about the maintenance window targets and tasks a managed node is associated with.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. (You use this token in the next call.)',
        ),
      ),
    ]),
  }),
)

export type DescribeMaintenanceWindowsForTargetResult = v.InferOutput<
  typeof DescribeMaintenanceWindowsForTargetResultSchema
>

export const DescribeMaintenanceWindowsForTargetRequestSchema = v.object({
  Targets: v.intersect([
    TargetsSchema,
    v.pipe(
      v.any(),
      v.description('The managed node ID or key-value pair to retrieve information about.'),
    ),
  ]),
  ResourceType: v.intersect([
    MaintenanceWindowResourceTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The type of resource you want to retrieve information about. For example, <code>INSTANCE</code>.',
      ),
    ),
  ]),
  MaxResults: v.optional(
    v.intersect([
      MaintenanceWindowSearchMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. (You received this token from a previous call.)',
        ),
      ),
    ]),
  ),
})

export type DescribeMaintenanceWindowsForTargetRequest = v.InferOutput<
  typeof DescribeMaintenanceWindowsForTargetRequestSchema
>

export const OpsItemStatusSchema = v.picklist([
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

export type OpsItemStatus = v.InferOutput<typeof OpsItemStatusSchema>

export const OpsItemSummarySchema = v.pipe(
  v.partial(
    v.object({
      CreatedBy: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the IAM entity that created the OpsItem.',
          ),
        ),
      ]),
      CreatedTime: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The date and time the OpsItem was created.')),
      ]),
      LastModifiedBy: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the IAM entity that created the OpsItem.',
          ),
        ),
      ]),
      LastModifiedTime: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The date and time the OpsItem was last updated.')),
      ]),
      Priority: v.intersect([
        OpsItemPrioritySchema,
        v.pipe(
          v.any(),
          v.description(
            'The importance of this OpsItem in relation to other OpsItems in the system.',
          ),
        ),
      ]),
      Source: v.intersect([
        OpsItemSourceSchema,
        v.pipe(v.any(), v.description('The impacted Amazon Web Services resource.')),
      ]),
      Status: v.intersect([
        OpsItemStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The OpsItem status. Status can be <code>Open</code>, <code>In Progress</code>, or <code>Resolved</code>.',
          ),
        ),
      ]),
      OpsItemId: v.intersect([
        OpsItemIdSchema,
        v.pipe(v.any(), v.description('The ID of the OpsItem.')),
      ]),
      Title: v.intersect([
        OpsItemTitleSchema,
        v.pipe(
          v.any(),
          v.description(
            'A short heading that describes the nature of the OpsItem and the impacted resource.',
          ),
        ),
      ]),
      OperationalData: v.intersect([
        OpsItemOperationalDataSchema,
        v.pipe(
          v.any(),
          v.description(
            'Operational data is custom data that provides useful reference details about the OpsItem. ',
          ),
        ),
      ]),
      Category: v.intersect([
        OpsItemCategorySchema,
        v.pipe(v.any(), v.description('A list of OpsItems by category.')),
      ]),
      Severity: v.intersect([
        OpsItemSeveritySchema,
        v.pipe(v.any(), v.description('A list of OpsItems by severity.')),
      ]),
      OpsItemType: v.intersect([
        OpsItemTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of OpsItem. Systems Manager supports the following types of OpsItems:</p> <ul> <li> <p> <code>/aws/issue</code> </p> <p>This type of OpsItem is used for default OpsItems created by OpsCenter. </p> </li> <li> <p> <code>/aws/changerequest</code> </p> <p>This type of OpsItem is used by Change Manager for reviewing and approving or rejecting change requests. </p> </li> <li> <p> <code>/aws/insights</code> </p> <p>This type of OpsItem is used by OpsCenter for aggregating and reporting on duplicate OpsItems. </p> </li> </ul>',
          ),
        ),
      ]),
      ActualStartTime: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time a runbook workflow started. Currently reported only for the OpsItem type <code>/aws/changerequest</code>.',
          ),
        ),
      ]),
      ActualEndTime: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time a runbook workflow ended. Currently reported only for the OpsItem type <code>/aws/changerequest</code>.',
          ),
        ),
      ]),
      PlannedStartTime: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time specified in a change request for a runbook workflow to start. Currently supported only for the OpsItem type <code>/aws/changerequest</code>.',
          ),
        ),
      ]),
      PlannedEndTime: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time specified in a change request for a runbook workflow to end. Currently supported only for the OpsItem type <code>/aws/changerequest</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A count of OpsItems.'),
)

export type OpsItemSummary = v.InferOutput<typeof OpsItemSummarySchema>

export const OpsItemSummariesSchema = v.array(OpsItemSummarySchema)

export type OpsItemSummaries = v.InferOutput<typeof OpsItemSummariesSchema>

export const DescribeOpsItemsResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. Use this token to get the next set of results.',
        ),
      ),
    ]),
    OpsItemSummaries: v.intersect([
      OpsItemSummariesSchema,
      v.pipe(v.any(), v.description('A list of OpsItems.')),
    ]),
  }),
)

export type DescribeOpsItemsResponse = v.InferOutput<typeof DescribeOpsItemsResponseSchema>

export const OpsItemFilterKeySchema = v.picklist([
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

export type OpsItemFilterKey = v.InferOutput<typeof OpsItemFilterKeySchema>

export const OpsItemFilterValueSchema = v.string()

export type OpsItemFilterValue = v.InferOutput<typeof OpsItemFilterValueSchema>

export const OpsItemFilterValuesSchema = v.array(OpsItemFilterValueSchema)

export type OpsItemFilterValues = v.InferOutput<typeof OpsItemFilterValuesSchema>

export const OpsItemFilterOperatorSchema = v.picklist([
  'Equal',
  'Contains',
  'GreaterThan',
  'LessThan',
])

export type OpsItemFilterOperator = v.InferOutput<typeof OpsItemFilterOperatorSchema>

export const OpsItemFilterSchema = v.pipe(
  v.object({
    Key: v.intersect([
      OpsItemFilterKeySchema,
      v.pipe(v.any(), v.description('The name of the filter.')),
    ]),
    Values: v.intersect([
      OpsItemFilterValuesSchema,
      v.pipe(v.any(), v.description('The filter value.')),
    ]),
    Operator: v.intersect([
      OpsItemFilterOperatorSchema,
      v.pipe(v.any(), v.description('The operator used by the filter call.')),
    ]),
  }),
  v.description('Describes an OpsItem filter.'),
)

export type OpsItemFilter = v.InferOutput<typeof OpsItemFilterSchema>

export const OpsItemFiltersSchema = v.array(OpsItemFilterSchema)

export type OpsItemFilters = v.InferOutput<typeof OpsItemFiltersSchema>

export const OpsItemMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(50),
)

export type OpsItemMaxResults = v.InferOutput<typeof OpsItemMaxResultsSchema>

export const DescribeOpsItemsRequestSchema = v.partial(
  v.object({
    OpsItemFilters: v.intersect([
      OpsItemFiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>One or more filters to limit the response.</p> <ul> <li> <p>Key: CreatedTime</p> <p>Operations: GreaterThan, LessThan</p> </li> <li> <p>Key: LastModifiedBy</p> <p>Operations: Contains, Equals</p> </li> <li> <p>Key: LastModifiedTime</p> <p>Operations: GreaterThan, LessThan</p> </li> <li> <p>Key: Priority</p> <p>Operations: Equals</p> </li> <li> <p>Key: Source</p> <p>Operations: Contains, Equals</p> </li> <li> <p>Key: Status</p> <p>Operations: Equals</p> </li> <li> <p>Key: Title*</p> <p>Operations: Equals,Contains</p> </li> <li> <p>Key: OperationalData**</p> <p>Operations: Equals</p> </li> <li> <p>Key: OperationalDataKey</p> <p>Operations: Equals</p> </li> <li> <p>Key: OperationalDataValue</p> <p>Operations: Equals, Contains</p> </li> <li> <p>Key: OpsItemId</p> <p>Operations: Equals</p> </li> <li> <p>Key: ResourceId</p> <p>Operations: Contains</p> </li> <li> <p>Key: AutomationId</p> <p>Operations: Equals</p> </li> <li> <p>Key: AccountId</p> <p>Operations: Equals</p> </li> </ul> <p>*The Equals operator for Title matches the first 100 characters. If you specify more than 100 characters, they system returns an error that the filter value exceeds the length limit.</p> <p>**If you filter the response by using the OperationalData operator, specify a key-value pair by using the following JSON format: {"key":"key_name","value":"a_value"}</p>',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      OpsItemMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('A token to start the list. Use this token to get the next set of results.'),
      ),
    ]),
  }),
)

export type DescribeOpsItemsRequest = v.InferOutput<typeof DescribeOpsItemsRequestSchema>

export const ParameterTypeSchema = v.picklist(['String', 'StringList', 'SecureString'])

export type ParameterType = v.InferOutput<typeof ParameterTypeSchema>

export const ParameterKeyIdSchema = v.pipe(
  v.string(),
  v.regex(/^([a-zA-Z0-9:\/_-]+)$/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type ParameterKeyId = v.InferOutput<typeof ParameterKeyIdSchema>

export const ParameterDescriptionSchema = v.pipe(
  v.string(),
  v.minCodePoints(0),
  v.maxCodePoints(1024),
)

export type ParameterDescription = v.InferOutput<typeof ParameterDescriptionSchema>

export const AllowedPatternSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024))

export type AllowedPattern = v.InferOutput<typeof AllowedPatternSchema>

export const PSParameterVersionSchema = v.pipe(v.number(), v.integer())

export type PSParameterVersion = v.InferOutput<typeof PSParameterVersionSchema>

export const ParameterTierSchema = v.picklist(['Standard', 'Advanced', 'Intelligent-Tiering'])

export type ParameterTier = v.InferOutput<typeof ParameterTierSchema>

export const ParameterInlinePolicySchema = v.pipe(
  v.partial(
    v.object({
      PolicyText: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The JSON text of the policy.')),
      ]),
      PolicyType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of policy. Parameter Store, a capability of Amazon Web Services Systems Manager, supports the following policy types: Expiration, ExpirationNotification, and NoChangeNotification. ',
          ),
        ),
      ]),
      PolicyStatus: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The status of the policy. Policies report the following statuses: Pending (the policy hasn't been enforced or applied yet), Finished (the policy was applied), Failed (the policy wasn't applied), or InProgress (the policy is being applied now). ",
          ),
        ),
      ]),
    }),
  ),
  v.description('One or more policies assigned to a parameter.'),
)

export type ParameterInlinePolicy = v.InferOutput<typeof ParameterInlinePolicySchema>

export const ParameterPolicyListSchema = v.array(ParameterInlinePolicySchema)

export type ParameterPolicyList = v.InferOutput<typeof ParameterPolicyListSchema>

export const ParameterDataTypeSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128))

export type ParameterDataType = v.InferOutput<typeof ParameterDataTypeSchema>

export const ParameterMetadataSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        PSParameterNameSchema,
        v.pipe(v.any(), v.description('The parameter name.')),
      ]),
      Type: v.intersect([
        ParameterTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of parameter. Valid parameter types include the following: <code>String</code>, <code>StringList</code>, and <code>SecureString</code>.',
          ),
        ),
      ]),
      KeyId: v.intersect([
        ParameterKeyIdSchema,
        v.pipe(v.any(), v.description('The ID of the query key used for this parameter.')),
      ]),
      LastModifiedDate: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('Date the parameter was last changed or updated.')),
      ]),
      LastModifiedUser: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Amazon Resource Name (ARN) of the Amazon Web Services user who last changed the parameter.',
          ),
        ),
      ]),
      Description: v.intersect([
        ParameterDescriptionSchema,
        v.pipe(v.any(), v.description('Description of the parameter actions.')),
      ]),
      AllowedPattern: v.intersect([
        AllowedPatternSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A parameter name can include only the following letters and symbols.</p> <p>a-zA-Z0-9_.-</p>',
          ),
        ),
      ]),
      Version: v.intersect([
        PSParameterVersionSchema,
        v.pipe(v.any(), v.description('The parameter version.')),
      ]),
      Tier: v.intersect([
        ParameterTierSchema,
        v.pipe(v.any(), v.description('The parameter tier.')),
      ]),
      Policies: v.intersect([
        ParameterPolicyListSchema,
        v.pipe(v.any(), v.description('A list of policies associated with a parameter.')),
      ]),
      DataType: v.intersect([
        ParameterDataTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The data type of the parameter, such as <code>text</code> or <code>aws:ec2:image</code>. The default is <code>text</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Metadata includes information like the ARN of the last user and the date/time the parameter was last used.',
  ),
)

export type ParameterMetadata = v.InferOutput<typeof ParameterMetadataSchema>

export const ParameterMetadataListSchema = v.array(ParameterMetadataSchema)

export type ParameterMetadataList = v.InferOutput<typeof ParameterMetadataListSchema>

export const DescribeParametersResultSchema = v.partial(
  v.object({
    Parameters: v.intersect([
      ParameterMetadataListSchema,
      v.pipe(v.any(), v.description('Parameters returned by the request.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The token to use when requesting the next set of items.')),
    ]),
  }),
)

export type DescribeParametersResult = v.InferOutput<typeof DescribeParametersResultSchema>

export const ParametersFilterKeySchema = v.picklist(['Name', 'Type', 'KeyId'])

export type ParametersFilterKey = v.InferOutput<typeof ParametersFilterKeySchema>

export const ParametersFilterValueSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type ParametersFilterValue = v.InferOutput<typeof ParametersFilterValueSchema>

export const ParametersFilterValueListSchema = v.pipe(
  v.array(ParametersFilterValueSchema),
  v.minLength(1),
  v.maxLength(50),
)

export type ParametersFilterValueList = v.InferOutput<typeof ParametersFilterValueListSchema>

export const ParametersFilterSchema = v.pipe(
  v.object({
    Key: v.intersect([
      ParametersFilterKeySchema,
      v.pipe(v.any(), v.description('The name of the filter.')),
    ]),
    Values: v.intersect([
      ParametersFilterValueListSchema,
      v.pipe(v.any(), v.description('The filter values.')),
    ]),
  }),
  v.description('This data type is deprecated. Instead, use <a>ParameterStringFilter</a>.'),
)

export type ParametersFilter = v.InferOutput<typeof ParametersFilterSchema>

export const ParametersFilterListSchema = v.array(ParametersFilterSchema)

export type ParametersFilterList = v.InferOutput<typeof ParametersFilterListSchema>

export const ParameterStringFilterKeySchema = v.pipe(
  v.string(),
  v.regex(/tag:.+|Name|Type|KeyId|Path|Label|Tier|DataType/),
  v.minCodePoints(1),
  v.maxCodePoints(132),
)

export type ParameterStringFilterKey = v.InferOutput<typeof ParameterStringFilterKeySchema>

export const ParameterStringQueryOptionSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(10),
)

export type ParameterStringQueryOption = v.InferOutput<typeof ParameterStringQueryOptionSchema>

export const ParameterStringFilterValueSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type ParameterStringFilterValue = v.InferOutput<typeof ParameterStringFilterValueSchema>

export const ParameterStringFilterValueListSchema = v.pipe(
  v.array(ParameterStringFilterValueSchema),
  v.minLength(1),
  v.maxLength(50),
)

export type ParameterStringFilterValueList = v.InferOutput<
  typeof ParameterStringFilterValueListSchema
>

export const ParameterStringFilterSchema = v.pipe(
  v.object({
    Key: v.intersect([
      ParameterStringFilterKeySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the filter.</p> <p>The <code>ParameterStringFilter</code> object is used by the <a>DescribeParameters</a> and <a>GetParametersByPath</a> API operations. However, not all of the pattern values listed for <code>Key</code> can be used with both operations.</p> <p>For <code>DescribeParameters</code>, all of the listed patterns are valid except <code>Label</code>.</p> <p>For <code>GetParametersByPath</code>, the following patterns listed for <code>Key</code> aren\'t valid: <code>tag</code>, <code>DataType</code>, <code>Name</code>, <code>Path</code>, and <code>Tier</code>.</p> <p>For examples of Amazon Web Services CLI commands demonstrating valid parameter filter constructions, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-search.html">Searching for Systems Manager parameters</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
        ),
      ),
    ]),
    Option: v.optional(
      v.intersect([
        ParameterStringQueryOptionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>For all filters used with <a>DescribeParameters</a>, valid options include <code>Equals</code> and <code>BeginsWith</code>. The <code>Name</code> filter additionally supports the <code>Contains</code> option. (Exception: For filters using the key <code>Path</code>, valid options include <code>Recursive</code> and <code>OneLevel</code>.)</p> <p>For filters used with <a>GetParametersByPath</a>, valid options include <code>Equals</code> and <code>BeginsWith</code>. (Exception: For filters using <code>Label</code> as the Key name, the only valid option is <code>Equals</code>.)</p>',
          ),
        ),
      ]),
    ),
    Values: v.optional(
      v.intersect([
        ParameterStringFilterValueListSchema,
        v.pipe(v.any(), v.description('The value you want to search for.')),
      ]),
    ),
  }),
  v.description('One or more filters. Use a filter to return a more specific list of results.'),
)

export type ParameterStringFilter = v.InferOutput<typeof ParameterStringFilterSchema>

export const ParameterStringFilterListSchema = v.array(ParameterStringFilterSchema)

export type ParameterStringFilterList = v.InferOutput<typeof ParameterStringFilterListSchema>

export const DescribeParametersRequestSchema = v.partial(
  v.object({
    Filters: v.intersect([
      ParametersFilterListSchema,
      v.pipe(
        v.any(),
        v.description('This data type is deprecated. Instead, use <code>ParameterFilters</code>.'),
      ),
    ]),
    ParameterFilters: v.intersect([
      ParameterStringFilterListSchema,
      v.pipe(v.any(), v.description('Filters to limit the request results.')),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. (You received this token from a previous call.)',
        ),
      ),
    ]),
  }),
)

export type DescribeParametersRequest = v.InferOutput<typeof DescribeParametersRequestSchema>

export const InvalidFilterOptionSchema = v.any()

export type InvalidFilterOption = v.InferOutput<typeof InvalidFilterOptionSchema>

export const DefaultBaselineSchema = v.boolean()

export type DefaultBaseline = v.InferOutput<typeof DefaultBaselineSchema>

export const PatchBaselineIdentitySchema = v.pipe(
  v.partial(
    v.object({
      BaselineId: v.intersect([
        BaselineIdSchema,
        v.pipe(v.any(), v.description('The ID of the patch baseline.')),
      ]),
      BaselineName: v.intersect([
        BaselineNameSchema,
        v.pipe(v.any(), v.description('The name of the patch baseline.')),
      ]),
      OperatingSystem: v.intersect([
        OperatingSystemSchema,
        v.pipe(
          v.any(),
          v.description(
            'Defines the operating system the patch baseline applies to. The default value is <code>WINDOWS</code>. ',
          ),
        ),
      ]),
      BaselineDescription: v.intersect([
        BaselineDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the patch baseline.')),
      ]),
      DefaultBaseline: v.intersect([
        DefaultBaselineSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether this is the default baseline. Amazon Web Services Systems Manager supports creating multiple default patch baselines. For example, you can create a default patch baseline for each operating system.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Defines the basic information about a patch baseline.'),
)

export type PatchBaselineIdentity = v.InferOutput<typeof PatchBaselineIdentitySchema>

export const PatchBaselineIdentityListSchema = v.array(PatchBaselineIdentitySchema)

export type PatchBaselineIdentityList = v.InferOutput<typeof PatchBaselineIdentityListSchema>

export const DescribePatchBaselinesResultSchema = v.partial(
  v.object({
    BaselineIdentities: v.intersect([
      PatchBaselineIdentityListSchema,
      v.pipe(v.any(), v.description('An array of <code>PatchBaselineIdentity</code> elements.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        ),
      ),
    ]),
  }),
)

export type DescribePatchBaselinesResult = v.InferOutput<typeof DescribePatchBaselinesResultSchema>

export const DescribePatchBaselinesRequestSchema = v.partial(
  v.object({
    Filters: v.intersect([
      PatchOrchestratorFilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Each element in the array is a structure containing a key-value pair.</p> <p>Supported keys for <code>DescribePatchBaselines</code> include the following:</p> <ul> <li> <p> <b> <code>NAME_PREFIX</code> </b> </p> <p>Sample values: <code>AWS-</code> | <code>My-</code> </p> </li> <li> <p> <b> <code>OWNER</code> </b> </p> <p>Sample values: <code>AWS</code> | <code>Self</code> </p> </li> <li> <p> <b> <code>OPERATING_SYSTEM</code> </b> </p> <p>Sample values: <code>AMAZON_LINUX</code> | <code>SUSE</code> | <code>WINDOWS</code> </p> </li> </ul>',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      PatchBaselineMaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of patch baselines to return (per page).')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. (You received this token from a previous call.)',
        ),
      ),
    ]),
  }),
)

export type DescribePatchBaselinesRequest = v.InferOutput<
  typeof DescribePatchBaselinesRequestSchema
>

export const InstancesCountSchema = v.pipe(v.number(), v.integer())

export type InstancesCount = v.InferOutput<typeof InstancesCountSchema>

export const DescribePatchGroupStateResultSchema = v.partial(
  v.object({
    Instances: v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description('The number of managed nodes in the patch group.')),
    ]),
    InstancesWithInstalledPatches: v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description('The number of managed nodes with installed patches.')),
    ]),
    InstancesWithInstalledOtherPatches: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          "The number of managed nodes with patches installed that aren't defined in the patch baseline.",
        ),
      ),
    ]),
    InstancesWithInstalledPendingRebootPatches: v.intersect([
      InstancesCountSchema,
      v.pipe(
        v.any(),
        v.description(
          "The number of managed nodes with patches installed by Patch Manager that haven't been rebooted after the patch installation. The status of these managed nodes is <code>NON_COMPLIANT</code>.",
        ),
      ),
    ]),
    InstancesWithInstalledRejectedPatches: v.intersect([
      InstancesCountSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The number of managed nodes with patches installed that are specified in a <code>RejectedPatches</code> list. Patches with a status of <code>INSTALLED_REJECTED</code> were typically installed before they were added to a <code>RejectedPatches</code> list.</p> <note> <p>If <code>ALLOW_AS_DEPENDENCY</code> is the specified option for <code>RejectedPatchesAction</code>, the value of <code>InstancesWithInstalledRejectedPatches</code> will always be <code>0</code> (zero).</p> </note>',
        ),
      ),
    ]),
    InstancesWithMissingPatches: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description('The number of managed nodes with missing patches from the patch baseline.'),
      ),
    ]),
    InstancesWithFailedPatches: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of managed nodes with patches from the patch baseline that failed to install.',
        ),
      ),
    ]),
    InstancesWithNotApplicablePatches: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description("The number of managed nodes with patches that aren't applicable."),
      ),
    ]),
    InstancesWithUnreportedNotApplicablePatches: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          "The number of managed nodes with <code>NotApplicable</code> patches beyond the supported limit, which aren't reported by name to Inventory. Inventory is a capability of Amazon Web Services Systems Manager.",
        ),
      ),
    ]),
    InstancesWithCriticalNonCompliantPatches: v.intersect([
      InstancesCountSchema,
      v.pipe(
        v.any(),
        v.description(
          "The number of managed nodes where patches that are specified as <code>Critical</code> for compliance reporting in the patch baseline aren't installed. These patches might be missing, have failed installation, were rejected, or were installed but awaiting a required managed node reboot. The status of these managed nodes is <code>NON_COMPLIANT</code>.",
        ),
      ),
    ]),
    InstancesWithSecurityNonCompliantPatches: v.intersect([
      InstancesCountSchema,
      v.pipe(
        v.any(),
        v.description(
          "The number of managed nodes where patches that are specified as <code>Security</code> in a patch advisory aren't installed. These patches might be missing, have failed installation, were rejected, or were installed but awaiting a required managed node reboot. The status of these managed nodes is <code>NON_COMPLIANT</code>.",
        ),
      ),
    ]),
    InstancesWithOtherNonCompliantPatches: v.intersect([
      InstancesCountSchema,
      v.pipe(
        v.any(),
        v.description(
          "The number of managed nodes with patches installed that are specified as other than <code>Critical</code> or <code>Security</code> but aren't compliant with the patch baseline. The status of these managed nodes is <code>NON_COMPLIANT</code>.",
        ),
      ),
    ]),
  }),
)

export type DescribePatchGroupStateResult = v.InferOutput<
  typeof DescribePatchGroupStateResultSchema
>

export const DescribePatchGroupStateRequestSchema = v.object({
  PatchGroup: v.intersect([
    PatchGroupSchema,
    v.pipe(
      v.any(),
      v.description('The name of the patch group whose patch snapshot should be retrieved.'),
    ),
  ]),
})

export type DescribePatchGroupStateRequest = v.InferOutput<
  typeof DescribePatchGroupStateRequestSchema
>

export const PatchGroupPatchBaselineMappingSchema = v.pipe(
  v.partial(
    v.object({
      PatchGroup: v.intersect([
        PatchGroupSchema,
        v.pipe(
          v.any(),
          v.description('The name of the patch group registered with the patch baseline.'),
        ),
      ]),
      BaselineIdentity: v.intersect([
        PatchBaselineIdentitySchema,
        v.pipe(v.any(), v.description('The patch baseline the patch group is registered with.')),
      ]),
    }),
  ),
  v.description(
    'The mapping between a patch group and the patch baseline the patch group is registered with.',
  ),
)

export type PatchGroupPatchBaselineMapping = v.InferOutput<
  typeof PatchGroupPatchBaselineMappingSchema
>

export const PatchGroupPatchBaselineMappingListSchema = v.array(
  PatchGroupPatchBaselineMappingSchema,
)

export type PatchGroupPatchBaselineMappingList = v.InferOutput<
  typeof PatchGroupPatchBaselineMappingListSchema
>

export const DescribePatchGroupsResultSchema = v.partial(
  v.object({
    Mappings: v.intersect([
      PatchGroupPatchBaselineMappingListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Each entry in the array contains:</p> <ul> <li> <p> <code>PatchGroup</code>: string (between 1 and 256 characters. Regex: <code>^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$)</code> </p> </li> <li> <p> <code>PatchBaselineIdentity</code>: A <code>PatchBaselineIdentity</code> element.</p> </li> </ul>',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        ),
      ),
    ]),
  }),
)

export type DescribePatchGroupsResult = v.InferOutput<typeof DescribePatchGroupsResultSchema>

export const DescribePatchGroupsRequestSchema = v.partial(
  v.object({
    MaxResults: v.intersect([
      PatchBaselineMaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of patch groups to return (per page).')),
    ]),
    Filters: v.intersect([
      PatchOrchestratorFilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Each element in the array is a structure containing a key-value pair.</p> <p>Supported keys for <code>DescribePatchGroups</code> include the following:</p> <ul> <li> <p> <b> <code>NAME_PREFIX</code> </b> </p> <p>Sample values: <code>AWS-</code> | <code>My-</code>.</p> </li> <li> <p> <b> <code>OPERATING_SYSTEM</code> </b> </p> <p>Sample values: <code>AMAZON_LINUX</code> | <code>SUSE</code> | <code>WINDOWS</code> </p> </li> </ul>',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. (You received this token from a previous call.)',
        ),
      ),
    ]),
  }),
)

export type DescribePatchGroupsRequest = v.InferOutput<typeof DescribePatchGroupsRequestSchema>

export const AttributeValueSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(4096))

export type AttributeValue = v.InferOutput<typeof AttributeValueSchema>

export const PatchPropertyEntrySchema = v.record(v.string(), AttributeValueSchema)

export type PatchPropertyEntry = v.InferOutput<typeof PatchPropertyEntrySchema>

export const PatchPropertiesListSchema = v.array(PatchPropertyEntrySchema)

export type PatchPropertiesList = v.InferOutput<typeof PatchPropertiesListSchema>

export const DescribePatchPropertiesResultSchema = v.partial(
  v.object({
    Properties: v.intersect([
      PatchPropertiesListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of the properties for patches matching the filter request parameters.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. (You use this token in the next call.)',
        ),
      ),
    ]),
  }),
)

export type DescribePatchPropertiesResult = v.InferOutput<
  typeof DescribePatchPropertiesResultSchema
>

export const PatchPropertySchema = v.picklist([
  'PRODUCT',
  'PRODUCT_FAMILY',
  'CLASSIFICATION',
  'MSRC_SEVERITY',
  'PRIORITY',
  'SEVERITY',
])

export type PatchProperty = v.InferOutput<typeof PatchPropertySchema>

export const PatchSetSchema = v.picklist(['OS', 'APPLICATION'])

export type PatchSet = v.InferOutput<typeof PatchSetSchema>

export const DescribePatchPropertiesRequestSchema = v.object({
  OperatingSystem: v.intersect([
    OperatingSystemSchema,
    v.pipe(v.any(), v.description('The operating system type for which to list patches.')),
  ]),
  Property: v.intersect([
    PatchPropertySchema,
    v.pipe(v.any(), v.description('The patch property for which you want to view patch details. ')),
  ]),
  PatchSet: v.optional(
    v.intersect([
      PatchSetSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether to list patches for the Windows operating system or for applications released by Microsoft. Not applicable for the Linux or macOS operating systems.',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. (You received this token from a previous call.)',
        ),
      ),
    ]),
  ),
})

export type DescribePatchPropertiesRequest = v.InferOutput<
  typeof DescribePatchPropertiesRequestSchema
>

export const SessionIdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(96))

export type SessionId = v.InferOutput<typeof SessionIdSchema>

export const SessionTargetSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(400))

export type SessionTarget = v.InferOutput<typeof SessionTargetSchema>

export const SessionStatusSchema = v.picklist([
  'Connected',
  'Connecting',
  'Disconnected',
  'Terminated',
  'Terminating',
  'Failed',
])

export type SessionStatus = v.InferOutput<typeof SessionStatusSchema>

export const SessionOwnerSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type SessionOwner = v.InferOutput<typeof SessionOwnerSchema>

export const SessionReasonSchema = v.pipe(
  v.string(),
  v.regex(/^.{1,256}$/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type SessionReason = v.InferOutput<typeof SessionReasonSchema>

export const SessionDetailsSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type SessionDetails = v.InferOutput<typeof SessionDetailsSchema>

export const SessionManagerS3OutputUrlSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(2083),
)

export type SessionManagerS3OutputUrl = v.InferOutput<typeof SessionManagerS3OutputUrlSchema>

export const SessionManagerCloudWatchOutputUrlSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(2083),
)

export type SessionManagerCloudWatchOutputUrl = v.InferOutput<
  typeof SessionManagerCloudWatchOutputUrlSchema
>

export const SessionManagerOutputUrlSchema = v.pipe(
  v.partial(
    v.object({
      S3OutputUrl: v.intersect([
        SessionManagerS3OutputUrlSchema,
        v.pipe(v.any(), v.description('Reserved for future use.')),
      ]),
      CloudWatchOutputUrl: v.intersect([
        SessionManagerCloudWatchOutputUrlSchema,
        v.pipe(v.any(), v.description('Reserved for future use.')),
      ]),
    }),
  ),
  v.description('Reserved for future use.'),
)

export type SessionManagerOutputUrl = v.InferOutput<typeof SessionManagerOutputUrlSchema>

export const MaxSessionDurationSchema = v.pipe(
  v.string(),
  v.regex(/^([1-9]|[1-9][0-9]|[1-9][0-9][0-9]|1[0-4][0-3][0-9]|1440)$/),
  v.minCodePoints(1),
  v.maxCodePoints(4),
)

export type MaxSessionDuration = v.InferOutput<typeof MaxSessionDurationSchema>

export const SessionSchema = v.pipe(
  v.partial(
    v.object({
      SessionId: v.intersect([
        SessionIdSchema,
        v.pipe(v.any(), v.description('The ID of the session.')),
      ]),
      Target: v.intersect([
        SessionTargetSchema,
        v.pipe(
          v.any(),
          v.description('The managed node that the Session Manager session connected to.'),
        ),
      ]),
      Status: v.intersect([
        SessionStatusSchema,
        v.pipe(
          v.any(),
          v.description('The status of the session. For example, "Connected" or "Terminated".'),
        ),
      ]),
      StartDate: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description('The date and time, in ISO-8601 Extended format, when the session began.'),
        ),
      ]),
      EndDate: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in ISO-8601 Extended format, when the session was terminated.',
          ),
        ),
      ]),
      DocumentName: v.intersect([
        DocumentNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the Session Manager SSM document used to define the parameters and plugin settings for the session. For example, <code>SSM-SessionManagerRunShell</code>.',
          ),
        ),
      ]),
      Owner: v.intersect([
        SessionOwnerSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the Amazon Web Services user that started the session.'),
        ),
      ]),
      Reason: v.intersect([
        SessionReasonSchema,
        v.pipe(v.any(), v.description('The reason for connecting to the instance.')),
      ]),
      Details: v.intersect([
        SessionDetailsSchema,
        v.pipe(v.any(), v.description('Reserved for future use.')),
      ]),
      OutputUrl: v.intersect([
        SessionManagerOutputUrlSchema,
        v.pipe(v.any(), v.description('Reserved for future use.')),
      ]),
      MaxSessionDuration: v.intersect([
        MaxSessionDurationSchema,
        v.pipe(v.any(), v.description('The maximum duration of a session before it terminates.')),
      ]),
    }),
  ),
  v.description('Information about a Session Manager connection to a managed node.'),
)

export type Session = v.InferOutput<typeof SessionSchema>

export const SessionListSchema = v.array(SessionSchema)

export type SessionList = v.InferOutput<typeof SessionListSchema>

export const DescribeSessionsResponseSchema = v.partial(
  v.object({
    Sessions: v.intersect([
      SessionListSchema,
      v.pipe(v.any(), v.description('A list of sessions meeting the request parameters.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. (You received this token from a previous call.)',
        ),
      ),
    ]),
  }),
)

export type DescribeSessionsResponse = v.InferOutput<typeof DescribeSessionsResponseSchema>

export const SessionStateSchema = v.picklist(['Active', 'History'])

export type SessionState = v.InferOutput<typeof SessionStateSchema>

export const SessionMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(200),
)

export type SessionMaxResults = v.InferOutput<typeof SessionMaxResultsSchema>

export const SessionFilterKeySchema = v.picklist([
  'InvokedAfter',
  'InvokedBefore',
  'Target',
  'Owner',
  'Status',
  'SessionId',
])

export type SessionFilterKey = v.InferOutput<typeof SessionFilterKeySchema>

export const SessionFilterValueSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(400))

export type SessionFilterValue = v.InferOutput<typeof SessionFilterValueSchema>

export const SessionFilterSchema = v.pipe(
  v.object({
    key: v.intersect([
      SessionFilterKeySchema,
      v.pipe(v.any(), v.description('The name of the filter.')),
    ]),
    value: v.intersect([
      SessionFilterValueSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The filter value. Valid values for each filter key are as follows:</p> <ul> <li> <p>InvokedAfter: Specify a timestamp to limit your results. For example, specify 2018-08-29T00:00:00Z to see sessions that started August 29, 2018, and later.</p> </li> <li> <p>InvokedBefore: Specify a timestamp to limit your results. For example, specify 2018-08-29T00:00:00Z to see sessions that started before August 29, 2018.</p> </li> <li> <p>Target: Specify a managed node to which session connections have been made.</p> </li> <li> <p>Owner: Specify an Amazon Web Services user to see a list of sessions started by that user.</p> </li> <li> <p>Status: Specify a valid session status to see a list of all sessions with that status. Status values you can specify include:</p> <ul> <li> <p>Connected</p> </li> <li> <p>Connecting</p> </li> <li> <p>Disconnected</p> </li> <li> <p>Terminated</p> </li> <li> <p>Terminating</p> </li> <li> <p>Failed</p> </li> </ul> </li> <li> <p>SessionId: Specify a session ID to return details about the session.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.description('Describes a filter for Session Manager information.'),
)

export type SessionFilter = v.InferOutput<typeof SessionFilterSchema>

export const SessionFilterListSchema = v.pipe(
  v.array(SessionFilterSchema),
  v.minLength(1),
  v.maxLength(6),
)

export type SessionFilterList = v.InferOutput<typeof SessionFilterListSchema>

export const DescribeSessionsRequestSchema = v.object({
  State: v.intersect([
    SessionStateSchema,
    v.pipe(
      v.any(),
      v.description(
        'The session status to retrieve a list of sessions for. For example, "Active".',
      ),
    ),
  ]),
  MaxResults: v.optional(
    v.intersect([
      SessionMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. (You received this token from a previous call.)',
        ),
      ),
    ]),
  ),
  Filters: v.optional(
    v.intersect([
      SessionFilterListSchema,
      v.pipe(
        v.any(),
        v.description('One or more filters to limit the type of sessions returned by the request.'),
      ),
    ]),
  ),
})

export type DescribeSessionsRequest = v.InferOutput<typeof DescribeSessionsRequestSchema>

export const DisassociateOpsItemRelatedItemResponseSchema = v.partial(v.object({}))

export type DisassociateOpsItemRelatedItemResponse = v.InferOutput<
  typeof DisassociateOpsItemRelatedItemResponseSchema
>

export const DisassociateOpsItemRelatedItemRequestSchema = v.object({
  OpsItemId: v.intersect([
    OpsItemIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the OpsItem for which you want to delete an association between the OpsItem and a related item.',
      ),
    ),
  ]),
  AssociationId: v.intersect([
    OpsItemRelatedItemAssociationIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the association for which you want to delete an association between the OpsItem and a related item.',
      ),
    ),
  ]),
})

export type DisassociateOpsItemRelatedItemRequest = v.InferOutput<
  typeof DisassociateOpsItemRelatedItemRequestSchema
>

export const OpsItemRelatedItemAssociationNotFoundExceptionSchema = v.any()

export type OpsItemRelatedItemAssociationNotFoundException = v.InferOutput<
  typeof OpsItemRelatedItemAssociationNotFoundExceptionSchema
>

export const ProgressCountersSchema = v.pipe(
  v.partial(
    v.object({
      TotalSteps: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of steps run in all specified Amazon Web Services Regions and Amazon Web Services accounts for the current Automation execution.',
          ),
        ),
      ]),
      SuccessSteps: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of steps that successfully completed in all specified Amazon Web Services Regions and Amazon Web Services accounts for the current Automation execution.',
          ),
        ),
      ]),
      FailedSteps: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of steps that failed to run in all specified Amazon Web Services Regions and Amazon Web Services accounts for the current Automation execution.',
          ),
        ),
      ]),
      CancelledSteps: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of steps that the system cancelled in all specified Amazon Web Services Regions and Amazon Web Services accounts for the current Automation execution.',
          ),
        ),
      ]),
      TimedOutSteps: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of steps that timed out in all specified Amazon Web Services Regions and Amazon Web Services accounts for the current Automation execution.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An aggregate of step execution statuses displayed in the Amazon Web Services Systems Manager console for a multi-Region and multi-account Automation execution.',
  ),
)

export type ProgressCounters = v.InferOutput<typeof ProgressCountersSchema>

export const AutomationExecutionSchema = v.pipe(
  v.partial(
    v.object({
      AutomationExecutionId: v.intersect([
        AutomationExecutionIdSchema,
        v.pipe(v.any(), v.description('The execution ID.')),
      ]),
      DocumentName: v.intersect([
        DocumentNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the Automation runbook used during the execution.'),
        ),
      ]),
      DocumentVersion: v.intersect([
        DocumentVersionSchema,
        v.pipe(v.any(), v.description('The version of the document to use during execution.')),
      ]),
      ExecutionStartTime: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The time the execution started.')),
      ]),
      ExecutionEndTime: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The time the execution finished.')),
      ]),
      AutomationExecutionStatus: v.intersect([
        AutomationExecutionStatusSchema,
        v.pipe(v.any(), v.description('The execution status of the Automation.')),
      ]),
      StepExecutions: v.intersect([
        StepExecutionListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of details about the current state of all steps that comprise an execution. An Automation runbook contains a list of steps that are run in order.',
          ),
        ),
      ]),
      StepExecutionsTruncated: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A boolean value that indicates if the response contains the full list of the Automation step executions. If true, use the DescribeAutomationStepExecutions API operation to get the full list of step executions.',
          ),
        ),
      ]),
      Parameters: v.intersect([
        AutomationParameterMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The key-value map of execution parameters, which were supplied when calling <a>StartAutomationExecution</a>.',
          ),
        ),
      ]),
      Outputs: v.intersect([
        AutomationParameterMapSchema,
        v.pipe(
          v.any(),
          v.description('The list of execution outputs as defined in the Automation runbook.'),
        ),
      ]),
      FailureMessage: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A message describing why an execution has failed, if the status is set to Failed.',
          ),
        ),
      ]),
      Mode: v.intersect([
        ExecutionModeSchema,
        v.pipe(v.any(), v.description('The automation execution mode.')),
      ]),
      ParentAutomationExecutionId: v.intersect([
        AutomationExecutionIdSchema,
        v.pipe(v.any(), v.description('The AutomationExecutionId of the parent automation.')),
      ]),
      ExecutedBy: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the user who ran the automation.'),
        ),
      ]),
      CurrentStepName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the step that is currently running.')),
      ]),
      CurrentAction: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The action of the step that is currently running.')),
      ]),
      TargetParameterName: v.intersect([
        AutomationParameterKeySchema,
        v.pipe(v.any(), v.description('The parameter name.')),
      ]),
      Targets: v.intersect([
        TargetsSchema,
        v.pipe(v.any(), v.description('The specified targets.')),
      ]),
      TargetMaps: v.intersect([
        TargetMapsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The specified key-value mapping of document parameters to target resources.',
          ),
        ),
      ]),
      ResolvedTargets: v.intersect([
        ResolvedTargetsSchema,
        v.pipe(v.any(), v.description('A list of resolved targets in the rate control execution.')),
      ]),
      MaxConcurrency: v.intersect([
        MaxConcurrencySchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>MaxConcurrency</code> value specified by the user when the execution started.',
          ),
        ),
      ]),
      MaxErrors: v.intersect([
        MaxErrorsSchema,
        v.pipe(
          v.any(),
          v.description('The MaxErrors value specified by the user when the execution started.'),
        ),
      ]),
      Target: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The target of the execution.')),
      ]),
      TargetLocations: v.intersect([
        TargetLocationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The combination of Amazon Web Services Regions and/or Amazon Web Services accounts where you want to run the Automation.',
          ),
        ),
      ]),
      ProgressCounters: v.intersect([
        ProgressCountersSchema,
        v.pipe(
          v.any(),
          v.description(
            'An aggregate of step execution statuses displayed in the Amazon Web Services Systems Manager console for a multi-Region and multi-account Automation execution.',
          ),
        ),
      ]),
      AlarmConfiguration: v.intersect([
        AlarmConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The details for the CloudWatch alarm applied to your automation.'),
        ),
      ]),
      TriggeredAlarms: v.intersect([
        AlarmStateInformationListSchema,
        v.pipe(v.any(), v.description('The CloudWatch alarm that was invoked by the automation.')),
      ]),
      AutomationSubtype: v.intersect([
        AutomationSubtypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The subtype of the Automation operation. Currently, the only supported value is <code>ChangeRequest</code>.',
          ),
        ),
      ]),
      ScheduledTime: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description('The date and time the Automation operation is scheduled to start.'),
        ),
      ]),
      Runbooks: v.intersect([
        RunbooksSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Information about the Automation runbooks that are run as part of a runbook workflow.</p> <note> <p>The Automation runbooks specified for the runbook workflow can't run until all required approvals for the change request have been received.</p> </note>",
          ),
        ),
      ]),
      OpsItemId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of an OpsItem that is created to represent a Change Manager change request.',
          ),
        ),
      ]),
      AssociationId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ID of a State Manager association used in the Automation operation.'),
        ),
      ]),
      ChangeRequestName: v.intersect([
        ChangeRequestNameSchema,
        v.pipe(v.any(), v.description('The name of the Change Manager change request.')),
      ]),
    }),
  ),
  v.description(
    'Detailed information about the current state of an individual Automation execution.',
  ),
)

export type AutomationExecution = v.InferOutput<typeof AutomationExecutionSchema>

export const GetAutomationExecutionResultSchema = v.partial(
  v.object({
    AutomationExecution: v.intersect([
      AutomationExecutionSchema,
      v.pipe(
        v.any(),
        v.description('Detailed information about the current state of an automation execution.'),
      ),
    ]),
  }),
)

export type GetAutomationExecutionResult = v.InferOutput<typeof GetAutomationExecutionResultSchema>

export const GetAutomationExecutionRequestSchema = v.object({
  AutomationExecutionId: v.intersect([
    AutomationExecutionIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The unique identifier for an existing automation execution to examine. The execution ID is returned by StartAutomationExecution when the execution of an Automation runbook is initiated.',
      ),
    ),
  ]),
})

export type GetAutomationExecutionRequest = v.InferOutput<
  typeof GetAutomationExecutionRequestSchema
>

export const CalendarStateSchema = v.picklist(['OPEN', 'CLOSED'])

export type CalendarState = v.InferOutput<typeof CalendarStateSchema>

export const ISO8601StringSchema = v.string()

export type ISO8601String = v.InferOutput<typeof ISO8601StringSchema>

export const GetCalendarStateResponseSchema = v.partial(
  v.object({
    State: v.intersect([
      CalendarStateSchema,
      v.pipe(
        v.any(),
        v.description(
          "The state of the calendar. An <code>OPEN</code> calendar indicates that actions are allowed to proceed, and a <code>CLOSED</code> calendar indicates that actions aren't allowed to proceed.",
        ),
      ),
    ]),
    AtTime: v.intersect([
      ISO8601StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time, as an <a href="https://en.wikipedia.org/wiki/ISO_8601">ISO 8601</a> string, that you specified in your command. If you don\'t specify a time, <code>GetCalendarState</code> uses the current time.',
        ),
      ),
    ]),
    NextTransitionTime: v.intersect([
      ISO8601StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time, as an <a href="https://en.wikipedia.org/wiki/ISO_8601">ISO 8601</a> string, that the calendar state will change. If the current calendar state is <code>OPEN</code>, <code>NextTransitionTime</code> indicates when the calendar state changes to <code>CLOSED</code>, and vice-versa.',
        ),
      ),
    ]),
  }),
)

export type GetCalendarStateResponse = v.InferOutput<typeof GetCalendarStateResponseSchema>

export const GetCalendarStateRequestSchema = v.object({
  CalendarNames: v.intersect([
    CalendarNameOrARNListSchema,
    v.pipe(
      v.any(),
      v.description(
        'The names or Amazon Resource Names (ARNs) of the Systems Manager documents (SSM documents) that represent the calendar entries for which you want to get the state.',
      ),
    ),
  ]),
  AtTime: v.optional(
    v.intersect([
      ISO8601StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '(Optional) The specific time for which you want to get calendar state information, in <a href="https://en.wikipedia.org/wiki/ISO_8601">ISO 8601</a> format. If you don\'t specify a value or <code>AtTime</code>, the current time is used.',
        ),
      ),
    ]),
  ),
})

export type GetCalendarStateRequest = v.InferOutput<typeof GetCalendarStateRequestSchema>

export const InvalidDocumentTypeSchema = v.any()

export type InvalidDocumentType = v.InferOutput<typeof InvalidDocumentTypeSchema>

export const UnsupportedCalendarExceptionSchema = v.any()

export type UnsupportedCalendarException = v.InferOutput<typeof UnsupportedCalendarExceptionSchema>

export const CommentSchema = v.pipe(v.string(), v.maxCodePoints(100))

export type Comment = v.InferOutput<typeof CommentSchema>

export const CommandPluginNameSchema = v.pipe(v.string(), v.minCodePoints(4))

export type CommandPluginName = v.InferOutput<typeof CommandPluginNameSchema>

export const ResponseCodeSchema = v.pipe(v.number(), v.integer())

export type ResponseCode = v.InferOutput<typeof ResponseCodeSchema>

export const StringDateTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^([\-]?\d{4}(?!\d{2}\b))((-?)((0[1-9]|1[0-2])(\3([12]\d|0[1-9]|3[01]))?|W([0-4]\d|5[0-2])(-?[1-7])?|(00[1-9]|0[1-9]\d|[12]\d{2}|3([0-5]\d|6[1-6])))([T\s]((([01]\d|2[0-3])((:?)[0-5]\d)?|24\:?00)([\.,]\d(?!:))?)?(\17[0-5]\d([\.,]\d)?)?([zZ]|([\-])([01]\d|2[0-3]):?([0-5]\d)?)?)?)?$/,
  ),
)

export type StringDateTime = v.InferOutput<typeof StringDateTimeSchema>

export const CommandInvocationStatusSchema = v.picklist([
  'Pending',
  'InProgress',
  'Delayed',
  'Success',
  'Cancelled',
  'TimedOut',
  'Failed',
  'Cancelling',
])

export type CommandInvocationStatus = v.InferOutput<typeof CommandInvocationStatusSchema>

export const StatusDetailsSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100))

export type StatusDetails = v.InferOutput<typeof StatusDetailsSchema>

export const StandardOutputContentSchema = v.pipe(v.string(), v.maxCodePoints(24000))

export type StandardOutputContent = v.InferOutput<typeof StandardOutputContentSchema>

export const StandardErrorContentSchema = v.pipe(v.string(), v.maxCodePoints(8000))

export type StandardErrorContent = v.InferOutput<typeof StandardErrorContentSchema>

export const CloudWatchLogGroupNameSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(512),
)

export type CloudWatchLogGroupName = v.InferOutput<typeof CloudWatchLogGroupNameSchema>

export const CloudWatchOutputEnabledSchema = v.boolean()

export type CloudWatchOutputEnabled = v.InferOutput<typeof CloudWatchOutputEnabledSchema>

export const CloudWatchOutputConfigSchema = v.pipe(
  v.partial(
    v.object({
      CloudWatchLogGroupName: v.intersect([
        CloudWatchLogGroupNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The name of the CloudWatch Logs log group where you want to send command output. If you don't specify a group name, Amazon Web Services Systems Manager automatically creates a log group for you. The log group uses the following naming format:</p> <p> <code>aws/ssm/<i>SystemsManagerDocumentName</i> </code> </p>",
          ),
        ),
      ]),
      CloudWatchOutputEnabled: v.intersect([
        CloudWatchOutputEnabledSchema,
        v.pipe(
          v.any(),
          v.description('Enables Systems Manager to send command output to CloudWatch Logs.'),
        ),
      ]),
    }),
  ),
  v.description('Configuration options for sending command output to Amazon CloudWatch Logs.'),
)

export type CloudWatchOutputConfig = v.InferOutput<typeof CloudWatchOutputConfigSchema>

export const GetCommandInvocationResultSchema = v.partial(
  v.object({
    CommandId: v.intersect([
      CommandIdSchema,
      v.pipe(v.any(), v.description('The parent command ID of the invocation plugin.')),
    ]),
    InstanceId: v.intersect([
      InstanceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the managed node targeted by the command. A <i>managed node</i> can be an Amazon Elastic Compute Cloud (Amazon EC2) instance, edge device, or on-premises server or VM in your hybrid environment that is configured for Amazon Web Services Systems Manager.',
        ),
      ),
    ]),
    Comment: v.intersect([
      CommentSchema,
      v.pipe(v.any(), v.description('The comment text for the command.')),
    ]),
    DocumentName: v.intersect([
      DocumentNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the document that was run. For example, <code>AWS-RunShellScript</code>.',
        ),
      ),
    ]),
    DocumentVersion: v.intersect([
      DocumentVersionSchema,
      v.pipe(
        v.any(),
        v.description('The Systems Manager document (SSM document) version used in the request.'),
      ),
    ]),
    PluginName: v.intersect([
      CommandPluginNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the plugin, or <i>step name</i>, for which details are reported. For example, <code>aws:RunShellScript</code> is a plugin.',
        ),
      ),
    ]),
    ResponseCode: v.intersect([
      ResponseCodeSchema,
      v.pipe(
        v.any(),
        v.description(
          "The error level response code for the plugin script. If the response code is <code>-1</code>, then the command hasn't started running on the managed node, or it wasn't received by the node.",
        ),
      ),
    ]),
    ExecutionStartDateTime: v.intersect([
      StringDateTimeSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The date and time the plugin started running. Date and time are written in ISO 8601 format. For example, June 7, 2017 is represented as 2017-06-7. The following sample Amazon Web Services CLI command uses the <code>InvokedBefore</code> filter.</p> <p> <code>aws ssm list-commands --filters key=InvokedBefore,value=2017-06-07T00:00:00Z</code> </p> <p>If the plugin hasn't started to run, the string is empty.</p>",
        ),
      ),
    ]),
    ExecutionElapsedTime: v.intersect([
      StringDateTimeSchema,
      v.pipe(v.any(), v.description('Duration since <code>ExecutionStartDateTime</code>.')),
    ]),
    ExecutionEndDateTime: v.intersect([
      StringDateTimeSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The date and time the plugin finished running. Date and time are written in ISO 8601 format. For example, June 7, 2017 is represented as 2017-06-7. The following sample Amazon Web Services CLI command uses the <code>InvokedAfter</code> filter.</p> <p> <code>aws ssm list-commands --filters key=InvokedAfter,value=2017-06-07T00:00:00Z</code> </p> <p>If the plugin hasn't started to run, the string is empty.</p>",
        ),
      ),
    ]),
    Status: v.intersect([
      CommandInvocationStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'The status of this invocation plugin. This status can be different than <code>StatusDetails</code>.',
        ),
      ),
    ]),
    StatusDetails: v.intersect([
      StatusDetailsSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A detailed status of the command execution for an invocation. <code>StatusDetails</code> includes more information than <code>Status</code> because it includes states resulting from error and concurrency control parameters. <code>StatusDetails</code> can show different results than <code>Status</code>. For more information about these statuses, see <a href=\"https://docs.aws.amazon.com/systems-manager/latest/userguide/monitor-commands.html\">Understanding command statuses</a> in the <i>Amazon Web Services Systems Manager User Guide</i>. <code>StatusDetails</code> can be one of the following values:</p> <ul> <li> <p>Pending: The command hasn't been sent to the managed node.</p> </li> <li> <p>In Progress: The command has been sent to the managed node but hasn't reached a terminal state.</p> </li> <li> <p>Delayed: The system attempted to send the command to the target, but the target wasn't available. The managed node might not be available because of network issues, because the node was stopped, or for similar reasons. The system will try to send the command again.</p> </li> <li> <p>Success: The command or plugin ran successfully. This is a terminal state.</p> </li> <li> <p>Delivery Timed Out: The command wasn't delivered to the managed node before the delivery timeout expired. Delivery timeouts don't count against the parent command's <code>MaxErrors</code> limit, but they do contribute to whether the parent command status is Success or Incomplete. This is a terminal state.</p> </li> <li> <p>Execution Timed Out: The command started to run on the managed node, but the execution wasn't complete before the timeout expired. Execution timeouts count against the <code>MaxErrors</code> limit of the parent command. This is a terminal state.</p> </li> <li> <p>Failed: The command wasn't run successfully on the managed node. For a plugin, this indicates that the result code wasn't zero. For a command invocation, this indicates that the result code for one or more plugins wasn't zero. Invocation failures count against the <code>MaxErrors</code> limit of the parent command. This is a terminal state.</p> </li> <li> <p>Cancelled: The command was terminated before it was completed. This is a terminal state.</p> </li> <li> <p>Undeliverable: The command can't be delivered to the managed node. The node might not exist or might not be responding. Undeliverable invocations don't count against the parent command's <code>MaxErrors</code> limit and don't contribute to whether the parent command status is Success or Incomplete. This is a terminal state.</p> </li> <li> <p>Terminated: The parent command exceeded its <code>MaxErrors</code> limit and subsequent command invocations were canceled by the system. This is a terminal state.</p> </li> </ul>",
        ),
      ),
    ]),
    StandardOutputContent: v.intersect([
      StandardOutputContentSchema,
      v.pipe(
        v.any(),
        v.description(
          "The first 24,000 characters written by the plugin to <code>stdout</code>. If the command hasn't finished running, if <code>ExecutionStatus</code> is neither Succeeded nor Failed, then this string is empty.",
        ),
      ),
    ]),
    StandardOutputUrl: v.intersect([
      UrlSchema,
      v.pipe(
        v.any(),
        v.description(
          "The URL for the complete text written by the plugin to <code>stdout</code> in Amazon Simple Storage Service (Amazon S3). If an S3 bucket wasn't specified, then this string is empty.",
        ),
      ),
    ]),
    StandardErrorContent: v.intersect([
      StandardErrorContentSchema,
      v.pipe(
        v.any(),
        v.description(
          "The first 8,000 characters written by the plugin to <code>stderr</code>. If the command hasn't finished running, then this string is empty.",
        ),
      ),
    ]),
    StandardErrorUrl: v.intersect([
      UrlSchema,
      v.pipe(
        v.any(),
        v.description(
          "The URL for the complete text written by the plugin to <code>stderr</code>. If the command hasn't finished running, then this string is empty.",
        ),
      ),
    ]),
    CloudWatchOutputConfig: v.intersect([
      CloudWatchOutputConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'Amazon CloudWatch Logs information where Systems Manager sent the command output.',
        ),
      ),
    ]),
  }),
)

export type GetCommandInvocationResult = v.InferOutput<typeof GetCommandInvocationResultSchema>

export const GetCommandInvocationRequestSchema = v.object({
  CommandId: v.intersect([
    CommandIdSchema,
    v.pipe(v.any(), v.description('(Required) The parent command ID of the invocation plugin.')),
  ]),
  InstanceId: v.intersect([
    InstanceIdSchema,
    v.pipe(
      v.any(),
      v.description(
        '(Required) The ID of the managed node targeted by the command. A <i>managed node</i> can be an Amazon Elastic Compute Cloud (Amazon EC2) instance, edge device, and on-premises server or VM in your hybrid environment that is configured for Amazon Web Services Systems Manager.',
      ),
    ),
  ]),
  PluginName: v.optional(
    v.intersect([
      CommandPluginNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the step for which you want detailed results. If the document contains only one step, you can omit the name and details for that step. If the document contains more than one step, you must specify the name of the step for which you want to view details. Be sure to specify the name of the step, not the name of a plugin like <code>aws:RunShellScript</code>.</p> <p>To find the <code>PluginName</code>, check the document content and find the name of the step you want details for. Alternatively, use <a>ListCommandInvocations</a> with the <code>CommandId</code> and <code>Details</code> parameters. The <code>PluginName</code> is the <code>Name</code> attribute of the <code>CommandPlugin</code> object in the <code>CommandPlugins</code> list.</p>',
        ),
      ),
    ]),
  ),
})

export type GetCommandInvocationRequest = v.InferOutput<typeof GetCommandInvocationRequestSchema>

export const InvalidPluginNameSchema = v.any()

export type InvalidPluginName = v.InferOutput<typeof InvalidPluginNameSchema>

export const InvocationDoesNotExistSchema = v.any()

export type InvocationDoesNotExist = v.InferOutput<typeof InvocationDoesNotExistSchema>

export const ConnectionStatusSchema = v.picklist(['Connected', 'NotConnected'])

export type ConnectionStatus = v.InferOutput<typeof ConnectionStatusSchema>

export const GetConnectionStatusResponseSchema = v.partial(
  v.object({
    Target: v.intersect([
      SessionTargetSchema,
      v.pipe(v.any(), v.description('The ID of the managed node to check connection status. ')),
    ]),
    Status: v.intersect([
      ConnectionStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          "The status of the connection to the managed node. For example, 'Connected' or 'Not Connected'.",
        ),
      ),
    ]),
  }),
)

export type GetConnectionStatusResponse = v.InferOutput<typeof GetConnectionStatusResponseSchema>

export const GetConnectionStatusRequestSchema = v.object({
  Target: v.intersect([
    SessionTargetSchema,
    v.pipe(v.any(), v.description('The managed node ID.')),
  ]),
})

export type GetConnectionStatusRequest = v.InferOutput<typeof GetConnectionStatusRequestSchema>

export const GetDefaultPatchBaselineResultSchema = v.partial(
  v.object({
    BaselineId: v.intersect([
      BaselineIdSchema,
      v.pipe(v.any(), v.description('The ID of the default patch baseline.')),
    ]),
    OperatingSystem: v.intersect([
      OperatingSystemSchema,
      v.pipe(v.any(), v.description('The operating system for the returned patch baseline. ')),
    ]),
  }),
)

export type GetDefaultPatchBaselineResult = v.InferOutput<
  typeof GetDefaultPatchBaselineResultSchema
>

export const GetDefaultPatchBaselineRequestSchema = v.partial(
  v.object({
    OperatingSystem: v.intersect([
      OperatingSystemSchema,
      v.pipe(
        v.any(),
        v.description('Returns the default patch baseline for the specified operating system.'),
      ),
    ]),
  }),
)

export type GetDefaultPatchBaselineRequest = v.InferOutput<
  typeof GetDefaultPatchBaselineRequestSchema
>

export const SnapshotDownloadUrlSchema = v.string()

export type SnapshotDownloadUrl = v.InferOutput<typeof SnapshotDownloadUrlSchema>

export const ProductSchema = v.string()

export type Product = v.InferOutput<typeof ProductSchema>

export const GetDeployablePatchSnapshotForInstanceResultSchema = v.partial(
  v.object({
    InstanceId: v.intersect([
      InstanceIdSchema,
      v.pipe(v.any(), v.description('The managed node ID.')),
    ]),
    SnapshotId: v.intersect([
      SnapshotIdSchema,
      v.pipe(v.any(), v.description('The user-defined snapshot ID.')),
    ]),
    SnapshotDownloadUrl: v.intersect([
      SnapshotDownloadUrlSchema,
      v.pipe(
        v.any(),
        v.description(
          'A pre-signed Amazon Simple Storage Service (Amazon S3) URL that can be used to download the patch snapshot.',
        ),
      ),
    ]),
    Product: v.intersect([
      ProductSchema,
      v.pipe(
        v.any(),
        v.description(
          'Returns the specific operating system (for example Windows Server 2012 or Amazon Linux 2015.09) on the managed node for the specified patch snapshot.',
        ),
      ),
    ]),
  }),
)

export type GetDeployablePatchSnapshotForInstanceResult = v.InferOutput<
  typeof GetDeployablePatchSnapshotForInstanceResultSchema
>

export const BaselineOverrideSchema = v.pipe(
  v.partial(
    v.object({
      OperatingSystem: v.intersect([
        OperatingSystemSchema,
        v.pipe(
          v.any(),
          v.description('The operating system rule used by the patch baseline override.'),
        ),
      ]),
      GlobalFilters: PatchFilterGroupSchema,
      ApprovalRules: PatchRuleGroupSchema,
      ApprovedPatches: v.intersect([
        PatchIdListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of explicitly approved patches for the baseline.</p> <p>For information about accepted formats for lists of approved patches and rejected patches, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager-approved-rejected-package-name-formats.html">About package name formats for approved and rejected patch lists</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
          ),
        ),
      ]),
      ApprovedPatchesComplianceLevel: v.intersect([
        PatchComplianceLevelSchema,
        v.pipe(
          v.any(),
          v.description(
            'Defines the compliance level for approved patches. When an approved patch is reported as missing, this value describes the severity of the compliance violation.',
          ),
        ),
      ]),
      RejectedPatches: v.intersect([
        PatchIdListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of explicitly rejected patches for the baseline.</p> <p>For information about accepted formats for lists of approved patches and rejected patches, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager-approved-rejected-package-name-formats.html">About package name formats for approved and rejected patch lists</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
          ),
        ),
      ]),
      RejectedPatchesAction: v.intersect([
        PatchActionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The action for Patch Manager to take on patches included in the <code>RejectedPackages</code> list. A patch can be allowed only if it is a dependency of another package, or blocked entirely along with packages that include it as a dependency.',
          ),
        ),
      ]),
      ApprovedPatchesEnableNonSecurity: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether the list of approved patches includes non-security updates that should be applied to the managed nodes. The default value is <code>false</code>. Applies to Linux managed nodes only.',
          ),
        ),
      ]),
      Sources: v.intersect([
        PatchSourceListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the patches to use to update the managed nodes, including target operating systems and source repositories. Applies to Linux managed nodes only.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Defines the basic information about a patch baseline override.'),
)

export type BaselineOverride = v.InferOutput<typeof BaselineOverrideSchema>

export const GetDeployablePatchSnapshotForInstanceRequestSchema = v.object({
  InstanceId: v.intersect([
    InstanceIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the managed node for which the appropriate patch snapshot should be retrieved.',
      ),
    ),
  ]),
  SnapshotId: v.intersect([
    SnapshotIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The snapshot ID provided by the user when running <code>AWS-RunPatchBaseline</code>.',
      ),
    ),
  ]),
  BaselineOverride: v.optional(
    v.intersect([
      BaselineOverrideSchema,
      v.pipe(
        v.any(),
        v.description('Defines the basic information about a patch baseline override.'),
      ),
    ]),
  ),
})

export type GetDeployablePatchSnapshotForInstanceRequest = v.InferOutput<
  typeof GetDeployablePatchSnapshotForInstanceRequestSchema
>

export const UnsupportedFeatureRequiredExceptionSchema = v.any()

export type UnsupportedFeatureRequiredException = v.InferOutput<
  typeof UnsupportedFeatureRequiredExceptionSchema
>

export const ContentLengthSchema = v.pipe(v.number(), v.integer())

export type ContentLength = v.InferOutput<typeof ContentLengthSchema>

export const AttachmentHashSchema = v.pipe(v.string(), v.maxCodePoints(256))

export type AttachmentHash = v.InferOutput<typeof AttachmentHashSchema>

export const AttachmentHashTypeSchema = v.literal('Sha256')

export type AttachmentHashType = v.InferOutput<typeof AttachmentHashTypeSchema>

export const AttachmentUrlSchema = v.string()

export type AttachmentUrl = v.InferOutput<typeof AttachmentUrlSchema>

export const AttachmentContentSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        AttachmentNameSchema,
        v.pipe(v.any(), v.description('The name of an attachment.')),
      ]),
      Size: v.intersect([
        ContentLengthSchema,
        v.pipe(v.any(), v.description('The size of an attachment in bytes.')),
      ]),
      Hash: v.intersect([
        AttachmentHashSchema,
        v.pipe(v.any(), v.description('The cryptographic hash value of the document content.')),
      ]),
      HashType: v.intersect([
        AttachmentHashTypeSchema,
        v.pipe(v.any(), v.description('The hash algorithm used to calculate the hash value.')),
      ]),
      Url: v.intersect([
        AttachmentUrlSchema,
        v.pipe(v.any(), v.description('The URL location of the attachment content.')),
      ]),
    }),
  ),
  v.description('A structure that includes attributes that describe a document attachment.'),
)

export type AttachmentContent = v.InferOutput<typeof AttachmentContentSchema>

export const AttachmentContentListSchema = v.array(AttachmentContentSchema)

export type AttachmentContentList = v.InferOutput<typeof AttachmentContentListSchema>

export const GetDocumentResultSchema = v.partial(
  v.object({
    Name: v.intersect([
      DocumentARNSchema,
      v.pipe(v.any(), v.description('The name of the SSM document.')),
    ]),
    CreatedDate: v.intersect([
      DateTimeSchema,
      v.pipe(v.any(), v.description('The date the SSM document was created.')),
    ]),
    DisplayName: v.intersect([
      DocumentDisplayNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The friendly name of the SSM document. This value can differ for each version of the document. If you want to update this value, see <a>UpdateDocument</a>.',
        ),
      ),
    ]),
    VersionName: v.intersect([
      DocumentVersionNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The version of the artifact associated with the document. For example, "Release 12, Update 6". This value is unique across all versions of a document, and can\'t be changed.',
        ),
      ),
    ]),
    DocumentVersion: v.intersect([
      DocumentVersionSchema,
      v.pipe(v.any(), v.description('The document version.')),
    ]),
    Status: v.intersect([
      DocumentStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'The status of the SSM document, such as <code>Creating</code>, <code>Active</code>, <code>Updating</code>, <code>Failed</code>, and <code>Deleting</code>.',
        ),
      ),
    ]),
    StatusInformation: v.intersect([
      DocumentStatusInformationSchema,
      v.pipe(
        v.any(),
        v.description(
          'A message returned by Amazon Web Services Systems Manager that explains the <code>Status</code> value. For example, a <code>Failed</code> status might be explained by the <code>StatusInformation</code> message, "The specified S3 bucket doesn\'t exist. Verify that the URL of the S3 bucket is correct."',
        ),
      ),
    ]),
    Content: v.intersect([
      DocumentContentSchema,
      v.pipe(v.any(), v.description('The contents of the SSM document.')),
    ]),
    DocumentType: v.intersect([
      DocumentTypeSchema,
      v.pipe(v.any(), v.description('The document type.')),
    ]),
    DocumentFormat: v.intersect([
      DocumentFormatSchema,
      v.pipe(v.any(), v.description('The document format, either JSON or YAML.')),
    ]),
    Requires: v.intersect([
      DocumentRequiresListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of SSM documents required by a document. For example, an <code>ApplicationConfiguration</code> document requires an <code>ApplicationConfigurationSchema</code> document.',
        ),
      ),
    ]),
    AttachmentsContent: v.intersect([
      AttachmentContentListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A description of the document attachments, including names, locations, sizes, and so on.',
        ),
      ),
    ]),
    ReviewStatus: v.intersect([
      ReviewStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The current review status of a new custom Systems Manager document (SSM document) created by a member of your organization, or of the latest version of an existing SSM document.</p> <p>Only one version of an SSM document can be in the APPROVED state at a time. When a new version is approved, the status of the previous version changes to REJECTED.</p> <p>Only one version of an SSM document can be in review, or PENDING, at a time.</p>',
        ),
      ),
    ]),
  }),
)

export type GetDocumentResult = v.InferOutput<typeof GetDocumentResultSchema>

export const GetDocumentRequestSchema = v.object({
  Name: v.intersect([
    DocumentARNSchema,
    v.pipe(v.any(), v.description('The name of the SSM document.')),
  ]),
  VersionName: v.optional(
    v.intersect([
      DocumentVersionNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional field specifying the version of the artifact associated with the document. For example, "Release 12, Update 6". This value is unique across all versions of a document and can\'t be changed.',
        ),
      ),
    ]),
  ),
  DocumentVersion: v.optional(
    v.intersect([
      DocumentVersionSchema,
      v.pipe(v.any(), v.description('The document version for which you want information.')),
    ]),
  ),
  DocumentFormat: v.optional(
    v.intersect([
      DocumentFormatSchema,
      v.pipe(
        v.any(),
        v.description(
          'Returns the document in the specified format. The document format can be either JSON or YAML. JSON is the default format.',
        ),
      ),
    ]),
  ),
})

export type GetDocumentRequest = v.InferOutput<typeof GetDocumentRequestSchema>

export const InventoryResultEntityIdSchema = v.string()

export type InventoryResultEntityId = v.InferOutput<typeof InventoryResultEntityIdSchema>

export const InventoryItemCaptureTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(20)[0-9][0-9]-(0[1-9]|1[012])-([12][0-9]|3[01]|0[1-9])(T)(2[0-3]|[0-1][0-9])(:[0-5][0-9])(:[0-5][0-9])(Z)$/,
  ),
)

export type InventoryItemCaptureTime = v.InferOutput<typeof InventoryItemCaptureTimeSchema>

export const InventoryItemContentHashSchema = v.pipe(v.string(), v.maxCodePoints(256))

export type InventoryItemContentHash = v.InferOutput<typeof InventoryItemContentHashSchema>

export const InventoryItemEntrySchema = v.record(v.string(), AttributeValueSchema)

export type InventoryItemEntry = v.InferOutput<typeof InventoryItemEntrySchema>

export const InventoryItemEntryListSchema = v.pipe(
  v.array(InventoryItemEntrySchema),
  v.minLength(0),
  v.maxLength(10000),
)

export type InventoryItemEntryList = v.InferOutput<typeof InventoryItemEntryListSchema>

export const InventoryResultItemSchema = v.pipe(
  v.object({
    TypeName: v.intersect([
      InventoryItemTypeNameSchema,
      v.pipe(v.any(), v.description('The name of the inventory result item type.')),
    ]),
    SchemaVersion: v.intersect([
      InventoryItemSchemaVersionSchema,
      v.pipe(v.any(), v.description('The schema version for the inventory result item/')),
    ]),
    CaptureTime: v.optional(
      v.intersect([
        InventoryItemCaptureTimeSchema,
        v.pipe(v.any(), v.description('The time inventory item data was captured.')),
      ]),
    ),
    ContentHash: v.optional(
      v.intersect([
        InventoryItemContentHashSchema,
        v.pipe(
          v.any(),
          v.description(
            "MD5 hash of the inventory item type contents. The content hash is used to determine whether to update inventory information. The PutInventory API doesn't update the inventory item type contents if the MD5 hash hasn't changed since last update. ",
          ),
        ),
      ]),
    ),
    Content: v.intersect([
      InventoryItemEntryListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Contains all the inventory data of the item type. Results include attribute names and values. ',
        ),
      ),
    ]),
  }),
  v.description('The inventory result item.'),
)

export type InventoryResultItem = v.InferOutput<typeof InventoryResultItemSchema>

export const InventoryResultItemMapSchema = v.record(v.string(), InventoryResultItemSchema)

export type InventoryResultItemMap = v.InferOutput<typeof InventoryResultItemMapSchema>

export const InventoryResultEntitySchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        InventoryResultEntityIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'ID of the inventory result entity. For example, for managed node inventory the result will be the managed node ID. For EC2 instance inventory, the result will be the instance ID. ',
          ),
        ),
      ]),
      Data: v.intersect([
        InventoryResultItemMapSchema,
        v.pipe(v.any(), v.description('The data section in the inventory result entity JSON.')),
      ]),
    }),
  ),
  v.description('Inventory query results.'),
)

export type InventoryResultEntity = v.InferOutput<typeof InventoryResultEntitySchema>

export const InventoryResultEntityListSchema = v.array(InventoryResultEntitySchema)

export type InventoryResultEntityList = v.InferOutput<typeof InventoryResultEntityListSchema>

export const GetInventoryResultSchema = v.partial(
  v.object({
    Entities: v.intersect([
      InventoryResultEntityListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Collection of inventory entities such as a collection of managed node inventory. ',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        ),
      ),
    ]),
  }),
)

export type GetInventoryResult = v.InferOutput<typeof GetInventoryResultSchema>

export const InventoryFilterKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200))

export type InventoryFilterKey = v.InferOutput<typeof InventoryFilterKeySchema>

export const InventoryFilterValueSchema = v.string()

export type InventoryFilterValue = v.InferOutput<typeof InventoryFilterValueSchema>

export const InventoryFilterValueListSchema = v.pipe(
  v.array(InventoryFilterValueSchema),
  v.minLength(1),
  v.maxLength(40),
)

export type InventoryFilterValueList = v.InferOutput<typeof InventoryFilterValueListSchema>

export const InventoryQueryOperatorTypeSchema = v.picklist([
  'Equal',
  'NotEqual',
  'BeginWith',
  'LessThan',
  'GreaterThan',
  'Exists',
])

export type InventoryQueryOperatorType = v.InferOutput<typeof InventoryQueryOperatorTypeSchema>

export const InventoryFilterSchema = v.pipe(
  v.object({
    Key: v.intersect([
      InventoryFilterKeySchema,
      v.pipe(v.any(), v.description('The name of the filter key.')),
    ]),
    Values: v.intersect([
      InventoryFilterValueListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Inventory filter values. Example: inventory filter where managed node IDs are specified as values <code>Key=AWS:InstanceInformation.InstanceId,Values= i-a12b3c4d5e6g, i-1a2b3c4d5e6,Type=Equal</code>. ',
        ),
      ),
    ]),
    Type: v.optional(
      v.intersect([
        InventoryQueryOperatorTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of filter.</p> <note> <p>The <code>Exists</code> filter must be used with aggregators. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-inventory-aggregate.html">Aggregating inventory data</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> </note>',
          ),
        ),
      ]),
    ),
  }),
  v.description('One or more filters. Use a filter to return a more specific list of results.'),
)

export type InventoryFilter = v.InferOutput<typeof InventoryFilterSchema>

export const InventoryFilterListSchema = v.pipe(
  v.array(InventoryFilterSchema),
  v.minLength(1),
  v.maxLength(5),
)

export type InventoryFilterList = v.InferOutput<typeof InventoryFilterListSchema>

export const InventoryAggregatorExpressionSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(1000),
)

export type InventoryAggregatorExpression = v.InferOutput<
  typeof InventoryAggregatorExpressionSchema
>

export const InventoryGroupNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200))

export type InventoryGroupName = v.InferOutput<typeof InventoryGroupNameSchema>

export const InventoryGroupSchema = v.pipe(
  v.object({
    Name: v.intersect([
      InventoryGroupNameSchema,
      v.pipe(v.any(), v.description('The name of the group.')),
    ]),
    Filters: v.intersect([
      InventoryFilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          "Filters define the criteria for the group. The <code>matchingCount</code> field displays the number of resources that match the criteria. The <code>notMatchingCount</code> field displays the number of resources that don't match the criteria. ",
        ),
      ),
    ]),
  }),
  v.description(
    "A user-defined set of one or more filters on which to aggregate inventory data. Groups return a count of resources that match and don't match the specified criteria.",
  ),
)

export type InventoryGroup = v.InferOutput<typeof InventoryGroupSchema>

export const InventoryGroupListSchema = v.pipe(
  v.array(InventoryGroupSchema),
  v.minLength(1),
  v.maxLength(15),
)

export type InventoryGroupList = v.InferOutput<typeof InventoryGroupListSchema>

type InventoryAggregatorListType = v.InferOutput<typeof InventoryAggregatorSchema>[]

export const InventoryAggregatorListSchema: v.GenericSchema<InventoryAggregatorListType> = v.pipe(
  v.array(v.lazy(() => InventoryAggregatorSchema)),
  v.minLength(1),
  v.maxLength(10),
)

export type InventoryAggregatorList = v.InferOutput<typeof InventoryAggregatorListSchema>

type InventoryAggregatorType = {
  Expression?:
    | (v.InferOutput<typeof InventoryAggregatorExpressionSchema> & { [key: string]: unknown })
    | undefined
  Aggregators?:
    | (v.InferOutput<typeof InventoryAggregatorListSchema> & { [key: string]: unknown })
    | undefined
  Groups?: (v.InferOutput<typeof InventoryGroupListSchema> & { [key: string]: unknown }) | undefined
}

export const InventoryAggregatorSchema: v.GenericSchema<InventoryAggregatorType> = v.pipe(
  v.partial(
    v.object({
      Expression: v.intersect([
        InventoryAggregatorExpressionSchema,
        v.pipe(v.any(), v.description('The inventory type and attribute name for aggregation.')),
      ]),
      Aggregators: v.intersect([
        v.lazy(() => InventoryAggregatorListSchema),
        v.pipe(
          v.any(),
          v.description('Nested aggregators to further refine aggregation for an inventory type.'),
        ),
      ]),
      Groups: v.intersect([
        InventoryGroupListSchema,
        v.pipe(
          v.any(),
          v.description(
            "A user-defined set of one or more filters on which to aggregate inventory data. Groups return a count of resources that match and don't match the specified criteria.",
          ),
        ),
      ]),
    }),
  ),
  v.description('Specifies the inventory type and attribute for the aggregation execution.'),
)

export type InventoryAggregator = v.InferOutput<typeof InventoryAggregatorSchema>

export const ResultAttributeSchema = v.pipe(
  v.object({
    TypeName: v.intersect([
      InventoryItemTypeNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'Name of the inventory item type. Valid value: <code>AWS:InstanceInformation</code>. Default Value: <code>AWS:InstanceInformation</code>.',
        ),
      ),
    ]),
  }),
  v.description('The inventory item result attribute.'),
)

export type ResultAttribute = v.InferOutput<typeof ResultAttributeSchema>

export const ResultAttributeListSchema = v.pipe(v.array(ResultAttributeSchema), v.length(1))

export type ResultAttributeList = v.InferOutput<typeof ResultAttributeListSchema>

export const GetInventoryRequestSchema = v.partial(
  v.object({
    Filters: v.intersect([
      InventoryFilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          'One or more filters. Use a filter to return a more specific list of results.',
        ),
      ),
    ]),
    Aggregators: v.intersect([
      InventoryAggregatorListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Returns counts of inventory types based on one or more expressions. For example, if you aggregate by using an expression that uses the <code>AWS:InstanceInformation.PlatformType</code> type, you can see a count of how many Windows and Linux managed nodes exist in your inventoried fleet.',
        ),
      ),
    ]),
    ResultAttributes: v.intersect([
      ResultAttributeListSchema,
      v.pipe(v.any(), v.description('The list of inventory item types to return.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. (You received this token from a previous call.)',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        ),
      ),
    ]),
  }),
)

export type GetInventoryRequest = v.InferOutput<typeof GetInventoryRequestSchema>

export const InvalidInventoryGroupExceptionSchema = v.any()

export type InvalidInventoryGroupException = v.InferOutput<
  typeof InvalidInventoryGroupExceptionSchema
>

export const InvalidAggregatorExceptionSchema = v.any()

export type InvalidAggregatorException = v.InferOutput<typeof InvalidAggregatorExceptionSchema>

export const InvalidResultAttributeExceptionSchema = v.any()

export type InvalidResultAttributeException = v.InferOutput<
  typeof InvalidResultAttributeExceptionSchema
>

export const InventoryItemAttributeNameSchema = v.string()

export type InventoryItemAttributeName = v.InferOutput<typeof InventoryItemAttributeNameSchema>

export const InventoryAttributeDataTypeSchema = v.picklist(['string', 'number'])

export type InventoryAttributeDataType = v.InferOutput<typeof InventoryAttributeDataTypeSchema>

export const InventoryItemAttributeSchema = v.pipe(
  v.object({
    Name: v.intersect([
      InventoryItemAttributeNameSchema,
      v.pipe(v.any(), v.description('Name of the inventory item attribute.')),
    ]),
    DataType: v.intersect([
      InventoryAttributeDataTypeSchema,
      v.pipe(v.any(), v.description('The data type of the inventory item attribute. ')),
    ]),
  }),
  v.description(
    'Attributes are the entries within the inventory item content. It contains name and value.',
  ),
)

export type InventoryItemAttribute = v.InferOutput<typeof InventoryItemAttributeSchema>

export const InventoryItemAttributeListSchema = v.pipe(
  v.array(InventoryItemAttributeSchema),
  v.minLength(1),
  v.maxLength(50),
)

export type InventoryItemAttributeList = v.InferOutput<typeof InventoryItemAttributeListSchema>

export const InventoryTypeDisplayNameSchema = v.string()

export type InventoryTypeDisplayName = v.InferOutput<typeof InventoryTypeDisplayNameSchema>

export const InventoryItemSchemaSchema = v.pipe(
  v.object({
    TypeName: v.intersect([
      InventoryItemTypeNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the inventory type. Default inventory item type names start with Amazon Web Services. Custom inventory type names will start with Custom. Default inventory item types include the following: <code>AWS:AWSComponent</code>, <code>AWS:Application</code>, <code>AWS:InstanceInformation</code>, <code>AWS:Network</code>, and <code>AWS:WindowsUpdate</code>.',
        ),
      ),
    ]),
    Version: v.optional(
      v.intersect([
        InventoryItemSchemaVersionSchema,
        v.pipe(v.any(), v.description('The schema version for the inventory item.')),
      ]),
    ),
    Attributes: v.intersect([
      InventoryItemAttributeListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The schema attributes for inventory. This contains data type and attribute name.',
        ),
      ),
    ]),
    DisplayName: v.optional(
      v.intersect([
        InventoryTypeDisplayNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The alias name of the inventory type. The alias name is used for display purposes.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'The inventory item schema definition. Users can use this to compose inventory query filters.',
  ),
)

export type InventoryItemSchema = v.InferOutput<typeof InventoryItemSchemaSchema>

export const InventoryItemSchemaResultListSchema = v.array(InventoryItemSchemaSchema)

export type InventoryItemSchemaResultList = v.InferOutput<
  typeof InventoryItemSchemaResultListSchema
>

export const GetInventorySchemaResultSchema = v.partial(
  v.object({
    Schemas: v.intersect([
      InventoryItemSchemaResultListSchema,
      v.pipe(v.any(), v.description('Inventory schemas returned by the request.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        ),
      ),
    ]),
  }),
)

export type GetInventorySchemaResult = v.InferOutput<typeof GetInventorySchemaResultSchema>

export const InventoryItemTypeNameFilterSchema = v.pipe(
  v.string(),
  v.minCodePoints(0),
  v.maxCodePoints(100),
)

export type InventoryItemTypeNameFilter = v.InferOutput<typeof InventoryItemTypeNameFilterSchema>

export const GetInventorySchemaMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(50),
  v.maxValue(200),
)

export type GetInventorySchemaMaxResults = v.InferOutput<typeof GetInventorySchemaMaxResultsSchema>

export const AggregatorSchemaOnlySchema = v.boolean()

export type AggregatorSchemaOnly = v.InferOutput<typeof AggregatorSchemaOnlySchema>

export const IsSubTypeSchemaSchema = v.boolean()

export type IsSubTypeSchema = v.InferOutput<typeof IsSubTypeSchemaSchema>

export const GetInventorySchemaRequestSchema = v.partial(
  v.object({
    TypeName: v.intersect([
      InventoryItemTypeNameFilterSchema,
      v.pipe(v.any(), v.description('The type of inventory item to return.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. (You received this token from a previous call.)',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      GetInventorySchemaMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        ),
      ),
    ]),
    Aggregator: v.intersect([
      AggregatorSchemaOnlySchema,
      v.pipe(
        v.any(),
        v.description(
          'Returns inventory schemas that support aggregation. For example, this call returns the <code>AWS:InstanceInformation</code> type, because it supports aggregation based on the <code>PlatformName</code>, <code>PlatformType</code>, and <code>PlatformVersion</code> attributes.',
        ),
      ),
    ]),
    SubType: v.intersect([
      IsSubTypeSchemaSchema,
      v.pipe(v.any(), v.description('Returns the sub-type schema for a specified inventory type.')),
    ]),
  }),
)

export type GetInventorySchemaRequest = v.InferOutput<typeof GetInventorySchemaRequestSchema>

export const GetMaintenanceWindowResultSchema = v.partial(
  v.object({
    WindowId: v.intersect([
      MaintenanceWindowIdSchema,
      v.pipe(v.any(), v.description('The ID of the created maintenance window.')),
    ]),
    Name: v.intersect([
      MaintenanceWindowNameSchema,
      v.pipe(v.any(), v.description('The name of the maintenance window.')),
    ]),
    Description: v.intersect([
      MaintenanceWindowDescriptionSchema,
      v.pipe(v.any(), v.description('The description of the maintenance window.')),
    ]),
    StartDate: v.intersect([
      MaintenanceWindowStringDateTimeSchema,
      v.pipe(
        v.any(),
        v.description(
          "The date and time, in ISO-8601 Extended format, for when the maintenance window is scheduled to become active. The maintenance window won't run before this specified time.",
        ),
      ),
    ]),
    EndDate: v.intersect([
      MaintenanceWindowStringDateTimeSchema,
      v.pipe(
        v.any(),
        v.description(
          "The date and time, in ISO-8601 Extended format, for when the maintenance window is scheduled to become inactive. The maintenance window won't run after this specified time.",
        ),
      ),
    ]),
    Schedule: v.intersect([
      MaintenanceWindowScheduleSchema,
      v.pipe(
        v.any(),
        v.description(
          'The schedule of the maintenance window in the form of a cron or rate expression.',
        ),
      ),
    ]),
    ScheduleTimezone: v.intersect([
      MaintenanceWindowTimezoneSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time zone that the scheduled maintenance window executions are based on, in Internet Assigned Numbers Authority (IANA) format. For example: "America/Los_Angeles", "UTC", or "Asia/Seoul". For more information, see the <a href="https://www.iana.org/time-zones">Time Zone Database</a> on the IANA website.',
        ),
      ),
    ]),
    ScheduleOffset: v.intersect([
      MaintenanceWindowOffsetSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of days to wait to run a maintenance window after the scheduled cron expression date and time.',
        ),
      ),
    ]),
    NextExecutionTime: v.intersect([
      MaintenanceWindowStringDateTimeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The next time the maintenance window will actually run, taking into account any specified times for the maintenance window to become active or inactive.',
        ),
      ),
    ]),
    Duration: v.intersect([
      MaintenanceWindowDurationHoursSchema,
      v.pipe(v.any(), v.description('The duration of the maintenance window in hours.')),
    ]),
    Cutoff: v.intersect([
      MaintenanceWindowCutoffSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of hours before the end of the maintenance window that Amazon Web Services Systems Manager stops scheduling new tasks for execution.',
        ),
      ),
    ]),
    AllowUnassociatedTargets: v.intersect([
      MaintenanceWindowAllowUnassociatedTargetsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Whether targets must be registered with the maintenance window before tasks can be defined for those targets.',
        ),
      ),
    ]),
    Enabled: v.intersect([
      MaintenanceWindowEnabledSchema,
      v.pipe(v.any(), v.description('Indicates whether the maintenance window is enabled.')),
    ]),
    CreatedDate: v.intersect([
      DateTimeSchema,
      v.pipe(v.any(), v.description('The date the maintenance window was created.')),
    ]),
    ModifiedDate: v.intersect([
      DateTimeSchema,
      v.pipe(v.any(), v.description('The date the maintenance window was last modified.')),
    ]),
  }),
)

export type GetMaintenanceWindowResult = v.InferOutput<typeof GetMaintenanceWindowResultSchema>

export const GetMaintenanceWindowRequestSchema = v.object({
  WindowId: v.intersect([
    MaintenanceWindowIdSchema,
    v.pipe(
      v.any(),
      v.description('The ID of the maintenance window for which you want to retrieve information.'),
    ),
  ]),
})

export type GetMaintenanceWindowRequest = v.InferOutput<typeof GetMaintenanceWindowRequestSchema>

export const MaintenanceWindowExecutionTaskIdListSchema = v.array(
  MaintenanceWindowExecutionTaskIdSchema,
)

export type MaintenanceWindowExecutionTaskIdList = v.InferOutput<
  typeof MaintenanceWindowExecutionTaskIdListSchema
>

export const GetMaintenanceWindowExecutionResultSchema = v.partial(
  v.object({
    WindowExecutionId: v.intersect([
      MaintenanceWindowExecutionIdSchema,
      v.pipe(v.any(), v.description('The ID of the maintenance window execution.')),
    ]),
    TaskIds: v.intersect([
      MaintenanceWindowExecutionTaskIdListSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the task executions from the maintenance window execution.'),
      ),
    ]),
    Status: v.intersect([
      MaintenanceWindowExecutionStatusSchema,
      v.pipe(v.any(), v.description('The status of the maintenance window execution.')),
    ]),
    StatusDetails: v.intersect([
      MaintenanceWindowExecutionStatusDetailsSchema,
      v.pipe(
        v.any(),
        v.description('The details explaining the status. Not available for all status values.'),
      ),
    ]),
    StartTime: v.intersect([
      DateTimeSchema,
      v.pipe(v.any(), v.description('The time the maintenance window started running.')),
    ]),
    EndTime: v.intersect([
      DateTimeSchema,
      v.pipe(v.any(), v.description('The time the maintenance window finished running.')),
    ]),
  }),
)

export type GetMaintenanceWindowExecutionResult = v.InferOutput<
  typeof GetMaintenanceWindowExecutionResultSchema
>

export const GetMaintenanceWindowExecutionRequestSchema = v.object({
  WindowExecutionId: v.intersect([
    MaintenanceWindowExecutionIdSchema,
    v.pipe(
      v.any(),
      v.description('The ID of the maintenance window execution that includes the task.'),
    ),
  ]),
})

export type GetMaintenanceWindowExecutionRequest = v.InferOutput<
  typeof GetMaintenanceWindowExecutionRequestSchema
>

export const MaintenanceWindowTaskParametersListSchema = v.array(
  MaintenanceWindowTaskParametersSchema,
)

export type MaintenanceWindowTaskParametersList = v.InferOutput<
  typeof MaintenanceWindowTaskParametersListSchema
>

export const GetMaintenanceWindowExecutionTaskResultSchema = v.partial(
  v.object({
    WindowExecutionId: v.intersect([
      MaintenanceWindowExecutionIdSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the maintenance window execution that includes the task.'),
      ),
    ]),
    TaskExecutionId: v.intersect([
      MaintenanceWindowExecutionTaskIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the specific task execution in the maintenance window task that was retrieved.',
        ),
      ),
    ]),
    TaskArn: v.intersect([
      MaintenanceWindowTaskArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the task that ran.')),
    ]),
    ServiceRole: v.intersect([
      ServiceRoleSchema,
      v.pipe(v.any(), v.description('The role that was assumed when running the task.')),
    ]),
    Type: v.intersect([
      MaintenanceWindowTaskTypeSchema,
      v.pipe(v.any(), v.description('The type of task that was run.')),
    ]),
    TaskParameters: v.intersect([
      MaintenanceWindowTaskParametersListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The parameters passed to the task when it was run.</p> <note> <p> <code>TaskParameters</code> has been deprecated. To specify parameters to pass to a task when it runs, instead use the <code>Parameters</code> option in the <code>TaskInvocationParameters</code> structure. For information about how Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> </note> <p>The map has the following format:</p> <ul> <li> <p> <code>Key</code>: string, between 1 and 255 characters</p> </li> <li> <p> <code>Value</code>: an array of strings, each between 1 and 255 characters</p> </li> </ul>',
        ),
      ),
    ]),
    Priority: v.intersect([
      MaintenanceWindowTaskPrioritySchema,
      v.pipe(v.any(), v.description('The priority of the task.')),
    ]),
    MaxConcurrency: v.intersect([
      MaxConcurrencySchema,
      v.pipe(
        v.any(),
        v.description(
          'The defined maximum number of task executions that could be run in parallel.',
        ),
      ),
    ]),
    MaxErrors: v.intersect([
      MaxErrorsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The defined maximum number of task execution errors allowed before scheduling of the task execution would have been stopped.',
        ),
      ),
    ]),
    Status: v.intersect([
      MaintenanceWindowExecutionStatusSchema,
      v.pipe(v.any(), v.description('The status of the task.')),
    ]),
    StatusDetails: v.intersect([
      MaintenanceWindowExecutionStatusDetailsSchema,
      v.pipe(
        v.any(),
        v.description('The details explaining the status. Not available for all status values.'),
      ),
    ]),
    StartTime: v.intersect([
      DateTimeSchema,
      v.pipe(v.any(), v.description('The time the task execution started.')),
    ]),
    EndTime: v.intersect([
      DateTimeSchema,
      v.pipe(v.any(), v.description('The time the task execution completed.')),
    ]),
    AlarmConfiguration: v.intersect([
      AlarmConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The details for the CloudWatch alarm you applied to your maintenance window task.',
        ),
      ),
    ]),
    TriggeredAlarms: v.intersect([
      AlarmStateInformationListSchema,
      v.pipe(
        v.any(),
        v.description('The CloudWatch alarms that were invoked by the maintenance window task.'),
      ),
    ]),
  }),
)

export type GetMaintenanceWindowExecutionTaskResult = v.InferOutput<
  typeof GetMaintenanceWindowExecutionTaskResultSchema
>

export const GetMaintenanceWindowExecutionTaskRequestSchema = v.object({
  WindowExecutionId: v.intersect([
    MaintenanceWindowExecutionIdSchema,
    v.pipe(
      v.any(),
      v.description('The ID of the maintenance window execution that includes the task.'),
    ),
  ]),
  TaskId: v.intersect([
    MaintenanceWindowExecutionTaskIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the specific task execution in the maintenance window task that should be retrieved.',
      ),
    ),
  ]),
})

export type GetMaintenanceWindowExecutionTaskRequest = v.InferOutput<
  typeof GetMaintenanceWindowExecutionTaskRequestSchema
>

export const GetMaintenanceWindowExecutionTaskInvocationResultSchema = v.partial(
  v.object({
    WindowExecutionId: v.intersect([
      MaintenanceWindowExecutionIdSchema,
      v.pipe(v.any(), v.description('The maintenance window execution ID.')),
    ]),
    TaskExecutionId: v.intersect([
      MaintenanceWindowExecutionTaskIdSchema,
      v.pipe(v.any(), v.description('The task execution ID.')),
    ]),
    InvocationId: v.intersect([
      MaintenanceWindowExecutionTaskInvocationIdSchema,
      v.pipe(v.any(), v.description('The invocation ID.')),
    ]),
    ExecutionId: v.intersect([
      MaintenanceWindowExecutionTaskExecutionIdSchema,
      v.pipe(v.any(), v.description('The execution ID.')),
    ]),
    TaskType: v.intersect([
      MaintenanceWindowTaskTypeSchema,
      v.pipe(v.any(), v.description('Retrieves the task type for a maintenance window.')),
    ]),
    Parameters: v.intersect([
      MaintenanceWindowExecutionTaskInvocationParametersSchema,
      v.pipe(v.any(), v.description('The parameters used at the time that the task ran.')),
    ]),
    Status: v.intersect([
      MaintenanceWindowExecutionStatusSchema,
      v.pipe(v.any(), v.description('The task status for an invocation.')),
    ]),
    StatusDetails: v.intersect([
      MaintenanceWindowExecutionStatusDetailsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The details explaining the status. Details are only available for certain status values.',
        ),
      ),
    ]),
    StartTime: v.intersect([
      DateTimeSchema,
      v.pipe(v.any(), v.description('The time that the task started running on the target.')),
    ]),
    EndTime: v.intersect([
      DateTimeSchema,
      v.pipe(v.any(), v.description('The time that the task finished running on the target.')),
    ]),
    OwnerInformation: v.intersect([
      OwnerInformationSchema,
      v.pipe(
        v.any(),
        v.description(
          'User-provided value to be included in any Amazon CloudWatch Events or Amazon EventBridge events raised while running tasks for these targets in this maintenance window.',
        ),
      ),
    ]),
    WindowTargetId: v.intersect([
      MaintenanceWindowTaskTargetIdSchema,
      v.pipe(v.any(), v.description('The maintenance window target ID.')),
    ]),
  }),
)

export type GetMaintenanceWindowExecutionTaskInvocationResult = v.InferOutput<
  typeof GetMaintenanceWindowExecutionTaskInvocationResultSchema
>

export const GetMaintenanceWindowExecutionTaskInvocationRequestSchema = v.object({
  WindowExecutionId: v.intersect([
    MaintenanceWindowExecutionIdSchema,
    v.pipe(
      v.any(),
      v.description('The ID of the maintenance window execution for which the task is a part.'),
    ),
  ]),
  TaskId: v.intersect([
    MaintenanceWindowExecutionTaskIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the specific task in the maintenance window task that should be retrieved. ',
      ),
    ),
  ]),
  InvocationId: v.intersect([
    MaintenanceWindowExecutionTaskInvocationIdSchema,
    v.pipe(v.any(), v.description('The invocation ID to retrieve.')),
  ]),
})

export type GetMaintenanceWindowExecutionTaskInvocationRequest = v.InferOutput<
  typeof GetMaintenanceWindowExecutionTaskInvocationRequestSchema
>

export const NotificationArnSchema = v.string()

export type NotificationArn = v.InferOutput<typeof NotificationArnSchema>

export const NotificationEventSchema = v.picklist([
  'All',
  'InProgress',
  'Success',
  'TimedOut',
  'Cancelled',
  'Failed',
])

export type NotificationEvent = v.InferOutput<typeof NotificationEventSchema>

export const NotificationEventListSchema = v.array(NotificationEventSchema)

export type NotificationEventList = v.InferOutput<typeof NotificationEventListSchema>

export const NotificationTypeSchema = v.picklist(['Command', 'Invocation'])

export type NotificationType = v.InferOutput<typeof NotificationTypeSchema>

export const NotificationConfigSchema = v.pipe(
  v.partial(
    v.object({
      NotificationArn: v.intersect([
        NotificationArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'An Amazon Resource Name (ARN) for an Amazon Simple Notification Service (Amazon SNS) topic. Run Command pushes notifications about command status changes to this topic.',
          ),
        ),
      ]),
      NotificationEvents: v.intersect([
        NotificationEventListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The different events for which you can receive notifications. To learn more about these events, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/monitoring-sns-notifications.html">Monitoring Systems Manager status changes using Amazon SNS notifications</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
          ),
        ),
      ]),
      NotificationType: v.intersect([
        NotificationTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of notification.</p> <ul> <li> <p> <code>Command</code>: Receive notification when the status of a command changes.</p> </li> <li> <p> <code>Invocation</code>: For commands sent to multiple managed nodes, receive notification on a per-node basis when the status of a command changes. </p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Configurations for sending notifications.'),
)

export type NotificationConfig = v.InferOutput<typeof NotificationConfigSchema>

export const TimeoutSecondsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(30),
  v.maxValue(2592000),
)

export type TimeoutSeconds = v.InferOutput<typeof TimeoutSecondsSchema>

export const MaintenanceWindowRunCommandParametersSchema = v.pipe(
  v.partial(
    v.object({
      Comment: v.intersect([
        CommentSchema,
        v.pipe(v.any(), v.description('Information about the commands to run.')),
      ]),
      CloudWatchOutputConfig: CloudWatchOutputConfigSchema,
      DocumentHash: v.intersect([
        DocumentHashSchema,
        v.pipe(
          v.any(),
          v.description(
            'The SHA-256 or SHA-1 hash created by the system when the document was created. SHA-1 hashes have been deprecated.',
          ),
        ),
      ]),
      DocumentHashType: v.intersect([
        DocumentHashTypeSchema,
        v.pipe(v.any(), v.description('SHA-256 or SHA-1. SHA-1 hashes have been deprecated.')),
      ]),
      DocumentVersion: v.intersect([
        DocumentVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Web Services Systems Manager document (SSM document) version to use in the request. You can specify <code>$DEFAULT</code>, <code>$LATEST</code>, or a specific version number. If you run commands by using the Amazon Web Services CLI, then you must escape the first two options by using a backslash. If you specify a version number, then you don\'t need to use the backslash. For example:</p> <p> <code>--document-version "\\$DEFAULT"</code> </p> <p> <code>--document-version "\\$LATEST"</code> </p> <p> <code>--document-version "3"</code> </p>',
          ),
        ),
      ]),
      NotificationConfig: v.intersect([
        NotificationConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Configurations for sending notifications about command status changes on a per-managed node basis.',
          ),
        ),
      ]),
      OutputS3BucketName: v.intersect([
        S3BucketNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the Amazon Simple Storage Service (Amazon S3) bucket.'),
        ),
      ]),
      OutputS3KeyPrefix: v.intersect([
        S3KeyPrefixSchema,
        v.pipe(v.any(), v.description('The S3 bucket subfolder.')),
      ]),
      Parameters: v.intersect([
        ParametersSchema,
        v.pipe(
          v.any(),
          v.description('The parameters for the <code>RUN_COMMAND</code> task execution.'),
        ),
      ]),
      ServiceRoleArn: v.intersect([
        ServiceRoleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) service role to use to publish Amazon Simple Notification Service (Amazon SNS) notifications for maintenance window Run Command tasks.',
          ),
        ),
      ]),
      TimeoutSeconds: v.intersect([
        TimeoutSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            "If this time is reached and the command hasn't already started running, it doesn't run.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>The parameters for a <code>RUN_COMMAND</code> task type.</p> <p>For information about specifying and updating task parameters, see <a>RegisterTaskWithMaintenanceWindow</a> and <a>UpdateMaintenanceWindowTask</a>.</p> <note> <p> <code>LoggingInfo</code> has been deprecated. To specify an Amazon Simple Storage Service (Amazon S3) bucket to contain logs, instead use the <code>OutputS3BucketName</code> and <code>OutputS3KeyPrefix</code> options in the <code>TaskInvocationParameters</code> structure. For information about how Amazon Web Services Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> <p> <code>TaskParameters</code> has been deprecated. To specify parameters to pass to a task when it runs, instead use the <code>Parameters</code> option in the <code>TaskInvocationParameters</code> structure. For information about how Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> <p>For <code>RUN_COMMAND</code> tasks, Systems Manager uses specified values for <code>TaskParameters</code> and <code>LoggingInfo</code> only if no values are specified for <code>TaskInvocationParameters</code>. </p> </note>',
  ),
)

export type MaintenanceWindowRunCommandParameters = v.InferOutput<
  typeof MaintenanceWindowRunCommandParametersSchema
>

export const MaintenanceWindowAutomationParametersSchema = v.pipe(
  v.partial(
    v.object({
      DocumentVersion: v.intersect([
        DocumentVersionSchema,
        v.pipe(
          v.any(),
          v.description('The version of an Automation runbook to use during task execution.'),
        ),
      ]),
      Parameters: v.intersect([
        AutomationParameterMapSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The parameters for the <code>AUTOMATION</code> task.</p> <p>For information about specifying and updating task parameters, see <a>RegisterTaskWithMaintenanceWindow</a> and <a>UpdateMaintenanceWindowTask</a>.</p> <note> <p> <code>LoggingInfo</code> has been deprecated. To specify an Amazon Simple Storage Service (Amazon S3) bucket to contain logs, instead use the <code>OutputS3BucketName</code> and <code>OutputS3KeyPrefix</code> options in the <code>TaskInvocationParameters</code> structure. For information about how Amazon Web Services Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> <p> <code>TaskParameters</code> has been deprecated. To specify parameters to pass to a task when it runs, instead use the <code>Parameters</code> option in the <code>TaskInvocationParameters</code> structure. For information about how Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> <p>For <code>AUTOMATION</code> task types, Amazon Web Services Systems Manager ignores any values specified for these parameters.</p> </note>',
          ),
        ),
      ]),
    }),
  ),
  v.description('The parameters for an <code>AUTOMATION</code> task type.'),
)

export type MaintenanceWindowAutomationParameters = v.InferOutput<
  typeof MaintenanceWindowAutomationParametersSchema
>

export const MaintenanceWindowStepFunctionsInputSchema = v.pipe(v.string(), v.maxCodePoints(4096))

export type MaintenanceWindowStepFunctionsInput = v.InferOutput<
  typeof MaintenanceWindowStepFunctionsInputSchema
>

export const MaintenanceWindowStepFunctionsNameSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(80),
)

export type MaintenanceWindowStepFunctionsName = v.InferOutput<
  typeof MaintenanceWindowStepFunctionsNameSchema
>

export const MaintenanceWindowStepFunctionsParametersSchema = v.pipe(
  v.partial(
    v.object({
      Input: v.intersect([
        MaintenanceWindowStepFunctionsInputSchema,
        v.pipe(v.any(), v.description('The inputs for the <code>STEP_FUNCTIONS</code> task.')),
      ]),
      Name: v.intersect([
        MaintenanceWindowStepFunctionsNameSchema,
        v.pipe(v.any(), v.description('The name of the <code>STEP_FUNCTIONS</code> task.')),
      ]),
    }),
  ),
  v.description(
    '<p>The parameters for a <code>STEP_FUNCTIONS</code> task.</p> <p>For information about specifying and updating task parameters, see <a>RegisterTaskWithMaintenanceWindow</a> and <a>UpdateMaintenanceWindowTask</a>.</p> <note> <p> <code>LoggingInfo</code> has been deprecated. To specify an Amazon Simple Storage Service (Amazon S3) bucket to contain logs, instead use the <code>OutputS3BucketName</code> and <code>OutputS3KeyPrefix</code> options in the <code>TaskInvocationParameters</code> structure. For information about how Amazon Web Services Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> <p> <code>TaskParameters</code> has been deprecated. To specify parameters to pass to a task when it runs, instead use the <code>Parameters</code> option in the <code>TaskInvocationParameters</code> structure. For information about how Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> <p>For Step Functions tasks, Systems Manager ignores any values specified for <code>TaskParameters</code> and <code>LoggingInfo</code>.</p> </note>',
  ),
)

export type MaintenanceWindowStepFunctionsParameters = v.InferOutput<
  typeof MaintenanceWindowStepFunctionsParametersSchema
>

export const MaintenanceWindowLambdaClientContextSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(8000),
)

export type MaintenanceWindowLambdaClientContext = v.InferOutput<
  typeof MaintenanceWindowLambdaClientContextSchema
>

export const MaintenanceWindowLambdaQualifierSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type MaintenanceWindowLambdaQualifier = v.InferOutput<
  typeof MaintenanceWindowLambdaQualifierSchema
>

export const MaintenanceWindowLambdaPayloadSchema = v.pipe(v.string(), v.maxCodePoints(4096))

export type MaintenanceWindowLambdaPayload = v.InferOutput<
  typeof MaintenanceWindowLambdaPayloadSchema
>

export const MaintenanceWindowLambdaParametersSchema = v.pipe(
  v.partial(
    v.object({
      ClientContext: v.intersect([
        MaintenanceWindowLambdaClientContextSchema,
        v.pipe(
          v.any(),
          v.description(
            'Pass client-specific information to the Lambda function that you are invoking. You can then process the client information in your Lambda function as you choose through the context variable.',
          ),
        ),
      ]),
      Qualifier: v.intersect([
        MaintenanceWindowLambdaQualifierSchema,
        v.pipe(
          v.any(),
          v.description(
            '(Optional) Specify an Lambda function version or alias name. If you specify a function version, the operation uses the qualified function Amazon Resource Name (ARN) to invoke a specific Lambda function. If you specify an alias name, the operation uses the alias ARN to invoke the Lambda function version to which the alias points.',
          ),
        ),
      ]),
      Payload: v.intersect([
        MaintenanceWindowLambdaPayloadSchema,
        v.pipe(v.any(), v.description('JSON to provide to your Lambda function as input.')),
      ]),
    }),
  ),
  v.description(
    '<p>The parameters for a <code>LAMBDA</code> task type.</p> <p>For information about specifying and updating task parameters, see <a>RegisterTaskWithMaintenanceWindow</a> and <a>UpdateMaintenanceWindowTask</a>.</p> <note> <p> <code>LoggingInfo</code> has been deprecated. To specify an Amazon Simple Storage Service (Amazon S3) bucket to contain logs, instead use the <code>OutputS3BucketName</code> and <code>OutputS3KeyPrefix</code> options in the <code>TaskInvocationParameters</code> structure. For information about how Amazon Web Services Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> <p> <code>TaskParameters</code> has been deprecated. To specify parameters to pass to a task when it runs, instead use the <code>Parameters</code> option in the <code>TaskInvocationParameters</code> structure. For information about how Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> <p>For Lambda tasks, Systems Manager ignores any values specified for TaskParameters and LoggingInfo.</p> </note>',
  ),
)

export type MaintenanceWindowLambdaParameters = v.InferOutput<
  typeof MaintenanceWindowLambdaParametersSchema
>

export const MaintenanceWindowTaskInvocationParametersSchema = v.pipe(
  v.partial(
    v.object({
      RunCommand: v.intersect([
        MaintenanceWindowRunCommandParametersSchema,
        v.pipe(v.any(), v.description('The parameters for a <code>RUN_COMMAND</code> task type.')),
      ]),
      Automation: v.intersect([
        MaintenanceWindowAutomationParametersSchema,
        v.pipe(v.any(), v.description('The parameters for an <code>AUTOMATION</code> task type.')),
      ]),
      StepFunctions: v.intersect([
        MaintenanceWindowStepFunctionsParametersSchema,
        v.pipe(
          v.any(),
          v.description('The parameters for a <code>STEP_FUNCTIONS</code> task type.'),
        ),
      ]),
      Lambda: v.intersect([
        MaintenanceWindowLambdaParametersSchema,
        v.pipe(v.any(), v.description('The parameters for a <code>LAMBDA</code> task type.')),
      ]),
    }),
  ),
  v.description('The parameters for task execution.'),
)

export type MaintenanceWindowTaskInvocationParameters = v.InferOutput<
  typeof MaintenanceWindowTaskInvocationParametersSchema
>

export const GetMaintenanceWindowTaskResultSchema = v.partial(
  v.object({
    WindowId: v.intersect([
      MaintenanceWindowIdSchema,
      v.pipe(v.any(), v.description('The retrieved maintenance window ID.')),
    ]),
    WindowTaskId: v.intersect([
      MaintenanceWindowTaskIdSchema,
      v.pipe(v.any(), v.description('The retrieved maintenance window task ID.')),
    ]),
    Targets: v.intersect([
      TargetsSchema,
      v.pipe(v.any(), v.description('The targets where the task should run.')),
    ]),
    TaskArn: v.intersect([
      MaintenanceWindowTaskArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The resource that the task used during execution. For <code>RUN_COMMAND</code> and <code>AUTOMATION</code> task types, the value of <code>TaskArn</code> is the SSM document name/ARN. For <code>LAMBDA</code> tasks, the value is the function name/ARN. For <code>STEP_FUNCTIONS</code> tasks, the value is the state machine ARN.',
        ),
      ),
    ]),
    ServiceRoleArn: v.intersect([
      ServiceRoleSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) service role to use to publish Amazon Simple Notification Service (Amazon SNS) notifications for maintenance window Run Command tasks.',
        ),
      ),
    ]),
    TaskType: v.intersect([
      MaintenanceWindowTaskTypeSchema,
      v.pipe(v.any(), v.description('The type of task to run.')),
    ]),
    TaskParameters: v.intersect([
      MaintenanceWindowTaskParametersSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The parameters to pass to the task when it runs.</p> <note> <p> <code>TaskParameters</code> has been deprecated. To specify parameters to pass to a task when it runs, instead use the <code>Parameters</code> option in the <code>TaskInvocationParameters</code> structure. For information about how Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> </note>',
        ),
      ),
    ]),
    TaskInvocationParameters: v.intersect([
      MaintenanceWindowTaskInvocationParametersSchema,
      v.pipe(v.any(), v.description('The parameters to pass to the task when it runs.')),
    ]),
    Priority: v.intersect([
      MaintenanceWindowTaskPrioritySchema,
      v.pipe(
        v.any(),
        v.description(
          'The priority of the task when it runs. The lower the number, the higher the priority. Tasks that have the same priority are scheduled in parallel.',
        ),
      ),
    ]),
    MaxConcurrency: v.intersect([
      MaxConcurrencySchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The maximum number of targets allowed to run this task in parallel.</p> <note> <p>For maintenance window tasks without a target specified, you can't supply a value for this option. Instead, the system inserts a placeholder value of <code>1</code>, which may be reported in the response to this command. This value doesn't affect the running of your task and can be ignored.</p> </note>",
        ),
      ),
    ]),
    MaxErrors: v.intersect([
      MaxErrorsSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The maximum number of errors allowed before the task stops being scheduled.</p> <note> <p>For maintenance window tasks without a target specified, you can't supply a value for this option. Instead, the system inserts a placeholder value of <code>1</code>, which may be reported in the response to this command. This value doesn't affect the running of your task and can be ignored.</p> </note>",
        ),
      ),
    ]),
    LoggingInfo: v.intersect([
      LoggingInfoSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The location in Amazon Simple Storage Service (Amazon S3) where the task results are logged.</p> <note> <p> <code>LoggingInfo</code> has been deprecated. To specify an Amazon Simple Storage Service (Amazon S3) bucket to contain logs, instead use the <code>OutputS3BucketName</code> and <code>OutputS3KeyPrefix</code> options in the <code>TaskInvocationParameters</code> structure. For information about how Amazon Web Services Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> </note>',
        ),
      ),
    ]),
    Name: v.intersect([
      MaintenanceWindowNameSchema,
      v.pipe(v.any(), v.description('The retrieved task name.')),
    ]),
    Description: v.intersect([
      MaintenanceWindowDescriptionSchema,
      v.pipe(v.any(), v.description('The retrieved task description.')),
    ]),
    CutoffBehavior: v.intersect([
      MaintenanceWindowTaskCutoffBehaviorSchema,
      v.pipe(
        v.any(),
        v.description(
          'The action to take on tasks when the maintenance window cutoff time is reached. <code>CONTINUE_TASK</code> means that tasks continue to run. For Automation, Lambda, Step Functions tasks, <code>CANCEL_TASK</code> means that currently running task invocations continue, but no new task invocations are started. For Run Command tasks, <code>CANCEL_TASK</code> means the system attempts to stop the task by sending a <code>CancelCommand</code> operation.',
        ),
      ),
    ]),
    AlarmConfiguration: v.intersect([
      AlarmConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The details for the CloudWatch alarm you applied to your maintenance window task.',
        ),
      ),
    ]),
  }),
)

export type GetMaintenanceWindowTaskResult = v.InferOutput<
  typeof GetMaintenanceWindowTaskResultSchema
>

export const GetMaintenanceWindowTaskRequestSchema = v.object({
  WindowId: v.intersect([
    MaintenanceWindowIdSchema,
    v.pipe(v.any(), v.description('The maintenance window ID that includes the task to retrieve.')),
  ]),
  WindowTaskId: v.intersect([
    MaintenanceWindowTaskIdSchema,
    v.pipe(v.any(), v.description('The maintenance window task ID to retrieve.')),
  ]),
})

export type GetMaintenanceWindowTaskRequest = v.InferOutput<
  typeof GetMaintenanceWindowTaskRequestSchema
>

export const OpsItemSchema = v.pipe(
  v.partial(
    v.object({
      CreatedBy: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the Amazon Web Services account that created the OpsItem.'),
        ),
      ]),
      OpsItemType: v.intersect([
        OpsItemTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of OpsItem. Systems Manager supports the following types of OpsItems:</p> <ul> <li> <p> <code>/aws/issue</code> </p> <p>This type of OpsItem is used for default OpsItems created by OpsCenter. </p> </li> <li> <p> <code>/aws/changerequest</code> </p> <p>This type of OpsItem is used by Change Manager for reviewing and approving or rejecting change requests. </p> </li> <li> <p> <code>/aws/insights</code> </p> <p>This type of OpsItem is used by OpsCenter for aggregating and reporting on duplicate OpsItems. </p> </li> </ul>',
          ),
        ),
      ]),
      CreatedTime: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The date and time the OpsItem was created.')),
      ]),
      Description: v.intersect([
        OpsItemDescriptionSchema,
        v.pipe(v.any(), v.description('The OpsItem description.')),
      ]),
      LastModifiedBy: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the Amazon Web Services account that last updated the OpsItem.',
          ),
        ),
      ]),
      LastModifiedTime: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The date and time the OpsItem was last updated.')),
      ]),
      Notifications: v.intersect([
        OpsItemNotificationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of an Amazon Simple Notification Service (Amazon SNS) topic where notifications are sent when this OpsItem is edited or changed.',
          ),
        ),
      ]),
      Priority: v.intersect([
        OpsItemPrioritySchema,
        v.pipe(
          v.any(),
          v.description(
            'The importance of this OpsItem in relation to other OpsItems in the system.',
          ),
        ),
      ]),
      RelatedOpsItems: v.intersect([
        RelatedOpsItemsSchema,
        v.pipe(
          v.any(),
          v.description(
            'One or more OpsItems that share something in common with the current OpsItem. For example, related OpsItems can include OpsItems with similar error messages, impacted resources, or statuses for the impacted resource.',
          ),
        ),
      ]),
      Status: v.intersect([
        OpsItemStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The OpsItem status. Status can be <code>Open</code>, <code>In Progress</code>, or <code>Resolved</code>. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/OpsCenter-working-with-OpsItems-editing-details.html">Editing OpsItem details</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
          ),
        ),
      ]),
      OpsItemId: v.intersect([
        OpsItemIdSchema,
        v.pipe(v.any(), v.description('The ID of the OpsItem.')),
      ]),
      Version: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version of this OpsItem. Each time the OpsItem is edited the version number increments by one.',
          ),
        ),
      ]),
      Title: v.intersect([
        OpsItemTitleSchema,
        v.pipe(
          v.any(),
          v.description(
            'A short heading that describes the nature of the OpsItem and the impacted resource.',
          ),
        ),
      ]),
      Source: v.intersect([
        OpsItemSourceSchema,
        v.pipe(
          v.any(),
          v.description(
            'The origin of the OpsItem, such as Amazon EC2 or Systems Manager. The impacted resource is a subset of source.',
          ),
        ),
      ]),
      OperationalData: v.intersect([
        OpsItemOperationalDataSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Operational data is custom data that provides useful reference details about the OpsItem. For example, you can specify log files, error strings, license keys, troubleshooting tips, or other relevant data. You enter operational data as key-value pairs. The key has a maximum length of 128 characters. The value has a maximum size of 20 KB.</p> <important> <p>Operational data keys <i>can\'t</i> begin with the following: <code>amazon</code>, <code>aws</code>, <code>amzn</code>, <code>ssm</code>, <code>/amazon</code>, <code>/aws</code>, <code>/amzn</code>, <code>/ssm</code>.</p> </important> <p>You can choose to make the data searchable by other users in the account or you can restrict search access. Searchable data means that all users with access to the OpsItem Overview page (as provided by the <a>DescribeOpsItems</a> API operation) can view and search on the specified data. Operational data that isn\'t searchable is only viewable by users who have access to the OpsItem (as provided by the <a>GetOpsItem</a> API operation).</p> <p>Use the <code>/aws/resources</code> key in OperationalData to specify a related resource in the request. Use the <code>/aws/automations</code> key in OperationalData to associate an Automation runbook with the OpsItem. To view Amazon Web Services CLI example commands that use these keys, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/OpsCenter-manually-create-OpsItems.html">Creating OpsItems manually</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
          ),
        ),
      ]),
      Category: v.intersect([
        OpsItemCategorySchema,
        v.pipe(
          v.any(),
          v.description(
            'An OpsItem category. Category options include: Availability, Cost, Performance, Recovery, Security.',
          ),
        ),
      ]),
      Severity: v.intersect([
        OpsItemSeveritySchema,
        v.pipe(
          v.any(),
          v.description('The severity of the OpsItem. Severity options range from 1 to 4.'),
        ),
      ]),
      ActualStartTime: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time a runbook workflow started. Currently reported only for the OpsItem type <code>/aws/changerequest</code>.',
          ),
        ),
      ]),
      ActualEndTime: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time a runbook workflow ended. Currently reported only for the OpsItem type <code>/aws/changerequest</code>.',
          ),
        ),
      ]),
      PlannedStartTime: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time specified in a change request for a runbook workflow to start. Currently supported only for the OpsItem type <code>/aws/changerequest</code>.',
          ),
        ),
      ]),
      PlannedEndTime: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time specified in a change request for a runbook workflow to end. Currently supported only for the OpsItem type <code>/aws/changerequest</code>.',
          ),
        ),
      ]),
      OpsItemArn: v.intersect([
        OpsItemArnSchema,
        v.pipe(v.any(), v.description('The OpsItem Amazon Resource Name (ARN).')),
      ]),
    }),
  ),
  v.description(
    '<p>Operations engineers and IT professionals use Amazon Web Services Systems Manager OpsCenter to view, investigate, and remediate operational work items (OpsItems) impacting the performance and health of their Amazon Web Services resources. OpsCenter is integrated with Amazon EventBridge and Amazon CloudWatch. This means you can configure these services to automatically create an OpsItem in OpsCenter when a CloudWatch alarm enters the ALARM state or when EventBridge processes an event from any Amazon Web Services service that publishes events. Configuring Amazon CloudWatch alarms and EventBridge events to automatically create OpsItems allows you to quickly diagnose and remediate issues with Amazon Web Services resources from a single console.</p> <p>To help you diagnose issues, each OpsItem includes contextually relevant information such as the name and ID of the Amazon Web Services resource that generated the OpsItem, alarm or event details, alarm history, and an alarm timeline graph. For the Amazon Web Services resource, OpsCenter aggregates information from Config, CloudTrail logs, and EventBridge, so you don\'t have to navigate across multiple console pages during your investigation. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/OpsCenter.html">OpsCenter</a> in the <i>Amazon Web Services Systems Manager User Guide</i>. </p>',
  ),
)

export type OpsItem = v.InferOutput<typeof OpsItemSchema>

export const GetOpsItemResponseSchema = v.partial(
  v.object({
    OpsItem: v.intersect([OpsItemSchema, v.pipe(v.any(), v.description('The OpsItem.'))]),
  }),
)

export type GetOpsItemResponse = v.InferOutput<typeof GetOpsItemResponseSchema>

export const GetOpsItemRequestSchema = v.object({
  OpsItemId: v.intersect([
    OpsItemIdSchema,
    v.pipe(v.any(), v.description('The ID of the OpsItem that you want to get.')),
  ]),
  OpsItemArn: v.optional(
    v.intersect([
      OpsItemArnSchema,
      v.pipe(v.any(), v.description('The OpsItem Amazon Resource Name (ARN).')),
    ]),
  ),
})

export type GetOpsItemRequest = v.InferOutput<typeof GetOpsItemRequestSchema>

export const GetOpsMetadataResultSchema = v.partial(
  v.object({
    ResourceId: v.intersect([
      OpsMetadataResourceIdSchema,
      v.pipe(v.any(), v.description('The resource ID of the Application Manager application.')),
    ]),
    Metadata: v.intersect([
      MetadataMapSchema,
      v.pipe(v.any(), v.description('OpsMetadata for an Application Manager application.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. Use this token to get the next set of results.',
        ),
      ),
    ]),
  }),
)

export type GetOpsMetadataResult = v.InferOutput<typeof GetOpsMetadataResultSchema>

export const GetOpsMetadataMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(10),
)

export type GetOpsMetadataMaxResults = v.InferOutput<typeof GetOpsMetadataMaxResultsSchema>

export const GetOpsMetadataRequestSchema = v.object({
  OpsMetadataArn: v.intersect([
    OpsMetadataArnSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of an OpsMetadata Object to view.'),
    ),
  ]),
  MaxResults: v.optional(
    v.intersect([
      GetOpsMetadataMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('A token to start the list. Use this token to get the next set of results.'),
      ),
    ]),
  ),
})

export type GetOpsMetadataRequest = v.InferOutput<typeof GetOpsMetadataRequestSchema>

export const OpsEntityIdSchema = v.string()

export type OpsEntityId = v.InferOutput<typeof OpsEntityIdSchema>

export const OpsEntityItemCaptureTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(20)[0-9][0-9]-(0[1-9]|1[012])-([12][0-9]|3[01]|0[1-9])(T)(2[0-3]|[0-1][0-9])(:[0-5][0-9])(:[0-5][0-9])(Z)$/,
  ),
)

export type OpsEntityItemCaptureTime = v.InferOutput<typeof OpsEntityItemCaptureTimeSchema>

export const OpsEntityItemEntrySchema = v.record(v.string(), AttributeValueSchema)

export type OpsEntityItemEntry = v.InferOutput<typeof OpsEntityItemEntrySchema>

export const OpsEntityItemEntryListSchema = v.pipe(
  v.array(OpsEntityItemEntrySchema),
  v.minLength(0),
  v.maxLength(10000),
)

export type OpsEntityItemEntryList = v.InferOutput<typeof OpsEntityItemEntryListSchema>

export const OpsEntityItemSchema = v.pipe(
  v.partial(
    v.object({
      CaptureTime: v.intersect([
        OpsEntityItemCaptureTimeSchema,
        v.pipe(v.any(), v.description('The time the OpsData was captured.')),
      ]),
      Content: v.intersect([
        OpsEntityItemEntryListSchema,
        v.pipe(v.any(), v.description('The details of an OpsData summary.')),
      ]),
    }),
  ),
  v.description('The OpsData summary.'),
)

export type OpsEntityItem = v.InferOutput<typeof OpsEntityItemSchema>

export const OpsEntityItemMapSchema = v.record(v.string(), OpsEntityItemSchema)

export type OpsEntityItemMap = v.InferOutput<typeof OpsEntityItemMapSchema>

export const OpsEntitySchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([OpsEntityIdSchema, v.pipe(v.any(), v.description('The query ID.'))]),
      Data: v.intersect([
        OpsEntityItemMapSchema,
        v.pipe(v.any(), v.description('The data returned by the query.')),
      ]),
    }),
  ),
  v.description('The result of the query.'),
)

export type OpsEntity = v.InferOutput<typeof OpsEntitySchema>

export const OpsEntityListSchema = v.array(OpsEntitySchema)

export type OpsEntityList = v.InferOutput<typeof OpsEntityListSchema>

export const GetOpsSummaryResultSchema = v.partial(
  v.object({
    Entities: v.intersect([
      OpsEntityListSchema,
      v.pipe(v.any(), v.description('The list of aggregated details and filtered OpsData.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. Use this token to get the next set of results.',
        ),
      ),
    ]),
  }),
)

export type GetOpsSummaryResult = v.InferOutput<typeof GetOpsSummaryResultSchema>

export const OpsFilterKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200))

export type OpsFilterKey = v.InferOutput<typeof OpsFilterKeySchema>

export const OpsFilterValueSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256))

export type OpsFilterValue = v.InferOutput<typeof OpsFilterValueSchema>

export const OpsFilterValueListSchema = v.pipe(
  v.array(OpsFilterValueSchema),
  v.minLength(1),
  v.maxLength(40),
)

export type OpsFilterValueList = v.InferOutput<typeof OpsFilterValueListSchema>

export const OpsFilterOperatorTypeSchema = v.picklist([
  'Equal',
  'NotEqual',
  'BeginWith',
  'LessThan',
  'GreaterThan',
  'Exists',
])

export type OpsFilterOperatorType = v.InferOutput<typeof OpsFilterOperatorTypeSchema>

export const OpsFilterSchema = v.pipe(
  v.object({
    Key: v.intersect([
      OpsFilterKeySchema,
      v.pipe(v.any(), v.description('The name of the filter.')),
    ]),
    Values: v.intersect([
      OpsFilterValueListSchema,
      v.pipe(v.any(), v.description('The filter value.')),
    ]),
    Type: v.optional(
      v.intersect([
        OpsFilterOperatorTypeSchema,
        v.pipe(v.any(), v.description('The type of filter.')),
      ]),
    ),
  }),
  v.description('A filter for viewing OpsData summaries.'),
)

export type OpsFilter = v.InferOutput<typeof OpsFilterSchema>

export const OpsFilterListSchema = v.pipe(v.array(OpsFilterSchema), v.minLength(1), v.maxLength(5))

export type OpsFilterList = v.InferOutput<typeof OpsFilterListSchema>

export const OpsAggregatorTypeSchema = v.pipe(
  v.string(),
  v.regex(/^(range|count|sum)/),
  v.minCodePoints(1),
  v.maxCodePoints(20),
)

export type OpsAggregatorType = v.InferOutput<typeof OpsAggregatorTypeSchema>

export const OpsDataTypeNameSchema = v.pipe(
  v.string(),
  v.regex(/^(AWS|Custom):.*$/),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type OpsDataTypeName = v.InferOutput<typeof OpsDataTypeNameSchema>

export const OpsDataAttributeNameSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type OpsDataAttributeName = v.InferOutput<typeof OpsDataAttributeNameSchema>

export const OpsAggregatorValueSchema = v.pipe(
  v.string(),
  v.minCodePoints(0),
  v.maxCodePoints(2048),
)

export type OpsAggregatorValue = v.InferOutput<typeof OpsAggregatorValueSchema>

export const OpsAggregatorValueMapSchema = v.record(v.string(), OpsAggregatorValueSchema)

export type OpsAggregatorValueMap = v.InferOutput<typeof OpsAggregatorValueMapSchema>

type OpsAggregatorListType = v.InferOutput<typeof OpsAggregatorSchema>[]

export const OpsAggregatorListSchema: v.GenericSchema<OpsAggregatorListType> = v.pipe(
  v.array(v.lazy(() => OpsAggregatorSchema)),
  v.minLength(1),
  v.maxLength(12),
)

export type OpsAggregatorList = v.InferOutput<typeof OpsAggregatorListSchema>

type OpsAggregatorType2 = {
  AggregatorType?:
    | (v.InferOutput<typeof OpsAggregatorTypeSchema> & { [key: string]: unknown })
    | undefined
  TypeName?: (v.InferOutput<typeof OpsDataTypeNameSchema> & { [key: string]: unknown }) | undefined
  AttributeName?:
    | (v.InferOutput<typeof OpsDataAttributeNameSchema> & { [key: string]: unknown })
    | undefined
  Values?:
    | (v.InferOutput<typeof OpsAggregatorValueMapSchema> & { [key: string]: unknown })
    | undefined
  Filters?: (v.InferOutput<typeof OpsFilterListSchema> & { [key: string]: unknown }) | undefined
  Aggregators?:
    | (v.InferOutput<typeof OpsAggregatorListSchema> & { [key: string]: unknown })
    | undefined
}

export const OpsAggregatorSchema: v.GenericSchema<OpsAggregatorType2> = v.pipe(
  v.partial(
    v.object({
      AggregatorType: v.intersect([
        OpsAggregatorTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Either a <code>Range</code> or <code>Count</code> aggregator for limiting an OpsData summary.',
          ),
        ),
      ]),
      TypeName: v.intersect([
        OpsDataTypeNameSchema,
        v.pipe(v.any(), v.description('The data type name to use for viewing counts of OpsData.')),
      ]),
      AttributeName: v.intersect([
        OpsDataAttributeNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of an OpsData attribute on which to limit the count of OpsData.'),
        ),
      ]),
      Values: v.intersect([
        OpsAggregatorValueMapSchema,
        v.pipe(v.any(), v.description('The aggregator value.')),
      ]),
      Filters: v.intersect([
        OpsFilterListSchema,
        v.pipe(v.any(), v.description('The aggregator filters.')),
      ]),
      Aggregators: v.intersect([
        v.lazy(() => OpsAggregatorListSchema),
        v.pipe(v.any(), v.description('A nested aggregator for viewing counts of OpsData.')),
      ]),
    }),
  ),
  v.description(
    'One or more aggregators for viewing counts of OpsData using different dimensions such as <code>Source</code>, <code>CreatedTime</code>, or <code>Source and CreatedTime</code>, to name a few.',
  ),
)

export type OpsAggregator = v.InferOutput<typeof OpsAggregatorSchema>

export const OpsResultAttributeSchema = v.pipe(
  v.object({
    TypeName: v.intersect([
      OpsDataTypeNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'Name of the data type. Valid value: <code>AWS:OpsItem</code>, <code>AWS:EC2InstanceInformation</code>, <code>AWS:OpsItemTrendline</code>, or <code>AWS:ComplianceSummary</code>.',
        ),
      ),
    ]),
  }),
  v.description('The OpsItem data type to return.'),
)

export type OpsResultAttribute = v.InferOutput<typeof OpsResultAttributeSchema>

export const OpsResultAttributeListSchema = v.pipe(
  v.array(OpsResultAttributeSchema),
  v.minLength(1),
)

export type OpsResultAttributeList = v.InferOutput<typeof OpsResultAttributeListSchema>

export const GetOpsSummaryRequestSchema = v.partial(
  v.object({
    SyncName: v.intersect([
      ResourceDataSyncNameSchema,
      v.pipe(v.any(), v.description('Specify the name of a resource data sync to get.')),
    ]),
    Filters: v.intersect([
      OpsFilterListSchema,
      v.pipe(v.any(), v.description('Optional filters used to scope down the returned OpsData. ')),
    ]),
    Aggregators: v.intersect([
      OpsAggregatorListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Optional aggregators that return counts of OpsData based on one or more expressions.',
        ),
      ),
    ]),
    ResultAttributes: v.intersect([
      OpsResultAttributeListSchema,
      v.pipe(v.any(), v.description('The OpsData data type to return.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('A token to start the list. Use this token to get the next set of results. '),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        ),
      ),
    ]),
  }),
)

export type GetOpsSummaryRequest = v.InferOutput<typeof GetOpsSummaryRequestSchema>

export const PSParameterValueSchema = v.string()

export type PSParameterValue = v.InferOutput<typeof PSParameterValueSchema>

export const PSParameterSelectorSchema = v.pipe(
  v.string(),
  v.minCodePoints(0),
  v.maxCodePoints(128),
)

export type PSParameterSelector = v.InferOutput<typeof PSParameterSelectorSchema>

export const ParameterSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        PSParameterNameSchema,
        v.pipe(v.any(), v.description('The name of the parameter.')),
      ]),
      Type: v.intersect([
        ParameterTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of parameter. Valid values include the following: <code>String</code>, <code>StringList</code>, and <code>SecureString</code>.</p> <note> <p>If type is <code>StringList</code>, the system returns a comma-separated string with no spaces between commas in the <code>Value</code> field.</p> </note>',
          ),
        ),
      ]),
      Value: v.intersect([
        PSParameterValueSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The parameter value.</p> <note> <p>If type is <code>StringList</code>, the system returns a comma-separated string with no spaces between commas in the <code>Value</code> field.</p> </note>',
          ),
        ),
      ]),
      Version: v.intersect([
        PSParameterVersionSchema,
        v.pipe(v.any(), v.description('The parameter version.')),
      ]),
      Selector: v.intersect([
        PSParameterSelectorSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Either the version number or the label used to retrieve the parameter value. Specify selectors by using one of the following formats:</p> <p>parameter_name:version</p> <p>parameter_name:label</p>',
          ),
        ),
      ]),
      SourceResult: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Applies to parameters that reference information in other Amazon Web Services services. <code>SourceResult</code> is the raw result or response from the source.',
          ),
        ),
      ]),
      LastModifiedDate: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Date the parameter was last changed or updated and the parameter version was created.',
          ),
        ),
      ]),
      ARN: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the parameter.')),
      ]),
      DataType: v.intersect([
        ParameterDataTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The data type of the parameter, such as <code>text</code> or <code>aws:ec2:image</code>. The default is <code>text</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('An Amazon Web Services Systems Manager parameter in Parameter Store.'),
)

export type Parameter = v.InferOutput<typeof ParameterSchema>

export const GetParameterResultSchema = v.partial(
  v.object({
    Parameter: v.intersect([
      ParameterSchema,
      v.pipe(v.any(), v.description('Information about a parameter.')),
    ]),
  }),
)

export type GetParameterResult = v.InferOutput<typeof GetParameterResultSchema>

export const GetParameterRequestSchema = v.object({
  Name: v.intersect([
    PSParameterNameSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the parameter you want to query.</p> <p>To query by parameter label, use <code>"Name": "name:label"</code>. To query by parameter version, use <code>"Name": "name:version"</code>.</p>',
      ),
    ),
  ]),
  WithDecryption: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Return decrypted values for secure string parameters. This flag is ignored for <code>String</code> and <code>StringList</code> parameter types.',
        ),
      ),
    ]),
  ),
})

export type GetParameterRequest = v.InferOutput<typeof GetParameterRequestSchema>

export const InvalidKeyIdSchema = v.any()

export type InvalidKeyId = v.InferOutput<typeof InvalidKeyIdSchema>

export const ParameterVersionNotFoundSchema = v.any()

export type ParameterVersionNotFound = v.InferOutput<typeof ParameterVersionNotFoundSchema>

export const ParameterLabelSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))

export type ParameterLabel = v.InferOutput<typeof ParameterLabelSchema>

export const ParameterLabelListSchema = v.pipe(
  v.array(ParameterLabelSchema),
  v.minLength(1),
  v.maxLength(10),
)

export type ParameterLabelList = v.InferOutput<typeof ParameterLabelListSchema>

export const ParameterHistorySchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        PSParameterNameSchema,
        v.pipe(v.any(), v.description('The name of the parameter.')),
      ]),
      Type: v.intersect([
        ParameterTypeSchema,
        v.pipe(v.any(), v.description('The type of parameter used.')),
      ]),
      KeyId: v.intersect([
        ParameterKeyIdSchema,
        v.pipe(v.any(), v.description('The ID of the query key used for this parameter.')),
      ]),
      LastModifiedDate: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('Date the parameter was last changed or updated.')),
      ]),
      LastModifiedUser: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Amazon Resource Name (ARN) of the Amazon Web Services user who last changed the parameter.',
          ),
        ),
      ]),
      Description: v.intersect([
        ParameterDescriptionSchema,
        v.pipe(v.any(), v.description('Information about the parameter.')),
      ]),
      Value: v.intersect([
        PSParameterValueSchema,
        v.pipe(v.any(), v.description('The parameter value.')),
      ]),
      AllowedPattern: v.intersect([
        AllowedPatternSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Parameter names can include the following letters and symbols.</p> <p>a-zA-Z0-9_.-</p>',
          ),
        ),
      ]),
      Version: v.intersect([
        PSParameterVersionSchema,
        v.pipe(v.any(), v.description('The parameter version.')),
      ]),
      Labels: v.intersect([
        ParameterLabelListSchema,
        v.pipe(v.any(), v.description('Labels assigned to the parameter version.')),
      ]),
      Tier: v.intersect([
        ParameterTierSchema,
        v.pipe(v.any(), v.description('The parameter tier.')),
      ]),
      Policies: v.intersect([
        ParameterPolicyListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Information about the policies assigned to a parameter.</p> <p> <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-policies.html">Assigning parameter policies</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
          ),
        ),
      ]),
      DataType: v.intersect([
        ParameterDataTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The data type of the parameter, such as <code>text</code> or <code>aws:ec2:image</code>. The default is <code>text</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about parameter usage.'),
)

export type ParameterHistory = v.InferOutput<typeof ParameterHistorySchema>

export const ParameterHistoryListSchema = v.array(ParameterHistorySchema)

export type ParameterHistoryList = v.InferOutput<typeof ParameterHistoryListSchema>

export const GetParameterHistoryResultSchema = v.partial(
  v.object({
    Parameters: v.intersect([
      ParameterHistoryListSchema,
      v.pipe(v.any(), v.description('A list of parameters returned by the request.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        ),
      ),
    ]),
  }),
)

export type GetParameterHistoryResult = v.InferOutput<typeof GetParameterHistoryResultSchema>

export const GetParameterHistoryRequestSchema = v.object({
  Name: v.intersect([
    PSParameterNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the parameter for which you want to review history.'),
    ),
  ]),
  WithDecryption: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Return decrypted values for secure string parameters. This flag is ignored for <code>String</code> and <code>StringList</code> parameter types.',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. (You received this token from a previous call.)',
        ),
      ),
    ]),
  ),
})

export type GetParameterHistoryRequest = v.InferOutput<typeof GetParameterHistoryRequestSchema>

export const ParameterListSchema = v.array(ParameterSchema)

export type ParameterList = v.InferOutput<typeof ParameterListSchema>

export const GetParametersResultSchema = v.partial(
  v.object({
    Parameters: v.intersect([
      ParameterListSchema,
      v.pipe(v.any(), v.description('A list of details for a parameter.')),
    ]),
    InvalidParameters: v.intersect([
      ParameterNameListSchema,
      v.pipe(
        v.any(),
        v.description(
          "A list of parameters that aren't formatted correctly or don't run during an execution.",
        ),
      ),
    ]),
  }),
)

export type GetParametersResult = v.InferOutput<typeof GetParametersResultSchema>

export const GetParametersRequestSchema = v.object({
  Names: v.intersect([
    ParameterNameListSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Names of the parameters for which you want to query information.</p> <p>To query by parameter label, use <code>"Name": "name:label"</code>. To query by parameter version, use <code>"Name": "name:version"</code>.</p>',
      ),
    ),
  ]),
  WithDecryption: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Return decrypted secure string value. Return decrypted values for secure string parameters. This flag is ignored for <code>String</code> and <code>StringList</code> parameter types.',
        ),
      ),
    ]),
  ),
})

export type GetParametersRequest = v.InferOutput<typeof GetParametersRequestSchema>

export const GetParametersByPathResultSchema = v.partial(
  v.object({
    Parameters: v.intersect([
      ParameterListSchema,
      v.pipe(v.any(), v.description('A list of parameters found in the specified hierarchy.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. Use this token to get the next set of results.',
        ),
      ),
    ]),
  }),
)

export type GetParametersByPathResult = v.InferOutput<typeof GetParametersByPathResultSchema>

export const GetParametersByPathMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(10),
)

export type GetParametersByPathMaxResults = v.InferOutput<
  typeof GetParametersByPathMaxResultsSchema
>

export const GetParametersByPathRequestSchema = v.object({
  Path: v.intersect([
    PSParameterNameSchema,
    v.pipe(
      v.any(),
      v.description(
        "The hierarchy for the parameter. Hierarchies start with a forward slash (/). The hierarchy is the parameter name except the last part of the parameter. For the API call to succeed, the last part of the parameter name can't be in the path. A parameter name hierarchy can have a maximum of 15 levels. Here is an example of a hierarchy: <code>/Finance/Prod/IAD/WinServ2016/license33 </code> ",
      ),
    ),
  ]),
  Recursive: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Retrieve all parameters within a hierarchy.</p> <important> <p>If a user has access to a path, then the user can access all levels of that path. For example, if a user has permission to access path <code>/a</code>, then the user can also access <code>/a/b</code>. Even if a user has explicitly been denied access in IAM for parameter <code>/a/b</code>, they can still call the GetParametersByPath API operation recursively for <code>/a</code> and view <code>/a/b</code>.</p> </important>',
        ),
      ),
    ]),
  ),
  ParameterFilters: v.optional(
    v.intersect([
      ParameterStringFilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Filters to limit the request results.</p> <note> <p>The following <code>Key</code> values are supported for <code>GetParametersByPath</code>: <code>Type</code>, <code>KeyId</code>, and <code>Label</code>.</p> <p>The following <code>Key</code> values aren't supported for <code>GetParametersByPath</code>: <code>tag</code>, <code>DataType</code>, <code>Name</code>, <code>Path</code>, and <code>Tier</code>.</p> </note>",
        ),
      ),
    ]),
  ),
  WithDecryption: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description('Retrieve all parameters in a hierarchy with their value decrypted.'),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      GetParametersByPathMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('A token to start the list. Use this token to get the next set of results. '),
      ),
    ]),
  ),
})

export type GetParametersByPathRequest = v.InferOutput<typeof GetParametersByPathRequestSchema>

export const PatchGroupListSchema = v.array(PatchGroupSchema)

export type PatchGroupList = v.InferOutput<typeof PatchGroupListSchema>

export const GetPatchBaselineResultSchema = v.partial(
  v.object({
    BaselineId: v.intersect([
      BaselineIdSchema,
      v.pipe(v.any(), v.description('The ID of the retrieved patch baseline.')),
    ]),
    Name: v.intersect([
      BaselineNameSchema,
      v.pipe(v.any(), v.description('The name of the patch baseline.')),
    ]),
    OperatingSystem: v.intersect([
      OperatingSystemSchema,
      v.pipe(
        v.any(),
        v.description('Returns the operating system specified for the patch baseline.'),
      ),
    ]),
    GlobalFilters: v.intersect([
      PatchFilterGroupSchema,
      v.pipe(
        v.any(),
        v.description('A set of global filters used to exclude patches from the baseline.'),
      ),
    ]),
    ApprovalRules: v.intersect([
      PatchRuleGroupSchema,
      v.pipe(v.any(), v.description('A set of rules used to include patches in the baseline.')),
    ]),
    ApprovedPatches: v.intersect([
      PatchIdListSchema,
      v.pipe(v.any(), v.description('A list of explicitly approved patches for the baseline.')),
    ]),
    ApprovedPatchesComplianceLevel: v.intersect([
      PatchComplianceLevelSchema,
      v.pipe(
        v.any(),
        v.description(
          'Returns the specified compliance severity level for approved patches in the patch baseline.',
        ),
      ),
    ]),
    ApprovedPatchesEnableNonSecurity: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether the list of approved patches includes non-security updates that should be applied to the managed nodes. The default value is <code>false</code>. Applies to Linux managed nodes only.',
        ),
      ),
    ]),
    RejectedPatches: v.intersect([
      PatchIdListSchema,
      v.pipe(v.any(), v.description('A list of explicitly rejected patches for the baseline.')),
    ]),
    RejectedPatchesAction: v.intersect([
      PatchActionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The action specified to take on patches included in the <code>RejectedPatches</code> list. A patch can be allowed only if it is a dependency of another package, or blocked entirely along with packages that include it as a dependency.',
        ),
      ),
    ]),
    PatchGroups: v.intersect([
      PatchGroupListSchema,
      v.pipe(v.any(), v.description('Patch groups included in the patch baseline.')),
    ]),
    CreatedDate: v.intersect([
      DateTimeSchema,
      v.pipe(v.any(), v.description('The date the patch baseline was created.')),
    ]),
    ModifiedDate: v.intersect([
      DateTimeSchema,
      v.pipe(v.any(), v.description('The date the patch baseline was last modified.')),
    ]),
    Description: v.intersect([
      BaselineDescriptionSchema,
      v.pipe(v.any(), v.description('A description of the patch baseline.')),
    ]),
    Sources: v.intersect([
      PatchSourceListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Information about the patches to use to update the managed nodes, including target operating systems and source repositories. Applies to Linux managed nodes only.',
        ),
      ),
    ]),
  }),
)

export type GetPatchBaselineResult = v.InferOutput<typeof GetPatchBaselineResultSchema>

export const GetPatchBaselineRequestSchema = v.object({
  BaselineId: v.intersect([
    BaselineIdSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ID of the patch baseline to retrieve.</p> <note> <p>To retrieve information about an Amazon Web Services managed patch baseline, specify the full Amazon Resource Name (ARN) of the baseline. For example, for the baseline <code>AWS-AmazonLinuxDefaultPatchBaseline</code>, specify <code>arn:aws:ssm:us-east-2:733109147000:patchbaseline/pb-0e392de35e7c563b7</code> instead of <code>pb-0e392de35e7c563b7</code>.</p> </note>',
      ),
    ),
  ]),
})

export type GetPatchBaselineRequest = v.InferOutput<typeof GetPatchBaselineRequestSchema>

export const GetPatchBaselineForPatchGroupResultSchema = v.partial(
  v.object({
    BaselineId: v.intersect([
      BaselineIdSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the patch baseline that should be used for the patch group.'),
      ),
    ]),
    PatchGroup: v.intersect([
      PatchGroupSchema,
      v.pipe(v.any(), v.description('The name of the patch group.')),
    ]),
    OperatingSystem: v.intersect([
      OperatingSystemSchema,
      v.pipe(
        v.any(),
        v.description(
          'The operating system rule specified for patch groups using the patch baseline.',
        ),
      ),
    ]),
  }),
)

export type GetPatchBaselineForPatchGroupResult = v.InferOutput<
  typeof GetPatchBaselineForPatchGroupResultSchema
>

export const GetPatchBaselineForPatchGroupRequestSchema = v.object({
  PatchGroup: v.intersect([
    PatchGroupSchema,
    v.pipe(
      v.any(),
      v.description('The name of the patch group whose patch baseline should be retrieved.'),
    ),
  ]),
  OperatingSystem: v.optional(
    v.intersect([
      OperatingSystemSchema,
      v.pipe(
        v.any(),
        v.description(
          'Returns the operating system rule specified for patch groups using the patch baseline.',
        ),
      ),
    ]),
  ),
})

export type GetPatchBaselineForPatchGroupRequest = v.InferOutput<
  typeof GetPatchBaselineForPatchGroupRequestSchema
>

export const PolicySchema = v.pipe(v.string(), v.regex(/\S+/))

export type Policy = v.InferOutput<typeof PolicySchema>

export const GetResourcePoliciesResponseEntrySchema = v.pipe(
  v.partial(
    v.object({
      PolicyId: v.intersect([PolicyIdSchema, v.pipe(v.any(), v.description('A policy ID.'))]),
      PolicyHash: v.intersect([
        PolicyHashSchema,
        v.pipe(
          v.any(),
          v.description(
            'ID of the current policy version. The hash helps to prevent a situation where multiple users attempt to overwrite a policy. You must provide this hash when updating or deleting a policy.',
          ),
        ),
      ]),
      Policy: v.intersect([
        PolicySchema,
        v.pipe(
          v.any(),
          v.description(
            'A resource policy helps you to define the IAM entity (for example, an Amazon Web Services account) that can manage your Systems Manager resources. Currently, <code>OpsItemGroup</code> is the only resource that supports Systems Manager resource policies. The resource policy for <code>OpsItemGroup</code> enables Amazon Web Services accounts to view and interact with OpsCenter operational work items (OpsItems).',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A resource policy helps you to define the IAM entity (for example, an Amazon Web Services account) that can manage your Systems Manager resources. Currently, <code>OpsItemGroup</code> is the only resource that supports Systems Manager resource policies. The resource policy for <code>OpsItemGroup</code> enables Amazon Web Services accounts to view and interact with OpsCenter operational work items (OpsItems).',
  ),
)

export type GetResourcePoliciesResponseEntry = v.InferOutput<
  typeof GetResourcePoliciesResponseEntrySchema
>

export const GetResourcePoliciesResponseEntriesSchema = v.array(
  GetResourcePoliciesResponseEntrySchema,
)

export type GetResourcePoliciesResponseEntries = v.InferOutput<
  typeof GetResourcePoliciesResponseEntriesSchema
>

export const GetResourcePoliciesResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. Use this token to get the next set of results.',
        ),
      ),
    ]),
    Policies: v.intersect([
      GetResourcePoliciesResponseEntriesSchema,
      v.pipe(v.any(), v.description('An array of the <code>Policy</code> object.')),
    ]),
  }),
)

export type GetResourcePoliciesResponse = v.InferOutput<typeof GetResourcePoliciesResponseSchema>

export const ResourcePolicyMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(50),
)

export type ResourcePolicyMaxResults = v.InferOutput<typeof ResourcePolicyMaxResultsSchema>

export const GetResourcePoliciesRequestSchema = v.object({
  ResourceArn: v.intersect([
    ResourceArnStringSchema,
    v.pipe(
      v.any(),
      v.description(
        'Amazon Resource Name (ARN) of the resource to which the policies are attached.',
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('A token to start the list. Use this token to get the next set of results.'),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      ResourcePolicyMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        ),
      ),
    ]),
  ),
})

export type GetResourcePoliciesRequest = v.InferOutput<typeof GetResourcePoliciesRequestSchema>

export const ServiceSettingIdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000))

export type ServiceSettingId = v.InferOutput<typeof ServiceSettingIdSchema>

export const ServiceSettingValueSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(4096),
)

export type ServiceSettingValue = v.InferOutput<typeof ServiceSettingValueSchema>

export const ServiceSettingSchema = v.pipe(
  v.partial(
    v.object({
      SettingId: v.intersect([
        ServiceSettingIdSchema,
        v.pipe(v.any(), v.description('The ID of the service setting.')),
      ]),
      SettingValue: v.intersect([
        ServiceSettingValueSchema,
        v.pipe(v.any(), v.description('The value of the service setting.')),
      ]),
      LastModifiedDate: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The last time the service setting was modified.')),
      ]),
      LastModifiedUser: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the last modified user. This field is populated only if the setting value was overwritten.',
          ),
        ),
      ]),
      ARN: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the service setting.')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the service setting. The value can be Default, Customized or PendingUpdate.</p> <ul> <li> <p>Default: The current setting uses a default value provisioned by the Amazon Web Services service team.</p> </li> <li> <p>Customized: The current setting use a custom value specified by the customer.</p> </li> <li> <p>PendingUpdate: The current setting uses a default or custom value, but a setting change request is pending approval.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>The service setting data structure.</p> <p> <code>ServiceSetting</code> is an account-level setting for an Amazon Web Services service. This setting defines how a user interacts with or uses a service or a feature of a service. For example, if an Amazon Web Services service charges money to the account based on feature or service usage, then the Amazon Web Services service team might create a default setting of "false". This means the user can\'t use this feature unless they change the setting to "true" and intentionally opt in for a paid feature.</p> <p>Services map a <code>SettingId</code> object to a setting value. Amazon Web Services services teams define the default value for a <code>SettingId</code>. You can\'t create a new <code>SettingId</code>, but you can overwrite the default value if you have the <code>ssm:UpdateServiceSetting</code> permission for the setting. Use the <a>UpdateServiceSetting</a> API operation to change the default setting. Or, use the <a>ResetServiceSetting</a> to change the value back to the original value defined by the Amazon Web Services service team.</p>',
  ),
)

export type ServiceSetting = v.InferOutput<typeof ServiceSettingSchema>

export const GetServiceSettingResultSchema = v.pipe(
  v.partial(
    v.object({
      ServiceSetting: v.intersect([
        ServiceSettingSchema,
        v.pipe(v.any(), v.description('The query result of the current service setting.')),
      ]),
    }),
  ),
  v.description('The query result body of the GetServiceSetting API operation.'),
)

export type GetServiceSettingResult = v.InferOutput<typeof GetServiceSettingResultSchema>

export const GetServiceSettingRequestSchema = v.pipe(
  v.object({
    SettingId: v.intersect([
      ServiceSettingIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The ID of the service setting to get. The setting ID can be one of the following.</p> <ul> <li> <p> <code>/ssm/managed-instance/default-ec2-instance-management-role</code> </p> </li> <li> <p> <code>/ssm/automation/customer-script-log-destination</code> </p> </li> <li> <p> <code>/ssm/automation/customer-script-log-group-name</code> </p> </li> <li> <p> <code>/ssm/documents/console/public-sharing-permission</code> </p> </li> <li> <p> <code>/ssm/managed-instance/activation-tier</code> </p> </li> <li> <p> <code>/ssm/opsinsights/opscenter</code> </p> </li> <li> <p> <code>/ssm/parameter-store/default-parameter-tier</code> </p> </li> <li> <p> <code>/ssm/parameter-store/high-throughput-enabled</code> </p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.description('The request body of the GetServiceSetting API operation.'),
)

export type GetServiceSettingRequest = v.InferOutput<typeof GetServiceSettingRequestSchema>

export const ServiceSettingNotFoundSchema = v.any()

export type ServiceSettingNotFound = v.InferOutput<typeof ServiceSettingNotFoundSchema>

export const LabelParameterVersionResultSchema = v.partial(
  v.object({
    InvalidLabels: v.intersect([
      ParameterLabelListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The label doesn\'t meet the requirements. For information about parameter label requirements, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-labels.html">Labeling parameters</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
        ),
      ),
    ]),
    ParameterVersion: v.intersect([
      PSParameterVersionSchema,
      v.pipe(v.any(), v.description('The version of the parameter that has been labeled.')),
    ]),
  }),
)

export type LabelParameterVersionResult = v.InferOutput<typeof LabelParameterVersionResultSchema>

export const LabelParameterVersionRequestSchema = v.object({
  Name: v.intersect([
    PSParameterNameSchema,
    v.pipe(
      v.any(),
      v.description('The parameter name on which you want to attach one or more labels.'),
    ),
  ]),
  ParameterVersion: v.optional(
    v.intersect([
      PSParameterVersionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The specific version of the parameter on which you want to attach one or more labels. If no version is specified, the system attaches the label to the latest version.',
        ),
      ),
    ]),
  ),
  Labels: v.intersect([
    ParameterLabelListSchema,
    v.pipe(
      v.any(),
      v.description('One or more labels to attach to the specified parameter version.'),
    ),
  ]),
})

export type LabelParameterVersionRequest = v.InferOutput<typeof LabelParameterVersionRequestSchema>

export const ParameterVersionLabelLimitExceededSchema = v.any()

export type ParameterVersionLabelLimitExceeded = v.InferOutput<
  typeof ParameterVersionLabelLimitExceededSchema
>

export const AssociationVersionInfoSchema = v.pipe(
  v.partial(
    v.object({
      AssociationId: v.intersect([
        AssociationIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID created by the system when the association was created.'),
        ),
      ]),
      AssociationVersion: v.intersect([
        AssociationVersionSchema,
        v.pipe(v.any(), v.description('The association version.')),
      ]),
      CreatedDate: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The date the association version was created.')),
      ]),
      Name: v.intersect([
        DocumentARNSchema,
        v.pipe(v.any(), v.description('The name specified when the association was created.')),
      ]),
      DocumentVersion: v.intersect([
        DocumentVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version of an Amazon Web Services Systems Manager document (SSM document) used when the association version was created.',
          ),
        ),
      ]),
      Parameters: v.intersect([
        ParametersSchema,
        v.pipe(
          v.any(),
          v.description('Parameters specified when the association version was created.'),
        ),
      ]),
      Targets: v.intersect([
        TargetsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The targets specified for the association when the association version was created. ',
          ),
        ),
      ]),
      ScheduleExpression: v.intersect([
        ScheduleExpressionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The cron or rate schedule specified for the association when the association version was created.',
          ),
        ),
      ]),
      OutputLocation: v.intersect([
        InstanceAssociationOutputLocationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The location in Amazon S3 specified for the association when the association version was created.',
          ),
        ),
      ]),
      AssociationName: v.intersect([
        AssociationNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name specified for the association version when the association version was created.',
          ),
        ),
      ]),
      MaxErrors: v.intersect([
        MaxErrorsSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The number of errors that are allowed before the system stops sending requests to run the association on additional targets. You can specify either an absolute number of errors, for example 10, or a percentage of the target set, for example 10%. If you specify 3, for example, the system stops sending requests when the fourth error is received. If you specify 0, then the system stops sending requests after the first error is returned. If you run an association on 50 managed nodes and set <code>MaxError</code> to 10%, then the system stops sending the request when the sixth error is received.</p> <p>Executions that are already running an association when <code>MaxErrors</code> is reached are allowed to complete, but some of these executions may fail as well. If you need to ensure that there won't be more than max-errors failed executions, set <code>MaxConcurrency</code> to 1 so that executions proceed one at a time.</p>",
          ),
        ),
      ]),
      MaxConcurrency: v.intersect([
        MaxConcurrencySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of targets allowed to run the association at the same time. You can specify a number, for example 10, or a percentage of the target set, for example 10%. The default value is 100%, which means all targets run the association at the same time.</p> <p>If a new managed node starts and attempts to run an association while Systems Manager is running <code>MaxConcurrency</code> associations, the association is allowed to run. During the next association interval, the new managed node will process its association within the limit specified for <code>MaxConcurrency</code>.</p>',
          ),
        ),
      ]),
      ComplianceSeverity: v.intersect([
        AssociationComplianceSeveritySchema,
        v.pipe(v.any(), v.description('The severity level that is assigned to the association.')),
      ]),
      SyncCompliance: v.intersect([
        AssociationSyncComplianceSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The mode for generating association compliance. You can specify <code>AUTO</code> or <code>MANUAL</code>. In <code>AUTO</code> mode, the system uses the status of the association execution to determine the compliance status. If the association execution runs successfully, then the association is <code>COMPLIANT</code>. If the association execution doesn't run successfully, the association is <code>NON-COMPLIANT</code>.</p> <p>In <code>MANUAL</code> mode, you must specify the <code>AssociationId</code> as a parameter for the <a>PutComplianceItems</a> API operation. In this case, compliance data isn't managed by State Manager, a capability of Amazon Web Services Systems Manager. It is managed by your direct call to the <a>PutComplianceItems</a> API operation.</p> <p>By default, all associations use <code>AUTO</code> mode.</p>",
          ),
        ),
      ]),
      ApplyOnlyAtCronInterval: v.intersect([
        ApplyOnlyAtCronIntervalSchema,
        v.pipe(
          v.any(),
          v.description(
            "By default, when you create a new associations, the system runs it immediately after it is created and then according to the schedule you specified. Specify this option if you don't want an association to run immediately after you create it. This parameter isn't supported for rate expressions.",
          ),
        ),
      ]),
      CalendarNames: v.intersect([
        CalendarNameOrARNListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The names or Amazon Resource Names (ARNs) of the Change Calendar type documents your associations are gated under. The associations for this version only run when that Change Calendar is open. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-change-calendar">Amazon Web Services Systems Manager Change Calendar</a>.',
          ),
        ),
      ]),
      TargetLocations: v.intersect([
        TargetLocationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The combination of Amazon Web Services Regions and Amazon Web Services accounts where you wanted to run the association when this association version was created.',
          ),
        ),
      ]),
      ScheduleOffset: v.intersect([
        ScheduleOffsetSchema,
        v.pipe(
          v.any(),
          v.description('Number of days to wait after the scheduled day to run an association.'),
        ),
      ]),
      TargetMaps: v.intersect([
        TargetMapsSchema,
        v.pipe(
          v.any(),
          v.description(
            "A key-value mapping of document parameters to target resources. Both Targets and TargetMaps can't be specified together.",
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about the association version.'),
)

export type AssociationVersionInfo = v.InferOutput<typeof AssociationVersionInfoSchema>

export const AssociationVersionListSchema = v.pipe(
  v.array(AssociationVersionInfoSchema),
  v.minLength(1),
)

export type AssociationVersionList = v.InferOutput<typeof AssociationVersionListSchema>

export const ListAssociationVersionsResultSchema = v.partial(
  v.object({
    AssociationVersions: v.intersect([
      AssociationVersionListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Information about all versions of the association for the specified association ID.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. Use this token to get the next set of results.',
        ),
      ),
    ]),
  }),
)

export type ListAssociationVersionsResult = v.InferOutput<
  typeof ListAssociationVersionsResultSchema
>

export const ListAssociationVersionsRequestSchema = v.object({
  AssociationId: v.intersect([
    AssociationIdSchema,
    v.pipe(v.any(), v.description('The association ID for which you want to view all versions.')),
  ]),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('A token to start the list. Use this token to get the next set of results. '),
      ),
    ]),
  ),
})

export type ListAssociationVersionsRequest = v.InferOutput<
  typeof ListAssociationVersionsRequestSchema
>

export const AssociationSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        DocumentARNSchema,
        v.pipe(v.any(), v.description('The name of the SSM document.')),
      ]),
      InstanceId: v.intersect([
        InstanceIdSchema,
        v.pipe(v.any(), v.description('The managed node ID.')),
      ]),
      AssociationId: v.intersect([
        AssociationIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID created by the system when you create an association. An association is a binding between a document and a set of targets with a schedule.',
          ),
        ),
      ]),
      AssociationVersion: v.intersect([
        AssociationVersionSchema,
        v.pipe(v.any(), v.description('The association version.')),
      ]),
      DocumentVersion: v.intersect([
        DocumentVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The version of the document used in the association. If you change a document version for a State Manager association, Systems Manager immediately runs the association unless you previously specifed the <code>apply-only-at-cron-interval</code> parameter.</p> <important> <p>State Manager doesn't support running associations that use a new version of a document if that document is shared from another account. State Manager always runs the <code>default</code> version of a document if shared from another account, even though the Systems Manager console shows that a new version was processed. If you want to run an association using a new version of a document shared form another account, you must set the document version to <code>default</code>.</p> </important>",
          ),
        ),
      ]),
      Targets: v.intersect([
        TargetsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The managed nodes targeted by the request to create an association. You can target all managed nodes in an Amazon Web Services account by specifying the <code>InstanceIds</code> key with a value of <code>*</code>.',
          ),
        ),
      ]),
      LastExecutionDate: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The date on which the association was last run.')),
      ]),
      Overview: v.intersect([
        AssociationOverviewSchema,
        v.pipe(v.any(), v.description('Information about the association.')),
      ]),
      ScheduleExpression: v.intersect([
        ScheduleExpressionSchema,
        v.pipe(
          v.any(),
          v.description(
            'A cron expression that specifies a schedule when the association runs. The schedule runs in Coordinated Universal Time (UTC).',
          ),
        ),
      ]),
      AssociationName: v.intersect([
        AssociationNameSchema,
        v.pipe(v.any(), v.description('The association name.')),
      ]),
      ScheduleOffset: v.intersect([
        ScheduleOffsetSchema,
        v.pipe(
          v.any(),
          v.description('Number of days to wait after the scheduled day to run an association.'),
        ),
      ]),
      TargetMaps: v.intersect([
        TargetMapsSchema,
        v.pipe(
          v.any(),
          v.description(
            "A key-value mapping of document parameters to target resources. Both Targets and TargetMaps can't be specified together.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes an association of a Amazon Web Services Systems Manager document (SSM document) and a managed node.',
  ),
)

export type Association = v.InferOutput<typeof AssociationSchema>

export const AssociationListSchema = v.array(AssociationSchema)

export type AssociationList = v.InferOutput<typeof AssociationListSchema>

export const ListAssociationsResultSchema = v.partial(
  v.object({
    Associations: v.intersect([
      AssociationListSchema,
      v.pipe(v.any(), v.description('The associations.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        ),
      ),
    ]),
  }),
)

export type ListAssociationsResult = v.InferOutput<typeof ListAssociationsResultSchema>

export const AssociationFilterKeySchema = v.picklist([
  'InstanceId',
  'Name',
  'AssociationId',
  'AssociationStatusName',
  'LastExecutedBefore',
  'LastExecutedAfter',
  'AssociationName',
  'ResourceGroupName',
])

export type AssociationFilterKey = v.InferOutput<typeof AssociationFilterKeySchema>

export const AssociationFilterValueSchema = v.pipe(v.string(), v.minCodePoints(1))

export type AssociationFilterValue = v.InferOutput<typeof AssociationFilterValueSchema>

export const AssociationFilterSchema = v.pipe(
  v.object({
    key: v.intersect([
      AssociationFilterKeySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the filter.</p> <note> <p> <code>InstanceId</code> has been deprecated.</p> </note>',
        ),
      ),
    ]),
    value: v.intersect([
      AssociationFilterValueSchema,
      v.pipe(v.any(), v.description('The filter value.')),
    ]),
  }),
  v.description('Describes a filter.'),
)

export type AssociationFilter = v.InferOutput<typeof AssociationFilterSchema>

export const AssociationFilterListSchema = v.pipe(v.array(AssociationFilterSchema), v.minLength(1))

export type AssociationFilterList = v.InferOutput<typeof AssociationFilterListSchema>

export const ListAssociationsRequestSchema = v.partial(
  v.object({
    AssociationFilterList: v.intersect([
      AssociationFilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>One or more filters. Use a filter to return a more specific list of results.</p> <note> <p>Filtering associations using the <code>InstanceID</code> attribute only returns legacy associations created using the <code>InstanceID</code> attribute. Associations targeting the managed node that are part of the Target Attributes <code>ResourceGroup</code> or <code>Tags</code> aren't returned.</p> </note>",
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. (You received this token from a previous call.)',
        ),
      ),
    ]),
  }),
)

export type ListAssociationsRequest = v.InferOutput<typeof ListAssociationsRequestSchema>

export const InstanceTagNameSchema = v.pipe(v.string(), v.maxCodePoints(255))

export type InstanceTagName = v.InferOutput<typeof InstanceTagNameSchema>

export const InvocationTraceOutputSchema = v.pipe(v.string(), v.maxCodePoints(2500))

export type InvocationTraceOutput = v.InferOutput<typeof InvocationTraceOutputSchema>

export const CommandPluginStatusSchema = v.picklist([
  'Pending',
  'InProgress',
  'Success',
  'TimedOut',
  'Cancelled',
  'Failed',
])

export type CommandPluginStatus = v.InferOutput<typeof CommandPluginStatusSchema>

export const CommandPluginOutputSchema = v.pipe(v.string(), v.maxCodePoints(2500))

export type CommandPluginOutput = v.InferOutput<typeof CommandPluginOutputSchema>

export const CommandPluginSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        CommandPluginNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the plugin. Must be one of the following: <code>aws:updateAgent</code>, <code>aws:domainjoin</code>, <code>aws:applications</code>, <code>aws:runPowerShellScript</code>, <code>aws:psmodule</code>, <code>aws:cloudWatch</code>, <code>aws:runShellScript</code>, or <code>aws:updateSSMAgent</code>. ',
          ),
        ),
      ]),
      Status: v.intersect([
        CommandPluginStatusSchema,
        v.pipe(
          v.any(),
          v.description('The status of this plugin. You can run a document with multiple plugins.'),
        ),
      ]),
      StatusDetails: v.intersect([
        StatusDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A detailed status of the plugin execution. <code>StatusDetails</code> includes more information than Status because it includes states resulting from error and concurrency control parameters. StatusDetails can show different results than Status. For more information about these statuses, see <a href=\"https://docs.aws.amazon.com/systems-manager/latest/userguide/monitor-commands.html\">Understanding command statuses</a> in the <i>Amazon Web Services Systems Manager User Guide</i>. StatusDetails can be one of the following values:</p> <ul> <li> <p>Pending: The command hasn't been sent to the managed node.</p> </li> <li> <p>In Progress: The command has been sent to the managed node but hasn't reached a terminal state.</p> </li> <li> <p>Success: The execution of the command or plugin was successfully completed. This is a terminal state.</p> </li> <li> <p>Delivery Timed Out: The command wasn't delivered to the managed node before the delivery timeout expired. Delivery timeouts don't count against the parent command's <code>MaxErrors</code> limit, but they do contribute to whether the parent command status is Success or Incomplete. This is a terminal state.</p> </li> <li> <p>Execution Timed Out: Command execution started on the managed node, but the execution wasn't complete before the execution timeout expired. Execution timeouts count against the <code>MaxErrors</code> limit of the parent command. This is a terminal state.</p> </li> <li> <p>Failed: The command wasn't successful on the managed node. For a plugin, this indicates that the result code wasn't zero. For a command invocation, this indicates that the result code for one or more plugins wasn't zero. Invocation failures count against the MaxErrors limit of the parent command. This is a terminal state.</p> </li> <li> <p>Cancelled: The command was terminated before it was completed. This is a terminal state.</p> </li> <li> <p>Undeliverable: The command can't be delivered to the managed node. The managed node might not exist, or it might not be responding. Undeliverable invocations don't count against the parent command's MaxErrors limit, and they don't contribute to whether the parent command status is Success or Incomplete. This is a terminal state.</p> </li> <li> <p>Terminated: The parent command exceeded its MaxErrors limit and subsequent command invocations were canceled by the system. This is a terminal state.</p> </li> </ul>",
          ),
        ),
      ]),
      ResponseCode: v.intersect([
        ResponseCodeSchema,
        v.pipe(
          v.any(),
          v.description('A numeric response code generated after running the plugin. '),
        ),
      ]),
      ResponseStartDateTime: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The time the plugin started running. ')),
      ]),
      ResponseFinishDateTime: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time the plugin stopped running. Could stop prematurely if, for example, a cancel command was sent. ',
          ),
        ),
      ]),
      Output: v.intersect([
        CommandPluginOutputSchema,
        v.pipe(v.any(), v.description('Output of the plugin execution.')),
      ]),
      StandardOutputUrl: v.intersect([
        UrlSchema,
        v.pipe(
          v.any(),
          v.description(
            "The URL for the complete text written by the plugin to stdout in Amazon S3. If the S3 bucket for the command wasn't specified, then this string is empty.",
          ),
        ),
      ]),
      StandardErrorUrl: v.intersect([
        UrlSchema,
        v.pipe(
          v.any(),
          v.description(
            "The URL for the complete text written by the plugin to stderr. If execution isn't yet complete, then this string is empty.",
          ),
        ),
      ]),
      OutputS3Region: v.intersect([
        S3RegionSchema,
        v.pipe(
          v.any(),
          v.description(
            '(Deprecated) You can no longer specify this parameter. The system ignores it. Instead, Amazon Web Services Systems Manager automatically determines the S3 bucket region.',
          ),
        ),
      ]),
      OutputS3BucketName: v.intersect([
        S3BucketNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The S3 bucket where the responses to the command executions should be stored. This was requested when issuing the command. For example, in the following response:</p> <p> <code>doc-example-bucket/ab19cb99-a030-46dd-9dfc-8eSAMPLEPre-Fix/i-02573cafcfEXAMPLE/awsrunShellScript</code> </p> <p> <code>doc-example-bucket</code> is the name of the S3 bucket;</p> <p> <code>ab19cb99-a030-46dd-9dfc-8eSAMPLEPre-Fix</code> is the name of the S3 prefix;</p> <p> <code>i-02573cafcfEXAMPLE</code> is the managed node ID;</p> <p> <code>awsrunShellScript</code> is the name of the plugin.</p>',
          ),
        ),
      ]),
      OutputS3KeyPrefix: v.intersect([
        S3KeyPrefixSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The S3 directory path inside the bucket where the responses to the command executions should be stored. This was requested when issuing the command. For example, in the following response:</p> <p> <code>doc-example-bucket/ab19cb99-a030-46dd-9dfc-8eSAMPLEPre-Fix/i-02573cafcfEXAMPLE/awsrunShellScript</code> </p> <p> <code>doc-example-bucket</code> is the name of the S3 bucket;</p> <p> <code>ab19cb99-a030-46dd-9dfc-8eSAMPLEPre-Fix</code> is the name of the S3 prefix;</p> <p> <code>i-02573cafcfEXAMPLE</code> is the managed node ID;</p> <p> <code>awsrunShellScript</code> is the name of the plugin.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes plugin details.'),
)

export type CommandPlugin = v.InferOutput<typeof CommandPluginSchema>

export const CommandPluginListSchema = v.array(CommandPluginSchema)

export type CommandPluginList = v.InferOutput<typeof CommandPluginListSchema>

export const CommandInvocationSchema = v.pipe(
  v.partial(
    v.object({
      CommandId: v.intersect([
        CommandIdSchema,
        v.pipe(v.any(), v.description('The command against which this invocation was requested.')),
      ]),
      InstanceId: v.intersect([
        InstanceIdSchema,
        v.pipe(
          v.any(),
          v.description('The managed node ID in which this invocation was requested.'),
        ),
      ]),
      InstanceName: v.intersect([
        InstanceTagNameSchema,
        v.pipe(v.any(), v.description('The fully qualified host name of the managed node.')),
      ]),
      Comment: v.intersect([
        CommentSchema,
        v.pipe(
          v.any(),
          v.description(
            'User-specified information about the command, such as a brief description of what the command should do.',
          ),
        ),
      ]),
      DocumentName: v.intersect([
        DocumentNameSchema,
        v.pipe(v.any(), v.description('The document name that was requested for execution.')),
      ]),
      DocumentVersion: v.intersect([
        DocumentVersionSchema,
        v.pipe(v.any(), v.description('The Systems Manager document (SSM document) version.')),
      ]),
      RequestedDateTime: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description('The time and date the request was sent to this managed node.'),
        ),
      ]),
      Status: v.intersect([
        CommandInvocationStatusSchema,
        v.pipe(
          v.any(),
          v.description('Whether or not the invocation succeeded, failed, or is pending.'),
        ),
      ]),
      StatusDetails: v.intersect([
        StatusDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A detailed status of the command execution for each invocation (each managed node targeted by the command). StatusDetails includes more information than Status because it includes states resulting from error and concurrency control parameters. StatusDetails can show different results than Status. For more information about these statuses, see <a href=\"https://docs.aws.amazon.com/systems-manager/latest/userguide/monitor-commands.html\">Understanding command statuses</a> in the <i>Amazon Web Services Systems Manager User Guide</i>. StatusDetails can be one of the following values:</p> <ul> <li> <p>Pending: The command hasn't been sent to the managed node.</p> </li> <li> <p>In Progress: The command has been sent to the managed node but hasn't reached a terminal state.</p> </li> <li> <p>Success: The execution of the command or plugin was successfully completed. This is a terminal state.</p> </li> <li> <p>Delivery Timed Out: The command wasn't delivered to the managed node before the delivery timeout expired. Delivery timeouts don't count against the parent command's <code>MaxErrors</code> limit, but they do contribute to whether the parent command status is Success or Incomplete. This is a terminal state.</p> </li> <li> <p>Execution Timed Out: Command execution started on the managed node, but the execution wasn't complete before the execution timeout expired. Execution timeouts count against the <code>MaxErrors</code> limit of the parent command. This is a terminal state.</p> </li> <li> <p>Failed: The command wasn't successful on the managed node. For a plugin, this indicates that the result code wasn't zero. For a command invocation, this indicates that the result code for one or more plugins wasn't zero. Invocation failures count against the <code>MaxErrors</code> limit of the parent command. This is a terminal state.</p> </li> <li> <p>Cancelled: The command was terminated before it was completed. This is a terminal state.</p> </li> <li> <p>Undeliverable: The command can't be delivered to the managed node. The managed node might not exist or might not be responding. Undeliverable invocations don't count against the parent command's MaxErrors limit and don't contribute to whether the parent command status is Success or Incomplete. This is a terminal state.</p> </li> <li> <p>Terminated: The parent command exceeded its MaxErrors limit and subsequent command invocations were canceled by the system. This is a terminal state.</p> </li> <li> <p>Delayed: The system attempted to send the command to the managed node but wasn't successful. The system retries again.</p> </li> </ul>",
          ),
        ),
      ]),
      TraceOutput: v.intersect([
        InvocationTraceOutputSchema,
        v.pipe(v.any(), v.description(' Gets the trace output sent by the agent. ')),
      ]),
      StandardOutputUrl: v.intersect([
        UrlSchema,
        v.pipe(
          v.any(),
          v.description(
            "The URL to the plugin's StdOut file in Amazon Simple Storage Service (Amazon S3), if the S3 bucket was defined for the parent command. For an invocation, <code>StandardOutputUrl</code> is populated if there is just one plugin defined for the command, and the S3 bucket was defined for the command.",
          ),
        ),
      ]),
      StandardErrorUrl: v.intersect([
        UrlSchema,
        v.pipe(
          v.any(),
          v.description(
            "The URL to the plugin's StdErr file in Amazon Simple Storage Service (Amazon S3), if the S3 bucket was defined for the parent command. For an invocation, <code>StandardErrorUrl</code> is populated if there is just one plugin defined for the command, and the S3 bucket was defined for the command.",
          ),
        ),
      ]),
      CommandPlugins: v.intersect([
        CommandPluginListSchema,
        v.pipe(v.any(), v.description('Plugins processed by the command.')),
      ]),
      ServiceRole: v.intersect([
        ServiceRoleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Identity and Access Management (IAM) service role that Run Command, a capability of Amazon Web Services Systems Manager, uses to act on your behalf when sending notifications about command status changes on a per managed node basis.',
          ),
        ),
      ]),
      NotificationConfig: v.intersect([
        NotificationConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Configurations for sending notifications about command status changes on a per managed node basis.',
          ),
        ),
      ]),
      CloudWatchOutputConfig: v.intersect([
        CloudWatchOutputConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Amazon CloudWatch Logs information where you want Amazon Web Services Systems Manager to send the command output.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An invocation is a copy of a command sent to a specific managed node. A command can apply to one or more managed nodes. A command invocation applies to one managed node. For example, if a user runs <code>SendCommand</code> against three managed nodes, then a command invocation is created for each requested managed node ID. A command invocation returns status and detail information about a command you ran. ',
  ),
)

export type CommandInvocation = v.InferOutput<typeof CommandInvocationSchema>

export const CommandInvocationListSchema = v.array(CommandInvocationSchema)

export type CommandInvocationList = v.InferOutput<typeof CommandInvocationListSchema>

export const ListCommandInvocationsResultSchema = v.partial(
  v.object({
    CommandInvocations: v.intersect([
      CommandInvocationListSchema,
      v.pipe(v.any(), v.description('(Optional) A list of all invocations. ')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '(Optional) The token for the next set of items to return. (You received this token from a previous call.)',
        ),
      ),
    ]),
  }),
)

export type ListCommandInvocationsResult = v.InferOutput<typeof ListCommandInvocationsResultSchema>

export const CommandMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(50),
)

export type CommandMaxResults = v.InferOutput<typeof CommandMaxResultsSchema>

export const CommandFilterKeySchema = v.picklist([
  'InvokedAfter',
  'InvokedBefore',
  'Status',
  'ExecutionStage',
  'DocumentName',
])

export type CommandFilterKey = v.InferOutput<typeof CommandFilterKeySchema>

export const CommandFilterValueSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type CommandFilterValue = v.InferOutput<typeof CommandFilterValueSchema>

export const CommandFilterSchema = v.pipe(
  v.object({
    key: v.intersect([
      CommandFilterKeySchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The name of the filter.</p> <note> <p>The <code>ExecutionStage</code> filter can't be used with the <code>ListCommandInvocations</code> operation, only with <code>ListCommands</code>.</p> </note>",
        ),
      ),
    ]),
    value: v.intersect([
      CommandFilterValueSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The filter value. Valid values for each filter key are as follows:</p> <ul> <li> <p> <b>InvokedAfter</b>: Specify a timestamp to limit your results. For example, specify <code>2021-07-07T00:00:00Z</code> to see a list of command executions occurring July 7, 2021, and later.</p> </li> <li> <p> <b>InvokedBefore</b>: Specify a timestamp to limit your results. For example, specify <code>2021-07-07T00:00:00Z</code> to see a list of command executions from before July 7, 2021.</p> </li> <li> <p> <b>Status</b>: Specify a valid command status to see a list of all command executions with that status. The status choices depend on the API you call.</p> <p>The status values you can specify for <code>ListCommands</code> are:</p> <ul> <li> <p> <code>Pending</code> </p> </li> <li> <p> <code>InProgress</code> </p> </li> <li> <p> <code>Success</code> </p> </li> <li> <p> <code>Cancelled</code> </p> </li> <li> <p> <code>Failed</code> </p> </li> <li> <p> <code>TimedOut</code> (this includes both Delivery and Execution time outs) </p> </li> <li> <p> <code>AccessDenied</code> </p> </li> <li> <p> <code>DeliveryTimedOut</code> </p> </li> <li> <p> <code>ExecutionTimedOut</code> </p> </li> <li> <p> <code>Incomplete</code> </p> </li> <li> <p> <code>NoInstancesInTag</code> </p> </li> <li> <p> <code>LimitExceeded</code> </p> </li> </ul> <p>The status values you can specify for <code>ListCommandInvocations</code> are:</p> <ul> <li> <p> <code>Pending</code> </p> </li> <li> <p> <code>InProgress</code> </p> </li> <li> <p> <code>Delayed</code> </p> </li> <li> <p> <code>Success</code> </p> </li> <li> <p> <code>Cancelled</code> </p> </li> <li> <p> <code>Failed</code> </p> </li> <li> <p> <code>TimedOut</code> (this includes both Delivery and Execution time outs) </p> </li> <li> <p> <code>AccessDenied</code> </p> </li> <li> <p> <code>DeliveryTimedOut</code> </p> </li> <li> <p> <code>ExecutionTimedOut</code> </p> </li> <li> <p> <code>Undeliverable</code> </p> </li> <li> <p> <code>InvalidPlatform</code> </p> </li> <li> <p> <code>Terminated</code> </p> </li> </ul> </li> <li> <p> <b>DocumentName</b>: Specify name of the Amazon Web Services Systems Manager document (SSM document) for which you want to see command execution results. For example, specify <code>AWS-RunPatchBaseline</code> to see command executions that used this SSM document to perform security patching operations on managed nodes. </p> </li> <li> <p> <b>ExecutionStage</b>: Specify one of the following values (<code>ListCommands</code> operations only):</p> <ul> <li> <p> <code>Executing</code>: Returns a list of command executions that are currently still running.</p> </li> <li> <p> <code>Complete</code>: Returns a list of command executions that have already completed. </p> </li> </ul> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.description(
    "<p>Describes a command filter.</p> <note> <p>A managed node ID can't be specified when a command status is <code>Pending</code> because the command hasn't run on the node yet.</p> </note>",
  ),
)

export type CommandFilter = v.InferOutput<typeof CommandFilterSchema>

export const CommandFilterListSchema = v.pipe(
  v.array(CommandFilterSchema),
  v.minLength(1),
  v.maxLength(5),
)

export type CommandFilterList = v.InferOutput<typeof CommandFilterListSchema>

export const ListCommandInvocationsRequestSchema = v.partial(
  v.object({
    CommandId: v.intersect([
      CommandIdSchema,
      v.pipe(v.any(), v.description('(Optional) The invocations for a specific command ID.')),
    ]),
    InstanceId: v.intersect([
      InstanceIdSchema,
      v.pipe(
        v.any(),
        v.description('(Optional) The command execution details for a specific managed node ID.'),
      ),
    ]),
    MaxResults: v.intersect([
      CommandMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          '(Optional) The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '(Optional) The token for the next set of items to return. (You received this token from a previous call.)',
        ),
      ),
    ]),
    Filters: v.intersect([
      CommandFilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          '(Optional) One or more filters. Use a filter to return a more specific list of results.',
        ),
      ),
    ]),
    Details: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          '(Optional) If set this returns the response of the command executions and any command output. The default value is <code>false</code>. ',
        ),
      ),
    ]),
  }),
)

export type ListCommandInvocationsRequest = v.InferOutput<
  typeof ListCommandInvocationsRequestSchema
>

export const CommandStatusSchema = v.picklist([
  'Pending',
  'InProgress',
  'Success',
  'Cancelled',
  'Failed',
  'TimedOut',
  'Cancelling',
])

export type CommandStatus = v.InferOutput<typeof CommandStatusSchema>

export const TargetCountSchema = v.pipe(v.number(), v.integer())

export type TargetCount = v.InferOutput<typeof TargetCountSchema>

export const CompletedCountSchema = v.pipe(v.number(), v.integer())

export type CompletedCount = v.InferOutput<typeof CompletedCountSchema>

export const ErrorCountSchema = v.pipe(v.number(), v.integer())

export type ErrorCount = v.InferOutput<typeof ErrorCountSchema>

export const DeliveryTimedOutCountSchema = v.pipe(v.number(), v.integer())

export type DeliveryTimedOutCount = v.InferOutput<typeof DeliveryTimedOutCountSchema>

export const CommandSchema = v.pipe(
  v.partial(
    v.object({
      CommandId: v.intersect([
        CommandIdSchema,
        v.pipe(v.any(), v.description('A unique identifier for this command.')),
      ]),
      DocumentName: v.intersect([
        DocumentNameSchema,
        v.pipe(v.any(), v.description('The name of the document requested for execution.')),
      ]),
      DocumentVersion: v.intersect([
        DocumentVersionSchema,
        v.pipe(v.any(), v.description('The Systems Manager document (SSM document) version.')),
      ]),
      Comment: v.intersect([
        CommentSchema,
        v.pipe(
          v.any(),
          v.description(
            'User-specified information about the command, such as a brief description of what the command should do.',
          ),
        ),
      ]),
      ExpiresAfter: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'If a command expires, it changes status to <code>DeliveryTimedOut</code> for all invocations that have the status <code>InProgress</code>, <code>Pending</code>, or <code>Delayed</code>. <code>ExpiresAfter</code> is calculated based on the total timeout for the overall command. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/monitor-commands.html?icmpid=docs_ec2_console#monitor-about-status-timeouts">Understanding command timeout values</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
          ),
        ),
      ]),
      Parameters: v.intersect([
        ParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            'The parameter values to be inserted in the document when running the command.',
          ),
        ),
      ]),
      InstanceIds: v.intersect([
        InstanceIdListSchema,
        v.pipe(
          v.any(),
          v.description('The managed node IDs against which this command was requested.'),
        ),
      ]),
      Targets: v.intersect([
        TargetsSchema,
        v.pipe(
          v.any(),
          v.description(
            "An array of search criteria that targets managed nodes using a Key,Value combination that you specify. Targets is required if you don't provide one or more managed node IDs in the call.",
          ),
        ),
      ]),
      RequestedDateTime: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The date and time the command was requested.')),
      ]),
      Status: v.intersect([
        CommandStatusSchema,
        v.pipe(v.any(), v.description('The status of the command.')),
      ]),
      StatusDetails: v.intersect([
        StatusDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A detailed status of the command execution. <code>StatusDetails</code> includes more information than <code>Status</code> because it includes states resulting from error and concurrency control parameters. <code>StatusDetails</code> can show different results than Status. For more information about these statuses, see <a href=\"https://docs.aws.amazon.com/systems-manager/latest/userguide/monitor-commands.html\">Understanding command statuses</a> in the <i>Amazon Web Services Systems Manager User Guide</i>. StatusDetails can be one of the following values:</p> <ul> <li> <p>Pending: The command hasn't been sent to any managed nodes.</p> </li> <li> <p>In Progress: The command has been sent to at least one managed node but hasn't reached a final state on all managed nodes.</p> </li> <li> <p>Success: The command successfully ran on all invocations. This is a terminal state.</p> </li> <li> <p>Delivery Timed Out: The value of MaxErrors or more command invocations shows a status of Delivery Timed Out. This is a terminal state.</p> </li> <li> <p>Execution Timed Out: The value of MaxErrors or more command invocations shows a status of Execution Timed Out. This is a terminal state.</p> </li> <li> <p>Failed: The value of MaxErrors or more command invocations shows a status of Failed. This is a terminal state.</p> </li> <li> <p>Incomplete: The command was attempted on all managed nodes and one or more invocations doesn't have a value of Success but not enough invocations failed for the status to be Failed. This is a terminal state.</p> </li> <li> <p>Cancelled: The command was terminated before it was completed. This is a terminal state.</p> </li> <li> <p>Rate Exceeded: The number of managed nodes targeted by the command exceeded the account limit for pending invocations. The system has canceled the command before running it on any managed node. This is a terminal state.</p> </li> <li> <p>Delayed: The system attempted to send the command to the managed node but wasn't successful. The system retries again.</p> </li> </ul>",
          ),
        ),
      ]),
      OutputS3Region: v.intersect([
        S3RegionSchema,
        v.pipe(
          v.any(),
          v.description(
            '(Deprecated) You can no longer specify this parameter. The system ignores it. Instead, Systems Manager automatically determines the Amazon Web Services Region of the S3 bucket.',
          ),
        ),
      ]),
      OutputS3BucketName: v.intersect([
        S3BucketNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The S3 bucket where the responses to the command executions should be stored. This was requested when issuing the command.',
          ),
        ),
      ]),
      OutputS3KeyPrefix: v.intersect([
        S3KeyPrefixSchema,
        v.pipe(
          v.any(),
          v.description(
            'The S3 directory path inside the bucket where the responses to the command executions should be stored. This was requested when issuing the command.',
          ),
        ),
      ]),
      MaxConcurrency: v.intersect([
        MaxConcurrencySchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of managed nodes that are allowed to run the command at the same time. You can specify a number of managed nodes, such as 10, or a percentage of nodes, such as 10%. The default value is 50. For more information about how to use <code>MaxConcurrency</code>, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/run-command.html">Running commands using Systems Manager Run Command</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
          ),
        ),
      ]),
      MaxErrors: v.intersect([
        MaxErrorsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of errors allowed before the system stops sending the command to additional targets. You can specify a number of errors, such as 10, or a percentage or errors, such as 10%. The default value is <code>0</code>. For more information about how to use <code>MaxErrors</code>, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/run-command.html">Running commands using Systems Manager Run Command</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
          ),
        ),
      ]),
      TargetCount: v.intersect([
        TargetCountSchema,
        v.pipe(v.any(), v.description('The number of targets for the command.')),
      ]),
      CompletedCount: v.intersect([
        CompletedCountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of targets for which the command invocation reached a terminal state. Terminal states include the following: Success, Failed, Execution Timed Out, Delivery Timed Out, Cancelled, Terminated, or Undeliverable.',
          ),
        ),
      ]),
      ErrorCount: v.intersect([
        ErrorCountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of targets for which the status is Failed or Execution Timed Out.',
          ),
        ),
      ]),
      DeliveryTimedOutCount: v.intersect([
        DeliveryTimedOutCountSchema,
        v.pipe(
          v.any(),
          v.description('The number of targets for which the status is Delivery Timed Out.'),
        ),
      ]),
      ServiceRole: v.intersect([
        ServiceRoleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Identity and Access Management (IAM) service role that Run Command, a capability of Amazon Web Services Systems Manager, uses to act on your behalf when sending notifications about command status changes. ',
          ),
        ),
      ]),
      NotificationConfig: v.intersect([
        NotificationConfigSchema,
        v.pipe(
          v.any(),
          v.description('Configurations for sending notifications about command status changes. '),
        ),
      ]),
      CloudWatchOutputConfig: v.intersect([
        CloudWatchOutputConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Amazon CloudWatch Logs information where you want Amazon Web Services Systems Manager to send the command output.',
          ),
        ),
      ]),
      TimeoutSeconds: v.intersect([
        TimeoutSecondsSchema,
        v.pipe(
          v.any(),
          v.description('The <code>TimeoutSeconds</code> value specified for a command.'),
        ),
      ]),
      AlarmConfiguration: v.intersect([
        AlarmConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The details for the CloudWatch alarm applied to your command.'),
        ),
      ]),
      TriggeredAlarms: v.intersect([
        AlarmStateInformationListSchema,
        v.pipe(v.any(), v.description('The CloudWatch alarm that was invoked by the command.')),
      ]),
    }),
  ),
  v.description('Describes a command request.'),
)

export type Command = v.InferOutput<typeof CommandSchema>

export const CommandListSchema = v.array(CommandSchema)

export type CommandList = v.InferOutput<typeof CommandListSchema>

export const ListCommandsResultSchema = v.partial(
  v.object({
    Commands: v.intersect([
      CommandListSchema,
      v.pipe(v.any(), v.description('(Optional) The list of commands requested by the user. ')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '(Optional) The token for the next set of items to return. (You received this token from a previous call.)',
        ),
      ),
    ]),
  }),
)

export type ListCommandsResult = v.InferOutput<typeof ListCommandsResultSchema>

export const ListCommandsRequestSchema = v.partial(
  v.object({
    CommandId: v.intersect([
      CommandIdSchema,
      v.pipe(v.any(), v.description('(Optional) If provided, lists only the specified command.')),
    ]),
    InstanceId: v.intersect([
      InstanceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>(Optional) Lists commands issued against this managed node ID.</p> <note> <p>You can't specify a managed node ID in the same command that you specify <code>Status</code> = <code>Pending</code>. This is because the command hasn't reached the managed node yet.</p> </note>",
        ),
      ),
    ]),
    MaxResults: v.intersect([
      CommandMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          '(Optional) The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '(Optional) The token for the next set of items to return. (You received this token from a previous call.)',
        ),
      ),
    ]),
    Filters: v.intersect([
      CommandFilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          '(Optional) One or more filters. Use a filter to return a more specific list of results. ',
        ),
      ),
    ]),
  }),
)

export type ListCommandsRequest = v.InferOutput<typeof ListCommandsRequestSchema>

export const ComplianceTypeNameSchema = v.pipe(
  v.string(),
  v.regex(/[A-Za-z0-9_\-]\w+|Custom:[a-zA-Z0-9_\-]\w+/),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type ComplianceTypeName = v.InferOutput<typeof ComplianceTypeNameSchema>

export const ComplianceResourceTypeSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(50),
)

export type ComplianceResourceType = v.InferOutput<typeof ComplianceResourceTypeSchema>

export const ComplianceResourceIdSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type ComplianceResourceId = v.InferOutput<typeof ComplianceResourceIdSchema>

export const ComplianceItemIdSchema = v.string()

export type ComplianceItemId = v.InferOutput<typeof ComplianceItemIdSchema>

export const ComplianceItemTitleSchema = v.pipe(v.string(), v.maxCodePoints(500))

export type ComplianceItemTitle = v.InferOutput<typeof ComplianceItemTitleSchema>

export const ComplianceStatusSchema = v.picklist(['COMPLIANT', 'NON_COMPLIANT'])

export type ComplianceStatus = v.InferOutput<typeof ComplianceStatusSchema>

export const ComplianceSeveritySchema = v.picklist([
  'CRITICAL',
  'HIGH',
  'MEDIUM',
  'LOW',
  'INFORMATIONAL',
  'UNSPECIFIED',
])

export type ComplianceSeverity = v.InferOutput<typeof ComplianceSeveritySchema>

export const ComplianceExecutionIdSchema = v.pipe(v.string(), v.maxCodePoints(100))

export type ComplianceExecutionId = v.InferOutput<typeof ComplianceExecutionIdSchema>

export const ComplianceExecutionTypeSchema = v.pipe(v.string(), v.maxCodePoints(50))

export type ComplianceExecutionType = v.InferOutput<typeof ComplianceExecutionTypeSchema>

export const ComplianceExecutionSummarySchema = v.pipe(
  v.object({
    ExecutionTime: v.intersect([
      DateTimeSchema,
      v.pipe(
        v.any(),
        v.description(
          "The time the execution ran as a datetime object that is saved in the following format: yyyy-MM-dd'T'HH:mm:ss'Z'.",
        ),
      ),
    ]),
    ExecutionId: v.optional(
      v.intersect([
        ComplianceExecutionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'An ID created by the system when <code>PutComplianceItems</code> was called. For example, <code>CommandID</code> is a valid execution ID. You can use this ID in subsequent calls.',
          ),
        ),
      ]),
    ),
    ExecutionType: v.optional(
      v.intersect([
        ComplianceExecutionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of execution. For example, <code>Command</code> is a valid execution type.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    "A summary of the call execution that includes an execution ID, the type of execution (for example, <code>Command</code>), and the date/time of the execution using a datetime object that is saved in the following format: yyyy-MM-dd'T'HH:mm:ss'Z'.",
  ),
)

export type ComplianceExecutionSummary = v.InferOutput<typeof ComplianceExecutionSummarySchema>

export const ComplianceItemDetailsSchema = v.record(v.string(), AttributeValueSchema)

export type ComplianceItemDetails = v.InferOutput<typeof ComplianceItemDetailsSchema>

export const ComplianceItemSchema = v.pipe(
  v.partial(
    v.object({
      ComplianceType: v.intersect([
        ComplianceTypeNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The compliance type. For example, Association (for a State Manager association), Patch, or Custom:<code>string</code> are all valid compliance types.',
          ),
        ),
      ]),
      ResourceType: v.intersect([
        ComplianceResourceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of resource. <code>ManagedInstance</code> is currently the only supported resource type.',
          ),
        ),
      ]),
      ResourceId: v.intersect([
        ComplianceResourceIdSchema,
        v.pipe(
          v.any(),
          v.description('An ID for the resource. For a managed node, this is the node ID.'),
        ),
      ]),
      Id: v.intersect([
        ComplianceItemIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'An ID for the compliance item. For example, if the compliance item is a Windows patch, the ID could be the number of the KB article; for example: KB4010320.',
          ),
        ),
      ]),
      Title: v.intersect([
        ComplianceItemTitleSchema,
        v.pipe(
          v.any(),
          v.description(
            'A title for the compliance item. For example, if the compliance item is a Windows patch, the title could be the title of the KB article for the patch; for example: Security Update for Active Directory Federation Services.',
          ),
        ),
      ]),
      Status: v.intersect([
        ComplianceStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "The status of the compliance item. An item is either COMPLIANT, NON_COMPLIANT, or an empty string (for Windows patches that aren't applicable).",
          ),
        ),
      ]),
      Severity: v.intersect([
        ComplianceSeveritySchema,
        v.pipe(
          v.any(),
          v.description(
            'The severity of the compliance status. Severity can be one of the following: Critical, High, Medium, Low, Informational, Unspecified.',
          ),
        ),
      ]),
      ExecutionSummary: v.intersect([
        ComplianceExecutionSummarySchema,
        v.pipe(
          v.any(),
          v.description(
            'A summary for the compliance item. The summary includes an execution ID, the execution type (for example, command), and the execution time.',
          ),
        ),
      ]),
      Details: v.intersect([
        ComplianceItemDetailsSchema,
        v.pipe(v.any(), v.description('A "Key": "Value" tag combination for the compliance item.')),
      ]),
    }),
  ),
  v.description(
    'Information about the compliance as defined by the resource type. For example, for a patch resource type, <code>Items</code> includes information about the PatchSeverity, Classification, and so on.',
  ),
)

export type ComplianceItem = v.InferOutput<typeof ComplianceItemSchema>

export const ComplianceItemListSchema = v.array(ComplianceItemSchema)

export type ComplianceItemList = v.InferOutput<typeof ComplianceItemListSchema>

export const ListComplianceItemsResultSchema = v.partial(
  v.object({
    ComplianceItems: v.intersect([
      ComplianceItemListSchema,
      v.pipe(
        v.any(),
        v.description('A list of compliance information for the specified resource ID. '),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. Use this token to get the next set of results.',
        ),
      ),
    ]),
  }),
)

export type ListComplianceItemsResult = v.InferOutput<typeof ListComplianceItemsResultSchema>

export const ComplianceStringFilterKeySchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(200),
)

export type ComplianceStringFilterKey = v.InferOutput<typeof ComplianceStringFilterKeySchema>

export const ComplianceFilterValueSchema = v.string()

export type ComplianceFilterValue = v.InferOutput<typeof ComplianceFilterValueSchema>

export const ComplianceStringFilterValueListSchema = v.pipe(
  v.array(ComplianceFilterValueSchema),
  v.minLength(1),
  v.maxLength(20),
)

export type ComplianceStringFilterValueList = v.InferOutput<
  typeof ComplianceStringFilterValueListSchema
>

export const ComplianceQueryOperatorTypeSchema = v.picklist([
  'EQUAL',
  'NOT_EQUAL',
  'BEGIN_WITH',
  'LESS_THAN',
  'GREATER_THAN',
])

export type ComplianceQueryOperatorType = v.InferOutput<typeof ComplianceQueryOperatorTypeSchema>

export const ComplianceStringFilterSchema = v.pipe(
  v.partial(
    v.object({
      Key: v.intersect([
        ComplianceStringFilterKeySchema,
        v.pipe(v.any(), v.description('The name of the filter.')),
      ]),
      Values: v.intersect([
        ComplianceStringFilterValueListSchema,
        v.pipe(v.any(), v.description('The value for which to search.')),
      ]),
      Type: v.intersect([
        ComplianceQueryOperatorTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of comparison that should be performed for the value: Equal, NotEqual, BeginWith, LessThan, or GreaterThan.',
          ),
        ),
      ]),
    }),
  ),
  v.description('One or more filters. Use a filter to return a more specific list of results.'),
)

export type ComplianceStringFilter = v.InferOutput<typeof ComplianceStringFilterSchema>

export const ComplianceStringFilterListSchema = v.array(ComplianceStringFilterSchema)

export type ComplianceStringFilterList = v.InferOutput<typeof ComplianceStringFilterListSchema>

export const ComplianceResourceIdListSchema = v.pipe(
  v.array(ComplianceResourceIdSchema),
  v.minLength(1),
)

export type ComplianceResourceIdList = v.InferOutput<typeof ComplianceResourceIdListSchema>

export const ComplianceResourceTypeListSchema = v.pipe(
  v.array(ComplianceResourceTypeSchema),
  v.minLength(1),
)

export type ComplianceResourceTypeList = v.InferOutput<typeof ComplianceResourceTypeListSchema>

export const ListComplianceItemsRequestSchema = v.partial(
  v.object({
    Filters: v.intersect([
      ComplianceStringFilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          'One or more compliance filters. Use a filter to return a more specific list of results.',
        ),
      ),
    ]),
    ResourceIds: v.intersect([
      ComplianceResourceIdListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID for the resources from which to get compliance information. Currently, you can only specify one resource ID.',
        ),
      ),
    ]),
    ResourceTypes: v.intersect([
      ComplianceResourceTypeListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of resource from which to get compliance information. Currently, the only supported resource type is <code>ManagedInstance</code>.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('A token to start the list. Use this token to get the next set of results. '),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        ),
      ),
    ]),
  }),
)

export type ListComplianceItemsRequest = v.InferOutput<typeof ListComplianceItemsRequestSchema>

export const ComplianceSummaryCountSchema = v.pipe(v.number(), v.integer())

export type ComplianceSummaryCount = v.InferOutput<typeof ComplianceSummaryCountSchema>

export const SeveritySummarySchema = v.pipe(
  v.partial(
    v.object({
      CriticalCount: v.intersect([
        ComplianceSummaryCountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of resources or compliance items that have a severity level of <code>Critical</code>. Critical severity is determined by the organization that published the compliance items.',
          ),
        ),
      ]),
      HighCount: v.intersect([
        ComplianceSummaryCountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of resources or compliance items that have a severity level of high. High severity is determined by the organization that published the compliance items.',
          ),
        ),
      ]),
      MediumCount: v.intersect([
        ComplianceSummaryCountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of resources or compliance items that have a severity level of medium. Medium severity is determined by the organization that published the compliance items.',
          ),
        ),
      ]),
      LowCount: v.intersect([
        ComplianceSummaryCountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of resources or compliance items that have a severity level of low. Low severity is determined by the organization that published the compliance items.',
          ),
        ),
      ]),
      InformationalCount: v.intersect([
        ComplianceSummaryCountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of resources or compliance items that have a severity level of informational. Informational severity is determined by the organization that published the compliance items.',
          ),
        ),
      ]),
      UnspecifiedCount: v.intersect([
        ComplianceSummaryCountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of resources or compliance items that have a severity level of unspecified. Unspecified severity is determined by the organization that published the compliance items.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The number of managed nodes found for each patch severity level defined in the request filter.',
  ),
)

export type SeveritySummary = v.InferOutput<typeof SeveritySummarySchema>

export const CompliantSummarySchema = v.pipe(
  v.partial(
    v.object({
      CompliantCount: v.intersect([
        ComplianceSummaryCountSchema,
        v.pipe(v.any(), v.description('The total number of resources that are compliant.')),
      ]),
      SeveritySummary: v.intersect([
        SeveritySummarySchema,
        v.pipe(v.any(), v.description('A summary of the compliance severity by compliance type.')),
      ]),
    }),
  ),
  v.description(
    'A summary of resources that are compliant. The summary is organized according to the resource count for each compliance type.',
  ),
)

export type CompliantSummary = v.InferOutput<typeof CompliantSummarySchema>

export const NonCompliantSummarySchema = v.pipe(
  v.partial(
    v.object({
      NonCompliantCount: v.intersect([
        ComplianceSummaryCountSchema,
        v.pipe(
          v.any(),
          v.description("The total number of compliance items that aren't compliant."),
        ),
      ]),
      SeveritySummary: v.intersect([
        SeveritySummarySchema,
        v.pipe(
          v.any(),
          v.description('A summary of the non-compliance severity by compliance type'),
        ),
      ]),
    }),
  ),
  v.description(
    "A summary of resources that aren't compliant. The summary is organized according to resource type.",
  ),
)

export type NonCompliantSummary = v.InferOutput<typeof NonCompliantSummarySchema>

export const ComplianceSummaryItemSchema = v.pipe(
  v.partial(
    v.object({
      ComplianceType: v.intersect([
        ComplianceTypeNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of compliance item. For example, the compliance type can be Association, Patch, or Custom:string.',
          ),
        ),
      ]),
      CompliantSummary: v.intersect([
        CompliantSummarySchema,
        v.pipe(
          v.any(),
          v.description('A list of COMPLIANT items for the specified compliance type.'),
        ),
      ]),
      NonCompliantSummary: v.intersect([
        NonCompliantSummarySchema,
        v.pipe(
          v.any(),
          v.description('A list of NON_COMPLIANT items for the specified compliance type.'),
        ),
      ]),
    }),
  ),
  v.description('A summary of compliance information by compliance type.'),
)

export type ComplianceSummaryItem = v.InferOutput<typeof ComplianceSummaryItemSchema>

export const ComplianceSummaryItemListSchema = v.array(ComplianceSummaryItemSchema)

export type ComplianceSummaryItemList = v.InferOutput<typeof ComplianceSummaryItemListSchema>

export const ListComplianceSummariesResultSchema = v.partial(
  v.object({
    ComplianceSummaryItems: v.intersect([
      ComplianceSummaryItemListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of compliant and non-compliant summary counts based on compliance types. For example, this call returns State Manager associations, patches, or custom compliance types according to the filter criteria that you specified.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. Use this token to get the next set of results.',
        ),
      ),
    ]),
  }),
)

export type ListComplianceSummariesResult = v.InferOutput<
  typeof ListComplianceSummariesResultSchema
>

export const ListComplianceSummariesRequestSchema = v.partial(
  v.object({
    Filters: v.intersect([
      ComplianceStringFilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          'One or more compliance or inventory filters. Use a filter to return a more specific list of results.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('A token to start the list. Use this token to get the next set of results. '),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return for this call. Currently, you can specify null or 50. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        ),
      ),
    ]),
  }),
)

export type ListComplianceSummariesRequest = v.InferOutput<
  typeof ListComplianceSummariesRequestSchema
>

export const DocumentReviewCommentTypeSchema = v.literal('Comment')

export type DocumentReviewCommentType = v.InferOutput<typeof DocumentReviewCommentTypeSchema>

export const DocumentReviewCommentSchema = v.pipe(
  v.string(),
  v.regex(/^(?!\s*$).+/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type DocumentReviewComment = v.InferOutput<typeof DocumentReviewCommentSchema>

export const DocumentReviewCommentSourceSchema = v.pipe(
  v.partial(
    v.object({
      Type: v.intersect([
        DocumentReviewCommentTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of information added to a review request. Currently, only the value <code>Comment</code> is supported.',
          ),
        ),
      ]),
      Content: v.intersect([
        DocumentReviewCommentSchema,
        v.pipe(
          v.any(),
          v.description(
            'The content of a comment entered by a user who requests a review of a new document version, or who reviews the new version.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about comments added to a document review request.'),
)

export type DocumentReviewCommentSource = v.InferOutput<typeof DocumentReviewCommentSourceSchema>

export const DocumentReviewCommentListSchema = v.pipe(
  v.array(DocumentReviewCommentSourceSchema),
  v.minLength(0),
  v.maxLength(1),
)

export type DocumentReviewCommentList = v.InferOutput<typeof DocumentReviewCommentListSchema>

export const DocumentReviewerResponseSourceSchema = v.pipe(
  v.partial(
    v.object({
      CreateTime: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time that a reviewer entered a response to a document review request.',
          ),
        ),
      ]),
      UpdatedTime: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time that a reviewer last updated a response to a document review request.',
          ),
        ),
      ]),
      ReviewStatus: v.intersect([
        ReviewStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The current review status of a new custom SSM document created by a member of your organization, or of the latest version of an existing SSM document.</p> <p>Only one version of a document can be in the APPROVED state at a time. When a new version is approved, the status of the previous version changes to REJECTED.</p> <p>Only one version of a document can be in review, or PENDING, at a time.</p>',
          ),
        ),
      ]),
      Comment: v.intersect([
        DocumentReviewCommentListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The comment entered by a reviewer as part of their document review response.',
          ),
        ),
      ]),
      Reviewer: v.intersect([
        ReviewerSchema,
        v.pipe(
          v.any(),
          v.description('The user in your organization assigned to review a document request.'),
        ),
      ]),
    }),
  ),
  v.description("Information about a reviewer's response to a document review request."),
)

export type DocumentReviewerResponseSource = v.InferOutput<
  typeof DocumentReviewerResponseSourceSchema
>

export const DocumentReviewerResponseListSchema = v.array(DocumentReviewerResponseSourceSchema)

export type DocumentReviewerResponseList = v.InferOutput<typeof DocumentReviewerResponseListSchema>

export const DocumentMetadataResponseInfoSchema = v.pipe(
  v.partial(
    v.object({
      ReviewerResponse: v.intersect([
        DocumentReviewerResponseListSchema,
        v.pipe(
          v.any(),
          v.description("Details about a reviewer's response to a document review request."),
        ),
      ]),
    }),
  ),
  v.description('Details about the response to a document review request.'),
)

export type DocumentMetadataResponseInfo = v.InferOutput<typeof DocumentMetadataResponseInfoSchema>

export const ListDocumentMetadataHistoryResponseSchema = v.partial(
  v.object({
    Name: v.intersect([
      DocumentNameSchema,
      v.pipe(v.any(), v.description('The name of the change template.')),
    ]),
    DocumentVersion: v.intersect([
      DocumentVersionSchema,
      v.pipe(v.any(), v.description('The version of the change template.')),
    ]),
    Author: v.intersect([
      DocumentAuthorSchema,
      v.pipe(
        v.any(),
        v.description(
          'The user ID of the person in the organization who requested the review of the change template.',
        ),
      ),
    ]),
    Metadata: v.intersect([
      DocumentMetadataResponseInfoSchema,
      v.pipe(
        v.any(),
        v.description('Information about the response to the change template approval request.'),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        ),
      ),
    ]),
  }),
)

export type ListDocumentMetadataHistoryResponse = v.InferOutput<
  typeof ListDocumentMetadataHistoryResponseSchema
>

export const DocumentMetadataEnumSchema = v.literal('DocumentReviews')

export type DocumentMetadataEnum = v.InferOutput<typeof DocumentMetadataEnumSchema>

export const ListDocumentMetadataHistoryRequestSchema = v.object({
  Name: v.intersect([
    DocumentNameSchema,
    v.pipe(v.any(), v.description('The name of the change template.')),
  ]),
  DocumentVersion: v.optional(
    v.intersect([
      DocumentVersionSchema,
      v.pipe(v.any(), v.description('The version of the change template.')),
    ]),
  ),
  Metadata: v.intersect([
    DocumentMetadataEnumSchema,
    v.pipe(
      v.any(),
      v.description(
        'The type of data for which details are being requested. Currently, the only supported value is <code>DocumentReviews</code>.',
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. (You received this token from a previous call.)',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        ),
      ),
    ]),
  ),
})

export type ListDocumentMetadataHistoryRequest = v.InferOutput<
  typeof ListDocumentMetadataHistoryRequestSchema
>

export const DocumentVersionInfoSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([DocumentNameSchema, v.pipe(v.any(), v.description('The document name.'))]),
      DisplayName: v.intersect([
        DocumentDisplayNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The friendly name of the SSM document. This value can differ for each version of the document. If you want to update this value, see <a>UpdateDocument</a>.',
          ),
        ),
      ]),
      DocumentVersion: v.intersect([
        DocumentVersionSchema,
        v.pipe(v.any(), v.description('The document version.')),
      ]),
      VersionName: v.intersect([
        DocumentVersionNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version of the artifact associated with the document. For example, "Release 12, Update 6". This value is unique across all versions of a document, and can\'t be changed.',
          ),
        ),
      ]),
      CreatedDate: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The date the document was created.')),
      ]),
      IsDefaultVersion: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('An identifier for the default version of the document.')),
      ]),
      DocumentFormat: v.intersect([
        DocumentFormatSchema,
        v.pipe(v.any(), v.description('The document format, either JSON or YAML.')),
      ]),
      Status: v.intersect([
        DocumentStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the SSM document, such as <code>Creating</code>, <code>Active</code>, <code>Failed</code>, and <code>Deleting</code>.',
          ),
        ),
      ]),
      StatusInformation: v.intersect([
        DocumentStatusInformationSchema,
        v.pipe(
          v.any(),
          v.description(
            'A message returned by Amazon Web Services Systems Manager that explains the <code>Status</code> value. For example, a <code>Failed</code> status might be explained by the <code>StatusInformation</code> message, "The specified S3 bucket doesn\'t exist. Verify that the URL of the S3 bucket is correct."',
          ),
        ),
      ]),
      ReviewStatus: v.intersect([
        ReviewStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current status of the approval review for the latest version of the document.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Version information about the document.'),
)

export type DocumentVersionInfo = v.InferOutput<typeof DocumentVersionInfoSchema>

export const DocumentVersionListSchema = v.pipe(v.array(DocumentVersionInfoSchema), v.minLength(1))

export type DocumentVersionList = v.InferOutput<typeof DocumentVersionListSchema>

export const ListDocumentVersionsResultSchema = v.partial(
  v.object({
    DocumentVersions: v.intersect([
      DocumentVersionListSchema,
      v.pipe(v.any(), v.description('The document versions.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        ),
      ),
    ]),
  }),
)

export type ListDocumentVersionsResult = v.InferOutput<typeof ListDocumentVersionsResultSchema>

export const ListDocumentVersionsRequestSchema = v.object({
  Name: v.intersect([
    DocumentARNSchema,
    v.pipe(
      v.any(),
      v.description('The name of the document. You can specify an Amazon Resource Name (ARN).'),
    ),
  ]),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. (You received this token from a previous call.)',
        ),
      ),
    ]),
  ),
})

export type ListDocumentVersionsRequest = v.InferOutput<typeof ListDocumentVersionsRequestSchema>

export const DocumentIdentifierSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        DocumentARNSchema,
        v.pipe(v.any(), v.description('The name of the SSM document.')),
      ]),
      CreatedDate: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The date the SSM document was created.')),
      ]),
      DisplayName: v.intersect([
        DocumentDisplayNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional field where you can specify a friendly name for the SSM document. This value can differ for each version of the document. If you want to update this value, see <a>UpdateDocument</a>.',
          ),
        ),
      ]),
      Owner: v.intersect([
        DocumentOwnerSchema,
        v.pipe(v.any(), v.description('The Amazon Web Services user that created the document.')),
      ]),
      VersionName: v.intersect([
        DocumentVersionNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional field specifying the version of the artifact associated with the document. For example, "Release 12, Update 6". This value is unique across all versions of a document, and can\'t be changed.',
          ),
        ),
      ]),
      PlatformTypes: v.intersect([
        PlatformTypeListSchema,
        v.pipe(v.any(), v.description('The operating system platform. ')),
      ]),
      DocumentVersion: v.intersect([
        DocumentVersionSchema,
        v.pipe(v.any(), v.description('The document version.')),
      ]),
      DocumentType: v.intersect([
        DocumentTypeSchema,
        v.pipe(v.any(), v.description('The document type.')),
      ]),
      SchemaVersion: v.intersect([
        DocumentSchemaVersionSchema,
        v.pipe(v.any(), v.description('The schema version.')),
      ]),
      DocumentFormat: v.intersect([
        DocumentFormatSchema,
        v.pipe(v.any(), v.description('The document format, either JSON or YAML.')),
      ]),
      TargetType: v.intersect([
        TargetTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The target type which defines the kinds of resources the document can run on. For example, <code>/AWS::EC2::Instance</code>. For a list of valid resource types, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services resource and property types reference</a> in the <i>CloudFormation User Guide</i>. ',
          ),
        ),
      ]),
      Tags: v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description('The tags, or metadata, that have been applied to the document.'),
        ),
      ]),
      Requires: v.intersect([
        DocumentRequiresListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of SSM documents required by a document. For example, an <code>ApplicationConfiguration</code> document requires an <code>ApplicationConfigurationSchema</code> document.',
          ),
        ),
      ]),
      ReviewStatus: v.intersect([
        ReviewStatusSchema,
        v.pipe(v.any(), v.description('The current status of a document review.')),
      ]),
      Author: v.intersect([
        DocumentAuthorSchema,
        v.pipe(v.any(), v.description('The user in your organization who created the document.')),
      ]),
    }),
  ),
  v.description('Describes the name of a SSM document.'),
)

export type DocumentIdentifier = v.InferOutput<typeof DocumentIdentifierSchema>

export const DocumentIdentifierListSchema = v.array(DocumentIdentifierSchema)

export type DocumentIdentifierList = v.InferOutput<typeof DocumentIdentifierListSchema>

export const ListDocumentsResultSchema = v.partial(
  v.object({
    DocumentIdentifiers: v.intersect([
      DocumentIdentifierListSchema,
      v.pipe(v.any(), v.description('The names of the SSM documents.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        ),
      ),
    ]),
  }),
)

export type ListDocumentsResult = v.InferOutput<typeof ListDocumentsResultSchema>

export const DocumentFilterKeySchema = v.picklist([
  'Name',
  'Owner',
  'PlatformTypes',
  'DocumentType',
])

export type DocumentFilterKey = v.InferOutput<typeof DocumentFilterKeySchema>

export const DocumentFilterValueSchema = v.pipe(v.string(), v.minCodePoints(1))

export type DocumentFilterValue = v.InferOutput<typeof DocumentFilterValueSchema>

export const DocumentFilterSchema = v.pipe(
  v.object({
    key: v.intersect([
      DocumentFilterKeySchema,
      v.pipe(v.any(), v.description('The name of the filter.')),
    ]),
    value: v.intersect([
      DocumentFilterValueSchema,
      v.pipe(v.any(), v.description('The value of the filter.')),
    ]),
  }),
  v.description('This data type is deprecated. Instead, use <a>DocumentKeyValuesFilter</a>.'),
)

export type DocumentFilter = v.InferOutput<typeof DocumentFilterSchema>

export const DocumentFilterListSchema = v.pipe(v.array(DocumentFilterSchema), v.minLength(1))

export type DocumentFilterList = v.InferOutput<typeof DocumentFilterListSchema>

export const DocumentKeyValuesFilterKeySchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type DocumentKeyValuesFilterKey = v.InferOutput<typeof DocumentKeyValuesFilterKeySchema>

export const DocumentKeyValuesFilterValueSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type DocumentKeyValuesFilterValue = v.InferOutput<typeof DocumentKeyValuesFilterValueSchema>

export const DocumentKeyValuesFilterValuesSchema = v.array(DocumentKeyValuesFilterValueSchema)

export type DocumentKeyValuesFilterValues = v.InferOutput<
  typeof DocumentKeyValuesFilterValuesSchema
>

export const DocumentKeyValuesFilterSchema = v.pipe(
  v.partial(
    v.object({
      Key: v.intersect([
        DocumentKeyValuesFilterKeySchema,
        v.pipe(v.any(), v.description('The name of the filter key.')),
      ]),
      Values: v.intersect([
        DocumentKeyValuesFilterValuesSchema,
        v.pipe(v.any(), v.description('The value for the filter key.')),
      ]),
    }),
  ),
  v.description(
    '<p>One or more filters. Use a filter to return a more specific list of documents.</p> <p>For keys, you can specify one or more tags that have been applied to a document. </p> <p>You can also use Amazon Web Services-provided keys, some of which have specific allowed values. These keys and their associated values are as follows:</p> <dl> <dt>DocumentType</dt> <dd> <ul> <li> <p> <code>ApplicationConfiguration</code> </p> </li> <li> <p> <code>ApplicationConfigurationSchema</code> </p> </li> <li> <p> <code>Automation</code> </p> </li> <li> <p> <code>ChangeCalendar</code> </p> </li> <li> <p> <code>Command</code> </p> </li> <li> <p> <code>Package</code> </p> </li> <li> <p> <code>Policy</code> </p> </li> <li> <p> <code>Session</code> </p> </li> </ul> </dd> <dt>Owner</dt> <dd> <p>Note that only one <code>Owner</code> can be specified in a request. For example: <code>Key=Owner,Values=Self</code>.</p> <ul> <li> <p> <code>Amazon</code> </p> </li> <li> <p> <code>Private</code> </p> </li> <li> <p> <code>Public</code> </p> </li> <li> <p> <code>Self</code> </p> </li> <li> <p> <code>ThirdParty</code> </p> </li> </ul> </dd> <dt>PlatformTypes</dt> <dd> <ul> <li> <p> <code>Linux</code> </p> </li> <li> <p> <code>Windows</code> </p> </li> </ul> </dd> </dl> <p> <code>Name</code> is another Amazon Web Services-provided key. If you use <code>Name</code> as a key, you can use a name prefix to return a list of documents. For example, in the Amazon Web Services CLI, to return a list of all documents that begin with <code>Te</code>, run the following command:</p> <p> <code>aws ssm list-documents --filters Key=Name,Values=Te</code> </p> <p>You can also use the <code>TargetType</code> Amazon Web Services-provided key. For a list of valid resource type values that can be used with this key, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services resource and property types reference</a> in the <i>CloudFormation User Guide</i>.</p> <p>If you specify more than two keys, only documents that are identified by all the tags are returned in the results. If you specify more than two values for a key, documents that are identified by any of the values are returned in the results.</p> <p>To specify a custom key-value pair, use the format <code>Key=tag:tagName,Values=valueName</code>.</p> <p>For example, if you created a key called region and are using the Amazon Web Services CLI to call the <code>list-documents</code> command: </p> <p> <code>aws ssm list-documents --filters Key=tag:region,Values=east,west Key=Owner,Values=Self</code> </p>',
  ),
)

export type DocumentKeyValuesFilter = v.InferOutput<typeof DocumentKeyValuesFilterSchema>

export const DocumentKeyValuesFilterListSchema = v.pipe(
  v.array(DocumentKeyValuesFilterSchema),
  v.minLength(0),
  v.maxLength(6),
)

export type DocumentKeyValuesFilterList = v.InferOutput<typeof DocumentKeyValuesFilterListSchema>

export const ListDocumentsRequestSchema = v.partial(
  v.object({
    DocumentFilterList: v.intersect([
      DocumentFilterListSchema,
      v.pipe(
        v.any(),
        v.description('This data type is deprecated. Instead, use <code>Filters</code>.'),
      ),
    ]),
    Filters: v.intersect([
      DocumentKeyValuesFilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>One or more <code>DocumentKeyValuesFilter</code> objects. Use a filter to return a more specific list of results. For keys, you can specify one or more key-value pair tags that have been applied to a document. Other valid keys include <code>Owner</code>, <code>Name</code>, <code>PlatformTypes</code>, <code>DocumentType</code>, and <code>TargetType</code>. For example, to return documents you own use <code>Key=Owner,Values=Self</code>. To specify a custom key-value pair, use the format <code>Key=tag:tagName,Values=valueName</code>.</p> <note> <p>This API operation only supports filtering documents by using a single tag key and one or more tag values. For example: <code>Key=tag:tagName,Values=valueName1,valueName2</code> </p> </note>',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. (You received this token from a previous call.)',
        ),
      ),
    ]),
  }),
)

export type ListDocumentsRequest = v.InferOutput<typeof ListDocumentsRequestSchema>

export const ListInventoryEntriesResultSchema = v.partial(
  v.object({
    TypeName: v.intersect([
      InventoryItemTypeNameSchema,
      v.pipe(v.any(), v.description('The type of inventory item returned by the request.')),
    ]),
    InstanceId: v.intersect([
      InstanceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The managed node ID targeted by the request to query inventory information.',
        ),
      ),
    ]),
    SchemaVersion: v.intersect([
      InventoryItemSchemaVersionSchema,
      v.pipe(v.any(), v.description('The inventory schema version used by the managed node(s).')),
    ]),
    CaptureTime: v.intersect([
      InventoryItemCaptureTimeSchema,
      v.pipe(
        v.any(),
        v.description('The time that inventory information was collected for the managed node(s).'),
      ),
    ]),
    Entries: v.intersect([
      InventoryItemEntryListSchema,
      v.pipe(v.any(), v.description('A list of inventory items on the managed node(s).')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        ),
      ),
    ]),
  }),
)

export type ListInventoryEntriesResult = v.InferOutput<typeof ListInventoryEntriesResultSchema>

export const ListInventoryEntriesRequestSchema = v.object({
  InstanceId: v.intersect([
    InstanceIdSchema,
    v.pipe(v.any(), v.description('The managed node ID for which you want inventory information.')),
  ]),
  TypeName: v.intersect([
    InventoryItemTypeNameSchema,
    v.pipe(v.any(), v.description('The type of inventory item for which you want information.')),
  ]),
  Filters: v.optional(
    v.intersect([
      InventoryFilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          'One or more filters. Use a filter to return a more specific list of results.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. (You received this token from a previous call.)',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        ),
      ),
    ]),
  ),
})

export type ListInventoryEntriesRequest = v.InferOutput<typeof ListInventoryEntriesRequestSchema>

export const OpsItemIdentitySchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the IAM entity that created the OpsItem event.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about the user or resource that created an OpsItem event.'),
)

export type OpsItemIdentity = v.InferOutput<typeof OpsItemIdentitySchema>

export const OpsItemEventSummarySchema = v.pipe(
  v.partial(
    v.object({
      OpsItemId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the OpsItem.')),
      ]),
      EventId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the OpsItem event.')),
      ]),
      Source: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The source of the OpsItem event.')),
      ]),
      DetailType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The type of information provided as a detail.')),
      ]),
      Detail: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Specific information about the OpsItem event.')),
      ]),
      CreatedBy: v.intersect([
        OpsItemIdentitySchema,
        v.pipe(
          v.any(),
          v.description('Information about the user or resource that created the OpsItem event.'),
        ),
      ]),
      CreatedTime: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The date and time the OpsItem event was created.')),
      ]),
    }),
  ),
  v.description(
    'Summary information about an OpsItem event or that associated an OpsItem with a related item.',
  ),
)

export type OpsItemEventSummary = v.InferOutput<typeof OpsItemEventSummarySchema>

export const OpsItemEventSummariesSchema = v.array(OpsItemEventSummarySchema)

export type OpsItemEventSummaries = v.InferOutput<typeof OpsItemEventSummariesSchema>

export const ListOpsItemEventsResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. Use this token to get the next set of results. ',
        ),
      ),
    ]),
    Summaries: v.intersect([
      OpsItemEventSummariesSchema,
      v.pipe(v.any(), v.description('A list of event information for the specified OpsItems.')),
    ]),
  }),
)

export type ListOpsItemEventsResponse = v.InferOutput<typeof ListOpsItemEventsResponseSchema>

export const OpsItemEventFilterKeySchema = v.literal('OpsItemId')

export type OpsItemEventFilterKey = v.InferOutput<typeof OpsItemEventFilterKeySchema>

export const OpsItemEventFilterValueSchema = v.pipe(
  v.string(),
  v.regex(/^(oi)-[0-9a-f]{12}$/),
  v.minCodePoints(1),
  v.maxCodePoints(15),
)

export type OpsItemEventFilterValue = v.InferOutput<typeof OpsItemEventFilterValueSchema>

export const OpsItemEventFilterValuesSchema = v.array(OpsItemEventFilterValueSchema)

export type OpsItemEventFilterValues = v.InferOutput<typeof OpsItemEventFilterValuesSchema>

export const OpsItemEventFilterOperatorSchema = v.literal('Equal')

export type OpsItemEventFilterOperator = v.InferOutput<typeof OpsItemEventFilterOperatorSchema>

export const OpsItemEventFilterSchema = v.pipe(
  v.object({
    Key: v.intersect([
      OpsItemEventFilterKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the filter key. Currently, the only supported value is <code>OpsItemId</code>.',
        ),
      ),
    ]),
    Values: v.intersect([
      OpsItemEventFilterValuesSchema,
      v.pipe(
        v.any(),
        v.description('The values for the filter, consisting of one or more OpsItem IDs.'),
      ),
    ]),
    Operator: v.intersect([
      OpsItemEventFilterOperatorSchema,
      v.pipe(
        v.any(),
        v.description(
          'The operator used by the filter call. Currently, the only supported value is <code>Equal</code>.',
        ),
      ),
    ]),
  }),
  v.description(
    'Describes a filter for a specific list of OpsItem events. You can filter event information by using tags. You specify tags by using a key-value pair mapping. ',
  ),
)

export type OpsItemEventFilter = v.InferOutput<typeof OpsItemEventFilterSchema>

export const OpsItemEventFiltersSchema = v.array(OpsItemEventFilterSchema)

export type OpsItemEventFilters = v.InferOutput<typeof OpsItemEventFiltersSchema>

export const OpsItemEventMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(50),
)

export type OpsItemEventMaxResults = v.InferOutput<typeof OpsItemEventMaxResultsSchema>

export const ListOpsItemEventsRequestSchema = v.partial(
  v.object({
    Filters: v.intersect([
      OpsItemEventFiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          'One or more OpsItem filters. Use a filter to return a more specific list of results. ',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      OpsItemEventMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results. ',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('A token to start the list. Use this token to get the next set of results. '),
      ),
    ]),
  }),
)

export type ListOpsItemEventsRequest = v.InferOutput<typeof ListOpsItemEventsRequestSchema>

export const OpsItemRelatedItemSummarySchema = v.pipe(
  v.partial(
    v.object({
      OpsItemId: v.intersect([OpsItemIdSchema, v.pipe(v.any(), v.description('The OpsItem ID.'))]),
      AssociationId: v.intersect([
        OpsItemRelatedItemAssociationIdSchema,
        v.pipe(v.any(), v.description('The association ID.')),
      ]),
      ResourceType: v.intersect([
        OpsItemRelatedItemAssociationResourceTypeSchema,
        v.pipe(v.any(), v.description('The resource type.')),
      ]),
      AssociationType: v.intersect([
        OpsItemRelatedItemAssociationTypeSchema,
        v.pipe(v.any(), v.description('The association type.')),
      ]),
      ResourceUri: v.intersect([
        OpsItemRelatedItemAssociationResourceUriSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the related-item resource.'),
        ),
      ]),
      CreatedBy: OpsItemIdentitySchema,
      CreatedTime: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The time the related-item association was created.')),
      ]),
      LastModifiedBy: OpsItemIdentitySchema,
      LastModifiedTime: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The time the related-item association was last updated.')),
      ]),
    }),
  ),
  v.description('Summary information about related-item resources for an OpsItem.'),
)

export type OpsItemRelatedItemSummary = v.InferOutput<typeof OpsItemRelatedItemSummarySchema>

export const OpsItemRelatedItemSummariesSchema = v.array(OpsItemRelatedItemSummarySchema)

export type OpsItemRelatedItemSummaries = v.InferOutput<typeof OpsItemRelatedItemSummariesSchema>

export const ListOpsItemRelatedItemsResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. Use this token to get the next set of results.',
        ),
      ),
    ]),
    Summaries: v.intersect([
      OpsItemRelatedItemSummariesSchema,
      v.pipe(v.any(), v.description('A list of related-item resources for the specified OpsItem.')),
    ]),
  }),
)

export type ListOpsItemRelatedItemsResponse = v.InferOutput<
  typeof ListOpsItemRelatedItemsResponseSchema
>

export const OpsItemRelatedItemsFilterKeySchema = v.picklist([
  'ResourceType',
  'AssociationId',
  'ResourceUri',
])

export type OpsItemRelatedItemsFilterKey = v.InferOutput<typeof OpsItemRelatedItemsFilterKeySchema>

export const OpsItemRelatedItemsFilterValueSchema = v.string()

export type OpsItemRelatedItemsFilterValue = v.InferOutput<
  typeof OpsItemRelatedItemsFilterValueSchema
>

export const OpsItemRelatedItemsFilterValuesSchema = v.array(OpsItemRelatedItemsFilterValueSchema)

export type OpsItemRelatedItemsFilterValues = v.InferOutput<
  typeof OpsItemRelatedItemsFilterValuesSchema
>

export const OpsItemRelatedItemsFilterOperatorSchema = v.literal('Equal')

export type OpsItemRelatedItemsFilterOperator = v.InferOutput<
  typeof OpsItemRelatedItemsFilterOperatorSchema
>

export const OpsItemRelatedItemsFilterSchema = v.pipe(
  v.object({
    Key: v.intersect([
      OpsItemRelatedItemsFilterKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the filter key. Supported values include <code>ResourceUri</code>, <code>ResourceType</code>, or <code>AssociationId</code>.',
        ),
      ),
    ]),
    Values: v.intersect([
      OpsItemRelatedItemsFilterValuesSchema,
      v.pipe(v.any(), v.description('The values for the filter.')),
    ]),
    Operator: v.intersect([
      OpsItemRelatedItemsFilterOperatorSchema,
      v.pipe(
        v.any(),
        v.description(
          'The operator used by the filter call. The only supported operator is <code>EQUAL</code>.',
        ),
      ),
    ]),
  }),
  v.description('Describes a filter for a specific list of related-item resources. '),
)

export type OpsItemRelatedItemsFilter = v.InferOutput<typeof OpsItemRelatedItemsFilterSchema>

export const OpsItemRelatedItemsFiltersSchema = v.array(OpsItemRelatedItemsFilterSchema)

export type OpsItemRelatedItemsFilters = v.InferOutput<typeof OpsItemRelatedItemsFiltersSchema>

export const OpsItemRelatedItemsMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(50),
)

export type OpsItemRelatedItemsMaxResults = v.InferOutput<
  typeof OpsItemRelatedItemsMaxResultsSchema
>

export const ListOpsItemRelatedItemsRequestSchema = v.partial(
  v.object({
    OpsItemId: v.intersect([
      OpsItemIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the OpsItem for which you want to list all related-item resources.',
        ),
      ),
    ]),
    Filters: v.intersect([
      OpsItemRelatedItemsFiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          'One or more OpsItem filters. Use a filter to return a more specific list of results. ',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      OpsItemRelatedItemsMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. (You received this token from a previous call.)',
        ),
      ),
    ]),
  }),
)

export type ListOpsItemRelatedItemsRequest = v.InferOutput<
  typeof ListOpsItemRelatedItemsRequestSchema
>

export const OpsMetadataSchema = v.pipe(
  v.partial(
    v.object({
      ResourceId: v.intersect([
        OpsMetadataResourceIdSchema,
        v.pipe(v.any(), v.description('The ID of the Application Manager application.')),
      ]),
      OpsMetadataArn: v.intersect([
        OpsMetadataArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the OpsMetadata Object or blob.'),
        ),
      ]),
      LastModifiedDate: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The date the OpsMetadata object was last updated.')),
      ]),
      LastModifiedUser: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The user name who last updated the OpsMetadata object.')),
      ]),
      CreationDate: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The date the OpsMetadata objects was created.')),
      ]),
    }),
  ),
  v.description('Operational metadata for an application in Application Manager.'),
)

export type OpsMetadata = v.InferOutput<typeof OpsMetadataSchema>

export const OpsMetadataListSchema = v.pipe(
  v.array(OpsMetadataSchema),
  v.minLength(1),
  v.maxLength(50),
)

export type OpsMetadataList = v.InferOutput<typeof OpsMetadataListSchema>

export const ListOpsMetadataResultSchema = v.partial(
  v.object({
    OpsMetadataList: v.intersect([
      OpsMetadataListSchema,
      v.pipe(v.any(), v.description('Returns a list of OpsMetadata objects.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. Use this token to get the next set of results.',
        ),
      ),
    ]),
  }),
)

export type ListOpsMetadataResult = v.InferOutput<typeof ListOpsMetadataResultSchema>

export const OpsMetadataFilterKeySchema = v.pipe(
  v.string(),
  v.regex(/^(?!\s*$).+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type OpsMetadataFilterKey = v.InferOutput<typeof OpsMetadataFilterKeySchema>

export const OpsMetadataFilterValueSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type OpsMetadataFilterValue = v.InferOutput<typeof OpsMetadataFilterValueSchema>

export const OpsMetadataFilterValueListSchema = v.pipe(
  v.array(OpsMetadataFilterValueSchema),
  v.minLength(1),
  v.maxLength(10),
)

export type OpsMetadataFilterValueList = v.InferOutput<typeof OpsMetadataFilterValueListSchema>

export const OpsMetadataFilterSchema = v.pipe(
  v.object({
    Key: v.intersect([OpsMetadataFilterKeySchema, v.pipe(v.any(), v.description('A filter key.'))]),
    Values: v.intersect([
      OpsMetadataFilterValueListSchema,
      v.pipe(v.any(), v.description('A filter value.')),
    ]),
  }),
  v.description('A filter to limit the number of OpsMetadata objects displayed.'),
)

export type OpsMetadataFilter = v.InferOutput<typeof OpsMetadataFilterSchema>

export const OpsMetadataFilterListSchema = v.pipe(
  v.array(OpsMetadataFilterSchema),
  v.minLength(0),
  v.maxLength(10),
)

export type OpsMetadataFilterList = v.InferOutput<typeof OpsMetadataFilterListSchema>

export const ListOpsMetadataMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(50),
)

export type ListOpsMetadataMaxResults = v.InferOutput<typeof ListOpsMetadataMaxResultsSchema>

export const ListOpsMetadataRequestSchema = v.partial(
  v.object({
    Filters: v.intersect([
      OpsMetadataFilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          'One or more filters to limit the number of OpsMetadata objects returned by the call.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      ListOpsMetadataMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('A token to start the list. Use this token to get the next set of results.'),
      ),
    ]),
  }),
)

export type ListOpsMetadataRequest = v.InferOutput<typeof ListOpsMetadataRequestSchema>

export const ResourceComplianceSummaryItemSchema = v.pipe(
  v.partial(
    v.object({
      ComplianceType: v.intersect([
        ComplianceTypeNameSchema,
        v.pipe(v.any(), v.description('The compliance type.')),
      ]),
      ResourceType: v.intersect([
        ComplianceResourceTypeSchema,
        v.pipe(v.any(), v.description('The resource type.')),
      ]),
      ResourceId: v.intersect([
        ComplianceResourceIdSchema,
        v.pipe(v.any(), v.description('The resource ID.')),
      ]),
      Status: v.intersect([
        ComplianceStatusSchema,
        v.pipe(v.any(), v.description('The compliance status for the resource.')),
      ]),
      OverallSeverity: v.intersect([
        ComplianceSeveritySchema,
        v.pipe(
          v.any(),
          v.description(
            'The highest severity item found for the resource. The resource is compliant for this item.',
          ),
        ),
      ]),
      ExecutionSummary: v.intersect([
        ComplianceExecutionSummarySchema,
        v.pipe(v.any(), v.description('Information about the execution.')),
      ]),
      CompliantSummary: v.intersect([
        CompliantSummarySchema,
        v.pipe(v.any(), v.description('A list of items that are compliant for the resource.')),
      ]),
      NonCompliantSummary: v.intersect([
        NonCompliantSummarySchema,
        v.pipe(v.any(), v.description("A list of items that aren't compliant for the resource.")),
      ]),
    }),
  ),
  v.description('Compliance summary information for a specific resource. '),
)

export type ResourceComplianceSummaryItem = v.InferOutput<
  typeof ResourceComplianceSummaryItemSchema
>

export const ResourceComplianceSummaryItemListSchema = v.array(ResourceComplianceSummaryItemSchema)

export type ResourceComplianceSummaryItemList = v.InferOutput<
  typeof ResourceComplianceSummaryItemListSchema
>

export const ListResourceComplianceSummariesResultSchema = v.partial(
  v.object({
    ResourceComplianceSummaryItems: v.intersect([
      ResourceComplianceSummaryItemListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A summary count for specified or targeted managed nodes. Summary count includes information about compliant and non-compliant State Manager associations, patch status, or custom items according to the filter criteria that you specify. ',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. Use this token to get the next set of results.',
        ),
      ),
    ]),
  }),
)

export type ListResourceComplianceSummariesResult = v.InferOutput<
  typeof ListResourceComplianceSummariesResultSchema
>

export const ListResourceComplianceSummariesRequestSchema = v.partial(
  v.object({
    Filters: v.intersect([
      ComplianceStringFilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          'One or more filters. Use a filter to return a more specific list of results.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('A token to start the list. Use this token to get the next set of results. '),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        ),
      ),
    ]),
  }),
)

export type ListResourceComplianceSummariesRequest = v.InferOutput<
  typeof ListResourceComplianceSummariesRequestSchema
>

export const ResourceDataSyncStateSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type ResourceDataSyncState = v.InferOutput<typeof ResourceDataSyncStateSchema>

export const ResourceDataSyncSourceWithStateSchema = v.pipe(
  v.partial(
    v.object({
      SourceType: v.intersect([
        ResourceDataSyncSourceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of data source for the resource data sync. <code>SourceType</code> is either <code>AwsOrganizations</code> (if an organization is present in Organizations) or <code>singleAccountMultiRegions</code>.',
          ),
        ),
      ]),
      AwsOrganizationsSource: v.intersect([
        ResourceDataSyncAwsOrganizationsSourceSchema,
        v.pipe(
          v.any(),
          v.description(
            'The field name in <code>SyncSource</code> for the <code>ResourceDataSyncAwsOrganizationsSource</code> type.',
          ),
        ),
      ]),
      SourceRegions: v.intersect([
        ResourceDataSyncSourceRegionListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>SyncSource</code> Amazon Web Services Regions included in the resource data sync.',
          ),
        ),
      ]),
      IncludeFutureRegions: v.intersect([
        ResourceDataSyncIncludeFutureRegionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether to automatically synchronize and aggregate data from new Amazon Web Services Regions when those Regions come online.',
          ),
        ),
      ]),
      State: v.intersect([
        ResourceDataSyncStateSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The data type name for including resource data sync state. There are four sync states:</p> <p> <code>OrganizationNotExists</code>: Your organization doesn't exist.</p> <p> <code>NoPermissions</code>: The system can't locate the service-linked role. This role is automatically created when a user creates a resource data sync in Explorer.</p> <p> <code>InvalidOrganizationalUnit</code>: You specified or selected an invalid unit in the resource data sync configuration.</p> <p> <code>TrustedAccessDisabled</code>: You disabled Systems Manager access in the organization in Organizations.</p>",
          ),
        ),
      ]),
      EnableAllOpsDataSources: v.intersect([
        ResourceDataSyncEnableAllOpsDataSourcesSchema,
        v.pipe(
          v.any(),
          v.description(
            'When you create a resource data sync, if you choose one of the Organizations options, then Systems Manager automatically enables all OpsData sources in the selected Amazon Web Services Regions for all Amazon Web Services accounts in your organization (or in the selected organization units). For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/Explorer-resouce-data-sync-multiple-accounts-and-regions.html">About multiple account and Region resource data syncs</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "<p>The data type name for including resource data sync state. There are four sync states:</p> <p> <code>OrganizationNotExists</code> (Your organization doesn't exist)</p> <p> <code>NoPermissions</code> (The system can't locate the service-linked role. This role is automatically created when a user creates a resource data sync in Amazon Web Services Systems Manager Explorer.)</p> <p> <code>InvalidOrganizationalUnit</code> (You specified or selected an invalid unit in the resource data sync configuration.)</p> <p> <code>TrustedAccessDisabled</code> (You disabled Systems Manager access in the organization in Organizations.)</p>",
  ),
)

export type ResourceDataSyncSourceWithState = v.InferOutput<
  typeof ResourceDataSyncSourceWithStateSchema
>

export const LastResourceDataSyncTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type LastResourceDataSyncTime = v.InferOutput<typeof LastResourceDataSyncTimeSchema>

export const LastSuccessfulResourceDataSyncTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type LastSuccessfulResourceDataSyncTime = v.InferOutput<
  typeof LastSuccessfulResourceDataSyncTimeSchema
>

export const ResourceDataSyncLastModifiedTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type ResourceDataSyncLastModifiedTime = v.InferOutput<
  typeof ResourceDataSyncLastModifiedTimeSchema
>

export const LastResourceDataSyncStatusSchema = v.picklist(['Successful', 'Failed', 'InProgress'])

export type LastResourceDataSyncStatus = v.InferOutput<typeof LastResourceDataSyncStatusSchema>

export const ResourceDataSyncCreatedTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type ResourceDataSyncCreatedTime = v.InferOutput<typeof ResourceDataSyncCreatedTimeSchema>

export const LastResourceDataSyncMessageSchema = v.string()

export type LastResourceDataSyncMessage = v.InferOutput<typeof LastResourceDataSyncMessageSchema>

export const ResourceDataSyncItemSchema = v.pipe(
  v.partial(
    v.object({
      SyncName: v.intersect([
        ResourceDataSyncNameSchema,
        v.pipe(v.any(), v.description('The name of the resource data sync.')),
      ]),
      SyncType: v.intersect([
        ResourceDataSyncTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of resource data sync. If <code>SyncType</code> is <code>SyncToDestination</code>, then the resource data sync synchronizes data to an S3 bucket. If the <code>SyncType</code> is <code>SyncFromSource</code> then the resource data sync synchronizes data from Organizations or from multiple Amazon Web Services Regions.',
          ),
        ),
      ]),
      SyncSource: v.intersect([
        ResourceDataSyncSourceWithStateSchema,
        v.pipe(
          v.any(),
          v.description('Information about the source where the data was synchronized. '),
        ),
      ]),
      S3Destination: v.intersect([
        ResourceDataSyncS3DestinationSchema,
        v.pipe(v.any(), v.description('Configuration information for the target S3 bucket.')),
      ]),
      LastSyncTime: v.intersect([
        LastResourceDataSyncTimeSchema,
        v.pipe(v.any(), v.description('The last time the configuration attempted to sync (UTC).')),
      ]),
      LastSuccessfulSyncTime: v.intersect([
        LastSuccessfulResourceDataSyncTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The last time the sync operations returned a status of <code>SUCCESSFUL</code> (UTC).',
          ),
        ),
      ]),
      SyncLastModifiedTime: v.intersect([
        ResourceDataSyncLastModifiedTimeSchema,
        v.pipe(v.any(), v.description('The date and time the resource data sync was changed. ')),
      ]),
      LastStatus: v.intersect([
        LastResourceDataSyncStatusSchema,
        v.pipe(v.any(), v.description('The status reported by the last sync.')),
      ]),
      SyncCreatedTime: v.intersect([
        ResourceDataSyncCreatedTimeSchema,
        v.pipe(v.any(), v.description('The date and time the configuration was created (UTC).')),
      ]),
      LastSyncStatusMessage: v.intersect([
        LastResourceDataSyncMessageSchema,
        v.pipe(v.any(), v.description('The status message details reported by the last sync.')),
      ]),
    }),
  ),
  v.description(
    'Information about a resource data sync configuration, including its current status and last successful sync.',
  ),
)

export type ResourceDataSyncItem = v.InferOutput<typeof ResourceDataSyncItemSchema>

export const ResourceDataSyncItemListSchema = v.array(ResourceDataSyncItemSchema)

export type ResourceDataSyncItemList = v.InferOutput<typeof ResourceDataSyncItemListSchema>

export const ListResourceDataSyncResultSchema = v.partial(
  v.object({
    ResourceDataSyncItems: v.intersect([
      ResourceDataSyncItemListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of your current resource data sync configurations and their statuses.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. Use this token to get the next set of results.',
        ),
      ),
    ]),
  }),
)

export type ListResourceDataSyncResult = v.InferOutput<typeof ListResourceDataSyncResultSchema>

export const ListResourceDataSyncRequestSchema = v.partial(
  v.object({
    SyncType: v.intersect([
      ResourceDataSyncTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'View a list of resource data syncs according to the sync type. Specify <code>SyncToDestination</code> to view resource data syncs that synchronize data to an Amazon S3 bucket. Specify <code>SyncFromSource</code> to view resource data syncs from Organizations or from multiple Amazon Web Services Regions.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('A token to start the list. Use this token to get the next set of results. '),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        ),
      ),
    ]),
  }),
)

export type ListResourceDataSyncRequest = v.InferOutput<typeof ListResourceDataSyncRequestSchema>

export const ListTagsForResourceResultSchema = v.partial(
  v.object({
    TagList: v.intersect([TagListSchema, v.pipe(v.any(), v.description('A list of tags.'))]),
  }),
)

export type ListTagsForResourceResult = v.InferOutput<typeof ListTagsForResourceResultSchema>

export const ListTagsForResourceRequestSchema = v.object({
  ResourceType: v.intersect([
    ResourceTypeForTaggingSchema,
    v.pipe(v.any(), v.description('Returns a list of tags for a specific resource type.')),
  ]),
  ResourceId: v.intersect([
    ResourceIdSchema,
    v.pipe(v.any(), v.description('The resource ID for which you want to see a list of tags.')),
  ]),
})

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const ModifyDocumentPermissionResponseSchema = v.partial(v.object({}))

export type ModifyDocumentPermissionResponse = v.InferOutput<
  typeof ModifyDocumentPermissionResponseSchema
>

export const ModifyDocumentPermissionRequestSchema = v.object({
  Name: v.intersect([
    DocumentNameSchema,
    v.pipe(v.any(), v.description('The name of the document that you want to share.')),
  ]),
  PermissionType: v.intersect([
    DocumentPermissionTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The permission type for the document. The permission type can be <i>Share</i>.',
      ),
    ),
  ]),
  AccountIdsToAdd: v.optional(
    v.intersect([
      AccountIdListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services users that should have access to the document. The account IDs can either be a group of account IDs or <i>All</i>.',
        ),
      ),
    ]),
  ),
  AccountIdsToRemove: v.optional(
    v.intersect([
      AccountIdListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services users that should no longer have access to the document. The Amazon Web Services user can either be a group of account IDs or <i>All</i>. This action has a higher priority than <i>AccountIdsToAdd</i>. If you specify an ID to add and the same ID to remove, the system removes access to the document.',
        ),
      ),
    ]),
  ),
  SharedDocumentVersion: v.optional(
    v.intersect([
      SharedDocumentVersionSchema,
      v.pipe(
        v.any(),
        v.description(
          "(Optional) The version of the document to share. If it isn't specified, the system choose the <code>Default</code> version to share.",
        ),
      ),
    ]),
  ),
})

export type ModifyDocumentPermissionRequest = v.InferOutput<
  typeof ModifyDocumentPermissionRequestSchema
>

export const DocumentPermissionLimitSchema = v.any()

export type DocumentPermissionLimit = v.InferOutput<typeof DocumentPermissionLimitSchema>

export const PutComplianceItemsResultSchema = v.partial(v.object({}))

export type PutComplianceItemsResult = v.InferOutput<typeof PutComplianceItemsResultSchema>

export const ComplianceItemEntrySchema = v.pipe(
  v.object({
    Id: v.optional(
      v.intersect([
        ComplianceItemIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The compliance item ID. For example, if the compliance item is a Windows patch, the ID could be the number of the KB article.',
          ),
        ),
      ]),
    ),
    Title: v.optional(
      v.intersect([
        ComplianceItemTitleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The title of the compliance item. For example, if the compliance item is a Windows patch, the title could be the title of the KB article for the patch; for example: Security Update for Active Directory Federation Services. ',
          ),
        ),
      ]),
    ),
    Severity: v.intersect([
      ComplianceSeveritySchema,
      v.pipe(
        v.any(),
        v.description(
          'The severity of the compliance status. Severity can be one of the following: Critical, High, Medium, Low, Informational, Unspecified.',
        ),
      ),
    ]),
    Status: v.intersect([
      ComplianceStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'The status of the compliance item. An item is either COMPLIANT or NON_COMPLIANT.',
        ),
      ),
    ]),
    Details: v.optional(
      v.intersect([
        ComplianceItemDetailsSchema,
        v.pipe(v.any(), v.description('A "Key": "Value" tag combination for the compliance item.')),
      ]),
    ),
  }),
  v.description('Information about a compliance item.'),
)

export type ComplianceItemEntry = v.InferOutput<typeof ComplianceItemEntrySchema>

export const ComplianceItemEntryListSchema = v.pipe(
  v.array(ComplianceItemEntrySchema),
  v.minLength(0),
  v.maxLength(10000),
)

export type ComplianceItemEntryList = v.InferOutput<typeof ComplianceItemEntryListSchema>

export const ComplianceItemContentHashSchema = v.pipe(v.string(), v.maxCodePoints(256))

export type ComplianceItemContentHash = v.InferOutput<typeof ComplianceItemContentHashSchema>

export const ComplianceUploadTypeSchema = v.picklist(['COMPLETE', 'PARTIAL'])

export type ComplianceUploadType = v.InferOutput<typeof ComplianceUploadTypeSchema>

export const PutComplianceItemsRequestSchema = v.object({
  ResourceId: v.intersect([
    ComplianceResourceIdSchema,
    v.pipe(
      v.any(),
      v.description('Specify an ID for this resource. For a managed node, this is the node ID.'),
    ),
  ]),
  ResourceType: v.intersect([
    ComplianceResourceTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specify the type of resource. <code>ManagedInstance</code> is currently the only supported resource type.',
      ),
    ),
  ]),
  ComplianceType: v.intersect([
    ComplianceTypeNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specify the compliance type. For example, specify Association (for a State Manager association), Patch, or Custom:<code>string</code>.',
      ),
    ),
  ]),
  ExecutionSummary: v.intersect([
    ComplianceExecutionSummarySchema,
    v.pipe(
      v.any(),
      v.description(
        "A summary of the call execution that includes an execution ID, the type of execution (for example, <code>Command</code>), and the date/time of the execution using a datetime object that is saved in the following format: yyyy-MM-dd'T'HH:mm:ss'Z'.",
      ),
    ),
  ]),
  Items: v.intersect([
    ComplianceItemEntryListSchema,
    v.pipe(
      v.any(),
      v.description(
        'Information about the compliance as defined by the resource type. For example, for a patch compliance type, <code>Items</code> includes information about the PatchSeverity, Classification, and so on.',
      ),
    ),
  ]),
  ItemContentHash: v.optional(
    v.intersect([
      ComplianceItemContentHashSchema,
      v.pipe(
        v.any(),
        v.description(
          'MD5 or SHA-256 content hash. The content hash is used to determine if existing information should be overwritten or ignored. If the content hashes match, the request to put compliance information is ignored.',
        ),
      ),
    ]),
  ),
  UploadType: v.optional(
    v.intersect([
      ComplianceUploadTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The mode for uploading compliance items. You can specify <code>COMPLETE</code> or <code>PARTIAL</code>. In <code>COMPLETE</code> mode, the system overwrites all existing compliance information for the resource. You must provide a full list of compliance items each time you send the request.</p> <p>In <code>PARTIAL</code> mode, the system overwrites compliance information for a specific association. The association must be configured with <code>SyncCompliance</code> set to <code>MANUAL</code>. By default, all requests use <code>COMPLETE</code> mode.</p> <note> <p>This attribute is only valid for association compliance.</p> </note>',
        ),
      ),
    ]),
  ),
})

export type PutComplianceItemsRequest = v.InferOutput<typeof PutComplianceItemsRequestSchema>

export const InvalidItemContentExceptionSchema = v.any()

export type InvalidItemContentException = v.InferOutput<typeof InvalidItemContentExceptionSchema>

export const TotalSizeLimitExceededExceptionSchema = v.any()

export type TotalSizeLimitExceededException = v.InferOutput<
  typeof TotalSizeLimitExceededExceptionSchema
>

export const ItemSizeLimitExceededExceptionSchema = v.any()

export type ItemSizeLimitExceededException = v.InferOutput<
  typeof ItemSizeLimitExceededExceptionSchema
>

export const ComplianceTypeCountLimitExceededExceptionSchema = v.any()

export type ComplianceTypeCountLimitExceededException = v.InferOutput<
  typeof ComplianceTypeCountLimitExceededExceptionSchema
>

export const PutInventoryMessageSchema = v.string()

export type PutInventoryMessage = v.InferOutput<typeof PutInventoryMessageSchema>

export const PutInventoryResultSchema = v.partial(
  v.object({
    Message: v.intersect([
      PutInventoryMessageSchema,
      v.pipe(v.any(), v.description('Information about the request.')),
    ]),
  }),
)

export type PutInventoryResult = v.InferOutput<typeof PutInventoryResultSchema>

export const InventoryItemContentContextSchema = v.record(v.string(), AttributeValueSchema)

export type InventoryItemContentContext = v.InferOutput<typeof InventoryItemContentContextSchema>

export const InventoryItemSchema = v.pipe(
  v.object({
    TypeName: v.intersect([
      InventoryItemTypeNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the inventory type. Default inventory item type names start with <code>AWS</code>. Custom inventory type names will start with Custom. Default inventory item types include the following: <code>AWS:AWSComponent</code>, <code>AWS:Application</code>, <code>AWS:InstanceInformation</code>, <code>AWS:Network</code>, and <code>AWS:WindowsUpdate</code>.',
        ),
      ),
    ]),
    SchemaVersion: v.intersect([
      InventoryItemSchemaVersionSchema,
      v.pipe(v.any(), v.description('The schema version for the inventory item.')),
    ]),
    CaptureTime: v.intersect([
      InventoryItemCaptureTimeSchema,
      v.pipe(v.any(), v.description('The time the inventory information was collected.')),
    ]),
    ContentHash: v.optional(
      v.intersect([
        InventoryItemContentHashSchema,
        v.pipe(
          v.any(),
          v.description(
            "MD5 hash of the inventory item type contents. The content hash is used to determine whether to update inventory information. The PutInventory API doesn't update the inventory item type contents if the MD5 hash hasn't changed since last update. ",
          ),
        ),
      ]),
    ),
    Content: v.optional(
      v.intersect([
        InventoryItemEntryListSchema,
        v.pipe(v.any(), v.description('The inventory data of the inventory type.')),
      ]),
    ),
    Context: v.optional(
      v.intersect([
        InventoryItemContentContextSchema,
        v.pipe(
          v.any(),
          v.description(
            'A map of associated properties for a specified inventory type. For example, with this attribute, you can specify the <code>ExecutionId</code>, <code>ExecutionType</code>, <code>ComplianceType</code> properties of the <code>AWS:ComplianceItem</code> type.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Information collected from managed nodes based on your inventory policy document'),
)

export type InventoryItem = v.InferOutput<typeof InventoryItemSchema>

export const InventoryItemListSchema = v.pipe(
  v.array(InventoryItemSchema),
  v.minLength(1),
  v.maxLength(30),
)

export type InventoryItemList = v.InferOutput<typeof InventoryItemListSchema>

export const PutInventoryRequestSchema = v.object({
  InstanceId: v.intersect([
    InstanceIdSchema,
    v.pipe(
      v.any(),
      v.description('An managed node ID where you want to add or update inventory items.'),
    ),
  ]),
  Items: v.intersect([
    InventoryItemListSchema,
    v.pipe(
      v.any(),
      v.description('The inventory items that you want to add or update on managed nodes.'),
    ),
  ]),
})

export type PutInventoryRequest = v.InferOutput<typeof PutInventoryRequestSchema>

export const ItemContentMismatchExceptionSchema = v.any()

export type ItemContentMismatchException = v.InferOutput<typeof ItemContentMismatchExceptionSchema>

export const CustomSchemaCountLimitExceededExceptionSchema = v.any()

export type CustomSchemaCountLimitExceededException = v.InferOutput<
  typeof CustomSchemaCountLimitExceededExceptionSchema
>

export const UnsupportedInventorySchemaVersionExceptionSchema = v.any()

export type UnsupportedInventorySchemaVersionException = v.InferOutput<
  typeof UnsupportedInventorySchemaVersionExceptionSchema
>

export const UnsupportedInventoryItemContextExceptionSchema = v.any()

export type UnsupportedInventoryItemContextException = v.InferOutput<
  typeof UnsupportedInventoryItemContextExceptionSchema
>

export const InvalidInventoryItemContextExceptionSchema = v.any()

export type InvalidInventoryItemContextException = v.InferOutput<
  typeof InvalidInventoryItemContextExceptionSchema
>

export const SubTypeCountLimitExceededExceptionSchema = v.any()

export type SubTypeCountLimitExceededException = v.InferOutput<
  typeof SubTypeCountLimitExceededExceptionSchema
>

export const PutParameterResultSchema = v.partial(
  v.object({
    Version: v.intersect([
      PSParameterVersionSchema,
      v.pipe(
        v.any(),
        v.description(
          "The new version number of a parameter. If you edit a parameter value, Parameter Store automatically creates a new version and assigns this new version a unique ID. You can reference a parameter version ID in API operations or in Systems Manager documents (SSM documents). By default, if you don't specify a specific version, the system returns the latest parameter value when a parameter is called.",
        ),
      ),
    ]),
    Tier: v.intersect([
      ParameterTierSchema,
      v.pipe(v.any(), v.description('The tier assigned to the parameter.')),
    ]),
  }),
)

export type PutParameterResult = v.InferOutput<typeof PutParameterResultSchema>

export const ParameterPoliciesSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4096))

export type ParameterPolicies = v.InferOutput<typeof ParameterPoliciesSchema>

export const PutParameterRequestSchema = v.object({
  Name: v.intersect([
    PSParameterNameSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The fully qualified name of the parameter that you want to add to the system. The fully qualified name includes the complete hierarchy of the parameter path and name. For parameters in a hierarchy, you must include a leading forward slash character (/) when you create or reference a parameter. For example: <code>/Dev/DBServer/MySQL/db-string13</code> </p> <p>Naming Constraints:</p> <ul> <li> <p>Parameter names are case sensitive.</p> </li> <li> <p>A parameter name must be unique within an Amazon Web Services Region</p> </li> <li> <p>A parameter name can\'t be prefixed with "<code>aws</code>" or "<code>ssm</code>" (case-insensitive).</p> </li> <li> <p>Parameter names can include only the following symbols and letters: <code>a-zA-Z0-9_.-</code> </p> <p>In addition, the slash character ( / ) is used to delineate hierarchies in parameter names. For example: <code>/Dev/Production/East/Project-ABC/MyParameter</code> </p> </li> <li> <p>A parameter name can\'t include spaces.</p> </li> <li> <p>Parameter hierarchies are limited to a maximum depth of fifteen levels.</p> </li> </ul> <p>For additional information about valid values for parameter names, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-su-create.html">Creating Systems Manager parameters</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> <note> <p>The maximum length constraint of 2048 characters listed below includes 1037 characters reserved for internal use by Systems Manager. The maximum length for a parameter name that you create is 1011 characters. This includes the characters in the ARN that precede the name you specify, such as <code>arn:aws:ssm:us-east-2:111122223333:parameter/</code>.</p> </note>',
      ),
    ),
  ]),
  Description: v.optional(
    v.intersect([
      ParameterDescriptionSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Information about the parameter that you want to add to the system. Optional but recommended.</p> <important> <p>Don't enter personally identifiable information in this field.</p> </important>",
        ),
      ),
    ]),
  ),
  Value: v.intersect([
    PSParameterValueSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The parameter value that you want to add to the system. Standard parameters have a value limit of 4 KB. Advanced parameters have a value limit of 8 KB.</p> <note> <p>Parameters can't be referenced or nested in the values of other parameters. You can't include <code>{{}}</code> or <code>{{ssm:<i>parameter-name</i>}}</code> in a parameter value.</p> </note>",
      ),
    ),
  ]),
  Type: v.optional(
    v.intersect([
      ParameterTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The type of parameter that you want to add to the system.</p> <note> <p> <code>SecureString</code> isn't currently supported for CloudFormation templates.</p> </note> <p>Items in a <code>StringList</code> must be separated by a comma (,). You can't use other punctuation or special character to escape items in the list. If you have a parameter value that requires a comma, then use the <code>String</code> data type.</p> <important> <p>Specifying a parameter type isn't required when updating a parameter. You must specify a parameter type when creating a parameter.</p> </important>",
        ),
      ),
    ]),
  ),
  KeyId: v.optional(
    v.intersect([
      ParameterKeyIdSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The Key Management Service (KMS) ID that you want to use to encrypt a parameter. Use a custom key for better security. Required for parameters that use the <code>SecureString</code> data type.</p> <p>If you don't specify a key ID, the system uses the default key associated with your Amazon Web Services account which is not as secure as using a custom key.</p> <ul> <li> <p>To use a custom KMS key, choose the <code>SecureString</code> data type with the <code>Key ID</code> parameter.</p> </li> </ul>",
        ),
      ),
    ]),
  ),
  Overwrite: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description('Overwrite an existing parameter. The default value is <code>false</code>.'),
      ),
    ]),
  ),
  AllowedPattern: v.optional(
    v.intersect([
      AllowedPatternSchema,
      v.pipe(
        v.any(),
        v.description(
          'A regular expression used to validate the parameter value. For example, for String types with values restricted to numbers, you can specify the following: AllowedPattern=^\\d+$ ',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Optional metadata that you assign to a resource. Tags enable you to categorize a resource in different ways, such as by purpose, owner, or environment. For example, you might want to tag a Systems Manager parameter to identify the type of resource to which it applies, the environment, or the type of configuration data referenced by the parameter. In this case, you could specify the following key-value pairs:</p> <ul> <li> <p> <code>Key=Resource,Value=S3bucket</code> </p> </li> <li> <p> <code>Key=OS,Value=Windows</code> </p> </li> <li> <p> <code>Key=ParameterType,Value=LicenseKey</code> </p> </li> </ul> <note> <p>To add tags to an existing Systems Manager parameter, use the <a>AddTagsToResource</a> operation.</p> </note>',
        ),
      ),
    ]),
  ),
  Tier: v.optional(
    v.intersect([
      ParameterTierSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The parameter tier to assign to a parameter.</p> <p>Parameter Store offers a standard tier and an advanced tier for parameters. Standard parameters have a content size limit of 4 KB and can\'t be configured to use parameter policies. You can create a maximum of 10,000 standard parameters for each Region in an Amazon Web Services account. Standard parameters are offered at no additional cost. </p> <p>Advanced parameters have a content size limit of 8 KB and can be configured to use parameter policies. You can create a maximum of 100,000 advanced parameters for each Region in an Amazon Web Services account. Advanced parameters incur a charge. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-advanced-parameters.html">Standard and advanced parameter tiers</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> <p>You can change a standard parameter to an advanced parameter any time. But you can\'t revert an advanced parameter to a standard parameter. Reverting an advanced parameter to a standard parameter would result in data loss because the system would truncate the size of the parameter from 8 KB to 4 KB. Reverting would also remove any policies attached to the parameter. Lastly, advanced parameters use a different form of encryption than standard parameters. </p> <p>If you no longer need an advanced parameter, or if you no longer want to incur charges for an advanced parameter, you must delete it and recreate it as a new standard parameter. </p> <p> <b>Using the Default Tier Configuration</b> </p> <p>In <code>PutParameter</code> requests, you can specify the tier to create the parameter in. Whenever you specify a tier in the request, Parameter Store creates or updates the parameter according to that request. However, if you don\'t specify a tier in a request, Parameter Store assigns the tier based on the current Parameter Store default tier configuration.</p> <p>The default tier when you begin using Parameter Store is the standard-parameter tier. If you use the advanced-parameter tier, you can specify one of the following as the default:</p> <ul> <li> <p> <b>Advanced</b>: With this option, Parameter Store evaluates all requests as advanced parameters. </p> </li> <li> <p> <b>Intelligent-Tiering</b>: With this option, Parameter Store evaluates each request to determine if the parameter is standard or advanced. </p> <p>If the request doesn\'t include any options that require an advanced parameter, the parameter is created in the standard-parameter tier. If one or more options requiring an advanced parameter are included in the request, Parameter Store create a parameter in the advanced-parameter tier.</p> <p>This approach helps control your parameter-related costs by always creating standard parameters unless an advanced parameter is necessary. </p> </li> </ul> <p>Options that require an advanced parameter include the following:</p> <ul> <li> <p>The content size of the parameter is more than 4 KB.</p> </li> <li> <p>The parameter uses a parameter policy.</p> </li> <li> <p>More than 10,000 parameters already exist in your Amazon Web Services account in the current Amazon Web Services Region.</p> </li> </ul> <p>For more information about configuring the default tier option, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/ps-default-tier.html">Specifying a default parameter tier</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
        ),
      ),
    ]),
  ),
  Policies: v.optional(
    v.intersect([
      ParameterPoliciesSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>One or more policies to apply to a parameter. This operation takes a JSON array. Parameter Store, a capability of Amazon Web Services Systems Manager supports the following policy types:</p> <p>Expiration: This policy deletes the parameter after it expires. When you create the policy, you specify the expiration date. You can update the expiration date and time by updating the policy. Updating the <i>parameter</i> doesn't affect the expiration date and time. When the expiration time is reached, Parameter Store deletes the parameter.</p> <p>ExpirationNotification: This policy initiates an event in Amazon CloudWatch Events that notifies you about the expiration. By using this policy, you can receive notification before or after the expiration time is reached, in units of days or hours.</p> <p>NoChangeNotification: This policy initiates a CloudWatch Events event if a parameter hasn't been modified for a specified period of time. This policy type is useful when, for example, a secret needs to be changed within a period of time, but it hasn't been changed.</p> <p>All existing policies are preserved until you send new policies or an empty policy. For more information about parameter policies, see <a href=\"https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-policies.html\">Assigning parameter policies</a>. </p>",
        ),
      ),
    ]),
  ),
  DataType: v.optional(
    v.intersect([
      ParameterDataTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The data type for a <code>String</code> parameter. Supported data types include plain text and Amazon Machine Image (AMI) IDs.</p> <p> <b>The following data type values are supported.</b> </p> <ul> <li> <p> <code>text</code> </p> </li> <li> <p> <code>aws:ec2:image</code> </p> </li> <li> <p> <code>aws:ssm:integration</code> </p> </li> </ul> <p>When you create a <code>String</code> parameter and specify <code>aws:ec2:image</code>, Amazon Web Services Systems Manager validates the parameter value is in the required format, such as <code>ami-12345abcdeEXAMPLE</code>, and that the specified AMI is available in your Amazon Web Services account.</p> <note> <p>If the action is successful, the service sends back an HTTP 200 response which indicates a successful <code>PutParameter</code> call for all cases except for data type <code>aws:ec2:image</code>. If you call <code>PutParameter</code> with <code>aws:ec2:image</code> data type, a successful HTTP 200 response does not guarantee that your parameter was successfully created or updated. The <code>aws:ec2:image</code> value is validated asynchronously, and the <code>PutParameter</code> call returns before the validation is complete. If you submit an invalid AMI value, the PutParameter operation will return success, but the asynchronous validation will fail and the parameter will not be created or updated. To monitor whether your <code>aws:ec2:image</code> parameters are created successfully, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-cwe.html">Setting up notifications or trigger actions based on Parameter Store events</a>. For more information about AMI format validation , see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-ec2-aliases.html">Native parameter support for Amazon Machine Image (AMI) IDs</a>. </p> </note>',
        ),
      ),
    ]),
  ),
})

export type PutParameterRequest = v.InferOutput<typeof PutParameterRequestSchema>

export const ParameterLimitExceededSchema = v.any()

export type ParameterLimitExceeded = v.InferOutput<typeof ParameterLimitExceededSchema>

export const ParameterAlreadyExistsSchema = v.any()

export type ParameterAlreadyExists = v.InferOutput<typeof ParameterAlreadyExistsSchema>

export const HierarchyLevelLimitExceededExceptionSchema = v.any()

export type HierarchyLevelLimitExceededException = v.InferOutput<
  typeof HierarchyLevelLimitExceededExceptionSchema
>

export const HierarchyTypeMismatchExceptionSchema = v.any()

export type HierarchyTypeMismatchException = v.InferOutput<
  typeof HierarchyTypeMismatchExceptionSchema
>

export const InvalidAllowedPatternExceptionSchema = v.any()

export type InvalidAllowedPatternException = v.InferOutput<
  typeof InvalidAllowedPatternExceptionSchema
>

export const ParameterMaxVersionLimitExceededSchema = v.any()

export type ParameterMaxVersionLimitExceeded = v.InferOutput<
  typeof ParameterMaxVersionLimitExceededSchema
>

export const ParameterPatternMismatchExceptionSchema = v.any()

export type ParameterPatternMismatchException = v.InferOutput<
  typeof ParameterPatternMismatchExceptionSchema
>

export const UnsupportedParameterTypeSchema = v.any()

export type UnsupportedParameterType = v.InferOutput<typeof UnsupportedParameterTypeSchema>

export const PoliciesLimitExceededExceptionSchema = v.any()

export type PoliciesLimitExceededException = v.InferOutput<
  typeof PoliciesLimitExceededExceptionSchema
>

export const InvalidPolicyTypeExceptionSchema = v.any()

export type InvalidPolicyTypeException = v.InferOutput<typeof InvalidPolicyTypeExceptionSchema>

export const InvalidPolicyAttributeExceptionSchema = v.any()

export type InvalidPolicyAttributeException = v.InferOutput<
  typeof InvalidPolicyAttributeExceptionSchema
>

export const IncompatiblePolicyExceptionSchema = v.any()

export type IncompatiblePolicyException = v.InferOutput<typeof IncompatiblePolicyExceptionSchema>

export const PutResourcePolicyResponseSchema = v.partial(
  v.object({
    PolicyId: v.intersect([
      PolicyIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The policy ID. To update a policy, you must specify <code>PolicyId</code> and <code>PolicyHash</code>.',
        ),
      ),
    ]),
    PolicyHash: v.intersect([
      PolicyHashSchema,
      v.pipe(v.any(), v.description('ID of the current policy version.')),
    ]),
  }),
)

export type PutResourcePolicyResponse = v.InferOutput<typeof PutResourcePolicyResponseSchema>

export const PutResourcePolicyRequestSchema = v.object({
  ResourceArn: v.intersect([
    ResourceArnStringSchema,
    v.pipe(
      v.any(),
      v.description(
        'Amazon Resource Name (ARN) of the resource to which you want to attach a policy.',
      ),
    ),
  ]),
  Policy: v.intersect([
    PolicySchema,
    v.pipe(v.any(), v.description('A policy you want to associate with a resource.')),
  ]),
  PolicyId: v.optional(
    v.intersect([PolicyIdSchema, v.pipe(v.any(), v.description('The policy ID.'))]),
  ),
  PolicyHash: v.optional(
    v.intersect([
      PolicyHashSchema,
      v.pipe(
        v.any(),
        v.description(
          'ID of the current policy version. The hash helps to prevent a situation where multiple users attempt to overwrite a policy. You must provide this hash when updating or deleting a policy.',
        ),
      ),
    ]),
  ),
})

export type PutResourcePolicyRequest = v.InferOutput<typeof PutResourcePolicyRequestSchema>

export const ResourcePolicyLimitExceededExceptionSchema = v.any()

export type ResourcePolicyLimitExceededException = v.InferOutput<
  typeof ResourcePolicyLimitExceededExceptionSchema
>

export const RegisterDefaultPatchBaselineResultSchema = v.partial(
  v.object({
    BaselineId: v.intersect([
      BaselineIdSchema,
      v.pipe(v.any(), v.description('The ID of the default patch baseline.')),
    ]),
  }),
)

export type RegisterDefaultPatchBaselineResult = v.InferOutput<
  typeof RegisterDefaultPatchBaselineResultSchema
>

export const RegisterDefaultPatchBaselineRequestSchema = v.object({
  BaselineId: v.intersect([
    BaselineIdSchema,
    v.pipe(
      v.any(),
      v.description('The ID of the patch baseline that should be the default patch baseline.'),
    ),
  ]),
})

export type RegisterDefaultPatchBaselineRequest = v.InferOutput<
  typeof RegisterDefaultPatchBaselineRequestSchema
>

export const RegisterPatchBaselineForPatchGroupResultSchema = v.partial(
  v.object({
    BaselineId: v.intersect([
      BaselineIdSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the patch baseline the patch group was registered with.'),
      ),
    ]),
    PatchGroup: v.intersect([
      PatchGroupSchema,
      v.pipe(
        v.any(),
        v.description('The name of the patch group registered with the patch baseline.'),
      ),
    ]),
  }),
)

export type RegisterPatchBaselineForPatchGroupResult = v.InferOutput<
  typeof RegisterPatchBaselineForPatchGroupResultSchema
>

export const RegisterPatchBaselineForPatchGroupRequestSchema = v.object({
  BaselineId: v.intersect([
    BaselineIdSchema,
    v.pipe(
      v.any(),
      v.description('The ID of the patch baseline to register with the patch group.'),
    ),
  ]),
  PatchGroup: v.intersect([
    PatchGroupSchema,
    v.pipe(
      v.any(),
      v.description('The name of the patch group to be registered with the patch baseline.'),
    ),
  ]),
})

export type RegisterPatchBaselineForPatchGroupRequest = v.InferOutput<
  typeof RegisterPatchBaselineForPatchGroupRequestSchema
>

export const AlreadyExistsExceptionSchema = v.any()

export type AlreadyExistsException = v.InferOutput<typeof AlreadyExistsExceptionSchema>

export const RegisterTargetWithMaintenanceWindowResultSchema = v.partial(
  v.object({
    WindowTargetId: v.intersect([
      MaintenanceWindowTargetIdSchema,
      v.pipe(v.any(), v.description('The ID of the target definition in this maintenance window.')),
    ]),
  }),
)

export type RegisterTargetWithMaintenanceWindowResult = v.InferOutput<
  typeof RegisterTargetWithMaintenanceWindowResultSchema
>

export const RegisterTargetWithMaintenanceWindowRequestSchema = v.object({
  WindowId: v.intersect([
    MaintenanceWindowIdSchema,
    v.pipe(
      v.any(),
      v.description('The ID of the maintenance window the target should be registered with.'),
    ),
  ]),
  ResourceType: v.intersect([
    MaintenanceWindowResourceTypeSchema,
    v.pipe(
      v.any(),
      v.description('The type of target being registered with the maintenance window.'),
    ),
  ]),
  Targets: v.intersect([
    TargetsSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The targets to register with the maintenance window. In other words, the managed nodes to run commands on when the maintenance window runs.</p> <note> <p>If a single maintenance window task is registered with multiple targets, its task invocations occur sequentially and not in parallel. If your task must run on multiple targets at the same time, register a task for each target individually and assign each task the same priority level.</p> </note> <p>You can specify targets using managed node IDs, resource group names, or tags that have been applied to managed nodes.</p> <p> <b>Example 1</b>: Specify managed node IDs</p> <p> <code>Key=InstanceIds,Values=&lt;instance-id-1&gt;,&lt;instance-id-2&gt;,&lt;instance-id-3&gt;</code> </p> <p> <b>Example 2</b>: Use tag key-pairs applied to managed nodes</p> <p> <code>Key=tag:&lt;my-tag-key&gt;,Values=&lt;my-tag-value-1&gt;,&lt;my-tag-value-2&gt;</code> </p> <p> <b>Example 3</b>: Use tag-keys applied to managed nodes</p> <p> <code>Key=tag-key,Values=&lt;my-tag-key-1&gt;,&lt;my-tag-key-2&gt;</code> </p> <p> <b>Example 4</b>: Use resource group names</p> <p> <code>Key=resource-groups:Name,Values=&lt;resource-group-name&gt;</code> </p> <p> <b>Example 5</b>: Use filters for resource group types</p> <p> <code>Key=resource-groups:ResourceTypeFilters,Values=&lt;resource-type-1&gt;,&lt;resource-type-2&gt;</code> </p> <note> <p>For <code>Key=resource-groups:ResourceTypeFilters</code>, specify resource types in the following format</p> <p> <code>Key=resource-groups:ResourceTypeFilters,Values=AWS::EC2::INSTANCE,AWS::EC2::VPC</code> </p> </note> <p>For more information about these examples formats, including the best use case for each one, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/mw-cli-tutorial-targets-examples.html">Examples: Register targets with a maintenance window</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
      ),
    ),
  ]),
  OwnerInformation: v.optional(
    v.intersect([
      OwnerInformationSchema,
      v.pipe(
        v.any(),
        v.description(
          'User-provided value that will be included in any Amazon CloudWatch Events events raised while running tasks for these targets in this maintenance window.',
        ),
      ),
    ]),
  ),
  Name: v.optional(
    v.intersect([
      MaintenanceWindowNameSchema,
      v.pipe(v.any(), v.description('An optional name for the target.')),
    ]),
  ),
  Description: v.optional(
    v.intersect([
      MaintenanceWindowDescriptionSchema,
      v.pipe(v.any(), v.description('An optional description for the target.')),
    ]),
  ),
  ClientToken: v.optional(
    v.intersect([
      ClientTokenSchema,
      v.pipe(v.any(), v.description('User-provided idempotency token.')),
    ]),
  ),
})

export type RegisterTargetWithMaintenanceWindowRequest = v.InferOutput<
  typeof RegisterTargetWithMaintenanceWindowRequestSchema
>

export const RegisterTaskWithMaintenanceWindowResultSchema = v.partial(
  v.object({
    WindowTaskId: v.intersect([
      MaintenanceWindowTaskIdSchema,
      v.pipe(v.any(), v.description('The ID of the task in the maintenance window.')),
    ]),
  }),
)

export type RegisterTaskWithMaintenanceWindowResult = v.InferOutput<
  typeof RegisterTaskWithMaintenanceWindowResultSchema
>

export const RegisterTaskWithMaintenanceWindowRequestSchema = v.object({
  WindowId: v.intersect([
    MaintenanceWindowIdSchema,
    v.pipe(v.any(), v.description('The ID of the maintenance window the task should be added to.')),
  ]),
  Targets: v.optional(
    v.intersect([
      TargetsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The targets (either managed nodes or maintenance window targets).</p> <note> <p>One or more targets must be specified for maintenance window Run Command-type tasks. Depending on the task, targets are optional for other maintenance window task types (Automation, Lambda, and Step Functions). For more information about running tasks that don\'t specify targets, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/maintenance-windows-targetless-tasks.html">Registering maintenance window tasks without targets</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> </note> <p>Specify managed nodes using the following format: </p> <p> <code>Key=InstanceIds,Values=&lt;instance-id-1&gt;,&lt;instance-id-2&gt;</code> </p> <p>Specify maintenance window targets using the following format:</p> <p> <code>Key=WindowTargetIds,Values=&lt;window-target-id-1&gt;,&lt;window-target-id-2&gt;</code> </p>',
        ),
      ),
    ]),
  ),
  TaskArn: v.intersect([
    MaintenanceWindowTaskArnSchema,
    v.pipe(v.any(), v.description('The ARN of the task to run.')),
  ]),
  ServiceRoleArn: v.optional(
    v.intersect([
      ServiceRoleSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the IAM service role for Amazon Web Services Systems Manager to assume when running a maintenance window task. If you do not specify a service role ARN, Systems Manager uses your account\'s service-linked role. If no service-linked role for Systems Manager exists in your account, it is created when you run <code>RegisterTaskWithMaintenanceWindow</code>.</p> <p>For more information, see the following topics in the in the <i>Amazon Web Services Systems Manager User Guide</i>:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/using-service-linked-roles.html#slr-permissions">Using service-linked roles for Systems Manager</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-maintenance-permissions.html#maintenance-window-tasks-service-role">Should I use a service-linked role or a custom service role to run maintenance window tasks? </a> </p> </li> </ul>',
        ),
      ),
    ]),
  ),
  TaskType: v.intersect([
    MaintenanceWindowTaskTypeSchema,
    v.pipe(v.any(), v.description('The type of task being registered.')),
  ]),
  TaskParameters: v.optional(
    v.intersect([
      MaintenanceWindowTaskParametersSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The parameters that should be passed to the task when it is run.</p> <note> <p> <code>TaskParameters</code> has been deprecated. To specify parameters to pass to a task when it runs, instead use the <code>Parameters</code> option in the <code>TaskInvocationParameters</code> structure. For information about how Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> </note>',
        ),
      ),
    ]),
  ),
  TaskInvocationParameters: v.optional(
    v.intersect([
      MaintenanceWindowTaskInvocationParametersSchema,
      v.pipe(
        v.any(),
        v.description(
          'The parameters that the task should use during execution. Populate only the fields that match the task type. All other fields should be empty. ',
        ),
      ),
    ]),
  ),
  Priority: v.optional(
    v.intersect([
      MaintenanceWindowTaskPrioritySchema,
      v.pipe(
        v.any(),
        v.description(
          'The priority of the task in the maintenance window, the lower the number the higher the priority. Tasks in a maintenance window are scheduled in priority order with tasks that have the same priority scheduled in parallel.',
        ),
      ),
    ]),
  ),
  MaxConcurrency: v.optional(
    v.intersect([
      MaxConcurrencySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The maximum number of targets this task can be run for, in parallel.</p> <note> <p>Although this element is listed as "Required: No", a value can be omitted only when you are registering or updating a <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/maintenance-windows-targetless-tasks.html">targetless task</a> You must provide a value in all other cases.</p> <p>For maintenance window tasks without a target specified, you can\'t supply a value for this option. Instead, the system inserts a placeholder value of <code>1</code>. This value doesn\'t affect the running of your task.</p> </note>',
        ),
      ),
    ]),
  ),
  MaxErrors: v.optional(
    v.intersect([
      MaxErrorsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The maximum number of errors allowed before this task stops being scheduled.</p> <note> <p>Although this element is listed as "Required: No", a value can be omitted only when you are registering or updating a <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/maintenance-windows-targetless-tasks.html">targetless task</a> You must provide a value in all other cases.</p> <p>For maintenance window tasks without a target specified, you can\'t supply a value for this option. Instead, the system inserts a placeholder value of <code>1</code>. This value doesn\'t affect the running of your task.</p> </note>',
        ),
      ),
    ]),
  ),
  LoggingInfo: v.optional(
    v.intersect([
      LoggingInfoSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A structure containing information about an Amazon Simple Storage Service (Amazon S3) bucket to write managed node-level logs to. </p> <note> <p> <code>LoggingInfo</code> has been deprecated. To specify an Amazon Simple Storage Service (Amazon S3) bucket to contain logs, instead use the <code>OutputS3BucketName</code> and <code>OutputS3KeyPrefix</code> options in the <code>TaskInvocationParameters</code> structure. For information about how Amazon Web Services Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> </note>',
        ),
      ),
    ]),
  ),
  Name: v.optional(
    v.intersect([
      MaintenanceWindowNameSchema,
      v.pipe(v.any(), v.description('An optional name for the task.')),
    ]),
  ),
  Description: v.optional(
    v.intersect([
      MaintenanceWindowDescriptionSchema,
      v.pipe(v.any(), v.description('An optional description for the task.')),
    ]),
  ),
  ClientToken: v.optional(
    v.intersect([
      ClientTokenSchema,
      v.pipe(v.any(), v.description('User-provided idempotency token.')),
    ]),
  ),
  CutoffBehavior: v.optional(
    v.intersect([
      MaintenanceWindowTaskCutoffBehaviorSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Indicates whether tasks should continue to run after the cutoff time specified in the maintenance windows is reached. </p> <ul> <li> <p> <code>CONTINUE_TASK</code>: When the cutoff time is reached, any tasks that are running continue. The default value.</p> </li> <li> <p> <code>CANCEL_TASK</code>:</p> <ul> <li> <p>For Automation, Lambda, Step Functions tasks: When the cutoff time is reached, any task invocations that are already running continue, but no new task invocations are started.</p> </li> <li> <p>For Run Command tasks: When the cutoff time is reached, the system sends a <a>CancelCommand</a> operation that attempts to cancel the command associated with the task. However, there is no guarantee that the command will be terminated and the underlying process stopped.</p> </li> </ul> <p>The status for tasks that are not completed is <code>TIMED_OUT</code>.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  AlarmConfiguration: v.optional(
    v.intersect([
      AlarmConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('The CloudWatch alarm you want to apply to your maintenance window task.'),
      ),
    ]),
  ),
})

export type RegisterTaskWithMaintenanceWindowRequest = v.InferOutput<
  typeof RegisterTaskWithMaintenanceWindowRequestSchema
>

export const FeatureNotAvailableExceptionSchema = v.any()

export type FeatureNotAvailableException = v.InferOutput<typeof FeatureNotAvailableExceptionSchema>

export const RemoveTagsFromResourceResultSchema = v.partial(v.object({}))

export type RemoveTagsFromResourceResult = v.InferOutput<typeof RemoveTagsFromResourceResultSchema>

export const KeyListSchema = v.array(TagKeySchema)

export type KeyList = v.InferOutput<typeof KeyListSchema>

export const RemoveTagsFromResourceRequestSchema = v.object({
  ResourceType: v.intersect([
    ResourceTypeForTaggingSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The type of resource from which you want to remove a tag.</p> <note> <p>The <code>ManagedInstance</code> type for this API operation is only for on-premises managed nodes. Specify the name of the managed node in the following format: <code>mi-<i>ID_number</i> </code>. For example, <code>mi-1a2b3c4d5e6f</code>.</p> </note>',
      ),
    ),
  ]),
  ResourceId: v.intersect([
    ResourceIdSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ID of the resource from which you want to remove tags. For example:</p> <p>ManagedInstance: mi-012345abcde</p> <p>MaintenanceWindow: mw-012345abcde</p> <p> <code>Automation</code>: <code>example-c160-4567-8519-012345abcde</code> </p> <p>PatchBaseline: pb-012345abcde</p> <p>OpsMetadata object: <code>ResourceID</code> for tagging is created from the Amazon Resource Name (ARN) for the object. Specifically, <code>ResourceID</code> is created from the strings that come after the word <code>opsmetadata</code> in the ARN. For example, an OpsMetadata object with an ARN of <code>arn:aws:ssm:us-east-2:1234567890:opsmetadata/aws/ssm/MyGroup/appmanager</code> has a <code>ResourceID</code> of either <code>aws/ssm/MyGroup/appmanager</code> or <code>/aws/ssm/MyGroup/appmanager</code>.</p> <p>For the Document and Parameter values, use the name of the resource.</p> <note> <p>The <code>ManagedInstance</code> type for this API operation is only for on-premises managed nodes. Specify the name of the managed node in the following format: mi-ID_number. For example, mi-1a2b3c4d5e6f.</p> </note>',
      ),
    ),
  ]),
  TagKeys: v.intersect([
    KeyListSchema,
    v.pipe(v.any(), v.description('Tag keys that you want to remove from the specified resource.')),
  ]),
})

export type RemoveTagsFromResourceRequest = v.InferOutput<
  typeof RemoveTagsFromResourceRequestSchema
>

export const ResetServiceSettingResultSchema = v.pipe(
  v.partial(
    v.object({
      ServiceSetting: v.intersect([
        ServiceSettingSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current, effective service setting after calling the ResetServiceSetting API operation.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The result body of the ResetServiceSetting API operation.'),
)

export type ResetServiceSettingResult = v.InferOutput<typeof ResetServiceSettingResultSchema>

export const ResetServiceSettingRequestSchema = v.pipe(
  v.object({
    SettingId: v.intersect([
      ServiceSettingIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the service setting to reset. The setting ID can be one of the following.</p> <ul> <li> <p> <code>/ssm/managed-instance/default-ec2-instance-management-role</code> </p> </li> <li> <p> <code>/ssm/automation/customer-script-log-destination</code> </p> </li> <li> <p> <code>/ssm/automation/customer-script-log-group-name</code> </p> </li> <li> <p> <code>/ssm/documents/console/public-sharing-permission</code> </p> </li> <li> <p> <code>/ssm/managed-instance/activation-tier</code> </p> </li> <li> <p> <code>/ssm/opsinsights/opscenter</code> </p> </li> <li> <p> <code>/ssm/parameter-store/default-parameter-tier</code> </p> </li> <li> <p> <code>/ssm/parameter-store/high-throughput-enabled</code> </p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.description('The request body of the ResetServiceSetting API operation.'),
)

export type ResetServiceSettingRequest = v.InferOutput<typeof ResetServiceSettingRequestSchema>

export const TokenValueSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(300))

export type TokenValue = v.InferOutput<typeof TokenValueSchema>

export const StreamUrlSchema = v.string()

export type StreamUrl = v.InferOutput<typeof StreamUrlSchema>

export const ResumeSessionResponseSchema = v.partial(
  v.object({
    SessionId: v.intersect([
      SessionIdSchema,
      v.pipe(v.any(), v.description('The ID of the session.')),
    ]),
    TokenValue: v.intersect([
      TokenValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'An encrypted token value containing session and caller information. Used to authenticate the connection to the managed node.',
        ),
      ),
    ]),
    StreamUrl: v.intersect([
      StreamUrlSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A URL back to SSM Agent on the managed node that the Session Manager client uses to send commands and receive output from the managed node. Format: <code>wss://ssmmessages.<b>region</b>.amazonaws.com/v1/data-channel/<b>session-id</b>?stream=(input|output)</code>.</p> <p> <b>region</b> represents the Region identifier for an Amazon Web Services Region supported by Amazon Web Services Systems Manager, such as <code>us-east-2</code> for the US East (Ohio) Region. For a list of supported <b>region</b> values, see the <b>Region</b> column in <a href="https://docs.aws.amazon.com/general/latest/gr/ssm.html#ssm_region">Systems Manager service endpoints</a> in the <i>Amazon Web Services General Reference</i>.</p> <p> <b>session-id</b> represents the ID of a Session Manager session, such as <code>1a2b3c4dEXAMPLE</code>.</p>',
        ),
      ),
    ]),
  }),
)

export type ResumeSessionResponse = v.InferOutput<typeof ResumeSessionResponseSchema>

export const ResumeSessionRequestSchema = v.object({
  SessionId: v.intersect([
    SessionIdSchema,
    v.pipe(v.any(), v.description('The ID of the disconnected session to resume.')),
  ]),
})

export type ResumeSessionRequest = v.InferOutput<typeof ResumeSessionRequestSchema>

export const SendAutomationSignalResultSchema = v.partial(v.object({}))

export type SendAutomationSignalResult = v.InferOutput<typeof SendAutomationSignalResultSchema>

export const SignalTypeSchema = v.picklist(['Approve', 'Reject', 'StartStep', 'StopStep', 'Resume'])

export type SignalType = v.InferOutput<typeof SignalTypeSchema>

export const SendAutomationSignalRequestSchema = v.object({
  AutomationExecutionId: v.intersect([
    AutomationExecutionIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The unique identifier for an existing Automation execution that you want to send the signal to.',
      ),
    ),
  ]),
  SignalType: v.intersect([
    SignalTypeSchema,
    v.pipe(v.any(), v.description('The type of signal to send to an Automation execution. ')),
  ]),
  Payload: v.optional(
    v.intersect([
      AutomationParameterMapSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The data sent with the signal. The data schema depends on the type of signal used in the request.</p> <p>For <code>Approve</code> and <code>Reject</code> signal types, the payload is an optional comment that you can send with the signal type. For example:</p> <p> <code>Comment="Looks good"</code> </p> <p>For <code>StartStep</code> and <code>Resume</code> signal types, you must send the name of the Automation step to start or resume as the payload. For example:</p> <p> <code>StepName="step1"</code> </p> <p>For the <code>StopStep</code> signal type, you must send the step execution ID as the payload. For example:</p> <p> <code>StepExecutionId="97fff367-fc5a-4299-aed8-0123456789ab"</code> </p>',
        ),
      ),
    ]),
  ),
})

export type SendAutomationSignalRequest = v.InferOutput<typeof SendAutomationSignalRequestSchema>

export const AutomationStepNotFoundExceptionSchema = v.any()

export type AutomationStepNotFoundException = v.InferOutput<
  typeof AutomationStepNotFoundExceptionSchema
>

export const InvalidAutomationSignalExceptionSchema = v.any()

export type InvalidAutomationSignalException = v.InferOutput<
  typeof InvalidAutomationSignalExceptionSchema
>

export const SendCommandResultSchema = v.partial(
  v.object({
    Command: v.intersect([
      CommandSchema,
      v.pipe(
        v.any(),
        v.description(
          'The request as it was received by Systems Manager. Also provides the command ID which can be used future references to this request.',
        ),
      ),
    ]),
  }),
)

export type SendCommandResult = v.InferOutput<typeof SendCommandResultSchema>

export const SendCommandRequestSchema = v.object({
  InstanceIds: v.optional(
    v.intersect([
      InstanceIdListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The IDs of the managed nodes where the command should run. Specifying managed node IDs is most useful when you are targeting a limited number of managed nodes, though you can specify up to 50 IDs.</p> <p>To target a larger number of managed nodes, or if you prefer not to list individual node IDs, we recommend using the <code>Targets</code> option instead. Using <code>Targets</code>, which accepts tag key-value pairs to identify the managed nodes to send commands to, you can a send command to tens, hundreds, or thousands of nodes at once.</p> <p>For more information about how to use targets, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/send-commands-multiple.html">Using targets and rate controls to send commands to a fleet</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
        ),
      ),
    ]),
  ),
  Targets: v.optional(
    v.intersect([
      TargetsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An array of search criteria that targets managed nodes using a <code>Key,Value</code> combination that you specify. Specifying targets is most useful when you want to send a command to a large number of managed nodes at once. Using <code>Targets</code>, which accepts tag key-value pairs to identify managed nodes, you can send a command to tens, hundreds, or thousands of nodes at once.</p> <p>To send a command to a smaller number of managed nodes, you can use the <code>InstanceIds</code> option instead.</p> <p>For more information about how to use targets, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/send-commands-multiple.html">Sending commands to a fleet</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
        ),
      ),
    ]),
  ),
  DocumentName: v.intersect([
    DocumentARNSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the Amazon Web Services Systems Manager document (SSM document) to run. This can be a public document or a custom document. To run a shared document belonging to another account, specify the document Amazon Resource Name (ARN). For more information about how to use shared documents, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/ssm-using-shared.html">Using shared SSM documents</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> <note> <p>If you specify a document name or ARN that hasn\'t been shared with your account, you receive an <code>InvalidDocument</code> error. </p> </note>',
      ),
    ),
  ]),
  DocumentVersion: v.optional(
    v.intersect([
      DocumentVersionSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The SSM document version to use in the request. You can specify $DEFAULT, $LATEST, or a specific version number. If you run commands by using the Command Line Interface (Amazon Web Services CLI), then you must escape the first two options by using a backslash. If you specify a version number, then you don\'t need to use the backslash. For example:</p> <p>--document-version "\\$DEFAULT"</p> <p>--document-version "\\$LATEST"</p> <p>--document-version "3"</p>',
        ),
      ),
    ]),
  ),
  DocumentHash: v.optional(
    v.intersect([
      DocumentHashSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Sha256 or Sha1 hash created by the system when the document was created. </p> <note> <p>Sha1 hashes have been deprecated.</p> </note>',
        ),
      ),
    ]),
  ),
  DocumentHashType: v.optional(
    v.intersect([
      DocumentHashTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Sha256 or Sha1.</p> <note> <p>Sha1 hashes have been deprecated.</p> </note>',
        ),
      ),
    ]),
  ),
  TimeoutSeconds: v.optional(
    v.intersect([
      TimeoutSecondsSchema,
      v.pipe(
        v.any(),
        v.description(
          "If this time is reached and the command hasn't already started running, it won't run.",
        ),
      ),
    ]),
  ),
  Comment: v.optional(
    v.intersect([
      CommentSchema,
      v.pipe(
        v.any(),
        v.description(
          'User-specified information about the command, such as a brief description of what the command should do.',
        ),
      ),
    ]),
  ),
  Parameters: v.optional(
    v.intersect([
      ParametersSchema,
      v.pipe(
        v.any(),
        v.description('The required and optional parameters specified in the document being run.'),
      ),
    ]),
  ),
  OutputS3Region: v.optional(
    v.intersect([
      S3RegionSchema,
      v.pipe(
        v.any(),
        v.description(
          '(Deprecated) You can no longer specify this parameter. The system ignores it. Instead, Systems Manager automatically determines the Amazon Web Services Region of the S3 bucket.',
        ),
      ),
    ]),
  ),
  OutputS3BucketName: v.optional(
    v.intersect([
      S3BucketNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the S3 bucket where command execution responses should be stored.',
        ),
      ),
    ]),
  ),
  OutputS3KeyPrefix: v.optional(
    v.intersect([
      S3KeyPrefixSchema,
      v.pipe(
        v.any(),
        v.description(
          'The directory structure within the S3 bucket where the responses should be stored.',
        ),
      ),
    ]),
  ),
  MaxConcurrency: v.optional(
    v.intersect([
      MaxConcurrencySchema,
      v.pipe(
        v.any(),
        v.description(
          '(Optional) The maximum number of managed nodes that are allowed to run the command at the same time. You can specify a number such as 10 or a percentage such as 10%. The default value is <code>50</code>. For more information about how to use <code>MaxConcurrency</code>, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/send-commands-multiple.html#send-commands-velocity">Using concurrency controls</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
        ),
      ),
    ]),
  ),
  MaxErrors: v.optional(
    v.intersect([
      MaxErrorsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of errors allowed without the command failing. When the command fails one more time beyond the value of <code>MaxErrors</code>, the systems stops sending the command to additional targets. You can specify a number like 10 or a percentage like 10%. The default value is <code>0</code>. For more information about how to use <code>MaxErrors</code>, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/send-commands-multiple.html#send-commands-maxerrors">Using error controls</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
        ),
      ),
    ]),
  ),
  ServiceRoleArn: v.optional(
    v.intersect([
      ServiceRoleSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The ARN of the Identity and Access Management (IAM) service role to use to publish Amazon Simple Notification Service (Amazon SNS) notifications for Run Command commands.</p> <p>This role must provide the <code>sns:Publish</code> permission for your notification topic. For information about creating and using this service role, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/monitoring-sns-notifications.html">Monitoring Systems Manager status changes using Amazon SNS notifications</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
        ),
      ),
    ]),
  ),
  NotificationConfig: v.optional(
    v.intersect([
      NotificationConfigSchema,
      v.pipe(v.any(), v.description('Configurations for sending notifications.')),
    ]),
  ),
  CloudWatchOutputConfig: v.optional(
    v.intersect([
      CloudWatchOutputConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'Enables Amazon Web Services Systems Manager to send Run Command output to Amazon CloudWatch Logs. Run Command is a capability of Amazon Web Services Systems Manager.',
        ),
      ),
    ]),
  ),
  AlarmConfiguration: v.optional(
    v.intersect([
      AlarmConfigurationSchema,
      v.pipe(v.any(), v.description('The CloudWatch alarm you want to apply to your command.')),
    ]),
  ),
})

export type SendCommandRequest = v.InferOutput<typeof SendCommandRequestSchema>

export const InvalidOutputFolderSchema = v.any()

export type InvalidOutputFolder = v.InferOutput<typeof InvalidOutputFolderSchema>

export const InvalidRoleSchema = v.any()

export type InvalidRole = v.InferOutput<typeof InvalidRoleSchema>

export const InvalidNotificationConfigSchema = v.any()

export type InvalidNotificationConfig = v.InferOutput<typeof InvalidNotificationConfigSchema>

export const StartAssociationsOnceResultSchema = v.partial(v.object({}))

export type StartAssociationsOnceResult = v.InferOutput<typeof StartAssociationsOnceResultSchema>

export const AssociationIdListSchema = v.pipe(
  v.array(AssociationIdSchema),
  v.minLength(1),
  v.maxLength(10),
)

export type AssociationIdList = v.InferOutput<typeof AssociationIdListSchema>

export const StartAssociationsOnceRequestSchema = v.object({
  AssociationIds: v.intersect([
    AssociationIdListSchema,
    v.pipe(
      v.any(),
      v.description('The association IDs that you want to run immediately and only one time.'),
    ),
  ]),
})

export type StartAssociationsOnceRequest = v.InferOutput<typeof StartAssociationsOnceRequestSchema>

export const InvalidAssociationSchema = v.any()

export type InvalidAssociation = v.InferOutput<typeof InvalidAssociationSchema>

export const StartAutomationExecutionResultSchema = v.partial(
  v.object({
    AutomationExecutionId: v.intersect([
      AutomationExecutionIdSchema,
      v.pipe(v.any(), v.description('The unique ID of a newly scheduled automation execution.')),
    ]),
  }),
)

export type StartAutomationExecutionResult = v.InferOutput<
  typeof StartAutomationExecutionResultSchema
>

export const IdempotencyTokenSchema = v.pipe(
  v.string(),
  v.regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/),
  v.codePoints(36),
)

export type IdempotencyToken = v.InferOutput<typeof IdempotencyTokenSchema>

export const StartAutomationExecutionRequestSchema = v.object({
  DocumentName: v.intersect([
    DocumentARNSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the SSM document to run. This can be a public document or a custom document. To run a shared document belonging to another account, specify the document ARN. For more information about how to use shared documents, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/ssm-using-shared.html">Using shared SSM documents</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
      ),
    ),
  ]),
  DocumentVersion: v.optional(
    v.intersect([
      DocumentVersionSchema,
      v.pipe(
        v.any(),
        v.description('The version of the Automation runbook to use for this execution.'),
      ),
    ]),
  ),
  Parameters: v.optional(
    v.intersect([
      AutomationParameterMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'A key-value map of execution parameters, which match the declared parameters in the Automation runbook.',
        ),
      ),
    ]),
  ),
  ClientToken: v.optional(
    v.intersect([
      IdempotencyTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "User-provided idempotency token. The token must be unique, is case insensitive, enforces the UUID format, and can't be reused.",
        ),
      ),
    ]),
  ),
  Mode: v.optional(
    v.intersect([
      ExecutionModeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The execution mode of the automation. Valid modes include the following: Auto and Interactive. The default mode is Auto.',
        ),
      ),
    ]),
  ),
  TargetParameterName: v.optional(
    v.intersect([
      AutomationParameterKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the parameter used as the target resource for the rate-controlled execution. Required if you specify targets.',
        ),
      ),
    ]),
  ),
  Targets: v.optional(
    v.intersect([
      TargetsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A key-value mapping to target resources. Required if you specify TargetParameterName.',
        ),
      ),
    ]),
  ),
  TargetMaps: v.optional(
    v.intersect([
      TargetMapsSchema,
      v.pipe(
        v.any(),
        v.description(
          "A key-value mapping of document parameters to target resources. Both Targets and TargetMaps can't be specified together.",
        ),
      ),
    ]),
  ),
  MaxConcurrency: v.optional(
    v.intersect([
      MaxConcurrencySchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of targets allowed to run this task in parallel. You can specify a number, such as 10, or a percentage, such as 10%. The default value is <code>10</code>.',
        ),
      ),
    ]),
  ),
  MaxErrors: v.optional(
    v.intersect([
      MaxErrorsSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The number of errors that are allowed before the system stops running the automation on additional targets. You can specify either an absolute number of errors, for example 10, or a percentage of the target set, for example 10%. If you specify 3, for example, the system stops running the automation when the fourth error is received. If you specify 0, then the system stops running the automation on additional targets after the first error result is returned. If you run an automation on 50 resources and set max-errors to 10%, then the system stops running the automation on additional targets when the sixth error is received.</p> <p>Executions that are already running an automation when max-errors is reached are allowed to complete, but some of these executions may fail as well. If you need to ensure that there won't be more than max-errors failed executions, set max-concurrency to 1 so the executions proceed one at a time.</p>",
        ),
      ),
    ]),
  ),
  TargetLocations: v.optional(
    v.intersect([
      TargetLocationsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A location is a combination of Amazon Web Services Regions and/or Amazon Web Services accounts where you want to run the automation. Use this operation to start an automation in multiple Amazon Web Services Regions and multiple Amazon Web Services accounts. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-automation-multiple-accounts-and-regions.html">Running Automation workflows in multiple Amazon Web Services Regions and Amazon Web Services accounts</a> in the <i>Amazon Web Services Systems Manager User Guide</i>. ',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Optional metadata that you assign to a resource. You can specify a maximum of five tags for an automation. Tags enable you to categorize a resource in different ways, such as by purpose, owner, or environment. For example, you might want to tag an automation to identify an environment or operating system. In this case, you could specify the following key-value pairs:</p> <ul> <li> <p> <code>Key=environment,Value=test</code> </p> </li> <li> <p> <code>Key=OS,Value=Windows</code> </p> </li> </ul> <note> <p>To add tags to an existing automation, use the <a>AddTagsToResource</a> operation.</p> </note>',
        ),
      ),
    ]),
  ),
  AlarmConfiguration: v.optional(
    v.intersect([
      AlarmConfigurationSchema,
      v.pipe(v.any(), v.description('The CloudWatch alarm you want to apply to your automation.')),
    ]),
  ),
})

export type StartAutomationExecutionRequest = v.InferOutput<
  typeof StartAutomationExecutionRequestSchema
>

export const AutomationDefinitionNotFoundExceptionSchema = v.any()

export type AutomationDefinitionNotFoundException = v.InferOutput<
  typeof AutomationDefinitionNotFoundExceptionSchema
>

export const InvalidAutomationExecutionParametersExceptionSchema = v.any()

export type InvalidAutomationExecutionParametersException = v.InferOutput<
  typeof InvalidAutomationExecutionParametersExceptionSchema
>

export const AutomationExecutionLimitExceededExceptionSchema = v.any()

export type AutomationExecutionLimitExceededException = v.InferOutput<
  typeof AutomationExecutionLimitExceededExceptionSchema
>

export const AutomationDefinitionVersionNotFoundExceptionSchema = v.any()

export type AutomationDefinitionVersionNotFoundException = v.InferOutput<
  typeof AutomationDefinitionVersionNotFoundExceptionSchema
>

export const StartChangeRequestExecutionResultSchema = v.partial(
  v.object({
    AutomationExecutionId: v.intersect([
      AutomationExecutionIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique ID of a runbook workflow operation. (A runbook workflow is a type of Automation operation.) ',
        ),
      ),
    ]),
  }),
)

export type StartChangeRequestExecutionResult = v.InferOutput<
  typeof StartChangeRequestExecutionResultSchema
>

export const ChangeDetailsValueSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(32768),
)

export type ChangeDetailsValue = v.InferOutput<typeof ChangeDetailsValueSchema>

export const StartChangeRequestExecutionRequestSchema = v.object({
  ScheduledTime: v.optional(
    v.intersect([
      DateTimeSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The date and time specified in the change request to run the Automation runbooks.</p> <note> <p>The Automation runbooks specified for the runbook workflow can't run until all required approvals for the change request have been received.</p> </note>",
        ),
      ),
    ]),
  ),
  DocumentName: v.intersect([
    DocumentARNSchema,
    v.pipe(
      v.any(),
      v.description('The name of the change template document to run during the runbook workflow.'),
    ),
  ]),
  DocumentVersion: v.optional(
    v.intersect([
      DocumentVersionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The version of the change template document to run during the runbook workflow.',
        ),
      ),
    ]),
  ),
  Parameters: v.optional(
    v.intersect([
      AutomationParameterMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'A key-value map of parameters that match the declared parameters in the change template document.',
        ),
      ),
    ]),
  ),
  ChangeRequestName: v.optional(
    v.intersect([
      ChangeRequestNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the change request associated with the runbook workflow to be run.',
        ),
      ),
    ]),
  ),
  ClientToken: v.optional(
    v.intersect([
      IdempotencyTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "The user-provided idempotency token. The token must be unique, is case insensitive, enforces the UUID format, and can't be reused.",
        ),
      ),
    ]),
  ),
  AutoApprove: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Indicates whether the change request can be approved automatically without the need for manual approvals.</p> <p>If <code>AutoApprovable</code> is enabled in a change template, then setting <code>AutoApprove</code> to <code>true</code> in <code>StartChangeRequestExecution</code> creates a change request that bypasses approver review.</p> <note> <p>Change Calendar restrictions are not bypassed in this scenario. If the state of an associated calendar is <code>CLOSED</code>, change freeze approvers must still grant permission for this change request to run. If they don't, the change won't be processed until the calendar state is again <code>OPEN</code>. </p> </note>",
        ),
      ),
    ]),
  ),
  Runbooks: v.intersect([
    RunbooksSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>Information about the Automation runbooks that are run during the runbook workflow.</p> <note> <p>The Automation runbooks specified for the runbook workflow can't run until all required approvals for the change request have been received.</p> </note>",
      ),
    ),
  ]),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Optional metadata that you assign to a resource. You can specify a maximum of five tags for a change request. Tags enable you to categorize a resource in different ways, such as by purpose, owner, or environment. For example, you might want to tag a change request to identify an environment or target Amazon Web Services Region. In this case, you could specify the following key-value pairs:</p> <ul> <li> <p> <code>Key=Environment,Value=Production</code> </p> </li> <li> <p> <code>Key=Region,Value=us-east-2</code> </p> </li> </ul>',
        ),
      ),
    ]),
  ),
  ScheduledEndTime: v.optional(
    v.intersect([
      DateTimeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time that the requester expects the runbook workflow related to the change request to complete. The time is an estimate only that the requester provides for reviewers.',
        ),
      ),
    ]),
  ),
  ChangeDetails: v.optional(
    v.intersect([
      ChangeDetailsValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'User-provided details about the change. If no details are provided, content specified in the <b>Template information</b> section of the associated change template is added.',
        ),
      ),
    ]),
  ),
})

export type StartChangeRequestExecutionRequest = v.InferOutput<
  typeof StartChangeRequestExecutionRequestSchema
>

export const AutomationDefinitionNotApprovedExceptionSchema = v.any()

export type AutomationDefinitionNotApprovedException = v.InferOutput<
  typeof AutomationDefinitionNotApprovedExceptionSchema
>

export const StartSessionResponseSchema = v.partial(
  v.object({
    SessionId: v.intersect([
      SessionIdSchema,
      v.pipe(v.any(), v.description('The ID of the session.')),
    ]),
    TokenValue: v.intersect([
      TokenValueSchema,
      v.pipe(
        v.any(),
        v.description(
          "An encrypted token value containing session and caller information. This token is used to authenticate the connection to the managed node, and is valid only long enough to ensure the connection is successful. Never share your session's token.",
        ),
      ),
    ]),
    StreamUrl: v.intersect([
      StreamUrlSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A URL back to SSM Agent on the managed node that the Session Manager client uses to send commands and receive output from the node. Format: <code>wss://ssmmessages.<b>region</b>.amazonaws.com/v1/data-channel/<b>session-id</b>?stream=(input|output)</code> </p> <p> <b>region</b> represents the Region identifier for an Amazon Web Services Region supported by Amazon Web Services Systems Manager, such as <code>us-east-2</code> for the US East (Ohio) Region. For a list of supported <b>region</b> values, see the <b>Region</b> column in <a href="https://docs.aws.amazon.com/general/latest/gr/ssm.html#ssm_region">Systems Manager service endpoints</a> in the <i>Amazon Web Services General Reference</i>.</p> <p> <b>session-id</b> represents the ID of a Session Manager session, such as <code>1a2b3c4dEXAMPLE</code>.</p>',
        ),
      ),
    ]),
  }),
)

export type StartSessionResponse = v.InferOutput<typeof StartSessionResponseSchema>

export const SessionManagerParameterValueSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(65535),
)

export type SessionManagerParameterValue = v.InferOutput<typeof SessionManagerParameterValueSchema>

export const SessionManagerParameterValueListSchema = v.array(SessionManagerParameterValueSchema)

export type SessionManagerParameterValueList = v.InferOutput<
  typeof SessionManagerParameterValueListSchema
>

export const SessionManagerParametersSchema = v.record(
  v.string(),
  SessionManagerParameterValueListSchema,
)

export type SessionManagerParameters = v.InferOutput<typeof SessionManagerParametersSchema>

export const StartSessionRequestSchema = v.object({
  Target: v.intersect([
    SessionTargetSchema,
    v.pipe(v.any(), v.description('The managed node to connect to for the session.')),
  ]),
  DocumentName: v.optional(
    v.intersect([
      DocumentARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the SSM document you want to use to define the type of session, input parameters, or preferences for the session. For example, <code>SSM-SessionManagerRunShell</code>. You can call the <a>GetDocument</a> API to verify the document exists before attempting to start a session. If no document name is provided, a shell to the managed node is launched by default. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-working-with-sessions-start.html">Start a session</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
        ),
      ),
    ]),
  ),
  Reason: v.optional(
    v.intersect([
      SessionReasonSchema,
      v.pipe(
        v.any(),
        v.description(
          'The reason for connecting to the instance. This value is included in the details for the Amazon CloudWatch Events event created when you start the session.',
        ),
      ),
    ]),
  ),
  Parameters: v.optional(
    v.intersect([
      SessionManagerParametersSchema,
      v.pipe(
        v.any(),
        v.description(
          'The values you want to specify for the parameters defined in the Session document.',
        ),
      ),
    ]),
  ),
})

export type StartSessionRequest = v.InferOutput<typeof StartSessionRequestSchema>

export const TargetNotConnectedSchema = v.any()

export type TargetNotConnected = v.InferOutput<typeof TargetNotConnectedSchema>

export const StopAutomationExecutionResultSchema = v.partial(v.object({}))

export type StopAutomationExecutionResult = v.InferOutput<
  typeof StopAutomationExecutionResultSchema
>

export const StopTypeSchema = v.picklist(['Complete', 'Cancel'])

export type StopType = v.InferOutput<typeof StopTypeSchema>

export const StopAutomationExecutionRequestSchema = v.object({
  AutomationExecutionId: v.intersect([
    AutomationExecutionIdSchema,
    v.pipe(v.any(), v.description('The execution ID of the Automation to stop.')),
  ]),
  Type: v.optional(
    v.intersect([
      StopTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The stop request type. Valid types include the following: Cancel and Complete. The default type is Cancel.',
        ),
      ),
    ]),
  ),
})

export type StopAutomationExecutionRequest = v.InferOutput<
  typeof StopAutomationExecutionRequestSchema
>

export const InvalidAutomationStatusUpdateExceptionSchema = v.any()

export type InvalidAutomationStatusUpdateException = v.InferOutput<
  typeof InvalidAutomationStatusUpdateExceptionSchema
>

export const TerminateSessionResponseSchema = v.partial(
  v.object({
    SessionId: v.intersect([
      SessionIdSchema,
      v.pipe(v.any(), v.description('The ID of the session that has been terminated.')),
    ]),
  }),
)

export type TerminateSessionResponse = v.InferOutput<typeof TerminateSessionResponseSchema>

export const TerminateSessionRequestSchema = v.object({
  SessionId: v.intersect([
    SessionIdSchema,
    v.pipe(v.any(), v.description('The ID of the session to terminate.')),
  ]),
})

export type TerminateSessionRequest = v.InferOutput<typeof TerminateSessionRequestSchema>

export const UnlabelParameterVersionResultSchema = v.partial(
  v.object({
    RemovedLabels: v.intersect([
      ParameterLabelListSchema,
      v.pipe(v.any(), v.description('A list of all labels deleted from the parameter.')),
    ]),
    InvalidLabels: v.intersect([
      ParameterLabelListSchema,
      v.pipe(
        v.any(),
        v.description("The labels that aren't attached to the given parameter version."),
      ),
    ]),
  }),
)

export type UnlabelParameterVersionResult = v.InferOutput<
  typeof UnlabelParameterVersionResultSchema
>

export const UnlabelParameterVersionRequestSchema = v.object({
  Name: v.intersect([
    PSParameterNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the parameter from which you want to delete one or more labels.'),
    ),
  ]),
  ParameterVersion: v.intersect([
    PSParameterVersionSchema,
    v.pipe(
      v.any(),
      v.description(
        "The specific version of the parameter which you want to delete one or more labels from. If it isn't present, the call will fail.",
      ),
    ),
  ]),
  Labels: v.intersect([
    ParameterLabelListSchema,
    v.pipe(
      v.any(),
      v.description('One or more labels to delete from the specified parameter version.'),
    ),
  ]),
})

export type UnlabelParameterVersionRequest = v.InferOutput<
  typeof UnlabelParameterVersionRequestSchema
>

export const UpdateAssociationResultSchema = v.partial(
  v.object({
    AssociationDescription: v.intersect([
      AssociationDescriptionSchema,
      v.pipe(v.any(), v.description('The description of the association that was updated.')),
    ]),
  }),
)

export type UpdateAssociationResult = v.InferOutput<typeof UpdateAssociationResultSchema>

export const UpdateAssociationRequestSchema = v.object({
  AssociationId: v.intersect([
    AssociationIdSchema,
    v.pipe(v.any(), v.description('The ID of the association you want to update. ')),
  ]),
  Parameters: v.optional(
    v.intersect([
      ParametersSchema,
      v.pipe(
        v.any(),
        v.description(
          'The parameters you want to update for the association. If you create a parameter using Parameter Store, a capability of Amazon Web Services Systems Manager, you can reference the parameter using <code>{{ssm:parameter-name}}</code>.',
        ),
      ),
    ]),
  ),
  DocumentVersion: v.optional(
    v.intersect([
      DocumentVersionSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The document version you want update for the association. </p> <important> <p>State Manager doesn't support running associations that use a new version of a document if that document is shared from another account. State Manager always runs the <code>default</code> version of a document if shared from another account, even though the Systems Manager console shows that a new version was processed. If you want to run an association using a new version of a document shared form another account, you must set the document version to <code>default</code>.</p> </important>",
        ),
      ),
    ]),
  ),
  ScheduleExpression: v.optional(
    v.intersect([
      ScheduleExpressionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The cron expression used to schedule the association that you want to update.',
        ),
      ),
    ]),
  ),
  OutputLocation: v.optional(
    v.intersect([
      InstanceAssociationOutputLocationSchema,
      v.pipe(
        v.any(),
        v.description('An S3 bucket where you want to store the results of this request.'),
      ),
    ]),
  ),
  Name: v.optional(
    v.intersect([
      DocumentARNSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the SSM Command document or Automation runbook that contains the configuration information for the managed node.</p> <p>You can specify Amazon Web Services-predefined documents, documents you created, or a document that is shared with you from another account.</p> <p>For Systems Manager document (SSM document) that are shared with you from other Amazon Web Services accounts, you must specify the complete SSM document ARN, in the following format:</p> <p> <code>arn:aws:ssm:<i>region</i>:<i>account-id</i>:document/<i>document-name</i> </code> </p> <p>For example:</p> <p> <code>arn:aws:ssm:us-east-2:12345678912:document/My-Shared-Document</code> </p> <p>For Amazon Web Services-predefined documents and SSM documents you created in your account, you only need to specify the document name. For example, <code>AWS-ApplyPatchBaseline</code> or <code>My-Document</code>.</p>',
        ),
      ),
    ]),
  ),
  Targets: v.optional(
    v.intersect([TargetsSchema, v.pipe(v.any(), v.description('The targets of the association.'))]),
  ),
  AssociationName: v.optional(
    v.intersect([
      AssociationNameSchema,
      v.pipe(v.any(), v.description('The name of the association that you want to update.')),
    ]),
  ),
  AssociationVersion: v.optional(
    v.intersect([
      AssociationVersionSchema,
      v.pipe(
        v.any(),
        v.description(
          'This parameter is provided for concurrency control purposes. You must specify the latest association version in the service. If you want to ensure that this request succeeds, either specify <code>$LATEST</code>, or omit this parameter.',
        ),
      ),
    ]),
  ),
  AutomationTargetParameterName: v.optional(
    v.intersect([
      AutomationTargetParameterNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'Choose the parameter that will define how your automation will branch out. This target is required for associations that use an Automation runbook and target resources by using rate controls. Automation is a capability of Amazon Web Services Systems Manager.',
        ),
      ),
    ]),
  ),
  MaxErrors: v.optional(
    v.intersect([
      MaxErrorsSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The number of errors that are allowed before the system stops sending requests to run the association on additional targets. You can specify either an absolute number of errors, for example 10, or a percentage of the target set, for example 10%. If you specify 3, for example, the system stops sending requests when the fourth error is received. If you specify 0, then the system stops sending requests after the first error is returned. If you run an association on 50 managed nodes and set <code>MaxError</code> to 10%, then the system stops sending the request when the sixth error is received.</p> <p>Executions that are already running an association when <code>MaxErrors</code> is reached are allowed to complete, but some of these executions may fail as well. If you need to ensure that there won't be more than max-errors failed executions, set <code>MaxConcurrency</code> to 1 so that executions proceed one at a time.</p>",
        ),
      ),
    ]),
  ),
  MaxConcurrency: v.optional(
    v.intersect([
      MaxConcurrencySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The maximum number of targets allowed to run the association at the same time. You can specify a number, for example 10, or a percentage of the target set, for example 10%. The default value is 100%, which means all targets run the association at the same time.</p> <p>If a new managed node starts and attempts to run an association while Systems Manager is running <code>MaxConcurrency</code> associations, the association is allowed to run. During the next association interval, the new managed node will process its association within the limit specified for <code>MaxConcurrency</code>.</p>',
        ),
      ),
    ]),
  ),
  ComplianceSeverity: v.optional(
    v.intersect([
      AssociationComplianceSeveritySchema,
      v.pipe(v.any(), v.description('The severity level to assign to the association.')),
    ]),
  ),
  SyncCompliance: v.optional(
    v.intersect([
      AssociationSyncComplianceSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The mode for generating association compliance. You can specify <code>AUTO</code> or <code>MANUAL</code>. In <code>AUTO</code> mode, the system uses the status of the association execution to determine the compliance status. If the association execution runs successfully, then the association is <code>COMPLIANT</code>. If the association execution doesn't run successfully, the association is <code>NON-COMPLIANT</code>.</p> <p>In <code>MANUAL</code> mode, you must specify the <code>AssociationId</code> as a parameter for the <a>PutComplianceItems</a> API operation. In this case, compliance data isn't managed by State Manager, a capability of Amazon Web Services Systems Manager. It is managed by your direct call to the <a>PutComplianceItems</a> API operation.</p> <p>By default, all associations use <code>AUTO</code> mode.</p>",
        ),
      ),
    ]),
  ),
  ApplyOnlyAtCronInterval: v.optional(
    v.intersect([
      ApplyOnlyAtCronIntervalSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>By default, when you update an association, the system runs it immediately after it is updated and then according to the schedule you specified. Specify this option if you don't want an association to run immediately after you update it. This parameter isn't supported for rate expressions.</p> <p>If you chose this option when you created an association and later you edit that association or you make changes to the SSM document on which that association is based (by using the Documents page in the console), State Manager applies the association at the next specified cron interval. For example, if you chose the <code>Latest</code> version of an SSM document when you created an association and you edit the association by choosing a different document version on the Documents page, State Manager applies the association at the next specified cron interval if you previously selected this option. If this option wasn't selected, State Manager immediately runs the association.</p> <p>You can reset this option. To do so, specify the <code>no-apply-only-at-cron-interval</code> parameter when you update the association from the command line. This parameter forces the association to run immediately after updating it and according to the interval specified.</p>",
        ),
      ),
    ]),
  ),
  CalendarNames: v.optional(
    v.intersect([
      CalendarNameOrARNListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The names or Amazon Resource Names (ARNs) of the Change Calendar type documents you want to gate your associations under. The associations only run when that change calendar is open. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-change-calendar">Amazon Web Services Systems Manager Change Calendar</a>.',
        ),
      ),
    ]),
  ),
  TargetLocations: v.optional(
    v.intersect([
      TargetLocationsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A location is a combination of Amazon Web Services Regions and Amazon Web Services accounts where you want to run the association. Use this action to update an association in multiple Regions and multiple accounts.',
        ),
      ),
    ]),
  ),
  ScheduleOffset: v.optional(
    v.intersect([
      ScheduleOffsetSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Number of days to wait after the scheduled day to run an association. For example, if you specified a cron schedule of <code>cron(0 0 ? * THU#2 *)</code>, you could specify an offset of 3 to run the association each Sunday after the second Thursday of the month. For more information about cron schedules for associations, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/reference-cron-and-rate-expressions.html">Reference: Cron and rate expressions for Systems Manager</a> in the <i>Amazon Web Services Systems Manager User Guide</i>. </p> <note> <p>To use offsets, you must specify the <code>ApplyOnlyAtCronInterval</code> parameter. This option tells the system not to run an association immediately after you create it. </p> </note>',
        ),
      ),
    ]),
  ),
  TargetMaps: v.optional(
    v.intersect([
      TargetMapsSchema,
      v.pipe(
        v.any(),
        v.description(
          "A key-value mapping of document parameters to target resources. Both Targets and TargetMaps can't be specified together.",
        ),
      ),
    ]),
  ),
  AlarmConfiguration: v.optional(AlarmConfigurationSchema),
})

export type UpdateAssociationRequest = v.InferOutput<typeof UpdateAssociationRequestSchema>

export const InvalidUpdateSchema = v.any()

export type InvalidUpdate = v.InferOutput<typeof InvalidUpdateSchema>

export const AssociationVersionLimitExceededSchema = v.any()

export type AssociationVersionLimitExceeded = v.InferOutput<
  typeof AssociationVersionLimitExceededSchema
>

export const UpdateAssociationStatusResultSchema = v.partial(
  v.object({
    AssociationDescription: v.intersect([
      AssociationDescriptionSchema,
      v.pipe(v.any(), v.description('Information about the association.')),
    ]),
  }),
)

export type UpdateAssociationStatusResult = v.InferOutput<
  typeof UpdateAssociationStatusResultSchema
>

export const UpdateAssociationStatusRequestSchema = v.object({
  Name: v.intersect([
    DocumentARNSchema,
    v.pipe(v.any(), v.description('The name of the SSM document.')),
  ]),
  InstanceId: v.intersect([
    InstanceIdSchema,
    v.pipe(v.any(), v.description('The managed node ID.')),
  ]),
  AssociationStatus: v.intersect([
    AssociationStatusSchema,
    v.pipe(v.any(), v.description('The association status.')),
  ]),
})

export type UpdateAssociationStatusRequest = v.InferOutput<
  typeof UpdateAssociationStatusRequestSchema
>

export const StatusUnchangedSchema = v.any()

export type StatusUnchanged = v.InferOutput<typeof StatusUnchangedSchema>

export const UpdateDocumentResultSchema = v.partial(
  v.object({
    DocumentDescription: v.intersect([
      DocumentDescriptionSchema,
      v.pipe(v.any(), v.description('A description of the document that was updated.')),
    ]),
  }),
)

export type UpdateDocumentResult = v.InferOutput<typeof UpdateDocumentResultSchema>

export const UpdateDocumentRequestSchema = v.object({
  Content: v.intersect([
    DocumentContentSchema,
    v.pipe(v.any(), v.description('A valid JSON or YAML string.')),
  ]),
  Attachments: v.optional(
    v.intersect([
      AttachmentsSourceListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of key-value pairs that describe attachments to a version of a document.',
        ),
      ),
    ]),
  ),
  Name: v.intersect([
    DocumentNameSchema,
    v.pipe(v.any(), v.description('The name of the SSM document that you want to update.')),
  ]),
  DisplayName: v.optional(
    v.intersect([
      DocumentDisplayNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "The friendly name of the SSM document that you want to update. This value can differ for each version of the document. If you don't specify a value for this parameter in your request, the existing value is applied to the new document version.",
        ),
      ),
    ]),
  ),
  VersionName: v.optional(
    v.intersect([
      DocumentVersionNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional field specifying the version of the artifact you are updating with the document. For example, "Release 12, Update 6". This value is unique across all versions of a document, and can\'t be changed.',
        ),
      ),
    ]),
  ),
  DocumentVersion: v.optional(
    v.intersect([
      DocumentVersionSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The version of the document that you want to update. Currently, Systems Manager supports updating only the latest version of the document. You can specify the version number of the latest version or use the <code>$LATEST</code> variable.</p> <note> <p>If you change a document version for a State Manager association, Systems Manager immediately runs the association unless you previously specifed the <code>apply-only-at-cron-interval</code> parameter.</p> </note>',
        ),
      ),
    ]),
  ),
  DocumentFormat: v.optional(
    v.intersect([
      DocumentFormatSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specify the document format for the new document version. Systems Manager supports JSON and YAML documents. JSON is the default format.',
        ),
      ),
    ]),
  ),
  TargetType: v.optional(
    v.intersect([
      TargetTypeSchema,
      v.pipe(v.any(), v.description('Specify a new target type for the document.')),
    ]),
  ),
})

export type UpdateDocumentRequest = v.InferOutput<typeof UpdateDocumentRequestSchema>

export const DocumentVersionLimitExceededSchema = v.any()

export type DocumentVersionLimitExceeded = v.InferOutput<typeof DocumentVersionLimitExceededSchema>

export const DuplicateDocumentContentSchema = v.any()

export type DuplicateDocumentContent = v.InferOutput<typeof DuplicateDocumentContentSchema>

export const DuplicateDocumentVersionNameSchema = v.any()

export type DuplicateDocumentVersionName = v.InferOutput<typeof DuplicateDocumentVersionNameSchema>

export const DocumentDefaultVersionDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        DocumentNameSchema,
        v.pipe(v.any(), v.description('The name of the document.')),
      ]),
      DefaultVersion: v.intersect([
        DocumentVersionSchema,
        v.pipe(v.any(), v.description('The default version of the document.')),
      ]),
      DefaultVersionName: v.intersect([
        DocumentVersionNameSchema,
        v.pipe(
          v.any(),
          v.description('The default version of the artifact associated with the document.'),
        ),
      ]),
    }),
  ),
  v.description('A default version of a document.'),
)

export type DocumentDefaultVersionDescription = v.InferOutput<
  typeof DocumentDefaultVersionDescriptionSchema
>

export const UpdateDocumentDefaultVersionResultSchema = v.partial(
  v.object({
    Description: v.intersect([
      DocumentDefaultVersionDescriptionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The description of a custom document that you want to set as the default version.',
        ),
      ),
    ]),
  }),
)

export type UpdateDocumentDefaultVersionResult = v.InferOutput<
  typeof UpdateDocumentDefaultVersionResultSchema
>

export const DocumentVersionNumberSchema = v.pipe(v.string(), v.regex(/(^[1-9][0-9]*$)/))

export type DocumentVersionNumber = v.InferOutput<typeof DocumentVersionNumberSchema>

export const UpdateDocumentDefaultVersionRequestSchema = v.object({
  Name: v.intersect([
    DocumentNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of a custom document that you want to set as the default version.'),
    ),
  ]),
  DocumentVersion: v.intersect([
    DocumentVersionNumberSchema,
    v.pipe(
      v.any(),
      v.description(
        'The version of a custom document that you want to set as the default version.',
      ),
    ),
  ]),
})

export type UpdateDocumentDefaultVersionRequest = v.InferOutput<
  typeof UpdateDocumentDefaultVersionRequestSchema
>

export const UpdateDocumentMetadataResponseSchema = v.partial(v.object({}))

export type UpdateDocumentMetadataResponse = v.InferOutput<
  typeof UpdateDocumentMetadataResponseSchema
>

export const DocumentReviewActionSchema = v.picklist([
  'SendForReview',
  'UpdateReview',
  'Approve',
  'Reject',
])

export type DocumentReviewAction = v.InferOutput<typeof DocumentReviewActionSchema>

export const DocumentReviewsSchema = v.pipe(
  v.object({
    Action: v.intersect([
      DocumentReviewActionSchema,
      v.pipe(v.any(), v.description('The action to take on a document approval review request.')),
    ]),
    Comment: v.optional(
      v.intersect([
        DocumentReviewCommentListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A comment entered by a user in your organization about the document review request.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Information about a document approval review.'),
)

export type DocumentReviews = v.InferOutput<typeof DocumentReviewsSchema>

export const UpdateDocumentMetadataRequestSchema = v.object({
  Name: v.intersect([
    DocumentNameSchema,
    v.pipe(
      v.any(),
      v.description(
        "The name of the change template for which a version's metadata is to be updated.",
      ),
    ),
  ]),
  DocumentVersion: v.optional(
    v.intersect([
      DocumentVersionSchema,
      v.pipe(
        v.any(),
        v.description('The version of a change template in which to update approval metadata.'),
      ),
    ]),
  ),
  DocumentReviews: v.intersect([
    DocumentReviewsSchema,
    v.pipe(v.any(), v.description('The change template review details to update.')),
  ]),
})

export type UpdateDocumentMetadataRequest = v.InferOutput<
  typeof UpdateDocumentMetadataRequestSchema
>

export const UpdateMaintenanceWindowResultSchema = v.partial(
  v.object({
    WindowId: v.intersect([
      MaintenanceWindowIdSchema,
      v.pipe(v.any(), v.description('The ID of the created maintenance window.')),
    ]),
    Name: v.intersect([
      MaintenanceWindowNameSchema,
      v.pipe(v.any(), v.description('The name of the maintenance window.')),
    ]),
    Description: v.intersect([
      MaintenanceWindowDescriptionSchema,
      v.pipe(v.any(), v.description('An optional description of the update.')),
    ]),
    StartDate: v.intersect([
      MaintenanceWindowStringDateTimeSchema,
      v.pipe(
        v.any(),
        v.description(
          "The date and time, in ISO-8601 Extended format, for when the maintenance window is scheduled to become active. The maintenance window won't run before this specified time.",
        ),
      ),
    ]),
    EndDate: v.intersect([
      MaintenanceWindowStringDateTimeSchema,
      v.pipe(
        v.any(),
        v.description(
          "The date and time, in ISO-8601 Extended format, for when the maintenance window is scheduled to become inactive. The maintenance window won't run after this specified time.",
        ),
      ),
    ]),
    Schedule: v.intersect([
      MaintenanceWindowScheduleSchema,
      v.pipe(
        v.any(),
        v.description(
          'The schedule of the maintenance window in the form of a cron or rate expression.',
        ),
      ),
    ]),
    ScheduleTimezone: v.intersect([
      MaintenanceWindowTimezoneSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time zone that the scheduled maintenance window executions are based on, in Internet Assigned Numbers Authority (IANA) format. For example: "America/Los_Angeles", "UTC", or "Asia/Seoul". For more information, see the <a href="https://www.iana.org/time-zones">Time Zone Database</a> on the IANA website.',
        ),
      ),
    ]),
    ScheduleOffset: v.intersect([
      MaintenanceWindowOffsetSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of days to wait to run a maintenance window after the scheduled cron expression date and time.',
        ),
      ),
    ]),
    Duration: v.intersect([
      MaintenanceWindowDurationHoursSchema,
      v.pipe(v.any(), v.description('The duration of the maintenance window in hours.')),
    ]),
    Cutoff: v.intersect([
      MaintenanceWindowCutoffSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of hours before the end of the maintenance window that Amazon Web Services Systems Manager stops scheduling new tasks for execution.',
        ),
      ),
    ]),
    AllowUnassociatedTargets: v.intersect([
      MaintenanceWindowAllowUnassociatedTargetsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Whether targets must be registered with the maintenance window before tasks can be defined for those targets.',
        ),
      ),
    ]),
    Enabled: v.intersect([
      MaintenanceWindowEnabledSchema,
      v.pipe(v.any(), v.description('Whether the maintenance window is enabled.')),
    ]),
  }),
)

export type UpdateMaintenanceWindowResult = v.InferOutput<
  typeof UpdateMaintenanceWindowResultSchema
>

export const UpdateMaintenanceWindowRequestSchema = v.object({
  WindowId: v.intersect([
    MaintenanceWindowIdSchema,
    v.pipe(v.any(), v.description('The ID of the maintenance window to update.')),
  ]),
  Name: v.optional(
    v.intersect([
      MaintenanceWindowNameSchema,
      v.pipe(v.any(), v.description('The name of the maintenance window.')),
    ]),
  ),
  Description: v.optional(
    v.intersect([
      MaintenanceWindowDescriptionSchema,
      v.pipe(v.any(), v.description('An optional description for the update request.')),
    ]),
  ),
  StartDate: v.optional(
    v.intersect([
      MaintenanceWindowStringDateTimeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The date and time, in ISO-8601 Extended format, for when you want the maintenance window to become active. <code>StartDate</code> allows you to delay activation of the maintenance window until the specified future date.',
        ),
      ),
    ]),
  ),
  EndDate: v.optional(
    v.intersect([
      MaintenanceWindowStringDateTimeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The date and time, in ISO-8601 Extended format, for when you want the maintenance window to become inactive. <code>EndDate</code> allows you to set a date and time in the future when the maintenance window will no longer run.',
        ),
      ),
    ]),
  ),
  Schedule: v.optional(
    v.intersect([
      MaintenanceWindowScheduleSchema,
      v.pipe(
        v.any(),
        v.description(
          'The schedule of the maintenance window in the form of a cron or rate expression.',
        ),
      ),
    ]),
  ),
  ScheduleTimezone: v.optional(
    v.intersect([
      MaintenanceWindowTimezoneSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time zone that the scheduled maintenance window executions are based on, in Internet Assigned Numbers Authority (IANA) format. For example: "America/Los_Angeles", "UTC", or "Asia/Seoul". For more information, see the <a href="https://www.iana.org/time-zones">Time Zone Database</a> on the IANA website.',
        ),
      ),
    ]),
  ),
  ScheduleOffset: v.optional(
    v.intersect([
      MaintenanceWindowOffsetSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The number of days to wait after the date and time specified by a cron expression before running the maintenance window.</p> <p>For example, the following cron expression schedules a maintenance window to run the third Tuesday of every month at 11:30 PM.</p> <p> <code>cron(30 23 ? * TUE#3 *)</code> </p> <p>If the schedule offset is <code>2</code>, the maintenance window won't run until two days later.</p>",
        ),
      ),
    ]),
  ),
  Duration: v.optional(
    v.intersect([
      MaintenanceWindowDurationHoursSchema,
      v.pipe(v.any(), v.description('The duration of the maintenance window in hours.')),
    ]),
  ),
  Cutoff: v.optional(
    v.intersect([
      MaintenanceWindowCutoffSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of hours before the end of the maintenance window that Amazon Web Services Systems Manager stops scheduling new tasks for execution.',
        ),
      ),
    ]),
  ),
  AllowUnassociatedTargets: v.optional(
    v.intersect([
      MaintenanceWindowAllowUnassociatedTargetsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Whether targets must be registered with the maintenance window before tasks can be defined for those targets.',
        ),
      ),
    ]),
  ),
  Enabled: v.optional(
    v.intersect([
      MaintenanceWindowEnabledSchema,
      v.pipe(v.any(), v.description('Whether the maintenance window is enabled.')),
    ]),
  ),
  Replace: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "If <code>True</code>, then all fields that are required by the <a>CreateMaintenanceWindow</a> operation are also required for this API request. Optional fields that aren't specified are set to null. ",
        ),
      ),
    ]),
  ),
})

export type UpdateMaintenanceWindowRequest = v.InferOutput<
  typeof UpdateMaintenanceWindowRequestSchema
>

export const UpdateMaintenanceWindowTargetResultSchema = v.partial(
  v.object({
    WindowId: v.intersect([
      MaintenanceWindowIdSchema,
      v.pipe(v.any(), v.description('The maintenance window ID specified in the update request.')),
    ]),
    WindowTargetId: v.intersect([
      MaintenanceWindowTargetIdSchema,
      v.pipe(v.any(), v.description('The target ID specified in the update request.')),
    ]),
    Targets: v.intersect([TargetsSchema, v.pipe(v.any(), v.description('The updated targets.'))]),
    OwnerInformation: v.intersect([
      OwnerInformationSchema,
      v.pipe(v.any(), v.description('The updated owner.')),
    ]),
    Name: v.intersect([
      MaintenanceWindowNameSchema,
      v.pipe(v.any(), v.description('The updated name.')),
    ]),
    Description: v.intersect([
      MaintenanceWindowDescriptionSchema,
      v.pipe(v.any(), v.description('The updated description.')),
    ]),
  }),
)

export type UpdateMaintenanceWindowTargetResult = v.InferOutput<
  typeof UpdateMaintenanceWindowTargetResultSchema
>

export const UpdateMaintenanceWindowTargetRequestSchema = v.object({
  WindowId: v.intersect([
    MaintenanceWindowIdSchema,
    v.pipe(v.any(), v.description('The maintenance window ID with which to modify the target.')),
  ]),
  WindowTargetId: v.intersect([
    MaintenanceWindowTargetIdSchema,
    v.pipe(v.any(), v.description('The target ID to modify.')),
  ]),
  Targets: v.optional(
    v.intersect([TargetsSchema, v.pipe(v.any(), v.description('The targets to add or replace.'))]),
  ),
  OwnerInformation: v.optional(
    v.intersect([
      OwnerInformationSchema,
      v.pipe(
        v.any(),
        v.description(
          'User-provided value that will be included in any Amazon CloudWatch Events events raised while running tasks for these targets in this maintenance window.',
        ),
      ),
    ]),
  ),
  Name: v.optional(
    v.intersect([
      MaintenanceWindowNameSchema,
      v.pipe(v.any(), v.description('A name for the update.')),
    ]),
  ),
  Description: v.optional(
    v.intersect([
      MaintenanceWindowDescriptionSchema,
      v.pipe(v.any(), v.description('An optional description for the update.')),
    ]),
  ),
  Replace: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "If <code>True</code>, then all fields that are required by the <a>RegisterTargetWithMaintenanceWindow</a> operation are also required for this API request. Optional fields that aren't specified are set to null.",
        ),
      ),
    ]),
  ),
})

export type UpdateMaintenanceWindowTargetRequest = v.InferOutput<
  typeof UpdateMaintenanceWindowTargetRequestSchema
>

export const UpdateMaintenanceWindowTaskResultSchema = v.partial(
  v.object({
    WindowId: v.intersect([
      MaintenanceWindowIdSchema,
      v.pipe(v.any(), v.description('The ID of the maintenance window that was updated.')),
    ]),
    WindowTaskId: v.intersect([
      MaintenanceWindowTaskIdSchema,
      v.pipe(v.any(), v.description('The task ID of the maintenance window that was updated.')),
    ]),
    Targets: v.intersect([
      TargetsSchema,
      v.pipe(v.any(), v.description('The updated target values.')),
    ]),
    TaskArn: v.intersect([
      MaintenanceWindowTaskArnSchema,
      v.pipe(v.any(), v.description('The updated task ARN value.')),
    ]),
    ServiceRoleArn: v.intersect([
      ServiceRoleSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) service role to use to publish Amazon Simple Notification Service (Amazon SNS) notifications for maintenance window Run Command tasks.',
        ),
      ),
    ]),
    TaskParameters: v.intersect([
      MaintenanceWindowTaskParametersSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The updated parameter values.</p> <note> <p> <code>TaskParameters</code> has been deprecated. To specify parameters to pass to a task when it runs, instead use the <code>Parameters</code> option in the <code>TaskInvocationParameters</code> structure. For information about how Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> </note>',
        ),
      ),
    ]),
    TaskInvocationParameters: v.intersect([
      MaintenanceWindowTaskInvocationParametersSchema,
      v.pipe(v.any(), v.description('The updated parameter values.')),
    ]),
    Priority: v.intersect([
      MaintenanceWindowTaskPrioritySchema,
      v.pipe(v.any(), v.description('The updated priority value.')),
    ]),
    MaxConcurrency: v.intersect([
      MaxConcurrencySchema,
      v.pipe(v.any(), v.description('The updated <code>MaxConcurrency</code> value.')),
    ]),
    MaxErrors: v.intersect([
      MaxErrorsSchema,
      v.pipe(v.any(), v.description('The updated <code>MaxErrors</code> value.')),
    ]),
    LoggingInfo: v.intersect([
      LoggingInfoSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The updated logging information in Amazon S3.</p> <note> <p> <code>LoggingInfo</code> has been deprecated. To specify an Amazon Simple Storage Service (Amazon S3) bucket to contain logs, instead use the <code>OutputS3BucketName</code> and <code>OutputS3KeyPrefix</code> options in the <code>TaskInvocationParameters</code> structure. For information about how Amazon Web Services Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> </note>',
        ),
      ),
    ]),
    Name: v.intersect([
      MaintenanceWindowNameSchema,
      v.pipe(v.any(), v.description('The updated task name.')),
    ]),
    Description: v.intersect([
      MaintenanceWindowDescriptionSchema,
      v.pipe(v.any(), v.description('The updated task description.')),
    ]),
    CutoffBehavior: v.intersect([
      MaintenanceWindowTaskCutoffBehaviorSchema,
      v.pipe(
        v.any(),
        v.description(
          'The specification for whether tasks should continue to run after the cutoff time specified in the maintenance windows is reached. ',
        ),
      ),
    ]),
    AlarmConfiguration: v.intersect([
      AlarmConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The details for the CloudWatch alarm you applied to your maintenance window task.',
        ),
      ),
    ]),
  }),
)

export type UpdateMaintenanceWindowTaskResult = v.InferOutput<
  typeof UpdateMaintenanceWindowTaskResultSchema
>

export const UpdateMaintenanceWindowTaskRequestSchema = v.object({
  WindowId: v.intersect([
    MaintenanceWindowIdSchema,
    v.pipe(v.any(), v.description('The maintenance window ID that contains the task to modify.')),
  ]),
  WindowTaskId: v.intersect([
    MaintenanceWindowTaskIdSchema,
    v.pipe(v.any(), v.description('The task ID to modify.')),
  ]),
  Targets: v.optional(
    v.intersect([
      TargetsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The targets (either managed nodes or tags) to modify. Managed nodes are specified using the format <code>Key=instanceids,Values=instanceID_1,instanceID_2</code>. Tags are specified using the format <code> Key=tag_name,Values=tag_value</code>. </p> <note> <p>One or more targets must be specified for maintenance window Run Command-type tasks. Depending on the task, targets are optional for other maintenance window task types (Automation, Lambda, and Step Functions). For more information about running tasks that don\'t specify targets, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/maintenance-windows-targetless-tasks.html">Registering maintenance window tasks without targets</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> </note>',
        ),
      ),
    ]),
  ),
  TaskArn: v.optional(
    v.intersect([
      MaintenanceWindowTaskArnSchema,
      v.pipe(v.any(), v.description('The task ARN to modify.')),
    ]),
  ),
  ServiceRoleArn: v.optional(
    v.intersect([
      ServiceRoleSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the IAM service role for Amazon Web Services Systems Manager to assume when running a maintenance window task. If you do not specify a service role ARN, Systems Manager uses your account\'s service-linked role. If no service-linked role for Systems Manager exists in your account, it is created when you run <code>RegisterTaskWithMaintenanceWindow</code>.</p> <p>For more information, see the following topics in the in the <i>Amazon Web Services Systems Manager User Guide</i>:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/using-service-linked-roles.html#slr-permissions">Using service-linked roles for Systems Manager</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-maintenance-permissions.html#maintenance-window-tasks-service-role">Should I use a service-linked role or a custom service role to run maintenance window tasks? </a> </p> </li> </ul>',
        ),
      ),
    ]),
  ),
  TaskParameters: v.optional(
    v.intersect([
      MaintenanceWindowTaskParametersSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The parameters to modify.</p> <note> <p> <code>TaskParameters</code> has been deprecated. To specify parameters to pass to a task when it runs, instead use the <code>Parameters</code> option in the <code>TaskInvocationParameters</code> structure. For information about how Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> </note> <p>The map has the following format:</p> <p>Key: string, between 1 and 255 characters</p> <p>Value: an array of strings, each string is between 1 and 255 characters</p>',
        ),
      ),
    ]),
  ),
  TaskInvocationParameters: v.optional(
    v.intersect([
      MaintenanceWindowTaskInvocationParametersSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The parameters that the task should use during execution. Populate only the fields that match the task type. All other fields should be empty.</p> <important> <p>When you update a maintenance window task that has options specified in <code>TaskInvocationParameters</code>, you must provide again all the <code>TaskInvocationParameters</code> values that you want to retain. The values you don't specify again are removed. For example, suppose that when you registered a Run Command task, you specified <code>TaskInvocationParameters</code> values for <code>Comment</code>, <code>NotificationConfig</code>, and <code>OutputS3BucketName</code>. If you update the maintenance window task and specify only a different <code>OutputS3BucketName</code> value, the values for <code>Comment</code> and <code>NotificationConfig</code> are removed.</p> </important>",
        ),
      ),
    ]),
  ),
  Priority: v.optional(
    v.intersect([
      MaintenanceWindowTaskPrioritySchema,
      v.pipe(
        v.any(),
        v.description(
          'The new task priority to specify. The lower the number, the higher the priority. Tasks that have the same priority are scheduled in parallel.',
        ),
      ),
    ]),
  ),
  MaxConcurrency: v.optional(
    v.intersect([
      MaxConcurrencySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The new <code>MaxConcurrency</code> value you want to specify. <code>MaxConcurrency</code> is the number of targets that are allowed to run this task, in parallel.</p> <note> <p>Although this element is listed as "Required: No", a value can be omitted only when you are registering or updating a <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/maintenance-windows-targetless-tasks.html">targetless task</a> You must provide a value in all other cases.</p> <p>For maintenance window tasks without a target specified, you can\'t supply a value for this option. Instead, the system inserts a placeholder value of <code>1</code>. This value doesn\'t affect the running of your task.</p> </note>',
        ),
      ),
    ]),
  ),
  MaxErrors: v.optional(
    v.intersect([
      MaxErrorsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The new <code>MaxErrors</code> value to specify. <code>MaxErrors</code> is the maximum number of errors that are allowed before the task stops being scheduled.</p> <note> <p>Although this element is listed as "Required: No", a value can be omitted only when you are registering or updating a <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/maintenance-windows-targetless-tasks.html">targetless task</a> You must provide a value in all other cases.</p> <p>For maintenance window tasks without a target specified, you can\'t supply a value for this option. Instead, the system inserts a placeholder value of <code>1</code>. This value doesn\'t affect the running of your task.</p> </note>',
        ),
      ),
    ]),
  ),
  LoggingInfo: v.optional(
    v.intersect([
      LoggingInfoSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The new logging location in Amazon S3 to specify.</p> <note> <p> <code>LoggingInfo</code> has been deprecated. To specify an Amazon Simple Storage Service (Amazon S3) bucket to contain logs, instead use the <code>OutputS3BucketName</code> and <code>OutputS3KeyPrefix</code> options in the <code>TaskInvocationParameters</code> structure. For information about how Amazon Web Services Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> </note>',
        ),
      ),
    ]),
  ),
  Name: v.optional(
    v.intersect([
      MaintenanceWindowNameSchema,
      v.pipe(v.any(), v.description('The new task name to specify.')),
    ]),
  ),
  Description: v.optional(
    v.intersect([
      MaintenanceWindowDescriptionSchema,
      v.pipe(v.any(), v.description('The new task description to specify.')),
    ]),
  ),
  Replace: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "If True, then all fields that are required by the <a>RegisterTaskWithMaintenanceWindow</a> operation are also required for this API request. Optional fields that aren't specified are set to null.",
        ),
      ),
    ]),
  ),
  CutoffBehavior: v.optional(
    v.intersect([
      MaintenanceWindowTaskCutoffBehaviorSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Indicates whether tasks should continue to run after the cutoff time specified in the maintenance windows is reached. </p> <ul> <li> <p> <code>CONTINUE_TASK</code>: When the cutoff time is reached, any tasks that are running continue. The default value.</p> </li> <li> <p> <code>CANCEL_TASK</code>:</p> <ul> <li> <p>For Automation, Lambda, Step Functions tasks: When the cutoff time is reached, any task invocations that are already running continue, but no new task invocations are started.</p> </li> <li> <p>For Run Command tasks: When the cutoff time is reached, the system sends a <a>CancelCommand</a> operation that attempts to cancel the command associated with the task. However, there is no guarantee that the command will be terminated and the underlying process stopped.</p> </li> </ul> <p>The status for tasks that are not completed is <code>TIMED_OUT</code>.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  AlarmConfiguration: v.optional(
    v.intersect([
      AlarmConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('The CloudWatch alarm you want to apply to your maintenance window task.'),
      ),
    ]),
  ),
})

export type UpdateMaintenanceWindowTaskRequest = v.InferOutput<
  typeof UpdateMaintenanceWindowTaskRequestSchema
>

export const UpdateManagedInstanceRoleResultSchema = v.partial(v.object({}))

export type UpdateManagedInstanceRoleResult = v.InferOutput<
  typeof UpdateManagedInstanceRoleResultSchema
>

export const UpdateManagedInstanceRoleRequestSchema = v.object({
  InstanceId: v.intersect([
    ManagedInstanceIdSchema,
    v.pipe(v.any(), v.description('The ID of the managed node where you want to update the role.')),
  ]),
  IamRole: v.intersect([
    IamRoleSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the Identity and Access Management (IAM) role that you want to assign to the managed node. This IAM role must provide AssumeRole permissions for the Amazon Web Services Systems Manager service principal <code>ssm.amazonaws.com</code>. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-service-role.html">Create an IAM service role for a hybrid environment</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> <note> <p>You can\'t specify an IAM service-linked role for this parameter. You must create a unique role.</p> </note>',
      ),
    ),
  ]),
})

export type UpdateManagedInstanceRoleRequest = v.InferOutput<
  typeof UpdateManagedInstanceRoleRequestSchema
>

export const UpdateOpsItemResponseSchema = v.partial(v.object({}))

export type UpdateOpsItemResponse = v.InferOutput<typeof UpdateOpsItemResponseSchema>

export const OpsItemOpsDataKeysListSchema = v.array(StringSchema)

export type OpsItemOpsDataKeysList = v.InferOutput<typeof OpsItemOpsDataKeysListSchema>

export const UpdateOpsItemRequestSchema = v.object({
  Description: v.optional(
    v.intersect([
      OpsItemDescriptionSchema,
      v.pipe(
        v.any(),
        v.description(
          'Update the information about the OpsItem. Provide enough information so that users reading this OpsItem for the first time understand the issue. ',
        ),
      ),
    ]),
  ),
  OperationalData: v.optional(
    v.intersect([
      OpsItemOperationalDataSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Add new keys or edit existing key-value pairs of the OperationalData map in the OpsItem object.</p> <p>Operational data is custom data that provides useful reference details about the OpsItem. For example, you can specify log files, error strings, license keys, troubleshooting tips, or other relevant data. You enter operational data as key-value pairs. The key has a maximum length of 128 characters. The value has a maximum size of 20 KB.</p> <important> <p>Operational data keys <i>can\'t</i> begin with the following: <code>amazon</code>, <code>aws</code>, <code>amzn</code>, <code>ssm</code>, <code>/amazon</code>, <code>/aws</code>, <code>/amzn</code>, <code>/ssm</code>.</p> </important> <p>You can choose to make the data searchable by other users in the account or you can restrict search access. Searchable data means that all users with access to the OpsItem Overview page (as provided by the <a>DescribeOpsItems</a> API operation) can view and search on the specified data. Operational data that isn\'t searchable is only viewable by users who have access to the OpsItem (as provided by the <a>GetOpsItem</a> API operation).</p> <p>Use the <code>/aws/resources</code> key in OperationalData to specify a related resource in the request. Use the <code>/aws/automations</code> key in OperationalData to associate an Automation runbook with the OpsItem. To view Amazon Web Services CLI example commands that use these keys, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/OpsCenter-manually-create-OpsItems.html">Creating OpsItems manually</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
        ),
      ),
    ]),
  ),
  OperationalDataToDelete: v.optional(
    v.intersect([
      OpsItemOpsDataKeysListSchema,
      v.pipe(v.any(), v.description('Keys that you want to remove from the OperationalData map.')),
    ]),
  ),
  Notifications: v.optional(
    v.intersect([
      OpsItemNotificationsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of an SNS topic where notifications are sent when this OpsItem is edited or changed.',
        ),
      ),
    ]),
  ),
  Priority: v.optional(
    v.intersect([
      OpsItemPrioritySchema,
      v.pipe(
        v.any(),
        v.description(
          'The importance of this OpsItem in relation to other OpsItems in the system.',
        ),
      ),
    ]),
  ),
  RelatedOpsItems: v.optional(
    v.intersect([
      RelatedOpsItemsSchema,
      v.pipe(
        v.any(),
        v.description(
          'One or more OpsItems that share something in common with the current OpsItems. For example, related OpsItems can include OpsItems with similar error messages, impacted resources, or statuses for the impacted resource.',
        ),
      ),
    ]),
  ),
  Status: v.optional(
    v.intersect([
      OpsItemStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'The OpsItem status. Status can be <code>Open</code>, <code>In Progress</code>, or <code>Resolved</code>. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/OpsCenter-working-with-OpsItems-editing-details.html">Editing OpsItem details</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
        ),
      ),
    ]),
  ),
  OpsItemId: v.intersect([
    OpsItemIdSchema,
    v.pipe(v.any(), v.description('The ID of the OpsItem.')),
  ]),
  Title: v.optional(
    v.intersect([
      OpsItemTitleSchema,
      v.pipe(
        v.any(),
        v.description(
          'A short heading that describes the nature of the OpsItem and the impacted resource.',
        ),
      ),
    ]),
  ),
  Category: v.optional(
    v.intersect([
      OpsItemCategorySchema,
      v.pipe(v.any(), v.description('Specify a new category for an OpsItem.')),
    ]),
  ),
  Severity: v.optional(
    v.intersect([
      OpsItemSeveritySchema,
      v.pipe(v.any(), v.description('Specify a new severity for an OpsItem.')),
    ]),
  ),
  ActualStartTime: v.optional(
    v.intersect([
      DateTimeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time a runbook workflow started. Currently reported only for the OpsItem type <code>/aws/changerequest</code>.',
        ),
      ),
    ]),
  ),
  ActualEndTime: v.optional(
    v.intersect([
      DateTimeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time a runbook workflow ended. Currently reported only for the OpsItem type <code>/aws/changerequest</code>.',
        ),
      ),
    ]),
  ),
  PlannedStartTime: v.optional(
    v.intersect([
      DateTimeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time specified in a change request for a runbook workflow to start. Currently supported only for the OpsItem type <code>/aws/changerequest</code>.',
        ),
      ),
    ]),
  ),
  PlannedEndTime: v.optional(
    v.intersect([
      DateTimeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time specified in a change request for a runbook workflow to end. Currently supported only for the OpsItem type <code>/aws/changerequest</code>.',
        ),
      ),
    ]),
  ),
  OpsItemArn: v.optional(
    v.intersect([
      OpsItemArnSchema,
      v.pipe(v.any(), v.description('The OpsItem Amazon Resource Name (ARN).')),
    ]),
  ),
})

export type UpdateOpsItemRequest = v.InferOutput<typeof UpdateOpsItemRequestSchema>

export const UpdateOpsMetadataResultSchema = v.partial(
  v.object({
    OpsMetadataArn: v.intersect([
      OpsMetadataArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the OpsMetadata Object that was updated.'),
      ),
    ]),
  }),
)

export type UpdateOpsMetadataResult = v.InferOutput<typeof UpdateOpsMetadataResultSchema>

export const MetadataKeySchema = v.pipe(
  v.string(),
  v.regex(/^(?!\s*$).+/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type MetadataKey = v.InferOutput<typeof MetadataKeySchema>

export const MetadataKeysToDeleteListSchema = v.pipe(
  v.array(MetadataKeySchema),
  v.minLength(1),
  v.maxLength(10),
)

export type MetadataKeysToDeleteList = v.InferOutput<typeof MetadataKeysToDeleteListSchema>

export const UpdateOpsMetadataRequestSchema = v.object({
  OpsMetadataArn: v.intersect([
    OpsMetadataArnSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the OpsMetadata Object to update.'),
    ),
  ]),
  MetadataToUpdate: v.optional(
    v.intersect([
      MetadataMapSchema,
      v.pipe(v.any(), v.description('Metadata to add to an OpsMetadata object.')),
    ]),
  ),
  KeysToDelete: v.optional(
    v.intersect([
      MetadataKeysToDeleteListSchema,
      v.pipe(v.any(), v.description('The metadata keys to delete from the OpsMetadata object. ')),
    ]),
  ),
})

export type UpdateOpsMetadataRequest = v.InferOutput<typeof UpdateOpsMetadataRequestSchema>

export const OpsMetadataKeyLimitExceededExceptionSchema = v.any()

export type OpsMetadataKeyLimitExceededException = v.InferOutput<
  typeof OpsMetadataKeyLimitExceededExceptionSchema
>

export const UpdatePatchBaselineResultSchema = v.partial(
  v.object({
    BaselineId: v.intersect([
      BaselineIdSchema,
      v.pipe(v.any(), v.description('The ID of the deleted patch baseline.')),
    ]),
    Name: v.intersect([
      BaselineNameSchema,
      v.pipe(v.any(), v.description('The name of the patch baseline.')),
    ]),
    OperatingSystem: v.intersect([
      OperatingSystemSchema,
      v.pipe(
        v.any(),
        v.description('The operating system rule used by the updated patch baseline.'),
      ),
    ]),
    GlobalFilters: v.intersect([
      PatchFilterGroupSchema,
      v.pipe(
        v.any(),
        v.description('A set of global filters used to exclude patches from the baseline.'),
      ),
    ]),
    ApprovalRules: v.intersect([
      PatchRuleGroupSchema,
      v.pipe(v.any(), v.description('A set of rules used to include patches in the baseline.')),
    ]),
    ApprovedPatches: v.intersect([
      PatchIdListSchema,
      v.pipe(v.any(), v.description('A list of explicitly approved patches for the baseline.')),
    ]),
    ApprovedPatchesComplianceLevel: v.intersect([
      PatchComplianceLevelSchema,
      v.pipe(
        v.any(),
        v.description(
          'The compliance severity level assigned to the patch baseline after the update completed.',
        ),
      ),
    ]),
    ApprovedPatchesEnableNonSecurity: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether the list of approved patches includes non-security updates that should be applied to the managed nodes. The default value is <code>false</code>. Applies to Linux managed nodes only.',
        ),
      ),
    ]),
    RejectedPatches: v.intersect([
      PatchIdListSchema,
      v.pipe(v.any(), v.description('A list of explicitly rejected patches for the baseline.')),
    ]),
    RejectedPatchesAction: v.intersect([
      PatchActionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The action specified to take on patches included in the <code>RejectedPatches</code> list. A patch can be allowed only if it is a dependency of another package, or blocked entirely along with packages that include it as a dependency.',
        ),
      ),
    ]),
    CreatedDate: v.intersect([
      DateTimeSchema,
      v.pipe(v.any(), v.description('The date when the patch baseline was created.')),
    ]),
    ModifiedDate: v.intersect([
      DateTimeSchema,
      v.pipe(v.any(), v.description('The date when the patch baseline was last modified.')),
    ]),
    Description: v.intersect([
      BaselineDescriptionSchema,
      v.pipe(v.any(), v.description('A description of the patch baseline.')),
    ]),
    Sources: v.intersect([
      PatchSourceListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Information about the patches to use to update the managed nodes, including target operating systems and source repositories. Applies to Linux managed nodes only.',
        ),
      ),
    ]),
  }),
)

export type UpdatePatchBaselineResult = v.InferOutput<typeof UpdatePatchBaselineResultSchema>

export const UpdatePatchBaselineRequestSchema = v.object({
  BaselineId: v.intersect([
    BaselineIdSchema,
    v.pipe(v.any(), v.description('The ID of the patch baseline to update.')),
  ]),
  Name: v.optional(
    v.intersect([
      BaselineNameSchema,
      v.pipe(v.any(), v.description('The name of the patch baseline.')),
    ]),
  ),
  GlobalFilters: v.optional(
    v.intersect([
      PatchFilterGroupSchema,
      v.pipe(
        v.any(),
        v.description('A set of global filters used to include patches in the baseline.'),
      ),
    ]),
  ),
  ApprovalRules: v.optional(
    v.intersect([
      PatchRuleGroupSchema,
      v.pipe(v.any(), v.description('A set of rules used to include patches in the baseline.')),
    ]),
  ),
  ApprovedPatches: v.optional(
    v.intersect([
      PatchIdListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A list of explicitly approved patches for the baseline.</p> <p>For information about accepted formats for lists of approved patches and rejected patches, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager-approved-rejected-package-name-formats.html">About package name formats for approved and rejected patch lists</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
        ),
      ),
    ]),
  ),
  ApprovedPatchesComplianceLevel: v.optional(
    v.intersect([
      PatchComplianceLevelSchema,
      v.pipe(
        v.any(),
        v.description('Assigns a new compliance severity level to an existing patch baseline.'),
      ),
    ]),
  ),
  ApprovedPatchesEnableNonSecurity: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether the list of approved patches includes non-security updates that should be applied to the managed nodes. The default value is <code>false</code>. Applies to Linux managed nodes only.',
        ),
      ),
    ]),
  ),
  RejectedPatches: v.optional(
    v.intersect([
      PatchIdListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A list of explicitly rejected patches for the baseline.</p> <p>For information about accepted formats for lists of approved patches and rejected patches, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager-approved-rejected-package-name-formats.html">About package name formats for approved and rejected patch lists</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
        ),
      ),
    ]),
  ),
  RejectedPatchesAction: v.optional(
    v.intersect([
      PatchActionSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The action for Patch Manager to take on patches included in the <code>RejectedPackages</code> list.</p> <ul> <li> <p> <b> <code>ALLOW_AS_DEPENDENCY</code> </b>: A package in the <code>Rejected</code> patches list is installed only if it is a dependency of another package. It is considered compliant with the patch baseline, and its status is reported as <code>InstalledOther</code>. This is the default action if no option is specified.</p> </li> <li> <p> <b> <code>BLOCK</code> </b>: Packages in the <code>RejectedPatches</code> list, and packages that include them as dependencies, aren't installed under any circumstances. If a package was installed before it was added to the <code>Rejected</code> patches list, it is considered non-compliant with the patch baseline, and its status is reported as <code>InstalledRejected</code>.</p> </li> </ul>",
        ),
      ),
    ]),
  ),
  Description: v.optional(
    v.intersect([
      BaselineDescriptionSchema,
      v.pipe(v.any(), v.description('A description of the patch baseline.')),
    ]),
  ),
  Sources: v.optional(
    v.intersect([
      PatchSourceListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Information about the patches to use to update the managed nodes, including target operating systems and source repositories. Applies to Linux managed nodes only.',
        ),
      ),
    ]),
  ),
  Replace: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "If True, then all fields that are required by the <a>CreatePatchBaseline</a> operation are also required for this API request. Optional fields that aren't specified are set to null.",
        ),
      ),
    ]),
  ),
})

export type UpdatePatchBaselineRequest = v.InferOutput<typeof UpdatePatchBaselineRequestSchema>

export const UpdateResourceDataSyncResultSchema = v.partial(v.object({}))

export type UpdateResourceDataSyncResult = v.InferOutput<typeof UpdateResourceDataSyncResultSchema>

export const UpdateResourceDataSyncRequestSchema = v.object({
  SyncName: v.intersect([
    ResourceDataSyncNameSchema,
    v.pipe(v.any(), v.description('The name of the resource data sync you want to update.')),
  ]),
  SyncType: v.intersect([
    ResourceDataSyncTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The type of resource data sync. The supported <code>SyncType</code> is SyncFromSource.',
      ),
    ),
  ]),
  SyncSource: v.intersect([
    ResourceDataSyncSourceSchema,
    v.pipe(v.any(), v.description('Specify information about the data sources to synchronize.')),
  ]),
})

export type UpdateResourceDataSyncRequest = v.InferOutput<
  typeof UpdateResourceDataSyncRequestSchema
>

export const ResourceDataSyncConflictExceptionSchema = v.any()

export type ResourceDataSyncConflictException = v.InferOutput<
  typeof ResourceDataSyncConflictExceptionSchema
>

export const UpdateServiceSettingResultSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The result body of the UpdateServiceSetting API operation.'),
)

export type UpdateServiceSettingResult = v.InferOutput<typeof UpdateServiceSettingResultSchema>

export const UpdateServiceSettingRequestSchema = v.pipe(
  v.object({
    SettingId: v.intersect([
      ServiceSettingIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the service setting to update. For example, <code>arn:aws:ssm:us-east-1:111122223333:servicesetting/ssm/parameter-store/high-throughput-enabled</code>. The setting ID can be one of the following.</p> <ul> <li> <p> <code>/ssm/managed-instance/default-ec2-instance-management-role</code> </p> </li> <li> <p> <code>/ssm/automation/customer-script-log-destination</code> </p> </li> <li> <p> <code>/ssm/automation/customer-script-log-group-name</code> </p> </li> <li> <p> <code>/ssm/documents/console/public-sharing-permission</code> </p> </li> <li> <p> <code>/ssm/managed-instance/activation-tier</code> </p> </li> <li> <p> <code>/ssm/opsinsights/opscenter</code> </p> </li> <li> <p> <code>/ssm/parameter-store/default-parameter-tier</code> </p> </li> <li> <p> <code>/ssm/parameter-store/high-throughput-enabled</code> </p> </li> </ul> <note> <p>Permissions to update the <code>/ssm/managed-instance/default-ec2-instance-management-role</code> setting should only be provided to administrators. Implement least privilege access when allowing individuals to configure or modify the Default Host Management Configuration.</p> </note>',
        ),
      ),
    ]),
    SettingValue: v.intersect([
      ServiceSettingValueSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The new value to specify for the service setting. The following list specifies the available values for each setting.</p> <ul> <li> <p> <code>/ssm/managed-instance/default-ec2-instance-management-role: The name of an IAM role</code> </p> </li> <li> <p> <code>/ssm/automation/customer-script-log-destination</code>: <code>CloudWatch</code> </p> </li> <li> <p> <code>/ssm/automation/customer-script-log-group-name</code>: The name of an Amazon CloudWatch Logs log group</p> </li> <li> <p> <code>/ssm/documents/console/public-sharing-permission</code>: <code>Enable</code> or <code>Disable</code> </p> </li> <li> <p> <code>/ssm/managed-instance/activation-tier</code>: <code>standard</code> or <code>advanced</code> </p> </li> <li> <p> <code>/ssm/opsinsights/opscenter</code>: <code>Enabled</code> or <code>Disabled</code> </p> </li> <li> <p> <code>/ssm/parameter-store/default-parameter-tier</code>: <code>Standard</code>, <code>Advanced</code>, <code>Intelligent-Tiering</code> </p> </li> <li> <p> <code>/ssm/parameter-store/high-throughput-enabled</code>: <code>true</code> or <code>false</code> </p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.description('The request body of the UpdateServiceSetting API operation.'),
)

export type UpdateServiceSettingRequest = v.InferOutput<typeof UpdateServiceSettingRequestSchema>

export const AttributeNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))

export type AttributeName = v.InferOutput<typeof AttributeNameSchema>

export const InventoryResultItemKeySchema = v.string()

export type InventoryResultItemKey = v.InferOutput<typeof InventoryResultItemKeySchema>

export const MaintenanceWindowTaskParameterNameSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type MaintenanceWindowTaskParameterName = v.InferOutput<
  typeof MaintenanceWindowTaskParameterNameSchema
>

export const OpsAggregatorValueKeySchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(32),
)

export type OpsAggregatorValueKey = v.InferOutput<typeof OpsAggregatorValueKeySchema>

export const OpsEntityItemKeySchema = v.string()

export type OpsEntityItemKey = v.InferOutput<typeof OpsEntityItemKeySchema>

export const OpsItemDataKeySchema = v.pipe(
  v.string(),
  v.regex(/^(?!\s*$).+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type OpsItemDataKey = v.InferOutput<typeof OpsItemDataKeySchema>

export const ParameterNameSchema = v.string()

export type ParameterName = v.InferOutput<typeof ParameterNameSchema>

export const SessionManagerParameterNameSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type SessionManagerParameterName = v.InferOutput<typeof SessionManagerParameterNameSchema>

export const TargetMapKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50))

export type TargetMapKey = v.InferOutput<typeof TargetMapKeySchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAmazonSSMAddTagsToResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.AddTagsToResource'),
  }),
  json: AddTagsToResourceRequestSchema,
  response: AddTagsToResourceResultSchema,
})

export const postXAmzTargetAmazonSSMAssociateOpsItemRelatedItemHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.AssociateOpsItemRelatedItem'),
  }),
  json: AssociateOpsItemRelatedItemRequestSchema,
  response: AssociateOpsItemRelatedItemResponseSchema,
})

export const postXAmzTargetAmazonSSMCancelCommandHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.CancelCommand'),
  }),
  json: CancelCommandRequestSchema,
  response: CancelCommandResultSchema,
})

export const postXAmzTargetAmazonSSMCancelMaintenanceWindowExecutionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.CancelMaintenanceWindowExecution'),
  }),
  json: CancelMaintenanceWindowExecutionRequestSchema,
  response: CancelMaintenanceWindowExecutionResultSchema,
})

export const postXAmzTargetAmazonSSMCreateActivationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.CreateActivation'),
  }),
  json: CreateActivationRequestSchema,
  response: CreateActivationResultSchema,
})

export const postXAmzTargetAmazonSSMCreateAssociationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.CreateAssociation'),
  }),
  json: CreateAssociationRequestSchema,
  response: CreateAssociationResultSchema,
})

export const postXAmzTargetAmazonSSMCreateAssociationBatchHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.CreateAssociationBatch'),
  }),
  json: CreateAssociationBatchRequestSchema,
  response: CreateAssociationBatchResultSchema,
})

export const postXAmzTargetAmazonSSMCreateDocumentHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.CreateDocument'),
  }),
  json: CreateDocumentRequestSchema,
  response: CreateDocumentResultSchema,
})

export const postXAmzTargetAmazonSSMCreateMaintenanceWindowHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.CreateMaintenanceWindow'),
  }),
  json: CreateMaintenanceWindowRequestSchema,
  response: CreateMaintenanceWindowResultSchema,
})

export const postXAmzTargetAmazonSSMCreateOpsItemHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.CreateOpsItem'),
  }),
  json: CreateOpsItemRequestSchema,
  response: CreateOpsItemResponseSchema,
})

export const postXAmzTargetAmazonSSMCreateOpsMetadataHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.CreateOpsMetadata'),
  }),
  json: CreateOpsMetadataRequestSchema,
  response: CreateOpsMetadataResultSchema,
})

export const postXAmzTargetAmazonSSMCreatePatchBaselineHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.CreatePatchBaseline'),
  }),
  json: CreatePatchBaselineRequestSchema,
  response: CreatePatchBaselineResultSchema,
})

export const postXAmzTargetAmazonSSMCreateResourceDataSyncHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.CreateResourceDataSync'),
  }),
  json: CreateResourceDataSyncRequestSchema,
  response: CreateResourceDataSyncResultSchema,
})

export const postXAmzTargetAmazonSSMDeleteActivationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.DeleteActivation'),
  }),
  json: DeleteActivationRequestSchema,
  response: DeleteActivationResultSchema,
})

export const postXAmzTargetAmazonSSMDeleteAssociationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.DeleteAssociation'),
  }),
  json: DeleteAssociationRequestSchema,
  response: DeleteAssociationResultSchema,
})

export const postXAmzTargetAmazonSSMDeleteDocumentHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.DeleteDocument'),
  }),
  json: DeleteDocumentRequestSchema,
  response: DeleteDocumentResultSchema,
})

export const postXAmzTargetAmazonSSMDeleteInventoryHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.DeleteInventory'),
  }),
  json: DeleteInventoryRequestSchema,
  response: DeleteInventoryResultSchema,
})

export const postXAmzTargetAmazonSSMDeleteMaintenanceWindowHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.DeleteMaintenanceWindow'),
  }),
  json: DeleteMaintenanceWindowRequestSchema,
  response: DeleteMaintenanceWindowResultSchema,
})

export const postXAmzTargetAmazonSSMDeleteOpsMetadataHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.DeleteOpsMetadata'),
  }),
  json: DeleteOpsMetadataRequestSchema,
  response: DeleteOpsMetadataResultSchema,
})

export const postXAmzTargetAmazonSSMDeleteParameterHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.DeleteParameter'),
  }),
  json: DeleteParameterRequestSchema,
  response: DeleteParameterResultSchema,
})

export const postXAmzTargetAmazonSSMDeleteParametersHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.DeleteParameters'),
  }),
  json: DeleteParametersRequestSchema,
  response: DeleteParametersResultSchema,
})

export const postXAmzTargetAmazonSSMDeletePatchBaselineHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.DeletePatchBaseline'),
  }),
  json: DeletePatchBaselineRequestSchema,
  response: DeletePatchBaselineResultSchema,
})

export const postXAmzTargetAmazonSSMDeleteResourceDataSyncHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.DeleteResourceDataSync'),
  }),
  json: DeleteResourceDataSyncRequestSchema,
  response: DeleteResourceDataSyncResultSchema,
})

export const postXAmzTargetAmazonSSMDeleteResourcePolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.DeleteResourcePolicy'),
  }),
  json: DeleteResourcePolicyRequestSchema,
  response: DeleteResourcePolicyResponseSchema,
})

export const postXAmzTargetAmazonSSMDeregisterManagedInstanceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.DeregisterManagedInstance'),
  }),
  json: DeregisterManagedInstanceRequestSchema,
  response: DeregisterManagedInstanceResultSchema,
})

export const postXAmzTargetAmazonSSMDeregisterPatchBaselineForPatchGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.DeregisterPatchBaselineForPatchGroup'),
  }),
  json: DeregisterPatchBaselineForPatchGroupRequestSchema,
  response: DeregisterPatchBaselineForPatchGroupResultSchema,
})

export const postXAmzTargetAmazonSSMDeregisterTargetFromMaintenanceWindowHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.DeregisterTargetFromMaintenanceWindow'),
  }),
  json: DeregisterTargetFromMaintenanceWindowRequestSchema,
  response: DeregisterTargetFromMaintenanceWindowResultSchema,
})

export const postXAmzTargetAmazonSSMDeregisterTaskFromMaintenanceWindowHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.DeregisterTaskFromMaintenanceWindow'),
  }),
  json: DeregisterTaskFromMaintenanceWindowRequestSchema,
  response: DeregisterTaskFromMaintenanceWindowResultSchema,
})

export const postXAmzTargetAmazonSSMDescribeActivationsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.DescribeActivations'),
  }),
  json: DescribeActivationsRequestSchema,
  response: DescribeActivationsResultSchema,
})

export const postXAmzTargetAmazonSSMDescribeAssociationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.DescribeAssociation'),
  }),
  json: DescribeAssociationRequestSchema,
  response: DescribeAssociationResultSchema,
})

export const postXAmzTargetAmazonSSMDescribeAssociationExecutionTargetsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.DescribeAssociationExecutionTargets'),
  }),
  json: DescribeAssociationExecutionTargetsRequestSchema,
  response: DescribeAssociationExecutionTargetsResultSchema,
})

export const postXAmzTargetAmazonSSMDescribeAssociationExecutionsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.DescribeAssociationExecutions'),
  }),
  json: DescribeAssociationExecutionsRequestSchema,
  response: DescribeAssociationExecutionsResultSchema,
})

export const postXAmzTargetAmazonSSMDescribeAutomationExecutionsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.DescribeAutomationExecutions'),
  }),
  json: DescribeAutomationExecutionsRequestSchema,
  response: DescribeAutomationExecutionsResultSchema,
})

export const postXAmzTargetAmazonSSMDescribeAutomationStepExecutionsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.DescribeAutomationStepExecutions'),
  }),
  json: DescribeAutomationStepExecutionsRequestSchema,
  response: DescribeAutomationStepExecutionsResultSchema,
})

export const postXAmzTargetAmazonSSMDescribeAvailablePatchesHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.DescribeAvailablePatches'),
  }),
  json: DescribeAvailablePatchesRequestSchema,
  response: DescribeAvailablePatchesResultSchema,
})

export const postXAmzTargetAmazonSSMDescribeDocumentHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.DescribeDocument'),
  }),
  json: DescribeDocumentRequestSchema,
  response: DescribeDocumentResultSchema,
})

export const postXAmzTargetAmazonSSMDescribeDocumentPermissionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.DescribeDocumentPermission'),
  }),
  json: DescribeDocumentPermissionRequestSchema,
  response: DescribeDocumentPermissionResponseSchema,
})

export const postXAmzTargetAmazonSSMDescribeEffectiveInstanceAssociationsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.DescribeEffectiveInstanceAssociations'),
  }),
  json: DescribeEffectiveInstanceAssociationsRequestSchema,
  response: DescribeEffectiveInstanceAssociationsResultSchema,
})

export const postXAmzTargetAmazonSSMDescribeEffectivePatchesForPatchBaselineHandler = defineHandler(
  {
    query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonSSM.DescribeEffectivePatchesForPatchBaseline'),
    }),
    json: DescribeEffectivePatchesForPatchBaselineRequestSchema,
    response: DescribeEffectivePatchesForPatchBaselineResultSchema,
  },
)

export const postXAmzTargetAmazonSSMDescribeInstanceAssociationsStatusHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.DescribeInstanceAssociationsStatus'),
  }),
  json: DescribeInstanceAssociationsStatusRequestSchema,
  response: DescribeInstanceAssociationsStatusResultSchema,
})

export const postXAmzTargetAmazonSSMDescribeInstanceInformationHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.DescribeInstanceInformation'),
  }),
  json: DescribeInstanceInformationRequestSchema,
  response: DescribeInstanceInformationResultSchema,
})

export const postXAmzTargetAmazonSSMDescribeInstancePatchStatesHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.DescribeInstancePatchStates'),
  }),
  json: DescribeInstancePatchStatesRequestSchema,
  response: DescribeInstancePatchStatesResultSchema,
})

export const postXAmzTargetAmazonSSMDescribeInstancePatchStatesForPatchGroupHandler = defineHandler(
  {
    query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonSSM.DescribeInstancePatchStatesForPatchGroup'),
    }),
    json: DescribeInstancePatchStatesForPatchGroupRequestSchema,
    response: DescribeInstancePatchStatesForPatchGroupResultSchema,
  },
)

export const postXAmzTargetAmazonSSMDescribeInstancePatchesHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.DescribeInstancePatches'),
  }),
  json: DescribeInstancePatchesRequestSchema,
  response: DescribeInstancePatchesResultSchema,
})

export const postXAmzTargetAmazonSSMDescribeInventoryDeletionsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.DescribeInventoryDeletions'),
  }),
  json: DescribeInventoryDeletionsRequestSchema,
  response: DescribeInventoryDeletionsResultSchema,
})

export const postXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionTaskInvocationsHandler =
  defineHandler({
    query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonSSM.DescribeMaintenanceWindowExecutionTaskInvocations'),
    }),
    json: DescribeMaintenanceWindowExecutionTaskInvocationsRequestSchema,
    response: DescribeMaintenanceWindowExecutionTaskInvocationsResultSchema,
  })

export const postXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionTasksHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.DescribeMaintenanceWindowExecutionTasks'),
  }),
  json: DescribeMaintenanceWindowExecutionTasksRequestSchema,
  response: DescribeMaintenanceWindowExecutionTasksResultSchema,
})

export const postXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.DescribeMaintenanceWindowExecutions'),
  }),
  json: DescribeMaintenanceWindowExecutionsRequestSchema,
  response: DescribeMaintenanceWindowExecutionsResultSchema,
})

export const postXAmzTargetAmazonSSMDescribeMaintenanceWindowScheduleHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.DescribeMaintenanceWindowSchedule'),
  }),
  json: DescribeMaintenanceWindowScheduleRequestSchema,
  response: DescribeMaintenanceWindowScheduleResultSchema,
})

export const postXAmzTargetAmazonSSMDescribeMaintenanceWindowTargetsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.DescribeMaintenanceWindowTargets'),
  }),
  json: DescribeMaintenanceWindowTargetsRequestSchema,
  response: DescribeMaintenanceWindowTargetsResultSchema,
})

export const postXAmzTargetAmazonSSMDescribeMaintenanceWindowTasksHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.DescribeMaintenanceWindowTasks'),
  }),
  json: DescribeMaintenanceWindowTasksRequestSchema,
  response: DescribeMaintenanceWindowTasksResultSchema,
})

export const postXAmzTargetAmazonSSMDescribeMaintenanceWindowsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.DescribeMaintenanceWindows'),
  }),
  json: DescribeMaintenanceWindowsRequestSchema,
  response: DescribeMaintenanceWindowsResultSchema,
})

export const postXAmzTargetAmazonSSMDescribeMaintenanceWindowsForTargetHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.DescribeMaintenanceWindowsForTarget'),
  }),
  json: DescribeMaintenanceWindowsForTargetRequestSchema,
  response: DescribeMaintenanceWindowsForTargetResultSchema,
})

export const postXAmzTargetAmazonSSMDescribeOpsItemsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.DescribeOpsItems'),
  }),
  json: DescribeOpsItemsRequestSchema,
  response: DescribeOpsItemsResponseSchema,
})

export const postXAmzTargetAmazonSSMDescribeParametersHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.DescribeParameters'),
  }),
  json: DescribeParametersRequestSchema,
  response: DescribeParametersResultSchema,
})

export const postXAmzTargetAmazonSSMDescribePatchBaselinesHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.DescribePatchBaselines'),
  }),
  json: DescribePatchBaselinesRequestSchema,
  response: DescribePatchBaselinesResultSchema,
})

export const postXAmzTargetAmazonSSMDescribePatchGroupStateHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.DescribePatchGroupState'),
  }),
  json: DescribePatchGroupStateRequestSchema,
  response: DescribePatchGroupStateResultSchema,
})

export const postXAmzTargetAmazonSSMDescribePatchGroupsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.DescribePatchGroups'),
  }),
  json: DescribePatchGroupsRequestSchema,
  response: DescribePatchGroupsResultSchema,
})

export const postXAmzTargetAmazonSSMDescribePatchPropertiesHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.DescribePatchProperties'),
  }),
  json: DescribePatchPropertiesRequestSchema,
  response: DescribePatchPropertiesResultSchema,
})

export const postXAmzTargetAmazonSSMDescribeSessionsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.DescribeSessions'),
  }),
  json: DescribeSessionsRequestSchema,
  response: DescribeSessionsResponseSchema,
})

export const postXAmzTargetAmazonSSMDisassociateOpsItemRelatedItemHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.DisassociateOpsItemRelatedItem'),
  }),
  json: DisassociateOpsItemRelatedItemRequestSchema,
  response: DisassociateOpsItemRelatedItemResponseSchema,
})

export const postXAmzTargetAmazonSSMGetAutomationExecutionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.GetAutomationExecution'),
  }),
  json: GetAutomationExecutionRequestSchema,
  response: GetAutomationExecutionResultSchema,
})

export const postXAmzTargetAmazonSSMGetCalendarStateHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.GetCalendarState'),
  }),
  json: GetCalendarStateRequestSchema,
  response: GetCalendarStateResponseSchema,
})

export const postXAmzTargetAmazonSSMGetCommandInvocationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.GetCommandInvocation'),
  }),
  json: GetCommandInvocationRequestSchema,
  response: GetCommandInvocationResultSchema,
})

export const postXAmzTargetAmazonSSMGetConnectionStatusHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.GetConnectionStatus'),
  }),
  json: GetConnectionStatusRequestSchema,
  response: GetConnectionStatusResponseSchema,
})

export const postXAmzTargetAmazonSSMGetDefaultPatchBaselineHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.GetDefaultPatchBaseline'),
  }),
  json: GetDefaultPatchBaselineRequestSchema,
  response: GetDefaultPatchBaselineResultSchema,
})

export const postXAmzTargetAmazonSSMGetDeployablePatchSnapshotForInstanceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.GetDeployablePatchSnapshotForInstance'),
  }),
  json: GetDeployablePatchSnapshotForInstanceRequestSchema,
  response: GetDeployablePatchSnapshotForInstanceResultSchema,
})

export const postXAmzTargetAmazonSSMGetDocumentHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.GetDocument'),
  }),
  json: GetDocumentRequestSchema,
  response: GetDocumentResultSchema,
})

export const postXAmzTargetAmazonSSMGetInventoryHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.GetInventory'),
  }),
  json: GetInventoryRequestSchema,
  response: GetInventoryResultSchema,
})

export const postXAmzTargetAmazonSSMGetInventorySchemaHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.GetInventorySchema'),
  }),
  json: GetInventorySchemaRequestSchema,
  response: GetInventorySchemaResultSchema,
})

export const postXAmzTargetAmazonSSMGetMaintenanceWindowHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.GetMaintenanceWindow'),
  }),
  json: GetMaintenanceWindowRequestSchema,
  response: GetMaintenanceWindowResultSchema,
})

export const postXAmzTargetAmazonSSMGetMaintenanceWindowExecutionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.GetMaintenanceWindowExecution'),
  }),
  json: GetMaintenanceWindowExecutionRequestSchema,
  response: GetMaintenanceWindowExecutionResultSchema,
})

export const postXAmzTargetAmazonSSMGetMaintenanceWindowExecutionTaskHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.GetMaintenanceWindowExecutionTask'),
  }),
  json: GetMaintenanceWindowExecutionTaskRequestSchema,
  response: GetMaintenanceWindowExecutionTaskResultSchema,
})

export const postXAmzTargetAmazonSSMGetMaintenanceWindowExecutionTaskInvocationHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonSSM.GetMaintenanceWindowExecutionTaskInvocation'),
    }),
    json: GetMaintenanceWindowExecutionTaskInvocationRequestSchema,
    response: GetMaintenanceWindowExecutionTaskInvocationResultSchema,
  })

export const postXAmzTargetAmazonSSMGetMaintenanceWindowTaskHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.GetMaintenanceWindowTask'),
  }),
  json: GetMaintenanceWindowTaskRequestSchema,
  response: GetMaintenanceWindowTaskResultSchema,
})

export const postXAmzTargetAmazonSSMGetOpsItemHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.GetOpsItem'),
  }),
  json: GetOpsItemRequestSchema,
  response: GetOpsItemResponseSchema,
})

export const postXAmzTargetAmazonSSMGetOpsMetadataHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.GetOpsMetadata'),
  }),
  json: GetOpsMetadataRequestSchema,
  response: GetOpsMetadataResultSchema,
})

export const postXAmzTargetAmazonSSMGetOpsSummaryHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.GetOpsSummary'),
  }),
  json: GetOpsSummaryRequestSchema,
  response: GetOpsSummaryResultSchema,
})

export const postXAmzTargetAmazonSSMGetParameterHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.GetParameter'),
  }),
  json: GetParameterRequestSchema,
  response: GetParameterResultSchema,
})

export const postXAmzTargetAmazonSSMGetParameterHistoryHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.GetParameterHistory'),
  }),
  json: GetParameterHistoryRequestSchema,
  response: GetParameterHistoryResultSchema,
})

export const postXAmzTargetAmazonSSMGetParametersHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.GetParameters'),
  }),
  json: GetParametersRequestSchema,
  response: GetParametersResultSchema,
})

export const postXAmzTargetAmazonSSMGetParametersByPathHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.GetParametersByPath'),
  }),
  json: GetParametersByPathRequestSchema,
  response: GetParametersByPathResultSchema,
})

export const postXAmzTargetAmazonSSMGetPatchBaselineHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.GetPatchBaseline'),
  }),
  json: GetPatchBaselineRequestSchema,
  response: GetPatchBaselineResultSchema,
})

export const postXAmzTargetAmazonSSMGetPatchBaselineForPatchGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.GetPatchBaselineForPatchGroup'),
  }),
  json: GetPatchBaselineForPatchGroupRequestSchema,
  response: GetPatchBaselineForPatchGroupResultSchema,
})

export const postXAmzTargetAmazonSSMGetResourcePoliciesHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.GetResourcePolicies'),
  }),
  json: GetResourcePoliciesRequestSchema,
  response: GetResourcePoliciesResponseSchema,
})

export const postXAmzTargetAmazonSSMGetServiceSettingHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.GetServiceSetting'),
  }),
  json: GetServiceSettingRequestSchema,
  response: GetServiceSettingResultSchema,
})

export const postXAmzTargetAmazonSSMLabelParameterVersionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.LabelParameterVersion'),
  }),
  json: LabelParameterVersionRequestSchema,
  response: LabelParameterVersionResultSchema,
})

export const postXAmzTargetAmazonSSMListAssociationVersionsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.ListAssociationVersions'),
  }),
  json: ListAssociationVersionsRequestSchema,
  response: ListAssociationVersionsResultSchema,
})

export const postXAmzTargetAmazonSSMListAssociationsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.ListAssociations'),
  }),
  json: ListAssociationsRequestSchema,
  response: ListAssociationsResultSchema,
})

export const postXAmzTargetAmazonSSMListCommandInvocationsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.ListCommandInvocations'),
  }),
  json: ListCommandInvocationsRequestSchema,
  response: ListCommandInvocationsResultSchema,
})

export const postXAmzTargetAmazonSSMListCommandsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.ListCommands'),
  }),
  json: ListCommandsRequestSchema,
  response: ListCommandsResultSchema,
})

export const postXAmzTargetAmazonSSMListComplianceItemsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.ListComplianceItems'),
  }),
  json: ListComplianceItemsRequestSchema,
  response: ListComplianceItemsResultSchema,
})

export const postXAmzTargetAmazonSSMListComplianceSummariesHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.ListComplianceSummaries'),
  }),
  json: ListComplianceSummariesRequestSchema,
  response: ListComplianceSummariesResultSchema,
})

export const postXAmzTargetAmazonSSMListDocumentMetadataHistoryHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.ListDocumentMetadataHistory'),
  }),
  json: ListDocumentMetadataHistoryRequestSchema,
  response: ListDocumentMetadataHistoryResponseSchema,
})

export const postXAmzTargetAmazonSSMListDocumentVersionsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.ListDocumentVersions'),
  }),
  json: ListDocumentVersionsRequestSchema,
  response: ListDocumentVersionsResultSchema,
})

export const postXAmzTargetAmazonSSMListDocumentsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.ListDocuments'),
  }),
  json: ListDocumentsRequestSchema,
  response: ListDocumentsResultSchema,
})

export const postXAmzTargetAmazonSSMListInventoryEntriesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.ListInventoryEntries'),
  }),
  json: ListInventoryEntriesRequestSchema,
  response: ListInventoryEntriesResultSchema,
})

export const postXAmzTargetAmazonSSMListOpsItemEventsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.ListOpsItemEvents'),
  }),
  json: ListOpsItemEventsRequestSchema,
  response: ListOpsItemEventsResponseSchema,
})

export const postXAmzTargetAmazonSSMListOpsItemRelatedItemsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.ListOpsItemRelatedItems'),
  }),
  json: ListOpsItemRelatedItemsRequestSchema,
  response: ListOpsItemRelatedItemsResponseSchema,
})

export const postXAmzTargetAmazonSSMListOpsMetadataHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.ListOpsMetadata'),
  }),
  json: ListOpsMetadataRequestSchema,
  response: ListOpsMetadataResultSchema,
})

export const postXAmzTargetAmazonSSMListResourceComplianceSummariesHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.ListResourceComplianceSummaries'),
  }),
  json: ListResourceComplianceSummariesRequestSchema,
  response: ListResourceComplianceSummariesResultSchema,
})

export const postXAmzTargetAmazonSSMListResourceDataSyncHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.ListResourceDataSync'),
  }),
  json: ListResourceDataSyncRequestSchema,
  response: ListResourceDataSyncResultSchema,
})

export const postXAmzTargetAmazonSSMListTagsForResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResultSchema,
})

export const postXAmzTargetAmazonSSMModifyDocumentPermissionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.ModifyDocumentPermission'),
  }),
  json: ModifyDocumentPermissionRequestSchema,
  response: ModifyDocumentPermissionResponseSchema,
})

export const postXAmzTargetAmazonSSMPutComplianceItemsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.PutComplianceItems'),
  }),
  json: PutComplianceItemsRequestSchema,
  response: PutComplianceItemsResultSchema,
})

export const postXAmzTargetAmazonSSMPutInventoryHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.PutInventory'),
  }),
  json: PutInventoryRequestSchema,
  response: PutInventoryResultSchema,
})

export const postXAmzTargetAmazonSSMPutParameterHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.PutParameter'),
  }),
  json: PutParameterRequestSchema,
  response: PutParameterResultSchema,
})

export const postXAmzTargetAmazonSSMPutResourcePolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.PutResourcePolicy'),
  }),
  json: PutResourcePolicyRequestSchema,
  response: PutResourcePolicyResponseSchema,
})

export const postXAmzTargetAmazonSSMRegisterDefaultPatchBaselineHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.RegisterDefaultPatchBaseline'),
  }),
  json: RegisterDefaultPatchBaselineRequestSchema,
  response: RegisterDefaultPatchBaselineResultSchema,
})

export const postXAmzTargetAmazonSSMRegisterPatchBaselineForPatchGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.RegisterPatchBaselineForPatchGroup'),
  }),
  json: RegisterPatchBaselineForPatchGroupRequestSchema,
  response: RegisterPatchBaselineForPatchGroupResultSchema,
})

export const postXAmzTargetAmazonSSMRegisterTargetWithMaintenanceWindowHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.RegisterTargetWithMaintenanceWindow'),
  }),
  json: RegisterTargetWithMaintenanceWindowRequestSchema,
  response: RegisterTargetWithMaintenanceWindowResultSchema,
})

export const postXAmzTargetAmazonSSMRegisterTaskWithMaintenanceWindowHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.RegisterTaskWithMaintenanceWindow'),
  }),
  json: RegisterTaskWithMaintenanceWindowRequestSchema,
  response: RegisterTaskWithMaintenanceWindowResultSchema,
})

export const postXAmzTargetAmazonSSMRemoveTagsFromResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.RemoveTagsFromResource'),
  }),
  json: RemoveTagsFromResourceRequestSchema,
  response: RemoveTagsFromResourceResultSchema,
})

export const postXAmzTargetAmazonSSMResetServiceSettingHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.ResetServiceSetting'),
  }),
  json: ResetServiceSettingRequestSchema,
  response: ResetServiceSettingResultSchema,
})

export const postXAmzTargetAmazonSSMResumeSessionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.ResumeSession'),
  }),
  json: ResumeSessionRequestSchema,
  response: ResumeSessionResponseSchema,
})

export const postXAmzTargetAmazonSSMSendAutomationSignalHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.SendAutomationSignal'),
  }),
  json: SendAutomationSignalRequestSchema,
  response: SendAutomationSignalResultSchema,
})

export const postXAmzTargetAmazonSSMSendCommandHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.SendCommand'),
  }),
  json: SendCommandRequestSchema,
  response: SendCommandResultSchema,
})

export const postXAmzTargetAmazonSSMStartAssociationsOnceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.StartAssociationsOnce'),
  }),
  json: StartAssociationsOnceRequestSchema,
  response: StartAssociationsOnceResultSchema,
})

export const postXAmzTargetAmazonSSMStartAutomationExecutionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.StartAutomationExecution'),
  }),
  json: StartAutomationExecutionRequestSchema,
  response: StartAutomationExecutionResultSchema,
})

export const postXAmzTargetAmazonSSMStartChangeRequestExecutionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.StartChangeRequestExecution'),
  }),
  json: StartChangeRequestExecutionRequestSchema,
  response: StartChangeRequestExecutionResultSchema,
})

export const postXAmzTargetAmazonSSMStartSessionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.StartSession'),
  }),
  json: StartSessionRequestSchema,
  response: StartSessionResponseSchema,
})

export const postXAmzTargetAmazonSSMStopAutomationExecutionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.StopAutomationExecution'),
  }),
  json: StopAutomationExecutionRequestSchema,
  response: StopAutomationExecutionResultSchema,
})

export const postXAmzTargetAmazonSSMTerminateSessionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.TerminateSession'),
  }),
  json: TerminateSessionRequestSchema,
  response: TerminateSessionResponseSchema,
})

export const postXAmzTargetAmazonSSMUnlabelParameterVersionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.UnlabelParameterVersion'),
  }),
  json: UnlabelParameterVersionRequestSchema,
  response: UnlabelParameterVersionResultSchema,
})

export const postXAmzTargetAmazonSSMUpdateAssociationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.UpdateAssociation'),
  }),
  json: UpdateAssociationRequestSchema,
  response: UpdateAssociationResultSchema,
})

export const postXAmzTargetAmazonSSMUpdateAssociationStatusHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.UpdateAssociationStatus'),
  }),
  json: UpdateAssociationStatusRequestSchema,
  response: UpdateAssociationStatusResultSchema,
})

export const postXAmzTargetAmazonSSMUpdateDocumentHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.UpdateDocument'),
  }),
  json: UpdateDocumentRequestSchema,
  response: UpdateDocumentResultSchema,
})

export const postXAmzTargetAmazonSSMUpdateDocumentDefaultVersionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.UpdateDocumentDefaultVersion'),
  }),
  json: UpdateDocumentDefaultVersionRequestSchema,
  response: UpdateDocumentDefaultVersionResultSchema,
})

export const postXAmzTargetAmazonSSMUpdateDocumentMetadataHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.UpdateDocumentMetadata'),
  }),
  json: UpdateDocumentMetadataRequestSchema,
  response: UpdateDocumentMetadataResponseSchema,
})

export const postXAmzTargetAmazonSSMUpdateMaintenanceWindowHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.UpdateMaintenanceWindow'),
  }),
  json: UpdateMaintenanceWindowRequestSchema,
  response: UpdateMaintenanceWindowResultSchema,
})

export const postXAmzTargetAmazonSSMUpdateMaintenanceWindowTargetHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.UpdateMaintenanceWindowTarget'),
  }),
  json: UpdateMaintenanceWindowTargetRequestSchema,
  response: UpdateMaintenanceWindowTargetResultSchema,
})

export const postXAmzTargetAmazonSSMUpdateMaintenanceWindowTaskHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.UpdateMaintenanceWindowTask'),
  }),
  json: UpdateMaintenanceWindowTaskRequestSchema,
  response: UpdateMaintenanceWindowTaskResultSchema,
})

export const postXAmzTargetAmazonSSMUpdateManagedInstanceRoleHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.UpdateManagedInstanceRole'),
  }),
  json: UpdateManagedInstanceRoleRequestSchema,
  response: UpdateManagedInstanceRoleResultSchema,
})

export const postXAmzTargetAmazonSSMUpdateOpsItemHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.UpdateOpsItem'),
  }),
  json: UpdateOpsItemRequestSchema,
  response: UpdateOpsItemResponseSchema,
})

export const postXAmzTargetAmazonSSMUpdateOpsMetadataHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.UpdateOpsMetadata'),
  }),
  json: UpdateOpsMetadataRequestSchema,
  response: UpdateOpsMetadataResultSchema,
})

export const postXAmzTargetAmazonSSMUpdatePatchBaselineHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.UpdatePatchBaseline'),
  }),
  json: UpdatePatchBaselineRequestSchema,
  response: UpdatePatchBaselineResultSchema,
})

export const postXAmzTargetAmazonSSMUpdateResourceDataSyncHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.UpdateResourceDataSync'),
  }),
  json: UpdateResourceDataSyncRequestSchema,
  response: UpdateResourceDataSyncResultSchema,
})

export const postXAmzTargetAmazonSSMUpdateServiceSettingHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonSSM.UpdateServiceSetting'),
  }),
  json: UpdateServiceSettingRequestSchema,
  response: UpdateServiceSettingResultSchema,
})
