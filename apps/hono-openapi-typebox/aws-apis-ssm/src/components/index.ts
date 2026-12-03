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

export const AddTagsToResourceResultSchema = Type.Object({}, { ref: 'AddTagsToResourceResult' })

export type AddTagsToResourceResult = Static<typeof AddTagsToResourceResultSchema>

export const ResourceTypeForTaggingSchema = Type.Union(
  [
    Type.Literal('Document'),
    Type.Literal('ManagedInstance'),
    Type.Literal('MaintenanceWindow'),
    Type.Literal('Parameter'),
    Type.Literal('PatchBaseline'),
    Type.Literal('OpsItem'),
    Type.Literal('OpsMetadata'),
    Type.Literal('Automation'),
    Type.Literal('Association'),
  ],
  { ref: 'ResourceTypeForTagging' },
)

export type ResourceTypeForTagging = Static<typeof ResourceTypeForTaggingSchema>

export const ResourceIdSchema = Type.String({ ref: 'ResourceId' })

export type ResourceId = Static<typeof ResourceIdSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({
  ref: 'TagValue',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([TagKeySchema, Type.Any({ description: 'The name of the tag.' })]),
    Value: Type.Intersect([TagValueSchema, Type.Any({ description: 'The value of the tag.' })]),
  },
  {
    ref: 'Tag',
    description:
      'Metadata that you assign to your Amazon Web Services resources. Tags enable you to categorize your resources in different ways, for example, by purpose, owner, or environment. In Amazon Web Services Systems Manager, you can apply tags to Systems Manager documents (SSM documents), managed nodes, maintenance windows, parameters, patch baselines, OpsItems, and OpsMetadata.',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList', maxItems: 1000 })

export type TagList = Static<typeof TagListSchema>

export const AddTagsToResourceRequestSchema = Type.Object(
  {
    ResourceType: Type.Intersect([
      ResourceTypeForTaggingSchema,
      Type.Any({
        description:
          '<p>Specifies the type of resource you are tagging.</p> <note> <p>The <code>ManagedInstance</code> type for this API operation is for on-premises managed nodes. You must specify the name of the managed node in the following format: <code>mi-<i>ID_number</i> </code>. For example, <code>mi-1a2b3c4d5e6f</code>.</p> </note>',
      }),
    ]),
    ResourceId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description:
          "<p>The resource ID you want to tag.</p> <p>Use the ID of the resource. Here are some examples:</p> <p> <code>MaintenanceWindow</code>: <code>mw-012345abcde</code> </p> <p> <code>PatchBaseline</code>: <code>pb-012345abcde</code> </p> <p> <code>Automation</code>: <code>example-c160-4567-8519-012345abcde</code> </p> <p> <code>OpsMetadata</code> object: <code>ResourceID</code> for tagging is created from the Amazon Resource Name (ARN) for the object. Specifically, <code>ResourceID</code> is created from the strings that come after the word <code>opsmetadata</code> in the ARN. For example, an OpsMetadata object with an ARN of <code>arn:aws:ssm:us-east-2:1234567890:opsmetadata/aws/ssm/MyGroup/appmanager</code> has a <code>ResourceID</code> of either <code>aws/ssm/MyGroup/appmanager</code> or <code>/aws/ssm/MyGroup/appmanager</code>.</p> <p>For the <code>Document</code> and <code>Parameter</code> values, use the name of the resource. If you're tagging a shared document, you must use the full ARN of the document.</p> <p> <code>ManagedInstance</code>: <code>mi-012345abcde</code> </p> <note> <p>The <code>ManagedInstance</code> type for this API operation is only for on-premises managed nodes. You must specify the name of the managed node in the following format: <code>mi-<i>ID_number</i> </code>. For example, <code>mi-1a2b3c4d5e6f</code>.</p> </note>",
      }),
    ]),
    Tags: Type.Intersect([
      TagListSchema,
      Type.Any({
        description:
          "<p>One or more tags. The value parameter is required.</p> <important> <p>Don't enter personally identifiable information in this field.</p> </important>",
      }),
    ]),
  },
  { ref: 'AddTagsToResourceRequest' },
)

export type AddTagsToResourceRequest = Static<typeof AddTagsToResourceRequestSchema>

export const InvalidResourceTypeSchema = Type.Any({ ref: 'InvalidResourceType' })

export type InvalidResourceType = Static<typeof InvalidResourceTypeSchema>

export const InvalidResourceIdSchema = Type.Any({ ref: 'InvalidResourceId' })

export type InvalidResourceId = Static<typeof InvalidResourceIdSchema>

export const InternalServerErrorSchema = Type.Any({ ref: 'InternalServerError' })

export type InternalServerError = Static<typeof InternalServerErrorSchema>

export const TooManyTagsErrorSchema = Type.Any({ ref: 'TooManyTagsError' })

export type TooManyTagsError = Static<typeof TooManyTagsErrorSchema>

export const TooManyUpdatesSchema = Type.Any({ ref: 'TooManyUpdates' })

export type TooManyUpdates = Static<typeof TooManyUpdatesSchema>

export const OpsItemRelatedItemAssociationIdSchema = Type.String({
  ref: 'OpsItemRelatedItemAssociationId',
})

export type OpsItemRelatedItemAssociationId = Static<typeof OpsItemRelatedItemAssociationIdSchema>

export const AssociateOpsItemRelatedItemResponseSchema = Type.Object(
  {
    AssociationId: Type.Optional(
      Type.Intersect([
        OpsItemRelatedItemAssociationIdSchema,
        Type.Any({ description: 'The association ID.' }),
      ]),
    ),
  },
  { ref: 'AssociateOpsItemRelatedItemResponse' },
)

export type AssociateOpsItemRelatedItemResponse = Static<
  typeof AssociateOpsItemRelatedItemResponseSchema
>

export const OpsItemIdSchema = Type.String({ ref: 'OpsItemId', pattern: '^(oi)-[0-9a-f]{12}$' })

export type OpsItemId = Static<typeof OpsItemIdSchema>

export const OpsItemRelatedItemAssociationTypeSchema = Type.String({
  ref: 'OpsItemRelatedItemAssociationType',
})

export type OpsItemRelatedItemAssociationType = Static<
  typeof OpsItemRelatedItemAssociationTypeSchema
>

export const OpsItemRelatedItemAssociationResourceTypeSchema = Type.String({
  ref: 'OpsItemRelatedItemAssociationResourceType',
})

export type OpsItemRelatedItemAssociationResourceType = Static<
  typeof OpsItemRelatedItemAssociationResourceTypeSchema
>

export const OpsItemRelatedItemAssociationResourceUriSchema = Type.String({
  ref: 'OpsItemRelatedItemAssociationResourceUri',
})

export type OpsItemRelatedItemAssociationResourceUri = Static<
  typeof OpsItemRelatedItemAssociationResourceUriSchema
>

export const AssociateOpsItemRelatedItemRequestSchema = Type.Object(
  {
    OpsItemId: Type.Intersect([
      OpsItemIdSchema,
      Type.Any({
        description:
          'The ID of the OpsItem to which you want to associate a resource as a related item.',
      }),
    ]),
    AssociationType: Type.Intersect([
      OpsItemRelatedItemAssociationTypeSchema,
      Type.Any({
        description:
          'The type of association that you want to create between an OpsItem and a resource. OpsCenter supports <code>IsParentOf</code> and <code>RelatesTo</code> association types.',
      }),
    ]),
    ResourceType: Type.Intersect([
      OpsItemRelatedItemAssociationResourceTypeSchema,
      Type.Any({
        description:
          '<p>The type of resource that you want to associate with an OpsItem. OpsCenter supports the following types:</p> <p> <code>AWS::SSMIncidents::IncidentRecord</code>: an Incident Manager incident. </p> <p> <code>AWS::SSM::Document</code>: a Systems Manager (SSM) document.</p>',
      }),
    ]),
    ResourceUri: Type.Intersect([
      OpsItemRelatedItemAssociationResourceUriSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the Amazon Web Services resource that you want to associate with the OpsItem.',
      }),
    ]),
  },
  { ref: 'AssociateOpsItemRelatedItemRequest' },
)

export type AssociateOpsItemRelatedItemRequest = Static<
  typeof AssociateOpsItemRelatedItemRequestSchema
>

export const OpsItemNotFoundExceptionSchema = Type.Any({ ref: 'OpsItemNotFoundException' })

export type OpsItemNotFoundException = Static<typeof OpsItemNotFoundExceptionSchema>

export const OpsItemLimitExceededExceptionSchema = Type.Any({
  ref: 'OpsItemLimitExceededException',
})

export type OpsItemLimitExceededException = Static<typeof OpsItemLimitExceededExceptionSchema>

export const OpsItemInvalidParameterExceptionSchema = Type.Any({
  ref: 'OpsItemInvalidParameterException',
})

export type OpsItemInvalidParameterException = Static<typeof OpsItemInvalidParameterExceptionSchema>

export const OpsItemRelatedItemAlreadyExistsExceptionSchema = Type.Any({
  ref: 'OpsItemRelatedItemAlreadyExistsException',
})

export type OpsItemRelatedItemAlreadyExistsException = Static<
  typeof OpsItemRelatedItemAlreadyExistsExceptionSchema
>

export const CancelCommandResultSchema = Type.Object(
  {},
  {
    ref: 'CancelCommandResult',
    description:
      'Whether or not the command was successfully canceled. There is no guarantee that a request can be canceled.',
  },
)

export type CancelCommandResult = Static<typeof CancelCommandResultSchema>

export const CommandIdSchema = Type.String({ ref: 'CommandId', minLength: 36, maxLength: 36 })

export type CommandId = Static<typeof CommandIdSchema>

export const InstanceIdSchema = Type.String({
  ref: 'InstanceId',
  pattern: '(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)',
})

export type InstanceId = Static<typeof InstanceIdSchema>

export const InstanceIdListSchema = Type.Array(InstanceIdSchema, {
  ref: 'InstanceIdList',
  minItems: 0,
  maxItems: 50,
})

export type InstanceIdList = Static<typeof InstanceIdListSchema>

export const CancelCommandRequestSchema = Type.Object(
  {
    CommandId: Type.Intersect([
      CommandIdSchema,
      Type.Any({ description: 'The ID of the command you want to cancel.' }),
    ]),
    InstanceIds: Type.Optional(
      Type.Intersect([
        InstanceIdListSchema,
        Type.Any({
          description:
            '(Optional) A list of managed node IDs on which you want to cancel the command. If not provided, the command is canceled on every node on which it was requested.',
        }),
      ]),
    ),
  },
  { ref: 'CancelCommandRequest', description: '<p/>' },
)

export type CancelCommandRequest = Static<typeof CancelCommandRequestSchema>

export const InvalidCommandIdSchema = Type.Any({ ref: 'InvalidCommandId' })

export type InvalidCommandId = Static<typeof InvalidCommandIdSchema>

export const InvalidInstanceIdSchema = Type.Any({ ref: 'InvalidInstanceId' })

export type InvalidInstanceId = Static<typeof InvalidInstanceIdSchema>

export const DuplicateInstanceIdSchema = Type.Any({ ref: 'DuplicateInstanceId' })

export type DuplicateInstanceId = Static<typeof DuplicateInstanceIdSchema>

export const MaintenanceWindowExecutionIdSchema = Type.String({
  ref: 'MaintenanceWindowExecutionId',
  pattern: '^[0-9a-fA-F]{8}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{12}$',
  minLength: 36,
  maxLength: 36,
})

export type MaintenanceWindowExecutionId = Static<typeof MaintenanceWindowExecutionIdSchema>

export const CancelMaintenanceWindowExecutionResultSchema = Type.Object(
  {
    WindowExecutionId: Type.Optional(
      Type.Intersect([
        MaintenanceWindowExecutionIdSchema,
        Type.Any({
          description: 'The ID of the maintenance window execution that has been stopped.',
        }),
      ]),
    ),
  },
  { ref: 'CancelMaintenanceWindowExecutionResult' },
)

export type CancelMaintenanceWindowExecutionResult = Static<
  typeof CancelMaintenanceWindowExecutionResultSchema
>

export const CancelMaintenanceWindowExecutionRequestSchema = Type.Object(
  {
    WindowExecutionId: Type.Intersect([
      MaintenanceWindowExecutionIdSchema,
      Type.Any({ description: 'The ID of the maintenance window execution to stop.' }),
    ]),
  },
  { ref: 'CancelMaintenanceWindowExecutionRequest' },
)

export type CancelMaintenanceWindowExecutionRequest = Static<
  typeof CancelMaintenanceWindowExecutionRequestSchema
>

export const DoesNotExistExceptionSchema = Type.Any({ ref: 'DoesNotExistException' })

export type DoesNotExistException = Static<typeof DoesNotExistExceptionSchema>

export const ActivationIdSchema = Type.String({
  ref: 'ActivationId',
  pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
})

export type ActivationId = Static<typeof ActivationIdSchema>

export const ActivationCodeSchema = Type.String({
  ref: 'ActivationCode',
  minLength: 20,
  maxLength: 250,
})

export type ActivationCode = Static<typeof ActivationCodeSchema>

export const CreateActivationResultSchema = Type.Object(
  {
    ActivationId: Type.Optional(
      Type.Intersect([
        ActivationIdSchema,
        Type.Any({
          description:
            'The ID number generated by the system when it processed the activation. The activation ID functions like a user name.',
        }),
      ]),
    ),
    ActivationCode: Type.Optional(
      Type.Intersect([
        ActivationCodeSchema,
        Type.Any({
          description:
            'The code the system generates when it processes the activation. The activation code functions like a password to validate the activation ID. ',
        }),
      ]),
    ),
  },
  { ref: 'CreateActivationResult' },
)

export type CreateActivationResult = Static<typeof CreateActivationResultSchema>

export const ActivationDescriptionSchema = Type.String({
  ref: 'ActivationDescription',
  minLength: 0,
  maxLength: 256,
})

export type ActivationDescription = Static<typeof ActivationDescriptionSchema>

export const DefaultInstanceNameSchema = Type.String({
  ref: 'DefaultInstanceName',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export type DefaultInstanceName = Static<typeof DefaultInstanceNameSchema>

export const IamRoleSchema = Type.String({ ref: 'IamRole', maxLength: 64 })

export type IamRole = Static<typeof IamRoleSchema>

export const RegistrationLimitSchema = Type.Integer({
  ref: 'RegistrationLimit',
  minimum: 1,
  maximum: 1000,
})

export type RegistrationLimit = Static<typeof RegistrationLimitSchema>

export const ExpirationDateSchema = Type.String({ ref: 'ExpirationDate', format: 'date-time' })

export type ExpirationDate = Static<typeof ExpirationDateSchema>

export const RegistrationMetadataKeySchema = Type.String({
  ref: 'RegistrationMetadataKey',
  pattern: '^(?!\\s*$).+',
  minLength: 1,
  maxLength: 128,
})

export type RegistrationMetadataKey = Static<typeof RegistrationMetadataKeySchema>

export const RegistrationMetadataValueSchema = Type.String({
  ref: 'RegistrationMetadataValue',
  pattern: '^(?!\\s*$).+',
  minLength: 1,
  maxLength: 2048,
})

export type RegistrationMetadataValue = Static<typeof RegistrationMetadataValueSchema>

export const RegistrationMetadataItemSchema = Type.Object(
  {
    Key: Type.Intersect([
      RegistrationMetadataKeySchema,
      Type.Any({ description: 'Reserved for internal use.' }),
    ]),
    Value: Type.Intersect([
      RegistrationMetadataValueSchema,
      Type.Any({ description: 'Reserved for internal use.' }),
    ]),
  },
  { ref: 'RegistrationMetadataItem', description: 'Reserved for internal use.' },
)

export type RegistrationMetadataItem = Static<typeof RegistrationMetadataItemSchema>

export const RegistrationMetadataListSchema = Type.Array(RegistrationMetadataItemSchema, {
  ref: 'RegistrationMetadataList',
})

export type RegistrationMetadataList = Static<typeof RegistrationMetadataListSchema>

export const CreateActivationRequestSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        ActivationDescriptionSchema,
        Type.Any({
          description:
            "<p>A user-defined description of the resource that you want to register with Systems Manager. </p> <important> <p>Don't enter personally identifiable information in this field.</p> </important>",
        }),
      ]),
    ),
    DefaultInstanceName: Type.Optional(
      Type.Intersect([
        DefaultInstanceNameSchema,
        Type.Any({
          description:
            "<p>The name of the registered, managed node as it will appear in the Amazon Web Services Systems Manager console or when you use the Amazon Web Services command line tools to list Systems Manager resources.</p> <important> <p>Don't enter personally identifiable information in this field.</p> </important>",
        }),
      ]),
    ),
    IamRole: Type.Intersect([
      IamRoleSchema,
      Type.Any({
        description:
          '<p>The name of the Identity and Access Management (IAM) role that you want to assign to the managed node. This IAM role must provide AssumeRole permissions for the Amazon Web Services Systems Manager service principal <code>ssm.amazonaws.com</code>. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-service-role.html">Create an IAM service role for a hybrid environment</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> <note> <p>You can\'t specify an IAM service-linked role for this parameter. You must create a unique role.</p> </note>',
      }),
    ]),
    RegistrationLimit: Type.Optional(
      Type.Intersect([
        RegistrationLimitSchema,
        Type.Any({
          description:
            'Specify the maximum number of managed nodes you want to register. The default value is <code>1</code>.',
        }),
      ]),
    ),
    ExpirationDate: Type.Optional(
      Type.Intersect([
        ExpirationDateSchema,
        Type.Any({
          description:
            'The date by which this activation request should expire, in timestamp format, such as "2021-07-07T00:00:00". You can specify a date up to 30 days in advance. If you don\'t provide an expiration date, the activation code expires in 24 hours.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            '<p>Optional metadata that you assign to a resource. Tags enable you to categorize a resource in different ways, such as by purpose, owner, or environment. For example, you might want to tag an activation to identify which servers or virtual machines (VMs) in your on-premises environment you intend to activate. In this case, you could specify the following key-value pairs:</p> <ul> <li> <p> <code>Key=OS,Value=Windows</code> </p> </li> <li> <p> <code>Key=Environment,Value=Production</code> </p> </li> </ul> <important> <p>When you install SSM Agent on your on-premises servers and VMs, you specify an activation ID and code. When you specify the activation ID and code, tags assigned to the activation are automatically applied to the on-premises servers or VMs.</p> </important> <p>You can\'t add tags to or delete tags from an existing activation. You can tag your on-premises servers, edge devices, and VMs after they connect to Systems Manager for the first time and are assigned a managed node ID. This means they are listed in the Amazon Web Services Systems Manager console with an ID that is prefixed with "mi-". For information about how to add tags to your managed nodes, see <a>AddTagsToResource</a>. For information about how to remove tags from your managed nodes, see <a>RemoveTagsFromResource</a>.</p>',
        }),
      ]),
    ),
    RegistrationMetadata: Type.Optional(
      Type.Intersect([
        RegistrationMetadataListSchema,
        Type.Any({ description: 'Reserved for internal use.' }),
      ]),
    ),
  },
  { ref: 'CreateActivationRequest' },
)

export type CreateActivationRequest = Static<typeof CreateActivationRequestSchema>

export const InvalidParametersSchema = Type.Any({ ref: 'InvalidParameters' })

export type InvalidParameters = Static<typeof InvalidParametersSchema>

export const DocumentARNSchema = Type.String({
  ref: 'DocumentARN',
  pattern: '^[a-zA-Z0-9_\\-.:/]{3,128}$',
})

export type DocumentARN = Static<typeof DocumentARNSchema>

export const AssociationVersionSchema = Type.String({
  ref: 'AssociationVersion',
  pattern: '([$]LATEST)|([1-9][0-9]*)',
})

export type AssociationVersion = Static<typeof AssociationVersionSchema>

export const DateTimeSchema = Type.String({ ref: 'DateTime', format: 'date-time' })

export type DateTime = Static<typeof DateTimeSchema>

export const AssociationStatusNameSchema = Type.Union(
  [Type.Literal('Pending'), Type.Literal('Success'), Type.Literal('Failed')],
  { ref: 'AssociationStatusName' },
)

export type AssociationStatusName = Static<typeof AssociationStatusNameSchema>

export const StatusMessageSchema = Type.String({
  ref: 'StatusMessage',
  minLength: 1,
  maxLength: 1024,
})

export type StatusMessage = Static<typeof StatusMessageSchema>

export const StatusAdditionalInfoSchema = Type.String({
  ref: 'StatusAdditionalInfo',
  maxLength: 1024,
})

export type StatusAdditionalInfo = Static<typeof StatusAdditionalInfoSchema>

export const AssociationStatusSchema = Type.Object(
  {
    Date: Type.Intersect([
      DateTimeSchema,
      Type.Any({ description: 'The date when the status changed.' }),
    ]),
    Name: Type.Intersect([AssociationStatusNameSchema, Type.Any({ description: 'The status.' })]),
    Message: Type.Intersect([
      StatusMessageSchema,
      Type.Any({ description: 'The reason for the status.' }),
    ]),
    AdditionalInfo: Type.Optional(
      Type.Intersect([
        StatusAdditionalInfoSchema,
        Type.Any({ description: 'A user-defined string.' }),
      ]),
    ),
  },
  { ref: 'AssociationStatus', description: 'Describes an association status.' },
)

export type AssociationStatus = Static<typeof AssociationStatusSchema>

export const StatusNameSchema = Type.String({ ref: 'StatusName' })

export type StatusName = Static<typeof StatusNameSchema>

export const InstanceCountSchema = Type.Integer({ ref: 'InstanceCount' })

export type InstanceCount = Static<typeof InstanceCountSchema>

export const AssociationStatusAggregatedCountSchema = Type.Record(
  Type.String(),
  InstanceCountSchema,
  { ref: 'AssociationStatusAggregatedCount' },
)

export type AssociationStatusAggregatedCount = Static<typeof AssociationStatusAggregatedCountSchema>

export const AssociationOverviewSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        StatusNameSchema,
        Type.Any({
          description: 'The status of the association. Status can be: Pending, Success, or Failed.',
        }),
      ]),
    ),
    DetailedStatus: Type.Optional(
      Type.Intersect([
        StatusNameSchema,
        Type.Any({ description: 'A detailed status of the association.' }),
      ]),
    ),
    AssociationStatusAggregatedCount: Type.Optional(
      Type.Intersect([
        AssociationStatusAggregatedCountSchema,
        Type.Any({
          description:
            'Returns the number of targets for the association status. For example, if you created an association with two managed nodes, and one of them was successful, this would return the count of managed nodes by status.',
        }),
      ]),
    ),
  },
  { ref: 'AssociationOverview', description: 'Information about the association.' },
)

export type AssociationOverview = Static<typeof AssociationOverviewSchema>

export const DocumentVersionSchema = Type.String({
  ref: 'DocumentVersion',
  pattern: '([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)',
})

export type DocumentVersion = Static<typeof DocumentVersionSchema>

export const AutomationTargetParameterNameSchema = Type.String({
  ref: 'AutomationTargetParameterName',
  minLength: 1,
  maxLength: 50,
})

export type AutomationTargetParameterName = Static<typeof AutomationTargetParameterNameSchema>

export const ParameterValueSchema = Type.String({ ref: 'ParameterValue' })

export type ParameterValue = Static<typeof ParameterValueSchema>

export const ParameterValueListSchema = Type.Array(ParameterValueSchema, {
  ref: 'ParameterValueList',
})

export type ParameterValueList = Static<typeof ParameterValueListSchema>

export const ParametersSchema = Type.Record(Type.String(), ParameterValueListSchema, {
  ref: 'Parameters',
})

export type Parameters = Static<typeof ParametersSchema>

export const AssociationIdSchema = Type.String({
  ref: 'AssociationId',
  pattern: '[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}',
})

export type AssociationId = Static<typeof AssociationIdSchema>

export const TargetKeySchema = Type.String({
  ref: 'TargetKey',
  pattern:
    '^[\\p{L}\\p{Z}\\p{N}_.:/=\\-@]*$|resource-groups:ResourceTypeFilters|resource-groups:Name',
  minLength: 1,
  maxLength: 163,
})

export type TargetKey = Static<typeof TargetKeySchema>

export const TargetValueSchema = Type.String({ ref: 'TargetValue' })

export type TargetValue = Static<typeof TargetValueSchema>

export const TargetValuesSchema = Type.Array(TargetValueSchema, {
  ref: 'TargetValues',
  minItems: 0,
  maxItems: 50,
})

export type TargetValues = Static<typeof TargetValuesSchema>

export const TargetSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([
        TargetKeySchema,
        Type.Any({
          description:
            'User-defined criteria for sending commands that target managed nodes that meet the criteria.',
        }),
      ]),
    ),
    Values: Type.Optional(
      Type.Intersect([
        TargetValuesSchema,
        Type.Any({
          description:
            '<p>User-defined criteria that maps to <code>Key</code>. For example, if you specified <code>tag:ServerRole</code>, you could specify <code>value:WebServer</code> to run a command on instances that include EC2 tags of <code>ServerRole,WebServer</code>. </p> <p>Depending on the type of target, the maximum number of values for a key might be lower than the global maximum of 50.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'Target',
    description:
      '<p>An array of search criteria that targets managed nodes using a key-value pair that you specify.</p> <note> <p> One or more targets must be specified for maintenance window Run Command-type tasks. Depending on the task, targets are optional for other maintenance window task types (Automation, Lambda, and Step Functions). For more information about running tasks that don\'t specify targets, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/maintenance-windows-targetless-tasks.html">Registering maintenance window tasks without targets</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> </note> <p>Supported formats include the following.</p> <ul> <li> <p> <code>Key=InstanceIds,Values=&lt;instance-id-1&gt;,&lt;instance-id-2&gt;,&lt;instance-id-3&gt;</code> </p> </li> <li> <p> <code>Key=tag:&lt;my-tag-key&gt;,Values=&lt;my-tag-value-1&gt;,&lt;my-tag-value-2&gt;</code> </p> </li> <li> <p> <code>Key=tag-key,Values=&lt;my-tag-key-1&gt;,&lt;my-tag-key-2&gt;</code> </p> </li> <li> <p> <b>Run Command and Maintenance window targets only</b>: <code>Key=resource-groups:Name,Values=&lt;resource-group-name&gt;</code> </p> </li> <li> <p> <b>Maintenance window targets only</b>: <code>Key=resource-groups:ResourceTypeFilters,Values=&lt;resource-type-1&gt;,&lt;resource-type-2&gt;</code> </p> </li> <li> <p> <b>Automation targets only</b>: <code>Key=ResourceGroup;Values=&lt;resource-group-name&gt;</code> </p> </li> </ul> <p>For example:</p> <ul> <li> <p> <code>Key=InstanceIds,Values=i-02573cafcfEXAMPLE,i-0471e04240EXAMPLE,i-07782c72faEXAMPLE</code> </p> </li> <li> <p> <code>Key=tag:CostCenter,Values=CostCenter1,CostCenter2,CostCenter3</code> </p> </li> <li> <p> <code>Key=tag-key,Values=Name,Instance-Type,CostCenter</code> </p> </li> <li> <p> <b>Run Command and Maintenance window targets only</b>: <code>Key=resource-groups:Name,Values=ProductionResourceGroup</code> </p> <p>This example demonstrates how to target all resources in the resource group <b>ProductionResourceGroup</b> in your maintenance window.</p> </li> <li> <p> <b>Maintenance window targets only</b>: <code>Key=resource-groups:ResourceTypeFilters,Values=AWS::EC2::INSTANCE,AWS::EC2::VPC</code> </p> <p>This example demonstrates how to target only Amazon Elastic Compute Cloud (Amazon EC2) instances and VPCs in your maintenance window.</p> </li> <li> <p> <b>Automation targets only</b>: <code>Key=ResourceGroup,Values=MyResourceGroup</code> </p> </li> <li> <p> <b>State Manager association targets only</b>: <code>Key=InstanceIds,Values=*</code> </p> <p>This example demonstrates how to target all managed instances in the Amazon Web Services Region where the association was created.</p> </li> </ul> <p>For more information about how to send commands that target managed nodes using <code>Key,Value</code> parameters, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/send-commands-multiple.html#send-commands-targeting">Targeting multiple instances</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
  },
)

export type Target = Static<typeof TargetSchema>

export const TargetsSchema = Type.Array(TargetSchema, { ref: 'Targets', minItems: 0, maxItems: 5 })

export type Targets = Static<typeof TargetsSchema>

export const ScheduleExpressionSchema = Type.String({
  ref: 'ScheduleExpression',
  minLength: 1,
  maxLength: 256,
})

export type ScheduleExpression = Static<typeof ScheduleExpressionSchema>

export const S3RegionSchema = Type.String({ ref: 'S3Region', minLength: 3, maxLength: 20 })

export type S3Region = Static<typeof S3RegionSchema>

export const S3BucketNameSchema = Type.String({ ref: 'S3BucketName', minLength: 3, maxLength: 63 })

export type S3BucketName = Static<typeof S3BucketNameSchema>

export const S3KeyPrefixSchema = Type.String({ ref: 'S3KeyPrefix', maxLength: 500 })

export type S3KeyPrefix = Static<typeof S3KeyPrefixSchema>

export const S3OutputLocationSchema = Type.Object(
  {
    OutputS3Region: Type.Optional(
      Type.Intersect([
        S3RegionSchema,
        Type.Any({ description: 'The Amazon Web Services Region of the S3 bucket.' }),
      ]),
    ),
    OutputS3BucketName: Type.Optional(
      Type.Intersect([S3BucketNameSchema, Type.Any({ description: 'The name of the S3 bucket.' })]),
    ),
    OutputS3KeyPrefix: Type.Optional(
      Type.Intersect([S3KeyPrefixSchema, Type.Any({ description: 'The S3 bucket subfolder.' })]),
    ),
  },
  {
    ref: 'S3OutputLocation',
    description: 'An S3 bucket where you want to store the results of this request.',
  },
)

export type S3OutputLocation = Static<typeof S3OutputLocationSchema>

export const InstanceAssociationOutputLocationSchema = Type.Object(
  {
    S3Location: Type.Optional(
      Type.Intersect([
        S3OutputLocationSchema,
        Type.Any({
          description: 'An S3 bucket where you want to store the results of this request.',
        }),
      ]),
    ),
  },
  {
    ref: 'InstanceAssociationOutputLocation',
    description:
      '<p>An S3 bucket where you want to store the results of this request.</p> <p>For the minimal permissions required to enable Amazon S3 output for an association, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-state-assoc.html">Creating associations</a> in the <i>Systems Manager User Guide</i>. </p>',
  },
)

export type InstanceAssociationOutputLocation = Static<
  typeof InstanceAssociationOutputLocationSchema
>

export const AssociationNameSchema = Type.String({
  ref: 'AssociationName',
  pattern: '^[a-zA-Z0-9_\\-.]{3,128}$',
})

export type AssociationName = Static<typeof AssociationNameSchema>

export const MaxErrorsSchema = Type.String({
  ref: 'MaxErrors',
  pattern: '^([1-9][0-9]*|[0]|[1-9][0-9]%|[0-9]%|100%)$',
  minLength: 1,
  maxLength: 7,
})

export type MaxErrors = Static<typeof MaxErrorsSchema>

export const MaxConcurrencySchema = Type.String({
  ref: 'MaxConcurrency',
  pattern: '^([1-9][0-9]*|[1-9][0-9]%|[1-9]%|100%)$',
  minLength: 1,
  maxLength: 7,
})

export type MaxConcurrency = Static<typeof MaxConcurrencySchema>

export const AssociationComplianceSeveritySchema = Type.Union(
  [
    Type.Literal('CRITICAL'),
    Type.Literal('HIGH'),
    Type.Literal('MEDIUM'),
    Type.Literal('LOW'),
    Type.Literal('UNSPECIFIED'),
  ],
  { ref: 'AssociationComplianceSeverity' },
)

export type AssociationComplianceSeverity = Static<typeof AssociationComplianceSeveritySchema>

export const AssociationSyncComplianceSchema = Type.Union(
  [Type.Literal('AUTO'), Type.Literal('MANUAL')],
  { ref: 'AssociationSyncCompliance' },
)

export type AssociationSyncCompliance = Static<typeof AssociationSyncComplianceSchema>

export const ApplyOnlyAtCronIntervalSchema = Type.Boolean({ ref: 'ApplyOnlyAtCronInterval' })

export type ApplyOnlyAtCronInterval = Static<typeof ApplyOnlyAtCronIntervalSchema>

export const CalendarNameOrARNSchema = Type.String({ ref: 'CalendarNameOrARN' })

export type CalendarNameOrARN = Static<typeof CalendarNameOrARNSchema>

export const CalendarNameOrARNListSchema = Type.Array(CalendarNameOrARNSchema, {
  ref: 'CalendarNameOrARNList',
})

export type CalendarNameOrARNList = Static<typeof CalendarNameOrARNListSchema>

export const AccountSchema = Type.String({ ref: 'Account' })

export type Account = Static<typeof AccountSchema>

export const AccountsSchema = Type.Array(AccountSchema, {
  ref: 'Accounts',
  minItems: 1,
  maxItems: 50,
})

export type Accounts = Static<typeof AccountsSchema>

export const RegionSchema = Type.String({ ref: 'Region' })

export type Region = Static<typeof RegionSchema>

export const RegionsSchema = Type.Array(RegionSchema, { ref: 'Regions', minItems: 1, maxItems: 50 })

export type Regions = Static<typeof RegionsSchema>

export const ExecutionRoleNameSchema = Type.String({
  ref: 'ExecutionRoleName',
  pattern: '[\\w+=,.@/-]+',
  minLength: 1,
  maxLength: 64,
})

export type ExecutionRoleName = Static<typeof ExecutionRoleNameSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const AlarmNameSchema = Type.String({
  ref: 'AlarmName',
  pattern: '^(?!\\s*$).+',
  minLength: 1,
  maxLength: 255,
})

export type AlarmName = Static<typeof AlarmNameSchema>

export const AlarmSchema = Type.Object(
  {
    Name: Type.Intersect([
      AlarmNameSchema,
      Type.Any({ description: 'The name of your CloudWatch alarm.' }),
    ]),
  },
  { ref: 'Alarm', description: 'A CloudWatch alarm you apply to an automation or command.' },
)

export type Alarm = Static<typeof AlarmSchema>

export const AlarmListSchema = Type.Array(AlarmSchema, {
  ref: 'AlarmList',
  minItems: 1,
  maxItems: 1,
})

export type AlarmList = Static<typeof AlarmListSchema>

export const AlarmConfigurationSchema = Type.Object(
  {
    IgnorePollAlarmFailure: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'When this value is <i>true</i>, your automation or command continues to run in cases where we can’t retrieve alarm status information from CloudWatch. In cases where we successfully retrieve an alarm status of OK or INSUFFICIENT_DATA, the automation or command continues to run, regardless of this value. Default is <i>false</i>.',
        }),
      ]),
    ),
    Alarms: Type.Intersect([
      AlarmListSchema,
      Type.Any({ description: 'The name of the CloudWatch alarm specified in the configuration.' }),
    ]),
  },
  {
    ref: 'AlarmConfiguration',
    description:
      'The details for the CloudWatch alarm you want to apply to an automation or command.',
  },
)

export type AlarmConfiguration = Static<typeof AlarmConfigurationSchema>

export const TargetLocationSchema = Type.Object(
  {
    Accounts: Type.Optional(
      Type.Intersect([
        AccountsSchema,
        Type.Any({
          description:
            'The Amazon Web Services accounts targeted by the current Automation execution.',
        }),
      ]),
    ),
    Regions: Type.Optional(
      Type.Intersect([
        RegionsSchema,
        Type.Any({
          description:
            'The Amazon Web Services Regions targeted by the current Automation execution.',
        }),
      ]),
    ),
    TargetLocationMaxConcurrency: Type.Optional(
      Type.Intersect([
        MaxConcurrencySchema,
        Type.Any({
          description:
            'The maximum number of Amazon Web Services Regions and Amazon Web Services accounts allowed to run the Automation concurrently.',
        }),
      ]),
    ),
    TargetLocationMaxErrors: Type.Optional(
      Type.Intersect([
        MaxErrorsSchema,
        Type.Any({
          description:
            'The maximum number of errors allowed before the system stops queueing additional Automation executions for the currently running Automation.',
        }),
      ]),
    ),
    ExecutionRoleName: Type.Optional(
      Type.Intersect([
        ExecutionRoleNameSchema,
        Type.Any({
          description:
            'The Automation execution role used by the currently running Automation. If not specified, the default value is <code>AWS-SystemsManager-AutomationExecutionRole</code>.',
        }),
      ]),
    ),
    TargetLocationAlarmConfiguration: Type.Optional(AlarmConfigurationSchema),
  },
  {
    ref: 'TargetLocation',
    description:
      'The combination of Amazon Web Services Regions and Amazon Web Services accounts targeted by the current Automation execution.',
  },
)

export type TargetLocation = Static<typeof TargetLocationSchema>

export const TargetLocationsSchema = Type.Array(TargetLocationSchema, {
  ref: 'TargetLocations',
  minItems: 1,
  maxItems: 100,
})

export type TargetLocations = Static<typeof TargetLocationsSchema>

export const ScheduleOffsetSchema = Type.Integer({ ref: 'ScheduleOffset', minimum: 1, maximum: 6 })

export type ScheduleOffset = Static<typeof ScheduleOffsetSchema>

export const TargetMapValueSchema = Type.String({
  ref: 'TargetMapValue',
  minLength: 1,
  maxLength: 50,
})

export type TargetMapValue = Static<typeof TargetMapValueSchema>

export const TargetMapValueListSchema = Type.Array(TargetMapValueSchema, {
  ref: 'TargetMapValueList',
  minItems: 0,
  maxItems: 25,
})

export type TargetMapValueList = Static<typeof TargetMapValueListSchema>

export const TargetMapSchema = Type.Record(Type.String(), TargetMapValueListSchema, {
  ref: 'TargetMap',
  minProperties: 1,
  maxProperties: 20,
})

export type TargetMap = Static<typeof TargetMapSchema>

export const TargetMapsSchema = Type.Array(TargetMapSchema, {
  ref: 'TargetMaps',
  minItems: 0,
  maxItems: 300,
})

export type TargetMaps = Static<typeof TargetMapsSchema>

export const ExternalAlarmStateSchema = Type.Union(
  [Type.Literal('UNKNOWN'), Type.Literal('ALARM')],
  { ref: 'ExternalAlarmState' },
)

export type ExternalAlarmState = Static<typeof ExternalAlarmStateSchema>

export const AlarmStateInformationSchema = Type.Object(
  {
    Name: Type.Intersect([
      AlarmNameSchema,
      Type.Any({ description: 'The name of your CloudWatch alarm.' }),
    ]),
    State: Type.Intersect([
      ExternalAlarmStateSchema,
      Type.Any({ description: 'The state of your CloudWatch alarm.' }),
    ]),
  },
  {
    ref: 'AlarmStateInformation',
    description: 'The details about the state of your CloudWatch alarm.',
  },
)

export type AlarmStateInformation = Static<typeof AlarmStateInformationSchema>

export const AlarmStateInformationListSchema = Type.Array(AlarmStateInformationSchema, {
  ref: 'AlarmStateInformationList',
  minItems: 1,
  maxItems: 1,
})

export type AlarmStateInformationList = Static<typeof AlarmStateInformationListSchema>

export const AssociationDescriptionSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        DocumentARNSchema,
        Type.Any({ description: 'The name of the SSM document.' }),
      ]),
    ),
    InstanceId: Type.Optional(
      Type.Intersect([InstanceIdSchema, Type.Any({ description: 'The managed node ID.' })]),
    ),
    AssociationVersion: Type.Optional(
      Type.Intersect([
        AssociationVersionSchema,
        Type.Any({ description: 'The association version.' }),
      ]),
    ),
    Date: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date when the association was made.' }),
      ]),
    ),
    LastUpdateAssociationDate: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date when the association was last updated.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        AssociationStatusSchema,
        Type.Any({ description: 'The association status.' }),
      ]),
    ),
    Overview: Type.Optional(
      Type.Intersect([
        AssociationOverviewSchema,
        Type.Any({ description: 'Information about the association.' }),
      ]),
    ),
    DocumentVersion: Type.Optional(
      Type.Intersect([DocumentVersionSchema, Type.Any({ description: 'The document version.' })]),
    ),
    AutomationTargetParameterName: Type.Optional(
      Type.Intersect([
        AutomationTargetParameterNameSchema,
        Type.Any({
          description:
            'Choose the parameter that will define how your automation will branch out. This target is required for associations that use an Automation runbook and target resources by using rate controls. Automation is a capability of Amazon Web Services Systems Manager.',
        }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        ParametersSchema,
        Type.Any({ description: 'A description of the parameters for a document. ' }),
      ]),
    ),
    AssociationId: Type.Optional(
      Type.Intersect([AssociationIdSchema, Type.Any({ description: 'The association ID.' })]),
    ),
    Targets: Type.Optional(
      Type.Intersect([
        TargetsSchema,
        Type.Any({ description: 'The managed nodes targeted by the request. ' }),
      ]),
    ),
    ScheduleExpression: Type.Optional(
      Type.Intersect([
        ScheduleExpressionSchema,
        Type.Any({
          description: 'A cron expression that specifies a schedule when the association runs.',
        }),
      ]),
    ),
    OutputLocation: Type.Optional(
      Type.Intersect([
        InstanceAssociationOutputLocationSchema,
        Type.Any({
          description: 'An S3 bucket where you want to store the output details of the request.',
        }),
      ]),
    ),
    LastExecutionDate: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date on which the association was last run.' }),
      ]),
    ),
    LastSuccessfulExecutionDate: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The last date on which the association was successfully run.' }),
      ]),
    ),
    AssociationName: Type.Optional(
      Type.Intersect([AssociationNameSchema, Type.Any({ description: 'The association name.' })]),
    ),
    MaxErrors: Type.Optional(
      Type.Intersect([
        MaxErrorsSchema,
        Type.Any({
          description:
            "<p>The number of errors that are allowed before the system stops sending requests to run the association on additional targets. You can specify either an absolute number of errors, for example 10, or a percentage of the target set, for example 10%. If you specify 3, for example, the system stops sending requests when the fourth error is received. If you specify 0, then the system stops sending requests after the first error is returned. If you run an association on 50 managed nodes and set <code>MaxError</code> to 10%, then the system stops sending the request when the sixth error is received.</p> <p>Executions that are already running an association when <code>MaxErrors</code> is reached are allowed to complete, but some of these executions may fail as well. If you need to ensure that there won't be more than max-errors failed executions, set <code>MaxConcurrency</code> to 1 so that executions proceed one at a time.</p>",
        }),
      ]),
    ),
    MaxConcurrency: Type.Optional(
      Type.Intersect([
        MaxConcurrencySchema,
        Type.Any({
          description:
            '<p>The maximum number of targets allowed to run the association at the same time. You can specify a number, for example 10, or a percentage of the target set, for example 10%. The default value is 100%, which means all targets run the association at the same time.</p> <p>If a new managed node starts and attempts to run an association while Systems Manager is running <code>MaxConcurrency</code> associations, the association is allowed to run. During the next association interval, the new managed node will process its association within the limit specified for <code>MaxConcurrency</code>.</p>',
        }),
      ]),
    ),
    ComplianceSeverity: Type.Optional(
      Type.Intersect([
        AssociationComplianceSeveritySchema,
        Type.Any({ description: 'The severity level that is assigned to the association.' }),
      ]),
    ),
    SyncCompliance: Type.Optional(
      Type.Intersect([
        AssociationSyncComplianceSchema,
        Type.Any({
          description:
            "<p>The mode for generating association compliance. You can specify <code>AUTO</code> or <code>MANUAL</code>. In <code>AUTO</code> mode, the system uses the status of the association execution to determine the compliance status. If the association execution runs successfully, then the association is <code>COMPLIANT</code>. If the association execution doesn't run successfully, the association is <code>NON-COMPLIANT</code>.</p> <p>In <code>MANUAL</code> mode, you must specify the <code>AssociationId</code> as a parameter for the <a>PutComplianceItems</a> API operation. In this case, compliance data isn't managed by State Manager, a capability of Amazon Web Services Systems Manager. It is managed by your direct call to the <a>PutComplianceItems</a> API operation.</p> <p>By default, all associations use <code>AUTO</code> mode.</p>",
        }),
      ]),
    ),
    ApplyOnlyAtCronInterval: Type.Optional(
      Type.Intersect([
        ApplyOnlyAtCronIntervalSchema,
        Type.Any({
          description:
            "By default, when you create a new associations, the system runs it immediately after it is created and then according to the schedule you specified. Specify this option if you don't want an association to run immediately after you create it. This parameter isn't supported for rate expressions.",
        }),
      ]),
    ),
    CalendarNames: Type.Optional(
      Type.Intersect([
        CalendarNameOrARNListSchema,
        Type.Any({
          description:
            'The names or Amazon Resource Names (ARNs) of the Change Calendar type documents your associations are gated under. The associations only run when that change calendar is open. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-change-calendar">Amazon Web Services Systems Manager Change Calendar</a>.',
        }),
      ]),
    ),
    TargetLocations: Type.Optional(
      Type.Intersect([
        TargetLocationsSchema,
        Type.Any({
          description:
            'The combination of Amazon Web Services Regions and Amazon Web Services accounts where you want to run the association.',
        }),
      ]),
    ),
    ScheduleOffset: Type.Optional(
      Type.Intersect([
        ScheduleOffsetSchema,
        Type.Any({
          description: 'Number of days to wait after the scheduled day to run an association.',
        }),
      ]),
    ),
    TargetMaps: Type.Optional(
      Type.Intersect([
        TargetMapsSchema,
        Type.Any({
          description:
            "A key-value mapping of document parameters to target resources. Both Targets and TargetMaps can't be specified together.",
        }),
      ]),
    ),
    AlarmConfiguration: Type.Optional(AlarmConfigurationSchema),
    TriggeredAlarms: Type.Optional(
      Type.Intersect([
        AlarmStateInformationListSchema,
        Type.Any({ description: 'The CloudWatch alarm that was invoked during the association.' }),
      ]),
    ),
  },
  { ref: 'AssociationDescription', description: 'Describes the parameters for a document.' },
)

export type AssociationDescription = Static<typeof AssociationDescriptionSchema>

export const CreateAssociationResultSchema = Type.Object(
  {
    AssociationDescription: Type.Optional(
      Type.Intersect([
        AssociationDescriptionSchema,
        Type.Any({ description: 'Information about the association.' }),
      ]),
    ),
  },
  { ref: 'CreateAssociationResult' },
)

export type CreateAssociationResult = Static<typeof CreateAssociationResultSchema>

export const CreateAssociationRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      DocumentARNSchema,
      Type.Any({
        description:
          '<p>The name of the SSM Command document or Automation runbook that contains the configuration information for the managed node.</p> <p>You can specify Amazon Web Services-predefined documents, documents you created, or a document that is shared with you from another Amazon Web Services account.</p> <p>For Systems Manager documents (SSM documents) that are shared with you from other Amazon Web Services accounts, you must specify the complete SSM document ARN, in the following format:</p> <p> <code>arn:<i>partition</i>:ssm:<i>region</i>:<i>account-id</i>:document/<i>document-name</i> </code> </p> <p>For example:</p> <p> <code>arn:aws:ssm:us-east-2:12345678912:document/My-Shared-Document</code> </p> <p>For Amazon Web Services-predefined documents and SSM documents you created in your account, you only need to specify the document name. For example, <code>AWS-ApplyPatchBaseline</code> or <code>My-Document</code>.</p>',
      }),
    ]),
    DocumentVersion: Type.Optional(
      Type.Intersect([
        DocumentVersionSchema,
        Type.Any({
          description:
            "<p>The document version you want to associate with the target(s). Can be a specific version or the default version.</p> <important> <p>State Manager doesn't support running associations that use a new version of a document if that document is shared from another account. State Manager always runs the <code>default</code> version of a document if shared from another account, even though the Systems Manager console shows that a new version was processed. If you want to run an association using a new version of a document shared form another account, you must set the document version to <code>default</code>.</p> </important>",
        }),
      ]),
    ),
    InstanceId: Type.Optional(
      Type.Intersect([
        InstanceIdSchema,
        Type.Any({
          description:
            "<p>The managed node ID.</p> <note> <p> <code>InstanceId</code> has been deprecated. To specify a managed node ID for an association, use the <code>Targets</code> parameter. Requests that include the parameter <code>InstanceID</code> with Systems Manager documents (SSM documents) that use schema version 2.0 or later will fail. In addition, if you use the parameter <code>InstanceId</code>, you can't use the parameters <code>AssociationName</code>, <code>DocumentVersion</code>, <code>MaxErrors</code>, <code>MaxConcurrency</code>, <code>OutputLocation</code>, or <code>ScheduleExpression</code>. To use these parameters, you must use the <code>Targets</code> parameter.</p> </note>",
        }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        ParametersSchema,
        Type.Any({ description: 'The parameters for the runtime configuration of the document.' }),
      ]),
    ),
    Targets: Type.Optional(
      Type.Intersect([
        TargetsSchema,
        Type.Any({
          description:
            'The targets for the association. You can target managed nodes by using tags, Amazon Web Services resource groups, all managed nodes in an Amazon Web Services account, or individual managed node IDs. You can target all managed nodes in an Amazon Web Services account by specifying the <code>InstanceIds</code> key with a value of <code>*</code>. For more information about choosing targets for an association, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-state-manager-targets-and-rate-controls.html">Using targets and rate controls with State Manager associations</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
        }),
      ]),
    ),
    ScheduleExpression: Type.Optional(
      Type.Intersect([
        ScheduleExpressionSchema,
        Type.Any({
          description: 'A cron expression when the association will be applied to the target(s).',
        }),
      ]),
    ),
    OutputLocation: Type.Optional(
      Type.Intersect([
        InstanceAssociationOutputLocationSchema,
        Type.Any({
          description:
            'An Amazon Simple Storage Service (Amazon S3) bucket where you want to store the output details of the request.',
        }),
      ]),
    ),
    AssociationName: Type.Optional(
      Type.Intersect([
        AssociationNameSchema,
        Type.Any({ description: 'Specify a descriptive name for the association.' }),
      ]),
    ),
    AutomationTargetParameterName: Type.Optional(
      Type.Intersect([
        AutomationTargetParameterNameSchema,
        Type.Any({
          description:
            'Choose the parameter that will define how your automation will branch out. This target is required for associations that use an Automation runbook and target resources by using rate controls. Automation is a capability of Amazon Web Services Systems Manager.',
        }),
      ]),
    ),
    MaxErrors: Type.Optional(
      Type.Intersect([
        MaxErrorsSchema,
        Type.Any({
          description:
            "<p>The number of errors that are allowed before the system stops sending requests to run the association on additional targets. You can specify either an absolute number of errors, for example 10, or a percentage of the target set, for example 10%. If you specify 3, for example, the system stops sending requests when the fourth error is received. If you specify 0, then the system stops sending requests after the first error is returned. If you run an association on 50 managed nodes and set <code>MaxError</code> to 10%, then the system stops sending the request when the sixth error is received.</p> <p>Executions that are already running an association when <code>MaxErrors</code> is reached are allowed to complete, but some of these executions may fail as well. If you need to ensure that there won't be more than max-errors failed executions, set <code>MaxConcurrency</code> to 1 so that executions proceed one at a time.</p>",
        }),
      ]),
    ),
    MaxConcurrency: Type.Optional(
      Type.Intersect([
        MaxConcurrencySchema,
        Type.Any({
          description:
            '<p>The maximum number of targets allowed to run the association at the same time. You can specify a number, for example 10, or a percentage of the target set, for example 10%. The default value is 100%, which means all targets run the association at the same time.</p> <p>If a new managed node starts and attempts to run an association while Systems Manager is running <code>MaxConcurrency</code> associations, the association is allowed to run. During the next association interval, the new managed node will process its association within the limit specified for <code>MaxConcurrency</code>.</p>',
        }),
      ]),
    ),
    ComplianceSeverity: Type.Optional(
      Type.Intersect([
        AssociationComplianceSeveritySchema,
        Type.Any({ description: 'The severity level to assign to the association.' }),
      ]),
    ),
    SyncCompliance: Type.Optional(
      Type.Intersect([
        AssociationSyncComplianceSchema,
        Type.Any({
          description:
            "<p>The mode for generating association compliance. You can specify <code>AUTO</code> or <code>MANUAL</code>. In <code>AUTO</code> mode, the system uses the status of the association execution to determine the compliance status. If the association execution runs successfully, then the association is <code>COMPLIANT</code>. If the association execution doesn't run successfully, the association is <code>NON-COMPLIANT</code>.</p> <p>In <code>MANUAL</code> mode, you must specify the <code>AssociationId</code> as a parameter for the <a>PutComplianceItems</a> API operation. In this case, compliance data isn't managed by State Manager. It is managed by your direct call to the <a>PutComplianceItems</a> API operation.</p> <p>By default, all associations use <code>AUTO</code> mode.</p>",
        }),
      ]),
    ),
    ApplyOnlyAtCronInterval: Type.Optional(
      Type.Intersect([
        ApplyOnlyAtCronIntervalSchema,
        Type.Any({
          description:
            "By default, when you create a new association, the system runs it immediately after it is created and then according to the schedule you specified. Specify this option if you don't want an association to run immediately after you create it. This parameter isn't supported for rate expressions.",
        }),
      ]),
    ),
    CalendarNames: Type.Optional(
      Type.Intersect([
        CalendarNameOrARNListSchema,
        Type.Any({
          description:
            'The names or Amazon Resource Names (ARNs) of the Change Calendar type documents you want to gate your associations under. The associations only run when that change calendar is open. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-change-calendar">Amazon Web Services Systems Manager Change Calendar</a>.',
        }),
      ]),
    ),
    TargetLocations: Type.Optional(
      Type.Intersect([
        TargetLocationsSchema,
        Type.Any({
          description:
            'A location is a combination of Amazon Web Services Regions and Amazon Web Services accounts where you want to run the association. Use this action to create an association in multiple Regions and multiple accounts.',
        }),
      ]),
    ),
    ScheduleOffset: Type.Optional(
      Type.Intersect([
        ScheduleOffsetSchema,
        Type.Any({
          description:
            '<p>Number of days to wait after the scheduled day to run an association. For example, if you specified a cron schedule of <code>cron(0 0 ? * THU#2 *)</code>, you could specify an offset of 3 to run the association each Sunday after the second Thursday of the month. For more information about cron schedules for associations, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/reference-cron-and-rate-expressions.html">Reference: Cron and rate expressions for Systems Manager</a> in the <i>Amazon Web Services Systems Manager User Guide</i>. </p> <note> <p>To use offsets, you must specify the <code>ApplyOnlyAtCronInterval</code> parameter. This option tells the system not to run an association immediately after you create it. </p> </note>',
        }),
      ]),
    ),
    TargetMaps: Type.Optional(
      Type.Intersect([
        TargetMapsSchema,
        Type.Any({
          description:
            "A key-value mapping of document parameters to target resources. Both Targets and TargetMaps can't be specified together.",
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'Adds or overwrites one or more tags for a State Manager association. <i>Tags</i> are metadata that you can assign to your Amazon Web Services resources. Tags enable you to categorize your resources in different ways, for example, by purpose, owner, or environment. Each tag consists of a key and an optional value, both of which you define. ',
        }),
      ]),
    ),
    AlarmConfiguration: Type.Optional(AlarmConfigurationSchema),
  },
  { ref: 'CreateAssociationRequest' },
)

export type CreateAssociationRequest = Static<typeof CreateAssociationRequestSchema>

export const AssociationAlreadyExistsSchema = Type.Any({ ref: 'AssociationAlreadyExists' })

export type AssociationAlreadyExists = Static<typeof AssociationAlreadyExistsSchema>

export const AssociationLimitExceededSchema = Type.Any({ ref: 'AssociationLimitExceeded' })

export type AssociationLimitExceeded = Static<typeof AssociationLimitExceededSchema>

export const InvalidDocumentSchema = Type.Any({ ref: 'InvalidDocument' })

export type InvalidDocument = Static<typeof InvalidDocumentSchema>

export const InvalidDocumentVersionSchema = Type.Any({ ref: 'InvalidDocumentVersion' })

export type InvalidDocumentVersion = Static<typeof InvalidDocumentVersionSchema>

export const UnsupportedPlatformTypeSchema = Type.Any({ ref: 'UnsupportedPlatformType' })

export type UnsupportedPlatformType = Static<typeof UnsupportedPlatformTypeSchema>

export const InvalidOutputLocationSchema = Type.Any({ ref: 'InvalidOutputLocation' })

export type InvalidOutputLocation = Static<typeof InvalidOutputLocationSchema>

export const InvalidTargetSchema = Type.Any({ ref: 'InvalidTarget' })

export type InvalidTarget = Static<typeof InvalidTargetSchema>

export const InvalidScheduleSchema = Type.Any({ ref: 'InvalidSchedule' })

export type InvalidSchedule = Static<typeof InvalidScheduleSchema>

export const InvalidTargetMapsSchema = Type.Any({ ref: 'InvalidTargetMaps' })

export type InvalidTargetMaps = Static<typeof InvalidTargetMapsSchema>

export const InvalidTagSchema = Type.Any({ ref: 'InvalidTag' })

export type InvalidTag = Static<typeof InvalidTagSchema>

export const AssociationDescriptionListSchema = Type.Array(AssociationDescriptionSchema, {
  ref: 'AssociationDescriptionList',
})

export type AssociationDescriptionList = Static<typeof AssociationDescriptionListSchema>

export const CreateAssociationBatchRequestEntrySchema = Type.Object(
  {
    Name: Type.Intersect([
      DocumentARNSchema,
      Type.Any({
        description:
          '<p>The name of the SSM document that contains the configuration information for the managed node. You can specify Command or Automation runbooks.</p> <p>You can specify Amazon Web Services-predefined documents, documents you created, or a document that is shared with you from another account.</p> <p>For SSM documents that are shared with you from other Amazon Web Services accounts, you must specify the complete SSM document ARN, in the following format:</p> <p> <code>arn:aws:ssm:<i>region</i>:<i>account-id</i>:document/<i>document-name</i> </code> </p> <p>For example:</p> <p> <code>arn:aws:ssm:us-east-2:12345678912:document/My-Shared-Document</code> </p> <p>For Amazon Web Services-predefined documents and SSM documents you created in your account, you only need to specify the document name. For example, <code>AWS-ApplyPatchBaseline</code> or <code>My-Document</code>.</p>',
      }),
    ]),
    InstanceId: Type.Optional(
      Type.Intersect([
        InstanceIdSchema,
        Type.Any({
          description:
            "<p>The managed node ID.</p> <note> <p> <code>InstanceId</code> has been deprecated. To specify a managed node ID for an association, use the <code>Targets</code> parameter. Requests that include the parameter <code>InstanceID</code> with Systems Manager documents (SSM documents) that use schema version 2.0 or later will fail. In addition, if you use the parameter <code>InstanceId</code>, you can't use the parameters <code>AssociationName</code>, <code>DocumentVersion</code>, <code>MaxErrors</code>, <code>MaxConcurrency</code>, <code>OutputLocation</code>, or <code>ScheduleExpression</code>. To use these parameters, you must use the <code>Targets</code> parameter.</p> </note>",
        }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        ParametersSchema,
        Type.Any({ description: 'A description of the parameters for a document. ' }),
      ]),
    ),
    AutomationTargetParameterName: Type.Optional(
      Type.Intersect([
        AutomationTargetParameterNameSchema,
        Type.Any({
          description:
            'Specify the target for the association. This target is required for associations that use an Automation runbook and target resources by using rate controls. Automation is a capability of Amazon Web Services Systems Manager.',
        }),
      ]),
    ),
    DocumentVersion: Type.Optional(
      Type.Intersect([DocumentVersionSchema, Type.Any({ description: 'The document version.' })]),
    ),
    Targets: Type.Optional(
      Type.Intersect([
        TargetsSchema,
        Type.Any({ description: 'The managed nodes targeted by the request.' }),
      ]),
    ),
    ScheduleExpression: Type.Optional(
      Type.Intersect([
        ScheduleExpressionSchema,
        Type.Any({
          description: 'A cron expression that specifies a schedule when the association runs.',
        }),
      ]),
    ),
    OutputLocation: Type.Optional(
      Type.Intersect([
        InstanceAssociationOutputLocationSchema,
        Type.Any({
          description: 'An S3 bucket where you want to store the results of this request.',
        }),
      ]),
    ),
    AssociationName: Type.Optional(
      Type.Intersect([
        AssociationNameSchema,
        Type.Any({ description: 'Specify a descriptive name for the association.' }),
      ]),
    ),
    MaxErrors: Type.Optional(
      Type.Intersect([
        MaxErrorsSchema,
        Type.Any({
          description:
            "<p>The number of errors that are allowed before the system stops sending requests to run the association on additional targets. You can specify either an absolute number of errors, for example 10, or a percentage of the target set, for example 10%. If you specify 3, for example, the system stops sending requests when the fourth error is received. If you specify 0, then the system stops sending requests after the first error is returned. If you run an association on 50 managed nodes and set <code>MaxError</code> to 10%, then the system stops sending the request when the sixth error is received.</p> <p>Executions that are already running an association when <code>MaxErrors</code> is reached are allowed to complete, but some of these executions may fail as well. If you need to ensure that there won't be more than max-errors failed executions, set <code>MaxConcurrency</code> to 1 so that executions proceed one at a time.</p>",
        }),
      ]),
    ),
    MaxConcurrency: Type.Optional(
      Type.Intersect([
        MaxConcurrencySchema,
        Type.Any({
          description:
            '<p>The maximum number of targets allowed to run the association at the same time. You can specify a number, for example 10, or a percentage of the target set, for example 10%. The default value is 100%, which means all targets run the association at the same time.</p> <p>If a new managed node starts and attempts to run an association while Systems Manager is running <code>MaxConcurrency</code> associations, the association is allowed to run. During the next association interval, the new managed node will process its association within the limit specified for <code>MaxConcurrency</code>.</p>',
        }),
      ]),
    ),
    ComplianceSeverity: Type.Optional(
      Type.Intersect([
        AssociationComplianceSeveritySchema,
        Type.Any({ description: 'The severity level to assign to the association.' }),
      ]),
    ),
    SyncCompliance: Type.Optional(
      Type.Intersect([
        AssociationSyncComplianceSchema,
        Type.Any({
          description:
            "<p>The mode for generating association compliance. You can specify <code>AUTO</code> or <code>MANUAL</code>. In <code>AUTO</code> mode, the system uses the status of the association execution to determine the compliance status. If the association execution runs successfully, then the association is <code>COMPLIANT</code>. If the association execution doesn't run successfully, the association is <code>NON-COMPLIANT</code>. </p> <p>In <code>MANUAL</code> mode, you must specify the <code>AssociationId</code> as a parameter for the <a>PutComplianceItems</a> API operation. In this case, compliance data isn't managed by State Manager, a capability of Amazon Web Services Systems Manager. It is managed by your direct call to the <a>PutComplianceItems</a> API operation.</p> <p>By default, all associations use <code>AUTO</code> mode.</p>",
        }),
      ]),
    ),
    ApplyOnlyAtCronInterval: Type.Optional(
      Type.Intersect([
        ApplyOnlyAtCronIntervalSchema,
        Type.Any({
          description:
            "By default, when you create a new associations, the system runs it immediately after it is created and then according to the schedule you specified. Specify this option if you don't want an association to run immediately after you create it. This parameter isn't supported for rate expressions.",
        }),
      ]),
    ),
    CalendarNames: Type.Optional(
      Type.Intersect([
        CalendarNameOrARNListSchema,
        Type.Any({
          description:
            'The names or Amazon Resource Names (ARNs) of the Change Calendar type documents your associations are gated under. The associations only run when that Change Calendar is open. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-change-calendar">Amazon Web Services Systems Manager Change Calendar</a>.',
        }),
      ]),
    ),
    TargetLocations: Type.Optional(
      Type.Intersect([
        TargetLocationsSchema,
        Type.Any({
          description:
            'Use this action to create an association in multiple Regions and multiple accounts.',
        }),
      ]),
    ),
    ScheduleOffset: Type.Optional(
      Type.Intersect([
        ScheduleOffsetSchema,
        Type.Any({
          description: 'Number of days to wait after the scheduled day to run an association.',
        }),
      ]),
    ),
    TargetMaps: Type.Optional(
      Type.Intersect([
        TargetMapsSchema,
        Type.Any({
          description:
            "A key-value mapping of document parameters to target resources. Both Targets and TargetMaps can't be specified together.",
        }),
      ]),
    ),
    AlarmConfiguration: Type.Optional(AlarmConfigurationSchema),
  },
  {
    ref: 'CreateAssociationBatchRequestEntry',
    description:
      'Describes the association of a Amazon Web Services Systems Manager document (SSM document) and a managed node.',
  },
)

export type CreateAssociationBatchRequestEntry = Static<
  typeof CreateAssociationBatchRequestEntrySchema
>

export const BatchErrorMessageSchema = Type.String({ ref: 'BatchErrorMessage' })

export type BatchErrorMessage = Static<typeof BatchErrorMessageSchema>

export const FaultSchema = Type.Union(
  [Type.Literal('Client'), Type.Literal('Server'), Type.Literal('Unknown')],
  { ref: 'Fault' },
)

export type Fault = Static<typeof FaultSchema>

export const FailedCreateAssociationSchema = Type.Object(
  {
    Entry: Type.Optional(
      Type.Intersect([
        CreateAssociationBatchRequestEntrySchema,
        Type.Any({ description: 'The association.' }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        BatchErrorMessageSchema,
        Type.Any({ description: 'A description of the failure.' }),
      ]),
    ),
    Fault: Type.Optional(
      Type.Intersect([FaultSchema, Type.Any({ description: 'The source of the failure.' })]),
    ),
  },
  { ref: 'FailedCreateAssociation', description: 'Describes a failed association.' },
)

export type FailedCreateAssociation = Static<typeof FailedCreateAssociationSchema>

export const FailedCreateAssociationListSchema = Type.Array(FailedCreateAssociationSchema, {
  ref: 'FailedCreateAssociationList',
})

export type FailedCreateAssociationList = Static<typeof FailedCreateAssociationListSchema>

export const CreateAssociationBatchResultSchema = Type.Object(
  {
    Successful: Type.Optional(
      Type.Intersect([
        AssociationDescriptionListSchema,
        Type.Any({ description: 'Information about the associations that succeeded.' }),
      ]),
    ),
    Failed: Type.Optional(
      Type.Intersect([
        FailedCreateAssociationListSchema,
        Type.Any({ description: 'Information about the associations that failed.' }),
      ]),
    ),
  },
  { ref: 'CreateAssociationBatchResult' },
)

export type CreateAssociationBatchResult = Static<typeof CreateAssociationBatchResultSchema>

export const CreateAssociationBatchRequestEntriesSchema = Type.Array(
  CreateAssociationBatchRequestEntrySchema,
  { ref: 'CreateAssociationBatchRequestEntries', minItems: 1 },
)

export type CreateAssociationBatchRequestEntries = Static<
  typeof CreateAssociationBatchRequestEntriesSchema
>

export const CreateAssociationBatchRequestSchema = Type.Object(
  {
    Entries: Type.Intersect([
      CreateAssociationBatchRequestEntriesSchema,
      Type.Any({ description: 'One or more associations.' }),
    ]),
  },
  { ref: 'CreateAssociationBatchRequest' },
)

export type CreateAssociationBatchRequest = Static<typeof CreateAssociationBatchRequestSchema>

export const DocumentSha1Schema = Type.String({ ref: 'DocumentSha1' })

export type DocumentSha1 = Static<typeof DocumentSha1Schema>

export const DocumentHashSchema = Type.String({ ref: 'DocumentHash', maxLength: 256 })

export type DocumentHash = Static<typeof DocumentHashSchema>

export const DocumentHashTypeSchema = Type.Union([Type.Literal('Sha256'), Type.Literal('Sha1')], {
  ref: 'DocumentHashType',
})

export type DocumentHashType = Static<typeof DocumentHashTypeSchema>

export const DocumentDisplayNameSchema = Type.String({
  ref: 'DocumentDisplayName',
  pattern: '^[\\w\\.\\-\\:\\/ ]*$',
  maxLength: 1024,
})

export type DocumentDisplayName = Static<typeof DocumentDisplayNameSchema>

export const DocumentVersionNameSchema = Type.String({
  ref: 'DocumentVersionName',
  pattern: '^[a-zA-Z0-9_\\-.]{1,128}$',
})

export type DocumentVersionName = Static<typeof DocumentVersionNameSchema>

export const DocumentOwnerSchema = Type.String({ ref: 'DocumentOwner' })

export type DocumentOwner = Static<typeof DocumentOwnerSchema>

export const DocumentStatusSchema = Type.Union(
  [
    Type.Literal('Creating'),
    Type.Literal('Active'),
    Type.Literal('Updating'),
    Type.Literal('Deleting'),
    Type.Literal('Failed'),
  ],
  { ref: 'DocumentStatus', description: 'The status of a document.' },
)

export type DocumentStatus = Static<typeof DocumentStatusSchema>

export const DocumentStatusInformationSchema = Type.String({ ref: 'DocumentStatusInformation' })

export type DocumentStatusInformation = Static<typeof DocumentStatusInformationSchema>

export const DescriptionInDocumentSchema = Type.String({ ref: 'DescriptionInDocument' })

export type DescriptionInDocument = Static<typeof DescriptionInDocumentSchema>

export const DocumentParameterNameSchema = Type.String({ ref: 'DocumentParameterName' })

export type DocumentParameterName = Static<typeof DocumentParameterNameSchema>

export const DocumentParameterTypeSchema = Type.Union(
  [Type.Literal('String'), Type.Literal('StringList')],
  { ref: 'DocumentParameterType' },
)

export type DocumentParameterType = Static<typeof DocumentParameterTypeSchema>

export const DocumentParameterDescrptionSchema = Type.String({ ref: 'DocumentParameterDescrption' })

export type DocumentParameterDescrption = Static<typeof DocumentParameterDescrptionSchema>

export const DocumentParameterDefaultValueSchema = Type.String({
  ref: 'DocumentParameterDefaultValue',
})

export type DocumentParameterDefaultValue = Static<typeof DocumentParameterDefaultValueSchema>

export const DocumentParameterSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        DocumentParameterNameSchema,
        Type.Any({ description: 'The name of the parameter.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        DocumentParameterTypeSchema,
        Type.Any({
          description: 'The type of parameter. The type can be either String or StringList.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DocumentParameterDescrptionSchema,
        Type.Any({
          description:
            'A description of what the parameter does, how to use it, the default value, and whether or not the parameter is optional.',
        }),
      ]),
    ),
    DefaultValue: Type.Optional(
      Type.Intersect([
        DocumentParameterDefaultValueSchema,
        Type.Any({
          description:
            'If specified, the default values for the parameters. Parameters without a default value are required. Parameters with a default value are optional.',
        }),
      ]),
    ),
  },
  {
    ref: 'DocumentParameter',
    description:
      'Parameters specified in a Systems Manager document that run on the server when the command is run. ',
  },
)

export type DocumentParameter = Static<typeof DocumentParameterSchema>

export const DocumentParameterListSchema = Type.Array(DocumentParameterSchema, {
  ref: 'DocumentParameterList',
})

export type DocumentParameterList = Static<typeof DocumentParameterListSchema>

export const PlatformTypeSchema = Type.Union(
  [Type.Literal('Windows'), Type.Literal('Linux'), Type.Literal('MacOS')],
  { ref: 'PlatformType' },
)

export type PlatformType = Static<typeof PlatformTypeSchema>

export const PlatformTypeListSchema = Type.Array(PlatformTypeSchema, { ref: 'PlatformTypeList' })

export type PlatformTypeList = Static<typeof PlatformTypeListSchema>

export const DocumentTypeSchema = Type.Union(
  [
    Type.Literal('Command'),
    Type.Literal('Policy'),
    Type.Literal('Automation'),
    Type.Literal('Session'),
    Type.Literal('Package'),
    Type.Literal('ApplicationConfiguration'),
    Type.Literal('ApplicationConfigurationSchema'),
    Type.Literal('DeploymentStrategy'),
    Type.Literal('ChangeCalendar'),
    Type.Literal('Automation.ChangeTemplate'),
    Type.Literal('ProblemAnalysis'),
    Type.Literal('ProblemAnalysisTemplate'),
    Type.Literal('CloudFormation'),
    Type.Literal('ConformancePackTemplate'),
    Type.Literal('QuickSetup'),
  ],
  { ref: 'DocumentType' },
)

export type DocumentType = Static<typeof DocumentTypeSchema>

export const DocumentSchemaVersionSchema = Type.String({
  ref: 'DocumentSchemaVersion',
  pattern: '([0-9]+)\\.([0-9]+)',
})

export type DocumentSchemaVersion = Static<typeof DocumentSchemaVersionSchema>

export const DocumentFormatSchema = Type.Union(
  [Type.Literal('YAML'), Type.Literal('JSON'), Type.Literal('TEXT')],
  { ref: 'DocumentFormat' },
)

export type DocumentFormat = Static<typeof DocumentFormatSchema>

export const TargetTypeSchema = Type.String({
  ref: 'TargetType',
  pattern: '^\\/[\\w\\.\\-\\:\\/]*$',
  maxLength: 200,
})

export type TargetType = Static<typeof TargetTypeSchema>

export const AttachmentNameSchema = Type.String({
  ref: 'AttachmentName',
  pattern: '^[a-zA-Z0-9_\\-.]{3,128}$',
})

export type AttachmentName = Static<typeof AttachmentNameSchema>

export const AttachmentInformationSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        AttachmentNameSchema,
        Type.Any({ description: 'The name of the attachment.' }),
      ]),
    ),
  },
  {
    ref: 'AttachmentInformation',
    description: 'An attribute of an attachment, such as the attachment name.',
  },
)

export type AttachmentInformation = Static<typeof AttachmentInformationSchema>

export const AttachmentInformationListSchema = Type.Array(AttachmentInformationSchema, {
  ref: 'AttachmentInformationList',
})

export type AttachmentInformationList = Static<typeof AttachmentInformationListSchema>

export const RequireTypeSchema = Type.String({
  ref: 'RequireType',
  pattern: '^[a-zA-Z0-9_\\-.]{1,128}$',
  maxLength: 128,
})

export type RequireType = Static<typeof RequireTypeSchema>

export const DocumentRequiresSchema = Type.Object(
  {
    Name: Type.Intersect([
      DocumentARNSchema,
      Type.Any({
        description:
          'The name of the required SSM document. The name can be an Amazon Resource Name (ARN).',
      }),
    ]),
    Version: Type.Optional(
      Type.Intersect([
        DocumentVersionSchema,
        Type.Any({ description: 'The document version required by the current document.' }),
      ]),
    ),
    RequireType: Type.Optional(
      Type.Intersect([
        RequireTypeSchema,
        Type.Any({ description: 'The document type of the required SSM document.' }),
      ]),
    ),
    VersionName: Type.Optional(
      Type.Intersect([
        DocumentVersionNameSchema,
        Type.Any({
          description:
            'An optional field specifying the version of the artifact associated with the document. For example, "Release 12, Update 6". This value is unique across all versions of a document, and can\'t be changed.',
        }),
      ]),
    ),
  },
  { ref: 'DocumentRequires', description: 'An SSM document required by the current document.' },
)

export type DocumentRequires = Static<typeof DocumentRequiresSchema>

export const DocumentRequiresListSchema = Type.Array(DocumentRequiresSchema, {
  ref: 'DocumentRequiresList',
  minItems: 1,
})

export type DocumentRequiresList = Static<typeof DocumentRequiresListSchema>

export const DocumentAuthorSchema = Type.String({ ref: 'DocumentAuthor' })

export type DocumentAuthor = Static<typeof DocumentAuthorSchema>

export const ReviewStatusSchema = Type.Union(
  [
    Type.Literal('APPROVED'),
    Type.Literal('NOT_REVIEWED'),
    Type.Literal('PENDING'),
    Type.Literal('REJECTED'),
  ],
  { ref: 'ReviewStatus' },
)

export type ReviewStatus = Static<typeof ReviewStatusSchema>

export const ReviewerSchema = Type.String({
  ref: 'Reviewer',
  pattern: '^[a-zA-Z0-9_\\-.]{1,128}$',
  maxLength: 50,
})

export type Reviewer = Static<typeof ReviewerSchema>

export const ReviewInformationSchema = Type.Object(
  {
    ReviewedTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description: 'The time that the reviewer took action on the document review request.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ReviewStatusSchema,
        Type.Any({ description: 'The current status of the document review request.' }),
      ]),
    ),
    Reviewer: Type.Optional(
      Type.Intersect([
        ReviewerSchema,
        Type.Any({
          description: 'The reviewer assigned to take action on the document review request.',
        }),
      ]),
    ),
  },
  {
    ref: 'ReviewInformation',
    description: 'Information about the result of a document review request.',
  },
)

export type ReviewInformation = Static<typeof ReviewInformationSchema>

export const ReviewInformationListSchema = Type.Array(ReviewInformationSchema, {
  ref: 'ReviewInformationList',
  minItems: 1,
})

export type ReviewInformationList = Static<typeof ReviewInformationListSchema>

export const CategorySchema = Type.String({ ref: 'Category', maxLength: 128 })

export type Category = Static<typeof CategorySchema>

export const CategoryListSchema = Type.Array(CategorySchema, {
  ref: 'CategoryList',
  minItems: 0,
  maxItems: 3,
})

export type CategoryList = Static<typeof CategoryListSchema>

export const CategoryEnumListSchema = Type.Array(CategorySchema, {
  ref: 'CategoryEnumList',
  minItems: 0,
  maxItems: 3,
})

export type CategoryEnumList = Static<typeof CategoryEnumListSchema>

export const DocumentDescriptionSchema = Type.Object(
  {
    Sha1: Type.Optional(
      Type.Intersect([
        DocumentSha1Schema,
        Type.Any({
          description: 'The SHA1 hash of the document, which you can use for verification.',
        }),
      ]),
    ),
    Hash: Type.Optional(
      Type.Intersect([
        DocumentHashSchema,
        Type.Any({
          description:
            '<p>The Sha256 or Sha1 hash created by the system when the document was created. </p> <note> <p>Sha1 hashes have been deprecated.</p> </note>',
        }),
      ]),
    ),
    HashType: Type.Optional(
      Type.Intersect([
        DocumentHashTypeSchema,
        Type.Any({
          description:
            '<p>The hash type of the document. Valid values include <code>Sha256</code> or <code>Sha1</code>.</p> <note> <p>Sha1 hashes have been deprecated.</p> </note>',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        DocumentARNSchema,
        Type.Any({ description: 'The name of the SSM document.' }),
      ]),
    ),
    DisplayName: Type.Optional(
      Type.Intersect([
        DocumentDisplayNameSchema,
        Type.Any({
          description:
            'The friendly name of the SSM document. This value can differ for each version of the document. If you want to update this value, see <a>UpdateDocument</a>.',
        }),
      ]),
    ),
    VersionName: Type.Optional(
      Type.Intersect([
        DocumentVersionNameSchema,
        Type.Any({ description: 'The version of the artifact associated with the document.' }),
      ]),
    ),
    Owner: Type.Optional(
      Type.Intersect([
        DocumentOwnerSchema,
        Type.Any({ description: 'The Amazon Web Services user that created the document.' }),
      ]),
    ),
    CreatedDate: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date when the document was created.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        DocumentStatusSchema,
        Type.Any({ description: 'The status of the SSM document.' }),
      ]),
    ),
    StatusInformation: Type.Optional(
      Type.Intersect([
        DocumentStatusInformationSchema,
        Type.Any({
          description:
            'A message returned by Amazon Web Services Systems Manager that explains the <code>Status</code> value. For example, a <code>Failed</code> status might be explained by the <code>StatusInformation</code> message, "The specified S3 bucket doesn\'t exist. Verify that the URL of the S3 bucket is correct."',
        }),
      ]),
    ),
    DocumentVersion: Type.Optional(
      Type.Intersect([DocumentVersionSchema, Type.Any({ description: 'The document version.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionInDocumentSchema,
        Type.Any({ description: 'A description of the document. ' }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        DocumentParameterListSchema,
        Type.Any({ description: 'A description of the parameters for a document.' }),
      ]),
    ),
    PlatformTypes: Type.Optional(
      Type.Intersect([
        PlatformTypeListSchema,
        Type.Any({
          description:
            'The list of operating system (OS) platforms compatible with this SSM document. ',
        }),
      ]),
    ),
    DocumentType: Type.Optional(
      Type.Intersect([DocumentTypeSchema, Type.Any({ description: 'The type of document.' })]),
    ),
    SchemaVersion: Type.Optional(
      Type.Intersect([
        DocumentSchemaVersionSchema,
        Type.Any({ description: 'The schema version.' }),
      ]),
    ),
    LatestVersion: Type.Optional(
      Type.Intersect([
        DocumentVersionSchema,
        Type.Any({ description: 'The latest version of the document.' }),
      ]),
    ),
    DefaultVersion: Type.Optional(
      Type.Intersect([DocumentVersionSchema, Type.Any({ description: 'The default version.' })]),
    ),
    DocumentFormat: Type.Optional(
      Type.Intersect([
        DocumentFormatSchema,
        Type.Any({ description: 'The document format, either JSON or YAML.' }),
      ]),
    ),
    TargetType: Type.Optional(
      Type.Intersect([
        TargetTypeSchema,
        Type.Any({
          description:
            'The target type which defines the kinds of resources the document can run on. For example, <code>/AWS::EC2::Instance</code>. For a list of valid resource types, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services resource and property types reference</a> in the <i>CloudFormation User Guide</i>. ',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags, or metadata, that have been applied to the document.' }),
      ]),
    ),
    AttachmentsInformation: Type.Optional(
      Type.Intersect([
        AttachmentInformationListSchema,
        Type.Any({
          description:
            'Details about the document attachments, including names, locations, sizes, and so on.',
        }),
      ]),
    ),
    Requires: Type.Optional(
      Type.Intersect([
        DocumentRequiresListSchema,
        Type.Any({
          description:
            'A list of SSM documents required by a document. For example, an <code>ApplicationConfiguration</code> document requires an <code>ApplicationConfigurationSchema</code> document.',
        }),
      ]),
    ),
    Author: Type.Optional(
      Type.Intersect([
        DocumentAuthorSchema,
        Type.Any({ description: 'The user in your organization who created the document.' }),
      ]),
    ),
    ReviewInformation: Type.Optional(
      Type.Intersect([
        ReviewInformationListSchema,
        Type.Any({ description: 'Details about the review of a document.' }),
      ]),
    ),
    ApprovedVersion: Type.Optional(
      Type.Intersect([
        DocumentVersionSchema,
        Type.Any({
          description:
            'The version of the document currently approved for use in the organization.',
        }),
      ]),
    ),
    PendingReviewVersion: Type.Optional(
      Type.Intersect([
        DocumentVersionSchema,
        Type.Any({ description: 'The version of the document that is currently under review.' }),
      ]),
    ),
    ReviewStatus: Type.Optional(
      Type.Intersect([
        ReviewStatusSchema,
        Type.Any({ description: 'The current status of the review.' }),
      ]),
    ),
    Category: Type.Optional(
      Type.Intersect([
        CategoryListSchema,
        Type.Any({
          description:
            'The classification of a document to help you identify and categorize its use.',
        }),
      ]),
    ),
    CategoryEnum: Type.Optional(
      Type.Intersect([
        CategoryEnumListSchema,
        Type.Any({ description: "The value that identifies a document's category." }),
      ]),
    ),
  },
  {
    ref: 'DocumentDescription',
    description: 'Describes an Amazon Web Services Systems Manager document (SSM document). ',
  },
)

export type DocumentDescription = Static<typeof DocumentDescriptionSchema>

export const CreateDocumentResultSchema = Type.Object(
  {
    DocumentDescription: Type.Optional(
      Type.Intersect([
        DocumentDescriptionSchema,
        Type.Any({ description: 'Information about the SSM document.' }),
      ]),
    ),
  },
  { ref: 'CreateDocumentResult' },
)

export type CreateDocumentResult = Static<typeof CreateDocumentResultSchema>

export const DocumentContentSchema = Type.String({ ref: 'DocumentContent', minLength: 1 })

export type DocumentContent = Static<typeof DocumentContentSchema>

export const AttachmentsSourceKeySchema = Type.Union(
  [Type.Literal('SourceUrl'), Type.Literal('S3FileUrl'), Type.Literal('AttachmentReference')],
  { ref: 'AttachmentsSourceKey' },
)

export type AttachmentsSourceKey = Static<typeof AttachmentsSourceKeySchema>

export const AttachmentsSourceValueSchema = Type.String({
  ref: 'AttachmentsSourceValue',
  minLength: 1,
  maxLength: 1024,
})

export type AttachmentsSourceValue = Static<typeof AttachmentsSourceValueSchema>

export const AttachmentsSourceValuesSchema = Type.Array(AttachmentsSourceValueSchema, {
  ref: 'AttachmentsSourceValues',
  minItems: 1,
  maxItems: 1,
})

export type AttachmentsSourceValues = Static<typeof AttachmentsSourceValuesSchema>

export const AttachmentIdentifierSchema = Type.String({
  ref: 'AttachmentIdentifier',
  pattern: '^[a-zA-Z0-9_\\-.]{3,128}$',
})

export type AttachmentIdentifier = Static<typeof AttachmentIdentifierSchema>

export const AttachmentsSourceSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([
        AttachmentsSourceKeySchema,
        Type.Any({
          description:
            'The key of a key-value pair that identifies the location of an attachment to a document.',
        }),
      ]),
    ),
    Values: Type.Optional(
      Type.Intersect([
        AttachmentsSourceValuesSchema,
        Type.Any({
          description:
            '<p>The value of a key-value pair that identifies the location of an attachment to a document. The format for <b>Value</b> depends on the type of key you specify.</p> <ul> <li> <p>For the key <i>SourceUrl</i>, the value is an S3 bucket location. For example:</p> <p> <code>"Values": [ "s3://doc-example-bucket/my-folder" ]</code> </p> </li> <li> <p>For the key <i>S3FileUrl</i>, the value is a file in an S3 bucket. For example:</p> <p> <code>"Values": [ "s3://doc-example-bucket/my-folder/my-file.py" ]</code> </p> </li> <li> <p>For the key <i>AttachmentReference</i>, the value is constructed from the name of another SSM document in your account, a version number of that document, and a file attached to that document version that you want to reuse. For example:</p> <p> <code>"Values": [ "MyOtherDocument/3/my-other-file.py" ]</code> </p> <p>However, if the SSM document is shared with you from another account, the full SSM document ARN must be specified instead of the document name only. For example:</p> <p> <code>"Values": [ "arn:aws:ssm:us-east-2:111122223333:document/OtherAccountDocument/3/their-file.py" ]</code> </p> </li> </ul>',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        AttachmentIdentifierSchema,
        Type.Any({ description: 'The name of the document attachment file.' }),
      ]),
    ),
  },
  {
    ref: 'AttachmentsSource',
    description:
      'Identifying information about a document attachment, including the file name and a key-value pair that identifies the location of an attachment to a document.',
  },
)

export type AttachmentsSource = Static<typeof AttachmentsSourceSchema>

export const AttachmentsSourceListSchema = Type.Array(AttachmentsSourceSchema, {
  ref: 'AttachmentsSourceList',
  minItems: 0,
  maxItems: 20,
})

export type AttachmentsSourceList = Static<typeof AttachmentsSourceListSchema>

export const DocumentNameSchema = Type.String({
  ref: 'DocumentName',
  pattern: '^[a-zA-Z0-9_\\-.]{3,128}$',
})

export type DocumentName = Static<typeof DocumentNameSchema>

export const CreateDocumentRequestSchema = Type.Object(
  {
    Content: Type.Intersect([
      DocumentContentSchema,
      Type.Any({
        description:
          '<p>The content for the new SSM document in JSON or YAML format. The content of the document must not exceed 64KB. This quota also includes the content specified for input parameters at runtime. We recommend storing the contents for your new document in an external JSON or YAML file and referencing the file in a command.</p> <p>For examples, see the following topics in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/create-ssm-document-api.html">Create an SSM document (Amazon Web Services API)</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/create-ssm-document-cli.html">Create an SSM document (Amazon Web Services CLI)</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/create-ssm-document-api.html">Create an SSM document (API)</a> </p> </li> </ul>',
      }),
    ]),
    Requires: Type.Optional(
      Type.Intersect([
        DocumentRequiresListSchema,
        Type.Any({
          description:
            'A list of SSM documents required by a document. This parameter is used exclusively by AppConfig. When a user creates an AppConfig configuration in an SSM document, the user must also specify a required document for validation purposes. In this case, an <code>ApplicationConfiguration</code> document requires an <code>ApplicationConfigurationSchema</code> document for validation purposes. For more information, see <a href="https://docs.aws.amazon.com/appconfig/latest/userguide/what-is-appconfig.html">What is AppConfig?</a> in the <i>AppConfig User Guide</i>.',
        }),
      ]),
    ),
    Attachments: Type.Optional(
      Type.Intersect([
        AttachmentsSourceListSchema,
        Type.Any({
          description:
            'A list of key-value pairs that describe attachments to a version of a document.',
        }),
      ]),
    ),
    Name: Type.Intersect([
      DocumentNameSchema,
      Type.Any({
        description:
          "<p>A name for the SSM document.</p> <important> <p>You can't use the following strings as document name prefixes. These are reserved by Amazon Web Services for use as document name prefixes:</p> <ul> <li> <p> <code>aws</code> </p> </li> <li> <p> <code>amazon</code> </p> </li> <li> <p> <code>amzn</code> </p> </li> </ul> </important>",
      }),
    ]),
    DisplayName: Type.Optional(
      Type.Intersect([
        DocumentDisplayNameSchema,
        Type.Any({
          description:
            'An optional field where you can specify a friendly name for the SSM document. This value can differ for each version of the document. You can update this value at a later time using the <a>UpdateDocument</a> operation.',
        }),
      ]),
    ),
    VersionName: Type.Optional(
      Type.Intersect([
        DocumentVersionNameSchema,
        Type.Any({
          description:
            "An optional field specifying the version of the artifact you are creating with the document. For example, <code>Release12.1</code>. This value is unique across all versions of a document, and can't be changed.",
        }),
      ]),
    ),
    DocumentType: Type.Optional(
      Type.Intersect([
        DocumentTypeSchema,
        Type.Any({
          description:
            '<p>The type of document to create.</p> <note> <p>The <code>DeploymentStrategy</code> document type is an internal-use-only document type reserved for AppConfig.</p> </note>',
        }),
      ]),
    ),
    DocumentFormat: Type.Optional(
      Type.Intersect([
        DocumentFormatSchema,
        Type.Any({
          description:
            'Specify the document format for the request. The document format can be JSON, YAML, or TEXT. JSON is the default format.',
        }),
      ]),
    ),
    TargetType: Type.Optional(
      Type.Intersect([
        TargetTypeSchema,
        Type.Any({
          description:
            "Specify a target type to define the kinds of resources the document can run on. For example, to run a document on EC2 instances, specify the following value: <code>/AWS::EC2::Instance</code>. If you specify a value of '/' the document can run on all types of resources. If you don't specify a value, the document can't run on any resources. For a list of valid resource types, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html\">Amazon Web Services resource and property types reference</a> in the <i>CloudFormation User Guide</i>. ",
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            '<p>Optional metadata that you assign to a resource. Tags enable you to categorize a resource in different ways, such as by purpose, owner, or environment. For example, you might want to tag an SSM document to identify the types of targets or the environment where it will run. In this case, you could specify the following key-value pairs:</p> <ul> <li> <p> <code>Key=OS,Value=Windows</code> </p> </li> <li> <p> <code>Key=Environment,Value=Production</code> </p> </li> </ul> <note> <p>To add tags to an existing SSM document, use the <a>AddTagsToResource</a> operation.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'CreateDocumentRequest' },
)

export type CreateDocumentRequest = Static<typeof CreateDocumentRequestSchema>

export const DocumentAlreadyExistsSchema = Type.Any({ ref: 'DocumentAlreadyExists' })

export type DocumentAlreadyExists = Static<typeof DocumentAlreadyExistsSchema>

export const MaxDocumentSizeExceededSchema = Type.Any({ ref: 'MaxDocumentSizeExceeded' })

export type MaxDocumentSizeExceeded = Static<typeof MaxDocumentSizeExceededSchema>

export const InvalidDocumentContentSchema = Type.Any({ ref: 'InvalidDocumentContent' })

export type InvalidDocumentContent = Static<typeof InvalidDocumentContentSchema>

export const DocumentLimitExceededSchema = Type.Any({ ref: 'DocumentLimitExceeded' })

export type DocumentLimitExceeded = Static<typeof DocumentLimitExceededSchema>

export const InvalidDocumentSchemaVersionSchema = Type.Any({ ref: 'InvalidDocumentSchemaVersion' })

export type InvalidDocumentSchemaVersion = Static<typeof InvalidDocumentSchemaVersionSchema>

export const MaintenanceWindowIdSchema = Type.String({
  ref: 'MaintenanceWindowId',
  pattern: '^mw-[0-9a-f]{17}$',
  minLength: 20,
  maxLength: 20,
})

export type MaintenanceWindowId = Static<typeof MaintenanceWindowIdSchema>

export const CreateMaintenanceWindowResultSchema = Type.Object(
  {
    WindowId: Type.Optional(
      Type.Intersect([
        MaintenanceWindowIdSchema,
        Type.Any({ description: 'The ID of the created maintenance window.' }),
      ]),
    ),
  },
  { ref: 'CreateMaintenanceWindowResult' },
)

export type CreateMaintenanceWindowResult = Static<typeof CreateMaintenanceWindowResultSchema>

export const MaintenanceWindowNameSchema = Type.String({
  ref: 'MaintenanceWindowName',
  pattern: '^[a-zA-Z0-9_\\-.]{3,128}$',
  minLength: 3,
  maxLength: 128,
})

export type MaintenanceWindowName = Static<typeof MaintenanceWindowNameSchema>

export const MaintenanceWindowDescriptionSchema = Type.String({
  ref: 'MaintenanceWindowDescription',
  minLength: 1,
  maxLength: 128,
})

export type MaintenanceWindowDescription = Static<typeof MaintenanceWindowDescriptionSchema>

export const MaintenanceWindowStringDateTimeSchema = Type.String({
  ref: 'MaintenanceWindowStringDateTime',
})

export type MaintenanceWindowStringDateTime = Static<typeof MaintenanceWindowStringDateTimeSchema>

export const MaintenanceWindowScheduleSchema = Type.String({
  ref: 'MaintenanceWindowSchedule',
  minLength: 1,
  maxLength: 256,
})

export type MaintenanceWindowSchedule = Static<typeof MaintenanceWindowScheduleSchema>

export const MaintenanceWindowTimezoneSchema = Type.String({ ref: 'MaintenanceWindowTimezone' })

export type MaintenanceWindowTimezone = Static<typeof MaintenanceWindowTimezoneSchema>

export const MaintenanceWindowOffsetSchema = Type.Integer({
  ref: 'MaintenanceWindowOffset',
  minimum: 1,
  maximum: 6,
})

export type MaintenanceWindowOffset = Static<typeof MaintenanceWindowOffsetSchema>

export const MaintenanceWindowDurationHoursSchema = Type.Integer({
  ref: 'MaintenanceWindowDurationHours',
  minimum: 1,
  maximum: 24,
})

export type MaintenanceWindowDurationHours = Static<typeof MaintenanceWindowDurationHoursSchema>

export const MaintenanceWindowCutoffSchema = Type.Integer({
  ref: 'MaintenanceWindowCutoff',
  minimum: 0,
  maximum: 23,
})

export type MaintenanceWindowCutoff = Static<typeof MaintenanceWindowCutoffSchema>

export const MaintenanceWindowAllowUnassociatedTargetsSchema = Type.Boolean({
  ref: 'MaintenanceWindowAllowUnassociatedTargets',
})

export type MaintenanceWindowAllowUnassociatedTargets = Static<
  typeof MaintenanceWindowAllowUnassociatedTargetsSchema
>

export const ClientTokenSchema = Type.String({ ref: 'ClientToken', minLength: 1, maxLength: 64 })

export type ClientToken = Static<typeof ClientTokenSchema>

export const CreateMaintenanceWindowRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      MaintenanceWindowNameSchema,
      Type.Any({ description: 'The name of the maintenance window.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        MaintenanceWindowDescriptionSchema,
        Type.Any({
          description:
            'An optional description for the maintenance window. We recommend specifying a description to help you organize your maintenance windows. ',
        }),
      ]),
    ),
    StartDate: Type.Optional(
      Type.Intersect([
        MaintenanceWindowStringDateTimeSchema,
        Type.Any({
          description:
            'The date and time, in ISO-8601 Extended format, for when you want the maintenance window to become active. <code>StartDate</code> allows you to delay activation of the maintenance window until the specified future date.',
        }),
      ]),
    ),
    EndDate: Type.Optional(
      Type.Intersect([
        MaintenanceWindowStringDateTimeSchema,
        Type.Any({
          description:
            'The date and time, in ISO-8601 Extended format, for when you want the maintenance window to become inactive. <code>EndDate</code> allows you to set a date and time in the future when the maintenance window will no longer run.',
        }),
      ]),
    ),
    Schedule: Type.Intersect([
      MaintenanceWindowScheduleSchema,
      Type.Any({
        description:
          'The schedule of the maintenance window in the form of a cron or rate expression.',
      }),
    ]),
    ScheduleTimezone: Type.Optional(
      Type.Intersect([
        MaintenanceWindowTimezoneSchema,
        Type.Any({
          description:
            'The time zone that the scheduled maintenance window executions are based on, in Internet Assigned Numbers Authority (IANA) format. For example: "America/Los_Angeles", "UTC", or "Asia/Seoul". For more information, see the <a href="https://www.iana.org/time-zones">Time Zone Database</a> on the IANA website.',
        }),
      ]),
    ),
    ScheduleOffset: Type.Optional(
      Type.Intersect([
        MaintenanceWindowOffsetSchema,
        Type.Any({
          description:
            "<p>The number of days to wait after the date and time specified by a cron expression before running the maintenance window.</p> <p>For example, the following cron expression schedules a maintenance window to run on the third Tuesday of every month at 11:30 PM.</p> <p> <code>cron(30 23 ? * TUE#3 *)</code> </p> <p>If the schedule offset is <code>2</code>, the maintenance window won't run until two days later.</p>",
        }),
      ]),
    ),
    Duration: Type.Intersect([
      MaintenanceWindowDurationHoursSchema,
      Type.Any({ description: 'The duration of the maintenance window in hours.' }),
    ]),
    Cutoff: Type.Intersect([
      MaintenanceWindowCutoffSchema,
      Type.Any({
        description:
          'The number of hours before the end of the maintenance window that Amazon Web Services Systems Manager stops scheduling new tasks for execution.',
      }),
    ]),
    AllowUnassociatedTargets: Type.Intersect([
      MaintenanceWindowAllowUnassociatedTargetsSchema,
      Type.Any({
        description:
          "<p>Enables a maintenance window task to run on managed nodes, even if you haven't registered those nodes as targets. If enabled, then you must specify the unregistered managed nodes (by node ID) when you register a task with the maintenance window.</p> <p>If you don't enable this option, then you must specify previously-registered targets when you register a task with the maintenance window.</p>",
      }),
    ]),
    ClientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({ description: 'User-provided idempotency token.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            '<p>Optional metadata that you assign to a resource. Tags enable you to categorize a resource in different ways, such as by purpose, owner, or environment. For example, you might want to tag a maintenance window to identify the type of tasks it will run, the types of targets, and the environment it will run in. In this case, you could specify the following key-value pairs:</p> <ul> <li> <p> <code>Key=TaskType,Value=AgentUpdate</code> </p> </li> <li> <p> <code>Key=OS,Value=Windows</code> </p> </li> <li> <p> <code>Key=Environment,Value=Production</code> </p> </li> </ul> <note> <p>To add tags to an existing maintenance window, use the <a>AddTagsToResource</a> operation.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'CreateMaintenanceWindowRequest' },
)

export type CreateMaintenanceWindowRequest = Static<typeof CreateMaintenanceWindowRequestSchema>

export const IdempotentParameterMismatchSchema = Type.Any({ ref: 'IdempotentParameterMismatch' })

export type IdempotentParameterMismatch = Static<typeof IdempotentParameterMismatchSchema>

export const ResourceLimitExceededExceptionSchema = Type.Any({
  ref: 'ResourceLimitExceededException',
})

export type ResourceLimitExceededException = Static<typeof ResourceLimitExceededExceptionSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const OpsItemArnSchema = Type.String({
  ref: 'OpsItemArn',
  pattern: 'arn:(aws[a-zA-Z-]*)?:ssm:[a-z0-9-\\.]{0,63}:[0-9]{12}:opsitem.*',
  minLength: 20,
  maxLength: 2048,
})

export type OpsItemArn = Static<typeof OpsItemArnSchema>

export const CreateOpsItemResponseSchema = Type.Object(
  {
    OpsItemId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the OpsItem.' })]),
    ),
    OpsItemArn: Type.Optional(
      Type.Intersect([
        OpsItemArnSchema,
        Type.Any({ description: 'The OpsItem Amazon Resource Name (ARN).' }),
      ]),
    ),
  },
  { ref: 'CreateOpsItemResponse' },
)

export type CreateOpsItemResponse = Static<typeof CreateOpsItemResponseSchema>

export const OpsItemDescriptionSchema = Type.String({
  ref: 'OpsItemDescription',
  pattern: '[\\s\\S]*\\S[\\s\\S]*',
  minLength: 1,
  maxLength: 2048,
})

export type OpsItemDescription = Static<typeof OpsItemDescriptionSchema>

export const OpsItemTypeSchema = Type.String({ ref: 'OpsItemType' })

export type OpsItemType = Static<typeof OpsItemTypeSchema>

export const OpsItemDataValueStringSchema = Type.String({
  ref: 'OpsItemDataValueString',
  pattern: '[\\s\\S]*\\S[\\s\\S]*',
})

export type OpsItemDataValueString = Static<typeof OpsItemDataValueStringSchema>

export const OpsItemDataTypeSchema = Type.Union(
  [Type.Literal('SearchableString'), Type.Literal('String')],
  { ref: 'OpsItemDataType' },
)

export type OpsItemDataType = Static<typeof OpsItemDataTypeSchema>

export const OpsItemDataValueSchema = Type.Object(
  {
    Value: Type.Optional(
      Type.Intersect([
        OpsItemDataValueStringSchema,
        Type.Any({ description: 'The value of the OperationalData key.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        OpsItemDataTypeSchema,
        Type.Any({
          description:
            'The type of key-value pair. Valid types include <code>SearchableString</code> and <code>String</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'OpsItemDataValue',
    description:
      'An object that defines the value of the key and its type in the OperationalData map.',
  },
)

export type OpsItemDataValue = Static<typeof OpsItemDataValueSchema>

export const OpsItemOperationalDataSchema = Type.Record(Type.String(), OpsItemDataValueSchema, {
  ref: 'OpsItemOperationalData',
})

export type OpsItemOperationalData = Static<typeof OpsItemOperationalDataSchema>

export const OpsItemNotificationSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of an Amazon Simple Notification Service (Amazon SNS) topic where notifications are sent when this OpsItem is edited or changed.',
        }),
      ]),
    ),
  },
  { ref: 'OpsItemNotification', description: 'A notification about the OpsItem.' },
)

export type OpsItemNotification = Static<typeof OpsItemNotificationSchema>

export const OpsItemNotificationsSchema = Type.Array(OpsItemNotificationSchema, {
  ref: 'OpsItemNotifications',
})

export type OpsItemNotifications = Static<typeof OpsItemNotificationsSchema>

export const OpsItemPrioritySchema = Type.Integer({
  ref: 'OpsItemPriority',
  minimum: 1,
  maximum: 5,
})

export type OpsItemPriority = Static<typeof OpsItemPrioritySchema>

export const RelatedOpsItemSchema = Type.Object(
  {
    OpsItemId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ID of an OpsItem related to the current OpsItem.' }),
    ]),
  },
  {
    ref: 'RelatedOpsItem',
    description:
      'An OpsItems that shares something in common with the current OpsItem. For example, related OpsItems can include OpsItems with similar error messages, impacted resources, or statuses for the impacted resource.',
  },
)

export type RelatedOpsItem = Static<typeof RelatedOpsItemSchema>

export const RelatedOpsItemsSchema = Type.Array(RelatedOpsItemSchema, { ref: 'RelatedOpsItems' })

export type RelatedOpsItems = Static<typeof RelatedOpsItemsSchema>

export const OpsItemSourceSchema = Type.String({
  ref: 'OpsItemSource',
  pattern: '^(?!\\s*$).+',
  minLength: 1,
  maxLength: 128,
})

export type OpsItemSource = Static<typeof OpsItemSourceSchema>

export const OpsItemTitleSchema = Type.String({
  ref: 'OpsItemTitle',
  pattern: '^(?!\\s*$).+',
  minLength: 1,
  maxLength: 1024,
})

export type OpsItemTitle = Static<typeof OpsItemTitleSchema>

export const OpsItemCategorySchema = Type.String({
  ref: 'OpsItemCategory',
  pattern: '^(?!\\s*$).+',
  minLength: 1,
  maxLength: 64,
})

export type OpsItemCategory = Static<typeof OpsItemCategorySchema>

export const OpsItemSeveritySchema = Type.String({
  ref: 'OpsItemSeverity',
  pattern: '^(?!\\s*$).+',
  minLength: 1,
  maxLength: 64,
})

export type OpsItemSeverity = Static<typeof OpsItemSeveritySchema>

export const OpsItemAccountIdSchema = Type.String({
  ref: 'OpsItemAccountId',
  pattern: '^[0-9]{12}$',
})

export type OpsItemAccountId = Static<typeof OpsItemAccountIdSchema>

export const CreateOpsItemRequestSchema = Type.Object(
  {
    Description: Type.Intersect([
      OpsItemDescriptionSchema,
      Type.Any({ description: 'Information about the OpsItem. ' }),
    ]),
    OpsItemType: Type.Optional(
      Type.Intersect([
        OpsItemTypeSchema,
        Type.Any({
          description:
            '<p>The type of OpsItem to create. Systems Manager supports the following types of OpsItems:</p> <ul> <li> <p> <code>/aws/issue</code> </p> <p>This type of OpsItem is used for default OpsItems created by OpsCenter. </p> </li> <li> <p> <code>/aws/changerequest</code> </p> <p>This type of OpsItem is used by Change Manager for reviewing and approving or rejecting change requests. </p> </li> <li> <p> <code>/aws/insights</code> </p> <p>This type of OpsItem is used by OpsCenter for aggregating and reporting on duplicate OpsItems. </p> </li> </ul>',
        }),
      ]),
    ),
    OperationalData: Type.Optional(
      Type.Intersect([
        OpsItemOperationalDataSchema,
        Type.Any({
          description:
            '<p>Operational data is custom data that provides useful reference details about the OpsItem. For example, you can specify log files, error strings, license keys, troubleshooting tips, or other relevant data. You enter operational data as key-value pairs. The key has a maximum length of 128 characters. The value has a maximum size of 20 KB.</p> <important> <p>Operational data keys <i>can\'t</i> begin with the following: <code>amazon</code>, <code>aws</code>, <code>amzn</code>, <code>ssm</code>, <code>/amazon</code>, <code>/aws</code>, <code>/amzn</code>, <code>/ssm</code>.</p> </important> <p>You can choose to make the data searchable by other users in the account or you can restrict search access. Searchable data means that all users with access to the OpsItem Overview page (as provided by the <a>DescribeOpsItems</a> API operation) can view and search on the specified data. Operational data that isn\'t searchable is only viewable by users who have access to the OpsItem (as provided by the <a>GetOpsItem</a> API operation).</p> <p>Use the <code>/aws/resources</code> key in OperationalData to specify a related resource in the request. Use the <code>/aws/automations</code> key in OperationalData to associate an Automation runbook with the OpsItem. To view Amazon Web Services CLI example commands that use these keys, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/OpsCenter-manually-create-OpsItems.html">Creating OpsItems manually</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
        }),
      ]),
    ),
    Notifications: Type.Optional(
      Type.Intersect([
        OpsItemNotificationsSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of an SNS topic where notifications are sent when this OpsItem is edited or changed.',
        }),
      ]),
    ),
    Priority: Type.Optional(
      Type.Intersect([
        OpsItemPrioritySchema,
        Type.Any({
          description:
            'The importance of this OpsItem in relation to other OpsItems in the system.',
        }),
      ]),
    ),
    RelatedOpsItems: Type.Optional(
      Type.Intersect([
        RelatedOpsItemsSchema,
        Type.Any({
          description:
            'One or more OpsItems that share something in common with the current OpsItems. For example, related OpsItems can include OpsItems with similar error messages, impacted resources, or statuses for the impacted resource.',
        }),
      ]),
    ),
    Source: Type.Intersect([
      OpsItemSourceSchema,
      Type.Any({
        description:
          "<p>The origin of the OpsItem, such as Amazon EC2 or Systems Manager.</p> <note> <p>The source name can't contain the following strings: <code>aws</code>, <code>amazon</code>, and <code>amzn</code>. </p> </note>",
      }),
    ]),
    Title: Type.Intersect([
      OpsItemTitleSchema,
      Type.Any({
        description:
          'A short heading that describes the nature of the OpsItem and the impacted resource.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            '<p>Optional metadata that you assign to a resource.</p> <p>Tags use a key-value pair. For example:</p> <p> <code>Key=Department,Value=Finance</code> </p> <important> <p>To add tags to a new OpsItem, a user must have IAM permissions for both the <code>ssm:CreateOpsItems</code> operation and the <code>ssm:AddTagsToResource</code> operation. To add tags to an existing OpsItem, use the <a>AddTagsToResource</a> operation.</p> </important>',
        }),
      ]),
    ),
    Category: Type.Optional(
      Type.Intersect([
        OpsItemCategorySchema,
        Type.Any({ description: 'Specify a category to assign to an OpsItem. ' }),
      ]),
    ),
    Severity: Type.Optional(
      Type.Intersect([
        OpsItemSeveritySchema,
        Type.Any({ description: 'Specify a severity to assign to an OpsItem.' }),
      ]),
    ),
    ActualStartTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            'The time a runbook workflow started. Currently reported only for the OpsItem type <code>/aws/changerequest</code>.',
        }),
      ]),
    ),
    ActualEndTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            'The time a runbook workflow ended. Currently reported only for the OpsItem type <code>/aws/changerequest</code>.',
        }),
      ]),
    ),
    PlannedStartTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            'The time specified in a change request for a runbook workflow to start. Currently supported only for the OpsItem type <code>/aws/changerequest</code>.',
        }),
      ]),
    ),
    PlannedEndTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            'The time specified in a change request for a runbook workflow to end. Currently supported only for the OpsItem type <code>/aws/changerequest</code>.',
        }),
      ]),
    ),
    AccountId: Type.Optional(
      Type.Intersect([
        OpsItemAccountIdSchema,
        Type.Any({
          description:
            'The target Amazon Web Services account where you want to create an OpsItem. To make this call, your account must be configured to work with OpsItems across accounts. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/OpsCenter-setup.html">Set up OpsCenter</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateOpsItemRequest' },
)

export type CreateOpsItemRequest = Static<typeof CreateOpsItemRequestSchema>

export const OpsItemAlreadyExistsExceptionSchema = Type.Any({
  ref: 'OpsItemAlreadyExistsException',
})

export type OpsItemAlreadyExistsException = Static<typeof OpsItemAlreadyExistsExceptionSchema>

export const OpsItemAccessDeniedExceptionSchema = Type.Any({ ref: 'OpsItemAccessDeniedException' })

export type OpsItemAccessDeniedException = Static<typeof OpsItemAccessDeniedExceptionSchema>

export const OpsMetadataArnSchema = Type.String({
  ref: 'OpsMetadataArn',
  pattern:
    'arn:(aws[a-zA-Z-]*)?:ssm:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:opsmetadata\\/([a-zA-Z0-9-_\\.\\/]*)',
  minLength: 1,
  maxLength: 1011,
})

export type OpsMetadataArn = Static<typeof OpsMetadataArnSchema>

export const CreateOpsMetadataResultSchema = Type.Object(
  {
    OpsMetadataArn: Type.Optional(
      Type.Intersect([
        OpsMetadataArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the OpsMetadata Object or blob created by the call.',
        }),
      ]),
    ),
  },
  { ref: 'CreateOpsMetadataResult' },
)

export type CreateOpsMetadataResult = Static<typeof CreateOpsMetadataResultSchema>

export const OpsMetadataResourceIdSchema = Type.String({
  ref: 'OpsMetadataResourceId',
  pattern: '^(?!\\s*$).+',
  minLength: 1,
  maxLength: 1024,
})

export type OpsMetadataResourceId = Static<typeof OpsMetadataResourceIdSchema>

export const MetadataValueStringSchema = Type.String({
  ref: 'MetadataValueString',
  minLength: 1,
  maxLength: 4096,
})

export type MetadataValueString = Static<typeof MetadataValueStringSchema>

export const MetadataValueSchema = Type.Object(
  {
    Value: Type.Optional(
      Type.Intersect([
        MetadataValueStringSchema,
        Type.Any({
          description: 'Metadata value to assign to an Application Manager application.',
        }),
      ]),
    ),
  },
  {
    ref: 'MetadataValue',
    description: 'Metadata to assign to an Application Manager application.',
  },
)

export type MetadataValue = Static<typeof MetadataValueSchema>

export const MetadataMapSchema = Type.Record(Type.String(), MetadataValueSchema, {
  ref: 'MetadataMap',
  minProperties: 1,
  maxProperties: 5,
})

export type MetadataMap = Static<typeof MetadataMapSchema>

export const CreateOpsMetadataRequestSchema = Type.Object(
  {
    ResourceId: Type.Intersect([
      OpsMetadataResourceIdSchema,
      Type.Any({ description: 'A resource ID for a new Application Manager application.' }),
    ]),
    Metadata: Type.Optional(
      Type.Intersect([
        MetadataMapSchema,
        Type.Any({ description: 'Metadata for a new Application Manager application. ' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            '<p>Optional metadata that you assign to a resource. You can specify a maximum of five tags for an OpsMetadata object. Tags enable you to categorize a resource in different ways, such as by purpose, owner, or environment. For example, you might want to tag an OpsMetadata object to identify an environment or target Amazon Web Services Region. In this case, you could specify the following key-value pairs:</p> <ul> <li> <p> <code>Key=Environment,Value=Production</code> </p> </li> <li> <p> <code>Key=Region,Value=us-east-2</code> </p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'CreateOpsMetadataRequest' },
)

export type CreateOpsMetadataRequest = Static<typeof CreateOpsMetadataRequestSchema>

export const OpsMetadataAlreadyExistsExceptionSchema = Type.Any({
  ref: 'OpsMetadataAlreadyExistsException',
})

export type OpsMetadataAlreadyExistsException = Static<
  typeof OpsMetadataAlreadyExistsExceptionSchema
>

export const OpsMetadataTooManyUpdatesExceptionSchema = Type.Any({
  ref: 'OpsMetadataTooManyUpdatesException',
})

export type OpsMetadataTooManyUpdatesException = Static<
  typeof OpsMetadataTooManyUpdatesExceptionSchema
>

export const OpsMetadataInvalidArgumentExceptionSchema = Type.Any({
  ref: 'OpsMetadataInvalidArgumentException',
})

export type OpsMetadataInvalidArgumentException = Static<
  typeof OpsMetadataInvalidArgumentExceptionSchema
>

export const OpsMetadataLimitExceededExceptionSchema = Type.Any({
  ref: 'OpsMetadataLimitExceededException',
})

export type OpsMetadataLimitExceededException = Static<
  typeof OpsMetadataLimitExceededExceptionSchema
>

export const BaselineIdSchema = Type.String({
  ref: 'BaselineId',
  pattern: '^[a-zA-Z0-9_\\-:/]{20,128}$',
  minLength: 20,
  maxLength: 128,
})

export type BaselineId = Static<typeof BaselineIdSchema>

export const CreatePatchBaselineResultSchema = Type.Object(
  {
    BaselineId: Type.Optional(
      Type.Intersect([
        BaselineIdSchema,
        Type.Any({ description: 'The ID of the created patch baseline.' }),
      ]),
    ),
  },
  { ref: 'CreatePatchBaselineResult' },
)

export type CreatePatchBaselineResult = Static<typeof CreatePatchBaselineResultSchema>

export const OperatingSystemSchema = Type.Union(
  [
    Type.Literal('WINDOWS'),
    Type.Literal('AMAZON_LINUX'),
    Type.Literal('AMAZON_LINUX_2'),
    Type.Literal('AMAZON_LINUX_2022'),
    Type.Literal('UBUNTU'),
    Type.Literal('REDHAT_ENTERPRISE_LINUX'),
    Type.Literal('SUSE'),
    Type.Literal('CENTOS'),
    Type.Literal('ORACLE_LINUX'),
    Type.Literal('DEBIAN'),
    Type.Literal('MACOS'),
    Type.Literal('RASPBIAN'),
    Type.Literal('ROCKY_LINUX'),
    Type.Literal('ALMA_LINUX'),
    Type.Literal('AMAZON_LINUX_2023'),
  ],
  { ref: 'OperatingSystem' },
)

export type OperatingSystem = Static<typeof OperatingSystemSchema>

export const BaselineNameSchema = Type.String({
  ref: 'BaselineName',
  pattern: '^[a-zA-Z0-9_\\-.]{3,128}$',
  minLength: 3,
  maxLength: 128,
})

export type BaselineName = Static<typeof BaselineNameSchema>

export const PatchFilterKeySchema = Type.Union(
  [
    Type.Literal('ARCH'),
    Type.Literal('ADVISORY_ID'),
    Type.Literal('BUGZILLA_ID'),
    Type.Literal('PATCH_SET'),
    Type.Literal('PRODUCT'),
    Type.Literal('PRODUCT_FAMILY'),
    Type.Literal('CLASSIFICATION'),
    Type.Literal('CVE_ID'),
    Type.Literal('EPOCH'),
    Type.Literal('MSRC_SEVERITY'),
    Type.Literal('NAME'),
    Type.Literal('PATCH_ID'),
    Type.Literal('SECTION'),
    Type.Literal('PRIORITY'),
    Type.Literal('REPOSITORY'),
    Type.Literal('RELEASE'),
    Type.Literal('SEVERITY'),
    Type.Literal('SECURITY'),
    Type.Literal('VERSION'),
  ],
  { ref: 'PatchFilterKey' },
)

export type PatchFilterKey = Static<typeof PatchFilterKeySchema>

export const PatchFilterValueSchema = Type.String({
  ref: 'PatchFilterValue',
  minLength: 1,
  maxLength: 64,
})

export type PatchFilterValue = Static<typeof PatchFilterValueSchema>

export const PatchFilterValueListSchema = Type.Array(PatchFilterValueSchema, {
  ref: 'PatchFilterValueList',
  minItems: 1,
  maxItems: 20,
})

export type PatchFilterValueList = Static<typeof PatchFilterValueListSchema>

export const PatchFilterSchema = Type.Object(
  {
    Key: Type.Intersect([
      PatchFilterKeySchema,
      Type.Any({
        description:
          '<p>The key for the filter.</p> <p>Run the <a>DescribePatchProperties</a> command to view lists of valid keys for each operating system type.</p>',
      }),
    ]),
    Values: Type.Intersect([
      PatchFilterValueListSchema,
      Type.Any({
        description:
          '<p>The value for the filter key.</p> <p>Run the <a>DescribePatchProperties</a> command to view lists of valid values for each key based on operating system type.</p>',
      }),
    ]),
  },
  {
    ref: 'PatchFilter',
    description:
      '<p> Defines which patches should be included in a patch baseline.</p> <p>A patch filter consists of a key and a set of values. The filter key is a patch property. For example, the available filter keys for <code>WINDOWS</code> are <code>PATCH_SET</code>, <code>PRODUCT</code>, <code>PRODUCT_FAMILY</code>, <code>CLASSIFICATION</code>, and <code>MSRC_SEVERITY</code>.</p> <p>The filter values define a matching criterion for the patch property indicated by the key. For example, if the filter key is <code>PRODUCT</code> and the filter values are <code>["Office 2013", "Office 2016"]</code>, then the filter accepts all patches where product name is either "Office 2013" or "Office 2016". The filter values can be exact values for the patch property given as a key, or a wildcard (*), which matches all values.</p> <p>You can view lists of valid values for the patch properties by running the <code>DescribePatchProperties</code> command. For information about which patch properties can be used with each major operating system, see <a>DescribePatchProperties</a>.</p>',
  },
)

export type PatchFilter = Static<typeof PatchFilterSchema>

export const PatchFilterListSchema = Type.Array(PatchFilterSchema, {
  ref: 'PatchFilterList',
  minItems: 0,
  maxItems: 4,
})

export type PatchFilterList = Static<typeof PatchFilterListSchema>

export const PatchFilterGroupSchema = Type.Object(
  {
    PatchFilters: Type.Intersect([
      PatchFilterListSchema,
      Type.Any({ description: 'The set of patch filters that make up the group.' }),
    ]),
  },
  {
    ref: 'PatchFilterGroup',
    description: 'A set of patch filters, typically used for approval rules.',
  },
)

export type PatchFilterGroup = Static<typeof PatchFilterGroupSchema>

export const PatchComplianceLevelSchema = Type.Union(
  [
    Type.Literal('CRITICAL'),
    Type.Literal('HIGH'),
    Type.Literal('MEDIUM'),
    Type.Literal('LOW'),
    Type.Literal('INFORMATIONAL'),
    Type.Literal('UNSPECIFIED'),
  ],
  { ref: 'PatchComplianceLevel' },
)

export type PatchComplianceLevel = Static<typeof PatchComplianceLevelSchema>

export const ApproveAfterDaysSchema = Type.Integer({
  ref: 'ApproveAfterDays',
  minimum: 0,
  maximum: 360,
})

export type ApproveAfterDays = Static<typeof ApproveAfterDaysSchema>

export const PatchStringDateTimeSchema = Type.String({
  ref: 'PatchStringDateTime',
  minLength: 1,
  maxLength: 10,
})

export type PatchStringDateTime = Static<typeof PatchStringDateTimeSchema>

export const PatchRuleSchema = Type.Object(
  {
    PatchFilterGroup: Type.Intersect([
      PatchFilterGroupSchema,
      Type.Any({ description: 'The patch filter group that defines the criteria for the rule.' }),
    ]),
    ComplianceLevel: Type.Optional(
      Type.Intersect([
        PatchComplianceLevelSchema,
        Type.Any({
          description: 'A compliance severity level for all approved patches in a patch baseline.',
        }),
      ]),
    ),
    ApproveAfterDays: Type.Optional(
      Type.Intersect([
        ApproveAfterDaysSchema,
        Type.Any({
          description:
            'The number of days after the release date of each patch matched by the rule that the patch is marked as approved in the patch baseline. For example, a value of <code>7</code> means that patches are approved seven days after they are released. Not supported on Debian Server or Ubuntu Server.',
        }),
      ]),
    ),
    ApproveUntilDate: Type.Optional(
      Type.Intersect([
        PatchStringDateTimeSchema,
        Type.Any({
          description:
            '<p>The cutoff date for auto approval of released patches. Any patches released on or before this date are installed automatically. Not supported on Debian Server or Ubuntu Server.</p> <p>Enter dates in the format <code>YYYY-MM-DD</code>. For example, <code>2021-12-31</code>.</p>',
        }),
      ]),
    ),
    EnableNonSecurity: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'For managed nodes identified by the approval rule filters, enables a patch baseline to apply non-security updates available in the specified repository. The default value is <code>false</code>. Applies to Linux managed nodes only.',
        }),
      ]),
    ),
  },
  { ref: 'PatchRule', description: 'Defines an approval rule for a patch baseline.' },
)

export type PatchRule = Static<typeof PatchRuleSchema>

export const PatchRuleListSchema = Type.Array(PatchRuleSchema, {
  ref: 'PatchRuleList',
  minItems: 0,
  maxItems: 10,
})

export type PatchRuleList = Static<typeof PatchRuleListSchema>

export const PatchRuleGroupSchema = Type.Object(
  {
    PatchRules: Type.Intersect([
      PatchRuleListSchema,
      Type.Any({ description: 'The rules that make up the rule group.' }),
    ]),
  },
  {
    ref: 'PatchRuleGroup',
    description: 'A set of rules defining the approval rules for a patch baseline.',
  },
)

export type PatchRuleGroup = Static<typeof PatchRuleGroupSchema>

export const PatchIdSchema = Type.String({ ref: 'PatchId', minLength: 1, maxLength: 100 })

export type PatchId = Static<typeof PatchIdSchema>

export const PatchIdListSchema = Type.Array(PatchIdSchema, {
  ref: 'PatchIdList',
  minItems: 0,
  maxItems: 50,
})

export type PatchIdList = Static<typeof PatchIdListSchema>

export const PatchActionSchema = Type.Union(
  [Type.Literal('ALLOW_AS_DEPENDENCY'), Type.Literal('BLOCK')],
  { ref: 'PatchAction' },
)

export type PatchAction = Static<typeof PatchActionSchema>

export const BaselineDescriptionSchema = Type.String({
  ref: 'BaselineDescription',
  minLength: 1,
  maxLength: 1024,
})

export type BaselineDescription = Static<typeof BaselineDescriptionSchema>

export const PatchSourceNameSchema = Type.String({
  ref: 'PatchSourceName',
  pattern: '^[a-zA-Z0-9_\\-.]{3,50}$',
})

export type PatchSourceName = Static<typeof PatchSourceNameSchema>

export const PatchSourceProductSchema = Type.String({
  ref: 'PatchSourceProduct',
  minLength: 1,
  maxLength: 128,
})

export type PatchSourceProduct = Static<typeof PatchSourceProductSchema>

export const PatchSourceProductListSchema = Type.Array(PatchSourceProductSchema, {
  ref: 'PatchSourceProductList',
  minItems: 1,
  maxItems: 20,
})

export type PatchSourceProductList = Static<typeof PatchSourceProductListSchema>

export const PatchSourceConfigurationSchema = Type.String({
  ref: 'PatchSourceConfiguration',
  minLength: 1,
  maxLength: 1024,
})

export type PatchSourceConfiguration = Static<typeof PatchSourceConfigurationSchema>

export const PatchSourceSchema = Type.Object(
  {
    Name: Type.Intersect([
      PatchSourceNameSchema,
      Type.Any({ description: 'The name specified to identify the patch source.' }),
    ]),
    Products: Type.Intersect([
      PatchSourceProductListSchema,
      Type.Any({
        description:
          'The specific operating system versions a patch repository applies to, such as "Ubuntu16.04", "AmazonLinux2016.09", "RedhatEnterpriseLinux7.2" or "Suse12.7". For lists of supported product values, see <a>PatchFilter</a>.',
      }),
    ]),
    Configuration: Type.Intersect([
      PatchSourceConfigurationSchema,
      Type.Any({
        description:
          '<p>The value of the yum repo configuration. For example:</p> <p> <code>[main]</code> </p> <p> <code>name=MyCustomRepository</code> </p> <p> <code>baseurl=https://my-custom-repository</code> </p> <p> <code>enabled=1</code> </p> <note> <p>For information about other options available for your yum repository configuration, see <a href="https://man7.org/linux/man-pages/man5/dnf.conf.5.html">dnf.conf(5)</a>.</p> </note>',
      }),
    ]),
  },
  {
    ref: 'PatchSource',
    description:
      'Information about the patches to use to update the managed nodes, including target operating systems and source repository. Applies to Linux managed nodes only.',
  },
)

export type PatchSource = Static<typeof PatchSourceSchema>

export const PatchSourceListSchema = Type.Array(PatchSourceSchema, {
  ref: 'PatchSourceList',
  minItems: 0,
  maxItems: 20,
})

export type PatchSourceList = Static<typeof PatchSourceListSchema>

export const CreatePatchBaselineRequestSchema = Type.Object(
  {
    OperatingSystem: Type.Optional(
      Type.Intersect([
        OperatingSystemSchema,
        Type.Any({
          description:
            'Defines the operating system the patch baseline applies to. The default value is <code>WINDOWS</code>.',
        }),
      ]),
    ),
    Name: Type.Intersect([
      BaselineNameSchema,
      Type.Any({ description: 'The name of the patch baseline.' }),
    ]),
    GlobalFilters: Type.Optional(
      Type.Intersect([
        PatchFilterGroupSchema,
        Type.Any({
          description: 'A set of global filters used to include patches in the baseline.',
        }),
      ]),
    ),
    ApprovalRules: Type.Optional(
      Type.Intersect([
        PatchRuleGroupSchema,
        Type.Any({ description: 'A set of rules used to include patches in the baseline.' }),
      ]),
    ),
    ApprovedPatches: Type.Optional(
      Type.Intersect([
        PatchIdListSchema,
        Type.Any({
          description:
            '<p>A list of explicitly approved patches for the baseline.</p> <p>For information about accepted formats for lists of approved patches and rejected patches, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager-approved-rejected-package-name-formats.html">About package name formats for approved and rejected patch lists</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
        }),
      ]),
    ),
    ApprovedPatchesComplianceLevel: Type.Optional(
      Type.Intersect([
        PatchComplianceLevelSchema,
        Type.Any({
          description:
            'Defines the compliance level for approved patches. When an approved patch is reported as missing, this value describes the severity of the compliance violation. The default value is <code>UNSPECIFIED</code>.',
        }),
      ]),
    ),
    ApprovedPatchesEnableNonSecurity: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether the list of approved patches includes non-security updates that should be applied to the managed nodes. The default value is <code>false</code>. Applies to Linux managed nodes only.',
        }),
      ]),
    ),
    RejectedPatches: Type.Optional(
      Type.Intersect([
        PatchIdListSchema,
        Type.Any({
          description:
            '<p>A list of explicitly rejected patches for the baseline.</p> <p>For information about accepted formats for lists of approved patches and rejected patches, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager-approved-rejected-package-name-formats.html">About package name formats for approved and rejected patch lists</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
        }),
      ]),
    ),
    RejectedPatchesAction: Type.Optional(
      Type.Intersect([
        PatchActionSchema,
        Type.Any({
          description:
            "<p>The action for Patch Manager to take on patches included in the <code>RejectedPackages</code> list.</p> <ul> <li> <p> <b> <code>ALLOW_AS_DEPENDENCY</code> </b>: A package in the <code>Rejected</code> patches list is installed only if it is a dependency of another package. It is considered compliant with the patch baseline, and its status is reported as <code>InstalledOther</code>. This is the default action if no option is specified.</p> </li> <li> <p> <b> <code>BLOCK</code> </b>: Packages in the <code>RejectedPatches</code> list, and packages that include them as dependencies, aren't installed under any circumstances. If a package was installed before it was added to the Rejected patches list, it is considered non-compliant with the patch baseline, and its status is reported as <code>InstalledRejected</code>.</p> </li> </ul>",
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        BaselineDescriptionSchema,
        Type.Any({ description: 'A description of the patch baseline.' }),
      ]),
    ),
    Sources: Type.Optional(
      Type.Intersect([
        PatchSourceListSchema,
        Type.Any({
          description:
            'Information about the patches to use to update the managed nodes, including target operating systems and source repositories. Applies to Linux managed nodes only.',
        }),
      ]),
    ),
    ClientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({ description: 'User-provided idempotency token.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            '<p>Optional metadata that you assign to a resource. Tags enable you to categorize a resource in different ways, such as by purpose, owner, or environment. For example, you might want to tag a patch baseline to identify the severity level of patches it specifies and the operating system family it applies to. In this case, you could specify the following key-value pairs:</p> <ul> <li> <p> <code>Key=PatchSeverity,Value=Critical</code> </p> </li> <li> <p> <code>Key=OS,Value=Windows</code> </p> </li> </ul> <note> <p>To add tags to an existing patch baseline, use the <a>AddTagsToResource</a> operation.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'CreatePatchBaselineRequest' },
)

export type CreatePatchBaselineRequest = Static<typeof CreatePatchBaselineRequestSchema>

export const CreateResourceDataSyncResultSchema = Type.Object(
  {},
  { ref: 'CreateResourceDataSyncResult' },
)

export type CreateResourceDataSyncResult = Static<typeof CreateResourceDataSyncResultSchema>

export const ResourceDataSyncNameSchema = Type.String({
  ref: 'ResourceDataSyncName',
  minLength: 1,
  maxLength: 64,
})

export type ResourceDataSyncName = Static<typeof ResourceDataSyncNameSchema>

export const ResourceDataSyncS3BucketNameSchema = Type.String({
  ref: 'ResourceDataSyncS3BucketName',
  minLength: 1,
  maxLength: 2048,
})

export type ResourceDataSyncS3BucketName = Static<typeof ResourceDataSyncS3BucketNameSchema>

export const ResourceDataSyncS3PrefixSchema = Type.String({
  ref: 'ResourceDataSyncS3Prefix',
  minLength: 1,
  maxLength: 256,
})

export type ResourceDataSyncS3Prefix = Static<typeof ResourceDataSyncS3PrefixSchema>

export const ResourceDataSyncS3FormatSchema = Type.Literal('JsonSerDe', {
  ref: 'ResourceDataSyncS3Format',
})

export type ResourceDataSyncS3Format = Static<typeof ResourceDataSyncS3FormatSchema>

export const ResourceDataSyncS3RegionSchema = Type.String({
  ref: 'ResourceDataSyncS3Region',
  minLength: 1,
  maxLength: 64,
})

export type ResourceDataSyncS3Region = Static<typeof ResourceDataSyncS3RegionSchema>

export const ResourceDataSyncAWSKMSKeyARNSchema = Type.String({
  ref: 'ResourceDataSyncAWSKMSKeyARN',
  pattern: 'arn:.*',
  minLength: 1,
  maxLength: 512,
})

export type ResourceDataSyncAWSKMSKeyARN = Static<typeof ResourceDataSyncAWSKMSKeyARNSchema>

export const ResourceDataSyncDestinationDataSharingTypeSchema = Type.String({
  ref: 'ResourceDataSyncDestinationDataSharingType',
  minLength: 1,
  maxLength: 64,
})

export type ResourceDataSyncDestinationDataSharingType = Static<
  typeof ResourceDataSyncDestinationDataSharingTypeSchema
>

export const ResourceDataSyncDestinationDataSharingSchema = Type.Object(
  {
    DestinationDataSharingType: Type.Optional(
      Type.Intersect([
        ResourceDataSyncDestinationDataSharingTypeSchema,
        Type.Any({
          description: 'The sharing data type. Only <code>Organization</code> is supported.',
        }),
      ]),
    ),
  },
  {
    ref: 'ResourceDataSyncDestinationDataSharing',
    description:
      'Synchronize Amazon Web Services Systems Manager Inventory data from multiple Amazon Web Services accounts defined in Organizations to a centralized Amazon S3 bucket. Data is synchronized to individual key prefixes in the central bucket. Each key prefix represents a different Amazon Web Services account ID.',
  },
)

export type ResourceDataSyncDestinationDataSharing = Static<
  typeof ResourceDataSyncDestinationDataSharingSchema
>

export const ResourceDataSyncS3DestinationSchema = Type.Object(
  {
    BucketName: Type.Intersect([
      ResourceDataSyncS3BucketNameSchema,
      Type.Any({ description: 'The name of the S3 bucket where the aggregated data is stored.' }),
    ]),
    Prefix: Type.Optional(
      Type.Intersect([
        ResourceDataSyncS3PrefixSchema,
        Type.Any({ description: 'An Amazon S3 prefix for the bucket.' }),
      ]),
    ),
    SyncFormat: Type.Intersect([
      ResourceDataSyncS3FormatSchema,
      Type.Any({
        description:
          'A supported sync format. The following format is currently supported: JsonSerDe',
      }),
    ]),
    Region: Type.Intersect([
      ResourceDataSyncS3RegionSchema,
      Type.Any({
        description:
          'The Amazon Web Services Region with the S3 bucket targeted by the resource data sync.',
      }),
    ]),
    AWSKMSKeyARN: Type.Optional(
      Type.Intersect([
        ResourceDataSyncAWSKMSKeyARNSchema,
        Type.Any({
          description:
            'The ARN of an encryption key for a destination in Amazon S3. Must belong to the same Region as the destination S3 bucket.',
        }),
      ]),
    ),
    DestinationDataSharing: Type.Optional(
      Type.Intersect([
        ResourceDataSyncDestinationDataSharingSchema,
        Type.Any({
          description:
            'Enables destination data sharing. By default, this field is <code>null</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ResourceDataSyncS3Destination',
    description: 'Information about the target S3 bucket for the resource data sync.',
  },
)

export type ResourceDataSyncS3Destination = Static<typeof ResourceDataSyncS3DestinationSchema>

export const ResourceDataSyncTypeSchema = Type.String({
  ref: 'ResourceDataSyncType',
  minLength: 1,
  maxLength: 64,
})

export type ResourceDataSyncType = Static<typeof ResourceDataSyncTypeSchema>

export const ResourceDataSyncSourceTypeSchema = Type.String({
  ref: 'ResourceDataSyncSourceType',
  minLength: 1,
  maxLength: 64,
})

export type ResourceDataSyncSourceType = Static<typeof ResourceDataSyncSourceTypeSchema>

export const ResourceDataSyncOrganizationSourceTypeSchema = Type.String({
  ref: 'ResourceDataSyncOrganizationSourceType',
  minLength: 1,
  maxLength: 64,
})

export type ResourceDataSyncOrganizationSourceType = Static<
  typeof ResourceDataSyncOrganizationSourceTypeSchema
>

export const ResourceDataSyncOrganizationalUnitIdSchema = Type.String({
  ref: 'ResourceDataSyncOrganizationalUnitId',
  pattern: '^ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$',
  minLength: 1,
  maxLength: 128,
})

export type ResourceDataSyncOrganizationalUnitId = Static<
  typeof ResourceDataSyncOrganizationalUnitIdSchema
>

export const ResourceDataSyncOrganizationalUnitSchema = Type.Object(
  {
    OrganizationalUnitId: Type.Optional(
      Type.Intersect([
        ResourceDataSyncOrganizationalUnitIdSchema,
        Type.Any({ description: 'The Organizations unit ID data source for the sync.' }),
      ]),
    ),
  },
  {
    ref: 'ResourceDataSyncOrganizationalUnit',
    description: 'The Organizations organizational unit data source for the sync.',
  },
)

export type ResourceDataSyncOrganizationalUnit = Static<
  typeof ResourceDataSyncOrganizationalUnitSchema
>

export const ResourceDataSyncOrganizationalUnitListSchema = Type.Array(
  ResourceDataSyncOrganizationalUnitSchema,
  { ref: 'ResourceDataSyncOrganizationalUnitList', minItems: 1, maxItems: 1000 },
)

export type ResourceDataSyncOrganizationalUnitList = Static<
  typeof ResourceDataSyncOrganizationalUnitListSchema
>

export const ResourceDataSyncAwsOrganizationsSourceSchema = Type.Object(
  {
    OrganizationSourceType: Type.Intersect([
      ResourceDataSyncOrganizationSourceTypeSchema,
      Type.Any({
        description:
          'If an Amazon Web Services organization is present, this is either <code>OrganizationalUnits</code> or <code>EntireOrganization</code>. For <code>OrganizationalUnits</code>, the data is aggregated from a set of organization units. For <code>EntireOrganization</code>, the data is aggregated from the entire Amazon Web Services organization.',
      }),
    ]),
    OrganizationalUnits: Type.Optional(
      Type.Intersect([
        ResourceDataSyncOrganizationalUnitListSchema,
        Type.Any({ description: 'The Organizations organization units included in the sync.' }),
      ]),
    ),
  },
  {
    ref: 'ResourceDataSyncAwsOrganizationsSource',
    description:
      "Information about the <code>AwsOrganizationsSource</code> resource data sync source. A sync source of this type can synchronize data from Organizations or, if an Amazon Web Services organization isn't present, from multiple Amazon Web Services Regions.",
  },
)

export type ResourceDataSyncAwsOrganizationsSource = Static<
  typeof ResourceDataSyncAwsOrganizationsSourceSchema
>

export const ResourceDataSyncSourceRegionSchema = Type.String({
  ref: 'ResourceDataSyncSourceRegion',
  minLength: 1,
  maxLength: 64,
})

export type ResourceDataSyncSourceRegion = Static<typeof ResourceDataSyncSourceRegionSchema>

export const ResourceDataSyncSourceRegionListSchema = Type.Array(
  ResourceDataSyncSourceRegionSchema,
  { ref: 'ResourceDataSyncSourceRegionList' },
)

export type ResourceDataSyncSourceRegionList = Static<typeof ResourceDataSyncSourceRegionListSchema>

export const ResourceDataSyncIncludeFutureRegionsSchema = Type.Boolean({
  ref: 'ResourceDataSyncIncludeFutureRegions',
})

export type ResourceDataSyncIncludeFutureRegions = Static<
  typeof ResourceDataSyncIncludeFutureRegionsSchema
>

export const ResourceDataSyncEnableAllOpsDataSourcesSchema = Type.Boolean({
  ref: 'ResourceDataSyncEnableAllOpsDataSources',
})

export type ResourceDataSyncEnableAllOpsDataSources = Static<
  typeof ResourceDataSyncEnableAllOpsDataSourcesSchema
>

export const ResourceDataSyncSourceSchema = Type.Object(
  {
    SourceType: Type.Intersect([
      ResourceDataSyncSourceTypeSchema,
      Type.Any({
        description:
          'The type of data source for the resource data sync. <code>SourceType</code> is either <code>AwsOrganizations</code> (if an organization is present in Organizations) or <code>SingleAccountMultiRegions</code>.',
      }),
    ]),
    AwsOrganizationsSource: Type.Optional(
      Type.Intersect([
        ResourceDataSyncAwsOrganizationsSourceSchema,
        Type.Any({
          description:
            'Information about the <code>AwsOrganizationsSource</code> resource data sync source. A sync source of this type can synchronize data from Organizations.',
        }),
      ]),
    ),
    SourceRegions: Type.Intersect([
      ResourceDataSyncSourceRegionListSchema,
      Type.Any({
        description:
          'The <code>SyncSource</code> Amazon Web Services Regions included in the resource data sync.',
      }),
    ]),
    IncludeFutureRegions: Type.Optional(
      Type.Intersect([
        ResourceDataSyncIncludeFutureRegionsSchema,
        Type.Any({
          description:
            'Whether to automatically synchronize and aggregate data from new Amazon Web Services Regions when those Regions come online.',
        }),
      ]),
    ),
    EnableAllOpsDataSources: Type.Optional(
      Type.Intersect([
        ResourceDataSyncEnableAllOpsDataSourcesSchema,
        Type.Any({
          description:
            'When you create a resource data sync, if you choose one of the Organizations options, then Systems Manager automatically enables all OpsData sources in the selected Amazon Web Services Regions for all Amazon Web Services accounts in your organization (or in the selected organization units). For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/Explorer-resouce-data-sync-multiple-accounts-and-regions.html">About multiple account and Region resource data syncs</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ResourceDataSyncSource',
    description: 'Information about the source of the data included in the resource data sync.',
  },
)

export type ResourceDataSyncSource = Static<typeof ResourceDataSyncSourceSchema>

export const CreateResourceDataSyncRequestSchema = Type.Object(
  {
    SyncName: Type.Intersect([
      ResourceDataSyncNameSchema,
      Type.Any({ description: 'A name for the configuration.' }),
    ]),
    S3Destination: Type.Optional(
      Type.Intersect([
        ResourceDataSyncS3DestinationSchema,
        Type.Any({
          description:
            'Amazon S3 configuration details for the sync. This parameter is required if the <code>SyncType</code> value is SyncToDestination.',
        }),
      ]),
    ),
    SyncType: Type.Optional(
      Type.Intersect([
        ResourceDataSyncTypeSchema,
        Type.Any({
          description:
            'Specify <code>SyncToDestination</code> to create a resource data sync that synchronizes data to an S3 bucket for Inventory. If you specify <code>SyncToDestination</code>, you must provide a value for <code>S3Destination</code>. Specify <code>SyncFromSource</code> to synchronize data from a single account and multiple Regions, or multiple Amazon Web Services accounts and Amazon Web Services Regions, as listed in Organizations for Explorer. If you specify <code>SyncFromSource</code>, you must provide a value for <code>SyncSource</code>. The default value is <code>SyncToDestination</code>.',
        }),
      ]),
    ),
    SyncSource: Type.Optional(
      Type.Intersect([
        ResourceDataSyncSourceSchema,
        Type.Any({
          description:
            'Specify information about the data sources to synchronize. This parameter is required if the <code>SyncType</code> value is SyncFromSource.',
        }),
      ]),
    ),
  },
  { ref: 'CreateResourceDataSyncRequest' },
)

export type CreateResourceDataSyncRequest = Static<typeof CreateResourceDataSyncRequestSchema>

export const ResourceDataSyncCountExceededExceptionSchema = Type.Any({
  ref: 'ResourceDataSyncCountExceededException',
})

export type ResourceDataSyncCountExceededException = Static<
  typeof ResourceDataSyncCountExceededExceptionSchema
>

export const ResourceDataSyncAlreadyExistsExceptionSchema = Type.Any({
  ref: 'ResourceDataSyncAlreadyExistsException',
})

export type ResourceDataSyncAlreadyExistsException = Static<
  typeof ResourceDataSyncAlreadyExistsExceptionSchema
>

export const ResourceDataSyncInvalidConfigurationExceptionSchema = Type.Any({
  ref: 'ResourceDataSyncInvalidConfigurationException',
})

export type ResourceDataSyncInvalidConfigurationException = Static<
  typeof ResourceDataSyncInvalidConfigurationExceptionSchema
>

export const DeleteActivationResultSchema = Type.Object({}, { ref: 'DeleteActivationResult' })

export type DeleteActivationResult = Static<typeof DeleteActivationResultSchema>

export const DeleteActivationRequestSchema = Type.Object(
  {
    ActivationId: Type.Intersect([
      ActivationIdSchema,
      Type.Any({ description: 'The ID of the activation that you want to delete.' }),
    ]),
  },
  { ref: 'DeleteActivationRequest' },
)

export type DeleteActivationRequest = Static<typeof DeleteActivationRequestSchema>

export const InvalidActivationIdSchema = Type.Any({ ref: 'InvalidActivationId' })

export type InvalidActivationId = Static<typeof InvalidActivationIdSchema>

export const InvalidActivationSchema = Type.Any({ ref: 'InvalidActivation' })

export type InvalidActivation = Static<typeof InvalidActivationSchema>

export const DeleteAssociationResultSchema = Type.Object({}, { ref: 'DeleteAssociationResult' })

export type DeleteAssociationResult = Static<typeof DeleteAssociationResultSchema>

export const DeleteAssociationRequestSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        DocumentARNSchema,
        Type.Any({ description: 'The name of the SSM document.' }),
      ]),
    ),
    InstanceId: Type.Optional(
      Type.Intersect([
        InstanceIdSchema,
        Type.Any({
          description:
            "<p>The managed node ID.</p> <note> <p> <code>InstanceId</code> has been deprecated. To specify a managed node ID for an association, use the <code>Targets</code> parameter. Requests that include the parameter <code>InstanceID</code> with Systems Manager documents (SSM documents) that use schema version 2.0 or later will fail. In addition, if you use the parameter <code>InstanceId</code>, you can't use the parameters <code>AssociationName</code>, <code>DocumentVersion</code>, <code>MaxErrors</code>, <code>MaxConcurrency</code>, <code>OutputLocation</code>, or <code>ScheduleExpression</code>. To use these parameters, you must use the <code>Targets</code> parameter.</p> </note>",
        }),
      ]),
    ),
    AssociationId: Type.Optional(
      Type.Intersect([
        AssociationIdSchema,
        Type.Any({ description: 'The association ID that you want to delete.' }),
      ]),
    ),
  },
  { ref: 'DeleteAssociationRequest' },
)

export type DeleteAssociationRequest = Static<typeof DeleteAssociationRequestSchema>

export const AssociationDoesNotExistSchema = Type.Any({ ref: 'AssociationDoesNotExist' })

export type AssociationDoesNotExist = Static<typeof AssociationDoesNotExistSchema>

export const DeleteDocumentResultSchema = Type.Object({}, { ref: 'DeleteDocumentResult' })

export type DeleteDocumentResult = Static<typeof DeleteDocumentResultSchema>

export const DeleteDocumentRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      DocumentNameSchema,
      Type.Any({ description: 'The name of the document.' }),
    ]),
    DocumentVersion: Type.Optional(
      Type.Intersect([
        DocumentVersionSchema,
        Type.Any({
          description:
            'The version of the document that you want to delete. If not provided, all versions of the document are deleted.',
        }),
      ]),
    ),
    VersionName: Type.Optional(
      Type.Intersect([
        DocumentVersionNameSchema,
        Type.Any({
          description:
            'The version name of the document that you want to delete. If not provided, all versions of the document are deleted.',
        }),
      ]),
    ),
    Force: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Some SSM document types require that you specify a <code>Force</code> flag before you can delete the document. For example, you must specify a <code>Force</code> flag to delete a document of type <code>ApplicationConfigurationSchema</code>. You can restrict access to the <code>Force</code> flag in an Identity and Access Management (IAM) policy.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteDocumentRequest' },
)

export type DeleteDocumentRequest = Static<typeof DeleteDocumentRequestSchema>

export const InvalidDocumentOperationSchema = Type.Any({ ref: 'InvalidDocumentOperation' })

export type InvalidDocumentOperation = Static<typeof InvalidDocumentOperationSchema>

export const AssociatedInstancesSchema = Type.Any({ ref: 'AssociatedInstances' })

export type AssociatedInstances = Static<typeof AssociatedInstancesSchema>

export const UUIDSchema = Type.String({
  ref: 'UUID',
  pattern: '[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}',
})

export type UUID = Static<typeof UUIDSchema>

export const InventoryItemTypeNameSchema = Type.String({
  ref: 'InventoryItemTypeName',
  pattern: '^(AWS|Custom):.*$',
  minLength: 1,
  maxLength: 100,
})

export type InventoryItemTypeName = Static<typeof InventoryItemTypeNameSchema>

export const TotalCountSchema = Type.Integer({ ref: 'TotalCount' })

export type TotalCount = Static<typeof TotalCountSchema>

export const RemainingCountSchema = Type.Integer({ ref: 'RemainingCount' })

export type RemainingCount = Static<typeof RemainingCountSchema>

export const InventoryItemSchemaVersionSchema = Type.String({
  ref: 'InventoryItemSchemaVersion',
  pattern: '^([0-9]{1,6})(\\.[0-9]{1,6})$',
})

export type InventoryItemSchemaVersion = Static<typeof InventoryItemSchemaVersionSchema>

export const ResourceCountSchema = Type.Integer({ ref: 'ResourceCount' })

export type ResourceCount = Static<typeof ResourceCountSchema>

export const InventoryDeletionSummaryItemSchema = Type.Object(
  {
    Version: Type.Optional(
      Type.Intersect([
        InventoryItemSchemaVersionSchema,
        Type.Any({ description: 'The inventory type version.' }),
      ]),
    ),
    Count: Type.Optional(
      Type.Intersect([
        ResourceCountSchema,
        Type.Any({ description: 'A count of the number of deleted items.' }),
      ]),
    ),
    RemainingCount: Type.Optional(
      Type.Intersect([
        RemainingCountSchema,
        Type.Any({ description: 'The remaining number of items to delete.' }),
      ]),
    ),
  },
  {
    ref: 'InventoryDeletionSummaryItem',
    description:
      'Either a count, remaining count, or a version number in a delete inventory summary.',
  },
)

export type InventoryDeletionSummaryItem = Static<typeof InventoryDeletionSummaryItemSchema>

export const InventoryDeletionSummaryItemsSchema = Type.Array(InventoryDeletionSummaryItemSchema, {
  ref: 'InventoryDeletionSummaryItems',
})

export type InventoryDeletionSummaryItems = Static<typeof InventoryDeletionSummaryItemsSchema>

export const InventoryDeletionSummarySchema = Type.Object(
  {
    TotalCount: Type.Optional(
      Type.Intersect([
        TotalCountSchema,
        Type.Any({
          description:
            "The total number of items to delete. This count doesn't change during the delete operation.",
        }),
      ]),
    ),
    RemainingCount: Type.Optional(
      Type.Intersect([
        RemainingCountSchema,
        Type.Any({ description: 'Remaining number of items to delete.' }),
      ]),
    ),
    SummaryItems: Type.Optional(
      Type.Intersect([
        InventoryDeletionSummaryItemsSchema,
        Type.Any({ description: 'A list of counts and versions for deleted items.' }),
      ]),
    ),
  },
  { ref: 'InventoryDeletionSummary', description: 'Information about the delete operation.' },
)

export type InventoryDeletionSummary = Static<typeof InventoryDeletionSummarySchema>

export const DeleteInventoryResultSchema = Type.Object(
  {
    DeletionId: Type.Optional(
      Type.Intersect([
        UUIDSchema,
        Type.Any({
          description:
            'Every <code>DeleteInventory</code> operation is assigned a unique ID. This option returns a unique ID. You can use this ID to query the status of a delete operation. This option is useful for ensuring that a delete operation has completed before you begin other operations. ',
        }),
      ]),
    ),
    TypeName: Type.Optional(
      Type.Intersect([
        InventoryItemTypeNameSchema,
        Type.Any({ description: 'The name of the inventory data type specified in the request.' }),
      ]),
    ),
    DeletionSummary: Type.Optional(
      Type.Intersect([
        InventoryDeletionSummarySchema,
        Type.Any({
          description:
            'A summary of the delete operation. For more information about this summary, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-inventory-custom.html#sysman-inventory-delete-summary">Deleting custom inventory</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteInventoryResult' },
)

export type DeleteInventoryResult = Static<typeof DeleteInventoryResultSchema>

export const InventorySchemaDeleteOptionSchema = Type.Union(
  [Type.Literal('DisableSchema'), Type.Literal('DeleteSchema')],
  { ref: 'InventorySchemaDeleteOption' },
)

export type InventorySchemaDeleteOption = Static<typeof InventorySchemaDeleteOptionSchema>

export const DryRunSchema = Type.Boolean({ ref: 'DryRun' })

export type DryRun = Static<typeof DryRunSchema>

export const DeleteInventoryRequestSchema = Type.Object(
  {
    TypeName: Type.Intersect([
      InventoryItemTypeNameSchema,
      Type.Any({
        description:
          'The name of the custom inventory type for which you want to delete either all previously collected data or the inventory type itself. ',
      }),
    ]),
    SchemaDeleteOption: Type.Optional(
      Type.Intersect([
        InventorySchemaDeleteOptionSchema,
        Type.Any({
          description:
            "<p>Use the <code>SchemaDeleteOption</code> to delete a custom inventory type (schema). If you don't choose this option, the system only deletes existing inventory data associated with the custom inventory type. Choose one of the following options:</p> <p>DisableSchema: If you choose this option, the system ignores all inventory data for the specified version, and any earlier versions. To enable this schema again, you must call the <code>PutInventory</code> operation for a version greater than the disabled version.</p> <p>DeleteSchema: This option deletes the specified custom type from the Inventory service. You can recreate the schema later, if you want.</p>",
        }),
      ]),
    ),
    DryRun: Type.Optional(
      Type.Intersect([
        DryRunSchema,
        Type.Any({
          description:
            'Use this option to view a summary of the deletion request without deleting any data or the data type. This option is useful when you only want to understand what will be deleted. Once you validate that the data to be deleted is what you intend to delete, you can run the same command without specifying the <code>DryRun</code> option.',
        }),
      ]),
    ),
    ClientToken: Type.Optional(
      Type.Intersect([UUIDSchema, Type.Any({ description: 'User-provided idempotency token.' })]),
    ),
  },
  { ref: 'DeleteInventoryRequest' },
)

export type DeleteInventoryRequest = Static<typeof DeleteInventoryRequestSchema>

export const InvalidTypeNameExceptionSchema = Type.Any({ ref: 'InvalidTypeNameException' })

export type InvalidTypeNameException = Static<typeof InvalidTypeNameExceptionSchema>

export const InvalidOptionExceptionSchema = Type.Any({ ref: 'InvalidOptionException' })

export type InvalidOptionException = Static<typeof InvalidOptionExceptionSchema>

export const InvalidDeleteInventoryParametersExceptionSchema = Type.Any({
  ref: 'InvalidDeleteInventoryParametersException',
})

export type InvalidDeleteInventoryParametersException = Static<
  typeof InvalidDeleteInventoryParametersExceptionSchema
>

export const InvalidInventoryRequestExceptionSchema = Type.Any({
  ref: 'InvalidInventoryRequestException',
})

export type InvalidInventoryRequestException = Static<typeof InvalidInventoryRequestExceptionSchema>

export const DeleteMaintenanceWindowResultSchema = Type.Object(
  {
    WindowId: Type.Optional(
      Type.Intersect([
        MaintenanceWindowIdSchema,
        Type.Any({ description: 'The ID of the deleted maintenance window.' }),
      ]),
    ),
  },
  { ref: 'DeleteMaintenanceWindowResult' },
)

export type DeleteMaintenanceWindowResult = Static<typeof DeleteMaintenanceWindowResultSchema>

export const DeleteMaintenanceWindowRequestSchema = Type.Object(
  {
    WindowId: Type.Intersect([
      MaintenanceWindowIdSchema,
      Type.Any({ description: 'The ID of the maintenance window to delete.' }),
    ]),
  },
  { ref: 'DeleteMaintenanceWindowRequest' },
)

export type DeleteMaintenanceWindowRequest = Static<typeof DeleteMaintenanceWindowRequestSchema>

export const DeleteOpsMetadataResultSchema = Type.Object({}, { ref: 'DeleteOpsMetadataResult' })

export type DeleteOpsMetadataResult = Static<typeof DeleteOpsMetadataResultSchema>

export const DeleteOpsMetadataRequestSchema = Type.Object(
  {
    OpsMetadataArn: Type.Intersect([
      OpsMetadataArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of an OpsMetadata Object to delete.',
      }),
    ]),
  },
  { ref: 'DeleteOpsMetadataRequest' },
)

export type DeleteOpsMetadataRequest = Static<typeof DeleteOpsMetadataRequestSchema>

export const OpsMetadataNotFoundExceptionSchema = Type.Any({ ref: 'OpsMetadataNotFoundException' })

export type OpsMetadataNotFoundException = Static<typeof OpsMetadataNotFoundExceptionSchema>

export const DeleteParameterResultSchema = Type.Object({}, { ref: 'DeleteParameterResult' })

export type DeleteParameterResult = Static<typeof DeleteParameterResultSchema>

export const PSParameterNameSchema = Type.String({
  ref: 'PSParameterName',
  minLength: 1,
  maxLength: 2048,
})

export type PSParameterName = Static<typeof PSParameterNameSchema>

export const DeleteParameterRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      PSParameterNameSchema,
      Type.Any({ description: 'The name of the parameter to delete.' }),
    ]),
  },
  { ref: 'DeleteParameterRequest' },
)

export type DeleteParameterRequest = Static<typeof DeleteParameterRequestSchema>

export const ParameterNotFoundSchema = Type.Any({ ref: 'ParameterNotFound' })

export type ParameterNotFound = Static<typeof ParameterNotFoundSchema>

export const ParameterNameListSchema = Type.Array(PSParameterNameSchema, {
  ref: 'ParameterNameList',
  minItems: 1,
  maxItems: 10,
})

export type ParameterNameList = Static<typeof ParameterNameListSchema>

export const DeleteParametersResultSchema = Type.Object(
  {
    DeletedParameters: Type.Optional(
      Type.Intersect([
        ParameterNameListSchema,
        Type.Any({ description: 'The names of the deleted parameters.' }),
      ]),
    ),
    InvalidParameters: Type.Optional(
      Type.Intersect([
        ParameterNameListSchema,
        Type.Any({
          description:
            "The names of parameters that weren't deleted because the parameters aren't valid.",
        }),
      ]),
    ),
  },
  { ref: 'DeleteParametersResult' },
)

export type DeleteParametersResult = Static<typeof DeleteParametersResultSchema>

export const DeleteParametersRequestSchema = Type.Object(
  {
    Names: Type.Intersect([
      ParameterNameListSchema,
      Type.Any({
        description:
          'The names of the parameters to delete. After deleting a parameter, wait for at least 30 seconds to create a parameter with the same name.',
      }),
    ]),
  },
  { ref: 'DeleteParametersRequest' },
)

export type DeleteParametersRequest = Static<typeof DeleteParametersRequestSchema>

export const DeletePatchBaselineResultSchema = Type.Object(
  {
    BaselineId: Type.Optional(
      Type.Intersect([
        BaselineIdSchema,
        Type.Any({ description: 'The ID of the deleted patch baseline.' }),
      ]),
    ),
  },
  { ref: 'DeletePatchBaselineResult' },
)

export type DeletePatchBaselineResult = Static<typeof DeletePatchBaselineResultSchema>

export const DeletePatchBaselineRequestSchema = Type.Object(
  {
    BaselineId: Type.Intersect([
      BaselineIdSchema,
      Type.Any({ description: 'The ID of the patch baseline to delete.' }),
    ]),
  },
  { ref: 'DeletePatchBaselineRequest' },
)

export type DeletePatchBaselineRequest = Static<typeof DeletePatchBaselineRequestSchema>

export const ResourceInUseExceptionSchema = Type.Any({ ref: 'ResourceInUseException' })

export type ResourceInUseException = Static<typeof ResourceInUseExceptionSchema>

export const DeleteResourceDataSyncResultSchema = Type.Object(
  {},
  { ref: 'DeleteResourceDataSyncResult' },
)

export type DeleteResourceDataSyncResult = Static<typeof DeleteResourceDataSyncResultSchema>

export const DeleteResourceDataSyncRequestSchema = Type.Object(
  {
    SyncName: Type.Intersect([
      ResourceDataSyncNameSchema,
      Type.Any({ description: 'The name of the configuration to delete.' }),
    ]),
    SyncType: Type.Optional(
      Type.Intersect([
        ResourceDataSyncTypeSchema,
        Type.Any({ description: 'Specify the type of resource data sync to delete.' }),
      ]),
    ),
  },
  { ref: 'DeleteResourceDataSyncRequest' },
)

export type DeleteResourceDataSyncRequest = Static<typeof DeleteResourceDataSyncRequestSchema>

export const ResourceDataSyncNotFoundExceptionSchema = Type.Any({
  ref: 'ResourceDataSyncNotFoundException',
})

export type ResourceDataSyncNotFoundException = Static<
  typeof ResourceDataSyncNotFoundExceptionSchema
>

export const DeleteResourcePolicyResponseSchema = Type.Object(
  {},
  { ref: 'DeleteResourcePolicyResponse' },
)

export type DeleteResourcePolicyResponse = Static<typeof DeleteResourcePolicyResponseSchema>

export const ResourceArnStringSchema = Type.String({
  ref: 'ResourceArnString',
  minLength: 20,
  maxLength: 2048,
})

export type ResourceArnString = Static<typeof ResourceArnStringSchema>

export const PolicyIdSchema = Type.String({ ref: 'PolicyId' })

export type PolicyId = Static<typeof PolicyIdSchema>

export const PolicyHashSchema = Type.String({ ref: 'PolicyHash' })

export type PolicyHash = Static<typeof PolicyHashSchema>

export const DeleteResourcePolicyRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ResourceArnStringSchema,
      Type.Any({
        description:
          'Amazon Resource Name (ARN) of the resource to which the policies are attached.',
      }),
    ]),
    PolicyId: Type.Intersect([PolicyIdSchema, Type.Any({ description: 'The policy ID.' })]),
    PolicyHash: Type.Intersect([
      PolicyHashSchema,
      Type.Any({
        description:
          'ID of the current policy version. The hash helps to prevent multiple calls from attempting to overwrite a policy.',
      }),
    ]),
  },
  { ref: 'DeleteResourcePolicyRequest' },
)

export type DeleteResourcePolicyRequest = Static<typeof DeleteResourcePolicyRequestSchema>

export const ResourcePolicyInvalidParameterExceptionSchema = Type.Any({
  ref: 'ResourcePolicyInvalidParameterException',
})

export type ResourcePolicyInvalidParameterException = Static<
  typeof ResourcePolicyInvalidParameterExceptionSchema
>

export const ResourcePolicyConflictExceptionSchema = Type.Any({
  ref: 'ResourcePolicyConflictException',
})

export type ResourcePolicyConflictException = Static<typeof ResourcePolicyConflictExceptionSchema>

export const DeregisterManagedInstanceResultSchema = Type.Object(
  {},
  { ref: 'DeregisterManagedInstanceResult' },
)

export type DeregisterManagedInstanceResult = Static<typeof DeregisterManagedInstanceResultSchema>

export const ManagedInstanceIdSchema = Type.String({
  ref: 'ManagedInstanceId',
  pattern: '(^mi-[0-9a-f]{17}$)|(^eks_c:[0-9A-Za-z][A-Za-z0-9\\-_]{0,99}_\\w{17}$)',
  minLength: 20,
  maxLength: 124,
})

export type ManagedInstanceId = Static<typeof ManagedInstanceIdSchema>

export const DeregisterManagedInstanceRequestSchema = Type.Object(
  {
    InstanceId: Type.Intersect([
      ManagedInstanceIdSchema,
      Type.Any({
        description:
          'The ID assigned to the managed node when you registered it using the activation process. ',
      }),
    ]),
  },
  { ref: 'DeregisterManagedInstanceRequest' },
)

export type DeregisterManagedInstanceRequest = Static<typeof DeregisterManagedInstanceRequestSchema>

export const PatchGroupSchema = Type.String({
  ref: 'PatchGroup',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 256,
})

export type PatchGroup = Static<typeof PatchGroupSchema>

export const DeregisterPatchBaselineForPatchGroupResultSchema = Type.Object(
  {
    BaselineId: Type.Optional(
      Type.Intersect([
        BaselineIdSchema,
        Type.Any({
          description: 'The ID of the patch baseline the patch group was deregistered from.',
        }),
      ]),
    ),
    PatchGroup: Type.Optional(
      Type.Intersect([
        PatchGroupSchema,
        Type.Any({
          description: 'The name of the patch group deregistered from the patch baseline.',
        }),
      ]),
    ),
  },
  { ref: 'DeregisterPatchBaselineForPatchGroupResult' },
)

export type DeregisterPatchBaselineForPatchGroupResult = Static<
  typeof DeregisterPatchBaselineForPatchGroupResultSchema
>

export const DeregisterPatchBaselineForPatchGroupRequestSchema = Type.Object(
  {
    BaselineId: Type.Intersect([
      BaselineIdSchema,
      Type.Any({ description: 'The ID of the patch baseline to deregister the patch group from.' }),
    ]),
    PatchGroup: Type.Intersect([
      PatchGroupSchema,
      Type.Any({
        description:
          'The name of the patch group that should be deregistered from the patch baseline.',
      }),
    ]),
  },
  { ref: 'DeregisterPatchBaselineForPatchGroupRequest' },
)

export type DeregisterPatchBaselineForPatchGroupRequest = Static<
  typeof DeregisterPatchBaselineForPatchGroupRequestSchema
>

export const MaintenanceWindowTargetIdSchema = Type.String({
  ref: 'MaintenanceWindowTargetId',
  pattern: '^[0-9a-fA-F]{8}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{12}$',
  minLength: 36,
  maxLength: 36,
})

export type MaintenanceWindowTargetId = Static<typeof MaintenanceWindowTargetIdSchema>

export const DeregisterTargetFromMaintenanceWindowResultSchema = Type.Object(
  {
    WindowId: Type.Optional(
      Type.Intersect([
        MaintenanceWindowIdSchema,
        Type.Any({ description: 'The ID of the maintenance window the target was removed from.' }),
      ]),
    ),
    WindowTargetId: Type.Optional(
      Type.Intersect([
        MaintenanceWindowTargetIdSchema,
        Type.Any({ description: 'The ID of the removed target definition.' }),
      ]),
    ),
  },
  { ref: 'DeregisterTargetFromMaintenanceWindowResult' },
)

export type DeregisterTargetFromMaintenanceWindowResult = Static<
  typeof DeregisterTargetFromMaintenanceWindowResultSchema
>

export const DeregisterTargetFromMaintenanceWindowRequestSchema = Type.Object(
  {
    WindowId: Type.Intersect([
      MaintenanceWindowIdSchema,
      Type.Any({
        description: 'The ID of the maintenance window the target should be removed from.',
      }),
    ]),
    WindowTargetId: Type.Intersect([
      MaintenanceWindowTargetIdSchema,
      Type.Any({ description: 'The ID of the target definition to remove.' }),
    ]),
    Safe: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "The system checks if the target is being referenced by a task. If the target is being referenced, the system returns an error and doesn't deregister the target from the maintenance window.",
        }),
      ]),
    ),
  },
  { ref: 'DeregisterTargetFromMaintenanceWindowRequest' },
)

export type DeregisterTargetFromMaintenanceWindowRequest = Static<
  typeof DeregisterTargetFromMaintenanceWindowRequestSchema
>

export const TargetInUseExceptionSchema = Type.Any({ ref: 'TargetInUseException' })

export type TargetInUseException = Static<typeof TargetInUseExceptionSchema>

export const MaintenanceWindowTaskIdSchema = Type.String({
  ref: 'MaintenanceWindowTaskId',
  pattern: '^[0-9a-fA-F]{8}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{12}$',
  minLength: 36,
  maxLength: 36,
})

export type MaintenanceWindowTaskId = Static<typeof MaintenanceWindowTaskIdSchema>

export const DeregisterTaskFromMaintenanceWindowResultSchema = Type.Object(
  {
    WindowId: Type.Optional(
      Type.Intersect([
        MaintenanceWindowIdSchema,
        Type.Any({ description: 'The ID of the maintenance window the task was removed from.' }),
      ]),
    ),
    WindowTaskId: Type.Optional(
      Type.Intersect([
        MaintenanceWindowTaskIdSchema,
        Type.Any({ description: 'The ID of the task removed from the maintenance window.' }),
      ]),
    ),
  },
  { ref: 'DeregisterTaskFromMaintenanceWindowResult' },
)

export type DeregisterTaskFromMaintenanceWindowResult = Static<
  typeof DeregisterTaskFromMaintenanceWindowResultSchema
>

export const DeregisterTaskFromMaintenanceWindowRequestSchema = Type.Object(
  {
    WindowId: Type.Intersect([
      MaintenanceWindowIdSchema,
      Type.Any({
        description: 'The ID of the maintenance window the task should be removed from.',
      }),
    ]),
    WindowTaskId: Type.Intersect([
      MaintenanceWindowTaskIdSchema,
      Type.Any({ description: 'The ID of the task to remove from the maintenance window.' }),
    ]),
  },
  { ref: 'DeregisterTaskFromMaintenanceWindowRequest' },
)

export type DeregisterTaskFromMaintenanceWindowRequest = Static<
  typeof DeregisterTaskFromMaintenanceWindowRequestSchema
>

export const RegistrationsCountSchema = Type.Integer({
  ref: 'RegistrationsCount',
  minimum: 1,
  maximum: 1000,
})

export type RegistrationsCount = Static<typeof RegistrationsCountSchema>

export const CreatedDateSchema = Type.String({ ref: 'CreatedDate', format: 'date-time' })

export type CreatedDate = Static<typeof CreatedDateSchema>

export const ActivationSchema = Type.Object(
  {
    ActivationId: Type.Optional(
      Type.Intersect([
        ActivationIdSchema,
        Type.Any({
          description: 'The ID created by Systems Manager when you submitted the activation.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        ActivationDescriptionSchema,
        Type.Any({ description: 'A user defined description of the activation.' }),
      ]),
    ),
    DefaultInstanceName: Type.Optional(
      Type.Intersect([
        DefaultInstanceNameSchema,
        Type.Any({ description: 'A name for the managed node when it is created.' }),
      ]),
    ),
    IamRole: Type.Optional(
      Type.Intersect([
        IamRoleSchema,
        Type.Any({
          description:
            'The Identity and Access Management (IAM) role to assign to the managed node.',
        }),
      ]),
    ),
    RegistrationLimit: Type.Optional(
      Type.Intersect([
        RegistrationLimitSchema,
        Type.Any({
          description:
            'The maximum number of managed nodes that can be registered using this activation.',
        }),
      ]),
    ),
    RegistrationsCount: Type.Optional(
      Type.Intersect([
        RegistrationsCountSchema,
        Type.Any({
          description: 'The number of managed nodes already registered with this activation.',
        }),
      ]),
    ),
    ExpirationDate: Type.Optional(
      Type.Intersect([
        ExpirationDateSchema,
        Type.Any({
          description:
            'The date when this activation can no longer be used to register managed nodes.',
        }),
      ]),
    ),
    Expired: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether or not the activation is expired.' }),
      ]),
    ),
    CreatedDate: Type.Optional(
      Type.Intersect([
        CreatedDateSchema,
        Type.Any({ description: 'The date the activation was created.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'Tags assigned to the activation.' }),
      ]),
    ),
  },
  {
    ref: 'Activation',
    description:
      'An activation registers one or more on-premises servers or virtual machines (VMs) with Amazon Web Services so that you can configure those servers or VMs using Run Command. A server or VM that has been registered with Amazon Web Services Systems Manager is called a managed node.',
  },
)

export type Activation = Static<typeof ActivationSchema>

export const ActivationListSchema = Type.Array(ActivationSchema, { ref: 'ActivationList' })

export type ActivationList = Static<typeof ActivationListSchema>

export const NextTokenSchema = Type.String({ ref: 'NextToken' })

export type NextToken = Static<typeof NextTokenSchema>

export const DescribeActivationsResultSchema = Type.Object(
  {
    ActivationList: Type.Optional(
      Type.Intersect([
        ActivationListSchema,
        Type.Any({ description: 'A list of activations for your Amazon Web Services account.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. Use this token to get the next set of results. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeActivationsResult' },
)

export type DescribeActivationsResult = Static<typeof DescribeActivationsResultSchema>

export const DescribeActivationsFilterKeysSchema = Type.Union(
  [Type.Literal('ActivationIds'), Type.Literal('DefaultInstanceName'), Type.Literal('IamRole')],
  { ref: 'DescribeActivationsFilterKeys' },
)

export type DescribeActivationsFilterKeys = Static<typeof DescribeActivationsFilterKeysSchema>

export const StringListSchema = Type.Array(StringSchema, { ref: 'StringList' })

export type StringList = Static<typeof StringListSchema>

export const DescribeActivationsFilterSchema = Type.Object(
  {
    FilterKey: Type.Optional(
      Type.Intersect([
        DescribeActivationsFilterKeysSchema,
        Type.Any({ description: 'The name of the filter.' }),
      ]),
    ),
    FilterValues: Type.Optional(
      Type.Intersect([StringListSchema, Type.Any({ description: 'The filter values.' })]),
    ),
  },
  { ref: 'DescribeActivationsFilter', description: 'Filter for the DescribeActivation API.' },
)

export type DescribeActivationsFilter = Static<typeof DescribeActivationsFilterSchema>

export const DescribeActivationsFilterListSchema = Type.Array(DescribeActivationsFilterSchema, {
  ref: 'DescribeActivationsFilterList',
})

export type DescribeActivationsFilterList = Static<typeof DescribeActivationsFilterListSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 50 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const DescribeActivationsRequestSchema = Type.Object(
  {
    Filters: Type.Optional(
      Type.Intersect([
        DescribeActivationsFilterListSchema,
        Type.Any({ description: 'A filter to view information about your activations.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'A token to start the list. Use this token to get the next set of results. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeActivationsRequest' },
)

export type DescribeActivationsRequest = Static<typeof DescribeActivationsRequestSchema>

export const InvalidFilterSchema = Type.Any({ ref: 'InvalidFilter' })

export type InvalidFilter = Static<typeof InvalidFilterSchema>

export const InvalidNextTokenSchema = Type.Any({ ref: 'InvalidNextToken' })

export type InvalidNextToken = Static<typeof InvalidNextTokenSchema>

export const DescribeAssociationResultSchema = Type.Object(
  {
    AssociationDescription: Type.Optional(
      Type.Intersect([
        AssociationDescriptionSchema,
        Type.Any({ description: 'Information about the association.' }),
      ]),
    ),
  },
  { ref: 'DescribeAssociationResult' },
)

export type DescribeAssociationResult = Static<typeof DescribeAssociationResultSchema>

export const DescribeAssociationRequestSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        DocumentARNSchema,
        Type.Any({ description: 'The name of the SSM document.' }),
      ]),
    ),
    InstanceId: Type.Optional(
      Type.Intersect([InstanceIdSchema, Type.Any({ description: 'The managed node ID.' })]),
    ),
    AssociationId: Type.Optional(
      Type.Intersect([
        AssociationIdSchema,
        Type.Any({ description: 'The association ID for which you want information.' }),
      ]),
    ),
    AssociationVersion: Type.Optional(
      Type.Intersect([
        AssociationVersionSchema,
        Type.Any({
          description:
            'Specify the association version to retrieve. To view the latest version, either specify <code>$LATEST</code> for this parameter, or omit this parameter. To view a list of all associations for a managed node, use <a>ListAssociations</a>. To get a list of versions for a specific association, use <a>ListAssociationVersions</a>. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAssociationRequest' },
)

export type DescribeAssociationRequest = Static<typeof DescribeAssociationRequestSchema>

export const InvalidAssociationVersionSchema = Type.Any({ ref: 'InvalidAssociationVersion' })

export type InvalidAssociationVersion = Static<typeof InvalidAssociationVersionSchema>

export const AssociationExecutionIdSchema = Type.String({
  ref: 'AssociationExecutionId',
  pattern: '[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}',
})

export type AssociationExecutionId = Static<typeof AssociationExecutionIdSchema>

export const AssociationResourceIdSchema = Type.String({
  ref: 'AssociationResourceId',
  minLength: 1,
  maxLength: 100,
})

export type AssociationResourceId = Static<typeof AssociationResourceIdSchema>

export const AssociationResourceTypeSchema = Type.String({
  ref: 'AssociationResourceType',
  minLength: 1,
  maxLength: 50,
})

export type AssociationResourceType = Static<typeof AssociationResourceTypeSchema>

export const OutputSourceIdSchema = Type.String({
  ref: 'OutputSourceId',
  minLength: 36,
  maxLength: 36,
})

export type OutputSourceId = Static<typeof OutputSourceIdSchema>

export const OutputSourceTypeSchema = Type.String({ ref: 'OutputSourceType' })

export type OutputSourceType = Static<typeof OutputSourceTypeSchema>

export const OutputSourceSchema = Type.Object(
  {
    OutputSourceId: Type.Optional(
      Type.Intersect([
        OutputSourceIdSchema,
        Type.Any({
          description: 'The ID of the output source, for example the URL of an S3 bucket.',
        }),
      ]),
    ),
    OutputSourceType: Type.Optional(
      Type.Intersect([
        OutputSourceTypeSchema,
        Type.Any({
          description:
            'The type of source where the association execution details are stored, for example, Amazon S3.',
        }),
      ]),
    ),
  },
  {
    ref: 'OutputSource',
    description: 'Information about the source where the association execution details are stored.',
  },
)

export type OutputSource = Static<typeof OutputSourceSchema>

export const AssociationExecutionTargetSchema = Type.Object(
  {
    AssociationId: Type.Optional(
      Type.Intersect([AssociationIdSchema, Type.Any({ description: 'The association ID.' })]),
    ),
    AssociationVersion: Type.Optional(
      Type.Intersect([
        AssociationVersionSchema,
        Type.Any({ description: 'The association version.' }),
      ]),
    ),
    ExecutionId: Type.Optional(
      Type.Intersect([
        AssociationExecutionIdSchema,
        Type.Any({ description: 'The execution ID.' }),
      ]),
    ),
    ResourceId: Type.Optional(
      Type.Intersect([
        AssociationResourceIdSchema,
        Type.Any({
          description:
            'The resource ID, for example, the managed node ID where the association ran.',
        }),
      ]),
    ),
    ResourceType: Type.Optional(
      Type.Intersect([
        AssociationResourceTypeSchema,
        Type.Any({ description: 'The resource type, for example, EC2.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusNameSchema,
        Type.Any({ description: 'The association execution status.' }),
      ]),
    ),
    DetailedStatus: Type.Optional(
      Type.Intersect([
        StatusNameSchema,
        Type.Any({ description: 'Detailed information about the execution status.' }),
      ]),
    ),
    LastExecutionDate: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date of the last execution.' }),
      ]),
    ),
    OutputSource: Type.Optional(
      Type.Intersect([
        OutputSourceSchema,
        Type.Any({ description: 'The location where the association details are saved.' }),
      ]),
    ),
  },
  {
    ref: 'AssociationExecutionTarget',
    description: 'Includes information about the specified association execution.',
  },
)

export type AssociationExecutionTarget = Static<typeof AssociationExecutionTargetSchema>

export const AssociationExecutionTargetsListSchema = Type.Array(AssociationExecutionTargetSchema, {
  ref: 'AssociationExecutionTargetsList',
})

export type AssociationExecutionTargetsList = Static<typeof AssociationExecutionTargetsListSchema>

export const DescribeAssociationExecutionTargetsResultSchema = Type.Object(
  {
    AssociationExecutionTargets: Type.Optional(
      Type.Intersect([
        AssociationExecutionTargetsListSchema,
        Type.Any({ description: 'Information about the execution.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. Use this token to get the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAssociationExecutionTargetsResult' },
)

export type DescribeAssociationExecutionTargetsResult = Static<
  typeof DescribeAssociationExecutionTargetsResultSchema
>

export const AssociationExecutionTargetsFilterKeySchema = Type.Union(
  [Type.Literal('Status'), Type.Literal('ResourceId'), Type.Literal('ResourceType')],
  { ref: 'AssociationExecutionTargetsFilterKey' },
)

export type AssociationExecutionTargetsFilterKey = Static<
  typeof AssociationExecutionTargetsFilterKeySchema
>

export const AssociationExecutionTargetsFilterValueSchema = Type.String({
  ref: 'AssociationExecutionTargetsFilterValue',
  minLength: 1,
})

export type AssociationExecutionTargetsFilterValue = Static<
  typeof AssociationExecutionTargetsFilterValueSchema
>

export const AssociationExecutionTargetsFilterSchema = Type.Object(
  {
    Key: Type.Intersect([
      AssociationExecutionTargetsFilterKeySchema,
      Type.Any({ description: 'The key value used in the request.' }),
    ]),
    Value: Type.Intersect([
      AssociationExecutionTargetsFilterValueSchema,
      Type.Any({ description: 'The value specified for the key.' }),
    ]),
  },
  {
    ref: 'AssociationExecutionTargetsFilter',
    description: 'Filters for the association execution.',
  },
)

export type AssociationExecutionTargetsFilter = Static<
  typeof AssociationExecutionTargetsFilterSchema
>

export const AssociationExecutionTargetsFilterListSchema = Type.Array(
  AssociationExecutionTargetsFilterSchema,
  { ref: 'AssociationExecutionTargetsFilterList', minItems: 1 },
)

export type AssociationExecutionTargetsFilterList = Static<
  typeof AssociationExecutionTargetsFilterListSchema
>

export const DescribeAssociationExecutionTargetsRequestSchema = Type.Object(
  {
    AssociationId: Type.Intersect([
      AssociationIdSchema,
      Type.Any({
        description:
          'The association ID that includes the execution for which you want to view details.',
      }),
    ]),
    ExecutionId: Type.Intersect([
      AssociationExecutionIdSchema,
      Type.Any({ description: 'The execution ID for which you want to view details.' }),
    ]),
    Filters: Type.Optional(
      Type.Intersect([
        AssociationExecutionTargetsFilterListSchema,
        Type.Any({
          description:
            '<p>Filters for the request. You can specify the following filters and values.</p> <p>Status (EQUAL)</p> <p>ResourceId (EQUAL)</p> <p>ResourceType (EQUAL)</p>',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'A token to start the list. Use this token to get the next set of results. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAssociationExecutionTargetsRequest' },
)

export type DescribeAssociationExecutionTargetsRequest = Static<
  typeof DescribeAssociationExecutionTargetsRequestSchema
>

export const AssociationExecutionDoesNotExistSchema = Type.Any({
  ref: 'AssociationExecutionDoesNotExist',
})

export type AssociationExecutionDoesNotExist = Static<typeof AssociationExecutionDoesNotExistSchema>

export const ResourceCountByStatusSchema = Type.String({ ref: 'ResourceCountByStatus' })

export type ResourceCountByStatus = Static<typeof ResourceCountByStatusSchema>

export const AssociationExecutionSchema = Type.Object(
  {
    AssociationId: Type.Optional(
      Type.Intersect([AssociationIdSchema, Type.Any({ description: 'The association ID.' })]),
    ),
    AssociationVersion: Type.Optional(
      Type.Intersect([
        AssociationVersionSchema,
        Type.Any({ description: 'The association version.' }),
      ]),
    ),
    ExecutionId: Type.Optional(
      Type.Intersect([
        AssociationExecutionIdSchema,
        Type.Any({ description: 'The execution ID for the association.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusNameSchema,
        Type.Any({ description: 'The status of the association execution.' }),
      ]),
    ),
    DetailedStatus: Type.Optional(
      Type.Intersect([
        StatusNameSchema,
        Type.Any({ description: 'Detailed status information about the execution.' }),
      ]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The time the execution started.' }),
      ]),
    ),
    LastExecutionDate: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date of the last execution.' }),
      ]),
    ),
    ResourceCountByStatus: Type.Optional(
      Type.Intersect([
        ResourceCountByStatusSchema,
        Type.Any({
          description:
            'An aggregate status of the resources in the execution based on the status type.',
        }),
      ]),
    ),
    AlarmConfiguration: Type.Optional(AlarmConfigurationSchema),
    TriggeredAlarms: Type.Optional(
      Type.Intersect([
        AlarmStateInformationListSchema,
        Type.Any({ description: 'The CloudWatch alarms that were invoked by the association.' }),
      ]),
    ),
  },
  {
    ref: 'AssociationExecution',
    description: 'Includes information about the specified association.',
  },
)

export type AssociationExecution = Static<typeof AssociationExecutionSchema>

export const AssociationExecutionsListSchema = Type.Array(AssociationExecutionSchema, {
  ref: 'AssociationExecutionsList',
})

export type AssociationExecutionsList = Static<typeof AssociationExecutionsListSchema>

export const DescribeAssociationExecutionsResultSchema = Type.Object(
  {
    AssociationExecutions: Type.Optional(
      Type.Intersect([
        AssociationExecutionsListSchema,
        Type.Any({ description: 'A list of the executions for the specified association ID.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. Use this token to get the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAssociationExecutionsResult' },
)

export type DescribeAssociationExecutionsResult = Static<
  typeof DescribeAssociationExecutionsResultSchema
>

export const AssociationExecutionFilterKeySchema = Type.Union(
  [Type.Literal('ExecutionId'), Type.Literal('Status'), Type.Literal('CreatedTime')],
  { ref: 'AssociationExecutionFilterKey' },
)

export type AssociationExecutionFilterKey = Static<typeof AssociationExecutionFilterKeySchema>

export const AssociationExecutionFilterValueSchema = Type.String({
  ref: 'AssociationExecutionFilterValue',
  minLength: 1,
})

export type AssociationExecutionFilterValue = Static<typeof AssociationExecutionFilterValueSchema>

export const AssociationFilterOperatorTypeSchema = Type.Union(
  [Type.Literal('EQUAL'), Type.Literal('LESS_THAN'), Type.Literal('GREATER_THAN')],
  { ref: 'AssociationFilterOperatorType' },
)

export type AssociationFilterOperatorType = Static<typeof AssociationFilterOperatorTypeSchema>

export const AssociationExecutionFilterSchema = Type.Object(
  {
    Key: Type.Intersect([
      AssociationExecutionFilterKeySchema,
      Type.Any({ description: 'The key value used in the request.' }),
    ]),
    Value: Type.Intersect([
      AssociationExecutionFilterValueSchema,
      Type.Any({ description: 'The value specified for the key.' }),
    ]),
    Type: Type.Intersect([
      AssociationFilterOperatorTypeSchema,
      Type.Any({ description: 'The filter type specified in the request.' }),
    ]),
  },
  { ref: 'AssociationExecutionFilter', description: 'Filters used in the request.' },
)

export type AssociationExecutionFilter = Static<typeof AssociationExecutionFilterSchema>

export const AssociationExecutionFilterListSchema = Type.Array(AssociationExecutionFilterSchema, {
  ref: 'AssociationExecutionFilterList',
  minItems: 1,
})

export type AssociationExecutionFilterList = Static<typeof AssociationExecutionFilterListSchema>

export const DescribeAssociationExecutionsRequestSchema = Type.Object(
  {
    AssociationId: Type.Intersect([
      AssociationIdSchema,
      Type.Any({
        description: 'The association ID for which you want to view execution history details.',
      }),
    ]),
    Filters: Type.Optional(
      Type.Intersect([
        AssociationExecutionFilterListSchema,
        Type.Any({
          description:
            '<p>Filters for the request. You can specify the following filters and values.</p> <p>ExecutionId (EQUAL)</p> <p>Status (EQUAL)</p> <p>CreatedTime (EQUAL, GREATER_THAN, LESS_THAN)</p>',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'A token to start the list. Use this token to get the next set of results. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAssociationExecutionsRequest' },
)

export type DescribeAssociationExecutionsRequest = Static<
  typeof DescribeAssociationExecutionsRequestSchema
>

export const AutomationExecutionIdSchema = Type.String({
  ref: 'AutomationExecutionId',
  minLength: 36,
  maxLength: 36,
})

export type AutomationExecutionId = Static<typeof AutomationExecutionIdSchema>

export const AutomationExecutionStatusSchema = Type.Union(
  [
    Type.Literal('Pending'),
    Type.Literal('InProgress'),
    Type.Literal('Waiting'),
    Type.Literal('Success'),
    Type.Literal('TimedOut'),
    Type.Literal('Cancelling'),
    Type.Literal('Cancelled'),
    Type.Literal('Failed'),
    Type.Literal('PendingApproval'),
    Type.Literal('Approved'),
    Type.Literal('Rejected'),
    Type.Literal('Scheduled'),
    Type.Literal('RunbookInProgress'),
    Type.Literal('PendingChangeCalendarOverride'),
    Type.Literal('ChangeCalendarOverrideApproved'),
    Type.Literal('ChangeCalendarOverrideRejected'),
    Type.Literal('CompletedWithSuccess'),
    Type.Literal('CompletedWithFailure'),
  ],
  { ref: 'AutomationExecutionStatus' },
)

export type AutomationExecutionStatus = Static<typeof AutomationExecutionStatusSchema>

export const AutomationParameterValueSchema = Type.String({
  ref: 'AutomationParameterValue',
  minLength: 1,
  maxLength: 512,
})

export type AutomationParameterValue = Static<typeof AutomationParameterValueSchema>

export const AutomationParameterValueListSchema = Type.Array(AutomationParameterValueSchema, {
  ref: 'AutomationParameterValueList',
  minItems: 0,
  maxItems: 50,
})

export type AutomationParameterValueList = Static<typeof AutomationParameterValueListSchema>

export const AutomationParameterMapSchema = Type.Record(
  Type.String(),
  AutomationParameterValueListSchema,
  { ref: 'AutomationParameterMap', minProperties: 1, maxProperties: 200 },
)

export type AutomationParameterMap = Static<typeof AutomationParameterMapSchema>

export const ExecutionModeSchema = Type.Union([Type.Literal('Auto'), Type.Literal('Interactive')], {
  ref: 'ExecutionMode',
})

export type ExecutionMode = Static<typeof ExecutionModeSchema>

export const AutomationParameterKeySchema = Type.String({
  ref: 'AutomationParameterKey',
  minLength: 1,
  maxLength: 50,
})

export type AutomationParameterKey = Static<typeof AutomationParameterKeySchema>

export const TargetParameterListSchema = Type.Array(ParameterValueSchema, {
  ref: 'TargetParameterList',
})

export type TargetParameterList = Static<typeof TargetParameterListSchema>

export const ResolvedTargetsSchema = Type.Object(
  {
    ParameterValues: Type.Optional(
      Type.Intersect([
        TargetParameterListSchema,
        Type.Any({
          description:
            'A list of parameter values sent to targets that resolved during the Automation execution.',
        }),
      ]),
    ),
    Truncated: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'A boolean value indicating whether the resolved target list is truncated.',
        }),
      ]),
    ),
  },
  {
    ref: 'ResolvedTargets',
    description: 'Information about targets that resolved during the Automation execution.',
  },
)

export type ResolvedTargets = Static<typeof ResolvedTargetsSchema>

export const AutomationTypeSchema = Type.Union(
  [Type.Literal('CrossAccount'), Type.Literal('Local')],
  { ref: 'AutomationType' },
)

export type AutomationType = Static<typeof AutomationTypeSchema>

export const AutomationSubtypeSchema = Type.Literal('ChangeRequest', { ref: 'AutomationSubtype' })

export type AutomationSubtype = Static<typeof AutomationSubtypeSchema>

export const RunbookSchema = Type.Object(
  {
    DocumentName: Type.Intersect([
      DocumentARNSchema,
      Type.Any({ description: 'The name of the Automation runbook used in a runbook workflow.' }),
    ]),
    DocumentVersion: Type.Optional(
      Type.Intersect([
        DocumentVersionSchema,
        Type.Any({
          description: 'The version of the Automation runbook used in a runbook workflow.',
        }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        AutomationParameterMapSchema,
        Type.Any({
          description:
            'The key-value map of execution parameters, which were supplied when calling <code>StartChangeRequestExecution</code>.',
        }),
      ]),
    ),
    TargetParameterName: Type.Optional(
      Type.Intersect([
        AutomationParameterKeySchema,
        Type.Any({
          description:
            'The name of the parameter used as the target resource for the rate-controlled runbook workflow. Required if you specify <code>Targets</code>. ',
        }),
      ]),
    ),
    Targets: Type.Optional(
      Type.Intersect([
        TargetsSchema,
        Type.Any({
          description:
            'A key-value mapping to target resources that the runbook operation performs tasks on. Required if you specify <code>TargetParameterName</code>.',
        }),
      ]),
    ),
    TargetMaps: Type.Optional(
      Type.Intersect([
        TargetMapsSchema,
        Type.Any({
          description:
            "A key-value mapping of runbook parameters to target resources. Both Targets and TargetMaps can't be specified together.",
        }),
      ]),
    ),
    MaxConcurrency: Type.Optional(
      Type.Intersect([
        MaxConcurrencySchema,
        Type.Any({
          description:
            'The <code>MaxConcurrency</code> value specified by the user when the operation started, indicating the maximum number of resources that the runbook operation can run on at the same time.',
        }),
      ]),
    ),
    MaxErrors: Type.Optional(
      Type.Intersect([
        MaxErrorsSchema,
        Type.Any({
          description:
            'The <code>MaxErrors</code> value specified by the user when the execution started, indicating the maximum number of errors that can occur during the operation before the updates are stopped or rolled back.',
        }),
      ]),
    ),
    TargetLocations: Type.Optional(
      Type.Intersect([
        TargetLocationsSchema,
        Type.Any({
          description:
            'Information about the Amazon Web Services Regions and Amazon Web Services accounts targeted by the current Runbook operation.',
        }),
      ]),
    ),
  },
  {
    ref: 'Runbook',
    description:
      "<p>Information about an Automation runbook used in a runbook workflow in Change Manager.</p> <note> <p>The Automation runbooks specified for the runbook workflow can't run until all required approvals for the change request have been received.</p> </note>",
  },
)

export type Runbook = Static<typeof RunbookSchema>

export const RunbooksSchema = Type.Array(RunbookSchema, {
  ref: 'Runbooks',
  minItems: 1,
  maxItems: 1,
})

export type Runbooks = Static<typeof RunbooksSchema>

export const ChangeRequestNameSchema = Type.String({
  ref: 'ChangeRequestName',
  minLength: 1,
  maxLength: 1024,
})

export type ChangeRequestName = Static<typeof ChangeRequestNameSchema>

export const AutomationExecutionMetadataSchema = Type.Object(
  {
    AutomationExecutionId: Type.Optional(
      Type.Intersect([AutomationExecutionIdSchema, Type.Any({ description: 'The execution ID.' })]),
    ),
    DocumentName: Type.Optional(
      Type.Intersect([
        DocumentNameSchema,
        Type.Any({ description: 'The name of the Automation runbook used during execution.' }),
      ]),
    ),
    DocumentVersion: Type.Optional(
      Type.Intersect([
        DocumentVersionSchema,
        Type.Any({ description: 'The document version used during the execution.' }),
      ]),
    ),
    AutomationExecutionStatus: Type.Optional(
      Type.Intersect([
        AutomationExecutionStatusSchema,
        Type.Any({ description: 'The status of the execution.' }),
      ]),
    ),
    ExecutionStartTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The time the execution started.' }),
      ]),
    ),
    ExecutionEndTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            "The time the execution finished. This isn't populated if the execution is still in progress.",
        }),
      ]),
    ),
    ExecutedBy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The IAM role ARN of the user who ran the automation.' }),
      ]),
    ),
    LogFile: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'An S3 bucket where execution information is stored.' }),
      ]),
    ),
    Outputs: Type.Optional(
      Type.Intersect([
        AutomationParameterMapSchema,
        Type.Any({
          description: 'The list of execution outputs as defined in the Automation runbook.',
        }),
      ]),
    ),
    Mode: Type.Optional(
      Type.Intersect([
        ExecutionModeSchema,
        Type.Any({ description: 'The Automation execution mode.' }),
      ]),
    ),
    ParentAutomationExecutionId: Type.Optional(
      Type.Intersect([
        AutomationExecutionIdSchema,
        Type.Any({ description: 'The execution ID of the parent automation.' }),
      ]),
    ),
    CurrentStepName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the step that is currently running.' }),
      ]),
    ),
    CurrentAction: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The action of the step that is currently running.' }),
      ]),
    ),
    FailureMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The list of execution outputs as defined in the Automation runbook.',
        }),
      ]),
    ),
    TargetParameterName: Type.Optional(
      Type.Intersect([
        AutomationParameterKeySchema,
        Type.Any({
          description: 'The list of execution outputs as defined in the Automation runbook.',
        }),
      ]),
    ),
    Targets: Type.Optional(
      Type.Intersect([
        TargetsSchema,
        Type.Any({ description: 'The targets defined by the user when starting the automation.' }),
      ]),
    ),
    TargetMaps: Type.Optional(
      Type.Intersect([
        TargetMapsSchema,
        Type.Any({
          description:
            'The specified key-value mapping of document parameters to target resources.',
        }),
      ]),
    ),
    ResolvedTargets: Type.Optional(
      Type.Intersect([
        ResolvedTargetsSchema,
        Type.Any({ description: 'A list of targets that resolved during the execution.' }),
      ]),
    ),
    MaxConcurrency: Type.Optional(
      Type.Intersect([
        MaxConcurrencySchema,
        Type.Any({
          description:
            'The <code>MaxConcurrency</code> value specified by the user when starting the automation.',
        }),
      ]),
    ),
    MaxErrors: Type.Optional(
      Type.Intersect([
        MaxErrorsSchema,
        Type.Any({
          description:
            'The <code>MaxErrors</code> value specified by the user when starting the automation.',
        }),
      ]),
    ),
    Target: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The list of execution outputs as defined in the Automation runbook.',
        }),
      ]),
    ),
    AutomationType: Type.Optional(
      Type.Intersect([
        AutomationTypeSchema,
        Type.Any({
          description:
            'Use this filter with <a>DescribeAutomationExecutions</a>. Specify either Local or CrossAccount. CrossAccount is an Automation that runs in multiple Amazon Web Services Regions and Amazon Web Services accounts. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-automation-multiple-accounts-and-regions.html">Running Automation workflows in multiple Amazon Web Services Regions and accounts</a> in the <i>Amazon Web Services Systems Manager User Guide</i>. ',
        }),
      ]),
    ),
    AlarmConfiguration: Type.Optional(
      Type.Intersect([
        AlarmConfigurationSchema,
        Type.Any({
          description: 'The details for the CloudWatch alarm applied to your automation.',
        }),
      ]),
    ),
    TriggeredAlarms: Type.Optional(
      Type.Intersect([
        AlarmStateInformationListSchema,
        Type.Any({ description: 'The CloudWatch alarm that was invoked by the automation.' }),
      ]),
    ),
    AutomationSubtype: Type.Optional(
      Type.Intersect([
        AutomationSubtypeSchema,
        Type.Any({
          description:
            'The subtype of the Automation operation. Currently, the only supported value is <code>ChangeRequest</code>.',
        }),
      ]),
    ),
    ScheduledTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description: 'The date and time the Automation operation is scheduled to start.',
        }),
      ]),
    ),
    Runbooks: Type.Optional(
      Type.Intersect([
        RunbooksSchema,
        Type.Any({
          description:
            "<p>Information about the Automation runbooks that are run during a runbook workflow in Change Manager.</p> <note> <p>The Automation runbooks specified for the runbook workflow can't run until all required approvals for the change request have been received.</p> </note>",
        }),
      ]),
    ),
    OpsItemId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ID of an OpsItem that is created to represent a Change Manager change request.',
        }),
      ]),
    ),
    AssociationId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The ID of a State Manager association used in the Automation operation.',
        }),
      ]),
    ),
    ChangeRequestName: Type.Optional(
      Type.Intersect([
        ChangeRequestNameSchema,
        Type.Any({ description: 'The name of the Change Manager change request.' }),
      ]),
    ),
  },
  {
    ref: 'AutomationExecutionMetadata',
    description: 'Details about a specific Automation execution.',
  },
)

export type AutomationExecutionMetadata = Static<typeof AutomationExecutionMetadataSchema>

export const AutomationExecutionMetadataListSchema = Type.Array(AutomationExecutionMetadataSchema, {
  ref: 'AutomationExecutionMetadataList',
})

export type AutomationExecutionMetadataList = Static<typeof AutomationExecutionMetadataListSchema>

export const DescribeAutomationExecutionsResultSchema = Type.Object(
  {
    AutomationExecutionMetadataList: Type.Optional(
      Type.Intersect([
        AutomationExecutionMetadataListSchema,
        Type.Any({
          description:
            'The list of details about each automation execution which has occurred which matches the filter specification, if any.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAutomationExecutionsResult' },
)

export type DescribeAutomationExecutionsResult = Static<
  typeof DescribeAutomationExecutionsResultSchema
>

export const AutomationExecutionFilterKeySchema = Type.Union(
  [
    Type.Literal('DocumentNamePrefix'),
    Type.Literal('ExecutionStatus'),
    Type.Literal('ExecutionId'),
    Type.Literal('ParentExecutionId'),
    Type.Literal('CurrentAction'),
    Type.Literal('StartTimeBefore'),
    Type.Literal('StartTimeAfter'),
    Type.Literal('AutomationType'),
    Type.Literal('TagKey'),
    Type.Literal('TargetResourceGroup'),
    Type.Literal('AutomationSubtype'),
    Type.Literal('OpsItemId'),
  ],
  { ref: 'AutomationExecutionFilterKey' },
)

export type AutomationExecutionFilterKey = Static<typeof AutomationExecutionFilterKeySchema>

export const AutomationExecutionFilterValueSchema = Type.String({
  ref: 'AutomationExecutionFilterValue',
  minLength: 1,
  maxLength: 150,
})

export type AutomationExecutionFilterValue = Static<typeof AutomationExecutionFilterValueSchema>

export const AutomationExecutionFilterValueListSchema = Type.Array(
  AutomationExecutionFilterValueSchema,
  { ref: 'AutomationExecutionFilterValueList', minItems: 1, maxItems: 10 },
)

export type AutomationExecutionFilterValueList = Static<
  typeof AutomationExecutionFilterValueListSchema
>

export const AutomationExecutionFilterSchema = Type.Object(
  {
    Key: Type.Intersect([
      AutomationExecutionFilterKeySchema,
      Type.Any({ description: 'One or more keys to limit the results.' }),
    ]),
    Values: Type.Intersect([
      AutomationExecutionFilterValueListSchema,
      Type.Any({
        description:
          "The values used to limit the execution information associated with the filter's key.",
      }),
    ]),
  },
  {
    ref: 'AutomationExecutionFilter',
    description:
      'A filter used to match specific automation executions. This is used to limit the scope of Automation execution information returned.',
  },
)

export type AutomationExecutionFilter = Static<typeof AutomationExecutionFilterSchema>

export const AutomationExecutionFilterListSchema = Type.Array(AutomationExecutionFilterSchema, {
  ref: 'AutomationExecutionFilterList',
  minItems: 1,
  maxItems: 10,
})

export type AutomationExecutionFilterList = Static<typeof AutomationExecutionFilterListSchema>

export const DescribeAutomationExecutionsRequestSchema = Type.Object(
  {
    Filters: Type.Optional(
      Type.Intersect([
        AutomationExecutionFilterListSchema,
        Type.Any({
          description: 'Filters used to limit the scope of executions that are requested.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAutomationExecutionsRequest' },
)

export type DescribeAutomationExecutionsRequest = Static<
  typeof DescribeAutomationExecutionsRequestSchema
>

export const InvalidFilterKeySchema = Type.Any({ ref: 'InvalidFilterKey' })

export type InvalidFilterKey = Static<typeof InvalidFilterKeySchema>

export const InvalidFilterValueSchema = Type.Any({ ref: 'InvalidFilterValue' })

export type InvalidFilterValue = Static<typeof InvalidFilterValueSchema>

export const AutomationActionNameSchema = Type.String({
  ref: 'AutomationActionName',
  pattern: '^aws:[a-zA-Z]{3,25}$',
})

export type AutomationActionName = Static<typeof AutomationActionNameSchema>

export const LongSchema = Type.Integer({ ref: 'Long' })

export type Long = Static<typeof LongSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const NormalStringMapSchema = Type.Record(Type.String(), StringSchema, {
  ref: 'NormalStringMap',
})

export type NormalStringMap = Static<typeof NormalStringMapSchema>

export const FailureDetailsSchema = Type.Object(
  {
    FailureStage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The stage of the Automation execution when the failure occurred. The stages include the following: InputValidation, PreVerification, Invocation, PostVerification.',
        }),
      ]),
    ),
    FailureType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The type of Automation failure. Failure types include the following: Action, Permission, Throttling, Verification, Internal.',
        }),
      ]),
    ),
    Details: Type.Optional(
      Type.Intersect([
        AutomationParameterMapSchema,
        Type.Any({ description: 'Detailed information about the Automation step failure.' }),
      ]),
    ),
  },
  { ref: 'FailureDetails', description: 'Information about an Automation failure.' },
)

export type FailureDetails = Static<typeof FailureDetailsSchema>

export const ValidNextStepSchema = Type.String({
  ref: 'ValidNextStep',
  minLength: 1,
  maxLength: 65535,
})

export type ValidNextStep = Static<typeof ValidNextStepSchema>

export const ValidNextStepListSchema = Type.Array(ValidNextStepSchema, { ref: 'ValidNextStepList' })

export type ValidNextStepList = Static<typeof ValidNextStepListSchema>

export const StepExecutionSchema = Type.Object(
  {
    StepName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of this execution step.' })]),
    ),
    Action: Type.Optional(
      Type.Intersect([
        AutomationActionNameSchema,
        Type.Any({
          description:
            'The action this step performs. The action determines the behavior of the step.',
        }),
      ]),
    ),
    TimeoutSeconds: Type.Optional(
      Type.Intersect([LongSchema, Type.Any({ description: 'The timeout seconds of the step.' })]),
    ),
    OnFailure: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The action to take if the step fails. The default value is <code>Abort</code>.',
        }),
      ]),
    ),
    MaxAttempts: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The maximum number of tries to run the action of the step. The default value is <code>1</code>.',
        }),
      ]),
    ),
    ExecutionStartTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            "If a step has begun execution, this contains the time the step started. If the step is in Pending status, this field isn't populated.",
        }),
      ]),
    ),
    ExecutionEndTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            "If a step has finished execution, this contains the time the execution ended. If the step hasn't yet concluded, this field isn't populated.",
        }),
      ]),
    ),
    StepStatus: Type.Optional(
      Type.Intersect([
        AutomationExecutionStatusSchema,
        Type.Any({ description: 'The execution status for this step.' }),
      ]),
    ),
    ResponseCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The response code returned by the execution of the step.' }),
      ]),
    ),
    Inputs: Type.Optional(
      Type.Intersect([
        NormalStringMapSchema,
        Type.Any({ description: 'Fully-resolved values passed into the step before execution.' }),
      ]),
    ),
    Outputs: Type.Optional(
      Type.Intersect([
        AutomationParameterMapSchema,
        Type.Any({ description: 'Returned values from the execution of the step.' }),
      ]),
    ),
    Response: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A message associated with the response code for an execution.' }),
      ]),
    ),
    FailureMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'If a step failed, this message explains why the execution failed.',
        }),
      ]),
    ),
    FailureDetails: Type.Optional(
      Type.Intersect([
        FailureDetailsSchema,
        Type.Any({ description: 'Information about the Automation failure.' }),
      ]),
    ),
    StepExecutionId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique ID of a step execution.' }),
      ]),
    ),
    OverriddenParameters: Type.Optional(
      Type.Intersect([
        AutomationParameterMapSchema,
        Type.Any({
          description: 'A user-specified list of parameters to override when running a step.',
        }),
      ]),
    ),
    IsEnd: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'The flag which can be used to end automation no matter whether the step succeeds or fails.',
        }),
      ]),
    ),
    NextStep: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The next step after the step succeeds.' }),
      ]),
    ),
    IsCritical: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'The flag which can be used to help decide whether the failure of current step leads to the Automation failure.',
        }),
      ]),
    ),
    ValidNextSteps: Type.Optional(
      Type.Intersect([
        ValidNextStepListSchema,
        Type.Any({
          description:
            'Strategies used when step fails, we support Continue and Abort. Abort will fail the automation when the step fails. Continue will ignore the failure of current step and allow automation to run the next step. With conditional branching, we add step:stepName to support the automation to go to another specific step.',
        }),
      ]),
    ),
    Targets: Type.Optional(
      Type.Intersect([
        TargetsSchema,
        Type.Any({ description: 'The targets for the step execution.' }),
      ]),
    ),
    TargetLocation: Type.Optional(
      Type.Intersect([
        TargetLocationSchema,
        Type.Any({
          description:
            'The combination of Amazon Web Services Regions and Amazon Web Services accounts targeted by the current Automation execution.',
        }),
      ]),
    ),
    TriggeredAlarms: Type.Optional(
      Type.Intersect([
        AlarmStateInformationListSchema,
        Type.Any({ description: 'The CloudWatch alarms that were invoked by the automation.' }),
      ]),
    ),
  },
  {
    ref: 'StepExecution',
    description: 'Detailed information about an the execution state of an Automation step.',
  },
)

export type StepExecution = Static<typeof StepExecutionSchema>

export const StepExecutionListSchema = Type.Array(StepExecutionSchema, { ref: 'StepExecutionList' })

export type StepExecutionList = Static<typeof StepExecutionListSchema>

export const DescribeAutomationStepExecutionsResultSchema = Type.Object(
  {
    StepExecutions: Type.Optional(
      Type.Intersect([
        StepExecutionListSchema,
        Type.Any({
          description:
            'A list of details about the current state of all steps that make up an execution.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAutomationStepExecutionsResult' },
)

export type DescribeAutomationStepExecutionsResult = Static<
  typeof DescribeAutomationStepExecutionsResultSchema
>

export const StepExecutionFilterKeySchema = Type.Union(
  [
    Type.Literal('StartTimeBefore'),
    Type.Literal('StartTimeAfter'),
    Type.Literal('StepExecutionStatus'),
    Type.Literal('StepExecutionId'),
    Type.Literal('StepName'),
    Type.Literal('Action'),
  ],
  { ref: 'StepExecutionFilterKey' },
)

export type StepExecutionFilterKey = Static<typeof StepExecutionFilterKeySchema>

export const StepExecutionFilterValueSchema = Type.String({
  ref: 'StepExecutionFilterValue',
  minLength: 1,
  maxLength: 150,
})

export type StepExecutionFilterValue = Static<typeof StepExecutionFilterValueSchema>

export const StepExecutionFilterValueListSchema = Type.Array(StepExecutionFilterValueSchema, {
  ref: 'StepExecutionFilterValueList',
  minItems: 1,
  maxItems: 10,
})

export type StepExecutionFilterValueList = Static<typeof StepExecutionFilterValueListSchema>

export const StepExecutionFilterSchema = Type.Object(
  {
    Key: Type.Intersect([
      StepExecutionFilterKeySchema,
      Type.Any({
        description:
          'One or more keys to limit the results. Valid filter keys include the following: StepName, Action, StepExecutionId, StepExecutionStatus, StartTimeBefore, StartTimeAfter.',
      }),
    ]),
    Values: Type.Intersect([
      StepExecutionFilterValueListSchema,
      Type.Any({ description: 'The values of the filter key.' }),
    ]),
  },
  {
    ref: 'StepExecutionFilter',
    description: 'A filter to limit the amount of step execution information returned by the call.',
  },
)

export type StepExecutionFilter = Static<typeof StepExecutionFilterSchema>

export const StepExecutionFilterListSchema = Type.Array(StepExecutionFilterSchema, {
  ref: 'StepExecutionFilterList',
  minItems: 1,
  maxItems: 6,
})

export type StepExecutionFilterList = Static<typeof StepExecutionFilterListSchema>

export const DescribeAutomationStepExecutionsRequestSchema = Type.Object(
  {
    AutomationExecutionId: Type.Intersect([
      AutomationExecutionIdSchema,
      Type.Any({
        description: 'The Automation execution ID for which you want step execution descriptions.',
      }),
    ]),
    Filters: Type.Optional(
      Type.Intersect([
        StepExecutionFilterListSchema,
        Type.Any({
          description:
            'One or more filters to limit the number of step executions returned by the request.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
      ]),
    ),
    ReverseOrder: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "Indicates whether to list step executions in reverse order by start time. The default value is 'false'.",
        }),
      ]),
    ),
  },
  { ref: 'DescribeAutomationStepExecutionsRequest' },
)

export type DescribeAutomationStepExecutionsRequest = Static<
  typeof DescribeAutomationStepExecutionsRequestSchema
>

export const AutomationExecutionNotFoundExceptionSchema = Type.Any({
  ref: 'AutomationExecutionNotFoundException',
})

export type AutomationExecutionNotFoundException = Static<
  typeof AutomationExecutionNotFoundExceptionSchema
>

export const PatchTitleSchema = Type.String({ ref: 'PatchTitle' })

export type PatchTitle = Static<typeof PatchTitleSchema>

export const PatchDescriptionSchema = Type.String({ ref: 'PatchDescription' })

export type PatchDescription = Static<typeof PatchDescriptionSchema>

export const PatchContentUrlSchema = Type.String({ ref: 'PatchContentUrl' })

export type PatchContentUrl = Static<typeof PatchContentUrlSchema>

export const PatchVendorSchema = Type.String({ ref: 'PatchVendor' })

export type PatchVendor = Static<typeof PatchVendorSchema>

export const PatchProductFamilySchema = Type.String({ ref: 'PatchProductFamily' })

export type PatchProductFamily = Static<typeof PatchProductFamilySchema>

export const PatchProductSchema = Type.String({ ref: 'PatchProduct' })

export type PatchProduct = Static<typeof PatchProductSchema>

export const PatchClassificationSchema = Type.String({ ref: 'PatchClassification' })

export type PatchClassification = Static<typeof PatchClassificationSchema>

export const PatchMsrcSeveritySchema = Type.String({ ref: 'PatchMsrcSeverity' })

export type PatchMsrcSeverity = Static<typeof PatchMsrcSeveritySchema>

export const PatchKbNumberSchema = Type.String({ ref: 'PatchKbNumber' })

export type PatchKbNumber = Static<typeof PatchKbNumberSchema>

export const PatchMsrcNumberSchema = Type.String({ ref: 'PatchMsrcNumber' })

export type PatchMsrcNumber = Static<typeof PatchMsrcNumberSchema>

export const PatchLanguageSchema = Type.String({ ref: 'PatchLanguage' })

export type PatchLanguage = Static<typeof PatchLanguageSchema>

export const PatchAdvisoryIdSchema = Type.String({ ref: 'PatchAdvisoryId' })

export type PatchAdvisoryId = Static<typeof PatchAdvisoryIdSchema>

export const PatchAdvisoryIdListSchema = Type.Array(PatchAdvisoryIdSchema, {
  ref: 'PatchAdvisoryIdList',
})

export type PatchAdvisoryIdList = Static<typeof PatchAdvisoryIdListSchema>

export const PatchBugzillaIdSchema = Type.String({ ref: 'PatchBugzillaId' })

export type PatchBugzillaId = Static<typeof PatchBugzillaIdSchema>

export const PatchBugzillaIdListSchema = Type.Array(PatchBugzillaIdSchema, {
  ref: 'PatchBugzillaIdList',
})

export type PatchBugzillaIdList = Static<typeof PatchBugzillaIdListSchema>

export const PatchCVEIdSchema = Type.String({ ref: 'PatchCVEId' })

export type PatchCVEId = Static<typeof PatchCVEIdSchema>

export const PatchCVEIdListSchema = Type.Array(PatchCVEIdSchema, { ref: 'PatchCVEIdList' })

export type PatchCVEIdList = Static<typeof PatchCVEIdListSchema>

export const PatchNameSchema = Type.String({ ref: 'PatchName' })

export type PatchName = Static<typeof PatchNameSchema>

export const PatchEpochSchema = Type.Integer({ ref: 'PatchEpoch' })

export type PatchEpoch = Static<typeof PatchEpochSchema>

export const PatchVersionSchema = Type.String({ ref: 'PatchVersion' })

export type PatchVersion = Static<typeof PatchVersionSchema>

export const PatchReleaseSchema = Type.String({ ref: 'PatchRelease' })

export type PatchRelease = Static<typeof PatchReleaseSchema>

export const PatchArchSchema = Type.String({ ref: 'PatchArch' })

export type PatchArch = Static<typeof PatchArchSchema>

export const PatchSeveritySchema = Type.String({ ref: 'PatchSeverity' })

export type PatchSeverity = Static<typeof PatchSeveritySchema>

export const PatchRepositorySchema = Type.String({ ref: 'PatchRepository' })

export type PatchRepository = Static<typeof PatchRepositorySchema>

export const PatchSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        PatchIdSchema,
        Type.Any({
          description:
            "<p>The ID of the patch. Applies to Windows patches only.</p> <note> <p>This ID isn't the same as the Microsoft Knowledge Base ID.</p> </note>",
        }),
      ]),
    ),
    ReleaseDate: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date the patch was released.' }),
      ]),
    ),
    Title: Type.Optional(
      Type.Intersect([PatchTitleSchema, Type.Any({ description: 'The title of the patch.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        PatchDescriptionSchema,
        Type.Any({ description: 'The description of the patch.' }),
      ]),
    ),
    ContentUrl: Type.Optional(
      Type.Intersect([
        PatchContentUrlSchema,
        Type.Any({
          description: 'The URL where more information can be obtained about the patch.',
        }),
      ]),
    ),
    Vendor: Type.Optional(
      Type.Intersect([
        PatchVendorSchema,
        Type.Any({ description: 'The name of the vendor providing the patch.' }),
      ]),
    ),
    ProductFamily: Type.Optional(
      Type.Intersect([
        PatchProductFamilySchema,
        Type.Any({
          description:
            'The product family the patch is applicable for. For example, <code>Windows</code> or <code>Amazon Linux 2</code>.',
        }),
      ]),
    ),
    Product: Type.Optional(
      Type.Intersect([
        PatchProductSchema,
        Type.Any({
          description:
            'The specific product the patch is applicable for. For example, <code>WindowsServer2016</code> or <code>AmazonLinux2018.03</code>.',
        }),
      ]),
    ),
    Classification: Type.Optional(
      Type.Intersect([
        PatchClassificationSchema,
        Type.Any({
          description:
            'The classification of the patch. For example, <code>SecurityUpdates</code>, <code>Updates</code>, or <code>CriticalUpdates</code>.',
        }),
      ]),
    ),
    MsrcSeverity: Type.Optional(
      Type.Intersect([
        PatchMsrcSeveritySchema,
        Type.Any({
          description:
            'The severity of the patch, such as <code>Critical</code>, <code>Important</code>, or <code>Moderate</code>. Applies to Windows patches only.',
        }),
      ]),
    ),
    KbNumber: Type.Optional(
      Type.Intersect([
        PatchKbNumberSchema,
        Type.Any({
          description:
            'The Microsoft Knowledge Base ID of the patch. Applies to Windows patches only.',
        }),
      ]),
    ),
    MsrcNumber: Type.Optional(
      Type.Intersect([
        PatchMsrcNumberSchema,
        Type.Any({
          description:
            'The ID of the Microsoft Security Response Center (MSRC) bulletin the patch is related to. For example, <code>MS14-045</code>. Applies to Windows patches only.',
        }),
      ]),
    ),
    Language: Type.Optional(
      Type.Intersect([
        PatchLanguageSchema,
        Type.Any({ description: "The language of the patch if it's language-specific." }),
      ]),
    ),
    AdvisoryIds: Type.Optional(
      Type.Intersect([
        PatchAdvisoryIdListSchema,
        Type.Any({
          description:
            'The Advisory ID of the patch. For example, <code>RHSA-2020:3779</code>. Applies to Linux-based managed nodes only.',
        }),
      ]),
    ),
    BugzillaIds: Type.Optional(
      Type.Intersect([
        PatchBugzillaIdListSchema,
        Type.Any({
          description:
            'The Bugzilla ID of the patch. For example, <code>1600646</code>. Applies to Linux-based managed nodes only.',
        }),
      ]),
    ),
    CVEIds: Type.Optional(
      Type.Intersect([
        PatchCVEIdListSchema,
        Type.Any({
          description:
            'The Common Vulnerabilities and Exposures (CVE) ID of the patch. For example, <code>CVE-2011-3192</code>. Applies to Linux-based managed nodes only.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        PatchNameSchema,
        Type.Any({
          description: 'The name of the patch. Applies to Linux-based managed nodes only.',
        }),
      ]),
    ),
    Epoch: Type.Optional(
      Type.Intersect([
        PatchEpochSchema,
        Type.Any({
          description:
            'The epoch of the patch. For example in <code>pkg-example-EE-20180914-2.2.amzn1.noarch</code>, the epoch value is <code>20180914-2</code>. Applies to Linux-based managed nodes only.',
        }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([
        PatchVersionSchema,
        Type.Any({
          description:
            'The version number of the patch. For example, in <code>example-pkg-1.710.10-2.7.abcd.x86_64</code>, the version number is indicated by <code>-1</code>. Applies to Linux-based managed nodes only.',
        }),
      ]),
    ),
    Release: Type.Optional(
      Type.Intersect([
        PatchReleaseSchema,
        Type.Any({
          description:
            'The particular release of a patch. For example, in <code>pkg-example-EE-20180914-2.2.amzn1.noarch</code>, the release is <code>2.amaz1</code>. Applies to Linux-based managed nodes only.',
        }),
      ]),
    ),
    Arch: Type.Optional(
      Type.Intersect([
        PatchArchSchema,
        Type.Any({
          description:
            'The architecture of the patch. For example, in <code>example-pkg-0.710.10-2.7.abcd.x86_64</code>, the architecture is indicated by <code>x86_64</code>. Applies to Linux-based managed nodes only.',
        }),
      ]),
    ),
    Severity: Type.Optional(
      Type.Intersect([
        PatchSeveritySchema,
        Type.Any({
          description:
            'The severity level of the patch. For example, <code>CRITICAL</code> or <code>MODERATE</code>.',
        }),
      ]),
    ),
    Repository: Type.Optional(
      Type.Intersect([
        PatchRepositorySchema,
        Type.Any({
          description:
            'The source patch repository for the operating system and version, such as <code>trusty-security</code> for Ubuntu Server 14.04 LTE and <code>focal-security</code> for Ubuntu Server 20.04 LTE. Applies to Linux-based managed nodes only.',
        }),
      ]),
    ),
  },
  { ref: 'Patch', description: 'Represents metadata about a patch.' },
)

export type Patch = Static<typeof PatchSchema>

export const PatchListSchema = Type.Array(PatchSchema, { ref: 'PatchList' })

export type PatchList = Static<typeof PatchListSchema>

export const DescribeAvailablePatchesResultSchema = Type.Object(
  {
    Patches: Type.Optional(
      Type.Intersect([
        PatchListSchema,
        Type.Any({
          description: 'An array of patches. Each entry in the array is a patch structure.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAvailablePatchesResult' },
)

export type DescribeAvailablePatchesResult = Static<typeof DescribeAvailablePatchesResultSchema>

export const PatchOrchestratorFilterKeySchema = Type.String({
  ref: 'PatchOrchestratorFilterKey',
  minLength: 1,
  maxLength: 128,
})

export type PatchOrchestratorFilterKey = Static<typeof PatchOrchestratorFilterKeySchema>

export const PatchOrchestratorFilterValueSchema = Type.String({
  ref: 'PatchOrchestratorFilterValue',
  minLength: 1,
  maxLength: 256,
})

export type PatchOrchestratorFilterValue = Static<typeof PatchOrchestratorFilterValueSchema>

export const PatchOrchestratorFilterValuesSchema = Type.Array(PatchOrchestratorFilterValueSchema, {
  ref: 'PatchOrchestratorFilterValues',
})

export type PatchOrchestratorFilterValues = Static<typeof PatchOrchestratorFilterValuesSchema>

export const PatchOrchestratorFilterSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([
        PatchOrchestratorFilterKeySchema,
        Type.Any({ description: 'The key for the filter.' }),
      ]),
    ),
    Values: Type.Optional(
      Type.Intersect([
        PatchOrchestratorFilterValuesSchema,
        Type.Any({ description: 'The value for the filter.' }),
      ]),
    ),
  },
  {
    ref: 'PatchOrchestratorFilter',
    description:
      '<p>Defines a filter used in Patch Manager APIs. Supported filter keys depend on the API operation that includes the filter. Patch Manager API operations that use <code>PatchOrchestratorFilter</code> include the following:</p> <ul> <li> <p> <a>DescribeAvailablePatches</a> </p> </li> <li> <p> <a>DescribeInstancePatches</a> </p> </li> <li> <p> <a>DescribePatchBaselines</a> </p> </li> <li> <p> <a>DescribePatchGroups</a> </p> </li> </ul>',
  },
)

export type PatchOrchestratorFilter = Static<typeof PatchOrchestratorFilterSchema>

export const PatchOrchestratorFilterListSchema = Type.Array(PatchOrchestratorFilterSchema, {
  ref: 'PatchOrchestratorFilterList',
  minItems: 0,
  maxItems: 5,
})

export type PatchOrchestratorFilterList = Static<typeof PatchOrchestratorFilterListSchema>

export const PatchBaselineMaxResultsSchema = Type.Integer({
  ref: 'PatchBaselineMaxResults',
  minimum: 1,
  maximum: 100,
})

export type PatchBaselineMaxResults = Static<typeof PatchBaselineMaxResultsSchema>

export const DescribeAvailablePatchesRequestSchema = Type.Object(
  {
    Filters: Type.Optional(
      Type.Intersect([
        PatchOrchestratorFilterListSchema,
        Type.Any({
          description:
            '<p>Each element in the array is a structure containing a key-value pair.</p> <p> <b>Windows Server</b> </p> <p>Supported keys for Windows Server managed node patches include the following:</p> <ul> <li> <p> <b> <code>PATCH_SET</code> </b> </p> <p>Sample values: <code>OS</code> | <code>APPLICATION</code> </p> </li> <li> <p> <b> <code>PRODUCT</code> </b> </p> <p>Sample values: <code>WindowsServer2012</code> | <code>Office 2010</code> | <code>MicrosoftDefenderAntivirus</code> </p> </li> <li> <p> <b> <code>PRODUCT_FAMILY</code> </b> </p> <p>Sample values: <code>Windows</code> | <code>Office</code> </p> </li> <li> <p> <b> <code>MSRC_SEVERITY</code> </b> </p> <p>Sample values: <code>ServicePacks</code> | <code>Important</code> | <code>Moderate</code> </p> </li> <li> <p> <b> <code>CLASSIFICATION</code> </b> </p> <p>Sample values: <code>ServicePacks</code> | <code>SecurityUpdates</code> | <code>DefinitionUpdates</code> </p> </li> <li> <p> <b> <code>PATCH_ID</code> </b> </p> <p>Sample values: <code>KB123456</code> | <code>KB4516046</code> </p> </li> </ul> <p> <b>Linux</b> </p> <important> <p>When specifying filters for Linux patches, you must specify a key-pair for <code>PRODUCT</code>. For example, using the Command Line Interface (CLI), the following command fails:</p> <p> <code>aws ssm describe-available-patches --filters Key=CVE_ID,Values=CVE-2018-3615</code> </p> <p>However, the following command succeeds:</p> <p> <code>aws ssm describe-available-patches --filters Key=PRODUCT,Values=AmazonLinux2018.03 Key=CVE_ID,Values=CVE-2018-3615</code> </p> </important> <p>Supported keys for Linux managed node patches include the following:</p> <ul> <li> <p> <b> <code>PRODUCT</code> </b> </p> <p>Sample values: <code>AmazonLinux2018.03</code> | <code>AmazonLinux2.0</code> </p> </li> <li> <p> <b> <code>NAME</code> </b> </p> <p>Sample values: <code>kernel-headers</code> | <code>samba-python</code> | <code>php</code> </p> </li> <li> <p> <b> <code>SEVERITY</code> </b> </p> <p>Sample values: <code>Critical</code> | <code>Important</code> | <code>Medium</code> | <code>Low</code> </p> </li> <li> <p> <b> <code>EPOCH</code> </b> </p> <p>Sample values: <code>0</code> | <code>1</code> </p> </li> <li> <p> <b> <code>VERSION</code> </b> </p> <p>Sample values: <code>78.6.1</code> | <code>4.10.16</code> </p> </li> <li> <p> <b> <code>RELEASE</code> </b> </p> <p>Sample values: <code>9.56.amzn1</code> | <code>1.amzn2</code> </p> </li> <li> <p> <b> <code>ARCH</code> </b> </p> <p>Sample values: <code>i686</code> | <code>x86_64</code> </p> </li> <li> <p> <b> <code>REPOSITORY</code> </b> </p> <p>Sample values: <code>Core</code> | <code>Updates</code> </p> </li> <li> <p> <b> <code>ADVISORY_ID</code> </b> </p> <p>Sample values: <code>ALAS-2018-1058</code> | <code>ALAS2-2021-1594</code> </p> </li> <li> <p> <b> <code>CVE_ID</code> </b> </p> <p>Sample values: <code>CVE-2018-3615</code> | <code>CVE-2020-1472</code> </p> </li> <li> <p> <b> <code>BUGZILLA_ID</code> </b> </p> <p>Sample values: <code>1463241</code> </p> </li> </ul>',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PatchBaselineMaxResultsSchema,
        Type.Any({ description: 'The maximum number of patches to return (per page).' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAvailablePatchesRequest' },
)

export type DescribeAvailablePatchesRequest = Static<typeof DescribeAvailablePatchesRequestSchema>

export const DescribeDocumentResultSchema = Type.Object(
  {
    Document: Type.Optional(
      Type.Intersect([
        DocumentDescriptionSchema,
        Type.Any({ description: 'Information about the SSM document.' }),
      ]),
    ),
  },
  { ref: 'DescribeDocumentResult' },
)

export type DescribeDocumentResult = Static<typeof DescribeDocumentResultSchema>

export const DescribeDocumentRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      DocumentARNSchema,
      Type.Any({ description: 'The name of the SSM document.' }),
    ]),
    DocumentVersion: Type.Optional(
      Type.Intersect([
        DocumentVersionSchema,
        Type.Any({
          description:
            'The document version for which you want information. Can be a specific version or the default version.',
        }),
      ]),
    ),
    VersionName: Type.Optional(
      Type.Intersect([
        DocumentVersionNameSchema,
        Type.Any({
          description:
            'An optional field specifying the version of the artifact associated with the document. For example, "Release 12, Update 6". This value is unique across all versions of a document, and can\'t be changed.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeDocumentRequest' },
)

export type DescribeDocumentRequest = Static<typeof DescribeDocumentRequestSchema>

export const AccountIdSchema = Type.String({
  ref: 'AccountId',
  pattern: '\\(\\?i\\)all\\|[0-9]\\{12\\}',
})

export type AccountId = Static<typeof AccountIdSchema>

export const AccountIdListSchema = Type.Array(AccountIdSchema, {
  ref: 'AccountIdList',
  maxItems: 20,
})

export type AccountIdList = Static<typeof AccountIdListSchema>

export const SharedDocumentVersionSchema = Type.String({
  ref: 'SharedDocumentVersion',
  pattern: '([$]LATEST|[$]DEFAULT|[$]ALL)',
  maxLength: 8,
  description:
    'The document version shared with other Amazon Web Services accounts. You can share <code>Latest</code>, <code>Default</code> or <code>All versions</code>.',
})

export type SharedDocumentVersion = Static<typeof SharedDocumentVersionSchema>

export const AccountSharingInfoSchema = Type.Object(
  {
    AccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description: 'The Amazon Web Services account ID where the current document is shared.',
        }),
      ]),
    ),
    SharedDocumentVersion: Type.Optional(
      Type.Intersect([
        SharedDocumentVersionSchema,
        Type.Any({ description: 'The version of the current document shared with the account.' }),
      ]),
    ),
  },
  {
    ref: 'AccountSharingInfo',
    description:
      'Information includes the Amazon Web Services account ID where the current document is shared and the version shared with that account.',
  },
)

export type AccountSharingInfo = Static<typeof AccountSharingInfoSchema>

export const AccountSharingInfoListSchema = Type.Array(AccountSharingInfoSchema, {
  ref: 'AccountSharingInfoList',
  description:
    'A list of Amazon Web Services accounts where the current document is shared and the version shared with each account.',
})

export type AccountSharingInfoList = Static<typeof AccountSharingInfoListSchema>

export const DescribeDocumentPermissionResponseSchema = Type.Object(
  {
    AccountIds: Type.Optional(
      Type.Intersect([
        AccountIdListSchema,
        Type.Any({
          description:
            'The account IDs that have permission to use this document. The ID can be either an Amazon Web Services account or <i>All</i>.',
        }),
      ]),
    ),
    AccountSharingInfoList: Type.Optional(
      Type.Intersect([
        AccountSharingInfoListSchema,
        Type.Any({
          description:
            'A list of Amazon Web Services accounts where the current document is shared and the version shared with each account.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. Use this token to get the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeDocumentPermissionResponse' },
)

export type DescribeDocumentPermissionResponse = Static<
  typeof DescribeDocumentPermissionResponseSchema
>

export const DocumentPermissionTypeSchema = Type.Literal('Share', { ref: 'DocumentPermissionType' })

export type DocumentPermissionType = Static<typeof DocumentPermissionTypeSchema>

export const DocumentPermissionMaxResultsSchema = Type.Integer({
  ref: 'DocumentPermissionMaxResults',
  minimum: 1,
  maximum: 200,
})

export type DocumentPermissionMaxResults = Static<typeof DocumentPermissionMaxResultsSchema>

export const DescribeDocumentPermissionRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      DocumentNameSchema,
      Type.Any({ description: 'The name of the document for which you are the owner.' }),
    ]),
    PermissionType: Type.Intersect([
      DocumentPermissionTypeSchema,
      Type.Any({
        description:
          'The permission type for the document. The permission type can be <i>Share</i>.',
      }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        DocumentPermissionMaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
  },
  { ref: 'DescribeDocumentPermissionRequest' },
)

export type DescribeDocumentPermissionRequest = Static<
  typeof DescribeDocumentPermissionRequestSchema
>

export const InvalidPermissionTypeSchema = Type.Any({ ref: 'InvalidPermissionType' })

export type InvalidPermissionType = Static<typeof InvalidPermissionTypeSchema>

export const InstanceAssociationSchema = Type.Object(
  {
    AssociationId: Type.Optional(
      Type.Intersect([AssociationIdSchema, Type.Any({ description: 'The association ID.' })]),
    ),
    InstanceId: Type.Optional(
      Type.Intersect([InstanceIdSchema, Type.Any({ description: 'The managed node ID.' })]),
    ),
    Content: Type.Optional(
      Type.Intersect([
        DocumentContentSchema,
        Type.Any({
          description: 'The content of the association document for the managed node(s).',
        }),
      ]),
    ),
    AssociationVersion: Type.Optional(
      Type.Intersect([
        AssociationVersionSchema,
        Type.Any({ description: 'Version information for the association on the managed node.' }),
      ]),
    ),
  },
  {
    ref: 'InstanceAssociation',
    description: 'One or more association documents on the managed node. ',
  },
)

export type InstanceAssociation = Static<typeof InstanceAssociationSchema>

export const InstanceAssociationListSchema = Type.Array(InstanceAssociationSchema, {
  ref: 'InstanceAssociationList',
})

export type InstanceAssociationList = Static<typeof InstanceAssociationListSchema>

export const DescribeEffectiveInstanceAssociationsResultSchema = Type.Object(
  {
    Associations: Type.Optional(
      Type.Intersect([
        InstanceAssociationListSchema,
        Type.Any({ description: 'The associations for the requested managed node.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeEffectiveInstanceAssociationsResult' },
)

export type DescribeEffectiveInstanceAssociationsResult = Static<
  typeof DescribeEffectiveInstanceAssociationsResultSchema
>

export const EffectiveInstanceAssociationMaxResultsSchema = Type.Integer({
  ref: 'EffectiveInstanceAssociationMaxResults',
  minimum: 1,
  maximum: 5,
})

export type EffectiveInstanceAssociationMaxResults = Static<
  typeof EffectiveInstanceAssociationMaxResultsSchema
>

export const DescribeEffectiveInstanceAssociationsRequestSchema = Type.Object(
  {
    InstanceId: Type.Intersect([
      InstanceIdSchema,
      Type.Any({ description: 'The managed node ID for which you want to view all associations.' }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        EffectiveInstanceAssociationMaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
  },
  { ref: 'DescribeEffectiveInstanceAssociationsRequest' },
)

export type DescribeEffectiveInstanceAssociationsRequest = Static<
  typeof DescribeEffectiveInstanceAssociationsRequestSchema
>

export const PatchDeploymentStatusSchema = Type.Union(
  [
    Type.Literal('APPROVED'),
    Type.Literal('PENDING_APPROVAL'),
    Type.Literal('EXPLICIT_APPROVED'),
    Type.Literal('EXPLICIT_REJECTED'),
  ],
  { ref: 'PatchDeploymentStatus' },
)

export type PatchDeploymentStatus = Static<typeof PatchDeploymentStatusSchema>

export const PatchStatusSchema = Type.Object(
  {
    DeploymentStatus: Type.Optional(
      Type.Intersect([
        PatchDeploymentStatusSchema,
        Type.Any({ description: 'The approval status of a patch.' }),
      ]),
    ),
    ComplianceLevel: Type.Optional(
      Type.Intersect([
        PatchComplianceLevelSchema,
        Type.Any({ description: 'The compliance severity level for a patch.' }),
      ]),
    ),
    ApprovalDate: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            'The date the patch was approved (or will be approved if the status is <code>PENDING_APPROVAL</code>).',
        }),
      ]),
    ),
  },
  { ref: 'PatchStatus', description: 'Information about the approval status of a patch.' },
)

export type PatchStatus = Static<typeof PatchStatusSchema>

export const EffectivePatchSchema = Type.Object(
  {
    Patch: Type.Optional(
      Type.Intersect([
        PatchSchema,
        Type.Any({
          description:
            'Provides metadata for a patch, including information such as the KB ID, severity, classification and a URL for where more information can be obtained about the patch.',
        }),
      ]),
    ),
    PatchStatus: Type.Optional(
      Type.Intersect([
        PatchStatusSchema,
        Type.Any({
          description:
            'The status of the patch in a patch baseline. This includes information about whether the patch is currently approved, due to be approved by a rule, explicitly approved, or explicitly rejected and the date the patch was or will be approved.',
        }),
      ]),
    ),
  },
  {
    ref: 'EffectivePatch',
    description:
      'The <code>EffectivePatch</code> structure defines metadata about a patch along with the approval state of the patch in a particular patch baseline. The approval state includes information about whether the patch is currently approved, due to be approved by a rule, explicitly approved, or explicitly rejected and the date the patch was or will be approved.',
  },
)

export type EffectivePatch = Static<typeof EffectivePatchSchema>

export const EffectivePatchListSchema = Type.Array(EffectivePatchSchema, {
  ref: 'EffectivePatchList',
})

export type EffectivePatchList = Static<typeof EffectivePatchListSchema>

export const DescribeEffectivePatchesForPatchBaselineResultSchema = Type.Object(
  {
    EffectivePatches: Type.Optional(
      Type.Intersect([
        EffectivePatchListSchema,
        Type.Any({ description: 'An array of patches and patch status.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeEffectivePatchesForPatchBaselineResult' },
)

export type DescribeEffectivePatchesForPatchBaselineResult = Static<
  typeof DescribeEffectivePatchesForPatchBaselineResultSchema
>

export const DescribeEffectivePatchesForPatchBaselineRequestSchema = Type.Object(
  {
    BaselineId: Type.Intersect([
      BaselineIdSchema,
      Type.Any({
        description: 'The ID of the patch baseline to retrieve the effective patches for.',
      }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        PatchBaselineMaxResultsSchema,
        Type.Any({ description: 'The maximum number of patches to return (per page).' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
  },
  { ref: 'DescribeEffectivePatchesForPatchBaselineRequest' },
)

export type DescribeEffectivePatchesForPatchBaselineRequest = Static<
  typeof DescribeEffectivePatchesForPatchBaselineRequestSchema
>

export const UnsupportedOperatingSystemSchema = Type.Any({ ref: 'UnsupportedOperatingSystem' })

export type UnsupportedOperatingSystem = Static<typeof UnsupportedOperatingSystemSchema>

export const InstanceAssociationExecutionSummarySchema = Type.String({
  ref: 'InstanceAssociationExecutionSummary',
  minLength: 1,
  maxLength: 512,
})

export type InstanceAssociationExecutionSummary = Static<
  typeof InstanceAssociationExecutionSummarySchema
>

export const AgentErrorCodeSchema = Type.String({ ref: 'AgentErrorCode', maxLength: 10 })

export type AgentErrorCode = Static<typeof AgentErrorCodeSchema>

export const UrlSchema = Type.String({ ref: 'Url' })

export type Url = Static<typeof UrlSchema>

export const S3OutputUrlSchema = Type.Object(
  {
    OutputUrl: Type.Optional(
      Type.Intersect([
        UrlSchema,
        Type.Any({
          description:
            'A URL for an S3 bucket where you want to store the results of this request.',
        }),
      ]),
    ),
  },
  {
    ref: 'S3OutputUrl',
    description:
      'A URL for the Amazon Web Services Systems Manager (Systems Manager) bucket where you want to store the results of this request.',
  },
)

export type S3OutputUrl = Static<typeof S3OutputUrlSchema>

export const InstanceAssociationOutputUrlSchema = Type.Object(
  {
    S3OutputUrl: Type.Optional(
      Type.Intersect([
        S3OutputUrlSchema,
        Type.Any({
          description: 'The URL of S3 bucket where you want to store the results of this request.',
        }),
      ]),
    ),
  },
  {
    ref: 'InstanceAssociationOutputUrl',
    description: 'The URL of S3 bucket where you want to store the results of this request.',
  },
)

export type InstanceAssociationOutputUrl = Static<typeof InstanceAssociationOutputUrlSchema>

export const InstanceAssociationStatusInfoSchema = Type.Object(
  {
    AssociationId: Type.Optional(
      Type.Intersect([AssociationIdSchema, Type.Any({ description: 'The association ID.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        DocumentARNSchema,
        Type.Any({ description: 'The name of the association.' }),
      ]),
    ),
    DocumentVersion: Type.Optional(
      Type.Intersect([
        DocumentVersionSchema,
        Type.Any({ description: 'The association document versions.' }),
      ]),
    ),
    AssociationVersion: Type.Optional(
      Type.Intersect([
        AssociationVersionSchema,
        Type.Any({ description: 'The version of the association applied to the managed node.' }),
      ]),
    ),
    InstanceId: Type.Optional(
      Type.Intersect([
        InstanceIdSchema,
        Type.Any({ description: 'The managed node ID where the association was created.' }),
      ]),
    ),
    ExecutionDate: Type.Optional(
      Type.Intersect([DateTimeSchema, Type.Any({ description: 'The date the association ran. ' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusNameSchema,
        Type.Any({ description: 'Status information about the association.' }),
      ]),
    ),
    DetailedStatus: Type.Optional(
      Type.Intersect([
        StatusNameSchema,
        Type.Any({ description: 'Detailed status information about the association.' }),
      ]),
    ),
    ExecutionSummary: Type.Optional(
      Type.Intersect([
        InstanceAssociationExecutionSummarySchema,
        Type.Any({ description: 'Summary information about association execution.' }),
      ]),
    ),
    ErrorCode: Type.Optional(
      Type.Intersect([
        AgentErrorCodeSchema,
        Type.Any({
          description: 'An error code returned by the request to create the association.',
        }),
      ]),
    ),
    OutputUrl: Type.Optional(
      Type.Intersect([
        InstanceAssociationOutputUrlSchema,
        Type.Any({
          description:
            'A URL for an S3 bucket where you want to store the results of this request.',
        }),
      ]),
    ),
    AssociationName: Type.Optional(
      Type.Intersect([
        AssociationNameSchema,
        Type.Any({ description: 'The name of the association applied to the managed node.' }),
      ]),
    ),
  },
  {
    ref: 'InstanceAssociationStatusInfo',
    description: 'Status information about the association.',
  },
)

export type InstanceAssociationStatusInfo = Static<typeof InstanceAssociationStatusInfoSchema>

export const InstanceAssociationStatusInfosSchema = Type.Array(
  InstanceAssociationStatusInfoSchema,
  { ref: 'InstanceAssociationStatusInfos' },
)

export type InstanceAssociationStatusInfos = Static<typeof InstanceAssociationStatusInfosSchema>

export const DescribeInstanceAssociationsStatusResultSchema = Type.Object(
  {
    InstanceAssociationStatusInfos: Type.Optional(
      Type.Intersect([
        InstanceAssociationStatusInfosSchema,
        Type.Any({ description: 'Status information about the association.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeInstanceAssociationsStatusResult' },
)

export type DescribeInstanceAssociationsStatusResult = Static<
  typeof DescribeInstanceAssociationsStatusResultSchema
>

export const DescribeInstanceAssociationsStatusRequestSchema = Type.Object(
  {
    InstanceId: Type.Intersect([
      InstanceIdSchema,
      Type.Any({
        description: 'The managed node IDs for which you want association status information.',
      }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
  },
  { ref: 'DescribeInstanceAssociationsStatusRequest' },
)

export type DescribeInstanceAssociationsStatusRequest = Static<
  typeof DescribeInstanceAssociationsStatusRequestSchema
>

export const PingStatusSchema = Type.Union(
  [Type.Literal('Online'), Type.Literal('ConnectionLost'), Type.Literal('Inactive')],
  { ref: 'PingStatus' },
)

export type PingStatus = Static<typeof PingStatusSchema>

export const VersionSchema = Type.String({
  ref: 'Version',
  pattern: '^[0-9]{1,6}(\\.[0-9]{1,6}){2,3}$',
})

export type Version = Static<typeof VersionSchema>

export const ResourceTypeSchema = Type.Union(
  [Type.Literal('ManagedInstance'), Type.Literal('Document'), Type.Literal('EC2Instance')],
  { ref: 'ResourceType' },
)

export type ResourceType = Static<typeof ResourceTypeSchema>

export const IPAddressSchema = Type.String({ ref: 'IPAddress', minLength: 1, maxLength: 46 })

export type IPAddress = Static<typeof IPAddressSchema>

export const ComputerNameSchema = Type.String({ ref: 'ComputerName', minLength: 1, maxLength: 255 })

export type ComputerName = Static<typeof ComputerNameSchema>

export const InstanceAssociationStatusAggregatedCountSchema = Type.Record(
  Type.String(),
  InstanceCountSchema,
  { ref: 'InstanceAssociationStatusAggregatedCount' },
)

export type InstanceAssociationStatusAggregatedCount = Static<
  typeof InstanceAssociationStatusAggregatedCountSchema
>

export const InstanceAggregatedAssociationOverviewSchema = Type.Object(
  {
    DetailedStatus: Type.Optional(
      Type.Intersect([
        StatusNameSchema,
        Type.Any({ description: 'Detailed status information about the aggregated associations.' }),
      ]),
    ),
    InstanceAssociationStatusAggregatedCount: Type.Optional(
      Type.Intersect([
        InstanceAssociationStatusAggregatedCountSchema,
        Type.Any({ description: 'The number of associations for the managed node(s).' }),
      ]),
    ),
  },
  {
    ref: 'InstanceAggregatedAssociationOverview',
    description: 'Status information about the aggregated associations.',
  },
)

export type InstanceAggregatedAssociationOverview = Static<
  typeof InstanceAggregatedAssociationOverviewSchema
>

export const SourceIdSchema = Type.String({
  ref: 'SourceId',
  pattern: '^[a-zA-Z0-9:_-]*$',
  minLength: 0,
  maxLength: 128,
})

export type SourceId = Static<typeof SourceIdSchema>

export const SourceTypeSchema = Type.Union(
  [
    Type.Literal('AWS::EC2::Instance'),
    Type.Literal('AWS::IoT::Thing'),
    Type.Literal('AWS::SSM::ManagedInstance'),
  ],
  { ref: 'SourceType' },
)

export type SourceType = Static<typeof SourceTypeSchema>

export const InstanceInformationSchema = Type.Object(
  {
    InstanceId: Type.Optional(
      Type.Intersect([InstanceIdSchema, Type.Any({ description: 'The managed node ID. ' })]),
    ),
    PingStatus: Type.Optional(
      Type.Intersect([
        PingStatusSchema,
        Type.Any({
          description:
            '<p>Connection status of SSM Agent. </p> <note> <p>The status <code>Inactive</code> has been deprecated and is no longer in use.</p> </note>',
        }),
      ]),
    ),
    LastPingDateTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description: 'The date and time when the agent last pinged the Systems Manager service. ',
        }),
      ]),
    ),
    AgentVersion: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({ description: 'The version of SSM Agent running on your Linux managed node. ' }),
      ]),
    ),
    IsLatestVersion: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "Indicates whether the latest version of SSM Agent is running on your Linux managed node. This field doesn't indicate whether or not the latest version is installed on Windows managed nodes, because some older versions of Windows Server use the EC2Config service to process Systems Manager requests.",
        }),
      ]),
    ),
    PlatformType: Type.Optional(
      Type.Intersect([
        PlatformTypeSchema,
        Type.Any({ description: 'The operating system platform type. ' }),
      ]),
    ),
    PlatformName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The name of the operating system platform running on your managed node. ',
        }),
      ]),
    ),
    PlatformVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The version of the OS platform running on your managed node. ' }),
      ]),
    ),
    ActivationId: Type.Optional(
      Type.Intersect([
        ActivationIdSchema,
        Type.Any({
          description:
            'The activation ID created by Amazon Web Services Systems Manager when the server or virtual machine (VM) was registered.',
        }),
      ]),
    ),
    IamRole: Type.Optional(
      Type.Intersect([
        IamRoleSchema,
        Type.Any({
          description:
            'The Identity and Access Management (IAM) role assigned to the on-premises Systems Manager managed node. This call doesn\'t return the IAM role for Amazon Elastic Compute Cloud (Amazon EC2) instances. To retrieve the IAM role for an EC2 instance, use the Amazon EC2 <code>DescribeInstances</code> operation. For information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeInstances.html">DescribeInstances</a> in the <i>Amazon EC2 API Reference</i> or <a href="https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-instances.html">describe-instances</a> in the <i>Amazon Web Services CLI Command Reference</i>.',
        }),
      ]),
    ),
    RegistrationDate: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            'The date the server or VM was registered with Amazon Web Services as a managed node.',
        }),
      ]),
    ),
    ResourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({
          description:
            'The type of instance. Instances are either EC2 instances or managed instances. ',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name assigned to an on-premises server, edge device, or virtual machine (VM) when it is activated as a Systems Manager managed node. The name is specified as the <code>DefaultInstanceName</code> property using the <a>CreateActivation</a> command. It is applied to the managed node by specifying the Activation Code and Activation ID when you install SSM Agent on the node, as explained in <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-install-managed-linux.html">Install SSM Agent for a hybrid environment (Linux)</a> and <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-install-managed-win.html">Install SSM Agent for a hybrid environment (Windows)</a>. To retrieve the <code>Name</code> tag of an EC2 instance, use the Amazon EC2 <code>DescribeInstances</code> operation. For information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeInstances.html">DescribeInstances</a> in the <i>Amazon EC2 API Reference</i> or <a href="https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-instances.html">describe-instances</a> in the <i>Amazon Web Services CLI Command Reference</i>.',
        }),
      ]),
    ),
    IPAddress: Type.Optional(
      Type.Intersect([
        IPAddressSchema,
        Type.Any({ description: 'The IP address of the managed node.' }),
      ]),
    ),
    ComputerName: Type.Optional(
      Type.Intersect([
        ComputerNameSchema,
        Type.Any({ description: 'The fully qualified host name of the managed node.' }),
      ]),
    ),
    AssociationStatus: Type.Optional(
      Type.Intersect([
        StatusNameSchema,
        Type.Any({ description: 'The status of the association.' }),
      ]),
    ),
    LastAssociationExecutionDate: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date the association was last run.' }),
      ]),
    ),
    LastSuccessfulAssociationExecutionDate: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The last date the association was successfully run.' }),
      ]),
    ),
    AssociationOverview: Type.Optional(
      Type.Intersect([
        InstanceAggregatedAssociationOverviewSchema,
        Type.Any({ description: 'Information about the association.' }),
      ]),
    ),
    SourceId: Type.Optional(
      Type.Intersect([
        SourceIdSchema,
        Type.Any({
          description:
            'The ID of the source resource. For IoT Greengrass devices, <code>SourceId</code> is the Thing name. ',
        }),
      ]),
    ),
    SourceType: Type.Optional(
      Type.Intersect([
        SourceTypeSchema,
        Type.Any({
          description:
            'The type of the source resource. For IoT Greengrass devices, <code>SourceType</code> is <code>AWS::IoT::Thing</code>. ',
        }),
      ]),
    ),
  },
  {
    ref: 'InstanceInformation',
    description: 'Describes a filter for a specific list of managed nodes. ',
  },
)

export type InstanceInformation = Static<typeof InstanceInformationSchema>

export const InstanceInformationListSchema = Type.Array(InstanceInformationSchema, {
  ref: 'InstanceInformationList',
})

export type InstanceInformationList = Static<typeof InstanceInformationListSchema>

export const DescribeInstanceInformationResultSchema = Type.Object(
  {
    InstanceInformationList: Type.Optional(
      Type.Intersect([
        InstanceInformationListSchema,
        Type.Any({ description: 'The managed node information list.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeInstanceInformationResult' },
)

export type DescribeInstanceInformationResult = Static<
  typeof DescribeInstanceInformationResultSchema
>

export const InstanceInformationFilterKeySchema = Type.Union(
  [
    Type.Literal('InstanceIds'),
    Type.Literal('AgentVersion'),
    Type.Literal('PingStatus'),
    Type.Literal('PlatformTypes'),
    Type.Literal('ActivationIds'),
    Type.Literal('IamRole'),
    Type.Literal('ResourceType'),
    Type.Literal('AssociationStatus'),
  ],
  { ref: 'InstanceInformationFilterKey' },
)

export type InstanceInformationFilterKey = Static<typeof InstanceInformationFilterKeySchema>

export const InstanceInformationFilterValueSchema = Type.String({
  ref: 'InstanceInformationFilterValue',
  minLength: 1,
})

export type InstanceInformationFilterValue = Static<typeof InstanceInformationFilterValueSchema>

export const InstanceInformationFilterValueSetSchema = Type.Array(
  InstanceInformationFilterValueSchema,
  { ref: 'InstanceInformationFilterValueSet', minItems: 1, maxItems: 100 },
)

export type InstanceInformationFilterValueSet = Static<
  typeof InstanceInformationFilterValueSetSchema
>

export const InstanceInformationFilterSchema = Type.Object(
  {
    key: Type.Intersect([
      InstanceInformationFilterKeySchema,
      Type.Any({ description: 'The name of the filter. ' }),
    ]),
    valueSet: Type.Intersect([
      InstanceInformationFilterValueSetSchema,
      Type.Any({ description: 'The filter values.' }),
    ]),
  },
  {
    ref: 'InstanceInformationFilter',
    description:
      "<p>Describes a filter for a specific list of managed nodes. You can filter node information by using tags. You specify tags by using a key-value mapping.</p> <p>Use this operation instead of the <a>DescribeInstanceInformationRequest$InstanceInformationFilterList</a> method. The <code>InstanceInformationFilterList</code> method is a legacy method and doesn't support tags. </p>",
  },
)

export type InstanceInformationFilter = Static<typeof InstanceInformationFilterSchema>

export const InstanceInformationFilterListSchema = Type.Array(InstanceInformationFilterSchema, {
  ref: 'InstanceInformationFilterList',
  minItems: 0,
})

export type InstanceInformationFilterList = Static<typeof InstanceInformationFilterListSchema>

export const InstanceInformationStringFilterKeySchema = Type.String({
  ref: 'InstanceInformationStringFilterKey',
  minLength: 1,
})

export type InstanceInformationStringFilterKey = Static<
  typeof InstanceInformationStringFilterKeySchema
>

export const InstanceInformationStringFilterSchema = Type.Object(
  {
    Key: Type.Intersect([
      InstanceInformationStringFilterKeySchema,
      Type.Any({
        description:
          '<p>The filter key name to describe your managed nodes.</p> <p>Valid filter key values: ActivationIds | AgentVersion | AssociationStatus | IamRole | InstanceIds | PingStatus | PlatformTypes | ResourceType | SourceIds | SourceTypes | "tag-key" | "tag:<code>{keyname}</code> </p> <ul> <li> <p>Valid values for the <code>AssociationStatus</code> filter key: Success | Pending | Failed</p> </li> <li> <p>Valid values for the <code>PingStatus</code> filter key: Online | ConnectionLost | Inactive (deprecated)</p> </li> <li> <p>Valid values for the <code>PlatformType</code> filter key: Windows | Linux | MacOS</p> </li> <li> <p>Valid values for the <code>ResourceType</code> filter key: EC2Instance | ManagedInstance</p> </li> <li> <p>Valid values for the <code>SourceType</code> filter key: AWS::EC2::Instance | AWS::SSM::ManagedInstance | AWS::IoT::Thing</p> </li> <li> <p>Valid tag examples: <code>Key=tag-key,Values=Purpose</code> | <code>Key=tag:Purpose,Values=Test</code>.</p> </li> </ul>',
      }),
    ]),
    Values: Type.Intersect([
      InstanceInformationFilterValueSetSchema,
      Type.Any({ description: 'The filter values.' }),
    ]),
  },
  {
    ref: 'InstanceInformationStringFilter',
    description: 'The filters to describe or get information about your managed nodes.',
  },
)

export type InstanceInformationStringFilter = Static<typeof InstanceInformationStringFilterSchema>

export const InstanceInformationStringFilterListSchema = Type.Array(
  InstanceInformationStringFilterSchema,
  { ref: 'InstanceInformationStringFilterList', minItems: 0 },
)

export type InstanceInformationStringFilterList = Static<
  typeof InstanceInformationStringFilterListSchema
>

export const MaxResultsEC2CompatibleSchema = Type.Integer({
  ref: 'MaxResultsEC2Compatible',
  minimum: 5,
  maximum: 50,
})

export type MaxResultsEC2Compatible = Static<typeof MaxResultsEC2CompatibleSchema>

export const DescribeInstanceInformationRequestSchema = Type.Object(
  {
    InstanceInformationFilterList: Type.Optional(
      Type.Intersect([
        InstanceInformationFilterListSchema,
        Type.Any({
          description:
            "<p>This is a legacy method. We recommend that you don't use this method. Instead, use the <code>Filters</code> data type. <code>Filters</code> enables you to return node information by filtering based on tags applied to managed nodes.</p> <note> <p>Attempting to use <code>InstanceInformationFilterList</code> and <code>Filters</code> leads to an exception error. </p> </note>",
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        InstanceInformationStringFilterListSchema,
        Type.Any({
          description:
            "One or more filters. Use a filter to return a more specific list of managed nodes. You can filter based on tags applied to your managed nodes. Tag filters can't be combined with other filter types. Use this <code>Filters</code> data type instead of <code>InstanceInformationFilterList</code>, which is deprecated.",
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsEC2CompatibleSchema,
        Type.Any({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results. The default value is 10 items. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
  },
  { ref: 'DescribeInstanceInformationRequest' },
)

export type DescribeInstanceInformationRequest = Static<
  typeof DescribeInstanceInformationRequestSchema
>

export const InvalidInstanceInformationFilterValueSchema = Type.Any({
  ref: 'InvalidInstanceInformationFilterValue',
})

export type InvalidInstanceInformationFilterValue = Static<
  typeof InvalidInstanceInformationFilterValueSchema
>

export const SnapshotIdSchema = Type.String({
  ref: 'SnapshotId',
  pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
  minLength: 36,
  maxLength: 36,
})

export type SnapshotId = Static<typeof SnapshotIdSchema>

export const InstallOverrideListSchema = Type.String({
  ref: 'InstallOverrideList',
  pattern: '^https://.+$|^s3://([^/]+)/(.*?([^/]+))$',
  minLength: 1,
  maxLength: 256,
})

export type InstallOverrideList = Static<typeof InstallOverrideListSchema>

export const OwnerInformationSchema = Type.String({
  ref: 'OwnerInformation',
  minLength: 1,
  maxLength: 128,
})

export type OwnerInformation = Static<typeof OwnerInformationSchema>

export const PatchInstalledCountSchema = Type.Integer({ ref: 'PatchInstalledCount' })

export type PatchInstalledCount = Static<typeof PatchInstalledCountSchema>

export const PatchInstalledOtherCountSchema = Type.Integer({ ref: 'PatchInstalledOtherCount' })

export type PatchInstalledOtherCount = Static<typeof PatchInstalledOtherCountSchema>

export const PatchInstalledPendingRebootCountSchema = Type.Integer({
  ref: 'PatchInstalledPendingRebootCount',
})

export type PatchInstalledPendingRebootCount = Static<typeof PatchInstalledPendingRebootCountSchema>

export const PatchInstalledRejectedCountSchema = Type.Integer({
  ref: 'PatchInstalledRejectedCount',
})

export type PatchInstalledRejectedCount = Static<typeof PatchInstalledRejectedCountSchema>

export const PatchMissingCountSchema = Type.Integer({ ref: 'PatchMissingCount' })

export type PatchMissingCount = Static<typeof PatchMissingCountSchema>

export const PatchFailedCountSchema = Type.Integer({ ref: 'PatchFailedCount' })

export type PatchFailedCount = Static<typeof PatchFailedCountSchema>

export const PatchUnreportedNotApplicableCountSchema = Type.Integer({
  ref: 'PatchUnreportedNotApplicableCount',
})

export type PatchUnreportedNotApplicableCount = Static<
  typeof PatchUnreportedNotApplicableCountSchema
>

export const PatchNotApplicableCountSchema = Type.Integer({ ref: 'PatchNotApplicableCount' })

export type PatchNotApplicableCount = Static<typeof PatchNotApplicableCountSchema>

export const PatchOperationTypeSchema = Type.Union(
  [Type.Literal('Scan'), Type.Literal('Install')],
  { ref: 'PatchOperationType' },
)

export type PatchOperationType = Static<typeof PatchOperationTypeSchema>

export const RebootOptionSchema = Type.Union(
  [Type.Literal('RebootIfNeeded'), Type.Literal('NoReboot')],
  { ref: 'RebootOption' },
)

export type RebootOption = Static<typeof RebootOptionSchema>

export const PatchCriticalNonCompliantCountSchema = Type.Integer({
  ref: 'PatchCriticalNonCompliantCount',
})

export type PatchCriticalNonCompliantCount = Static<typeof PatchCriticalNonCompliantCountSchema>

export const PatchSecurityNonCompliantCountSchema = Type.Integer({
  ref: 'PatchSecurityNonCompliantCount',
})

export type PatchSecurityNonCompliantCount = Static<typeof PatchSecurityNonCompliantCountSchema>

export const PatchOtherNonCompliantCountSchema = Type.Integer({
  ref: 'PatchOtherNonCompliantCount',
})

export type PatchOtherNonCompliantCount = Static<typeof PatchOtherNonCompliantCountSchema>

export const InstancePatchStateSchema = Type.Object(
  {
    InstanceId: Type.Intersect([
      InstanceIdSchema,
      Type.Any({
        description:
          'The ID of the managed node the high-level patch compliance information was collected for.',
      }),
    ]),
    PatchGroup: Type.Intersect([
      PatchGroupSchema,
      Type.Any({ description: 'The name of the patch group the managed node belongs to.' }),
    ]),
    BaselineId: Type.Intersect([
      BaselineIdSchema,
      Type.Any({ description: 'The ID of the patch baseline used to patch the managed node.' }),
    ]),
    SnapshotId: Type.Optional(
      Type.Intersect([
        SnapshotIdSchema,
        Type.Any({
          description:
            'The ID of the patch baseline snapshot used during the patching operation when this compliance data was collected.',
        }),
      ]),
    ),
    InstallOverrideList: Type.Optional(
      Type.Intersect([
        InstallOverrideListSchema,
        Type.Any({
          description:
            '<p>An https URL or an Amazon Simple Storage Service (Amazon S3) path-style URL to a list of patches to be installed. This patch installation list, which you maintain in an S3 bucket in YAML format and specify in the SSM document <code>AWS-RunPatchBaseline</code>, overrides the patches specified by the default patch baseline.</p> <p>For more information about the <code>InstallOverrideList</code> parameter, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager-about-aws-runpatchbaseline.html">About the <code>AWS-RunPatchBaseline</code> </a> SSM document in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
        }),
      ]),
    ),
    OwnerInformation: Type.Optional(
      Type.Intersect([
        OwnerInformationSchema,
        Type.Any({
          description:
            'Placeholder information. This field will always be empty in the current release of the service.',
        }),
      ]),
    ),
    InstalledCount: Type.Optional(
      Type.Intersect([
        PatchInstalledCountSchema,
        Type.Any({
          description:
            'The number of patches from the patch baseline that are installed on the managed node.',
        }),
      ]),
    ),
    InstalledOtherCount: Type.Optional(
      Type.Intersect([
        PatchInstalledOtherCountSchema,
        Type.Any({
          description:
            'The number of patches not specified in the patch baseline that are installed on the managed node.',
        }),
      ]),
    ),
    InstalledPendingRebootCount: Type.Optional(
      Type.Intersect([
        PatchInstalledPendingRebootCountSchema,
        Type.Any({
          description:
            'The number of patches installed by Patch Manager since the last time the managed node was rebooted.',
        }),
      ]),
    ),
    InstalledRejectedCount: Type.Optional(
      Type.Intersect([
        PatchInstalledRejectedCountSchema,
        Type.Any({
          description:
            '<p>The number of patches installed on a managed node that are specified in a <code>RejectedPatches</code> list. Patches with a status of <code>InstalledRejected</code> were typically installed before they were added to a <code>RejectedPatches</code> list.</p> <note> <p>If <code>ALLOW_AS_DEPENDENCY</code> is the specified option for <code>RejectedPatchesAction</code>, the value of <code>InstalledRejectedCount</code> will always be <code>0</code> (zero).</p> </note>',
        }),
      ]),
    ),
    MissingCount: Type.Optional(
      Type.Intersect([
        PatchMissingCountSchema,
        Type.Any({
          description:
            "The number of patches from the patch baseline that are applicable for the managed node but aren't currently installed.",
        }),
      ]),
    ),
    FailedCount: Type.Optional(
      Type.Intersect([
        PatchFailedCountSchema,
        Type.Any({
          description:
            'The number of patches from the patch baseline that were attempted to be installed during the last patching operation, but failed to install.',
        }),
      ]),
    ),
    UnreportedNotApplicableCount: Type.Optional(
      Type.Intersect([
        PatchUnreportedNotApplicableCountSchema,
        Type.Any({
          description:
            "The number of patches beyond the supported limit of <code>NotApplicableCount</code> that aren't reported by name to Inventory. Inventory is a capability of Amazon Web Services Systems Manager.",
        }),
      ]),
    ),
    NotApplicableCount: Type.Optional(
      Type.Intersect([
        PatchNotApplicableCountSchema,
        Type.Any({
          description:
            "The number of patches from the patch baseline that aren't applicable for the managed node and therefore aren't installed on the node. This number may be truncated if the list of patch names is very large. The number of patches beyond this limit are reported in <code>UnreportedNotApplicableCount</code>.",
        }),
      ]),
    ),
    OperationStartTime: Type.Intersect([
      DateTimeSchema,
      Type.Any({
        description: 'The time the most recent patching operation was started on the managed node.',
      }),
    ]),
    OperationEndTime: Type.Intersect([
      DateTimeSchema,
      Type.Any({
        description: 'The time the most recent patching operation completed on the managed node.',
      }),
    ]),
    Operation: Type.Intersect([
      PatchOperationTypeSchema,
      Type.Any({
        description:
          '<p>The type of patching operation that was performed: or </p> <ul> <li> <p> <code>SCAN</code> assesses the patch compliance state.</p> </li> <li> <p> <code>INSTALL</code> installs missing patches.</p> </li> </ul>',
      }),
    ]),
    LastNoRebootInstallOperationTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            'The time of the last attempt to patch the managed node with <code>NoReboot</code> specified as the reboot option.',
        }),
      ]),
    ),
    RebootOption: Type.Optional(
      Type.Intersect([
        RebootOptionSchema,
        Type.Any({
          description:
            "<p>Indicates the reboot option specified in the patch baseline.</p> <note> <p>Reboot options apply to <code>Install</code> operations only. Reboots aren't attempted for Patch Manager <code>Scan</code> operations.</p> </note> <ul> <li> <p> <code>RebootIfNeeded</code>: Patch Manager tries to reboot the managed node if it installed any patches, or if any patches are detected with a status of <code>InstalledPendingReboot</code>.</p> </li> <li> <p> <code>NoReboot</code>: Patch Manager attempts to install missing packages without trying to reboot the system. Patches installed with this option are assigned a status of <code>InstalledPendingReboot</code>. These patches might not be in effect until a reboot is performed.</p> </li> </ul>",
        }),
      ]),
    ),
    CriticalNonCompliantCount: Type.Optional(
      Type.Intersect([
        PatchCriticalNonCompliantCountSchema,
        Type.Any({
          description:
            "The number of patches per node that are specified as <code>Critical</code> for compliance reporting in the patch baseline aren't installed. These patches might be missing, have failed installation, were rejected, or were installed but awaiting a required managed node reboot. The status of these managed nodes is <code>NON_COMPLIANT</code>.",
        }),
      ]),
    ),
    SecurityNonCompliantCount: Type.Optional(
      Type.Intersect([
        PatchSecurityNonCompliantCountSchema,
        Type.Any({
          description:
            "The number of patches per node that are specified as <code>Security</code> in a patch advisory aren't installed. These patches might be missing, have failed installation, were rejected, or were installed but awaiting a required managed node reboot. The status of these managed nodes is <code>NON_COMPLIANT</code>.",
        }),
      ]),
    ),
    OtherNonCompliantCount: Type.Optional(
      Type.Intersect([
        PatchOtherNonCompliantCountSchema,
        Type.Any({
          description:
            "The number of patches per node that are specified as other than <code>Critical</code> or <code>Security</code> but aren't compliant with the patch baseline. The status of these managed nodes is <code>NON_COMPLIANT</code>.",
        }),
      ]),
    ),
  },
  {
    ref: 'InstancePatchState',
    description:
      'Defines the high-level patch compliance state for a managed node, providing information about the number of installed, missing, not applicable, and failed patches along with metadata about the operation when this information was gathered for the managed node.',
  },
)

export type InstancePatchState = Static<typeof InstancePatchStateSchema>

export const InstancePatchStateListSchema = Type.Array(InstancePatchStateSchema, {
  ref: 'InstancePatchStateList',
})

export type InstancePatchStateList = Static<typeof InstancePatchStateListSchema>

export const DescribeInstancePatchStatesResultSchema = Type.Object(
  {
    InstancePatchStates: Type.Optional(
      Type.Intersect([
        InstancePatchStateListSchema,
        Type.Any({ description: 'The high-level patch state for the requested managed nodes.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeInstancePatchStatesResult' },
)

export type DescribeInstancePatchStatesResult = Static<
  typeof DescribeInstancePatchStatesResultSchema
>

export const PatchComplianceMaxResultsSchema = Type.Integer({
  ref: 'PatchComplianceMaxResults',
  minimum: 10,
  maximum: 100,
})

export type PatchComplianceMaxResults = Static<typeof PatchComplianceMaxResultsSchema>

export const DescribeInstancePatchStatesRequestSchema = Type.Object(
  {
    InstanceIds: Type.Intersect([
      InstanceIdListSchema,
      Type.Any({
        description:
          'The ID of the managed node for which patch state information should be retrieved.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PatchComplianceMaxResultsSchema,
        Type.Any({ description: 'The maximum number of managed nodes to return (per page).' }),
      ]),
    ),
  },
  { ref: 'DescribeInstancePatchStatesRequest' },
)

export type DescribeInstancePatchStatesRequest = Static<
  typeof DescribeInstancePatchStatesRequestSchema
>

export const InstancePatchStatesListSchema = Type.Array(InstancePatchStateSchema, {
  ref: 'InstancePatchStatesList',
  minItems: 1,
  maxItems: 5,
})

export type InstancePatchStatesList = Static<typeof InstancePatchStatesListSchema>

export const DescribeInstancePatchStatesForPatchGroupResultSchema = Type.Object(
  {
    InstancePatchStates: Type.Optional(
      Type.Intersect([
        InstancePatchStatesListSchema,
        Type.Any({ description: 'The high-level patch state for the requested managed nodes. ' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeInstancePatchStatesForPatchGroupResult' },
)

export type DescribeInstancePatchStatesForPatchGroupResult = Static<
  typeof DescribeInstancePatchStatesForPatchGroupResultSchema
>

export const InstancePatchStateFilterKeySchema = Type.String({
  ref: 'InstancePatchStateFilterKey',
  minLength: 1,
  maxLength: 200,
})

export type InstancePatchStateFilterKey = Static<typeof InstancePatchStateFilterKeySchema>

export const InstancePatchStateFilterValueSchema = Type.String({
  ref: 'InstancePatchStateFilterValue',
})

export type InstancePatchStateFilterValue = Static<typeof InstancePatchStateFilterValueSchema>

export const InstancePatchStateFilterValuesSchema = Type.Array(
  InstancePatchStateFilterValueSchema,
  { ref: 'InstancePatchStateFilterValues', minItems: 1, maxItems: 1 },
)

export type InstancePatchStateFilterValues = Static<typeof InstancePatchStateFilterValuesSchema>

export const InstancePatchStateOperatorTypeSchema = Type.Union(
  [
    Type.Literal('Equal'),
    Type.Literal('NotEqual'),
    Type.Literal('LessThan'),
    Type.Literal('GreaterThan'),
  ],
  { ref: 'InstancePatchStateOperatorType' },
)

export type InstancePatchStateOperatorType = Static<typeof InstancePatchStateOperatorTypeSchema>

export const InstancePatchStateFilterSchema = Type.Object(
  {
    Key: Type.Intersect([
      InstancePatchStateFilterKeySchema,
      Type.Any({
        description:
          '<p>The key for the filter. Supported values include the following:</p> <ul> <li> <p> <code>InstalledCount</code> </p> </li> <li> <p> <code>InstalledOtherCount</code> </p> </li> <li> <p> <code>InstalledPendingRebootCount</code> </p> </li> <li> <p> <code>InstalledRejectedCount</code> </p> </li> <li> <p> <code>MissingCount</code> </p> </li> <li> <p> <code>FailedCount</code> </p> </li> <li> <p> <code>UnreportedNotApplicableCount</code> </p> </li> <li> <p> <code>NotApplicableCount</code> </p> </li> </ul>',
      }),
    ]),
    Values: Type.Intersect([
      InstancePatchStateFilterValuesSchema,
      Type.Any({
        description: 'The value for the filter. Must be an integer greater than or equal to 0.',
      }),
    ]),
    Type: Type.Intersect([
      InstancePatchStateOperatorTypeSchema,
      Type.Any({ description: 'The type of comparison that should be performed for the value.' }),
    ]),
  },
  {
    ref: 'InstancePatchStateFilter',
    description:
      '<p>Defines a filter used in <a>DescribeInstancePatchStatesForPatchGroup</a> to scope down the information returned by the API.</p> <p> <b>Example</b>: To filter for all managed nodes in a patch group having more than three patches with a <code>FailedCount</code> status, use the following for the filter:</p> <ul> <li> <p>Value for <code>Key</code>: <code>FailedCount</code> </p> </li> <li> <p>Value for <code>Type</code>: <code>GreaterThan</code> </p> </li> <li> <p>Value for <code>Values</code>: <code>3</code> </p> </li> </ul>',
  },
)

export type InstancePatchStateFilter = Static<typeof InstancePatchStateFilterSchema>

export const InstancePatchStateFilterListSchema = Type.Array(InstancePatchStateFilterSchema, {
  ref: 'InstancePatchStateFilterList',
  minItems: 0,
  maxItems: 4,
})

export type InstancePatchStateFilterList = Static<typeof InstancePatchStateFilterListSchema>

export const DescribeInstancePatchStatesForPatchGroupRequestSchema = Type.Object(
  {
    PatchGroup: Type.Intersect([
      PatchGroupSchema,
      Type.Any({
        description:
          'The name of the patch group for which the patch state information should be retrieved.',
      }),
    ]),
    Filters: Type.Optional(
      Type.Intersect([
        InstancePatchStateFilterListSchema,
        Type.Any({
          description:
            '<p>Each entry in the array is a structure containing:</p> <ul> <li> <p>Key (string between 1 and 200 characters)</p> </li> <li> <p>Values (array containing a single string)</p> </li> <li> <p>Type (string "Equal", "NotEqual", "LessThan", "GreaterThan")</p> </li> </ul>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PatchComplianceMaxResultsSchema,
        Type.Any({ description: 'The maximum number of patches to return (per page).' }),
      ]),
    ),
  },
  { ref: 'DescribeInstancePatchStatesForPatchGroupRequest' },
)

export type DescribeInstancePatchStatesForPatchGroupRequest = Static<
  typeof DescribeInstancePatchStatesForPatchGroupRequestSchema
>

export const PatchComplianceDataStateSchema = Type.Union(
  [
    Type.Literal('INSTALLED'),
    Type.Literal('INSTALLED_OTHER'),
    Type.Literal('INSTALLED_PENDING_REBOOT'),
    Type.Literal('INSTALLED_REJECTED'),
    Type.Literal('MISSING'),
    Type.Literal('NOT_APPLICABLE'),
    Type.Literal('FAILED'),
  ],
  { ref: 'PatchComplianceDataState' },
)

export type PatchComplianceDataState = Static<typeof PatchComplianceDataStateSchema>

export const PatchCVEIdsSchema = Type.String({ ref: 'PatchCVEIds' })

export type PatchCVEIds = Static<typeof PatchCVEIdsSchema>

export const PatchComplianceDataSchema = Type.Object(
  {
    Title: Type.Intersect([PatchTitleSchema, Type.Any({ description: 'The title of the patch.' })]),
    KBId: Type.Intersect([
      PatchKbNumberSchema,
      Type.Any({ description: 'The operating system-specific ID of the patch.' }),
    ]),
    Classification: Type.Intersect([
      PatchClassificationSchema,
      Type.Any({
        description:
          'The classification of the patch, such as <code>SecurityUpdates</code>, <code>Updates</code>, and <code>CriticalUpdates</code>.',
      }),
    ]),
    Severity: Type.Intersect([
      PatchSeveritySchema,
      Type.Any({
        description:
          'The severity of the patch such as <code>Critical</code>, <code>Important</code>, and <code>Moderate</code>.',
      }),
    ]),
    State: Type.Intersect([
      PatchComplianceDataStateSchema,
      Type.Any({
        description:
          '<p>The state of the patch on the managed node, such as INSTALLED or FAILED.</p> <p>For descriptions of each patch state, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-compliance-about.html#sysman-compliance-monitor-patch">About patch compliance</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
      }),
    ]),
    InstalledTime: Type.Intersect([
      DateTimeSchema,
      Type.Any({
        description:
          'The date/time the patch was installed on the managed node. Not all operating systems provide this level of information.',
      }),
    ]),
    CVEIds: Type.Optional(
      Type.Intersect([
        PatchCVEIdsSchema,
        Type.Any({
          description:
            'The IDs of one or more Common Vulnerabilities and Exposure (CVE) issues that are resolved by the patch.',
        }),
      ]),
    ),
  },
  {
    ref: 'PatchComplianceData',
    description:
      'Information about the state of a patch on a particular managed node as it relates to the patch baseline used to patch the node.',
  },
)

export type PatchComplianceData = Static<typeof PatchComplianceDataSchema>

export const PatchComplianceDataListSchema = Type.Array(PatchComplianceDataSchema, {
  ref: 'PatchComplianceDataList',
})

export type PatchComplianceDataList = Static<typeof PatchComplianceDataListSchema>

export const DescribeInstancePatchesResultSchema = Type.Object(
  {
    Patches: Type.Optional(
      Type.Intersect([
        PatchComplianceDataListSchema,
        Type.Any({
          description:
            '<p>Each entry in the array is a structure containing:</p> <ul> <li> <p>Title (string)</p> </li> <li> <p>KBId (string)</p> </li> <li> <p>Classification (string)</p> </li> <li> <p>Severity (string)</p> </li> <li> <p>State (string, such as "INSTALLED" or "FAILED")</p> </li> <li> <p>InstalledTime (DateTime)</p> </li> <li> <p>InstalledBy (string)</p> </li> </ul>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeInstancePatchesResult' },
)

export type DescribeInstancePatchesResult = Static<typeof DescribeInstancePatchesResultSchema>

export const DescribeInstancePatchesRequestSchema = Type.Object(
  {
    InstanceId: Type.Intersect([
      InstanceIdSchema,
      Type.Any({
        description:
          'The ID of the managed node whose patch state information should be retrieved.',
      }),
    ]),
    Filters: Type.Optional(
      Type.Intersect([
        PatchOrchestratorFilterListSchema,
        Type.Any({
          description:
            '<p>Each element in the array is a structure containing a key-value pair.</p> <p>Supported keys for <code>DescribeInstancePatches</code>include the following:</p> <ul> <li> <p> <b> <code>Classification</code> </b> </p> <p>Sample values: <code>Security</code> | <code>SecurityUpdates</code> </p> </li> <li> <p> <b> <code>KBId</code> </b> </p> <p>Sample values: <code>KB4480056</code> | <code>java-1.7.0-openjdk.x86_64</code> </p> </li> <li> <p> <b> <code>Severity</code> </b> </p> <p>Sample values: <code>Important</code> | <code>Medium</code> | <code>Low</code> </p> </li> <li> <p> <b> <code>State</code> </b> </p> <p>Sample values: <code>Installed</code> | <code>InstalledOther</code> | <code>InstalledPendingReboot</code> </p> </li> </ul>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PatchComplianceMaxResultsSchema,
        Type.Any({ description: 'The maximum number of patches to return (per page).' }),
      ]),
    ),
  },
  { ref: 'DescribeInstancePatchesRequest' },
)

export type DescribeInstancePatchesRequest = Static<typeof DescribeInstancePatchesRequestSchema>

export const InventoryDeletionStartTimeSchema = Type.String({
  ref: 'InventoryDeletionStartTime',
  format: 'date-time',
})

export type InventoryDeletionStartTime = Static<typeof InventoryDeletionStartTimeSchema>

export const InventoryDeletionStatusSchema = Type.Union(
  [Type.Literal('InProgress'), Type.Literal('Complete')],
  { ref: 'InventoryDeletionStatus' },
)

export type InventoryDeletionStatus = Static<typeof InventoryDeletionStatusSchema>

export const InventoryDeletionLastStatusMessageSchema = Type.String({
  ref: 'InventoryDeletionLastStatusMessage',
})

export type InventoryDeletionLastStatusMessage = Static<
  typeof InventoryDeletionLastStatusMessageSchema
>

export const InventoryDeletionLastStatusUpdateTimeSchema = Type.String({
  ref: 'InventoryDeletionLastStatusUpdateTime',
  format: 'date-time',
})

export type InventoryDeletionLastStatusUpdateTime = Static<
  typeof InventoryDeletionLastStatusUpdateTimeSchema
>

export const InventoryDeletionStatusItemSchema = Type.Object(
  {
    DeletionId: Type.Optional(
      Type.Intersect([
        UUIDSchema,
        Type.Any({
          description: 'The deletion ID returned by the <code>DeleteInventory</code> operation.',
        }),
      ]),
    ),
    TypeName: Type.Optional(
      Type.Intersect([
        InventoryItemTypeNameSchema,
        Type.Any({ description: 'The name of the inventory data type.' }),
      ]),
    ),
    DeletionStartTime: Type.Optional(
      Type.Intersect([
        InventoryDeletionStartTimeSchema,
        Type.Any({ description: 'The UTC timestamp when the delete operation started.' }),
      ]),
    ),
    LastStatus: Type.Optional(
      Type.Intersect([
        InventoryDeletionStatusSchema,
        Type.Any({
          description: 'The status of the operation. Possible values are InProgress and Complete.',
        }),
      ]),
    ),
    LastStatusMessage: Type.Optional(
      Type.Intersect([
        InventoryDeletionLastStatusMessageSchema,
        Type.Any({ description: 'Information about the status.' }),
      ]),
    ),
    DeletionSummary: Type.Optional(
      Type.Intersect([
        InventoryDeletionSummarySchema,
        Type.Any({
          description:
            'Information about the delete operation. For more information about this summary, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-inventory-custom.html#sysman-inventory-delete">Understanding the delete inventory summary</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
        }),
      ]),
    ),
    LastStatusUpdateTime: Type.Optional(
      Type.Intersect([
        InventoryDeletionLastStatusUpdateTimeSchema,
        Type.Any({ description: 'The UTC timestamp of when the last status report.' }),
      ]),
    ),
  },
  {
    ref: 'InventoryDeletionStatusItem',
    description: 'Status information returned by the <code>DeleteInventory</code> operation.',
  },
)

export type InventoryDeletionStatusItem = Static<typeof InventoryDeletionStatusItemSchema>

export const InventoryDeletionsListSchema = Type.Array(InventoryDeletionStatusItemSchema, {
  ref: 'InventoryDeletionsList',
})

export type InventoryDeletionsList = Static<typeof InventoryDeletionsListSchema>

export const DescribeInventoryDeletionsResultSchema = Type.Object(
  {
    InventoryDeletions: Type.Optional(
      Type.Intersect([
        InventoryDeletionsListSchema,
        Type.Any({ description: 'A list of status items for deleted inventory.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. Use this token to get the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeInventoryDeletionsResult' },
)

export type DescribeInventoryDeletionsResult = Static<typeof DescribeInventoryDeletionsResultSchema>

export const DescribeInventoryDeletionsRequestSchema = Type.Object(
  {
    DeletionId: Type.Optional(
      Type.Intersect([
        UUIDSchema,
        Type.Any({
          description:
            'Specify the delete inventory ID for which you want information. This ID was returned by the <code>DeleteInventory</code> operation.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'A token to start the list. Use this token to get the next set of results. ',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeInventoryDeletionsRequest' },
)

export type DescribeInventoryDeletionsRequest = Static<
  typeof DescribeInventoryDeletionsRequestSchema
>

export const InvalidDeletionIdExceptionSchema = Type.Any({ ref: 'InvalidDeletionIdException' })

export type InvalidDeletionIdException = Static<typeof InvalidDeletionIdExceptionSchema>

export const MaintenanceWindowExecutionTaskIdSchema = Type.String({
  ref: 'MaintenanceWindowExecutionTaskId',
  pattern: '^[0-9a-fA-F]{8}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{12}$',
  minLength: 36,
  maxLength: 36,
})

export type MaintenanceWindowExecutionTaskId = Static<typeof MaintenanceWindowExecutionTaskIdSchema>

export const MaintenanceWindowExecutionTaskInvocationIdSchema = Type.String({
  ref: 'MaintenanceWindowExecutionTaskInvocationId',
  pattern: '^[0-9a-fA-F]{8}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{12}$',
  minLength: 36,
  maxLength: 36,
})

export type MaintenanceWindowExecutionTaskInvocationId = Static<
  typeof MaintenanceWindowExecutionTaskInvocationIdSchema
>

export const MaintenanceWindowExecutionTaskExecutionIdSchema = Type.String({
  ref: 'MaintenanceWindowExecutionTaskExecutionId',
})

export type MaintenanceWindowExecutionTaskExecutionId = Static<
  typeof MaintenanceWindowExecutionTaskExecutionIdSchema
>

export const MaintenanceWindowTaskTypeSchema = Type.Union(
  [
    Type.Literal('RUN_COMMAND'),
    Type.Literal('AUTOMATION'),
    Type.Literal('STEP_FUNCTIONS'),
    Type.Literal('LAMBDA'),
  ],
  { ref: 'MaintenanceWindowTaskType' },
)

export type MaintenanceWindowTaskType = Static<typeof MaintenanceWindowTaskTypeSchema>

export const MaintenanceWindowExecutionTaskInvocationParametersSchema = Type.String({
  ref: 'MaintenanceWindowExecutionTaskInvocationParameters',
})

export type MaintenanceWindowExecutionTaskInvocationParameters = Static<
  typeof MaintenanceWindowExecutionTaskInvocationParametersSchema
>

export const MaintenanceWindowExecutionStatusSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('IN_PROGRESS'),
    Type.Literal('SUCCESS'),
    Type.Literal('FAILED'),
    Type.Literal('TIMED_OUT'),
    Type.Literal('CANCELLING'),
    Type.Literal('CANCELLED'),
    Type.Literal('SKIPPED_OVERLAPPING'),
  ],
  { ref: 'MaintenanceWindowExecutionStatus' },
)

export type MaintenanceWindowExecutionStatus = Static<typeof MaintenanceWindowExecutionStatusSchema>

export const MaintenanceWindowExecutionStatusDetailsSchema = Type.String({
  ref: 'MaintenanceWindowExecutionStatusDetails',
  minLength: 0,
  maxLength: 250,
})

export type MaintenanceWindowExecutionStatusDetails = Static<
  typeof MaintenanceWindowExecutionStatusDetailsSchema
>

export const MaintenanceWindowTaskTargetIdSchema = Type.String({
  ref: 'MaintenanceWindowTaskTargetId',
  maxLength: 36,
})

export type MaintenanceWindowTaskTargetId = Static<typeof MaintenanceWindowTaskTargetIdSchema>

export const MaintenanceWindowExecutionTaskInvocationIdentitySchema = Type.Object(
  {
    WindowExecutionId: Type.Optional(
      Type.Intersect([
        MaintenanceWindowExecutionIdSchema,
        Type.Any({ description: 'The ID of the maintenance window execution that ran the task.' }),
      ]),
    ),
    TaskExecutionId: Type.Optional(
      Type.Intersect([
        MaintenanceWindowExecutionTaskIdSchema,
        Type.Any({
          description: 'The ID of the specific task execution in the maintenance window execution.',
        }),
      ]),
    ),
    InvocationId: Type.Optional(
      Type.Intersect([
        MaintenanceWindowExecutionTaskInvocationIdSchema,
        Type.Any({ description: 'The ID of the task invocation.' }),
      ]),
    ),
    ExecutionId: Type.Optional(
      Type.Intersect([
        MaintenanceWindowExecutionTaskExecutionIdSchema,
        Type.Any({
          description:
            'The ID of the action performed in the service that actually handled the task invocation. If the task type is <code>RUN_COMMAND</code>, this value is the command ID.',
        }),
      ]),
    ),
    TaskType: Type.Optional(
      Type.Intersect([
        MaintenanceWindowTaskTypeSchema,
        Type.Any({ description: 'The task type.' }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        MaintenanceWindowExecutionTaskInvocationParametersSchema,
        Type.Any({
          description: 'The parameters that were provided for the invocation when it was run.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        MaintenanceWindowExecutionStatusSchema,
        Type.Any({ description: 'The status of the task invocation.' }),
      ]),
    ),
    StatusDetails: Type.Optional(
      Type.Intersect([
        MaintenanceWindowExecutionStatusDetailsSchema,
        Type.Any({
          description:
            'The details explaining the status of the task invocation. Not available for all status values. ',
        }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The time the invocation started.' }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The time the invocation finished.' }),
      ]),
    ),
    OwnerInformation: Type.Optional(
      Type.Intersect([
        OwnerInformationSchema,
        Type.Any({
          description:
            'User-provided value that was specified when the target was registered with the maintenance window. This was also included in any Amazon CloudWatch Events events raised during the task invocation.',
        }),
      ]),
    ),
    WindowTargetId: Type.Optional(
      Type.Intersect([
        MaintenanceWindowTaskTargetIdSchema,
        Type.Any({
          description:
            'The ID of the target definition in this maintenance window the invocation was performed for.',
        }),
      ]),
    ),
  },
  {
    ref: 'MaintenanceWindowExecutionTaskInvocationIdentity',
    description:
      'Describes the information about a task invocation for a particular target as part of a task execution performed as part of a maintenance window execution.',
  },
)

export type MaintenanceWindowExecutionTaskInvocationIdentity = Static<
  typeof MaintenanceWindowExecutionTaskInvocationIdentitySchema
>

export const MaintenanceWindowExecutionTaskInvocationIdentityListSchema = Type.Array(
  MaintenanceWindowExecutionTaskInvocationIdentitySchema,
  { ref: 'MaintenanceWindowExecutionTaskInvocationIdentityList' },
)

export type MaintenanceWindowExecutionTaskInvocationIdentityList = Static<
  typeof MaintenanceWindowExecutionTaskInvocationIdentityListSchema
>

export const DescribeMaintenanceWindowExecutionTaskInvocationsResultSchema = Type.Object(
  {
    WindowExecutionTaskInvocationIdentities: Type.Optional(
      Type.Intersect([
        MaintenanceWindowExecutionTaskInvocationIdentityListSchema,
        Type.Any({ description: 'Information about the task invocation results per invocation.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeMaintenanceWindowExecutionTaskInvocationsResult' },
)

export type DescribeMaintenanceWindowExecutionTaskInvocationsResult = Static<
  typeof DescribeMaintenanceWindowExecutionTaskInvocationsResultSchema
>

export const MaintenanceWindowFilterKeySchema = Type.String({
  ref: 'MaintenanceWindowFilterKey',
  minLength: 1,
  maxLength: 128,
})

export type MaintenanceWindowFilterKey = Static<typeof MaintenanceWindowFilterKeySchema>

export const MaintenanceWindowFilterValueSchema = Type.String({
  ref: 'MaintenanceWindowFilterValue',
  minLength: 1,
  maxLength: 256,
})

export type MaintenanceWindowFilterValue = Static<typeof MaintenanceWindowFilterValueSchema>

export const MaintenanceWindowFilterValuesSchema = Type.Array(MaintenanceWindowFilterValueSchema, {
  ref: 'MaintenanceWindowFilterValues',
})

export type MaintenanceWindowFilterValues = Static<typeof MaintenanceWindowFilterValuesSchema>

export const MaintenanceWindowFilterSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([
        MaintenanceWindowFilterKeySchema,
        Type.Any({ description: 'The name of the filter.' }),
      ]),
    ),
    Values: Type.Optional(
      Type.Intersect([
        MaintenanceWindowFilterValuesSchema,
        Type.Any({ description: 'The filter values.' }),
      ]),
    ),
  },
  {
    ref: 'MaintenanceWindowFilter',
    description:
      '<p>Filter used in the request. Supported filter keys depend on the API operation that includes the filter. API operations that use <code>MaintenanceWindowFilter&gt;</code> include the following:</p> <ul> <li> <p> <a>DescribeMaintenanceWindowExecutions</a> </p> </li> <li> <p> <a>DescribeMaintenanceWindowExecutionTaskInvocations</a> </p> </li> <li> <p> <a>DescribeMaintenanceWindowExecutionTasks</a> </p> </li> <li> <p> <a>DescribeMaintenanceWindows</a> </p> </li> <li> <p> <a>DescribeMaintenanceWindowTargets</a> </p> </li> <li> <p> <a>DescribeMaintenanceWindowTasks</a> </p> </li> </ul>',
  },
)

export type MaintenanceWindowFilter = Static<typeof MaintenanceWindowFilterSchema>

export const MaintenanceWindowFilterListSchema = Type.Array(MaintenanceWindowFilterSchema, {
  ref: 'MaintenanceWindowFilterList',
  minItems: 0,
  maxItems: 5,
})

export type MaintenanceWindowFilterList = Static<typeof MaintenanceWindowFilterListSchema>

export const MaintenanceWindowMaxResultsSchema = Type.Integer({
  ref: 'MaintenanceWindowMaxResults',
  minimum: 10,
  maximum: 100,
})

export type MaintenanceWindowMaxResults = Static<typeof MaintenanceWindowMaxResultsSchema>

export const DescribeMaintenanceWindowExecutionTaskInvocationsRequestSchema = Type.Object(
  {
    WindowExecutionId: Type.Intersect([
      MaintenanceWindowExecutionIdSchema,
      Type.Any({ description: 'The ID of the maintenance window execution the task is part of.' }),
    ]),
    TaskId: Type.Intersect([
      MaintenanceWindowExecutionTaskIdSchema,
      Type.Any({
        description:
          'The ID of the specific task in the maintenance window task that should be retrieved.',
      }),
    ]),
    Filters: Type.Optional(
      Type.Intersect([
        MaintenanceWindowFilterListSchema,
        Type.Any({
          description:
            'Optional filters used to scope down the returned task invocations. The supported filter key is <code>STATUS</code> with the corresponding values <code>PENDING</code>, <code>IN_PROGRESS</code>, <code>SUCCESS</code>, <code>FAILED</code>, <code>TIMED_OUT</code>, <code>CANCELLING</code>, and <code>CANCELLED</code>.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaintenanceWindowMaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
  },
  { ref: 'DescribeMaintenanceWindowExecutionTaskInvocationsRequest' },
)

export type DescribeMaintenanceWindowExecutionTaskInvocationsRequest = Static<
  typeof DescribeMaintenanceWindowExecutionTaskInvocationsRequestSchema
>

export const MaintenanceWindowTaskArnSchema = Type.String({
  ref: 'MaintenanceWindowTaskArn',
  minLength: 1,
  maxLength: 1600,
})

export type MaintenanceWindowTaskArn = Static<typeof MaintenanceWindowTaskArnSchema>

export const MaintenanceWindowExecutionTaskIdentitySchema = Type.Object(
  {
    WindowExecutionId: Type.Optional(
      Type.Intersect([
        MaintenanceWindowExecutionIdSchema,
        Type.Any({ description: 'The ID of the maintenance window execution that ran the task.' }),
      ]),
    ),
    TaskExecutionId: Type.Optional(
      Type.Intersect([
        MaintenanceWindowExecutionTaskIdSchema,
        Type.Any({
          description: 'The ID of the specific task execution in the maintenance window execution.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        MaintenanceWindowExecutionStatusSchema,
        Type.Any({ description: 'The status of the task execution.' }),
      ]),
    ),
    StatusDetails: Type.Optional(
      Type.Intersect([
        MaintenanceWindowExecutionStatusDetailsSchema,
        Type.Any({
          description:
            'The details explaining the status of the task execution. Not available for all status values.',
        }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The time the task execution started.' }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The time the task execution finished.' }),
      ]),
    ),
    TaskArn: Type.Optional(
      Type.Intersect([
        MaintenanceWindowTaskArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the task that ran.' }),
      ]),
    ),
    TaskType: Type.Optional(
      Type.Intersect([
        MaintenanceWindowTaskTypeSchema,
        Type.Any({ description: 'The type of task that ran.' }),
      ]),
    ),
    AlarmConfiguration: Type.Optional(
      Type.Intersect([
        AlarmConfigurationSchema,
        Type.Any({
          description:
            'The details for the CloudWatch alarm applied to your maintenance window task.',
        }),
      ]),
    ),
    TriggeredAlarms: Type.Optional(
      Type.Intersect([
        AlarmStateInformationListSchema,
        Type.Any({
          description: 'The CloudWatch alarm that was invoked by the maintenance window task.',
        }),
      ]),
    ),
  },
  {
    ref: 'MaintenanceWindowExecutionTaskIdentity',
    description:
      'Information about a task execution performed as part of a maintenance window execution.',
  },
)

export type MaintenanceWindowExecutionTaskIdentity = Static<
  typeof MaintenanceWindowExecutionTaskIdentitySchema
>

export const MaintenanceWindowExecutionTaskIdentityListSchema = Type.Array(
  MaintenanceWindowExecutionTaskIdentitySchema,
  { ref: 'MaintenanceWindowExecutionTaskIdentityList' },
)

export type MaintenanceWindowExecutionTaskIdentityList = Static<
  typeof MaintenanceWindowExecutionTaskIdentityListSchema
>

export const DescribeMaintenanceWindowExecutionTasksResultSchema = Type.Object(
  {
    WindowExecutionTaskIdentities: Type.Optional(
      Type.Intersect([
        MaintenanceWindowExecutionTaskIdentityListSchema,
        Type.Any({ description: 'Information about the task executions.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeMaintenanceWindowExecutionTasksResult' },
)

export type DescribeMaintenanceWindowExecutionTasksResult = Static<
  typeof DescribeMaintenanceWindowExecutionTasksResultSchema
>

export const DescribeMaintenanceWindowExecutionTasksRequestSchema = Type.Object(
  {
    WindowExecutionId: Type.Intersect([
      MaintenanceWindowExecutionIdSchema,
      Type.Any({
        description:
          'The ID of the maintenance window execution whose task executions should be retrieved.',
      }),
    ]),
    Filters: Type.Optional(
      Type.Intersect([
        MaintenanceWindowFilterListSchema,
        Type.Any({
          description:
            'Optional filters used to scope down the returned tasks. The supported filter key is <code>STATUS</code> with the corresponding values <code>PENDING</code>, <code>IN_PROGRESS</code>, <code>SUCCESS</code>, <code>FAILED</code>, <code>TIMED_OUT</code>, <code>CANCELLING</code>, and <code>CANCELLED</code>.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaintenanceWindowMaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
  },
  { ref: 'DescribeMaintenanceWindowExecutionTasksRequest' },
)

export type DescribeMaintenanceWindowExecutionTasksRequest = Static<
  typeof DescribeMaintenanceWindowExecutionTasksRequestSchema
>

export const MaintenanceWindowExecutionSchema = Type.Object(
  {
    WindowId: Type.Optional(
      Type.Intersect([
        MaintenanceWindowIdSchema,
        Type.Any({ description: 'The ID of the maintenance window.' }),
      ]),
    ),
    WindowExecutionId: Type.Optional(
      Type.Intersect([
        MaintenanceWindowExecutionIdSchema,
        Type.Any({ description: 'The ID of the maintenance window execution.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        MaintenanceWindowExecutionStatusSchema,
        Type.Any({ description: 'The status of the execution.' }),
      ]),
    ),
    StatusDetails: Type.Optional(
      Type.Intersect([
        MaintenanceWindowExecutionStatusDetailsSchema,
        Type.Any({
          description: 'The details explaining the status. Not available for all status values.',
        }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The time the execution started.' }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The time the execution finished.' }),
      ]),
    ),
  },
  {
    ref: 'MaintenanceWindowExecution',
    description: 'Describes the information about an execution of a maintenance window. ',
  },
)

export type MaintenanceWindowExecution = Static<typeof MaintenanceWindowExecutionSchema>

export const MaintenanceWindowExecutionListSchema = Type.Array(MaintenanceWindowExecutionSchema, {
  ref: 'MaintenanceWindowExecutionList',
})

export type MaintenanceWindowExecutionList = Static<typeof MaintenanceWindowExecutionListSchema>

export const DescribeMaintenanceWindowExecutionsResultSchema = Type.Object(
  {
    WindowExecutions: Type.Optional(
      Type.Intersect([
        MaintenanceWindowExecutionListSchema,
        Type.Any({ description: 'Information about the maintenance window executions.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeMaintenanceWindowExecutionsResult' },
)

export type DescribeMaintenanceWindowExecutionsResult = Static<
  typeof DescribeMaintenanceWindowExecutionsResultSchema
>

export const DescribeMaintenanceWindowExecutionsRequestSchema = Type.Object(
  {
    WindowId: Type.Intersect([
      MaintenanceWindowIdSchema,
      Type.Any({
        description: 'The ID of the maintenance window whose executions should be retrieved.',
      }),
    ]),
    Filters: Type.Optional(
      Type.Intersect([
        MaintenanceWindowFilterListSchema,
        Type.Any({
          description:
            '<p>Each entry in the array is a structure containing:</p> <ul> <li> <p>Key. A string between 1 and 128 characters. Supported keys include <code>ExecutedBefore</code> and <code>ExecutedAfter</code>.</p> </li> <li> <p>Values. An array of strings, each between 1 and 256 characters. Supported values are date/time strings in a valid ISO 8601 date/time format, such as <code>2021-11-04T05:00:00Z</code>.</p> </li> </ul>',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaintenanceWindowMaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
  },
  { ref: 'DescribeMaintenanceWindowExecutionsRequest' },
)

export type DescribeMaintenanceWindowExecutionsRequest = Static<
  typeof DescribeMaintenanceWindowExecutionsRequestSchema
>

export const ScheduledWindowExecutionSchema = Type.Object(
  {
    WindowId: Type.Optional(
      Type.Intersect([
        MaintenanceWindowIdSchema,
        Type.Any({ description: 'The ID of the maintenance window to be run.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        MaintenanceWindowNameSchema,
        Type.Any({ description: 'The name of the maintenance window to be run.' }),
      ]),
    ),
    ExecutionTime: Type.Optional(
      Type.Intersect([
        MaintenanceWindowStringDateTimeSchema,
        Type.Any({
          description:
            'The time, in ISO-8601 Extended format, that the maintenance window is scheduled to be run.',
        }),
      ]),
    ),
  },
  {
    ref: 'ScheduledWindowExecution',
    description: 'Information about a scheduled execution for a maintenance window.',
  },
)

export type ScheduledWindowExecution = Static<typeof ScheduledWindowExecutionSchema>

export const ScheduledWindowExecutionListSchema = Type.Array(ScheduledWindowExecutionSchema, {
  ref: 'ScheduledWindowExecutionList',
})

export type ScheduledWindowExecutionList = Static<typeof ScheduledWindowExecutionListSchema>

export const DescribeMaintenanceWindowScheduleResultSchema = Type.Object(
  {
    ScheduledWindowExecutions: Type.Optional(
      Type.Intersect([
        ScheduledWindowExecutionListSchema,
        Type.Any({
          description:
            'Information about maintenance window executions scheduled for the specified time range.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You use this token in the next call.)',
        }),
      ]),
    ),
  },
  { ref: 'DescribeMaintenanceWindowScheduleResult' },
)

export type DescribeMaintenanceWindowScheduleResult = Static<
  typeof DescribeMaintenanceWindowScheduleResultSchema
>

export const MaintenanceWindowResourceTypeSchema = Type.Union(
  [Type.Literal('INSTANCE'), Type.Literal('RESOURCE_GROUP')],
  { ref: 'MaintenanceWindowResourceType' },
)

export type MaintenanceWindowResourceType = Static<typeof MaintenanceWindowResourceTypeSchema>

export const MaintenanceWindowSearchMaxResultsSchema = Type.Integer({
  ref: 'MaintenanceWindowSearchMaxResults',
  minimum: 1,
})

export type MaintenanceWindowSearchMaxResults = Static<
  typeof MaintenanceWindowSearchMaxResultsSchema
>

export const DescribeMaintenanceWindowScheduleRequestSchema = Type.Object(
  {
    WindowId: Type.Optional(
      Type.Intersect([
        MaintenanceWindowIdSchema,
        Type.Any({
          description: 'The ID of the maintenance window to retrieve information about.',
        }),
      ]),
    ),
    Targets: Type.Optional(
      Type.Intersect([
        TargetsSchema,
        Type.Any({
          description: 'The managed node ID or key-value pair to retrieve information about.',
        }),
      ]),
    ),
    ResourceType: Type.Optional(
      Type.Intersect([
        MaintenanceWindowResourceTypeSchema,
        Type.Any({
          description:
            'The type of resource you want to retrieve information about. For example, <code>INSTANCE</code>.',
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        PatchOrchestratorFilterListSchema,
        Type.Any({
          description:
            'Filters used to limit the range of results. For example, you can limit maintenance window executions to only those scheduled before or after a certain date and time.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaintenanceWindowSearchMaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
  },
  { ref: 'DescribeMaintenanceWindowScheduleRequest' },
)

export type DescribeMaintenanceWindowScheduleRequest = Static<
  typeof DescribeMaintenanceWindowScheduleRequestSchema
>

export const MaintenanceWindowTargetSchema = Type.Object(
  {
    WindowId: Type.Optional(
      Type.Intersect([
        MaintenanceWindowIdSchema,
        Type.Any({ description: 'The ID of the maintenance window to register the target with.' }),
      ]),
    ),
    WindowTargetId: Type.Optional(
      Type.Intersect([
        MaintenanceWindowTargetIdSchema,
        Type.Any({ description: 'The ID of the target.' }),
      ]),
    ),
    ResourceType: Type.Optional(
      Type.Intersect([
        MaintenanceWindowResourceTypeSchema,
        Type.Any({
          description: 'The type of target that is being registered with the maintenance window.',
        }),
      ]),
    ),
    Targets: Type.Optional(
      Type.Intersect([
        TargetsSchema,
        Type.Any({
          description:
            '<p>The targets, either managed nodes or tags.</p> <p>Specify managed nodes using the following format:</p> <p> <code>Key=instanceids,Values=&lt;instanceid1&gt;,&lt;instanceid2&gt;</code> </p> <p>Tags are specified using the following format:</p> <p> <code>Key=&lt;tag name&gt;,Values=&lt;tag value&gt;</code>.</p>',
        }),
      ]),
    ),
    OwnerInformation: Type.Optional(
      Type.Intersect([
        OwnerInformationSchema,
        Type.Any({
          description:
            'A user-provided value that will be included in any Amazon CloudWatch Events events that are raised while running tasks for these targets in this maintenance window.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        MaintenanceWindowNameSchema,
        Type.Any({ description: 'The name for the maintenance window target.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        MaintenanceWindowDescriptionSchema,
        Type.Any({ description: 'A description for the target.' }),
      ]),
    ),
  },
  {
    ref: 'MaintenanceWindowTarget',
    description: 'The target registered with the maintenance window.',
  },
)

export type MaintenanceWindowTarget = Static<typeof MaintenanceWindowTargetSchema>

export const MaintenanceWindowTargetListSchema = Type.Array(MaintenanceWindowTargetSchema, {
  ref: 'MaintenanceWindowTargetList',
})

export type MaintenanceWindowTargetList = Static<typeof MaintenanceWindowTargetListSchema>

export const DescribeMaintenanceWindowTargetsResultSchema = Type.Object(
  {
    Targets: Type.Optional(
      Type.Intersect([
        MaintenanceWindowTargetListSchema,
        Type.Any({ description: 'Information about the targets in the maintenance window.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeMaintenanceWindowTargetsResult' },
)

export type DescribeMaintenanceWindowTargetsResult = Static<
  typeof DescribeMaintenanceWindowTargetsResultSchema
>

export const DescribeMaintenanceWindowTargetsRequestSchema = Type.Object(
  {
    WindowId: Type.Intersect([
      MaintenanceWindowIdSchema,
      Type.Any({
        description: 'The ID of the maintenance window whose targets should be retrieved.',
      }),
    ]),
    Filters: Type.Optional(
      Type.Intersect([
        MaintenanceWindowFilterListSchema,
        Type.Any({
          description:
            'Optional filters that can be used to narrow down the scope of the returned window targets. The supported filter keys are <code>Type</code>, <code>WindowTargetId</code>, and <code>OwnerInformation</code>.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaintenanceWindowMaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
  },
  { ref: 'DescribeMaintenanceWindowTargetsRequest' },
)

export type DescribeMaintenanceWindowTargetsRequest = Static<
  typeof DescribeMaintenanceWindowTargetsRequestSchema
>

export const MaintenanceWindowTaskParameterValueSchema = Type.String({
  ref: 'MaintenanceWindowTaskParameterValue',
  minLength: 1,
  maxLength: 255,
})

export type MaintenanceWindowTaskParameterValue = Static<
  typeof MaintenanceWindowTaskParameterValueSchema
>

export const MaintenanceWindowTaskParameterValueListSchema = Type.Array(
  MaintenanceWindowTaskParameterValueSchema,
  { ref: 'MaintenanceWindowTaskParameterValueList' },
)

export type MaintenanceWindowTaskParameterValueList = Static<
  typeof MaintenanceWindowTaskParameterValueListSchema
>

export const MaintenanceWindowTaskParameterValueExpressionSchema = Type.Object(
  {
    Values: Type.Optional(
      Type.Intersect([
        MaintenanceWindowTaskParameterValueListSchema,
        Type.Any({
          description:
            'This field contains an array of 0 or more strings, each 1 to 255 characters in length.',
        }),
      ]),
    ),
  },
  {
    ref: 'MaintenanceWindowTaskParameterValueExpression',
    description: 'Defines the values for a task parameter.',
  },
)

export type MaintenanceWindowTaskParameterValueExpression = Static<
  typeof MaintenanceWindowTaskParameterValueExpressionSchema
>

export const MaintenanceWindowTaskParametersSchema = Type.Record(
  Type.String(),
  MaintenanceWindowTaskParameterValueExpressionSchema,
  { ref: 'MaintenanceWindowTaskParameters' },
)

export type MaintenanceWindowTaskParameters = Static<typeof MaintenanceWindowTaskParametersSchema>

export const MaintenanceWindowTaskPrioritySchema = Type.Integer({
  ref: 'MaintenanceWindowTaskPriority',
  minimum: 0,
})

export type MaintenanceWindowTaskPriority = Static<typeof MaintenanceWindowTaskPrioritySchema>

export const LoggingInfoSchema = Type.Object(
  {
    S3BucketName: Type.Intersect([
      S3BucketNameSchema,
      Type.Any({ description: 'The name of an S3 bucket where execution logs are stored.' }),
    ]),
    S3KeyPrefix: Type.Optional(
      Type.Intersect([
        S3KeyPrefixSchema,
        Type.Any({ description: '(Optional) The S3 bucket subfolder. ' }),
      ]),
    ),
    S3Region: Type.Intersect([
      S3RegionSchema,
      Type.Any({ description: 'The Amazon Web Services Region where the S3 bucket is located.' }),
    ]),
  },
  {
    ref: 'LoggingInfo',
    description:
      '<p>Information about an Amazon Simple Storage Service (Amazon S3) bucket to write managed node-level logs to.</p> <note> <p> <code>LoggingInfo</code> has been deprecated. To specify an Amazon Simple Storage Service (Amazon S3) bucket to contain logs, instead use the <code>OutputS3BucketName</code> and <code>OutputS3KeyPrefix</code> options in the <code>TaskInvocationParameters</code> structure. For information about how Amazon Web Services Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> </note>',
  },
)

export type LoggingInfo = Static<typeof LoggingInfoSchema>

export const ServiceRoleSchema = Type.String({ ref: 'ServiceRole' })

export type ServiceRole = Static<typeof ServiceRoleSchema>

export const MaintenanceWindowTaskCutoffBehaviorSchema = Type.Union(
  [Type.Literal('CONTINUE_TASK'), Type.Literal('CANCEL_TASK')],
  { ref: 'MaintenanceWindowTaskCutoffBehavior' },
)

export type MaintenanceWindowTaskCutoffBehavior = Static<
  typeof MaintenanceWindowTaskCutoffBehaviorSchema
>

export const MaintenanceWindowTaskSchema = Type.Object(
  {
    WindowId: Type.Optional(
      Type.Intersect([
        MaintenanceWindowIdSchema,
        Type.Any({ description: 'The ID of the maintenance window where the task is registered.' }),
      ]),
    ),
    WindowTaskId: Type.Optional(
      Type.Intersect([MaintenanceWindowTaskIdSchema, Type.Any({ description: 'The task ID.' })]),
    ),
    TaskArn: Type.Optional(
      Type.Intersect([
        MaintenanceWindowTaskArnSchema,
        Type.Any({
          description:
            "The resource that the task uses during execution. For <code>RUN_COMMAND</code> and <code>AUTOMATION</code> task types, <code>TaskArn</code> is the Amazon Web Services Systems Manager (SSM document) name or ARN. For <code>LAMBDA</code> tasks, it's the function name or ARN. For <code>STEP_FUNCTIONS</code> tasks, it's the state machine ARN.",
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        MaintenanceWindowTaskTypeSchema,
        Type.Any({ description: 'The type of task.' }),
      ]),
    ),
    Targets: Type.Optional(
      Type.Intersect([
        TargetsSchema,
        Type.Any({
          description:
            'The targets (either managed nodes or tags). Managed nodes are specified using <code>Key=instanceids,Values=&lt;instanceid1&gt;,&lt;instanceid2&gt;</code>. Tags are specified using <code>Key=&lt;tag name&gt;,Values=&lt;tag value&gt;</code>.',
        }),
      ]),
    ),
    TaskParameters: Type.Optional(
      Type.Intersect([
        MaintenanceWindowTaskParametersSchema,
        Type.Any({
          description:
            '<p>The parameters that should be passed to the task when it is run.</p> <note> <p> <code>TaskParameters</code> has been deprecated. To specify parameters to pass to a task when it runs, instead use the <code>Parameters</code> option in the <code>TaskInvocationParameters</code> structure. For information about how Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> </note>',
        }),
      ]),
    ),
    Priority: Type.Optional(
      Type.Intersect([
        MaintenanceWindowTaskPrioritySchema,
        Type.Any({
          description:
            'The priority of the task in the maintenance window. The lower the number, the higher the priority. Tasks that have the same priority are scheduled in parallel.',
        }),
      ]),
    ),
    LoggingInfo: Type.Optional(
      Type.Intersect([
        LoggingInfoSchema,
        Type.Any({
          description:
            '<p>Information about an S3 bucket to write task-level logs to.</p> <note> <p> <code>LoggingInfo</code> has been deprecated. To specify an Amazon Simple Storage Service (Amazon S3) bucket to contain logs, instead use the <code>OutputS3BucketName</code> and <code>OutputS3KeyPrefix</code> options in the <code>TaskInvocationParameters</code> structure. For information about how Amazon Web Services Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> </note>',
        }),
      ]),
    ),
    ServiceRoleArn: Type.Optional(
      Type.Intersect([
        ServiceRoleSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) service role to use to publish Amazon Simple Notification Service (Amazon SNS) notifications for maintenance window Run Command tasks.',
        }),
      ]),
    ),
    MaxConcurrency: Type.Optional(
      Type.Intersect([
        MaxConcurrencySchema,
        Type.Any({
          description:
            '<p>The maximum number of targets this task can be run for, in parallel.</p> <note> <p>Although this element is listed as "Required: No", a value can be omitted only when you are registering or updating a <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/maintenance-windows-targetless-tasks.html">targetless task</a> You must provide a value in all other cases.</p> <p>For maintenance window tasks without a target specified, you can\'t supply a value for this option. Instead, the system inserts a placeholder value of <code>1</code>. This value doesn\'t affect the running of your task.</p> </note>',
        }),
      ]),
    ),
    MaxErrors: Type.Optional(
      Type.Intersect([
        MaxErrorsSchema,
        Type.Any({
          description:
            '<p>The maximum number of errors allowed before this task stops being scheduled.</p> <note> <p>Although this element is listed as "Required: No", a value can be omitted only when you are registering or updating a <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/maintenance-windows-targetless-tasks.html">targetless task</a> You must provide a value in all other cases.</p> <p>For maintenance window tasks without a target specified, you can\'t supply a value for this option. Instead, the system inserts a placeholder value of <code>1</code>. This value doesn\'t affect the running of your task.</p> </note>',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([MaintenanceWindowNameSchema, Type.Any({ description: 'The task name.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        MaintenanceWindowDescriptionSchema,
        Type.Any({ description: 'A description of the task.' }),
      ]),
    ),
    CutoffBehavior: Type.Optional(
      Type.Intersect([
        MaintenanceWindowTaskCutoffBehaviorSchema,
        Type.Any({
          description:
            'The specification for whether tasks should continue to run after the cutoff time specified in the maintenance windows is reached. ',
        }),
      ]),
    ),
    AlarmConfiguration: Type.Optional(
      Type.Intersect([
        AlarmConfigurationSchema,
        Type.Any({
          description:
            'The details for the CloudWatch alarm applied to your maintenance window task.',
        }),
      ]),
    ),
  },
  {
    ref: 'MaintenanceWindowTask',
    description: 'Information about a task defined for a maintenance window.',
  },
)

export type MaintenanceWindowTask = Static<typeof MaintenanceWindowTaskSchema>

export const MaintenanceWindowTaskListSchema = Type.Array(MaintenanceWindowTaskSchema, {
  ref: 'MaintenanceWindowTaskList',
})

export type MaintenanceWindowTaskList = Static<typeof MaintenanceWindowTaskListSchema>

export const DescribeMaintenanceWindowTasksResultSchema = Type.Object(
  {
    Tasks: Type.Optional(
      Type.Intersect([
        MaintenanceWindowTaskListSchema,
        Type.Any({ description: 'Information about the tasks in the maintenance window.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeMaintenanceWindowTasksResult' },
)

export type DescribeMaintenanceWindowTasksResult = Static<
  typeof DescribeMaintenanceWindowTasksResultSchema
>

export const DescribeMaintenanceWindowTasksRequestSchema = Type.Object(
  {
    WindowId: Type.Intersect([
      MaintenanceWindowIdSchema,
      Type.Any({
        description: 'The ID of the maintenance window whose tasks should be retrieved.',
      }),
    ]),
    Filters: Type.Optional(
      Type.Intersect([
        MaintenanceWindowFilterListSchema,
        Type.Any({
          description:
            'Optional filters used to narrow down the scope of the returned tasks. The supported filter keys are <code>WindowTaskId</code>, <code>TaskArn</code>, <code>Priority</code>, and <code>TaskType</code>.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaintenanceWindowMaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
  },
  { ref: 'DescribeMaintenanceWindowTasksRequest' },
)

export type DescribeMaintenanceWindowTasksRequest = Static<
  typeof DescribeMaintenanceWindowTasksRequestSchema
>

export const MaintenanceWindowEnabledSchema = Type.Boolean({ ref: 'MaintenanceWindowEnabled' })

export type MaintenanceWindowEnabled = Static<typeof MaintenanceWindowEnabledSchema>

export const MaintenanceWindowIdentitySchema = Type.Object(
  {
    WindowId: Type.Optional(
      Type.Intersect([
        MaintenanceWindowIdSchema,
        Type.Any({ description: 'The ID of the maintenance window.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        MaintenanceWindowNameSchema,
        Type.Any({ description: 'The name of the maintenance window.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        MaintenanceWindowDescriptionSchema,
        Type.Any({ description: 'A description of the maintenance window.' }),
      ]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        MaintenanceWindowEnabledSchema,
        Type.Any({ description: 'Indicates whether the maintenance window is enabled.' }),
      ]),
    ),
    Duration: Type.Optional(
      Type.Intersect([
        MaintenanceWindowDurationHoursSchema,
        Type.Any({ description: 'The duration of the maintenance window in hours.' }),
      ]),
    ),
    Cutoff: Type.Optional(
      Type.Intersect([
        MaintenanceWindowCutoffSchema,
        Type.Any({
          description:
            'The number of hours before the end of the maintenance window that Amazon Web Services Systems Manager stops scheduling new tasks for execution.',
        }),
      ]),
    ),
    Schedule: Type.Optional(
      Type.Intersect([
        MaintenanceWindowScheduleSchema,
        Type.Any({
          description:
            'The schedule of the maintenance window in the form of a cron or rate expression.',
        }),
      ]),
    ),
    ScheduleTimezone: Type.Optional(
      Type.Intersect([
        MaintenanceWindowTimezoneSchema,
        Type.Any({
          description:
            'The time zone that the scheduled maintenance window executions are based on, in Internet Assigned Numbers Authority (IANA) format.',
        }),
      ]),
    ),
    ScheduleOffset: Type.Optional(
      Type.Intersect([
        MaintenanceWindowOffsetSchema,
        Type.Any({
          description:
            'The number of days to wait to run a maintenance window after the scheduled cron expression date and time.',
        }),
      ]),
    ),
    EndDate: Type.Optional(
      Type.Intersect([
        MaintenanceWindowStringDateTimeSchema,
        Type.Any({
          description:
            'The date and time, in ISO-8601 Extended format, for when the maintenance window is scheduled to become inactive.',
        }),
      ]),
    ),
    StartDate: Type.Optional(
      Type.Intersect([
        MaintenanceWindowStringDateTimeSchema,
        Type.Any({
          description:
            'The date and time, in ISO-8601 Extended format, for when the maintenance window is scheduled to become active.',
        }),
      ]),
    ),
    NextExecutionTime: Type.Optional(
      Type.Intersect([
        MaintenanceWindowStringDateTimeSchema,
        Type.Any({
          description:
            'The next time the maintenance window will actually run, taking into account any specified times for the maintenance window to become active or inactive.',
        }),
      ]),
    ),
  },
  { ref: 'MaintenanceWindowIdentity', description: 'Information about the maintenance window.' },
)

export type MaintenanceWindowIdentity = Static<typeof MaintenanceWindowIdentitySchema>

export const MaintenanceWindowIdentityListSchema = Type.Array(MaintenanceWindowIdentitySchema, {
  ref: 'MaintenanceWindowIdentityList',
})

export type MaintenanceWindowIdentityList = Static<typeof MaintenanceWindowIdentityListSchema>

export const DescribeMaintenanceWindowsResultSchema = Type.Object(
  {
    WindowIdentities: Type.Optional(
      Type.Intersect([
        MaintenanceWindowIdentityListSchema,
        Type.Any({ description: 'Information about the maintenance windows.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeMaintenanceWindowsResult' },
)

export type DescribeMaintenanceWindowsResult = Static<typeof DescribeMaintenanceWindowsResultSchema>

export const DescribeMaintenanceWindowsRequestSchema = Type.Object(
  {
    Filters: Type.Optional(
      Type.Intersect([
        MaintenanceWindowFilterListSchema,
        Type.Any({
          description:
            'Optional filters used to narrow down the scope of the returned maintenance windows. Supported filter keys are <code>Name</code> and <code>Enabled</code>. For example, <code>Name=MyMaintenanceWindow</code> and <code>Enabled=True</code>.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaintenanceWindowMaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
  },
  { ref: 'DescribeMaintenanceWindowsRequest' },
)

export type DescribeMaintenanceWindowsRequest = Static<
  typeof DescribeMaintenanceWindowsRequestSchema
>

export const MaintenanceWindowIdentityForTargetSchema = Type.Object(
  {
    WindowId: Type.Optional(
      Type.Intersect([
        MaintenanceWindowIdSchema,
        Type.Any({ description: 'The ID of the maintenance window.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        MaintenanceWindowNameSchema,
        Type.Any({ description: 'The name of the maintenance window.' }),
      ]),
    ),
  },
  {
    ref: 'MaintenanceWindowIdentityForTarget',
    description: 'The maintenance window to which the specified target belongs.',
  },
)

export type MaintenanceWindowIdentityForTarget = Static<
  typeof MaintenanceWindowIdentityForTargetSchema
>

export const MaintenanceWindowsForTargetListSchema = Type.Array(
  MaintenanceWindowIdentityForTargetSchema,
  { ref: 'MaintenanceWindowsForTargetList' },
)

export type MaintenanceWindowsForTargetList = Static<typeof MaintenanceWindowsForTargetListSchema>

export const DescribeMaintenanceWindowsForTargetResultSchema = Type.Object(
  {
    WindowIdentities: Type.Optional(
      Type.Intersect([
        MaintenanceWindowsForTargetListSchema,
        Type.Any({
          description:
            'Information about the maintenance window targets and tasks a managed node is associated with.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You use this token in the next call.)',
        }),
      ]),
    ),
  },
  { ref: 'DescribeMaintenanceWindowsForTargetResult' },
)

export type DescribeMaintenanceWindowsForTargetResult = Static<
  typeof DescribeMaintenanceWindowsForTargetResultSchema
>

export const DescribeMaintenanceWindowsForTargetRequestSchema = Type.Object(
  {
    Targets: Type.Intersect([
      TargetsSchema,
      Type.Any({
        description: 'The managed node ID or key-value pair to retrieve information about.',
      }),
    ]),
    ResourceType: Type.Intersect([
      MaintenanceWindowResourceTypeSchema,
      Type.Any({
        description:
          'The type of resource you want to retrieve information about. For example, <code>INSTANCE</code>.',
      }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaintenanceWindowSearchMaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
  },
  { ref: 'DescribeMaintenanceWindowsForTargetRequest' },
)

export type DescribeMaintenanceWindowsForTargetRequest = Static<
  typeof DescribeMaintenanceWindowsForTargetRequestSchema
>

export const OpsItemStatusSchema = Type.Union(
  [
    Type.Literal('Open'),
    Type.Literal('InProgress'),
    Type.Literal('Resolved'),
    Type.Literal('Pending'),
    Type.Literal('TimedOut'),
    Type.Literal('Cancelling'),
    Type.Literal('Cancelled'),
    Type.Literal('Failed'),
    Type.Literal('CompletedWithSuccess'),
    Type.Literal('CompletedWithFailure'),
    Type.Literal('Scheduled'),
    Type.Literal('RunbookInProgress'),
    Type.Literal('PendingChangeCalendarOverride'),
    Type.Literal('ChangeCalendarOverrideApproved'),
    Type.Literal('ChangeCalendarOverrideRejected'),
    Type.Literal('PendingApproval'),
    Type.Literal('Approved'),
    Type.Literal('Rejected'),
    Type.Literal('Closed'),
  ],
  { ref: 'OpsItemStatus' },
)

export type OpsItemStatus = Static<typeof OpsItemStatusSchema>

export const OpsItemSummarySchema = Type.Object(
  {
    CreatedBy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the IAM entity that created the OpsItem.',
        }),
      ]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date and time the OpsItem was created.' }),
      ]),
    ),
    LastModifiedBy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the IAM entity that created the OpsItem.',
        }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date and time the OpsItem was last updated.' }),
      ]),
    ),
    Priority: Type.Optional(
      Type.Intersect([
        OpsItemPrioritySchema,
        Type.Any({
          description:
            'The importance of this OpsItem in relation to other OpsItems in the system.',
        }),
      ]),
    ),
    Source: Type.Optional(
      Type.Intersect([
        OpsItemSourceSchema,
        Type.Any({ description: 'The impacted Amazon Web Services resource.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        OpsItemStatusSchema,
        Type.Any({
          description:
            'The OpsItem status. Status can be <code>Open</code>, <code>In Progress</code>, or <code>Resolved</code>.',
        }),
      ]),
    ),
    OpsItemId: Type.Optional(
      Type.Intersect([OpsItemIdSchema, Type.Any({ description: 'The ID of the OpsItem.' })]),
    ),
    Title: Type.Optional(
      Type.Intersect([
        OpsItemTitleSchema,
        Type.Any({
          description:
            'A short heading that describes the nature of the OpsItem and the impacted resource.',
        }),
      ]),
    ),
    OperationalData: Type.Optional(
      Type.Intersect([
        OpsItemOperationalDataSchema,
        Type.Any({
          description:
            'Operational data is custom data that provides useful reference details about the OpsItem. ',
        }),
      ]),
    ),
    Category: Type.Optional(
      Type.Intersect([
        OpsItemCategorySchema,
        Type.Any({ description: 'A list of OpsItems by category.' }),
      ]),
    ),
    Severity: Type.Optional(
      Type.Intersect([
        OpsItemSeveritySchema,
        Type.Any({ description: 'A list of OpsItems by severity.' }),
      ]),
    ),
    OpsItemType: Type.Optional(
      Type.Intersect([
        OpsItemTypeSchema,
        Type.Any({
          description:
            '<p>The type of OpsItem. Systems Manager supports the following types of OpsItems:</p> <ul> <li> <p> <code>/aws/issue</code> </p> <p>This type of OpsItem is used for default OpsItems created by OpsCenter. </p> </li> <li> <p> <code>/aws/changerequest</code> </p> <p>This type of OpsItem is used by Change Manager for reviewing and approving or rejecting change requests. </p> </li> <li> <p> <code>/aws/insights</code> </p> <p>This type of OpsItem is used by OpsCenter for aggregating and reporting on duplicate OpsItems. </p> </li> </ul>',
        }),
      ]),
    ),
    ActualStartTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            'The time a runbook workflow started. Currently reported only for the OpsItem type <code>/aws/changerequest</code>.',
        }),
      ]),
    ),
    ActualEndTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            'The time a runbook workflow ended. Currently reported only for the OpsItem type <code>/aws/changerequest</code>.',
        }),
      ]),
    ),
    PlannedStartTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            'The time specified in a change request for a runbook workflow to start. Currently supported only for the OpsItem type <code>/aws/changerequest</code>.',
        }),
      ]),
    ),
    PlannedEndTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            'The time specified in a change request for a runbook workflow to end. Currently supported only for the OpsItem type <code>/aws/changerequest</code>.',
        }),
      ]),
    ),
  },
  { ref: 'OpsItemSummary', description: 'A count of OpsItems.' },
)

export type OpsItemSummary = Static<typeof OpsItemSummarySchema>

export const OpsItemSummariesSchema = Type.Array(OpsItemSummarySchema, { ref: 'OpsItemSummaries' })

export type OpsItemSummaries = Static<typeof OpsItemSummariesSchema>

export const DescribeOpsItemsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. Use this token to get the next set of results.',
        }),
      ]),
    ),
    OpsItemSummaries: Type.Optional(
      Type.Intersect([OpsItemSummariesSchema, Type.Any({ description: 'A list of OpsItems.' })]),
    ),
  },
  { ref: 'DescribeOpsItemsResponse' },
)

export type DescribeOpsItemsResponse = Static<typeof DescribeOpsItemsResponseSchema>

export const OpsItemFilterKeySchema = Type.Union(
  [
    Type.Literal('Status'),
    Type.Literal('CreatedBy'),
    Type.Literal('Source'),
    Type.Literal('Priority'),
    Type.Literal('Title'),
    Type.Literal('OpsItemId'),
    Type.Literal('CreatedTime'),
    Type.Literal('LastModifiedTime'),
    Type.Literal('ActualStartTime'),
    Type.Literal('ActualEndTime'),
    Type.Literal('PlannedStartTime'),
    Type.Literal('PlannedEndTime'),
    Type.Literal('OperationalData'),
    Type.Literal('OperationalDataKey'),
    Type.Literal('OperationalDataValue'),
    Type.Literal('ResourceId'),
    Type.Literal('AutomationId'),
    Type.Literal('Category'),
    Type.Literal('Severity'),
    Type.Literal('OpsItemType'),
    Type.Literal('ChangeRequestByRequesterArn'),
    Type.Literal('ChangeRequestByRequesterName'),
    Type.Literal('ChangeRequestByApproverArn'),
    Type.Literal('ChangeRequestByApproverName'),
    Type.Literal('ChangeRequestByTemplate'),
    Type.Literal('ChangeRequestByTargetsResourceGroup'),
    Type.Literal('InsightByType'),
    Type.Literal('AccountId'),
  ],
  { ref: 'OpsItemFilterKey' },
)

export type OpsItemFilterKey = Static<typeof OpsItemFilterKeySchema>

export const OpsItemFilterValueSchema = Type.String({ ref: 'OpsItemFilterValue' })

export type OpsItemFilterValue = Static<typeof OpsItemFilterValueSchema>

export const OpsItemFilterValuesSchema = Type.Array(OpsItemFilterValueSchema, {
  ref: 'OpsItemFilterValues',
})

export type OpsItemFilterValues = Static<typeof OpsItemFilterValuesSchema>

export const OpsItemFilterOperatorSchema = Type.Union(
  [
    Type.Literal('Equal'),
    Type.Literal('Contains'),
    Type.Literal('GreaterThan'),
    Type.Literal('LessThan'),
  ],
  { ref: 'OpsItemFilterOperator' },
)

export type OpsItemFilterOperator = Static<typeof OpsItemFilterOperatorSchema>

export const OpsItemFilterSchema = Type.Object(
  {
    Key: Type.Intersect([
      OpsItemFilterKeySchema,
      Type.Any({ description: 'The name of the filter.' }),
    ]),
    Values: Type.Intersect([
      OpsItemFilterValuesSchema,
      Type.Any({ description: 'The filter value.' }),
    ]),
    Operator: Type.Intersect([
      OpsItemFilterOperatorSchema,
      Type.Any({ description: 'The operator used by the filter call.' }),
    ]),
  },
  { ref: 'OpsItemFilter', description: 'Describes an OpsItem filter.' },
)

export type OpsItemFilter = Static<typeof OpsItemFilterSchema>

export const OpsItemFiltersSchema = Type.Array(OpsItemFilterSchema, { ref: 'OpsItemFilters' })

export type OpsItemFilters = Static<typeof OpsItemFiltersSchema>

export const OpsItemMaxResultsSchema = Type.Integer({
  ref: 'OpsItemMaxResults',
  minimum: 1,
  maximum: 50,
})

export type OpsItemMaxResults = Static<typeof OpsItemMaxResultsSchema>

export const DescribeOpsItemsRequestSchema = Type.Object(
  {
    OpsItemFilters: Type.Optional(
      Type.Intersect([
        OpsItemFiltersSchema,
        Type.Any({
          description:
            '<p>One or more filters to limit the response.</p> <ul> <li> <p>Key: CreatedTime</p> <p>Operations: GreaterThan, LessThan</p> </li> <li> <p>Key: LastModifiedBy</p> <p>Operations: Contains, Equals</p> </li> <li> <p>Key: LastModifiedTime</p> <p>Operations: GreaterThan, LessThan</p> </li> <li> <p>Key: Priority</p> <p>Operations: Equals</p> </li> <li> <p>Key: Source</p> <p>Operations: Contains, Equals</p> </li> <li> <p>Key: Status</p> <p>Operations: Equals</p> </li> <li> <p>Key: Title*</p> <p>Operations: Equals,Contains</p> </li> <li> <p>Key: OperationalData**</p> <p>Operations: Equals</p> </li> <li> <p>Key: OperationalDataKey</p> <p>Operations: Equals</p> </li> <li> <p>Key: OperationalDataValue</p> <p>Operations: Equals, Contains</p> </li> <li> <p>Key: OpsItemId</p> <p>Operations: Equals</p> </li> <li> <p>Key: ResourceId</p> <p>Operations: Contains</p> </li> <li> <p>Key: AutomationId</p> <p>Operations: Equals</p> </li> <li> <p>Key: AccountId</p> <p>Operations: Equals</p> </li> </ul> <p>*The Equals operator for Title matches the first 100 characters. If you specify more than 100 characters, they system returns an error that the filter value exceeds the length limit.</p> <p>**If you filter the response by using the OperationalData operator, specify a key-value pair by using the following JSON format: {"key":"key_name","value":"a_value"}</p>',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        OpsItemMaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'A token to start the list. Use this token to get the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeOpsItemsRequest' },
)

export type DescribeOpsItemsRequest = Static<typeof DescribeOpsItemsRequestSchema>

export const ParameterTypeSchema = Type.Union(
  [Type.Literal('String'), Type.Literal('StringList'), Type.Literal('SecureString')],
  { ref: 'ParameterType' },
)

export type ParameterType = Static<typeof ParameterTypeSchema>

export const ParameterKeyIdSchema = Type.String({
  ref: 'ParameterKeyId',
  pattern: '^([a-zA-Z0-9:/_-]+)$',
  minLength: 1,
  maxLength: 256,
})

export type ParameterKeyId = Static<typeof ParameterKeyIdSchema>

export const ParameterDescriptionSchema = Type.String({
  ref: 'ParameterDescription',
  minLength: 0,
  maxLength: 1024,
})

export type ParameterDescription = Static<typeof ParameterDescriptionSchema>

export const AllowedPatternSchema = Type.String({
  ref: 'AllowedPattern',
  minLength: 0,
  maxLength: 1024,
})

export type AllowedPattern = Static<typeof AllowedPatternSchema>

export const PSParameterVersionSchema = Type.Integer({ ref: 'PSParameterVersion' })

export type PSParameterVersion = Static<typeof PSParameterVersionSchema>

export const ParameterTierSchema = Type.Union(
  [Type.Literal('Standard'), Type.Literal('Advanced'), Type.Literal('Intelligent-Tiering')],
  { ref: 'ParameterTier' },
)

export type ParameterTier = Static<typeof ParameterTierSchema>

export const ParameterInlinePolicySchema = Type.Object(
  {
    PolicyText: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The JSON text of the policy.' })]),
    ),
    PolicyType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The type of policy. Parameter Store, a capability of Amazon Web Services Systems Manager, supports the following policy types: Expiration, ExpirationNotification, and NoChangeNotification. ',
        }),
      ]),
    ),
    PolicyStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The status of the policy. Policies report the following statuses: Pending (the policy hasn't been enforced or applied yet), Finished (the policy was applied), Failed (the policy wasn't applied), or InProgress (the policy is being applied now). ",
        }),
      ]),
    ),
  },
  { ref: 'ParameterInlinePolicy', description: 'One or more policies assigned to a parameter.' },
)

export type ParameterInlinePolicy = Static<typeof ParameterInlinePolicySchema>

export const ParameterPolicyListSchema = Type.Array(ParameterInlinePolicySchema, {
  ref: 'ParameterPolicyList',
})

export type ParameterPolicyList = Static<typeof ParameterPolicyListSchema>

export const ParameterDataTypeSchema = Type.String({
  ref: 'ParameterDataType',
  minLength: 0,
  maxLength: 128,
})

export type ParameterDataType = Static<typeof ParameterDataTypeSchema>

export const ParameterMetadataSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([PSParameterNameSchema, Type.Any({ description: 'The parameter name.' })]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        ParameterTypeSchema,
        Type.Any({
          description:
            'The type of parameter. Valid parameter types include the following: <code>String</code>, <code>StringList</code>, and <code>SecureString</code>.',
        }),
      ]),
    ),
    KeyId: Type.Optional(
      Type.Intersect([
        ParameterKeyIdSchema,
        Type.Any({ description: 'The ID of the query key used for this parameter.' }),
      ]),
    ),
    LastModifiedDate: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'Date the parameter was last changed or updated.' }),
      ]),
    ),
    LastModifiedUser: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Amazon Resource Name (ARN) of the Amazon Web Services user who last changed the parameter.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        ParameterDescriptionSchema,
        Type.Any({ description: 'Description of the parameter actions.' }),
      ]),
    ),
    AllowedPattern: Type.Optional(
      Type.Intersect([
        AllowedPatternSchema,
        Type.Any({
          description:
            '<p>A parameter name can include only the following letters and symbols.</p> <p>a-zA-Z0-9_.-</p>',
        }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([
        PSParameterVersionSchema,
        Type.Any({ description: 'The parameter version.' }),
      ]),
    ),
    Tier: Type.Optional(
      Type.Intersect([ParameterTierSchema, Type.Any({ description: 'The parameter tier.' })]),
    ),
    Policies: Type.Optional(
      Type.Intersect([
        ParameterPolicyListSchema,
        Type.Any({ description: 'A list of policies associated with a parameter.' }),
      ]),
    ),
    DataType: Type.Optional(
      Type.Intersect([
        ParameterDataTypeSchema,
        Type.Any({
          description:
            'The data type of the parameter, such as <code>text</code> or <code>aws:ec2:image</code>. The default is <code>text</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ParameterMetadata',
    description:
      'Metadata includes information like the ARN of the last user and the date/time the parameter was last used.',
  },
)

export type ParameterMetadata = Static<typeof ParameterMetadataSchema>

export const ParameterMetadataListSchema = Type.Array(ParameterMetadataSchema, {
  ref: 'ParameterMetadataList',
})

export type ParameterMetadataList = Static<typeof ParameterMetadataListSchema>

export const DescribeParametersResultSchema = Type.Object(
  {
    Parameters: Type.Optional(
      Type.Intersect([
        ParameterMetadataListSchema,
        Type.Any({ description: 'Parameters returned by the request.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token to use when requesting the next set of items.' }),
      ]),
    ),
  },
  { ref: 'DescribeParametersResult' },
)

export type DescribeParametersResult = Static<typeof DescribeParametersResultSchema>

export const ParametersFilterKeySchema = Type.Union(
  [Type.Literal('Name'), Type.Literal('Type'), Type.Literal('KeyId')],
  { ref: 'ParametersFilterKey' },
)

export type ParametersFilterKey = Static<typeof ParametersFilterKeySchema>

export const ParametersFilterValueSchema = Type.String({
  ref: 'ParametersFilterValue',
  minLength: 1,
  maxLength: 1024,
})

export type ParametersFilterValue = Static<typeof ParametersFilterValueSchema>

export const ParametersFilterValueListSchema = Type.Array(ParametersFilterValueSchema, {
  ref: 'ParametersFilterValueList',
  minItems: 1,
  maxItems: 50,
})

export type ParametersFilterValueList = Static<typeof ParametersFilterValueListSchema>

export const ParametersFilterSchema = Type.Object(
  {
    Key: Type.Intersect([
      ParametersFilterKeySchema,
      Type.Any({ description: 'The name of the filter.' }),
    ]),
    Values: Type.Intersect([
      ParametersFilterValueListSchema,
      Type.Any({ description: 'The filter values.' }),
    ]),
  },
  {
    ref: 'ParametersFilter',
    description: 'This data type is deprecated. Instead, use <a>ParameterStringFilter</a>.',
  },
)

export type ParametersFilter = Static<typeof ParametersFilterSchema>

export const ParametersFilterListSchema = Type.Array(ParametersFilterSchema, {
  ref: 'ParametersFilterList',
})

export type ParametersFilterList = Static<typeof ParametersFilterListSchema>

export const ParameterStringFilterKeySchema = Type.String({
  ref: 'ParameterStringFilterKey',
  pattern: 'tag:.+|Name|Type|KeyId|Path|Label|Tier|DataType',
  minLength: 1,
  maxLength: 132,
})

export type ParameterStringFilterKey = Static<typeof ParameterStringFilterKeySchema>

export const ParameterStringQueryOptionSchema = Type.String({
  ref: 'ParameterStringQueryOption',
  minLength: 1,
  maxLength: 10,
})

export type ParameterStringQueryOption = Static<typeof ParameterStringQueryOptionSchema>

export const ParameterStringFilterValueSchema = Type.String({
  ref: 'ParameterStringFilterValue',
  minLength: 1,
  maxLength: 1024,
})

export type ParameterStringFilterValue = Static<typeof ParameterStringFilterValueSchema>

export const ParameterStringFilterValueListSchema = Type.Array(ParameterStringFilterValueSchema, {
  ref: 'ParameterStringFilterValueList',
  minItems: 1,
  maxItems: 50,
})

export type ParameterStringFilterValueList = Static<typeof ParameterStringFilterValueListSchema>

export const ParameterStringFilterSchema = Type.Object(
  {
    Key: Type.Intersect([
      ParameterStringFilterKeySchema,
      Type.Any({
        description:
          '<p>The name of the filter.</p> <p>The <code>ParameterStringFilter</code> object is used by the <a>DescribeParameters</a> and <a>GetParametersByPath</a> API operations. However, not all of the pattern values listed for <code>Key</code> can be used with both operations.</p> <p>For <code>DescribeParameters</code>, all of the listed patterns are valid except <code>Label</code>.</p> <p>For <code>GetParametersByPath</code>, the following patterns listed for <code>Key</code> aren\'t valid: <code>tag</code>, <code>DataType</code>, <code>Name</code>, <code>Path</code>, and <code>Tier</code>.</p> <p>For examples of Amazon Web Services CLI commands demonstrating valid parameter filter constructions, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-search.html">Searching for Systems Manager parameters</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
      }),
    ]),
    Option: Type.Optional(
      Type.Intersect([
        ParameterStringQueryOptionSchema,
        Type.Any({
          description:
            '<p>For all filters used with <a>DescribeParameters</a>, valid options include <code>Equals</code> and <code>BeginsWith</code>. The <code>Name</code> filter additionally supports the <code>Contains</code> option. (Exception: For filters using the key <code>Path</code>, valid options include <code>Recursive</code> and <code>OneLevel</code>.)</p> <p>For filters used with <a>GetParametersByPath</a>, valid options include <code>Equals</code> and <code>BeginsWith</code>. (Exception: For filters using <code>Label</code> as the Key name, the only valid option is <code>Equals</code>.)</p>',
        }),
      ]),
    ),
    Values: Type.Optional(
      Type.Intersect([
        ParameterStringFilterValueListSchema,
        Type.Any({ description: 'The value you want to search for.' }),
      ]),
    ),
  },
  {
    ref: 'ParameterStringFilter',
    description: 'One or more filters. Use a filter to return a more specific list of results.',
  },
)

export type ParameterStringFilter = Static<typeof ParameterStringFilterSchema>

export const ParameterStringFilterListSchema = Type.Array(ParameterStringFilterSchema, {
  ref: 'ParameterStringFilterList',
})

export type ParameterStringFilterList = Static<typeof ParameterStringFilterListSchema>

export const DescribeParametersRequestSchema = Type.Object(
  {
    Filters: Type.Optional(
      Type.Intersect([
        ParametersFilterListSchema,
        Type.Any({
          description: 'This data type is deprecated. Instead, use <code>ParameterFilters</code>.',
        }),
      ]),
    ),
    ParameterFilters: Type.Optional(
      Type.Intersect([
        ParameterStringFilterListSchema,
        Type.Any({ description: 'Filters to limit the request results.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
  },
  { ref: 'DescribeParametersRequest' },
)

export type DescribeParametersRequest = Static<typeof DescribeParametersRequestSchema>

export const InvalidFilterOptionSchema = Type.Any({ ref: 'InvalidFilterOption' })

export type InvalidFilterOption = Static<typeof InvalidFilterOptionSchema>

export const DefaultBaselineSchema = Type.Boolean({ ref: 'DefaultBaseline' })

export type DefaultBaseline = Static<typeof DefaultBaselineSchema>

export const PatchBaselineIdentitySchema = Type.Object(
  {
    BaselineId: Type.Optional(
      Type.Intersect([
        BaselineIdSchema,
        Type.Any({ description: 'The ID of the patch baseline.' }),
      ]),
    ),
    BaselineName: Type.Optional(
      Type.Intersect([
        BaselineNameSchema,
        Type.Any({ description: 'The name of the patch baseline.' }),
      ]),
    ),
    OperatingSystem: Type.Optional(
      Type.Intersect([
        OperatingSystemSchema,
        Type.Any({
          description:
            'Defines the operating system the patch baseline applies to. The default value is <code>WINDOWS</code>. ',
        }),
      ]),
    ),
    BaselineDescription: Type.Optional(
      Type.Intersect([
        BaselineDescriptionSchema,
        Type.Any({ description: 'The description of the patch baseline.' }),
      ]),
    ),
    DefaultBaseline: Type.Optional(
      Type.Intersect([
        DefaultBaselineSchema,
        Type.Any({
          description:
            'Whether this is the default baseline. Amazon Web Services Systems Manager supports creating multiple default patch baselines. For example, you can create a default patch baseline for each operating system.',
        }),
      ]),
    ),
  },
  {
    ref: 'PatchBaselineIdentity',
    description: 'Defines the basic information about a patch baseline.',
  },
)

export type PatchBaselineIdentity = Static<typeof PatchBaselineIdentitySchema>

export const PatchBaselineIdentityListSchema = Type.Array(PatchBaselineIdentitySchema, {
  ref: 'PatchBaselineIdentityList',
})

export type PatchBaselineIdentityList = Static<typeof PatchBaselineIdentityListSchema>

export const DescribePatchBaselinesResultSchema = Type.Object(
  {
    BaselineIdentities: Type.Optional(
      Type.Intersect([
        PatchBaselineIdentityListSchema,
        Type.Any({ description: 'An array of <code>PatchBaselineIdentity</code> elements.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        }),
      ]),
    ),
  },
  { ref: 'DescribePatchBaselinesResult' },
)

export type DescribePatchBaselinesResult = Static<typeof DescribePatchBaselinesResultSchema>

export const DescribePatchBaselinesRequestSchema = Type.Object(
  {
    Filters: Type.Optional(
      Type.Intersect([
        PatchOrchestratorFilterListSchema,
        Type.Any({
          description:
            '<p>Each element in the array is a structure containing a key-value pair.</p> <p>Supported keys for <code>DescribePatchBaselines</code> include the following:</p> <ul> <li> <p> <b> <code>NAME_PREFIX</code> </b> </p> <p>Sample values: <code>AWS-</code> | <code>My-</code> </p> </li> <li> <p> <b> <code>OWNER</code> </b> </p> <p>Sample values: <code>AWS</code> | <code>Self</code> </p> </li> <li> <p> <b> <code>OPERATING_SYSTEM</code> </b> </p> <p>Sample values: <code>AMAZON_LINUX</code> | <code>SUSE</code> | <code>WINDOWS</code> </p> </li> </ul>',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PatchBaselineMaxResultsSchema,
        Type.Any({ description: 'The maximum number of patch baselines to return (per page).' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
  },
  { ref: 'DescribePatchBaselinesRequest' },
)

export type DescribePatchBaselinesRequest = Static<typeof DescribePatchBaselinesRequestSchema>

export const InstancesCountSchema = Type.Integer({ ref: 'InstancesCount' })

export type InstancesCount = Static<typeof InstancesCountSchema>

export const DescribePatchGroupStateResultSchema = Type.Object(
  {
    Instances: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of managed nodes in the patch group.' }),
      ]),
    ),
    InstancesWithInstalledPatches: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of managed nodes with installed patches.' }),
      ]),
    ),
    InstancesWithInstalledOtherPatches: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "The number of managed nodes with patches installed that aren't defined in the patch baseline.",
        }),
      ]),
    ),
    InstancesWithInstalledPendingRebootPatches: Type.Optional(
      Type.Intersect([
        InstancesCountSchema,
        Type.Any({
          description:
            "The number of managed nodes with patches installed by Patch Manager that haven't been rebooted after the patch installation. The status of these managed nodes is <code>NON_COMPLIANT</code>.",
        }),
      ]),
    ),
    InstancesWithInstalledRejectedPatches: Type.Optional(
      Type.Intersect([
        InstancesCountSchema,
        Type.Any({
          description:
            '<p>The number of managed nodes with patches installed that are specified in a <code>RejectedPatches</code> list. Patches with a status of <code>INSTALLED_REJECTED</code> were typically installed before they were added to a <code>RejectedPatches</code> list.</p> <note> <p>If <code>ALLOW_AS_DEPENDENCY</code> is the specified option for <code>RejectedPatchesAction</code>, the value of <code>InstancesWithInstalledRejectedPatches</code> will always be <code>0</code> (zero).</p> </note>',
        }),
      ]),
    ),
    InstancesWithMissingPatches: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'The number of managed nodes with missing patches from the patch baseline.',
        }),
      ]),
    ),
    InstancesWithFailedPatches: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The number of managed nodes with patches from the patch baseline that failed to install.',
        }),
      ]),
    ),
    InstancesWithNotApplicablePatches: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: "The number of managed nodes with patches that aren't applicable.",
        }),
      ]),
    ),
    InstancesWithUnreportedNotApplicablePatches: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "The number of managed nodes with <code>NotApplicable</code> patches beyond the supported limit, which aren't reported by name to Inventory. Inventory is a capability of Amazon Web Services Systems Manager.",
        }),
      ]),
    ),
    InstancesWithCriticalNonCompliantPatches: Type.Optional(
      Type.Intersect([
        InstancesCountSchema,
        Type.Any({
          description:
            "The number of managed nodes where patches that are specified as <code>Critical</code> for compliance reporting in the patch baseline aren't installed. These patches might be missing, have failed installation, were rejected, or were installed but awaiting a required managed node reboot. The status of these managed nodes is <code>NON_COMPLIANT</code>.",
        }),
      ]),
    ),
    InstancesWithSecurityNonCompliantPatches: Type.Optional(
      Type.Intersect([
        InstancesCountSchema,
        Type.Any({
          description:
            "The number of managed nodes where patches that are specified as <code>Security</code> in a patch advisory aren't installed. These patches might be missing, have failed installation, were rejected, or were installed but awaiting a required managed node reboot. The status of these managed nodes is <code>NON_COMPLIANT</code>.",
        }),
      ]),
    ),
    InstancesWithOtherNonCompliantPatches: Type.Optional(
      Type.Intersect([
        InstancesCountSchema,
        Type.Any({
          description:
            "The number of managed nodes with patches installed that are specified as other than <code>Critical</code> or <code>Security</code> but aren't compliant with the patch baseline. The status of these managed nodes is <code>NON_COMPLIANT</code>.",
        }),
      ]),
    ),
  },
  { ref: 'DescribePatchGroupStateResult' },
)

export type DescribePatchGroupStateResult = Static<typeof DescribePatchGroupStateResultSchema>

export const DescribePatchGroupStateRequestSchema = Type.Object(
  {
    PatchGroup: Type.Intersect([
      PatchGroupSchema,
      Type.Any({
        description: 'The name of the patch group whose patch snapshot should be retrieved.',
      }),
    ]),
  },
  { ref: 'DescribePatchGroupStateRequest' },
)

export type DescribePatchGroupStateRequest = Static<typeof DescribePatchGroupStateRequestSchema>

export const PatchGroupPatchBaselineMappingSchema = Type.Object(
  {
    PatchGroup: Type.Optional(
      Type.Intersect([
        PatchGroupSchema,
        Type.Any({
          description: 'The name of the patch group registered with the patch baseline.',
        }),
      ]),
    ),
    BaselineIdentity: Type.Optional(
      Type.Intersect([
        PatchBaselineIdentitySchema,
        Type.Any({ description: 'The patch baseline the patch group is registered with.' }),
      ]),
    ),
  },
  {
    ref: 'PatchGroupPatchBaselineMapping',
    description:
      'The mapping between a patch group and the patch baseline the patch group is registered with.',
  },
)

export type PatchGroupPatchBaselineMapping = Static<typeof PatchGroupPatchBaselineMappingSchema>

export const PatchGroupPatchBaselineMappingListSchema = Type.Array(
  PatchGroupPatchBaselineMappingSchema,
  { ref: 'PatchGroupPatchBaselineMappingList' },
)

export type PatchGroupPatchBaselineMappingList = Static<
  typeof PatchGroupPatchBaselineMappingListSchema
>

export const DescribePatchGroupsResultSchema = Type.Object(
  {
    Mappings: Type.Optional(
      Type.Intersect([
        PatchGroupPatchBaselineMappingListSchema,
        Type.Any({
          description:
            '<p>Each entry in the array contains:</p> <ul> <li> <p> <code>PatchGroup</code>: string (between 1 and 256 characters. Regex: <code>^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$)</code> </p> </li> <li> <p> <code>PatchBaselineIdentity</code>: A <code>PatchBaselineIdentity</code> element.</p> </li> </ul>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        }),
      ]),
    ),
  },
  { ref: 'DescribePatchGroupsResult' },
)

export type DescribePatchGroupsResult = Static<typeof DescribePatchGroupsResultSchema>

export const DescribePatchGroupsRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        PatchBaselineMaxResultsSchema,
        Type.Any({ description: 'The maximum number of patch groups to return (per page).' }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        PatchOrchestratorFilterListSchema,
        Type.Any({
          description:
            '<p>Each element in the array is a structure containing a key-value pair.</p> <p>Supported keys for <code>DescribePatchGroups</code> include the following:</p> <ul> <li> <p> <b> <code>NAME_PREFIX</code> </b> </p> <p>Sample values: <code>AWS-</code> | <code>My-</code>.</p> </li> <li> <p> <b> <code>OPERATING_SYSTEM</code> </b> </p> <p>Sample values: <code>AMAZON_LINUX</code> | <code>SUSE</code> | <code>WINDOWS</code> </p> </li> </ul>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
  },
  { ref: 'DescribePatchGroupsRequest' },
)

export type DescribePatchGroupsRequest = Static<typeof DescribePatchGroupsRequestSchema>

export const AttributeValueSchema = Type.String({
  ref: 'AttributeValue',
  minLength: 0,
  maxLength: 4096,
})

export type AttributeValue = Static<typeof AttributeValueSchema>

export const PatchPropertyEntrySchema = Type.Record(Type.String(), AttributeValueSchema, {
  ref: 'PatchPropertyEntry',
})

export type PatchPropertyEntry = Static<typeof PatchPropertyEntrySchema>

export const PatchPropertiesListSchema = Type.Array(PatchPropertyEntrySchema, {
  ref: 'PatchPropertiesList',
})

export type PatchPropertiesList = Static<typeof PatchPropertiesListSchema>

export const DescribePatchPropertiesResultSchema = Type.Object(
  {
    Properties: Type.Optional(
      Type.Intersect([
        PatchPropertiesListSchema,
        Type.Any({
          description:
            'A list of the properties for patches matching the filter request parameters.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You use this token in the next call.)',
        }),
      ]),
    ),
  },
  { ref: 'DescribePatchPropertiesResult' },
)

export type DescribePatchPropertiesResult = Static<typeof DescribePatchPropertiesResultSchema>

export const PatchPropertySchema = Type.Union(
  [
    Type.Literal('PRODUCT'),
    Type.Literal('PRODUCT_FAMILY'),
    Type.Literal('CLASSIFICATION'),
    Type.Literal('MSRC_SEVERITY'),
    Type.Literal('PRIORITY'),
    Type.Literal('SEVERITY'),
  ],
  { ref: 'PatchProperty' },
)

export type PatchProperty = Static<typeof PatchPropertySchema>

export const PatchSetSchema = Type.Union([Type.Literal('OS'), Type.Literal('APPLICATION')], {
  ref: 'PatchSet',
})

export type PatchSet = Static<typeof PatchSetSchema>

export const DescribePatchPropertiesRequestSchema = Type.Object(
  {
    OperatingSystem: Type.Intersect([
      OperatingSystemSchema,
      Type.Any({ description: 'The operating system type for which to list patches.' }),
    ]),
    Property: Type.Intersect([
      PatchPropertySchema,
      Type.Any({ description: 'The patch property for which you want to view patch details. ' }),
    ]),
    PatchSet: Type.Optional(
      Type.Intersect([
        PatchSetSchema,
        Type.Any({
          description:
            'Indicates whether to list patches for the Windows operating system or for applications released by Microsoft. Not applicable for the Linux or macOS operating systems.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
  },
  { ref: 'DescribePatchPropertiesRequest' },
)

export type DescribePatchPropertiesRequest = Static<typeof DescribePatchPropertiesRequestSchema>

export const SessionIdSchema = Type.String({ ref: 'SessionId', minLength: 1, maxLength: 96 })

export type SessionId = Static<typeof SessionIdSchema>

export const SessionTargetSchema = Type.String({
  ref: 'SessionTarget',
  minLength: 1,
  maxLength: 400,
})

export type SessionTarget = Static<typeof SessionTargetSchema>

export const SessionStatusSchema = Type.Union(
  [
    Type.Literal('Connected'),
    Type.Literal('Connecting'),
    Type.Literal('Disconnected'),
    Type.Literal('Terminated'),
    Type.Literal('Terminating'),
    Type.Literal('Failed'),
  ],
  { ref: 'SessionStatus' },
)

export type SessionStatus = Static<typeof SessionStatusSchema>

export const SessionOwnerSchema = Type.String({ ref: 'SessionOwner', minLength: 1, maxLength: 256 })

export type SessionOwner = Static<typeof SessionOwnerSchema>

export const SessionReasonSchema = Type.String({
  ref: 'SessionReason',
  pattern: '^.{1,256}$',
  minLength: 1,
  maxLength: 256,
})

export type SessionReason = Static<typeof SessionReasonSchema>

export const SessionDetailsSchema = Type.String({
  ref: 'SessionDetails',
  minLength: 1,
  maxLength: 1024,
})

export type SessionDetails = Static<typeof SessionDetailsSchema>

export const SessionManagerS3OutputUrlSchema = Type.String({
  ref: 'SessionManagerS3OutputUrl',
  minLength: 1,
  maxLength: 2083,
})

export type SessionManagerS3OutputUrl = Static<typeof SessionManagerS3OutputUrlSchema>

export const SessionManagerCloudWatchOutputUrlSchema = Type.String({
  ref: 'SessionManagerCloudWatchOutputUrl',
  minLength: 1,
  maxLength: 2083,
})

export type SessionManagerCloudWatchOutputUrl = Static<
  typeof SessionManagerCloudWatchOutputUrlSchema
>

export const SessionManagerOutputUrlSchema = Type.Object(
  {
    S3OutputUrl: Type.Optional(
      Type.Intersect([
        SessionManagerS3OutputUrlSchema,
        Type.Any({ description: 'Reserved for future use.' }),
      ]),
    ),
    CloudWatchOutputUrl: Type.Optional(
      Type.Intersect([
        SessionManagerCloudWatchOutputUrlSchema,
        Type.Any({ description: 'Reserved for future use.' }),
      ]),
    ),
  },
  { ref: 'SessionManagerOutputUrl', description: 'Reserved for future use.' },
)

export type SessionManagerOutputUrl = Static<typeof SessionManagerOutputUrlSchema>

export const MaxSessionDurationSchema = Type.String({
  ref: 'MaxSessionDuration',
  pattern: '^([1-9]|[1-9][0-9]|[1-9][0-9][0-9]|1[0-4][0-3][0-9]|1440)$',
  minLength: 1,
  maxLength: 4,
})

export type MaxSessionDuration = Static<typeof MaxSessionDurationSchema>

export const SessionSchema = Type.Object(
  {
    SessionId: Type.Optional(
      Type.Intersect([SessionIdSchema, Type.Any({ description: 'The ID of the session.' })]),
    ),
    Target: Type.Optional(
      Type.Intersect([
        SessionTargetSchema,
        Type.Any({
          description: 'The managed node that the Session Manager session connected to.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        SessionStatusSchema,
        Type.Any({
          description: 'The status of the session. For example, "Connected" or "Terminated".',
        }),
      ]),
    ),
    StartDate: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description: 'The date and time, in ISO-8601 Extended format, when the session began.',
        }),
      ]),
    ),
    EndDate: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            'The date and time, in ISO-8601 Extended format, when the session was terminated.',
        }),
      ]),
    ),
    DocumentName: Type.Optional(
      Type.Intersect([
        DocumentNameSchema,
        Type.Any({
          description:
            'The name of the Session Manager SSM document used to define the parameters and plugin settings for the session. For example, <code>SSM-SessionManagerRunShell</code>.',
        }),
      ]),
    ),
    Owner: Type.Optional(
      Type.Intersect([
        SessionOwnerSchema,
        Type.Any({
          description: 'The ID of the Amazon Web Services user that started the session.',
        }),
      ]),
    ),
    Reason: Type.Optional(
      Type.Intersect([
        SessionReasonSchema,
        Type.Any({ description: 'The reason for connecting to the instance.' }),
      ]),
    ),
    Details: Type.Optional(
      Type.Intersect([SessionDetailsSchema, Type.Any({ description: 'Reserved for future use.' })]),
    ),
    OutputUrl: Type.Optional(
      Type.Intersect([
        SessionManagerOutputUrlSchema,
        Type.Any({ description: 'Reserved for future use.' }),
      ]),
    ),
    MaxSessionDuration: Type.Optional(
      Type.Intersect([
        MaxSessionDurationSchema,
        Type.Any({ description: 'The maximum duration of a session before it terminates.' }),
      ]),
    ),
  },
  {
    ref: 'Session',
    description: 'Information about a Session Manager connection to a managed node.',
  },
)

export type Session = Static<typeof SessionSchema>

export const SessionListSchema = Type.Array(SessionSchema, { ref: 'SessionList' })

export type SessionList = Static<typeof SessionListSchema>

export const DescribeSessionsResponseSchema = Type.Object(
  {
    Sessions: Type.Optional(
      Type.Intersect([
        SessionListSchema,
        Type.Any({ description: 'A list of sessions meeting the request parameters.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
  },
  { ref: 'DescribeSessionsResponse' },
)

export type DescribeSessionsResponse = Static<typeof DescribeSessionsResponseSchema>

export const SessionStateSchema = Type.Union([Type.Literal('Active'), Type.Literal('History')], {
  ref: 'SessionState',
})

export type SessionState = Static<typeof SessionStateSchema>

export const SessionMaxResultsSchema = Type.Integer({
  ref: 'SessionMaxResults',
  minimum: 1,
  maximum: 200,
})

export type SessionMaxResults = Static<typeof SessionMaxResultsSchema>

export const SessionFilterKeySchema = Type.Union(
  [
    Type.Literal('InvokedAfter'),
    Type.Literal('InvokedBefore'),
    Type.Literal('Target'),
    Type.Literal('Owner'),
    Type.Literal('Status'),
    Type.Literal('SessionId'),
  ],
  { ref: 'SessionFilterKey' },
)

export type SessionFilterKey = Static<typeof SessionFilterKeySchema>

export const SessionFilterValueSchema = Type.String({
  ref: 'SessionFilterValue',
  minLength: 1,
  maxLength: 400,
})

export type SessionFilterValue = Static<typeof SessionFilterValueSchema>

export const SessionFilterSchema = Type.Object(
  {
    key: Type.Intersect([
      SessionFilterKeySchema,
      Type.Any({ description: 'The name of the filter.' }),
    ]),
    value: Type.Intersect([
      SessionFilterValueSchema,
      Type.Any({
        description:
          '<p>The filter value. Valid values for each filter key are as follows:</p> <ul> <li> <p>InvokedAfter: Specify a timestamp to limit your results. For example, specify 2018-08-29T00:00:00Z to see sessions that started August 29, 2018, and later.</p> </li> <li> <p>InvokedBefore: Specify a timestamp to limit your results. For example, specify 2018-08-29T00:00:00Z to see sessions that started before August 29, 2018.</p> </li> <li> <p>Target: Specify a managed node to which session connections have been made.</p> </li> <li> <p>Owner: Specify an Amazon Web Services user to see a list of sessions started by that user.</p> </li> <li> <p>Status: Specify a valid session status to see a list of all sessions with that status. Status values you can specify include:</p> <ul> <li> <p>Connected</p> </li> <li> <p>Connecting</p> </li> <li> <p>Disconnected</p> </li> <li> <p>Terminated</p> </li> <li> <p>Terminating</p> </li> <li> <p>Failed</p> </li> </ul> </li> <li> <p>SessionId: Specify a session ID to return details about the session.</p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'SessionFilter', description: 'Describes a filter for Session Manager information.' },
)

export type SessionFilter = Static<typeof SessionFilterSchema>

export const SessionFilterListSchema = Type.Array(SessionFilterSchema, {
  ref: 'SessionFilterList',
  minItems: 1,
  maxItems: 6,
})

export type SessionFilterList = Static<typeof SessionFilterListSchema>

export const DescribeSessionsRequestSchema = Type.Object(
  {
    State: Type.Intersect([
      SessionStateSchema,
      Type.Any({
        description:
          'The session status to retrieve a list of sessions for. For example, "Active".',
      }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        SessionMaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        SessionFilterListSchema,
        Type.Any({
          description: 'One or more filters to limit the type of sessions returned by the request.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeSessionsRequest' },
)

export type DescribeSessionsRequest = Static<typeof DescribeSessionsRequestSchema>

export const DisassociateOpsItemRelatedItemResponseSchema = Type.Object(
  {},
  { ref: 'DisassociateOpsItemRelatedItemResponse' },
)

export type DisassociateOpsItemRelatedItemResponse = Static<
  typeof DisassociateOpsItemRelatedItemResponseSchema
>

export const DisassociateOpsItemRelatedItemRequestSchema = Type.Object(
  {
    OpsItemId: Type.Intersect([
      OpsItemIdSchema,
      Type.Any({
        description:
          'The ID of the OpsItem for which you want to delete an association between the OpsItem and a related item.',
      }),
    ]),
    AssociationId: Type.Intersect([
      OpsItemRelatedItemAssociationIdSchema,
      Type.Any({
        description:
          'The ID of the association for which you want to delete an association between the OpsItem and a related item.',
      }),
    ]),
  },
  { ref: 'DisassociateOpsItemRelatedItemRequest' },
)

export type DisassociateOpsItemRelatedItemRequest = Static<
  typeof DisassociateOpsItemRelatedItemRequestSchema
>

export const OpsItemRelatedItemAssociationNotFoundExceptionSchema = Type.Any({
  ref: 'OpsItemRelatedItemAssociationNotFoundException',
})

export type OpsItemRelatedItemAssociationNotFoundException = Static<
  typeof OpsItemRelatedItemAssociationNotFoundExceptionSchema
>

export const ProgressCountersSchema = Type.Object(
  {
    TotalSteps: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The total number of steps run in all specified Amazon Web Services Regions and Amazon Web Services accounts for the current Automation execution.',
        }),
      ]),
    ),
    SuccessSteps: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The total number of steps that successfully completed in all specified Amazon Web Services Regions and Amazon Web Services accounts for the current Automation execution.',
        }),
      ]),
    ),
    FailedSteps: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The total number of steps that failed to run in all specified Amazon Web Services Regions and Amazon Web Services accounts for the current Automation execution.',
        }),
      ]),
    ),
    CancelledSteps: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The total number of steps that the system cancelled in all specified Amazon Web Services Regions and Amazon Web Services accounts for the current Automation execution.',
        }),
      ]),
    ),
    TimedOutSteps: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The total number of steps that timed out in all specified Amazon Web Services Regions and Amazon Web Services accounts for the current Automation execution.',
        }),
      ]),
    ),
  },
  {
    ref: 'ProgressCounters',
    description:
      'An aggregate of step execution statuses displayed in the Amazon Web Services Systems Manager console for a multi-Region and multi-account Automation execution.',
  },
)

export type ProgressCounters = Static<typeof ProgressCountersSchema>

export const AutomationExecutionSchema = Type.Object(
  {
    AutomationExecutionId: Type.Optional(
      Type.Intersect([AutomationExecutionIdSchema, Type.Any({ description: 'The execution ID.' })]),
    ),
    DocumentName: Type.Optional(
      Type.Intersect([
        DocumentNameSchema,
        Type.Any({ description: 'The name of the Automation runbook used during the execution.' }),
      ]),
    ),
    DocumentVersion: Type.Optional(
      Type.Intersect([
        DocumentVersionSchema,
        Type.Any({ description: 'The version of the document to use during execution.' }),
      ]),
    ),
    ExecutionStartTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The time the execution started.' }),
      ]),
    ),
    ExecutionEndTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The time the execution finished.' }),
      ]),
    ),
    AutomationExecutionStatus: Type.Optional(
      Type.Intersect([
        AutomationExecutionStatusSchema,
        Type.Any({ description: 'The execution status of the Automation.' }),
      ]),
    ),
    StepExecutions: Type.Optional(
      Type.Intersect([
        StepExecutionListSchema,
        Type.Any({
          description:
            'A list of details about the current state of all steps that comprise an execution. An Automation runbook contains a list of steps that are run in order.',
        }),
      ]),
    ),
    StepExecutionsTruncated: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A boolean value that indicates if the response contains the full list of the Automation step executions. If true, use the DescribeAutomationStepExecutions API operation to get the full list of step executions.',
        }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        AutomationParameterMapSchema,
        Type.Any({
          description:
            'The key-value map of execution parameters, which were supplied when calling <a>StartAutomationExecution</a>.',
        }),
      ]),
    ),
    Outputs: Type.Optional(
      Type.Intersect([
        AutomationParameterMapSchema,
        Type.Any({
          description: 'The list of execution outputs as defined in the Automation runbook.',
        }),
      ]),
    ),
    FailureMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A message describing why an execution has failed, if the status is set to Failed.',
        }),
      ]),
    ),
    Mode: Type.Optional(
      Type.Intersect([
        ExecutionModeSchema,
        Type.Any({ description: 'The automation execution mode.' }),
      ]),
    ),
    ParentAutomationExecutionId: Type.Optional(
      Type.Intersect([
        AutomationExecutionIdSchema,
        Type.Any({ description: 'The AutomationExecutionId of the parent automation.' }),
      ]),
    ),
    ExecutedBy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the user who ran the automation.',
        }),
      ]),
    ),
    CurrentStepName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the step that is currently running.' }),
      ]),
    ),
    CurrentAction: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The action of the step that is currently running.' }),
      ]),
    ),
    TargetParameterName: Type.Optional(
      Type.Intersect([
        AutomationParameterKeySchema,
        Type.Any({ description: 'The parameter name.' }),
      ]),
    ),
    Targets: Type.Optional(
      Type.Intersect([TargetsSchema, Type.Any({ description: 'The specified targets.' })]),
    ),
    TargetMaps: Type.Optional(
      Type.Intersect([
        TargetMapsSchema,
        Type.Any({
          description:
            'The specified key-value mapping of document parameters to target resources.',
        }),
      ]),
    ),
    ResolvedTargets: Type.Optional(
      Type.Intersect([
        ResolvedTargetsSchema,
        Type.Any({ description: 'A list of resolved targets in the rate control execution.' }),
      ]),
    ),
    MaxConcurrency: Type.Optional(
      Type.Intersect([
        MaxConcurrencySchema,
        Type.Any({
          description:
            'The <code>MaxConcurrency</code> value specified by the user when the execution started.',
        }),
      ]),
    ),
    MaxErrors: Type.Optional(
      Type.Intersect([
        MaxErrorsSchema,
        Type.Any({
          description: 'The MaxErrors value specified by the user when the execution started.',
        }),
      ]),
    ),
    Target: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The target of the execution.' })]),
    ),
    TargetLocations: Type.Optional(
      Type.Intersect([
        TargetLocationsSchema,
        Type.Any({
          description:
            'The combination of Amazon Web Services Regions and/or Amazon Web Services accounts where you want to run the Automation.',
        }),
      ]),
    ),
    ProgressCounters: Type.Optional(
      Type.Intersect([
        ProgressCountersSchema,
        Type.Any({
          description:
            'An aggregate of step execution statuses displayed in the Amazon Web Services Systems Manager console for a multi-Region and multi-account Automation execution.',
        }),
      ]),
    ),
    AlarmConfiguration: Type.Optional(
      Type.Intersect([
        AlarmConfigurationSchema,
        Type.Any({
          description: 'The details for the CloudWatch alarm applied to your automation.',
        }),
      ]),
    ),
    TriggeredAlarms: Type.Optional(
      Type.Intersect([
        AlarmStateInformationListSchema,
        Type.Any({ description: 'The CloudWatch alarm that was invoked by the automation.' }),
      ]),
    ),
    AutomationSubtype: Type.Optional(
      Type.Intersect([
        AutomationSubtypeSchema,
        Type.Any({
          description:
            'The subtype of the Automation operation. Currently, the only supported value is <code>ChangeRequest</code>.',
        }),
      ]),
    ),
    ScheduledTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description: 'The date and time the Automation operation is scheduled to start.',
        }),
      ]),
    ),
    Runbooks: Type.Optional(
      Type.Intersect([
        RunbooksSchema,
        Type.Any({
          description:
            "<p>Information about the Automation runbooks that are run as part of a runbook workflow.</p> <note> <p>The Automation runbooks specified for the runbook workflow can't run until all required approvals for the change request have been received.</p> </note>",
        }),
      ]),
    ),
    OpsItemId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ID of an OpsItem that is created to represent a Change Manager change request.',
        }),
      ]),
    ),
    AssociationId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The ID of a State Manager association used in the Automation operation.',
        }),
      ]),
    ),
    ChangeRequestName: Type.Optional(
      Type.Intersect([
        ChangeRequestNameSchema,
        Type.Any({ description: 'The name of the Change Manager change request.' }),
      ]),
    ),
  },
  {
    ref: 'AutomationExecution',
    description:
      'Detailed information about the current state of an individual Automation execution.',
  },
)

export type AutomationExecution = Static<typeof AutomationExecutionSchema>

export const GetAutomationExecutionResultSchema = Type.Object(
  {
    AutomationExecution: Type.Optional(
      Type.Intersect([
        AutomationExecutionSchema,
        Type.Any({
          description: 'Detailed information about the current state of an automation execution.',
        }),
      ]),
    ),
  },
  { ref: 'GetAutomationExecutionResult' },
)

export type GetAutomationExecutionResult = Static<typeof GetAutomationExecutionResultSchema>

export const GetAutomationExecutionRequestSchema = Type.Object(
  {
    AutomationExecutionId: Type.Intersect([
      AutomationExecutionIdSchema,
      Type.Any({
        description:
          'The unique identifier for an existing automation execution to examine. The execution ID is returned by StartAutomationExecution when the execution of an Automation runbook is initiated.',
      }),
    ]),
  },
  { ref: 'GetAutomationExecutionRequest' },
)

export type GetAutomationExecutionRequest = Static<typeof GetAutomationExecutionRequestSchema>

export const CalendarStateSchema = Type.Union([Type.Literal('OPEN'), Type.Literal('CLOSED')], {
  ref: 'CalendarState',
})

export type CalendarState = Static<typeof CalendarStateSchema>

export const ISO8601StringSchema = Type.String({ ref: 'ISO8601String' })

export type ISO8601String = Static<typeof ISO8601StringSchema>

export const GetCalendarStateResponseSchema = Type.Object(
  {
    State: Type.Optional(
      Type.Intersect([
        CalendarStateSchema,
        Type.Any({
          description:
            "The state of the calendar. An <code>OPEN</code> calendar indicates that actions are allowed to proceed, and a <code>CLOSED</code> calendar indicates that actions aren't allowed to proceed.",
        }),
      ]),
    ),
    AtTime: Type.Optional(
      Type.Intersect([
        ISO8601StringSchema,
        Type.Any({
          description:
            'The time, as an <a href="https://en.wikipedia.org/wiki/ISO_8601">ISO 8601</a> string, that you specified in your command. If you don\'t specify a time, <code>GetCalendarState</code> uses the current time.',
        }),
      ]),
    ),
    NextTransitionTime: Type.Optional(
      Type.Intersect([
        ISO8601StringSchema,
        Type.Any({
          description:
            'The time, as an <a href="https://en.wikipedia.org/wiki/ISO_8601">ISO 8601</a> string, that the calendar state will change. If the current calendar state is <code>OPEN</code>, <code>NextTransitionTime</code> indicates when the calendar state changes to <code>CLOSED</code>, and vice-versa.',
        }),
      ]),
    ),
  },
  { ref: 'GetCalendarStateResponse' },
)

export type GetCalendarStateResponse = Static<typeof GetCalendarStateResponseSchema>

export const GetCalendarStateRequestSchema = Type.Object(
  {
    CalendarNames: Type.Intersect([
      CalendarNameOrARNListSchema,
      Type.Any({
        description:
          'The names or Amazon Resource Names (ARNs) of the Systems Manager documents (SSM documents) that represent the calendar entries for which you want to get the state.',
      }),
    ]),
    AtTime: Type.Optional(
      Type.Intersect([
        ISO8601StringSchema,
        Type.Any({
          description:
            '(Optional) The specific time for which you want to get calendar state information, in <a href="https://en.wikipedia.org/wiki/ISO_8601">ISO 8601</a> format. If you don\'t specify a value or <code>AtTime</code>, the current time is used.',
        }),
      ]),
    ),
  },
  { ref: 'GetCalendarStateRequest' },
)

export type GetCalendarStateRequest = Static<typeof GetCalendarStateRequestSchema>

export const InvalidDocumentTypeSchema = Type.Any({ ref: 'InvalidDocumentType' })

export type InvalidDocumentType = Static<typeof InvalidDocumentTypeSchema>

export const UnsupportedCalendarExceptionSchema = Type.Any({ ref: 'UnsupportedCalendarException' })

export type UnsupportedCalendarException = Static<typeof UnsupportedCalendarExceptionSchema>

export const CommentSchema = Type.String({ ref: 'Comment', maxLength: 100 })

export type Comment = Static<typeof CommentSchema>

export const CommandPluginNameSchema = Type.String({ ref: 'CommandPluginName', minLength: 4 })

export type CommandPluginName = Static<typeof CommandPluginNameSchema>

export const ResponseCodeSchema = Type.Integer({ ref: 'ResponseCode' })

export type ResponseCode = Static<typeof ResponseCodeSchema>

export const StringDateTimeSchema = Type.String({
  ref: 'StringDateTime',
  pattern:
    '^([\\-]?\\d{4}(?!\\d{2}\\b))((-?)((0[1-9]|1[0-2])(\\3([12]\\d|0[1-9]|3[01]))?|W([0-4]\\d|5[0-2])(-?[1-7])?|(00[1-9]|0[1-9]\\d|[12]\\d{2}|3([0-5]\\d|6[1-6])))([T\\s]((([01]\\d|2[0-3])((:?)[0-5]\\d)?|24\\:?00)([\\.,]\\d(?!:))?)?(\\17[0-5]\\d([\\.,]\\d)?)?([zZ]|([\\-])([01]\\d|2[0-3]):?([0-5]\\d)?)?)?)?$',
})

export type StringDateTime = Static<typeof StringDateTimeSchema>

export const CommandInvocationStatusSchema = Type.Union(
  [
    Type.Literal('Pending'),
    Type.Literal('InProgress'),
    Type.Literal('Delayed'),
    Type.Literal('Success'),
    Type.Literal('Cancelled'),
    Type.Literal('TimedOut'),
    Type.Literal('Failed'),
    Type.Literal('Cancelling'),
  ],
  { ref: 'CommandInvocationStatus' },
)

export type CommandInvocationStatus = Static<typeof CommandInvocationStatusSchema>

export const StatusDetailsSchema = Type.String({
  ref: 'StatusDetails',
  minLength: 0,
  maxLength: 100,
})

export type StatusDetails = Static<typeof StatusDetailsSchema>

export const StandardOutputContentSchema = Type.String({
  ref: 'StandardOutputContent',
  maxLength: 24000,
})

export type StandardOutputContent = Static<typeof StandardOutputContentSchema>

export const StandardErrorContentSchema = Type.String({
  ref: 'StandardErrorContent',
  maxLength: 8000,
})

export type StandardErrorContent = Static<typeof StandardErrorContentSchema>

export const CloudWatchLogGroupNameSchema = Type.String({
  ref: 'CloudWatchLogGroupName',
  minLength: 1,
  maxLength: 512,
})

export type CloudWatchLogGroupName = Static<typeof CloudWatchLogGroupNameSchema>

export const CloudWatchOutputEnabledSchema = Type.Boolean({ ref: 'CloudWatchOutputEnabled' })

export type CloudWatchOutputEnabled = Static<typeof CloudWatchOutputEnabledSchema>

export const CloudWatchOutputConfigSchema = Type.Object(
  {
    CloudWatchLogGroupName: Type.Optional(
      Type.Intersect([
        CloudWatchLogGroupNameSchema,
        Type.Any({
          description:
            "<p>The name of the CloudWatch Logs log group where you want to send command output. If you don't specify a group name, Amazon Web Services Systems Manager automatically creates a log group for you. The log group uses the following naming format:</p> <p> <code>aws/ssm/<i>SystemsManagerDocumentName</i> </code> </p>",
        }),
      ]),
    ),
    CloudWatchOutputEnabled: Type.Optional(
      Type.Intersect([
        CloudWatchOutputEnabledSchema,
        Type.Any({
          description: 'Enables Systems Manager to send command output to CloudWatch Logs.',
        }),
      ]),
    ),
  },
  {
    ref: 'CloudWatchOutputConfig',
    description: 'Configuration options for sending command output to Amazon CloudWatch Logs.',
  },
)

export type CloudWatchOutputConfig = Static<typeof CloudWatchOutputConfigSchema>

export const GetCommandInvocationResultSchema = Type.Object(
  {
    CommandId: Type.Optional(
      Type.Intersect([
        CommandIdSchema,
        Type.Any({ description: 'The parent command ID of the invocation plugin.' }),
      ]),
    ),
    InstanceId: Type.Optional(
      Type.Intersect([
        InstanceIdSchema,
        Type.Any({
          description:
            'The ID of the managed node targeted by the command. A <i>managed node</i> can be an Amazon Elastic Compute Cloud (Amazon EC2) instance, edge device, or on-premises server or VM in your hybrid environment that is configured for Amazon Web Services Systems Manager.',
        }),
      ]),
    ),
    Comment: Type.Optional(
      Type.Intersect([
        CommentSchema,
        Type.Any({ description: 'The comment text for the command.' }),
      ]),
    ),
    DocumentName: Type.Optional(
      Type.Intersect([
        DocumentNameSchema,
        Type.Any({
          description:
            'The name of the document that was run. For example, <code>AWS-RunShellScript</code>.',
        }),
      ]),
    ),
    DocumentVersion: Type.Optional(
      Type.Intersect([
        DocumentVersionSchema,
        Type.Any({
          description: 'The Systems Manager document (SSM document) version used in the request.',
        }),
      ]),
    ),
    PluginName: Type.Optional(
      Type.Intersect([
        CommandPluginNameSchema,
        Type.Any({
          description:
            'The name of the plugin, or <i>step name</i>, for which details are reported. For example, <code>aws:RunShellScript</code> is a plugin.',
        }),
      ]),
    ),
    ResponseCode: Type.Optional(
      Type.Intersect([
        ResponseCodeSchema,
        Type.Any({
          description:
            "The error level response code for the plugin script. If the response code is <code>-1</code>, then the command hasn't started running on the managed node, or it wasn't received by the node.",
        }),
      ]),
    ),
    ExecutionStartDateTime: Type.Optional(
      Type.Intersect([
        StringDateTimeSchema,
        Type.Any({
          description:
            "<p>The date and time the plugin started running. Date and time are written in ISO 8601 format. For example, June 7, 2017 is represented as 2017-06-7. The following sample Amazon Web Services CLI command uses the <code>InvokedBefore</code> filter.</p> <p> <code>aws ssm list-commands --filters key=InvokedBefore,value=2017-06-07T00:00:00Z</code> </p> <p>If the plugin hasn't started to run, the string is empty.</p>",
        }),
      ]),
    ),
    ExecutionElapsedTime: Type.Optional(
      Type.Intersect([
        StringDateTimeSchema,
        Type.Any({ description: 'Duration since <code>ExecutionStartDateTime</code>.' }),
      ]),
    ),
    ExecutionEndDateTime: Type.Optional(
      Type.Intersect([
        StringDateTimeSchema,
        Type.Any({
          description:
            "<p>The date and time the plugin finished running. Date and time are written in ISO 8601 format. For example, June 7, 2017 is represented as 2017-06-7. The following sample Amazon Web Services CLI command uses the <code>InvokedAfter</code> filter.</p> <p> <code>aws ssm list-commands --filters key=InvokedAfter,value=2017-06-07T00:00:00Z</code> </p> <p>If the plugin hasn't started to run, the string is empty.</p>",
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        CommandInvocationStatusSchema,
        Type.Any({
          description:
            'The status of this invocation plugin. This status can be different than <code>StatusDetails</code>.',
        }),
      ]),
    ),
    StatusDetails: Type.Optional(
      Type.Intersect([
        StatusDetailsSchema,
        Type.Any({
          description:
            "<p>A detailed status of the command execution for an invocation. <code>StatusDetails</code> includes more information than <code>Status</code> because it includes states resulting from error and concurrency control parameters. <code>StatusDetails</code> can show different results than <code>Status</code>. For more information about these statuses, see <a href=\"https://docs.aws.amazon.com/systems-manager/latest/userguide/monitor-commands.html\">Understanding command statuses</a> in the <i>Amazon Web Services Systems Manager User Guide</i>. <code>StatusDetails</code> can be one of the following values:</p> <ul> <li> <p>Pending: The command hasn't been sent to the managed node.</p> </li> <li> <p>In Progress: The command has been sent to the managed node but hasn't reached a terminal state.</p> </li> <li> <p>Delayed: The system attempted to send the command to the target, but the target wasn't available. The managed node might not be available because of network issues, because the node was stopped, or for similar reasons. The system will try to send the command again.</p> </li> <li> <p>Success: The command or plugin ran successfully. This is a terminal state.</p> </li> <li> <p>Delivery Timed Out: The command wasn't delivered to the managed node before the delivery timeout expired. Delivery timeouts don't count against the parent command's <code>MaxErrors</code> limit, but they do contribute to whether the parent command status is Success or Incomplete. This is a terminal state.</p> </li> <li> <p>Execution Timed Out: The command started to run on the managed node, but the execution wasn't complete before the timeout expired. Execution timeouts count against the <code>MaxErrors</code> limit of the parent command. This is a terminal state.</p> </li> <li> <p>Failed: The command wasn't run successfully on the managed node. For a plugin, this indicates that the result code wasn't zero. For a command invocation, this indicates that the result code for one or more plugins wasn't zero. Invocation failures count against the <code>MaxErrors</code> limit of the parent command. This is a terminal state.</p> </li> <li> <p>Cancelled: The command was terminated before it was completed. This is a terminal state.</p> </li> <li> <p>Undeliverable: The command can't be delivered to the managed node. The node might not exist or might not be responding. Undeliverable invocations don't count against the parent command's <code>MaxErrors</code> limit and don't contribute to whether the parent command status is Success or Incomplete. This is a terminal state.</p> </li> <li> <p>Terminated: The parent command exceeded its <code>MaxErrors</code> limit and subsequent command invocations were canceled by the system. This is a terminal state.</p> </li> </ul>",
        }),
      ]),
    ),
    StandardOutputContent: Type.Optional(
      Type.Intersect([
        StandardOutputContentSchema,
        Type.Any({
          description:
            "The first 24,000 characters written by the plugin to <code>stdout</code>. If the command hasn't finished running, if <code>ExecutionStatus</code> is neither Succeeded nor Failed, then this string is empty.",
        }),
      ]),
    ),
    StandardOutputUrl: Type.Optional(
      Type.Intersect([
        UrlSchema,
        Type.Any({
          description:
            "The URL for the complete text written by the plugin to <code>stdout</code> in Amazon Simple Storage Service (Amazon S3). If an S3 bucket wasn't specified, then this string is empty.",
        }),
      ]),
    ),
    StandardErrorContent: Type.Optional(
      Type.Intersect([
        StandardErrorContentSchema,
        Type.Any({
          description:
            "The first 8,000 characters written by the plugin to <code>stderr</code>. If the command hasn't finished running, then this string is empty.",
        }),
      ]),
    ),
    StandardErrorUrl: Type.Optional(
      Type.Intersect([
        UrlSchema,
        Type.Any({
          description:
            "The URL for the complete text written by the plugin to <code>stderr</code>. If the command hasn't finished running, then this string is empty.",
        }),
      ]),
    ),
    CloudWatchOutputConfig: Type.Optional(
      Type.Intersect([
        CloudWatchOutputConfigSchema,
        Type.Any({
          description:
            'Amazon CloudWatch Logs information where Systems Manager sent the command output.',
        }),
      ]),
    ),
  },
  { ref: 'GetCommandInvocationResult' },
)

export type GetCommandInvocationResult = Static<typeof GetCommandInvocationResultSchema>

export const GetCommandInvocationRequestSchema = Type.Object(
  {
    CommandId: Type.Intersect([
      CommandIdSchema,
      Type.Any({ description: '(Required) The parent command ID of the invocation plugin.' }),
    ]),
    InstanceId: Type.Intersect([
      InstanceIdSchema,
      Type.Any({
        description:
          '(Required) The ID of the managed node targeted by the command. A <i>managed node</i> can be an Amazon Elastic Compute Cloud (Amazon EC2) instance, edge device, and on-premises server or VM in your hybrid environment that is configured for Amazon Web Services Systems Manager.',
      }),
    ]),
    PluginName: Type.Optional(
      Type.Intersect([
        CommandPluginNameSchema,
        Type.Any({
          description:
            '<p>The name of the step for which you want detailed results. If the document contains only one step, you can omit the name and details for that step. If the document contains more than one step, you must specify the name of the step for which you want to view details. Be sure to specify the name of the step, not the name of a plugin like <code>aws:RunShellScript</code>.</p> <p>To find the <code>PluginName</code>, check the document content and find the name of the step you want details for. Alternatively, use <a>ListCommandInvocations</a> with the <code>CommandId</code> and <code>Details</code> parameters. The <code>PluginName</code> is the <code>Name</code> attribute of the <code>CommandPlugin</code> object in the <code>CommandPlugins</code> list.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetCommandInvocationRequest' },
)

export type GetCommandInvocationRequest = Static<typeof GetCommandInvocationRequestSchema>

export const InvalidPluginNameSchema = Type.Any({ ref: 'InvalidPluginName' })

export type InvalidPluginName = Static<typeof InvalidPluginNameSchema>

export const InvocationDoesNotExistSchema = Type.Any({ ref: 'InvocationDoesNotExist' })

export type InvocationDoesNotExist = Static<typeof InvocationDoesNotExistSchema>

export const ConnectionStatusSchema = Type.Union(
  [Type.Literal('Connected'), Type.Literal('NotConnected')],
  { ref: 'ConnectionStatus' },
)

export type ConnectionStatus = Static<typeof ConnectionStatusSchema>

export const GetConnectionStatusResponseSchema = Type.Object(
  {
    Target: Type.Optional(
      Type.Intersect([
        SessionTargetSchema,
        Type.Any({ description: 'The ID of the managed node to check connection status. ' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ConnectionStatusSchema,
        Type.Any({
          description:
            "The status of the connection to the managed node. For example, 'Connected' or 'Not Connected'.",
        }),
      ]),
    ),
  },
  { ref: 'GetConnectionStatusResponse' },
)

export type GetConnectionStatusResponse = Static<typeof GetConnectionStatusResponseSchema>

export const GetConnectionStatusRequestSchema = Type.Object(
  {
    Target: Type.Intersect([
      SessionTargetSchema,
      Type.Any({ description: 'The managed node ID.' }),
    ]),
  },
  { ref: 'GetConnectionStatusRequest' },
)

export type GetConnectionStatusRequest = Static<typeof GetConnectionStatusRequestSchema>

export const GetDefaultPatchBaselineResultSchema = Type.Object(
  {
    BaselineId: Type.Optional(
      Type.Intersect([
        BaselineIdSchema,
        Type.Any({ description: 'The ID of the default patch baseline.' }),
      ]),
    ),
    OperatingSystem: Type.Optional(
      Type.Intersect([
        OperatingSystemSchema,
        Type.Any({ description: 'The operating system for the returned patch baseline. ' }),
      ]),
    ),
  },
  { ref: 'GetDefaultPatchBaselineResult' },
)

export type GetDefaultPatchBaselineResult = Static<typeof GetDefaultPatchBaselineResultSchema>

export const GetDefaultPatchBaselineRequestSchema = Type.Object(
  {
    OperatingSystem: Type.Optional(
      Type.Intersect([
        OperatingSystemSchema,
        Type.Any({
          description: 'Returns the default patch baseline for the specified operating system.',
        }),
      ]),
    ),
  },
  { ref: 'GetDefaultPatchBaselineRequest' },
)

export type GetDefaultPatchBaselineRequest = Static<typeof GetDefaultPatchBaselineRequestSchema>

export const SnapshotDownloadUrlSchema = Type.String({ ref: 'SnapshotDownloadUrl' })

export type SnapshotDownloadUrl = Static<typeof SnapshotDownloadUrlSchema>

export const ProductSchema = Type.String({ ref: 'Product' })

export type Product = Static<typeof ProductSchema>

export const GetDeployablePatchSnapshotForInstanceResultSchema = Type.Object(
  {
    InstanceId: Type.Optional(
      Type.Intersect([InstanceIdSchema, Type.Any({ description: 'The managed node ID.' })]),
    ),
    SnapshotId: Type.Optional(
      Type.Intersect([
        SnapshotIdSchema,
        Type.Any({ description: 'The user-defined snapshot ID.' }),
      ]),
    ),
    SnapshotDownloadUrl: Type.Optional(
      Type.Intersect([
        SnapshotDownloadUrlSchema,
        Type.Any({
          description:
            'A pre-signed Amazon Simple Storage Service (Amazon S3) URL that can be used to download the patch snapshot.',
        }),
      ]),
    ),
    Product: Type.Optional(
      Type.Intersect([
        ProductSchema,
        Type.Any({
          description:
            'Returns the specific operating system (for example Windows Server 2012 or Amazon Linux 2015.09) on the managed node for the specified patch snapshot.',
        }),
      ]),
    ),
  },
  { ref: 'GetDeployablePatchSnapshotForInstanceResult' },
)

export type GetDeployablePatchSnapshotForInstanceResult = Static<
  typeof GetDeployablePatchSnapshotForInstanceResultSchema
>

export const BaselineOverrideSchema = Type.Object(
  {
    OperatingSystem: Type.Optional(
      Type.Intersect([
        OperatingSystemSchema,
        Type.Any({ description: 'The operating system rule used by the patch baseline override.' }),
      ]),
    ),
    GlobalFilters: Type.Optional(PatchFilterGroupSchema),
    ApprovalRules: Type.Optional(PatchRuleGroupSchema),
    ApprovedPatches: Type.Optional(
      Type.Intersect([
        PatchIdListSchema,
        Type.Any({
          description:
            '<p>A list of explicitly approved patches for the baseline.</p> <p>For information about accepted formats for lists of approved patches and rejected patches, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager-approved-rejected-package-name-formats.html">About package name formats for approved and rejected patch lists</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
        }),
      ]),
    ),
    ApprovedPatchesComplianceLevel: Type.Optional(
      Type.Intersect([
        PatchComplianceLevelSchema,
        Type.Any({
          description:
            'Defines the compliance level for approved patches. When an approved patch is reported as missing, this value describes the severity of the compliance violation.',
        }),
      ]),
    ),
    RejectedPatches: Type.Optional(
      Type.Intersect([
        PatchIdListSchema,
        Type.Any({
          description:
            '<p>A list of explicitly rejected patches for the baseline.</p> <p>For information about accepted formats for lists of approved patches and rejected patches, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager-approved-rejected-package-name-formats.html">About package name formats for approved and rejected patch lists</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
        }),
      ]),
    ),
    RejectedPatchesAction: Type.Optional(
      Type.Intersect([
        PatchActionSchema,
        Type.Any({
          description:
            'The action for Patch Manager to take on patches included in the <code>RejectedPackages</code> list. A patch can be allowed only if it is a dependency of another package, or blocked entirely along with packages that include it as a dependency.',
        }),
      ]),
    ),
    ApprovedPatchesEnableNonSecurity: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether the list of approved patches includes non-security updates that should be applied to the managed nodes. The default value is <code>false</code>. Applies to Linux managed nodes only.',
        }),
      ]),
    ),
    Sources: Type.Optional(
      Type.Intersect([
        PatchSourceListSchema,
        Type.Any({
          description:
            'Information about the patches to use to update the managed nodes, including target operating systems and source repositories. Applies to Linux managed nodes only.',
        }),
      ]),
    ),
  },
  {
    ref: 'BaselineOverride',
    description: 'Defines the basic information about a patch baseline override.',
  },
)

export type BaselineOverride = Static<typeof BaselineOverrideSchema>

export const GetDeployablePatchSnapshotForInstanceRequestSchema = Type.Object(
  {
    InstanceId: Type.Intersect([
      InstanceIdSchema,
      Type.Any({
        description:
          'The ID of the managed node for which the appropriate patch snapshot should be retrieved.',
      }),
    ]),
    SnapshotId: Type.Intersect([
      SnapshotIdSchema,
      Type.Any({
        description:
          'The snapshot ID provided by the user when running <code>AWS-RunPatchBaseline</code>.',
      }),
    ]),
    BaselineOverride: Type.Optional(
      Type.Intersect([
        BaselineOverrideSchema,
        Type.Any({ description: 'Defines the basic information about a patch baseline override.' }),
      ]),
    ),
  },
  { ref: 'GetDeployablePatchSnapshotForInstanceRequest' },
)

export type GetDeployablePatchSnapshotForInstanceRequest = Static<
  typeof GetDeployablePatchSnapshotForInstanceRequestSchema
>

export const UnsupportedFeatureRequiredExceptionSchema = Type.Any({
  ref: 'UnsupportedFeatureRequiredException',
})

export type UnsupportedFeatureRequiredException = Static<
  typeof UnsupportedFeatureRequiredExceptionSchema
>

export const ContentLengthSchema = Type.Integer({ ref: 'ContentLength' })

export type ContentLength = Static<typeof ContentLengthSchema>

export const AttachmentHashSchema = Type.String({ ref: 'AttachmentHash', maxLength: 256 })

export type AttachmentHash = Static<typeof AttachmentHashSchema>

export const AttachmentHashTypeSchema = Type.Literal('Sha256', { ref: 'AttachmentHashType' })

export type AttachmentHashType = Static<typeof AttachmentHashTypeSchema>

export const AttachmentUrlSchema = Type.String({ ref: 'AttachmentUrl' })

export type AttachmentUrl = Static<typeof AttachmentUrlSchema>

export const AttachmentContentSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        AttachmentNameSchema,
        Type.Any({ description: 'The name of an attachment.' }),
      ]),
    ),
    Size: Type.Optional(
      Type.Intersect([
        ContentLengthSchema,
        Type.Any({ description: 'The size of an attachment in bytes.' }),
      ]),
    ),
    Hash: Type.Optional(
      Type.Intersect([
        AttachmentHashSchema,
        Type.Any({ description: 'The cryptographic hash value of the document content.' }),
      ]),
    ),
    HashType: Type.Optional(
      Type.Intersect([
        AttachmentHashTypeSchema,
        Type.Any({ description: 'The hash algorithm used to calculate the hash value.' }),
      ]),
    ),
    Url: Type.Optional(
      Type.Intersect([
        AttachmentUrlSchema,
        Type.Any({ description: 'The URL location of the attachment content.' }),
      ]),
    ),
  },
  {
    ref: 'AttachmentContent',
    description: 'A structure that includes attributes that describe a document attachment.',
  },
)

export type AttachmentContent = Static<typeof AttachmentContentSchema>

export const AttachmentContentListSchema = Type.Array(AttachmentContentSchema, {
  ref: 'AttachmentContentList',
})

export type AttachmentContentList = Static<typeof AttachmentContentListSchema>

export const GetDocumentResultSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        DocumentARNSchema,
        Type.Any({ description: 'The name of the SSM document.' }),
      ]),
    ),
    CreatedDate: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date the SSM document was created.' }),
      ]),
    ),
    DisplayName: Type.Optional(
      Type.Intersect([
        DocumentDisplayNameSchema,
        Type.Any({
          description:
            'The friendly name of the SSM document. This value can differ for each version of the document. If you want to update this value, see <a>UpdateDocument</a>.',
        }),
      ]),
    ),
    VersionName: Type.Optional(
      Type.Intersect([
        DocumentVersionNameSchema,
        Type.Any({
          description:
            'The version of the artifact associated with the document. For example, "Release 12, Update 6". This value is unique across all versions of a document, and can\'t be changed.',
        }),
      ]),
    ),
    DocumentVersion: Type.Optional(
      Type.Intersect([DocumentVersionSchema, Type.Any({ description: 'The document version.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        DocumentStatusSchema,
        Type.Any({
          description:
            'The status of the SSM document, such as <code>Creating</code>, <code>Active</code>, <code>Updating</code>, <code>Failed</code>, and <code>Deleting</code>.',
        }),
      ]),
    ),
    StatusInformation: Type.Optional(
      Type.Intersect([
        DocumentStatusInformationSchema,
        Type.Any({
          description:
            'A message returned by Amazon Web Services Systems Manager that explains the <code>Status</code> value. For example, a <code>Failed</code> status might be explained by the <code>StatusInformation</code> message, "The specified S3 bucket doesn\'t exist. Verify that the URL of the S3 bucket is correct."',
        }),
      ]),
    ),
    Content: Type.Optional(
      Type.Intersect([
        DocumentContentSchema,
        Type.Any({ description: 'The contents of the SSM document.' }),
      ]),
    ),
    DocumentType: Type.Optional(
      Type.Intersect([DocumentTypeSchema, Type.Any({ description: 'The document type.' })]),
    ),
    DocumentFormat: Type.Optional(
      Type.Intersect([
        DocumentFormatSchema,
        Type.Any({ description: 'The document format, either JSON or YAML.' }),
      ]),
    ),
    Requires: Type.Optional(
      Type.Intersect([
        DocumentRequiresListSchema,
        Type.Any({
          description:
            'A list of SSM documents required by a document. For example, an <code>ApplicationConfiguration</code> document requires an <code>ApplicationConfigurationSchema</code> document.',
        }),
      ]),
    ),
    AttachmentsContent: Type.Optional(
      Type.Intersect([
        AttachmentContentListSchema,
        Type.Any({
          description:
            'A description of the document attachments, including names, locations, sizes, and so on.',
        }),
      ]),
    ),
    ReviewStatus: Type.Optional(
      Type.Intersect([
        ReviewStatusSchema,
        Type.Any({
          description:
            '<p>The current review status of a new custom Systems Manager document (SSM document) created by a member of your organization, or of the latest version of an existing SSM document.</p> <p>Only one version of an SSM document can be in the APPROVED state at a time. When a new version is approved, the status of the previous version changes to REJECTED.</p> <p>Only one version of an SSM document can be in review, or PENDING, at a time.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetDocumentResult' },
)

export type GetDocumentResult = Static<typeof GetDocumentResultSchema>

export const GetDocumentRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      DocumentARNSchema,
      Type.Any({ description: 'The name of the SSM document.' }),
    ]),
    VersionName: Type.Optional(
      Type.Intersect([
        DocumentVersionNameSchema,
        Type.Any({
          description:
            'An optional field specifying the version of the artifact associated with the document. For example, "Release 12, Update 6". This value is unique across all versions of a document and can\'t be changed.',
        }),
      ]),
    ),
    DocumentVersion: Type.Optional(
      Type.Intersect([
        DocumentVersionSchema,
        Type.Any({ description: 'The document version for which you want information.' }),
      ]),
    ),
    DocumentFormat: Type.Optional(
      Type.Intersect([
        DocumentFormatSchema,
        Type.Any({
          description:
            'Returns the document in the specified format. The document format can be either JSON or YAML. JSON is the default format.',
        }),
      ]),
    ),
  },
  { ref: 'GetDocumentRequest' },
)

export type GetDocumentRequest = Static<typeof GetDocumentRequestSchema>

export const InventoryResultEntityIdSchema = Type.String({ ref: 'InventoryResultEntityId' })

export type InventoryResultEntityId = Static<typeof InventoryResultEntityIdSchema>

export const InventoryItemCaptureTimeSchema = Type.String({
  ref: 'InventoryItemCaptureTime',
  pattern:
    '^(20)[0-9][0-9]-(0[1-9]|1[012])-([12][0-9]|3[01]|0[1-9])(T)(2[0-3]|[0-1][0-9])(:[0-5][0-9])(:[0-5][0-9])(Z)$',
})

export type InventoryItemCaptureTime = Static<typeof InventoryItemCaptureTimeSchema>

export const InventoryItemContentHashSchema = Type.String({
  ref: 'InventoryItemContentHash',
  maxLength: 256,
})

export type InventoryItemContentHash = Static<typeof InventoryItemContentHashSchema>

export const InventoryItemEntrySchema = Type.Record(Type.String(), AttributeValueSchema, {
  ref: 'InventoryItemEntry',
  minProperties: 0,
  maxProperties: 50,
})

export type InventoryItemEntry = Static<typeof InventoryItemEntrySchema>

export const InventoryItemEntryListSchema = Type.Array(InventoryItemEntrySchema, {
  ref: 'InventoryItemEntryList',
  minItems: 0,
  maxItems: 10000,
})

export type InventoryItemEntryList = Static<typeof InventoryItemEntryListSchema>

export const InventoryResultItemSchema = Type.Object(
  {
    TypeName: Type.Intersect([
      InventoryItemTypeNameSchema,
      Type.Any({ description: 'The name of the inventory result item type.' }),
    ]),
    SchemaVersion: Type.Intersect([
      InventoryItemSchemaVersionSchema,
      Type.Any({ description: 'The schema version for the inventory result item/' }),
    ]),
    CaptureTime: Type.Optional(
      Type.Intersect([
        InventoryItemCaptureTimeSchema,
        Type.Any({ description: 'The time inventory item data was captured.' }),
      ]),
    ),
    ContentHash: Type.Optional(
      Type.Intersect([
        InventoryItemContentHashSchema,
        Type.Any({
          description:
            "MD5 hash of the inventory item type contents. The content hash is used to determine whether to update inventory information. The PutInventory API doesn't update the inventory item type contents if the MD5 hash hasn't changed since last update. ",
        }),
      ]),
    ),
    Content: Type.Intersect([
      InventoryItemEntryListSchema,
      Type.Any({
        description:
          'Contains all the inventory data of the item type. Results include attribute names and values. ',
      }),
    ]),
  },
  { ref: 'InventoryResultItem', description: 'The inventory result item.' },
)

export type InventoryResultItem = Static<typeof InventoryResultItemSchema>

export const InventoryResultItemMapSchema = Type.Record(Type.String(), InventoryResultItemSchema, {
  ref: 'InventoryResultItemMap',
})

export type InventoryResultItemMap = Static<typeof InventoryResultItemMapSchema>

export const InventoryResultEntitySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        InventoryResultEntityIdSchema,
        Type.Any({
          description:
            'ID of the inventory result entity. For example, for managed node inventory the result will be the managed node ID. For EC2 instance inventory, the result will be the instance ID. ',
        }),
      ]),
    ),
    Data: Type.Optional(
      Type.Intersect([
        InventoryResultItemMapSchema,
        Type.Any({ description: 'The data section in the inventory result entity JSON.' }),
      ]),
    ),
  },
  { ref: 'InventoryResultEntity', description: 'Inventory query results.' },
)

export type InventoryResultEntity = Static<typeof InventoryResultEntitySchema>

export const InventoryResultEntityListSchema = Type.Array(InventoryResultEntitySchema, {
  ref: 'InventoryResultEntityList',
})

export type InventoryResultEntityList = Static<typeof InventoryResultEntityListSchema>

export const GetInventoryResultSchema = Type.Object(
  {
    Entities: Type.Optional(
      Type.Intersect([
        InventoryResultEntityListSchema,
        Type.Any({
          description:
            'Collection of inventory entities such as a collection of managed node inventory. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        }),
      ]),
    ),
  },
  { ref: 'GetInventoryResult' },
)

export type GetInventoryResult = Static<typeof GetInventoryResultSchema>

export const InventoryFilterKeySchema = Type.String({
  ref: 'InventoryFilterKey',
  minLength: 1,
  maxLength: 200,
})

export type InventoryFilterKey = Static<typeof InventoryFilterKeySchema>

export const InventoryFilterValueSchema = Type.String({ ref: 'InventoryFilterValue' })

export type InventoryFilterValue = Static<typeof InventoryFilterValueSchema>

export const InventoryFilterValueListSchema = Type.Array(InventoryFilterValueSchema, {
  ref: 'InventoryFilterValueList',
  minItems: 1,
  maxItems: 40,
})

export type InventoryFilterValueList = Static<typeof InventoryFilterValueListSchema>

export const InventoryQueryOperatorTypeSchema = Type.Union(
  [
    Type.Literal('Equal'),
    Type.Literal('NotEqual'),
    Type.Literal('BeginWith'),
    Type.Literal('LessThan'),
    Type.Literal('GreaterThan'),
    Type.Literal('Exists'),
  ],
  { ref: 'InventoryQueryOperatorType' },
)

export type InventoryQueryOperatorType = Static<typeof InventoryQueryOperatorTypeSchema>

export const InventoryFilterSchema = Type.Object(
  {
    Key: Type.Intersect([
      InventoryFilterKeySchema,
      Type.Any({ description: 'The name of the filter key.' }),
    ]),
    Values: Type.Intersect([
      InventoryFilterValueListSchema,
      Type.Any({
        description:
          'Inventory filter values. Example: inventory filter where managed node IDs are specified as values <code>Key=AWS:InstanceInformation.InstanceId,Values= i-a12b3c4d5e6g, i-1a2b3c4d5e6,Type=Equal</code>. ',
      }),
    ]),
    Type: Type.Optional(
      Type.Intersect([
        InventoryQueryOperatorTypeSchema,
        Type.Any({
          description:
            '<p>The type of filter.</p> <note> <p>The <code>Exists</code> filter must be used with aggregators. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-inventory-aggregate.html">Aggregating inventory data</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'InventoryFilter',
    description: 'One or more filters. Use a filter to return a more specific list of results.',
  },
)

export type InventoryFilter = Static<typeof InventoryFilterSchema>

export const InventoryFilterListSchema = Type.Array(InventoryFilterSchema, {
  ref: 'InventoryFilterList',
  minItems: 1,
  maxItems: 5,
})

export type InventoryFilterList = Static<typeof InventoryFilterListSchema>

export const InventoryAggregatorExpressionSchema = Type.String({
  ref: 'InventoryAggregatorExpression',
  minLength: 1,
  maxLength: 1000,
})

export type InventoryAggregatorExpression = Static<typeof InventoryAggregatorExpressionSchema>

export const InventoryGroupNameSchema = Type.String({
  ref: 'InventoryGroupName',
  minLength: 1,
  maxLength: 200,
})

export type InventoryGroupName = Static<typeof InventoryGroupNameSchema>

export const InventoryGroupSchema = Type.Object(
  {
    Name: Type.Intersect([
      InventoryGroupNameSchema,
      Type.Any({ description: 'The name of the group.' }),
    ]),
    Filters: Type.Intersect([
      InventoryFilterListSchema,
      Type.Any({
        description:
          "Filters define the criteria for the group. The <code>matchingCount</code> field displays the number of resources that match the criteria. The <code>notMatchingCount</code> field displays the number of resources that don't match the criteria. ",
      }),
    ]),
  },
  {
    ref: 'InventoryGroup',
    description:
      "A user-defined set of one or more filters on which to aggregate inventory data. Groups return a count of resources that match and don't match the specified criteria.",
  },
)

export type InventoryGroup = Static<typeof InventoryGroupSchema>

export const InventoryGroupListSchema = Type.Array(InventoryGroupSchema, {
  ref: 'InventoryGroupList',
  minItems: 1,
  maxItems: 15,
})

export type InventoryGroupList = Static<typeof InventoryGroupListSchema>

export const InventoryAggregatorListSchema = Type.Cyclic(
  {
    InventoryAggregatorSchema: Type.Object(
      {
        Expression: Type.Optional(
          Type.Intersect([
            InventoryAggregatorExpressionSchema,
            Type.Any({ description: 'The inventory type and attribute name for aggregation.' }),
          ]),
        ),
        Aggregators: Type.Optional(
          Type.Intersect([
            Type.Ref('InventoryAggregatorListSchema'),
            Type.Any({
              description:
                'Nested aggregators to further refine aggregation for an inventory type.',
            }),
          ]),
        ),
        Groups: Type.Optional(
          Type.Intersect([
            InventoryGroupListSchema,
            Type.Any({
              description:
                "A user-defined set of one or more filters on which to aggregate inventory data. Groups return a count of resources that match and don't match the specified criteria.",
            }),
          ]),
        ),
      },
      { description: 'Specifies the inventory type and attribute for the aggregation execution.' },
    ),
    InventoryAggregatorListSchema: Type.Array(Type.Ref('InventoryAggregatorSchema'), {
      minItems: 1,
      maxItems: 10,
    }),
  },
  'InventoryAggregatorListSchema',
  { ref: 'InventoryAggregatorList' },
)

export type InventoryAggregatorList = Static<typeof InventoryAggregatorListSchema>

export const InventoryAggregatorSchema = Type.Cyclic(
  {
    InventoryAggregatorListSchema: Type.Array(Type.Ref('InventoryAggregatorSchema'), {
      minItems: 1,
      maxItems: 10,
    }),
    InventoryAggregatorSchema: Type.Object(
      {
        Expression: Type.Optional(
          Type.Intersect([
            InventoryAggregatorExpressionSchema,
            Type.Any({ description: 'The inventory type and attribute name for aggregation.' }),
          ]),
        ),
        Aggregators: Type.Optional(
          Type.Intersect([
            Type.Ref('InventoryAggregatorListSchema'),
            Type.Any({
              description:
                'Nested aggregators to further refine aggregation for an inventory type.',
            }),
          ]),
        ),
        Groups: Type.Optional(
          Type.Intersect([
            InventoryGroupListSchema,
            Type.Any({
              description:
                "A user-defined set of one or more filters on which to aggregate inventory data. Groups return a count of resources that match and don't match the specified criteria.",
            }),
          ]),
        ),
      },
      { description: 'Specifies the inventory type and attribute for the aggregation execution.' },
    ),
  },
  'InventoryAggregatorSchema',
  { ref: 'InventoryAggregator' },
)

export type InventoryAggregator = Static<typeof InventoryAggregatorSchema>

export const ResultAttributeSchema = Type.Object(
  {
    TypeName: Type.Intersect([
      InventoryItemTypeNameSchema,
      Type.Any({
        description:
          'Name of the inventory item type. Valid value: <code>AWS:InstanceInformation</code>. Default Value: <code>AWS:InstanceInformation</code>.',
      }),
    ]),
  },
  { ref: 'ResultAttribute', description: 'The inventory item result attribute.' },
)

export type ResultAttribute = Static<typeof ResultAttributeSchema>

export const ResultAttributeListSchema = Type.Array(ResultAttributeSchema, {
  ref: 'ResultAttributeList',
  minItems: 1,
  maxItems: 1,
})

export type ResultAttributeList = Static<typeof ResultAttributeListSchema>

export const GetInventoryRequestSchema = Type.Object(
  {
    Filters: Type.Optional(
      Type.Intersect([
        InventoryFilterListSchema,
        Type.Any({
          description:
            'One or more filters. Use a filter to return a more specific list of results.',
        }),
      ]),
    ),
    Aggregators: Type.Optional(
      Type.Intersect([
        InventoryAggregatorListSchema,
        Type.Any({
          description:
            'Returns counts of inventory types based on one or more expressions. For example, if you aggregate by using an expression that uses the <code>AWS:InstanceInformation.PlatformType</code> type, you can see a count of how many Windows and Linux managed nodes exist in your inventoried fleet.',
        }),
      ]),
    ),
    ResultAttributes: Type.Optional(
      Type.Intersect([
        ResultAttributeListSchema,
        Type.Any({ description: 'The list of inventory item types to return.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'GetInventoryRequest' },
)

export type GetInventoryRequest = Static<typeof GetInventoryRequestSchema>

export const InvalidInventoryGroupExceptionSchema = Type.Any({
  ref: 'InvalidInventoryGroupException',
})

export type InvalidInventoryGroupException = Static<typeof InvalidInventoryGroupExceptionSchema>

export const InvalidAggregatorExceptionSchema = Type.Any({ ref: 'InvalidAggregatorException' })

export type InvalidAggregatorException = Static<typeof InvalidAggregatorExceptionSchema>

export const InvalidResultAttributeExceptionSchema = Type.Any({
  ref: 'InvalidResultAttributeException',
})

export type InvalidResultAttributeException = Static<typeof InvalidResultAttributeExceptionSchema>

export const InventoryItemAttributeNameSchema = Type.String({ ref: 'InventoryItemAttributeName' })

export type InventoryItemAttributeName = Static<typeof InventoryItemAttributeNameSchema>

export const InventoryAttributeDataTypeSchema = Type.Union(
  [Type.Literal('string'), Type.Literal('number')],
  { ref: 'InventoryAttributeDataType' },
)

export type InventoryAttributeDataType = Static<typeof InventoryAttributeDataTypeSchema>

export const InventoryItemAttributeSchema = Type.Object(
  {
    Name: Type.Intersect([
      InventoryItemAttributeNameSchema,
      Type.Any({ description: 'Name of the inventory item attribute.' }),
    ]),
    DataType: Type.Intersect([
      InventoryAttributeDataTypeSchema,
      Type.Any({ description: 'The data type of the inventory item attribute. ' }),
    ]),
  },
  {
    ref: 'InventoryItemAttribute',
    description:
      'Attributes are the entries within the inventory item content. It contains name and value.',
  },
)

export type InventoryItemAttribute = Static<typeof InventoryItemAttributeSchema>

export const InventoryItemAttributeListSchema = Type.Array(InventoryItemAttributeSchema, {
  ref: 'InventoryItemAttributeList',
  minItems: 1,
  maxItems: 50,
})

export type InventoryItemAttributeList = Static<typeof InventoryItemAttributeListSchema>

export const InventoryTypeDisplayNameSchema = Type.String({ ref: 'InventoryTypeDisplayName' })

export type InventoryTypeDisplayName = Static<typeof InventoryTypeDisplayNameSchema>

export const InventoryItemSchemaSchema = Type.Object(
  {
    TypeName: Type.Intersect([
      InventoryItemTypeNameSchema,
      Type.Any({
        description:
          'The name of the inventory type. Default inventory item type names start with Amazon Web Services. Custom inventory type names will start with Custom. Default inventory item types include the following: <code>AWS:AWSComponent</code>, <code>AWS:Application</code>, <code>AWS:InstanceInformation</code>, <code>AWS:Network</code>, and <code>AWS:WindowsUpdate</code>.',
      }),
    ]),
    Version: Type.Optional(
      Type.Intersect([
        InventoryItemSchemaVersionSchema,
        Type.Any({ description: 'The schema version for the inventory item.' }),
      ]),
    ),
    Attributes: Type.Intersect([
      InventoryItemAttributeListSchema,
      Type.Any({
        description:
          'The schema attributes for inventory. This contains data type and attribute name.',
      }),
    ]),
    DisplayName: Type.Optional(
      Type.Intersect([
        InventoryTypeDisplayNameSchema,
        Type.Any({
          description:
            'The alias name of the inventory type. The alias name is used for display purposes.',
        }),
      ]),
    ),
  },
  {
    ref: 'InventoryItemSchema',
    description:
      'The inventory item schema definition. Users can use this to compose inventory query filters.',
  },
)

export type InventoryItemSchema = Static<typeof InventoryItemSchemaSchema>

export const InventoryItemSchemaResultListSchema = Type.Array(InventoryItemSchemaSchema, {
  ref: 'InventoryItemSchemaResultList',
})

export type InventoryItemSchemaResultList = Static<typeof InventoryItemSchemaResultListSchema>

export const GetInventorySchemaResultSchema = Type.Object(
  {
    Schemas: Type.Optional(
      Type.Intersect([
        InventoryItemSchemaResultListSchema,
        Type.Any({ description: 'Inventory schemas returned by the request.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        }),
      ]),
    ),
  },
  { ref: 'GetInventorySchemaResult' },
)

export type GetInventorySchemaResult = Static<typeof GetInventorySchemaResultSchema>

export const InventoryItemTypeNameFilterSchema = Type.String({
  ref: 'InventoryItemTypeNameFilter',
  minLength: 0,
  maxLength: 100,
})

export type InventoryItemTypeNameFilter = Static<typeof InventoryItemTypeNameFilterSchema>

export const GetInventorySchemaMaxResultsSchema = Type.Integer({
  ref: 'GetInventorySchemaMaxResults',
  minimum: 50,
  maximum: 200,
})

export type GetInventorySchemaMaxResults = Static<typeof GetInventorySchemaMaxResultsSchema>

export const AggregatorSchemaOnlySchema = Type.Boolean({ ref: 'AggregatorSchemaOnly' })

export type AggregatorSchemaOnly = Static<typeof AggregatorSchemaOnlySchema>

export const IsSubTypeSchemaSchema = Type.Boolean({ ref: 'IsSubTypeSchema' })

export type IsSubTypeSchema = Static<typeof IsSubTypeSchemaSchema>

export const GetInventorySchemaRequestSchema = Type.Object(
  {
    TypeName: Type.Optional(
      Type.Intersect([
        InventoryItemTypeNameFilterSchema,
        Type.Any({ description: 'The type of inventory item to return.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        GetInventorySchemaMaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
      ]),
    ),
    Aggregator: Type.Optional(
      Type.Intersect([
        AggregatorSchemaOnlySchema,
        Type.Any({
          description:
            'Returns inventory schemas that support aggregation. For example, this call returns the <code>AWS:InstanceInformation</code> type, because it supports aggregation based on the <code>PlatformName</code>, <code>PlatformType</code>, and <code>PlatformVersion</code> attributes.',
        }),
      ]),
    ),
    SubType: Type.Optional(
      Type.Intersect([
        IsSubTypeSchemaSchema,
        Type.Any({ description: 'Returns the sub-type schema for a specified inventory type.' }),
      ]),
    ),
  },
  { ref: 'GetInventorySchemaRequest' },
)

export type GetInventorySchemaRequest = Static<typeof GetInventorySchemaRequestSchema>

export const GetMaintenanceWindowResultSchema = Type.Object(
  {
    WindowId: Type.Optional(
      Type.Intersect([
        MaintenanceWindowIdSchema,
        Type.Any({ description: 'The ID of the created maintenance window.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        MaintenanceWindowNameSchema,
        Type.Any({ description: 'The name of the maintenance window.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        MaintenanceWindowDescriptionSchema,
        Type.Any({ description: 'The description of the maintenance window.' }),
      ]),
    ),
    StartDate: Type.Optional(
      Type.Intersect([
        MaintenanceWindowStringDateTimeSchema,
        Type.Any({
          description:
            "The date and time, in ISO-8601 Extended format, for when the maintenance window is scheduled to become active. The maintenance window won't run before this specified time.",
        }),
      ]),
    ),
    EndDate: Type.Optional(
      Type.Intersect([
        MaintenanceWindowStringDateTimeSchema,
        Type.Any({
          description:
            "The date and time, in ISO-8601 Extended format, for when the maintenance window is scheduled to become inactive. The maintenance window won't run after this specified time.",
        }),
      ]),
    ),
    Schedule: Type.Optional(
      Type.Intersect([
        MaintenanceWindowScheduleSchema,
        Type.Any({
          description:
            'The schedule of the maintenance window in the form of a cron or rate expression.',
        }),
      ]),
    ),
    ScheduleTimezone: Type.Optional(
      Type.Intersect([
        MaintenanceWindowTimezoneSchema,
        Type.Any({
          description:
            'The time zone that the scheduled maintenance window executions are based on, in Internet Assigned Numbers Authority (IANA) format. For example: "America/Los_Angeles", "UTC", or "Asia/Seoul". For more information, see the <a href="https://www.iana.org/time-zones">Time Zone Database</a> on the IANA website.',
        }),
      ]),
    ),
    ScheduleOffset: Type.Optional(
      Type.Intersect([
        MaintenanceWindowOffsetSchema,
        Type.Any({
          description:
            'The number of days to wait to run a maintenance window after the scheduled cron expression date and time.',
        }),
      ]),
    ),
    NextExecutionTime: Type.Optional(
      Type.Intersect([
        MaintenanceWindowStringDateTimeSchema,
        Type.Any({
          description:
            'The next time the maintenance window will actually run, taking into account any specified times for the maintenance window to become active or inactive.',
        }),
      ]),
    ),
    Duration: Type.Optional(
      Type.Intersect([
        MaintenanceWindowDurationHoursSchema,
        Type.Any({ description: 'The duration of the maintenance window in hours.' }),
      ]),
    ),
    Cutoff: Type.Optional(
      Type.Intersect([
        MaintenanceWindowCutoffSchema,
        Type.Any({
          description:
            'The number of hours before the end of the maintenance window that Amazon Web Services Systems Manager stops scheduling new tasks for execution.',
        }),
      ]),
    ),
    AllowUnassociatedTargets: Type.Optional(
      Type.Intersect([
        MaintenanceWindowAllowUnassociatedTargetsSchema,
        Type.Any({
          description:
            'Whether targets must be registered with the maintenance window before tasks can be defined for those targets.',
        }),
      ]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        MaintenanceWindowEnabledSchema,
        Type.Any({ description: 'Indicates whether the maintenance window is enabled.' }),
      ]),
    ),
    CreatedDate: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date the maintenance window was created.' }),
      ]),
    ),
    ModifiedDate: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date the maintenance window was last modified.' }),
      ]),
    ),
  },
  { ref: 'GetMaintenanceWindowResult' },
)

export type GetMaintenanceWindowResult = Static<typeof GetMaintenanceWindowResultSchema>

export const GetMaintenanceWindowRequestSchema = Type.Object(
  {
    WindowId: Type.Intersect([
      MaintenanceWindowIdSchema,
      Type.Any({
        description: 'The ID of the maintenance window for which you want to retrieve information.',
      }),
    ]),
  },
  { ref: 'GetMaintenanceWindowRequest' },
)

export type GetMaintenanceWindowRequest = Static<typeof GetMaintenanceWindowRequestSchema>

export const MaintenanceWindowExecutionTaskIdListSchema = Type.Array(
  MaintenanceWindowExecutionTaskIdSchema,
  { ref: 'MaintenanceWindowExecutionTaskIdList' },
)

export type MaintenanceWindowExecutionTaskIdList = Static<
  typeof MaintenanceWindowExecutionTaskIdListSchema
>

export const GetMaintenanceWindowExecutionResultSchema = Type.Object(
  {
    WindowExecutionId: Type.Optional(
      Type.Intersect([
        MaintenanceWindowExecutionIdSchema,
        Type.Any({ description: 'The ID of the maintenance window execution.' }),
      ]),
    ),
    TaskIds: Type.Optional(
      Type.Intersect([
        MaintenanceWindowExecutionTaskIdListSchema,
        Type.Any({
          description: 'The ID of the task executions from the maintenance window execution.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        MaintenanceWindowExecutionStatusSchema,
        Type.Any({ description: 'The status of the maintenance window execution.' }),
      ]),
    ),
    StatusDetails: Type.Optional(
      Type.Intersect([
        MaintenanceWindowExecutionStatusDetailsSchema,
        Type.Any({
          description: 'The details explaining the status. Not available for all status values.',
        }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The time the maintenance window started running.' }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The time the maintenance window finished running.' }),
      ]),
    ),
  },
  { ref: 'GetMaintenanceWindowExecutionResult' },
)

export type GetMaintenanceWindowExecutionResult = Static<
  typeof GetMaintenanceWindowExecutionResultSchema
>

export const GetMaintenanceWindowExecutionRequestSchema = Type.Object(
  {
    WindowExecutionId: Type.Intersect([
      MaintenanceWindowExecutionIdSchema,
      Type.Any({
        description: 'The ID of the maintenance window execution that includes the task.',
      }),
    ]),
  },
  { ref: 'GetMaintenanceWindowExecutionRequest' },
)

export type GetMaintenanceWindowExecutionRequest = Static<
  typeof GetMaintenanceWindowExecutionRequestSchema
>

export const MaintenanceWindowTaskParametersListSchema = Type.Array(
  MaintenanceWindowTaskParametersSchema,
  { ref: 'MaintenanceWindowTaskParametersList' },
)

export type MaintenanceWindowTaskParametersList = Static<
  typeof MaintenanceWindowTaskParametersListSchema
>

export const GetMaintenanceWindowExecutionTaskResultSchema = Type.Object(
  {
    WindowExecutionId: Type.Optional(
      Type.Intersect([
        MaintenanceWindowExecutionIdSchema,
        Type.Any({
          description: 'The ID of the maintenance window execution that includes the task.',
        }),
      ]),
    ),
    TaskExecutionId: Type.Optional(
      Type.Intersect([
        MaintenanceWindowExecutionTaskIdSchema,
        Type.Any({
          description:
            'The ID of the specific task execution in the maintenance window task that was retrieved.',
        }),
      ]),
    ),
    TaskArn: Type.Optional(
      Type.Intersect([
        MaintenanceWindowTaskArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the task that ran.' }),
      ]),
    ),
    ServiceRole: Type.Optional(
      Type.Intersect([
        ServiceRoleSchema,
        Type.Any({ description: 'The role that was assumed when running the task.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        MaintenanceWindowTaskTypeSchema,
        Type.Any({ description: 'The type of task that was run.' }),
      ]),
    ),
    TaskParameters: Type.Optional(
      Type.Intersect([
        MaintenanceWindowTaskParametersListSchema,
        Type.Any({
          description:
            '<p>The parameters passed to the task when it was run.</p> <note> <p> <code>TaskParameters</code> has been deprecated. To specify parameters to pass to a task when it runs, instead use the <code>Parameters</code> option in the <code>TaskInvocationParameters</code> structure. For information about how Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> </note> <p>The map has the following format:</p> <ul> <li> <p> <code>Key</code>: string, between 1 and 255 characters</p> </li> <li> <p> <code>Value</code>: an array of strings, each between 1 and 255 characters</p> </li> </ul>',
        }),
      ]),
    ),
    Priority: Type.Optional(
      Type.Intersect([
        MaintenanceWindowTaskPrioritySchema,
        Type.Any({ description: 'The priority of the task.' }),
      ]),
    ),
    MaxConcurrency: Type.Optional(
      Type.Intersect([
        MaxConcurrencySchema,
        Type.Any({
          description:
            'The defined maximum number of task executions that could be run in parallel.',
        }),
      ]),
    ),
    MaxErrors: Type.Optional(
      Type.Intersect([
        MaxErrorsSchema,
        Type.Any({
          description:
            'The defined maximum number of task execution errors allowed before scheduling of the task execution would have been stopped.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        MaintenanceWindowExecutionStatusSchema,
        Type.Any({ description: 'The status of the task.' }),
      ]),
    ),
    StatusDetails: Type.Optional(
      Type.Intersect([
        MaintenanceWindowExecutionStatusDetailsSchema,
        Type.Any({
          description: 'The details explaining the status. Not available for all status values.',
        }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The time the task execution started.' }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The time the task execution completed.' }),
      ]),
    ),
    AlarmConfiguration: Type.Optional(
      Type.Intersect([
        AlarmConfigurationSchema,
        Type.Any({
          description:
            'The details for the CloudWatch alarm you applied to your maintenance window task.',
        }),
      ]),
    ),
    TriggeredAlarms: Type.Optional(
      Type.Intersect([
        AlarmStateInformationListSchema,
        Type.Any({
          description: 'The CloudWatch alarms that were invoked by the maintenance window task.',
        }),
      ]),
    ),
  },
  { ref: 'GetMaintenanceWindowExecutionTaskResult' },
)

export type GetMaintenanceWindowExecutionTaskResult = Static<
  typeof GetMaintenanceWindowExecutionTaskResultSchema
>

export const GetMaintenanceWindowExecutionTaskRequestSchema = Type.Object(
  {
    WindowExecutionId: Type.Intersect([
      MaintenanceWindowExecutionIdSchema,
      Type.Any({
        description: 'The ID of the maintenance window execution that includes the task.',
      }),
    ]),
    TaskId: Type.Intersect([
      MaintenanceWindowExecutionTaskIdSchema,
      Type.Any({
        description:
          'The ID of the specific task execution in the maintenance window task that should be retrieved.',
      }),
    ]),
  },
  { ref: 'GetMaintenanceWindowExecutionTaskRequest' },
)

export type GetMaintenanceWindowExecutionTaskRequest = Static<
  typeof GetMaintenanceWindowExecutionTaskRequestSchema
>

export const GetMaintenanceWindowExecutionTaskInvocationResultSchema = Type.Object(
  {
    WindowExecutionId: Type.Optional(
      Type.Intersect([
        MaintenanceWindowExecutionIdSchema,
        Type.Any({ description: 'The maintenance window execution ID.' }),
      ]),
    ),
    TaskExecutionId: Type.Optional(
      Type.Intersect([
        MaintenanceWindowExecutionTaskIdSchema,
        Type.Any({ description: 'The task execution ID.' }),
      ]),
    ),
    InvocationId: Type.Optional(
      Type.Intersect([
        MaintenanceWindowExecutionTaskInvocationIdSchema,
        Type.Any({ description: 'The invocation ID.' }),
      ]),
    ),
    ExecutionId: Type.Optional(
      Type.Intersect([
        MaintenanceWindowExecutionTaskExecutionIdSchema,
        Type.Any({ description: 'The execution ID.' }),
      ]),
    ),
    TaskType: Type.Optional(
      Type.Intersect([
        MaintenanceWindowTaskTypeSchema,
        Type.Any({ description: 'Retrieves the task type for a maintenance window.' }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        MaintenanceWindowExecutionTaskInvocationParametersSchema,
        Type.Any({ description: 'The parameters used at the time that the task ran.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        MaintenanceWindowExecutionStatusSchema,
        Type.Any({ description: 'The task status for an invocation.' }),
      ]),
    ),
    StatusDetails: Type.Optional(
      Type.Intersect([
        MaintenanceWindowExecutionStatusDetailsSchema,
        Type.Any({
          description:
            'The details explaining the status. Details are only available for certain status values.',
        }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The time that the task started running on the target.' }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The time that the task finished running on the target.' }),
      ]),
    ),
    OwnerInformation: Type.Optional(
      Type.Intersect([
        OwnerInformationSchema,
        Type.Any({
          description:
            'User-provided value to be included in any Amazon CloudWatch Events or Amazon EventBridge events raised while running tasks for these targets in this maintenance window.',
        }),
      ]),
    ),
    WindowTargetId: Type.Optional(
      Type.Intersect([
        MaintenanceWindowTaskTargetIdSchema,
        Type.Any({ description: 'The maintenance window target ID.' }),
      ]),
    ),
  },
  { ref: 'GetMaintenanceWindowExecutionTaskInvocationResult' },
)

export type GetMaintenanceWindowExecutionTaskInvocationResult = Static<
  typeof GetMaintenanceWindowExecutionTaskInvocationResultSchema
>

export const GetMaintenanceWindowExecutionTaskInvocationRequestSchema = Type.Object(
  {
    WindowExecutionId: Type.Intersect([
      MaintenanceWindowExecutionIdSchema,
      Type.Any({
        description: 'The ID of the maintenance window execution for which the task is a part.',
      }),
    ]),
    TaskId: Type.Intersect([
      MaintenanceWindowExecutionTaskIdSchema,
      Type.Any({
        description:
          'The ID of the specific task in the maintenance window task that should be retrieved. ',
      }),
    ]),
    InvocationId: Type.Intersect([
      MaintenanceWindowExecutionTaskInvocationIdSchema,
      Type.Any({ description: 'The invocation ID to retrieve.' }),
    ]),
  },
  { ref: 'GetMaintenanceWindowExecutionTaskInvocationRequest' },
)

export type GetMaintenanceWindowExecutionTaskInvocationRequest = Static<
  typeof GetMaintenanceWindowExecutionTaskInvocationRequestSchema
>

export const NotificationArnSchema = Type.String({ ref: 'NotificationArn' })

export type NotificationArn = Static<typeof NotificationArnSchema>

export const NotificationEventSchema = Type.Union(
  [
    Type.Literal('All'),
    Type.Literal('InProgress'),
    Type.Literal('Success'),
    Type.Literal('TimedOut'),
    Type.Literal('Cancelled'),
    Type.Literal('Failed'),
  ],
  { ref: 'NotificationEvent' },
)

export type NotificationEvent = Static<typeof NotificationEventSchema>

export const NotificationEventListSchema = Type.Array(NotificationEventSchema, {
  ref: 'NotificationEventList',
})

export type NotificationEventList = Static<typeof NotificationEventListSchema>

export const NotificationTypeSchema = Type.Union(
  [Type.Literal('Command'), Type.Literal('Invocation')],
  { ref: 'NotificationType' },
)

export type NotificationType = Static<typeof NotificationTypeSchema>

export const NotificationConfigSchema = Type.Object(
  {
    NotificationArn: Type.Optional(
      Type.Intersect([
        NotificationArnSchema,
        Type.Any({
          description:
            'An Amazon Resource Name (ARN) for an Amazon Simple Notification Service (Amazon SNS) topic. Run Command pushes notifications about command status changes to this topic.',
        }),
      ]),
    ),
    NotificationEvents: Type.Optional(
      Type.Intersect([
        NotificationEventListSchema,
        Type.Any({
          description:
            'The different events for which you can receive notifications. To learn more about these events, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/monitoring-sns-notifications.html">Monitoring Systems Manager status changes using Amazon SNS notifications</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
        }),
      ]),
    ),
    NotificationType: Type.Optional(
      Type.Intersect([
        NotificationTypeSchema,
        Type.Any({
          description:
            '<p>The type of notification.</p> <ul> <li> <p> <code>Command</code>: Receive notification when the status of a command changes.</p> </li> <li> <p> <code>Invocation</code>: For commands sent to multiple managed nodes, receive notification on a per-node basis when the status of a command changes. </p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'NotificationConfig', description: 'Configurations for sending notifications.' },
)

export type NotificationConfig = Static<typeof NotificationConfigSchema>

export const TimeoutSecondsSchema = Type.Integer({
  ref: 'TimeoutSeconds',
  minimum: 30,
  maximum: 2592000,
})

export type TimeoutSeconds = Static<typeof TimeoutSecondsSchema>

export const MaintenanceWindowRunCommandParametersSchema = Type.Object(
  {
    Comment: Type.Optional(
      Type.Intersect([
        CommentSchema,
        Type.Any({ description: 'Information about the commands to run.' }),
      ]),
    ),
    CloudWatchOutputConfig: Type.Optional(CloudWatchOutputConfigSchema),
    DocumentHash: Type.Optional(
      Type.Intersect([
        DocumentHashSchema,
        Type.Any({
          description:
            'The SHA-256 or SHA-1 hash created by the system when the document was created. SHA-1 hashes have been deprecated.',
        }),
      ]),
    ),
    DocumentHashType: Type.Optional(
      Type.Intersect([
        DocumentHashTypeSchema,
        Type.Any({ description: 'SHA-256 or SHA-1. SHA-1 hashes have been deprecated.' }),
      ]),
    ),
    DocumentVersion: Type.Optional(
      Type.Intersect([
        DocumentVersionSchema,
        Type.Any({
          description:
            '<p>The Amazon Web Services Systems Manager document (SSM document) version to use in the request. You can specify <code>$DEFAULT</code>, <code>$LATEST</code>, or a specific version number. If you run commands by using the Amazon Web Services CLI, then you must escape the first two options by using a backslash. If you specify a version number, then you don\'t need to use the backslash. For example:</p> <p> <code>--document-version "\\$DEFAULT"</code> </p> <p> <code>--document-version "\\$LATEST"</code> </p> <p> <code>--document-version "3"</code> </p>',
        }),
      ]),
    ),
    NotificationConfig: Type.Optional(
      Type.Intersect([
        NotificationConfigSchema,
        Type.Any({
          description:
            'Configurations for sending notifications about command status changes on a per-managed node basis.',
        }),
      ]),
    ),
    OutputS3BucketName: Type.Optional(
      Type.Intersect([
        S3BucketNameSchema,
        Type.Any({
          description: 'The name of the Amazon Simple Storage Service (Amazon S3) bucket.',
        }),
      ]),
    ),
    OutputS3KeyPrefix: Type.Optional(
      Type.Intersect([S3KeyPrefixSchema, Type.Any({ description: 'The S3 bucket subfolder.' })]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        ParametersSchema,
        Type.Any({
          description: 'The parameters for the <code>RUN_COMMAND</code> task execution.',
        }),
      ]),
    ),
    ServiceRoleArn: Type.Optional(
      Type.Intersect([
        ServiceRoleSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) service role to use to publish Amazon Simple Notification Service (Amazon SNS) notifications for maintenance window Run Command tasks.',
        }),
      ]),
    ),
    TimeoutSeconds: Type.Optional(
      Type.Intersect([
        TimeoutSecondsSchema,
        Type.Any({
          description:
            "If this time is reached and the command hasn't already started running, it doesn't run.",
        }),
      ]),
    ),
  },
  {
    ref: 'MaintenanceWindowRunCommandParameters',
    description:
      '<p>The parameters for a <code>RUN_COMMAND</code> task type.</p> <p>For information about specifying and updating task parameters, see <a>RegisterTaskWithMaintenanceWindow</a> and <a>UpdateMaintenanceWindowTask</a>.</p> <note> <p> <code>LoggingInfo</code> has been deprecated. To specify an Amazon Simple Storage Service (Amazon S3) bucket to contain logs, instead use the <code>OutputS3BucketName</code> and <code>OutputS3KeyPrefix</code> options in the <code>TaskInvocationParameters</code> structure. For information about how Amazon Web Services Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> <p> <code>TaskParameters</code> has been deprecated. To specify parameters to pass to a task when it runs, instead use the <code>Parameters</code> option in the <code>TaskInvocationParameters</code> structure. For information about how Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> <p>For <code>RUN_COMMAND</code> tasks, Systems Manager uses specified values for <code>TaskParameters</code> and <code>LoggingInfo</code> only if no values are specified for <code>TaskInvocationParameters</code>. </p> </note>',
  },
)

export type MaintenanceWindowRunCommandParameters = Static<
  typeof MaintenanceWindowRunCommandParametersSchema
>

export const MaintenanceWindowAutomationParametersSchema = Type.Object(
  {
    DocumentVersion: Type.Optional(
      Type.Intersect([
        DocumentVersionSchema,
        Type.Any({
          description: 'The version of an Automation runbook to use during task execution.',
        }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        AutomationParameterMapSchema,
        Type.Any({
          description:
            '<p>The parameters for the <code>AUTOMATION</code> task.</p> <p>For information about specifying and updating task parameters, see <a>RegisterTaskWithMaintenanceWindow</a> and <a>UpdateMaintenanceWindowTask</a>.</p> <note> <p> <code>LoggingInfo</code> has been deprecated. To specify an Amazon Simple Storage Service (Amazon S3) bucket to contain logs, instead use the <code>OutputS3BucketName</code> and <code>OutputS3KeyPrefix</code> options in the <code>TaskInvocationParameters</code> structure. For information about how Amazon Web Services Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> <p> <code>TaskParameters</code> has been deprecated. To specify parameters to pass to a task when it runs, instead use the <code>Parameters</code> option in the <code>TaskInvocationParameters</code> structure. For information about how Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> <p>For <code>AUTOMATION</code> task types, Amazon Web Services Systems Manager ignores any values specified for these parameters.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'MaintenanceWindowAutomationParameters',
    description: 'The parameters for an <code>AUTOMATION</code> task type.',
  },
)

export type MaintenanceWindowAutomationParameters = Static<
  typeof MaintenanceWindowAutomationParametersSchema
>

export const MaintenanceWindowStepFunctionsInputSchema = Type.String({
  ref: 'MaintenanceWindowStepFunctionsInput',
  maxLength: 4096,
})

export type MaintenanceWindowStepFunctionsInput = Static<
  typeof MaintenanceWindowStepFunctionsInputSchema
>

export const MaintenanceWindowStepFunctionsNameSchema = Type.String({
  ref: 'MaintenanceWindowStepFunctionsName',
  minLength: 1,
  maxLength: 80,
})

export type MaintenanceWindowStepFunctionsName = Static<
  typeof MaintenanceWindowStepFunctionsNameSchema
>

export const MaintenanceWindowStepFunctionsParametersSchema = Type.Object(
  {
    Input: Type.Optional(
      Type.Intersect([
        MaintenanceWindowStepFunctionsInputSchema,
        Type.Any({ description: 'The inputs for the <code>STEP_FUNCTIONS</code> task.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        MaintenanceWindowStepFunctionsNameSchema,
        Type.Any({ description: 'The name of the <code>STEP_FUNCTIONS</code> task.' }),
      ]),
    ),
  },
  {
    ref: 'MaintenanceWindowStepFunctionsParameters',
    description:
      '<p>The parameters for a <code>STEP_FUNCTIONS</code> task.</p> <p>For information about specifying and updating task parameters, see <a>RegisterTaskWithMaintenanceWindow</a> and <a>UpdateMaintenanceWindowTask</a>.</p> <note> <p> <code>LoggingInfo</code> has been deprecated. To specify an Amazon Simple Storage Service (Amazon S3) bucket to contain logs, instead use the <code>OutputS3BucketName</code> and <code>OutputS3KeyPrefix</code> options in the <code>TaskInvocationParameters</code> structure. For information about how Amazon Web Services Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> <p> <code>TaskParameters</code> has been deprecated. To specify parameters to pass to a task when it runs, instead use the <code>Parameters</code> option in the <code>TaskInvocationParameters</code> structure. For information about how Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> <p>For Step Functions tasks, Systems Manager ignores any values specified for <code>TaskParameters</code> and <code>LoggingInfo</code>.</p> </note>',
  },
)

export type MaintenanceWindowStepFunctionsParameters = Static<
  typeof MaintenanceWindowStepFunctionsParametersSchema
>

export const MaintenanceWindowLambdaClientContextSchema = Type.String({
  ref: 'MaintenanceWindowLambdaClientContext',
  minLength: 1,
  maxLength: 8000,
})

export type MaintenanceWindowLambdaClientContext = Static<
  typeof MaintenanceWindowLambdaClientContextSchema
>

export const MaintenanceWindowLambdaQualifierSchema = Type.String({
  ref: 'MaintenanceWindowLambdaQualifier',
  minLength: 1,
  maxLength: 128,
})

export type MaintenanceWindowLambdaQualifier = Static<typeof MaintenanceWindowLambdaQualifierSchema>

export const MaintenanceWindowLambdaPayloadSchema = Type.String({
  ref: 'MaintenanceWindowLambdaPayload',
  maxLength: 4096,
})

export type MaintenanceWindowLambdaPayload = Static<typeof MaintenanceWindowLambdaPayloadSchema>

export const MaintenanceWindowLambdaParametersSchema = Type.Object(
  {
    ClientContext: Type.Optional(
      Type.Intersect([
        MaintenanceWindowLambdaClientContextSchema,
        Type.Any({
          description:
            'Pass client-specific information to the Lambda function that you are invoking. You can then process the client information in your Lambda function as you choose through the context variable.',
        }),
      ]),
    ),
    Qualifier: Type.Optional(
      Type.Intersect([
        MaintenanceWindowLambdaQualifierSchema,
        Type.Any({
          description:
            '(Optional) Specify an Lambda function version or alias name. If you specify a function version, the operation uses the qualified function Amazon Resource Name (ARN) to invoke a specific Lambda function. If you specify an alias name, the operation uses the alias ARN to invoke the Lambda function version to which the alias points.',
        }),
      ]),
    ),
    Payload: Type.Optional(
      Type.Intersect([
        MaintenanceWindowLambdaPayloadSchema,
        Type.Any({ description: 'JSON to provide to your Lambda function as input.' }),
      ]),
    ),
  },
  {
    ref: 'MaintenanceWindowLambdaParameters',
    description:
      '<p>The parameters for a <code>LAMBDA</code> task type.</p> <p>For information about specifying and updating task parameters, see <a>RegisterTaskWithMaintenanceWindow</a> and <a>UpdateMaintenanceWindowTask</a>.</p> <note> <p> <code>LoggingInfo</code> has been deprecated. To specify an Amazon Simple Storage Service (Amazon S3) bucket to contain logs, instead use the <code>OutputS3BucketName</code> and <code>OutputS3KeyPrefix</code> options in the <code>TaskInvocationParameters</code> structure. For information about how Amazon Web Services Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> <p> <code>TaskParameters</code> has been deprecated. To specify parameters to pass to a task when it runs, instead use the <code>Parameters</code> option in the <code>TaskInvocationParameters</code> structure. For information about how Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> <p>For Lambda tasks, Systems Manager ignores any values specified for TaskParameters and LoggingInfo.</p> </note>',
  },
)

export type MaintenanceWindowLambdaParameters = Static<
  typeof MaintenanceWindowLambdaParametersSchema
>

export const MaintenanceWindowTaskInvocationParametersSchema = Type.Object(
  {
    RunCommand: Type.Optional(
      Type.Intersect([
        MaintenanceWindowRunCommandParametersSchema,
        Type.Any({ description: 'The parameters for a <code>RUN_COMMAND</code> task type.' }),
      ]),
    ),
    Automation: Type.Optional(
      Type.Intersect([
        MaintenanceWindowAutomationParametersSchema,
        Type.Any({ description: 'The parameters for an <code>AUTOMATION</code> task type.' }),
      ]),
    ),
    StepFunctions: Type.Optional(
      Type.Intersect([
        MaintenanceWindowStepFunctionsParametersSchema,
        Type.Any({ description: 'The parameters for a <code>STEP_FUNCTIONS</code> task type.' }),
      ]),
    ),
    Lambda: Type.Optional(
      Type.Intersect([
        MaintenanceWindowLambdaParametersSchema,
        Type.Any({ description: 'The parameters for a <code>LAMBDA</code> task type.' }),
      ]),
    ),
  },
  {
    ref: 'MaintenanceWindowTaskInvocationParameters',
    description: 'The parameters for task execution.',
  },
)

export type MaintenanceWindowTaskInvocationParameters = Static<
  typeof MaintenanceWindowTaskInvocationParametersSchema
>

export const GetMaintenanceWindowTaskResultSchema = Type.Object(
  {
    WindowId: Type.Optional(
      Type.Intersect([
        MaintenanceWindowIdSchema,
        Type.Any({ description: 'The retrieved maintenance window ID.' }),
      ]),
    ),
    WindowTaskId: Type.Optional(
      Type.Intersect([
        MaintenanceWindowTaskIdSchema,
        Type.Any({ description: 'The retrieved maintenance window task ID.' }),
      ]),
    ),
    Targets: Type.Optional(
      Type.Intersect([
        TargetsSchema,
        Type.Any({ description: 'The targets where the task should run.' }),
      ]),
    ),
    TaskArn: Type.Optional(
      Type.Intersect([
        MaintenanceWindowTaskArnSchema,
        Type.Any({
          description:
            'The resource that the task used during execution. For <code>RUN_COMMAND</code> and <code>AUTOMATION</code> task types, the value of <code>TaskArn</code> is the SSM document name/ARN. For <code>LAMBDA</code> tasks, the value is the function name/ARN. For <code>STEP_FUNCTIONS</code> tasks, the value is the state machine ARN.',
        }),
      ]),
    ),
    ServiceRoleArn: Type.Optional(
      Type.Intersect([
        ServiceRoleSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) service role to use to publish Amazon Simple Notification Service (Amazon SNS) notifications for maintenance window Run Command tasks.',
        }),
      ]),
    ),
    TaskType: Type.Optional(
      Type.Intersect([
        MaintenanceWindowTaskTypeSchema,
        Type.Any({ description: 'The type of task to run.' }),
      ]),
    ),
    TaskParameters: Type.Optional(
      Type.Intersect([
        MaintenanceWindowTaskParametersSchema,
        Type.Any({
          description:
            '<p>The parameters to pass to the task when it runs.</p> <note> <p> <code>TaskParameters</code> has been deprecated. To specify parameters to pass to a task when it runs, instead use the <code>Parameters</code> option in the <code>TaskInvocationParameters</code> structure. For information about how Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> </note>',
        }),
      ]),
    ),
    TaskInvocationParameters: Type.Optional(
      Type.Intersect([
        MaintenanceWindowTaskInvocationParametersSchema,
        Type.Any({ description: 'The parameters to pass to the task when it runs.' }),
      ]),
    ),
    Priority: Type.Optional(
      Type.Intersect([
        MaintenanceWindowTaskPrioritySchema,
        Type.Any({
          description:
            'The priority of the task when it runs. The lower the number, the higher the priority. Tasks that have the same priority are scheduled in parallel.',
        }),
      ]),
    ),
    MaxConcurrency: Type.Optional(
      Type.Intersect([
        MaxConcurrencySchema,
        Type.Any({
          description:
            "<p>The maximum number of targets allowed to run this task in parallel.</p> <note> <p>For maintenance window tasks without a target specified, you can't supply a value for this option. Instead, the system inserts a placeholder value of <code>1</code>, which may be reported in the response to this command. This value doesn't affect the running of your task and can be ignored.</p> </note>",
        }),
      ]),
    ),
    MaxErrors: Type.Optional(
      Type.Intersect([
        MaxErrorsSchema,
        Type.Any({
          description:
            "<p>The maximum number of errors allowed before the task stops being scheduled.</p> <note> <p>For maintenance window tasks without a target specified, you can't supply a value for this option. Instead, the system inserts a placeholder value of <code>1</code>, which may be reported in the response to this command. This value doesn't affect the running of your task and can be ignored.</p> </note>",
        }),
      ]),
    ),
    LoggingInfo: Type.Optional(
      Type.Intersect([
        LoggingInfoSchema,
        Type.Any({
          description:
            '<p>The location in Amazon Simple Storage Service (Amazon S3) where the task results are logged.</p> <note> <p> <code>LoggingInfo</code> has been deprecated. To specify an Amazon Simple Storage Service (Amazon S3) bucket to contain logs, instead use the <code>OutputS3BucketName</code> and <code>OutputS3KeyPrefix</code> options in the <code>TaskInvocationParameters</code> structure. For information about how Amazon Web Services Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> </note>',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        MaintenanceWindowNameSchema,
        Type.Any({ description: 'The retrieved task name.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        MaintenanceWindowDescriptionSchema,
        Type.Any({ description: 'The retrieved task description.' }),
      ]),
    ),
    CutoffBehavior: Type.Optional(
      Type.Intersect([
        MaintenanceWindowTaskCutoffBehaviorSchema,
        Type.Any({
          description:
            'The action to take on tasks when the maintenance window cutoff time is reached. <code>CONTINUE_TASK</code> means that tasks continue to run. For Automation, Lambda, Step Functions tasks, <code>CANCEL_TASK</code> means that currently running task invocations continue, but no new task invocations are started. For Run Command tasks, <code>CANCEL_TASK</code> means the system attempts to stop the task by sending a <code>CancelCommand</code> operation.',
        }),
      ]),
    ),
    AlarmConfiguration: Type.Optional(
      Type.Intersect([
        AlarmConfigurationSchema,
        Type.Any({
          description:
            'The details for the CloudWatch alarm you applied to your maintenance window task.',
        }),
      ]),
    ),
  },
  { ref: 'GetMaintenanceWindowTaskResult' },
)

export type GetMaintenanceWindowTaskResult = Static<typeof GetMaintenanceWindowTaskResultSchema>

export const GetMaintenanceWindowTaskRequestSchema = Type.Object(
  {
    WindowId: Type.Intersect([
      MaintenanceWindowIdSchema,
      Type.Any({ description: 'The maintenance window ID that includes the task to retrieve.' }),
    ]),
    WindowTaskId: Type.Intersect([
      MaintenanceWindowTaskIdSchema,
      Type.Any({ description: 'The maintenance window task ID to retrieve.' }),
    ]),
  },
  { ref: 'GetMaintenanceWindowTaskRequest' },
)

export type GetMaintenanceWindowTaskRequest = Static<typeof GetMaintenanceWindowTaskRequestSchema>

export const OpsItemSchema = Type.Object(
  {
    CreatedBy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The ARN of the Amazon Web Services account that created the OpsItem.',
        }),
      ]),
    ),
    OpsItemType: Type.Optional(
      Type.Intersect([
        OpsItemTypeSchema,
        Type.Any({
          description:
            '<p>The type of OpsItem. Systems Manager supports the following types of OpsItems:</p> <ul> <li> <p> <code>/aws/issue</code> </p> <p>This type of OpsItem is used for default OpsItems created by OpsCenter. </p> </li> <li> <p> <code>/aws/changerequest</code> </p> <p>This type of OpsItem is used by Change Manager for reviewing and approving or rejecting change requests. </p> </li> <li> <p> <code>/aws/insights</code> </p> <p>This type of OpsItem is used by OpsCenter for aggregating and reporting on duplicate OpsItems. </p> </li> </ul>',
        }),
      ]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date and time the OpsItem was created.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        OpsItemDescriptionSchema,
        Type.Any({ description: 'The OpsItem description.' }),
      ]),
    ),
    LastModifiedBy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The ARN of the Amazon Web Services account that last updated the OpsItem.',
        }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date and time the OpsItem was last updated.' }),
      ]),
    ),
    Notifications: Type.Optional(
      Type.Intersect([
        OpsItemNotificationsSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of an Amazon Simple Notification Service (Amazon SNS) topic where notifications are sent when this OpsItem is edited or changed.',
        }),
      ]),
    ),
    Priority: Type.Optional(
      Type.Intersect([
        OpsItemPrioritySchema,
        Type.Any({
          description:
            'The importance of this OpsItem in relation to other OpsItems in the system.',
        }),
      ]),
    ),
    RelatedOpsItems: Type.Optional(
      Type.Intersect([
        RelatedOpsItemsSchema,
        Type.Any({
          description:
            'One or more OpsItems that share something in common with the current OpsItem. For example, related OpsItems can include OpsItems with similar error messages, impacted resources, or statuses for the impacted resource.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        OpsItemStatusSchema,
        Type.Any({
          description:
            'The OpsItem status. Status can be <code>Open</code>, <code>In Progress</code>, or <code>Resolved</code>. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/OpsCenter-working-with-OpsItems-editing-details.html">Editing OpsItem details</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
        }),
      ]),
    ),
    OpsItemId: Type.Optional(
      Type.Intersect([OpsItemIdSchema, Type.Any({ description: 'The ID of the OpsItem.' })]),
    ),
    Version: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The version of this OpsItem. Each time the OpsItem is edited the version number increments by one.',
        }),
      ]),
    ),
    Title: Type.Optional(
      Type.Intersect([
        OpsItemTitleSchema,
        Type.Any({
          description:
            'A short heading that describes the nature of the OpsItem and the impacted resource.',
        }),
      ]),
    ),
    Source: Type.Optional(
      Type.Intersect([
        OpsItemSourceSchema,
        Type.Any({
          description:
            'The origin of the OpsItem, such as Amazon EC2 or Systems Manager. The impacted resource is a subset of source.',
        }),
      ]),
    ),
    OperationalData: Type.Optional(
      Type.Intersect([
        OpsItemOperationalDataSchema,
        Type.Any({
          description:
            '<p>Operational data is custom data that provides useful reference details about the OpsItem. For example, you can specify log files, error strings, license keys, troubleshooting tips, or other relevant data. You enter operational data as key-value pairs. The key has a maximum length of 128 characters. The value has a maximum size of 20 KB.</p> <important> <p>Operational data keys <i>can\'t</i> begin with the following: <code>amazon</code>, <code>aws</code>, <code>amzn</code>, <code>ssm</code>, <code>/amazon</code>, <code>/aws</code>, <code>/amzn</code>, <code>/ssm</code>.</p> </important> <p>You can choose to make the data searchable by other users in the account or you can restrict search access. Searchable data means that all users with access to the OpsItem Overview page (as provided by the <a>DescribeOpsItems</a> API operation) can view and search on the specified data. Operational data that isn\'t searchable is only viewable by users who have access to the OpsItem (as provided by the <a>GetOpsItem</a> API operation).</p> <p>Use the <code>/aws/resources</code> key in OperationalData to specify a related resource in the request. Use the <code>/aws/automations</code> key in OperationalData to associate an Automation runbook with the OpsItem. To view Amazon Web Services CLI example commands that use these keys, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/OpsCenter-manually-create-OpsItems.html">Creating OpsItems manually</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
        }),
      ]),
    ),
    Category: Type.Optional(
      Type.Intersect([
        OpsItemCategorySchema,
        Type.Any({
          description:
            'An OpsItem category. Category options include: Availability, Cost, Performance, Recovery, Security.',
        }),
      ]),
    ),
    Severity: Type.Optional(
      Type.Intersect([
        OpsItemSeveritySchema,
        Type.Any({
          description: 'The severity of the OpsItem. Severity options range from 1 to 4.',
        }),
      ]),
    ),
    ActualStartTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            'The time a runbook workflow started. Currently reported only for the OpsItem type <code>/aws/changerequest</code>.',
        }),
      ]),
    ),
    ActualEndTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            'The time a runbook workflow ended. Currently reported only for the OpsItem type <code>/aws/changerequest</code>.',
        }),
      ]),
    ),
    PlannedStartTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            'The time specified in a change request for a runbook workflow to start. Currently supported only for the OpsItem type <code>/aws/changerequest</code>.',
        }),
      ]),
    ),
    PlannedEndTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            'The time specified in a change request for a runbook workflow to end. Currently supported only for the OpsItem type <code>/aws/changerequest</code>.',
        }),
      ]),
    ),
    OpsItemArn: Type.Optional(
      Type.Intersect([
        OpsItemArnSchema,
        Type.Any({ description: 'The OpsItem Amazon Resource Name (ARN).' }),
      ]),
    ),
  },
  {
    ref: 'OpsItem',
    description:
      '<p>Operations engineers and IT professionals use Amazon Web Services Systems Manager OpsCenter to view, investigate, and remediate operational work items (OpsItems) impacting the performance and health of their Amazon Web Services resources. OpsCenter is integrated with Amazon EventBridge and Amazon CloudWatch. This means you can configure these services to automatically create an OpsItem in OpsCenter when a CloudWatch alarm enters the ALARM state or when EventBridge processes an event from any Amazon Web Services service that publishes events. Configuring Amazon CloudWatch alarms and EventBridge events to automatically create OpsItems allows you to quickly diagnose and remediate issues with Amazon Web Services resources from a single console.</p> <p>To help you diagnose issues, each OpsItem includes contextually relevant information such as the name and ID of the Amazon Web Services resource that generated the OpsItem, alarm or event details, alarm history, and an alarm timeline graph. For the Amazon Web Services resource, OpsCenter aggregates information from Config, CloudTrail logs, and EventBridge, so you don\'t have to navigate across multiple console pages during your investigation. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/OpsCenter.html">OpsCenter</a> in the <i>Amazon Web Services Systems Manager User Guide</i>. </p>',
  },
)

export type OpsItem = Static<typeof OpsItemSchema>

export const GetOpsItemResponseSchema = Type.Object(
  {
    OpsItem: Type.Optional(
      Type.Intersect([OpsItemSchema, Type.Any({ description: 'The OpsItem.' })]),
    ),
  },
  { ref: 'GetOpsItemResponse' },
)

export type GetOpsItemResponse = Static<typeof GetOpsItemResponseSchema>

export const GetOpsItemRequestSchema = Type.Object(
  {
    OpsItemId: Type.Intersect([
      OpsItemIdSchema,
      Type.Any({ description: 'The ID of the OpsItem that you want to get.' }),
    ]),
    OpsItemArn: Type.Optional(
      Type.Intersect([
        OpsItemArnSchema,
        Type.Any({ description: 'The OpsItem Amazon Resource Name (ARN).' }),
      ]),
    ),
  },
  { ref: 'GetOpsItemRequest' },
)

export type GetOpsItemRequest = Static<typeof GetOpsItemRequestSchema>

export const GetOpsMetadataResultSchema = Type.Object(
  {
    ResourceId: Type.Optional(
      Type.Intersect([
        OpsMetadataResourceIdSchema,
        Type.Any({ description: 'The resource ID of the Application Manager application.' }),
      ]),
    ),
    Metadata: Type.Optional(
      Type.Intersect([
        MetadataMapSchema,
        Type.Any({ description: 'OpsMetadata for an Application Manager application.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. Use this token to get the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'GetOpsMetadataResult' },
)

export type GetOpsMetadataResult = Static<typeof GetOpsMetadataResultSchema>

export const GetOpsMetadataMaxResultsSchema = Type.Integer({
  ref: 'GetOpsMetadataMaxResults',
  minimum: 1,
  maximum: 10,
})

export type GetOpsMetadataMaxResults = Static<typeof GetOpsMetadataMaxResultsSchema>

export const GetOpsMetadataRequestSchema = Type.Object(
  {
    OpsMetadataArn: Type.Intersect([
      OpsMetadataArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of an OpsMetadata Object to view.' }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        GetOpsMetadataMaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'A token to start the list. Use this token to get the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'GetOpsMetadataRequest' },
)

export type GetOpsMetadataRequest = Static<typeof GetOpsMetadataRequestSchema>

export const OpsEntityIdSchema = Type.String({ ref: 'OpsEntityId' })

export type OpsEntityId = Static<typeof OpsEntityIdSchema>

export const OpsEntityItemCaptureTimeSchema = Type.String({
  ref: 'OpsEntityItemCaptureTime',
  pattern:
    '^(20)[0-9][0-9]-(0[1-9]|1[012])-([12][0-9]|3[01]|0[1-9])(T)(2[0-3]|[0-1][0-9])(:[0-5][0-9])(:[0-5][0-9])(Z)$',
})

export type OpsEntityItemCaptureTime = Static<typeof OpsEntityItemCaptureTimeSchema>

export const OpsEntityItemEntrySchema = Type.Record(Type.String(), AttributeValueSchema, {
  ref: 'OpsEntityItemEntry',
  minProperties: 0,
  maxProperties: 50,
})

export type OpsEntityItemEntry = Static<typeof OpsEntityItemEntrySchema>

export const OpsEntityItemEntryListSchema = Type.Array(OpsEntityItemEntrySchema, {
  ref: 'OpsEntityItemEntryList',
  minItems: 0,
  maxItems: 10000,
})

export type OpsEntityItemEntryList = Static<typeof OpsEntityItemEntryListSchema>

export const OpsEntityItemSchema = Type.Object(
  {
    CaptureTime: Type.Optional(
      Type.Intersect([
        OpsEntityItemCaptureTimeSchema,
        Type.Any({ description: 'The time the OpsData was captured.' }),
      ]),
    ),
    Content: Type.Optional(
      Type.Intersect([
        OpsEntityItemEntryListSchema,
        Type.Any({ description: 'The details of an OpsData summary.' }),
      ]),
    ),
  },
  { ref: 'OpsEntityItem', description: 'The OpsData summary.' },
)

export type OpsEntityItem = Static<typeof OpsEntityItemSchema>

export const OpsEntityItemMapSchema = Type.Record(Type.String(), OpsEntityItemSchema, {
  ref: 'OpsEntityItemMap',
})

export type OpsEntityItemMap = Static<typeof OpsEntityItemMapSchema>

export const OpsEntitySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([OpsEntityIdSchema, Type.Any({ description: 'The query ID.' })]),
    ),
    Data: Type.Optional(
      Type.Intersect([
        OpsEntityItemMapSchema,
        Type.Any({ description: 'The data returned by the query.' }),
      ]),
    ),
  },
  { ref: 'OpsEntity', description: 'The result of the query.' },
)

export type OpsEntity = Static<typeof OpsEntitySchema>

export const OpsEntityListSchema = Type.Array(OpsEntitySchema, { ref: 'OpsEntityList' })

export type OpsEntityList = Static<typeof OpsEntityListSchema>

export const GetOpsSummaryResultSchema = Type.Object(
  {
    Entities: Type.Optional(
      Type.Intersect([
        OpsEntityListSchema,
        Type.Any({ description: 'The list of aggregated details and filtered OpsData.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. Use this token to get the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'GetOpsSummaryResult' },
)

export type GetOpsSummaryResult = Static<typeof GetOpsSummaryResultSchema>

export const OpsFilterKeySchema = Type.String({ ref: 'OpsFilterKey', minLength: 1, maxLength: 200 })

export type OpsFilterKey = Static<typeof OpsFilterKeySchema>

export const OpsFilterValueSchema = Type.String({
  ref: 'OpsFilterValue',
  minLength: 0,
  maxLength: 256,
})

export type OpsFilterValue = Static<typeof OpsFilterValueSchema>

export const OpsFilterValueListSchema = Type.Array(OpsFilterValueSchema, {
  ref: 'OpsFilterValueList',
  minItems: 1,
  maxItems: 40,
})

export type OpsFilterValueList = Static<typeof OpsFilterValueListSchema>

export const OpsFilterOperatorTypeSchema = Type.Union(
  [
    Type.Literal('Equal'),
    Type.Literal('NotEqual'),
    Type.Literal('BeginWith'),
    Type.Literal('LessThan'),
    Type.Literal('GreaterThan'),
    Type.Literal('Exists'),
  ],
  { ref: 'OpsFilterOperatorType' },
)

export type OpsFilterOperatorType = Static<typeof OpsFilterOperatorTypeSchema>

export const OpsFilterSchema = Type.Object(
  {
    Key: Type.Intersect([OpsFilterKeySchema, Type.Any({ description: 'The name of the filter.' })]),
    Values: Type.Intersect([
      OpsFilterValueListSchema,
      Type.Any({ description: 'The filter value.' }),
    ]),
    Type: Type.Optional(
      Type.Intersect([
        OpsFilterOperatorTypeSchema,
        Type.Any({ description: 'The type of filter.' }),
      ]),
    ),
  },
  { ref: 'OpsFilter', description: 'A filter for viewing OpsData summaries.' },
)

export type OpsFilter = Static<typeof OpsFilterSchema>

export const OpsFilterListSchema = Type.Array(OpsFilterSchema, {
  ref: 'OpsFilterList',
  minItems: 1,
  maxItems: 5,
})

export type OpsFilterList = Static<typeof OpsFilterListSchema>

export const OpsAggregatorTypeSchema = Type.String({
  ref: 'OpsAggregatorType',
  pattern: '^(range|count|sum)',
  minLength: 1,
  maxLength: 20,
})

export type OpsAggregatorType = Static<typeof OpsAggregatorTypeSchema>

export const OpsDataTypeNameSchema = Type.String({
  ref: 'OpsDataTypeName',
  pattern: '^(AWS|Custom):.*$',
  minLength: 1,
  maxLength: 100,
})

export type OpsDataTypeName = Static<typeof OpsDataTypeNameSchema>

export const OpsDataAttributeNameSchema = Type.String({
  ref: 'OpsDataAttributeName',
  minLength: 1,
  maxLength: 128,
})

export type OpsDataAttributeName = Static<typeof OpsDataAttributeNameSchema>

export const OpsAggregatorValueSchema = Type.String({
  ref: 'OpsAggregatorValue',
  minLength: 0,
  maxLength: 2048,
})

export type OpsAggregatorValue = Static<typeof OpsAggregatorValueSchema>

export const OpsAggregatorValueMapSchema = Type.Record(Type.String(), OpsAggregatorValueSchema, {
  ref: 'OpsAggregatorValueMap',
  minProperties: 0,
  maxProperties: 5,
})

export type OpsAggregatorValueMap = Static<typeof OpsAggregatorValueMapSchema>

export const OpsAggregatorListSchema = Type.Cyclic(
  {
    OpsAggregatorSchema: Type.Object(
      {
        AggregatorType: Type.Optional(
          Type.Intersect([
            OpsAggregatorTypeSchema,
            Type.Any({
              description:
                'Either a <code>Range</code> or <code>Count</code> aggregator for limiting an OpsData summary.',
            }),
          ]),
        ),
        TypeName: Type.Optional(
          Type.Intersect([
            OpsDataTypeNameSchema,
            Type.Any({ description: 'The data type name to use for viewing counts of OpsData.' }),
          ]),
        ),
        AttributeName: Type.Optional(
          Type.Intersect([
            OpsDataAttributeNameSchema,
            Type.Any({
              description:
                'The name of an OpsData attribute on which to limit the count of OpsData.',
            }),
          ]),
        ),
        Values: Type.Optional(
          Type.Intersect([
            OpsAggregatorValueMapSchema,
            Type.Any({ description: 'The aggregator value.' }),
          ]),
        ),
        Filters: Type.Optional(
          Type.Intersect([
            OpsFilterListSchema,
            Type.Any({ description: 'The aggregator filters.' }),
          ]),
        ),
        Aggregators: Type.Optional(
          Type.Intersect([
            Type.Ref('OpsAggregatorListSchema'),
            Type.Any({ description: 'A nested aggregator for viewing counts of OpsData.' }),
          ]),
        ),
      },
      {
        description:
          'One or more aggregators for viewing counts of OpsData using different dimensions such as <code>Source</code>, <code>CreatedTime</code>, or <code>Source and CreatedTime</code>, to name a few.',
      },
    ),
    OpsAggregatorListSchema: Type.Array(Type.Ref('OpsAggregatorSchema'), {
      minItems: 1,
      maxItems: 12,
    }),
  },
  'OpsAggregatorListSchema',
  { ref: 'OpsAggregatorList' },
)

export type OpsAggregatorList = Static<typeof OpsAggregatorListSchema>

export const OpsAggregatorSchema = Type.Cyclic(
  {
    OpsAggregatorListSchema: Type.Array(Type.Ref('OpsAggregatorSchema'), {
      minItems: 1,
      maxItems: 12,
    }),
    OpsAggregatorSchema: Type.Object(
      {
        AggregatorType: Type.Optional(
          Type.Intersect([
            OpsAggregatorTypeSchema,
            Type.Any({
              description:
                'Either a <code>Range</code> or <code>Count</code> aggregator for limiting an OpsData summary.',
            }),
          ]),
        ),
        TypeName: Type.Optional(
          Type.Intersect([
            OpsDataTypeNameSchema,
            Type.Any({ description: 'The data type name to use for viewing counts of OpsData.' }),
          ]),
        ),
        AttributeName: Type.Optional(
          Type.Intersect([
            OpsDataAttributeNameSchema,
            Type.Any({
              description:
                'The name of an OpsData attribute on which to limit the count of OpsData.',
            }),
          ]),
        ),
        Values: Type.Optional(
          Type.Intersect([
            OpsAggregatorValueMapSchema,
            Type.Any({ description: 'The aggregator value.' }),
          ]),
        ),
        Filters: Type.Optional(
          Type.Intersect([
            OpsFilterListSchema,
            Type.Any({ description: 'The aggregator filters.' }),
          ]),
        ),
        Aggregators: Type.Optional(
          Type.Intersect([
            Type.Ref('OpsAggregatorListSchema'),
            Type.Any({ description: 'A nested aggregator for viewing counts of OpsData.' }),
          ]),
        ),
      },
      {
        description:
          'One or more aggregators for viewing counts of OpsData using different dimensions such as <code>Source</code>, <code>CreatedTime</code>, or <code>Source and CreatedTime</code>, to name a few.',
      },
    ),
  },
  'OpsAggregatorSchema',
  { ref: 'OpsAggregator' },
)

export type OpsAggregator = Static<typeof OpsAggregatorSchema>

export const OpsResultAttributeSchema = Type.Object(
  {
    TypeName: Type.Intersect([
      OpsDataTypeNameSchema,
      Type.Any({
        description:
          'Name of the data type. Valid value: <code>AWS:OpsItem</code>, <code>AWS:EC2InstanceInformation</code>, <code>AWS:OpsItemTrendline</code>, or <code>AWS:ComplianceSummary</code>.',
      }),
    ]),
  },
  { ref: 'OpsResultAttribute', description: 'The OpsItem data type to return.' },
)

export type OpsResultAttribute = Static<typeof OpsResultAttributeSchema>

export const OpsResultAttributeListSchema = Type.Array(OpsResultAttributeSchema, {
  ref: 'OpsResultAttributeList',
  minItems: 1,
})

export type OpsResultAttributeList = Static<typeof OpsResultAttributeListSchema>

export const GetOpsSummaryRequestSchema = Type.Object(
  {
    SyncName: Type.Optional(
      Type.Intersect([
        ResourceDataSyncNameSchema,
        Type.Any({ description: 'Specify the name of a resource data sync to get.' }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        OpsFilterListSchema,
        Type.Any({ description: 'Optional filters used to scope down the returned OpsData. ' }),
      ]),
    ),
    Aggregators: Type.Optional(
      Type.Intersect([
        OpsAggregatorListSchema,
        Type.Any({
          description:
            'Optional aggregators that return counts of OpsData based on one or more expressions.',
        }),
      ]),
    ),
    ResultAttributes: Type.Optional(
      Type.Intersect([
        OpsResultAttributeListSchema,
        Type.Any({ description: 'The OpsData data type to return.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'A token to start the list. Use this token to get the next set of results. ',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'GetOpsSummaryRequest' },
)

export type GetOpsSummaryRequest = Static<typeof GetOpsSummaryRequestSchema>

export const PSParameterValueSchema = Type.String({ ref: 'PSParameterValue' })

export type PSParameterValue = Static<typeof PSParameterValueSchema>

export const PSParameterSelectorSchema = Type.String({
  ref: 'PSParameterSelector',
  minLength: 0,
  maxLength: 128,
})

export type PSParameterSelector = Static<typeof PSParameterSelectorSchema>

export const ParameterSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        PSParameterNameSchema,
        Type.Any({ description: 'The name of the parameter.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        ParameterTypeSchema,
        Type.Any({
          description:
            '<p>The type of parameter. Valid values include the following: <code>String</code>, <code>StringList</code>, and <code>SecureString</code>.</p> <note> <p>If type is <code>StringList</code>, the system returns a comma-separated string with no spaces between commas in the <code>Value</code> field.</p> </note>',
        }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        PSParameterValueSchema,
        Type.Any({
          description:
            '<p>The parameter value.</p> <note> <p>If type is <code>StringList</code>, the system returns a comma-separated string with no spaces between commas in the <code>Value</code> field.</p> </note>',
        }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([
        PSParameterVersionSchema,
        Type.Any({ description: 'The parameter version.' }),
      ]),
    ),
    Selector: Type.Optional(
      Type.Intersect([
        PSParameterSelectorSchema,
        Type.Any({
          description:
            '<p>Either the version number or the label used to retrieve the parameter value. Specify selectors by using one of the following formats:</p> <p>parameter_name:version</p> <p>parameter_name:label</p>',
        }),
      ]),
    ),
    SourceResult: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Applies to parameters that reference information in other Amazon Web Services services. <code>SourceResult</code> is the raw result or response from the source.',
        }),
      ]),
    ),
    LastModifiedDate: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            'Date the parameter was last changed or updated and the parameter version was created.',
        }),
      ]),
    ),
    ARN: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the parameter.' }),
      ]),
    ),
    DataType: Type.Optional(
      Type.Intersect([
        ParameterDataTypeSchema,
        Type.Any({
          description:
            'The data type of the parameter, such as <code>text</code> or <code>aws:ec2:image</code>. The default is <code>text</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'Parameter',
    description: 'An Amazon Web Services Systems Manager parameter in Parameter Store.',
  },
)

export type Parameter = Static<typeof ParameterSchema>

export const GetParameterResultSchema = Type.Object(
  {
    Parameter: Type.Optional(
      Type.Intersect([
        ParameterSchema,
        Type.Any({ description: 'Information about a parameter.' }),
      ]),
    ),
  },
  { ref: 'GetParameterResult' },
)

export type GetParameterResult = Static<typeof GetParameterResultSchema>

export const GetParameterRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      PSParameterNameSchema,
      Type.Any({
        description:
          '<p>The name of the parameter you want to query.</p> <p>To query by parameter label, use <code>"Name": "name:label"</code>. To query by parameter version, use <code>"Name": "name:version"</code>.</p>',
      }),
    ]),
    WithDecryption: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Return decrypted values for secure string parameters. This flag is ignored for <code>String</code> and <code>StringList</code> parameter types.',
        }),
      ]),
    ),
  },
  { ref: 'GetParameterRequest' },
)

export type GetParameterRequest = Static<typeof GetParameterRequestSchema>

export const InvalidKeyIdSchema = Type.Any({ ref: 'InvalidKeyId' })

export type InvalidKeyId = Static<typeof InvalidKeyIdSchema>

export const ParameterVersionNotFoundSchema = Type.Any({ ref: 'ParameterVersionNotFound' })

export type ParameterVersionNotFound = Static<typeof ParameterVersionNotFoundSchema>

export const ParameterLabelSchema = Type.String({
  ref: 'ParameterLabel',
  minLength: 1,
  maxLength: 100,
})

export type ParameterLabel = Static<typeof ParameterLabelSchema>

export const ParameterLabelListSchema = Type.Array(ParameterLabelSchema, {
  ref: 'ParameterLabelList',
  minItems: 1,
  maxItems: 10,
})

export type ParameterLabelList = Static<typeof ParameterLabelListSchema>

export const ParameterHistorySchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        PSParameterNameSchema,
        Type.Any({ description: 'The name of the parameter.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        ParameterTypeSchema,
        Type.Any({ description: 'The type of parameter used.' }),
      ]),
    ),
    KeyId: Type.Optional(
      Type.Intersect([
        ParameterKeyIdSchema,
        Type.Any({ description: 'The ID of the query key used for this parameter.' }),
      ]),
    ),
    LastModifiedDate: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'Date the parameter was last changed or updated.' }),
      ]),
    ),
    LastModifiedUser: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Amazon Resource Name (ARN) of the Amazon Web Services user who last changed the parameter.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        ParameterDescriptionSchema,
        Type.Any({ description: 'Information about the parameter.' }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([PSParameterValueSchema, Type.Any({ description: 'The parameter value.' })]),
    ),
    AllowedPattern: Type.Optional(
      Type.Intersect([
        AllowedPatternSchema,
        Type.Any({
          description:
            '<p>Parameter names can include the following letters and symbols.</p> <p>a-zA-Z0-9_.-</p>',
        }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([
        PSParameterVersionSchema,
        Type.Any({ description: 'The parameter version.' }),
      ]),
    ),
    Labels: Type.Optional(
      Type.Intersect([
        ParameterLabelListSchema,
        Type.Any({ description: 'Labels assigned to the parameter version.' }),
      ]),
    ),
    Tier: Type.Optional(
      Type.Intersect([ParameterTierSchema, Type.Any({ description: 'The parameter tier.' })]),
    ),
    Policies: Type.Optional(
      Type.Intersect([
        ParameterPolicyListSchema,
        Type.Any({
          description:
            '<p>Information about the policies assigned to a parameter.</p> <p> <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-policies.html">Assigning parameter policies</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
        }),
      ]),
    ),
    DataType: Type.Optional(
      Type.Intersect([
        ParameterDataTypeSchema,
        Type.Any({
          description:
            'The data type of the parameter, such as <code>text</code> or <code>aws:ec2:image</code>. The default is <code>text</code>.',
        }),
      ]),
    ),
  },
  { ref: 'ParameterHistory', description: 'Information about parameter usage.' },
)

export type ParameterHistory = Static<typeof ParameterHistorySchema>

export const ParameterHistoryListSchema = Type.Array(ParameterHistorySchema, {
  ref: 'ParameterHistoryList',
})

export type ParameterHistoryList = Static<typeof ParameterHistoryListSchema>

export const GetParameterHistoryResultSchema = Type.Object(
  {
    Parameters: Type.Optional(
      Type.Intersect([
        ParameterHistoryListSchema,
        Type.Any({ description: 'A list of parameters returned by the request.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        }),
      ]),
    ),
  },
  { ref: 'GetParameterHistoryResult' },
)

export type GetParameterHistoryResult = Static<typeof GetParameterHistoryResultSchema>

export const GetParameterHistoryRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      PSParameterNameSchema,
      Type.Any({ description: 'The name of the parameter for which you want to review history.' }),
    ]),
    WithDecryption: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Return decrypted values for secure string parameters. This flag is ignored for <code>String</code> and <code>StringList</code> parameter types.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
  },
  { ref: 'GetParameterHistoryRequest' },
)

export type GetParameterHistoryRequest = Static<typeof GetParameterHistoryRequestSchema>

export const ParameterListSchema = Type.Array(ParameterSchema, { ref: 'ParameterList' })

export type ParameterList = Static<typeof ParameterListSchema>

export const GetParametersResultSchema = Type.Object(
  {
    Parameters: Type.Optional(
      Type.Intersect([
        ParameterListSchema,
        Type.Any({ description: 'A list of details for a parameter.' }),
      ]),
    ),
    InvalidParameters: Type.Optional(
      Type.Intersect([
        ParameterNameListSchema,
        Type.Any({
          description:
            "A list of parameters that aren't formatted correctly or don't run during an execution.",
        }),
      ]),
    ),
  },
  { ref: 'GetParametersResult' },
)

export type GetParametersResult = Static<typeof GetParametersResultSchema>

export const GetParametersRequestSchema = Type.Object(
  {
    Names: Type.Intersect([
      ParameterNameListSchema,
      Type.Any({
        description:
          '<p>Names of the parameters for which you want to query information.</p> <p>To query by parameter label, use <code>"Name": "name:label"</code>. To query by parameter version, use <code>"Name": "name:version"</code>.</p>',
      }),
    ]),
    WithDecryption: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Return decrypted secure string value. Return decrypted values for secure string parameters. This flag is ignored for <code>String</code> and <code>StringList</code> parameter types.',
        }),
      ]),
    ),
  },
  { ref: 'GetParametersRequest' },
)

export type GetParametersRequest = Static<typeof GetParametersRequestSchema>

export const GetParametersByPathResultSchema = Type.Object(
  {
    Parameters: Type.Optional(
      Type.Intersect([
        ParameterListSchema,
        Type.Any({ description: 'A list of parameters found in the specified hierarchy.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. Use this token to get the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'GetParametersByPathResult' },
)

export type GetParametersByPathResult = Static<typeof GetParametersByPathResultSchema>

export const GetParametersByPathMaxResultsSchema = Type.Integer({
  ref: 'GetParametersByPathMaxResults',
  minimum: 1,
  maximum: 10,
})

export type GetParametersByPathMaxResults = Static<typeof GetParametersByPathMaxResultsSchema>

export const GetParametersByPathRequestSchema = Type.Object(
  {
    Path: Type.Intersect([
      PSParameterNameSchema,
      Type.Any({
        description:
          "The hierarchy for the parameter. Hierarchies start with a forward slash (/). The hierarchy is the parameter name except the last part of the parameter. For the API call to succeed, the last part of the parameter name can't be in the path. A parameter name hierarchy can have a maximum of 15 levels. Here is an example of a hierarchy: <code>/Finance/Prod/IAD/WinServ2016/license33 </code> ",
      }),
    ]),
    Recursive: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Retrieve all parameters within a hierarchy.</p> <important> <p>If a user has access to a path, then the user can access all levels of that path. For example, if a user has permission to access path <code>/a</code>, then the user can also access <code>/a/b</code>. Even if a user has explicitly been denied access in IAM for parameter <code>/a/b</code>, they can still call the GetParametersByPath API operation recursively for <code>/a</code> and view <code>/a/b</code>.</p> </important>',
        }),
      ]),
    ),
    ParameterFilters: Type.Optional(
      Type.Intersect([
        ParameterStringFilterListSchema,
        Type.Any({
          description:
            "<p>Filters to limit the request results.</p> <note> <p>The following <code>Key</code> values are supported for <code>GetParametersByPath</code>: <code>Type</code>, <code>KeyId</code>, and <code>Label</code>.</p> <p>The following <code>Key</code> values aren't supported for <code>GetParametersByPath</code>: <code>tag</code>, <code>DataType</code>, <code>Name</code>, <code>Path</code>, and <code>Tier</code>.</p> </note>",
        }),
      ]),
    ),
    WithDecryption: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Retrieve all parameters in a hierarchy with their value decrypted.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        GetParametersByPathMaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'A token to start the list. Use this token to get the next set of results. ',
        }),
      ]),
    ),
  },
  { ref: 'GetParametersByPathRequest' },
)

export type GetParametersByPathRequest = Static<typeof GetParametersByPathRequestSchema>

export const PatchGroupListSchema = Type.Array(PatchGroupSchema, { ref: 'PatchGroupList' })

export type PatchGroupList = Static<typeof PatchGroupListSchema>

export const GetPatchBaselineResultSchema = Type.Object(
  {
    BaselineId: Type.Optional(
      Type.Intersect([
        BaselineIdSchema,
        Type.Any({ description: 'The ID of the retrieved patch baseline.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        BaselineNameSchema,
        Type.Any({ description: 'The name of the patch baseline.' }),
      ]),
    ),
    OperatingSystem: Type.Optional(
      Type.Intersect([
        OperatingSystemSchema,
        Type.Any({ description: 'Returns the operating system specified for the patch baseline.' }),
      ]),
    ),
    GlobalFilters: Type.Optional(
      Type.Intersect([
        PatchFilterGroupSchema,
        Type.Any({
          description: 'A set of global filters used to exclude patches from the baseline.',
        }),
      ]),
    ),
    ApprovalRules: Type.Optional(
      Type.Intersect([
        PatchRuleGroupSchema,
        Type.Any({ description: 'A set of rules used to include patches in the baseline.' }),
      ]),
    ),
    ApprovedPatches: Type.Optional(
      Type.Intersect([
        PatchIdListSchema,
        Type.Any({ description: 'A list of explicitly approved patches for the baseline.' }),
      ]),
    ),
    ApprovedPatchesComplianceLevel: Type.Optional(
      Type.Intersect([
        PatchComplianceLevelSchema,
        Type.Any({
          description:
            'Returns the specified compliance severity level for approved patches in the patch baseline.',
        }),
      ]),
    ),
    ApprovedPatchesEnableNonSecurity: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether the list of approved patches includes non-security updates that should be applied to the managed nodes. The default value is <code>false</code>. Applies to Linux managed nodes only.',
        }),
      ]),
    ),
    RejectedPatches: Type.Optional(
      Type.Intersect([
        PatchIdListSchema,
        Type.Any({ description: 'A list of explicitly rejected patches for the baseline.' }),
      ]),
    ),
    RejectedPatchesAction: Type.Optional(
      Type.Intersect([
        PatchActionSchema,
        Type.Any({
          description:
            'The action specified to take on patches included in the <code>RejectedPatches</code> list. A patch can be allowed only if it is a dependency of another package, or blocked entirely along with packages that include it as a dependency.',
        }),
      ]),
    ),
    PatchGroups: Type.Optional(
      Type.Intersect([
        PatchGroupListSchema,
        Type.Any({ description: 'Patch groups included in the patch baseline.' }),
      ]),
    ),
    CreatedDate: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date the patch baseline was created.' }),
      ]),
    ),
    ModifiedDate: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date the patch baseline was last modified.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        BaselineDescriptionSchema,
        Type.Any({ description: 'A description of the patch baseline.' }),
      ]),
    ),
    Sources: Type.Optional(
      Type.Intersect([
        PatchSourceListSchema,
        Type.Any({
          description:
            'Information about the patches to use to update the managed nodes, including target operating systems and source repositories. Applies to Linux managed nodes only.',
        }),
      ]),
    ),
  },
  { ref: 'GetPatchBaselineResult' },
)

export type GetPatchBaselineResult = Static<typeof GetPatchBaselineResultSchema>

export const GetPatchBaselineRequestSchema = Type.Object(
  {
    BaselineId: Type.Intersect([
      BaselineIdSchema,
      Type.Any({
        description:
          '<p>The ID of the patch baseline to retrieve.</p> <note> <p>To retrieve information about an Amazon Web Services managed patch baseline, specify the full Amazon Resource Name (ARN) of the baseline. For example, for the baseline <code>AWS-AmazonLinuxDefaultPatchBaseline</code>, specify <code>arn:aws:ssm:us-east-2:733109147000:patchbaseline/pb-0e392de35e7c563b7</code> instead of <code>pb-0e392de35e7c563b7</code>.</p> </note>',
      }),
    ]),
  },
  { ref: 'GetPatchBaselineRequest' },
)

export type GetPatchBaselineRequest = Static<typeof GetPatchBaselineRequestSchema>

export const GetPatchBaselineForPatchGroupResultSchema = Type.Object(
  {
    BaselineId: Type.Optional(
      Type.Intersect([
        BaselineIdSchema,
        Type.Any({
          description: 'The ID of the patch baseline that should be used for the patch group.',
        }),
      ]),
    ),
    PatchGroup: Type.Optional(
      Type.Intersect([PatchGroupSchema, Type.Any({ description: 'The name of the patch group.' })]),
    ),
    OperatingSystem: Type.Optional(
      Type.Intersect([
        OperatingSystemSchema,
        Type.Any({
          description:
            'The operating system rule specified for patch groups using the patch baseline.',
        }),
      ]),
    ),
  },
  { ref: 'GetPatchBaselineForPatchGroupResult' },
)

export type GetPatchBaselineForPatchGroupResult = Static<
  typeof GetPatchBaselineForPatchGroupResultSchema
>

export const GetPatchBaselineForPatchGroupRequestSchema = Type.Object(
  {
    PatchGroup: Type.Intersect([
      PatchGroupSchema,
      Type.Any({
        description: 'The name of the patch group whose patch baseline should be retrieved.',
      }),
    ]),
    OperatingSystem: Type.Optional(
      Type.Intersect([
        OperatingSystemSchema,
        Type.Any({
          description:
            'Returns the operating system rule specified for patch groups using the patch baseline.',
        }),
      ]),
    ),
  },
  { ref: 'GetPatchBaselineForPatchGroupRequest' },
)

export type GetPatchBaselineForPatchGroupRequest = Static<
  typeof GetPatchBaselineForPatchGroupRequestSchema
>

export const PolicySchema = Type.String({ ref: 'Policy', pattern: '\\S+' })

export type Policy = Static<typeof PolicySchema>

export const GetResourcePoliciesResponseEntrySchema = Type.Object(
  {
    PolicyId: Type.Optional(
      Type.Intersect([PolicyIdSchema, Type.Any({ description: 'A policy ID.' })]),
    ),
    PolicyHash: Type.Optional(
      Type.Intersect([
        PolicyHashSchema,
        Type.Any({
          description:
            'ID of the current policy version. The hash helps to prevent a situation where multiple users attempt to overwrite a policy. You must provide this hash when updating or deleting a policy.',
        }),
      ]),
    ),
    Policy: Type.Optional(
      Type.Intersect([
        PolicySchema,
        Type.Any({
          description:
            'A resource policy helps you to define the IAM entity (for example, an Amazon Web Services account) that can manage your Systems Manager resources. Currently, <code>OpsItemGroup</code> is the only resource that supports Systems Manager resource policies. The resource policy for <code>OpsItemGroup</code> enables Amazon Web Services accounts to view and interact with OpsCenter operational work items (OpsItems).',
        }),
      ]),
    ),
  },
  {
    ref: 'GetResourcePoliciesResponseEntry',
    description:
      'A resource policy helps you to define the IAM entity (for example, an Amazon Web Services account) that can manage your Systems Manager resources. Currently, <code>OpsItemGroup</code> is the only resource that supports Systems Manager resource policies. The resource policy for <code>OpsItemGroup</code> enables Amazon Web Services accounts to view and interact with OpsCenter operational work items (OpsItems).',
  },
)

export type GetResourcePoliciesResponseEntry = Static<typeof GetResourcePoliciesResponseEntrySchema>

export const GetResourcePoliciesResponseEntriesSchema = Type.Array(
  GetResourcePoliciesResponseEntrySchema,
  { ref: 'GetResourcePoliciesResponseEntries' },
)

export type GetResourcePoliciesResponseEntries = Static<
  typeof GetResourcePoliciesResponseEntriesSchema
>

export const GetResourcePoliciesResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. Use this token to get the next set of results.',
        }),
      ]),
    ),
    Policies: Type.Optional(
      Type.Intersect([
        GetResourcePoliciesResponseEntriesSchema,
        Type.Any({ description: 'An array of the <code>Policy</code> object.' }),
      ]),
    ),
  },
  { ref: 'GetResourcePoliciesResponse' },
)

export type GetResourcePoliciesResponse = Static<typeof GetResourcePoliciesResponseSchema>

export const ResourcePolicyMaxResultsSchema = Type.Integer({
  ref: 'ResourcePolicyMaxResults',
  minimum: 1,
  maximum: 50,
})

export type ResourcePolicyMaxResults = Static<typeof ResourcePolicyMaxResultsSchema>

export const GetResourcePoliciesRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ResourceArnStringSchema,
      Type.Any({
        description:
          'Amazon Resource Name (ARN) of the resource to which the policies are attached.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'A token to start the list. Use this token to get the next set of results.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        ResourcePolicyMaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'GetResourcePoliciesRequest' },
)

export type GetResourcePoliciesRequest = Static<typeof GetResourcePoliciesRequestSchema>

export const ServiceSettingIdSchema = Type.String({
  ref: 'ServiceSettingId',
  minLength: 1,
  maxLength: 1000,
})

export type ServiceSettingId = Static<typeof ServiceSettingIdSchema>

export const ServiceSettingValueSchema = Type.String({
  ref: 'ServiceSettingValue',
  minLength: 1,
  maxLength: 4096,
})

export type ServiceSettingValue = Static<typeof ServiceSettingValueSchema>

export const ServiceSettingSchema = Type.Object(
  {
    SettingId: Type.Optional(
      Type.Intersect([
        ServiceSettingIdSchema,
        Type.Any({ description: 'The ID of the service setting.' }),
      ]),
    ),
    SettingValue: Type.Optional(
      Type.Intersect([
        ServiceSettingValueSchema,
        Type.Any({ description: 'The value of the service setting.' }),
      ]),
    ),
    LastModifiedDate: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The last time the service setting was modified.' }),
      ]),
    ),
    LastModifiedUser: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ARN of the last modified user. This field is populated only if the setting value was overwritten.',
        }),
      ]),
    ),
    ARN: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the service setting.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The status of the service setting. The value can be Default, Customized or PendingUpdate.</p> <ul> <li> <p>Default: The current setting uses a default value provisioned by the Amazon Web Services service team.</p> </li> <li> <p>Customized: The current setting use a custom value specified by the customer.</p> </li> <li> <p>PendingUpdate: The current setting uses a default or custom value, but a setting change request is pending approval.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'ServiceSetting',
    description:
      '<p>The service setting data structure.</p> <p> <code>ServiceSetting</code> is an account-level setting for an Amazon Web Services service. This setting defines how a user interacts with or uses a service or a feature of a service. For example, if an Amazon Web Services service charges money to the account based on feature or service usage, then the Amazon Web Services service team might create a default setting of "false". This means the user can\'t use this feature unless they change the setting to "true" and intentionally opt in for a paid feature.</p> <p>Services map a <code>SettingId</code> object to a setting value. Amazon Web Services services teams define the default value for a <code>SettingId</code>. You can\'t create a new <code>SettingId</code>, but you can overwrite the default value if you have the <code>ssm:UpdateServiceSetting</code> permission for the setting. Use the <a>UpdateServiceSetting</a> API operation to change the default setting. Or, use the <a>ResetServiceSetting</a> to change the value back to the original value defined by the Amazon Web Services service team.</p>',
  },
)

export type ServiceSetting = Static<typeof ServiceSettingSchema>

export const GetServiceSettingResultSchema = Type.Object(
  {
    ServiceSetting: Type.Optional(
      Type.Intersect([
        ServiceSettingSchema,
        Type.Any({ description: 'The query result of the current service setting.' }),
      ]),
    ),
  },
  {
    ref: 'GetServiceSettingResult',
    description: 'The query result body of the GetServiceSetting API operation.',
  },
)

export type GetServiceSettingResult = Static<typeof GetServiceSettingResultSchema>

export const GetServiceSettingRequestSchema = Type.Object(
  {
    SettingId: Type.Intersect([
      ServiceSettingIdSchema,
      Type.Any({
        description:
          '<p>The ID of the service setting to get. The setting ID can be one of the following.</p> <ul> <li> <p> <code>/ssm/managed-instance/default-ec2-instance-management-role</code> </p> </li> <li> <p> <code>/ssm/automation/customer-script-log-destination</code> </p> </li> <li> <p> <code>/ssm/automation/customer-script-log-group-name</code> </p> </li> <li> <p> <code>/ssm/documents/console/public-sharing-permission</code> </p> </li> <li> <p> <code>/ssm/managed-instance/activation-tier</code> </p> </li> <li> <p> <code>/ssm/opsinsights/opscenter</code> </p> </li> <li> <p> <code>/ssm/parameter-store/default-parameter-tier</code> </p> </li> <li> <p> <code>/ssm/parameter-store/high-throughput-enabled</code> </p> </li> </ul>',
      }),
    ]),
  },
  {
    ref: 'GetServiceSettingRequest',
    description: 'The request body of the GetServiceSetting API operation.',
  },
)

export type GetServiceSettingRequest = Static<typeof GetServiceSettingRequestSchema>

export const ServiceSettingNotFoundSchema = Type.Any({ ref: 'ServiceSettingNotFound' })

export type ServiceSettingNotFound = Static<typeof ServiceSettingNotFoundSchema>

export const LabelParameterVersionResultSchema = Type.Object(
  {
    InvalidLabels: Type.Optional(
      Type.Intersect([
        ParameterLabelListSchema,
        Type.Any({
          description:
            'The label doesn\'t meet the requirements. For information about parameter label requirements, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-labels.html">Labeling parameters</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
        }),
      ]),
    ),
    ParameterVersion: Type.Optional(
      Type.Intersect([
        PSParameterVersionSchema,
        Type.Any({ description: 'The version of the parameter that has been labeled.' }),
      ]),
    ),
  },
  { ref: 'LabelParameterVersionResult' },
)

export type LabelParameterVersionResult = Static<typeof LabelParameterVersionResultSchema>

export const LabelParameterVersionRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      PSParameterNameSchema,
      Type.Any({
        description: 'The parameter name on which you want to attach one or more labels.',
      }),
    ]),
    ParameterVersion: Type.Optional(
      Type.Intersect([
        PSParameterVersionSchema,
        Type.Any({
          description:
            'The specific version of the parameter on which you want to attach one or more labels. If no version is specified, the system attaches the label to the latest version.',
        }),
      ]),
    ),
    Labels: Type.Intersect([
      ParameterLabelListSchema,
      Type.Any({ description: 'One or more labels to attach to the specified parameter version.' }),
    ]),
  },
  { ref: 'LabelParameterVersionRequest' },
)

export type LabelParameterVersionRequest = Static<typeof LabelParameterVersionRequestSchema>

export const ParameterVersionLabelLimitExceededSchema = Type.Any({
  ref: 'ParameterVersionLabelLimitExceeded',
})

export type ParameterVersionLabelLimitExceeded = Static<
  typeof ParameterVersionLabelLimitExceededSchema
>

export const AssociationVersionInfoSchema = Type.Object(
  {
    AssociationId: Type.Optional(
      Type.Intersect([
        AssociationIdSchema,
        Type.Any({ description: 'The ID created by the system when the association was created.' }),
      ]),
    ),
    AssociationVersion: Type.Optional(
      Type.Intersect([
        AssociationVersionSchema,
        Type.Any({ description: 'The association version.' }),
      ]),
    ),
    CreatedDate: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date the association version was created.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        DocumentARNSchema,
        Type.Any({ description: 'The name specified when the association was created.' }),
      ]),
    ),
    DocumentVersion: Type.Optional(
      Type.Intersect([
        DocumentVersionSchema,
        Type.Any({
          description:
            'The version of an Amazon Web Services Systems Manager document (SSM document) used when the association version was created.',
        }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        ParametersSchema,
        Type.Any({ description: 'Parameters specified when the association version was created.' }),
      ]),
    ),
    Targets: Type.Optional(
      Type.Intersect([
        TargetsSchema,
        Type.Any({
          description:
            'The targets specified for the association when the association version was created. ',
        }),
      ]),
    ),
    ScheduleExpression: Type.Optional(
      Type.Intersect([
        ScheduleExpressionSchema,
        Type.Any({
          description:
            'The cron or rate schedule specified for the association when the association version was created.',
        }),
      ]),
    ),
    OutputLocation: Type.Optional(
      Type.Intersect([
        InstanceAssociationOutputLocationSchema,
        Type.Any({
          description:
            'The location in Amazon S3 specified for the association when the association version was created.',
        }),
      ]),
    ),
    AssociationName: Type.Optional(
      Type.Intersect([
        AssociationNameSchema,
        Type.Any({
          description:
            'The name specified for the association version when the association version was created.',
        }),
      ]),
    ),
    MaxErrors: Type.Optional(
      Type.Intersect([
        MaxErrorsSchema,
        Type.Any({
          description:
            "<p>The number of errors that are allowed before the system stops sending requests to run the association on additional targets. You can specify either an absolute number of errors, for example 10, or a percentage of the target set, for example 10%. If you specify 3, for example, the system stops sending requests when the fourth error is received. If you specify 0, then the system stops sending requests after the first error is returned. If you run an association on 50 managed nodes and set <code>MaxError</code> to 10%, then the system stops sending the request when the sixth error is received.</p> <p>Executions that are already running an association when <code>MaxErrors</code> is reached are allowed to complete, but some of these executions may fail as well. If you need to ensure that there won't be more than max-errors failed executions, set <code>MaxConcurrency</code> to 1 so that executions proceed one at a time.</p>",
        }),
      ]),
    ),
    MaxConcurrency: Type.Optional(
      Type.Intersect([
        MaxConcurrencySchema,
        Type.Any({
          description:
            '<p>The maximum number of targets allowed to run the association at the same time. You can specify a number, for example 10, or a percentage of the target set, for example 10%. The default value is 100%, which means all targets run the association at the same time.</p> <p>If a new managed node starts and attempts to run an association while Systems Manager is running <code>MaxConcurrency</code> associations, the association is allowed to run. During the next association interval, the new managed node will process its association within the limit specified for <code>MaxConcurrency</code>.</p>',
        }),
      ]),
    ),
    ComplianceSeverity: Type.Optional(
      Type.Intersect([
        AssociationComplianceSeveritySchema,
        Type.Any({ description: 'The severity level that is assigned to the association.' }),
      ]),
    ),
    SyncCompliance: Type.Optional(
      Type.Intersect([
        AssociationSyncComplianceSchema,
        Type.Any({
          description:
            "<p>The mode for generating association compliance. You can specify <code>AUTO</code> or <code>MANUAL</code>. In <code>AUTO</code> mode, the system uses the status of the association execution to determine the compliance status. If the association execution runs successfully, then the association is <code>COMPLIANT</code>. If the association execution doesn't run successfully, the association is <code>NON-COMPLIANT</code>.</p> <p>In <code>MANUAL</code> mode, you must specify the <code>AssociationId</code> as a parameter for the <a>PutComplianceItems</a> API operation. In this case, compliance data isn't managed by State Manager, a capability of Amazon Web Services Systems Manager. It is managed by your direct call to the <a>PutComplianceItems</a> API operation.</p> <p>By default, all associations use <code>AUTO</code> mode.</p>",
        }),
      ]),
    ),
    ApplyOnlyAtCronInterval: Type.Optional(
      Type.Intersect([
        ApplyOnlyAtCronIntervalSchema,
        Type.Any({
          description:
            "By default, when you create a new associations, the system runs it immediately after it is created and then according to the schedule you specified. Specify this option if you don't want an association to run immediately after you create it. This parameter isn't supported for rate expressions.",
        }),
      ]),
    ),
    CalendarNames: Type.Optional(
      Type.Intersect([
        CalendarNameOrARNListSchema,
        Type.Any({
          description:
            'The names or Amazon Resource Names (ARNs) of the Change Calendar type documents your associations are gated under. The associations for this version only run when that Change Calendar is open. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-change-calendar">Amazon Web Services Systems Manager Change Calendar</a>.',
        }),
      ]),
    ),
    TargetLocations: Type.Optional(
      Type.Intersect([
        TargetLocationsSchema,
        Type.Any({
          description:
            'The combination of Amazon Web Services Regions and Amazon Web Services accounts where you wanted to run the association when this association version was created.',
        }),
      ]),
    ),
    ScheduleOffset: Type.Optional(
      Type.Intersect([
        ScheduleOffsetSchema,
        Type.Any({
          description: 'Number of days to wait after the scheduled day to run an association.',
        }),
      ]),
    ),
    TargetMaps: Type.Optional(
      Type.Intersect([
        TargetMapsSchema,
        Type.Any({
          description:
            "A key-value mapping of document parameters to target resources. Both Targets and TargetMaps can't be specified together.",
        }),
      ]),
    ),
  },
  { ref: 'AssociationVersionInfo', description: 'Information about the association version.' },
)

export type AssociationVersionInfo = Static<typeof AssociationVersionInfoSchema>

export const AssociationVersionListSchema = Type.Array(AssociationVersionInfoSchema, {
  ref: 'AssociationVersionList',
  minItems: 1,
})

export type AssociationVersionList = Static<typeof AssociationVersionListSchema>

export const ListAssociationVersionsResultSchema = Type.Object(
  {
    AssociationVersions: Type.Optional(
      Type.Intersect([
        AssociationVersionListSchema,
        Type.Any({
          description:
            'Information about all versions of the association for the specified association ID.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. Use this token to get the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListAssociationVersionsResult' },
)

export type ListAssociationVersionsResult = Static<typeof ListAssociationVersionsResultSchema>

export const ListAssociationVersionsRequestSchema = Type.Object(
  {
    AssociationId: Type.Intersect([
      AssociationIdSchema,
      Type.Any({ description: 'The association ID for which you want to view all versions.' }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'A token to start the list. Use this token to get the next set of results. ',
        }),
      ]),
    ),
  },
  { ref: 'ListAssociationVersionsRequest' },
)

export type ListAssociationVersionsRequest = Static<typeof ListAssociationVersionsRequestSchema>

export const AssociationSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        DocumentARNSchema,
        Type.Any({ description: 'The name of the SSM document.' }),
      ]),
    ),
    InstanceId: Type.Optional(
      Type.Intersect([InstanceIdSchema, Type.Any({ description: 'The managed node ID.' })]),
    ),
    AssociationId: Type.Optional(
      Type.Intersect([
        AssociationIdSchema,
        Type.Any({
          description:
            'The ID created by the system when you create an association. An association is a binding between a document and a set of targets with a schedule.',
        }),
      ]),
    ),
    AssociationVersion: Type.Optional(
      Type.Intersect([
        AssociationVersionSchema,
        Type.Any({ description: 'The association version.' }),
      ]),
    ),
    DocumentVersion: Type.Optional(
      Type.Intersect([
        DocumentVersionSchema,
        Type.Any({
          description:
            "<p>The version of the document used in the association. If you change a document version for a State Manager association, Systems Manager immediately runs the association unless you previously specifed the <code>apply-only-at-cron-interval</code> parameter.</p> <important> <p>State Manager doesn't support running associations that use a new version of a document if that document is shared from another account. State Manager always runs the <code>default</code> version of a document if shared from another account, even though the Systems Manager console shows that a new version was processed. If you want to run an association using a new version of a document shared form another account, you must set the document version to <code>default</code>.</p> </important>",
        }),
      ]),
    ),
    Targets: Type.Optional(
      Type.Intersect([
        TargetsSchema,
        Type.Any({
          description:
            'The managed nodes targeted by the request to create an association. You can target all managed nodes in an Amazon Web Services account by specifying the <code>InstanceIds</code> key with a value of <code>*</code>.',
        }),
      ]),
    ),
    LastExecutionDate: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date on which the association was last run.' }),
      ]),
    ),
    Overview: Type.Optional(
      Type.Intersect([
        AssociationOverviewSchema,
        Type.Any({ description: 'Information about the association.' }),
      ]),
    ),
    ScheduleExpression: Type.Optional(
      Type.Intersect([
        ScheduleExpressionSchema,
        Type.Any({
          description:
            'A cron expression that specifies a schedule when the association runs. The schedule runs in Coordinated Universal Time (UTC).',
        }),
      ]),
    ),
    AssociationName: Type.Optional(
      Type.Intersect([AssociationNameSchema, Type.Any({ description: 'The association name.' })]),
    ),
    ScheduleOffset: Type.Optional(
      Type.Intersect([
        ScheduleOffsetSchema,
        Type.Any({
          description: 'Number of days to wait after the scheduled day to run an association.',
        }),
      ]),
    ),
    TargetMaps: Type.Optional(
      Type.Intersect([
        TargetMapsSchema,
        Type.Any({
          description:
            "A key-value mapping of document parameters to target resources. Both Targets and TargetMaps can't be specified together.",
        }),
      ]),
    ),
  },
  {
    ref: 'Association',
    description:
      'Describes an association of a Amazon Web Services Systems Manager document (SSM document) and a managed node.',
  },
)

export type Association = Static<typeof AssociationSchema>

export const AssociationListSchema = Type.Array(AssociationSchema, { ref: 'AssociationList' })

export type AssociationList = Static<typeof AssociationListSchema>

export const ListAssociationsResultSchema = Type.Object(
  {
    Associations: Type.Optional(
      Type.Intersect([AssociationListSchema, Type.Any({ description: 'The associations.' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        }),
      ]),
    ),
  },
  { ref: 'ListAssociationsResult' },
)

export type ListAssociationsResult = Static<typeof ListAssociationsResultSchema>

export const AssociationFilterKeySchema = Type.Union(
  [
    Type.Literal('InstanceId'),
    Type.Literal('Name'),
    Type.Literal('AssociationId'),
    Type.Literal('AssociationStatusName'),
    Type.Literal('LastExecutedBefore'),
    Type.Literal('LastExecutedAfter'),
    Type.Literal('AssociationName'),
    Type.Literal('ResourceGroupName'),
  ],
  { ref: 'AssociationFilterKey' },
)

export type AssociationFilterKey = Static<typeof AssociationFilterKeySchema>

export const AssociationFilterValueSchema = Type.String({
  ref: 'AssociationFilterValue',
  minLength: 1,
})

export type AssociationFilterValue = Static<typeof AssociationFilterValueSchema>

export const AssociationFilterSchema = Type.Object(
  {
    key: Type.Intersect([
      AssociationFilterKeySchema,
      Type.Any({
        description:
          '<p>The name of the filter.</p> <note> <p> <code>InstanceId</code> has been deprecated.</p> </note>',
      }),
    ]),
    value: Type.Intersect([
      AssociationFilterValueSchema,
      Type.Any({ description: 'The filter value.' }),
    ]),
  },
  { ref: 'AssociationFilter', description: 'Describes a filter.' },
)

export type AssociationFilter = Static<typeof AssociationFilterSchema>

export const AssociationFilterListSchema = Type.Array(AssociationFilterSchema, {
  ref: 'AssociationFilterList',
  minItems: 1,
})

export type AssociationFilterList = Static<typeof AssociationFilterListSchema>

export const ListAssociationsRequestSchema = Type.Object(
  {
    AssociationFilterList: Type.Optional(
      Type.Intersect([
        AssociationFilterListSchema,
        Type.Any({
          description:
            "<p>One or more filters. Use a filter to return a more specific list of results.</p> <note> <p>Filtering associations using the <code>InstanceID</code> attribute only returns legacy associations created using the <code>InstanceID</code> attribute. Associations targeting the managed node that are part of the Target Attributes <code>ResourceGroup</code> or <code>Tags</code> aren't returned.</p> </note>",
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
  },
  { ref: 'ListAssociationsRequest' },
)

export type ListAssociationsRequest = Static<typeof ListAssociationsRequestSchema>

export const InstanceTagNameSchema = Type.String({ ref: 'InstanceTagName', maxLength: 255 })

export type InstanceTagName = Static<typeof InstanceTagNameSchema>

export const InvocationTraceOutputSchema = Type.String({
  ref: 'InvocationTraceOutput',
  maxLength: 2500,
})

export type InvocationTraceOutput = Static<typeof InvocationTraceOutputSchema>

export const CommandPluginStatusSchema = Type.Union(
  [
    Type.Literal('Pending'),
    Type.Literal('InProgress'),
    Type.Literal('Success'),
    Type.Literal('TimedOut'),
    Type.Literal('Cancelled'),
    Type.Literal('Failed'),
  ],
  { ref: 'CommandPluginStatus' },
)

export type CommandPluginStatus = Static<typeof CommandPluginStatusSchema>

export const CommandPluginOutputSchema = Type.String({
  ref: 'CommandPluginOutput',
  maxLength: 2500,
})

export type CommandPluginOutput = Static<typeof CommandPluginOutputSchema>

export const CommandPluginSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        CommandPluginNameSchema,
        Type.Any({
          description:
            'The name of the plugin. Must be one of the following: <code>aws:updateAgent</code>, <code>aws:domainjoin</code>, <code>aws:applications</code>, <code>aws:runPowerShellScript</code>, <code>aws:psmodule</code>, <code>aws:cloudWatch</code>, <code>aws:runShellScript</code>, or <code>aws:updateSSMAgent</code>. ',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        CommandPluginStatusSchema,
        Type.Any({
          description: 'The status of this plugin. You can run a document with multiple plugins.',
        }),
      ]),
    ),
    StatusDetails: Type.Optional(
      Type.Intersect([
        StatusDetailsSchema,
        Type.Any({
          description:
            "<p>A detailed status of the plugin execution. <code>StatusDetails</code> includes more information than Status because it includes states resulting from error and concurrency control parameters. StatusDetails can show different results than Status. For more information about these statuses, see <a href=\"https://docs.aws.amazon.com/systems-manager/latest/userguide/monitor-commands.html\">Understanding command statuses</a> in the <i>Amazon Web Services Systems Manager User Guide</i>. StatusDetails can be one of the following values:</p> <ul> <li> <p>Pending: The command hasn't been sent to the managed node.</p> </li> <li> <p>In Progress: The command has been sent to the managed node but hasn't reached a terminal state.</p> </li> <li> <p>Success: The execution of the command or plugin was successfully completed. This is a terminal state.</p> </li> <li> <p>Delivery Timed Out: The command wasn't delivered to the managed node before the delivery timeout expired. Delivery timeouts don't count against the parent command's <code>MaxErrors</code> limit, but they do contribute to whether the parent command status is Success or Incomplete. This is a terminal state.</p> </li> <li> <p>Execution Timed Out: Command execution started on the managed node, but the execution wasn't complete before the execution timeout expired. Execution timeouts count against the <code>MaxErrors</code> limit of the parent command. This is a terminal state.</p> </li> <li> <p>Failed: The command wasn't successful on the managed node. For a plugin, this indicates that the result code wasn't zero. For a command invocation, this indicates that the result code for one or more plugins wasn't zero. Invocation failures count against the MaxErrors limit of the parent command. This is a terminal state.</p> </li> <li> <p>Cancelled: The command was terminated before it was completed. This is a terminal state.</p> </li> <li> <p>Undeliverable: The command can't be delivered to the managed node. The managed node might not exist, or it might not be responding. Undeliverable invocations don't count against the parent command's MaxErrors limit, and they don't contribute to whether the parent command status is Success or Incomplete. This is a terminal state.</p> </li> <li> <p>Terminated: The parent command exceeded its MaxErrors limit and subsequent command invocations were canceled by the system. This is a terminal state.</p> </li> </ul>",
        }),
      ]),
    ),
    ResponseCode: Type.Optional(
      Type.Intersect([
        ResponseCodeSchema,
        Type.Any({ description: 'A numeric response code generated after running the plugin. ' }),
      ]),
    ),
    ResponseStartDateTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The time the plugin started running. ' }),
      ]),
    ),
    ResponseFinishDateTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            'The time the plugin stopped running. Could stop prematurely if, for example, a cancel command was sent. ',
        }),
      ]),
    ),
    Output: Type.Optional(
      Type.Intersect([
        CommandPluginOutputSchema,
        Type.Any({ description: 'Output of the plugin execution.' }),
      ]),
    ),
    StandardOutputUrl: Type.Optional(
      Type.Intersect([
        UrlSchema,
        Type.Any({
          description:
            "The URL for the complete text written by the plugin to stdout in Amazon S3. If the S3 bucket for the command wasn't specified, then this string is empty.",
        }),
      ]),
    ),
    StandardErrorUrl: Type.Optional(
      Type.Intersect([
        UrlSchema,
        Type.Any({
          description:
            "The URL for the complete text written by the plugin to stderr. If execution isn't yet complete, then this string is empty.",
        }),
      ]),
    ),
    OutputS3Region: Type.Optional(
      Type.Intersect([
        S3RegionSchema,
        Type.Any({
          description:
            '(Deprecated) You can no longer specify this parameter. The system ignores it. Instead, Amazon Web Services Systems Manager automatically determines the S3 bucket region.',
        }),
      ]),
    ),
    OutputS3BucketName: Type.Optional(
      Type.Intersect([
        S3BucketNameSchema,
        Type.Any({
          description:
            '<p>The S3 bucket where the responses to the command executions should be stored. This was requested when issuing the command. For example, in the following response:</p> <p> <code>doc-example-bucket/ab19cb99-a030-46dd-9dfc-8eSAMPLEPre-Fix/i-02573cafcfEXAMPLE/awsrunShellScript</code> </p> <p> <code>doc-example-bucket</code> is the name of the S3 bucket;</p> <p> <code>ab19cb99-a030-46dd-9dfc-8eSAMPLEPre-Fix</code> is the name of the S3 prefix;</p> <p> <code>i-02573cafcfEXAMPLE</code> is the managed node ID;</p> <p> <code>awsrunShellScript</code> is the name of the plugin.</p>',
        }),
      ]),
    ),
    OutputS3KeyPrefix: Type.Optional(
      Type.Intersect([
        S3KeyPrefixSchema,
        Type.Any({
          description:
            '<p>The S3 directory path inside the bucket where the responses to the command executions should be stored. This was requested when issuing the command. For example, in the following response:</p> <p> <code>doc-example-bucket/ab19cb99-a030-46dd-9dfc-8eSAMPLEPre-Fix/i-02573cafcfEXAMPLE/awsrunShellScript</code> </p> <p> <code>doc-example-bucket</code> is the name of the S3 bucket;</p> <p> <code>ab19cb99-a030-46dd-9dfc-8eSAMPLEPre-Fix</code> is the name of the S3 prefix;</p> <p> <code>i-02573cafcfEXAMPLE</code> is the managed node ID;</p> <p> <code>awsrunShellScript</code> is the name of the plugin.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CommandPlugin', description: 'Describes plugin details.' },
)

export type CommandPlugin = Static<typeof CommandPluginSchema>

export const CommandPluginListSchema = Type.Array(CommandPluginSchema, { ref: 'CommandPluginList' })

export type CommandPluginList = Static<typeof CommandPluginListSchema>

export const CommandInvocationSchema = Type.Object(
  {
    CommandId: Type.Optional(
      Type.Intersect([
        CommandIdSchema,
        Type.Any({ description: 'The command against which this invocation was requested.' }),
      ]),
    ),
    InstanceId: Type.Optional(
      Type.Intersect([
        InstanceIdSchema,
        Type.Any({ description: 'The managed node ID in which this invocation was requested.' }),
      ]),
    ),
    InstanceName: Type.Optional(
      Type.Intersect([
        InstanceTagNameSchema,
        Type.Any({ description: 'The fully qualified host name of the managed node.' }),
      ]),
    ),
    Comment: Type.Optional(
      Type.Intersect([
        CommentSchema,
        Type.Any({
          description:
            'User-specified information about the command, such as a brief description of what the command should do.',
        }),
      ]),
    ),
    DocumentName: Type.Optional(
      Type.Intersect([
        DocumentNameSchema,
        Type.Any({ description: 'The document name that was requested for execution.' }),
      ]),
    ),
    DocumentVersion: Type.Optional(
      Type.Intersect([
        DocumentVersionSchema,
        Type.Any({ description: 'The Systems Manager document (SSM document) version.' }),
      ]),
    ),
    RequestedDateTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The time and date the request was sent to this managed node.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        CommandInvocationStatusSchema,
        Type.Any({
          description: 'Whether or not the invocation succeeded, failed, or is pending.',
        }),
      ]),
    ),
    StatusDetails: Type.Optional(
      Type.Intersect([
        StatusDetailsSchema,
        Type.Any({
          description:
            "<p>A detailed status of the command execution for each invocation (each managed node targeted by the command). StatusDetails includes more information than Status because it includes states resulting from error and concurrency control parameters. StatusDetails can show different results than Status. For more information about these statuses, see <a href=\"https://docs.aws.amazon.com/systems-manager/latest/userguide/monitor-commands.html\">Understanding command statuses</a> in the <i>Amazon Web Services Systems Manager User Guide</i>. StatusDetails can be one of the following values:</p> <ul> <li> <p>Pending: The command hasn't been sent to the managed node.</p> </li> <li> <p>In Progress: The command has been sent to the managed node but hasn't reached a terminal state.</p> </li> <li> <p>Success: The execution of the command or plugin was successfully completed. This is a terminal state.</p> </li> <li> <p>Delivery Timed Out: The command wasn't delivered to the managed node before the delivery timeout expired. Delivery timeouts don't count against the parent command's <code>MaxErrors</code> limit, but they do contribute to whether the parent command status is Success or Incomplete. This is a terminal state.</p> </li> <li> <p>Execution Timed Out: Command execution started on the managed node, but the execution wasn't complete before the execution timeout expired. Execution timeouts count against the <code>MaxErrors</code> limit of the parent command. This is a terminal state.</p> </li> <li> <p>Failed: The command wasn't successful on the managed node. For a plugin, this indicates that the result code wasn't zero. For a command invocation, this indicates that the result code for one or more plugins wasn't zero. Invocation failures count against the <code>MaxErrors</code> limit of the parent command. This is a terminal state.</p> </li> <li> <p>Cancelled: The command was terminated before it was completed. This is a terminal state.</p> </li> <li> <p>Undeliverable: The command can't be delivered to the managed node. The managed node might not exist or might not be responding. Undeliverable invocations don't count against the parent command's MaxErrors limit and don't contribute to whether the parent command status is Success or Incomplete. This is a terminal state.</p> </li> <li> <p>Terminated: The parent command exceeded its MaxErrors limit and subsequent command invocations were canceled by the system. This is a terminal state.</p> </li> <li> <p>Delayed: The system attempted to send the command to the managed node but wasn't successful. The system retries again.</p> </li> </ul>",
        }),
      ]),
    ),
    TraceOutput: Type.Optional(
      Type.Intersect([
        InvocationTraceOutputSchema,
        Type.Any({ description: ' Gets the trace output sent by the agent. ' }),
      ]),
    ),
    StandardOutputUrl: Type.Optional(
      Type.Intersect([
        UrlSchema,
        Type.Any({
          description:
            "The URL to the plugin's StdOut file in Amazon Simple Storage Service (Amazon S3), if the S3 bucket was defined for the parent command. For an invocation, <code>StandardOutputUrl</code> is populated if there is just one plugin defined for the command, and the S3 bucket was defined for the command.",
        }),
      ]),
    ),
    StandardErrorUrl: Type.Optional(
      Type.Intersect([
        UrlSchema,
        Type.Any({
          description:
            "The URL to the plugin's StdErr file in Amazon Simple Storage Service (Amazon S3), if the S3 bucket was defined for the parent command. For an invocation, <code>StandardErrorUrl</code> is populated if there is just one plugin defined for the command, and the S3 bucket was defined for the command.",
        }),
      ]),
    ),
    CommandPlugins: Type.Optional(
      Type.Intersect([
        CommandPluginListSchema,
        Type.Any({ description: 'Plugins processed by the command.' }),
      ]),
    ),
    ServiceRole: Type.Optional(
      Type.Intersect([
        ServiceRoleSchema,
        Type.Any({
          description:
            'The Identity and Access Management (IAM) service role that Run Command, a capability of Amazon Web Services Systems Manager, uses to act on your behalf when sending notifications about command status changes on a per managed node basis.',
        }),
      ]),
    ),
    NotificationConfig: Type.Optional(
      Type.Intersect([
        NotificationConfigSchema,
        Type.Any({
          description:
            'Configurations for sending notifications about command status changes on a per managed node basis.',
        }),
      ]),
    ),
    CloudWatchOutputConfig: Type.Optional(
      Type.Intersect([
        CloudWatchOutputConfigSchema,
        Type.Any({
          description:
            'Amazon CloudWatch Logs information where you want Amazon Web Services Systems Manager to send the command output.',
        }),
      ]),
    ),
  },
  {
    ref: 'CommandInvocation',
    description:
      'An invocation is a copy of a command sent to a specific managed node. A command can apply to one or more managed nodes. A command invocation applies to one managed node. For example, if a user runs <code>SendCommand</code> against three managed nodes, then a command invocation is created for each requested managed node ID. A command invocation returns status and detail information about a command you ran. ',
  },
)

export type CommandInvocation = Static<typeof CommandInvocationSchema>

export const CommandInvocationListSchema = Type.Array(CommandInvocationSchema, {
  ref: 'CommandInvocationList',
})

export type CommandInvocationList = Static<typeof CommandInvocationListSchema>

export const ListCommandInvocationsResultSchema = Type.Object(
  {
    CommandInvocations: Type.Optional(
      Type.Intersect([
        CommandInvocationListSchema,
        Type.Any({ description: '(Optional) A list of all invocations. ' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            '(Optional) The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
  },
  { ref: 'ListCommandInvocationsResult' },
)

export type ListCommandInvocationsResult = Static<typeof ListCommandInvocationsResultSchema>

export const CommandMaxResultsSchema = Type.Integer({
  ref: 'CommandMaxResults',
  minimum: 1,
  maximum: 50,
})

export type CommandMaxResults = Static<typeof CommandMaxResultsSchema>

export const CommandFilterKeySchema = Type.Union(
  [
    Type.Literal('InvokedAfter'),
    Type.Literal('InvokedBefore'),
    Type.Literal('Status'),
    Type.Literal('ExecutionStage'),
    Type.Literal('DocumentName'),
  ],
  { ref: 'CommandFilterKey' },
)

export type CommandFilterKey = Static<typeof CommandFilterKeySchema>

export const CommandFilterValueSchema = Type.String({
  ref: 'CommandFilterValue',
  minLength: 1,
  maxLength: 128,
})

export type CommandFilterValue = Static<typeof CommandFilterValueSchema>

export const CommandFilterSchema = Type.Object(
  {
    key: Type.Intersect([
      CommandFilterKeySchema,
      Type.Any({
        description:
          "<p>The name of the filter.</p> <note> <p>The <code>ExecutionStage</code> filter can't be used with the <code>ListCommandInvocations</code> operation, only with <code>ListCommands</code>.</p> </note>",
      }),
    ]),
    value: Type.Intersect([
      CommandFilterValueSchema,
      Type.Any({
        description:
          '<p>The filter value. Valid values for each filter key are as follows:</p> <ul> <li> <p> <b>InvokedAfter</b>: Specify a timestamp to limit your results. For example, specify <code>2021-07-07T00:00:00Z</code> to see a list of command executions occurring July 7, 2021, and later.</p> </li> <li> <p> <b>InvokedBefore</b>: Specify a timestamp to limit your results. For example, specify <code>2021-07-07T00:00:00Z</code> to see a list of command executions from before July 7, 2021.</p> </li> <li> <p> <b>Status</b>: Specify a valid command status to see a list of all command executions with that status. The status choices depend on the API you call.</p> <p>The status values you can specify for <code>ListCommands</code> are:</p> <ul> <li> <p> <code>Pending</code> </p> </li> <li> <p> <code>InProgress</code> </p> </li> <li> <p> <code>Success</code> </p> </li> <li> <p> <code>Cancelled</code> </p> </li> <li> <p> <code>Failed</code> </p> </li> <li> <p> <code>TimedOut</code> (this includes both Delivery and Execution time outs) </p> </li> <li> <p> <code>AccessDenied</code> </p> </li> <li> <p> <code>DeliveryTimedOut</code> </p> </li> <li> <p> <code>ExecutionTimedOut</code> </p> </li> <li> <p> <code>Incomplete</code> </p> </li> <li> <p> <code>NoInstancesInTag</code> </p> </li> <li> <p> <code>LimitExceeded</code> </p> </li> </ul> <p>The status values you can specify for <code>ListCommandInvocations</code> are:</p> <ul> <li> <p> <code>Pending</code> </p> </li> <li> <p> <code>InProgress</code> </p> </li> <li> <p> <code>Delayed</code> </p> </li> <li> <p> <code>Success</code> </p> </li> <li> <p> <code>Cancelled</code> </p> </li> <li> <p> <code>Failed</code> </p> </li> <li> <p> <code>TimedOut</code> (this includes both Delivery and Execution time outs) </p> </li> <li> <p> <code>AccessDenied</code> </p> </li> <li> <p> <code>DeliveryTimedOut</code> </p> </li> <li> <p> <code>ExecutionTimedOut</code> </p> </li> <li> <p> <code>Undeliverable</code> </p> </li> <li> <p> <code>InvalidPlatform</code> </p> </li> <li> <p> <code>Terminated</code> </p> </li> </ul> </li> <li> <p> <b>DocumentName</b>: Specify name of the Amazon Web Services Systems Manager document (SSM document) for which you want to see command execution results. For example, specify <code>AWS-RunPatchBaseline</code> to see command executions that used this SSM document to perform security patching operations on managed nodes. </p> </li> <li> <p> <b>ExecutionStage</b>: Specify one of the following values (<code>ListCommands</code> operations only):</p> <ul> <li> <p> <code>Executing</code>: Returns a list of command executions that are currently still running.</p> </li> <li> <p> <code>Complete</code>: Returns a list of command executions that have already completed. </p> </li> </ul> </li> </ul>',
      }),
    ]),
  },
  {
    ref: 'CommandFilter',
    description:
      "<p>Describes a command filter.</p> <note> <p>A managed node ID can't be specified when a command status is <code>Pending</code> because the command hasn't run on the node yet.</p> </note>",
  },
)

export type CommandFilter = Static<typeof CommandFilterSchema>

export const CommandFilterListSchema = Type.Array(CommandFilterSchema, {
  ref: 'CommandFilterList',
  minItems: 1,
  maxItems: 5,
})

export type CommandFilterList = Static<typeof CommandFilterListSchema>

export const ListCommandInvocationsRequestSchema = Type.Object(
  {
    CommandId: Type.Optional(
      Type.Intersect([
        CommandIdSchema,
        Type.Any({ description: '(Optional) The invocations for a specific command ID.' }),
      ]),
    ),
    InstanceId: Type.Optional(
      Type.Intersect([
        InstanceIdSchema,
        Type.Any({
          description: '(Optional) The command execution details for a specific managed node ID.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        CommandMaxResultsSchema,
        Type.Any({
          description:
            '(Optional) The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            '(Optional) The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        CommandFilterListSchema,
        Type.Any({
          description:
            '(Optional) One or more filters. Use a filter to return a more specific list of results.',
        }),
      ]),
    ),
    Details: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '(Optional) If set this returns the response of the command executions and any command output. The default value is <code>false</code>. ',
        }),
      ]),
    ),
  },
  { ref: 'ListCommandInvocationsRequest' },
)

export type ListCommandInvocationsRequest = Static<typeof ListCommandInvocationsRequestSchema>

export const CommandStatusSchema = Type.Union(
  [
    Type.Literal('Pending'),
    Type.Literal('InProgress'),
    Type.Literal('Success'),
    Type.Literal('Cancelled'),
    Type.Literal('Failed'),
    Type.Literal('TimedOut'),
    Type.Literal('Cancelling'),
  ],
  { ref: 'CommandStatus' },
)

export type CommandStatus = Static<typeof CommandStatusSchema>

export const TargetCountSchema = Type.Integer({ ref: 'TargetCount' })

export type TargetCount = Static<typeof TargetCountSchema>

export const CompletedCountSchema = Type.Integer({ ref: 'CompletedCount' })

export type CompletedCount = Static<typeof CompletedCountSchema>

export const ErrorCountSchema = Type.Integer({ ref: 'ErrorCount' })

export type ErrorCount = Static<typeof ErrorCountSchema>

export const DeliveryTimedOutCountSchema = Type.Integer({ ref: 'DeliveryTimedOutCount' })

export type DeliveryTimedOutCount = Static<typeof DeliveryTimedOutCountSchema>

export const CommandSchema = Type.Object(
  {
    CommandId: Type.Optional(
      Type.Intersect([
        CommandIdSchema,
        Type.Any({ description: 'A unique identifier for this command.' }),
      ]),
    ),
    DocumentName: Type.Optional(
      Type.Intersect([
        DocumentNameSchema,
        Type.Any({ description: 'The name of the document requested for execution.' }),
      ]),
    ),
    DocumentVersion: Type.Optional(
      Type.Intersect([
        DocumentVersionSchema,
        Type.Any({ description: 'The Systems Manager document (SSM document) version.' }),
      ]),
    ),
    Comment: Type.Optional(
      Type.Intersect([
        CommentSchema,
        Type.Any({
          description:
            'User-specified information about the command, such as a brief description of what the command should do.',
        }),
      ]),
    ),
    ExpiresAfter: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            'If a command expires, it changes status to <code>DeliveryTimedOut</code> for all invocations that have the status <code>InProgress</code>, <code>Pending</code>, or <code>Delayed</code>. <code>ExpiresAfter</code> is calculated based on the total timeout for the overall command. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/monitor-commands.html?icmpid=docs_ec2_console#monitor-about-status-timeouts">Understanding command timeout values</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
        }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        ParametersSchema,
        Type.Any({
          description:
            'The parameter values to be inserted in the document when running the command.',
        }),
      ]),
    ),
    InstanceIds: Type.Optional(
      Type.Intersect([
        InstanceIdListSchema,
        Type.Any({ description: 'The managed node IDs against which this command was requested.' }),
      ]),
    ),
    Targets: Type.Optional(
      Type.Intersect([
        TargetsSchema,
        Type.Any({
          description:
            "An array of search criteria that targets managed nodes using a Key,Value combination that you specify. Targets is required if you don't provide one or more managed node IDs in the call.",
        }),
      ]),
    ),
    RequestedDateTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date and time the command was requested.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        CommandStatusSchema,
        Type.Any({ description: 'The status of the command.' }),
      ]),
    ),
    StatusDetails: Type.Optional(
      Type.Intersect([
        StatusDetailsSchema,
        Type.Any({
          description:
            "<p>A detailed status of the command execution. <code>StatusDetails</code> includes more information than <code>Status</code> because it includes states resulting from error and concurrency control parameters. <code>StatusDetails</code> can show different results than Status. For more information about these statuses, see <a href=\"https://docs.aws.amazon.com/systems-manager/latest/userguide/monitor-commands.html\">Understanding command statuses</a> in the <i>Amazon Web Services Systems Manager User Guide</i>. StatusDetails can be one of the following values:</p> <ul> <li> <p>Pending: The command hasn't been sent to any managed nodes.</p> </li> <li> <p>In Progress: The command has been sent to at least one managed node but hasn't reached a final state on all managed nodes.</p> </li> <li> <p>Success: The command successfully ran on all invocations. This is a terminal state.</p> </li> <li> <p>Delivery Timed Out: The value of MaxErrors or more command invocations shows a status of Delivery Timed Out. This is a terminal state.</p> </li> <li> <p>Execution Timed Out: The value of MaxErrors or more command invocations shows a status of Execution Timed Out. This is a terminal state.</p> </li> <li> <p>Failed: The value of MaxErrors or more command invocations shows a status of Failed. This is a terminal state.</p> </li> <li> <p>Incomplete: The command was attempted on all managed nodes and one or more invocations doesn't have a value of Success but not enough invocations failed for the status to be Failed. This is a terminal state.</p> </li> <li> <p>Cancelled: The command was terminated before it was completed. This is a terminal state.</p> </li> <li> <p>Rate Exceeded: The number of managed nodes targeted by the command exceeded the account limit for pending invocations. The system has canceled the command before running it on any managed node. This is a terminal state.</p> </li> <li> <p>Delayed: The system attempted to send the command to the managed node but wasn't successful. The system retries again.</p> </li> </ul>",
        }),
      ]),
    ),
    OutputS3Region: Type.Optional(
      Type.Intersect([
        S3RegionSchema,
        Type.Any({
          description:
            '(Deprecated) You can no longer specify this parameter. The system ignores it. Instead, Systems Manager automatically determines the Amazon Web Services Region of the S3 bucket.',
        }),
      ]),
    ),
    OutputS3BucketName: Type.Optional(
      Type.Intersect([
        S3BucketNameSchema,
        Type.Any({
          description:
            'The S3 bucket where the responses to the command executions should be stored. This was requested when issuing the command.',
        }),
      ]),
    ),
    OutputS3KeyPrefix: Type.Optional(
      Type.Intersect([
        S3KeyPrefixSchema,
        Type.Any({
          description:
            'The S3 directory path inside the bucket where the responses to the command executions should be stored. This was requested when issuing the command.',
        }),
      ]),
    ),
    MaxConcurrency: Type.Optional(
      Type.Intersect([
        MaxConcurrencySchema,
        Type.Any({
          description:
            'The maximum number of managed nodes that are allowed to run the command at the same time. You can specify a number of managed nodes, such as 10, or a percentage of nodes, such as 10%. The default value is 50. For more information about how to use <code>MaxConcurrency</code>, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/run-command.html">Running commands using Systems Manager Run Command</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
        }),
      ]),
    ),
    MaxErrors: Type.Optional(
      Type.Intersect([
        MaxErrorsSchema,
        Type.Any({
          description:
            'The maximum number of errors allowed before the system stops sending the command to additional targets. You can specify a number of errors, such as 10, or a percentage or errors, such as 10%. The default value is <code>0</code>. For more information about how to use <code>MaxErrors</code>, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/run-command.html">Running commands using Systems Manager Run Command</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
        }),
      ]),
    ),
    TargetCount: Type.Optional(
      Type.Intersect([
        TargetCountSchema,
        Type.Any({ description: 'The number of targets for the command.' }),
      ]),
    ),
    CompletedCount: Type.Optional(
      Type.Intersect([
        CompletedCountSchema,
        Type.Any({
          description:
            'The number of targets for which the command invocation reached a terminal state. Terminal states include the following: Success, Failed, Execution Timed Out, Delivery Timed Out, Cancelled, Terminated, or Undeliverable.',
        }),
      ]),
    ),
    ErrorCount: Type.Optional(
      Type.Intersect([
        ErrorCountSchema,
        Type.Any({
          description:
            'The number of targets for which the status is Failed or Execution Timed Out.',
        }),
      ]),
    ),
    DeliveryTimedOutCount: Type.Optional(
      Type.Intersect([
        DeliveryTimedOutCountSchema,
        Type.Any({
          description: 'The number of targets for which the status is Delivery Timed Out.',
        }),
      ]),
    ),
    ServiceRole: Type.Optional(
      Type.Intersect([
        ServiceRoleSchema,
        Type.Any({
          description:
            'The Identity and Access Management (IAM) service role that Run Command, a capability of Amazon Web Services Systems Manager, uses to act on your behalf when sending notifications about command status changes. ',
        }),
      ]),
    ),
    NotificationConfig: Type.Optional(
      Type.Intersect([
        NotificationConfigSchema,
        Type.Any({
          description: 'Configurations for sending notifications about command status changes. ',
        }),
      ]),
    ),
    CloudWatchOutputConfig: Type.Optional(
      Type.Intersect([
        CloudWatchOutputConfigSchema,
        Type.Any({
          description:
            'Amazon CloudWatch Logs information where you want Amazon Web Services Systems Manager to send the command output.',
        }),
      ]),
    ),
    TimeoutSeconds: Type.Optional(
      Type.Intersect([
        TimeoutSecondsSchema,
        Type.Any({ description: 'The <code>TimeoutSeconds</code> value specified for a command.' }),
      ]),
    ),
    AlarmConfiguration: Type.Optional(
      Type.Intersect([
        AlarmConfigurationSchema,
        Type.Any({ description: 'The details for the CloudWatch alarm applied to your command.' }),
      ]),
    ),
    TriggeredAlarms: Type.Optional(
      Type.Intersect([
        AlarmStateInformationListSchema,
        Type.Any({ description: 'The CloudWatch alarm that was invoked by the command.' }),
      ]),
    ),
  },
  { ref: 'Command', description: 'Describes a command request.' },
)

export type Command = Static<typeof CommandSchema>

export const CommandListSchema = Type.Array(CommandSchema, { ref: 'CommandList' })

export type CommandList = Static<typeof CommandListSchema>

export const ListCommandsResultSchema = Type.Object(
  {
    Commands: Type.Optional(
      Type.Intersect([
        CommandListSchema,
        Type.Any({ description: '(Optional) The list of commands requested by the user. ' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            '(Optional) The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
  },
  { ref: 'ListCommandsResult' },
)

export type ListCommandsResult = Static<typeof ListCommandsResultSchema>

export const ListCommandsRequestSchema = Type.Object(
  {
    CommandId: Type.Optional(
      Type.Intersect([
        CommandIdSchema,
        Type.Any({ description: '(Optional) If provided, lists only the specified command.' }),
      ]),
    ),
    InstanceId: Type.Optional(
      Type.Intersect([
        InstanceIdSchema,
        Type.Any({
          description:
            "<p>(Optional) Lists commands issued against this managed node ID.</p> <note> <p>You can't specify a managed node ID in the same command that you specify <code>Status</code> = <code>Pending</code>. This is because the command hasn't reached the managed node yet.</p> </note>",
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        CommandMaxResultsSchema,
        Type.Any({
          description:
            '(Optional) The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            '(Optional) The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        CommandFilterListSchema,
        Type.Any({
          description:
            '(Optional) One or more filters. Use a filter to return a more specific list of results. ',
        }),
      ]),
    ),
  },
  { ref: 'ListCommandsRequest' },
)

export type ListCommandsRequest = Static<typeof ListCommandsRequestSchema>

export const ComplianceTypeNameSchema = Type.String({
  ref: 'ComplianceTypeName',
  pattern: '[A-Za-z0-9_\\-]\\w+|Custom:[a-zA-Z0-9_\\-]\\w+',
  minLength: 1,
  maxLength: 100,
})

export type ComplianceTypeName = Static<typeof ComplianceTypeNameSchema>

export const ComplianceResourceTypeSchema = Type.String({
  ref: 'ComplianceResourceType',
  minLength: 1,
  maxLength: 50,
})

export type ComplianceResourceType = Static<typeof ComplianceResourceTypeSchema>

export const ComplianceResourceIdSchema = Type.String({
  ref: 'ComplianceResourceId',
  minLength: 1,
  maxLength: 100,
})

export type ComplianceResourceId = Static<typeof ComplianceResourceIdSchema>

export const ComplianceItemIdSchema = Type.String({ ref: 'ComplianceItemId' })

export type ComplianceItemId = Static<typeof ComplianceItemIdSchema>

export const ComplianceItemTitleSchema = Type.String({ ref: 'ComplianceItemTitle', maxLength: 500 })

export type ComplianceItemTitle = Static<typeof ComplianceItemTitleSchema>

export const ComplianceStatusSchema = Type.Union(
  [Type.Literal('COMPLIANT'), Type.Literal('NON_COMPLIANT')],
  { ref: 'ComplianceStatus' },
)

export type ComplianceStatus = Static<typeof ComplianceStatusSchema>

export const ComplianceSeveritySchema = Type.Union(
  [
    Type.Literal('CRITICAL'),
    Type.Literal('HIGH'),
    Type.Literal('MEDIUM'),
    Type.Literal('LOW'),
    Type.Literal('INFORMATIONAL'),
    Type.Literal('UNSPECIFIED'),
  ],
  { ref: 'ComplianceSeverity' },
)

export type ComplianceSeverity = Static<typeof ComplianceSeveritySchema>

export const ComplianceExecutionIdSchema = Type.String({
  ref: 'ComplianceExecutionId',
  maxLength: 100,
})

export type ComplianceExecutionId = Static<typeof ComplianceExecutionIdSchema>

export const ComplianceExecutionTypeSchema = Type.String({
  ref: 'ComplianceExecutionType',
  maxLength: 50,
})

export type ComplianceExecutionType = Static<typeof ComplianceExecutionTypeSchema>

export const ComplianceExecutionSummarySchema = Type.Object(
  {
    ExecutionTime: Type.Intersect([
      DateTimeSchema,
      Type.Any({
        description:
          "The time the execution ran as a datetime object that is saved in the following format: yyyy-MM-dd'T'HH:mm:ss'Z'.",
      }),
    ]),
    ExecutionId: Type.Optional(
      Type.Intersect([
        ComplianceExecutionIdSchema,
        Type.Any({
          description:
            'An ID created by the system when <code>PutComplianceItems</code> was called. For example, <code>CommandID</code> is a valid execution ID. You can use this ID in subsequent calls.',
        }),
      ]),
    ),
    ExecutionType: Type.Optional(
      Type.Intersect([
        ComplianceExecutionTypeSchema,
        Type.Any({
          description:
            'The type of execution. For example, <code>Command</code> is a valid execution type.',
        }),
      ]),
    ),
  },
  {
    ref: 'ComplianceExecutionSummary',
    description:
      "A summary of the call execution that includes an execution ID, the type of execution (for example, <code>Command</code>), and the date/time of the execution using a datetime object that is saved in the following format: yyyy-MM-dd'T'HH:mm:ss'Z'.",
  },
)

export type ComplianceExecutionSummary = Static<typeof ComplianceExecutionSummarySchema>

export const ComplianceItemDetailsSchema = Type.Record(Type.String(), AttributeValueSchema, {
  ref: 'ComplianceItemDetails',
})

export type ComplianceItemDetails = Static<typeof ComplianceItemDetailsSchema>

export const ComplianceItemSchema = Type.Object(
  {
    ComplianceType: Type.Optional(
      Type.Intersect([
        ComplianceTypeNameSchema,
        Type.Any({
          description:
            'The compliance type. For example, Association (for a State Manager association), Patch, or Custom:<code>string</code> are all valid compliance types.',
        }),
      ]),
    ),
    ResourceType: Type.Optional(
      Type.Intersect([
        ComplianceResourceTypeSchema,
        Type.Any({
          description:
            'The type of resource. <code>ManagedInstance</code> is currently the only supported resource type.',
        }),
      ]),
    ),
    ResourceId: Type.Optional(
      Type.Intersect([
        ComplianceResourceIdSchema,
        Type.Any({
          description: 'An ID for the resource. For a managed node, this is the node ID.',
        }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        ComplianceItemIdSchema,
        Type.Any({
          description:
            'An ID for the compliance item. For example, if the compliance item is a Windows patch, the ID could be the number of the KB article; for example: KB4010320.',
        }),
      ]),
    ),
    Title: Type.Optional(
      Type.Intersect([
        ComplianceItemTitleSchema,
        Type.Any({
          description:
            'A title for the compliance item. For example, if the compliance item is a Windows patch, the title could be the title of the KB article for the patch; for example: Security Update for Active Directory Federation Services.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ComplianceStatusSchema,
        Type.Any({
          description:
            "The status of the compliance item. An item is either COMPLIANT, NON_COMPLIANT, or an empty string (for Windows patches that aren't applicable).",
        }),
      ]),
    ),
    Severity: Type.Optional(
      Type.Intersect([
        ComplianceSeveritySchema,
        Type.Any({
          description:
            'The severity of the compliance status. Severity can be one of the following: Critical, High, Medium, Low, Informational, Unspecified.',
        }),
      ]),
    ),
    ExecutionSummary: Type.Optional(
      Type.Intersect([
        ComplianceExecutionSummarySchema,
        Type.Any({
          description:
            'A summary for the compliance item. The summary includes an execution ID, the execution type (for example, command), and the execution time.',
        }),
      ]),
    ),
    Details: Type.Optional(
      Type.Intersect([
        ComplianceItemDetailsSchema,
        Type.Any({ description: 'A "Key": "Value" tag combination for the compliance item.' }),
      ]),
    ),
  },
  {
    ref: 'ComplianceItem',
    description:
      'Information about the compliance as defined by the resource type. For example, for a patch resource type, <code>Items</code> includes information about the PatchSeverity, Classification, and so on.',
  },
)

export type ComplianceItem = Static<typeof ComplianceItemSchema>

export const ComplianceItemListSchema = Type.Array(ComplianceItemSchema, {
  ref: 'ComplianceItemList',
})

export type ComplianceItemList = Static<typeof ComplianceItemListSchema>

export const ListComplianceItemsResultSchema = Type.Object(
  {
    ComplianceItems: Type.Optional(
      Type.Intersect([
        ComplianceItemListSchema,
        Type.Any({
          description: 'A list of compliance information for the specified resource ID. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. Use this token to get the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListComplianceItemsResult' },
)

export type ListComplianceItemsResult = Static<typeof ListComplianceItemsResultSchema>

export const ComplianceStringFilterKeySchema = Type.String({
  ref: 'ComplianceStringFilterKey',
  minLength: 1,
  maxLength: 200,
})

export type ComplianceStringFilterKey = Static<typeof ComplianceStringFilterKeySchema>

export const ComplianceFilterValueSchema = Type.String({ ref: 'ComplianceFilterValue' })

export type ComplianceFilterValue = Static<typeof ComplianceFilterValueSchema>

export const ComplianceStringFilterValueListSchema = Type.Array(ComplianceFilterValueSchema, {
  ref: 'ComplianceStringFilterValueList',
  minItems: 1,
  maxItems: 20,
})

export type ComplianceStringFilterValueList = Static<typeof ComplianceStringFilterValueListSchema>

export const ComplianceQueryOperatorTypeSchema = Type.Union(
  [
    Type.Literal('EQUAL'),
    Type.Literal('NOT_EQUAL'),
    Type.Literal('BEGIN_WITH'),
    Type.Literal('LESS_THAN'),
    Type.Literal('GREATER_THAN'),
  ],
  { ref: 'ComplianceQueryOperatorType' },
)

export type ComplianceQueryOperatorType = Static<typeof ComplianceQueryOperatorTypeSchema>

export const ComplianceStringFilterSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([
        ComplianceStringFilterKeySchema,
        Type.Any({ description: 'The name of the filter.' }),
      ]),
    ),
    Values: Type.Optional(
      Type.Intersect([
        ComplianceStringFilterValueListSchema,
        Type.Any({ description: 'The value for which to search.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        ComplianceQueryOperatorTypeSchema,
        Type.Any({
          description:
            'The type of comparison that should be performed for the value: Equal, NotEqual, BeginWith, LessThan, or GreaterThan.',
        }),
      ]),
    ),
  },
  {
    ref: 'ComplianceStringFilter',
    description: 'One or more filters. Use a filter to return a more specific list of results.',
  },
)

export type ComplianceStringFilter = Static<typeof ComplianceStringFilterSchema>

export const ComplianceStringFilterListSchema = Type.Array(ComplianceStringFilterSchema, {
  ref: 'ComplianceStringFilterList',
})

export type ComplianceStringFilterList = Static<typeof ComplianceStringFilterListSchema>

export const ComplianceResourceIdListSchema = Type.Array(ComplianceResourceIdSchema, {
  ref: 'ComplianceResourceIdList',
  minItems: 1,
})

export type ComplianceResourceIdList = Static<typeof ComplianceResourceIdListSchema>

export const ComplianceResourceTypeListSchema = Type.Array(ComplianceResourceTypeSchema, {
  ref: 'ComplianceResourceTypeList',
  minItems: 1,
})

export type ComplianceResourceTypeList = Static<typeof ComplianceResourceTypeListSchema>

export const ListComplianceItemsRequestSchema = Type.Object(
  {
    Filters: Type.Optional(
      Type.Intersect([
        ComplianceStringFilterListSchema,
        Type.Any({
          description:
            'One or more compliance filters. Use a filter to return a more specific list of results.',
        }),
      ]),
    ),
    ResourceIds: Type.Optional(
      Type.Intersect([
        ComplianceResourceIdListSchema,
        Type.Any({
          description:
            'The ID for the resources from which to get compliance information. Currently, you can only specify one resource ID.',
        }),
      ]),
    ),
    ResourceTypes: Type.Optional(
      Type.Intersect([
        ComplianceResourceTypeListSchema,
        Type.Any({
          description:
            'The type of resource from which to get compliance information. Currently, the only supported resource type is <code>ManagedInstance</code>.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'A token to start the list. Use this token to get the next set of results. ',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListComplianceItemsRequest' },
)

export type ListComplianceItemsRequest = Static<typeof ListComplianceItemsRequestSchema>

export const ComplianceSummaryCountSchema = Type.Integer({ ref: 'ComplianceSummaryCount' })

export type ComplianceSummaryCount = Static<typeof ComplianceSummaryCountSchema>

export const SeveritySummarySchema = Type.Object(
  {
    CriticalCount: Type.Optional(
      Type.Intersect([
        ComplianceSummaryCountSchema,
        Type.Any({
          description:
            'The total number of resources or compliance items that have a severity level of <code>Critical</code>. Critical severity is determined by the organization that published the compliance items.',
        }),
      ]),
    ),
    HighCount: Type.Optional(
      Type.Intersect([
        ComplianceSummaryCountSchema,
        Type.Any({
          description:
            'The total number of resources or compliance items that have a severity level of high. High severity is determined by the organization that published the compliance items.',
        }),
      ]),
    ),
    MediumCount: Type.Optional(
      Type.Intersect([
        ComplianceSummaryCountSchema,
        Type.Any({
          description:
            'The total number of resources or compliance items that have a severity level of medium. Medium severity is determined by the organization that published the compliance items.',
        }),
      ]),
    ),
    LowCount: Type.Optional(
      Type.Intersect([
        ComplianceSummaryCountSchema,
        Type.Any({
          description:
            'The total number of resources or compliance items that have a severity level of low. Low severity is determined by the organization that published the compliance items.',
        }),
      ]),
    ),
    InformationalCount: Type.Optional(
      Type.Intersect([
        ComplianceSummaryCountSchema,
        Type.Any({
          description:
            'The total number of resources or compliance items that have a severity level of informational. Informational severity is determined by the organization that published the compliance items.',
        }),
      ]),
    ),
    UnspecifiedCount: Type.Optional(
      Type.Intersect([
        ComplianceSummaryCountSchema,
        Type.Any({
          description:
            'The total number of resources or compliance items that have a severity level of unspecified. Unspecified severity is determined by the organization that published the compliance items.',
        }),
      ]),
    ),
  },
  {
    ref: 'SeveritySummary',
    description:
      'The number of managed nodes found for each patch severity level defined in the request filter.',
  },
)

export type SeveritySummary = Static<typeof SeveritySummarySchema>

export const CompliantSummarySchema = Type.Object(
  {
    CompliantCount: Type.Optional(
      Type.Intersect([
        ComplianceSummaryCountSchema,
        Type.Any({ description: 'The total number of resources that are compliant.' }),
      ]),
    ),
    SeveritySummary: Type.Optional(
      Type.Intersect([
        SeveritySummarySchema,
        Type.Any({ description: 'A summary of the compliance severity by compliance type.' }),
      ]),
    ),
  },
  {
    ref: 'CompliantSummary',
    description:
      'A summary of resources that are compliant. The summary is organized according to the resource count for each compliance type.',
  },
)

export type CompliantSummary = Static<typeof CompliantSummarySchema>

export const NonCompliantSummarySchema = Type.Object(
  {
    NonCompliantCount: Type.Optional(
      Type.Intersect([
        ComplianceSummaryCountSchema,
        Type.Any({ description: "The total number of compliance items that aren't compliant." }),
      ]),
    ),
    SeveritySummary: Type.Optional(
      Type.Intersect([
        SeveritySummarySchema,
        Type.Any({ description: 'A summary of the non-compliance severity by compliance type' }),
      ]),
    ),
  },
  {
    ref: 'NonCompliantSummary',
    description:
      "A summary of resources that aren't compliant. The summary is organized according to resource type.",
  },
)

export type NonCompliantSummary = Static<typeof NonCompliantSummarySchema>

export const ComplianceSummaryItemSchema = Type.Object(
  {
    ComplianceType: Type.Optional(
      Type.Intersect([
        ComplianceTypeNameSchema,
        Type.Any({
          description:
            'The type of compliance item. For example, the compliance type can be Association, Patch, or Custom:string.',
        }),
      ]),
    ),
    CompliantSummary: Type.Optional(
      Type.Intersect([
        CompliantSummarySchema,
        Type.Any({ description: 'A list of COMPLIANT items for the specified compliance type.' }),
      ]),
    ),
    NonCompliantSummary: Type.Optional(
      Type.Intersect([
        NonCompliantSummarySchema,
        Type.Any({
          description: 'A list of NON_COMPLIANT items for the specified compliance type.',
        }),
      ]),
    ),
  },
  {
    ref: 'ComplianceSummaryItem',
    description: 'A summary of compliance information by compliance type.',
  },
)

export type ComplianceSummaryItem = Static<typeof ComplianceSummaryItemSchema>

export const ComplianceSummaryItemListSchema = Type.Array(ComplianceSummaryItemSchema, {
  ref: 'ComplianceSummaryItemList',
})

export type ComplianceSummaryItemList = Static<typeof ComplianceSummaryItemListSchema>

export const ListComplianceSummariesResultSchema = Type.Object(
  {
    ComplianceSummaryItems: Type.Optional(
      Type.Intersect([
        ComplianceSummaryItemListSchema,
        Type.Any({
          description:
            'A list of compliant and non-compliant summary counts based on compliance types. For example, this call returns State Manager associations, patches, or custom compliance types according to the filter criteria that you specified.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. Use this token to get the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListComplianceSummariesResult' },
)

export type ListComplianceSummariesResult = Static<typeof ListComplianceSummariesResultSchema>

export const ListComplianceSummariesRequestSchema = Type.Object(
  {
    Filters: Type.Optional(
      Type.Intersect([
        ComplianceStringFilterListSchema,
        Type.Any({
          description:
            'One or more compliance or inventory filters. Use a filter to return a more specific list of results.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'A token to start the list. Use this token to get the next set of results. ',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to return for this call. Currently, you can specify null or 50. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListComplianceSummariesRequest' },
)

export type ListComplianceSummariesRequest = Static<typeof ListComplianceSummariesRequestSchema>

export const DocumentReviewCommentTypeSchema = Type.Literal('Comment', {
  ref: 'DocumentReviewCommentType',
})

export type DocumentReviewCommentType = Static<typeof DocumentReviewCommentTypeSchema>

export const DocumentReviewCommentSchema = Type.String({
  ref: 'DocumentReviewComment',
  pattern: '^(?!\\s*$).+',
  minLength: 1,
  maxLength: 1024,
})

export type DocumentReviewComment = Static<typeof DocumentReviewCommentSchema>

export const DocumentReviewCommentSourceSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        DocumentReviewCommentTypeSchema,
        Type.Any({
          description:
            'The type of information added to a review request. Currently, only the value <code>Comment</code> is supported.',
        }),
      ]),
    ),
    Content: Type.Optional(
      Type.Intersect([
        DocumentReviewCommentSchema,
        Type.Any({
          description:
            'The content of a comment entered by a user who requests a review of a new document version, or who reviews the new version.',
        }),
      ]),
    ),
  },
  {
    ref: 'DocumentReviewCommentSource',
    description: 'Information about comments added to a document review request.',
  },
)

export type DocumentReviewCommentSource = Static<typeof DocumentReviewCommentSourceSchema>

export const DocumentReviewCommentListSchema = Type.Array(DocumentReviewCommentSourceSchema, {
  ref: 'DocumentReviewCommentList',
  minItems: 0,
  maxItems: 1,
})

export type DocumentReviewCommentList = Static<typeof DocumentReviewCommentListSchema>

export const DocumentReviewerResponseSourceSchema = Type.Object(
  {
    CreateTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            'The date and time that a reviewer entered a response to a document review request.',
        }),
      ]),
    ),
    UpdatedTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            'The date and time that a reviewer last updated a response to a document review request.',
        }),
      ]),
    ),
    ReviewStatus: Type.Optional(
      Type.Intersect([
        ReviewStatusSchema,
        Type.Any({
          description:
            '<p>The current review status of a new custom SSM document created by a member of your organization, or of the latest version of an existing SSM document.</p> <p>Only one version of a document can be in the APPROVED state at a time. When a new version is approved, the status of the previous version changes to REJECTED.</p> <p>Only one version of a document can be in review, or PENDING, at a time.</p>',
        }),
      ]),
    ),
    Comment: Type.Optional(
      Type.Intersect([
        DocumentReviewCommentListSchema,
        Type.Any({
          description:
            'The comment entered by a reviewer as part of their document review response.',
        }),
      ]),
    ),
    Reviewer: Type.Optional(
      Type.Intersect([
        ReviewerSchema,
        Type.Any({
          description: 'The user in your organization assigned to review a document request.',
        }),
      ]),
    ),
  },
  {
    ref: 'DocumentReviewerResponseSource',
    description: "Information about a reviewer's response to a document review request.",
  },
)

export type DocumentReviewerResponseSource = Static<typeof DocumentReviewerResponseSourceSchema>

export const DocumentReviewerResponseListSchema = Type.Array(DocumentReviewerResponseSourceSchema, {
  ref: 'DocumentReviewerResponseList',
})

export type DocumentReviewerResponseList = Static<typeof DocumentReviewerResponseListSchema>

export const DocumentMetadataResponseInfoSchema = Type.Object(
  {
    ReviewerResponse: Type.Optional(
      Type.Intersect([
        DocumentReviewerResponseListSchema,
        Type.Any({
          description: "Details about a reviewer's response to a document review request.",
        }),
      ]),
    ),
  },
  {
    ref: 'DocumentMetadataResponseInfo',
    description: 'Details about the response to a document review request.',
  },
)

export type DocumentMetadataResponseInfo = Static<typeof DocumentMetadataResponseInfoSchema>

export const ListDocumentMetadataHistoryResponseSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        DocumentNameSchema,
        Type.Any({ description: 'The name of the change template.' }),
      ]),
    ),
    DocumentVersion: Type.Optional(
      Type.Intersect([
        DocumentVersionSchema,
        Type.Any({ description: 'The version of the change template.' }),
      ]),
    ),
    Author: Type.Optional(
      Type.Intersect([
        DocumentAuthorSchema,
        Type.Any({
          description:
            'The user ID of the person in the organization who requested the review of the change template.',
        }),
      ]),
    ),
    Metadata: Type.Optional(
      Type.Intersect([
        DocumentMetadataResponseInfoSchema,
        Type.Any({
          description: 'Information about the response to the change template approval request.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListDocumentMetadataHistoryResponse' },
)

export type ListDocumentMetadataHistoryResponse = Static<
  typeof ListDocumentMetadataHistoryResponseSchema
>

export const DocumentMetadataEnumSchema = Type.Literal('DocumentReviews', {
  ref: 'DocumentMetadataEnum',
})

export type DocumentMetadataEnum = Static<typeof DocumentMetadataEnumSchema>

export const ListDocumentMetadataHistoryRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      DocumentNameSchema,
      Type.Any({ description: 'The name of the change template.' }),
    ]),
    DocumentVersion: Type.Optional(
      Type.Intersect([
        DocumentVersionSchema,
        Type.Any({ description: 'The version of the change template.' }),
      ]),
    ),
    Metadata: Type.Intersect([
      DocumentMetadataEnumSchema,
      Type.Any({
        description:
          'The type of data for which details are being requested. Currently, the only supported value is <code>DocumentReviews</code>.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListDocumentMetadataHistoryRequest' },
)

export type ListDocumentMetadataHistoryRequest = Static<
  typeof ListDocumentMetadataHistoryRequestSchema
>

export const DocumentVersionInfoSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([DocumentNameSchema, Type.Any({ description: 'The document name.' })]),
    ),
    DisplayName: Type.Optional(
      Type.Intersect([
        DocumentDisplayNameSchema,
        Type.Any({
          description:
            'The friendly name of the SSM document. This value can differ for each version of the document. If you want to update this value, see <a>UpdateDocument</a>.',
        }),
      ]),
    ),
    DocumentVersion: Type.Optional(
      Type.Intersect([DocumentVersionSchema, Type.Any({ description: 'The document version.' })]),
    ),
    VersionName: Type.Optional(
      Type.Intersect([
        DocumentVersionNameSchema,
        Type.Any({
          description:
            'The version of the artifact associated with the document. For example, "Release 12, Update 6". This value is unique across all versions of a document, and can\'t be changed.',
        }),
      ]),
    ),
    CreatedDate: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date the document was created.' }),
      ]),
    ),
    IsDefaultVersion: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'An identifier for the default version of the document.' }),
      ]),
    ),
    DocumentFormat: Type.Optional(
      Type.Intersect([
        DocumentFormatSchema,
        Type.Any({ description: 'The document format, either JSON or YAML.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        DocumentStatusSchema,
        Type.Any({
          description:
            'The status of the SSM document, such as <code>Creating</code>, <code>Active</code>, <code>Failed</code>, and <code>Deleting</code>.',
        }),
      ]),
    ),
    StatusInformation: Type.Optional(
      Type.Intersect([
        DocumentStatusInformationSchema,
        Type.Any({
          description:
            'A message returned by Amazon Web Services Systems Manager that explains the <code>Status</code> value. For example, a <code>Failed</code> status might be explained by the <code>StatusInformation</code> message, "The specified S3 bucket doesn\'t exist. Verify that the URL of the S3 bucket is correct."',
        }),
      ]),
    ),
    ReviewStatus: Type.Optional(
      Type.Intersect([
        ReviewStatusSchema,
        Type.Any({
          description:
            'The current status of the approval review for the latest version of the document.',
        }),
      ]),
    ),
  },
  { ref: 'DocumentVersionInfo', description: 'Version information about the document.' },
)

export type DocumentVersionInfo = Static<typeof DocumentVersionInfoSchema>

export const DocumentVersionListSchema = Type.Array(DocumentVersionInfoSchema, {
  ref: 'DocumentVersionList',
  minItems: 1,
})

export type DocumentVersionList = Static<typeof DocumentVersionListSchema>

export const ListDocumentVersionsResultSchema = Type.Object(
  {
    DocumentVersions: Type.Optional(
      Type.Intersect([
        DocumentVersionListSchema,
        Type.Any({ description: 'The document versions.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        }),
      ]),
    ),
  },
  { ref: 'ListDocumentVersionsResult' },
)

export type ListDocumentVersionsResult = Static<typeof ListDocumentVersionsResultSchema>

export const ListDocumentVersionsRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      DocumentARNSchema,
      Type.Any({
        description: 'The name of the document. You can specify an Amazon Resource Name (ARN).',
      }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
  },
  { ref: 'ListDocumentVersionsRequest' },
)

export type ListDocumentVersionsRequest = Static<typeof ListDocumentVersionsRequestSchema>

export const DocumentIdentifierSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        DocumentARNSchema,
        Type.Any({ description: 'The name of the SSM document.' }),
      ]),
    ),
    CreatedDate: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date the SSM document was created.' }),
      ]),
    ),
    DisplayName: Type.Optional(
      Type.Intersect([
        DocumentDisplayNameSchema,
        Type.Any({
          description:
            'An optional field where you can specify a friendly name for the SSM document. This value can differ for each version of the document. If you want to update this value, see <a>UpdateDocument</a>.',
        }),
      ]),
    ),
    Owner: Type.Optional(
      Type.Intersect([
        DocumentOwnerSchema,
        Type.Any({ description: 'The Amazon Web Services user that created the document.' }),
      ]),
    ),
    VersionName: Type.Optional(
      Type.Intersect([
        DocumentVersionNameSchema,
        Type.Any({
          description:
            'An optional field specifying the version of the artifact associated with the document. For example, "Release 12, Update 6". This value is unique across all versions of a document, and can\'t be changed.',
        }),
      ]),
    ),
    PlatformTypes: Type.Optional(
      Type.Intersect([
        PlatformTypeListSchema,
        Type.Any({ description: 'The operating system platform. ' }),
      ]),
    ),
    DocumentVersion: Type.Optional(
      Type.Intersect([DocumentVersionSchema, Type.Any({ description: 'The document version.' })]),
    ),
    DocumentType: Type.Optional(
      Type.Intersect([DocumentTypeSchema, Type.Any({ description: 'The document type.' })]),
    ),
    SchemaVersion: Type.Optional(
      Type.Intersect([
        DocumentSchemaVersionSchema,
        Type.Any({ description: 'The schema version.' }),
      ]),
    ),
    DocumentFormat: Type.Optional(
      Type.Intersect([
        DocumentFormatSchema,
        Type.Any({ description: 'The document format, either JSON or YAML.' }),
      ]),
    ),
    TargetType: Type.Optional(
      Type.Intersect([
        TargetTypeSchema,
        Type.Any({
          description:
            'The target type which defines the kinds of resources the document can run on. For example, <code>/AWS::EC2::Instance</code>. For a list of valid resource types, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services resource and property types reference</a> in the <i>CloudFormation User Guide</i>. ',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags, or metadata, that have been applied to the document.' }),
      ]),
    ),
    Requires: Type.Optional(
      Type.Intersect([
        DocumentRequiresListSchema,
        Type.Any({
          description:
            'A list of SSM documents required by a document. For example, an <code>ApplicationConfiguration</code> document requires an <code>ApplicationConfigurationSchema</code> document.',
        }),
      ]),
    ),
    ReviewStatus: Type.Optional(
      Type.Intersect([
        ReviewStatusSchema,
        Type.Any({ description: 'The current status of a document review.' }),
      ]),
    ),
    Author: Type.Optional(
      Type.Intersect([
        DocumentAuthorSchema,
        Type.Any({ description: 'The user in your organization who created the document.' }),
      ]),
    ),
  },
  { ref: 'DocumentIdentifier', description: 'Describes the name of a SSM document.' },
)

export type DocumentIdentifier = Static<typeof DocumentIdentifierSchema>

export const DocumentIdentifierListSchema = Type.Array(DocumentIdentifierSchema, {
  ref: 'DocumentIdentifierList',
})

export type DocumentIdentifierList = Static<typeof DocumentIdentifierListSchema>

export const ListDocumentsResultSchema = Type.Object(
  {
    DocumentIdentifiers: Type.Optional(
      Type.Intersect([
        DocumentIdentifierListSchema,
        Type.Any({ description: 'The names of the SSM documents.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        }),
      ]),
    ),
  },
  { ref: 'ListDocumentsResult' },
)

export type ListDocumentsResult = Static<typeof ListDocumentsResultSchema>

export const DocumentFilterKeySchema = Type.Union(
  [
    Type.Literal('Name'),
    Type.Literal('Owner'),
    Type.Literal('PlatformTypes'),
    Type.Literal('DocumentType'),
  ],
  { ref: 'DocumentFilterKey' },
)

export type DocumentFilterKey = Static<typeof DocumentFilterKeySchema>

export const DocumentFilterValueSchema = Type.String({ ref: 'DocumentFilterValue', minLength: 1 })

export type DocumentFilterValue = Static<typeof DocumentFilterValueSchema>

export const DocumentFilterSchema = Type.Object(
  {
    key: Type.Intersect([
      DocumentFilterKeySchema,
      Type.Any({ description: 'The name of the filter.' }),
    ]),
    value: Type.Intersect([
      DocumentFilterValueSchema,
      Type.Any({ description: 'The value of the filter.' }),
    ]),
  },
  {
    ref: 'DocumentFilter',
    description: 'This data type is deprecated. Instead, use <a>DocumentKeyValuesFilter</a>.',
  },
)

export type DocumentFilter = Static<typeof DocumentFilterSchema>

export const DocumentFilterListSchema = Type.Array(DocumentFilterSchema, {
  ref: 'DocumentFilterList',
  minItems: 1,
})

export type DocumentFilterList = Static<typeof DocumentFilterListSchema>

export const DocumentKeyValuesFilterKeySchema = Type.String({
  ref: 'DocumentKeyValuesFilterKey',
  minLength: 1,
  maxLength: 128,
})

export type DocumentKeyValuesFilterKey = Static<typeof DocumentKeyValuesFilterKeySchema>

export const DocumentKeyValuesFilterValueSchema = Type.String({
  ref: 'DocumentKeyValuesFilterValue',
  minLength: 1,
  maxLength: 256,
})

export type DocumentKeyValuesFilterValue = Static<typeof DocumentKeyValuesFilterValueSchema>

export const DocumentKeyValuesFilterValuesSchema = Type.Array(DocumentKeyValuesFilterValueSchema, {
  ref: 'DocumentKeyValuesFilterValues',
})

export type DocumentKeyValuesFilterValues = Static<typeof DocumentKeyValuesFilterValuesSchema>

export const DocumentKeyValuesFilterSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([
        DocumentKeyValuesFilterKeySchema,
        Type.Any({ description: 'The name of the filter key.' }),
      ]),
    ),
    Values: Type.Optional(
      Type.Intersect([
        DocumentKeyValuesFilterValuesSchema,
        Type.Any({ description: 'The value for the filter key.' }),
      ]),
    ),
  },
  {
    ref: 'DocumentKeyValuesFilter',
    description:
      '<p>One or more filters. Use a filter to return a more specific list of documents.</p> <p>For keys, you can specify one or more tags that have been applied to a document. </p> <p>You can also use Amazon Web Services-provided keys, some of which have specific allowed values. These keys and their associated values are as follows:</p> <dl> <dt>DocumentType</dt> <dd> <ul> <li> <p> <code>ApplicationConfiguration</code> </p> </li> <li> <p> <code>ApplicationConfigurationSchema</code> </p> </li> <li> <p> <code>Automation</code> </p> </li> <li> <p> <code>ChangeCalendar</code> </p> </li> <li> <p> <code>Command</code> </p> </li> <li> <p> <code>Package</code> </p> </li> <li> <p> <code>Policy</code> </p> </li> <li> <p> <code>Session</code> </p> </li> </ul> </dd> <dt>Owner</dt> <dd> <p>Note that only one <code>Owner</code> can be specified in a request. For example: <code>Key=Owner,Values=Self</code>.</p> <ul> <li> <p> <code>Amazon</code> </p> </li> <li> <p> <code>Private</code> </p> </li> <li> <p> <code>Public</code> </p> </li> <li> <p> <code>Self</code> </p> </li> <li> <p> <code>ThirdParty</code> </p> </li> </ul> </dd> <dt>PlatformTypes</dt> <dd> <ul> <li> <p> <code>Linux</code> </p> </li> <li> <p> <code>Windows</code> </p> </li> </ul> </dd> </dl> <p> <code>Name</code> is another Amazon Web Services-provided key. If you use <code>Name</code> as a key, you can use a name prefix to return a list of documents. For example, in the Amazon Web Services CLI, to return a list of all documents that begin with <code>Te</code>, run the following command:</p> <p> <code>aws ssm list-documents --filters Key=Name,Values=Te</code> </p> <p>You can also use the <code>TargetType</code> Amazon Web Services-provided key. For a list of valid resource type values that can be used with this key, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services resource and property types reference</a> in the <i>CloudFormation User Guide</i>.</p> <p>If you specify more than two keys, only documents that are identified by all the tags are returned in the results. If you specify more than two values for a key, documents that are identified by any of the values are returned in the results.</p> <p>To specify a custom key-value pair, use the format <code>Key=tag:tagName,Values=valueName</code>.</p> <p>For example, if you created a key called region and are using the Amazon Web Services CLI to call the <code>list-documents</code> command: </p> <p> <code>aws ssm list-documents --filters Key=tag:region,Values=east,west Key=Owner,Values=Self</code> </p>',
  },
)

export type DocumentKeyValuesFilter = Static<typeof DocumentKeyValuesFilterSchema>

export const DocumentKeyValuesFilterListSchema = Type.Array(DocumentKeyValuesFilterSchema, {
  ref: 'DocumentKeyValuesFilterList',
  minItems: 0,
  maxItems: 6,
})

export type DocumentKeyValuesFilterList = Static<typeof DocumentKeyValuesFilterListSchema>

export const ListDocumentsRequestSchema = Type.Object(
  {
    DocumentFilterList: Type.Optional(
      Type.Intersect([
        DocumentFilterListSchema,
        Type.Any({
          description: 'This data type is deprecated. Instead, use <code>Filters</code>.',
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        DocumentKeyValuesFilterListSchema,
        Type.Any({
          description:
            '<p>One or more <code>DocumentKeyValuesFilter</code> objects. Use a filter to return a more specific list of results. For keys, you can specify one or more key-value pair tags that have been applied to a document. Other valid keys include <code>Owner</code>, <code>Name</code>, <code>PlatformTypes</code>, <code>DocumentType</code>, and <code>TargetType</code>. For example, to return documents you own use <code>Key=Owner,Values=Self</code>. To specify a custom key-value pair, use the format <code>Key=tag:tagName,Values=valueName</code>.</p> <note> <p>This API operation only supports filtering documents by using a single tag key and one or more tag values. For example: <code>Key=tag:tagName,Values=valueName1,valueName2</code> </p> </note>',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
  },
  { ref: 'ListDocumentsRequest' },
)

export type ListDocumentsRequest = Static<typeof ListDocumentsRequestSchema>

export const ListInventoryEntriesResultSchema = Type.Object(
  {
    TypeName: Type.Optional(
      Type.Intersect([
        InventoryItemTypeNameSchema,
        Type.Any({ description: 'The type of inventory item returned by the request.' }),
      ]),
    ),
    InstanceId: Type.Optional(
      Type.Intersect([
        InstanceIdSchema,
        Type.Any({
          description:
            'The managed node ID targeted by the request to query inventory information.',
        }),
      ]),
    ),
    SchemaVersion: Type.Optional(
      Type.Intersect([
        InventoryItemSchemaVersionSchema,
        Type.Any({ description: 'The inventory schema version used by the managed node(s).' }),
      ]),
    ),
    CaptureTime: Type.Optional(
      Type.Intersect([
        InventoryItemCaptureTimeSchema,
        Type.Any({
          description: 'The time that inventory information was collected for the managed node(s).',
        }),
      ]),
    ),
    Entries: Type.Optional(
      Type.Intersect([
        InventoryItemEntryListSchema,
        Type.Any({ description: 'A list of inventory items on the managed node(s).' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use when requesting the next set of items. If there are no additional items to return, the string is empty.',
        }),
      ]),
    ),
  },
  { ref: 'ListInventoryEntriesResult' },
)

export type ListInventoryEntriesResult = Static<typeof ListInventoryEntriesResultSchema>

export const ListInventoryEntriesRequestSchema = Type.Object(
  {
    InstanceId: Type.Intersect([
      InstanceIdSchema,
      Type.Any({ description: 'The managed node ID for which you want inventory information.' }),
    ]),
    TypeName: Type.Intersect([
      InventoryItemTypeNameSchema,
      Type.Any({ description: 'The type of inventory item for which you want information.' }),
    ]),
    Filters: Type.Optional(
      Type.Intersect([
        InventoryFilterListSchema,
        Type.Any({
          description:
            'One or more filters. Use a filter to return a more specific list of results.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListInventoryEntriesRequest' },
)

export type ListInventoryEntriesRequest = Static<typeof ListInventoryEntriesRequestSchema>

export const OpsItemIdentitySchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the IAM entity that created the OpsItem event.',
        }),
      ]),
    ),
  },
  {
    ref: 'OpsItemIdentity',
    description: 'Information about the user or resource that created an OpsItem event.',
  },
)

export type OpsItemIdentity = Static<typeof OpsItemIdentitySchema>

export const OpsItemEventSummarySchema = Type.Object(
  {
    OpsItemId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the OpsItem.' })]),
    ),
    EventId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the OpsItem event.' })]),
    ),
    Source: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The source of the OpsItem event.' })]),
    ),
    DetailType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The type of information provided as a detail.' }),
      ]),
    ),
    Detail: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Specific information about the OpsItem event.' }),
      ]),
    ),
    CreatedBy: Type.Optional(
      Type.Intersect([
        OpsItemIdentitySchema,
        Type.Any({
          description: 'Information about the user or resource that created the OpsItem event.',
        }),
      ]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date and time the OpsItem event was created.' }),
      ]),
    ),
  },
  {
    ref: 'OpsItemEventSummary',
    description:
      'Summary information about an OpsItem event or that associated an OpsItem with a related item.',
  },
)

export type OpsItemEventSummary = Static<typeof OpsItemEventSummarySchema>

export const OpsItemEventSummariesSchema = Type.Array(OpsItemEventSummarySchema, {
  ref: 'OpsItemEventSummaries',
})

export type OpsItemEventSummaries = Static<typeof OpsItemEventSummariesSchema>

export const ListOpsItemEventsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. Use this token to get the next set of results. ',
        }),
      ]),
    ),
    Summaries: Type.Optional(
      Type.Intersect([
        OpsItemEventSummariesSchema,
        Type.Any({ description: 'A list of event information for the specified OpsItems.' }),
      ]),
    ),
  },
  { ref: 'ListOpsItemEventsResponse' },
)

export type ListOpsItemEventsResponse = Static<typeof ListOpsItemEventsResponseSchema>

export const OpsItemEventFilterKeySchema = Type.Literal('OpsItemId', {
  ref: 'OpsItemEventFilterKey',
})

export type OpsItemEventFilterKey = Static<typeof OpsItemEventFilterKeySchema>

export const OpsItemEventFilterValueSchema = Type.String({
  ref: 'OpsItemEventFilterValue',
  pattern: '^(oi)-[0-9a-f]{12}$',
  minLength: 1,
  maxLength: 15,
})

export type OpsItemEventFilterValue = Static<typeof OpsItemEventFilterValueSchema>

export const OpsItemEventFilterValuesSchema = Type.Array(OpsItemEventFilterValueSchema, {
  ref: 'OpsItemEventFilterValues',
})

export type OpsItemEventFilterValues = Static<typeof OpsItemEventFilterValuesSchema>

export const OpsItemEventFilterOperatorSchema = Type.Literal('Equal', {
  ref: 'OpsItemEventFilterOperator',
})

export type OpsItemEventFilterOperator = Static<typeof OpsItemEventFilterOperatorSchema>

export const OpsItemEventFilterSchema = Type.Object(
  {
    Key: Type.Intersect([
      OpsItemEventFilterKeySchema,
      Type.Any({
        description:
          'The name of the filter key. Currently, the only supported value is <code>OpsItemId</code>.',
      }),
    ]),
    Values: Type.Intersect([
      OpsItemEventFilterValuesSchema,
      Type.Any({
        description: 'The values for the filter, consisting of one or more OpsItem IDs.',
      }),
    ]),
    Operator: Type.Intersect([
      OpsItemEventFilterOperatorSchema,
      Type.Any({
        description:
          'The operator used by the filter call. Currently, the only supported value is <code>Equal</code>.',
      }),
    ]),
  },
  {
    ref: 'OpsItemEventFilter',
    description:
      'Describes a filter for a specific list of OpsItem events. You can filter event information by using tags. You specify tags by using a key-value pair mapping. ',
  },
)

export type OpsItemEventFilter = Static<typeof OpsItemEventFilterSchema>

export const OpsItemEventFiltersSchema = Type.Array(OpsItemEventFilterSchema, {
  ref: 'OpsItemEventFilters',
})

export type OpsItemEventFilters = Static<typeof OpsItemEventFiltersSchema>

export const OpsItemEventMaxResultsSchema = Type.Integer({
  ref: 'OpsItemEventMaxResults',
  minimum: 1,
  maximum: 50,
})

export type OpsItemEventMaxResults = Static<typeof OpsItemEventMaxResultsSchema>

export const ListOpsItemEventsRequestSchema = Type.Object(
  {
    Filters: Type.Optional(
      Type.Intersect([
        OpsItemEventFiltersSchema,
        Type.Any({
          description:
            'One or more OpsItem filters. Use a filter to return a more specific list of results. ',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        OpsItemEventMaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'A token to start the list. Use this token to get the next set of results. ',
        }),
      ]),
    ),
  },
  { ref: 'ListOpsItemEventsRequest' },
)

export type ListOpsItemEventsRequest = Static<typeof ListOpsItemEventsRequestSchema>

export const OpsItemRelatedItemSummarySchema = Type.Object(
  {
    OpsItemId: Type.Optional(
      Type.Intersect([OpsItemIdSchema, Type.Any({ description: 'The OpsItem ID.' })]),
    ),
    AssociationId: Type.Optional(
      Type.Intersect([
        OpsItemRelatedItemAssociationIdSchema,
        Type.Any({ description: 'The association ID.' }),
      ]),
    ),
    ResourceType: Type.Optional(
      Type.Intersect([
        OpsItemRelatedItemAssociationResourceTypeSchema,
        Type.Any({ description: 'The resource type.' }),
      ]),
    ),
    AssociationType: Type.Optional(
      Type.Intersect([
        OpsItemRelatedItemAssociationTypeSchema,
        Type.Any({ description: 'The association type.' }),
      ]),
    ),
    ResourceUri: Type.Optional(
      Type.Intersect([
        OpsItemRelatedItemAssociationResourceUriSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the related-item resource.' }),
      ]),
    ),
    CreatedBy: Type.Optional(OpsItemIdentitySchema),
    CreatedTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The time the related-item association was created.' }),
      ]),
    ),
    LastModifiedBy: Type.Optional(OpsItemIdentitySchema),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The time the related-item association was last updated.' }),
      ]),
    ),
  },
  {
    ref: 'OpsItemRelatedItemSummary',
    description: 'Summary information about related-item resources for an OpsItem.',
  },
)

export type OpsItemRelatedItemSummary = Static<typeof OpsItemRelatedItemSummarySchema>

export const OpsItemRelatedItemSummariesSchema = Type.Array(OpsItemRelatedItemSummarySchema, {
  ref: 'OpsItemRelatedItemSummaries',
})

export type OpsItemRelatedItemSummaries = Static<typeof OpsItemRelatedItemSummariesSchema>

export const ListOpsItemRelatedItemsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. Use this token to get the next set of results.',
        }),
      ]),
    ),
    Summaries: Type.Optional(
      Type.Intersect([
        OpsItemRelatedItemSummariesSchema,
        Type.Any({ description: 'A list of related-item resources for the specified OpsItem.' }),
      ]),
    ),
  },
  { ref: 'ListOpsItemRelatedItemsResponse' },
)

export type ListOpsItemRelatedItemsResponse = Static<typeof ListOpsItemRelatedItemsResponseSchema>

export const OpsItemRelatedItemsFilterKeySchema = Type.Union(
  [Type.Literal('ResourceType'), Type.Literal('AssociationId'), Type.Literal('ResourceUri')],
  { ref: 'OpsItemRelatedItemsFilterKey' },
)

export type OpsItemRelatedItemsFilterKey = Static<typeof OpsItemRelatedItemsFilterKeySchema>

export const OpsItemRelatedItemsFilterValueSchema = Type.String({
  ref: 'OpsItemRelatedItemsFilterValue',
})

export type OpsItemRelatedItemsFilterValue = Static<typeof OpsItemRelatedItemsFilterValueSchema>

export const OpsItemRelatedItemsFilterValuesSchema = Type.Array(
  OpsItemRelatedItemsFilterValueSchema,
  { ref: 'OpsItemRelatedItemsFilterValues' },
)

export type OpsItemRelatedItemsFilterValues = Static<typeof OpsItemRelatedItemsFilterValuesSchema>

export const OpsItemRelatedItemsFilterOperatorSchema = Type.Literal('Equal', {
  ref: 'OpsItemRelatedItemsFilterOperator',
})

export type OpsItemRelatedItemsFilterOperator = Static<
  typeof OpsItemRelatedItemsFilterOperatorSchema
>

export const OpsItemRelatedItemsFilterSchema = Type.Object(
  {
    Key: Type.Intersect([
      OpsItemRelatedItemsFilterKeySchema,
      Type.Any({
        description:
          'The name of the filter key. Supported values include <code>ResourceUri</code>, <code>ResourceType</code>, or <code>AssociationId</code>.',
      }),
    ]),
    Values: Type.Intersect([
      OpsItemRelatedItemsFilterValuesSchema,
      Type.Any({ description: 'The values for the filter.' }),
    ]),
    Operator: Type.Intersect([
      OpsItemRelatedItemsFilterOperatorSchema,
      Type.Any({
        description:
          'The operator used by the filter call. The only supported operator is <code>EQUAL</code>.',
      }),
    ]),
  },
  {
    ref: 'OpsItemRelatedItemsFilter',
    description: 'Describes a filter for a specific list of related-item resources. ',
  },
)

export type OpsItemRelatedItemsFilter = Static<typeof OpsItemRelatedItemsFilterSchema>

export const OpsItemRelatedItemsFiltersSchema = Type.Array(OpsItemRelatedItemsFilterSchema, {
  ref: 'OpsItemRelatedItemsFilters',
})

export type OpsItemRelatedItemsFilters = Static<typeof OpsItemRelatedItemsFiltersSchema>

export const OpsItemRelatedItemsMaxResultsSchema = Type.Integer({
  ref: 'OpsItemRelatedItemsMaxResults',
  minimum: 1,
  maximum: 50,
})

export type OpsItemRelatedItemsMaxResults = Static<typeof OpsItemRelatedItemsMaxResultsSchema>

export const ListOpsItemRelatedItemsRequestSchema = Type.Object(
  {
    OpsItemId: Type.Optional(
      Type.Intersect([
        OpsItemIdSchema,
        Type.Any({
          description:
            'The ID of the OpsItem for which you want to list all related-item resources.',
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        OpsItemRelatedItemsFiltersSchema,
        Type.Any({
          description:
            'One or more OpsItem filters. Use a filter to return a more specific list of results. ',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        OpsItemRelatedItemsMaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
  },
  { ref: 'ListOpsItemRelatedItemsRequest' },
)

export type ListOpsItemRelatedItemsRequest = Static<typeof ListOpsItemRelatedItemsRequestSchema>

export const OpsMetadataSchema = Type.Object(
  {
    ResourceId: Type.Optional(
      Type.Intersect([
        OpsMetadataResourceIdSchema,
        Type.Any({ description: 'The ID of the Application Manager application.' }),
      ]),
    ),
    OpsMetadataArn: Type.Optional(
      Type.Intersect([
        OpsMetadataArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the OpsMetadata Object or blob.',
        }),
      ]),
    ),
    LastModifiedDate: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date the OpsMetadata object was last updated.' }),
      ]),
    ),
    LastModifiedUser: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The user name who last updated the OpsMetadata object.' }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date the OpsMetadata objects was created.' }),
      ]),
    ),
  },
  {
    ref: 'OpsMetadata',
    description: 'Operational metadata for an application in Application Manager.',
  },
)

export type OpsMetadata = Static<typeof OpsMetadataSchema>

export const OpsMetadataListSchema = Type.Array(OpsMetadataSchema, {
  ref: 'OpsMetadataList',
  minItems: 1,
  maxItems: 50,
})

export type OpsMetadataList = Static<typeof OpsMetadataListSchema>

export const ListOpsMetadataResultSchema = Type.Object(
  {
    OpsMetadataList: Type.Optional(
      Type.Intersect([
        OpsMetadataListSchema,
        Type.Any({ description: 'Returns a list of OpsMetadata objects.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. Use this token to get the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListOpsMetadataResult' },
)

export type ListOpsMetadataResult = Static<typeof ListOpsMetadataResultSchema>

export const OpsMetadataFilterKeySchema = Type.String({
  ref: 'OpsMetadataFilterKey',
  pattern: '^(?!\\s*$).+',
  minLength: 1,
  maxLength: 128,
})

export type OpsMetadataFilterKey = Static<typeof OpsMetadataFilterKeySchema>

export const OpsMetadataFilterValueSchema = Type.String({
  ref: 'OpsMetadataFilterValue',
  minLength: 1,
  maxLength: 1024,
})

export type OpsMetadataFilterValue = Static<typeof OpsMetadataFilterValueSchema>

export const OpsMetadataFilterValueListSchema = Type.Array(OpsMetadataFilterValueSchema, {
  ref: 'OpsMetadataFilterValueList',
  minItems: 1,
  maxItems: 10,
})

export type OpsMetadataFilterValueList = Static<typeof OpsMetadataFilterValueListSchema>

export const OpsMetadataFilterSchema = Type.Object(
  {
    Key: Type.Intersect([OpsMetadataFilterKeySchema, Type.Any({ description: 'A filter key.' })]),
    Values: Type.Intersect([
      OpsMetadataFilterValueListSchema,
      Type.Any({ description: 'A filter value.' }),
    ]),
  },
  {
    ref: 'OpsMetadataFilter',
    description: 'A filter to limit the number of OpsMetadata objects displayed.',
  },
)

export type OpsMetadataFilter = Static<typeof OpsMetadataFilterSchema>

export const OpsMetadataFilterListSchema = Type.Array(OpsMetadataFilterSchema, {
  ref: 'OpsMetadataFilterList',
  minItems: 0,
  maxItems: 10,
})

export type OpsMetadataFilterList = Static<typeof OpsMetadataFilterListSchema>

export const ListOpsMetadataMaxResultsSchema = Type.Integer({
  ref: 'ListOpsMetadataMaxResults',
  minimum: 1,
  maximum: 50,
})

export type ListOpsMetadataMaxResults = Static<typeof ListOpsMetadataMaxResultsSchema>

export const ListOpsMetadataRequestSchema = Type.Object(
  {
    Filters: Type.Optional(
      Type.Intersect([
        OpsMetadataFilterListSchema,
        Type.Any({
          description:
            'One or more filters to limit the number of OpsMetadata objects returned by the call.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        ListOpsMetadataMaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'A token to start the list. Use this token to get the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListOpsMetadataRequest' },
)

export type ListOpsMetadataRequest = Static<typeof ListOpsMetadataRequestSchema>

export const ResourceComplianceSummaryItemSchema = Type.Object(
  {
    ComplianceType: Type.Optional(
      Type.Intersect([ComplianceTypeNameSchema, Type.Any({ description: 'The compliance type.' })]),
    ),
    ResourceType: Type.Optional(
      Type.Intersect([
        ComplianceResourceTypeSchema,
        Type.Any({ description: 'The resource type.' }),
      ]),
    ),
    ResourceId: Type.Optional(
      Type.Intersect([ComplianceResourceIdSchema, Type.Any({ description: 'The resource ID.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ComplianceStatusSchema,
        Type.Any({ description: 'The compliance status for the resource.' }),
      ]),
    ),
    OverallSeverity: Type.Optional(
      Type.Intersect([
        ComplianceSeveritySchema,
        Type.Any({
          description:
            'The highest severity item found for the resource. The resource is compliant for this item.',
        }),
      ]),
    ),
    ExecutionSummary: Type.Optional(
      Type.Intersect([
        ComplianceExecutionSummarySchema,
        Type.Any({ description: 'Information about the execution.' }),
      ]),
    ),
    CompliantSummary: Type.Optional(
      Type.Intersect([
        CompliantSummarySchema,
        Type.Any({ description: 'A list of items that are compliant for the resource.' }),
      ]),
    ),
    NonCompliantSummary: Type.Optional(
      Type.Intersect([
        NonCompliantSummarySchema,
        Type.Any({ description: "A list of items that aren't compliant for the resource." }),
      ]),
    ),
  },
  {
    ref: 'ResourceComplianceSummaryItem',
    description: 'Compliance summary information for a specific resource. ',
  },
)

export type ResourceComplianceSummaryItem = Static<typeof ResourceComplianceSummaryItemSchema>

export const ResourceComplianceSummaryItemListSchema = Type.Array(
  ResourceComplianceSummaryItemSchema,
  { ref: 'ResourceComplianceSummaryItemList' },
)

export type ResourceComplianceSummaryItemList = Static<
  typeof ResourceComplianceSummaryItemListSchema
>

export const ListResourceComplianceSummariesResultSchema = Type.Object(
  {
    ResourceComplianceSummaryItems: Type.Optional(
      Type.Intersect([
        ResourceComplianceSummaryItemListSchema,
        Type.Any({
          description:
            'A summary count for specified or targeted managed nodes. Summary count includes information about compliant and non-compliant State Manager associations, patch status, or custom items according to the filter criteria that you specify. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. Use this token to get the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListResourceComplianceSummariesResult' },
)

export type ListResourceComplianceSummariesResult = Static<
  typeof ListResourceComplianceSummariesResultSchema
>

export const ListResourceComplianceSummariesRequestSchema = Type.Object(
  {
    Filters: Type.Optional(
      Type.Intersect([
        ComplianceStringFilterListSchema,
        Type.Any({
          description:
            'One or more filters. Use a filter to return a more specific list of results.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'A token to start the list. Use this token to get the next set of results. ',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListResourceComplianceSummariesRequest' },
)

export type ListResourceComplianceSummariesRequest = Static<
  typeof ListResourceComplianceSummariesRequestSchema
>

export const ResourceDataSyncStateSchema = Type.String({
  ref: 'ResourceDataSyncState',
  minLength: 1,
  maxLength: 64,
})

export type ResourceDataSyncState = Static<typeof ResourceDataSyncStateSchema>

export const ResourceDataSyncSourceWithStateSchema = Type.Object(
  {
    SourceType: Type.Optional(
      Type.Intersect([
        ResourceDataSyncSourceTypeSchema,
        Type.Any({
          description:
            'The type of data source for the resource data sync. <code>SourceType</code> is either <code>AwsOrganizations</code> (if an organization is present in Organizations) or <code>singleAccountMultiRegions</code>.',
        }),
      ]),
    ),
    AwsOrganizationsSource: Type.Optional(
      Type.Intersect([
        ResourceDataSyncAwsOrganizationsSourceSchema,
        Type.Any({
          description:
            'The field name in <code>SyncSource</code> for the <code>ResourceDataSyncAwsOrganizationsSource</code> type.',
        }),
      ]),
    ),
    SourceRegions: Type.Optional(
      Type.Intersect([
        ResourceDataSyncSourceRegionListSchema,
        Type.Any({
          description:
            'The <code>SyncSource</code> Amazon Web Services Regions included in the resource data sync.',
        }),
      ]),
    ),
    IncludeFutureRegions: Type.Optional(
      Type.Intersect([
        ResourceDataSyncIncludeFutureRegionsSchema,
        Type.Any({
          description:
            'Whether to automatically synchronize and aggregate data from new Amazon Web Services Regions when those Regions come online.',
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        ResourceDataSyncStateSchema,
        Type.Any({
          description:
            "<p>The data type name for including resource data sync state. There are four sync states:</p> <p> <code>OrganizationNotExists</code>: Your organization doesn't exist.</p> <p> <code>NoPermissions</code>: The system can't locate the service-linked role. This role is automatically created when a user creates a resource data sync in Explorer.</p> <p> <code>InvalidOrganizationalUnit</code>: You specified or selected an invalid unit in the resource data sync configuration.</p> <p> <code>TrustedAccessDisabled</code>: You disabled Systems Manager access in the organization in Organizations.</p>",
        }),
      ]),
    ),
    EnableAllOpsDataSources: Type.Optional(
      Type.Intersect([
        ResourceDataSyncEnableAllOpsDataSourcesSchema,
        Type.Any({
          description:
            'When you create a resource data sync, if you choose one of the Organizations options, then Systems Manager automatically enables all OpsData sources in the selected Amazon Web Services Regions for all Amazon Web Services accounts in your organization (or in the selected organization units). For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/Explorer-resouce-data-sync-multiple-accounts-and-regions.html">About multiple account and Region resource data syncs</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ResourceDataSyncSourceWithState',
    description:
      "<p>The data type name for including resource data sync state. There are four sync states:</p> <p> <code>OrganizationNotExists</code> (Your organization doesn't exist)</p> <p> <code>NoPermissions</code> (The system can't locate the service-linked role. This role is automatically created when a user creates a resource data sync in Amazon Web Services Systems Manager Explorer.)</p> <p> <code>InvalidOrganizationalUnit</code> (You specified or selected an invalid unit in the resource data sync configuration.)</p> <p> <code>TrustedAccessDisabled</code> (You disabled Systems Manager access in the organization in Organizations.)</p>",
  },
)

export type ResourceDataSyncSourceWithState = Static<typeof ResourceDataSyncSourceWithStateSchema>

export const LastResourceDataSyncTimeSchema = Type.String({
  ref: 'LastResourceDataSyncTime',
  format: 'date-time',
})

export type LastResourceDataSyncTime = Static<typeof LastResourceDataSyncTimeSchema>

export const LastSuccessfulResourceDataSyncTimeSchema = Type.String({
  ref: 'LastSuccessfulResourceDataSyncTime',
  format: 'date-time',
})

export type LastSuccessfulResourceDataSyncTime = Static<
  typeof LastSuccessfulResourceDataSyncTimeSchema
>

export const ResourceDataSyncLastModifiedTimeSchema = Type.String({
  ref: 'ResourceDataSyncLastModifiedTime',
  format: 'date-time',
})

export type ResourceDataSyncLastModifiedTime = Static<typeof ResourceDataSyncLastModifiedTimeSchema>

export const LastResourceDataSyncStatusSchema = Type.Union(
  [Type.Literal('Successful'), Type.Literal('Failed'), Type.Literal('InProgress')],
  { ref: 'LastResourceDataSyncStatus' },
)

export type LastResourceDataSyncStatus = Static<typeof LastResourceDataSyncStatusSchema>

export const ResourceDataSyncCreatedTimeSchema = Type.String({
  ref: 'ResourceDataSyncCreatedTime',
  format: 'date-time',
})

export type ResourceDataSyncCreatedTime = Static<typeof ResourceDataSyncCreatedTimeSchema>

export const LastResourceDataSyncMessageSchema = Type.String({ ref: 'LastResourceDataSyncMessage' })

export type LastResourceDataSyncMessage = Static<typeof LastResourceDataSyncMessageSchema>

export const ResourceDataSyncItemSchema = Type.Object(
  {
    SyncName: Type.Optional(
      Type.Intersect([
        ResourceDataSyncNameSchema,
        Type.Any({ description: 'The name of the resource data sync.' }),
      ]),
    ),
    SyncType: Type.Optional(
      Type.Intersect([
        ResourceDataSyncTypeSchema,
        Type.Any({
          description:
            'The type of resource data sync. If <code>SyncType</code> is <code>SyncToDestination</code>, then the resource data sync synchronizes data to an S3 bucket. If the <code>SyncType</code> is <code>SyncFromSource</code> then the resource data sync synchronizes data from Organizations or from multiple Amazon Web Services Regions.',
        }),
      ]),
    ),
    SyncSource: Type.Optional(
      Type.Intersect([
        ResourceDataSyncSourceWithStateSchema,
        Type.Any({ description: 'Information about the source where the data was synchronized. ' }),
      ]),
    ),
    S3Destination: Type.Optional(
      Type.Intersect([
        ResourceDataSyncS3DestinationSchema,
        Type.Any({ description: 'Configuration information for the target S3 bucket.' }),
      ]),
    ),
    LastSyncTime: Type.Optional(
      Type.Intersect([
        LastResourceDataSyncTimeSchema,
        Type.Any({ description: 'The last time the configuration attempted to sync (UTC).' }),
      ]),
    ),
    LastSuccessfulSyncTime: Type.Optional(
      Type.Intersect([
        LastSuccessfulResourceDataSyncTimeSchema,
        Type.Any({
          description:
            'The last time the sync operations returned a status of <code>SUCCESSFUL</code> (UTC).',
        }),
      ]),
    ),
    SyncLastModifiedTime: Type.Optional(
      Type.Intersect([
        ResourceDataSyncLastModifiedTimeSchema,
        Type.Any({ description: 'The date and time the resource data sync was changed. ' }),
      ]),
    ),
    LastStatus: Type.Optional(
      Type.Intersect([
        LastResourceDataSyncStatusSchema,
        Type.Any({ description: 'The status reported by the last sync.' }),
      ]),
    ),
    SyncCreatedTime: Type.Optional(
      Type.Intersect([
        ResourceDataSyncCreatedTimeSchema,
        Type.Any({ description: 'The date and time the configuration was created (UTC).' }),
      ]),
    ),
    LastSyncStatusMessage: Type.Optional(
      Type.Intersect([
        LastResourceDataSyncMessageSchema,
        Type.Any({ description: 'The status message details reported by the last sync.' }),
      ]),
    ),
  },
  {
    ref: 'ResourceDataSyncItem',
    description:
      'Information about a resource data sync configuration, including its current status and last successful sync.',
  },
)

export type ResourceDataSyncItem = Static<typeof ResourceDataSyncItemSchema>

export const ResourceDataSyncItemListSchema = Type.Array(ResourceDataSyncItemSchema, {
  ref: 'ResourceDataSyncItemList',
})

export type ResourceDataSyncItemList = Static<typeof ResourceDataSyncItemListSchema>

export const ListResourceDataSyncResultSchema = Type.Object(
  {
    ResourceDataSyncItems: Type.Optional(
      Type.Intersect([
        ResourceDataSyncItemListSchema,
        Type.Any({
          description:
            'A list of your current resource data sync configurations and their statuses.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. Use this token to get the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListResourceDataSyncResult' },
)

export type ListResourceDataSyncResult = Static<typeof ListResourceDataSyncResultSchema>

export const ListResourceDataSyncRequestSchema = Type.Object(
  {
    SyncType: Type.Optional(
      Type.Intersect([
        ResourceDataSyncTypeSchema,
        Type.Any({
          description:
            'View a list of resource data syncs according to the sync type. Specify <code>SyncToDestination</code> to view resource data syncs that synchronize data to an Amazon S3 bucket. Specify <code>SyncFromSource</code> to view resource data syncs from Organizations or from multiple Amazon Web Services Regions.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'A token to start the list. Use this token to get the next set of results. ',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListResourceDataSyncRequest' },
)

export type ListResourceDataSyncRequest = Static<typeof ListResourceDataSyncRequestSchema>

export const ListTagsForResourceResultSchema = Type.Object(
  {
    TagList: Type.Optional(
      Type.Intersect([TagListSchema, Type.Any({ description: 'A list of tags.' })]),
    ),
  },
  { ref: 'ListTagsForResourceResult' },
)

export type ListTagsForResourceResult = Static<typeof ListTagsForResourceResultSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {
    ResourceType: Type.Intersect([
      ResourceTypeForTaggingSchema,
      Type.Any({ description: 'Returns a list of tags for a specific resource type.' }),
    ]),
    ResourceId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'The resource ID for which you want to see a list of tags.' }),
    ]),
  },
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const ModifyDocumentPermissionResponseSchema = Type.Object(
  {},
  { ref: 'ModifyDocumentPermissionResponse' },
)

export type ModifyDocumentPermissionResponse = Static<typeof ModifyDocumentPermissionResponseSchema>

export const ModifyDocumentPermissionRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      DocumentNameSchema,
      Type.Any({ description: 'The name of the document that you want to share.' }),
    ]),
    PermissionType: Type.Intersect([
      DocumentPermissionTypeSchema,
      Type.Any({
        description:
          'The permission type for the document. The permission type can be <i>Share</i>.',
      }),
    ]),
    AccountIdsToAdd: Type.Optional(
      Type.Intersect([
        AccountIdListSchema,
        Type.Any({
          description:
            'The Amazon Web Services users that should have access to the document. The account IDs can either be a group of account IDs or <i>All</i>.',
        }),
      ]),
    ),
    AccountIdsToRemove: Type.Optional(
      Type.Intersect([
        AccountIdListSchema,
        Type.Any({
          description:
            'The Amazon Web Services users that should no longer have access to the document. The Amazon Web Services user can either be a group of account IDs or <i>All</i>. This action has a higher priority than <i>AccountIdsToAdd</i>. If you specify an ID to add and the same ID to remove, the system removes access to the document.',
        }),
      ]),
    ),
    SharedDocumentVersion: Type.Optional(
      Type.Intersect([
        SharedDocumentVersionSchema,
        Type.Any({
          description:
            "(Optional) The version of the document to share. If it isn't specified, the system choose the <code>Default</code> version to share.",
        }),
      ]),
    ),
  },
  { ref: 'ModifyDocumentPermissionRequest' },
)

export type ModifyDocumentPermissionRequest = Static<typeof ModifyDocumentPermissionRequestSchema>

export const DocumentPermissionLimitSchema = Type.Any({ ref: 'DocumentPermissionLimit' })

export type DocumentPermissionLimit = Static<typeof DocumentPermissionLimitSchema>

export const PutComplianceItemsResultSchema = Type.Object({}, { ref: 'PutComplianceItemsResult' })

export type PutComplianceItemsResult = Static<typeof PutComplianceItemsResultSchema>

export const ComplianceItemEntrySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        ComplianceItemIdSchema,
        Type.Any({
          description:
            'The compliance item ID. For example, if the compliance item is a Windows patch, the ID could be the number of the KB article.',
        }),
      ]),
    ),
    Title: Type.Optional(
      Type.Intersect([
        ComplianceItemTitleSchema,
        Type.Any({
          description:
            'The title of the compliance item. For example, if the compliance item is a Windows patch, the title could be the title of the KB article for the patch; for example: Security Update for Active Directory Federation Services. ',
        }),
      ]),
    ),
    Severity: Type.Intersect([
      ComplianceSeveritySchema,
      Type.Any({
        description:
          'The severity of the compliance status. Severity can be one of the following: Critical, High, Medium, Low, Informational, Unspecified.',
      }),
    ]),
    Status: Type.Intersect([
      ComplianceStatusSchema,
      Type.Any({
        description:
          'The status of the compliance item. An item is either COMPLIANT or NON_COMPLIANT.',
      }),
    ]),
    Details: Type.Optional(
      Type.Intersect([
        ComplianceItemDetailsSchema,
        Type.Any({ description: 'A "Key": "Value" tag combination for the compliance item.' }),
      ]),
    ),
  },
  { ref: 'ComplianceItemEntry', description: 'Information about a compliance item.' },
)

export type ComplianceItemEntry = Static<typeof ComplianceItemEntrySchema>

export const ComplianceItemEntryListSchema = Type.Array(ComplianceItemEntrySchema, {
  ref: 'ComplianceItemEntryList',
  minItems: 0,
  maxItems: 10000,
})

export type ComplianceItemEntryList = Static<typeof ComplianceItemEntryListSchema>

export const ComplianceItemContentHashSchema = Type.String({
  ref: 'ComplianceItemContentHash',
  maxLength: 256,
})

export type ComplianceItemContentHash = Static<typeof ComplianceItemContentHashSchema>

export const ComplianceUploadTypeSchema = Type.Union(
  [Type.Literal('COMPLETE'), Type.Literal('PARTIAL')],
  { ref: 'ComplianceUploadType' },
)

export type ComplianceUploadType = Static<typeof ComplianceUploadTypeSchema>

export const PutComplianceItemsRequestSchema = Type.Object(
  {
    ResourceId: Type.Intersect([
      ComplianceResourceIdSchema,
      Type.Any({
        description: 'Specify an ID for this resource. For a managed node, this is the node ID.',
      }),
    ]),
    ResourceType: Type.Intersect([
      ComplianceResourceTypeSchema,
      Type.Any({
        description:
          'Specify the type of resource. <code>ManagedInstance</code> is currently the only supported resource type.',
      }),
    ]),
    ComplianceType: Type.Intersect([
      ComplianceTypeNameSchema,
      Type.Any({
        description:
          'Specify the compliance type. For example, specify Association (for a State Manager association), Patch, or Custom:<code>string</code>.',
      }),
    ]),
    ExecutionSummary: Type.Intersect([
      ComplianceExecutionSummarySchema,
      Type.Any({
        description:
          "A summary of the call execution that includes an execution ID, the type of execution (for example, <code>Command</code>), and the date/time of the execution using a datetime object that is saved in the following format: yyyy-MM-dd'T'HH:mm:ss'Z'.",
      }),
    ]),
    Items: Type.Intersect([
      ComplianceItemEntryListSchema,
      Type.Any({
        description:
          'Information about the compliance as defined by the resource type. For example, for a patch compliance type, <code>Items</code> includes information about the PatchSeverity, Classification, and so on.',
      }),
    ]),
    ItemContentHash: Type.Optional(
      Type.Intersect([
        ComplianceItemContentHashSchema,
        Type.Any({
          description:
            'MD5 or SHA-256 content hash. The content hash is used to determine if existing information should be overwritten or ignored. If the content hashes match, the request to put compliance information is ignored.',
        }),
      ]),
    ),
    UploadType: Type.Optional(
      Type.Intersect([
        ComplianceUploadTypeSchema,
        Type.Any({
          description:
            '<p>The mode for uploading compliance items. You can specify <code>COMPLETE</code> or <code>PARTIAL</code>. In <code>COMPLETE</code> mode, the system overwrites all existing compliance information for the resource. You must provide a full list of compliance items each time you send the request.</p> <p>In <code>PARTIAL</code> mode, the system overwrites compliance information for a specific association. The association must be configured with <code>SyncCompliance</code> set to <code>MANUAL</code>. By default, all requests use <code>COMPLETE</code> mode.</p> <note> <p>This attribute is only valid for association compliance.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'PutComplianceItemsRequest' },
)

export type PutComplianceItemsRequest = Static<typeof PutComplianceItemsRequestSchema>

export const InvalidItemContentExceptionSchema = Type.Any({ ref: 'InvalidItemContentException' })

export type InvalidItemContentException = Static<typeof InvalidItemContentExceptionSchema>

export const TotalSizeLimitExceededExceptionSchema = Type.Any({
  ref: 'TotalSizeLimitExceededException',
})

export type TotalSizeLimitExceededException = Static<typeof TotalSizeLimitExceededExceptionSchema>

export const ItemSizeLimitExceededExceptionSchema = Type.Any({
  ref: 'ItemSizeLimitExceededException',
})

export type ItemSizeLimitExceededException = Static<typeof ItemSizeLimitExceededExceptionSchema>

export const ComplianceTypeCountLimitExceededExceptionSchema = Type.Any({
  ref: 'ComplianceTypeCountLimitExceededException',
})

export type ComplianceTypeCountLimitExceededException = Static<
  typeof ComplianceTypeCountLimitExceededExceptionSchema
>

export const PutInventoryMessageSchema = Type.String({ ref: 'PutInventoryMessage' })

export type PutInventoryMessage = Static<typeof PutInventoryMessageSchema>

export const PutInventoryResultSchema = Type.Object(
  {
    Message: Type.Optional(
      Type.Intersect([
        PutInventoryMessageSchema,
        Type.Any({ description: 'Information about the request.' }),
      ]),
    ),
  },
  { ref: 'PutInventoryResult' },
)

export type PutInventoryResult = Static<typeof PutInventoryResultSchema>

export const InventoryItemContentContextSchema = Type.Record(Type.String(), AttributeValueSchema, {
  ref: 'InventoryItemContentContext',
  minProperties: 0,
  maxProperties: 50,
})

export type InventoryItemContentContext = Static<typeof InventoryItemContentContextSchema>

export const InventoryItemSchema = Type.Object(
  {
    TypeName: Type.Intersect([
      InventoryItemTypeNameSchema,
      Type.Any({
        description:
          'The name of the inventory type. Default inventory item type names start with <code>AWS</code>. Custom inventory type names will start with Custom. Default inventory item types include the following: <code>AWS:AWSComponent</code>, <code>AWS:Application</code>, <code>AWS:InstanceInformation</code>, <code>AWS:Network</code>, and <code>AWS:WindowsUpdate</code>.',
      }),
    ]),
    SchemaVersion: Type.Intersect([
      InventoryItemSchemaVersionSchema,
      Type.Any({ description: 'The schema version for the inventory item.' }),
    ]),
    CaptureTime: Type.Intersect([
      InventoryItemCaptureTimeSchema,
      Type.Any({ description: 'The time the inventory information was collected.' }),
    ]),
    ContentHash: Type.Optional(
      Type.Intersect([
        InventoryItemContentHashSchema,
        Type.Any({
          description:
            "MD5 hash of the inventory item type contents. The content hash is used to determine whether to update inventory information. The PutInventory API doesn't update the inventory item type contents if the MD5 hash hasn't changed since last update. ",
        }),
      ]),
    ),
    Content: Type.Optional(
      Type.Intersect([
        InventoryItemEntryListSchema,
        Type.Any({ description: 'The inventory data of the inventory type.' }),
      ]),
    ),
    Context: Type.Optional(
      Type.Intersect([
        InventoryItemContentContextSchema,
        Type.Any({
          description:
            'A map of associated properties for a specified inventory type. For example, with this attribute, you can specify the <code>ExecutionId</code>, <code>ExecutionType</code>, <code>ComplianceType</code> properties of the <code>AWS:ComplianceItem</code> type.',
        }),
      ]),
    ),
  },
  {
    ref: 'InventoryItem',
    description: 'Information collected from managed nodes based on your inventory policy document',
  },
)

export type InventoryItem = Static<typeof InventoryItemSchema>

export const InventoryItemListSchema = Type.Array(InventoryItemSchema, {
  ref: 'InventoryItemList',
  minItems: 1,
  maxItems: 30,
})

export type InventoryItemList = Static<typeof InventoryItemListSchema>

export const PutInventoryRequestSchema = Type.Object(
  {
    InstanceId: Type.Intersect([
      InstanceIdSchema,
      Type.Any({
        description: 'An managed node ID where you want to add or update inventory items.',
      }),
    ]),
    Items: Type.Intersect([
      InventoryItemListSchema,
      Type.Any({
        description: 'The inventory items that you want to add or update on managed nodes.',
      }),
    ]),
  },
  { ref: 'PutInventoryRequest' },
)

export type PutInventoryRequest = Static<typeof PutInventoryRequestSchema>

export const ItemContentMismatchExceptionSchema = Type.Any({ ref: 'ItemContentMismatchException' })

export type ItemContentMismatchException = Static<typeof ItemContentMismatchExceptionSchema>

export const CustomSchemaCountLimitExceededExceptionSchema = Type.Any({
  ref: 'CustomSchemaCountLimitExceededException',
})

export type CustomSchemaCountLimitExceededException = Static<
  typeof CustomSchemaCountLimitExceededExceptionSchema
>

export const UnsupportedInventorySchemaVersionExceptionSchema = Type.Any({
  ref: 'UnsupportedInventorySchemaVersionException',
})

export type UnsupportedInventorySchemaVersionException = Static<
  typeof UnsupportedInventorySchemaVersionExceptionSchema
>

export const UnsupportedInventoryItemContextExceptionSchema = Type.Any({
  ref: 'UnsupportedInventoryItemContextException',
})

export type UnsupportedInventoryItemContextException = Static<
  typeof UnsupportedInventoryItemContextExceptionSchema
>

export const InvalidInventoryItemContextExceptionSchema = Type.Any({
  ref: 'InvalidInventoryItemContextException',
})

export type InvalidInventoryItemContextException = Static<
  typeof InvalidInventoryItemContextExceptionSchema
>

export const SubTypeCountLimitExceededExceptionSchema = Type.Any({
  ref: 'SubTypeCountLimitExceededException',
})

export type SubTypeCountLimitExceededException = Static<
  typeof SubTypeCountLimitExceededExceptionSchema
>

export const PutParameterResultSchema = Type.Object(
  {
    Version: Type.Optional(
      Type.Intersect([
        PSParameterVersionSchema,
        Type.Any({
          description:
            "The new version number of a parameter. If you edit a parameter value, Parameter Store automatically creates a new version and assigns this new version a unique ID. You can reference a parameter version ID in API operations or in Systems Manager documents (SSM documents). By default, if you don't specify a specific version, the system returns the latest parameter value when a parameter is called.",
        }),
      ]),
    ),
    Tier: Type.Optional(
      Type.Intersect([
        ParameterTierSchema,
        Type.Any({ description: 'The tier assigned to the parameter.' }),
      ]),
    ),
  },
  { ref: 'PutParameterResult' },
)

export type PutParameterResult = Static<typeof PutParameterResultSchema>

export const ParameterPoliciesSchema = Type.String({
  ref: 'ParameterPolicies',
  minLength: 1,
  maxLength: 4096,
})

export type ParameterPolicies = Static<typeof ParameterPoliciesSchema>

export const PutParameterRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      PSParameterNameSchema,
      Type.Any({
        description:
          '<p>The fully qualified name of the parameter that you want to add to the system. The fully qualified name includes the complete hierarchy of the parameter path and name. For parameters in a hierarchy, you must include a leading forward slash character (/) when you create or reference a parameter. For example: <code>/Dev/DBServer/MySQL/db-string13</code> </p> <p>Naming Constraints:</p> <ul> <li> <p>Parameter names are case sensitive.</p> </li> <li> <p>A parameter name must be unique within an Amazon Web Services Region</p> </li> <li> <p>A parameter name can\'t be prefixed with "<code>aws</code>" or "<code>ssm</code>" (case-insensitive).</p> </li> <li> <p>Parameter names can include only the following symbols and letters: <code>a-zA-Z0-9_.-</code> </p> <p>In addition, the slash character ( / ) is used to delineate hierarchies in parameter names. For example: <code>/Dev/Production/East/Project-ABC/MyParameter</code> </p> </li> <li> <p>A parameter name can\'t include spaces.</p> </li> <li> <p>Parameter hierarchies are limited to a maximum depth of fifteen levels.</p> </li> </ul> <p>For additional information about valid values for parameter names, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-su-create.html">Creating Systems Manager parameters</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> <note> <p>The maximum length constraint of 2048 characters listed below includes 1037 characters reserved for internal use by Systems Manager. The maximum length for a parameter name that you create is 1011 characters. This includes the characters in the ARN that precede the name you specify, such as <code>arn:aws:ssm:us-east-2:111122223333:parameter/</code>.</p> </note>',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        ParameterDescriptionSchema,
        Type.Any({
          description:
            "<p>Information about the parameter that you want to add to the system. Optional but recommended.</p> <important> <p>Don't enter personally identifiable information in this field.</p> </important>",
        }),
      ]),
    ),
    Value: Type.Intersect([
      PSParameterValueSchema,
      Type.Any({
        description:
          "<p>The parameter value that you want to add to the system. Standard parameters have a value limit of 4 KB. Advanced parameters have a value limit of 8 KB.</p> <note> <p>Parameters can't be referenced or nested in the values of other parameters. You can't include <code>{{}}</code> or <code>{{ssm:<i>parameter-name</i>}}</code> in a parameter value.</p> </note>",
      }),
    ]),
    Type: Type.Optional(
      Type.Intersect([
        ParameterTypeSchema,
        Type.Any({
          description:
            "<p>The type of parameter that you want to add to the system.</p> <note> <p> <code>SecureString</code> isn't currently supported for CloudFormation templates.</p> </note> <p>Items in a <code>StringList</code> must be separated by a comma (,). You can't use other punctuation or special character to escape items in the list. If you have a parameter value that requires a comma, then use the <code>String</code> data type.</p> <important> <p>Specifying a parameter type isn't required when updating a parameter. You must specify a parameter type when creating a parameter.</p> </important>",
        }),
      ]),
    ),
    KeyId: Type.Optional(
      Type.Intersect([
        ParameterKeyIdSchema,
        Type.Any({
          description:
            "<p>The Key Management Service (KMS) ID that you want to use to encrypt a parameter. Use a custom key for better security. Required for parameters that use the <code>SecureString</code> data type.</p> <p>If you don't specify a key ID, the system uses the default key associated with your Amazon Web Services account which is not as secure as using a custom key.</p> <ul> <li> <p>To use a custom KMS key, choose the <code>SecureString</code> data type with the <code>Key ID</code> parameter.</p> </li> </ul>",
        }),
      ]),
    ),
    Overwrite: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Overwrite an existing parameter. The default value is <code>false</code>.',
        }),
      ]),
    ),
    AllowedPattern: Type.Optional(
      Type.Intersect([
        AllowedPatternSchema,
        Type.Any({
          description:
            'A regular expression used to validate the parameter value. For example, for String types with values restricted to numbers, you can specify the following: AllowedPattern=^\\d+$ ',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            '<p>Optional metadata that you assign to a resource. Tags enable you to categorize a resource in different ways, such as by purpose, owner, or environment. For example, you might want to tag a Systems Manager parameter to identify the type of resource to which it applies, the environment, or the type of configuration data referenced by the parameter. In this case, you could specify the following key-value pairs:</p> <ul> <li> <p> <code>Key=Resource,Value=S3bucket</code> </p> </li> <li> <p> <code>Key=OS,Value=Windows</code> </p> </li> <li> <p> <code>Key=ParameterType,Value=LicenseKey</code> </p> </li> </ul> <note> <p>To add tags to an existing Systems Manager parameter, use the <a>AddTagsToResource</a> operation.</p> </note>',
        }),
      ]),
    ),
    Tier: Type.Optional(
      Type.Intersect([
        ParameterTierSchema,
        Type.Any({
          description:
            '<p>The parameter tier to assign to a parameter.</p> <p>Parameter Store offers a standard tier and an advanced tier for parameters. Standard parameters have a content size limit of 4 KB and can\'t be configured to use parameter policies. You can create a maximum of 10,000 standard parameters for each Region in an Amazon Web Services account. Standard parameters are offered at no additional cost. </p> <p>Advanced parameters have a content size limit of 8 KB and can be configured to use parameter policies. You can create a maximum of 100,000 advanced parameters for each Region in an Amazon Web Services account. Advanced parameters incur a charge. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-advanced-parameters.html">Standard and advanced parameter tiers</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> <p>You can change a standard parameter to an advanced parameter any time. But you can\'t revert an advanced parameter to a standard parameter. Reverting an advanced parameter to a standard parameter would result in data loss because the system would truncate the size of the parameter from 8 KB to 4 KB. Reverting would also remove any policies attached to the parameter. Lastly, advanced parameters use a different form of encryption than standard parameters. </p> <p>If you no longer need an advanced parameter, or if you no longer want to incur charges for an advanced parameter, you must delete it and recreate it as a new standard parameter. </p> <p> <b>Using the Default Tier Configuration</b> </p> <p>In <code>PutParameter</code> requests, you can specify the tier to create the parameter in. Whenever you specify a tier in the request, Parameter Store creates or updates the parameter according to that request. However, if you don\'t specify a tier in a request, Parameter Store assigns the tier based on the current Parameter Store default tier configuration.</p> <p>The default tier when you begin using Parameter Store is the standard-parameter tier. If you use the advanced-parameter tier, you can specify one of the following as the default:</p> <ul> <li> <p> <b>Advanced</b>: With this option, Parameter Store evaluates all requests as advanced parameters. </p> </li> <li> <p> <b>Intelligent-Tiering</b>: With this option, Parameter Store evaluates each request to determine if the parameter is standard or advanced. </p> <p>If the request doesn\'t include any options that require an advanced parameter, the parameter is created in the standard-parameter tier. If one or more options requiring an advanced parameter are included in the request, Parameter Store create a parameter in the advanced-parameter tier.</p> <p>This approach helps control your parameter-related costs by always creating standard parameters unless an advanced parameter is necessary. </p> </li> </ul> <p>Options that require an advanced parameter include the following:</p> <ul> <li> <p>The content size of the parameter is more than 4 KB.</p> </li> <li> <p>The parameter uses a parameter policy.</p> </li> <li> <p>More than 10,000 parameters already exist in your Amazon Web Services account in the current Amazon Web Services Region.</p> </li> </ul> <p>For more information about configuring the default tier option, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/ps-default-tier.html">Specifying a default parameter tier</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
        }),
      ]),
    ),
    Policies: Type.Optional(
      Type.Intersect([
        ParameterPoliciesSchema,
        Type.Any({
          description:
            "<p>One or more policies to apply to a parameter. This operation takes a JSON array. Parameter Store, a capability of Amazon Web Services Systems Manager supports the following policy types:</p> <p>Expiration: This policy deletes the parameter after it expires. When you create the policy, you specify the expiration date. You can update the expiration date and time by updating the policy. Updating the <i>parameter</i> doesn't affect the expiration date and time. When the expiration time is reached, Parameter Store deletes the parameter.</p> <p>ExpirationNotification: This policy initiates an event in Amazon CloudWatch Events that notifies you about the expiration. By using this policy, you can receive notification before or after the expiration time is reached, in units of days or hours.</p> <p>NoChangeNotification: This policy initiates a CloudWatch Events event if a parameter hasn't been modified for a specified period of time. This policy type is useful when, for example, a secret needs to be changed within a period of time, but it hasn't been changed.</p> <p>All existing policies are preserved until you send new policies or an empty policy. For more information about parameter policies, see <a href=\"https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-policies.html\">Assigning parameter policies</a>. </p>",
        }),
      ]),
    ),
    DataType: Type.Optional(
      Type.Intersect([
        ParameterDataTypeSchema,
        Type.Any({
          description:
            '<p>The data type for a <code>String</code> parameter. Supported data types include plain text and Amazon Machine Image (AMI) IDs.</p> <p> <b>The following data type values are supported.</b> </p> <ul> <li> <p> <code>text</code> </p> </li> <li> <p> <code>aws:ec2:image</code> </p> </li> <li> <p> <code>aws:ssm:integration</code> </p> </li> </ul> <p>When you create a <code>String</code> parameter and specify <code>aws:ec2:image</code>, Amazon Web Services Systems Manager validates the parameter value is in the required format, such as <code>ami-12345abcdeEXAMPLE</code>, and that the specified AMI is available in your Amazon Web Services account.</p> <note> <p>If the action is successful, the service sends back an HTTP 200 response which indicates a successful <code>PutParameter</code> call for all cases except for data type <code>aws:ec2:image</code>. If you call <code>PutParameter</code> with <code>aws:ec2:image</code> data type, a successful HTTP 200 response does not guarantee that your parameter was successfully created or updated. The <code>aws:ec2:image</code> value is validated asynchronously, and the <code>PutParameter</code> call returns before the validation is complete. If you submit an invalid AMI value, the PutParameter operation will return success, but the asynchronous validation will fail and the parameter will not be created or updated. To monitor whether your <code>aws:ec2:image</code> parameters are created successfully, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-cwe.html">Setting up notifications or trigger actions based on Parameter Store events</a>. For more information about AMI format validation , see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-ec2-aliases.html">Native parameter support for Amazon Machine Image (AMI) IDs</a>. </p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'PutParameterRequest' },
)

export type PutParameterRequest = Static<typeof PutParameterRequestSchema>

export const ParameterLimitExceededSchema = Type.Any({ ref: 'ParameterLimitExceeded' })

export type ParameterLimitExceeded = Static<typeof ParameterLimitExceededSchema>

export const ParameterAlreadyExistsSchema = Type.Any({ ref: 'ParameterAlreadyExists' })

export type ParameterAlreadyExists = Static<typeof ParameterAlreadyExistsSchema>

export const HierarchyLevelLimitExceededExceptionSchema = Type.Any({
  ref: 'HierarchyLevelLimitExceededException',
})

export type HierarchyLevelLimitExceededException = Static<
  typeof HierarchyLevelLimitExceededExceptionSchema
>

export const HierarchyTypeMismatchExceptionSchema = Type.Any({
  ref: 'HierarchyTypeMismatchException',
})

export type HierarchyTypeMismatchException = Static<typeof HierarchyTypeMismatchExceptionSchema>

export const InvalidAllowedPatternExceptionSchema = Type.Any({
  ref: 'InvalidAllowedPatternException',
})

export type InvalidAllowedPatternException = Static<typeof InvalidAllowedPatternExceptionSchema>

export const ParameterMaxVersionLimitExceededSchema = Type.Any({
  ref: 'ParameterMaxVersionLimitExceeded',
})

export type ParameterMaxVersionLimitExceeded = Static<typeof ParameterMaxVersionLimitExceededSchema>

export const ParameterPatternMismatchExceptionSchema = Type.Any({
  ref: 'ParameterPatternMismatchException',
})

export type ParameterPatternMismatchException = Static<
  typeof ParameterPatternMismatchExceptionSchema
>

export const UnsupportedParameterTypeSchema = Type.Any({ ref: 'UnsupportedParameterType' })

export type UnsupportedParameterType = Static<typeof UnsupportedParameterTypeSchema>

export const PoliciesLimitExceededExceptionSchema = Type.Any({
  ref: 'PoliciesLimitExceededException',
})

export type PoliciesLimitExceededException = Static<typeof PoliciesLimitExceededExceptionSchema>

export const InvalidPolicyTypeExceptionSchema = Type.Any({ ref: 'InvalidPolicyTypeException' })

export type InvalidPolicyTypeException = Static<typeof InvalidPolicyTypeExceptionSchema>

export const InvalidPolicyAttributeExceptionSchema = Type.Any({
  ref: 'InvalidPolicyAttributeException',
})

export type InvalidPolicyAttributeException = Static<typeof InvalidPolicyAttributeExceptionSchema>

export const IncompatiblePolicyExceptionSchema = Type.Any({ ref: 'IncompatiblePolicyException' })

export type IncompatiblePolicyException = Static<typeof IncompatiblePolicyExceptionSchema>

export const PutResourcePolicyResponseSchema = Type.Object(
  {
    PolicyId: Type.Optional(
      Type.Intersect([
        PolicyIdSchema,
        Type.Any({
          description:
            'The policy ID. To update a policy, you must specify <code>PolicyId</code> and <code>PolicyHash</code>.',
        }),
      ]),
    ),
    PolicyHash: Type.Optional(
      Type.Intersect([
        PolicyHashSchema,
        Type.Any({ description: 'ID of the current policy version.' }),
      ]),
    ),
  },
  { ref: 'PutResourcePolicyResponse' },
)

export type PutResourcePolicyResponse = Static<typeof PutResourcePolicyResponseSchema>

export const PutResourcePolicyRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ResourceArnStringSchema,
      Type.Any({
        description:
          'Amazon Resource Name (ARN) of the resource to which you want to attach a policy.',
      }),
    ]),
    Policy: Type.Intersect([
      PolicySchema,
      Type.Any({ description: 'A policy you want to associate with a resource.' }),
    ]),
    PolicyId: Type.Optional(
      Type.Intersect([PolicyIdSchema, Type.Any({ description: 'The policy ID.' })]),
    ),
    PolicyHash: Type.Optional(
      Type.Intersect([
        PolicyHashSchema,
        Type.Any({
          description:
            'ID of the current policy version. The hash helps to prevent a situation where multiple users attempt to overwrite a policy. You must provide this hash when updating or deleting a policy.',
        }),
      ]),
    ),
  },
  { ref: 'PutResourcePolicyRequest' },
)

export type PutResourcePolicyRequest = Static<typeof PutResourcePolicyRequestSchema>

export const ResourcePolicyLimitExceededExceptionSchema = Type.Any({
  ref: 'ResourcePolicyLimitExceededException',
})

export type ResourcePolicyLimitExceededException = Static<
  typeof ResourcePolicyLimitExceededExceptionSchema
>

export const RegisterDefaultPatchBaselineResultSchema = Type.Object(
  {
    BaselineId: Type.Optional(
      Type.Intersect([
        BaselineIdSchema,
        Type.Any({ description: 'The ID of the default patch baseline.' }),
      ]),
    ),
  },
  { ref: 'RegisterDefaultPatchBaselineResult' },
)

export type RegisterDefaultPatchBaselineResult = Static<
  typeof RegisterDefaultPatchBaselineResultSchema
>

export const RegisterDefaultPatchBaselineRequestSchema = Type.Object(
  {
    BaselineId: Type.Intersect([
      BaselineIdSchema,
      Type.Any({
        description: 'The ID of the patch baseline that should be the default patch baseline.',
      }),
    ]),
  },
  { ref: 'RegisterDefaultPatchBaselineRequest' },
)

export type RegisterDefaultPatchBaselineRequest = Static<
  typeof RegisterDefaultPatchBaselineRequestSchema
>

export const RegisterPatchBaselineForPatchGroupResultSchema = Type.Object(
  {
    BaselineId: Type.Optional(
      Type.Intersect([
        BaselineIdSchema,
        Type.Any({
          description: 'The ID of the patch baseline the patch group was registered with.',
        }),
      ]),
    ),
    PatchGroup: Type.Optional(
      Type.Intersect([
        PatchGroupSchema,
        Type.Any({
          description: 'The name of the patch group registered with the patch baseline.',
        }),
      ]),
    ),
  },
  { ref: 'RegisterPatchBaselineForPatchGroupResult' },
)

export type RegisterPatchBaselineForPatchGroupResult = Static<
  typeof RegisterPatchBaselineForPatchGroupResultSchema
>

export const RegisterPatchBaselineForPatchGroupRequestSchema = Type.Object(
  {
    BaselineId: Type.Intersect([
      BaselineIdSchema,
      Type.Any({ description: 'The ID of the patch baseline to register with the patch group.' }),
    ]),
    PatchGroup: Type.Intersect([
      PatchGroupSchema,
      Type.Any({
        description: 'The name of the patch group to be registered with the patch baseline.',
      }),
    ]),
  },
  { ref: 'RegisterPatchBaselineForPatchGroupRequest' },
)

export type RegisterPatchBaselineForPatchGroupRequest = Static<
  typeof RegisterPatchBaselineForPatchGroupRequestSchema
>

export const AlreadyExistsExceptionSchema = Type.Any({ ref: 'AlreadyExistsException' })

export type AlreadyExistsException = Static<typeof AlreadyExistsExceptionSchema>

export const RegisterTargetWithMaintenanceWindowResultSchema = Type.Object(
  {
    WindowTargetId: Type.Optional(
      Type.Intersect([
        MaintenanceWindowTargetIdSchema,
        Type.Any({ description: 'The ID of the target definition in this maintenance window.' }),
      ]),
    ),
  },
  { ref: 'RegisterTargetWithMaintenanceWindowResult' },
)

export type RegisterTargetWithMaintenanceWindowResult = Static<
  typeof RegisterTargetWithMaintenanceWindowResultSchema
>

export const RegisterTargetWithMaintenanceWindowRequestSchema = Type.Object(
  {
    WindowId: Type.Intersect([
      MaintenanceWindowIdSchema,
      Type.Any({
        description: 'The ID of the maintenance window the target should be registered with.',
      }),
    ]),
    ResourceType: Type.Intersect([
      MaintenanceWindowResourceTypeSchema,
      Type.Any({ description: 'The type of target being registered with the maintenance window.' }),
    ]),
    Targets: Type.Intersect([
      TargetsSchema,
      Type.Any({
        description:
          '<p>The targets to register with the maintenance window. In other words, the managed nodes to run commands on when the maintenance window runs.</p> <note> <p>If a single maintenance window task is registered with multiple targets, its task invocations occur sequentially and not in parallel. If your task must run on multiple targets at the same time, register a task for each target individually and assign each task the same priority level.</p> </note> <p>You can specify targets using managed node IDs, resource group names, or tags that have been applied to managed nodes.</p> <p> <b>Example 1</b>: Specify managed node IDs</p> <p> <code>Key=InstanceIds,Values=&lt;instance-id-1&gt;,&lt;instance-id-2&gt;,&lt;instance-id-3&gt;</code> </p> <p> <b>Example 2</b>: Use tag key-pairs applied to managed nodes</p> <p> <code>Key=tag:&lt;my-tag-key&gt;,Values=&lt;my-tag-value-1&gt;,&lt;my-tag-value-2&gt;</code> </p> <p> <b>Example 3</b>: Use tag-keys applied to managed nodes</p> <p> <code>Key=tag-key,Values=&lt;my-tag-key-1&gt;,&lt;my-tag-key-2&gt;</code> </p> <p> <b>Example 4</b>: Use resource group names</p> <p> <code>Key=resource-groups:Name,Values=&lt;resource-group-name&gt;</code> </p> <p> <b>Example 5</b>: Use filters for resource group types</p> <p> <code>Key=resource-groups:ResourceTypeFilters,Values=&lt;resource-type-1&gt;,&lt;resource-type-2&gt;</code> </p> <note> <p>For <code>Key=resource-groups:ResourceTypeFilters</code>, specify resource types in the following format</p> <p> <code>Key=resource-groups:ResourceTypeFilters,Values=AWS::EC2::INSTANCE,AWS::EC2::VPC</code> </p> </note> <p>For more information about these examples formats, including the best use case for each one, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/mw-cli-tutorial-targets-examples.html">Examples: Register targets with a maintenance window</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
      }),
    ]),
    OwnerInformation: Type.Optional(
      Type.Intersect([
        OwnerInformationSchema,
        Type.Any({
          description:
            'User-provided value that will be included in any Amazon CloudWatch Events events raised while running tasks for these targets in this maintenance window.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        MaintenanceWindowNameSchema,
        Type.Any({ description: 'An optional name for the target.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        MaintenanceWindowDescriptionSchema,
        Type.Any({ description: 'An optional description for the target.' }),
      ]),
    ),
    ClientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({ description: 'User-provided idempotency token.' }),
      ]),
    ),
  },
  { ref: 'RegisterTargetWithMaintenanceWindowRequest' },
)

export type RegisterTargetWithMaintenanceWindowRequest = Static<
  typeof RegisterTargetWithMaintenanceWindowRequestSchema
>

export const RegisterTaskWithMaintenanceWindowResultSchema = Type.Object(
  {
    WindowTaskId: Type.Optional(
      Type.Intersect([
        MaintenanceWindowTaskIdSchema,
        Type.Any({ description: 'The ID of the task in the maintenance window.' }),
      ]),
    ),
  },
  { ref: 'RegisterTaskWithMaintenanceWindowResult' },
)

export type RegisterTaskWithMaintenanceWindowResult = Static<
  typeof RegisterTaskWithMaintenanceWindowResultSchema
>

export const RegisterTaskWithMaintenanceWindowRequestSchema = Type.Object(
  {
    WindowId: Type.Intersect([
      MaintenanceWindowIdSchema,
      Type.Any({ description: 'The ID of the maintenance window the task should be added to.' }),
    ]),
    Targets: Type.Optional(
      Type.Intersect([
        TargetsSchema,
        Type.Any({
          description:
            '<p>The targets (either managed nodes or maintenance window targets).</p> <note> <p>One or more targets must be specified for maintenance window Run Command-type tasks. Depending on the task, targets are optional for other maintenance window task types (Automation, Lambda, and Step Functions). For more information about running tasks that don\'t specify targets, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/maintenance-windows-targetless-tasks.html">Registering maintenance window tasks without targets</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> </note> <p>Specify managed nodes using the following format: </p> <p> <code>Key=InstanceIds,Values=&lt;instance-id-1&gt;,&lt;instance-id-2&gt;</code> </p> <p>Specify maintenance window targets using the following format:</p> <p> <code>Key=WindowTargetIds,Values=&lt;window-target-id-1&gt;,&lt;window-target-id-2&gt;</code> </p>',
        }),
      ]),
    ),
    TaskArn: Type.Intersect([
      MaintenanceWindowTaskArnSchema,
      Type.Any({ description: 'The ARN of the task to run.' }),
    ]),
    ServiceRoleArn: Type.Optional(
      Type.Intersect([
        ServiceRoleSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the IAM service role for Amazon Web Services Systems Manager to assume when running a maintenance window task. If you do not specify a service role ARN, Systems Manager uses your account\'s service-linked role. If no service-linked role for Systems Manager exists in your account, it is created when you run <code>RegisterTaskWithMaintenanceWindow</code>.</p> <p>For more information, see the following topics in the in the <i>Amazon Web Services Systems Manager User Guide</i>:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/using-service-linked-roles.html#slr-permissions">Using service-linked roles for Systems Manager</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-maintenance-permissions.html#maintenance-window-tasks-service-role">Should I use a service-linked role or a custom service role to run maintenance window tasks? </a> </p> </li> </ul>',
        }),
      ]),
    ),
    TaskType: Type.Intersect([
      MaintenanceWindowTaskTypeSchema,
      Type.Any({ description: 'The type of task being registered.' }),
    ]),
    TaskParameters: Type.Optional(
      Type.Intersect([
        MaintenanceWindowTaskParametersSchema,
        Type.Any({
          description:
            '<p>The parameters that should be passed to the task when it is run.</p> <note> <p> <code>TaskParameters</code> has been deprecated. To specify parameters to pass to a task when it runs, instead use the <code>Parameters</code> option in the <code>TaskInvocationParameters</code> structure. For information about how Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> </note>',
        }),
      ]),
    ),
    TaskInvocationParameters: Type.Optional(
      Type.Intersect([
        MaintenanceWindowTaskInvocationParametersSchema,
        Type.Any({
          description:
            'The parameters that the task should use during execution. Populate only the fields that match the task type. All other fields should be empty. ',
        }),
      ]),
    ),
    Priority: Type.Optional(
      Type.Intersect([
        MaintenanceWindowTaskPrioritySchema,
        Type.Any({
          description:
            'The priority of the task in the maintenance window, the lower the number the higher the priority. Tasks in a maintenance window are scheduled in priority order with tasks that have the same priority scheduled in parallel.',
        }),
      ]),
    ),
    MaxConcurrency: Type.Optional(
      Type.Intersect([
        MaxConcurrencySchema,
        Type.Any({
          description:
            '<p>The maximum number of targets this task can be run for, in parallel.</p> <note> <p>Although this element is listed as "Required: No", a value can be omitted only when you are registering or updating a <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/maintenance-windows-targetless-tasks.html">targetless task</a> You must provide a value in all other cases.</p> <p>For maintenance window tasks without a target specified, you can\'t supply a value for this option. Instead, the system inserts a placeholder value of <code>1</code>. This value doesn\'t affect the running of your task.</p> </note>',
        }),
      ]),
    ),
    MaxErrors: Type.Optional(
      Type.Intersect([
        MaxErrorsSchema,
        Type.Any({
          description:
            '<p>The maximum number of errors allowed before this task stops being scheduled.</p> <note> <p>Although this element is listed as "Required: No", a value can be omitted only when you are registering or updating a <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/maintenance-windows-targetless-tasks.html">targetless task</a> You must provide a value in all other cases.</p> <p>For maintenance window tasks without a target specified, you can\'t supply a value for this option. Instead, the system inserts a placeholder value of <code>1</code>. This value doesn\'t affect the running of your task.</p> </note>',
        }),
      ]),
    ),
    LoggingInfo: Type.Optional(
      Type.Intersect([
        LoggingInfoSchema,
        Type.Any({
          description:
            '<p>A structure containing information about an Amazon Simple Storage Service (Amazon S3) bucket to write managed node-level logs to. </p> <note> <p> <code>LoggingInfo</code> has been deprecated. To specify an Amazon Simple Storage Service (Amazon S3) bucket to contain logs, instead use the <code>OutputS3BucketName</code> and <code>OutputS3KeyPrefix</code> options in the <code>TaskInvocationParameters</code> structure. For information about how Amazon Web Services Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> </note>',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        MaintenanceWindowNameSchema,
        Type.Any({ description: 'An optional name for the task.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        MaintenanceWindowDescriptionSchema,
        Type.Any({ description: 'An optional description for the task.' }),
      ]),
    ),
    ClientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({ description: 'User-provided idempotency token.' }),
      ]),
    ),
    CutoffBehavior: Type.Optional(
      Type.Intersect([
        MaintenanceWindowTaskCutoffBehaviorSchema,
        Type.Any({
          description:
            '<p>Indicates whether tasks should continue to run after the cutoff time specified in the maintenance windows is reached. </p> <ul> <li> <p> <code>CONTINUE_TASK</code>: When the cutoff time is reached, any tasks that are running continue. The default value.</p> </li> <li> <p> <code>CANCEL_TASK</code>:</p> <ul> <li> <p>For Automation, Lambda, Step Functions tasks: When the cutoff time is reached, any task invocations that are already running continue, but no new task invocations are started.</p> </li> <li> <p>For Run Command tasks: When the cutoff time is reached, the system sends a <a>CancelCommand</a> operation that attempts to cancel the command associated with the task. However, there is no guarantee that the command will be terminated and the underlying process stopped.</p> </li> </ul> <p>The status for tasks that are not completed is <code>TIMED_OUT</code>.</p> </li> </ul>',
        }),
      ]),
    ),
    AlarmConfiguration: Type.Optional(
      Type.Intersect([
        AlarmConfigurationSchema,
        Type.Any({
          description: 'The CloudWatch alarm you want to apply to your maintenance window task.',
        }),
      ]),
    ),
  },
  { ref: 'RegisterTaskWithMaintenanceWindowRequest' },
)

export type RegisterTaskWithMaintenanceWindowRequest = Static<
  typeof RegisterTaskWithMaintenanceWindowRequestSchema
>

export const FeatureNotAvailableExceptionSchema = Type.Any({ ref: 'FeatureNotAvailableException' })

export type FeatureNotAvailableException = Static<typeof FeatureNotAvailableExceptionSchema>

export const RemoveTagsFromResourceResultSchema = Type.Object(
  {},
  { ref: 'RemoveTagsFromResourceResult' },
)

export type RemoveTagsFromResourceResult = Static<typeof RemoveTagsFromResourceResultSchema>

export const KeyListSchema = Type.Array(TagKeySchema, { ref: 'KeyList' })

export type KeyList = Static<typeof KeyListSchema>

export const RemoveTagsFromResourceRequestSchema = Type.Object(
  {
    ResourceType: Type.Intersect([
      ResourceTypeForTaggingSchema,
      Type.Any({
        description:
          '<p>The type of resource from which you want to remove a tag.</p> <note> <p>The <code>ManagedInstance</code> type for this API operation is only for on-premises managed nodes. Specify the name of the managed node in the following format: <code>mi-<i>ID_number</i> </code>. For example, <code>mi-1a2b3c4d5e6f</code>.</p> </note>',
      }),
    ]),
    ResourceId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description:
          '<p>The ID of the resource from which you want to remove tags. For example:</p> <p>ManagedInstance: mi-012345abcde</p> <p>MaintenanceWindow: mw-012345abcde</p> <p> <code>Automation</code>: <code>example-c160-4567-8519-012345abcde</code> </p> <p>PatchBaseline: pb-012345abcde</p> <p>OpsMetadata object: <code>ResourceID</code> for tagging is created from the Amazon Resource Name (ARN) for the object. Specifically, <code>ResourceID</code> is created from the strings that come after the word <code>opsmetadata</code> in the ARN. For example, an OpsMetadata object with an ARN of <code>arn:aws:ssm:us-east-2:1234567890:opsmetadata/aws/ssm/MyGroup/appmanager</code> has a <code>ResourceID</code> of either <code>aws/ssm/MyGroup/appmanager</code> or <code>/aws/ssm/MyGroup/appmanager</code>.</p> <p>For the Document and Parameter values, use the name of the resource.</p> <note> <p>The <code>ManagedInstance</code> type for this API operation is only for on-premises managed nodes. Specify the name of the managed node in the following format: mi-ID_number. For example, mi-1a2b3c4d5e6f.</p> </note>',
      }),
    ]),
    TagKeys: Type.Intersect([
      KeyListSchema,
      Type.Any({ description: 'Tag keys that you want to remove from the specified resource.' }),
    ]),
  },
  { ref: 'RemoveTagsFromResourceRequest' },
)

export type RemoveTagsFromResourceRequest = Static<typeof RemoveTagsFromResourceRequestSchema>

export const ResetServiceSettingResultSchema = Type.Object(
  {
    ServiceSetting: Type.Optional(
      Type.Intersect([
        ServiceSettingSchema,
        Type.Any({
          description:
            'The current, effective service setting after calling the ResetServiceSetting API operation.',
        }),
      ]),
    ),
  },
  {
    ref: 'ResetServiceSettingResult',
    description: 'The result body of the ResetServiceSetting API operation.',
  },
)

export type ResetServiceSettingResult = Static<typeof ResetServiceSettingResultSchema>

export const ResetServiceSettingRequestSchema = Type.Object(
  {
    SettingId: Type.Intersect([
      ServiceSettingIdSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the service setting to reset. The setting ID can be one of the following.</p> <ul> <li> <p> <code>/ssm/managed-instance/default-ec2-instance-management-role</code> </p> </li> <li> <p> <code>/ssm/automation/customer-script-log-destination</code> </p> </li> <li> <p> <code>/ssm/automation/customer-script-log-group-name</code> </p> </li> <li> <p> <code>/ssm/documents/console/public-sharing-permission</code> </p> </li> <li> <p> <code>/ssm/managed-instance/activation-tier</code> </p> </li> <li> <p> <code>/ssm/opsinsights/opscenter</code> </p> </li> <li> <p> <code>/ssm/parameter-store/default-parameter-tier</code> </p> </li> <li> <p> <code>/ssm/parameter-store/high-throughput-enabled</code> </p> </li> </ul>',
      }),
    ]),
  },
  {
    ref: 'ResetServiceSettingRequest',
    description: 'The request body of the ResetServiceSetting API operation.',
  },
)

export type ResetServiceSettingRequest = Static<typeof ResetServiceSettingRequestSchema>

export const TokenValueSchema = Type.String({ ref: 'TokenValue', minLength: 0, maxLength: 300 })

export type TokenValue = Static<typeof TokenValueSchema>

export const StreamUrlSchema = Type.String({ ref: 'StreamUrl' })

export type StreamUrl = Static<typeof StreamUrlSchema>

export const ResumeSessionResponseSchema = Type.Object(
  {
    SessionId: Type.Optional(
      Type.Intersect([SessionIdSchema, Type.Any({ description: 'The ID of the session.' })]),
    ),
    TokenValue: Type.Optional(
      Type.Intersect([
        TokenValueSchema,
        Type.Any({
          description:
            'An encrypted token value containing session and caller information. Used to authenticate the connection to the managed node.',
        }),
      ]),
    ),
    StreamUrl: Type.Optional(
      Type.Intersect([
        StreamUrlSchema,
        Type.Any({
          description:
            '<p>A URL back to SSM Agent on the managed node that the Session Manager client uses to send commands and receive output from the managed node. Format: <code>wss://ssmmessages.<b>region</b>.amazonaws.com/v1/data-channel/<b>session-id</b>?stream=(input|output)</code>.</p> <p> <b>region</b> represents the Region identifier for an Amazon Web Services Region supported by Amazon Web Services Systems Manager, such as <code>us-east-2</code> for the US East (Ohio) Region. For a list of supported <b>region</b> values, see the <b>Region</b> column in <a href="https://docs.aws.amazon.com/general/latest/gr/ssm.html#ssm_region">Systems Manager service endpoints</a> in the <i>Amazon Web Services General Reference</i>.</p> <p> <b>session-id</b> represents the ID of a Session Manager session, such as <code>1a2b3c4dEXAMPLE</code>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ResumeSessionResponse' },
)

export type ResumeSessionResponse = Static<typeof ResumeSessionResponseSchema>

export const ResumeSessionRequestSchema = Type.Object(
  {
    SessionId: Type.Intersect([
      SessionIdSchema,
      Type.Any({ description: 'The ID of the disconnected session to resume.' }),
    ]),
  },
  { ref: 'ResumeSessionRequest' },
)

export type ResumeSessionRequest = Static<typeof ResumeSessionRequestSchema>

export const SendAutomationSignalResultSchema = Type.Object(
  {},
  { ref: 'SendAutomationSignalResult' },
)

export type SendAutomationSignalResult = Static<typeof SendAutomationSignalResultSchema>

export const SignalTypeSchema = Type.Union(
  [
    Type.Literal('Approve'),
    Type.Literal('Reject'),
    Type.Literal('StartStep'),
    Type.Literal('StopStep'),
    Type.Literal('Resume'),
  ],
  { ref: 'SignalType' },
)

export type SignalType = Static<typeof SignalTypeSchema>

export const SendAutomationSignalRequestSchema = Type.Object(
  {
    AutomationExecutionId: Type.Intersect([
      AutomationExecutionIdSchema,
      Type.Any({
        description:
          'The unique identifier for an existing Automation execution that you want to send the signal to.',
      }),
    ]),
    SignalType: Type.Intersect([
      SignalTypeSchema,
      Type.Any({ description: 'The type of signal to send to an Automation execution. ' }),
    ]),
    Payload: Type.Optional(
      Type.Intersect([
        AutomationParameterMapSchema,
        Type.Any({
          description:
            '<p>The data sent with the signal. The data schema depends on the type of signal used in the request.</p> <p>For <code>Approve</code> and <code>Reject</code> signal types, the payload is an optional comment that you can send with the signal type. For example:</p> <p> <code>Comment="Looks good"</code> </p> <p>For <code>StartStep</code> and <code>Resume</code> signal types, you must send the name of the Automation step to start or resume as the payload. For example:</p> <p> <code>StepName="step1"</code> </p> <p>For the <code>StopStep</code> signal type, you must send the step execution ID as the payload. For example:</p> <p> <code>StepExecutionId="97fff367-fc5a-4299-aed8-0123456789ab"</code> </p>',
        }),
      ]),
    ),
  },
  { ref: 'SendAutomationSignalRequest' },
)

export type SendAutomationSignalRequest = Static<typeof SendAutomationSignalRequestSchema>

export const AutomationStepNotFoundExceptionSchema = Type.Any({
  ref: 'AutomationStepNotFoundException',
})

export type AutomationStepNotFoundException = Static<typeof AutomationStepNotFoundExceptionSchema>

export const InvalidAutomationSignalExceptionSchema = Type.Any({
  ref: 'InvalidAutomationSignalException',
})

export type InvalidAutomationSignalException = Static<typeof InvalidAutomationSignalExceptionSchema>

export const SendCommandResultSchema = Type.Object(
  {
    Command: Type.Optional(
      Type.Intersect([
        CommandSchema,
        Type.Any({
          description:
            'The request as it was received by Systems Manager. Also provides the command ID which can be used future references to this request.',
        }),
      ]),
    ),
  },
  { ref: 'SendCommandResult' },
)

export type SendCommandResult = Static<typeof SendCommandResultSchema>

export const SendCommandRequestSchema = Type.Object(
  {
    InstanceIds: Type.Optional(
      Type.Intersect([
        InstanceIdListSchema,
        Type.Any({
          description:
            '<p>The IDs of the managed nodes where the command should run. Specifying managed node IDs is most useful when you are targeting a limited number of managed nodes, though you can specify up to 50 IDs.</p> <p>To target a larger number of managed nodes, or if you prefer not to list individual node IDs, we recommend using the <code>Targets</code> option instead. Using <code>Targets</code>, which accepts tag key-value pairs to identify the managed nodes to send commands to, you can a send command to tens, hundreds, or thousands of nodes at once.</p> <p>For more information about how to use targets, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/send-commands-multiple.html">Using targets and rate controls to send commands to a fleet</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
        }),
      ]),
    ),
    Targets: Type.Optional(
      Type.Intersect([
        TargetsSchema,
        Type.Any({
          description:
            '<p>An array of search criteria that targets managed nodes using a <code>Key,Value</code> combination that you specify. Specifying targets is most useful when you want to send a command to a large number of managed nodes at once. Using <code>Targets</code>, which accepts tag key-value pairs to identify managed nodes, you can send a command to tens, hundreds, or thousands of nodes at once.</p> <p>To send a command to a smaller number of managed nodes, you can use the <code>InstanceIds</code> option instead.</p> <p>For more information about how to use targets, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/send-commands-multiple.html">Sending commands to a fleet</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
        }),
      ]),
    ),
    DocumentName: Type.Intersect([
      DocumentARNSchema,
      Type.Any({
        description:
          '<p>The name of the Amazon Web Services Systems Manager document (SSM document) to run. This can be a public document or a custom document. To run a shared document belonging to another account, specify the document Amazon Resource Name (ARN). For more information about how to use shared documents, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/ssm-using-shared.html">Using shared SSM documents</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> <note> <p>If you specify a document name or ARN that hasn\'t been shared with your account, you receive an <code>InvalidDocument</code> error. </p> </note>',
      }),
    ]),
    DocumentVersion: Type.Optional(
      Type.Intersect([
        DocumentVersionSchema,
        Type.Any({
          description:
            '<p>The SSM document version to use in the request. You can specify $DEFAULT, $LATEST, or a specific version number. If you run commands by using the Command Line Interface (Amazon Web Services CLI), then you must escape the first two options by using a backslash. If you specify a version number, then you don\'t need to use the backslash. For example:</p> <p>--document-version "\\$DEFAULT"</p> <p>--document-version "\\$LATEST"</p> <p>--document-version "3"</p>',
        }),
      ]),
    ),
    DocumentHash: Type.Optional(
      Type.Intersect([
        DocumentHashSchema,
        Type.Any({
          description:
            '<p>The Sha256 or Sha1 hash created by the system when the document was created. </p> <note> <p>Sha1 hashes have been deprecated.</p> </note>',
        }),
      ]),
    ),
    DocumentHashType: Type.Optional(
      Type.Intersect([
        DocumentHashTypeSchema,
        Type.Any({
          description:
            '<p>Sha256 or Sha1.</p> <note> <p>Sha1 hashes have been deprecated.</p> </note>',
        }),
      ]),
    ),
    TimeoutSeconds: Type.Optional(
      Type.Intersect([
        TimeoutSecondsSchema,
        Type.Any({
          description:
            "If this time is reached and the command hasn't already started running, it won't run.",
        }),
      ]),
    ),
    Comment: Type.Optional(
      Type.Intersect([
        CommentSchema,
        Type.Any({
          description:
            'User-specified information about the command, such as a brief description of what the command should do.',
        }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        ParametersSchema,
        Type.Any({
          description: 'The required and optional parameters specified in the document being run.',
        }),
      ]),
    ),
    OutputS3Region: Type.Optional(
      Type.Intersect([
        S3RegionSchema,
        Type.Any({
          description:
            '(Deprecated) You can no longer specify this parameter. The system ignores it. Instead, Systems Manager automatically determines the Amazon Web Services Region of the S3 bucket.',
        }),
      ]),
    ),
    OutputS3BucketName: Type.Optional(
      Type.Intersect([
        S3BucketNameSchema,
        Type.Any({
          description:
            'The name of the S3 bucket where command execution responses should be stored.',
        }),
      ]),
    ),
    OutputS3KeyPrefix: Type.Optional(
      Type.Intersect([
        S3KeyPrefixSchema,
        Type.Any({
          description:
            'The directory structure within the S3 bucket where the responses should be stored.',
        }),
      ]),
    ),
    MaxConcurrency: Type.Optional(
      Type.Intersect([
        MaxConcurrencySchema,
        Type.Any({
          description:
            '(Optional) The maximum number of managed nodes that are allowed to run the command at the same time. You can specify a number such as 10 or a percentage such as 10%. The default value is <code>50</code>. For more information about how to use <code>MaxConcurrency</code>, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/send-commands-multiple.html#send-commands-velocity">Using concurrency controls</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
        }),
      ]),
    ),
    MaxErrors: Type.Optional(
      Type.Intersect([
        MaxErrorsSchema,
        Type.Any({
          description:
            'The maximum number of errors allowed without the command failing. When the command fails one more time beyond the value of <code>MaxErrors</code>, the systems stops sending the command to additional targets. You can specify a number like 10 or a percentage like 10%. The default value is <code>0</code>. For more information about how to use <code>MaxErrors</code>, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/send-commands-multiple.html#send-commands-maxerrors">Using error controls</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
        }),
      ]),
    ),
    ServiceRoleArn: Type.Optional(
      Type.Intersect([
        ServiceRoleSchema,
        Type.Any({
          description:
            '<p>The ARN of the Identity and Access Management (IAM) service role to use to publish Amazon Simple Notification Service (Amazon SNS) notifications for Run Command commands.</p> <p>This role must provide the <code>sns:Publish</code> permission for your notification topic. For information about creating and using this service role, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/monitoring-sns-notifications.html">Monitoring Systems Manager status changes using Amazon SNS notifications</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
        }),
      ]),
    ),
    NotificationConfig: Type.Optional(
      Type.Intersect([
        NotificationConfigSchema,
        Type.Any({ description: 'Configurations for sending notifications.' }),
      ]),
    ),
    CloudWatchOutputConfig: Type.Optional(
      Type.Intersect([
        CloudWatchOutputConfigSchema,
        Type.Any({
          description:
            'Enables Amazon Web Services Systems Manager to send Run Command output to Amazon CloudWatch Logs. Run Command is a capability of Amazon Web Services Systems Manager.',
        }),
      ]),
    ),
    AlarmConfiguration: Type.Optional(
      Type.Intersect([
        AlarmConfigurationSchema,
        Type.Any({ description: 'The CloudWatch alarm you want to apply to your command.' }),
      ]),
    ),
  },
  { ref: 'SendCommandRequest' },
)

export type SendCommandRequest = Static<typeof SendCommandRequestSchema>

export const InvalidOutputFolderSchema = Type.Any({ ref: 'InvalidOutputFolder' })

export type InvalidOutputFolder = Static<typeof InvalidOutputFolderSchema>

export const InvalidRoleSchema = Type.Any({ ref: 'InvalidRole' })

export type InvalidRole = Static<typeof InvalidRoleSchema>

export const InvalidNotificationConfigSchema = Type.Any({ ref: 'InvalidNotificationConfig' })

export type InvalidNotificationConfig = Static<typeof InvalidNotificationConfigSchema>

export const StartAssociationsOnceResultSchema = Type.Object(
  {},
  { ref: 'StartAssociationsOnceResult' },
)

export type StartAssociationsOnceResult = Static<typeof StartAssociationsOnceResultSchema>

export const AssociationIdListSchema = Type.Array(AssociationIdSchema, {
  ref: 'AssociationIdList',
  minItems: 1,
  maxItems: 10,
})

export type AssociationIdList = Static<typeof AssociationIdListSchema>

export const StartAssociationsOnceRequestSchema = Type.Object(
  {
    AssociationIds: Type.Intersect([
      AssociationIdListSchema,
      Type.Any({
        description: 'The association IDs that you want to run immediately and only one time.',
      }),
    ]),
  },
  { ref: 'StartAssociationsOnceRequest' },
)

export type StartAssociationsOnceRequest = Static<typeof StartAssociationsOnceRequestSchema>

export const InvalidAssociationSchema = Type.Any({ ref: 'InvalidAssociation' })

export type InvalidAssociation = Static<typeof InvalidAssociationSchema>

export const StartAutomationExecutionResultSchema = Type.Object(
  {
    AutomationExecutionId: Type.Optional(
      Type.Intersect([
        AutomationExecutionIdSchema,
        Type.Any({ description: 'The unique ID of a newly scheduled automation execution.' }),
      ]),
    ),
  },
  { ref: 'StartAutomationExecutionResult' },
)

export type StartAutomationExecutionResult = Static<typeof StartAutomationExecutionResultSchema>

export const IdempotencyTokenSchema = Type.String({
  ref: 'IdempotencyToken',
  pattern: '[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}',
  minLength: 36,
  maxLength: 36,
})

export type IdempotencyToken = Static<typeof IdempotencyTokenSchema>

export const StartAutomationExecutionRequestSchema = Type.Object(
  {
    DocumentName: Type.Intersect([
      DocumentARNSchema,
      Type.Any({
        description:
          'The name of the SSM document to run. This can be a public document or a custom document. To run a shared document belonging to another account, specify the document ARN. For more information about how to use shared documents, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/ssm-using-shared.html">Using shared SSM documents</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
      }),
    ]),
    DocumentVersion: Type.Optional(
      Type.Intersect([
        DocumentVersionSchema,
        Type.Any({
          description: 'The version of the Automation runbook to use for this execution.',
        }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        AutomationParameterMapSchema,
        Type.Any({
          description:
            'A key-value map of execution parameters, which match the declared parameters in the Automation runbook.',
        }),
      ]),
    ),
    ClientToken: Type.Optional(
      Type.Intersect([
        IdempotencyTokenSchema,
        Type.Any({
          description:
            "User-provided idempotency token. The token must be unique, is case insensitive, enforces the UUID format, and can't be reused.",
        }),
      ]),
    ),
    Mode: Type.Optional(
      Type.Intersect([
        ExecutionModeSchema,
        Type.Any({
          description:
            'The execution mode of the automation. Valid modes include the following: Auto and Interactive. The default mode is Auto.',
        }),
      ]),
    ),
    TargetParameterName: Type.Optional(
      Type.Intersect([
        AutomationParameterKeySchema,
        Type.Any({
          description:
            'The name of the parameter used as the target resource for the rate-controlled execution. Required if you specify targets.',
        }),
      ]),
    ),
    Targets: Type.Optional(
      Type.Intersect([
        TargetsSchema,
        Type.Any({
          description:
            'A key-value mapping to target resources. Required if you specify TargetParameterName.',
        }),
      ]),
    ),
    TargetMaps: Type.Optional(
      Type.Intersect([
        TargetMapsSchema,
        Type.Any({
          description:
            "A key-value mapping of document parameters to target resources. Both Targets and TargetMaps can't be specified together.",
        }),
      ]),
    ),
    MaxConcurrency: Type.Optional(
      Type.Intersect([
        MaxConcurrencySchema,
        Type.Any({
          description:
            'The maximum number of targets allowed to run this task in parallel. You can specify a number, such as 10, or a percentage, such as 10%. The default value is <code>10</code>.',
        }),
      ]),
    ),
    MaxErrors: Type.Optional(
      Type.Intersect([
        MaxErrorsSchema,
        Type.Any({
          description:
            "<p>The number of errors that are allowed before the system stops running the automation on additional targets. You can specify either an absolute number of errors, for example 10, or a percentage of the target set, for example 10%. If you specify 3, for example, the system stops running the automation when the fourth error is received. If you specify 0, then the system stops running the automation on additional targets after the first error result is returned. If you run an automation on 50 resources and set max-errors to 10%, then the system stops running the automation on additional targets when the sixth error is received.</p> <p>Executions that are already running an automation when max-errors is reached are allowed to complete, but some of these executions may fail as well. If you need to ensure that there won't be more than max-errors failed executions, set max-concurrency to 1 so the executions proceed one at a time.</p>",
        }),
      ]),
    ),
    TargetLocations: Type.Optional(
      Type.Intersect([
        TargetLocationsSchema,
        Type.Any({
          description:
            'A location is a combination of Amazon Web Services Regions and/or Amazon Web Services accounts where you want to run the automation. Use this operation to start an automation in multiple Amazon Web Services Regions and multiple Amazon Web Services accounts. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-automation-multiple-accounts-and-regions.html">Running Automation workflows in multiple Amazon Web Services Regions and Amazon Web Services accounts</a> in the <i>Amazon Web Services Systems Manager User Guide</i>. ',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            '<p>Optional metadata that you assign to a resource. You can specify a maximum of five tags for an automation. Tags enable you to categorize a resource in different ways, such as by purpose, owner, or environment. For example, you might want to tag an automation to identify an environment or operating system. In this case, you could specify the following key-value pairs:</p> <ul> <li> <p> <code>Key=environment,Value=test</code> </p> </li> <li> <p> <code>Key=OS,Value=Windows</code> </p> </li> </ul> <note> <p>To add tags to an existing automation, use the <a>AddTagsToResource</a> operation.</p> </note>',
        }),
      ]),
    ),
    AlarmConfiguration: Type.Optional(
      Type.Intersect([
        AlarmConfigurationSchema,
        Type.Any({ description: 'The CloudWatch alarm you want to apply to your automation.' }),
      ]),
    ),
  },
  { ref: 'StartAutomationExecutionRequest' },
)

export type StartAutomationExecutionRequest = Static<typeof StartAutomationExecutionRequestSchema>

export const AutomationDefinitionNotFoundExceptionSchema = Type.Any({
  ref: 'AutomationDefinitionNotFoundException',
})

export type AutomationDefinitionNotFoundException = Static<
  typeof AutomationDefinitionNotFoundExceptionSchema
>

export const InvalidAutomationExecutionParametersExceptionSchema = Type.Any({
  ref: 'InvalidAutomationExecutionParametersException',
})

export type InvalidAutomationExecutionParametersException = Static<
  typeof InvalidAutomationExecutionParametersExceptionSchema
>

export const AutomationExecutionLimitExceededExceptionSchema = Type.Any({
  ref: 'AutomationExecutionLimitExceededException',
})

export type AutomationExecutionLimitExceededException = Static<
  typeof AutomationExecutionLimitExceededExceptionSchema
>

export const AutomationDefinitionVersionNotFoundExceptionSchema = Type.Any({
  ref: 'AutomationDefinitionVersionNotFoundException',
})

export type AutomationDefinitionVersionNotFoundException = Static<
  typeof AutomationDefinitionVersionNotFoundExceptionSchema
>

export const StartChangeRequestExecutionResultSchema = Type.Object(
  {
    AutomationExecutionId: Type.Optional(
      Type.Intersect([
        AutomationExecutionIdSchema,
        Type.Any({
          description:
            'The unique ID of a runbook workflow operation. (A runbook workflow is a type of Automation operation.) ',
        }),
      ]),
    ),
  },
  { ref: 'StartChangeRequestExecutionResult' },
)

export type StartChangeRequestExecutionResult = Static<
  typeof StartChangeRequestExecutionResultSchema
>

export const ChangeDetailsValueSchema = Type.String({
  ref: 'ChangeDetailsValue',
  minLength: 1,
  maxLength: 32768,
})

export type ChangeDetailsValue = Static<typeof ChangeDetailsValueSchema>

export const StartChangeRequestExecutionRequestSchema = Type.Object(
  {
    ScheduledTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            "<p>The date and time specified in the change request to run the Automation runbooks.</p> <note> <p>The Automation runbooks specified for the runbook workflow can't run until all required approvals for the change request have been received.</p> </note>",
        }),
      ]),
    ),
    DocumentName: Type.Intersect([
      DocumentARNSchema,
      Type.Any({
        description: 'The name of the change template document to run during the runbook workflow.',
      }),
    ]),
    DocumentVersion: Type.Optional(
      Type.Intersect([
        DocumentVersionSchema,
        Type.Any({
          description:
            'The version of the change template document to run during the runbook workflow.',
        }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        AutomationParameterMapSchema,
        Type.Any({
          description:
            'A key-value map of parameters that match the declared parameters in the change template document.',
        }),
      ]),
    ),
    ChangeRequestName: Type.Optional(
      Type.Intersect([
        ChangeRequestNameSchema,
        Type.Any({
          description:
            'The name of the change request associated with the runbook workflow to be run.',
        }),
      ]),
    ),
    ClientToken: Type.Optional(
      Type.Intersect([
        IdempotencyTokenSchema,
        Type.Any({
          description:
            "The user-provided idempotency token. The token must be unique, is case insensitive, enforces the UUID format, and can't be reused.",
        }),
      ]),
    ),
    AutoApprove: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "<p>Indicates whether the change request can be approved automatically without the need for manual approvals.</p> <p>If <code>AutoApprovable</code> is enabled in a change template, then setting <code>AutoApprove</code> to <code>true</code> in <code>StartChangeRequestExecution</code> creates a change request that bypasses approver review.</p> <note> <p>Change Calendar restrictions are not bypassed in this scenario. If the state of an associated calendar is <code>CLOSED</code>, change freeze approvers must still grant permission for this change request to run. If they don't, the change won't be processed until the calendar state is again <code>OPEN</code>. </p> </note>",
        }),
      ]),
    ),
    Runbooks: Type.Intersect([
      RunbooksSchema,
      Type.Any({
        description:
          "<p>Information about the Automation runbooks that are run during the runbook workflow.</p> <note> <p>The Automation runbooks specified for the runbook workflow can't run until all required approvals for the change request have been received.</p> </note>",
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            '<p>Optional metadata that you assign to a resource. You can specify a maximum of five tags for a change request. Tags enable you to categorize a resource in different ways, such as by purpose, owner, or environment. For example, you might want to tag a change request to identify an environment or target Amazon Web Services Region. In this case, you could specify the following key-value pairs:</p> <ul> <li> <p> <code>Key=Environment,Value=Production</code> </p> </li> <li> <p> <code>Key=Region,Value=us-east-2</code> </p> </li> </ul>',
        }),
      ]),
    ),
    ScheduledEndTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            'The time that the requester expects the runbook workflow related to the change request to complete. The time is an estimate only that the requester provides for reviewers.',
        }),
      ]),
    ),
    ChangeDetails: Type.Optional(
      Type.Intersect([
        ChangeDetailsValueSchema,
        Type.Any({
          description:
            'User-provided details about the change. If no details are provided, content specified in the <b>Template information</b> section of the associated change template is added.',
        }),
      ]),
    ),
  },
  { ref: 'StartChangeRequestExecutionRequest' },
)

export type StartChangeRequestExecutionRequest = Static<
  typeof StartChangeRequestExecutionRequestSchema
>

export const AutomationDefinitionNotApprovedExceptionSchema = Type.Any({
  ref: 'AutomationDefinitionNotApprovedException',
})

export type AutomationDefinitionNotApprovedException = Static<
  typeof AutomationDefinitionNotApprovedExceptionSchema
>

export const StartSessionResponseSchema = Type.Object(
  {
    SessionId: Type.Optional(
      Type.Intersect([SessionIdSchema, Type.Any({ description: 'The ID of the session.' })]),
    ),
    TokenValue: Type.Optional(
      Type.Intersect([
        TokenValueSchema,
        Type.Any({
          description:
            "An encrypted token value containing session and caller information. This token is used to authenticate the connection to the managed node, and is valid only long enough to ensure the connection is successful. Never share your session's token.",
        }),
      ]),
    ),
    StreamUrl: Type.Optional(
      Type.Intersect([
        StreamUrlSchema,
        Type.Any({
          description:
            '<p>A URL back to SSM Agent on the managed node that the Session Manager client uses to send commands and receive output from the node. Format: <code>wss://ssmmessages.<b>region</b>.amazonaws.com/v1/data-channel/<b>session-id</b>?stream=(input|output)</code> </p> <p> <b>region</b> represents the Region identifier for an Amazon Web Services Region supported by Amazon Web Services Systems Manager, such as <code>us-east-2</code> for the US East (Ohio) Region. For a list of supported <b>region</b> values, see the <b>Region</b> column in <a href="https://docs.aws.amazon.com/general/latest/gr/ssm.html#ssm_region">Systems Manager service endpoints</a> in the <i>Amazon Web Services General Reference</i>.</p> <p> <b>session-id</b> represents the ID of a Session Manager session, such as <code>1a2b3c4dEXAMPLE</code>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'StartSessionResponse' },
)

export type StartSessionResponse = Static<typeof StartSessionResponseSchema>

export const SessionManagerParameterValueSchema = Type.String({
  ref: 'SessionManagerParameterValue',
  minLength: 1,
  maxLength: 65535,
})

export type SessionManagerParameterValue = Static<typeof SessionManagerParameterValueSchema>

export const SessionManagerParameterValueListSchema = Type.Array(
  SessionManagerParameterValueSchema,
  { ref: 'SessionManagerParameterValueList' },
)

export type SessionManagerParameterValueList = Static<typeof SessionManagerParameterValueListSchema>

export const SessionManagerParametersSchema = Type.Record(
  Type.String(),
  SessionManagerParameterValueListSchema,
  { ref: 'SessionManagerParameters' },
)

export type SessionManagerParameters = Static<typeof SessionManagerParametersSchema>

export const StartSessionRequestSchema = Type.Object(
  {
    Target: Type.Intersect([
      SessionTargetSchema,
      Type.Any({ description: 'The managed node to connect to for the session.' }),
    ]),
    DocumentName: Type.Optional(
      Type.Intersect([
        DocumentARNSchema,
        Type.Any({
          description:
            'The name of the SSM document you want to use to define the type of session, input parameters, or preferences for the session. For example, <code>SSM-SessionManagerRunShell</code>. You can call the <a>GetDocument</a> API to verify the document exists before attempting to start a session. If no document name is provided, a shell to the managed node is launched by default. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-working-with-sessions-start.html">Start a session</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
        }),
      ]),
    ),
    Reason: Type.Optional(
      Type.Intersect([
        SessionReasonSchema,
        Type.Any({
          description:
            'The reason for connecting to the instance. This value is included in the details for the Amazon CloudWatch Events event created when you start the session.',
        }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        SessionManagerParametersSchema,
        Type.Any({
          description:
            'The values you want to specify for the parameters defined in the Session document.',
        }),
      ]),
    ),
  },
  { ref: 'StartSessionRequest' },
)

export type StartSessionRequest = Static<typeof StartSessionRequestSchema>

export const TargetNotConnectedSchema = Type.Any({ ref: 'TargetNotConnected' })

export type TargetNotConnected = Static<typeof TargetNotConnectedSchema>

export const StopAutomationExecutionResultSchema = Type.Object(
  {},
  { ref: 'StopAutomationExecutionResult' },
)

export type StopAutomationExecutionResult = Static<typeof StopAutomationExecutionResultSchema>

export const StopTypeSchema = Type.Union([Type.Literal('Complete'), Type.Literal('Cancel')], {
  ref: 'StopType',
})

export type StopType = Static<typeof StopTypeSchema>

export const StopAutomationExecutionRequestSchema = Type.Object(
  {
    AutomationExecutionId: Type.Intersect([
      AutomationExecutionIdSchema,
      Type.Any({ description: 'The execution ID of the Automation to stop.' }),
    ]),
    Type: Type.Optional(
      Type.Intersect([
        StopTypeSchema,
        Type.Any({
          description:
            'The stop request type. Valid types include the following: Cancel and Complete. The default type is Cancel.',
        }),
      ]),
    ),
  },
  { ref: 'StopAutomationExecutionRequest' },
)

export type StopAutomationExecutionRequest = Static<typeof StopAutomationExecutionRequestSchema>

export const InvalidAutomationStatusUpdateExceptionSchema = Type.Any({
  ref: 'InvalidAutomationStatusUpdateException',
})

export type InvalidAutomationStatusUpdateException = Static<
  typeof InvalidAutomationStatusUpdateExceptionSchema
>

export const TerminateSessionResponseSchema = Type.Object(
  {
    SessionId: Type.Optional(
      Type.Intersect([
        SessionIdSchema,
        Type.Any({ description: 'The ID of the session that has been terminated.' }),
      ]),
    ),
  },
  { ref: 'TerminateSessionResponse' },
)

export type TerminateSessionResponse = Static<typeof TerminateSessionResponseSchema>

export const TerminateSessionRequestSchema = Type.Object(
  {
    SessionId: Type.Intersect([
      SessionIdSchema,
      Type.Any({ description: 'The ID of the session to terminate.' }),
    ]),
  },
  { ref: 'TerminateSessionRequest' },
)

export type TerminateSessionRequest = Static<typeof TerminateSessionRequestSchema>

export const UnlabelParameterVersionResultSchema = Type.Object(
  {
    RemovedLabels: Type.Optional(
      Type.Intersect([
        ParameterLabelListSchema,
        Type.Any({ description: 'A list of all labels deleted from the parameter.' }),
      ]),
    ),
    InvalidLabels: Type.Optional(
      Type.Intersect([
        ParameterLabelListSchema,
        Type.Any({
          description: "The labels that aren't attached to the given parameter version.",
        }),
      ]),
    ),
  },
  { ref: 'UnlabelParameterVersionResult' },
)

export type UnlabelParameterVersionResult = Static<typeof UnlabelParameterVersionResultSchema>

export const UnlabelParameterVersionRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      PSParameterNameSchema,
      Type.Any({
        description: 'The name of the parameter from which you want to delete one or more labels.',
      }),
    ]),
    ParameterVersion: Type.Intersect([
      PSParameterVersionSchema,
      Type.Any({
        description:
          "The specific version of the parameter which you want to delete one or more labels from. If it isn't present, the call will fail.",
      }),
    ]),
    Labels: Type.Intersect([
      ParameterLabelListSchema,
      Type.Any({
        description: 'One or more labels to delete from the specified parameter version.',
      }),
    ]),
  },
  { ref: 'UnlabelParameterVersionRequest' },
)

export type UnlabelParameterVersionRequest = Static<typeof UnlabelParameterVersionRequestSchema>

export const UpdateAssociationResultSchema = Type.Object(
  {
    AssociationDescription: Type.Optional(
      Type.Intersect([
        AssociationDescriptionSchema,
        Type.Any({ description: 'The description of the association that was updated.' }),
      ]),
    ),
  },
  { ref: 'UpdateAssociationResult' },
)

export type UpdateAssociationResult = Static<typeof UpdateAssociationResultSchema>

export const UpdateAssociationRequestSchema = Type.Object(
  {
    AssociationId: Type.Intersect([
      AssociationIdSchema,
      Type.Any({ description: 'The ID of the association you want to update. ' }),
    ]),
    Parameters: Type.Optional(
      Type.Intersect([
        ParametersSchema,
        Type.Any({
          description:
            'The parameters you want to update for the association. If you create a parameter using Parameter Store, a capability of Amazon Web Services Systems Manager, you can reference the parameter using <code>{{ssm:parameter-name}}</code>.',
        }),
      ]),
    ),
    DocumentVersion: Type.Optional(
      Type.Intersect([
        DocumentVersionSchema,
        Type.Any({
          description:
            "<p>The document version you want update for the association. </p> <important> <p>State Manager doesn't support running associations that use a new version of a document if that document is shared from another account. State Manager always runs the <code>default</code> version of a document if shared from another account, even though the Systems Manager console shows that a new version was processed. If you want to run an association using a new version of a document shared form another account, you must set the document version to <code>default</code>.</p> </important>",
        }),
      ]),
    ),
    ScheduleExpression: Type.Optional(
      Type.Intersect([
        ScheduleExpressionSchema,
        Type.Any({
          description:
            'The cron expression used to schedule the association that you want to update.',
        }),
      ]),
    ),
    OutputLocation: Type.Optional(
      Type.Intersect([
        InstanceAssociationOutputLocationSchema,
        Type.Any({
          description: 'An S3 bucket where you want to store the results of this request.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        DocumentARNSchema,
        Type.Any({
          description:
            '<p>The name of the SSM Command document or Automation runbook that contains the configuration information for the managed node.</p> <p>You can specify Amazon Web Services-predefined documents, documents you created, or a document that is shared with you from another account.</p> <p>For Systems Manager document (SSM document) that are shared with you from other Amazon Web Services accounts, you must specify the complete SSM document ARN, in the following format:</p> <p> <code>arn:aws:ssm:<i>region</i>:<i>account-id</i>:document/<i>document-name</i> </code> </p> <p>For example:</p> <p> <code>arn:aws:ssm:us-east-2:12345678912:document/My-Shared-Document</code> </p> <p>For Amazon Web Services-predefined documents and SSM documents you created in your account, you only need to specify the document name. For example, <code>AWS-ApplyPatchBaseline</code> or <code>My-Document</code>.</p>',
        }),
      ]),
    ),
    Targets: Type.Optional(
      Type.Intersect([TargetsSchema, Type.Any({ description: 'The targets of the association.' })]),
    ),
    AssociationName: Type.Optional(
      Type.Intersect([
        AssociationNameSchema,
        Type.Any({ description: 'The name of the association that you want to update.' }),
      ]),
    ),
    AssociationVersion: Type.Optional(
      Type.Intersect([
        AssociationVersionSchema,
        Type.Any({
          description:
            'This parameter is provided for concurrency control purposes. You must specify the latest association version in the service. If you want to ensure that this request succeeds, either specify <code>$LATEST</code>, or omit this parameter.',
        }),
      ]),
    ),
    AutomationTargetParameterName: Type.Optional(
      Type.Intersect([
        AutomationTargetParameterNameSchema,
        Type.Any({
          description:
            'Choose the parameter that will define how your automation will branch out. This target is required for associations that use an Automation runbook and target resources by using rate controls. Automation is a capability of Amazon Web Services Systems Manager.',
        }),
      ]),
    ),
    MaxErrors: Type.Optional(
      Type.Intersect([
        MaxErrorsSchema,
        Type.Any({
          description:
            "<p>The number of errors that are allowed before the system stops sending requests to run the association on additional targets. You can specify either an absolute number of errors, for example 10, or a percentage of the target set, for example 10%. If you specify 3, for example, the system stops sending requests when the fourth error is received. If you specify 0, then the system stops sending requests after the first error is returned. If you run an association on 50 managed nodes and set <code>MaxError</code> to 10%, then the system stops sending the request when the sixth error is received.</p> <p>Executions that are already running an association when <code>MaxErrors</code> is reached are allowed to complete, but some of these executions may fail as well. If you need to ensure that there won't be more than max-errors failed executions, set <code>MaxConcurrency</code> to 1 so that executions proceed one at a time.</p>",
        }),
      ]),
    ),
    MaxConcurrency: Type.Optional(
      Type.Intersect([
        MaxConcurrencySchema,
        Type.Any({
          description:
            '<p>The maximum number of targets allowed to run the association at the same time. You can specify a number, for example 10, or a percentage of the target set, for example 10%. The default value is 100%, which means all targets run the association at the same time.</p> <p>If a new managed node starts and attempts to run an association while Systems Manager is running <code>MaxConcurrency</code> associations, the association is allowed to run. During the next association interval, the new managed node will process its association within the limit specified for <code>MaxConcurrency</code>.</p>',
        }),
      ]),
    ),
    ComplianceSeverity: Type.Optional(
      Type.Intersect([
        AssociationComplianceSeveritySchema,
        Type.Any({ description: 'The severity level to assign to the association.' }),
      ]),
    ),
    SyncCompliance: Type.Optional(
      Type.Intersect([
        AssociationSyncComplianceSchema,
        Type.Any({
          description:
            "<p>The mode for generating association compliance. You can specify <code>AUTO</code> or <code>MANUAL</code>. In <code>AUTO</code> mode, the system uses the status of the association execution to determine the compliance status. If the association execution runs successfully, then the association is <code>COMPLIANT</code>. If the association execution doesn't run successfully, the association is <code>NON-COMPLIANT</code>.</p> <p>In <code>MANUAL</code> mode, you must specify the <code>AssociationId</code> as a parameter for the <a>PutComplianceItems</a> API operation. In this case, compliance data isn't managed by State Manager, a capability of Amazon Web Services Systems Manager. It is managed by your direct call to the <a>PutComplianceItems</a> API operation.</p> <p>By default, all associations use <code>AUTO</code> mode.</p>",
        }),
      ]),
    ),
    ApplyOnlyAtCronInterval: Type.Optional(
      Type.Intersect([
        ApplyOnlyAtCronIntervalSchema,
        Type.Any({
          description:
            "<p>By default, when you update an association, the system runs it immediately after it is updated and then according to the schedule you specified. Specify this option if you don't want an association to run immediately after you update it. This parameter isn't supported for rate expressions.</p> <p>If you chose this option when you created an association and later you edit that association or you make changes to the SSM document on which that association is based (by using the Documents page in the console), State Manager applies the association at the next specified cron interval. For example, if you chose the <code>Latest</code> version of an SSM document when you created an association and you edit the association by choosing a different document version on the Documents page, State Manager applies the association at the next specified cron interval if you previously selected this option. If this option wasn't selected, State Manager immediately runs the association.</p> <p>You can reset this option. To do so, specify the <code>no-apply-only-at-cron-interval</code> parameter when you update the association from the command line. This parameter forces the association to run immediately after updating it and according to the interval specified.</p>",
        }),
      ]),
    ),
    CalendarNames: Type.Optional(
      Type.Intersect([
        CalendarNameOrARNListSchema,
        Type.Any({
          description:
            'The names or Amazon Resource Names (ARNs) of the Change Calendar type documents you want to gate your associations under. The associations only run when that change calendar is open. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-change-calendar">Amazon Web Services Systems Manager Change Calendar</a>.',
        }),
      ]),
    ),
    TargetLocations: Type.Optional(
      Type.Intersect([
        TargetLocationsSchema,
        Type.Any({
          description:
            'A location is a combination of Amazon Web Services Regions and Amazon Web Services accounts where you want to run the association. Use this action to update an association in multiple Regions and multiple accounts.',
        }),
      ]),
    ),
    ScheduleOffset: Type.Optional(
      Type.Intersect([
        ScheduleOffsetSchema,
        Type.Any({
          description:
            '<p>Number of days to wait after the scheduled day to run an association. For example, if you specified a cron schedule of <code>cron(0 0 ? * THU#2 *)</code>, you could specify an offset of 3 to run the association each Sunday after the second Thursday of the month. For more information about cron schedules for associations, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/reference-cron-and-rate-expressions.html">Reference: Cron and rate expressions for Systems Manager</a> in the <i>Amazon Web Services Systems Manager User Guide</i>. </p> <note> <p>To use offsets, you must specify the <code>ApplyOnlyAtCronInterval</code> parameter. This option tells the system not to run an association immediately after you create it. </p> </note>',
        }),
      ]),
    ),
    TargetMaps: Type.Optional(
      Type.Intersect([
        TargetMapsSchema,
        Type.Any({
          description:
            "A key-value mapping of document parameters to target resources. Both Targets and TargetMaps can't be specified together.",
        }),
      ]),
    ),
    AlarmConfiguration: Type.Optional(AlarmConfigurationSchema),
  },
  { ref: 'UpdateAssociationRequest' },
)

export type UpdateAssociationRequest = Static<typeof UpdateAssociationRequestSchema>

export const InvalidUpdateSchema = Type.Any({ ref: 'InvalidUpdate' })

export type InvalidUpdate = Static<typeof InvalidUpdateSchema>

export const AssociationVersionLimitExceededSchema = Type.Any({
  ref: 'AssociationVersionLimitExceeded',
})

export type AssociationVersionLimitExceeded = Static<typeof AssociationVersionLimitExceededSchema>

export const UpdateAssociationStatusResultSchema = Type.Object(
  {
    AssociationDescription: Type.Optional(
      Type.Intersect([
        AssociationDescriptionSchema,
        Type.Any({ description: 'Information about the association.' }),
      ]),
    ),
  },
  { ref: 'UpdateAssociationStatusResult' },
)

export type UpdateAssociationStatusResult = Static<typeof UpdateAssociationStatusResultSchema>

export const UpdateAssociationStatusRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      DocumentARNSchema,
      Type.Any({ description: 'The name of the SSM document.' }),
    ]),
    InstanceId: Type.Intersect([
      InstanceIdSchema,
      Type.Any({ description: 'The managed node ID.' }),
    ]),
    AssociationStatus: Type.Intersect([
      AssociationStatusSchema,
      Type.Any({ description: 'The association status.' }),
    ]),
  },
  { ref: 'UpdateAssociationStatusRequest' },
)

export type UpdateAssociationStatusRequest = Static<typeof UpdateAssociationStatusRequestSchema>

export const StatusUnchangedSchema = Type.Any({ ref: 'StatusUnchanged' })

export type StatusUnchanged = Static<typeof StatusUnchangedSchema>

export const UpdateDocumentResultSchema = Type.Object(
  {
    DocumentDescription: Type.Optional(
      Type.Intersect([
        DocumentDescriptionSchema,
        Type.Any({ description: 'A description of the document that was updated.' }),
      ]),
    ),
  },
  { ref: 'UpdateDocumentResult' },
)

export type UpdateDocumentResult = Static<typeof UpdateDocumentResultSchema>

export const UpdateDocumentRequestSchema = Type.Object(
  {
    Content: Type.Intersect([
      DocumentContentSchema,
      Type.Any({ description: 'A valid JSON or YAML string.' }),
    ]),
    Attachments: Type.Optional(
      Type.Intersect([
        AttachmentsSourceListSchema,
        Type.Any({
          description:
            'A list of key-value pairs that describe attachments to a version of a document.',
        }),
      ]),
    ),
    Name: Type.Intersect([
      DocumentNameSchema,
      Type.Any({ description: 'The name of the SSM document that you want to update.' }),
    ]),
    DisplayName: Type.Optional(
      Type.Intersect([
        DocumentDisplayNameSchema,
        Type.Any({
          description:
            "The friendly name of the SSM document that you want to update. This value can differ for each version of the document. If you don't specify a value for this parameter in your request, the existing value is applied to the new document version.",
        }),
      ]),
    ),
    VersionName: Type.Optional(
      Type.Intersect([
        DocumentVersionNameSchema,
        Type.Any({
          description:
            'An optional field specifying the version of the artifact you are updating with the document. For example, "Release 12, Update 6". This value is unique across all versions of a document, and can\'t be changed.',
        }),
      ]),
    ),
    DocumentVersion: Type.Optional(
      Type.Intersect([
        DocumentVersionSchema,
        Type.Any({
          description:
            '<p>The version of the document that you want to update. Currently, Systems Manager supports updating only the latest version of the document. You can specify the version number of the latest version or use the <code>$LATEST</code> variable.</p> <note> <p>If you change a document version for a State Manager association, Systems Manager immediately runs the association unless you previously specifed the <code>apply-only-at-cron-interval</code> parameter.</p> </note>',
        }),
      ]),
    ),
    DocumentFormat: Type.Optional(
      Type.Intersect([
        DocumentFormatSchema,
        Type.Any({
          description:
            'Specify the document format for the new document version. Systems Manager supports JSON and YAML documents. JSON is the default format.',
        }),
      ]),
    ),
    TargetType: Type.Optional(
      Type.Intersect([
        TargetTypeSchema,
        Type.Any({ description: 'Specify a new target type for the document.' }),
      ]),
    ),
  },
  { ref: 'UpdateDocumentRequest' },
)

export type UpdateDocumentRequest = Static<typeof UpdateDocumentRequestSchema>

export const DocumentVersionLimitExceededSchema = Type.Any({ ref: 'DocumentVersionLimitExceeded' })

export type DocumentVersionLimitExceeded = Static<typeof DocumentVersionLimitExceededSchema>

export const DuplicateDocumentContentSchema = Type.Any({ ref: 'DuplicateDocumentContent' })

export type DuplicateDocumentContent = Static<typeof DuplicateDocumentContentSchema>

export const DuplicateDocumentVersionNameSchema = Type.Any({ ref: 'DuplicateDocumentVersionName' })

export type DuplicateDocumentVersionName = Static<typeof DuplicateDocumentVersionNameSchema>

export const DocumentDefaultVersionDescriptionSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([DocumentNameSchema, Type.Any({ description: 'The name of the document.' })]),
    ),
    DefaultVersion: Type.Optional(
      Type.Intersect([
        DocumentVersionSchema,
        Type.Any({ description: 'The default version of the document.' }),
      ]),
    ),
    DefaultVersionName: Type.Optional(
      Type.Intersect([
        DocumentVersionNameSchema,
        Type.Any({
          description: 'The default version of the artifact associated with the document.',
        }),
      ]),
    ),
  },
  { ref: 'DocumentDefaultVersionDescription', description: 'A default version of a document.' },
)

export type DocumentDefaultVersionDescription = Static<
  typeof DocumentDefaultVersionDescriptionSchema
>

export const UpdateDocumentDefaultVersionResultSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        DocumentDefaultVersionDescriptionSchema,
        Type.Any({
          description:
            'The description of a custom document that you want to set as the default version.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateDocumentDefaultVersionResult' },
)

export type UpdateDocumentDefaultVersionResult = Static<
  typeof UpdateDocumentDefaultVersionResultSchema
>

export const DocumentVersionNumberSchema = Type.String({
  ref: 'DocumentVersionNumber',
  pattern: '(^[1-9][0-9]*$)',
})

export type DocumentVersionNumber = Static<typeof DocumentVersionNumberSchema>

export const UpdateDocumentDefaultVersionRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      DocumentNameSchema,
      Type.Any({
        description: 'The name of a custom document that you want to set as the default version.',
      }),
    ]),
    DocumentVersion: Type.Intersect([
      DocumentVersionNumberSchema,
      Type.Any({
        description:
          'The version of a custom document that you want to set as the default version.',
      }),
    ]),
  },
  { ref: 'UpdateDocumentDefaultVersionRequest' },
)

export type UpdateDocumentDefaultVersionRequest = Static<
  typeof UpdateDocumentDefaultVersionRequestSchema
>

export const UpdateDocumentMetadataResponseSchema = Type.Object(
  {},
  { ref: 'UpdateDocumentMetadataResponse' },
)

export type UpdateDocumentMetadataResponse = Static<typeof UpdateDocumentMetadataResponseSchema>

export const DocumentReviewActionSchema = Type.Union(
  [
    Type.Literal('SendForReview'),
    Type.Literal('UpdateReview'),
    Type.Literal('Approve'),
    Type.Literal('Reject'),
  ],
  { ref: 'DocumentReviewAction' },
)

export type DocumentReviewAction = Static<typeof DocumentReviewActionSchema>

export const DocumentReviewsSchema = Type.Object(
  {
    Action: Type.Intersect([
      DocumentReviewActionSchema,
      Type.Any({ description: 'The action to take on a document approval review request.' }),
    ]),
    Comment: Type.Optional(
      Type.Intersect([
        DocumentReviewCommentListSchema,
        Type.Any({
          description:
            'A comment entered by a user in your organization about the document review request.',
        }),
      ]),
    ),
  },
  { ref: 'DocumentReviews', description: 'Information about a document approval review.' },
)

export type DocumentReviews = Static<typeof DocumentReviewsSchema>

export const UpdateDocumentMetadataRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      DocumentNameSchema,
      Type.Any({
        description:
          "The name of the change template for which a version's metadata is to be updated.",
      }),
    ]),
    DocumentVersion: Type.Optional(
      Type.Intersect([
        DocumentVersionSchema,
        Type.Any({
          description: 'The version of a change template in which to update approval metadata.',
        }),
      ]),
    ),
    DocumentReviews: Type.Intersect([
      DocumentReviewsSchema,
      Type.Any({ description: 'The change template review details to update.' }),
    ]),
  },
  { ref: 'UpdateDocumentMetadataRequest' },
)

export type UpdateDocumentMetadataRequest = Static<typeof UpdateDocumentMetadataRequestSchema>

export const UpdateMaintenanceWindowResultSchema = Type.Object(
  {
    WindowId: Type.Optional(
      Type.Intersect([
        MaintenanceWindowIdSchema,
        Type.Any({ description: 'The ID of the created maintenance window.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        MaintenanceWindowNameSchema,
        Type.Any({ description: 'The name of the maintenance window.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        MaintenanceWindowDescriptionSchema,
        Type.Any({ description: 'An optional description of the update.' }),
      ]),
    ),
    StartDate: Type.Optional(
      Type.Intersect([
        MaintenanceWindowStringDateTimeSchema,
        Type.Any({
          description:
            "The date and time, in ISO-8601 Extended format, for when the maintenance window is scheduled to become active. The maintenance window won't run before this specified time.",
        }),
      ]),
    ),
    EndDate: Type.Optional(
      Type.Intersect([
        MaintenanceWindowStringDateTimeSchema,
        Type.Any({
          description:
            "The date and time, in ISO-8601 Extended format, for when the maintenance window is scheduled to become inactive. The maintenance window won't run after this specified time.",
        }),
      ]),
    ),
    Schedule: Type.Optional(
      Type.Intersect([
        MaintenanceWindowScheduleSchema,
        Type.Any({
          description:
            'The schedule of the maintenance window in the form of a cron or rate expression.',
        }),
      ]),
    ),
    ScheduleTimezone: Type.Optional(
      Type.Intersect([
        MaintenanceWindowTimezoneSchema,
        Type.Any({
          description:
            'The time zone that the scheduled maintenance window executions are based on, in Internet Assigned Numbers Authority (IANA) format. For example: "America/Los_Angeles", "UTC", or "Asia/Seoul". For more information, see the <a href="https://www.iana.org/time-zones">Time Zone Database</a> on the IANA website.',
        }),
      ]),
    ),
    ScheduleOffset: Type.Optional(
      Type.Intersect([
        MaintenanceWindowOffsetSchema,
        Type.Any({
          description:
            'The number of days to wait to run a maintenance window after the scheduled cron expression date and time.',
        }),
      ]),
    ),
    Duration: Type.Optional(
      Type.Intersect([
        MaintenanceWindowDurationHoursSchema,
        Type.Any({ description: 'The duration of the maintenance window in hours.' }),
      ]),
    ),
    Cutoff: Type.Optional(
      Type.Intersect([
        MaintenanceWindowCutoffSchema,
        Type.Any({
          description:
            'The number of hours before the end of the maintenance window that Amazon Web Services Systems Manager stops scheduling new tasks for execution.',
        }),
      ]),
    ),
    AllowUnassociatedTargets: Type.Optional(
      Type.Intersect([
        MaintenanceWindowAllowUnassociatedTargetsSchema,
        Type.Any({
          description:
            'Whether targets must be registered with the maintenance window before tasks can be defined for those targets.',
        }),
      ]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        MaintenanceWindowEnabledSchema,
        Type.Any({ description: 'Whether the maintenance window is enabled.' }),
      ]),
    ),
  },
  { ref: 'UpdateMaintenanceWindowResult' },
)

export type UpdateMaintenanceWindowResult = Static<typeof UpdateMaintenanceWindowResultSchema>

export const UpdateMaintenanceWindowRequestSchema = Type.Object(
  {
    WindowId: Type.Intersect([
      MaintenanceWindowIdSchema,
      Type.Any({ description: 'The ID of the maintenance window to update.' }),
    ]),
    Name: Type.Optional(
      Type.Intersect([
        MaintenanceWindowNameSchema,
        Type.Any({ description: 'The name of the maintenance window.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        MaintenanceWindowDescriptionSchema,
        Type.Any({ description: 'An optional description for the update request.' }),
      ]),
    ),
    StartDate: Type.Optional(
      Type.Intersect([
        MaintenanceWindowStringDateTimeSchema,
        Type.Any({
          description:
            'The date and time, in ISO-8601 Extended format, for when you want the maintenance window to become active. <code>StartDate</code> allows you to delay activation of the maintenance window until the specified future date.',
        }),
      ]),
    ),
    EndDate: Type.Optional(
      Type.Intersect([
        MaintenanceWindowStringDateTimeSchema,
        Type.Any({
          description:
            'The date and time, in ISO-8601 Extended format, for when you want the maintenance window to become inactive. <code>EndDate</code> allows you to set a date and time in the future when the maintenance window will no longer run.',
        }),
      ]),
    ),
    Schedule: Type.Optional(
      Type.Intersect([
        MaintenanceWindowScheduleSchema,
        Type.Any({
          description:
            'The schedule of the maintenance window in the form of a cron or rate expression.',
        }),
      ]),
    ),
    ScheduleTimezone: Type.Optional(
      Type.Intersect([
        MaintenanceWindowTimezoneSchema,
        Type.Any({
          description:
            'The time zone that the scheduled maintenance window executions are based on, in Internet Assigned Numbers Authority (IANA) format. For example: "America/Los_Angeles", "UTC", or "Asia/Seoul". For more information, see the <a href="https://www.iana.org/time-zones">Time Zone Database</a> on the IANA website.',
        }),
      ]),
    ),
    ScheduleOffset: Type.Optional(
      Type.Intersect([
        MaintenanceWindowOffsetSchema,
        Type.Any({
          description:
            "<p>The number of days to wait after the date and time specified by a cron expression before running the maintenance window.</p> <p>For example, the following cron expression schedules a maintenance window to run the third Tuesday of every month at 11:30 PM.</p> <p> <code>cron(30 23 ? * TUE#3 *)</code> </p> <p>If the schedule offset is <code>2</code>, the maintenance window won't run until two days later.</p>",
        }),
      ]),
    ),
    Duration: Type.Optional(
      Type.Intersect([
        MaintenanceWindowDurationHoursSchema,
        Type.Any({ description: 'The duration of the maintenance window in hours.' }),
      ]),
    ),
    Cutoff: Type.Optional(
      Type.Intersect([
        MaintenanceWindowCutoffSchema,
        Type.Any({
          description:
            'The number of hours before the end of the maintenance window that Amazon Web Services Systems Manager stops scheduling new tasks for execution.',
        }),
      ]),
    ),
    AllowUnassociatedTargets: Type.Optional(
      Type.Intersect([
        MaintenanceWindowAllowUnassociatedTargetsSchema,
        Type.Any({
          description:
            'Whether targets must be registered with the maintenance window before tasks can be defined for those targets.',
        }),
      ]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        MaintenanceWindowEnabledSchema,
        Type.Any({ description: 'Whether the maintenance window is enabled.' }),
      ]),
    ),
    Replace: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "If <code>True</code>, then all fields that are required by the <a>CreateMaintenanceWindow</a> operation are also required for this API request. Optional fields that aren't specified are set to null. ",
        }),
      ]),
    ),
  },
  { ref: 'UpdateMaintenanceWindowRequest' },
)

export type UpdateMaintenanceWindowRequest = Static<typeof UpdateMaintenanceWindowRequestSchema>

export const UpdateMaintenanceWindowTargetResultSchema = Type.Object(
  {
    WindowId: Type.Optional(
      Type.Intersect([
        MaintenanceWindowIdSchema,
        Type.Any({ description: 'The maintenance window ID specified in the update request.' }),
      ]),
    ),
    WindowTargetId: Type.Optional(
      Type.Intersect([
        MaintenanceWindowTargetIdSchema,
        Type.Any({ description: 'The target ID specified in the update request.' }),
      ]),
    ),
    Targets: Type.Optional(
      Type.Intersect([TargetsSchema, Type.Any({ description: 'The updated targets.' })]),
    ),
    OwnerInformation: Type.Optional(
      Type.Intersect([OwnerInformationSchema, Type.Any({ description: 'The updated owner.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([MaintenanceWindowNameSchema, Type.Any({ description: 'The updated name.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        MaintenanceWindowDescriptionSchema,
        Type.Any({ description: 'The updated description.' }),
      ]),
    ),
  },
  { ref: 'UpdateMaintenanceWindowTargetResult' },
)

export type UpdateMaintenanceWindowTargetResult = Static<
  typeof UpdateMaintenanceWindowTargetResultSchema
>

export const UpdateMaintenanceWindowTargetRequestSchema = Type.Object(
  {
    WindowId: Type.Intersect([
      MaintenanceWindowIdSchema,
      Type.Any({ description: 'The maintenance window ID with which to modify the target.' }),
    ]),
    WindowTargetId: Type.Intersect([
      MaintenanceWindowTargetIdSchema,
      Type.Any({ description: 'The target ID to modify.' }),
    ]),
    Targets: Type.Optional(
      Type.Intersect([TargetsSchema, Type.Any({ description: 'The targets to add or replace.' })]),
    ),
    OwnerInformation: Type.Optional(
      Type.Intersect([
        OwnerInformationSchema,
        Type.Any({
          description:
            'User-provided value that will be included in any Amazon CloudWatch Events events raised while running tasks for these targets in this maintenance window.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        MaintenanceWindowNameSchema,
        Type.Any({ description: 'A name for the update.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        MaintenanceWindowDescriptionSchema,
        Type.Any({ description: 'An optional description for the update.' }),
      ]),
    ),
    Replace: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "If <code>True</code>, then all fields that are required by the <a>RegisterTargetWithMaintenanceWindow</a> operation are also required for this API request. Optional fields that aren't specified are set to null.",
        }),
      ]),
    ),
  },
  { ref: 'UpdateMaintenanceWindowTargetRequest' },
)

export type UpdateMaintenanceWindowTargetRequest = Static<
  typeof UpdateMaintenanceWindowTargetRequestSchema
>

export const UpdateMaintenanceWindowTaskResultSchema = Type.Object(
  {
    WindowId: Type.Optional(
      Type.Intersect([
        MaintenanceWindowIdSchema,
        Type.Any({ description: 'The ID of the maintenance window that was updated.' }),
      ]),
    ),
    WindowTaskId: Type.Optional(
      Type.Intersect([
        MaintenanceWindowTaskIdSchema,
        Type.Any({ description: 'The task ID of the maintenance window that was updated.' }),
      ]),
    ),
    Targets: Type.Optional(
      Type.Intersect([TargetsSchema, Type.Any({ description: 'The updated target values.' })]),
    ),
    TaskArn: Type.Optional(
      Type.Intersect([
        MaintenanceWindowTaskArnSchema,
        Type.Any({ description: 'The updated task ARN value.' }),
      ]),
    ),
    ServiceRoleArn: Type.Optional(
      Type.Intersect([
        ServiceRoleSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) service role to use to publish Amazon Simple Notification Service (Amazon SNS) notifications for maintenance window Run Command tasks.',
        }),
      ]),
    ),
    TaskParameters: Type.Optional(
      Type.Intersect([
        MaintenanceWindowTaskParametersSchema,
        Type.Any({
          description:
            '<p>The updated parameter values.</p> <note> <p> <code>TaskParameters</code> has been deprecated. To specify parameters to pass to a task when it runs, instead use the <code>Parameters</code> option in the <code>TaskInvocationParameters</code> structure. For information about how Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> </note>',
        }),
      ]),
    ),
    TaskInvocationParameters: Type.Optional(
      Type.Intersect([
        MaintenanceWindowTaskInvocationParametersSchema,
        Type.Any({ description: 'The updated parameter values.' }),
      ]),
    ),
    Priority: Type.Optional(
      Type.Intersect([
        MaintenanceWindowTaskPrioritySchema,
        Type.Any({ description: 'The updated priority value.' }),
      ]),
    ),
    MaxConcurrency: Type.Optional(
      Type.Intersect([
        MaxConcurrencySchema,
        Type.Any({ description: 'The updated <code>MaxConcurrency</code> value.' }),
      ]),
    ),
    MaxErrors: Type.Optional(
      Type.Intersect([
        MaxErrorsSchema,
        Type.Any({ description: 'The updated <code>MaxErrors</code> value.' }),
      ]),
    ),
    LoggingInfo: Type.Optional(
      Type.Intersect([
        LoggingInfoSchema,
        Type.Any({
          description:
            '<p>The updated logging information in Amazon S3.</p> <note> <p> <code>LoggingInfo</code> has been deprecated. To specify an Amazon Simple Storage Service (Amazon S3) bucket to contain logs, instead use the <code>OutputS3BucketName</code> and <code>OutputS3KeyPrefix</code> options in the <code>TaskInvocationParameters</code> structure. For information about how Amazon Web Services Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> </note>',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        MaintenanceWindowNameSchema,
        Type.Any({ description: 'The updated task name.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        MaintenanceWindowDescriptionSchema,
        Type.Any({ description: 'The updated task description.' }),
      ]),
    ),
    CutoffBehavior: Type.Optional(
      Type.Intersect([
        MaintenanceWindowTaskCutoffBehaviorSchema,
        Type.Any({
          description:
            'The specification for whether tasks should continue to run after the cutoff time specified in the maintenance windows is reached. ',
        }),
      ]),
    ),
    AlarmConfiguration: Type.Optional(
      Type.Intersect([
        AlarmConfigurationSchema,
        Type.Any({
          description:
            'The details for the CloudWatch alarm you applied to your maintenance window task.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateMaintenanceWindowTaskResult' },
)

export type UpdateMaintenanceWindowTaskResult = Static<
  typeof UpdateMaintenanceWindowTaskResultSchema
>

export const UpdateMaintenanceWindowTaskRequestSchema = Type.Object(
  {
    WindowId: Type.Intersect([
      MaintenanceWindowIdSchema,
      Type.Any({ description: 'The maintenance window ID that contains the task to modify.' }),
    ]),
    WindowTaskId: Type.Intersect([
      MaintenanceWindowTaskIdSchema,
      Type.Any({ description: 'The task ID to modify.' }),
    ]),
    Targets: Type.Optional(
      Type.Intersect([
        TargetsSchema,
        Type.Any({
          description:
            '<p>The targets (either managed nodes or tags) to modify. Managed nodes are specified using the format <code>Key=instanceids,Values=instanceID_1,instanceID_2</code>. Tags are specified using the format <code> Key=tag_name,Values=tag_value</code>. </p> <note> <p>One or more targets must be specified for maintenance window Run Command-type tasks. Depending on the task, targets are optional for other maintenance window task types (Automation, Lambda, and Step Functions). For more information about running tasks that don\'t specify targets, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/maintenance-windows-targetless-tasks.html">Registering maintenance window tasks without targets</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> </note>',
        }),
      ]),
    ),
    TaskArn: Type.Optional(
      Type.Intersect([
        MaintenanceWindowTaskArnSchema,
        Type.Any({ description: 'The task ARN to modify.' }),
      ]),
    ),
    ServiceRoleArn: Type.Optional(
      Type.Intersect([
        ServiceRoleSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the IAM service role for Amazon Web Services Systems Manager to assume when running a maintenance window task. If you do not specify a service role ARN, Systems Manager uses your account\'s service-linked role. If no service-linked role for Systems Manager exists in your account, it is created when you run <code>RegisterTaskWithMaintenanceWindow</code>.</p> <p>For more information, see the following topics in the in the <i>Amazon Web Services Systems Manager User Guide</i>:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/using-service-linked-roles.html#slr-permissions">Using service-linked roles for Systems Manager</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-maintenance-permissions.html#maintenance-window-tasks-service-role">Should I use a service-linked role or a custom service role to run maintenance window tasks? </a> </p> </li> </ul>',
        }),
      ]),
    ),
    TaskParameters: Type.Optional(
      Type.Intersect([
        MaintenanceWindowTaskParametersSchema,
        Type.Any({
          description:
            '<p>The parameters to modify.</p> <note> <p> <code>TaskParameters</code> has been deprecated. To specify parameters to pass to a task when it runs, instead use the <code>Parameters</code> option in the <code>TaskInvocationParameters</code> structure. For information about how Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> </note> <p>The map has the following format:</p> <p>Key: string, between 1 and 255 characters</p> <p>Value: an array of strings, each string is between 1 and 255 characters</p>',
        }),
      ]),
    ),
    TaskInvocationParameters: Type.Optional(
      Type.Intersect([
        MaintenanceWindowTaskInvocationParametersSchema,
        Type.Any({
          description:
            "<p>The parameters that the task should use during execution. Populate only the fields that match the task type. All other fields should be empty.</p> <important> <p>When you update a maintenance window task that has options specified in <code>TaskInvocationParameters</code>, you must provide again all the <code>TaskInvocationParameters</code> values that you want to retain. The values you don't specify again are removed. For example, suppose that when you registered a Run Command task, you specified <code>TaskInvocationParameters</code> values for <code>Comment</code>, <code>NotificationConfig</code>, and <code>OutputS3BucketName</code>. If you update the maintenance window task and specify only a different <code>OutputS3BucketName</code> value, the values for <code>Comment</code> and <code>NotificationConfig</code> are removed.</p> </important>",
        }),
      ]),
    ),
    Priority: Type.Optional(
      Type.Intersect([
        MaintenanceWindowTaskPrioritySchema,
        Type.Any({
          description:
            'The new task priority to specify. The lower the number, the higher the priority. Tasks that have the same priority are scheduled in parallel.',
        }),
      ]),
    ),
    MaxConcurrency: Type.Optional(
      Type.Intersect([
        MaxConcurrencySchema,
        Type.Any({
          description:
            '<p>The new <code>MaxConcurrency</code> value you want to specify. <code>MaxConcurrency</code> is the number of targets that are allowed to run this task, in parallel.</p> <note> <p>Although this element is listed as "Required: No", a value can be omitted only when you are registering or updating a <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/maintenance-windows-targetless-tasks.html">targetless task</a> You must provide a value in all other cases.</p> <p>For maintenance window tasks without a target specified, you can\'t supply a value for this option. Instead, the system inserts a placeholder value of <code>1</code>. This value doesn\'t affect the running of your task.</p> </note>',
        }),
      ]),
    ),
    MaxErrors: Type.Optional(
      Type.Intersect([
        MaxErrorsSchema,
        Type.Any({
          description:
            '<p>The new <code>MaxErrors</code> value to specify. <code>MaxErrors</code> is the maximum number of errors that are allowed before the task stops being scheduled.</p> <note> <p>Although this element is listed as "Required: No", a value can be omitted only when you are registering or updating a <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/maintenance-windows-targetless-tasks.html">targetless task</a> You must provide a value in all other cases.</p> <p>For maintenance window tasks without a target specified, you can\'t supply a value for this option. Instead, the system inserts a placeholder value of <code>1</code>. This value doesn\'t affect the running of your task.</p> </note>',
        }),
      ]),
    ),
    LoggingInfo: Type.Optional(
      Type.Intersect([
        LoggingInfoSchema,
        Type.Any({
          description:
            '<p>The new logging location in Amazon S3 to specify.</p> <note> <p> <code>LoggingInfo</code> has been deprecated. To specify an Amazon Simple Storage Service (Amazon S3) bucket to contain logs, instead use the <code>OutputS3BucketName</code> and <code>OutputS3KeyPrefix</code> options in the <code>TaskInvocationParameters</code> structure. For information about how Amazon Web Services Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> </note>',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        MaintenanceWindowNameSchema,
        Type.Any({ description: 'The new task name to specify.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        MaintenanceWindowDescriptionSchema,
        Type.Any({ description: 'The new task description to specify.' }),
      ]),
    ),
    Replace: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "If True, then all fields that are required by the <a>RegisterTaskWithMaintenanceWindow</a> operation are also required for this API request. Optional fields that aren't specified are set to null.",
        }),
      ]),
    ),
    CutoffBehavior: Type.Optional(
      Type.Intersect([
        MaintenanceWindowTaskCutoffBehaviorSchema,
        Type.Any({
          description:
            '<p>Indicates whether tasks should continue to run after the cutoff time specified in the maintenance windows is reached. </p> <ul> <li> <p> <code>CONTINUE_TASK</code>: When the cutoff time is reached, any tasks that are running continue. The default value.</p> </li> <li> <p> <code>CANCEL_TASK</code>:</p> <ul> <li> <p>For Automation, Lambda, Step Functions tasks: When the cutoff time is reached, any task invocations that are already running continue, but no new task invocations are started.</p> </li> <li> <p>For Run Command tasks: When the cutoff time is reached, the system sends a <a>CancelCommand</a> operation that attempts to cancel the command associated with the task. However, there is no guarantee that the command will be terminated and the underlying process stopped.</p> </li> </ul> <p>The status for tasks that are not completed is <code>TIMED_OUT</code>.</p> </li> </ul>',
        }),
      ]),
    ),
    AlarmConfiguration: Type.Optional(
      Type.Intersect([
        AlarmConfigurationSchema,
        Type.Any({
          description: 'The CloudWatch alarm you want to apply to your maintenance window task.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateMaintenanceWindowTaskRequest' },
)

export type UpdateMaintenanceWindowTaskRequest = Static<
  typeof UpdateMaintenanceWindowTaskRequestSchema
>

export const UpdateManagedInstanceRoleResultSchema = Type.Object(
  {},
  { ref: 'UpdateManagedInstanceRoleResult' },
)

export type UpdateManagedInstanceRoleResult = Static<typeof UpdateManagedInstanceRoleResultSchema>

export const UpdateManagedInstanceRoleRequestSchema = Type.Object(
  {
    InstanceId: Type.Intersect([
      ManagedInstanceIdSchema,
      Type.Any({ description: 'The ID of the managed node where you want to update the role.' }),
    ]),
    IamRole: Type.Intersect([
      IamRoleSchema,
      Type.Any({
        description:
          '<p>The name of the Identity and Access Management (IAM) role that you want to assign to the managed node. This IAM role must provide AssumeRole permissions for the Amazon Web Services Systems Manager service principal <code>ssm.amazonaws.com</code>. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-service-role.html">Create an IAM service role for a hybrid environment</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> <note> <p>You can\'t specify an IAM service-linked role for this parameter. You must create a unique role.</p> </note>',
      }),
    ]),
  },
  { ref: 'UpdateManagedInstanceRoleRequest' },
)

export type UpdateManagedInstanceRoleRequest = Static<typeof UpdateManagedInstanceRoleRequestSchema>

export const UpdateOpsItemResponseSchema = Type.Object({}, { ref: 'UpdateOpsItemResponse' })

export type UpdateOpsItemResponse = Static<typeof UpdateOpsItemResponseSchema>

export const OpsItemOpsDataKeysListSchema = Type.Array(StringSchema, {
  ref: 'OpsItemOpsDataKeysList',
})

export type OpsItemOpsDataKeysList = Static<typeof OpsItemOpsDataKeysListSchema>

export const UpdateOpsItemRequestSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        OpsItemDescriptionSchema,
        Type.Any({
          description:
            'Update the information about the OpsItem. Provide enough information so that users reading this OpsItem for the first time understand the issue. ',
        }),
      ]),
    ),
    OperationalData: Type.Optional(
      Type.Intersect([
        OpsItemOperationalDataSchema,
        Type.Any({
          description:
            '<p>Add new keys or edit existing key-value pairs of the OperationalData map in the OpsItem object.</p> <p>Operational data is custom data that provides useful reference details about the OpsItem. For example, you can specify log files, error strings, license keys, troubleshooting tips, or other relevant data. You enter operational data as key-value pairs. The key has a maximum length of 128 characters. The value has a maximum size of 20 KB.</p> <important> <p>Operational data keys <i>can\'t</i> begin with the following: <code>amazon</code>, <code>aws</code>, <code>amzn</code>, <code>ssm</code>, <code>/amazon</code>, <code>/aws</code>, <code>/amzn</code>, <code>/ssm</code>.</p> </important> <p>You can choose to make the data searchable by other users in the account or you can restrict search access. Searchable data means that all users with access to the OpsItem Overview page (as provided by the <a>DescribeOpsItems</a> API operation) can view and search on the specified data. Operational data that isn\'t searchable is only viewable by users who have access to the OpsItem (as provided by the <a>GetOpsItem</a> API operation).</p> <p>Use the <code>/aws/resources</code> key in OperationalData to specify a related resource in the request. Use the <code>/aws/automations</code> key in OperationalData to associate an Automation runbook with the OpsItem. To view Amazon Web Services CLI example commands that use these keys, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/OpsCenter-manually-create-OpsItems.html">Creating OpsItems manually</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
        }),
      ]),
    ),
    OperationalDataToDelete: Type.Optional(
      Type.Intersect([
        OpsItemOpsDataKeysListSchema,
        Type.Any({ description: 'Keys that you want to remove from the OperationalData map.' }),
      ]),
    ),
    Notifications: Type.Optional(
      Type.Intersect([
        OpsItemNotificationsSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of an SNS topic where notifications are sent when this OpsItem is edited or changed.',
        }),
      ]),
    ),
    Priority: Type.Optional(
      Type.Intersect([
        OpsItemPrioritySchema,
        Type.Any({
          description:
            'The importance of this OpsItem in relation to other OpsItems in the system.',
        }),
      ]),
    ),
    RelatedOpsItems: Type.Optional(
      Type.Intersect([
        RelatedOpsItemsSchema,
        Type.Any({
          description:
            'One or more OpsItems that share something in common with the current OpsItems. For example, related OpsItems can include OpsItems with similar error messages, impacted resources, or statuses for the impacted resource.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        OpsItemStatusSchema,
        Type.Any({
          description:
            'The OpsItem status. Status can be <code>Open</code>, <code>In Progress</code>, or <code>Resolved</code>. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/OpsCenter-working-with-OpsItems-editing-details.html">Editing OpsItem details</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
        }),
      ]),
    ),
    OpsItemId: Type.Intersect([
      OpsItemIdSchema,
      Type.Any({ description: 'The ID of the OpsItem.' }),
    ]),
    Title: Type.Optional(
      Type.Intersect([
        OpsItemTitleSchema,
        Type.Any({
          description:
            'A short heading that describes the nature of the OpsItem and the impacted resource.',
        }),
      ]),
    ),
    Category: Type.Optional(
      Type.Intersect([
        OpsItemCategorySchema,
        Type.Any({ description: 'Specify a new category for an OpsItem.' }),
      ]),
    ),
    Severity: Type.Optional(
      Type.Intersect([
        OpsItemSeveritySchema,
        Type.Any({ description: 'Specify a new severity for an OpsItem.' }),
      ]),
    ),
    ActualStartTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            'The time a runbook workflow started. Currently reported only for the OpsItem type <code>/aws/changerequest</code>.',
        }),
      ]),
    ),
    ActualEndTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            'The time a runbook workflow ended. Currently reported only for the OpsItem type <code>/aws/changerequest</code>.',
        }),
      ]),
    ),
    PlannedStartTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            'The time specified in a change request for a runbook workflow to start. Currently supported only for the OpsItem type <code>/aws/changerequest</code>.',
        }),
      ]),
    ),
    PlannedEndTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            'The time specified in a change request for a runbook workflow to end. Currently supported only for the OpsItem type <code>/aws/changerequest</code>.',
        }),
      ]),
    ),
    OpsItemArn: Type.Optional(
      Type.Intersect([
        OpsItemArnSchema,
        Type.Any({ description: 'The OpsItem Amazon Resource Name (ARN).' }),
      ]),
    ),
  },
  { ref: 'UpdateOpsItemRequest' },
)

export type UpdateOpsItemRequest = Static<typeof UpdateOpsItemRequestSchema>

export const UpdateOpsMetadataResultSchema = Type.Object(
  {
    OpsMetadataArn: Type.Optional(
      Type.Intersect([
        OpsMetadataArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the OpsMetadata Object that was updated.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateOpsMetadataResult' },
)

export type UpdateOpsMetadataResult = Static<typeof UpdateOpsMetadataResultSchema>

export const MetadataKeySchema = Type.String({
  ref: 'MetadataKey',
  pattern: '^(?!\\s*$).+',
  minLength: 1,
  maxLength: 256,
})

export type MetadataKey = Static<typeof MetadataKeySchema>

export const MetadataKeysToDeleteListSchema = Type.Array(MetadataKeySchema, {
  ref: 'MetadataKeysToDeleteList',
  minItems: 1,
  maxItems: 10,
})

export type MetadataKeysToDeleteList = Static<typeof MetadataKeysToDeleteListSchema>

export const UpdateOpsMetadataRequestSchema = Type.Object(
  {
    OpsMetadataArn: Type.Intersect([
      OpsMetadataArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the OpsMetadata Object to update.',
      }),
    ]),
    MetadataToUpdate: Type.Optional(
      Type.Intersect([
        MetadataMapSchema,
        Type.Any({ description: 'Metadata to add to an OpsMetadata object.' }),
      ]),
    ),
    KeysToDelete: Type.Optional(
      Type.Intersect([
        MetadataKeysToDeleteListSchema,
        Type.Any({ description: 'The metadata keys to delete from the OpsMetadata object. ' }),
      ]),
    ),
  },
  { ref: 'UpdateOpsMetadataRequest' },
)

export type UpdateOpsMetadataRequest = Static<typeof UpdateOpsMetadataRequestSchema>

export const OpsMetadataKeyLimitExceededExceptionSchema = Type.Any({
  ref: 'OpsMetadataKeyLimitExceededException',
})

export type OpsMetadataKeyLimitExceededException = Static<
  typeof OpsMetadataKeyLimitExceededExceptionSchema
>

export const UpdatePatchBaselineResultSchema = Type.Object(
  {
    BaselineId: Type.Optional(
      Type.Intersect([
        BaselineIdSchema,
        Type.Any({ description: 'The ID of the deleted patch baseline.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        BaselineNameSchema,
        Type.Any({ description: 'The name of the patch baseline.' }),
      ]),
    ),
    OperatingSystem: Type.Optional(
      Type.Intersect([
        OperatingSystemSchema,
        Type.Any({ description: 'The operating system rule used by the updated patch baseline.' }),
      ]),
    ),
    GlobalFilters: Type.Optional(
      Type.Intersect([
        PatchFilterGroupSchema,
        Type.Any({
          description: 'A set of global filters used to exclude patches from the baseline.',
        }),
      ]),
    ),
    ApprovalRules: Type.Optional(
      Type.Intersect([
        PatchRuleGroupSchema,
        Type.Any({ description: 'A set of rules used to include patches in the baseline.' }),
      ]),
    ),
    ApprovedPatches: Type.Optional(
      Type.Intersect([
        PatchIdListSchema,
        Type.Any({ description: 'A list of explicitly approved patches for the baseline.' }),
      ]),
    ),
    ApprovedPatchesComplianceLevel: Type.Optional(
      Type.Intersect([
        PatchComplianceLevelSchema,
        Type.Any({
          description:
            'The compliance severity level assigned to the patch baseline after the update completed.',
        }),
      ]),
    ),
    ApprovedPatchesEnableNonSecurity: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether the list of approved patches includes non-security updates that should be applied to the managed nodes. The default value is <code>false</code>. Applies to Linux managed nodes only.',
        }),
      ]),
    ),
    RejectedPatches: Type.Optional(
      Type.Intersect([
        PatchIdListSchema,
        Type.Any({ description: 'A list of explicitly rejected patches for the baseline.' }),
      ]),
    ),
    RejectedPatchesAction: Type.Optional(
      Type.Intersect([
        PatchActionSchema,
        Type.Any({
          description:
            'The action specified to take on patches included in the <code>RejectedPatches</code> list. A patch can be allowed only if it is a dependency of another package, or blocked entirely along with packages that include it as a dependency.',
        }),
      ]),
    ),
    CreatedDate: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date when the patch baseline was created.' }),
      ]),
    ),
    ModifiedDate: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date when the patch baseline was last modified.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        BaselineDescriptionSchema,
        Type.Any({ description: 'A description of the patch baseline.' }),
      ]),
    ),
    Sources: Type.Optional(
      Type.Intersect([
        PatchSourceListSchema,
        Type.Any({
          description:
            'Information about the patches to use to update the managed nodes, including target operating systems and source repositories. Applies to Linux managed nodes only.',
        }),
      ]),
    ),
  },
  { ref: 'UpdatePatchBaselineResult' },
)

export type UpdatePatchBaselineResult = Static<typeof UpdatePatchBaselineResultSchema>

export const UpdatePatchBaselineRequestSchema = Type.Object(
  {
    BaselineId: Type.Intersect([
      BaselineIdSchema,
      Type.Any({ description: 'The ID of the patch baseline to update.' }),
    ]),
    Name: Type.Optional(
      Type.Intersect([
        BaselineNameSchema,
        Type.Any({ description: 'The name of the patch baseline.' }),
      ]),
    ),
    GlobalFilters: Type.Optional(
      Type.Intersect([
        PatchFilterGroupSchema,
        Type.Any({
          description: 'A set of global filters used to include patches in the baseline.',
        }),
      ]),
    ),
    ApprovalRules: Type.Optional(
      Type.Intersect([
        PatchRuleGroupSchema,
        Type.Any({ description: 'A set of rules used to include patches in the baseline.' }),
      ]),
    ),
    ApprovedPatches: Type.Optional(
      Type.Intersect([
        PatchIdListSchema,
        Type.Any({
          description:
            '<p>A list of explicitly approved patches for the baseline.</p> <p>For information about accepted formats for lists of approved patches and rejected patches, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager-approved-rejected-package-name-formats.html">About package name formats for approved and rejected patch lists</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
        }),
      ]),
    ),
    ApprovedPatchesComplianceLevel: Type.Optional(
      Type.Intersect([
        PatchComplianceLevelSchema,
        Type.Any({
          description: 'Assigns a new compliance severity level to an existing patch baseline.',
        }),
      ]),
    ),
    ApprovedPatchesEnableNonSecurity: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether the list of approved patches includes non-security updates that should be applied to the managed nodes. The default value is <code>false</code>. Applies to Linux managed nodes only.',
        }),
      ]),
    ),
    RejectedPatches: Type.Optional(
      Type.Intersect([
        PatchIdListSchema,
        Type.Any({
          description:
            '<p>A list of explicitly rejected patches for the baseline.</p> <p>For information about accepted formats for lists of approved patches and rejected patches, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager-approved-rejected-package-name-formats.html">About package name formats for approved and rejected patch lists</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
        }),
      ]),
    ),
    RejectedPatchesAction: Type.Optional(
      Type.Intersect([
        PatchActionSchema,
        Type.Any({
          description:
            "<p>The action for Patch Manager to take on patches included in the <code>RejectedPackages</code> list.</p> <ul> <li> <p> <b> <code>ALLOW_AS_DEPENDENCY</code> </b>: A package in the <code>Rejected</code> patches list is installed only if it is a dependency of another package. It is considered compliant with the patch baseline, and its status is reported as <code>InstalledOther</code>. This is the default action if no option is specified.</p> </li> <li> <p> <b> <code>BLOCK</code> </b>: Packages in the <code>RejectedPatches</code> list, and packages that include them as dependencies, aren't installed under any circumstances. If a package was installed before it was added to the <code>Rejected</code> patches list, it is considered non-compliant with the patch baseline, and its status is reported as <code>InstalledRejected</code>.</p> </li> </ul>",
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        BaselineDescriptionSchema,
        Type.Any({ description: 'A description of the patch baseline.' }),
      ]),
    ),
    Sources: Type.Optional(
      Type.Intersect([
        PatchSourceListSchema,
        Type.Any({
          description:
            'Information about the patches to use to update the managed nodes, including target operating systems and source repositories. Applies to Linux managed nodes only.',
        }),
      ]),
    ),
    Replace: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "If True, then all fields that are required by the <a>CreatePatchBaseline</a> operation are also required for this API request. Optional fields that aren't specified are set to null.",
        }),
      ]),
    ),
  },
  { ref: 'UpdatePatchBaselineRequest' },
)

export type UpdatePatchBaselineRequest = Static<typeof UpdatePatchBaselineRequestSchema>

export const UpdateResourceDataSyncResultSchema = Type.Object(
  {},
  { ref: 'UpdateResourceDataSyncResult' },
)

export type UpdateResourceDataSyncResult = Static<typeof UpdateResourceDataSyncResultSchema>

export const UpdateResourceDataSyncRequestSchema = Type.Object(
  {
    SyncName: Type.Intersect([
      ResourceDataSyncNameSchema,
      Type.Any({ description: 'The name of the resource data sync you want to update.' }),
    ]),
    SyncType: Type.Intersect([
      ResourceDataSyncTypeSchema,
      Type.Any({
        description:
          'The type of resource data sync. The supported <code>SyncType</code> is SyncFromSource.',
      }),
    ]),
    SyncSource: Type.Intersect([
      ResourceDataSyncSourceSchema,
      Type.Any({ description: 'Specify information about the data sources to synchronize.' }),
    ]),
  },
  { ref: 'UpdateResourceDataSyncRequest' },
)

export type UpdateResourceDataSyncRequest = Static<typeof UpdateResourceDataSyncRequestSchema>

export const ResourceDataSyncConflictExceptionSchema = Type.Any({
  ref: 'ResourceDataSyncConflictException',
})

export type ResourceDataSyncConflictException = Static<
  typeof ResourceDataSyncConflictExceptionSchema
>

export const UpdateServiceSettingResultSchema = Type.Object(
  {},
  {
    ref: 'UpdateServiceSettingResult',
    description: 'The result body of the UpdateServiceSetting API operation.',
  },
)

export type UpdateServiceSettingResult = Static<typeof UpdateServiceSettingResultSchema>

export const UpdateServiceSettingRequestSchema = Type.Object(
  {
    SettingId: Type.Intersect([
      ServiceSettingIdSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the service setting to update. For example, <code>arn:aws:ssm:us-east-1:111122223333:servicesetting/ssm/parameter-store/high-throughput-enabled</code>. The setting ID can be one of the following.</p> <ul> <li> <p> <code>/ssm/managed-instance/default-ec2-instance-management-role</code> </p> </li> <li> <p> <code>/ssm/automation/customer-script-log-destination</code> </p> </li> <li> <p> <code>/ssm/automation/customer-script-log-group-name</code> </p> </li> <li> <p> <code>/ssm/documents/console/public-sharing-permission</code> </p> </li> <li> <p> <code>/ssm/managed-instance/activation-tier</code> </p> </li> <li> <p> <code>/ssm/opsinsights/opscenter</code> </p> </li> <li> <p> <code>/ssm/parameter-store/default-parameter-tier</code> </p> </li> <li> <p> <code>/ssm/parameter-store/high-throughput-enabled</code> </p> </li> </ul> <note> <p>Permissions to update the <code>/ssm/managed-instance/default-ec2-instance-management-role</code> setting should only be provided to administrators. Implement least privilege access when allowing individuals to configure or modify the Default Host Management Configuration.</p> </note>',
      }),
    ]),
    SettingValue: Type.Intersect([
      ServiceSettingValueSchema,
      Type.Any({
        description:
          '<p>The new value to specify for the service setting. The following list specifies the available values for each setting.</p> <ul> <li> <p> <code>/ssm/managed-instance/default-ec2-instance-management-role: The name of an IAM role</code> </p> </li> <li> <p> <code>/ssm/automation/customer-script-log-destination</code>: <code>CloudWatch</code> </p> </li> <li> <p> <code>/ssm/automation/customer-script-log-group-name</code>: The name of an Amazon CloudWatch Logs log group</p> </li> <li> <p> <code>/ssm/documents/console/public-sharing-permission</code>: <code>Enable</code> or <code>Disable</code> </p> </li> <li> <p> <code>/ssm/managed-instance/activation-tier</code>: <code>standard</code> or <code>advanced</code> </p> </li> <li> <p> <code>/ssm/opsinsights/opscenter</code>: <code>Enabled</code> or <code>Disabled</code> </p> </li> <li> <p> <code>/ssm/parameter-store/default-parameter-tier</code>: <code>Standard</code>, <code>Advanced</code>, <code>Intelligent-Tiering</code> </p> </li> <li> <p> <code>/ssm/parameter-store/high-throughput-enabled</code>: <code>true</code> or <code>false</code> </p> </li> </ul>',
      }),
    ]),
  },
  {
    ref: 'UpdateServiceSettingRequest',
    description: 'The request body of the UpdateServiceSetting API operation.',
  },
)

export type UpdateServiceSettingRequest = Static<typeof UpdateServiceSettingRequestSchema>

export const AttributeNameSchema = Type.String({
  ref: 'AttributeName',
  minLength: 1,
  maxLength: 64,
})

export type AttributeName = Static<typeof AttributeNameSchema>

export const InventoryResultItemKeySchema = Type.String({ ref: 'InventoryResultItemKey' })

export type InventoryResultItemKey = Static<typeof InventoryResultItemKeySchema>

export const MaintenanceWindowTaskParameterNameSchema = Type.String({
  ref: 'MaintenanceWindowTaskParameterName',
  minLength: 1,
  maxLength: 255,
})

export type MaintenanceWindowTaskParameterName = Static<
  typeof MaintenanceWindowTaskParameterNameSchema
>

export const OpsAggregatorValueKeySchema = Type.String({
  ref: 'OpsAggregatorValueKey',
  minLength: 1,
  maxLength: 32,
})

export type OpsAggregatorValueKey = Static<typeof OpsAggregatorValueKeySchema>

export const OpsEntityItemKeySchema = Type.String({ ref: 'OpsEntityItemKey' })

export type OpsEntityItemKey = Static<typeof OpsEntityItemKeySchema>

export const OpsItemDataKeySchema = Type.String({
  ref: 'OpsItemDataKey',
  pattern: '^(?!\\s*$).+',
  minLength: 1,
  maxLength: 128,
})

export type OpsItemDataKey = Static<typeof OpsItemDataKeySchema>

export const ParameterNameSchema = Type.String({ ref: 'ParameterName' })

export type ParameterName = Static<typeof ParameterNameSchema>

export const SessionManagerParameterNameSchema = Type.String({
  ref: 'SessionManagerParameterName',
  minLength: 1,
  maxLength: 255,
})

export type SessionManagerParameterName = Static<typeof SessionManagerParameterNameSchema>

export const TargetMapKeySchema = Type.String({ ref: 'TargetMapKey', minLength: 1, maxLength: 50 })

export type TargetMapKey = Static<typeof TargetMapKeySchema>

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
