import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AddTagsToResourceResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'AddTagsToResourceResult' }),
)

export type AddTagsToResourceResult = v.InferOutput<typeof AddTagsToResourceResultSchema>

export const ResourceTypeForTaggingSchema = v.pipe(
  v.picklist([
    'Document',
    'ManagedInstance',
    'MaintenanceWindow',
    'Parameter',
    'PatchBaseline',
    'OpsItem',
    'OpsMetadata',
    'Automation',
    'Association',
  ]),
  v.metadata({ ref: 'ResourceTypeForTagging' }),
)

export type ResourceTypeForTagging = v.InferOutput<typeof ResourceTypeForTaggingSchema>

export const ResourceIdSchema = v.pipe(v.string(), v.metadata({ ref: 'ResourceId' }))

export type ResourceId = v.InferOutput<typeof ResourceIdSchema>

export const TagKeySchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
    v.minCodePoints(0),
    v.maxCodePoints(256),
  ),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.pipe(
    v.object({
      Key: v.intersect([TagKeySchema, v.pipe(v.any(), v.description('The name of the tag.'))]),
      Value: v.intersect([TagValueSchema, v.pipe(v.any(), v.description('The value of the tag.'))]),
    }),
    v.description(
      'Metadata that you assign to your Amazon Web Services resources. Tags enable you to categorize your resources in different ways, for example, by purpose, owner, or environment. In Amazon Web Services Systems Manager, you can apply tags to Systems Manager documents (SSM documents), managed nodes, maintenance windows, parameters, patch baselines, OpsItems, and OpsMetadata.',
    ),
  ),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.pipe(
  v.pipe(v.array(TagSchema), v.maxLength(1000)),
  v.metadata({ ref: 'TagList' }),
)

export type TagList = v.InferOutput<typeof TagListSchema>

export const AddTagsToResourceRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AddTagsToResourceRequest' }),
)

export type AddTagsToResourceRequest = v.InferOutput<typeof AddTagsToResourceRequestSchema>

export const InvalidResourceTypeSchema = v.pipe(v.any(), v.metadata({ ref: 'InvalidResourceType' }))

export type InvalidResourceType = v.InferOutput<typeof InvalidResourceTypeSchema>

export const InvalidResourceIdSchema = v.pipe(v.any(), v.metadata({ ref: 'InvalidResourceId' }))

export type InvalidResourceId = v.InferOutput<typeof InvalidResourceIdSchema>

export const InternalServerErrorSchema = v.pipe(v.any(), v.metadata({ ref: 'InternalServerError' }))

export type InternalServerError = v.InferOutput<typeof InternalServerErrorSchema>

export const TooManyTagsErrorSchema = v.pipe(v.any(), v.metadata({ ref: 'TooManyTagsError' }))

export type TooManyTagsError = v.InferOutput<typeof TooManyTagsErrorSchema>

export const TooManyUpdatesSchema = v.pipe(v.any(), v.metadata({ ref: 'TooManyUpdates' }))

export type TooManyUpdates = v.InferOutput<typeof TooManyUpdatesSchema>

export const OpsItemRelatedItemAssociationIdSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'OpsItemRelatedItemAssociationId' }),
)

export type OpsItemRelatedItemAssociationId = v.InferOutput<
  typeof OpsItemRelatedItemAssociationIdSchema
>

export const AssociateOpsItemRelatedItemResponseSchema = v.pipe(
  v.partial(
    v.object({
      AssociationId: v.intersect([
        OpsItemRelatedItemAssociationIdSchema,
        v.pipe(v.any(), v.description('The association ID.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'AssociateOpsItemRelatedItemResponse' }),
)

export type AssociateOpsItemRelatedItemResponse = v.InferOutput<
  typeof AssociateOpsItemRelatedItemResponseSchema
>

export const OpsItemIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(oi)-[0-9a-f]{12}$/)),
  v.metadata({ ref: 'OpsItemId' }),
)

export type OpsItemId = v.InferOutput<typeof OpsItemIdSchema>

export const OpsItemRelatedItemAssociationTypeSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'OpsItemRelatedItemAssociationType' }),
)

export type OpsItemRelatedItemAssociationType = v.InferOutput<
  typeof OpsItemRelatedItemAssociationTypeSchema
>

export const OpsItemRelatedItemAssociationResourceTypeSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'OpsItemRelatedItemAssociationResourceType' }),
)

export type OpsItemRelatedItemAssociationResourceType = v.InferOutput<
  typeof OpsItemRelatedItemAssociationResourceTypeSchema
>

export const OpsItemRelatedItemAssociationResourceUriSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'OpsItemRelatedItemAssociationResourceUri' }),
)

export type OpsItemRelatedItemAssociationResourceUri = v.InferOutput<
  typeof OpsItemRelatedItemAssociationResourceUriSchema
>

export const AssociateOpsItemRelatedItemRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AssociateOpsItemRelatedItemRequest' }),
)

export type AssociateOpsItemRelatedItemRequest = v.InferOutput<
  typeof AssociateOpsItemRelatedItemRequestSchema
>

export const OpsItemNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'OpsItemNotFoundException' }),
)

export type OpsItemNotFoundException = v.InferOutput<typeof OpsItemNotFoundExceptionSchema>

export const OpsItemLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'OpsItemLimitExceededException' }),
)

export type OpsItemLimitExceededException = v.InferOutput<
  typeof OpsItemLimitExceededExceptionSchema
>

export const OpsItemInvalidParameterExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'OpsItemInvalidParameterException' }),
)

export type OpsItemInvalidParameterException = v.InferOutput<
  typeof OpsItemInvalidParameterExceptionSchema
>

export const OpsItemRelatedItemAlreadyExistsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'OpsItemRelatedItemAlreadyExistsException' }),
)

export type OpsItemRelatedItemAlreadyExistsException = v.InferOutput<
  typeof OpsItemRelatedItemAlreadyExistsExceptionSchema
>

export const CancelCommandResultSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'Whether or not the command was successfully canceled. There is no guarantee that a request can be canceled.',
    ),
  ),
  v.metadata({ ref: 'CancelCommandResult' }),
)

export type CancelCommandResult = v.InferOutput<typeof CancelCommandResultSchema>

export const CommandIdSchema = v.pipe(
  v.pipe(v.string(), v.codePoints(36)),
  v.metadata({ ref: 'CommandId' }),
)

export type CommandId = v.InferOutput<typeof CommandIdSchema>

export const InstanceIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/(^i-(\w{8}|\w{17})$)|(^mi-\w{17}$)/)),
  v.metadata({ ref: 'InstanceId' }),
)

export type InstanceId = v.InferOutput<typeof InstanceIdSchema>

export const InstanceIdListSchema = v.pipe(
  v.pipe(v.array(InstanceIdSchema), v.minLength(0), v.maxLength(50)),
  v.metadata({ ref: 'InstanceIdList' }),
)

export type InstanceIdList = v.InferOutput<typeof InstanceIdListSchema>

export const CancelCommandRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'CancelCommandRequest' }),
)

export type CancelCommandRequest = v.InferOutput<typeof CancelCommandRequestSchema>

export const InvalidCommandIdSchema = v.pipe(v.any(), v.metadata({ ref: 'InvalidCommandId' }))

export type InvalidCommandId = v.InferOutput<typeof InvalidCommandIdSchema>

export const InvalidInstanceIdSchema = v.pipe(v.any(), v.metadata({ ref: 'InvalidInstanceId' }))

export type InvalidInstanceId = v.InferOutput<typeof InvalidInstanceIdSchema>

export const DuplicateInstanceIdSchema = v.pipe(v.any(), v.metadata({ ref: 'DuplicateInstanceId' }))

export type DuplicateInstanceId = v.InferOutput<typeof DuplicateInstanceIdSchema>

export const MaintenanceWindowExecutionIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[0-9a-fA-F]{8}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{12}$/),
    v.codePoints(36),
  ),
  v.metadata({ ref: 'MaintenanceWindowExecutionId' }),
)

export type MaintenanceWindowExecutionId = v.InferOutput<typeof MaintenanceWindowExecutionIdSchema>

export const CancelMaintenanceWindowExecutionResultSchema = v.pipe(
  v.partial(
    v.object({
      WindowExecutionId: v.intersect([
        MaintenanceWindowExecutionIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the maintenance window execution that has been stopped.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CancelMaintenanceWindowExecutionResult' }),
)

export type CancelMaintenanceWindowExecutionResult = v.InferOutput<
  typeof CancelMaintenanceWindowExecutionResultSchema
>

export const CancelMaintenanceWindowExecutionRequestSchema = v.pipe(
  v.object({
    WindowExecutionId: v.intersect([
      MaintenanceWindowExecutionIdSchema,
      v.pipe(v.any(), v.description('The ID of the maintenance window execution to stop.')),
    ]),
  }),
  v.metadata({ ref: 'CancelMaintenanceWindowExecutionRequest' }),
)

export type CancelMaintenanceWindowExecutionRequest = v.InferOutput<
  typeof CancelMaintenanceWindowExecutionRequestSchema
>

export const DoesNotExistExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DoesNotExistException' }),
)

export type DoesNotExistException = v.InferOutput<typeof DoesNotExistExceptionSchema>

export const ActivationIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)),
  v.metadata({ ref: 'ActivationId' }),
)

export type ActivationId = v.InferOutput<typeof ActivationIdSchema>

export const ActivationCodeSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(250)),
  v.metadata({ ref: 'ActivationCode' }),
)

export type ActivationCode = v.InferOutput<typeof ActivationCodeSchema>

export const CreateActivationResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'CreateActivationResult' }),
)

export type CreateActivationResult = v.InferOutput<typeof CreateActivationResultSchema>

export const ActivationDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
  v.metadata({ ref: 'ActivationDescription' }),
)

export type ActivationDescription = v.InferOutput<typeof ActivationDescriptionSchema>

export const DefaultInstanceNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
    v.minCodePoints(0),
    v.maxCodePoints(256),
  ),
  v.metadata({ ref: 'DefaultInstanceName' }),
)

export type DefaultInstanceName = v.InferOutput<typeof DefaultInstanceNameSchema>

export const IamRoleSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(64)),
  v.metadata({ ref: 'IamRole' }),
)

export type IamRole = v.InferOutput<typeof IamRoleSchema>

export const RegistrationLimitSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
  v.metadata({ ref: 'RegistrationLimit' }),
)

export type RegistrationLimit = v.InferOutput<typeof RegistrationLimitSchema>

export const ExpirationDateSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'ExpirationDate' }),
)

export type ExpirationDate = v.InferOutput<typeof ExpirationDateSchema>

export const RegistrationMetadataKeySchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(?!\s*$).+/), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'RegistrationMetadataKey' }),
)

export type RegistrationMetadataKey = v.InferOutput<typeof RegistrationMetadataKeySchema>

export const RegistrationMetadataValueSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(?!\s*$).+/), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'RegistrationMetadataValue' }),
)

export type RegistrationMetadataValue = v.InferOutput<typeof RegistrationMetadataValueSchema>

export const RegistrationMetadataItemSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'RegistrationMetadataItem' }),
)

export type RegistrationMetadataItem = v.InferOutput<typeof RegistrationMetadataItemSchema>

export const RegistrationMetadataListSchema = v.pipe(
  v.array(RegistrationMetadataItemSchema),
  v.metadata({ ref: 'RegistrationMetadataList' }),
)

export type RegistrationMetadataList = v.InferOutput<typeof RegistrationMetadataListSchema>

export const CreateActivationRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'CreateActivationRequest' }),
)

export type CreateActivationRequest = v.InferOutput<typeof CreateActivationRequestSchema>

export const InvalidParametersSchema = v.pipe(v.any(), v.metadata({ ref: 'InvalidParameters' }))

export type InvalidParameters = v.InferOutput<typeof InvalidParametersSchema>

export const DocumentARNSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_\-.:\/]{3,128}$/)),
  v.metadata({ ref: 'DocumentARN' }),
)

export type DocumentARN = v.InferOutput<typeof DocumentARNSchema>

export const AssociationVersionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/([$]LATEST)|([1-9][0-9]*)/)),
  v.metadata({ ref: 'AssociationVersion' }),
)

export type AssociationVersion = v.InferOutput<typeof AssociationVersionSchema>

export const DateTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'DateTime' }),
)

export type DateTime = v.InferOutput<typeof DateTimeSchema>

export const AssociationStatusNameSchema = v.pipe(
  v.picklist(['Pending', 'Success', 'Failed']),
  v.metadata({ ref: 'AssociationStatusName' }),
)

export type AssociationStatusName = v.InferOutput<typeof AssociationStatusNameSchema>

export const StatusMessageSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'StatusMessage' }),
)

export type StatusMessage = v.InferOutput<typeof StatusMessageSchema>

export const StatusAdditionalInfoSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(1024)),
  v.metadata({ ref: 'StatusAdditionalInfo' }),
)

export type StatusAdditionalInfo = v.InferOutput<typeof StatusAdditionalInfoSchema>

export const AssociationStatusSchema = v.pipe(
  v.pipe(
    v.object({
      Date: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The date when the status changed.')),
      ]),
      Name: v.intersect([
        AssociationStatusNameSchema,
        v.pipe(v.any(), v.description('The status.')),
      ]),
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
  ),
  v.metadata({ ref: 'AssociationStatus' }),
)

export type AssociationStatus = v.InferOutput<typeof AssociationStatusSchema>

export const StatusNameSchema = v.pipe(v.string(), v.metadata({ ref: 'StatusName' }))

export type StatusName = v.InferOutput<typeof StatusNameSchema>

export const InstanceCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'InstanceCount' }),
)

export type InstanceCount = v.InferOutput<typeof InstanceCountSchema>

export const AssociationStatusAggregatedCountSchema = v.pipe(
  v.record(v.string(), InstanceCountSchema),
  v.metadata({ ref: 'AssociationStatusAggregatedCount' }),
)

export type AssociationStatusAggregatedCount = v.InferOutput<
  typeof AssociationStatusAggregatedCountSchema
>

export const AssociationOverviewSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AssociationOverview' }),
)

export type AssociationOverview = v.InferOutput<typeof AssociationOverviewSchema>

export const DocumentVersionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)/)),
  v.metadata({ ref: 'DocumentVersion' }),
)

export type DocumentVersion = v.InferOutput<typeof DocumentVersionSchema>

export const AutomationTargetParameterNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  v.metadata({ ref: 'AutomationTargetParameterName' }),
)

export type AutomationTargetParameterName = v.InferOutput<
  typeof AutomationTargetParameterNameSchema
>

export const ParameterValueSchema = v.pipe(v.string(), v.metadata({ ref: 'ParameterValue' }))

export type ParameterValue = v.InferOutput<typeof ParameterValueSchema>

export const ParameterValueListSchema = v.pipe(
  v.array(ParameterValueSchema),
  v.metadata({ ref: 'ParameterValueList' }),
)

export type ParameterValueList = v.InferOutput<typeof ParameterValueListSchema>

export const ParametersSchema = v.pipe(
  v.record(v.string(), ParameterValueListSchema),
  v.metadata({ ref: 'Parameters' }),
)

export type Parameters = v.InferOutput<typeof ParametersSchema>

export const AssociationIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/),
  ),
  v.metadata({ ref: 'AssociationId' }),
)

export type AssociationId = v.InferOutput<typeof AssociationIdSchema>

export const TargetKeySchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^[\p{L}\p{Z}\p{N}_.:\/=\-@]*$|resource-groups:ResourceTypeFilters|resource-groups:Name/u,
    ),
    v.minCodePoints(1),
    v.maxCodePoints(163),
  ),
  v.metadata({ ref: 'TargetKey' }),
)

export type TargetKey = v.InferOutput<typeof TargetKeySchema>

export const TargetValueSchema = v.pipe(v.string(), v.metadata({ ref: 'TargetValue' }))

export type TargetValue = v.InferOutput<typeof TargetValueSchema>

export const TargetValuesSchema = v.pipe(
  v.pipe(v.array(TargetValueSchema), v.minLength(0), v.maxLength(50)),
  v.metadata({ ref: 'TargetValues' }),
)

export type TargetValues = v.InferOutput<typeof TargetValuesSchema>

export const TargetSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Target' }),
)

export type Target = v.InferOutput<typeof TargetSchema>

export const TargetsSchema = v.pipe(
  v.pipe(v.array(TargetSchema), v.minLength(0), v.maxLength(5)),
  v.metadata({ ref: 'Targets' }),
)

export type Targets = v.InferOutput<typeof TargetsSchema>

export const ScheduleExpressionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'ScheduleExpression' }),
)

export type ScheduleExpression = v.InferOutput<typeof ScheduleExpressionSchema>

export const S3RegionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(20)),
  v.metadata({ ref: 'S3Region' }),
)

export type S3Region = v.InferOutput<typeof S3RegionSchema>

export const S3BucketNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(63)),
  v.metadata({ ref: 'S3BucketName' }),
)

export type S3BucketName = v.InferOutput<typeof S3BucketNameSchema>

export const S3KeyPrefixSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(500)),
  v.metadata({ ref: 'S3KeyPrefix' }),
)

export type S3KeyPrefix = v.InferOutput<typeof S3KeyPrefixSchema>

export const S3OutputLocationSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'S3OutputLocation' }),
)

export type S3OutputLocation = v.InferOutput<typeof S3OutputLocationSchema>

export const InstanceAssociationOutputLocationSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'InstanceAssociationOutputLocation' }),
)

export type InstanceAssociationOutputLocation = v.InferOutput<
  typeof InstanceAssociationOutputLocationSchema
>

export const AssociationNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_\-.]{3,128}$/)),
  v.metadata({ ref: 'AssociationName' }),
)

export type AssociationName = v.InferOutput<typeof AssociationNameSchema>

export const MaxErrorsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([1-9][0-9]*|[0]|[1-9][0-9]%|[0-9]%|100%)$/),
    v.minCodePoints(1),
    v.maxCodePoints(7),
  ),
  v.metadata({ ref: 'MaxErrors' }),
)

export type MaxErrors = v.InferOutput<typeof MaxErrorsSchema>

export const MaxConcurrencySchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([1-9][0-9]*|[1-9][0-9]%|[1-9]%|100%)$/),
    v.minCodePoints(1),
    v.maxCodePoints(7),
  ),
  v.metadata({ ref: 'MaxConcurrency' }),
)

export type MaxConcurrency = v.InferOutput<typeof MaxConcurrencySchema>

export const AssociationComplianceSeveritySchema = v.pipe(
  v.picklist(['CRITICAL', 'HIGH', 'MEDIUM', 'LOW', 'UNSPECIFIED']),
  v.metadata({ ref: 'AssociationComplianceSeverity' }),
)

export type AssociationComplianceSeverity = v.InferOutput<
  typeof AssociationComplianceSeveritySchema
>

export const AssociationSyncComplianceSchema = v.pipe(
  v.picklist(['AUTO', 'MANUAL']),
  v.metadata({ ref: 'AssociationSyncCompliance' }),
)

export type AssociationSyncCompliance = v.InferOutput<typeof AssociationSyncComplianceSchema>

export const ApplyOnlyAtCronIntervalSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'ApplyOnlyAtCronInterval' }),
)

export type ApplyOnlyAtCronInterval = v.InferOutput<typeof ApplyOnlyAtCronIntervalSchema>

export const CalendarNameOrARNSchema = v.pipe(v.string(), v.metadata({ ref: 'CalendarNameOrARN' }))

export type CalendarNameOrARN = v.InferOutput<typeof CalendarNameOrARNSchema>

export const CalendarNameOrARNListSchema = v.pipe(
  v.array(CalendarNameOrARNSchema),
  v.metadata({ ref: 'CalendarNameOrARNList' }),
)

export type CalendarNameOrARNList = v.InferOutput<typeof CalendarNameOrARNListSchema>

export const AccountSchema = v.pipe(v.string(), v.metadata({ ref: 'Account' }))

export type Account = v.InferOutput<typeof AccountSchema>

export const AccountsSchema = v.pipe(
  v.pipe(v.array(AccountSchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'Accounts' }),
)

export type Accounts = v.InferOutput<typeof AccountsSchema>

export const RegionSchema = v.pipe(v.string(), v.metadata({ ref: 'Region' }))

export type Region = v.InferOutput<typeof RegionSchema>

export const RegionsSchema = v.pipe(
  v.pipe(v.array(RegionSchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'Regions' }),
)

export type Regions = v.InferOutput<typeof RegionsSchema>

export const ExecutionRoleNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\w+=,.@\/-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'ExecutionRoleName' }),
)

export type ExecutionRoleName = v.InferOutput<typeof ExecutionRoleNameSchema>

export const BooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Boolean' }))

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const AlarmNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(?!\s*$).+/), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'AlarmName' }),
)

export type AlarmName = v.InferOutput<typeof AlarmNameSchema>

export const AlarmSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        AlarmNameSchema,
        v.pipe(v.any(), v.description('The name of your CloudWatch alarm.')),
      ]),
    }),
    v.description('A CloudWatch alarm you apply to an automation or command.'),
  ),
  v.metadata({ ref: 'Alarm' }),
)

export type Alarm = v.InferOutput<typeof AlarmSchema>

export const AlarmListSchema = v.pipe(
  v.pipe(v.array(AlarmSchema), v.length(1)),
  v.metadata({ ref: 'AlarmList' }),
)

export type AlarmList = v.InferOutput<typeof AlarmListSchema>

export const AlarmConfigurationSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AlarmConfiguration' }),
)

export type AlarmConfiguration = v.InferOutput<typeof AlarmConfigurationSchema>

export const TargetLocationSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'TargetLocation' }),
)

export type TargetLocation = v.InferOutput<typeof TargetLocationSchema>

export const TargetLocationsSchema = v.pipe(
  v.pipe(v.array(TargetLocationSchema), v.minLength(1), v.maxLength(100)),
  v.metadata({ ref: 'TargetLocations' }),
)

export type TargetLocations = v.InferOutput<typeof TargetLocationsSchema>

export const ScheduleOffsetSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(6)),
  v.metadata({ ref: 'ScheduleOffset' }),
)

export type ScheduleOffset = v.InferOutput<typeof ScheduleOffsetSchema>

export const TargetMapValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  v.metadata({ ref: 'TargetMapValue' }),
)

export type TargetMapValue = v.InferOutput<typeof TargetMapValueSchema>

export const TargetMapValueListSchema = v.pipe(
  v.pipe(v.array(TargetMapValueSchema), v.minLength(0), v.maxLength(25)),
  v.metadata({ ref: 'TargetMapValueList' }),
)

export type TargetMapValueList = v.InferOutput<typeof TargetMapValueListSchema>

export const TargetMapSchema = v.pipe(
  v.record(v.string(), TargetMapValueListSchema),
  v.metadata({ ref: 'TargetMap' }),
)

export type TargetMap = v.InferOutput<typeof TargetMapSchema>

export const TargetMapsSchema = v.pipe(
  v.pipe(v.array(TargetMapSchema), v.minLength(0), v.maxLength(300)),
  v.metadata({ ref: 'TargetMaps' }),
)

export type TargetMaps = v.InferOutput<typeof TargetMapsSchema>

export const ExternalAlarmStateSchema = v.pipe(
  v.picklist(['UNKNOWN', 'ALARM']),
  v.metadata({ ref: 'ExternalAlarmState' }),
)

export type ExternalAlarmState = v.InferOutput<typeof ExternalAlarmStateSchema>

export const AlarmStateInformationSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AlarmStateInformation' }),
)

export type AlarmStateInformation = v.InferOutput<typeof AlarmStateInformationSchema>

export const AlarmStateInformationListSchema = v.pipe(
  v.pipe(v.array(AlarmStateInformationSchema), v.length(1)),
  v.metadata({ ref: 'AlarmStateInformationList' }),
)

export type AlarmStateInformationList = v.InferOutput<typeof AlarmStateInformationListSchema>

export const AssociationDescriptionSchema = v.pipe(
  v.pipe(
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
            v.description(
              'An S3 bucket where you want to store the output details of the request.',
            ),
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
  ),
  v.metadata({ ref: 'AssociationDescription' }),
)

export type AssociationDescription = v.InferOutput<typeof AssociationDescriptionSchema>

export const CreateAssociationResultSchema = v.pipe(
  v.partial(
    v.object({
      AssociationDescription: v.intersect([
        AssociationDescriptionSchema,
        v.pipe(v.any(), v.description('Information about the association.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateAssociationResult' }),
)

export type CreateAssociationResult = v.InferOutput<typeof CreateAssociationResultSchema>

export const CreateAssociationRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'CreateAssociationRequest' }),
)

export type CreateAssociationRequest = v.InferOutput<typeof CreateAssociationRequestSchema>

export const AssociationAlreadyExistsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AssociationAlreadyExists' }),
)

export type AssociationAlreadyExists = v.InferOutput<typeof AssociationAlreadyExistsSchema>

export const AssociationLimitExceededSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AssociationLimitExceeded' }),
)

export type AssociationLimitExceeded = v.InferOutput<typeof AssociationLimitExceededSchema>

export const InvalidDocumentSchema = v.pipe(v.any(), v.metadata({ ref: 'InvalidDocument' }))

export type InvalidDocument = v.InferOutput<typeof InvalidDocumentSchema>

export const InvalidDocumentVersionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidDocumentVersion' }),
)

export type InvalidDocumentVersion = v.InferOutput<typeof InvalidDocumentVersionSchema>

export const UnsupportedPlatformTypeSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UnsupportedPlatformType' }),
)

export type UnsupportedPlatformType = v.InferOutput<typeof UnsupportedPlatformTypeSchema>

export const InvalidOutputLocationSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidOutputLocation' }),
)

export type InvalidOutputLocation = v.InferOutput<typeof InvalidOutputLocationSchema>

export const InvalidTargetSchema = v.pipe(v.any(), v.metadata({ ref: 'InvalidTarget' }))

export type InvalidTarget = v.InferOutput<typeof InvalidTargetSchema>

export const InvalidScheduleSchema = v.pipe(v.any(), v.metadata({ ref: 'InvalidSchedule' }))

export type InvalidSchedule = v.InferOutput<typeof InvalidScheduleSchema>

export const InvalidTargetMapsSchema = v.pipe(v.any(), v.metadata({ ref: 'InvalidTargetMaps' }))

export type InvalidTargetMaps = v.InferOutput<typeof InvalidTargetMapsSchema>

export const InvalidTagSchema = v.pipe(v.any(), v.metadata({ ref: 'InvalidTag' }))

export type InvalidTag = v.InferOutput<typeof InvalidTagSchema>

export const AssociationDescriptionListSchema = v.pipe(
  v.array(AssociationDescriptionSchema),
  v.metadata({ ref: 'AssociationDescriptionList' }),
)

export type AssociationDescriptionList = v.InferOutput<typeof AssociationDescriptionListSchema>

export const CreateAssociationBatchRequestEntrySchema = v.pipe(
  v.pipe(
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
        v.intersect([
          DocumentVersionSchema,
          v.pipe(v.any(), v.description('The document version.')),
        ]),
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
  ),
  v.metadata({ ref: 'CreateAssociationBatchRequestEntry' }),
)

export type CreateAssociationBatchRequestEntry = v.InferOutput<
  typeof CreateAssociationBatchRequestEntrySchema
>

export const BatchErrorMessageSchema = v.pipe(v.string(), v.metadata({ ref: 'BatchErrorMessage' }))

export type BatchErrorMessage = v.InferOutput<typeof BatchErrorMessageSchema>

export const FaultSchema = v.pipe(
  v.picklist(['Client', 'Server', 'Unknown']),
  v.metadata({ ref: 'Fault' }),
)

export type Fault = v.InferOutput<typeof FaultSchema>

export const FailedCreateAssociationSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'FailedCreateAssociation' }),
)

export type FailedCreateAssociation = v.InferOutput<typeof FailedCreateAssociationSchema>

export const FailedCreateAssociationListSchema = v.pipe(
  v.array(FailedCreateAssociationSchema),
  v.metadata({ ref: 'FailedCreateAssociationList' }),
)

export type FailedCreateAssociationList = v.InferOutput<typeof FailedCreateAssociationListSchema>

export const CreateAssociationBatchResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'CreateAssociationBatchResult' }),
)

export type CreateAssociationBatchResult = v.InferOutput<typeof CreateAssociationBatchResultSchema>

export const CreateAssociationBatchRequestEntriesSchema = v.pipe(
  v.pipe(v.array(CreateAssociationBatchRequestEntrySchema), v.minLength(1)),
  v.metadata({ ref: 'CreateAssociationBatchRequestEntries' }),
)

export type CreateAssociationBatchRequestEntries = v.InferOutput<
  typeof CreateAssociationBatchRequestEntriesSchema
>

export const CreateAssociationBatchRequestSchema = v.pipe(
  v.object({
    Entries: v.intersect([
      CreateAssociationBatchRequestEntriesSchema,
      v.pipe(v.any(), v.description('One or more associations.')),
    ]),
  }),
  v.metadata({ ref: 'CreateAssociationBatchRequest' }),
)

export type CreateAssociationBatchRequest = v.InferOutput<
  typeof CreateAssociationBatchRequestSchema
>

export const DocumentSha1Schema = v.pipe(v.string(), v.metadata({ ref: 'DocumentSha1' }))

export type DocumentSha1 = v.InferOutput<typeof DocumentSha1Schema>

export const DocumentHashSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'DocumentHash' }),
)

export type DocumentHash = v.InferOutput<typeof DocumentHashSchema>

export const DocumentHashTypeSchema = v.pipe(
  v.picklist(['Sha256', 'Sha1']),
  v.metadata({ ref: 'DocumentHashType' }),
)

export type DocumentHashType = v.InferOutput<typeof DocumentHashTypeSchema>

export const DocumentDisplayNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\w\.\-\:\/ ]*$/), v.maxCodePoints(1024)),
  v.metadata({ ref: 'DocumentDisplayName' }),
)

export type DocumentDisplayName = v.InferOutput<typeof DocumentDisplayNameSchema>

export const DocumentVersionNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_\-.]{1,128}$/)),
  v.metadata({ ref: 'DocumentVersionName' }),
)

export type DocumentVersionName = v.InferOutput<typeof DocumentVersionNameSchema>

export const DocumentOwnerSchema = v.pipe(v.string(), v.metadata({ ref: 'DocumentOwner' }))

export type DocumentOwner = v.InferOutput<typeof DocumentOwnerSchema>

export const DocumentStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['Creating', 'Active', 'Updating', 'Deleting', 'Failed']),
    v.description('The status of a document.'),
  ),
  v.metadata({ ref: 'DocumentStatus' }),
)

export type DocumentStatus = v.InferOutput<typeof DocumentStatusSchema>

export const DocumentStatusInformationSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'DocumentStatusInformation' }),
)

export type DocumentStatusInformation = v.InferOutput<typeof DocumentStatusInformationSchema>

export const DescriptionInDocumentSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'DescriptionInDocument' }),
)

export type DescriptionInDocument = v.InferOutput<typeof DescriptionInDocumentSchema>

export const DocumentParameterNameSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'DocumentParameterName' }),
)

export type DocumentParameterName = v.InferOutput<typeof DocumentParameterNameSchema>

export const DocumentParameterTypeSchema = v.pipe(
  v.picklist(['String', 'StringList']),
  v.metadata({ ref: 'DocumentParameterType' }),
)

export type DocumentParameterType = v.InferOutput<typeof DocumentParameterTypeSchema>

export const DocumentParameterDescrptionSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'DocumentParameterDescrption' }),
)

export type DocumentParameterDescrption = v.InferOutput<typeof DocumentParameterDescrptionSchema>

export const DocumentParameterDefaultValueSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'DocumentParameterDefaultValue' }),
)

export type DocumentParameterDefaultValue = v.InferOutput<
  typeof DocumentParameterDefaultValueSchema
>

export const DocumentParameterSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DocumentParameter' }),
)

export type DocumentParameter = v.InferOutput<typeof DocumentParameterSchema>

export const DocumentParameterListSchema = v.pipe(
  v.array(DocumentParameterSchema),
  v.metadata({ ref: 'DocumentParameterList' }),
)

export type DocumentParameterList = v.InferOutput<typeof DocumentParameterListSchema>

export const PlatformTypeSchema = v.pipe(
  v.picklist(['Windows', 'Linux', 'MacOS']),
  v.metadata({ ref: 'PlatformType' }),
)

export type PlatformType = v.InferOutput<typeof PlatformTypeSchema>

export const PlatformTypeListSchema = v.pipe(
  v.array(PlatformTypeSchema),
  v.metadata({ ref: 'PlatformTypeList' }),
)

export type PlatformTypeList = v.InferOutput<typeof PlatformTypeListSchema>

export const DocumentTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'DocumentType' }),
)

export type DocumentType = v.InferOutput<typeof DocumentTypeSchema>

export const DocumentSchemaVersionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/([0-9]+)\.([0-9]+)/)),
  v.metadata({ ref: 'DocumentSchemaVersion' }),
)

export type DocumentSchemaVersion = v.InferOutput<typeof DocumentSchemaVersionSchema>

export const DocumentFormatSchema = v.pipe(
  v.picklist(['YAML', 'JSON', 'TEXT']),
  v.metadata({ ref: 'DocumentFormat' }),
)

export type DocumentFormat = v.InferOutput<typeof DocumentFormatSchema>

export const TargetTypeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\/[\w\.\-\:\/]*$/), v.maxCodePoints(200)),
  v.metadata({ ref: 'TargetType' }),
)

export type TargetType = v.InferOutput<typeof TargetTypeSchema>

export const AttachmentNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_\-.]{3,128}$/)),
  v.metadata({ ref: 'AttachmentName' }),
)

export type AttachmentName = v.InferOutput<typeof AttachmentNameSchema>

export const AttachmentInformationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          AttachmentNameSchema,
          v.pipe(v.any(), v.description('The name of the attachment.')),
        ]),
      }),
    ),
    v.description('An attribute of an attachment, such as the attachment name.'),
  ),
  v.metadata({ ref: 'AttachmentInformation' }),
)

export type AttachmentInformation = v.InferOutput<typeof AttachmentInformationSchema>

export const AttachmentInformationListSchema = v.pipe(
  v.array(AttachmentInformationSchema),
  v.metadata({ ref: 'AttachmentInformationList' }),
)

export type AttachmentInformationList = v.InferOutput<typeof AttachmentInformationListSchema>

export const RequireTypeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_\-.]{1,128}$/), v.maxCodePoints(128)),
  v.metadata({ ref: 'RequireType' }),
)

export type RequireType = v.InferOutput<typeof RequireTypeSchema>

export const DocumentRequiresSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DocumentRequires' }),
)

export type DocumentRequires = v.InferOutput<typeof DocumentRequiresSchema>

export const DocumentRequiresListSchema = v.pipe(
  v.pipe(v.array(DocumentRequiresSchema), v.minLength(1)),
  v.metadata({ ref: 'DocumentRequiresList' }),
)

export type DocumentRequiresList = v.InferOutput<typeof DocumentRequiresListSchema>

export const DocumentAuthorSchema = v.pipe(v.string(), v.metadata({ ref: 'DocumentAuthor' }))

export type DocumentAuthor = v.InferOutput<typeof DocumentAuthorSchema>

export const ReviewStatusSchema = v.pipe(
  v.picklist(['APPROVED', 'NOT_REVIEWED', 'PENDING', 'REJECTED']),
  v.metadata({ ref: 'ReviewStatus' }),
)

export type ReviewStatus = v.InferOutput<typeof ReviewStatusSchema>

export const ReviewerSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_\-.]{1,128}$/), v.maxCodePoints(50)),
  v.metadata({ ref: 'Reviewer' }),
)

export type Reviewer = v.InferOutput<typeof ReviewerSchema>

export const ReviewInformationSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ReviewInformation' }),
)

export type ReviewInformation = v.InferOutput<typeof ReviewInformationSchema>

export const ReviewInformationListSchema = v.pipe(
  v.pipe(v.array(ReviewInformationSchema), v.minLength(1)),
  v.metadata({ ref: 'ReviewInformationList' }),
)

export type ReviewInformationList = v.InferOutput<typeof ReviewInformationListSchema>

export const CategorySchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(128)),
  v.metadata({ ref: 'Category' }),
)

export type Category = v.InferOutput<typeof CategorySchema>

export const CategoryListSchema = v.pipe(
  v.pipe(v.array(CategorySchema), v.minLength(0), v.maxLength(3)),
  v.metadata({ ref: 'CategoryList' }),
)

export type CategoryList = v.InferOutput<typeof CategoryListSchema>

export const CategoryEnumListSchema = v.pipe(
  v.pipe(v.array(CategorySchema), v.minLength(0), v.maxLength(3)),
  v.metadata({ ref: 'CategoryEnumList' }),
)

export type CategoryEnumList = v.InferOutput<typeof CategoryEnumListSchema>

export const DocumentDescriptionSchema = v.pipe(
  v.pipe(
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
          v.pipe(
            v.any(),
            v.description('The version of the artifact associated with the document.'),
          ),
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
  ),
  v.metadata({ ref: 'DocumentDescription' }),
)

export type DocumentDescription = v.InferOutput<typeof DocumentDescriptionSchema>

export const CreateDocumentResultSchema = v.pipe(
  v.partial(
    v.object({
      DocumentDescription: v.intersect([
        DocumentDescriptionSchema,
        v.pipe(v.any(), v.description('Information about the SSM document.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateDocumentResult' }),
)

export type CreateDocumentResult = v.InferOutput<typeof CreateDocumentResultSchema>

export const DocumentContentSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1)),
  v.metadata({ ref: 'DocumentContent' }),
)

export type DocumentContent = v.InferOutput<typeof DocumentContentSchema>

export const AttachmentsSourceKeySchema = v.pipe(
  v.picklist(['SourceUrl', 'S3FileUrl', 'AttachmentReference']),
  v.metadata({ ref: 'AttachmentsSourceKey' }),
)

export type AttachmentsSourceKey = v.InferOutput<typeof AttachmentsSourceKeySchema>

export const AttachmentsSourceValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'AttachmentsSourceValue' }),
)

export type AttachmentsSourceValue = v.InferOutput<typeof AttachmentsSourceValueSchema>

export const AttachmentsSourceValuesSchema = v.pipe(
  v.pipe(v.array(AttachmentsSourceValueSchema), v.length(1)),
  v.metadata({ ref: 'AttachmentsSourceValues' }),
)

export type AttachmentsSourceValues = v.InferOutput<typeof AttachmentsSourceValuesSchema>

export const AttachmentIdentifierSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_\-.]{3,128}$/)),
  v.metadata({ ref: 'AttachmentIdentifier' }),
)

export type AttachmentIdentifier = v.InferOutput<typeof AttachmentIdentifierSchema>

export const AttachmentsSourceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AttachmentsSource' }),
)

export type AttachmentsSource = v.InferOutput<typeof AttachmentsSourceSchema>

export const AttachmentsSourceListSchema = v.pipe(
  v.pipe(v.array(AttachmentsSourceSchema), v.minLength(0), v.maxLength(20)),
  v.metadata({ ref: 'AttachmentsSourceList' }),
)

export type AttachmentsSourceList = v.InferOutput<typeof AttachmentsSourceListSchema>

export const DocumentNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_\-.]{3,128}$/)),
  v.metadata({ ref: 'DocumentName' }),
)

export type DocumentName = v.InferOutput<typeof DocumentNameSchema>

export const CreateDocumentRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'CreateDocumentRequest' }),
)

export type CreateDocumentRequest = v.InferOutput<typeof CreateDocumentRequestSchema>

export const DocumentAlreadyExistsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DocumentAlreadyExists' }),
)

export type DocumentAlreadyExists = v.InferOutput<typeof DocumentAlreadyExistsSchema>

export const MaxDocumentSizeExceededSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'MaxDocumentSizeExceeded' }),
)

export type MaxDocumentSizeExceeded = v.InferOutput<typeof MaxDocumentSizeExceededSchema>

export const InvalidDocumentContentSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidDocumentContent' }),
)

export type InvalidDocumentContent = v.InferOutput<typeof InvalidDocumentContentSchema>

export const DocumentLimitExceededSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DocumentLimitExceeded' }),
)

export type DocumentLimitExceeded = v.InferOutput<typeof DocumentLimitExceededSchema>

export const InvalidDocumentSchemaVersionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidDocumentSchemaVersion' }),
)

export type InvalidDocumentSchemaVersion = v.InferOutput<typeof InvalidDocumentSchemaVersionSchema>

export const MaintenanceWindowIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^mw-[0-9a-f]{17}$/), v.codePoints(20)),
  v.metadata({ ref: 'MaintenanceWindowId' }),
)

export type MaintenanceWindowId = v.InferOutput<typeof MaintenanceWindowIdSchema>

export const CreateMaintenanceWindowResultSchema = v.pipe(
  v.partial(
    v.object({
      WindowId: v.intersect([
        MaintenanceWindowIdSchema,
        v.pipe(v.any(), v.description('The ID of the created maintenance window.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateMaintenanceWindowResult' }),
)

export type CreateMaintenanceWindowResult = v.InferOutput<
  typeof CreateMaintenanceWindowResultSchema
>

export const MaintenanceWindowNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_\-.]{3,128}$/), v.minCodePoints(3), v.maxCodePoints(128)),
  v.metadata({ ref: 'MaintenanceWindowName' }),
)

export type MaintenanceWindowName = v.InferOutput<typeof MaintenanceWindowNameSchema>

export const MaintenanceWindowDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'MaintenanceWindowDescription' }),
)

export type MaintenanceWindowDescription = v.InferOutput<typeof MaintenanceWindowDescriptionSchema>

export const MaintenanceWindowStringDateTimeSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'MaintenanceWindowStringDateTime' }),
)

export type MaintenanceWindowStringDateTime = v.InferOutput<
  typeof MaintenanceWindowStringDateTimeSchema
>

export const MaintenanceWindowScheduleSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'MaintenanceWindowSchedule' }),
)

export type MaintenanceWindowSchedule = v.InferOutput<typeof MaintenanceWindowScheduleSchema>

export const MaintenanceWindowTimezoneSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'MaintenanceWindowTimezone' }),
)

export type MaintenanceWindowTimezone = v.InferOutput<typeof MaintenanceWindowTimezoneSchema>

export const MaintenanceWindowOffsetSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(6)),
  v.metadata({ ref: 'MaintenanceWindowOffset' }),
)

export type MaintenanceWindowOffset = v.InferOutput<typeof MaintenanceWindowOffsetSchema>

export const MaintenanceWindowDurationHoursSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(24)),
  v.metadata({ ref: 'MaintenanceWindowDurationHours' }),
)

export type MaintenanceWindowDurationHours = v.InferOutput<
  typeof MaintenanceWindowDurationHoursSchema
>

export const MaintenanceWindowCutoffSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(23)),
  v.metadata({ ref: 'MaintenanceWindowCutoff' }),
)

export type MaintenanceWindowCutoff = v.InferOutput<typeof MaintenanceWindowCutoffSchema>

export const MaintenanceWindowAllowUnassociatedTargetsSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'MaintenanceWindowAllowUnassociatedTargets' }),
)

export type MaintenanceWindowAllowUnassociatedTargets = v.InferOutput<
  typeof MaintenanceWindowAllowUnassociatedTargetsSchema
>

export const ClientTokenSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'ClientToken' }),
)

export type ClientToken = v.InferOutput<typeof ClientTokenSchema>

export const CreateMaintenanceWindowRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'CreateMaintenanceWindowRequest' }),
)

export type CreateMaintenanceWindowRequest = v.InferOutput<
  typeof CreateMaintenanceWindowRequestSchema
>

export const IdempotentParameterMismatchSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'IdempotentParameterMismatch' }),
)

export type IdempotentParameterMismatch = v.InferOutput<typeof IdempotentParameterMismatchSchema>

export const ResourceLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceLimitExceededException' }),
)

export type ResourceLimitExceededException = v.InferOutput<
  typeof ResourceLimitExceededExceptionSchema
>

export const StringSchema = v.pipe(v.string(), v.metadata({ ref: 'String' }))

export type String = v.InferOutput<typeof StringSchema>

export const OpsItemArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/arn:(aws[a-zA-Z-]*)?:ssm:[a-z0-9-\.]{0,63}:[0-9]{12}:opsitem.*/),
    v.minCodePoints(20),
    v.maxCodePoints(2048),
  ),
  v.metadata({ ref: 'OpsItemArn' }),
)

export type OpsItemArn = v.InferOutput<typeof OpsItemArnSchema>

export const CreateOpsItemResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'CreateOpsItemResponse' }),
)

export type CreateOpsItemResponse = v.InferOutput<typeof CreateOpsItemResponseSchema>

export const OpsItemDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*\S[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'OpsItemDescription' }),
)

export type OpsItemDescription = v.InferOutput<typeof OpsItemDescriptionSchema>

export const OpsItemTypeSchema = v.pipe(v.string(), v.metadata({ ref: 'OpsItemType' }))

export type OpsItemType = v.InferOutput<typeof OpsItemTypeSchema>

export const OpsItemDataValueStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*\S[\s\S]*/)),
  v.metadata({ ref: 'OpsItemDataValueString' }),
)

export type OpsItemDataValueString = v.InferOutput<typeof OpsItemDataValueStringSchema>

export const OpsItemDataTypeSchema = v.pipe(
  v.picklist(['SearchableString', 'String']),
  v.metadata({ ref: 'OpsItemDataType' }),
)

export type OpsItemDataType = v.InferOutput<typeof OpsItemDataTypeSchema>

export const OpsItemDataValueSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'OpsItemDataValue' }),
)

export type OpsItemDataValue = v.InferOutput<typeof OpsItemDataValueSchema>

export const OpsItemOperationalDataSchema = v.pipe(
  v.record(v.string(), OpsItemDataValueSchema),
  v.metadata({ ref: 'OpsItemOperationalData' }),
)

export type OpsItemOperationalData = v.InferOutput<typeof OpsItemOperationalDataSchema>

export const OpsItemNotificationSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'OpsItemNotification' }),
)

export type OpsItemNotification = v.InferOutput<typeof OpsItemNotificationSchema>

export const OpsItemNotificationsSchema = v.pipe(
  v.array(OpsItemNotificationSchema),
  v.metadata({ ref: 'OpsItemNotifications' }),
)

export type OpsItemNotifications = v.InferOutput<typeof OpsItemNotificationsSchema>

export const OpsItemPrioritySchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5)),
  v.metadata({ ref: 'OpsItemPriority' }),
)

export type OpsItemPriority = v.InferOutput<typeof OpsItemPrioritySchema>

export const RelatedOpsItemSchema = v.pipe(
  v.pipe(
    v.object({
      OpsItemId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of an OpsItem related to the current OpsItem.')),
      ]),
    }),
    v.description(
      'An OpsItems that shares something in common with the current OpsItem. For example, related OpsItems can include OpsItems with similar error messages, impacted resources, or statuses for the impacted resource.',
    ),
  ),
  v.metadata({ ref: 'RelatedOpsItem' }),
)

export type RelatedOpsItem = v.InferOutput<typeof RelatedOpsItemSchema>

export const RelatedOpsItemsSchema = v.pipe(
  v.array(RelatedOpsItemSchema),
  v.metadata({ ref: 'RelatedOpsItems' }),
)

export type RelatedOpsItems = v.InferOutput<typeof RelatedOpsItemsSchema>

export const OpsItemSourceSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(?!\s*$).+/), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'OpsItemSource' }),
)

export type OpsItemSource = v.InferOutput<typeof OpsItemSourceSchema>

export const OpsItemTitleSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(?!\s*$).+/), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'OpsItemTitle' }),
)

export type OpsItemTitle = v.InferOutput<typeof OpsItemTitleSchema>

export const OpsItemCategorySchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(?!\s*$).+/), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'OpsItemCategory' }),
)

export type OpsItemCategory = v.InferOutput<typeof OpsItemCategorySchema>

export const OpsItemSeveritySchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(?!\s*$).+/), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'OpsItemSeverity' }),
)

export type OpsItemSeverity = v.InferOutput<typeof OpsItemSeveritySchema>

export const OpsItemAccountIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9]{12}$/)),
  v.metadata({ ref: 'OpsItemAccountId' }),
)

export type OpsItemAccountId = v.InferOutput<typeof OpsItemAccountIdSchema>

export const CreateOpsItemRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'CreateOpsItemRequest' }),
)

export type CreateOpsItemRequest = v.InferOutput<typeof CreateOpsItemRequestSchema>

export const OpsItemAlreadyExistsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'OpsItemAlreadyExistsException' }),
)

export type OpsItemAlreadyExistsException = v.InferOutput<
  typeof OpsItemAlreadyExistsExceptionSchema
>

export const OpsItemAccessDeniedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'OpsItemAccessDeniedException' }),
)

export type OpsItemAccessDeniedException = v.InferOutput<typeof OpsItemAccessDeniedExceptionSchema>

export const OpsMetadataArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /arn:(aws[a-zA-Z-]*)?:ssm:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:opsmetadata\/([a-zA-Z0-9-_\.\/]*)/,
    ),
    v.minCodePoints(1),
    v.maxCodePoints(1011),
  ),
  v.metadata({ ref: 'OpsMetadataArn' }),
)

export type OpsMetadataArn = v.InferOutput<typeof OpsMetadataArnSchema>

export const CreateOpsMetadataResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'CreateOpsMetadataResult' }),
)

export type CreateOpsMetadataResult = v.InferOutput<typeof CreateOpsMetadataResultSchema>

export const OpsMetadataResourceIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(?!\s*$).+/), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'OpsMetadataResourceId' }),
)

export type OpsMetadataResourceId = v.InferOutput<typeof OpsMetadataResourceIdSchema>

export const MetadataValueStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4096)),
  v.metadata({ ref: 'MetadataValueString' }),
)

export type MetadataValueString = v.InferOutput<typeof MetadataValueStringSchema>

export const MetadataValueSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'MetadataValue' }),
)

export type MetadataValue = v.InferOutput<typeof MetadataValueSchema>

export const MetadataMapSchema = v.pipe(
  v.record(v.string(), MetadataValueSchema),
  v.metadata({ ref: 'MetadataMap' }),
)

export type MetadataMap = v.InferOutput<typeof MetadataMapSchema>

export const CreateOpsMetadataRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'CreateOpsMetadataRequest' }),
)

export type CreateOpsMetadataRequest = v.InferOutput<typeof CreateOpsMetadataRequestSchema>

export const OpsMetadataAlreadyExistsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'OpsMetadataAlreadyExistsException' }),
)

export type OpsMetadataAlreadyExistsException = v.InferOutput<
  typeof OpsMetadataAlreadyExistsExceptionSchema
>

export const OpsMetadataTooManyUpdatesExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'OpsMetadataTooManyUpdatesException' }),
)

export type OpsMetadataTooManyUpdatesException = v.InferOutput<
  typeof OpsMetadataTooManyUpdatesExceptionSchema
>

export const OpsMetadataInvalidArgumentExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'OpsMetadataInvalidArgumentException' }),
)

export type OpsMetadataInvalidArgumentException = v.InferOutput<
  typeof OpsMetadataInvalidArgumentExceptionSchema
>

export const OpsMetadataLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'OpsMetadataLimitExceededException' }),
)

export type OpsMetadataLimitExceededException = v.InferOutput<
  typeof OpsMetadataLimitExceededExceptionSchema
>

export const BaselineIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[a-zA-Z0-9_\-:\/]{20,128}$/),
    v.minCodePoints(20),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'BaselineId' }),
)

export type BaselineId = v.InferOutput<typeof BaselineIdSchema>

export const CreatePatchBaselineResultSchema = v.pipe(
  v.partial(
    v.object({
      BaselineId: v.intersect([
        BaselineIdSchema,
        v.pipe(v.any(), v.description('The ID of the created patch baseline.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreatePatchBaselineResult' }),
)

export type CreatePatchBaselineResult = v.InferOutput<typeof CreatePatchBaselineResultSchema>

export const OperatingSystemSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'OperatingSystem' }),
)

export type OperatingSystem = v.InferOutput<typeof OperatingSystemSchema>

export const BaselineNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_\-.]{3,128}$/), v.minCodePoints(3), v.maxCodePoints(128)),
  v.metadata({ ref: 'BaselineName' }),
)

export type BaselineName = v.InferOutput<typeof BaselineNameSchema>

export const PatchFilterKeySchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'PatchFilterKey' }),
)

export type PatchFilterKey = v.InferOutput<typeof PatchFilterKeySchema>

export const PatchFilterValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'PatchFilterValue' }),
)

export type PatchFilterValue = v.InferOutput<typeof PatchFilterValueSchema>

export const PatchFilterValueListSchema = v.pipe(
  v.pipe(v.array(PatchFilterValueSchema), v.minLength(1), v.maxLength(20)),
  v.metadata({ ref: 'PatchFilterValueList' }),
)

export type PatchFilterValueList = v.InferOutput<typeof PatchFilterValueListSchema>

export const PatchFilterSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'PatchFilter' }),
)

export type PatchFilter = v.InferOutput<typeof PatchFilterSchema>

export const PatchFilterListSchema = v.pipe(
  v.pipe(v.array(PatchFilterSchema), v.minLength(0), v.maxLength(4)),
  v.metadata({ ref: 'PatchFilterList' }),
)

export type PatchFilterList = v.InferOutput<typeof PatchFilterListSchema>

export const PatchFilterGroupSchema = v.pipe(
  v.pipe(
    v.object({
      PatchFilters: v.intersect([
        PatchFilterListSchema,
        v.pipe(v.any(), v.description('The set of patch filters that make up the group.')),
      ]),
    }),
    v.description('A set of patch filters, typically used for approval rules.'),
  ),
  v.metadata({ ref: 'PatchFilterGroup' }),
)

export type PatchFilterGroup = v.InferOutput<typeof PatchFilterGroupSchema>

export const PatchComplianceLevelSchema = v.pipe(
  v.picklist(['CRITICAL', 'HIGH', 'MEDIUM', 'LOW', 'INFORMATIONAL', 'UNSPECIFIED']),
  v.metadata({ ref: 'PatchComplianceLevel' }),
)

export type PatchComplianceLevel = v.InferOutput<typeof PatchComplianceLevelSchema>

export const ApproveAfterDaysSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(360)),
  v.metadata({ ref: 'ApproveAfterDays' }),
)

export type ApproveAfterDays = v.InferOutput<typeof ApproveAfterDaysSchema>

export const PatchStringDateTimeSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10)),
  v.metadata({ ref: 'PatchStringDateTime' }),
)

export type PatchStringDateTime = v.InferOutput<typeof PatchStringDateTimeSchema>

export const PatchRuleSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'PatchRule' }),
)

export type PatchRule = v.InferOutput<typeof PatchRuleSchema>

export const PatchRuleListSchema = v.pipe(
  v.pipe(v.array(PatchRuleSchema), v.minLength(0), v.maxLength(10)),
  v.metadata({ ref: 'PatchRuleList' }),
)

export type PatchRuleList = v.InferOutput<typeof PatchRuleListSchema>

export const PatchRuleGroupSchema = v.pipe(
  v.pipe(
    v.object({
      PatchRules: v.intersect([
        PatchRuleListSchema,
        v.pipe(v.any(), v.description('The rules that make up the rule group.')),
      ]),
    }),
    v.description('A set of rules defining the approval rules for a patch baseline.'),
  ),
  v.metadata({ ref: 'PatchRuleGroup' }),
)

export type PatchRuleGroup = v.InferOutput<typeof PatchRuleGroupSchema>

export const PatchIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'PatchId' }),
)

export type PatchId = v.InferOutput<typeof PatchIdSchema>

export const PatchIdListSchema = v.pipe(
  v.pipe(v.array(PatchIdSchema), v.minLength(0), v.maxLength(50)),
  v.metadata({ ref: 'PatchIdList' }),
)

export type PatchIdList = v.InferOutput<typeof PatchIdListSchema>

export const PatchActionSchema = v.pipe(
  v.picklist(['ALLOW_AS_DEPENDENCY', 'BLOCK']),
  v.metadata({ ref: 'PatchAction' }),
)

export type PatchAction = v.InferOutput<typeof PatchActionSchema>

export const BaselineDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'BaselineDescription' }),
)

export type BaselineDescription = v.InferOutput<typeof BaselineDescriptionSchema>

export const PatchSourceNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_\-.]{3,50}$/)),
  v.metadata({ ref: 'PatchSourceName' }),
)

export type PatchSourceName = v.InferOutput<typeof PatchSourceNameSchema>

export const PatchSourceProductSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'PatchSourceProduct' }),
)

export type PatchSourceProduct = v.InferOutput<typeof PatchSourceProductSchema>

export const PatchSourceProductListSchema = v.pipe(
  v.pipe(v.array(PatchSourceProductSchema), v.minLength(1), v.maxLength(20)),
  v.metadata({ ref: 'PatchSourceProductList' }),
)

export type PatchSourceProductList = v.InferOutput<typeof PatchSourceProductListSchema>

export const PatchSourceConfigurationSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'PatchSourceConfiguration' }),
)

export type PatchSourceConfiguration = v.InferOutput<typeof PatchSourceConfigurationSchema>

export const PatchSourceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'PatchSource' }),
)

export type PatchSource = v.InferOutput<typeof PatchSourceSchema>

export const PatchSourceListSchema = v.pipe(
  v.pipe(v.array(PatchSourceSchema), v.minLength(0), v.maxLength(20)),
  v.metadata({ ref: 'PatchSourceList' }),
)

export type PatchSourceList = v.InferOutput<typeof PatchSourceListSchema>

export const CreatePatchBaselineRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'CreatePatchBaselineRequest' }),
)

export type CreatePatchBaselineRequest = v.InferOutput<typeof CreatePatchBaselineRequestSchema>

export const CreateResourceDataSyncResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'CreateResourceDataSyncResult' }),
)

export type CreateResourceDataSyncResult = v.InferOutput<typeof CreateResourceDataSyncResultSchema>

export const ResourceDataSyncNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'ResourceDataSyncName' }),
)

export type ResourceDataSyncName = v.InferOutput<typeof ResourceDataSyncNameSchema>

export const ResourceDataSyncS3BucketNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'ResourceDataSyncS3BucketName' }),
)

export type ResourceDataSyncS3BucketName = v.InferOutput<typeof ResourceDataSyncS3BucketNameSchema>

export const ResourceDataSyncS3PrefixSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'ResourceDataSyncS3Prefix' }),
)

export type ResourceDataSyncS3Prefix = v.InferOutput<typeof ResourceDataSyncS3PrefixSchema>

export const ResourceDataSyncS3FormatSchema = v.pipe(
  v.literal('JsonSerDe'),
  v.metadata({ ref: 'ResourceDataSyncS3Format' }),
)

export type ResourceDataSyncS3Format = v.InferOutput<typeof ResourceDataSyncS3FormatSchema>

export const ResourceDataSyncS3RegionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'ResourceDataSyncS3Region' }),
)

export type ResourceDataSyncS3Region = v.InferOutput<typeof ResourceDataSyncS3RegionSchema>

export const ResourceDataSyncAWSKMSKeyARNSchema = v.pipe(
  v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(512)),
  v.metadata({ ref: 'ResourceDataSyncAWSKMSKeyARN' }),
)

export type ResourceDataSyncAWSKMSKeyARN = v.InferOutput<typeof ResourceDataSyncAWSKMSKeyARNSchema>

export const ResourceDataSyncDestinationDataSharingTypeSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'ResourceDataSyncDestinationDataSharingType' }),
)

export type ResourceDataSyncDestinationDataSharingType = v.InferOutput<
  typeof ResourceDataSyncDestinationDataSharingTypeSchema
>

export const ResourceDataSyncDestinationDataSharingSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ResourceDataSyncDestinationDataSharing' }),
)

export type ResourceDataSyncDestinationDataSharing = v.InferOutput<
  typeof ResourceDataSyncDestinationDataSharingSchema
>

export const ResourceDataSyncS3DestinationSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ResourceDataSyncS3Destination' }),
)

export type ResourceDataSyncS3Destination = v.InferOutput<
  typeof ResourceDataSyncS3DestinationSchema
>

export const ResourceDataSyncTypeSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'ResourceDataSyncType' }),
)

export type ResourceDataSyncType = v.InferOutput<typeof ResourceDataSyncTypeSchema>

export const ResourceDataSyncSourceTypeSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'ResourceDataSyncSourceType' }),
)

export type ResourceDataSyncSourceType = v.InferOutput<typeof ResourceDataSyncSourceTypeSchema>

export const ResourceDataSyncOrganizationSourceTypeSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'ResourceDataSyncOrganizationSourceType' }),
)

export type ResourceDataSyncOrganizationSourceType = v.InferOutput<
  typeof ResourceDataSyncOrganizationSourceTypeSchema
>

export const ResourceDataSyncOrganizationalUnitIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$/),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'ResourceDataSyncOrganizationalUnitId' }),
)

export type ResourceDataSyncOrganizationalUnitId = v.InferOutput<
  typeof ResourceDataSyncOrganizationalUnitIdSchema
>

export const ResourceDataSyncOrganizationalUnitSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        OrganizationalUnitId: v.intersect([
          ResourceDataSyncOrganizationalUnitIdSchema,
          v.pipe(v.any(), v.description('The Organizations unit ID data source for the sync.')),
        ]),
      }),
    ),
    v.description('The Organizations organizational unit data source for the sync.'),
  ),
  v.metadata({ ref: 'ResourceDataSyncOrganizationalUnit' }),
)

export type ResourceDataSyncOrganizationalUnit = v.InferOutput<
  typeof ResourceDataSyncOrganizationalUnitSchema
>

export const ResourceDataSyncOrganizationalUnitListSchema = v.pipe(
  v.pipe(v.array(ResourceDataSyncOrganizationalUnitSchema), v.minLength(1), v.maxLength(1000)),
  v.metadata({ ref: 'ResourceDataSyncOrganizationalUnitList' }),
)

export type ResourceDataSyncOrganizationalUnitList = v.InferOutput<
  typeof ResourceDataSyncOrganizationalUnitListSchema
>

export const ResourceDataSyncAwsOrganizationsSourceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ResourceDataSyncAwsOrganizationsSource' }),
)

export type ResourceDataSyncAwsOrganizationsSource = v.InferOutput<
  typeof ResourceDataSyncAwsOrganizationsSourceSchema
>

export const ResourceDataSyncSourceRegionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'ResourceDataSyncSourceRegion' }),
)

export type ResourceDataSyncSourceRegion = v.InferOutput<typeof ResourceDataSyncSourceRegionSchema>

export const ResourceDataSyncSourceRegionListSchema = v.pipe(
  v.array(ResourceDataSyncSourceRegionSchema),
  v.metadata({ ref: 'ResourceDataSyncSourceRegionList' }),
)

export type ResourceDataSyncSourceRegionList = v.InferOutput<
  typeof ResourceDataSyncSourceRegionListSchema
>

export const ResourceDataSyncIncludeFutureRegionsSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'ResourceDataSyncIncludeFutureRegions' }),
)

export type ResourceDataSyncIncludeFutureRegions = v.InferOutput<
  typeof ResourceDataSyncIncludeFutureRegionsSchema
>

export const ResourceDataSyncEnableAllOpsDataSourcesSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'ResourceDataSyncEnableAllOpsDataSources' }),
)

export type ResourceDataSyncEnableAllOpsDataSources = v.InferOutput<
  typeof ResourceDataSyncEnableAllOpsDataSourcesSchema
>

export const ResourceDataSyncSourceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ResourceDataSyncSource' }),
)

export type ResourceDataSyncSource = v.InferOutput<typeof ResourceDataSyncSourceSchema>

export const CreateResourceDataSyncRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'CreateResourceDataSyncRequest' }),
)

export type CreateResourceDataSyncRequest = v.InferOutput<
  typeof CreateResourceDataSyncRequestSchema
>

export const ResourceDataSyncCountExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceDataSyncCountExceededException' }),
)

export type ResourceDataSyncCountExceededException = v.InferOutput<
  typeof ResourceDataSyncCountExceededExceptionSchema
>

export const ResourceDataSyncAlreadyExistsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceDataSyncAlreadyExistsException' }),
)

export type ResourceDataSyncAlreadyExistsException = v.InferOutput<
  typeof ResourceDataSyncAlreadyExistsExceptionSchema
>

export const ResourceDataSyncInvalidConfigurationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceDataSyncInvalidConfigurationException' }),
)

export type ResourceDataSyncInvalidConfigurationException = v.InferOutput<
  typeof ResourceDataSyncInvalidConfigurationExceptionSchema
>

export const DeleteActivationResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteActivationResult' }),
)

export type DeleteActivationResult = v.InferOutput<typeof DeleteActivationResultSchema>

export const DeleteActivationRequestSchema = v.pipe(
  v.object({
    ActivationId: v.intersect([
      ActivationIdSchema,
      v.pipe(v.any(), v.description('The ID of the activation that you want to delete.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteActivationRequest' }),
)

export type DeleteActivationRequest = v.InferOutput<typeof DeleteActivationRequestSchema>

export const InvalidActivationIdSchema = v.pipe(v.any(), v.metadata({ ref: 'InvalidActivationId' }))

export type InvalidActivationId = v.InferOutput<typeof InvalidActivationIdSchema>

export const InvalidActivationSchema = v.pipe(v.any(), v.metadata({ ref: 'InvalidActivation' }))

export type InvalidActivation = v.InferOutput<typeof InvalidActivationSchema>

export const DeleteAssociationResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteAssociationResult' }),
)

export type DeleteAssociationResult = v.InferOutput<typeof DeleteAssociationResultSchema>

export const DeleteAssociationRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DeleteAssociationRequest' }),
)

export type DeleteAssociationRequest = v.InferOutput<typeof DeleteAssociationRequestSchema>

export const AssociationDoesNotExistSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AssociationDoesNotExist' }),
)

export type AssociationDoesNotExist = v.InferOutput<typeof AssociationDoesNotExistSchema>

export const DeleteDocumentResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteDocumentResult' }),
)

export type DeleteDocumentResult = v.InferOutput<typeof DeleteDocumentResultSchema>

export const DeleteDocumentRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DeleteDocumentRequest' }),
)

export type DeleteDocumentRequest = v.InferOutput<typeof DeleteDocumentRequestSchema>

export const InvalidDocumentOperationSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidDocumentOperation' }),
)

export type InvalidDocumentOperation = v.InferOutput<typeof InvalidDocumentOperationSchema>

export const AssociatedInstancesSchema = v.pipe(v.any(), v.metadata({ ref: 'AssociatedInstances' }))

export type AssociatedInstances = v.InferOutput<typeof AssociatedInstancesSchema>

export const UUIDSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/)),
  v.metadata({ ref: 'UUID' }),
)

export type UUID = v.InferOutput<typeof UUIDSchema>

export const InventoryItemTypeNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(AWS|Custom):.*$/), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'InventoryItemTypeName' }),
)

export type InventoryItemTypeName = v.InferOutput<typeof InventoryItemTypeNameSchema>

export const TotalCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'TotalCount' }),
)

export type TotalCount = v.InferOutput<typeof TotalCountSchema>

export const RemainingCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'RemainingCount' }),
)

export type RemainingCount = v.InferOutput<typeof RemainingCountSchema>

export const InventoryItemSchemaVersionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^([0-9]{1,6})(\.[0-9]{1,6})$/)),
  v.metadata({ ref: 'InventoryItemSchemaVersion' }),
)

export type InventoryItemSchemaVersion = v.InferOutput<typeof InventoryItemSchemaVersionSchema>

export const ResourceCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'ResourceCount' }),
)

export type ResourceCount = v.InferOutput<typeof ResourceCountSchema>

export const InventoryDeletionSummaryItemSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'InventoryDeletionSummaryItem' }),
)

export type InventoryDeletionSummaryItem = v.InferOutput<typeof InventoryDeletionSummaryItemSchema>

export const InventoryDeletionSummaryItemsSchema = v.pipe(
  v.array(InventoryDeletionSummaryItemSchema),
  v.metadata({ ref: 'InventoryDeletionSummaryItems' }),
)

export type InventoryDeletionSummaryItems = v.InferOutput<
  typeof InventoryDeletionSummaryItemsSchema
>

export const InventoryDeletionSummarySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'InventoryDeletionSummary' }),
)

export type InventoryDeletionSummary = v.InferOutput<typeof InventoryDeletionSummarySchema>

export const DeleteInventoryResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DeleteInventoryResult' }),
)

export type DeleteInventoryResult = v.InferOutput<typeof DeleteInventoryResultSchema>

export const InventorySchemaDeleteOptionSchema = v.pipe(
  v.picklist(['DisableSchema', 'DeleteSchema']),
  v.metadata({ ref: 'InventorySchemaDeleteOption' }),
)

export type InventorySchemaDeleteOption = v.InferOutput<typeof InventorySchemaDeleteOptionSchema>

export const DryRunSchema = v.pipe(v.boolean(), v.metadata({ ref: 'DryRun' }))

export type DryRun = v.InferOutput<typeof DryRunSchema>

export const DeleteInventoryRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DeleteInventoryRequest' }),
)

export type DeleteInventoryRequest = v.InferOutput<typeof DeleteInventoryRequestSchema>

export const InvalidTypeNameExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidTypeNameException' }),
)

export type InvalidTypeNameException = v.InferOutput<typeof InvalidTypeNameExceptionSchema>

export const InvalidOptionExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidOptionException' }),
)

export type InvalidOptionException = v.InferOutput<typeof InvalidOptionExceptionSchema>

export const InvalidDeleteInventoryParametersExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidDeleteInventoryParametersException' }),
)

export type InvalidDeleteInventoryParametersException = v.InferOutput<
  typeof InvalidDeleteInventoryParametersExceptionSchema
>

export const InvalidInventoryRequestExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidInventoryRequestException' }),
)

export type InvalidInventoryRequestException = v.InferOutput<
  typeof InvalidInventoryRequestExceptionSchema
>

export const DeleteMaintenanceWindowResultSchema = v.pipe(
  v.partial(
    v.object({
      WindowId: v.intersect([
        MaintenanceWindowIdSchema,
        v.pipe(v.any(), v.description('The ID of the deleted maintenance window.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteMaintenanceWindowResult' }),
)

export type DeleteMaintenanceWindowResult = v.InferOutput<
  typeof DeleteMaintenanceWindowResultSchema
>

export const DeleteMaintenanceWindowRequestSchema = v.pipe(
  v.object({
    WindowId: v.intersect([
      MaintenanceWindowIdSchema,
      v.pipe(v.any(), v.description('The ID of the maintenance window to delete.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteMaintenanceWindowRequest' }),
)

export type DeleteMaintenanceWindowRequest = v.InferOutput<
  typeof DeleteMaintenanceWindowRequestSchema
>

export const DeleteOpsMetadataResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteOpsMetadataResult' }),
)

export type DeleteOpsMetadataResult = v.InferOutput<typeof DeleteOpsMetadataResultSchema>

export const DeleteOpsMetadataRequestSchema = v.pipe(
  v.object({
    OpsMetadataArn: v.intersect([
      OpsMetadataArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of an OpsMetadata Object to delete.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteOpsMetadataRequest' }),
)

export type DeleteOpsMetadataRequest = v.InferOutput<typeof DeleteOpsMetadataRequestSchema>

export const OpsMetadataNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'OpsMetadataNotFoundException' }),
)

export type OpsMetadataNotFoundException = v.InferOutput<typeof OpsMetadataNotFoundExceptionSchema>

export const DeleteParameterResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteParameterResult' }),
)

export type DeleteParameterResult = v.InferOutput<typeof DeleteParameterResultSchema>

export const PSParameterNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'PSParameterName' }),
)

export type PSParameterName = v.InferOutput<typeof PSParameterNameSchema>

export const DeleteParameterRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      PSParameterNameSchema,
      v.pipe(v.any(), v.description('The name of the parameter to delete.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteParameterRequest' }),
)

export type DeleteParameterRequest = v.InferOutput<typeof DeleteParameterRequestSchema>

export const ParameterNotFoundSchema = v.pipe(v.any(), v.metadata({ ref: 'ParameterNotFound' }))

export type ParameterNotFound = v.InferOutput<typeof ParameterNotFoundSchema>

export const ParameterNameListSchema = v.pipe(
  v.pipe(v.array(PSParameterNameSchema), v.minLength(1), v.maxLength(10)),
  v.metadata({ ref: 'ParameterNameList' }),
)

export type ParameterNameList = v.InferOutput<typeof ParameterNameListSchema>

export const DeleteParametersResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DeleteParametersResult' }),
)

export type DeleteParametersResult = v.InferOutput<typeof DeleteParametersResultSchema>

export const DeleteParametersRequestSchema = v.pipe(
  v.object({
    Names: v.intersect([
      ParameterNameListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The names of the parameters to delete. After deleting a parameter, wait for at least 30 seconds to create a parameter with the same name.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteParametersRequest' }),
)

export type DeleteParametersRequest = v.InferOutput<typeof DeleteParametersRequestSchema>

export const DeletePatchBaselineResultSchema = v.pipe(
  v.partial(
    v.object({
      BaselineId: v.intersect([
        BaselineIdSchema,
        v.pipe(v.any(), v.description('The ID of the deleted patch baseline.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeletePatchBaselineResult' }),
)

export type DeletePatchBaselineResult = v.InferOutput<typeof DeletePatchBaselineResultSchema>

export const DeletePatchBaselineRequestSchema = v.pipe(
  v.object({
    BaselineId: v.intersect([
      BaselineIdSchema,
      v.pipe(v.any(), v.description('The ID of the patch baseline to delete.')),
    ]),
  }),
  v.metadata({ ref: 'DeletePatchBaselineRequest' }),
)

export type DeletePatchBaselineRequest = v.InferOutput<typeof DeletePatchBaselineRequestSchema>

export const ResourceInUseExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceInUseException' }),
)

export type ResourceInUseException = v.InferOutput<typeof ResourceInUseExceptionSchema>

export const DeleteResourceDataSyncResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteResourceDataSyncResult' }),
)

export type DeleteResourceDataSyncResult = v.InferOutput<typeof DeleteResourceDataSyncResultSchema>

export const DeleteResourceDataSyncRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DeleteResourceDataSyncRequest' }),
)

export type DeleteResourceDataSyncRequest = v.InferOutput<
  typeof DeleteResourceDataSyncRequestSchema
>

export const ResourceDataSyncNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceDataSyncNotFoundException' }),
)

export type ResourceDataSyncNotFoundException = v.InferOutput<
  typeof ResourceDataSyncNotFoundExceptionSchema
>

export const DeleteResourcePolicyResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteResourcePolicyResponse' }),
)

export type DeleteResourcePolicyResponse = v.InferOutput<typeof DeleteResourcePolicyResponseSchema>

export const ResourceArnStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
  v.metadata({ ref: 'ResourceArnString' }),
)

export type ResourceArnString = v.InferOutput<typeof ResourceArnStringSchema>

export const PolicyIdSchema = v.pipe(v.string(), v.metadata({ ref: 'PolicyId' }))

export type PolicyId = v.InferOutput<typeof PolicyIdSchema>

export const PolicyHashSchema = v.pipe(v.string(), v.metadata({ ref: 'PolicyHash' }))

export type PolicyHash = v.InferOutput<typeof PolicyHashSchema>

export const DeleteResourcePolicyRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DeleteResourcePolicyRequest' }),
)

export type DeleteResourcePolicyRequest = v.InferOutput<typeof DeleteResourcePolicyRequestSchema>

export const ResourcePolicyInvalidParameterExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourcePolicyInvalidParameterException' }),
)

export type ResourcePolicyInvalidParameterException = v.InferOutput<
  typeof ResourcePolicyInvalidParameterExceptionSchema
>

export const ResourcePolicyConflictExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourcePolicyConflictException' }),
)

export type ResourcePolicyConflictException = v.InferOutput<
  typeof ResourcePolicyConflictExceptionSchema
>

export const DeregisterManagedInstanceResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeregisterManagedInstanceResult' }),
)

export type DeregisterManagedInstanceResult = v.InferOutput<
  typeof DeregisterManagedInstanceResultSchema
>

export const ManagedInstanceIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/(^mi-[0-9a-f]{17}$)|(^eks_c:[0-9A-Za-z][A-Za-z0-9\-_]{0,99}_\w{17}$)/),
    v.minCodePoints(20),
    v.maxCodePoints(124),
  ),
  v.metadata({ ref: 'ManagedInstanceId' }),
)

export type ManagedInstanceId = v.InferOutput<typeof ManagedInstanceIdSchema>

export const DeregisterManagedInstanceRequestSchema = v.pipe(
  v.object({
    InstanceId: v.intersect([
      ManagedInstanceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID assigned to the managed node when you registered it using the activation process. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeregisterManagedInstanceRequest' }),
)

export type DeregisterManagedInstanceRequest = v.InferOutput<
  typeof DeregisterManagedInstanceRequestSchema
>

export const PatchGroupSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
    v.minCodePoints(1),
    v.maxCodePoints(256),
  ),
  v.metadata({ ref: 'PatchGroup' }),
)

export type PatchGroup = v.InferOutput<typeof PatchGroupSchema>

export const DeregisterPatchBaselineForPatchGroupResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DeregisterPatchBaselineForPatchGroupResult' }),
)

export type DeregisterPatchBaselineForPatchGroupResult = v.InferOutput<
  typeof DeregisterPatchBaselineForPatchGroupResultSchema
>

export const DeregisterPatchBaselineForPatchGroupRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DeregisterPatchBaselineForPatchGroupRequest' }),
)

export type DeregisterPatchBaselineForPatchGroupRequest = v.InferOutput<
  typeof DeregisterPatchBaselineForPatchGroupRequestSchema
>

export const MaintenanceWindowTargetIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[0-9a-fA-F]{8}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{12}$/),
    v.codePoints(36),
  ),
  v.metadata({ ref: 'MaintenanceWindowTargetId' }),
)

export type MaintenanceWindowTargetId = v.InferOutput<typeof MaintenanceWindowTargetIdSchema>

export const DeregisterTargetFromMaintenanceWindowResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DeregisterTargetFromMaintenanceWindowResult' }),
)

export type DeregisterTargetFromMaintenanceWindowResult = v.InferOutput<
  typeof DeregisterTargetFromMaintenanceWindowResultSchema
>

export const DeregisterTargetFromMaintenanceWindowRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DeregisterTargetFromMaintenanceWindowRequest' }),
)

export type DeregisterTargetFromMaintenanceWindowRequest = v.InferOutput<
  typeof DeregisterTargetFromMaintenanceWindowRequestSchema
>

export const TargetInUseExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TargetInUseException' }),
)

export type TargetInUseException = v.InferOutput<typeof TargetInUseExceptionSchema>

export const MaintenanceWindowTaskIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[0-9a-fA-F]{8}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{12}$/),
    v.codePoints(36),
  ),
  v.metadata({ ref: 'MaintenanceWindowTaskId' }),
)

export type MaintenanceWindowTaskId = v.InferOutput<typeof MaintenanceWindowTaskIdSchema>

export const DeregisterTaskFromMaintenanceWindowResultSchema = v.pipe(
  v.partial(
    v.object({
      WindowId: v.intersect([
        MaintenanceWindowIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the maintenance window the task was removed from.'),
        ),
      ]),
      WindowTaskId: v.intersect([
        MaintenanceWindowTaskIdSchema,
        v.pipe(v.any(), v.description('The ID of the task removed from the maintenance window.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeregisterTaskFromMaintenanceWindowResult' }),
)

export type DeregisterTaskFromMaintenanceWindowResult = v.InferOutput<
  typeof DeregisterTaskFromMaintenanceWindowResultSchema
>

export const DeregisterTaskFromMaintenanceWindowRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DeregisterTaskFromMaintenanceWindowRequest' }),
)

export type DeregisterTaskFromMaintenanceWindowRequest = v.InferOutput<
  typeof DeregisterTaskFromMaintenanceWindowRequestSchema
>

export const RegistrationsCountSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
  v.metadata({ ref: 'RegistrationsCount' }),
)

export type RegistrationsCount = v.InferOutput<typeof RegistrationsCountSchema>

export const CreatedDateSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'CreatedDate' }),
)

export type CreatedDate = v.InferOutput<typeof CreatedDateSchema>

export const ActivationSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Activation' }),
)

export type Activation = v.InferOutput<typeof ActivationSchema>

export const ActivationListSchema = v.pipe(
  v.array(ActivationSchema),
  v.metadata({ ref: 'ActivationList' }),
)

export type ActivationList = v.InferOutput<typeof ActivationListSchema>

export const NextTokenSchema = v.pipe(v.string(), v.metadata({ ref: 'NextToken' }))

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const DescribeActivationsResultSchema = v.pipe(
  v.partial(
    v.object({
      ActivationList: v.intersect([
        ActivationListSchema,
        v.pipe(
          v.any(),
          v.description('A list of activations for your Amazon Web Services account.'),
        ),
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
  ),
  v.metadata({ ref: 'DescribeActivationsResult' }),
)

export type DescribeActivationsResult = v.InferOutput<typeof DescribeActivationsResultSchema>

export const DescribeActivationsFilterKeysSchema = v.pipe(
  v.picklist(['ActivationIds', 'DefaultInstanceName', 'IamRole']),
  v.metadata({ ref: 'DescribeActivationsFilterKeys' }),
)

export type DescribeActivationsFilterKeys = v.InferOutput<
  typeof DescribeActivationsFilterKeysSchema
>

export const StringListSchema = v.pipe(v.array(StringSchema), v.metadata({ ref: 'StringList' }))

export type StringList = v.InferOutput<typeof StringListSchema>

export const DescribeActivationsFilterSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DescribeActivationsFilter' }),
)

export type DescribeActivationsFilter = v.InferOutput<typeof DescribeActivationsFilterSchema>

export const DescribeActivationsFilterListSchema = v.pipe(
  v.array(DescribeActivationsFilterSchema),
  v.metadata({ ref: 'DescribeActivationsFilterList' }),
)

export type DescribeActivationsFilterList = v.InferOutput<
  typeof DescribeActivationsFilterListSchema
>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
  v.metadata({ ref: 'MaxResults' }),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const DescribeActivationsRequestSchema = v.pipe(
  v.partial(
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
          v.description(
            'A token to start the list. Use this token to get the next set of results. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeActivationsRequest' }),
)

export type DescribeActivationsRequest = v.InferOutput<typeof DescribeActivationsRequestSchema>

export const InvalidFilterSchema = v.pipe(v.any(), v.metadata({ ref: 'InvalidFilter' }))

export type InvalidFilter = v.InferOutput<typeof InvalidFilterSchema>

export const InvalidNextTokenSchema = v.pipe(v.any(), v.metadata({ ref: 'InvalidNextToken' }))

export type InvalidNextToken = v.InferOutput<typeof InvalidNextTokenSchema>

export const DescribeAssociationResultSchema = v.pipe(
  v.partial(
    v.object({
      AssociationDescription: v.intersect([
        AssociationDescriptionSchema,
        v.pipe(v.any(), v.description('Information about the association.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeAssociationResult' }),
)

export type DescribeAssociationResult = v.InferOutput<typeof DescribeAssociationResultSchema>

export const DescribeAssociationRequestSchema = v.pipe(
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
  ),
  v.metadata({ ref: 'DescribeAssociationRequest' }),
)

export type DescribeAssociationRequest = v.InferOutput<typeof DescribeAssociationRequestSchema>

export const InvalidAssociationVersionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidAssociationVersion' }),
)

export type InvalidAssociationVersion = v.InferOutput<typeof InvalidAssociationVersionSchema>

export const AssociationExecutionIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/),
  ),
  v.metadata({ ref: 'AssociationExecutionId' }),
)

export type AssociationExecutionId = v.InferOutput<typeof AssociationExecutionIdSchema>

export const AssociationResourceIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'AssociationResourceId' }),
)

export type AssociationResourceId = v.InferOutput<typeof AssociationResourceIdSchema>

export const AssociationResourceTypeSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  v.metadata({ ref: 'AssociationResourceType' }),
)

export type AssociationResourceType = v.InferOutput<typeof AssociationResourceTypeSchema>

export const OutputSourceIdSchema = v.pipe(
  v.pipe(v.string(), v.codePoints(36)),
  v.metadata({ ref: 'OutputSourceId' }),
)

export type OutputSourceId = v.InferOutput<typeof OutputSourceIdSchema>

export const OutputSourceTypeSchema = v.pipe(v.string(), v.metadata({ ref: 'OutputSourceType' }))

export type OutputSourceType = v.InferOutput<typeof OutputSourceTypeSchema>

export const OutputSourceSchema = v.pipe(
  v.pipe(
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
    v.description(
      'Information about the source where the association execution details are stored.',
    ),
  ),
  v.metadata({ ref: 'OutputSource' }),
)

export type OutputSource = v.InferOutput<typeof OutputSourceSchema>

export const AssociationExecutionTargetSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AssociationExecutionTarget' }),
)

export type AssociationExecutionTarget = v.InferOutput<typeof AssociationExecutionTargetSchema>

export const AssociationExecutionTargetsListSchema = v.pipe(
  v.array(AssociationExecutionTargetSchema),
  v.metadata({ ref: 'AssociationExecutionTargetsList' }),
)

export type AssociationExecutionTargetsList = v.InferOutput<
  typeof AssociationExecutionTargetsListSchema
>

export const DescribeAssociationExecutionTargetsResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribeAssociationExecutionTargetsResult' }),
)

export type DescribeAssociationExecutionTargetsResult = v.InferOutput<
  typeof DescribeAssociationExecutionTargetsResultSchema
>

export const AssociationExecutionTargetsFilterKeySchema = v.pipe(
  v.picklist(['Status', 'ResourceId', 'ResourceType']),
  v.metadata({ ref: 'AssociationExecutionTargetsFilterKey' }),
)

export type AssociationExecutionTargetsFilterKey = v.InferOutput<
  typeof AssociationExecutionTargetsFilterKeySchema
>

export const AssociationExecutionTargetsFilterValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1)),
  v.metadata({ ref: 'AssociationExecutionTargetsFilterValue' }),
)

export type AssociationExecutionTargetsFilterValue = v.InferOutput<
  typeof AssociationExecutionTargetsFilterValueSchema
>

export const AssociationExecutionTargetsFilterSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AssociationExecutionTargetsFilter' }),
)

export type AssociationExecutionTargetsFilter = v.InferOutput<
  typeof AssociationExecutionTargetsFilterSchema
>

export const AssociationExecutionTargetsFilterListSchema = v.pipe(
  v.pipe(v.array(AssociationExecutionTargetsFilterSchema), v.minLength(1)),
  v.metadata({ ref: 'AssociationExecutionTargetsFilterList' }),
)

export type AssociationExecutionTargetsFilterList = v.InferOutput<
  typeof AssociationExecutionTargetsFilterListSchema
>

export const DescribeAssociationExecutionTargetsRequestSchema = v.pipe(
  v.object({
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
          v.description(
            'A token to start the list. Use this token to get the next set of results. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DescribeAssociationExecutionTargetsRequest' }),
)

export type DescribeAssociationExecutionTargetsRequest = v.InferOutput<
  typeof DescribeAssociationExecutionTargetsRequestSchema
>

export const AssociationExecutionDoesNotExistSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AssociationExecutionDoesNotExist' }),
)

export type AssociationExecutionDoesNotExist = v.InferOutput<
  typeof AssociationExecutionDoesNotExistSchema
>

export const ResourceCountByStatusSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ResourceCountByStatus' }),
)

export type ResourceCountByStatus = v.InferOutput<typeof ResourceCountByStatusSchema>

export const AssociationExecutionSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AssociationExecution' }),
)

export type AssociationExecution = v.InferOutput<typeof AssociationExecutionSchema>

export const AssociationExecutionsListSchema = v.pipe(
  v.array(AssociationExecutionSchema),
  v.metadata({ ref: 'AssociationExecutionsList' }),
)

export type AssociationExecutionsList = v.InferOutput<typeof AssociationExecutionsListSchema>

export const DescribeAssociationExecutionsResultSchema = v.pipe(
  v.partial(
    v.object({
      AssociationExecutions: v.intersect([
        AssociationExecutionsListSchema,
        v.pipe(
          v.any(),
          v.description('A list of the executions for the specified association ID.'),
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
  ),
  v.metadata({ ref: 'DescribeAssociationExecutionsResult' }),
)

export type DescribeAssociationExecutionsResult = v.InferOutput<
  typeof DescribeAssociationExecutionsResultSchema
>

export const AssociationExecutionFilterKeySchema = v.pipe(
  v.picklist(['ExecutionId', 'Status', 'CreatedTime']),
  v.metadata({ ref: 'AssociationExecutionFilterKey' }),
)

export type AssociationExecutionFilterKey = v.InferOutput<
  typeof AssociationExecutionFilterKeySchema
>

export const AssociationExecutionFilterValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1)),
  v.metadata({ ref: 'AssociationExecutionFilterValue' }),
)

export type AssociationExecutionFilterValue = v.InferOutput<
  typeof AssociationExecutionFilterValueSchema
>

export const AssociationFilterOperatorTypeSchema = v.pipe(
  v.picklist(['EQUAL', 'LESS_THAN', 'GREATER_THAN']),
  v.metadata({ ref: 'AssociationFilterOperatorType' }),
)

export type AssociationFilterOperatorType = v.InferOutput<
  typeof AssociationFilterOperatorTypeSchema
>

export const AssociationExecutionFilterSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AssociationExecutionFilter' }),
)

export type AssociationExecutionFilter = v.InferOutput<typeof AssociationExecutionFilterSchema>

export const AssociationExecutionFilterListSchema = v.pipe(
  v.pipe(v.array(AssociationExecutionFilterSchema), v.minLength(1)),
  v.metadata({ ref: 'AssociationExecutionFilterList' }),
)

export type AssociationExecutionFilterList = v.InferOutput<
  typeof AssociationExecutionFilterListSchema
>

export const DescribeAssociationExecutionsRequestSchema = v.pipe(
  v.object({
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
          v.description(
            'A token to start the list. Use this token to get the next set of results. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DescribeAssociationExecutionsRequest' }),
)

export type DescribeAssociationExecutionsRequest = v.InferOutput<
  typeof DescribeAssociationExecutionsRequestSchema
>

export const AutomationExecutionIdSchema = v.pipe(
  v.pipe(v.string(), v.codePoints(36)),
  v.metadata({ ref: 'AutomationExecutionId' }),
)

export type AutomationExecutionId = v.InferOutput<typeof AutomationExecutionIdSchema>

export const AutomationExecutionStatusSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'AutomationExecutionStatus' }),
)

export type AutomationExecutionStatus = v.InferOutput<typeof AutomationExecutionStatusSchema>

export const AutomationParameterValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
  v.metadata({ ref: 'AutomationParameterValue' }),
)

export type AutomationParameterValue = v.InferOutput<typeof AutomationParameterValueSchema>

export const AutomationParameterValueListSchema = v.pipe(
  v.pipe(v.array(AutomationParameterValueSchema), v.minLength(0), v.maxLength(50)),
  v.metadata({ ref: 'AutomationParameterValueList' }),
)

export type AutomationParameterValueList = v.InferOutput<typeof AutomationParameterValueListSchema>

export const AutomationParameterMapSchema = v.pipe(
  v.record(v.string(), AutomationParameterValueListSchema),
  v.metadata({ ref: 'AutomationParameterMap' }),
)

export type AutomationParameterMap = v.InferOutput<typeof AutomationParameterMapSchema>

export const ExecutionModeSchema = v.pipe(
  v.picklist(['Auto', 'Interactive']),
  v.metadata({ ref: 'ExecutionMode' }),
)

export type ExecutionMode = v.InferOutput<typeof ExecutionModeSchema>

export const AutomationParameterKeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  v.metadata({ ref: 'AutomationParameterKey' }),
)

export type AutomationParameterKey = v.InferOutput<typeof AutomationParameterKeySchema>

export const TargetParameterListSchema = v.pipe(
  v.array(ParameterValueSchema),
  v.metadata({ ref: 'TargetParameterList' }),
)

export type TargetParameterList = v.InferOutput<typeof TargetParameterListSchema>

export const ResolvedTargetsSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ResolvedTargets' }),
)

export type ResolvedTargets = v.InferOutput<typeof ResolvedTargetsSchema>

export const AutomationTypeSchema = v.pipe(
  v.picklist(['CrossAccount', 'Local']),
  v.metadata({ ref: 'AutomationType' }),
)

export type AutomationType = v.InferOutput<typeof AutomationTypeSchema>

export const AutomationSubtypeSchema = v.pipe(
  v.literal('ChangeRequest'),
  v.metadata({ ref: 'AutomationSubtype' }),
)

export type AutomationSubtype = v.InferOutput<typeof AutomationSubtypeSchema>

export const RunbookSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Runbook' }),
)

export type Runbook = v.InferOutput<typeof RunbookSchema>

export const RunbooksSchema = v.pipe(
  v.pipe(v.array(RunbookSchema), v.length(1)),
  v.metadata({ ref: 'Runbooks' }),
)

export type Runbooks = v.InferOutput<typeof RunbooksSchema>

export const ChangeRequestNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'ChangeRequestName' }),
)

export type ChangeRequestName = v.InferOutput<typeof ChangeRequestNameSchema>

export const AutomationExecutionMetadataSchema = v.pipe(
  v.pipe(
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
            v.description('The name of the Automation runbook used during execution.'),
          ),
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
          v.pipe(
            v.any(),
            v.description('The CloudWatch alarm that was invoked by the automation.'),
          ),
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
            v.description(
              'The ID of a State Manager association used in the Automation operation.',
            ),
          ),
        ]),
        ChangeRequestName: v.intersect([
          ChangeRequestNameSchema,
          v.pipe(v.any(), v.description('The name of the Change Manager change request.')),
        ]),
      }),
    ),
    v.description('Details about a specific Automation execution.'),
  ),
  v.metadata({ ref: 'AutomationExecutionMetadata' }),
)

export type AutomationExecutionMetadata = v.InferOutput<typeof AutomationExecutionMetadataSchema>

export const AutomationExecutionMetadataListSchema = v.pipe(
  v.array(AutomationExecutionMetadataSchema),
  v.metadata({ ref: 'AutomationExecutionMetadataList' }),
)

export type AutomationExecutionMetadataList = v.InferOutput<
  typeof AutomationExecutionMetadataListSchema
>

export const DescribeAutomationExecutionsResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribeAutomationExecutionsResult' }),
)

export type DescribeAutomationExecutionsResult = v.InferOutput<
  typeof DescribeAutomationExecutionsResultSchema
>

export const AutomationExecutionFilterKeySchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'AutomationExecutionFilterKey' }),
)

export type AutomationExecutionFilterKey = v.InferOutput<typeof AutomationExecutionFilterKeySchema>

export const AutomationExecutionFilterValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(150)),
  v.metadata({ ref: 'AutomationExecutionFilterValue' }),
)

export type AutomationExecutionFilterValue = v.InferOutput<
  typeof AutomationExecutionFilterValueSchema
>

export const AutomationExecutionFilterValueListSchema = v.pipe(
  v.pipe(v.array(AutomationExecutionFilterValueSchema), v.minLength(1), v.maxLength(10)),
  v.metadata({ ref: 'AutomationExecutionFilterValueList' }),
)

export type AutomationExecutionFilterValueList = v.InferOutput<
  typeof AutomationExecutionFilterValueListSchema
>

export const AutomationExecutionFilterSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AutomationExecutionFilter' }),
)

export type AutomationExecutionFilter = v.InferOutput<typeof AutomationExecutionFilterSchema>

export const AutomationExecutionFilterListSchema = v.pipe(
  v.pipe(v.array(AutomationExecutionFilterSchema), v.minLength(1), v.maxLength(10)),
  v.metadata({ ref: 'AutomationExecutionFilterList' }),
)

export type AutomationExecutionFilterList = v.InferOutput<
  typeof AutomationExecutionFilterListSchema
>

export const DescribeAutomationExecutionsRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribeAutomationExecutionsRequest' }),
)

export type DescribeAutomationExecutionsRequest = v.InferOutput<
  typeof DescribeAutomationExecutionsRequestSchema
>

export const InvalidFilterKeySchema = v.pipe(v.any(), v.metadata({ ref: 'InvalidFilterKey' }))

export type InvalidFilterKey = v.InferOutput<typeof InvalidFilterKeySchema>

export const InvalidFilterValueSchema = v.pipe(v.any(), v.metadata({ ref: 'InvalidFilterValue' }))

export type InvalidFilterValue = v.InferOutput<typeof InvalidFilterValueSchema>

export const AutomationActionNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^aws:[a-zA-Z]{3,25}$/)),
  v.metadata({ ref: 'AutomationActionName' }),
)

export type AutomationActionName = v.InferOutput<typeof AutomationActionNameSchema>

export const LongSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Long' }))

export type Long = v.InferOutput<typeof LongSchema>

export const IntegerSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Integer' }))

export type Integer = v.InferOutput<typeof IntegerSchema>

export const NormalStringMapSchema = v.pipe(
  v.record(v.string(), StringSchema),
  v.metadata({ ref: 'NormalStringMap' }),
)

export type NormalStringMap = v.InferOutput<typeof NormalStringMapSchema>

export const FailureDetailsSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'FailureDetails' }),
)

export type FailureDetails = v.InferOutput<typeof FailureDetailsSchema>

export const ValidNextStepSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65535)),
  v.metadata({ ref: 'ValidNextStep' }),
)

export type ValidNextStep = v.InferOutput<typeof ValidNextStepSchema>

export const ValidNextStepListSchema = v.pipe(
  v.array(ValidNextStepSchema),
  v.metadata({ ref: 'ValidNextStepList' }),
)

export type ValidNextStepList = v.InferOutput<typeof ValidNextStepListSchema>

export const StepExecutionSchema = v.pipe(
  v.pipe(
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
          v.pipe(
            v.any(),
            v.description('The response code returned by the execution of the step.'),
          ),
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
  ),
  v.metadata({ ref: 'StepExecution' }),
)

export type StepExecution = v.InferOutput<typeof StepExecutionSchema>

export const StepExecutionListSchema = v.pipe(
  v.array(StepExecutionSchema),
  v.metadata({ ref: 'StepExecutionList' }),
)

export type StepExecutionList = v.InferOutput<typeof StepExecutionListSchema>

export const DescribeAutomationStepExecutionsResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribeAutomationStepExecutionsResult' }),
)

export type DescribeAutomationStepExecutionsResult = v.InferOutput<
  typeof DescribeAutomationStepExecutionsResultSchema
>

export const StepExecutionFilterKeySchema = v.pipe(
  v.picklist([
    'StartTimeBefore',
    'StartTimeAfter',
    'StepExecutionStatus',
    'StepExecutionId',
    'StepName',
    'Action',
  ]),
  v.metadata({ ref: 'StepExecutionFilterKey' }),
)

export type StepExecutionFilterKey = v.InferOutput<typeof StepExecutionFilterKeySchema>

export const StepExecutionFilterValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(150)),
  v.metadata({ ref: 'StepExecutionFilterValue' }),
)

export type StepExecutionFilterValue = v.InferOutput<typeof StepExecutionFilterValueSchema>

export const StepExecutionFilterValueListSchema = v.pipe(
  v.pipe(v.array(StepExecutionFilterValueSchema), v.minLength(1), v.maxLength(10)),
  v.metadata({ ref: 'StepExecutionFilterValueList' }),
)

export type StepExecutionFilterValueList = v.InferOutput<typeof StepExecutionFilterValueListSchema>

export const StepExecutionFilterSchema = v.pipe(
  v.pipe(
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
    v.description(
      'A filter to limit the amount of step execution information returned by the call.',
    ),
  ),
  v.metadata({ ref: 'StepExecutionFilter' }),
)

export type StepExecutionFilter = v.InferOutput<typeof StepExecutionFilterSchema>

export const StepExecutionFilterListSchema = v.pipe(
  v.pipe(v.array(StepExecutionFilterSchema), v.minLength(1), v.maxLength(6)),
  v.metadata({ ref: 'StepExecutionFilterList' }),
)

export type StepExecutionFilterList = v.InferOutput<typeof StepExecutionFilterListSchema>

export const DescribeAutomationStepExecutionsRequestSchema = v.pipe(
  v.object({
    AutomationExecutionId: v.intersect([
      AutomationExecutionIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Automation execution ID for which you want step execution descriptions.',
        ),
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
  }),
  v.metadata({ ref: 'DescribeAutomationStepExecutionsRequest' }),
)

export type DescribeAutomationStepExecutionsRequest = v.InferOutput<
  typeof DescribeAutomationStepExecutionsRequestSchema
>

export const AutomationExecutionNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AutomationExecutionNotFoundException' }),
)

export type AutomationExecutionNotFoundException = v.InferOutput<
  typeof AutomationExecutionNotFoundExceptionSchema
>

export const PatchTitleSchema = v.pipe(v.string(), v.metadata({ ref: 'PatchTitle' }))

export type PatchTitle = v.InferOutput<typeof PatchTitleSchema>

export const PatchDescriptionSchema = v.pipe(v.string(), v.metadata({ ref: 'PatchDescription' }))

export type PatchDescription = v.InferOutput<typeof PatchDescriptionSchema>

export const PatchContentUrlSchema = v.pipe(v.string(), v.metadata({ ref: 'PatchContentUrl' }))

export type PatchContentUrl = v.InferOutput<typeof PatchContentUrlSchema>

export const PatchVendorSchema = v.pipe(v.string(), v.metadata({ ref: 'PatchVendor' }))

export type PatchVendor = v.InferOutput<typeof PatchVendorSchema>

export const PatchProductFamilySchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'PatchProductFamily' }),
)

export type PatchProductFamily = v.InferOutput<typeof PatchProductFamilySchema>

export const PatchProductSchema = v.pipe(v.string(), v.metadata({ ref: 'PatchProduct' }))

export type PatchProduct = v.InferOutput<typeof PatchProductSchema>

export const PatchClassificationSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'PatchClassification' }),
)

export type PatchClassification = v.InferOutput<typeof PatchClassificationSchema>

export const PatchMsrcSeveritySchema = v.pipe(v.string(), v.metadata({ ref: 'PatchMsrcSeverity' }))

export type PatchMsrcSeverity = v.InferOutput<typeof PatchMsrcSeveritySchema>

export const PatchKbNumberSchema = v.pipe(v.string(), v.metadata({ ref: 'PatchKbNumber' }))

export type PatchKbNumber = v.InferOutput<typeof PatchKbNumberSchema>

export const PatchMsrcNumberSchema = v.pipe(v.string(), v.metadata({ ref: 'PatchMsrcNumber' }))

export type PatchMsrcNumber = v.InferOutput<typeof PatchMsrcNumberSchema>

export const PatchLanguageSchema = v.pipe(v.string(), v.metadata({ ref: 'PatchLanguage' }))

export type PatchLanguage = v.InferOutput<typeof PatchLanguageSchema>

export const PatchAdvisoryIdSchema = v.pipe(v.string(), v.metadata({ ref: 'PatchAdvisoryId' }))

export type PatchAdvisoryId = v.InferOutput<typeof PatchAdvisoryIdSchema>

export const PatchAdvisoryIdListSchema = v.pipe(
  v.array(PatchAdvisoryIdSchema),
  v.metadata({ ref: 'PatchAdvisoryIdList' }),
)

export type PatchAdvisoryIdList = v.InferOutput<typeof PatchAdvisoryIdListSchema>

export const PatchBugzillaIdSchema = v.pipe(v.string(), v.metadata({ ref: 'PatchBugzillaId' }))

export type PatchBugzillaId = v.InferOutput<typeof PatchBugzillaIdSchema>

export const PatchBugzillaIdListSchema = v.pipe(
  v.array(PatchBugzillaIdSchema),
  v.metadata({ ref: 'PatchBugzillaIdList' }),
)

export type PatchBugzillaIdList = v.InferOutput<typeof PatchBugzillaIdListSchema>

export const PatchCVEIdSchema = v.pipe(v.string(), v.metadata({ ref: 'PatchCVEId' }))

export type PatchCVEId = v.InferOutput<typeof PatchCVEIdSchema>

export const PatchCVEIdListSchema = v.pipe(
  v.array(PatchCVEIdSchema),
  v.metadata({ ref: 'PatchCVEIdList' }),
)

export type PatchCVEIdList = v.InferOutput<typeof PatchCVEIdListSchema>

export const PatchNameSchema = v.pipe(v.string(), v.metadata({ ref: 'PatchName' }))

export type PatchName = v.InferOutput<typeof PatchNameSchema>

export const PatchEpochSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'PatchEpoch' }),
)

export type PatchEpoch = v.InferOutput<typeof PatchEpochSchema>

export const PatchVersionSchema = v.pipe(v.string(), v.metadata({ ref: 'PatchVersion' }))

export type PatchVersion = v.InferOutput<typeof PatchVersionSchema>

export const PatchReleaseSchema = v.pipe(v.string(), v.metadata({ ref: 'PatchRelease' }))

export type PatchRelease = v.InferOutput<typeof PatchReleaseSchema>

export const PatchArchSchema = v.pipe(v.string(), v.metadata({ ref: 'PatchArch' }))

export type PatchArch = v.InferOutput<typeof PatchArchSchema>

export const PatchSeveritySchema = v.pipe(v.string(), v.metadata({ ref: 'PatchSeverity' }))

export type PatchSeverity = v.InferOutput<typeof PatchSeveritySchema>

export const PatchRepositorySchema = v.pipe(v.string(), v.metadata({ ref: 'PatchRepository' }))

export type PatchRepository = v.InferOutput<typeof PatchRepositorySchema>

export const PatchSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Patch' }),
)

export type Patch = v.InferOutput<typeof PatchSchema>

export const PatchListSchema = v.pipe(v.array(PatchSchema), v.metadata({ ref: 'PatchList' }))

export type PatchList = v.InferOutput<typeof PatchListSchema>

export const DescribeAvailablePatchesResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribeAvailablePatchesResult' }),
)

export type DescribeAvailablePatchesResult = v.InferOutput<
  typeof DescribeAvailablePatchesResultSchema
>

export const PatchOrchestratorFilterKeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'PatchOrchestratorFilterKey' }),
)

export type PatchOrchestratorFilterKey = v.InferOutput<typeof PatchOrchestratorFilterKeySchema>

export const PatchOrchestratorFilterValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'PatchOrchestratorFilterValue' }),
)

export type PatchOrchestratorFilterValue = v.InferOutput<typeof PatchOrchestratorFilterValueSchema>

export const PatchOrchestratorFilterValuesSchema = v.pipe(
  v.array(PatchOrchestratorFilterValueSchema),
  v.metadata({ ref: 'PatchOrchestratorFilterValues' }),
)

export type PatchOrchestratorFilterValues = v.InferOutput<
  typeof PatchOrchestratorFilterValuesSchema
>

export const PatchOrchestratorFilterSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'PatchOrchestratorFilter' }),
)

export type PatchOrchestratorFilter = v.InferOutput<typeof PatchOrchestratorFilterSchema>

export const PatchOrchestratorFilterListSchema = v.pipe(
  v.pipe(v.array(PatchOrchestratorFilterSchema), v.minLength(0), v.maxLength(5)),
  v.metadata({ ref: 'PatchOrchestratorFilterList' }),
)

export type PatchOrchestratorFilterList = v.InferOutput<typeof PatchOrchestratorFilterListSchema>

export const PatchBaselineMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'PatchBaselineMaxResults' }),
)

export type PatchBaselineMaxResults = v.InferOutput<typeof PatchBaselineMaxResultsSchema>

export const DescribeAvailablePatchesRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribeAvailablePatchesRequest' }),
)

export type DescribeAvailablePatchesRequest = v.InferOutput<
  typeof DescribeAvailablePatchesRequestSchema
>

export const DescribeDocumentResultSchema = v.pipe(
  v.partial(
    v.object({
      Document: v.intersect([
        DocumentDescriptionSchema,
        v.pipe(v.any(), v.description('Information about the SSM document.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeDocumentResult' }),
)

export type DescribeDocumentResult = v.InferOutput<typeof DescribeDocumentResultSchema>

export const DescribeDocumentRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DescribeDocumentRequest' }),
)

export type DescribeDocumentRequest = v.InferOutput<typeof DescribeDocumentRequestSchema>

export const AccountIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\(\?i\)all\|[0-9]\{12\}/)),
  v.metadata({ ref: 'AccountId' }),
)

export type AccountId = v.InferOutput<typeof AccountIdSchema>

export const AccountIdListSchema = v.pipe(
  v.pipe(v.array(AccountIdSchema), v.maxLength(20)),
  v.metadata({ ref: 'AccountIdList' }),
)

export type AccountIdList = v.InferOutput<typeof AccountIdListSchema>

export const SharedDocumentVersionSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/([$]LATEST|[$]DEFAULT|[$]ALL)/), v.maxCodePoints(8)),
    v.description(
      'The document version shared with other Amazon Web Services accounts. You can share <code>Latest</code>, <code>Default</code> or <code>All versions</code>.',
    ),
  ),
  v.metadata({ ref: 'SharedDocumentVersion' }),
)

export type SharedDocumentVersion = v.InferOutput<typeof SharedDocumentVersionSchema>

export const AccountSharingInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AccountId: v.intersect([
          AccountIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Web Services account ID where the current document is shared.',
            ),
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
  ),
  v.metadata({ ref: 'AccountSharingInfo' }),
)

export type AccountSharingInfo = v.InferOutput<typeof AccountSharingInfoSchema>

export const AccountSharingInfoListSchema = v.pipe(
  v.pipe(
    v.array(AccountSharingInfoSchema),
    v.description(
      'A list of Amazon Web Services accounts where the current document is shared and the version shared with each account.',
    ),
  ),
  v.metadata({ ref: 'AccountSharingInfoList' }),
)

export type AccountSharingInfoList = v.InferOutput<typeof AccountSharingInfoListSchema>

export const DescribeDocumentPermissionResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribeDocumentPermissionResponse' }),
)

export type DescribeDocumentPermissionResponse = v.InferOutput<
  typeof DescribeDocumentPermissionResponseSchema
>

export const DocumentPermissionTypeSchema = v.pipe(
  v.literal('Share'),
  v.metadata({ ref: 'DocumentPermissionType' }),
)

export type DocumentPermissionType = v.InferOutput<typeof DocumentPermissionTypeSchema>

export const DocumentPermissionMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)),
  v.metadata({ ref: 'DocumentPermissionMaxResults' }),
)

export type DocumentPermissionMaxResults = v.InferOutput<typeof DocumentPermissionMaxResultsSchema>

export const DescribeDocumentPermissionRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DescribeDocumentPermissionRequest' }),
)

export type DescribeDocumentPermissionRequest = v.InferOutput<
  typeof DescribeDocumentPermissionRequestSchema
>

export const InvalidPermissionTypeSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidPermissionType' }),
)

export type InvalidPermissionType = v.InferOutput<typeof InvalidPermissionTypeSchema>

export const InstanceAssociationSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'InstanceAssociation' }),
)

export type InstanceAssociation = v.InferOutput<typeof InstanceAssociationSchema>

export const InstanceAssociationListSchema = v.pipe(
  v.array(InstanceAssociationSchema),
  v.metadata({ ref: 'InstanceAssociationList' }),
)

export type InstanceAssociationList = v.InferOutput<typeof InstanceAssociationListSchema>

export const DescribeEffectiveInstanceAssociationsResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribeEffectiveInstanceAssociationsResult' }),
)

export type DescribeEffectiveInstanceAssociationsResult = v.InferOutput<
  typeof DescribeEffectiveInstanceAssociationsResultSchema
>

export const EffectiveInstanceAssociationMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5)),
  v.metadata({ ref: 'EffectiveInstanceAssociationMaxResults' }),
)

export type EffectiveInstanceAssociationMaxResults = v.InferOutput<
  typeof EffectiveInstanceAssociationMaxResultsSchema
>

export const DescribeEffectiveInstanceAssociationsRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DescribeEffectiveInstanceAssociationsRequest' }),
)

export type DescribeEffectiveInstanceAssociationsRequest = v.InferOutput<
  typeof DescribeEffectiveInstanceAssociationsRequestSchema
>

export const PatchDeploymentStatusSchema = v.pipe(
  v.picklist(['APPROVED', 'PENDING_APPROVAL', 'EXPLICIT_APPROVED', 'EXPLICIT_REJECTED']),
  v.metadata({ ref: 'PatchDeploymentStatus' }),
)

export type PatchDeploymentStatus = v.InferOutput<typeof PatchDeploymentStatusSchema>

export const PatchStatusSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'PatchStatus' }),
)

export type PatchStatus = v.InferOutput<typeof PatchStatusSchema>

export const EffectivePatchSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'EffectivePatch' }),
)

export type EffectivePatch = v.InferOutput<typeof EffectivePatchSchema>

export const EffectivePatchListSchema = v.pipe(
  v.array(EffectivePatchSchema),
  v.metadata({ ref: 'EffectivePatchList' }),
)

export type EffectivePatchList = v.InferOutput<typeof EffectivePatchListSchema>

export const DescribeEffectivePatchesForPatchBaselineResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribeEffectivePatchesForPatchBaselineResult' }),
)

export type DescribeEffectivePatchesForPatchBaselineResult = v.InferOutput<
  typeof DescribeEffectivePatchesForPatchBaselineResultSchema
>

export const DescribeEffectivePatchesForPatchBaselineRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DescribeEffectivePatchesForPatchBaselineRequest' }),
)

export type DescribeEffectivePatchesForPatchBaselineRequest = v.InferOutput<
  typeof DescribeEffectivePatchesForPatchBaselineRequestSchema
>

export const UnsupportedOperatingSystemSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UnsupportedOperatingSystem' }),
)

export type UnsupportedOperatingSystem = v.InferOutput<typeof UnsupportedOperatingSystemSchema>

export const InstanceAssociationExecutionSummarySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
  v.metadata({ ref: 'InstanceAssociationExecutionSummary' }),
)

export type InstanceAssociationExecutionSummary = v.InferOutput<
  typeof InstanceAssociationExecutionSummarySchema
>

export const AgentErrorCodeSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(10)),
  v.metadata({ ref: 'AgentErrorCode' }),
)

export type AgentErrorCode = v.InferOutput<typeof AgentErrorCodeSchema>

export const UrlSchema = v.pipe(v.string(), v.metadata({ ref: 'Url' }))

export type Url = v.InferOutput<typeof UrlSchema>

export const S3OutputUrlSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'S3OutputUrl' }),
)

export type S3OutputUrl = v.InferOutput<typeof S3OutputUrlSchema>

export const InstanceAssociationOutputUrlSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'InstanceAssociationOutputUrl' }),
)

export type InstanceAssociationOutputUrl = v.InferOutput<typeof InstanceAssociationOutputUrlSchema>

export const InstanceAssociationStatusInfoSchema = v.pipe(
  v.pipe(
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
          v.pipe(
            v.any(),
            v.description('The name of the association applied to the managed node.'),
          ),
        ]),
      }),
    ),
    v.description('Status information about the association.'),
  ),
  v.metadata({ ref: 'InstanceAssociationStatusInfo' }),
)

export type InstanceAssociationStatusInfo = v.InferOutput<
  typeof InstanceAssociationStatusInfoSchema
>

export const InstanceAssociationStatusInfosSchema = v.pipe(
  v.array(InstanceAssociationStatusInfoSchema),
  v.metadata({ ref: 'InstanceAssociationStatusInfos' }),
)

export type InstanceAssociationStatusInfos = v.InferOutput<
  typeof InstanceAssociationStatusInfosSchema
>

export const DescribeInstanceAssociationsStatusResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribeInstanceAssociationsStatusResult' }),
)

export type DescribeInstanceAssociationsStatusResult = v.InferOutput<
  typeof DescribeInstanceAssociationsStatusResultSchema
>

export const DescribeInstanceAssociationsStatusRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DescribeInstanceAssociationsStatusRequest' }),
)

export type DescribeInstanceAssociationsStatusRequest = v.InferOutput<
  typeof DescribeInstanceAssociationsStatusRequestSchema
>

export const PingStatusSchema = v.pipe(
  v.picklist(['Online', 'ConnectionLost', 'Inactive']),
  v.metadata({ ref: 'PingStatus' }),
)

export type PingStatus = v.InferOutput<typeof PingStatusSchema>

export const VersionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9]{1,6}(\.[0-9]{1,6}){2,3}$/)),
  v.metadata({ ref: 'Version' }),
)

export type Version = v.InferOutput<typeof VersionSchema>

export const ResourceTypeSchema = v.pipe(
  v.picklist(['ManagedInstance', 'Document', 'EC2Instance']),
  v.metadata({ ref: 'ResourceType' }),
)

export type ResourceType = v.InferOutput<typeof ResourceTypeSchema>

export const IPAddressSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(46)),
  v.metadata({ ref: 'IPAddress' }),
)

export type IPAddress = v.InferOutput<typeof IPAddressSchema>

export const ComputerNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'ComputerName' }),
)

export type ComputerName = v.InferOutput<typeof ComputerNameSchema>

export const InstanceAssociationStatusAggregatedCountSchema = v.pipe(
  v.record(v.string(), InstanceCountSchema),
  v.metadata({ ref: 'InstanceAssociationStatusAggregatedCount' }),
)

export type InstanceAssociationStatusAggregatedCount = v.InferOutput<
  typeof InstanceAssociationStatusAggregatedCountSchema
>

export const InstanceAggregatedAssociationOverviewSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'InstanceAggregatedAssociationOverview' }),
)

export type InstanceAggregatedAssociationOverview = v.InferOutput<
  typeof InstanceAggregatedAssociationOverviewSchema
>

export const SourceIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9:_-]*$/), v.minCodePoints(0), v.maxCodePoints(128)),
  v.metadata({ ref: 'SourceId' }),
)

export type SourceId = v.InferOutput<typeof SourceIdSchema>

export const SourceTypeSchema = v.pipe(
  v.picklist(['AWS::EC2::Instance', 'AWS::IoT::Thing', 'AWS::SSM::ManagedInstance']),
  v.metadata({ ref: 'SourceType' }),
)

export type SourceType = v.InferOutput<typeof SourceTypeSchema>

export const InstanceInformationSchema = v.pipe(
  v.pipe(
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
            v.description(
              'The name of the operating system platform running on your managed node. ',
            ),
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
  ),
  v.metadata({ ref: 'InstanceInformation' }),
)

export type InstanceInformation = v.InferOutput<typeof InstanceInformationSchema>

export const InstanceInformationListSchema = v.pipe(
  v.array(InstanceInformationSchema),
  v.metadata({ ref: 'InstanceInformationList' }),
)

export type InstanceInformationList = v.InferOutput<typeof InstanceInformationListSchema>

export const DescribeInstanceInformationResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribeInstanceInformationResult' }),
)

export type DescribeInstanceInformationResult = v.InferOutput<
  typeof DescribeInstanceInformationResultSchema
>

export const InstanceInformationFilterKeySchema = v.pipe(
  v.picklist([
    'InstanceIds',
    'AgentVersion',
    'PingStatus',
    'PlatformTypes',
    'ActivationIds',
    'IamRole',
    'ResourceType',
    'AssociationStatus',
  ]),
  v.metadata({ ref: 'InstanceInformationFilterKey' }),
)

export type InstanceInformationFilterKey = v.InferOutput<typeof InstanceInformationFilterKeySchema>

export const InstanceInformationFilterValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1)),
  v.metadata({ ref: 'InstanceInformationFilterValue' }),
)

export type InstanceInformationFilterValue = v.InferOutput<
  typeof InstanceInformationFilterValueSchema
>

export const InstanceInformationFilterValueSetSchema = v.pipe(
  v.pipe(v.array(InstanceInformationFilterValueSchema), v.minLength(1), v.maxLength(100)),
  v.metadata({ ref: 'InstanceInformationFilterValueSet' }),
)

export type InstanceInformationFilterValueSet = v.InferOutput<
  typeof InstanceInformationFilterValueSetSchema
>

export const InstanceInformationFilterSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'InstanceInformationFilter' }),
)

export type InstanceInformationFilter = v.InferOutput<typeof InstanceInformationFilterSchema>

export const InstanceInformationFilterListSchema = v.pipe(
  v.pipe(v.array(InstanceInformationFilterSchema), v.minLength(0)),
  v.metadata({ ref: 'InstanceInformationFilterList' }),
)

export type InstanceInformationFilterList = v.InferOutput<
  typeof InstanceInformationFilterListSchema
>

export const InstanceInformationStringFilterKeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1)),
  v.metadata({ ref: 'InstanceInformationStringFilterKey' }),
)

export type InstanceInformationStringFilterKey = v.InferOutput<
  typeof InstanceInformationStringFilterKeySchema
>

export const InstanceInformationStringFilterSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'InstanceInformationStringFilter' }),
)

export type InstanceInformationStringFilter = v.InferOutput<
  typeof InstanceInformationStringFilterSchema
>

export const InstanceInformationStringFilterListSchema = v.pipe(
  v.pipe(v.array(InstanceInformationStringFilterSchema), v.minLength(0)),
  v.metadata({ ref: 'InstanceInformationStringFilterList' }),
)

export type InstanceInformationStringFilterList = v.InferOutput<
  typeof InstanceInformationStringFilterListSchema
>

export const MaxResultsEC2CompatibleSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(5), v.maxValue(50)),
  v.metadata({ ref: 'MaxResultsEC2Compatible' }),
)

export type MaxResultsEC2Compatible = v.InferOutput<typeof MaxResultsEC2CompatibleSchema>

export const DescribeInstanceInformationRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribeInstanceInformationRequest' }),
)

export type DescribeInstanceInformationRequest = v.InferOutput<
  typeof DescribeInstanceInformationRequestSchema
>

export const InvalidInstanceInformationFilterValueSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidInstanceInformationFilterValue' }),
)

export type InvalidInstanceInformationFilterValue = v.InferOutput<
  typeof InvalidInstanceInformationFilterValueSchema
>

export const SnapshotIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/),
    v.codePoints(36),
  ),
  v.metadata({ ref: 'SnapshotId' }),
)

export type SnapshotId = v.InferOutput<typeof SnapshotIdSchema>

export const InstallOverrideListSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^https:\/\/.+$|^s3:\/\/([^\/]+)\/(.*?([^\/]+))$/),
    v.minCodePoints(1),
    v.maxCodePoints(256),
  ),
  v.metadata({ ref: 'InstallOverrideList' }),
)

export type InstallOverrideList = v.InferOutput<typeof InstallOverrideListSchema>

export const OwnerInformationSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'OwnerInformation' }),
)

export type OwnerInformation = v.InferOutput<typeof OwnerInformationSchema>

export const PatchInstalledCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'PatchInstalledCount' }),
)

export type PatchInstalledCount = v.InferOutput<typeof PatchInstalledCountSchema>

export const PatchInstalledOtherCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'PatchInstalledOtherCount' }),
)

export type PatchInstalledOtherCount = v.InferOutput<typeof PatchInstalledOtherCountSchema>

export const PatchInstalledPendingRebootCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'PatchInstalledPendingRebootCount' }),
)

export type PatchInstalledPendingRebootCount = v.InferOutput<
  typeof PatchInstalledPendingRebootCountSchema
>

export const PatchInstalledRejectedCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'PatchInstalledRejectedCount' }),
)

export type PatchInstalledRejectedCount = v.InferOutput<typeof PatchInstalledRejectedCountSchema>

export const PatchMissingCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'PatchMissingCount' }),
)

export type PatchMissingCount = v.InferOutput<typeof PatchMissingCountSchema>

export const PatchFailedCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'PatchFailedCount' }),
)

export type PatchFailedCount = v.InferOutput<typeof PatchFailedCountSchema>

export const PatchUnreportedNotApplicableCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'PatchUnreportedNotApplicableCount' }),
)

export type PatchUnreportedNotApplicableCount = v.InferOutput<
  typeof PatchUnreportedNotApplicableCountSchema
>

export const PatchNotApplicableCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'PatchNotApplicableCount' }),
)

export type PatchNotApplicableCount = v.InferOutput<typeof PatchNotApplicableCountSchema>

export const PatchOperationTypeSchema = v.pipe(
  v.picklist(['Scan', 'Install']),
  v.metadata({ ref: 'PatchOperationType' }),
)

export type PatchOperationType = v.InferOutput<typeof PatchOperationTypeSchema>

export const RebootOptionSchema = v.pipe(
  v.picklist(['RebootIfNeeded', 'NoReboot']),
  v.metadata({ ref: 'RebootOption' }),
)

export type RebootOption = v.InferOutput<typeof RebootOptionSchema>

export const PatchCriticalNonCompliantCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'PatchCriticalNonCompliantCount' }),
)

export type PatchCriticalNonCompliantCount = v.InferOutput<
  typeof PatchCriticalNonCompliantCountSchema
>

export const PatchSecurityNonCompliantCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'PatchSecurityNonCompliantCount' }),
)

export type PatchSecurityNonCompliantCount = v.InferOutput<
  typeof PatchSecurityNonCompliantCountSchema
>

export const PatchOtherNonCompliantCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'PatchOtherNonCompliantCount' }),
)

export type PatchOtherNonCompliantCount = v.InferOutput<typeof PatchOtherNonCompliantCountSchema>

export const InstancePatchStateSchema = v.pipe(
  v.pipe(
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
          v.description(
            'The time the most recent patching operation completed on the managed node.',
          ),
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
  ),
  v.metadata({ ref: 'InstancePatchState' }),
)

export type InstancePatchState = v.InferOutput<typeof InstancePatchStateSchema>

export const InstancePatchStateListSchema = v.pipe(
  v.array(InstancePatchStateSchema),
  v.metadata({ ref: 'InstancePatchStateList' }),
)

export type InstancePatchStateList = v.InferOutput<typeof InstancePatchStateListSchema>

export const DescribeInstancePatchStatesResultSchema = v.pipe(
  v.partial(
    v.object({
      InstancePatchStates: v.intersect([
        InstancePatchStateListSchema,
        v.pipe(
          v.any(),
          v.description('The high-level patch state for the requested managed nodes.'),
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
  ),
  v.metadata({ ref: 'DescribeInstancePatchStatesResult' }),
)

export type DescribeInstancePatchStatesResult = v.InferOutput<
  typeof DescribeInstancePatchStatesResultSchema
>

export const PatchComplianceMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(10), v.maxValue(100)),
  v.metadata({ ref: 'PatchComplianceMaxResults' }),
)

export type PatchComplianceMaxResults = v.InferOutput<typeof PatchComplianceMaxResultsSchema>

export const DescribeInstancePatchStatesRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DescribeInstancePatchStatesRequest' }),
)

export type DescribeInstancePatchStatesRequest = v.InferOutput<
  typeof DescribeInstancePatchStatesRequestSchema
>

export const InstancePatchStatesListSchema = v.pipe(
  v.pipe(v.array(InstancePatchStateSchema), v.minLength(1), v.maxLength(5)),
  v.metadata({ ref: 'InstancePatchStatesList' }),
)

export type InstancePatchStatesList = v.InferOutput<typeof InstancePatchStatesListSchema>

export const DescribeInstancePatchStatesForPatchGroupResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribeInstancePatchStatesForPatchGroupResult' }),
)

export type DescribeInstancePatchStatesForPatchGroupResult = v.InferOutput<
  typeof DescribeInstancePatchStatesForPatchGroupResultSchema
>

export const InstancePatchStateFilterKeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
  v.metadata({ ref: 'InstancePatchStateFilterKey' }),
)

export type InstancePatchStateFilterKey = v.InferOutput<typeof InstancePatchStateFilterKeySchema>

export const InstancePatchStateFilterValueSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'InstancePatchStateFilterValue' }),
)

export type InstancePatchStateFilterValue = v.InferOutput<
  typeof InstancePatchStateFilterValueSchema
>

export const InstancePatchStateFilterValuesSchema = v.pipe(
  v.pipe(v.array(InstancePatchStateFilterValueSchema), v.length(1)),
  v.metadata({ ref: 'InstancePatchStateFilterValues' }),
)

export type InstancePatchStateFilterValues = v.InferOutput<
  typeof InstancePatchStateFilterValuesSchema
>

export const InstancePatchStateOperatorTypeSchema = v.pipe(
  v.picklist(['Equal', 'NotEqual', 'LessThan', 'GreaterThan']),
  v.metadata({ ref: 'InstancePatchStateOperatorType' }),
)

export type InstancePatchStateOperatorType = v.InferOutput<
  typeof InstancePatchStateOperatorTypeSchema
>

export const InstancePatchStateFilterSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'InstancePatchStateFilter' }),
)

export type InstancePatchStateFilter = v.InferOutput<typeof InstancePatchStateFilterSchema>

export const InstancePatchStateFilterListSchema = v.pipe(
  v.pipe(v.array(InstancePatchStateFilterSchema), v.minLength(0), v.maxLength(4)),
  v.metadata({ ref: 'InstancePatchStateFilterList' }),
)

export type InstancePatchStateFilterList = v.InferOutput<typeof InstancePatchStateFilterListSchema>

export const DescribeInstancePatchStatesForPatchGroupRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DescribeInstancePatchStatesForPatchGroupRequest' }),
)

export type DescribeInstancePatchStatesForPatchGroupRequest = v.InferOutput<
  typeof DescribeInstancePatchStatesForPatchGroupRequestSchema
>

export const PatchComplianceDataStateSchema = v.pipe(
  v.picklist([
    'INSTALLED',
    'INSTALLED_OTHER',
    'INSTALLED_PENDING_REBOOT',
    'INSTALLED_REJECTED',
    'MISSING',
    'NOT_APPLICABLE',
    'FAILED',
  ]),
  v.metadata({ ref: 'PatchComplianceDataState' }),
)

export type PatchComplianceDataState = v.InferOutput<typeof PatchComplianceDataStateSchema>

export const PatchCVEIdsSchema = v.pipe(v.string(), v.metadata({ ref: 'PatchCVEIds' }))

export type PatchCVEIds = v.InferOutput<typeof PatchCVEIdsSchema>

export const PatchComplianceDataSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'PatchComplianceData' }),
)

export type PatchComplianceData = v.InferOutput<typeof PatchComplianceDataSchema>

export const PatchComplianceDataListSchema = v.pipe(
  v.array(PatchComplianceDataSchema),
  v.metadata({ ref: 'PatchComplianceDataList' }),
)

export type PatchComplianceDataList = v.InferOutput<typeof PatchComplianceDataListSchema>

export const DescribeInstancePatchesResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribeInstancePatchesResult' }),
)

export type DescribeInstancePatchesResult = v.InferOutput<
  typeof DescribeInstancePatchesResultSchema
>

export const DescribeInstancePatchesRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DescribeInstancePatchesRequest' }),
)

export type DescribeInstancePatchesRequest = v.InferOutput<
  typeof DescribeInstancePatchesRequestSchema
>

export const InventoryDeletionStartTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'InventoryDeletionStartTime' }),
)

export type InventoryDeletionStartTime = v.InferOutput<typeof InventoryDeletionStartTimeSchema>

export const InventoryDeletionStatusSchema = v.pipe(
  v.picklist(['InProgress', 'Complete']),
  v.metadata({ ref: 'InventoryDeletionStatus' }),
)

export type InventoryDeletionStatus = v.InferOutput<typeof InventoryDeletionStatusSchema>

export const InventoryDeletionLastStatusMessageSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'InventoryDeletionLastStatusMessage' }),
)

export type InventoryDeletionLastStatusMessage = v.InferOutput<
  typeof InventoryDeletionLastStatusMessageSchema
>

export const InventoryDeletionLastStatusUpdateTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'InventoryDeletionLastStatusUpdateTime' }),
)

export type InventoryDeletionLastStatusUpdateTime = v.InferOutput<
  typeof InventoryDeletionLastStatusUpdateTimeSchema
>

export const InventoryDeletionStatusItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DeletionId: v.intersect([
          UUIDSchema,
          v.pipe(
            v.any(),
            v.description(
              'The deletion ID returned by the <code>DeleteInventory</code> operation.',
            ),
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
  ),
  v.metadata({ ref: 'InventoryDeletionStatusItem' }),
)

export type InventoryDeletionStatusItem = v.InferOutput<typeof InventoryDeletionStatusItemSchema>

export const InventoryDeletionsListSchema = v.pipe(
  v.array(InventoryDeletionStatusItemSchema),
  v.metadata({ ref: 'InventoryDeletionsList' }),
)

export type InventoryDeletionsList = v.InferOutput<typeof InventoryDeletionsListSchema>

export const DescribeInventoryDeletionsResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribeInventoryDeletionsResult' }),
)

export type DescribeInventoryDeletionsResult = v.InferOutput<
  typeof DescribeInventoryDeletionsResultSchema
>

export const DescribeInventoryDeletionsRequestSchema = v.pipe(
  v.partial(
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
          v.description(
            'A token to start the list. Use this token to get the next set of results. ',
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
  ),
  v.metadata({ ref: 'DescribeInventoryDeletionsRequest' }),
)

export type DescribeInventoryDeletionsRequest = v.InferOutput<
  typeof DescribeInventoryDeletionsRequestSchema
>

export const InvalidDeletionIdExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidDeletionIdException' }),
)

export type InvalidDeletionIdException = v.InferOutput<typeof InvalidDeletionIdExceptionSchema>

export const MaintenanceWindowExecutionTaskIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[0-9a-fA-F]{8}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{12}$/),
    v.codePoints(36),
  ),
  v.metadata({ ref: 'MaintenanceWindowExecutionTaskId' }),
)

export type MaintenanceWindowExecutionTaskId = v.InferOutput<
  typeof MaintenanceWindowExecutionTaskIdSchema
>

export const MaintenanceWindowExecutionTaskInvocationIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[0-9a-fA-F]{8}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{12}$/),
    v.codePoints(36),
  ),
  v.metadata({ ref: 'MaintenanceWindowExecutionTaskInvocationId' }),
)

export type MaintenanceWindowExecutionTaskInvocationId = v.InferOutput<
  typeof MaintenanceWindowExecutionTaskInvocationIdSchema
>

export const MaintenanceWindowExecutionTaskExecutionIdSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'MaintenanceWindowExecutionTaskExecutionId' }),
)

export type MaintenanceWindowExecutionTaskExecutionId = v.InferOutput<
  typeof MaintenanceWindowExecutionTaskExecutionIdSchema
>

export const MaintenanceWindowTaskTypeSchema = v.pipe(
  v.picklist(['RUN_COMMAND', 'AUTOMATION', 'STEP_FUNCTIONS', 'LAMBDA']),
  v.metadata({ ref: 'MaintenanceWindowTaskType' }),
)

export type MaintenanceWindowTaskType = v.InferOutput<typeof MaintenanceWindowTaskTypeSchema>

export const MaintenanceWindowExecutionTaskInvocationParametersSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'MaintenanceWindowExecutionTaskInvocationParameters' }),
)

export type MaintenanceWindowExecutionTaskInvocationParameters = v.InferOutput<
  typeof MaintenanceWindowExecutionTaskInvocationParametersSchema
>

export const MaintenanceWindowExecutionStatusSchema = v.pipe(
  v.picklist([
    'PENDING',
    'IN_PROGRESS',
    'SUCCESS',
    'FAILED',
    'TIMED_OUT',
    'CANCELLING',
    'CANCELLED',
    'SKIPPED_OVERLAPPING',
  ]),
  v.metadata({ ref: 'MaintenanceWindowExecutionStatus' }),
)

export type MaintenanceWindowExecutionStatus = v.InferOutput<
  typeof MaintenanceWindowExecutionStatusSchema
>

export const MaintenanceWindowExecutionStatusDetailsSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250)),
  v.metadata({ ref: 'MaintenanceWindowExecutionStatusDetails' }),
)

export type MaintenanceWindowExecutionStatusDetails = v.InferOutput<
  typeof MaintenanceWindowExecutionStatusDetailsSchema
>

export const MaintenanceWindowTaskTargetIdSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(36)),
  v.metadata({ ref: 'MaintenanceWindowTaskTargetId' }),
)

export type MaintenanceWindowTaskTargetId = v.InferOutput<
  typeof MaintenanceWindowTaskTargetIdSchema
>

export const MaintenanceWindowExecutionTaskInvocationIdentitySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'MaintenanceWindowExecutionTaskInvocationIdentity' }),
)

export type MaintenanceWindowExecutionTaskInvocationIdentity = v.InferOutput<
  typeof MaintenanceWindowExecutionTaskInvocationIdentitySchema
>

export const MaintenanceWindowExecutionTaskInvocationIdentityListSchema = v.pipe(
  v.array(MaintenanceWindowExecutionTaskInvocationIdentitySchema),
  v.metadata({ ref: 'MaintenanceWindowExecutionTaskInvocationIdentityList' }),
)

export type MaintenanceWindowExecutionTaskInvocationIdentityList = v.InferOutput<
  typeof MaintenanceWindowExecutionTaskInvocationIdentityListSchema
>

export const DescribeMaintenanceWindowExecutionTaskInvocationsResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribeMaintenanceWindowExecutionTaskInvocationsResult' }),
)

export type DescribeMaintenanceWindowExecutionTaskInvocationsResult = v.InferOutput<
  typeof DescribeMaintenanceWindowExecutionTaskInvocationsResultSchema
>

export const MaintenanceWindowFilterKeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'MaintenanceWindowFilterKey' }),
)

export type MaintenanceWindowFilterKey = v.InferOutput<typeof MaintenanceWindowFilterKeySchema>

export const MaintenanceWindowFilterValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'MaintenanceWindowFilterValue' }),
)

export type MaintenanceWindowFilterValue = v.InferOutput<typeof MaintenanceWindowFilterValueSchema>

export const MaintenanceWindowFilterValuesSchema = v.pipe(
  v.array(MaintenanceWindowFilterValueSchema),
  v.metadata({ ref: 'MaintenanceWindowFilterValues' }),
)

export type MaintenanceWindowFilterValues = v.InferOutput<
  typeof MaintenanceWindowFilterValuesSchema
>

export const MaintenanceWindowFilterSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'MaintenanceWindowFilter' }),
)

export type MaintenanceWindowFilter = v.InferOutput<typeof MaintenanceWindowFilterSchema>

export const MaintenanceWindowFilterListSchema = v.pipe(
  v.pipe(v.array(MaintenanceWindowFilterSchema), v.minLength(0), v.maxLength(5)),
  v.metadata({ ref: 'MaintenanceWindowFilterList' }),
)

export type MaintenanceWindowFilterList = v.InferOutput<typeof MaintenanceWindowFilterListSchema>

export const MaintenanceWindowMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(10), v.maxValue(100)),
  v.metadata({ ref: 'MaintenanceWindowMaxResults' }),
)

export type MaintenanceWindowMaxResults = v.InferOutput<typeof MaintenanceWindowMaxResultsSchema>

export const DescribeMaintenanceWindowExecutionTaskInvocationsRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DescribeMaintenanceWindowExecutionTaskInvocationsRequest' }),
)

export type DescribeMaintenanceWindowExecutionTaskInvocationsRequest = v.InferOutput<
  typeof DescribeMaintenanceWindowExecutionTaskInvocationsRequestSchema
>

export const MaintenanceWindowTaskArnSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1600)),
  v.metadata({ ref: 'MaintenanceWindowTaskArn' }),
)

export type MaintenanceWindowTaskArn = v.InferOutput<typeof MaintenanceWindowTaskArnSchema>

export const MaintenanceWindowExecutionTaskIdentitySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'MaintenanceWindowExecutionTaskIdentity' }),
)

export type MaintenanceWindowExecutionTaskIdentity = v.InferOutput<
  typeof MaintenanceWindowExecutionTaskIdentitySchema
>

export const MaintenanceWindowExecutionTaskIdentityListSchema = v.pipe(
  v.array(MaintenanceWindowExecutionTaskIdentitySchema),
  v.metadata({ ref: 'MaintenanceWindowExecutionTaskIdentityList' }),
)

export type MaintenanceWindowExecutionTaskIdentityList = v.InferOutput<
  typeof MaintenanceWindowExecutionTaskIdentityListSchema
>

export const DescribeMaintenanceWindowExecutionTasksResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribeMaintenanceWindowExecutionTasksResult' }),
)

export type DescribeMaintenanceWindowExecutionTasksResult = v.InferOutput<
  typeof DescribeMaintenanceWindowExecutionTasksResultSchema
>

export const DescribeMaintenanceWindowExecutionTasksRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DescribeMaintenanceWindowExecutionTasksRequest' }),
)

export type DescribeMaintenanceWindowExecutionTasksRequest = v.InferOutput<
  typeof DescribeMaintenanceWindowExecutionTasksRequestSchema
>

export const MaintenanceWindowExecutionSchema = v.pipe(
  v.pipe(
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
            v.description(
              'The details explaining the status. Not available for all status values.',
            ),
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
  ),
  v.metadata({ ref: 'MaintenanceWindowExecution' }),
)

export type MaintenanceWindowExecution = v.InferOutput<typeof MaintenanceWindowExecutionSchema>

export const MaintenanceWindowExecutionListSchema = v.pipe(
  v.array(MaintenanceWindowExecutionSchema),
  v.metadata({ ref: 'MaintenanceWindowExecutionList' }),
)

export type MaintenanceWindowExecutionList = v.InferOutput<
  typeof MaintenanceWindowExecutionListSchema
>

export const DescribeMaintenanceWindowExecutionsResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribeMaintenanceWindowExecutionsResult' }),
)

export type DescribeMaintenanceWindowExecutionsResult = v.InferOutput<
  typeof DescribeMaintenanceWindowExecutionsResultSchema
>

export const DescribeMaintenanceWindowExecutionsRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DescribeMaintenanceWindowExecutionsRequest' }),
)

export type DescribeMaintenanceWindowExecutionsRequest = v.InferOutput<
  typeof DescribeMaintenanceWindowExecutionsRequestSchema
>

export const ScheduledWindowExecutionSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ScheduledWindowExecution' }),
)

export type ScheduledWindowExecution = v.InferOutput<typeof ScheduledWindowExecutionSchema>

export const ScheduledWindowExecutionListSchema = v.pipe(
  v.array(ScheduledWindowExecutionSchema),
  v.metadata({ ref: 'ScheduledWindowExecutionList' }),
)

export type ScheduledWindowExecutionList = v.InferOutput<typeof ScheduledWindowExecutionListSchema>

export const DescribeMaintenanceWindowScheduleResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribeMaintenanceWindowScheduleResult' }),
)

export type DescribeMaintenanceWindowScheduleResult = v.InferOutput<
  typeof DescribeMaintenanceWindowScheduleResultSchema
>

export const MaintenanceWindowResourceTypeSchema = v.pipe(
  v.picklist(['INSTANCE', 'RESOURCE_GROUP']),
  v.metadata({ ref: 'MaintenanceWindowResourceType' }),
)

export type MaintenanceWindowResourceType = v.InferOutput<
  typeof MaintenanceWindowResourceTypeSchema
>

export const MaintenanceWindowSearchMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1)),
  v.metadata({ ref: 'MaintenanceWindowSearchMaxResults' }),
)

export type MaintenanceWindowSearchMaxResults = v.InferOutput<
  typeof MaintenanceWindowSearchMaxResultsSchema
>

export const DescribeMaintenanceWindowScheduleRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribeMaintenanceWindowScheduleRequest' }),
)

export type DescribeMaintenanceWindowScheduleRequest = v.InferOutput<
  typeof DescribeMaintenanceWindowScheduleRequestSchema
>

export const MaintenanceWindowTargetSchema = v.pipe(
  v.pipe(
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
            v.description(
              'The type of target that is being registered with the maintenance window.',
            ),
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
  ),
  v.metadata({ ref: 'MaintenanceWindowTarget' }),
)

export type MaintenanceWindowTarget = v.InferOutput<typeof MaintenanceWindowTargetSchema>

export const MaintenanceWindowTargetListSchema = v.pipe(
  v.array(MaintenanceWindowTargetSchema),
  v.metadata({ ref: 'MaintenanceWindowTargetList' }),
)

export type MaintenanceWindowTargetList = v.InferOutput<typeof MaintenanceWindowTargetListSchema>

export const DescribeMaintenanceWindowTargetsResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribeMaintenanceWindowTargetsResult' }),
)

export type DescribeMaintenanceWindowTargetsResult = v.InferOutput<
  typeof DescribeMaintenanceWindowTargetsResultSchema
>

export const DescribeMaintenanceWindowTargetsRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DescribeMaintenanceWindowTargetsRequest' }),
)

export type DescribeMaintenanceWindowTargetsRequest = v.InferOutput<
  typeof DescribeMaintenanceWindowTargetsRequestSchema
>

export const MaintenanceWindowTaskParameterValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'MaintenanceWindowTaskParameterValue' }),
)

export type MaintenanceWindowTaskParameterValue = v.InferOutput<
  typeof MaintenanceWindowTaskParameterValueSchema
>

export const MaintenanceWindowTaskParameterValueListSchema = v.pipe(
  v.array(MaintenanceWindowTaskParameterValueSchema),
  v.metadata({ ref: 'MaintenanceWindowTaskParameterValueList' }),
)

export type MaintenanceWindowTaskParameterValueList = v.InferOutput<
  typeof MaintenanceWindowTaskParameterValueListSchema
>

export const MaintenanceWindowTaskParameterValueExpressionSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'MaintenanceWindowTaskParameterValueExpression' }),
)

export type MaintenanceWindowTaskParameterValueExpression = v.InferOutput<
  typeof MaintenanceWindowTaskParameterValueExpressionSchema
>

export const MaintenanceWindowTaskParametersSchema = v.pipe(
  v.record(v.string(), MaintenanceWindowTaskParameterValueExpressionSchema),
  v.metadata({ ref: 'MaintenanceWindowTaskParameters' }),
)

export type MaintenanceWindowTaskParameters = v.InferOutput<
  typeof MaintenanceWindowTaskParametersSchema
>

export const MaintenanceWindowTaskPrioritySchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'MaintenanceWindowTaskPriority' }),
)

export type MaintenanceWindowTaskPriority = v.InferOutput<
  typeof MaintenanceWindowTaskPrioritySchema
>

export const LoggingInfoSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'LoggingInfo' }),
)

export type LoggingInfo = v.InferOutput<typeof LoggingInfoSchema>

export const ServiceRoleSchema = v.pipe(v.string(), v.metadata({ ref: 'ServiceRole' }))

export type ServiceRole = v.InferOutput<typeof ServiceRoleSchema>

export const MaintenanceWindowTaskCutoffBehaviorSchema = v.pipe(
  v.picklist(['CONTINUE_TASK', 'CANCEL_TASK']),
  v.metadata({ ref: 'MaintenanceWindowTaskCutoffBehavior' }),
)

export type MaintenanceWindowTaskCutoffBehavior = v.InferOutput<
  typeof MaintenanceWindowTaskCutoffBehaviorSchema
>

export const MaintenanceWindowTaskSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'MaintenanceWindowTask' }),
)

export type MaintenanceWindowTask = v.InferOutput<typeof MaintenanceWindowTaskSchema>

export const MaintenanceWindowTaskListSchema = v.pipe(
  v.array(MaintenanceWindowTaskSchema),
  v.metadata({ ref: 'MaintenanceWindowTaskList' }),
)

export type MaintenanceWindowTaskList = v.InferOutput<typeof MaintenanceWindowTaskListSchema>

export const DescribeMaintenanceWindowTasksResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribeMaintenanceWindowTasksResult' }),
)

export type DescribeMaintenanceWindowTasksResult = v.InferOutput<
  typeof DescribeMaintenanceWindowTasksResultSchema
>

export const DescribeMaintenanceWindowTasksRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DescribeMaintenanceWindowTasksRequest' }),
)

export type DescribeMaintenanceWindowTasksRequest = v.InferOutput<
  typeof DescribeMaintenanceWindowTasksRequestSchema
>

export const MaintenanceWindowEnabledSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'MaintenanceWindowEnabled' }),
)

export type MaintenanceWindowEnabled = v.InferOutput<typeof MaintenanceWindowEnabledSchema>

export const MaintenanceWindowIdentitySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'MaintenanceWindowIdentity' }),
)

export type MaintenanceWindowIdentity = v.InferOutput<typeof MaintenanceWindowIdentitySchema>

export const MaintenanceWindowIdentityListSchema = v.pipe(
  v.array(MaintenanceWindowIdentitySchema),
  v.metadata({ ref: 'MaintenanceWindowIdentityList' }),
)

export type MaintenanceWindowIdentityList = v.InferOutput<
  typeof MaintenanceWindowIdentityListSchema
>

export const DescribeMaintenanceWindowsResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribeMaintenanceWindowsResult' }),
)

export type DescribeMaintenanceWindowsResult = v.InferOutput<
  typeof DescribeMaintenanceWindowsResultSchema
>

export const DescribeMaintenanceWindowsRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribeMaintenanceWindowsRequest' }),
)

export type DescribeMaintenanceWindowsRequest = v.InferOutput<
  typeof DescribeMaintenanceWindowsRequestSchema
>

export const MaintenanceWindowIdentityForTargetSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'MaintenanceWindowIdentityForTarget' }),
)

export type MaintenanceWindowIdentityForTarget = v.InferOutput<
  typeof MaintenanceWindowIdentityForTargetSchema
>

export const MaintenanceWindowsForTargetListSchema = v.pipe(
  v.array(MaintenanceWindowIdentityForTargetSchema),
  v.metadata({ ref: 'MaintenanceWindowsForTargetList' }),
)

export type MaintenanceWindowsForTargetList = v.InferOutput<
  typeof MaintenanceWindowsForTargetListSchema
>

export const DescribeMaintenanceWindowsForTargetResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribeMaintenanceWindowsForTargetResult' }),
)

export type DescribeMaintenanceWindowsForTargetResult = v.InferOutput<
  typeof DescribeMaintenanceWindowsForTargetResultSchema
>

export const DescribeMaintenanceWindowsForTargetRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DescribeMaintenanceWindowsForTargetRequest' }),
)

export type DescribeMaintenanceWindowsForTargetRequest = v.InferOutput<
  typeof DescribeMaintenanceWindowsForTargetRequestSchema
>

export const OpsItemStatusSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'OpsItemStatus' }),
)

export type OpsItemStatus = v.InferOutput<typeof OpsItemStatusSchema>

export const OpsItemSummarySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'OpsItemSummary' }),
)

export type OpsItemSummary = v.InferOutput<typeof OpsItemSummarySchema>

export const OpsItemSummariesSchema = v.pipe(
  v.array(OpsItemSummarySchema),
  v.metadata({ ref: 'OpsItemSummaries' }),
)

export type OpsItemSummaries = v.InferOutput<typeof OpsItemSummariesSchema>

export const DescribeOpsItemsResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribeOpsItemsResponse' }),
)

export type DescribeOpsItemsResponse = v.InferOutput<typeof DescribeOpsItemsResponseSchema>

export const OpsItemFilterKeySchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'OpsItemFilterKey' }),
)

export type OpsItemFilterKey = v.InferOutput<typeof OpsItemFilterKeySchema>

export const OpsItemFilterValueSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'OpsItemFilterValue' }),
)

export type OpsItemFilterValue = v.InferOutput<typeof OpsItemFilterValueSchema>

export const OpsItemFilterValuesSchema = v.pipe(
  v.array(OpsItemFilterValueSchema),
  v.metadata({ ref: 'OpsItemFilterValues' }),
)

export type OpsItemFilterValues = v.InferOutput<typeof OpsItemFilterValuesSchema>

export const OpsItemFilterOperatorSchema = v.pipe(
  v.picklist(['Equal', 'Contains', 'GreaterThan', 'LessThan']),
  v.metadata({ ref: 'OpsItemFilterOperator' }),
)

export type OpsItemFilterOperator = v.InferOutput<typeof OpsItemFilterOperatorSchema>

export const OpsItemFilterSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'OpsItemFilter' }),
)

export type OpsItemFilter = v.InferOutput<typeof OpsItemFilterSchema>

export const OpsItemFiltersSchema = v.pipe(
  v.array(OpsItemFilterSchema),
  v.metadata({ ref: 'OpsItemFilters' }),
)

export type OpsItemFilters = v.InferOutput<typeof OpsItemFiltersSchema>

export const OpsItemMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
  v.metadata({ ref: 'OpsItemMaxResults' }),
)

export type OpsItemMaxResults = v.InferOutput<typeof OpsItemMaxResultsSchema>

export const DescribeOpsItemsRequestSchema = v.pipe(
  v.partial(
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
          v.description(
            'A token to start the list. Use this token to get the next set of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeOpsItemsRequest' }),
)

export type DescribeOpsItemsRequest = v.InferOutput<typeof DescribeOpsItemsRequestSchema>

export const ParameterTypeSchema = v.pipe(
  v.picklist(['String', 'StringList', 'SecureString']),
  v.metadata({ ref: 'ParameterType' }),
)

export type ParameterType = v.InferOutput<typeof ParameterTypeSchema>

export const ParameterKeyIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^([a-zA-Z0-9:\/_-]+)$/), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'ParameterKeyId' }),
)

export type ParameterKeyId = v.InferOutput<typeof ParameterKeyIdSchema>

export const ParameterDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024)),
  v.metadata({ ref: 'ParameterDescription' }),
)

export type ParameterDescription = v.InferOutput<typeof ParameterDescriptionSchema>

export const AllowedPatternSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024)),
  v.metadata({ ref: 'AllowedPattern' }),
)

export type AllowedPattern = v.InferOutput<typeof AllowedPatternSchema>

export const PSParameterVersionSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'PSParameterVersion' }),
)

export type PSParameterVersion = v.InferOutput<typeof PSParameterVersionSchema>

export const ParameterTierSchema = v.pipe(
  v.picklist(['Standard', 'Advanced', 'Intelligent-Tiering']),
  v.metadata({ ref: 'ParameterTier' }),
)

export type ParameterTier = v.InferOutput<typeof ParameterTierSchema>

export const ParameterInlinePolicySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ParameterInlinePolicy' }),
)

export type ParameterInlinePolicy = v.InferOutput<typeof ParameterInlinePolicySchema>

export const ParameterPolicyListSchema = v.pipe(
  v.array(ParameterInlinePolicySchema),
  v.metadata({ ref: 'ParameterPolicyList' }),
)

export type ParameterPolicyList = v.InferOutput<typeof ParameterPolicyListSchema>

export const ParameterDataTypeSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128)),
  v.metadata({ ref: 'ParameterDataType' }),
)

export type ParameterDataType = v.InferOutput<typeof ParameterDataTypeSchema>

export const ParameterMetadataSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ParameterMetadata' }),
)

export type ParameterMetadata = v.InferOutput<typeof ParameterMetadataSchema>

export const ParameterMetadataListSchema = v.pipe(
  v.array(ParameterMetadataSchema),
  v.metadata({ ref: 'ParameterMetadataList' }),
)

export type ParameterMetadataList = v.InferOutput<typeof ParameterMetadataListSchema>

export const DescribeParametersResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribeParametersResult' }),
)

export type DescribeParametersResult = v.InferOutput<typeof DescribeParametersResultSchema>

export const ParametersFilterKeySchema = v.pipe(
  v.picklist(['Name', 'Type', 'KeyId']),
  v.metadata({ ref: 'ParametersFilterKey' }),
)

export type ParametersFilterKey = v.InferOutput<typeof ParametersFilterKeySchema>

export const ParametersFilterValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'ParametersFilterValue' }),
)

export type ParametersFilterValue = v.InferOutput<typeof ParametersFilterValueSchema>

export const ParametersFilterValueListSchema = v.pipe(
  v.pipe(v.array(ParametersFilterValueSchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'ParametersFilterValueList' }),
)

export type ParametersFilterValueList = v.InferOutput<typeof ParametersFilterValueListSchema>

export const ParametersFilterSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ParametersFilter' }),
)

export type ParametersFilter = v.InferOutput<typeof ParametersFilterSchema>

export const ParametersFilterListSchema = v.pipe(
  v.array(ParametersFilterSchema),
  v.metadata({ ref: 'ParametersFilterList' }),
)

export type ParametersFilterList = v.InferOutput<typeof ParametersFilterListSchema>

export const ParameterStringFilterKeySchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/tag:.+|Name|Type|KeyId|Path|Label|Tier|DataType/),
    v.minCodePoints(1),
    v.maxCodePoints(132),
  ),
  v.metadata({ ref: 'ParameterStringFilterKey' }),
)

export type ParameterStringFilterKey = v.InferOutput<typeof ParameterStringFilterKeySchema>

export const ParameterStringQueryOptionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10)),
  v.metadata({ ref: 'ParameterStringQueryOption' }),
)

export type ParameterStringQueryOption = v.InferOutput<typeof ParameterStringQueryOptionSchema>

export const ParameterStringFilterValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'ParameterStringFilterValue' }),
)

export type ParameterStringFilterValue = v.InferOutput<typeof ParameterStringFilterValueSchema>

export const ParameterStringFilterValueListSchema = v.pipe(
  v.pipe(v.array(ParameterStringFilterValueSchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'ParameterStringFilterValueList' }),
)

export type ParameterStringFilterValueList = v.InferOutput<
  typeof ParameterStringFilterValueListSchema
>

export const ParameterStringFilterSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ParameterStringFilter' }),
)

export type ParameterStringFilter = v.InferOutput<typeof ParameterStringFilterSchema>

export const ParameterStringFilterListSchema = v.pipe(
  v.array(ParameterStringFilterSchema),
  v.metadata({ ref: 'ParameterStringFilterList' }),
)

export type ParameterStringFilterList = v.InferOutput<typeof ParameterStringFilterListSchema>

export const DescribeParametersRequestSchema = v.pipe(
  v.partial(
    v.object({
      Filters: v.intersect([
        ParametersFilterListSchema,
        v.pipe(
          v.any(),
          v.description(
            'This data type is deprecated. Instead, use <code>ParameterFilters</code>.',
          ),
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
  ),
  v.metadata({ ref: 'DescribeParametersRequest' }),
)

export type DescribeParametersRequest = v.InferOutput<typeof DescribeParametersRequestSchema>

export const InvalidFilterOptionSchema = v.pipe(v.any(), v.metadata({ ref: 'InvalidFilterOption' }))

export type InvalidFilterOption = v.InferOutput<typeof InvalidFilterOptionSchema>

export const DefaultBaselineSchema = v.pipe(v.boolean(), v.metadata({ ref: 'DefaultBaseline' }))

export type DefaultBaseline = v.InferOutput<typeof DefaultBaselineSchema>

export const PatchBaselineIdentitySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'PatchBaselineIdentity' }),
)

export type PatchBaselineIdentity = v.InferOutput<typeof PatchBaselineIdentitySchema>

export const PatchBaselineIdentityListSchema = v.pipe(
  v.array(PatchBaselineIdentitySchema),
  v.metadata({ ref: 'PatchBaselineIdentityList' }),
)

export type PatchBaselineIdentityList = v.InferOutput<typeof PatchBaselineIdentityListSchema>

export const DescribePatchBaselinesResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribePatchBaselinesResult' }),
)

export type DescribePatchBaselinesResult = v.InferOutput<typeof DescribePatchBaselinesResultSchema>

export const DescribePatchBaselinesRequestSchema = v.pipe(
  v.partial(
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
        v.pipe(
          v.any(),
          v.description('The maximum number of patch baselines to return (per page).'),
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
  ),
  v.metadata({ ref: 'DescribePatchBaselinesRequest' }),
)

export type DescribePatchBaselinesRequest = v.InferOutput<
  typeof DescribePatchBaselinesRequestSchema
>

export const InstancesCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'InstancesCount' }),
)

export type InstancesCount = v.InferOutput<typeof InstancesCountSchema>

export const DescribePatchGroupStateResultSchema = v.pipe(
  v.partial(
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
          v.description(
            'The number of managed nodes with missing patches from the patch baseline.',
          ),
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
  ),
  v.metadata({ ref: 'DescribePatchGroupStateResult' }),
)

export type DescribePatchGroupStateResult = v.InferOutput<
  typeof DescribePatchGroupStateResultSchema
>

export const DescribePatchGroupStateRequestSchema = v.pipe(
  v.object({
    PatchGroup: v.intersect([
      PatchGroupSchema,
      v.pipe(
        v.any(),
        v.description('The name of the patch group whose patch snapshot should be retrieved.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribePatchGroupStateRequest' }),
)

export type DescribePatchGroupStateRequest = v.InferOutput<
  typeof DescribePatchGroupStateRequestSchema
>

export const PatchGroupPatchBaselineMappingSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'PatchGroupPatchBaselineMapping' }),
)

export type PatchGroupPatchBaselineMapping = v.InferOutput<
  typeof PatchGroupPatchBaselineMappingSchema
>

export const PatchGroupPatchBaselineMappingListSchema = v.pipe(
  v.array(PatchGroupPatchBaselineMappingSchema),
  v.metadata({ ref: 'PatchGroupPatchBaselineMappingList' }),
)

export type PatchGroupPatchBaselineMappingList = v.InferOutput<
  typeof PatchGroupPatchBaselineMappingListSchema
>

export const DescribePatchGroupsResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribePatchGroupsResult' }),
)

export type DescribePatchGroupsResult = v.InferOutput<typeof DescribePatchGroupsResultSchema>

export const DescribePatchGroupsRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribePatchGroupsRequest' }),
)

export type DescribePatchGroupsRequest = v.InferOutput<typeof DescribePatchGroupsRequestSchema>

export const AttributeValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(4096)),
  v.metadata({ ref: 'AttributeValue' }),
)

export type AttributeValue = v.InferOutput<typeof AttributeValueSchema>

export const PatchPropertyEntrySchema = v.pipe(
  v.record(v.string(), AttributeValueSchema),
  v.metadata({ ref: 'PatchPropertyEntry' }),
)

export type PatchPropertyEntry = v.InferOutput<typeof PatchPropertyEntrySchema>

export const PatchPropertiesListSchema = v.pipe(
  v.array(PatchPropertyEntrySchema),
  v.metadata({ ref: 'PatchPropertiesList' }),
)

export type PatchPropertiesList = v.InferOutput<typeof PatchPropertiesListSchema>

export const DescribePatchPropertiesResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribePatchPropertiesResult' }),
)

export type DescribePatchPropertiesResult = v.InferOutput<
  typeof DescribePatchPropertiesResultSchema
>

export const PatchPropertySchema = v.pipe(
  v.picklist([
    'PRODUCT',
    'PRODUCT_FAMILY',
    'CLASSIFICATION',
    'MSRC_SEVERITY',
    'PRIORITY',
    'SEVERITY',
  ]),
  v.metadata({ ref: 'PatchProperty' }),
)

export type PatchProperty = v.InferOutput<typeof PatchPropertySchema>

export const PatchSetSchema = v.pipe(
  v.picklist(['OS', 'APPLICATION']),
  v.metadata({ ref: 'PatchSet' }),
)

export type PatchSet = v.InferOutput<typeof PatchSetSchema>

export const DescribePatchPropertiesRequestSchema = v.pipe(
  v.object({
    OperatingSystem: v.intersect([
      OperatingSystemSchema,
      v.pipe(v.any(), v.description('The operating system type for which to list patches.')),
    ]),
    Property: v.intersect([
      PatchPropertySchema,
      v.pipe(
        v.any(),
        v.description('The patch property for which you want to view patch details. '),
      ),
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
  }),
  v.metadata({ ref: 'DescribePatchPropertiesRequest' }),
)

export type DescribePatchPropertiesRequest = v.InferOutput<
  typeof DescribePatchPropertiesRequestSchema
>

export const SessionIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(96)),
  v.metadata({ ref: 'SessionId' }),
)

export type SessionId = v.InferOutput<typeof SessionIdSchema>

export const SessionTargetSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(400)),
  v.metadata({ ref: 'SessionTarget' }),
)

export type SessionTarget = v.InferOutput<typeof SessionTargetSchema>

export const SessionStatusSchema = v.pipe(
  v.picklist(['Connected', 'Connecting', 'Disconnected', 'Terminated', 'Terminating', 'Failed']),
  v.metadata({ ref: 'SessionStatus' }),
)

export type SessionStatus = v.InferOutput<typeof SessionStatusSchema>

export const SessionOwnerSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'SessionOwner' }),
)

export type SessionOwner = v.InferOutput<typeof SessionOwnerSchema>

export const SessionReasonSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^.{1,256}$/), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'SessionReason' }),
)

export type SessionReason = v.InferOutput<typeof SessionReasonSchema>

export const SessionDetailsSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'SessionDetails' }),
)

export type SessionDetails = v.InferOutput<typeof SessionDetailsSchema>

export const SessionManagerS3OutputUrlSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2083)),
  v.metadata({ ref: 'SessionManagerS3OutputUrl' }),
)

export type SessionManagerS3OutputUrl = v.InferOutput<typeof SessionManagerS3OutputUrlSchema>

export const SessionManagerCloudWatchOutputUrlSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2083)),
  v.metadata({ ref: 'SessionManagerCloudWatchOutputUrl' }),
)

export type SessionManagerCloudWatchOutputUrl = v.InferOutput<
  typeof SessionManagerCloudWatchOutputUrlSchema
>

export const SessionManagerOutputUrlSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SessionManagerOutputUrl' }),
)

export type SessionManagerOutputUrl = v.InferOutput<typeof SessionManagerOutputUrlSchema>

export const MaxSessionDurationSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([1-9]|[1-9][0-9]|[1-9][0-9][0-9]|1[0-4][0-3][0-9]|1440)$/),
    v.minCodePoints(1),
    v.maxCodePoints(4),
  ),
  v.metadata({ ref: 'MaxSessionDuration' }),
)

export type MaxSessionDuration = v.InferOutput<typeof MaxSessionDurationSchema>

export const SessionSchema = v.pipe(
  v.pipe(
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
            v.description(
              'The date and time, in ISO-8601 Extended format, when the session began.',
            ),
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
  ),
  v.metadata({ ref: 'Session' }),
)

export type Session = v.InferOutput<typeof SessionSchema>

export const SessionListSchema = v.pipe(v.array(SessionSchema), v.metadata({ ref: 'SessionList' }))

export type SessionList = v.InferOutput<typeof SessionListSchema>

export const DescribeSessionsResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribeSessionsResponse' }),
)

export type DescribeSessionsResponse = v.InferOutput<typeof DescribeSessionsResponseSchema>

export const SessionStateSchema = v.pipe(
  v.picklist(['Active', 'History']),
  v.metadata({ ref: 'SessionState' }),
)

export type SessionState = v.InferOutput<typeof SessionStateSchema>

export const SessionMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)),
  v.metadata({ ref: 'SessionMaxResults' }),
)

export type SessionMaxResults = v.InferOutput<typeof SessionMaxResultsSchema>

export const SessionFilterKeySchema = v.pipe(
  v.picklist(['InvokedAfter', 'InvokedBefore', 'Target', 'Owner', 'Status', 'SessionId']),
  v.metadata({ ref: 'SessionFilterKey' }),
)

export type SessionFilterKey = v.InferOutput<typeof SessionFilterKeySchema>

export const SessionFilterValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(400)),
  v.metadata({ ref: 'SessionFilterValue' }),
)

export type SessionFilterValue = v.InferOutput<typeof SessionFilterValueSchema>

export const SessionFilterSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SessionFilter' }),
)

export type SessionFilter = v.InferOutput<typeof SessionFilterSchema>

export const SessionFilterListSchema = v.pipe(
  v.pipe(v.array(SessionFilterSchema), v.minLength(1), v.maxLength(6)),
  v.metadata({ ref: 'SessionFilterList' }),
)

export type SessionFilterList = v.InferOutput<typeof SessionFilterListSchema>

export const DescribeSessionsRequestSchema = v.pipe(
  v.object({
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
          v.description(
            'One or more filters to limit the type of sessions returned by the request.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DescribeSessionsRequest' }),
)

export type DescribeSessionsRequest = v.InferOutput<typeof DescribeSessionsRequestSchema>

export const DisassociateOpsItemRelatedItemResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateOpsItemRelatedItemResponse' }),
)

export type DisassociateOpsItemRelatedItemResponse = v.InferOutput<
  typeof DisassociateOpsItemRelatedItemResponseSchema
>

export const DisassociateOpsItemRelatedItemRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DisassociateOpsItemRelatedItemRequest' }),
)

export type DisassociateOpsItemRelatedItemRequest = v.InferOutput<
  typeof DisassociateOpsItemRelatedItemRequestSchema
>

export const OpsItemRelatedItemAssociationNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'OpsItemRelatedItemAssociationNotFoundException' }),
)

export type OpsItemRelatedItemAssociationNotFoundException = v.InferOutput<
  typeof OpsItemRelatedItemAssociationNotFoundExceptionSchema
>

export const ProgressCountersSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ProgressCounters' }),
)

export type ProgressCounters = v.InferOutput<typeof ProgressCountersSchema>

export const AutomationExecutionSchema = v.pipe(
  v.pipe(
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
          v.pipe(
            v.any(),
            v.description('A list of resolved targets in the rate control execution.'),
          ),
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
          v.pipe(
            v.any(),
            v.description('The CloudWatch alarm that was invoked by the automation.'),
          ),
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
            v.description(
              'The ID of a State Manager association used in the Automation operation.',
            ),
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
  ),
  v.metadata({ ref: 'AutomationExecution' }),
)

export type AutomationExecution = v.InferOutput<typeof AutomationExecutionSchema>

export const GetAutomationExecutionResultSchema = v.pipe(
  v.partial(
    v.object({
      AutomationExecution: v.intersect([
        AutomationExecutionSchema,
        v.pipe(
          v.any(),
          v.description('Detailed information about the current state of an automation execution.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetAutomationExecutionResult' }),
)

export type GetAutomationExecutionResult = v.InferOutput<typeof GetAutomationExecutionResultSchema>

export const GetAutomationExecutionRequestSchema = v.pipe(
  v.object({
    AutomationExecutionId: v.intersect([
      AutomationExecutionIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier for an existing automation execution to examine. The execution ID is returned by StartAutomationExecution when the execution of an Automation runbook is initiated.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetAutomationExecutionRequest' }),
)

export type GetAutomationExecutionRequest = v.InferOutput<
  typeof GetAutomationExecutionRequestSchema
>

export const CalendarStateSchema = v.pipe(
  v.picklist(['OPEN', 'CLOSED']),
  v.metadata({ ref: 'CalendarState' }),
)

export type CalendarState = v.InferOutput<typeof CalendarStateSchema>

export const ISO8601StringSchema = v.pipe(v.string(), v.metadata({ ref: 'ISO8601String' }))

export type ISO8601String = v.InferOutput<typeof ISO8601StringSchema>

export const GetCalendarStateResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'GetCalendarStateResponse' }),
)

export type GetCalendarStateResponse = v.InferOutput<typeof GetCalendarStateResponseSchema>

export const GetCalendarStateRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'GetCalendarStateRequest' }),
)

export type GetCalendarStateRequest = v.InferOutput<typeof GetCalendarStateRequestSchema>

export const InvalidDocumentTypeSchema = v.pipe(v.any(), v.metadata({ ref: 'InvalidDocumentType' }))

export type InvalidDocumentType = v.InferOutput<typeof InvalidDocumentTypeSchema>

export const UnsupportedCalendarExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UnsupportedCalendarException' }),
)

export type UnsupportedCalendarException = v.InferOutput<typeof UnsupportedCalendarExceptionSchema>

export const CommentSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(100)),
  v.metadata({ ref: 'Comment' }),
)

export type Comment = v.InferOutput<typeof CommentSchema>

export const CommandPluginNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(4)),
  v.metadata({ ref: 'CommandPluginName' }),
)

export type CommandPluginName = v.InferOutput<typeof CommandPluginNameSchema>

export const ResponseCodeSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'ResponseCode' }),
)

export type ResponseCode = v.InferOutput<typeof ResponseCodeSchema>

export const StringDateTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([\-]?\d{4}(?!\d{2}\b))((-?)((0[1-9]|1[0-2])(\3([12]\d|0[1-9]|3[01]))?|W([0-4]\d|5[0-2])(-?[1-7])?|(00[1-9]|0[1-9]\d|[12]\d{2}|3([0-5]\d|6[1-6])))([T\s]((([01]\d|2[0-3])((:?)[0-5]\d)?|24\:?00)([\.,]\d(?!:))?)?(\17[0-5]\d([\.,]\d)?)?([zZ]|([\-])([01]\d|2[0-3]):?([0-5]\d)?)?)?)?$/,
    ),
  ),
  v.metadata({ ref: 'StringDateTime' }),
)

export type StringDateTime = v.InferOutput<typeof StringDateTimeSchema>

export const CommandInvocationStatusSchema = v.pipe(
  v.picklist([
    'Pending',
    'InProgress',
    'Delayed',
    'Success',
    'Cancelled',
    'TimedOut',
    'Failed',
    'Cancelling',
  ]),
  v.metadata({ ref: 'CommandInvocationStatus' }),
)

export type CommandInvocationStatus = v.InferOutput<typeof CommandInvocationStatusSchema>

export const StatusDetailsSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100)),
  v.metadata({ ref: 'StatusDetails' }),
)

export type StatusDetails = v.InferOutput<typeof StatusDetailsSchema>

export const StandardOutputContentSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(24000)),
  v.metadata({ ref: 'StandardOutputContent' }),
)

export type StandardOutputContent = v.InferOutput<typeof StandardOutputContentSchema>

export const StandardErrorContentSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(8000)),
  v.metadata({ ref: 'StandardErrorContent' }),
)

export type StandardErrorContent = v.InferOutput<typeof StandardErrorContentSchema>

export const CloudWatchLogGroupNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
  v.metadata({ ref: 'CloudWatchLogGroupName' }),
)

export type CloudWatchLogGroupName = v.InferOutput<typeof CloudWatchLogGroupNameSchema>

export const CloudWatchOutputEnabledSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'CloudWatchOutputEnabled' }),
)

export type CloudWatchOutputEnabled = v.InferOutput<typeof CloudWatchOutputEnabledSchema>

export const CloudWatchOutputConfigSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'CloudWatchOutputConfig' }),
)

export type CloudWatchOutputConfig = v.InferOutput<typeof CloudWatchOutputConfigSchema>

export const GetCommandInvocationResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'GetCommandInvocationResult' }),
)

export type GetCommandInvocationResult = v.InferOutput<typeof GetCommandInvocationResultSchema>

export const GetCommandInvocationRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'GetCommandInvocationRequest' }),
)

export type GetCommandInvocationRequest = v.InferOutput<typeof GetCommandInvocationRequestSchema>

export const InvalidPluginNameSchema = v.pipe(v.any(), v.metadata({ ref: 'InvalidPluginName' }))

export type InvalidPluginName = v.InferOutput<typeof InvalidPluginNameSchema>

export const InvocationDoesNotExistSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvocationDoesNotExist' }),
)

export type InvocationDoesNotExist = v.InferOutput<typeof InvocationDoesNotExistSchema>

export const ConnectionStatusSchema = v.pipe(
  v.picklist(['Connected', 'NotConnected']),
  v.metadata({ ref: 'ConnectionStatus' }),
)

export type ConnectionStatus = v.InferOutput<typeof ConnectionStatusSchema>

export const GetConnectionStatusResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'GetConnectionStatusResponse' }),
)

export type GetConnectionStatusResponse = v.InferOutput<typeof GetConnectionStatusResponseSchema>

export const GetConnectionStatusRequestSchema = v.pipe(
  v.object({
    Target: v.intersect([
      SessionTargetSchema,
      v.pipe(v.any(), v.description('The managed node ID.')),
    ]),
  }),
  v.metadata({ ref: 'GetConnectionStatusRequest' }),
)

export type GetConnectionStatusRequest = v.InferOutput<typeof GetConnectionStatusRequestSchema>

export const GetDefaultPatchBaselineResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'GetDefaultPatchBaselineResult' }),
)

export type GetDefaultPatchBaselineResult = v.InferOutput<
  typeof GetDefaultPatchBaselineResultSchema
>

export const GetDefaultPatchBaselineRequestSchema = v.pipe(
  v.partial(
    v.object({
      OperatingSystem: v.intersect([
        OperatingSystemSchema,
        v.pipe(
          v.any(),
          v.description('Returns the default patch baseline for the specified operating system.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetDefaultPatchBaselineRequest' }),
)

export type GetDefaultPatchBaselineRequest = v.InferOutput<
  typeof GetDefaultPatchBaselineRequestSchema
>

export const SnapshotDownloadUrlSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'SnapshotDownloadUrl' }),
)

export type SnapshotDownloadUrl = v.InferOutput<typeof SnapshotDownloadUrlSchema>

export const ProductSchema = v.pipe(v.string(), v.metadata({ ref: 'Product' }))

export type Product = v.InferOutput<typeof ProductSchema>

export const GetDeployablePatchSnapshotForInstanceResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'GetDeployablePatchSnapshotForInstanceResult' }),
)

export type GetDeployablePatchSnapshotForInstanceResult = v.InferOutput<
  typeof GetDeployablePatchSnapshotForInstanceResultSchema
>

export const BaselineOverrideSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'BaselineOverride' }),
)

export type BaselineOverride = v.InferOutput<typeof BaselineOverrideSchema>

export const GetDeployablePatchSnapshotForInstanceRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'GetDeployablePatchSnapshotForInstanceRequest' }),
)

export type GetDeployablePatchSnapshotForInstanceRequest = v.InferOutput<
  typeof GetDeployablePatchSnapshotForInstanceRequestSchema
>

export const UnsupportedFeatureRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UnsupportedFeatureRequiredException' }),
)

export type UnsupportedFeatureRequiredException = v.InferOutput<
  typeof UnsupportedFeatureRequiredExceptionSchema
>

export const ContentLengthSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'ContentLength' }),
)

export type ContentLength = v.InferOutput<typeof ContentLengthSchema>

export const AttachmentHashSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'AttachmentHash' }),
)

export type AttachmentHash = v.InferOutput<typeof AttachmentHashSchema>

export const AttachmentHashTypeSchema = v.pipe(
  v.literal('Sha256'),
  v.metadata({ ref: 'AttachmentHashType' }),
)

export type AttachmentHashType = v.InferOutput<typeof AttachmentHashTypeSchema>

export const AttachmentUrlSchema = v.pipe(v.string(), v.metadata({ ref: 'AttachmentUrl' }))

export type AttachmentUrl = v.InferOutput<typeof AttachmentUrlSchema>

export const AttachmentContentSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AttachmentContent' }),
)

export type AttachmentContent = v.InferOutput<typeof AttachmentContentSchema>

export const AttachmentContentListSchema = v.pipe(
  v.array(AttachmentContentSchema),
  v.metadata({ ref: 'AttachmentContentList' }),
)

export type AttachmentContentList = v.InferOutput<typeof AttachmentContentListSchema>

export const GetDocumentResultSchema = v.pipe(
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
  ),
  v.metadata({ ref: 'GetDocumentResult' }),
)

export type GetDocumentResult = v.InferOutput<typeof GetDocumentResultSchema>

export const GetDocumentRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'GetDocumentRequest' }),
)

export type GetDocumentRequest = v.InferOutput<typeof GetDocumentRequestSchema>

export const InventoryResultEntityIdSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'InventoryResultEntityId' }),
)

export type InventoryResultEntityId = v.InferOutput<typeof InventoryResultEntityIdSchema>

export const InventoryItemCaptureTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(20)[0-9][0-9]-(0[1-9]|1[012])-([12][0-9]|3[01]|0[1-9])(T)(2[0-3]|[0-1][0-9])(:[0-5][0-9])(:[0-5][0-9])(Z)$/,
    ),
  ),
  v.metadata({ ref: 'InventoryItemCaptureTime' }),
)

export type InventoryItemCaptureTime = v.InferOutput<typeof InventoryItemCaptureTimeSchema>

export const InventoryItemContentHashSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'InventoryItemContentHash' }),
)

export type InventoryItemContentHash = v.InferOutput<typeof InventoryItemContentHashSchema>

export const InventoryItemEntrySchema = v.pipe(
  v.record(v.string(), AttributeValueSchema),
  v.metadata({ ref: 'InventoryItemEntry' }),
)

export type InventoryItemEntry = v.InferOutput<typeof InventoryItemEntrySchema>

export const InventoryItemEntryListSchema = v.pipe(
  v.pipe(v.array(InventoryItemEntrySchema), v.minLength(0), v.maxLength(10000)),
  v.metadata({ ref: 'InventoryItemEntryList' }),
)

export type InventoryItemEntryList = v.InferOutput<typeof InventoryItemEntryListSchema>

export const InventoryResultItemSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'InventoryResultItem' }),
)

export type InventoryResultItem = v.InferOutput<typeof InventoryResultItemSchema>

export const InventoryResultItemMapSchema = v.pipe(
  v.record(v.string(), InventoryResultItemSchema),
  v.metadata({ ref: 'InventoryResultItemMap' }),
)

export type InventoryResultItemMap = v.InferOutput<typeof InventoryResultItemMapSchema>

export const InventoryResultEntitySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'InventoryResultEntity' }),
)

export type InventoryResultEntity = v.InferOutput<typeof InventoryResultEntitySchema>

export const InventoryResultEntityListSchema = v.pipe(
  v.array(InventoryResultEntitySchema),
  v.metadata({ ref: 'InventoryResultEntityList' }),
)

export type InventoryResultEntityList = v.InferOutput<typeof InventoryResultEntityListSchema>

export const GetInventoryResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'GetInventoryResult' }),
)

export type GetInventoryResult = v.InferOutput<typeof GetInventoryResultSchema>

export const InventoryFilterKeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
  v.metadata({ ref: 'InventoryFilterKey' }),
)

export type InventoryFilterKey = v.InferOutput<typeof InventoryFilterKeySchema>

export const InventoryFilterValueSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'InventoryFilterValue' }),
)

export type InventoryFilterValue = v.InferOutput<typeof InventoryFilterValueSchema>

export const InventoryFilterValueListSchema = v.pipe(
  v.pipe(v.array(InventoryFilterValueSchema), v.minLength(1), v.maxLength(40)),
  v.metadata({ ref: 'InventoryFilterValueList' }),
)

export type InventoryFilterValueList = v.InferOutput<typeof InventoryFilterValueListSchema>

export const InventoryQueryOperatorTypeSchema = v.pipe(
  v.picklist(['Equal', 'NotEqual', 'BeginWith', 'LessThan', 'GreaterThan', 'Exists']),
  v.metadata({ ref: 'InventoryQueryOperatorType' }),
)

export type InventoryQueryOperatorType = v.InferOutput<typeof InventoryQueryOperatorTypeSchema>

export const InventoryFilterSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'InventoryFilter' }),
)

export type InventoryFilter = v.InferOutput<typeof InventoryFilterSchema>

export const InventoryFilterListSchema = v.pipe(
  v.pipe(v.array(InventoryFilterSchema), v.minLength(1), v.maxLength(5)),
  v.metadata({ ref: 'InventoryFilterList' }),
)

export type InventoryFilterList = v.InferOutput<typeof InventoryFilterListSchema>

export const InventoryAggregatorExpressionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
  v.metadata({ ref: 'InventoryAggregatorExpression' }),
)

export type InventoryAggregatorExpression = v.InferOutput<
  typeof InventoryAggregatorExpressionSchema
>

export const InventoryGroupNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
  v.metadata({ ref: 'InventoryGroupName' }),
)

export type InventoryGroupName = v.InferOutput<typeof InventoryGroupNameSchema>

export const InventoryGroupSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'InventoryGroup' }),
)

export type InventoryGroup = v.InferOutput<typeof InventoryGroupSchema>

export const InventoryGroupListSchema = v.pipe(
  v.pipe(v.array(InventoryGroupSchema), v.minLength(1), v.maxLength(15)),
  v.metadata({ ref: 'InventoryGroupList' }),
)

export type InventoryGroupList = v.InferOutput<typeof InventoryGroupListSchema>

type InventoryAggregatorListType = v.InferOutput<typeof InventoryAggregatorSchema>[]

export const InventoryAggregatorListSchema: v.GenericSchema<InventoryAggregatorListType> = v.pipe(
  v.pipe(v.array(v.lazy(() => InventoryAggregatorSchema)), v.minLength(1), v.maxLength(10)),
  v.metadata({ ref: 'InventoryAggregatorList' }),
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
  v.pipe(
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
            v.description(
              'Nested aggregators to further refine aggregation for an inventory type.',
            ),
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
  ),
  v.metadata({ ref: 'InventoryAggregator' }),
)

export type InventoryAggregator = v.InferOutput<typeof InventoryAggregatorSchema>

export const ResultAttributeSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ResultAttribute' }),
)

export type ResultAttribute = v.InferOutput<typeof ResultAttributeSchema>

export const ResultAttributeListSchema = v.pipe(
  v.pipe(v.array(ResultAttributeSchema), v.length(1)),
  v.metadata({ ref: 'ResultAttributeList' }),
)

export type ResultAttributeList = v.InferOutput<typeof ResultAttributeListSchema>

export const GetInventoryRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'GetInventoryRequest' }),
)

export type GetInventoryRequest = v.InferOutput<typeof GetInventoryRequestSchema>

export const InvalidInventoryGroupExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidInventoryGroupException' }),
)

export type InvalidInventoryGroupException = v.InferOutput<
  typeof InvalidInventoryGroupExceptionSchema
>

export const InvalidAggregatorExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidAggregatorException' }),
)

export type InvalidAggregatorException = v.InferOutput<typeof InvalidAggregatorExceptionSchema>

export const InvalidResultAttributeExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidResultAttributeException' }),
)

export type InvalidResultAttributeException = v.InferOutput<
  typeof InvalidResultAttributeExceptionSchema
>

export const InventoryItemAttributeNameSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'InventoryItemAttributeName' }),
)

export type InventoryItemAttributeName = v.InferOutput<typeof InventoryItemAttributeNameSchema>

export const InventoryAttributeDataTypeSchema = v.pipe(
  v.picklist(['string', 'number']),
  v.metadata({ ref: 'InventoryAttributeDataType' }),
)

export type InventoryAttributeDataType = v.InferOutput<typeof InventoryAttributeDataTypeSchema>

export const InventoryItemAttributeSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'InventoryItemAttribute' }),
)

export type InventoryItemAttribute = v.InferOutput<typeof InventoryItemAttributeSchema>

export const InventoryItemAttributeListSchema = v.pipe(
  v.pipe(v.array(InventoryItemAttributeSchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'InventoryItemAttributeList' }),
)

export type InventoryItemAttributeList = v.InferOutput<typeof InventoryItemAttributeListSchema>

export const InventoryTypeDisplayNameSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'InventoryTypeDisplayName' }),
)

export type InventoryTypeDisplayName = v.InferOutput<typeof InventoryTypeDisplayNameSchema>

export const InventoryItemSchemaSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'InventoryItemSchema' }),
)

export type InventoryItemSchema = v.InferOutput<typeof InventoryItemSchemaSchema>

export const InventoryItemSchemaResultListSchema = v.pipe(
  v.array(InventoryItemSchemaSchema),
  v.metadata({ ref: 'InventoryItemSchemaResultList' }),
)

export type InventoryItemSchemaResultList = v.InferOutput<
  typeof InventoryItemSchemaResultListSchema
>

export const GetInventorySchemaResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'GetInventorySchemaResult' }),
)

export type GetInventorySchemaResult = v.InferOutput<typeof GetInventorySchemaResultSchema>

export const InventoryItemTypeNameFilterSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100)),
  v.metadata({ ref: 'InventoryItemTypeNameFilter' }),
)

export type InventoryItemTypeNameFilter = v.InferOutput<typeof InventoryItemTypeNameFilterSchema>

export const GetInventorySchemaMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(50), v.maxValue(200)),
  v.metadata({ ref: 'GetInventorySchemaMaxResults' }),
)

export type GetInventorySchemaMaxResults = v.InferOutput<typeof GetInventorySchemaMaxResultsSchema>

export const AggregatorSchemaOnlySchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'AggregatorSchemaOnly' }),
)

export type AggregatorSchemaOnly = v.InferOutput<typeof AggregatorSchemaOnlySchema>

export const IsSubTypeSchemaSchema = v.pipe(v.boolean(), v.metadata({ ref: 'IsSubTypeSchema' }))

export type IsSubTypeSchema = v.InferOutput<typeof IsSubTypeSchemaSchema>

export const GetInventorySchemaRequestSchema = v.pipe(
  v.partial(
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
        v.pipe(
          v.any(),
          v.description('Returns the sub-type schema for a specified inventory type.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetInventorySchemaRequest' }),
)

export type GetInventorySchemaRequest = v.InferOutput<typeof GetInventorySchemaRequestSchema>

export const GetMaintenanceWindowResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'GetMaintenanceWindowResult' }),
)

export type GetMaintenanceWindowResult = v.InferOutput<typeof GetMaintenanceWindowResultSchema>

export const GetMaintenanceWindowRequestSchema = v.pipe(
  v.object({
    WindowId: v.intersect([
      MaintenanceWindowIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the maintenance window for which you want to retrieve information.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetMaintenanceWindowRequest' }),
)

export type GetMaintenanceWindowRequest = v.InferOutput<typeof GetMaintenanceWindowRequestSchema>

export const MaintenanceWindowExecutionTaskIdListSchema = v.pipe(
  v.array(MaintenanceWindowExecutionTaskIdSchema),
  v.metadata({ ref: 'MaintenanceWindowExecutionTaskIdList' }),
)

export type MaintenanceWindowExecutionTaskIdList = v.InferOutput<
  typeof MaintenanceWindowExecutionTaskIdListSchema
>

export const GetMaintenanceWindowExecutionResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'GetMaintenanceWindowExecutionResult' }),
)

export type GetMaintenanceWindowExecutionResult = v.InferOutput<
  typeof GetMaintenanceWindowExecutionResultSchema
>

export const GetMaintenanceWindowExecutionRequestSchema = v.pipe(
  v.object({
    WindowExecutionId: v.intersect([
      MaintenanceWindowExecutionIdSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the maintenance window execution that includes the task.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetMaintenanceWindowExecutionRequest' }),
)

export type GetMaintenanceWindowExecutionRequest = v.InferOutput<
  typeof GetMaintenanceWindowExecutionRequestSchema
>

export const MaintenanceWindowTaskParametersListSchema = v.pipe(
  v.array(MaintenanceWindowTaskParametersSchema),
  v.metadata({ ref: 'MaintenanceWindowTaskParametersList' }),
)

export type MaintenanceWindowTaskParametersList = v.InferOutput<
  typeof MaintenanceWindowTaskParametersListSchema
>

export const GetMaintenanceWindowExecutionTaskResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'GetMaintenanceWindowExecutionTaskResult' }),
)

export type GetMaintenanceWindowExecutionTaskResult = v.InferOutput<
  typeof GetMaintenanceWindowExecutionTaskResultSchema
>

export const GetMaintenanceWindowExecutionTaskRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'GetMaintenanceWindowExecutionTaskRequest' }),
)

export type GetMaintenanceWindowExecutionTaskRequest = v.InferOutput<
  typeof GetMaintenanceWindowExecutionTaskRequestSchema
>

export const GetMaintenanceWindowExecutionTaskInvocationResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'GetMaintenanceWindowExecutionTaskInvocationResult' }),
)

export type GetMaintenanceWindowExecutionTaskInvocationResult = v.InferOutput<
  typeof GetMaintenanceWindowExecutionTaskInvocationResultSchema
>

export const GetMaintenanceWindowExecutionTaskInvocationRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'GetMaintenanceWindowExecutionTaskInvocationRequest' }),
)

export type GetMaintenanceWindowExecutionTaskInvocationRequest = v.InferOutput<
  typeof GetMaintenanceWindowExecutionTaskInvocationRequestSchema
>

export const NotificationArnSchema = v.pipe(v.string(), v.metadata({ ref: 'NotificationArn' }))

export type NotificationArn = v.InferOutput<typeof NotificationArnSchema>

export const NotificationEventSchema = v.pipe(
  v.picklist(['All', 'InProgress', 'Success', 'TimedOut', 'Cancelled', 'Failed']),
  v.metadata({ ref: 'NotificationEvent' }),
)

export type NotificationEvent = v.InferOutput<typeof NotificationEventSchema>

export const NotificationEventListSchema = v.pipe(
  v.array(NotificationEventSchema),
  v.metadata({ ref: 'NotificationEventList' }),
)

export type NotificationEventList = v.InferOutput<typeof NotificationEventListSchema>

export const NotificationTypeSchema = v.pipe(
  v.picklist(['Command', 'Invocation']),
  v.metadata({ ref: 'NotificationType' }),
)

export type NotificationType = v.InferOutput<typeof NotificationTypeSchema>

export const NotificationConfigSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'NotificationConfig' }),
)

export type NotificationConfig = v.InferOutput<typeof NotificationConfigSchema>

export const TimeoutSecondsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(30), v.maxValue(2592000)),
  v.metadata({ ref: 'TimeoutSeconds' }),
)

export type TimeoutSeconds = v.InferOutput<typeof TimeoutSecondsSchema>

export const MaintenanceWindowRunCommandParametersSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'MaintenanceWindowRunCommandParameters' }),
)

export type MaintenanceWindowRunCommandParameters = v.InferOutput<
  typeof MaintenanceWindowRunCommandParametersSchema
>

export const MaintenanceWindowAutomationParametersSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'MaintenanceWindowAutomationParameters' }),
)

export type MaintenanceWindowAutomationParameters = v.InferOutput<
  typeof MaintenanceWindowAutomationParametersSchema
>

export const MaintenanceWindowStepFunctionsInputSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(4096)),
  v.metadata({ ref: 'MaintenanceWindowStepFunctionsInput' }),
)

export type MaintenanceWindowStepFunctionsInput = v.InferOutput<
  typeof MaintenanceWindowStepFunctionsInputSchema
>

export const MaintenanceWindowStepFunctionsNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(80)),
  v.metadata({ ref: 'MaintenanceWindowStepFunctionsName' }),
)

export type MaintenanceWindowStepFunctionsName = v.InferOutput<
  typeof MaintenanceWindowStepFunctionsNameSchema
>

export const MaintenanceWindowStepFunctionsParametersSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'MaintenanceWindowStepFunctionsParameters' }),
)

export type MaintenanceWindowStepFunctionsParameters = v.InferOutput<
  typeof MaintenanceWindowStepFunctionsParametersSchema
>

export const MaintenanceWindowLambdaClientContextSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8000)),
  v.metadata({ ref: 'MaintenanceWindowLambdaClientContext' }),
)

export type MaintenanceWindowLambdaClientContext = v.InferOutput<
  typeof MaintenanceWindowLambdaClientContextSchema
>

export const MaintenanceWindowLambdaQualifierSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'MaintenanceWindowLambdaQualifier' }),
)

export type MaintenanceWindowLambdaQualifier = v.InferOutput<
  typeof MaintenanceWindowLambdaQualifierSchema
>

export const MaintenanceWindowLambdaPayloadSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(4096)),
  v.metadata({ ref: 'MaintenanceWindowLambdaPayload' }),
)

export type MaintenanceWindowLambdaPayload = v.InferOutput<
  typeof MaintenanceWindowLambdaPayloadSchema
>

export const MaintenanceWindowLambdaParametersSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'MaintenanceWindowLambdaParameters' }),
)

export type MaintenanceWindowLambdaParameters = v.InferOutput<
  typeof MaintenanceWindowLambdaParametersSchema
>

export const MaintenanceWindowTaskInvocationParametersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RunCommand: v.intersect([
          MaintenanceWindowRunCommandParametersSchema,
          v.pipe(
            v.any(),
            v.description('The parameters for a <code>RUN_COMMAND</code> task type.'),
          ),
        ]),
        Automation: v.intersect([
          MaintenanceWindowAutomationParametersSchema,
          v.pipe(
            v.any(),
            v.description('The parameters for an <code>AUTOMATION</code> task type.'),
          ),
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
  ),
  v.metadata({ ref: 'MaintenanceWindowTaskInvocationParameters' }),
)

export type MaintenanceWindowTaskInvocationParameters = v.InferOutput<
  typeof MaintenanceWindowTaskInvocationParametersSchema
>

export const GetMaintenanceWindowTaskResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'GetMaintenanceWindowTaskResult' }),
)

export type GetMaintenanceWindowTaskResult = v.InferOutput<
  typeof GetMaintenanceWindowTaskResultSchema
>

export const GetMaintenanceWindowTaskRequestSchema = v.pipe(
  v.object({
    WindowId: v.intersect([
      MaintenanceWindowIdSchema,
      v.pipe(
        v.any(),
        v.description('The maintenance window ID that includes the task to retrieve.'),
      ),
    ]),
    WindowTaskId: v.intersect([
      MaintenanceWindowTaskIdSchema,
      v.pipe(v.any(), v.description('The maintenance window task ID to retrieve.')),
    ]),
  }),
  v.metadata({ ref: 'GetMaintenanceWindowTaskRequest' }),
)

export type GetMaintenanceWindowTaskRequest = v.InferOutput<
  typeof GetMaintenanceWindowTaskRequestSchema
>

export const OpsItemSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'OpsItem' }),
)

export type OpsItem = v.InferOutput<typeof OpsItemSchema>

export const GetOpsItemResponseSchema = v.pipe(
  v.partial(
    v.object({
      OpsItem: v.intersect([OpsItemSchema, v.pipe(v.any(), v.description('The OpsItem.'))]),
    }),
  ),
  v.metadata({ ref: 'GetOpsItemResponse' }),
)

export type GetOpsItemResponse = v.InferOutput<typeof GetOpsItemResponseSchema>

export const GetOpsItemRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'GetOpsItemRequest' }),
)

export type GetOpsItemRequest = v.InferOutput<typeof GetOpsItemRequestSchema>

export const GetOpsMetadataResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'GetOpsMetadataResult' }),
)

export type GetOpsMetadataResult = v.InferOutput<typeof GetOpsMetadataResultSchema>

export const GetOpsMetadataMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)),
  v.metadata({ ref: 'GetOpsMetadataMaxResults' }),
)

export type GetOpsMetadataMaxResults = v.InferOutput<typeof GetOpsMetadataMaxResultsSchema>

export const GetOpsMetadataRequestSchema = v.pipe(
  v.object({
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
          v.description(
            'A token to start the list. Use this token to get the next set of results.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetOpsMetadataRequest' }),
)

export type GetOpsMetadataRequest = v.InferOutput<typeof GetOpsMetadataRequestSchema>

export const OpsEntityIdSchema = v.pipe(v.string(), v.metadata({ ref: 'OpsEntityId' }))

export type OpsEntityId = v.InferOutput<typeof OpsEntityIdSchema>

export const OpsEntityItemCaptureTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(20)[0-9][0-9]-(0[1-9]|1[012])-([12][0-9]|3[01]|0[1-9])(T)(2[0-3]|[0-1][0-9])(:[0-5][0-9])(:[0-5][0-9])(Z)$/,
    ),
  ),
  v.metadata({ ref: 'OpsEntityItemCaptureTime' }),
)

export type OpsEntityItemCaptureTime = v.InferOutput<typeof OpsEntityItemCaptureTimeSchema>

export const OpsEntityItemEntrySchema = v.pipe(
  v.record(v.string(), AttributeValueSchema),
  v.metadata({ ref: 'OpsEntityItemEntry' }),
)

export type OpsEntityItemEntry = v.InferOutput<typeof OpsEntityItemEntrySchema>

export const OpsEntityItemEntryListSchema = v.pipe(
  v.pipe(v.array(OpsEntityItemEntrySchema), v.minLength(0), v.maxLength(10000)),
  v.metadata({ ref: 'OpsEntityItemEntryList' }),
)

export type OpsEntityItemEntryList = v.InferOutput<typeof OpsEntityItemEntryListSchema>

export const OpsEntityItemSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'OpsEntityItem' }),
)

export type OpsEntityItem = v.InferOutput<typeof OpsEntityItemSchema>

export const OpsEntityItemMapSchema = v.pipe(
  v.record(v.string(), OpsEntityItemSchema),
  v.metadata({ ref: 'OpsEntityItemMap' }),
)

export type OpsEntityItemMap = v.InferOutput<typeof OpsEntityItemMapSchema>

export const OpsEntitySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'OpsEntity' }),
)

export type OpsEntity = v.InferOutput<typeof OpsEntitySchema>

export const OpsEntityListSchema = v.pipe(
  v.array(OpsEntitySchema),
  v.metadata({ ref: 'OpsEntityList' }),
)

export type OpsEntityList = v.InferOutput<typeof OpsEntityListSchema>

export const GetOpsSummaryResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'GetOpsSummaryResult' }),
)

export type GetOpsSummaryResult = v.InferOutput<typeof GetOpsSummaryResultSchema>

export const OpsFilterKeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
  v.metadata({ ref: 'OpsFilterKey' }),
)

export type OpsFilterKey = v.InferOutput<typeof OpsFilterKeySchema>

export const OpsFilterValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
  v.metadata({ ref: 'OpsFilterValue' }),
)

export type OpsFilterValue = v.InferOutput<typeof OpsFilterValueSchema>

export const OpsFilterValueListSchema = v.pipe(
  v.pipe(v.array(OpsFilterValueSchema), v.minLength(1), v.maxLength(40)),
  v.metadata({ ref: 'OpsFilterValueList' }),
)

export type OpsFilterValueList = v.InferOutput<typeof OpsFilterValueListSchema>

export const OpsFilterOperatorTypeSchema = v.pipe(
  v.picklist(['Equal', 'NotEqual', 'BeginWith', 'LessThan', 'GreaterThan', 'Exists']),
  v.metadata({ ref: 'OpsFilterOperatorType' }),
)

export type OpsFilterOperatorType = v.InferOutput<typeof OpsFilterOperatorTypeSchema>

export const OpsFilterSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'OpsFilter' }),
)

export type OpsFilter = v.InferOutput<typeof OpsFilterSchema>

export const OpsFilterListSchema = v.pipe(
  v.pipe(v.array(OpsFilterSchema), v.minLength(1), v.maxLength(5)),
  v.metadata({ ref: 'OpsFilterList' }),
)

export type OpsFilterList = v.InferOutput<typeof OpsFilterListSchema>

export const OpsAggregatorTypeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(range|count|sum)/), v.minCodePoints(1), v.maxCodePoints(20)),
  v.metadata({ ref: 'OpsAggregatorType' }),
)

export type OpsAggregatorType = v.InferOutput<typeof OpsAggregatorTypeSchema>

export const OpsDataTypeNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(AWS|Custom):.*$/), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'OpsDataTypeName' }),
)

export type OpsDataTypeName = v.InferOutput<typeof OpsDataTypeNameSchema>

export const OpsDataAttributeNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'OpsDataAttributeName' }),
)

export type OpsDataAttributeName = v.InferOutput<typeof OpsDataAttributeNameSchema>

export const OpsAggregatorValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048)),
  v.metadata({ ref: 'OpsAggregatorValue' }),
)

export type OpsAggregatorValue = v.InferOutput<typeof OpsAggregatorValueSchema>

export const OpsAggregatorValueMapSchema = v.pipe(
  v.record(v.string(), OpsAggregatorValueSchema),
  v.metadata({ ref: 'OpsAggregatorValueMap' }),
)

export type OpsAggregatorValueMap = v.InferOutput<typeof OpsAggregatorValueMapSchema>

type OpsAggregatorListType = v.InferOutput<typeof OpsAggregatorSchema>[]

export const OpsAggregatorListSchema: v.GenericSchema<OpsAggregatorListType> = v.pipe(
  v.pipe(v.array(v.lazy(() => OpsAggregatorSchema)), v.minLength(1), v.maxLength(12)),
  v.metadata({ ref: 'OpsAggregatorList' }),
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
  v.pipe(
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
          v.pipe(
            v.any(),
            v.description('The data type name to use for viewing counts of OpsData.'),
          ),
        ]),
        AttributeName: v.intersect([
          OpsDataAttributeNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of an OpsData attribute on which to limit the count of OpsData.',
            ),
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
  ),
  v.metadata({ ref: 'OpsAggregator' }),
)

export type OpsAggregator = v.InferOutput<typeof OpsAggregatorSchema>

export const OpsResultAttributeSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'OpsResultAttribute' }),
)

export type OpsResultAttribute = v.InferOutput<typeof OpsResultAttributeSchema>

export const OpsResultAttributeListSchema = v.pipe(
  v.pipe(v.array(OpsResultAttributeSchema), v.minLength(1)),
  v.metadata({ ref: 'OpsResultAttributeList' }),
)

export type OpsResultAttributeList = v.InferOutput<typeof OpsResultAttributeListSchema>

export const GetOpsSummaryRequestSchema = v.pipe(
  v.partial(
    v.object({
      SyncName: v.intersect([
        ResourceDataSyncNameSchema,
        v.pipe(v.any(), v.description('Specify the name of a resource data sync to get.')),
      ]),
      Filters: v.intersect([
        OpsFilterListSchema,
        v.pipe(
          v.any(),
          v.description('Optional filters used to scope down the returned OpsData. '),
        ),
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
          v.description(
            'A token to start the list. Use this token to get the next set of results. ',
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
  ),
  v.metadata({ ref: 'GetOpsSummaryRequest' }),
)

export type GetOpsSummaryRequest = v.InferOutput<typeof GetOpsSummaryRequestSchema>

export const PSParameterValueSchema = v.pipe(v.string(), v.metadata({ ref: 'PSParameterValue' }))

export type PSParameterValue = v.InferOutput<typeof PSParameterValueSchema>

export const PSParameterSelectorSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128)),
  v.metadata({ ref: 'PSParameterSelector' }),
)

export type PSParameterSelector = v.InferOutput<typeof PSParameterSelectorSchema>

export const ParameterSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Parameter' }),
)

export type Parameter = v.InferOutput<typeof ParameterSchema>

export const GetParameterResultSchema = v.pipe(
  v.partial(
    v.object({
      Parameter: v.intersect([
        ParameterSchema,
        v.pipe(v.any(), v.description('Information about a parameter.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetParameterResult' }),
)

export type GetParameterResult = v.InferOutput<typeof GetParameterResultSchema>

export const GetParameterRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'GetParameterRequest' }),
)

export type GetParameterRequest = v.InferOutput<typeof GetParameterRequestSchema>

export const InvalidKeyIdSchema = v.pipe(v.any(), v.metadata({ ref: 'InvalidKeyId' }))

export type InvalidKeyId = v.InferOutput<typeof InvalidKeyIdSchema>

export const ParameterVersionNotFoundSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ParameterVersionNotFound' }),
)

export type ParameterVersionNotFound = v.InferOutput<typeof ParameterVersionNotFoundSchema>

export const ParameterLabelSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'ParameterLabel' }),
)

export type ParameterLabel = v.InferOutput<typeof ParameterLabelSchema>

export const ParameterLabelListSchema = v.pipe(
  v.pipe(v.array(ParameterLabelSchema), v.minLength(1), v.maxLength(10)),
  v.metadata({ ref: 'ParameterLabelList' }),
)

export type ParameterLabelList = v.InferOutput<typeof ParameterLabelListSchema>

export const ParameterHistorySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ParameterHistory' }),
)

export type ParameterHistory = v.InferOutput<typeof ParameterHistorySchema>

export const ParameterHistoryListSchema = v.pipe(
  v.array(ParameterHistorySchema),
  v.metadata({ ref: 'ParameterHistoryList' }),
)

export type ParameterHistoryList = v.InferOutput<typeof ParameterHistoryListSchema>

export const GetParameterHistoryResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'GetParameterHistoryResult' }),
)

export type GetParameterHistoryResult = v.InferOutput<typeof GetParameterHistoryResultSchema>

export const GetParameterHistoryRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'GetParameterHistoryRequest' }),
)

export type GetParameterHistoryRequest = v.InferOutput<typeof GetParameterHistoryRequestSchema>

export const ParameterListSchema = v.pipe(
  v.array(ParameterSchema),
  v.metadata({ ref: 'ParameterList' }),
)

export type ParameterList = v.InferOutput<typeof ParameterListSchema>

export const GetParametersResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'GetParametersResult' }),
)

export type GetParametersResult = v.InferOutput<typeof GetParametersResultSchema>

export const GetParametersRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'GetParametersRequest' }),
)

export type GetParametersRequest = v.InferOutput<typeof GetParametersRequestSchema>

export const GetParametersByPathResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'GetParametersByPathResult' }),
)

export type GetParametersByPathResult = v.InferOutput<typeof GetParametersByPathResultSchema>

export const GetParametersByPathMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)),
  v.metadata({ ref: 'GetParametersByPathMaxResults' }),
)

export type GetParametersByPathMaxResults = v.InferOutput<
  typeof GetParametersByPathMaxResultsSchema
>

export const GetParametersByPathRequestSchema = v.pipe(
  v.object({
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
          v.description(
            'A token to start the list. Use this token to get the next set of results. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetParametersByPathRequest' }),
)

export type GetParametersByPathRequest = v.InferOutput<typeof GetParametersByPathRequestSchema>

export const PatchGroupListSchema = v.pipe(
  v.array(PatchGroupSchema),
  v.metadata({ ref: 'PatchGroupList' }),
)

export type PatchGroupList = v.InferOutput<typeof PatchGroupListSchema>

export const GetPatchBaselineResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'GetPatchBaselineResult' }),
)

export type GetPatchBaselineResult = v.InferOutput<typeof GetPatchBaselineResultSchema>

export const GetPatchBaselineRequestSchema = v.pipe(
  v.object({
    BaselineId: v.intersect([
      BaselineIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The ID of the patch baseline to retrieve.</p> <note> <p>To retrieve information about an Amazon Web Services managed patch baseline, specify the full Amazon Resource Name (ARN) of the baseline. For example, for the baseline <code>AWS-AmazonLinuxDefaultPatchBaseline</code>, specify <code>arn:aws:ssm:us-east-2:733109147000:patchbaseline/pb-0e392de35e7c563b7</code> instead of <code>pb-0e392de35e7c563b7</code>.</p> </note>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetPatchBaselineRequest' }),
)

export type GetPatchBaselineRequest = v.InferOutput<typeof GetPatchBaselineRequestSchema>

export const GetPatchBaselineForPatchGroupResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'GetPatchBaselineForPatchGroupResult' }),
)

export type GetPatchBaselineForPatchGroupResult = v.InferOutput<
  typeof GetPatchBaselineForPatchGroupResultSchema
>

export const GetPatchBaselineForPatchGroupRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'GetPatchBaselineForPatchGroupRequest' }),
)

export type GetPatchBaselineForPatchGroupRequest = v.InferOutput<
  typeof GetPatchBaselineForPatchGroupRequestSchema
>

export const PolicySchema = v.pipe(
  v.pipe(v.string(), v.regex(/\S+/)),
  v.metadata({ ref: 'Policy' }),
)

export type Policy = v.InferOutput<typeof PolicySchema>

export const GetResourcePoliciesResponseEntrySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'GetResourcePoliciesResponseEntry' }),
)

export type GetResourcePoliciesResponseEntry = v.InferOutput<
  typeof GetResourcePoliciesResponseEntrySchema
>

export const GetResourcePoliciesResponseEntriesSchema = v.pipe(
  v.array(GetResourcePoliciesResponseEntrySchema),
  v.metadata({ ref: 'GetResourcePoliciesResponseEntries' }),
)

export type GetResourcePoliciesResponseEntries = v.InferOutput<
  typeof GetResourcePoliciesResponseEntriesSchema
>

export const GetResourcePoliciesResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'GetResourcePoliciesResponse' }),
)

export type GetResourcePoliciesResponse = v.InferOutput<typeof GetResourcePoliciesResponseSchema>

export const ResourcePolicyMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
  v.metadata({ ref: 'ResourcePolicyMaxResults' }),
)

export type ResourcePolicyMaxResults = v.InferOutput<typeof ResourcePolicyMaxResultsSchema>

export const GetResourcePoliciesRequestSchema = v.pipe(
  v.object({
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
          v.description(
            'A token to start the list. Use this token to get the next set of results.',
          ),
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
  }),
  v.metadata({ ref: 'GetResourcePoliciesRequest' }),
)

export type GetResourcePoliciesRequest = v.InferOutput<typeof GetResourcePoliciesRequestSchema>

export const ServiceSettingIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
  v.metadata({ ref: 'ServiceSettingId' }),
)

export type ServiceSettingId = v.InferOutput<typeof ServiceSettingIdSchema>

export const ServiceSettingValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4096)),
  v.metadata({ ref: 'ServiceSettingValue' }),
)

export type ServiceSettingValue = v.InferOutput<typeof ServiceSettingValueSchema>

export const ServiceSettingSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ServiceSetting' }),
)

export type ServiceSetting = v.InferOutput<typeof ServiceSettingSchema>

export const GetServiceSettingResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ServiceSetting: v.intersect([
          ServiceSettingSchema,
          v.pipe(v.any(), v.description('The query result of the current service setting.')),
        ]),
      }),
    ),
    v.description('The query result body of the GetServiceSetting API operation.'),
  ),
  v.metadata({ ref: 'GetServiceSettingResult' }),
)

export type GetServiceSettingResult = v.InferOutput<typeof GetServiceSettingResultSchema>

export const GetServiceSettingRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'GetServiceSettingRequest' }),
)

export type GetServiceSettingRequest = v.InferOutput<typeof GetServiceSettingRequestSchema>

export const ServiceSettingNotFoundSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ServiceSettingNotFound' }),
)

export type ServiceSettingNotFound = v.InferOutput<typeof ServiceSettingNotFoundSchema>

export const LabelParameterVersionResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'LabelParameterVersionResult' }),
)

export type LabelParameterVersionResult = v.InferOutput<typeof LabelParameterVersionResultSchema>

export const LabelParameterVersionRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'LabelParameterVersionRequest' }),
)

export type LabelParameterVersionRequest = v.InferOutput<typeof LabelParameterVersionRequestSchema>

export const ParameterVersionLabelLimitExceededSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ParameterVersionLabelLimitExceeded' }),
)

export type ParameterVersionLabelLimitExceeded = v.InferOutput<
  typeof ParameterVersionLabelLimitExceededSchema
>

export const AssociationVersionInfoSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AssociationVersionInfo' }),
)

export type AssociationVersionInfo = v.InferOutput<typeof AssociationVersionInfoSchema>

export const AssociationVersionListSchema = v.pipe(
  v.pipe(v.array(AssociationVersionInfoSchema), v.minLength(1)),
  v.metadata({ ref: 'AssociationVersionList' }),
)

export type AssociationVersionList = v.InferOutput<typeof AssociationVersionListSchema>

export const ListAssociationVersionsResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListAssociationVersionsResult' }),
)

export type ListAssociationVersionsResult = v.InferOutput<
  typeof ListAssociationVersionsResultSchema
>

export const ListAssociationVersionsRequestSchema = v.pipe(
  v.object({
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
          v.description(
            'A token to start the list. Use this token to get the next set of results. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListAssociationVersionsRequest' }),
)

export type ListAssociationVersionsRequest = v.InferOutput<
  typeof ListAssociationVersionsRequestSchema
>

export const AssociationSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Association' }),
)

export type Association = v.InferOutput<typeof AssociationSchema>

export const AssociationListSchema = v.pipe(
  v.array(AssociationSchema),
  v.metadata({ ref: 'AssociationList' }),
)

export type AssociationList = v.InferOutput<typeof AssociationListSchema>

export const ListAssociationsResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListAssociationsResult' }),
)

export type ListAssociationsResult = v.InferOutput<typeof ListAssociationsResultSchema>

export const AssociationFilterKeySchema = v.pipe(
  v.picklist([
    'InstanceId',
    'Name',
    'AssociationId',
    'AssociationStatusName',
    'LastExecutedBefore',
    'LastExecutedAfter',
    'AssociationName',
    'ResourceGroupName',
  ]),
  v.metadata({ ref: 'AssociationFilterKey' }),
)

export type AssociationFilterKey = v.InferOutput<typeof AssociationFilterKeySchema>

export const AssociationFilterValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1)),
  v.metadata({ ref: 'AssociationFilterValue' }),
)

export type AssociationFilterValue = v.InferOutput<typeof AssociationFilterValueSchema>

export const AssociationFilterSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AssociationFilter' }),
)

export type AssociationFilter = v.InferOutput<typeof AssociationFilterSchema>

export const AssociationFilterListSchema = v.pipe(
  v.pipe(v.array(AssociationFilterSchema), v.minLength(1)),
  v.metadata({ ref: 'AssociationFilterList' }),
)

export type AssociationFilterList = v.InferOutput<typeof AssociationFilterListSchema>

export const ListAssociationsRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListAssociationsRequest' }),
)

export type ListAssociationsRequest = v.InferOutput<typeof ListAssociationsRequestSchema>

export const InstanceTagNameSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(255)),
  v.metadata({ ref: 'InstanceTagName' }),
)

export type InstanceTagName = v.InferOutput<typeof InstanceTagNameSchema>

export const InvocationTraceOutputSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(2500)),
  v.metadata({ ref: 'InvocationTraceOutput' }),
)

export type InvocationTraceOutput = v.InferOutput<typeof InvocationTraceOutputSchema>

export const CommandPluginStatusSchema = v.pipe(
  v.picklist(['Pending', 'InProgress', 'Success', 'TimedOut', 'Cancelled', 'Failed']),
  v.metadata({ ref: 'CommandPluginStatus' }),
)

export type CommandPluginStatus = v.InferOutput<typeof CommandPluginStatusSchema>

export const CommandPluginOutputSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(2500)),
  v.metadata({ ref: 'CommandPluginOutput' }),
)

export type CommandPluginOutput = v.InferOutput<typeof CommandPluginOutputSchema>

export const CommandPluginSchema = v.pipe(
  v.pipe(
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
            v.description(
              'The status of this plugin. You can run a document with multiple plugins.',
            ),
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
  ),
  v.metadata({ ref: 'CommandPlugin' }),
)

export type CommandPlugin = v.InferOutput<typeof CommandPluginSchema>

export const CommandPluginListSchema = v.pipe(
  v.array(CommandPluginSchema),
  v.metadata({ ref: 'CommandPluginList' }),
)

export type CommandPluginList = v.InferOutput<typeof CommandPluginListSchema>

export const CommandInvocationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CommandId: v.intersect([
          CommandIdSchema,
          v.pipe(
            v.any(),
            v.description('The command against which this invocation was requested.'),
          ),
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
  ),
  v.metadata({ ref: 'CommandInvocation' }),
)

export type CommandInvocation = v.InferOutput<typeof CommandInvocationSchema>

export const CommandInvocationListSchema = v.pipe(
  v.array(CommandInvocationSchema),
  v.metadata({ ref: 'CommandInvocationList' }),
)

export type CommandInvocationList = v.InferOutput<typeof CommandInvocationListSchema>

export const ListCommandInvocationsResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListCommandInvocationsResult' }),
)

export type ListCommandInvocationsResult = v.InferOutput<typeof ListCommandInvocationsResultSchema>

export const CommandMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
  v.metadata({ ref: 'CommandMaxResults' }),
)

export type CommandMaxResults = v.InferOutput<typeof CommandMaxResultsSchema>

export const CommandFilterKeySchema = v.pipe(
  v.picklist(['InvokedAfter', 'InvokedBefore', 'Status', 'ExecutionStage', 'DocumentName']),
  v.metadata({ ref: 'CommandFilterKey' }),
)

export type CommandFilterKey = v.InferOutput<typeof CommandFilterKeySchema>

export const CommandFilterValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'CommandFilterValue' }),
)

export type CommandFilterValue = v.InferOutput<typeof CommandFilterValueSchema>

export const CommandFilterSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'CommandFilter' }),
)

export type CommandFilter = v.InferOutput<typeof CommandFilterSchema>

export const CommandFilterListSchema = v.pipe(
  v.pipe(v.array(CommandFilterSchema), v.minLength(1), v.maxLength(5)),
  v.metadata({ ref: 'CommandFilterList' }),
)

export type CommandFilterList = v.InferOutput<typeof CommandFilterListSchema>

export const ListCommandInvocationsRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListCommandInvocationsRequest' }),
)

export type ListCommandInvocationsRequest = v.InferOutput<
  typeof ListCommandInvocationsRequestSchema
>

export const CommandStatusSchema = v.pipe(
  v.picklist(['Pending', 'InProgress', 'Success', 'Cancelled', 'Failed', 'TimedOut', 'Cancelling']),
  v.metadata({ ref: 'CommandStatus' }),
)

export type CommandStatus = v.InferOutput<typeof CommandStatusSchema>

export const TargetCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'TargetCount' }),
)

export type TargetCount = v.InferOutput<typeof TargetCountSchema>

export const CompletedCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'CompletedCount' }),
)

export type CompletedCount = v.InferOutput<typeof CompletedCountSchema>

export const ErrorCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'ErrorCount' }),
)

export type ErrorCount = v.InferOutput<typeof ErrorCountSchema>

export const DeliveryTimedOutCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'DeliveryTimedOutCount' }),
)

export type DeliveryTimedOutCount = v.InferOutput<typeof DeliveryTimedOutCountSchema>

export const CommandSchema = v.pipe(
  v.pipe(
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
            v.description(
              'Configurations for sending notifications about command status changes. ',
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
  ),
  v.metadata({ ref: 'Command' }),
)

export type Command = v.InferOutput<typeof CommandSchema>

export const CommandListSchema = v.pipe(v.array(CommandSchema), v.metadata({ ref: 'CommandList' }))

export type CommandList = v.InferOutput<typeof CommandListSchema>

export const ListCommandsResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListCommandsResult' }),
)

export type ListCommandsResult = v.InferOutput<typeof ListCommandsResultSchema>

export const ListCommandsRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListCommandsRequest' }),
)

export type ListCommandsRequest = v.InferOutput<typeof ListCommandsRequestSchema>

export const ComplianceTypeNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[A-Za-z0-9_\-]\w+|Custom:[a-zA-Z0-9_\-]\w+/),
    v.minCodePoints(1),
    v.maxCodePoints(100),
  ),
  v.metadata({ ref: 'ComplianceTypeName' }),
)

export type ComplianceTypeName = v.InferOutput<typeof ComplianceTypeNameSchema>

export const ComplianceResourceTypeSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  v.metadata({ ref: 'ComplianceResourceType' }),
)

export type ComplianceResourceType = v.InferOutput<typeof ComplianceResourceTypeSchema>

export const ComplianceResourceIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'ComplianceResourceId' }),
)

export type ComplianceResourceId = v.InferOutput<typeof ComplianceResourceIdSchema>

export const ComplianceItemIdSchema = v.pipe(v.string(), v.metadata({ ref: 'ComplianceItemId' }))

export type ComplianceItemId = v.InferOutput<typeof ComplianceItemIdSchema>

export const ComplianceItemTitleSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(500)),
  v.metadata({ ref: 'ComplianceItemTitle' }),
)

export type ComplianceItemTitle = v.InferOutput<typeof ComplianceItemTitleSchema>

export const ComplianceStatusSchema = v.pipe(
  v.picklist(['COMPLIANT', 'NON_COMPLIANT']),
  v.metadata({ ref: 'ComplianceStatus' }),
)

export type ComplianceStatus = v.InferOutput<typeof ComplianceStatusSchema>

export const ComplianceSeveritySchema = v.pipe(
  v.picklist(['CRITICAL', 'HIGH', 'MEDIUM', 'LOW', 'INFORMATIONAL', 'UNSPECIFIED']),
  v.metadata({ ref: 'ComplianceSeverity' }),
)

export type ComplianceSeverity = v.InferOutput<typeof ComplianceSeveritySchema>

export const ComplianceExecutionIdSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(100)),
  v.metadata({ ref: 'ComplianceExecutionId' }),
)

export type ComplianceExecutionId = v.InferOutput<typeof ComplianceExecutionIdSchema>

export const ComplianceExecutionTypeSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(50)),
  v.metadata({ ref: 'ComplianceExecutionType' }),
)

export type ComplianceExecutionType = v.InferOutput<typeof ComplianceExecutionTypeSchema>

export const ComplianceExecutionSummarySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ComplianceExecutionSummary' }),
)

export type ComplianceExecutionSummary = v.InferOutput<typeof ComplianceExecutionSummarySchema>

export const ComplianceItemDetailsSchema = v.pipe(
  v.record(v.string(), AttributeValueSchema),
  v.metadata({ ref: 'ComplianceItemDetails' }),
)

export type ComplianceItemDetails = v.InferOutput<typeof ComplianceItemDetailsSchema>

export const ComplianceItemSchema = v.pipe(
  v.pipe(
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
          v.pipe(
            v.any(),
            v.description('A "Key": "Value" tag combination for the compliance item.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Information about the compliance as defined by the resource type. For example, for a patch resource type, <code>Items</code> includes information about the PatchSeverity, Classification, and so on.',
    ),
  ),
  v.metadata({ ref: 'ComplianceItem' }),
)

export type ComplianceItem = v.InferOutput<typeof ComplianceItemSchema>

export const ComplianceItemListSchema = v.pipe(
  v.array(ComplianceItemSchema),
  v.metadata({ ref: 'ComplianceItemList' }),
)

export type ComplianceItemList = v.InferOutput<typeof ComplianceItemListSchema>

export const ListComplianceItemsResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListComplianceItemsResult' }),
)

export type ListComplianceItemsResult = v.InferOutput<typeof ListComplianceItemsResultSchema>

export const ComplianceStringFilterKeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
  v.metadata({ ref: 'ComplianceStringFilterKey' }),
)

export type ComplianceStringFilterKey = v.InferOutput<typeof ComplianceStringFilterKeySchema>

export const ComplianceFilterValueSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ComplianceFilterValue' }),
)

export type ComplianceFilterValue = v.InferOutput<typeof ComplianceFilterValueSchema>

export const ComplianceStringFilterValueListSchema = v.pipe(
  v.pipe(v.array(ComplianceFilterValueSchema), v.minLength(1), v.maxLength(20)),
  v.metadata({ ref: 'ComplianceStringFilterValueList' }),
)

export type ComplianceStringFilterValueList = v.InferOutput<
  typeof ComplianceStringFilterValueListSchema
>

export const ComplianceQueryOperatorTypeSchema = v.pipe(
  v.picklist(['EQUAL', 'NOT_EQUAL', 'BEGIN_WITH', 'LESS_THAN', 'GREATER_THAN']),
  v.metadata({ ref: 'ComplianceQueryOperatorType' }),
)

export type ComplianceQueryOperatorType = v.InferOutput<typeof ComplianceQueryOperatorTypeSchema>

export const ComplianceStringFilterSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ComplianceStringFilter' }),
)

export type ComplianceStringFilter = v.InferOutput<typeof ComplianceStringFilterSchema>

export const ComplianceStringFilterListSchema = v.pipe(
  v.array(ComplianceStringFilterSchema),
  v.metadata({ ref: 'ComplianceStringFilterList' }),
)

export type ComplianceStringFilterList = v.InferOutput<typeof ComplianceStringFilterListSchema>

export const ComplianceResourceIdListSchema = v.pipe(
  v.pipe(v.array(ComplianceResourceIdSchema), v.minLength(1)),
  v.metadata({ ref: 'ComplianceResourceIdList' }),
)

export type ComplianceResourceIdList = v.InferOutput<typeof ComplianceResourceIdListSchema>

export const ComplianceResourceTypeListSchema = v.pipe(
  v.pipe(v.array(ComplianceResourceTypeSchema), v.minLength(1)),
  v.metadata({ ref: 'ComplianceResourceTypeList' }),
)

export type ComplianceResourceTypeList = v.InferOutput<typeof ComplianceResourceTypeListSchema>

export const ListComplianceItemsRequestSchema = v.pipe(
  v.partial(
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
          v.description(
            'A token to start the list. Use this token to get the next set of results. ',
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
  ),
  v.metadata({ ref: 'ListComplianceItemsRequest' }),
)

export type ListComplianceItemsRequest = v.InferOutput<typeof ListComplianceItemsRequestSchema>

export const ComplianceSummaryCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'ComplianceSummaryCount' }),
)

export type ComplianceSummaryCount = v.InferOutput<typeof ComplianceSummaryCountSchema>

export const SeveritySummarySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SeveritySummary' }),
)

export type SeveritySummary = v.InferOutput<typeof SeveritySummarySchema>

export const CompliantSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CompliantCount: v.intersect([
          ComplianceSummaryCountSchema,
          v.pipe(v.any(), v.description('The total number of resources that are compliant.')),
        ]),
        SeveritySummary: v.intersect([
          SeveritySummarySchema,
          v.pipe(
            v.any(),
            v.description('A summary of the compliance severity by compliance type.'),
          ),
        ]),
      }),
    ),
    v.description(
      'A summary of resources that are compliant. The summary is organized according to the resource count for each compliance type.',
    ),
  ),
  v.metadata({ ref: 'CompliantSummary' }),
)

export type CompliantSummary = v.InferOutput<typeof CompliantSummarySchema>

export const NonCompliantSummarySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'NonCompliantSummary' }),
)

export type NonCompliantSummary = v.InferOutput<typeof NonCompliantSummarySchema>

export const ComplianceSummaryItemSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ComplianceSummaryItem' }),
)

export type ComplianceSummaryItem = v.InferOutput<typeof ComplianceSummaryItemSchema>

export const ComplianceSummaryItemListSchema = v.pipe(
  v.array(ComplianceSummaryItemSchema),
  v.metadata({ ref: 'ComplianceSummaryItemList' }),
)

export type ComplianceSummaryItemList = v.InferOutput<typeof ComplianceSummaryItemListSchema>

export const ListComplianceSummariesResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListComplianceSummariesResult' }),
)

export type ListComplianceSummariesResult = v.InferOutput<
  typeof ListComplianceSummariesResultSchema
>

export const ListComplianceSummariesRequestSchema = v.pipe(
  v.partial(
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
          v.description(
            'A token to start the list. Use this token to get the next set of results. ',
          ),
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
  ),
  v.metadata({ ref: 'ListComplianceSummariesRequest' }),
)

export type ListComplianceSummariesRequest = v.InferOutput<
  typeof ListComplianceSummariesRequestSchema
>

export const DocumentReviewCommentTypeSchema = v.pipe(
  v.literal('Comment'),
  v.metadata({ ref: 'DocumentReviewCommentType' }),
)

export type DocumentReviewCommentType = v.InferOutput<typeof DocumentReviewCommentTypeSchema>

export const DocumentReviewCommentSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(?!\s*$).+/), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'DocumentReviewComment' }),
)

export type DocumentReviewComment = v.InferOutput<typeof DocumentReviewCommentSchema>

export const DocumentReviewCommentSourceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DocumentReviewCommentSource' }),
)

export type DocumentReviewCommentSource = v.InferOutput<typeof DocumentReviewCommentSourceSchema>

export const DocumentReviewCommentListSchema = v.pipe(
  v.pipe(v.array(DocumentReviewCommentSourceSchema), v.minLength(0), v.maxLength(1)),
  v.metadata({ ref: 'DocumentReviewCommentList' }),
)

export type DocumentReviewCommentList = v.InferOutput<typeof DocumentReviewCommentListSchema>

export const DocumentReviewerResponseSourceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DocumentReviewerResponseSource' }),
)

export type DocumentReviewerResponseSource = v.InferOutput<
  typeof DocumentReviewerResponseSourceSchema
>

export const DocumentReviewerResponseListSchema = v.pipe(
  v.array(DocumentReviewerResponseSourceSchema),
  v.metadata({ ref: 'DocumentReviewerResponseList' }),
)

export type DocumentReviewerResponseList = v.InferOutput<typeof DocumentReviewerResponseListSchema>

export const DocumentMetadataResponseInfoSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DocumentMetadataResponseInfo' }),
)

export type DocumentMetadataResponseInfo = v.InferOutput<typeof DocumentMetadataResponseInfoSchema>

export const ListDocumentMetadataHistoryResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListDocumentMetadataHistoryResponse' }),
)

export type ListDocumentMetadataHistoryResponse = v.InferOutput<
  typeof ListDocumentMetadataHistoryResponseSchema
>

export const DocumentMetadataEnumSchema = v.pipe(
  v.literal('DocumentReviews'),
  v.metadata({ ref: 'DocumentMetadataEnum' }),
)

export type DocumentMetadataEnum = v.InferOutput<typeof DocumentMetadataEnumSchema>

export const ListDocumentMetadataHistoryRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ListDocumentMetadataHistoryRequest' }),
)

export type ListDocumentMetadataHistoryRequest = v.InferOutput<
  typeof ListDocumentMetadataHistoryRequestSchema
>

export const DocumentVersionInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          DocumentNameSchema,
          v.pipe(v.any(), v.description('The document name.')),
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
  ),
  v.metadata({ ref: 'DocumentVersionInfo' }),
)

export type DocumentVersionInfo = v.InferOutput<typeof DocumentVersionInfoSchema>

export const DocumentVersionListSchema = v.pipe(
  v.pipe(v.array(DocumentVersionInfoSchema), v.minLength(1)),
  v.metadata({ ref: 'DocumentVersionList' }),
)

export type DocumentVersionList = v.InferOutput<typeof DocumentVersionListSchema>

export const ListDocumentVersionsResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListDocumentVersionsResult' }),
)

export type ListDocumentVersionsResult = v.InferOutput<typeof ListDocumentVersionsResultSchema>

export const ListDocumentVersionsRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ListDocumentVersionsRequest' }),
)

export type ListDocumentVersionsRequest = v.InferOutput<typeof ListDocumentVersionsRequestSchema>

export const DocumentIdentifierSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DocumentIdentifier' }),
)

export type DocumentIdentifier = v.InferOutput<typeof DocumentIdentifierSchema>

export const DocumentIdentifierListSchema = v.pipe(
  v.array(DocumentIdentifierSchema),
  v.metadata({ ref: 'DocumentIdentifierList' }),
)

export type DocumentIdentifierList = v.InferOutput<typeof DocumentIdentifierListSchema>

export const ListDocumentsResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListDocumentsResult' }),
)

export type ListDocumentsResult = v.InferOutput<typeof ListDocumentsResultSchema>

export const DocumentFilterKeySchema = v.pipe(
  v.picklist(['Name', 'Owner', 'PlatformTypes', 'DocumentType']),
  v.metadata({ ref: 'DocumentFilterKey' }),
)

export type DocumentFilterKey = v.InferOutput<typeof DocumentFilterKeySchema>

export const DocumentFilterValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1)),
  v.metadata({ ref: 'DocumentFilterValue' }),
)

export type DocumentFilterValue = v.InferOutput<typeof DocumentFilterValueSchema>

export const DocumentFilterSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DocumentFilter' }),
)

export type DocumentFilter = v.InferOutput<typeof DocumentFilterSchema>

export const DocumentFilterListSchema = v.pipe(
  v.pipe(v.array(DocumentFilterSchema), v.minLength(1)),
  v.metadata({ ref: 'DocumentFilterList' }),
)

export type DocumentFilterList = v.InferOutput<typeof DocumentFilterListSchema>

export const DocumentKeyValuesFilterKeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'DocumentKeyValuesFilterKey' }),
)

export type DocumentKeyValuesFilterKey = v.InferOutput<typeof DocumentKeyValuesFilterKeySchema>

export const DocumentKeyValuesFilterValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'DocumentKeyValuesFilterValue' }),
)

export type DocumentKeyValuesFilterValue = v.InferOutput<typeof DocumentKeyValuesFilterValueSchema>

export const DocumentKeyValuesFilterValuesSchema = v.pipe(
  v.array(DocumentKeyValuesFilterValueSchema),
  v.metadata({ ref: 'DocumentKeyValuesFilterValues' }),
)

export type DocumentKeyValuesFilterValues = v.InferOutput<
  typeof DocumentKeyValuesFilterValuesSchema
>

export const DocumentKeyValuesFilterSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DocumentKeyValuesFilter' }),
)

export type DocumentKeyValuesFilter = v.InferOutput<typeof DocumentKeyValuesFilterSchema>

export const DocumentKeyValuesFilterListSchema = v.pipe(
  v.pipe(v.array(DocumentKeyValuesFilterSchema), v.minLength(0), v.maxLength(6)),
  v.metadata({ ref: 'DocumentKeyValuesFilterList' }),
)

export type DocumentKeyValuesFilterList = v.InferOutput<typeof DocumentKeyValuesFilterListSchema>

export const ListDocumentsRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListDocumentsRequest' }),
)

export type ListDocumentsRequest = v.InferOutput<typeof ListDocumentsRequestSchema>

export const ListInventoryEntriesResultSchema = v.pipe(
  v.partial(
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
          v.description(
            'The time that inventory information was collected for the managed node(s).',
          ),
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
  ),
  v.metadata({ ref: 'ListInventoryEntriesResult' }),
)

export type ListInventoryEntriesResult = v.InferOutput<typeof ListInventoryEntriesResultSchema>

export const ListInventoryEntriesRequestSchema = v.pipe(
  v.object({
    InstanceId: v.intersect([
      InstanceIdSchema,
      v.pipe(
        v.any(),
        v.description('The managed node ID for which you want inventory information.'),
      ),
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
  }),
  v.metadata({ ref: 'ListInventoryEntriesRequest' }),
)

export type ListInventoryEntriesRequest = v.InferOutput<typeof ListInventoryEntriesRequestSchema>

export const OpsItemIdentitySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'OpsItemIdentity' }),
)

export type OpsItemIdentity = v.InferOutput<typeof OpsItemIdentitySchema>

export const OpsItemEventSummarySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'OpsItemEventSummary' }),
)

export type OpsItemEventSummary = v.InferOutput<typeof OpsItemEventSummarySchema>

export const OpsItemEventSummariesSchema = v.pipe(
  v.array(OpsItemEventSummarySchema),
  v.metadata({ ref: 'OpsItemEventSummaries' }),
)

export type OpsItemEventSummaries = v.InferOutput<typeof OpsItemEventSummariesSchema>

export const ListOpsItemEventsResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListOpsItemEventsResponse' }),
)

export type ListOpsItemEventsResponse = v.InferOutput<typeof ListOpsItemEventsResponseSchema>

export const OpsItemEventFilterKeySchema = v.pipe(
  v.literal('OpsItemId'),
  v.metadata({ ref: 'OpsItemEventFilterKey' }),
)

export type OpsItemEventFilterKey = v.InferOutput<typeof OpsItemEventFilterKeySchema>

export const OpsItemEventFilterValueSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(oi)-[0-9a-f]{12}$/), v.minCodePoints(1), v.maxCodePoints(15)),
  v.metadata({ ref: 'OpsItemEventFilterValue' }),
)

export type OpsItemEventFilterValue = v.InferOutput<typeof OpsItemEventFilterValueSchema>

export const OpsItemEventFilterValuesSchema = v.pipe(
  v.array(OpsItemEventFilterValueSchema),
  v.metadata({ ref: 'OpsItemEventFilterValues' }),
)

export type OpsItemEventFilterValues = v.InferOutput<typeof OpsItemEventFilterValuesSchema>

export const OpsItemEventFilterOperatorSchema = v.pipe(
  v.literal('Equal'),
  v.metadata({ ref: 'OpsItemEventFilterOperator' }),
)

export type OpsItemEventFilterOperator = v.InferOutput<typeof OpsItemEventFilterOperatorSchema>

export const OpsItemEventFilterSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'OpsItemEventFilter' }),
)

export type OpsItemEventFilter = v.InferOutput<typeof OpsItemEventFilterSchema>

export const OpsItemEventFiltersSchema = v.pipe(
  v.array(OpsItemEventFilterSchema),
  v.metadata({ ref: 'OpsItemEventFilters' }),
)

export type OpsItemEventFilters = v.InferOutput<typeof OpsItemEventFiltersSchema>

export const OpsItemEventMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
  v.metadata({ ref: 'OpsItemEventMaxResults' }),
)

export type OpsItemEventMaxResults = v.InferOutput<typeof OpsItemEventMaxResultsSchema>

export const ListOpsItemEventsRequestSchema = v.pipe(
  v.partial(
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
          v.description(
            'A token to start the list. Use this token to get the next set of results. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListOpsItemEventsRequest' }),
)

export type ListOpsItemEventsRequest = v.InferOutput<typeof ListOpsItemEventsRequestSchema>

export const OpsItemRelatedItemSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        OpsItemId: v.intersect([
          OpsItemIdSchema,
          v.pipe(v.any(), v.description('The OpsItem ID.')),
        ]),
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
  ),
  v.metadata({ ref: 'OpsItemRelatedItemSummary' }),
)

export type OpsItemRelatedItemSummary = v.InferOutput<typeof OpsItemRelatedItemSummarySchema>

export const OpsItemRelatedItemSummariesSchema = v.pipe(
  v.array(OpsItemRelatedItemSummarySchema),
  v.metadata({ ref: 'OpsItemRelatedItemSummaries' }),
)

export type OpsItemRelatedItemSummaries = v.InferOutput<typeof OpsItemRelatedItemSummariesSchema>

export const ListOpsItemRelatedItemsResponseSchema = v.pipe(
  v.partial(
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
        v.pipe(
          v.any(),
          v.description('A list of related-item resources for the specified OpsItem.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListOpsItemRelatedItemsResponse' }),
)

export type ListOpsItemRelatedItemsResponse = v.InferOutput<
  typeof ListOpsItemRelatedItemsResponseSchema
>

export const OpsItemRelatedItemsFilterKeySchema = v.pipe(
  v.picklist(['ResourceType', 'AssociationId', 'ResourceUri']),
  v.metadata({ ref: 'OpsItemRelatedItemsFilterKey' }),
)

export type OpsItemRelatedItemsFilterKey = v.InferOutput<typeof OpsItemRelatedItemsFilterKeySchema>

export const OpsItemRelatedItemsFilterValueSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'OpsItemRelatedItemsFilterValue' }),
)

export type OpsItemRelatedItemsFilterValue = v.InferOutput<
  typeof OpsItemRelatedItemsFilterValueSchema
>

export const OpsItemRelatedItemsFilterValuesSchema = v.pipe(
  v.array(OpsItemRelatedItemsFilterValueSchema),
  v.metadata({ ref: 'OpsItemRelatedItemsFilterValues' }),
)

export type OpsItemRelatedItemsFilterValues = v.InferOutput<
  typeof OpsItemRelatedItemsFilterValuesSchema
>

export const OpsItemRelatedItemsFilterOperatorSchema = v.pipe(
  v.literal('Equal'),
  v.metadata({ ref: 'OpsItemRelatedItemsFilterOperator' }),
)

export type OpsItemRelatedItemsFilterOperator = v.InferOutput<
  typeof OpsItemRelatedItemsFilterOperatorSchema
>

export const OpsItemRelatedItemsFilterSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'OpsItemRelatedItemsFilter' }),
)

export type OpsItemRelatedItemsFilter = v.InferOutput<typeof OpsItemRelatedItemsFilterSchema>

export const OpsItemRelatedItemsFiltersSchema = v.pipe(
  v.array(OpsItemRelatedItemsFilterSchema),
  v.metadata({ ref: 'OpsItemRelatedItemsFilters' }),
)

export type OpsItemRelatedItemsFilters = v.InferOutput<typeof OpsItemRelatedItemsFiltersSchema>

export const OpsItemRelatedItemsMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
  v.metadata({ ref: 'OpsItemRelatedItemsMaxResults' }),
)

export type OpsItemRelatedItemsMaxResults = v.InferOutput<
  typeof OpsItemRelatedItemsMaxResultsSchema
>

export const ListOpsItemRelatedItemsRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListOpsItemRelatedItemsRequest' }),
)

export type ListOpsItemRelatedItemsRequest = v.InferOutput<
  typeof ListOpsItemRelatedItemsRequestSchema
>

export const OpsMetadataSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'OpsMetadata' }),
)

export type OpsMetadata = v.InferOutput<typeof OpsMetadataSchema>

export const OpsMetadataListSchema = v.pipe(
  v.pipe(v.array(OpsMetadataSchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'OpsMetadataList' }),
)

export type OpsMetadataList = v.InferOutput<typeof OpsMetadataListSchema>

export const ListOpsMetadataResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListOpsMetadataResult' }),
)

export type ListOpsMetadataResult = v.InferOutput<typeof ListOpsMetadataResultSchema>

export const OpsMetadataFilterKeySchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(?!\s*$).+/), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'OpsMetadataFilterKey' }),
)

export type OpsMetadataFilterKey = v.InferOutput<typeof OpsMetadataFilterKeySchema>

export const OpsMetadataFilterValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'OpsMetadataFilterValue' }),
)

export type OpsMetadataFilterValue = v.InferOutput<typeof OpsMetadataFilterValueSchema>

export const OpsMetadataFilterValueListSchema = v.pipe(
  v.pipe(v.array(OpsMetadataFilterValueSchema), v.minLength(1), v.maxLength(10)),
  v.metadata({ ref: 'OpsMetadataFilterValueList' }),
)

export type OpsMetadataFilterValueList = v.InferOutput<typeof OpsMetadataFilterValueListSchema>

export const OpsMetadataFilterSchema = v.pipe(
  v.pipe(
    v.object({
      Key: v.intersect([
        OpsMetadataFilterKeySchema,
        v.pipe(v.any(), v.description('A filter key.')),
      ]),
      Values: v.intersect([
        OpsMetadataFilterValueListSchema,
        v.pipe(v.any(), v.description('A filter value.')),
      ]),
    }),
    v.description('A filter to limit the number of OpsMetadata objects displayed.'),
  ),
  v.metadata({ ref: 'OpsMetadataFilter' }),
)

export type OpsMetadataFilter = v.InferOutput<typeof OpsMetadataFilterSchema>

export const OpsMetadataFilterListSchema = v.pipe(
  v.pipe(v.array(OpsMetadataFilterSchema), v.minLength(0), v.maxLength(10)),
  v.metadata({ ref: 'OpsMetadataFilterList' }),
)

export type OpsMetadataFilterList = v.InferOutput<typeof OpsMetadataFilterListSchema>

export const ListOpsMetadataMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
  v.metadata({ ref: 'ListOpsMetadataMaxResults' }),
)

export type ListOpsMetadataMaxResults = v.InferOutput<typeof ListOpsMetadataMaxResultsSchema>

export const ListOpsMetadataRequestSchema = v.pipe(
  v.partial(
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
          v.description(
            'A token to start the list. Use this token to get the next set of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListOpsMetadataRequest' }),
)

export type ListOpsMetadataRequest = v.InferOutput<typeof ListOpsMetadataRequestSchema>

export const ResourceComplianceSummaryItemSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ResourceComplianceSummaryItem' }),
)

export type ResourceComplianceSummaryItem = v.InferOutput<
  typeof ResourceComplianceSummaryItemSchema
>

export const ResourceComplianceSummaryItemListSchema = v.pipe(
  v.array(ResourceComplianceSummaryItemSchema),
  v.metadata({ ref: 'ResourceComplianceSummaryItemList' }),
)

export type ResourceComplianceSummaryItemList = v.InferOutput<
  typeof ResourceComplianceSummaryItemListSchema
>

export const ListResourceComplianceSummariesResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListResourceComplianceSummariesResult' }),
)

export type ListResourceComplianceSummariesResult = v.InferOutput<
  typeof ListResourceComplianceSummariesResultSchema
>

export const ListResourceComplianceSummariesRequestSchema = v.pipe(
  v.partial(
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
          v.description(
            'A token to start the list. Use this token to get the next set of results. ',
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
  ),
  v.metadata({ ref: 'ListResourceComplianceSummariesRequest' }),
)

export type ListResourceComplianceSummariesRequest = v.InferOutput<
  typeof ListResourceComplianceSummariesRequestSchema
>

export const ResourceDataSyncStateSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'ResourceDataSyncState' }),
)

export type ResourceDataSyncState = v.InferOutput<typeof ResourceDataSyncStateSchema>

export const ResourceDataSyncSourceWithStateSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ResourceDataSyncSourceWithState' }),
)

export type ResourceDataSyncSourceWithState = v.InferOutput<
  typeof ResourceDataSyncSourceWithStateSchema
>

export const LastResourceDataSyncTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'LastResourceDataSyncTime' }),
)

export type LastResourceDataSyncTime = v.InferOutput<typeof LastResourceDataSyncTimeSchema>

export const LastSuccessfulResourceDataSyncTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'LastSuccessfulResourceDataSyncTime' }),
)

export type LastSuccessfulResourceDataSyncTime = v.InferOutput<
  typeof LastSuccessfulResourceDataSyncTimeSchema
>

export const ResourceDataSyncLastModifiedTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'ResourceDataSyncLastModifiedTime' }),
)

export type ResourceDataSyncLastModifiedTime = v.InferOutput<
  typeof ResourceDataSyncLastModifiedTimeSchema
>

export const LastResourceDataSyncStatusSchema = v.pipe(
  v.picklist(['Successful', 'Failed', 'InProgress']),
  v.metadata({ ref: 'LastResourceDataSyncStatus' }),
)

export type LastResourceDataSyncStatus = v.InferOutput<typeof LastResourceDataSyncStatusSchema>

export const ResourceDataSyncCreatedTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'ResourceDataSyncCreatedTime' }),
)

export type ResourceDataSyncCreatedTime = v.InferOutput<typeof ResourceDataSyncCreatedTimeSchema>

export const LastResourceDataSyncMessageSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'LastResourceDataSyncMessage' }),
)

export type LastResourceDataSyncMessage = v.InferOutput<typeof LastResourceDataSyncMessageSchema>

export const ResourceDataSyncItemSchema = v.pipe(
  v.pipe(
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
          v.pipe(
            v.any(),
            v.description('The last time the configuration attempted to sync (UTC).'),
          ),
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
  ),
  v.metadata({ ref: 'ResourceDataSyncItem' }),
)

export type ResourceDataSyncItem = v.InferOutput<typeof ResourceDataSyncItemSchema>

export const ResourceDataSyncItemListSchema = v.pipe(
  v.array(ResourceDataSyncItemSchema),
  v.metadata({ ref: 'ResourceDataSyncItemList' }),
)

export type ResourceDataSyncItemList = v.InferOutput<typeof ResourceDataSyncItemListSchema>

export const ListResourceDataSyncResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListResourceDataSyncResult' }),
)

export type ListResourceDataSyncResult = v.InferOutput<typeof ListResourceDataSyncResultSchema>

export const ListResourceDataSyncRequestSchema = v.pipe(
  v.partial(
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
          v.description(
            'A token to start the list. Use this token to get the next set of results. ',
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
  ),
  v.metadata({ ref: 'ListResourceDataSyncRequest' }),
)

export type ListResourceDataSyncRequest = v.InferOutput<typeof ListResourceDataSyncRequestSchema>

export const ListTagsForResourceResultSchema = v.pipe(
  v.partial(
    v.object({
      TagList: v.intersect([TagListSchema, v.pipe(v.any(), v.description('A list of tags.'))]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceResult' }),
)

export type ListTagsForResourceResult = v.InferOutput<typeof ListTagsForResourceResultSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.object({
    ResourceType: v.intersect([
      ResourceTypeForTaggingSchema,
      v.pipe(v.any(), v.description('Returns a list of tags for a specific resource type.')),
    ]),
    ResourceId: v.intersect([
      ResourceIdSchema,
      v.pipe(v.any(), v.description('The resource ID for which you want to see a list of tags.')),
    ]),
  }),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const ModifyDocumentPermissionResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ModifyDocumentPermissionResponse' }),
)

export type ModifyDocumentPermissionResponse = v.InferOutput<
  typeof ModifyDocumentPermissionResponseSchema
>

export const ModifyDocumentPermissionRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ModifyDocumentPermissionRequest' }),
)

export type ModifyDocumentPermissionRequest = v.InferOutput<
  typeof ModifyDocumentPermissionRequestSchema
>

export const DocumentPermissionLimitSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DocumentPermissionLimit' }),
)

export type DocumentPermissionLimit = v.InferOutput<typeof DocumentPermissionLimitSchema>

export const PutComplianceItemsResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'PutComplianceItemsResult' }),
)

export type PutComplianceItemsResult = v.InferOutput<typeof PutComplianceItemsResultSchema>

export const ComplianceItemEntrySchema = v.pipe(
  v.pipe(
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
          v.pipe(
            v.any(),
            v.description('A "Key": "Value" tag combination for the compliance item.'),
          ),
        ]),
      ),
    }),
    v.description('Information about a compliance item.'),
  ),
  v.metadata({ ref: 'ComplianceItemEntry' }),
)

export type ComplianceItemEntry = v.InferOutput<typeof ComplianceItemEntrySchema>

export const ComplianceItemEntryListSchema = v.pipe(
  v.pipe(v.array(ComplianceItemEntrySchema), v.minLength(0), v.maxLength(10000)),
  v.metadata({ ref: 'ComplianceItemEntryList' }),
)

export type ComplianceItemEntryList = v.InferOutput<typeof ComplianceItemEntryListSchema>

export const ComplianceItemContentHashSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'ComplianceItemContentHash' }),
)

export type ComplianceItemContentHash = v.InferOutput<typeof ComplianceItemContentHashSchema>

export const ComplianceUploadTypeSchema = v.pipe(
  v.picklist(['COMPLETE', 'PARTIAL']),
  v.metadata({ ref: 'ComplianceUploadType' }),
)

export type ComplianceUploadType = v.InferOutput<typeof ComplianceUploadTypeSchema>

export const PutComplianceItemsRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PutComplianceItemsRequest' }),
)

export type PutComplianceItemsRequest = v.InferOutput<typeof PutComplianceItemsRequestSchema>

export const InvalidItemContentExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidItemContentException' }),
)

export type InvalidItemContentException = v.InferOutput<typeof InvalidItemContentExceptionSchema>

export const TotalSizeLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TotalSizeLimitExceededException' }),
)

export type TotalSizeLimitExceededException = v.InferOutput<
  typeof TotalSizeLimitExceededExceptionSchema
>

export const ItemSizeLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ItemSizeLimitExceededException' }),
)

export type ItemSizeLimitExceededException = v.InferOutput<
  typeof ItemSizeLimitExceededExceptionSchema
>

export const ComplianceTypeCountLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ComplianceTypeCountLimitExceededException' }),
)

export type ComplianceTypeCountLimitExceededException = v.InferOutput<
  typeof ComplianceTypeCountLimitExceededExceptionSchema
>

export const PutInventoryMessageSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'PutInventoryMessage' }),
)

export type PutInventoryMessage = v.InferOutput<typeof PutInventoryMessageSchema>

export const PutInventoryResultSchema = v.pipe(
  v.partial(
    v.object({
      Message: v.intersect([
        PutInventoryMessageSchema,
        v.pipe(v.any(), v.description('Information about the request.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutInventoryResult' }),
)

export type PutInventoryResult = v.InferOutput<typeof PutInventoryResultSchema>

export const InventoryItemContentContextSchema = v.pipe(
  v.record(v.string(), AttributeValueSchema),
  v.metadata({ ref: 'InventoryItemContentContext' }),
)

export type InventoryItemContentContext = v.InferOutput<typeof InventoryItemContentContextSchema>

export const InventoryItemSchema = v.pipe(
  v.pipe(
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
    v.description(
      'Information collected from managed nodes based on your inventory policy document',
    ),
  ),
  v.metadata({ ref: 'InventoryItem' }),
)

export type InventoryItem = v.InferOutput<typeof InventoryItemSchema>

export const InventoryItemListSchema = v.pipe(
  v.pipe(v.array(InventoryItemSchema), v.minLength(1), v.maxLength(30)),
  v.metadata({ ref: 'InventoryItemList' }),
)

export type InventoryItemList = v.InferOutput<typeof InventoryItemListSchema>

export const PutInventoryRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PutInventoryRequest' }),
)

export type PutInventoryRequest = v.InferOutput<typeof PutInventoryRequestSchema>

export const ItemContentMismatchExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ItemContentMismatchException' }),
)

export type ItemContentMismatchException = v.InferOutput<typeof ItemContentMismatchExceptionSchema>

export const CustomSchemaCountLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CustomSchemaCountLimitExceededException' }),
)

export type CustomSchemaCountLimitExceededException = v.InferOutput<
  typeof CustomSchemaCountLimitExceededExceptionSchema
>

export const UnsupportedInventorySchemaVersionExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UnsupportedInventorySchemaVersionException' }),
)

export type UnsupportedInventorySchemaVersionException = v.InferOutput<
  typeof UnsupportedInventorySchemaVersionExceptionSchema
>

export const UnsupportedInventoryItemContextExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UnsupportedInventoryItemContextException' }),
)

export type UnsupportedInventoryItemContextException = v.InferOutput<
  typeof UnsupportedInventoryItemContextExceptionSchema
>

export const InvalidInventoryItemContextExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidInventoryItemContextException' }),
)

export type InvalidInventoryItemContextException = v.InferOutput<
  typeof InvalidInventoryItemContextExceptionSchema
>

export const SubTypeCountLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'SubTypeCountLimitExceededException' }),
)

export type SubTypeCountLimitExceededException = v.InferOutput<
  typeof SubTypeCountLimitExceededExceptionSchema
>

export const PutParameterResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PutParameterResult' }),
)

export type PutParameterResult = v.InferOutput<typeof PutParameterResultSchema>

export const ParameterPoliciesSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4096)),
  v.metadata({ ref: 'ParameterPolicies' }),
)

export type ParameterPolicies = v.InferOutput<typeof ParameterPoliciesSchema>

export const PutParameterRequestSchema = v.pipe(
  v.object({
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
          v.description(
            'Overwrite an existing parameter. The default value is <code>false</code>.',
          ),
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
  }),
  v.metadata({ ref: 'PutParameterRequest' }),
)

export type PutParameterRequest = v.InferOutput<typeof PutParameterRequestSchema>

export const ParameterLimitExceededSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ParameterLimitExceeded' }),
)

export type ParameterLimitExceeded = v.InferOutput<typeof ParameterLimitExceededSchema>

export const ParameterAlreadyExistsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ParameterAlreadyExists' }),
)

export type ParameterAlreadyExists = v.InferOutput<typeof ParameterAlreadyExistsSchema>

export const HierarchyLevelLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'HierarchyLevelLimitExceededException' }),
)

export type HierarchyLevelLimitExceededException = v.InferOutput<
  typeof HierarchyLevelLimitExceededExceptionSchema
>

export const HierarchyTypeMismatchExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'HierarchyTypeMismatchException' }),
)

export type HierarchyTypeMismatchException = v.InferOutput<
  typeof HierarchyTypeMismatchExceptionSchema
>

export const InvalidAllowedPatternExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidAllowedPatternException' }),
)

export type InvalidAllowedPatternException = v.InferOutput<
  typeof InvalidAllowedPatternExceptionSchema
>

export const ParameterMaxVersionLimitExceededSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ParameterMaxVersionLimitExceeded' }),
)

export type ParameterMaxVersionLimitExceeded = v.InferOutput<
  typeof ParameterMaxVersionLimitExceededSchema
>

export const ParameterPatternMismatchExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ParameterPatternMismatchException' }),
)

export type ParameterPatternMismatchException = v.InferOutput<
  typeof ParameterPatternMismatchExceptionSchema
>

export const UnsupportedParameterTypeSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UnsupportedParameterType' }),
)

export type UnsupportedParameterType = v.InferOutput<typeof UnsupportedParameterTypeSchema>

export const PoliciesLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'PoliciesLimitExceededException' }),
)

export type PoliciesLimitExceededException = v.InferOutput<
  typeof PoliciesLimitExceededExceptionSchema
>

export const InvalidPolicyTypeExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidPolicyTypeException' }),
)

export type InvalidPolicyTypeException = v.InferOutput<typeof InvalidPolicyTypeExceptionSchema>

export const InvalidPolicyAttributeExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidPolicyAttributeException' }),
)

export type InvalidPolicyAttributeException = v.InferOutput<
  typeof InvalidPolicyAttributeExceptionSchema
>

export const IncompatiblePolicyExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'IncompatiblePolicyException' }),
)

export type IncompatiblePolicyException = v.InferOutput<typeof IncompatiblePolicyExceptionSchema>

export const PutResourcePolicyResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PutResourcePolicyResponse' }),
)

export type PutResourcePolicyResponse = v.InferOutput<typeof PutResourcePolicyResponseSchema>

export const PutResourcePolicyRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PutResourcePolicyRequest' }),
)

export type PutResourcePolicyRequest = v.InferOutput<typeof PutResourcePolicyRequestSchema>

export const ResourcePolicyLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourcePolicyLimitExceededException' }),
)

export type ResourcePolicyLimitExceededException = v.InferOutput<
  typeof ResourcePolicyLimitExceededExceptionSchema
>

export const RegisterDefaultPatchBaselineResultSchema = v.pipe(
  v.partial(
    v.object({
      BaselineId: v.intersect([
        BaselineIdSchema,
        v.pipe(v.any(), v.description('The ID of the default patch baseline.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'RegisterDefaultPatchBaselineResult' }),
)

export type RegisterDefaultPatchBaselineResult = v.InferOutput<
  typeof RegisterDefaultPatchBaselineResultSchema
>

export const RegisterDefaultPatchBaselineRequestSchema = v.pipe(
  v.object({
    BaselineId: v.intersect([
      BaselineIdSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the patch baseline that should be the default patch baseline.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'RegisterDefaultPatchBaselineRequest' }),
)

export type RegisterDefaultPatchBaselineRequest = v.InferOutput<
  typeof RegisterDefaultPatchBaselineRequestSchema
>

export const RegisterPatchBaselineForPatchGroupResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'RegisterPatchBaselineForPatchGroupResult' }),
)

export type RegisterPatchBaselineForPatchGroupResult = v.InferOutput<
  typeof RegisterPatchBaselineForPatchGroupResultSchema
>

export const RegisterPatchBaselineForPatchGroupRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'RegisterPatchBaselineForPatchGroupRequest' }),
)

export type RegisterPatchBaselineForPatchGroupRequest = v.InferOutput<
  typeof RegisterPatchBaselineForPatchGroupRequestSchema
>

export const AlreadyExistsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AlreadyExistsException' }),
)

export type AlreadyExistsException = v.InferOutput<typeof AlreadyExistsExceptionSchema>

export const RegisterTargetWithMaintenanceWindowResultSchema = v.pipe(
  v.partial(
    v.object({
      WindowTargetId: v.intersect([
        MaintenanceWindowTargetIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the target definition in this maintenance window.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'RegisterTargetWithMaintenanceWindowResult' }),
)

export type RegisterTargetWithMaintenanceWindowResult = v.InferOutput<
  typeof RegisterTargetWithMaintenanceWindowResultSchema
>

export const RegisterTargetWithMaintenanceWindowRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'RegisterTargetWithMaintenanceWindowRequest' }),
)

export type RegisterTargetWithMaintenanceWindowRequest = v.InferOutput<
  typeof RegisterTargetWithMaintenanceWindowRequestSchema
>

export const RegisterTaskWithMaintenanceWindowResultSchema = v.pipe(
  v.partial(
    v.object({
      WindowTaskId: v.intersect([
        MaintenanceWindowTaskIdSchema,
        v.pipe(v.any(), v.description('The ID of the task in the maintenance window.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'RegisterTaskWithMaintenanceWindowResult' }),
)

export type RegisterTaskWithMaintenanceWindowResult = v.InferOutput<
  typeof RegisterTaskWithMaintenanceWindowResultSchema
>

export const RegisterTaskWithMaintenanceWindowRequestSchema = v.pipe(
  v.object({
    WindowId: v.intersect([
      MaintenanceWindowIdSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the maintenance window the task should be added to.'),
      ),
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
  }),
  v.metadata({ ref: 'RegisterTaskWithMaintenanceWindowRequest' }),
)

export type RegisterTaskWithMaintenanceWindowRequest = v.InferOutput<
  typeof RegisterTaskWithMaintenanceWindowRequestSchema
>

export const FeatureNotAvailableExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'FeatureNotAvailableException' }),
)

export type FeatureNotAvailableException = v.InferOutput<typeof FeatureNotAvailableExceptionSchema>

export const RemoveTagsFromResourceResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'RemoveTagsFromResourceResult' }),
)

export type RemoveTagsFromResourceResult = v.InferOutput<typeof RemoveTagsFromResourceResultSchema>

export const KeyListSchema = v.pipe(v.array(TagKeySchema), v.metadata({ ref: 'KeyList' }))

export type KeyList = v.InferOutput<typeof KeyListSchema>

export const RemoveTagsFromResourceRequestSchema = v.pipe(
  v.object({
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
      v.pipe(
        v.any(),
        v.description('Tag keys that you want to remove from the specified resource.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'RemoveTagsFromResourceRequest' }),
)

export type RemoveTagsFromResourceRequest = v.InferOutput<
  typeof RemoveTagsFromResourceRequestSchema
>

export const ResetServiceSettingResultSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ResetServiceSettingResult' }),
)

export type ResetServiceSettingResult = v.InferOutput<typeof ResetServiceSettingResultSchema>

export const ResetServiceSettingRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ResetServiceSettingRequest' }),
)

export type ResetServiceSettingRequest = v.InferOutput<typeof ResetServiceSettingRequestSchema>

export const TokenValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(300)),
  v.metadata({ ref: 'TokenValue' }),
)

export type TokenValue = v.InferOutput<typeof TokenValueSchema>

export const StreamUrlSchema = v.pipe(v.string(), v.metadata({ ref: 'StreamUrl' }))

export type StreamUrl = v.InferOutput<typeof StreamUrlSchema>

export const ResumeSessionResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ResumeSessionResponse' }),
)

export type ResumeSessionResponse = v.InferOutput<typeof ResumeSessionResponseSchema>

export const ResumeSessionRequestSchema = v.pipe(
  v.object({
    SessionId: v.intersect([
      SessionIdSchema,
      v.pipe(v.any(), v.description('The ID of the disconnected session to resume.')),
    ]),
  }),
  v.metadata({ ref: 'ResumeSessionRequest' }),
)

export type ResumeSessionRequest = v.InferOutput<typeof ResumeSessionRequestSchema>

export const SendAutomationSignalResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'SendAutomationSignalResult' }),
)

export type SendAutomationSignalResult = v.InferOutput<typeof SendAutomationSignalResultSchema>

export const SignalTypeSchema = v.pipe(
  v.picklist(['Approve', 'Reject', 'StartStep', 'StopStep', 'Resume']),
  v.metadata({ ref: 'SignalType' }),
)

export type SignalType = v.InferOutput<typeof SignalTypeSchema>

export const SendAutomationSignalRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'SendAutomationSignalRequest' }),
)

export type SendAutomationSignalRequest = v.InferOutput<typeof SendAutomationSignalRequestSchema>

export const AutomationStepNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AutomationStepNotFoundException' }),
)

export type AutomationStepNotFoundException = v.InferOutput<
  typeof AutomationStepNotFoundExceptionSchema
>

export const InvalidAutomationSignalExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidAutomationSignalException' }),
)

export type InvalidAutomationSignalException = v.InferOutput<
  typeof InvalidAutomationSignalExceptionSchema
>

export const SendCommandResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SendCommandResult' }),
)

export type SendCommandResult = v.InferOutput<typeof SendCommandResultSchema>

export const SendCommandRequestSchema = v.pipe(
  v.object({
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
          v.description(
            'The required and optional parameters specified in the document being run.',
          ),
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
  }),
  v.metadata({ ref: 'SendCommandRequest' }),
)

export type SendCommandRequest = v.InferOutput<typeof SendCommandRequestSchema>

export const InvalidOutputFolderSchema = v.pipe(v.any(), v.metadata({ ref: 'InvalidOutputFolder' }))

export type InvalidOutputFolder = v.InferOutput<typeof InvalidOutputFolderSchema>

export const InvalidRoleSchema = v.pipe(v.any(), v.metadata({ ref: 'InvalidRole' }))

export type InvalidRole = v.InferOutput<typeof InvalidRoleSchema>

export const InvalidNotificationConfigSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidNotificationConfig' }),
)

export type InvalidNotificationConfig = v.InferOutput<typeof InvalidNotificationConfigSchema>

export const StartAssociationsOnceResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'StartAssociationsOnceResult' }),
)

export type StartAssociationsOnceResult = v.InferOutput<typeof StartAssociationsOnceResultSchema>

export const AssociationIdListSchema = v.pipe(
  v.pipe(v.array(AssociationIdSchema), v.minLength(1), v.maxLength(10)),
  v.metadata({ ref: 'AssociationIdList' }),
)

export type AssociationIdList = v.InferOutput<typeof AssociationIdListSchema>

export const StartAssociationsOnceRequestSchema = v.pipe(
  v.object({
    AssociationIds: v.intersect([
      AssociationIdListSchema,
      v.pipe(
        v.any(),
        v.description('The association IDs that you want to run immediately and only one time.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'StartAssociationsOnceRequest' }),
)

export type StartAssociationsOnceRequest = v.InferOutput<typeof StartAssociationsOnceRequestSchema>

export const InvalidAssociationSchema = v.pipe(v.any(), v.metadata({ ref: 'InvalidAssociation' }))

export type InvalidAssociation = v.InferOutput<typeof InvalidAssociationSchema>

export const StartAutomationExecutionResultSchema = v.pipe(
  v.partial(
    v.object({
      AutomationExecutionId: v.intersect([
        AutomationExecutionIdSchema,
        v.pipe(v.any(), v.description('The unique ID of a newly scheduled automation execution.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartAutomationExecutionResult' }),
)

export type StartAutomationExecutionResult = v.InferOutput<
  typeof StartAutomationExecutionResultSchema
>

export const IdempotencyTokenSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/),
    v.codePoints(36),
  ),
  v.metadata({ ref: 'IdempotencyToken' }),
)

export type IdempotencyToken = v.InferOutput<typeof IdempotencyTokenSchema>

export const StartAutomationExecutionRequestSchema = v.pipe(
  v.object({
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
        v.pipe(
          v.any(),
          v.description('The CloudWatch alarm you want to apply to your automation.'),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'StartAutomationExecutionRequest' }),
)

export type StartAutomationExecutionRequest = v.InferOutput<
  typeof StartAutomationExecutionRequestSchema
>

export const AutomationDefinitionNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AutomationDefinitionNotFoundException' }),
)

export type AutomationDefinitionNotFoundException = v.InferOutput<
  typeof AutomationDefinitionNotFoundExceptionSchema
>

export const InvalidAutomationExecutionParametersExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidAutomationExecutionParametersException' }),
)

export type InvalidAutomationExecutionParametersException = v.InferOutput<
  typeof InvalidAutomationExecutionParametersExceptionSchema
>

export const AutomationExecutionLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AutomationExecutionLimitExceededException' }),
)

export type AutomationExecutionLimitExceededException = v.InferOutput<
  typeof AutomationExecutionLimitExceededExceptionSchema
>

export const AutomationDefinitionVersionNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AutomationDefinitionVersionNotFoundException' }),
)

export type AutomationDefinitionVersionNotFoundException = v.InferOutput<
  typeof AutomationDefinitionVersionNotFoundExceptionSchema
>

export const StartChangeRequestExecutionResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'StartChangeRequestExecutionResult' }),
)

export type StartChangeRequestExecutionResult = v.InferOutput<
  typeof StartChangeRequestExecutionResultSchema
>

export const ChangeDetailsValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32768)),
  v.metadata({ ref: 'ChangeDetailsValue' }),
)

export type ChangeDetailsValue = v.InferOutput<typeof ChangeDetailsValueSchema>

export const StartChangeRequestExecutionRequestSchema = v.pipe(
  v.object({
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
        v.description(
          'The name of the change template document to run during the runbook workflow.',
        ),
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
  }),
  v.metadata({ ref: 'StartChangeRequestExecutionRequest' }),
)

export type StartChangeRequestExecutionRequest = v.InferOutput<
  typeof StartChangeRequestExecutionRequestSchema
>

export const AutomationDefinitionNotApprovedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AutomationDefinitionNotApprovedException' }),
)

export type AutomationDefinitionNotApprovedException = v.InferOutput<
  typeof AutomationDefinitionNotApprovedExceptionSchema
>

export const StartSessionResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'StartSessionResponse' }),
)

export type StartSessionResponse = v.InferOutput<typeof StartSessionResponseSchema>

export const SessionManagerParameterValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65535)),
  v.metadata({ ref: 'SessionManagerParameterValue' }),
)

export type SessionManagerParameterValue = v.InferOutput<typeof SessionManagerParameterValueSchema>

export const SessionManagerParameterValueListSchema = v.pipe(
  v.array(SessionManagerParameterValueSchema),
  v.metadata({ ref: 'SessionManagerParameterValueList' }),
)

export type SessionManagerParameterValueList = v.InferOutput<
  typeof SessionManagerParameterValueListSchema
>

export const SessionManagerParametersSchema = v.pipe(
  v.record(v.string(), SessionManagerParameterValueListSchema),
  v.metadata({ ref: 'SessionManagerParameters' }),
)

export type SessionManagerParameters = v.InferOutput<typeof SessionManagerParametersSchema>

export const StartSessionRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'StartSessionRequest' }),
)

export type StartSessionRequest = v.InferOutput<typeof StartSessionRequestSchema>

export const TargetNotConnectedSchema = v.pipe(v.any(), v.metadata({ ref: 'TargetNotConnected' }))

export type TargetNotConnected = v.InferOutput<typeof TargetNotConnectedSchema>

export const StopAutomationExecutionResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'StopAutomationExecutionResult' }),
)

export type StopAutomationExecutionResult = v.InferOutput<
  typeof StopAutomationExecutionResultSchema
>

export const StopTypeSchema = v.pipe(
  v.picklist(['Complete', 'Cancel']),
  v.metadata({ ref: 'StopType' }),
)

export type StopType = v.InferOutput<typeof StopTypeSchema>

export const StopAutomationExecutionRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'StopAutomationExecutionRequest' }),
)

export type StopAutomationExecutionRequest = v.InferOutput<
  typeof StopAutomationExecutionRequestSchema
>

export const InvalidAutomationStatusUpdateExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidAutomationStatusUpdateException' }),
)

export type InvalidAutomationStatusUpdateException = v.InferOutput<
  typeof InvalidAutomationStatusUpdateExceptionSchema
>

export const TerminateSessionResponseSchema = v.pipe(
  v.partial(
    v.object({
      SessionId: v.intersect([
        SessionIdSchema,
        v.pipe(v.any(), v.description('The ID of the session that has been terminated.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'TerminateSessionResponse' }),
)

export type TerminateSessionResponse = v.InferOutput<typeof TerminateSessionResponseSchema>

export const TerminateSessionRequestSchema = v.pipe(
  v.object({
    SessionId: v.intersect([
      SessionIdSchema,
      v.pipe(v.any(), v.description('The ID of the session to terminate.')),
    ]),
  }),
  v.metadata({ ref: 'TerminateSessionRequest' }),
)

export type TerminateSessionRequest = v.InferOutput<typeof TerminateSessionRequestSchema>

export const UnlabelParameterVersionResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UnlabelParameterVersionResult' }),
)

export type UnlabelParameterVersionResult = v.InferOutput<
  typeof UnlabelParameterVersionResultSchema
>

export const UnlabelParameterVersionRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      PSParameterNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the parameter from which you want to delete one or more labels.',
        ),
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
  }),
  v.metadata({ ref: 'UnlabelParameterVersionRequest' }),
)

export type UnlabelParameterVersionRequest = v.InferOutput<
  typeof UnlabelParameterVersionRequestSchema
>

export const UpdateAssociationResultSchema = v.pipe(
  v.partial(
    v.object({
      AssociationDescription: v.intersect([
        AssociationDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the association that was updated.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateAssociationResult' }),
)

export type UpdateAssociationResult = v.InferOutput<typeof UpdateAssociationResultSchema>

export const UpdateAssociationRequestSchema = v.pipe(
  v.object({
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
      v.intersect([
        TargetsSchema,
        v.pipe(v.any(), v.description('The targets of the association.')),
      ]),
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
  }),
  v.metadata({ ref: 'UpdateAssociationRequest' }),
)

export type UpdateAssociationRequest = v.InferOutput<typeof UpdateAssociationRequestSchema>

export const InvalidUpdateSchema = v.pipe(v.any(), v.metadata({ ref: 'InvalidUpdate' }))

export type InvalidUpdate = v.InferOutput<typeof InvalidUpdateSchema>

export const AssociationVersionLimitExceededSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AssociationVersionLimitExceeded' }),
)

export type AssociationVersionLimitExceeded = v.InferOutput<
  typeof AssociationVersionLimitExceededSchema
>

export const UpdateAssociationStatusResultSchema = v.pipe(
  v.partial(
    v.object({
      AssociationDescription: v.intersect([
        AssociationDescriptionSchema,
        v.pipe(v.any(), v.description('Information about the association.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateAssociationStatusResult' }),
)

export type UpdateAssociationStatusResult = v.InferOutput<
  typeof UpdateAssociationStatusResultSchema
>

export const UpdateAssociationStatusRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'UpdateAssociationStatusRequest' }),
)

export type UpdateAssociationStatusRequest = v.InferOutput<
  typeof UpdateAssociationStatusRequestSchema
>

export const StatusUnchangedSchema = v.pipe(v.any(), v.metadata({ ref: 'StatusUnchanged' }))

export type StatusUnchanged = v.InferOutput<typeof StatusUnchangedSchema>

export const UpdateDocumentResultSchema = v.pipe(
  v.partial(
    v.object({
      DocumentDescription: v.intersect([
        DocumentDescriptionSchema,
        v.pipe(v.any(), v.description('A description of the document that was updated.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateDocumentResult' }),
)

export type UpdateDocumentResult = v.InferOutput<typeof UpdateDocumentResultSchema>

export const UpdateDocumentRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'UpdateDocumentRequest' }),
)

export type UpdateDocumentRequest = v.InferOutput<typeof UpdateDocumentRequestSchema>

export const DocumentVersionLimitExceededSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DocumentVersionLimitExceeded' }),
)

export type DocumentVersionLimitExceeded = v.InferOutput<typeof DocumentVersionLimitExceededSchema>

export const DuplicateDocumentContentSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DuplicateDocumentContent' }),
)

export type DuplicateDocumentContent = v.InferOutput<typeof DuplicateDocumentContentSchema>

export const DuplicateDocumentVersionNameSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DuplicateDocumentVersionName' }),
)

export type DuplicateDocumentVersionName = v.InferOutput<typeof DuplicateDocumentVersionNameSchema>

export const DocumentDefaultVersionDescriptionSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DocumentDefaultVersionDescription' }),
)

export type DocumentDefaultVersionDescription = v.InferOutput<
  typeof DocumentDefaultVersionDescriptionSchema
>

export const UpdateDocumentDefaultVersionResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UpdateDocumentDefaultVersionResult' }),
)

export type UpdateDocumentDefaultVersionResult = v.InferOutput<
  typeof UpdateDocumentDefaultVersionResultSchema
>

export const DocumentVersionNumberSchema = v.pipe(
  v.pipe(v.string(), v.regex(/(^[1-9][0-9]*$)/)),
  v.metadata({ ref: 'DocumentVersionNumber' }),
)

export type DocumentVersionNumber = v.InferOutput<typeof DocumentVersionNumberSchema>

export const UpdateDocumentDefaultVersionRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'UpdateDocumentDefaultVersionRequest' }),
)

export type UpdateDocumentDefaultVersionRequest = v.InferOutput<
  typeof UpdateDocumentDefaultVersionRequestSchema
>

export const UpdateDocumentMetadataResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateDocumentMetadataResponse' }),
)

export type UpdateDocumentMetadataResponse = v.InferOutput<
  typeof UpdateDocumentMetadataResponseSchema
>

export const DocumentReviewActionSchema = v.pipe(
  v.picklist(['SendForReview', 'UpdateReview', 'Approve', 'Reject']),
  v.metadata({ ref: 'DocumentReviewAction' }),
)

export type DocumentReviewAction = v.InferOutput<typeof DocumentReviewActionSchema>

export const DocumentReviewsSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DocumentReviews' }),
)

export type DocumentReviews = v.InferOutput<typeof DocumentReviewsSchema>

export const UpdateDocumentMetadataRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'UpdateDocumentMetadataRequest' }),
)

export type UpdateDocumentMetadataRequest = v.InferOutput<
  typeof UpdateDocumentMetadataRequestSchema
>

export const UpdateMaintenanceWindowResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UpdateMaintenanceWindowResult' }),
)

export type UpdateMaintenanceWindowResult = v.InferOutput<
  typeof UpdateMaintenanceWindowResultSchema
>

export const UpdateMaintenanceWindowRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'UpdateMaintenanceWindowRequest' }),
)

export type UpdateMaintenanceWindowRequest = v.InferOutput<
  typeof UpdateMaintenanceWindowRequestSchema
>

export const UpdateMaintenanceWindowTargetResultSchema = v.pipe(
  v.partial(
    v.object({
      WindowId: v.intersect([
        MaintenanceWindowIdSchema,
        v.pipe(
          v.any(),
          v.description('The maintenance window ID specified in the update request.'),
        ),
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
  ),
  v.metadata({ ref: 'UpdateMaintenanceWindowTargetResult' }),
)

export type UpdateMaintenanceWindowTargetResult = v.InferOutput<
  typeof UpdateMaintenanceWindowTargetResultSchema
>

export const UpdateMaintenanceWindowTargetRequestSchema = v.pipe(
  v.object({
    WindowId: v.intersect([
      MaintenanceWindowIdSchema,
      v.pipe(v.any(), v.description('The maintenance window ID with which to modify the target.')),
    ]),
    WindowTargetId: v.intersect([
      MaintenanceWindowTargetIdSchema,
      v.pipe(v.any(), v.description('The target ID to modify.')),
    ]),
    Targets: v.optional(
      v.intersect([
        TargetsSchema,
        v.pipe(v.any(), v.description('The targets to add or replace.')),
      ]),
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
  }),
  v.metadata({ ref: 'UpdateMaintenanceWindowTargetRequest' }),
)

export type UpdateMaintenanceWindowTargetRequest = v.InferOutput<
  typeof UpdateMaintenanceWindowTargetRequestSchema
>

export const UpdateMaintenanceWindowTaskResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UpdateMaintenanceWindowTaskResult' }),
)

export type UpdateMaintenanceWindowTaskResult = v.InferOutput<
  typeof UpdateMaintenanceWindowTaskResultSchema
>

export const UpdateMaintenanceWindowTaskRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'UpdateMaintenanceWindowTaskRequest' }),
)

export type UpdateMaintenanceWindowTaskRequest = v.InferOutput<
  typeof UpdateMaintenanceWindowTaskRequestSchema
>

export const UpdateManagedInstanceRoleResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateManagedInstanceRoleResult' }),
)

export type UpdateManagedInstanceRoleResult = v.InferOutput<
  typeof UpdateManagedInstanceRoleResultSchema
>

export const UpdateManagedInstanceRoleRequestSchema = v.pipe(
  v.object({
    InstanceId: v.intersect([
      ManagedInstanceIdSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the managed node where you want to update the role.'),
      ),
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
  }),
  v.metadata({ ref: 'UpdateManagedInstanceRoleRequest' }),
)

export type UpdateManagedInstanceRoleRequest = v.InferOutput<
  typeof UpdateManagedInstanceRoleRequestSchema
>

export const UpdateOpsItemResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateOpsItemResponse' }),
)

export type UpdateOpsItemResponse = v.InferOutput<typeof UpdateOpsItemResponseSchema>

export const OpsItemOpsDataKeysListSchema = v.pipe(
  v.array(StringSchema),
  v.metadata({ ref: 'OpsItemOpsDataKeysList' }),
)

export type OpsItemOpsDataKeysList = v.InferOutput<typeof OpsItemOpsDataKeysListSchema>

export const UpdateOpsItemRequestSchema = v.pipe(
  v.object({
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
        v.pipe(
          v.any(),
          v.description('Keys that you want to remove from the OperationalData map.'),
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
  }),
  v.metadata({ ref: 'UpdateOpsItemRequest' }),
)

export type UpdateOpsItemRequest = v.InferOutput<typeof UpdateOpsItemRequestSchema>

export const UpdateOpsMetadataResultSchema = v.pipe(
  v.partial(
    v.object({
      OpsMetadataArn: v.intersect([
        OpsMetadataArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the OpsMetadata Object that was updated.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateOpsMetadataResult' }),
)

export type UpdateOpsMetadataResult = v.InferOutput<typeof UpdateOpsMetadataResultSchema>

export const MetadataKeySchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(?!\s*$).+/), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'MetadataKey' }),
)

export type MetadataKey = v.InferOutput<typeof MetadataKeySchema>

export const MetadataKeysToDeleteListSchema = v.pipe(
  v.pipe(v.array(MetadataKeySchema), v.minLength(1), v.maxLength(10)),
  v.metadata({ ref: 'MetadataKeysToDeleteList' }),
)

export type MetadataKeysToDeleteList = v.InferOutput<typeof MetadataKeysToDeleteListSchema>

export const UpdateOpsMetadataRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'UpdateOpsMetadataRequest' }),
)

export type UpdateOpsMetadataRequest = v.InferOutput<typeof UpdateOpsMetadataRequestSchema>

export const OpsMetadataKeyLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'OpsMetadataKeyLimitExceededException' }),
)

export type OpsMetadataKeyLimitExceededException = v.InferOutput<
  typeof OpsMetadataKeyLimitExceededExceptionSchema
>

export const UpdatePatchBaselineResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UpdatePatchBaselineResult' }),
)

export type UpdatePatchBaselineResult = v.InferOutput<typeof UpdatePatchBaselineResultSchema>

export const UpdatePatchBaselineRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'UpdatePatchBaselineRequest' }),
)

export type UpdatePatchBaselineRequest = v.InferOutput<typeof UpdatePatchBaselineRequestSchema>

export const UpdateResourceDataSyncResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateResourceDataSyncResult' }),
)

export type UpdateResourceDataSyncResult = v.InferOutput<typeof UpdateResourceDataSyncResultSchema>

export const UpdateResourceDataSyncRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'UpdateResourceDataSyncRequest' }),
)

export type UpdateResourceDataSyncRequest = v.InferOutput<
  typeof UpdateResourceDataSyncRequestSchema
>

export const ResourceDataSyncConflictExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceDataSyncConflictException' }),
)

export type ResourceDataSyncConflictException = v.InferOutput<
  typeof ResourceDataSyncConflictExceptionSchema
>

export const UpdateServiceSettingResultSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('The result body of the UpdateServiceSetting API operation.'),
  ),
  v.metadata({ ref: 'UpdateServiceSettingResult' }),
)

export type UpdateServiceSettingResult = v.InferOutput<typeof UpdateServiceSettingResultSchema>

export const UpdateServiceSettingRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'UpdateServiceSettingRequest' }),
)

export type UpdateServiceSettingRequest = v.InferOutput<typeof UpdateServiceSettingRequestSchema>

export const AttributeNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'AttributeName' }),
)

export type AttributeName = v.InferOutput<typeof AttributeNameSchema>

export const InventoryResultItemKeySchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'InventoryResultItemKey' }),
)

export type InventoryResultItemKey = v.InferOutput<typeof InventoryResultItemKeySchema>

export const MaintenanceWindowTaskParameterNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'MaintenanceWindowTaskParameterName' }),
)

export type MaintenanceWindowTaskParameterName = v.InferOutput<
  typeof MaintenanceWindowTaskParameterNameSchema
>

export const OpsAggregatorValueKeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
  v.metadata({ ref: 'OpsAggregatorValueKey' }),
)

export type OpsAggregatorValueKey = v.InferOutput<typeof OpsAggregatorValueKeySchema>

export const OpsEntityItemKeySchema = v.pipe(v.string(), v.metadata({ ref: 'OpsEntityItemKey' }))

export type OpsEntityItemKey = v.InferOutput<typeof OpsEntityItemKeySchema>

export const OpsItemDataKeySchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(?!\s*$).+/), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'OpsItemDataKey' }),
)

export type OpsItemDataKey = v.InferOutput<typeof OpsItemDataKeySchema>

export const ParameterNameSchema = v.pipe(v.string(), v.metadata({ ref: 'ParameterName' }))

export type ParameterName = v.InferOutput<typeof ParameterNameSchema>

export const SessionManagerParameterNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'SessionManagerParameterName' }),
)

export type SessionManagerParameterName = v.InferOutput<typeof SessionManagerParameterNameSchema>

export const TargetMapKeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  v.metadata({ ref: 'TargetMapKey' }),
)

export type TargetMapKey = v.InferOutput<typeof TargetMapKeySchema>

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
