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

export const ConnectionIdentifierSchema = Type.String({
  ref: 'ConnectionIdentifier',
  pattern: '^[a-zA-Z0-9]+$',
  minLength: 1,
  maxLength: 20,
})

export type ConnectionIdentifier = Static<typeof ConnectionIdentifierSchema>

export const AssociateConnectionAliasResultSchema = Type.Object(
  {
    ConnectionIdentifier: Type.Optional(
      Type.Intersect([
        ConnectionIdentifierSchema,
        Type.Any({
          description:
            "The identifier of the connection alias association. You use the connection identifier in the DNS TXT record when you're configuring your DNS routing policies. ",
        }),
      ]),
    ),
  },
  { ref: 'AssociateConnectionAliasResult' },
)

export type AssociateConnectionAliasResult = Static<typeof AssociateConnectionAliasResultSchema>

export const ConnectionAliasIdSchema = Type.String({
  ref: 'ConnectionAliasId',
  pattern: '^wsca-[0-9a-z]{8,63}$',
  minLength: 13,
  maxLength: 68,
})

export type ConnectionAliasId = Static<typeof ConnectionAliasIdSchema>

export const NonEmptyStringSchema = Type.String({ ref: 'NonEmptyString', minLength: 1 })

export type NonEmptyString = Static<typeof NonEmptyStringSchema>

export const AssociateConnectionAliasRequestSchema = Type.Object(
  {
    AliasId: Type.Intersect([
      ConnectionAliasIdSchema,
      Type.Any({ description: 'The identifier of the connection alias.' }),
    ]),
    ResourceId: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({
        description: 'The identifier of the directory to associate the connection alias with.',
      }),
    ]),
  },
  { ref: 'AssociateConnectionAliasRequest' },
)

export type AssociateConnectionAliasRequest = Static<typeof AssociateConnectionAliasRequestSchema>

export const ResourceAssociatedExceptionSchema = Type.Any({ ref: 'ResourceAssociatedException' })

export type ResourceAssociatedException = Static<typeof ResourceAssociatedExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const InvalidParameterValuesExceptionSchema = Type.Any({
  ref: 'InvalidParameterValuesException',
})

export type InvalidParameterValuesException = Static<typeof InvalidParameterValuesExceptionSchema>

export const InvalidResourceStateExceptionSchema = Type.Any({
  ref: 'InvalidResourceStateException',
})

export type InvalidResourceStateException = Static<typeof InvalidResourceStateExceptionSchema>

export const OperationNotSupportedExceptionSchema = Type.Any({
  ref: 'OperationNotSupportedException',
})

export type OperationNotSupportedException = Static<typeof OperationNotSupportedExceptionSchema>

export const AssociateIpGroupsResultSchema = Type.Object({}, { ref: 'AssociateIpGroupsResult' })

export type AssociateIpGroupsResult = Static<typeof AssociateIpGroupsResultSchema>

export const DirectoryIdSchema = Type.String({
  ref: 'DirectoryId',
  pattern: '^d-[0-9a-f]{8,63}$',
  minLength: 10,
  maxLength: 65,
})

export type DirectoryId = Static<typeof DirectoryIdSchema>

export const IpGroupIdSchema = Type.String({ ref: 'IpGroupId', pattern: 'wsipg-[0-9a-z]{8,63}$' })

export type IpGroupId = Static<typeof IpGroupIdSchema>

export const IpGroupIdListSchema = Type.Array(IpGroupIdSchema, { ref: 'IpGroupIdList' })

export type IpGroupIdList = Static<typeof IpGroupIdListSchema>

export const AssociateIpGroupsRequestSchema = Type.Object(
  {
    DirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({ description: 'The identifier of the directory.' }),
    ]),
    GroupIds: Type.Intersect([
      IpGroupIdListSchema,
      Type.Any({ description: 'The identifiers of one or more IP access control groups.' }),
    ]),
  },
  { ref: 'AssociateIpGroupsRequest' },
)

export type AssociateIpGroupsRequest = Static<typeof AssociateIpGroupsRequestSchema>

export const ResourceLimitExceededExceptionSchema = Type.Any({
  ref: 'ResourceLimitExceededException',
})

export type ResourceLimitExceededException = Static<typeof ResourceLimitExceededExceptionSchema>

export const AuthorizeIpRulesResultSchema = Type.Object({}, { ref: 'AuthorizeIpRulesResult' })

export type AuthorizeIpRulesResult = Static<typeof AuthorizeIpRulesResultSchema>

export const IpRuleSchema = Type.String({ ref: 'IpRule' })

export type IpRule = Static<typeof IpRuleSchema>

export const IpRuleDescSchema = Type.String({ ref: 'IpRuleDesc' })

export type IpRuleDesc = Static<typeof IpRuleDescSchema>

export const IpRuleItemSchema = Type.Object(
  {
    ipRule: Type.Optional(
      Type.Intersect([
        IpRuleSchema,
        Type.Any({ description: 'The IP address range, in CIDR notation.' }),
      ]),
    ),
    ruleDesc: Type.Optional(
      Type.Intersect([IpRuleDescSchema, Type.Any({ description: 'The description.' })]),
    ),
  },
  { ref: 'IpRuleItem', description: 'Describes a rule for an IP access control group.' },
)

export type IpRuleItem = Static<typeof IpRuleItemSchema>

export const IpRuleListSchema = Type.Array(IpRuleItemSchema, { ref: 'IpRuleList' })

export type IpRuleList = Static<typeof IpRuleListSchema>

export const AuthorizeIpRulesRequestSchema = Type.Object(
  {
    GroupId: Type.Intersect([
      IpGroupIdSchema,
      Type.Any({ description: 'The identifier of the group.' }),
    ]),
    UserRules: Type.Intersect([
      IpRuleListSchema,
      Type.Any({ description: 'The rules to add to the group.' }),
    ]),
  },
  { ref: 'AuthorizeIpRulesRequest' },
)

export type AuthorizeIpRulesRequest = Static<typeof AuthorizeIpRulesRequestSchema>

export const WorkspaceImageIdSchema = Type.String({
  ref: 'WorkspaceImageId',
  pattern: 'wsi-[0-9a-z]{9,63}$',
})

export type WorkspaceImageId = Static<typeof WorkspaceImageIdSchema>

export const CopyWorkspaceImageResultSchema = Type.Object(
  {
    ImageId: Type.Optional(
      Type.Intersect([
        WorkspaceImageIdSchema,
        Type.Any({ description: 'The identifier of the image.' }),
      ]),
    ),
  },
  { ref: 'CopyWorkspaceImageResult' },
)

export type CopyWorkspaceImageResult = Static<typeof CopyWorkspaceImageResultSchema>

export const WorkspaceImageNameSchema = Type.String({
  ref: 'WorkspaceImageName',
  pattern: '^[a-zA-Z0-9_./()\\\\-]+$',
  minLength: 1,
  maxLength: 64,
})

export type WorkspaceImageName = Static<typeof WorkspaceImageNameSchema>

export const WorkspaceImageDescriptionSchema = Type.String({
  ref: 'WorkspaceImageDescription',
  pattern: '^[a-zA-Z0-9_./() -]+$',
  minLength: 1,
  maxLength: 256,
})

export type WorkspaceImageDescription = Static<typeof WorkspaceImageDescriptionSchema>

export const RegionSchema = Type.String({
  ref: 'Region',
  pattern: '^[-0-9a-z]{1,31}$',
  minLength: 1,
  maxLength: 31,
})

export type Region = Static<typeof RegionSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey', minLength: 1, maxLength: 127 })

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', maxLength: 255 })

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([TagKeySchema, Type.Any({ description: 'The key of the tag.' })]),
    Value: Type.Optional(
      Type.Intersect([TagValueSchema, Type.Any({ description: 'The value of the tag.' })]),
    ),
  },
  { ref: 'Tag', description: 'Describes a tag.' },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList' })

export type TagList = Static<typeof TagListSchema>

export const CopyWorkspaceImageRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      WorkspaceImageNameSchema,
      Type.Any({ description: 'The name of the image.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        WorkspaceImageDescriptionSchema,
        Type.Any({ description: 'A description of the image.' }),
      ]),
    ),
    SourceImageId: Type.Intersect([
      WorkspaceImageIdSchema,
      Type.Any({ description: 'The identifier of the source image.' }),
    ]),
    SourceRegion: Type.Intersect([
      RegionSchema,
      Type.Any({ description: 'The identifier of the source Region.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([TagListSchema, Type.Any({ description: 'The tags for the image.' })]),
    ),
  },
  { ref: 'CopyWorkspaceImageRequest' },
)

export type CopyWorkspaceImageRequest = Static<typeof CopyWorkspaceImageRequestSchema>

export const ResourceAlreadyExistsExceptionSchema = Type.Any({
  ref: 'ResourceAlreadyExistsException',
})

export type ResourceAlreadyExistsException = Static<typeof ResourceAlreadyExistsExceptionSchema>

export const ResourceUnavailableExceptionSchema = Type.Any({ ref: 'ResourceUnavailableException' })

export type ResourceUnavailableException = Static<typeof ResourceUnavailableExceptionSchema>

export const AmazonUuidSchema = Type.String({
  ref: 'AmazonUuid',
  pattern: '[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}',
  minLength: 36,
  maxLength: 36,
})

export type AmazonUuid = Static<typeof AmazonUuidSchema>

export const CreateConnectClientAddInResultSchema = Type.Object(
  {
    AddInId: Type.Optional(
      Type.Intersect([
        AmazonUuidSchema,
        Type.Any({ description: 'The client add-in identifier.' }),
      ]),
    ),
  },
  { ref: 'CreateConnectClientAddInResult' },
)

export type CreateConnectClientAddInResult = Static<typeof CreateConnectClientAddInResultSchema>

export const AddInNameSchema = Type.String({
  ref: 'AddInName',
  pattern: '^.*$',
  minLength: 1,
  maxLength: 64,
})

export type AddInName = Static<typeof AddInNameSchema>

export const AddInUrlSchema = Type.String({
  ref: 'AddInUrl',
  pattern: '^(http|https)\\://\\S+',
  minLength: 1,
  maxLength: 1024,
})

export type AddInUrl = Static<typeof AddInUrlSchema>

export const CreateConnectClientAddInRequestSchema = Type.Object(
  {
    ResourceId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({
        description: 'The directory identifier for which to configure the client add-in.',
      }),
    ]),
    Name: Type.Intersect([
      AddInNameSchema,
      Type.Any({ description: 'The name of the client add-in.' }),
    ]),
    URL: Type.Intersect([
      AddInUrlSchema,
      Type.Any({ description: 'The endpoint URL of the Amazon Connect client add-in.' }),
    ]),
  },
  { ref: 'CreateConnectClientAddInRequest' },
)

export type CreateConnectClientAddInRequest = Static<typeof CreateConnectClientAddInRequestSchema>

export const ResourceCreationFailedExceptionSchema = Type.Any({
  ref: 'ResourceCreationFailedException',
})

export type ResourceCreationFailedException = Static<typeof ResourceCreationFailedExceptionSchema>

export const CreateConnectionAliasResultSchema = Type.Object(
  {
    AliasId: Type.Optional(
      Type.Intersect([
        ConnectionAliasIdSchema,
        Type.Any({ description: 'The identifier of the connection alias.' }),
      ]),
    ),
  },
  { ref: 'CreateConnectionAliasResult' },
)

export type CreateConnectionAliasResult = Static<typeof CreateConnectionAliasResultSchema>

export const ConnectionStringSchema = Type.String({
  ref: 'ConnectionString',
  pattern: '^[.0-9a-zA-Z\\-]{1,255}$',
  minLength: 1,
  maxLength: 255,
})

export type ConnectionString = Static<typeof ConnectionStringSchema>

export const CreateConnectionAliasRequestSchema = Type.Object(
  {
    ConnectionString: Type.Intersect([
      ConnectionStringSchema,
      Type.Any({
        description:
          '<p>A connection string in the form of a fully qualified domain name (FQDN), such as <code>www.example.com</code>.</p> <important> <p>After you create a connection string, it is always associated to your Amazon Web Services account. You cannot recreate the same connection string with a different account, even if you delete all instances of it from the original account. The connection string is globally reserved for your account.</p> </important>',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags to associate with the connection alias.' }),
      ]),
    ),
  },
  { ref: 'CreateConnectionAliasRequest' },
)

export type CreateConnectionAliasRequest = Static<typeof CreateConnectionAliasRequestSchema>

export const CreateIpGroupResultSchema = Type.Object(
  {
    GroupId: Type.Optional(
      Type.Intersect([IpGroupIdSchema, Type.Any({ description: 'The identifier of the group.' })]),
    ),
  },
  { ref: 'CreateIpGroupResult' },
)

export type CreateIpGroupResult = Static<typeof CreateIpGroupResultSchema>

export const IpGroupNameSchema = Type.String({ ref: 'IpGroupName' })

export type IpGroupName = Static<typeof IpGroupNameSchema>

export const IpGroupDescSchema = Type.String({ ref: 'IpGroupDesc' })

export type IpGroupDesc = Static<typeof IpGroupDescSchema>

export const CreateIpGroupRequestSchema = Type.Object(
  {
    GroupName: Type.Intersect([
      IpGroupNameSchema,
      Type.Any({ description: 'The name of the group.' }),
    ]),
    GroupDesc: Type.Optional(
      Type.Intersect([
        IpGroupDescSchema,
        Type.Any({ description: 'The description of the group.' }),
      ]),
    ),
    UserRules: Type.Optional(
      Type.Intersect([
        IpRuleListSchema,
        Type.Any({ description: 'The rules to add to the group.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description: 'The tags. Each WorkSpaces resource can have a maximum of 50 tags.',
        }),
      ]),
    ),
  },
  { ref: 'CreateIpGroupRequest' },
)

export type CreateIpGroupRequest = Static<typeof CreateIpGroupRequestSchema>

export const WorkspaceIdSchema = Type.String({ ref: 'WorkspaceId', pattern: '^ws-[0-9a-z]{8,63}$' })

export type WorkspaceId = Static<typeof WorkspaceIdSchema>

export const VolumeEncryptionKeySchema = Type.String({ ref: 'VolumeEncryptionKey' })

export type VolumeEncryptionKey = Static<typeof VolumeEncryptionKeySchema>

export const StandbyWorkspaceSchema = Type.Object(
  {
    PrimaryWorkspaceId: Type.Intersect([
      WorkspaceIdSchema,
      Type.Any({ description: 'The identifier of the standby WorkSpace.' }),
    ]),
    VolumeEncryptionKey: Type.Optional(
      Type.Intersect([
        VolumeEncryptionKeySchema,
        Type.Any({ description: 'The volume encryption key of the standby WorkSpace.' }),
      ]),
    ),
    DirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({ description: 'The identifier of the directory for the standby WorkSpace.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags associated with the standby WorkSpace.' }),
      ]),
    ),
  },
  { ref: 'StandbyWorkspace', description: 'Describes a standby WorkSpace.' },
)

export type StandbyWorkspace = Static<typeof StandbyWorkspaceSchema>

export const WorkspaceErrorCodeSchema = Type.String({ ref: 'WorkspaceErrorCode' })

export type WorkspaceErrorCode = Static<typeof WorkspaceErrorCodeSchema>

export const DescriptionSchema = Type.String({ ref: 'Description' })

export type Description = Static<typeof DescriptionSchema>

export const FailedCreateStandbyWorkspacesRequestSchema = Type.Object(
  {
    StandbyWorkspaceRequest: Type.Optional(
      Type.Intersect([
        StandbyWorkspaceSchema,
        Type.Any({
          description: 'Information about the standby WorkSpace that could not be created.',
        }),
      ]),
    ),
    ErrorCode: Type.Optional(
      Type.Intersect([
        WorkspaceErrorCodeSchema,
        Type.Any({
          description:
            'The error code that is returned if the standby WorkSpace could not be created.',
        }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({
          description:
            'The text of the error message that is returned if the standby WorkSpace could not be created.',
        }),
      ]),
    ),
  },
  {
    ref: 'FailedCreateStandbyWorkspacesRequest',
    description: 'Describes the standby WorkSpace that could not be created.',
  },
)

export type FailedCreateStandbyWorkspacesRequest = Static<
  typeof FailedCreateStandbyWorkspacesRequestSchema
>

export const FailedCreateStandbyWorkspacesRequestListSchema = Type.Array(
  FailedCreateStandbyWorkspacesRequestSchema,
  { ref: 'FailedCreateStandbyWorkspacesRequestList' },
)

export type FailedCreateStandbyWorkspacesRequestList = Static<
  typeof FailedCreateStandbyWorkspacesRequestListSchema
>

export const UserNameSchema = Type.String({ ref: 'UserName', minLength: 1, maxLength: 63 })

export type UserName = Static<typeof UserNameSchema>

export const WorkspaceStateSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('AVAILABLE'),
    Type.Literal('IMPAIRED'),
    Type.Literal('UNHEALTHY'),
    Type.Literal('REBOOTING'),
    Type.Literal('STARTING'),
    Type.Literal('REBUILDING'),
    Type.Literal('RESTORING'),
    Type.Literal('MAINTENANCE'),
    Type.Literal('ADMIN_MAINTENANCE'),
    Type.Literal('TERMINATING'),
    Type.Literal('TERMINATED'),
    Type.Literal('SUSPENDED'),
    Type.Literal('UPDATING'),
    Type.Literal('STOPPING'),
    Type.Literal('STOPPED'),
    Type.Literal('ERROR'),
  ],
  { ref: 'WorkspaceState' },
)

export type WorkspaceState = Static<typeof WorkspaceStateSchema>

export const PendingCreateStandbyWorkspacesRequestSchema = Type.Object(
  {
    UserName: Type.Optional(
      Type.Intersect([
        UserNameSchema,
        Type.Any({
          description:
            '<p>Describes the standby WorkSpace that was created.</p> <p>Because this operation is asynchronous, the identifier returned is not immediately available for use with other operations. For example, if you call <a href="https://docs.aws.amazon.com/workspaces/latest/api/API_DescribeWorkspaces.html"> DescribeWorkspaces</a> before the WorkSpace is created, the information returned can be incomplete. </p>',
        }),
      ]),
    ),
    DirectoryId: Type.Optional(
      Type.Intersect([
        DirectoryIdSchema,
        Type.Any({ description: 'The identifier of the directory for the standby WorkSpace.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        WorkspaceStateSchema,
        Type.Any({ description: 'The operational state of the standby WorkSpace.' }),
      ]),
    ),
    WorkspaceId: Type.Optional(
      Type.Intersect([
        WorkspaceIdSchema,
        Type.Any({ description: 'The identifier of the standby WorkSpace.' }),
      ]),
    ),
  },
  {
    ref: 'PendingCreateStandbyWorkspacesRequest',
    description: 'Information about the standby WorkSpace.',
  },
)

export type PendingCreateStandbyWorkspacesRequest = Static<
  typeof PendingCreateStandbyWorkspacesRequestSchema
>

export const PendingCreateStandbyWorkspacesRequestListSchema = Type.Array(
  PendingCreateStandbyWorkspacesRequestSchema,
  { ref: 'PendingCreateStandbyWorkspacesRequestList' },
)

export type PendingCreateStandbyWorkspacesRequestList = Static<
  typeof PendingCreateStandbyWorkspacesRequestListSchema
>

export const CreateStandbyWorkspacesResultSchema = Type.Object(
  {
    FailedStandbyRequests: Type.Optional(
      Type.Intersect([
        FailedCreateStandbyWorkspacesRequestListSchema,
        Type.Any({
          description: 'Information about the standby WorkSpace that could not be created. ',
        }),
      ]),
    ),
    PendingStandbyRequests: Type.Optional(
      Type.Intersect([
        PendingCreateStandbyWorkspacesRequestListSchema,
        Type.Any({ description: 'Information about the standby WorkSpace that was created.' }),
      ]),
    ),
  },
  { ref: 'CreateStandbyWorkspacesResult' },
)

export type CreateStandbyWorkspacesResult = Static<typeof CreateStandbyWorkspacesResultSchema>

export const StandbyWorkspacesListSchema = Type.Array(StandbyWorkspaceSchema, {
  ref: 'StandbyWorkspacesList',
})

export type StandbyWorkspacesList = Static<typeof StandbyWorkspacesListSchema>

export const CreateStandbyWorkspacesRequestSchema = Type.Object(
  {
    PrimaryRegion: Type.Intersect([
      RegionSchema,
      Type.Any({ description: 'The Region of the primary WorkSpace.' }),
    ]),
    StandbyWorkspaces: Type.Intersect([
      StandbyWorkspacesListSchema,
      Type.Any({ description: 'Information about the standby WorkSpace to be created.' }),
    ]),
  },
  { ref: 'CreateStandbyWorkspacesRequest' },
)

export type CreateStandbyWorkspacesRequest = Static<typeof CreateStandbyWorkspacesRequestSchema>

export const CreateTagsResultSchema = Type.Object({}, { ref: 'CreateTagsResult' })

export type CreateTagsResult = Static<typeof CreateTagsResultSchema>

export const CreateTagsRequestSchema = Type.Object(
  {
    ResourceId: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({
        description:
          'The identifier of the WorkSpaces resource. The supported resource types are WorkSpaces, registered directories, images, custom bundles, IP access control groups, and connection aliases.',
      }),
    ]),
    Tags: Type.Intersect([
      TagListSchema,
      Type.Any({
        description: 'The tags. Each WorkSpaces resource can have a maximum of 50 tags.',
      }),
    ]),
  },
  { ref: 'CreateTagsRequest' },
)

export type CreateTagsRequest = Static<typeof CreateTagsRequestSchema>

export const CreateUpdatedWorkspaceImageResultSchema = Type.Object(
  {
    ImageId: Type.Optional(
      Type.Intersect([
        WorkspaceImageIdSchema,
        Type.Any({ description: 'The identifier of the new updated WorkSpace image.' }),
      ]),
    ),
  },
  { ref: 'CreateUpdatedWorkspaceImageResult' },
)

export type CreateUpdatedWorkspaceImageResult = Static<
  typeof CreateUpdatedWorkspaceImageResultSchema
>

export const CreateUpdatedWorkspaceImageRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      WorkspaceImageNameSchema,
      Type.Any({ description: 'The name of the new updated WorkSpace image.' }),
    ]),
    Description: Type.Intersect([
      WorkspaceImageDescriptionSchema,
      Type.Any({
        description: 'A description of whether updates for the WorkSpace image are available.',
      }),
    ]),
    SourceImageId: Type.Intersect([
      WorkspaceImageIdSchema,
      Type.Any({ description: 'The identifier of the source WorkSpace image.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            "<p>The tags that you want to add to the new updated WorkSpace image.</p> <note> <p>To add tags at the same time when you're creating the updated image, you must create an IAM policy that grants your IAM user permissions to use <code>workspaces:CreateTags</code>. </p> </note>",
        }),
      ]),
    ),
  },
  { ref: 'CreateUpdatedWorkspaceImageRequest' },
)

export type CreateUpdatedWorkspaceImageRequest = Static<
  typeof CreateUpdatedWorkspaceImageRequestSchema
>

export const BundleIdSchema = Type.String({ ref: 'BundleId', pattern: '^wsb-[0-9a-z]{8,63}$' })

export type BundleId = Static<typeof BundleIdSchema>

export const BundleOwnerSchema = Type.String({ ref: 'BundleOwner' })

export type BundleOwner = Static<typeof BundleOwnerSchema>

export const RootStorageSchema = Type.Object(
  {
    Capacity: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The size of the root volume.' }),
      ]),
    ),
  },
  { ref: 'RootStorage', description: 'Describes the root volume for a WorkSpace bundle.' },
)

export type RootStorage = Static<typeof RootStorageSchema>

export const UserStorageSchema = Type.Object(
  {
    Capacity: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The size of the user volume.' }),
      ]),
    ),
  },
  { ref: 'UserStorage', description: 'Describes the user volume for a WorkSpace bundle.' },
)

export type UserStorage = Static<typeof UserStorageSchema>

export const ComputeSchema = Type.Union(
  [
    Type.Literal('VALUE'),
    Type.Literal('STANDARD'),
    Type.Literal('PERFORMANCE'),
    Type.Literal('POWER'),
    Type.Literal('GRAPHICS'),
    Type.Literal('POWERPRO'),
    Type.Literal('GRAPHICSPRO'),
    Type.Literal('GRAPHICS_G4DN'),
    Type.Literal('GRAPHICSPRO_G4DN'),
  ],
  { ref: 'Compute' },
)

export type Compute = Static<typeof ComputeSchema>

export const ComputeTypeSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([ComputeSchema, Type.Any({ description: 'The compute type.' })]),
    ),
  },
  { ref: 'ComputeType', description: 'Describes the compute type of the bundle.' },
)

export type ComputeType = Static<typeof ComputeTypeSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const WorkspaceBundleStateSchema = Type.Union(
  [Type.Literal('AVAILABLE'), Type.Literal('PENDING'), Type.Literal('ERROR')],
  { ref: 'WorkspaceBundleState' },
)

export type WorkspaceBundleState = Static<typeof WorkspaceBundleStateSchema>

export const BundleTypeSchema = Type.Union([Type.Literal('REGULAR'), Type.Literal('STANDBY')], {
  ref: 'BundleType',
})

export type BundleType = Static<typeof BundleTypeSchema>

export const WorkspaceBundleSchema = Type.Object(
  {
    BundleId: Type.Optional(
      Type.Intersect([BundleIdSchema, Type.Any({ description: 'The identifier of the bundle.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([NonEmptyStringSchema, Type.Any({ description: 'The name of the bundle.' })]),
    ),
    Owner: Type.Optional(
      Type.Intersect([
        BundleOwnerSchema,
        Type.Any({
          description:
            'The owner of the bundle. This is the account identifier of the owner, or <code>AMAZON</code> if the bundle is provided by Amazon Web Services.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the bundle.' }),
      ]),
    ),
    ImageId: Type.Optional(
      Type.Intersect([
        WorkspaceImageIdSchema,
        Type.Any({
          description: 'The identifier of the image that was used to create the bundle.',
        }),
      ]),
    ),
    RootStorage: Type.Optional(
      Type.Intersect([
        RootStorageSchema,
        Type.Any({ description: 'The size of the root volume.' }),
      ]),
    ),
    UserStorage: Type.Optional(
      Type.Intersect([
        UserStorageSchema,
        Type.Any({ description: 'The size of the user volume.' }),
      ]),
    ),
    ComputeType: Type.Optional(
      Type.Intersect([
        ComputeTypeSchema,
        Type.Any({
          description:
            'The compute type of the bundle. For more information, see <a href="http://aws.amazon.com/workspaces/details/#Amazon_WorkSpaces_Bundles">Amazon WorkSpaces Bundles</a>.',
        }),
      ]),
    ),
    LastUpdatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The last time that the bundle was updated.' }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time when the bundle was created.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        WorkspaceBundleStateSchema,
        Type.Any({ description: 'The state of the WorkSpace bundle.' }),
      ]),
    ),
    BundleType: Type.Optional(
      Type.Intersect([
        BundleTypeSchema,
        Type.Any({ description: 'The type of WorkSpace bundle.' }),
      ]),
    ),
  },
  { ref: 'WorkspaceBundle', description: 'Describes a WorkSpace bundle.' },
)

export type WorkspaceBundle = Static<typeof WorkspaceBundleSchema>

export const CreateWorkspaceBundleResultSchema = Type.Object(
  { WorkspaceBundle: Type.Optional(WorkspaceBundleSchema) },
  { ref: 'CreateWorkspaceBundleResult' },
)

export type CreateWorkspaceBundleResult = Static<typeof CreateWorkspaceBundleResultSchema>

export const WorkspaceBundleNameSchema = Type.String({
  ref: 'WorkspaceBundleName',
  pattern: '^[a-zA-Z0-9_./()\\\\-]+$',
  minLength: 1,
  maxLength: 64,
})

export type WorkspaceBundleName = Static<typeof WorkspaceBundleNameSchema>

export const WorkspaceBundleDescriptionSchema = Type.String({
  ref: 'WorkspaceBundleDescription',
  pattern: '^[a-zA-Z0-9_./() -]+$',
  minLength: 1,
  maxLength: 255,
})

export type WorkspaceBundleDescription = Static<typeof WorkspaceBundleDescriptionSchema>

export const CreateWorkspaceBundleRequestSchema = Type.Object(
  {
    BundleName: Type.Intersect([
      WorkspaceBundleNameSchema,
      Type.Any({ description: 'The name of the bundle.' }),
    ]),
    BundleDescription: Type.Intersect([
      WorkspaceBundleDescriptionSchema,
      Type.Any({ description: 'The description of the bundle.' }),
    ]),
    ImageId: Type.Intersect([
      WorkspaceImageIdSchema,
      Type.Any({ description: 'The identifier of the image that is used to create the bundle.' }),
    ]),
    ComputeType: ComputeTypeSchema,
    UserStorage: UserStorageSchema,
    RootStorage: Type.Optional(RootStorageSchema),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            "<p>The tags associated with the bundle.</p> <note> <p>To add tags at the same time when you're creating the bundle, you must create an IAM policy that grants your IAM user permissions to use <code>workspaces:CreateTags</code>. </p> </note>",
        }),
      ]),
    ),
  },
  { ref: 'CreateWorkspaceBundleRequest' },
)

export type CreateWorkspaceBundleRequest = Static<typeof CreateWorkspaceBundleRequestSchema>

export const OperatingSystemTypeSchema = Type.Union(
  [Type.Literal('WINDOWS'), Type.Literal('LINUX')],
  { ref: 'OperatingSystemType' },
)

export type OperatingSystemType = Static<typeof OperatingSystemTypeSchema>

export const OperatingSystemSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        OperatingSystemTypeSchema,
        Type.Any({ description: 'The operating system.' }),
      ]),
    ),
  },
  { ref: 'OperatingSystem', description: 'The operating system that the image is running.' },
)

export type OperatingSystem = Static<typeof OperatingSystemSchema>

export const WorkspaceImageStateSchema = Type.Union(
  [Type.Literal('AVAILABLE'), Type.Literal('PENDING'), Type.Literal('ERROR')],
  { ref: 'WorkspaceImageState' },
)

export type WorkspaceImageState = Static<typeof WorkspaceImageStateSchema>

export const WorkspaceImageRequiredTenancySchema = Type.Union(
  [Type.Literal('DEFAULT'), Type.Literal('DEDICATED')],
  { ref: 'WorkspaceImageRequiredTenancy' },
)

export type WorkspaceImageRequiredTenancy = Static<typeof WorkspaceImageRequiredTenancySchema>

export const AwsAccountSchema = Type.String({ ref: 'AwsAccount', pattern: '^\\d{12}$' })

export type AwsAccount = Static<typeof AwsAccountSchema>

export const CreateWorkspaceImageResultSchema = Type.Object(
  {
    ImageId: Type.Optional(
      Type.Intersect([
        WorkspaceImageIdSchema,
        Type.Any({ description: 'The identifier of the new WorkSpace image.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        WorkspaceImageNameSchema,
        Type.Any({ description: 'The name of the image.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        WorkspaceImageDescriptionSchema,
        Type.Any({ description: 'The description of the image.' }),
      ]),
    ),
    OperatingSystem: Type.Optional(
      Type.Intersect([
        OperatingSystemSchema,
        Type.Any({ description: 'The operating system that the image is running.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        WorkspaceImageStateSchema,
        Type.Any({ description: 'The availability status of the image.' }),
      ]),
    ),
    RequiredTenancy: Type.Optional(
      Type.Intersect([
        WorkspaceImageRequiredTenancySchema,
        Type.Any({
          description:
            'Specifies whether the image is running on dedicated hardware. When Bring Your Own License (BYOL) is enabled, this value is set to DEDICATED. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/byol-windows-images.htm"> Bring Your Own Windows Desktop Images.</a>.',
        }),
      ]),
    ),
    Created: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date when the image was created.' }),
      ]),
    ),
    OwnerAccountId: Type.Optional(
      Type.Intersect([
        AwsAccountSchema,
        Type.Any({
          description: 'The identifier of the Amazon Web Services account that owns the image.',
        }),
      ]),
    ),
  },
  { ref: 'CreateWorkspaceImageResult' },
)

export type CreateWorkspaceImageResult = Static<typeof CreateWorkspaceImageResultSchema>

export const CreateWorkspaceImageRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      WorkspaceImageNameSchema,
      Type.Any({ description: 'The name of the new WorkSpace image.' }),
    ]),
    Description: Type.Intersect([
      WorkspaceImageDescriptionSchema,
      Type.Any({ description: 'The description of the new WorkSpace image.' }),
    ]),
    WorkspaceId: Type.Intersect([
      WorkspaceIdSchema,
      Type.Any({ description: 'The identifier of the source WorkSpace' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            "The tags that you want to add to the new WorkSpace image. To add tags when you're creating the image, you must create an IAM policy that grants your IAM user permission to use <code>workspaces:CreateTags</code>.",
        }),
      ]),
    ),
  },
  { ref: 'CreateWorkspaceImageRequest' },
)

export type CreateWorkspaceImageRequest = Static<typeof CreateWorkspaceImageRequestSchema>

export const BooleanObjectSchema = Type.Boolean({ ref: 'BooleanObject' })

export type BooleanObject = Static<typeof BooleanObjectSchema>

export const RunningModeSchema = Type.Union(
  [Type.Literal('AUTO_STOP'), Type.Literal('ALWAYS_ON'), Type.Literal('MANUAL')],
  { ref: 'RunningMode' },
)

export type RunningMode = Static<typeof RunningModeSchema>

export const RunningModeAutoStopTimeoutInMinutesSchema = Type.Integer({
  ref: 'RunningModeAutoStopTimeoutInMinutes',
})

export type RunningModeAutoStopTimeoutInMinutes = Static<
  typeof RunningModeAutoStopTimeoutInMinutesSchema
>

export const RootVolumeSizeGibSchema = Type.Integer({ ref: 'RootVolumeSizeGib' })

export type RootVolumeSizeGib = Static<typeof RootVolumeSizeGibSchema>

export const UserVolumeSizeGibSchema = Type.Integer({ ref: 'UserVolumeSizeGib' })

export type UserVolumeSizeGib = Static<typeof UserVolumeSizeGibSchema>

export const ProtocolSchema = Type.Union([Type.Literal('PCOIP'), Type.Literal('WSP')], {
  ref: 'Protocol',
})

export type Protocol = Static<typeof ProtocolSchema>

export const ProtocolListSchema = Type.Array(ProtocolSchema, { ref: 'ProtocolList' })

export type ProtocolList = Static<typeof ProtocolListSchema>

export const WorkspacePropertiesSchema = Type.Object(
  {
    RunningMode: Type.Optional(
      Type.Intersect([
        RunningModeSchema,
        Type.Any({
          description:
            '<p>The running mode. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/running-mode.html">Manage the WorkSpace Running Mode</a>.</p> <note> <p>The <code>MANUAL</code> value is only supported by Amazon WorkSpaces Core. Contact your account team to be allow-listed to use this value. For more information, see <a href="http://aws.amazon.com/workspaces/core/">Amazon WorkSpaces Core</a>.</p> </note>',
        }),
      ]),
    ),
    RunningModeAutoStopTimeoutInMinutes: Type.Optional(
      Type.Intersect([
        RunningModeAutoStopTimeoutInMinutesSchema,
        Type.Any({
          description:
            'The time after a user logs off when WorkSpaces are automatically stopped. Configured in 60-minute intervals.',
        }),
      ]),
    ),
    RootVolumeSizeGib: Type.Optional(
      Type.Intersect([
        RootVolumeSizeGibSchema,
        Type.Any({
          description:
            'The size of the root volume. For important information about how to modify the size of the root and user volumes, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/modify-workspaces.html">Modify a WorkSpace</a>.',
        }),
      ]),
    ),
    UserVolumeSizeGib: Type.Optional(
      Type.Intersect([
        UserVolumeSizeGibSchema,
        Type.Any({
          description:
            'The size of the user storage. For important information about how to modify the size of the root and user volumes, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/modify-workspaces.html">Modify a WorkSpace</a>.',
        }),
      ]),
    ),
    ComputeTypeName: Type.Optional(
      Type.Intersect([
        ComputeSchema,
        Type.Any({
          description:
            'The compute type. For more information, see <a href="http://aws.amazon.com/workspaces/details/#Amazon_WorkSpaces_Bundles">Amazon WorkSpaces Bundles</a>.',
        }),
      ]),
    ),
    Protocols: Type.Optional(
      Type.Intersect([
        ProtocolListSchema,
        Type.Any({
          description:
            '<p>The protocol. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/amazon-workspaces-protocols.html"> Protocols for Amazon WorkSpaces</a>.</p> <note> <ul> <li> <p>Only available for WorkSpaces created with PCoIP bundles.</p> </li> <li> <p>The <code>Protocols</code> property is case sensitive. Ensure you use <code>PCOIP</code> or <code>WSP</code>.</p> </li> <li> <p>Unavailable for Windows 7 WorkSpaces and WorkSpaces using GPU-based bundles (Graphics, GraphicsPro, Graphics.g4dn, and GraphicsPro.g4dn).</p> </li> </ul> </note>',
        }),
      ]),
    ),
  },
  { ref: 'WorkspaceProperties', description: 'Describes a WorkSpace.' },
)

export type WorkspaceProperties = Static<typeof WorkspacePropertiesSchema>

export const WorkspaceRequestSchema = Type.Object(
  {
    DirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({
        description:
          'The identifier of the Directory Service directory for the WorkSpace. You can use <a>DescribeWorkspaceDirectories</a> to list the available directories.',
      }),
    ]),
    UserName: Type.Intersect([
      UserNameSchema,
      Type.Any({
        description:
          'The user name of the user for the WorkSpace. This user name must exist in the Directory Service directory for the WorkSpace.',
      }),
    ]),
    BundleId: Type.Intersect([
      BundleIdSchema,
      Type.Any({
        description:
          'The identifier of the bundle for the WorkSpace. You can use <a>DescribeWorkspaceBundles</a> to list the available bundles.',
      }),
    ]),
    VolumeEncryptionKey: Type.Optional(
      Type.Intersect([
        VolumeEncryptionKeySchema,
        Type.Any({
          description:
            'The symmetric KMS key used to encrypt data stored on your WorkSpace. Amazon WorkSpaces does not support asymmetric KMS keys.',
        }),
      ]),
    ),
    UserVolumeEncryptionEnabled: Type.Optional(
      Type.Intersect([
        BooleanObjectSchema,
        Type.Any({
          description: 'Indicates whether the data stored on the user volume is encrypted.',
        }),
      ]),
    ),
    RootVolumeEncryptionEnabled: Type.Optional(
      Type.Intersect([
        BooleanObjectSchema,
        Type.Any({
          description: 'Indicates whether the data stored on the root volume is encrypted.',
        }),
      ]),
    ),
    WorkspaceProperties: Type.Optional(
      Type.Intersect([
        WorkspacePropertiesSchema,
        Type.Any({ description: 'The WorkSpace properties.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([TagListSchema, Type.Any({ description: 'The tags for the WorkSpace.' })]),
    ),
  },
  { ref: 'WorkspaceRequest', description: 'Describes the information used to create a WorkSpace.' },
)

export type WorkspaceRequest = Static<typeof WorkspaceRequestSchema>

export const ErrorTypeSchema = Type.String({ ref: 'ErrorType' })

export type ErrorType = Static<typeof ErrorTypeSchema>

export const FailedCreateWorkspaceRequestSchema = Type.Object(
  {
    WorkspaceRequest: Type.Optional(
      Type.Intersect([
        WorkspaceRequestSchema,
        Type.Any({ description: 'Information about the WorkSpace.' }),
      ]),
    ),
    ErrorCode: Type.Optional(
      Type.Intersect([
        ErrorTypeSchema,
        Type.Any({
          description: 'The error code that is returned if the WorkSpace cannot be created.',
        }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({
          description:
            'The text of the error message that is returned if the WorkSpace cannot be created.',
        }),
      ]),
    ),
  },
  {
    ref: 'FailedCreateWorkspaceRequest',
    description: 'Describes a WorkSpace that cannot be created.',
  },
)

export type FailedCreateWorkspaceRequest = Static<typeof FailedCreateWorkspaceRequestSchema>

export const FailedCreateWorkspaceRequestsSchema = Type.Array(FailedCreateWorkspaceRequestSchema, {
  ref: 'FailedCreateWorkspaceRequests',
})

export type FailedCreateWorkspaceRequests = Static<typeof FailedCreateWorkspaceRequestsSchema>

export const IpAddressSchema = Type.String({ ref: 'IpAddress' })

export type IpAddress = Static<typeof IpAddressSchema>

export const SubnetIdSchema = Type.String({
  ref: 'SubnetId',
  pattern: '^(subnet-([0-9a-f]{8}|[0-9a-f]{17}))$',
  minLength: 15,
  maxLength: 24,
})

export type SubnetId = Static<typeof SubnetIdSchema>

export const ComputerNameSchema = Type.String({ ref: 'ComputerName' })

export type ComputerName = Static<typeof ComputerNameSchema>

export const ModificationResourceEnumSchema = Type.Union(
  [Type.Literal('ROOT_VOLUME'), Type.Literal('USER_VOLUME'), Type.Literal('COMPUTE_TYPE')],
  { ref: 'ModificationResourceEnum' },
)

export type ModificationResourceEnum = Static<typeof ModificationResourceEnumSchema>

export const ModificationStateEnumSchema = Type.Union(
  [Type.Literal('UPDATE_INITIATED'), Type.Literal('UPDATE_IN_PROGRESS')],
  { ref: 'ModificationStateEnum' },
)

export type ModificationStateEnum = Static<typeof ModificationStateEnumSchema>

export const ModificationStateSchema = Type.Object(
  {
    Resource: Type.Optional(
      Type.Intersect([ModificationResourceEnumSchema, Type.Any({ description: 'The resource.' })]),
    ),
    State: Type.Optional(
      Type.Intersect([
        ModificationStateEnumSchema,
        Type.Any({ description: 'The modification state.' }),
      ]),
    ),
  },
  { ref: 'ModificationState', description: 'Describes a WorkSpace modification.' },
)

export type ModificationState = Static<typeof ModificationStateSchema>

export const ModificationStateListSchema = Type.Array(ModificationStateSchema, {
  ref: 'ModificationStateList',
})

export type ModificationStateList = Static<typeof ModificationStateListSchema>

export const StandbyWorkspaceRelationshipTypeSchema = Type.Union(
  [Type.Literal('PRIMARY'), Type.Literal('STANDBY')],
  { ref: 'StandbyWorkspaceRelationshipType' },
)

export type StandbyWorkspaceRelationshipType = Static<typeof StandbyWorkspaceRelationshipTypeSchema>

export const RelatedWorkspacePropertiesSchema = Type.Object(
  {
    WorkspaceId: Type.Optional(
      Type.Intersect([
        WorkspaceIdSchema,
        Type.Any({ description: 'The identifier of the related WorkSpace.' }),
      ]),
    ),
    Region: Type.Optional(
      Type.Intersect([
        RegionSchema,
        Type.Any({ description: 'The Region of the related WorkSpace.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        WorkspaceStateSchema,
        Type.Any({ description: 'Indicates the state of the WorkSpace.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        StandbyWorkspaceRelationshipTypeSchema,
        Type.Any({ description: 'Indicates the type of WorkSpace.' }),
      ]),
    ),
  },
  {
    ref: 'RelatedWorkspaceProperties',
    description:
      'Describes the related WorkSpace. The related WorkSpace could be a standby WorkSpace or primary WorkSpace related to the specified WorkSpace.',
  },
)

export type RelatedWorkspaceProperties = Static<typeof RelatedWorkspacePropertiesSchema>

export const RelatedWorkspacesSchema = Type.Array(RelatedWorkspacePropertiesSchema, {
  ref: 'RelatedWorkspaces',
})

export type RelatedWorkspaces = Static<typeof RelatedWorkspacesSchema>

export const WorkspaceSchema = Type.Object(
  {
    WorkspaceId: Type.Optional(
      Type.Intersect([
        WorkspaceIdSchema,
        Type.Any({ description: 'The identifier of the WorkSpace.' }),
      ]),
    ),
    DirectoryId: Type.Optional(
      Type.Intersect([
        DirectoryIdSchema,
        Type.Any({
          description: 'The identifier of the Directory Service directory for the WorkSpace.',
        }),
      ]),
    ),
    UserName: Type.Optional(
      Type.Intersect([UserNameSchema, Type.Any({ description: 'The user for the WorkSpace.' })]),
    ),
    IpAddress: Type.Optional(
      Type.Intersect([
        IpAddressSchema,
        Type.Any({ description: 'The IP address of the WorkSpace.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        WorkspaceStateSchema,
        Type.Any({
          description:
            '<p>The operational state of the WorkSpace.</p> <note> <p>After a WorkSpace is terminated, the <code>TERMINATED</code> state is returned only briefly before the WorkSpace directory metadata is cleaned up, so this state is rarely returned. To confirm that a WorkSpace is terminated, check for the WorkSpace ID by using <a href="https://docs.aws.amazon.com/workspaces/latest/api/API_DescribeWorkspaces.html"> DescribeWorkSpaces</a>. If the WorkSpace ID isn\'t returned, then the WorkSpace has been successfully terminated.</p> </note>',
        }),
      ]),
    ),
    BundleId: Type.Optional(
      Type.Intersect([
        BundleIdSchema,
        Type.Any({ description: 'The identifier of the bundle used to create the WorkSpace.' }),
      ]),
    ),
    SubnetId: Type.Optional(
      Type.Intersect([
        SubnetIdSchema,
        Type.Any({ description: 'The identifier of the subnet for the WorkSpace.' }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({
          description:
            'The text of the error message that is returned if the WorkSpace cannot be created.',
        }),
      ]),
    ),
    ErrorCode: Type.Optional(
      Type.Intersect([
        WorkspaceErrorCodeSchema,
        Type.Any({
          description: 'The error code that is returned if the WorkSpace cannot be created.',
        }),
      ]),
    ),
    ComputerName: Type.Optional(
      Type.Intersect([
        ComputerNameSchema,
        Type.Any({
          description:
            'The name of the WorkSpace, as seen by the operating system. The format of this name varies. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/launch-workspaces-tutorials.html"> Launch a WorkSpace</a>. ',
        }),
      ]),
    ),
    VolumeEncryptionKey: Type.Optional(
      Type.Intersect([
        VolumeEncryptionKeySchema,
        Type.Any({
          description:
            'The symmetric KMS key used to encrypt data stored on your WorkSpace. Amazon WorkSpaces does not support asymmetric KMS keys.',
        }),
      ]),
    ),
    UserVolumeEncryptionEnabled: Type.Optional(
      Type.Intersect([
        BooleanObjectSchema,
        Type.Any({
          description: 'Indicates whether the data stored on the user volume is encrypted.',
        }),
      ]),
    ),
    RootVolumeEncryptionEnabled: Type.Optional(
      Type.Intersect([
        BooleanObjectSchema,
        Type.Any({
          description: 'Indicates whether the data stored on the root volume is encrypted.',
        }),
      ]),
    ),
    WorkspaceProperties: Type.Optional(
      Type.Intersect([
        WorkspacePropertiesSchema,
        Type.Any({ description: 'The properties of the WorkSpace.' }),
      ]),
    ),
    ModificationStates: Type.Optional(
      Type.Intersect([
        ModificationStateListSchema,
        Type.Any({ description: 'The modification states of the WorkSpace.' }),
      ]),
    ),
    RelatedWorkspaces: Type.Optional(
      Type.Intersect([
        RelatedWorkspacesSchema,
        Type.Any({
          description:
            'The standby WorkSpace or primary WorkSpace related to the specified WorkSpace.',
        }),
      ]),
    ),
  },
  { ref: 'Workspace', description: 'Describes a WorkSpace.' },
)

export type Workspace = Static<typeof WorkspaceSchema>

export const WorkspaceListSchema = Type.Array(WorkspaceSchema, { ref: 'WorkspaceList' })

export type WorkspaceList = Static<typeof WorkspaceListSchema>

export const CreateWorkspacesResultSchema = Type.Object(
  {
    FailedRequests: Type.Optional(
      Type.Intersect([
        FailedCreateWorkspaceRequestsSchema,
        Type.Any({ description: 'Information about the WorkSpaces that could not be created.' }),
      ]),
    ),
    PendingRequests: Type.Optional(
      Type.Intersect([
        WorkspaceListSchema,
        Type.Any({
          description:
            '<p>Information about the WorkSpaces that were created.</p> <p>Because this operation is asynchronous, the identifier returned is not immediately available for use with other operations. For example, if you call <a>DescribeWorkspaces</a> before the WorkSpace is created, the information returned can be incomplete.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateWorkspacesResult' },
)

export type CreateWorkspacesResult = Static<typeof CreateWorkspacesResultSchema>

export const WorkspaceRequestListSchema = Type.Array(WorkspaceRequestSchema, {
  ref: 'WorkspaceRequestList',
  minItems: 1,
  maxItems: 25,
})

export type WorkspaceRequestList = Static<typeof WorkspaceRequestListSchema>

export const CreateWorkspacesRequestSchema = Type.Object(
  {
    Workspaces: Type.Intersect([
      WorkspaceRequestListSchema,
      Type.Any({ description: 'The WorkSpaces to create. You can specify up to 25 WorkSpaces.' }),
    ]),
  },
  { ref: 'CreateWorkspacesRequest' },
)

export type CreateWorkspacesRequest = Static<typeof CreateWorkspacesRequestSchema>

export const DeleteClientBrandingResultSchema = Type.Object(
  {},
  { ref: 'DeleteClientBrandingResult' },
)

export type DeleteClientBrandingResult = Static<typeof DeleteClientBrandingResultSchema>

export const ClientDeviceTypeSchema = Type.Union(
  [
    Type.Literal('DeviceTypeWindows'),
    Type.Literal('DeviceTypeOsx'),
    Type.Literal('DeviceTypeAndroid'),
    Type.Literal('DeviceTypeIos'),
    Type.Literal('DeviceTypeLinux'),
    Type.Literal('DeviceTypeWeb'),
  ],
  { ref: 'ClientDeviceType' },
)

export type ClientDeviceType = Static<typeof ClientDeviceTypeSchema>

export const ClientDeviceTypeListSchema = Type.Array(ClientDeviceTypeSchema, {
  ref: 'ClientDeviceTypeList',
  minItems: 1,
  maxItems: 6,
})

export type ClientDeviceTypeList = Static<typeof ClientDeviceTypeListSchema>

export const DeleteClientBrandingRequestSchema = Type.Object(
  {
    ResourceId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({
        description:
          'The directory identifier of the WorkSpace for which you want to delete client branding.',
      }),
    ]),
    Platforms: Type.Intersect([
      ClientDeviceTypeListSchema,
      Type.Any({ description: 'The device type for which you want to delete client branding.' }),
    ]),
  },
  { ref: 'DeleteClientBrandingRequest' },
)

export type DeleteClientBrandingRequest = Static<typeof DeleteClientBrandingRequestSchema>

export const DeleteConnectClientAddInResultSchema = Type.Object(
  {},
  { ref: 'DeleteConnectClientAddInResult' },
)

export type DeleteConnectClientAddInResult = Static<typeof DeleteConnectClientAddInResultSchema>

export const DeleteConnectClientAddInRequestSchema = Type.Object(
  {
    AddInId: Type.Intersect([
      AmazonUuidSchema,
      Type.Any({ description: 'The identifier of the client add-in to delete.' }),
    ]),
    ResourceId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({
        description: 'The directory identifier for which the client add-in is configured.',
      }),
    ]),
  },
  { ref: 'DeleteConnectClientAddInRequest' },
)

export type DeleteConnectClientAddInRequest = Static<typeof DeleteConnectClientAddInRequestSchema>

export const DeleteConnectionAliasResultSchema = Type.Object(
  {},
  { ref: 'DeleteConnectionAliasResult' },
)

export type DeleteConnectionAliasResult = Static<typeof DeleteConnectionAliasResultSchema>

export const DeleteConnectionAliasRequestSchema = Type.Object(
  {
    AliasId: Type.Intersect([
      ConnectionAliasIdSchema,
      Type.Any({ description: 'The identifier of the connection alias to delete.' }),
    ]),
  },
  { ref: 'DeleteConnectionAliasRequest' },
)

export type DeleteConnectionAliasRequest = Static<typeof DeleteConnectionAliasRequestSchema>

export const DeleteIpGroupResultSchema = Type.Object({}, { ref: 'DeleteIpGroupResult' })

export type DeleteIpGroupResult = Static<typeof DeleteIpGroupResultSchema>

export const DeleteIpGroupRequestSchema = Type.Object(
  {
    GroupId: Type.Intersect([
      IpGroupIdSchema,
      Type.Any({ description: 'The identifier of the IP access control group.' }),
    ]),
  },
  { ref: 'DeleteIpGroupRequest' },
)

export type DeleteIpGroupRequest = Static<typeof DeleteIpGroupRequestSchema>

export const DeleteTagsResultSchema = Type.Object({}, { ref: 'DeleteTagsResult' })

export type DeleteTagsResult = Static<typeof DeleteTagsResultSchema>

export const TagKeyListSchema = Type.Array(NonEmptyStringSchema, { ref: 'TagKeyList' })

export type TagKeyList = Static<typeof TagKeyListSchema>

export const DeleteTagsRequestSchema = Type.Object(
  {
    ResourceId: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({
        description:
          'The identifier of the WorkSpaces resource. The supported resource types are WorkSpaces, registered directories, images, custom bundles, IP access control groups, and connection aliases.',
      }),
    ]),
    TagKeys: Type.Intersect([TagKeyListSchema, Type.Any({ description: 'The tag keys.' })]),
  },
  { ref: 'DeleteTagsRequest' },
)

export type DeleteTagsRequest = Static<typeof DeleteTagsRequestSchema>

export const DeleteWorkspaceBundleResultSchema = Type.Object(
  {},
  { ref: 'DeleteWorkspaceBundleResult' },
)

export type DeleteWorkspaceBundleResult = Static<typeof DeleteWorkspaceBundleResultSchema>

export const DeleteWorkspaceBundleRequestSchema = Type.Object(
  {
    BundleId: Type.Optional(
      Type.Intersect([BundleIdSchema, Type.Any({ description: 'The identifier of the bundle.' })]),
    ),
  },
  { ref: 'DeleteWorkspaceBundleRequest' },
)

export type DeleteWorkspaceBundleRequest = Static<typeof DeleteWorkspaceBundleRequestSchema>

export const DeleteWorkspaceImageResultSchema = Type.Object(
  {},
  { ref: 'DeleteWorkspaceImageResult' },
)

export type DeleteWorkspaceImageResult = Static<typeof DeleteWorkspaceImageResultSchema>

export const DeleteWorkspaceImageRequestSchema = Type.Object(
  {
    ImageId: Type.Intersect([
      WorkspaceImageIdSchema,
      Type.Any({ description: 'The identifier of the image.' }),
    ]),
  },
  { ref: 'DeleteWorkspaceImageRequest' },
)

export type DeleteWorkspaceImageRequest = Static<typeof DeleteWorkspaceImageRequestSchema>

export const DeregisterWorkspaceDirectoryResultSchema = Type.Object(
  {},
  { ref: 'DeregisterWorkspaceDirectoryResult' },
)

export type DeregisterWorkspaceDirectoryResult = Static<
  typeof DeregisterWorkspaceDirectoryResultSchema
>

export const DeregisterWorkspaceDirectoryRequestSchema = Type.Object(
  {
    DirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({
        description:
          'The identifier of the directory. If any WorkSpaces are registered to this directory, you must remove them before you deregister the directory, or you will receive an OperationNotSupportedException error.',
      }),
    ]),
  },
  { ref: 'DeregisterWorkspaceDirectoryRequest' },
)

export type DeregisterWorkspaceDirectoryRequest = Static<
  typeof DeregisterWorkspaceDirectoryRequestSchema
>

export const DedicatedTenancySupportResultEnumSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  { ref: 'DedicatedTenancySupportResultEnum' },
)

export type DedicatedTenancySupportResultEnum = Static<
  typeof DedicatedTenancySupportResultEnumSchema
>

export const DedicatedTenancyManagementCidrRangeSchema = Type.String({
  ref: 'DedicatedTenancyManagementCidrRange',
  pattern:
    '(^([0-9]|[1-9][0-9]|1[0-9][0-9]|2[0-4][0-9]|25[0-5])\\.([0-9]|[1-9][0-9]|1[0-9][0-9]|2[0-4][0-9]|25[0-5])\\.0\\.0)(\\/(16$))$',
})

export type DedicatedTenancyManagementCidrRange = Static<
  typeof DedicatedTenancyManagementCidrRangeSchema
>

export const DescribeAccountResultSchema = Type.Object(
  {
    DedicatedTenancySupport: Type.Optional(
      Type.Intersect([
        DedicatedTenancySupportResultEnumSchema,
        Type.Any({ description: 'The status of BYOL (whether BYOL is enabled or disabled).' }),
      ]),
    ),
    DedicatedTenancyManagementCidrRange: Type.Optional(
      Type.Intersect([
        DedicatedTenancyManagementCidrRangeSchema,
        Type.Any({
          description:
            '<p>The IP address range, specified as an IPv4 CIDR block, used for the management network interface.</p> <p>The management network interface is connected to a secure Amazon WorkSpaces management network. It is used for interactive streaming of the WorkSpace desktop to Amazon WorkSpaces clients, and to allow Amazon WorkSpaces to manage the WorkSpace.</p>',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAccountResult' },
)

export type DescribeAccountResult = Static<typeof DescribeAccountResultSchema>

export const DescribeAccountRequestSchema = Type.Object({}, { ref: 'DescribeAccountRequest' })

export type DescribeAccountRequest = Static<typeof DescribeAccountRequestSchema>

export const DedicatedTenancyModificationStateEnumSchema = Type.Union(
  [Type.Literal('PENDING'), Type.Literal('COMPLETED'), Type.Literal('FAILED')],
  { ref: 'DedicatedTenancyModificationStateEnum' },
)

export type DedicatedTenancyModificationStateEnum = Static<
  typeof DedicatedTenancyModificationStateEnumSchema
>

export const AccountModificationSchema = Type.Object(
  {
    ModificationState: Type.Optional(
      Type.Intersect([
        DedicatedTenancyModificationStateEnumSchema,
        Type.Any({ description: 'The state of the modification to the configuration of BYOL.' }),
      ]),
    ),
    DedicatedTenancySupport: Type.Optional(
      Type.Intersect([
        DedicatedTenancySupportResultEnumSchema,
        Type.Any({
          description: 'The status of BYOL (whether BYOL is being enabled or disabled).',
        }),
      ]),
    ),
    DedicatedTenancyManagementCidrRange: Type.Optional(
      Type.Intersect([
        DedicatedTenancyManagementCidrRangeSchema,
        Type.Any({
          description:
            'The IP address range, specified as an IPv4 CIDR block, for the management network interface used for the account.',
        }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The timestamp when the modification of the BYOL configuration was started.',
        }),
      ]),
    ),
    ErrorCode: Type.Optional(
      Type.Intersect([
        WorkspaceErrorCodeSchema,
        Type.Any({
          description:
            'The error code that is returned if the configuration of BYOL cannot be modified.',
        }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({
          description:
            'The text of the error message that is returned if the configuration of BYOL cannot be modified.',
        }),
      ]),
    ),
  },
  {
    ref: 'AccountModification',
    description:
      'Describes a modification to the configuration of Bring Your Own License (BYOL) for the specified account. ',
  },
)

export type AccountModification = Static<typeof AccountModificationSchema>

export const AccountModificationListSchema = Type.Array(AccountModificationSchema, {
  ref: 'AccountModificationList',
})

export type AccountModificationList = Static<typeof AccountModificationListSchema>

export const PaginationTokenSchema = Type.String({
  ref: 'PaginationToken',
  minLength: 1,
  maxLength: 2048,
})

export type PaginationToken = Static<typeof PaginationTokenSchema>

export const DescribeAccountModificationsResultSchema = Type.Object(
  {
    AccountModifications: Type.Optional(
      Type.Intersect([
        AccountModificationListSchema,
        Type.Any({ description: 'The list of modifications to the configuration of BYOL.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAccountModificationsResult' },
)

export type DescribeAccountModificationsResult = Static<
  typeof DescribeAccountModificationsResultSchema
>

export const DescribeAccountModificationsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAccountModificationsRequest' },
)

export type DescribeAccountModificationsRequest = Static<
  typeof DescribeAccountModificationsRequestSchema
>

export const ClientUrlSchema = Type.String({
  ref: 'ClientUrl',
  pattern: '^(http|https)\\://\\S+',
  minLength: 1,
  maxLength: 200,
})

export type ClientUrl = Static<typeof ClientUrlSchema>

export const ClientEmailSchema = Type.String({
  ref: 'ClientEmail',
  pattern: '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,4}$',
  minLength: 6,
  maxLength: 64,
})

export type ClientEmail = Static<typeof ClientEmailSchema>

export const ClientLoginMessageSchema = Type.String({
  ref: 'ClientLoginMessage',
  pattern: '^.*$',
  minLength: 0,
  maxLength: 2000,
})

export type ClientLoginMessage = Static<typeof ClientLoginMessageSchema>

export const LoginMessageSchema = Type.Record(Type.String(), ClientLoginMessageSchema, {
  ref: 'LoginMessage',
})

export type LoginMessage = Static<typeof LoginMessageSchema>

export const DefaultClientBrandingAttributesSchema = Type.Object(
  {
    LogoUrl: Type.Optional(
      Type.Intersect([
        ClientUrlSchema,
        Type.Any({
          description:
            'The logo. The only image format accepted is a binary data object that is converted from a <code>.png</code> file.',
        }),
      ]),
    ),
    SupportEmail: Type.Optional(
      Type.Intersect([
        ClientEmailSchema,
        Type.Any({
          description:
            "<p>The support email. The company's customer support email address.</p> <note> <ul> <li> <p>In each platform type, the <code>SupportEmail</code> and <code>SupportLink</code> parameters are mutually exclusive. You can specify one parameter for each platform type, but not both.</p> </li> <li> <p>The default email is <code>workspaces-feedback@amazon.com</code>.</p> </li> </ul> </note>",
        }),
      ]),
    ),
    SupportLink: Type.Optional(
      Type.Intersect([
        ClientUrlSchema,
        Type.Any({
          description:
            "<p>The support link. The link for the company's customer support page for their WorkSpace.</p> <note> <ul> <li> <p>In each platform type, the <code>SupportEmail</code> and <code>SupportLink</code> parameters are mutually exclusive.You can specify one parameter for each platform type, but not both.</p> </li> <li> <p>The default support link is <code>workspaces-feedback@amazon.com</code>.</p> </li> </ul> </note>",
        }),
      ]),
    ),
    ForgotPasswordLink: Type.Optional(
      Type.Intersect([
        ClientUrlSchema,
        Type.Any({
          description:
            'The forgotten password link. This is the web address that users can go to if they forget the password for their WorkSpace.',
        }),
      ]),
    ),
    LoginMessage: Type.Optional(
      Type.Intersect([
        LoginMessageSchema,
        Type.Any({
          description:
            'The login message. Specified as a key value pair, in which the key is a locale and the value is the localized message for that locale. The only key supported is <code>en_US</code>. The HTML tags supported include the following: <code>a, b, blockquote, br, cite, code, dd, dl, dt, div, em, i, li, ol, p, pre, q, small, span, strike, strong, sub, sup, u, ul</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'DefaultClientBrandingAttributes',
    description:
      "<p>Returns default client branding attributes that were imported. These attributes display on the client login screen.</p> <important> <p>Client branding attributes are public facing. Ensure that you don't include sensitive information.</p> </important>",
  },
)

export type DefaultClientBrandingAttributes = Static<typeof DefaultClientBrandingAttributesSchema>

export const IosClientBrandingAttributesSchema = Type.Object(
  {
    LogoUrl: Type.Optional(
      Type.Intersect([
        ClientUrlSchema,
        Type.Any({
          description:
            'The logo. This is the standard-resolution display that has a 1:1 pixel density (or @1x), where one pixel is equal to one point. The only image format accepted is a binary data object that is converted from a <code>.png</code> file.',
        }),
      ]),
    ),
    Logo2xUrl: Type.Optional(
      Type.Intersect([
        ClientUrlSchema,
        Type.Any({
          description:
            '<p>The @2x version of the logo. This is the higher resolution display that offers a scale factor of 2.0 (or @2x). The only image format accepted is a binary data object that is converted from a <code>.png</code> file.</p> <note> <p> For more information about iOS image size and resolution, see <a href="https://developer.apple.com/design/human-interface-guidelines/ios/icons-and-images/image-size-and-resolution/">Image Size and Resolution </a> in the <i>Apple Human Interface Guidelines</i>.</p> </note>',
        }),
      ]),
    ),
    Logo3xUrl: Type.Optional(
      Type.Intersect([
        ClientUrlSchema,
        Type.Any({
          description:
            '<p>The @3x version of the logo. This is the higher resolution display that offers a scale factor of 3.0 (or @3x).The only image format accepted is a binary data object that is converted from a <code>.png</code> file.</p> <note> <p> For more information about iOS image size and resolution, see <a href="https://developer.apple.com/design/human-interface-guidelines/ios/icons-and-images/image-size-and-resolution/">Image Size and Resolution </a> in the <i>Apple Human Interface Guidelines</i>.</p> </note>',
        }),
      ]),
    ),
    SupportEmail: Type.Optional(
      Type.Intersect([
        ClientEmailSchema,
        Type.Any({
          description:
            "<p>The support email. The company's customer support email address.</p> <note> <ul> <li> <p>In each platform type, the <code>SupportEmail</code> and <code>SupportLink</code> parameters are mutually exclusive. You can specify one parameter for each platform type, but not both.</p> </li> <li> <p>The default email is <code>workspaces-feedback@amazon.com</code>.</p> </li> </ul> </note>",
        }),
      ]),
    ),
    SupportLink: Type.Optional(
      Type.Intersect([
        ClientUrlSchema,
        Type.Any({
          description:
            "<p>The support link. The link for the company's customer support page for their WorkSpace.</p> <note> <ul> <li> <p>In each platform type, the <code>SupportEmail</code> and <code>SupportLink</code> parameters are mutually exclusive. You can specify one parameter for each platform type, but not both.</p> </li> <li> <p>The default support link is <code>workspaces-feedback@amazon.com</code>.</p> </li> </ul> </note>",
        }),
      ]),
    ),
    ForgotPasswordLink: Type.Optional(
      Type.Intersect([
        ClientUrlSchema,
        Type.Any({
          description:
            'The forgotten password link. This is the web address that users can go to if they forget the password for their WorkSpace.',
        }),
      ]),
    ),
    LoginMessage: Type.Optional(
      Type.Intersect([
        LoginMessageSchema,
        Type.Any({
          description:
            'The login message. Specified as a key value pair, in which the key is a locale and the value is the localized message for that locale. The only key supported is <code>en_US</code>. The HTML tags supported include the following: <code>a, b, blockquote, br, cite, code, dd, dl, dt, div, em, i, li, ol, p, pre, q, small, span, strike, strong, sub, sup, u, ul</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'IosClientBrandingAttributes',
    description:
      '<p>The client branding attributes for iOS device types. These attributes are displayed on the iOS client login screen only.</p> <important> <p>Client branding attributes are public facing. Ensure you do not include sensitive information.</p> </important>',
  },
)

export type IosClientBrandingAttributes = Static<typeof IosClientBrandingAttributesSchema>

export const DescribeClientBrandingResultSchema = Type.Object(
  {
    DeviceTypeWindows: Type.Optional(
      Type.Intersect([
        DefaultClientBrandingAttributesSchema,
        Type.Any({ description: 'The branding information for Windows devices.' }),
      ]),
    ),
    DeviceTypeOsx: Type.Optional(
      Type.Intersect([
        DefaultClientBrandingAttributesSchema,
        Type.Any({ description: 'The branding information for macOS devices.' }),
      ]),
    ),
    DeviceTypeAndroid: Type.Optional(
      Type.Intersect([
        DefaultClientBrandingAttributesSchema,
        Type.Any({ description: 'The branding information for Android devices.' }),
      ]),
    ),
    DeviceTypeIos: Type.Optional(
      Type.Intersect([
        IosClientBrandingAttributesSchema,
        Type.Any({ description: 'The branding information for iOS devices.' }),
      ]),
    ),
    DeviceTypeLinux: Type.Optional(
      Type.Intersect([
        DefaultClientBrandingAttributesSchema,
        Type.Any({ description: 'The branding information for Linux devices.' }),
      ]),
    ),
    DeviceTypeWeb: Type.Optional(
      Type.Intersect([
        DefaultClientBrandingAttributesSchema,
        Type.Any({ description: 'The branding information for Web access.' }),
      ]),
    ),
  },
  { ref: 'DescribeClientBrandingResult' },
)

export type DescribeClientBrandingResult = Static<typeof DescribeClientBrandingResultSchema>

export const DescribeClientBrandingRequestSchema = Type.Object(
  {
    ResourceId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({
        description:
          'The directory identifier of the WorkSpace for which you want to view client branding information.',
      }),
    ]),
  },
  { ref: 'DescribeClientBrandingRequest' },
)

export type DescribeClientBrandingRequest = Static<typeof DescribeClientBrandingRequestSchema>

export const ReconnectEnumSchema = Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')], {
  ref: 'ReconnectEnum',
})

export type ReconnectEnum = Static<typeof ReconnectEnumSchema>

export const LogUploadEnumSchema = Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')], {
  ref: 'LogUploadEnum',
})

export type LogUploadEnum = Static<typeof LogUploadEnumSchema>

export const ClientPropertiesSchema = Type.Object(
  {
    ReconnectEnabled: Type.Optional(
      Type.Intersect([
        ReconnectEnumSchema,
        Type.Any({
          description:
            'Specifies whether users can cache their credentials on the Amazon WorkSpaces client. When enabled, users can choose to reconnect to their WorkSpaces without re-entering their credentials. ',
        }),
      ]),
    ),
    LogUploadEnabled: Type.Optional(
      Type.Intersect([
        LogUploadEnumSchema,
        Type.Any({
          description:
            'Specifies whether users can upload diagnostic log files of Amazon WorkSpaces client directly to WorkSpaces to troubleshoot issues when using the WorkSpaces client. When enabled, the log files will be sent to WorkSpaces automatically and will be applied to all users in the specified directory.',
        }),
      ]),
    ),
  },
  { ref: 'ClientProperties', description: 'Describes an Amazon WorkSpaces client.' },
)

export type ClientProperties = Static<typeof ClientPropertiesSchema>

export const ClientPropertiesResultSchema = Type.Object(
  {
    ResourceId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The resource identifier, in the form of a directory ID.' }),
      ]),
    ),
    ClientProperties: Type.Optional(
      Type.Intersect([
        ClientPropertiesSchema,
        Type.Any({ description: 'Information about the Amazon WorkSpaces client.' }),
      ]),
    ),
  },
  { ref: 'ClientPropertiesResult', description: 'Information about the Amazon WorkSpaces client.' },
)

export type ClientPropertiesResult = Static<typeof ClientPropertiesResultSchema>

export const ClientPropertiesListSchema = Type.Array(ClientPropertiesResultSchema, {
  ref: 'ClientPropertiesList',
})

export type ClientPropertiesList = Static<typeof ClientPropertiesListSchema>

export const DescribeClientPropertiesResultSchema = Type.Object(
  {
    ClientPropertiesList: Type.Optional(
      Type.Intersect([
        ClientPropertiesListSchema,
        Type.Any({ description: 'Information about the specified Amazon WorkSpaces clients.' }),
      ]),
    ),
  },
  { ref: 'DescribeClientPropertiesResult' },
)

export type DescribeClientPropertiesResult = Static<typeof DescribeClientPropertiesResultSchema>

export const ResourceIdListSchema = Type.Array(NonEmptyStringSchema, {
  ref: 'ResourceIdList',
  minItems: 1,
  maxItems: 25,
})

export type ResourceIdList = Static<typeof ResourceIdListSchema>

export const DescribeClientPropertiesRequestSchema = Type.Object(
  {
    ResourceIds: Type.Intersect([
      ResourceIdListSchema,
      Type.Any({ description: 'The resource identifier, in the form of directory IDs.' }),
    ]),
  },
  { ref: 'DescribeClientPropertiesRequest' },
)

export type DescribeClientPropertiesRequest = Static<typeof DescribeClientPropertiesRequestSchema>

export const ConnectClientAddInSchema = Type.Object(
  {
    AddInId: Type.Optional(
      Type.Intersect([
        AmazonUuidSchema,
        Type.Any({ description: 'The client add-in identifier.' }),
      ]),
    ),
    ResourceId: Type.Optional(
      Type.Intersect([
        DirectoryIdSchema,
        Type.Any({
          description: 'The directory identifier for which the client add-in is configured.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        AddInNameSchema,
        Type.Any({ description: 'The name of the client add in.' }),
      ]),
    ),
    URL: Type.Optional(
      Type.Intersect([
        AddInUrlSchema,
        Type.Any({ description: 'The endpoint URL of the client add-in.' }),
      ]),
    ),
  },
  { ref: 'ConnectClientAddIn', description: 'Describes an Amazon Connect client add-in.' },
)

export type ConnectClientAddIn = Static<typeof ConnectClientAddInSchema>

export const ConnectClientAddInListSchema = Type.Array(ConnectClientAddInSchema, {
  ref: 'ConnectClientAddInList',
})

export type ConnectClientAddInList = Static<typeof ConnectClientAddInListSchema>

export const DescribeConnectClientAddInsResultSchema = Type.Object(
  {
    AddIns: Type.Optional(
      Type.Intersect([
        ConnectClientAddInListSchema,
        Type.Any({ description: 'Information about client add-ins.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeConnectClientAddInsResult' },
)

export type DescribeConnectClientAddInsResult = Static<
  typeof DescribeConnectClientAddInsResultSchema
>

export const LimitSchema = Type.Integer({ ref: 'Limit', minimum: 1, maximum: 25 })

export type Limit = Static<typeof LimitSchema>

export const DescribeConnectClientAddInsRequestSchema = Type.Object(
  {
    ResourceId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({
        description: 'The directory identifier for which the client add-in is configured.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        LimitSchema,
        Type.Any({ description: 'The maximum number of items to return.' }),
      ]),
    ),
  },
  { ref: 'DescribeConnectClientAddInsRequest' },
)

export type DescribeConnectClientAddInsRequest = Static<
  typeof DescribeConnectClientAddInsRequestSchema
>

export const ConnectionAliasPermissionSchema = Type.Object(
  {
    SharedAccountId: Type.Intersect([
      AwsAccountSchema,
      Type.Any({
        description:
          'The identifier of the Amazon Web Services account that the connection alias is shared with.',
      }),
    ]),
    AllowAssociation: Type.Intersect([
      BooleanObjectSchema,
      Type.Any({
        description:
          'Indicates whether the specified Amazon Web Services account is allowed to associate the connection alias with a directory.',
      }),
    ]),
  },
  {
    ref: 'ConnectionAliasPermission',
    description:
      'Describes the permissions for a connection alias. Connection aliases are used for cross-Region redirection. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/cross-region-redirection.html"> Cross-Region Redirection for Amazon WorkSpaces</a>.',
  },
)

export type ConnectionAliasPermission = Static<typeof ConnectionAliasPermissionSchema>

export const ConnectionAliasPermissionsSchema = Type.Array(ConnectionAliasPermissionSchema, {
  ref: 'ConnectionAliasPermissions',
  minItems: 1,
  maxItems: 25,
})

export type ConnectionAliasPermissions = Static<typeof ConnectionAliasPermissionsSchema>

export const DescribeConnectionAliasPermissionsResultSchema = Type.Object(
  {
    AliasId: Type.Optional(
      Type.Intersect([
        ConnectionAliasIdSchema,
        Type.Any({ description: 'The identifier of the connection alias.' }),
      ]),
    ),
    ConnectionAliasPermissions: Type.Optional(
      Type.Intersect([
        ConnectionAliasPermissionsSchema,
        Type.Any({ description: 'The permissions associated with a connection alias.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeConnectionAliasPermissionsResult' },
)

export type DescribeConnectionAliasPermissionsResult = Static<
  typeof DescribeConnectionAliasPermissionsResultSchema
>

export const DescribeConnectionAliasPermissionsRequestSchema = Type.Object(
  {
    AliasId: Type.Intersect([
      ConnectionAliasIdSchema,
      Type.Any({ description: 'The identifier of the connection alias.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results. ',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        LimitSchema,
        Type.Any({ description: 'The maximum number of results to return.' }),
      ]),
    ),
  },
  { ref: 'DescribeConnectionAliasPermissionsRequest' },
)

export type DescribeConnectionAliasPermissionsRequest = Static<
  typeof DescribeConnectionAliasPermissionsRequestSchema
>

export const ConnectionAliasStateSchema = Type.Union(
  [Type.Literal('CREATING'), Type.Literal('CREATED'), Type.Literal('DELETING')],
  { ref: 'ConnectionAliasState' },
)

export type ConnectionAliasState = Static<typeof ConnectionAliasStateSchema>

export const AssociationStatusSchema = Type.Union(
  [
    Type.Literal('NOT_ASSOCIATED'),
    Type.Literal('ASSOCIATED_WITH_OWNER_ACCOUNT'),
    Type.Literal('ASSOCIATED_WITH_SHARED_ACCOUNT'),
    Type.Literal('PENDING_ASSOCIATION'),
    Type.Literal('PENDING_DISASSOCIATION'),
  ],
  { ref: 'AssociationStatus' },
)

export type AssociationStatus = Static<typeof AssociationStatusSchema>

export const ConnectionAliasAssociationSchema = Type.Object(
  {
    AssociationStatus: Type.Optional(
      Type.Intersect([
        AssociationStatusSchema,
        Type.Any({ description: 'The association status of the connection alias.' }),
      ]),
    ),
    AssociatedAccountId: Type.Optional(
      Type.Intersect([
        AwsAccountSchema,
        Type.Any({
          description:
            'The identifier of the Amazon Web Services account that associated the connection alias with a directory.',
        }),
      ]),
    ),
    ResourceId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description: 'The identifier of the directory associated with a connection alias.',
        }),
      ]),
    ),
    ConnectionIdentifier: Type.Optional(
      Type.Intersect([
        ConnectionIdentifierSchema,
        Type.Any({
          description:
            "The identifier of the connection alias association. You use the connection identifier in the DNS TXT record when you're configuring your DNS routing policies.",
        }),
      ]),
    ),
  },
  {
    ref: 'ConnectionAliasAssociation',
    description:
      'Describes a connection alias association that is used for cross-Region redirection. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/cross-region-redirection.html"> Cross-Region Redirection for Amazon WorkSpaces</a>.',
  },
)

export type ConnectionAliasAssociation = Static<typeof ConnectionAliasAssociationSchema>

export const ConnectionAliasAssociationListSchema = Type.Array(ConnectionAliasAssociationSchema, {
  ref: 'ConnectionAliasAssociationList',
  minItems: 1,
  maxItems: 25,
})

export type ConnectionAliasAssociationList = Static<typeof ConnectionAliasAssociationListSchema>

export const ConnectionAliasSchema = Type.Object(
  {
    ConnectionString: Type.Optional(
      Type.Intersect([
        ConnectionStringSchema,
        Type.Any({
          description:
            'The connection string specified for the connection alias. The connection string must be in the form of a fully qualified domain name (FQDN), such as <code>www.example.com</code>.',
        }),
      ]),
    ),
    AliasId: Type.Optional(
      Type.Intersect([
        ConnectionAliasIdSchema,
        Type.Any({ description: 'The identifier of the connection alias.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        ConnectionAliasStateSchema,
        Type.Any({ description: 'The current state of the connection alias.' }),
      ]),
    ),
    OwnerAccountId: Type.Optional(
      Type.Intersect([
        AwsAccountSchema,
        Type.Any({
          description:
            'The identifier of the Amazon Web Services account that owns the connection alias.',
        }),
      ]),
    ),
    Associations: Type.Optional(
      Type.Intersect([
        ConnectionAliasAssociationListSchema,
        Type.Any({ description: 'The association status of the connection alias.' }),
      ]),
    ),
  },
  {
    ref: 'ConnectionAlias',
    description:
      'Describes a connection alias. Connection aliases are used for cross-Region redirection. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/cross-region-redirection.html"> Cross-Region Redirection for Amazon WorkSpaces</a>.',
  },
)

export type ConnectionAlias = Static<typeof ConnectionAliasSchema>

export const ConnectionAliasListSchema = Type.Array(ConnectionAliasSchema, {
  ref: 'ConnectionAliasList',
  minItems: 1,
  maxItems: 25,
})

export type ConnectionAliasList = Static<typeof ConnectionAliasListSchema>

export const DescribeConnectionAliasesResultSchema = Type.Object(
  {
    ConnectionAliases: Type.Optional(
      Type.Intersect([
        ConnectionAliasListSchema,
        Type.Any({ description: 'Information about the specified connection aliases.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeConnectionAliasesResult' },
)

export type DescribeConnectionAliasesResult = Static<typeof DescribeConnectionAliasesResultSchema>

export const ConnectionAliasIdListSchema = Type.Array(ConnectionAliasIdSchema, {
  ref: 'ConnectionAliasIdList',
  minItems: 1,
  maxItems: 25,
})

export type ConnectionAliasIdList = Static<typeof ConnectionAliasIdListSchema>

export const DescribeConnectionAliasesRequestSchema = Type.Object(
  {
    AliasIds: Type.Optional(
      Type.Intersect([
        ConnectionAliasIdListSchema,
        Type.Any({ description: 'The identifiers of the connection aliases to describe.' }),
      ]),
    ),
    ResourceId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description: 'The identifier of the directory associated with the connection alias.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        LimitSchema,
        Type.Any({ description: 'The maximum number of connection aliases to return.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeConnectionAliasesRequest' },
)

export type DescribeConnectionAliasesRequest = Static<typeof DescribeConnectionAliasesRequestSchema>

export const WorkspacesIpGroupSchema = Type.Object(
  {
    groupId: Type.Optional(
      Type.Intersect([IpGroupIdSchema, Type.Any({ description: 'The identifier of the group.' })]),
    ),
    groupName: Type.Optional(
      Type.Intersect([IpGroupNameSchema, Type.Any({ description: 'The name of the group.' })]),
    ),
    groupDesc: Type.Optional(
      Type.Intersect([
        IpGroupDescSchema,
        Type.Any({ description: 'The description of the group.' }),
      ]),
    ),
    userRules: Type.Optional(
      Type.Intersect([IpRuleListSchema, Type.Any({ description: 'The rules.' })]),
    ),
  },
  { ref: 'WorkspacesIpGroup', description: 'Describes an IP access control group.' },
)

export type WorkspacesIpGroup = Static<typeof WorkspacesIpGroupSchema>

export const WorkspacesIpGroupsListSchema = Type.Array(WorkspacesIpGroupSchema, {
  ref: 'WorkspacesIpGroupsList',
})

export type WorkspacesIpGroupsList = Static<typeof WorkspacesIpGroupsListSchema>

export const DescribeIpGroupsResultSchema = Type.Object(
  {
    Result: Type.Optional(
      Type.Intersect([
        WorkspacesIpGroupsListSchema,
        Type.Any({ description: 'Information about the IP access control groups.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeIpGroupsResult' },
)

export type DescribeIpGroupsResult = Static<typeof DescribeIpGroupsResultSchema>

export const DescribeIpGroupsRequestSchema = Type.Object(
  {
    GroupIds: Type.Optional(
      Type.Intersect([
        IpGroupIdListSchema,
        Type.Any({ description: 'The identifiers of one or more IP access control groups.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        LimitSchema,
        Type.Any({ description: 'The maximum number of items to return.' }),
      ]),
    ),
  },
  { ref: 'DescribeIpGroupsRequest' },
)

export type DescribeIpGroupsRequest = Static<typeof DescribeIpGroupsRequestSchema>

export const DescribeTagsResultSchema = Type.Object(
  {
    TagList: Type.Optional(Type.Intersect([TagListSchema, Type.Any({ description: 'The tags.' })])),
  },
  { ref: 'DescribeTagsResult' },
)

export type DescribeTagsResult = Static<typeof DescribeTagsResultSchema>

export const DescribeTagsRequestSchema = Type.Object(
  {
    ResourceId: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({
        description:
          'The identifier of the WorkSpaces resource. The supported resource types are WorkSpaces, registered directories, images, custom bundles, IP access control groups, and connection aliases.',
      }),
    ]),
  },
  { ref: 'DescribeTagsRequest' },
)

export type DescribeTagsRequest = Static<typeof DescribeTagsRequestSchema>

export const BundleListSchema = Type.Array(WorkspaceBundleSchema, { ref: 'BundleList' })

export type BundleList = Static<typeof BundleListSchema>

export const DescribeWorkspaceBundlesResultSchema = Type.Object(
  {
    Bundles: Type.Optional(
      Type.Intersect([
        BundleListSchema,
        Type.Any({ description: 'Information about the bundles.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return. This token is valid for one day and must be used within that time frame.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeWorkspaceBundlesResult' },
)

export type DescribeWorkspaceBundlesResult = Static<typeof DescribeWorkspaceBundlesResultSchema>

export const BundleIdListSchema = Type.Array(BundleIdSchema, {
  ref: 'BundleIdList',
  minItems: 1,
  maxItems: 25,
})

export type BundleIdList = Static<typeof BundleIdListSchema>

export const DescribeWorkspaceBundlesRequestSchema = Type.Object(
  {
    BundleIds: Type.Optional(
      Type.Intersect([
        BundleIdListSchema,
        Type.Any({
          description:
            'The identifiers of the bundles. You cannot combine this parameter with any other filter.',
        }),
      ]),
    ),
    Owner: Type.Optional(
      Type.Intersect([
        BundleOwnerSchema,
        Type.Any({
          description:
            "<p>The owner of the bundles. You cannot combine this parameter with any other filter.</p> <p>To describe the bundles provided by Amazon Web Services, specify <code>AMAZON</code>. To describe the bundles that belong to your account, don't specify a value.</p>",
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'The token for the next set of results. (You received this token from a previous call.)',
        }),
      ]),
    ),
  },
  { ref: 'DescribeWorkspaceBundlesRequest' },
)

export type DescribeWorkspaceBundlesRequest = Static<typeof DescribeWorkspaceBundlesRequestSchema>

export const AliasSchema = Type.String({ ref: 'Alias' })

export type Alias = Static<typeof AliasSchema>

export const DirectoryNameSchema = Type.String({ ref: 'DirectoryName' })

export type DirectoryName = Static<typeof DirectoryNameSchema>

export const RegistrationCodeSchema = Type.String({
  ref: 'RegistrationCode',
  minLength: 1,
  maxLength: 20,
})

export type RegistrationCode = Static<typeof RegistrationCodeSchema>

export const SubnetIdsSchema = Type.Array(SubnetIdSchema, { ref: 'SubnetIds', maxItems: 2 })

export type SubnetIds = Static<typeof SubnetIdsSchema>

export const DnsIpAddressesSchema = Type.Array(IpAddressSchema, { ref: 'DnsIpAddresses' })

export type DnsIpAddresses = Static<typeof DnsIpAddressesSchema>

export const ARNSchema = Type.String({
  ref: 'ARN',
  pattern:
    '^arn:aws:[A-Za-z0-9][A-za-z0-9_/.-]{0,62}:[A-za-z0-9_/.-]{0,63}:[A-za-z0-9_/.-]{0,63}:[A-Za-z0-9][A-za-z0-9_/.-]{0,127}$',
})

export type ARN = Static<typeof ARNSchema>

export const WorkspaceDirectoryTypeSchema = Type.Union(
  [Type.Literal('SIMPLE_AD'), Type.Literal('AD_CONNECTOR')],
  { ref: 'WorkspaceDirectoryType' },
)

export type WorkspaceDirectoryType = Static<typeof WorkspaceDirectoryTypeSchema>

export const SecurityGroupIdSchema = Type.String({
  ref: 'SecurityGroupId',
  pattern: '^(sg-([0-9a-f]{8}|[0-9a-f]{17}))$',
  minLength: 11,
  maxLength: 20,
})

export type SecurityGroupId = Static<typeof SecurityGroupIdSchema>

export const WorkspaceDirectoryStateSchema = Type.Union(
  [
    Type.Literal('REGISTERING'),
    Type.Literal('REGISTERED'),
    Type.Literal('DEREGISTERING'),
    Type.Literal('DEREGISTERED'),
    Type.Literal('ERROR'),
  ],
  { ref: 'WorkspaceDirectoryState' },
)

export type WorkspaceDirectoryState = Static<typeof WorkspaceDirectoryStateSchema>

export const DefaultOuSchema = Type.String({ ref: 'DefaultOu' })

export type DefaultOu = Static<typeof DefaultOuSchema>

export const DefaultWorkspaceCreationPropertiesSchema = Type.Object(
  {
    EnableWorkDocs: Type.Optional(
      Type.Intersect([
        BooleanObjectSchema,
        Type.Any({
          description: 'Specifies whether the directory is enabled for Amazon WorkDocs.',
        }),
      ]),
    ),
    EnableInternetAccess: Type.Optional(
      Type.Intersect([
        BooleanObjectSchema,
        Type.Any({
          description:
            'Specifies whether to automatically assign an Elastic public IP address to WorkSpaces in this directory by default. If enabled, the Elastic public IP address allows outbound internet access from your WorkSpaces when you’re using an internet gateway in the Amazon VPC in which your WorkSpaces are located. If you\'re using a Network Address Translation (NAT) gateway for outbound internet access from your VPC, or if your WorkSpaces are in public subnets and you manually assign them Elastic IP addresses, you should disable this setting. This setting applies to new WorkSpaces that you launch or to existing WorkSpaces that you rebuild. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/amazon-workspaces-vpc.html"> Configure a VPC for Amazon WorkSpaces</a>.',
        }),
      ]),
    ),
    DefaultOu: Type.Optional(
      Type.Intersect([
        DefaultOuSchema,
        Type.Any({
          description:
            'The organizational unit (OU) in the directory for the WorkSpace machine accounts.',
        }),
      ]),
    ),
    CustomSecurityGroupId: Type.Optional(
      Type.Intersect([
        SecurityGroupIdSchema,
        Type.Any({
          description:
            'The identifier of the default security group to apply to WorkSpaces when they are created. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/amazon-workspaces-security-groups.html"> Security Groups for Your WorkSpaces</a>.',
        }),
      ]),
    ),
    UserEnabledAsLocalAdministrator: Type.Optional(
      Type.Intersect([
        BooleanObjectSchema,
        Type.Any({
          description:
            'Specifies whether WorkSpace users are local administrators on their WorkSpaces.',
        }),
      ]),
    ),
    EnableMaintenanceMode: Type.Optional(
      Type.Intersect([
        BooleanObjectSchema,
        Type.Any({
          description:
            'Specifies whether maintenance mode is enabled for WorkSpaces. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/workspace-maintenance.html">WorkSpace Maintenance</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'DefaultWorkspaceCreationProperties',
    description:
      'Describes the default values that are used to create WorkSpaces. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/update-directory-details.html">Update Directory Details for Your WorkSpaces</a>.',
  },
)

export type DefaultWorkspaceCreationProperties = Static<
  typeof DefaultWorkspaceCreationPropertiesSchema
>

export const AccessPropertyValueSchema = Type.Union([Type.Literal('ALLOW'), Type.Literal('DENY')], {
  ref: 'AccessPropertyValue',
})

export type AccessPropertyValue = Static<typeof AccessPropertyValueSchema>

export const WorkspaceAccessPropertiesSchema = Type.Object(
  {
    DeviceTypeWindows: Type.Optional(
      Type.Intersect([
        AccessPropertyValueSchema,
        Type.Any({
          description:
            'Indicates whether users can use Windows clients to access their WorkSpaces.',
        }),
      ]),
    ),
    DeviceTypeOsx: Type.Optional(
      Type.Intersect([
        AccessPropertyValueSchema,
        Type.Any({
          description: 'Indicates whether users can use macOS clients to access their WorkSpaces.',
        }),
      ]),
    ),
    DeviceTypeWeb: Type.Optional(
      Type.Intersect([
        AccessPropertyValueSchema,
        Type.Any({
          description: 'Indicates whether users can access their WorkSpaces through a web browser.',
        }),
      ]),
    ),
    DeviceTypeIos: Type.Optional(
      Type.Intersect([
        AccessPropertyValueSchema,
        Type.Any({
          description: 'Indicates whether users can use iOS devices to access their WorkSpaces.',
        }),
      ]),
    ),
    DeviceTypeAndroid: Type.Optional(
      Type.Intersect([
        AccessPropertyValueSchema,
        Type.Any({
          description:
            'Indicates whether users can use Android and Android-compatible Chrome OS devices to access their WorkSpaces.',
        }),
      ]),
    ),
    DeviceTypeChromeOs: Type.Optional(
      Type.Intersect([
        AccessPropertyValueSchema,
        Type.Any({
          description: 'Indicates whether users can use Chromebooks to access their WorkSpaces.',
        }),
      ]),
    ),
    DeviceTypeZeroClient: Type.Optional(
      Type.Intersect([
        AccessPropertyValueSchema,
        Type.Any({
          description:
            'Indicates whether users can use zero client devices to access their WorkSpaces.',
        }),
      ]),
    ),
    DeviceTypeLinux: Type.Optional(
      Type.Intersect([
        AccessPropertyValueSchema,
        Type.Any({
          description: 'Indicates whether users can use Linux clients to access their WorkSpaces.',
        }),
      ]),
    ),
  },
  {
    ref: 'WorkspaceAccessProperties',
    description:
      'The device types and operating systems that can be used to access a WorkSpace. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/workspaces-network-requirements.html">Amazon WorkSpaces Client Network Requirements</a>.',
  },
)

export type WorkspaceAccessProperties = Static<typeof WorkspaceAccessPropertiesSchema>

export const TenancySchema = Type.Union([Type.Literal('DEDICATED'), Type.Literal('SHARED')], {
  ref: 'Tenancy',
})

export type Tenancy = Static<typeof TenancySchema>

export const SelfservicePermissionsSchema = Type.Object(
  {
    RestartWorkspace: Type.Optional(
      Type.Intersect([
        ReconnectEnumSchema,
        Type.Any({ description: 'Specifies whether users can restart their WorkSpace.' }),
      ]),
    ),
    IncreaseVolumeSize: Type.Optional(
      Type.Intersect([
        ReconnectEnumSchema,
        Type.Any({
          description:
            'Specifies whether users can increase the volume size of the drives on their WorkSpace.',
        }),
      ]),
    ),
    ChangeComputeType: Type.Optional(
      Type.Intersect([
        ReconnectEnumSchema,
        Type.Any({
          description:
            'Specifies whether users can change the compute type (bundle) for their WorkSpace.',
        }),
      ]),
    ),
    SwitchRunningMode: Type.Optional(
      Type.Intersect([
        ReconnectEnumSchema,
        Type.Any({
          description: 'Specifies whether users can switch the running mode of their WorkSpace.',
        }),
      ]),
    ),
    RebuildWorkspace: Type.Optional(
      Type.Intersect([
        ReconnectEnumSchema,
        Type.Any({
          description:
            'Specifies whether users can rebuild the operating system of a WorkSpace to its original state.',
        }),
      ]),
    ),
  },
  {
    ref: 'SelfservicePermissions',
    description:
      'Describes the self-service permissions for a directory. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/enable-user-self-service-workspace-management.html">Enable Self-Service WorkSpace Management Capabilities for Your Users</a>.',
  },
)

export type SelfservicePermissions = Static<typeof SelfservicePermissionsSchema>

export const SamlStatusEnumSchema = Type.Union(
  [
    Type.Literal('DISABLED'),
    Type.Literal('ENABLED'),
    Type.Literal('ENABLED_WITH_DIRECTORY_LOGIN_FALLBACK'),
  ],
  { ref: 'SamlStatusEnum' },
)

export type SamlStatusEnum = Static<typeof SamlStatusEnumSchema>

export const SamlUserAccessUrlSchema = Type.String({
  ref: 'SamlUserAccessUrl',
  pattern: '^(http|https)\\://\\S+$',
  minLength: 8,
  maxLength: 200,
})

export type SamlUserAccessUrl = Static<typeof SamlUserAccessUrlSchema>

export const SamlPropertiesSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        SamlStatusEnumSchema,
        Type.Any({
          description:
            '<p>Indicates the status of SAML 2.0 authentication. These statuses include the following.</p> <ul> <li> <p>If the setting is <code>DISABLED</code>, end users will be directed to login with their directory credentials.</p> </li> <li> <p>If the setting is <code>ENABLED</code>, end users will be directed to login via the user access URL. Users attempting to connect to WorkSpaces from a client application that does not support SAML 2.0 authentication will not be able to connect.</p> </li> <li> <p>If the setting is <code>ENABLED_WITH_DIRECTORY_LOGIN_FALLBACK</code>, end users will be directed to login via the user access URL on supported client applications, but will not prevent clients that do not support SAML 2.0 authentication from connecting as if SAML 2.0 authentication was disabled.</p> </li> </ul>',
        }),
      ]),
    ),
    UserAccessUrl: Type.Optional(
      Type.Intersect([
        SamlUserAccessUrlSchema,
        Type.Any({
          description:
            'The SAML 2.0 identity provider (IdP) user access URL is the URL a user would navigate to in their web browser in order to federate from the IdP and directly access the application, without any SAML 2.0 service provider (SP) bindings.',
        }),
      ]),
    ),
    RelayStateParameterName: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            '<p>The relay state parameter name supported by the SAML 2.0 identity provider (IdP). When the end user is redirected to the user access URL from the WorkSpaces client application, this relay state parameter name is appended as a query parameter to the URL along with the relay state endpoint to return the user to the client application session.</p> <p>To use SAML 2.0 authentication with WorkSpaces, the IdP must support IdP-initiated deep linking for the relay state URL. Consult your IdP documentation for more information.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'SamlProperties',
    description:
      'Describes the enablement status, user access URL, and relay state parameter name that are used for configuring federation with an SAML 2.0 identity provider.',
  },
)

export type SamlProperties = Static<typeof SamlPropertiesSchema>

export const CertificateBasedAuthStatusEnumSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED')],
  { ref: 'CertificateBasedAuthStatusEnum' },
)

export type CertificateBasedAuthStatusEnum = Static<typeof CertificateBasedAuthStatusEnumSchema>

export const CertificateAuthorityArnSchema = Type.String({
  ref: 'CertificateAuthorityArn',
  pattern: 'arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:[\\w+=/,.@-]*:[0-9]*:[\\w+=,.@-]+(/[\\w+=,.@-]+)*',
  minLength: 5,
  maxLength: 200,
})

export type CertificateAuthorityArn = Static<typeof CertificateAuthorityArnSchema>

export const CertificateBasedAuthPropertiesSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        CertificateBasedAuthStatusEnumSchema,
        Type.Any({ description: 'The status of the certificate-based authentication properties.' }),
      ]),
    ),
    CertificateAuthorityArn: Type.Optional(
      Type.Intersect([
        CertificateAuthorityArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Amazon Web Services Certificate Manager Private CA resource.',
        }),
      ]),
    ),
  },
  {
    ref: 'CertificateBasedAuthProperties',
    description:
      'Describes the properties of the certificate-based authentication you want to use with your WorkSpaces.',
  },
)

export type CertificateBasedAuthProperties = Static<typeof CertificateBasedAuthPropertiesSchema>

export const WorkspaceDirectorySchema = Type.Object(
  {
    DirectoryId: Type.Optional(
      Type.Intersect([DirectoryIdSchema, Type.Any({ description: 'The directory identifier.' })]),
    ),
    Alias: Type.Optional(
      Type.Intersect([AliasSchema, Type.Any({ description: 'The directory alias.' })]),
    ),
    DirectoryName: Type.Optional(
      Type.Intersect([
        DirectoryNameSchema,
        Type.Any({ description: 'The name of the directory.' }),
      ]),
    ),
    RegistrationCode: Type.Optional(
      Type.Intersect([
        RegistrationCodeSchema,
        Type.Any({
          description:
            'The registration code for the directory. This is the code that users enter in their Amazon WorkSpaces client application to connect to the directory.',
        }),
      ]),
    ),
    SubnetIds: Type.Optional(
      Type.Intersect([
        SubnetIdsSchema,
        Type.Any({ description: 'The identifiers of the subnets used with the directory.' }),
      ]),
    ),
    DnsIpAddresses: Type.Optional(
      Type.Intersect([
        DnsIpAddressesSchema,
        Type.Any({ description: 'The IP addresses of the DNS servers for the directory.' }),
      ]),
    ),
    CustomerUserName: Type.Optional(
      Type.Intersect([
        UserNameSchema,
        Type.Any({ description: 'The user name for the service account.' }),
      ]),
    ),
    IamRoleId: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'The identifier of the IAM role. This is the role that allows Amazon WorkSpaces to make calls to other services, such as Amazon EC2, on your behalf.',
        }),
      ]),
    ),
    DirectoryType: Type.Optional(
      Type.Intersect([
        WorkspaceDirectoryTypeSchema,
        Type.Any({ description: 'The directory type.' }),
      ]),
    ),
    WorkspaceSecurityGroupId: Type.Optional(
      Type.Intersect([
        SecurityGroupIdSchema,
        Type.Any({
          description: 'The identifier of the security group that is assigned to new WorkSpaces.',
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        WorkspaceDirectoryStateSchema,
        Type.Any({
          description:
            'The state of the directory\'s registration with Amazon WorkSpaces. After a directory is deregistered, the <code>DEREGISTERED</code> state is returned very briefly before the directory metadata is cleaned up, so this state is rarely returned. To confirm that a directory is deregistered, check for the directory ID by using <a href="https://docs.aws.amazon.com/workspaces/latest/api/API_DescribeWorkspaceDirectories.html"> DescribeWorkspaceDirectories</a>. If the directory ID isn\'t returned, then the directory has been successfully deregistered.',
        }),
      ]),
    ),
    WorkspaceCreationProperties: Type.Optional(
      Type.Intersect([
        DefaultWorkspaceCreationPropertiesSchema,
        Type.Any({
          description: 'The default creation properties for all WorkSpaces in the directory.',
        }),
      ]),
    ),
    ipGroupIds: Type.Optional(
      Type.Intersect([
        IpGroupIdListSchema,
        Type.Any({
          description:
            'The identifiers of the IP access control groups associated with the directory.',
        }),
      ]),
    ),
    WorkspaceAccessProperties: Type.Optional(
      Type.Intersect([
        WorkspaceAccessPropertiesSchema,
        Type.Any({
          description: 'The devices and operating systems that users can use to access WorkSpaces.',
        }),
      ]),
    ),
    Tenancy: Type.Optional(
      Type.Intersect([
        TenancySchema,
        Type.Any({
          description:
            'Specifies whether the directory is dedicated or shared. To use Bring Your Own License (BYOL), this value must be set to <code>DEDICATED</code>. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/byol-windows-images.html">Bring Your Own Windows Desktop Images</a>.',
        }),
      ]),
    ),
    SelfservicePermissions: Type.Optional(
      Type.Intersect([
        SelfservicePermissionsSchema,
        Type.Any({
          description: 'The default self-service permissions for WorkSpaces in the directory.',
        }),
      ]),
    ),
    SamlProperties: Type.Optional(
      Type.Intersect([
        SamlPropertiesSchema,
        Type.Any({
          description:
            'Describes the enablement status, user access URL, and relay state parameter name that are used for configuring federation with an SAML 2.0 identity provider.',
        }),
      ]),
    ),
    CertificateBasedAuthProperties: Type.Optional(
      Type.Intersect([
        CertificateBasedAuthPropertiesSchema,
        Type.Any({
          description:
            'The certificate-based authentication properties used to authenticate SAML 2.0 Identity Provider (IdP) user identities to Active Directory for WorkSpaces login.',
        }),
      ]),
    ),
  },
  {
    ref: 'WorkspaceDirectory',
    description: 'Describes a directory that is used with Amazon WorkSpaces.',
  },
)

export type WorkspaceDirectory = Static<typeof WorkspaceDirectorySchema>

export const DirectoryListSchema = Type.Array(WorkspaceDirectorySchema, { ref: 'DirectoryList' })

export type DirectoryList = Static<typeof DirectoryListSchema>

export const DescribeWorkspaceDirectoriesResultSchema = Type.Object(
  {
    Directories: Type.Optional(
      Type.Intersect([
        DirectoryListSchema,
        Type.Any({ description: 'Information about the directories.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeWorkspaceDirectoriesResult' },
)

export type DescribeWorkspaceDirectoriesResult = Static<
  typeof DescribeWorkspaceDirectoriesResultSchema
>

export const DirectoryIdListSchema = Type.Array(DirectoryIdSchema, {
  ref: 'DirectoryIdList',
  minItems: 1,
  maxItems: 25,
})

export type DirectoryIdList = Static<typeof DirectoryIdListSchema>

export const DescribeWorkspaceDirectoriesRequestSchema = Type.Object(
  {
    DirectoryIds: Type.Optional(
      Type.Intersect([
        DirectoryIdListSchema,
        Type.Any({
          description:
            'The identifiers of the directories. If the value is null, all directories are retrieved.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        LimitSchema,
        Type.Any({ description: 'The maximum number of directories to return.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeWorkspaceDirectoriesRequest' },
)

export type DescribeWorkspaceDirectoriesRequest = Static<
  typeof DescribeWorkspaceDirectoriesRequestSchema
>

export const ImagePermissionSchema = Type.Object(
  {
    SharedAccountId: Type.Optional(
      Type.Intersect([
        AwsAccountSchema,
        Type.Any({
          description:
            'The identifier of the Amazon Web Services account that an image has been shared with.',
        }),
      ]),
    ),
  },
  {
    ref: 'ImagePermission',
    description:
      'Describes the Amazon Web Services accounts that have been granted permission to use a shared image. For more information about sharing images, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/share-custom-image.html"> Share or Unshare a Custom WorkSpaces Image</a>.',
  },
)

export type ImagePermission = Static<typeof ImagePermissionSchema>

export const ImagePermissionsSchema = Type.Array(ImagePermissionSchema, { ref: 'ImagePermissions' })

export type ImagePermissions = Static<typeof ImagePermissionsSchema>

export const DescribeWorkspaceImagePermissionsResultSchema = Type.Object(
  {
    ImageId: Type.Optional(
      Type.Intersect([
        WorkspaceImageIdSchema,
        Type.Any({ description: 'The identifier of the image.' }),
      ]),
    ),
    ImagePermissions: Type.Optional(
      Type.Intersect([
        ImagePermissionsSchema,
        Type.Any({
          description:
            'The identifiers of the Amazon Web Services accounts that the image has been shared with.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeWorkspaceImagePermissionsResult' },
)

export type DescribeWorkspaceImagePermissionsResult = Static<
  typeof DescribeWorkspaceImagePermissionsResultSchema
>

export const DescribeWorkspaceImagePermissionsRequestSchema = Type.Object(
  {
    ImageId: Type.Intersect([
      WorkspaceImageIdSchema,
      Type.Any({ description: 'The identifier of the image.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        LimitSchema,
        Type.Any({ description: 'The maximum number of items to return.' }),
      ]),
    ),
  },
  { ref: 'DescribeWorkspaceImagePermissionsRequest' },
)

export type DescribeWorkspaceImagePermissionsRequest = Static<
  typeof DescribeWorkspaceImagePermissionsRequestSchema
>

export const WorkspaceImageErrorCodeSchema = Type.String({ ref: 'WorkspaceImageErrorCode' })

export type WorkspaceImageErrorCode = Static<typeof WorkspaceImageErrorCodeSchema>

export const UpdateDescriptionSchema = Type.String({
  ref: 'UpdateDescription',
  pattern: '^[a-zA-Z0-9_./() -]+$',
  minLength: 1,
  maxLength: 255,
})

export type UpdateDescription = Static<typeof UpdateDescriptionSchema>

export const UpdateResultSchema = Type.Object(
  {
    UpdateAvailable: Type.Optional(
      Type.Intersect([
        BooleanObjectSchema,
        Type.Any({
          description:
            'Indicates whether updated drivers or other components are available for the specified WorkSpace image.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        UpdateDescriptionSchema,
        Type.Any({
          description:
            'A description of whether updates for the WorkSpace image are pending or available.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateResult',
    description:
      '<p>Describes whether a WorkSpace image needs to be updated with the latest drivers and other components required by Amazon WorkSpaces.</p> <note> <p>Only Windows 10 WorkSpace images can be programmatically updated at this time.</p> </note>',
  },
)

export type UpdateResult = Static<typeof UpdateResultSchema>

export const WorkspaceImageSchema = Type.Object(
  {
    ImageId: Type.Optional(
      Type.Intersect([
        WorkspaceImageIdSchema,
        Type.Any({ description: 'The identifier of the image.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        WorkspaceImageNameSchema,
        Type.Any({ description: 'The name of the image.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        WorkspaceImageDescriptionSchema,
        Type.Any({ description: 'The description of the image.' }),
      ]),
    ),
    OperatingSystem: Type.Optional(
      Type.Intersect([
        OperatingSystemSchema,
        Type.Any({ description: 'The operating system that the image is running. ' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        WorkspaceImageStateSchema,
        Type.Any({ description: 'The status of the image.' }),
      ]),
    ),
    RequiredTenancy: Type.Optional(
      Type.Intersect([
        WorkspaceImageRequiredTenancySchema,
        Type.Any({
          description:
            'Specifies whether the image is running on dedicated hardware. When Bring Your Own License (BYOL) is enabled, this value is set to <code>DEDICATED</code>. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/byol-windows-images.html">Bring Your Own Windows Desktop Images</a>.',
        }),
      ]),
    ),
    ErrorCode: Type.Optional(
      Type.Intersect([
        WorkspaceImageErrorCodeSchema,
        Type.Any({ description: 'The error code that is returned for the image.' }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The text of the error message that is returned for the image.' }),
      ]),
    ),
    Created: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date when the image was created. If the image has been shared, the Amazon Web Services account that the image has been shared with sees the original creation date of the image.',
        }),
      ]),
    ),
    OwnerAccountId: Type.Optional(
      Type.Intersect([
        AwsAccountSchema,
        Type.Any({
          description: 'The identifier of the Amazon Web Services account that owns the image.',
        }),
      ]),
    ),
    Updates: Type.Optional(
      Type.Intersect([
        UpdateResultSchema,
        Type.Any({
          description: 'The updates (if any) that are available for the specified image.',
        }),
      ]),
    ),
  },
  { ref: 'WorkspaceImage', description: 'Describes a WorkSpace image.' },
)

export type WorkspaceImage = Static<typeof WorkspaceImageSchema>

export const WorkspaceImageListSchema = Type.Array(WorkspaceImageSchema, {
  ref: 'WorkspaceImageList',
})

export type WorkspaceImageList = Static<typeof WorkspaceImageListSchema>

export const DescribeWorkspaceImagesResultSchema = Type.Object(
  {
    Images: Type.Optional(
      Type.Intersect([
        WorkspaceImageListSchema,
        Type.Any({ description: 'Information about the images.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeWorkspaceImagesResult' },
)

export type DescribeWorkspaceImagesResult = Static<typeof DescribeWorkspaceImagesResultSchema>

export const WorkspaceImageIdListSchema = Type.Array(WorkspaceImageIdSchema, {
  ref: 'WorkspaceImageIdList',
  minItems: 1,
  maxItems: 25,
})

export type WorkspaceImageIdList = Static<typeof WorkspaceImageIdListSchema>

export const ImageTypeSchema = Type.Union([Type.Literal('OWNED'), Type.Literal('SHARED')], {
  ref: 'ImageType',
})

export type ImageType = Static<typeof ImageTypeSchema>

export const DescribeWorkspaceImagesRequestSchema = Type.Object(
  {
    ImageIds: Type.Optional(
      Type.Intersect([
        WorkspaceImageIdListSchema,
        Type.Any({ description: 'The identifier of the image.' }),
      ]),
    ),
    ImageType: Type.Optional(
      Type.Intersect([
        ImageTypeSchema,
        Type.Any({ description: 'The type (owned or shared) of the image.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        LimitSchema,
        Type.Any({ description: 'The maximum number of items to return.' }),
      ]),
    ),
  },
  { ref: 'DescribeWorkspaceImagesRequest' },
)

export type DescribeWorkspaceImagesRequest = Static<typeof DescribeWorkspaceImagesRequestSchema>

export const SnapshotSchema = Type.Object(
  {
    SnapshotTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time when the snapshot was created.' }),
      ]),
    ),
  },
  { ref: 'Snapshot', description: 'Describes a snapshot.' },
)

export type Snapshot = Static<typeof SnapshotSchema>

export const SnapshotListSchema = Type.Array(SnapshotSchema, { ref: 'SnapshotList' })

export type SnapshotList = Static<typeof SnapshotListSchema>

export const DescribeWorkspaceSnapshotsResultSchema = Type.Object(
  {
    RebuildSnapshots: Type.Optional(
      Type.Intersect([
        SnapshotListSchema,
        Type.Any({
          description:
            'Information about the snapshots that can be used to rebuild a WorkSpace. These snapshots include the user volume.',
        }),
      ]),
    ),
    RestoreSnapshots: Type.Optional(
      Type.Intersect([
        SnapshotListSchema,
        Type.Any({
          description:
            'Information about the snapshots that can be used to restore a WorkSpace. These snapshots include both the root volume and the user volume.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeWorkspaceSnapshotsResult' },
)

export type DescribeWorkspaceSnapshotsResult = Static<typeof DescribeWorkspaceSnapshotsResultSchema>

export const DescribeWorkspaceSnapshotsRequestSchema = Type.Object(
  {
    WorkspaceId: Type.Intersect([
      WorkspaceIdSchema,
      Type.Any({ description: 'The identifier of the WorkSpace.' }),
    ]),
  },
  { ref: 'DescribeWorkspaceSnapshotsRequest' },
)

export type DescribeWorkspaceSnapshotsRequest = Static<
  typeof DescribeWorkspaceSnapshotsRequestSchema
>

export const DescribeWorkspacesResultSchema = Type.Object(
  {
    Workspaces: Type.Optional(
      Type.Intersect([
        WorkspaceListSchema,
        Type.Any({
          description:
            '<p>Information about the WorkSpaces.</p> <p>Because <a>CreateWorkspaces</a> is an asynchronous operation, some of the returned information could be incomplete.</p>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeWorkspacesResult' },
)

export type DescribeWorkspacesResult = Static<typeof DescribeWorkspacesResultSchema>

export const WorkspaceIdListSchema = Type.Array(WorkspaceIdSchema, {
  ref: 'WorkspaceIdList',
  minItems: 1,
  maxItems: 25,
})

export type WorkspaceIdList = Static<typeof WorkspaceIdListSchema>

export const DescribeWorkspacesRequestSchema = Type.Object(
  {
    WorkspaceIds: Type.Optional(
      Type.Intersect([
        WorkspaceIdListSchema,
        Type.Any({
          description:
            '<p>The identifiers of the WorkSpaces. You cannot combine this parameter with any other filter.</p> <p>Because the <a>CreateWorkspaces</a> operation is asynchronous, the identifier it returns is not immediately available. If you immediately call <a>DescribeWorkspaces</a> with this identifier, no information is returned.</p>',
        }),
      ]),
    ),
    DirectoryId: Type.Optional(
      Type.Intersect([
        DirectoryIdSchema,
        Type.Any({
          description:
            'The identifier of the directory. In addition, you can optionally specify a specific directory user (see <code>UserName</code>). You cannot combine this parameter with any other filter.',
        }),
      ]),
    ),
    UserName: Type.Optional(
      Type.Intersect([
        UserNameSchema,
        Type.Any({
          description:
            'The name of the directory user. You must specify this parameter with <code>DirectoryId</code>.',
        }),
      ]),
    ),
    BundleId: Type.Optional(
      Type.Intersect([
        BundleIdSchema,
        Type.Any({
          description:
            'The identifier of the bundle. All WorkSpaces that are created from this bundle are retrieved. You cannot combine this parameter with any other filter.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        LimitSchema,
        Type.Any({ description: 'The maximum number of items to return.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeWorkspacesRequest' },
)

export type DescribeWorkspacesRequest = Static<typeof DescribeWorkspacesRequestSchema>

export const ConnectionStateSchema = Type.Union(
  [Type.Literal('CONNECTED'), Type.Literal('DISCONNECTED'), Type.Literal('UNKNOWN')],
  { ref: 'ConnectionState' },
)

export type ConnectionState = Static<typeof ConnectionStateSchema>

export const WorkspaceConnectionStatusSchema = Type.Object(
  {
    WorkspaceId: Type.Optional(
      Type.Intersect([
        WorkspaceIdSchema,
        Type.Any({ description: 'The identifier of the WorkSpace.' }),
      ]),
    ),
    ConnectionState: Type.Optional(
      Type.Intersect([
        ConnectionStateSchema,
        Type.Any({
          description:
            'The connection state of the WorkSpace. The connection state is unknown if the WorkSpace is stopped.',
        }),
      ]),
    ),
    ConnectionStateCheckTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The timestamp of the connection status check.' }),
      ]),
    ),
    LastKnownUserConnectionTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The timestamp of the last known user connection.' }),
      ]),
    ),
  },
  {
    ref: 'WorkspaceConnectionStatus',
    description: 'Describes the connection status of a WorkSpace.',
  },
)

export type WorkspaceConnectionStatus = Static<typeof WorkspaceConnectionStatusSchema>

export const WorkspaceConnectionStatusListSchema = Type.Array(WorkspaceConnectionStatusSchema, {
  ref: 'WorkspaceConnectionStatusList',
})

export type WorkspaceConnectionStatusList = Static<typeof WorkspaceConnectionStatusListSchema>

export const DescribeWorkspacesConnectionStatusResultSchema = Type.Object(
  {
    WorkspacesConnectionStatus: Type.Optional(
      Type.Intersect([
        WorkspaceConnectionStatusListSchema,
        Type.Any({ description: 'Information about the connection status of the WorkSpace.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeWorkspacesConnectionStatusResult' },
)

export type DescribeWorkspacesConnectionStatusResult = Static<
  typeof DescribeWorkspacesConnectionStatusResultSchema
>

export const DescribeWorkspacesConnectionStatusRequestSchema = Type.Object(
  {
    WorkspaceIds: Type.Optional(
      Type.Intersect([
        WorkspaceIdListSchema,
        Type.Any({
          description: 'The identifiers of the WorkSpaces. You can specify up to 25 WorkSpaces.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeWorkspacesConnectionStatusRequest' },
)

export type DescribeWorkspacesConnectionStatusRequest = Static<
  typeof DescribeWorkspacesConnectionStatusRequestSchema
>

export const DisassociateConnectionAliasResultSchema = Type.Object(
  {},
  { ref: 'DisassociateConnectionAliasResult' },
)

export type DisassociateConnectionAliasResult = Static<
  typeof DisassociateConnectionAliasResultSchema
>

export const DisassociateConnectionAliasRequestSchema = Type.Object(
  {
    AliasId: Type.Intersect([
      ConnectionAliasIdSchema,
      Type.Any({ description: 'The identifier of the connection alias to disassociate.' }),
    ]),
  },
  { ref: 'DisassociateConnectionAliasRequest' },
)

export type DisassociateConnectionAliasRequest = Static<
  typeof DisassociateConnectionAliasRequestSchema
>

export const DisassociateIpGroupsResultSchema = Type.Object(
  {},
  { ref: 'DisassociateIpGroupsResult' },
)

export type DisassociateIpGroupsResult = Static<typeof DisassociateIpGroupsResultSchema>

export const DisassociateIpGroupsRequestSchema = Type.Object(
  {
    DirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({ description: 'The identifier of the directory.' }),
    ]),
    GroupIds: Type.Intersect([
      IpGroupIdListSchema,
      Type.Any({ description: 'The identifiers of one or more IP access control groups.' }),
    ]),
  },
  { ref: 'DisassociateIpGroupsRequest' },
)

export type DisassociateIpGroupsRequest = Static<typeof DisassociateIpGroupsRequestSchema>

export const ImportClientBrandingResultSchema = Type.Object(
  {
    DeviceTypeWindows: Type.Optional(
      Type.Intersect([
        DefaultClientBrandingAttributesSchema,
        Type.Any({ description: 'The branding information configured for Windows devices.' }),
      ]),
    ),
    DeviceTypeOsx: Type.Optional(
      Type.Intersect([
        DefaultClientBrandingAttributesSchema,
        Type.Any({ description: 'The branding information configured for macOS devices.' }),
      ]),
    ),
    DeviceTypeAndroid: Type.Optional(
      Type.Intersect([
        DefaultClientBrandingAttributesSchema,
        Type.Any({ description: 'The branding information configured for Android devices.' }),
      ]),
    ),
    DeviceTypeIos: Type.Optional(
      Type.Intersect([
        IosClientBrandingAttributesSchema,
        Type.Any({ description: 'The branding information configured for iOS devices.' }),
      ]),
    ),
    DeviceTypeLinux: Type.Optional(
      Type.Intersect([
        DefaultClientBrandingAttributesSchema,
        Type.Any({ description: 'The branding information configured for Linux devices.' }),
      ]),
    ),
    DeviceTypeWeb: Type.Optional(
      Type.Intersect([
        DefaultClientBrandingAttributesSchema,
        Type.Any({ description: 'The branding information configured for web access.' }),
      ]),
    ),
  },
  { ref: 'ImportClientBrandingResult' },
)

export type ImportClientBrandingResult = Static<typeof ImportClientBrandingResultSchema>

export const DefaultLogoSchema = Type.String({
  ref: 'DefaultLogo',
  minLength: 1,
  maxLength: 1500000,
})

export type DefaultLogo = Static<typeof DefaultLogoSchema>

export const DefaultImportClientBrandingAttributesSchema = Type.Object(
  {
    Logo: Type.Optional(
      Type.Intersect([
        DefaultLogoSchema,
        Type.Any({
          description:
            'The logo. The only image format accepted is a binary data object that is converted from a <code>.png</code> file.',
        }),
      ]),
    ),
    SupportEmail: Type.Optional(
      Type.Intersect([
        ClientEmailSchema,
        Type.Any({
          description:
            "<p>The support email. The company's customer support email address.</p> <note> <ul> <li> <p>In each platform type, the <code>SupportEmail</code> and <code>SupportLink</code> parameters are mutually exclusive. You can specify one parameter for each platform type, but not both.</p> </li> <li> <p>The default email is <code>workspaces-feedback@amazon.com</code>.</p> </li> </ul> </note>",
        }),
      ]),
    ),
    SupportLink: Type.Optional(
      Type.Intersect([
        ClientUrlSchema,
        Type.Any({
          description:
            "<p>The support link. The link for the company's customer support page for their WorkSpace.</p> <note> <ul> <li> <p>In each platform type, the <code>SupportEmail</code> and <code>SupportLink</code> parameters are mutually exclusive. You can specify one parameter for each platform type, but not both.</p> </li> <li> <p>The default support link is <code>workspaces-feedback@amazon.com</code>.</p> </li> </ul> </note>",
        }),
      ]),
    ),
    ForgotPasswordLink: Type.Optional(
      Type.Intersect([
        ClientUrlSchema,
        Type.Any({
          description:
            'The forgotten password link. This is the web address that users can go to if they forget the password for their WorkSpace.',
        }),
      ]),
    ),
    LoginMessage: Type.Optional(
      Type.Intersect([
        LoginMessageSchema,
        Type.Any({
          description:
            'The login message. Specified as a key value pair, in which the key is a locale and the value is the localized message for that locale. The only key supported is <code>en_US</code>. The HTML tags supported include the following: <code>a, b, blockquote, br, cite, code, dd, dl, dt, div, em, i, li, ol, p, pre, q, small, span, strike, strong, sub, sup, u, ul</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'DefaultImportClientBrandingAttributes',
    description:
      '<p>The default client branding attributes to be imported. These attributes display on the client login screen.</p> <important> <p>Client branding attributes are public facing. Ensure that you do not include sensitive information.</p> </important>',
  },
)

export type DefaultImportClientBrandingAttributes = Static<
  typeof DefaultImportClientBrandingAttributesSchema
>

export const IosLogoSchema = Type.String({ ref: 'IosLogo', minLength: 1, maxLength: 447000 })

export type IosLogo = Static<typeof IosLogoSchema>

export const Ios2XLogoSchema = Type.String({ ref: 'Ios2XLogo', minLength: 1, maxLength: 1770000 })

export type Ios2XLogo = Static<typeof Ios2XLogoSchema>

export const Ios3XLogoSchema = Type.String({ ref: 'Ios3XLogo', minLength: 1, maxLength: 1770000 })

export type Ios3XLogo = Static<typeof Ios3XLogoSchema>

export const IosImportClientBrandingAttributesSchema = Type.Object(
  {
    Logo: Type.Optional(
      Type.Intersect([
        IosLogoSchema,
        Type.Any({
          description:
            'The logo. This is the standard-resolution display that has a 1:1 pixel density (or @1x), where one pixel is equal to one point. The only image format accepted is a binary data object that is converted from a <code>.png</code> file.',
        }),
      ]),
    ),
    Logo2x: Type.Optional(
      Type.Intersect([
        Ios2XLogoSchema,
        Type.Any({
          description:
            '<p>The @2x version of the logo. This is the higher resolution display that offers a scale factor of 2.0 (or @2x). The only image format accepted is a binary data object that is converted from a <code>.png</code> file.</p> <note> <p> For more information about iOS image size and resolution, see <a href="https://developer.apple.com/design/human-interface-guidelines/ios/icons-and-images/image-size-and-resolution/">Image Size and Resolution </a> in the <i>Apple Human Interface Guidelines</i>.</p> </note>',
        }),
      ]),
    ),
    Logo3x: Type.Optional(
      Type.Intersect([
        Ios3XLogoSchema,
        Type.Any({
          description:
            '<p>The @3x version of the logo. This is the higher resolution display that offers a scale factor of 3.0 (or @3x). The only image format accepted is a binary data object that is converted from a <code>.png</code> file.</p> <note> <p> For more information about iOS image size and resolution, see <a href="https://developer.apple.com/design/human-interface-guidelines/ios/icons-and-images/image-size-and-resolution/">Image Size and Resolution </a> in the <i>Apple Human Interface Guidelines</i>.</p> </note>',
        }),
      ]),
    ),
    SupportEmail: Type.Optional(
      Type.Intersect([
        ClientEmailSchema,
        Type.Any({
          description:
            "<p>The support email. The company's customer support email address.</p> <note> <ul> <li> <p>In each platform type, the <code>SupportEmail</code> and <code>SupportLink</code> parameters are mutually exclusive. You can specify one parameter for each platform type, but not both.</p> </li> <li> <p>The default email is <code>workspaces-feedback@amazon.com</code>.</p> </li> </ul> </note>",
        }),
      ]),
    ),
    SupportLink: Type.Optional(
      Type.Intersect([
        ClientUrlSchema,
        Type.Any({
          description:
            "<p>The support link. The link for the company's customer support page for their WorkSpace.</p> <note> <ul> <li> <p>In each platform type, the <code>SupportEmail</code> and <code>SupportLink</code> parameters are mutually exclusive. You can specify one parameter for each platform type, but not both.</p> </li> <li> <p>The default support link is <code>workspaces-feedback@amazon.com</code>.</p> </li> </ul> </note>",
        }),
      ]),
    ),
    ForgotPasswordLink: Type.Optional(
      Type.Intersect([
        ClientUrlSchema,
        Type.Any({
          description:
            'The forgotten password link. This is the web address that users can go to if they forget the password for their WorkSpace.',
        }),
      ]),
    ),
    LoginMessage: Type.Optional(
      Type.Intersect([
        LoginMessageSchema,
        Type.Any({
          description:
            'The login message. Specified as a key value pair, in which the key is a locale and the value is the localized message for that locale. The only key supported is <code>en_US</code>. The HTML tags supported include the following: <code>a, b, blockquote, br, cite, code, dd, dl, dt, div, em, i, li, ol, p, pre, q, small, span, strike, strong, sub, sup, u, ul</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'IosImportClientBrandingAttributes',
    description:
      '<p>The client branding attributes to import for iOS device types. These attributes are displayed on the iOS client login screen.</p> <important> <p>Client branding attributes are public facing. Ensure you do not include sensitive information.</p> </important>',
  },
)

export type IosImportClientBrandingAttributes = Static<
  typeof IosImportClientBrandingAttributesSchema
>

export const ImportClientBrandingRequestSchema = Type.Object(
  {
    ResourceId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({
        description:
          'The directory identifier of the WorkSpace for which you want to import client branding.',
      }),
    ]),
    DeviceTypeWindows: Type.Optional(
      Type.Intersect([
        DefaultImportClientBrandingAttributesSchema,
        Type.Any({ description: 'The branding information to import for Windows devices.' }),
      ]),
    ),
    DeviceTypeOsx: Type.Optional(
      Type.Intersect([
        DefaultImportClientBrandingAttributesSchema,
        Type.Any({ description: 'The branding information to import for macOS devices.' }),
      ]),
    ),
    DeviceTypeAndroid: Type.Optional(
      Type.Intersect([
        DefaultImportClientBrandingAttributesSchema,
        Type.Any({ description: 'The branding information to import for Android devices.' }),
      ]),
    ),
    DeviceTypeIos: Type.Optional(
      Type.Intersect([
        IosImportClientBrandingAttributesSchema,
        Type.Any({ description: 'The branding information to import for iOS devices.' }),
      ]),
    ),
    DeviceTypeLinux: Type.Optional(
      Type.Intersect([
        DefaultImportClientBrandingAttributesSchema,
        Type.Any({ description: 'The branding information to import for Linux devices.' }),
      ]),
    ),
    DeviceTypeWeb: Type.Optional(
      Type.Intersect([
        DefaultImportClientBrandingAttributesSchema,
        Type.Any({ description: 'The branding information to import for web access.' }),
      ]),
    ),
  },
  { ref: 'ImportClientBrandingRequest' },
)

export type ImportClientBrandingRequest = Static<typeof ImportClientBrandingRequestSchema>

export const ImportWorkspaceImageResultSchema = Type.Object(
  {
    ImageId: Type.Optional(
      Type.Intersect([
        WorkspaceImageIdSchema,
        Type.Any({ description: 'The identifier of the WorkSpace image.' }),
      ]),
    ),
  },
  { ref: 'ImportWorkspaceImageResult' },
)

export type ImportWorkspaceImageResult = Static<typeof ImportWorkspaceImageResultSchema>

export const Ec2ImageIdSchema = Type.String({
  ref: 'Ec2ImageId',
  pattern: '^ami\\-([a-f0-9]{8}|[a-f0-9]{17})$',
})

export type Ec2ImageId = Static<typeof Ec2ImageIdSchema>

export const WorkspaceImageIngestionProcessSchema = Type.Union(
  [
    Type.Literal('BYOL_REGULAR'),
    Type.Literal('BYOL_GRAPHICS'),
    Type.Literal('BYOL_GRAPHICSPRO'),
    Type.Literal('BYOL_GRAPHICS_G4DN'),
    Type.Literal('BYOL_REGULAR_WSP'),
    Type.Literal('BYOL_REGULAR_BYOP'),
    Type.Literal('BYOL_GRAPHICS_G4DN_BYOP'),
  ],
  { ref: 'WorkspaceImageIngestionProcess' },
)

export type WorkspaceImageIngestionProcess = Static<typeof WorkspaceImageIngestionProcessSchema>

export const ApplicationSchema = Type.Union(
  [Type.Literal('Microsoft_Office_2016'), Type.Literal('Microsoft_Office_2019')],
  { ref: 'Application' },
)

export type Application = Static<typeof ApplicationSchema>

export const ApplicationListSchema = Type.Array(ApplicationSchema, {
  ref: 'ApplicationList',
  minItems: 1,
  maxItems: 5,
})

export type ApplicationList = Static<typeof ApplicationListSchema>

export const ImportWorkspaceImageRequestSchema = Type.Object(
  {
    Ec2ImageId: Type.Intersect([
      Ec2ImageIdSchema,
      Type.Any({ description: 'The identifier of the EC2 image.' }),
    ]),
    IngestionProcess: Type.Intersect([
      WorkspaceImageIngestionProcessSchema,
      Type.Any({
        description:
          '<p>The ingestion process to be used when importing the image, depending on which protocol you want to use for your BYOL Workspace image, either PCoIP, WorkSpaces Streaming Protocol (WSP), or bring your own protocol (BYOP). To use WSP, specify a value that ends in <code>_WSP</code>. To use PCoIP, specify a value that does not end in <code>_WSP</code>. To use BYOP, specify a value that ends in <code>_BYOP</code>.</p> <p>For non-GPU-enabled bundles (bundles other than Graphics or GraphicsPro), specify <code>BYOL_REGULAR</code>, <code>BYOL_REGULAR_WSP</code>, or <code>BYOL_REGULAR_BYOP</code>, depending on the protocol.</p> <note> <p>The <code>BYOL_REGULAR_BYOP</code> and <code>BYOL_GRAPHICS_G4DN_BYOP</code> values are only supported by Amazon WorkSpaces Core. Contact your account team to be allow-listed to use these values. For more information, see <a href="http://aws.amazon.com/workspaces/core/">Amazon WorkSpaces Core</a>.</p> </note>',
      }),
    ]),
    ImageName: Type.Intersect([
      WorkspaceImageNameSchema,
      Type.Any({ description: 'The name of the WorkSpace image.' }),
    ]),
    ImageDescription: Type.Intersect([
      WorkspaceImageDescriptionSchema,
      Type.Any({ description: 'The description of the WorkSpace image.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description: 'The tags. Each WorkSpaces resource can have a maximum of 50 tags.',
        }),
      ]),
    ),
    Applications: Type.Optional(
      Type.Intersect([
        ApplicationListSchema,
        Type.Any({
          description:
            '<p>If specified, the version of Microsoft Office to subscribe to. Valid only for Windows 10 BYOL images. For more information about subscribing to Office for BYOL images, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/byol-windows-images.html"> Bring Your Own Windows Desktop Licenses</a>.</p> <note> <p>Although this parameter is an array, only one item is allowed at this time.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'ImportWorkspaceImageRequest' },
)

export type ImportWorkspaceImageRequest = Static<typeof ImportWorkspaceImageRequestSchema>

export const DedicatedTenancyCidrRangeListSchema = Type.Array(
  DedicatedTenancyManagementCidrRangeSchema,
  { ref: 'DedicatedTenancyCidrRangeList' },
)

export type DedicatedTenancyCidrRangeList = Static<typeof DedicatedTenancyCidrRangeListSchema>

export const ListAvailableManagementCidrRangesResultSchema = Type.Object(
  {
    ManagementCidrRanges: Type.Optional(
      Type.Intersect([
        DedicatedTenancyCidrRangeListSchema,
        Type.Any({
          description: 'The list of available IP address ranges, specified as IPv4 CIDR blocks.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return. ',
        }),
      ]),
    ),
  },
  { ref: 'ListAvailableManagementCidrRangesResult' },
)

export type ListAvailableManagementCidrRangesResult = Static<
  typeof ListAvailableManagementCidrRangesResultSchema
>

export const ManagementCidrRangeConstraintSchema = Type.String({
  ref: 'ManagementCidrRangeConstraint',
  pattern:
    '^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])(\\/(3[0-2]|[1-2][0-9]|[0-9]))$',
})

export type ManagementCidrRangeConstraint = Static<typeof ManagementCidrRangeConstraintSchema>

export const ManagementCidrRangeMaxResultsSchema = Type.Integer({
  ref: 'ManagementCidrRangeMaxResults',
  minimum: 1,
  maximum: 5,
})

export type ManagementCidrRangeMaxResults = Static<typeof ManagementCidrRangeMaxResultsSchema>

export const ListAvailableManagementCidrRangesRequestSchema = Type.Object(
  {
    ManagementCidrRangeConstraint: Type.Intersect([
      ManagementCidrRangeConstraintSchema,
      Type.Any({
        description:
          'The IP address range to search. Specify an IP address range that is compatible with your network and in CIDR notation (that is, specify the range as an IPv4 CIDR block).',
      }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        ManagementCidrRangeMaxResultsSchema,
        Type.Any({ description: 'The maximum number of items to return.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListAvailableManagementCidrRangesRequest' },
)

export type ListAvailableManagementCidrRangesRequest = Static<
  typeof ListAvailableManagementCidrRangesRequestSchema
>

export const MigrateWorkspaceResultSchema = Type.Object(
  {
    SourceWorkspaceId: Type.Optional(
      Type.Intersect([
        WorkspaceIdSchema,
        Type.Any({
          description: 'The original identifier of the WorkSpace that is being migrated.',
        }),
      ]),
    ),
    TargetWorkspaceId: Type.Optional(
      Type.Intersect([
        WorkspaceIdSchema,
        Type.Any({
          description:
            'The new identifier of the WorkSpace that is being migrated. If the migration does not succeed, the target WorkSpace ID will not be used, and the WorkSpace will still have the original WorkSpace ID.',
        }),
      ]),
    ),
  },
  { ref: 'MigrateWorkspaceResult' },
)

export type MigrateWorkspaceResult = Static<typeof MigrateWorkspaceResultSchema>

export const MigrateWorkspaceRequestSchema = Type.Object(
  {
    SourceWorkspaceId: Type.Intersect([
      WorkspaceIdSchema,
      Type.Any({ description: 'The identifier of the WorkSpace to migrate from.' }),
    ]),
    BundleId: Type.Intersect([
      BundleIdSchema,
      Type.Any({
        description: 'The identifier of the target bundle type to migrate the WorkSpace to.',
      }),
    ]),
  },
  { ref: 'MigrateWorkspaceRequest' },
)

export type MigrateWorkspaceRequest = Static<typeof MigrateWorkspaceRequestSchema>

export const OperationInProgressExceptionSchema = Type.Any({ ref: 'OperationInProgressException' })

export type OperationInProgressException = Static<typeof OperationInProgressExceptionSchema>

export const ModifyAccountResultSchema = Type.Object({}, { ref: 'ModifyAccountResult' })

export type ModifyAccountResult = Static<typeof ModifyAccountResultSchema>

export const DedicatedTenancySupportEnumSchema = Type.Literal('ENABLED', {
  ref: 'DedicatedTenancySupportEnum',
})

export type DedicatedTenancySupportEnum = Static<typeof DedicatedTenancySupportEnumSchema>

export const ModifyAccountRequestSchema = Type.Object(
  {
    DedicatedTenancySupport: Type.Optional(
      Type.Intersect([
        DedicatedTenancySupportEnumSchema,
        Type.Any({ description: 'The status of BYOL.' }),
      ]),
    ),
    DedicatedTenancyManagementCidrRange: Type.Optional(
      Type.Intersect([
        DedicatedTenancyManagementCidrRangeSchema,
        Type.Any({
          description:
            'The IP address range, specified as an IPv4 CIDR block, for the management network interface. Specify an IP address range that is compatible with your network and in CIDR notation (that is, specify the range as an IPv4 CIDR block). The CIDR block size must be /16 (for example, 203.0.113.25/16). It must also be specified as available by the <code>ListAvailableManagementCidrRanges</code> operation.',
        }),
      ]),
    ),
  },
  { ref: 'ModifyAccountRequest' },
)

export type ModifyAccountRequest = Static<typeof ModifyAccountRequestSchema>

export const ModifyCertificateBasedAuthPropertiesResultSchema = Type.Object(
  {},
  { ref: 'ModifyCertificateBasedAuthPropertiesResult' },
)

export type ModifyCertificateBasedAuthPropertiesResult = Static<
  typeof ModifyCertificateBasedAuthPropertiesResultSchema
>

export const DeletableCertificateBasedAuthPropertySchema = Type.Literal(
  'CERTIFICATE_BASED_AUTH_PROPERTIES_CERTIFICATE_AUTHORITY_ARN',
  { ref: 'DeletableCertificateBasedAuthProperty' },
)

export type DeletableCertificateBasedAuthProperty = Static<
  typeof DeletableCertificateBasedAuthPropertySchema
>

export const DeletableCertificateBasedAuthPropertiesListSchema = Type.Array(
  DeletableCertificateBasedAuthPropertySchema,
  { ref: 'DeletableCertificateBasedAuthPropertiesList' },
)

export type DeletableCertificateBasedAuthPropertiesList = Static<
  typeof DeletableCertificateBasedAuthPropertiesListSchema
>

export const ModifyCertificateBasedAuthPropertiesRequestSchema = Type.Object(
  {
    ResourceId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({ description: 'The resource identifiers, in the form of directory IDs.' }),
    ]),
    CertificateBasedAuthProperties: Type.Optional(
      Type.Intersect([
        CertificateBasedAuthPropertiesSchema,
        Type.Any({ description: 'The properties of the certificate-based authentication.' }),
      ]),
    ),
    PropertiesToDelete: Type.Optional(
      Type.Intersect([
        DeletableCertificateBasedAuthPropertiesListSchema,
        Type.Any({
          description: 'The properties of the certificate-based authentication you want to delete.',
        }),
      ]),
    ),
  },
  { ref: 'ModifyCertificateBasedAuthPropertiesRequest' },
)

export type ModifyCertificateBasedAuthPropertiesRequest = Static<
  typeof ModifyCertificateBasedAuthPropertiesRequestSchema
>

export const ModifyClientPropertiesResultSchema = Type.Object(
  {},
  { ref: 'ModifyClientPropertiesResult' },
)

export type ModifyClientPropertiesResult = Static<typeof ModifyClientPropertiesResultSchema>

export const ModifyClientPropertiesRequestSchema = Type.Object(
  {
    ResourceId: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({ description: 'The resource identifiers, in the form of directory IDs.' }),
    ]),
    ClientProperties: Type.Intersect([
      ClientPropertiesSchema,
      Type.Any({ description: 'Information about the Amazon WorkSpaces client.' }),
    ]),
  },
  { ref: 'ModifyClientPropertiesRequest' },
)

export type ModifyClientPropertiesRequest = Static<typeof ModifyClientPropertiesRequestSchema>

export const ModifySamlPropertiesResultSchema = Type.Object(
  {},
  { ref: 'ModifySamlPropertiesResult' },
)

export type ModifySamlPropertiesResult = Static<typeof ModifySamlPropertiesResultSchema>

export const DeletableSamlPropertySchema = Type.Union(
  [
    Type.Literal('SAML_PROPERTIES_USER_ACCESS_URL'),
    Type.Literal('SAML_PROPERTIES_RELAY_STATE_PARAMETER_NAME'),
  ],
  { ref: 'DeletableSamlProperty' },
)

export type DeletableSamlProperty = Static<typeof DeletableSamlPropertySchema>

export const DeletableSamlPropertiesListSchema = Type.Array(DeletableSamlPropertySchema, {
  ref: 'DeletableSamlPropertiesList',
})

export type DeletableSamlPropertiesList = Static<typeof DeletableSamlPropertiesListSchema>

export const ModifySamlPropertiesRequestSchema = Type.Object(
  {
    ResourceId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({
        description: 'The directory identifier for which you want to configure SAML properties.',
      }),
    ]),
    SamlProperties: Type.Optional(
      Type.Intersect([
        SamlPropertiesSchema,
        Type.Any({ description: 'The properties for configuring SAML 2.0 authentication.' }),
      ]),
    ),
    PropertiesToDelete: Type.Optional(
      Type.Intersect([
        DeletableSamlPropertiesListSchema,
        Type.Any({
          description:
            '<p>The SAML properties to delete as part of your request.</p> <p>Specify one of the following options:</p> <ul> <li> <p> <code>SAML_PROPERTIES_USER_ACCESS_URL</code> to delete the user access URL.</p> </li> <li> <p> <code>SAML_PROPERTIES_RELAY_STATE_PARAMETER_NAME</code> to delete the relay state parameter name.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'ModifySamlPropertiesRequest' },
)

export type ModifySamlPropertiesRequest = Static<typeof ModifySamlPropertiesRequestSchema>

export const ModifySelfservicePermissionsResultSchema = Type.Object(
  {},
  { ref: 'ModifySelfservicePermissionsResult' },
)

export type ModifySelfservicePermissionsResult = Static<
  typeof ModifySelfservicePermissionsResultSchema
>

export const ModifySelfservicePermissionsRequestSchema = Type.Object(
  {
    ResourceId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({ description: 'The identifier of the directory.' }),
    ]),
    SelfservicePermissions: Type.Intersect([
      SelfservicePermissionsSchema,
      Type.Any({ description: 'The permissions to enable or disable self-service capabilities.' }),
    ]),
  },
  { ref: 'ModifySelfservicePermissionsRequest' },
)

export type ModifySelfservicePermissionsRequest = Static<
  typeof ModifySelfservicePermissionsRequestSchema
>

export const ModifyWorkspaceAccessPropertiesResultSchema = Type.Object(
  {},
  { ref: 'ModifyWorkspaceAccessPropertiesResult' },
)

export type ModifyWorkspaceAccessPropertiesResult = Static<
  typeof ModifyWorkspaceAccessPropertiesResultSchema
>

export const ModifyWorkspaceAccessPropertiesRequestSchema = Type.Object(
  {
    ResourceId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({ description: 'The identifier of the directory.' }),
    ]),
    WorkspaceAccessProperties: Type.Intersect([
      WorkspaceAccessPropertiesSchema,
      Type.Any({
        description: 'The device types and operating systems to enable or disable for access.',
      }),
    ]),
  },
  { ref: 'ModifyWorkspaceAccessPropertiesRequest' },
)

export type ModifyWorkspaceAccessPropertiesRequest = Static<
  typeof ModifyWorkspaceAccessPropertiesRequestSchema
>

export const ModifyWorkspaceCreationPropertiesResultSchema = Type.Object(
  {},
  { ref: 'ModifyWorkspaceCreationPropertiesResult' },
)

export type ModifyWorkspaceCreationPropertiesResult = Static<
  typeof ModifyWorkspaceCreationPropertiesResultSchema
>

export const WorkspaceCreationPropertiesSchema = Type.Object(
  {
    EnableWorkDocs: Type.Optional(
      Type.Intersect([
        BooleanObjectSchema,
        Type.Any({
          description:
            '<p>Indicates whether Amazon WorkDocs is enabled for your WorkSpaces.</p> <note> <p>If WorkDocs is already enabled for a WorkSpaces directory and you disable it, new WorkSpaces launched in the directory will not have WorkDocs enabled. However, WorkDocs remains enabled for any existing WorkSpaces, unless you either disable users\' access to WorkDocs or you delete the WorkDocs site. To disable users\' access to WorkDocs, see <a href="https://docs.aws.amazon.com/workdocs/latest/adminguide/inactive-user.html">Disabling Users</a> in the <i>Amazon WorkDocs Administration Guide</i>. To delete a WorkDocs site, see <a href="https://docs.aws.amazon.com/workdocs/latest/adminguide/manage-sites.html">Deleting a Site</a> in the <i>Amazon WorkDocs Administration Guide</i>.</p> <p>If you enable WorkDocs on a directory that already has existing WorkSpaces, the existing WorkSpaces and any new WorkSpaces that are launched in the directory will have WorkDocs enabled.</p> </note>',
        }),
      ]),
    ),
    EnableInternetAccess: Type.Optional(
      Type.Intersect([
        BooleanObjectSchema,
        Type.Any({
          description: 'Indicates whether internet access is enabled for your WorkSpaces.',
        }),
      ]),
    ),
    DefaultOu: Type.Optional(
      Type.Intersect([
        DefaultOuSchema,
        Type.Any({
          description:
            '<p>The default organizational unit (OU) for your WorkSpaces directories. This string must be the full Lightweight Directory Access Protocol (LDAP) distinguished name for the target domain and OU. It must be in the form <code>"OU=<i>value</i>,DC=<i>value</i>,DC=<i>value</i>"</code>, where <i>value</i> is any string of characters, and the number of domain components (DCs) is two or more. For example, <code>OU=WorkSpaces_machines,DC=machines,DC=example,DC=com</code>. </p> <important> <ul> <li> <p>To avoid errors, certain characters in the distinguished name must be escaped. For more information, see <a href="https://docs.microsoft.com/previous-versions/windows/desktop/ldap/distinguished-names"> Distinguished Names</a> in the Microsoft documentation.</p> </li> <li> <p>The API doesn\'t validate whether the OU exists.</p> </li> </ul> </important>',
        }),
      ]),
    ),
    CustomSecurityGroupId: Type.Optional(
      Type.Intersect([
        SecurityGroupIdSchema,
        Type.Any({ description: 'The identifier of your custom security group.' }),
      ]),
    ),
    UserEnabledAsLocalAdministrator: Type.Optional(
      Type.Intersect([
        BooleanObjectSchema,
        Type.Any({
          description: 'Indicates whether users are local administrators of their WorkSpaces.',
        }),
      ]),
    ),
    EnableMaintenanceMode: Type.Optional(
      Type.Intersect([
        BooleanObjectSchema,
        Type.Any({
          description:
            'Indicates whether maintenance mode is enabled for your WorkSpaces. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/workspace-maintenance.html">WorkSpace Maintenance</a>. ',
        }),
      ]),
    ),
  },
  {
    ref: 'WorkspaceCreationProperties',
    description:
      'Describes the default properties that are used for creating WorkSpaces. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/update-directory-details.html">Update Directory Details for Your WorkSpaces</a>. ',
  },
)

export type WorkspaceCreationProperties = Static<typeof WorkspaceCreationPropertiesSchema>

export const ModifyWorkspaceCreationPropertiesRequestSchema = Type.Object(
  {
    ResourceId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({ description: 'The identifier of the directory.' }),
    ]),
    WorkspaceCreationProperties: Type.Intersect([
      WorkspaceCreationPropertiesSchema,
      Type.Any({ description: 'The default properties for creating WorkSpaces.' }),
    ]),
  },
  { ref: 'ModifyWorkspaceCreationPropertiesRequest' },
)

export type ModifyWorkspaceCreationPropertiesRequest = Static<
  typeof ModifyWorkspaceCreationPropertiesRequestSchema
>

export const ModifyWorkspacePropertiesResultSchema = Type.Object(
  {},
  { ref: 'ModifyWorkspacePropertiesResult' },
)

export type ModifyWorkspacePropertiesResult = Static<typeof ModifyWorkspacePropertiesResultSchema>

export const ModifyWorkspacePropertiesRequestSchema = Type.Object(
  {
    WorkspaceId: Type.Intersect([
      WorkspaceIdSchema,
      Type.Any({ description: 'The identifier of the WorkSpace.' }),
    ]),
    WorkspaceProperties: Type.Intersect([
      WorkspacePropertiesSchema,
      Type.Any({ description: 'The properties of the WorkSpace.' }),
    ]),
  },
  { ref: 'ModifyWorkspacePropertiesRequest' },
)

export type ModifyWorkspacePropertiesRequest = Static<typeof ModifyWorkspacePropertiesRequestSchema>

export const UnsupportedWorkspaceConfigurationExceptionSchema = Type.Any({
  ref: 'UnsupportedWorkspaceConfigurationException',
})

export type UnsupportedWorkspaceConfigurationException = Static<
  typeof UnsupportedWorkspaceConfigurationExceptionSchema
>

export const ModifyWorkspaceStateResultSchema = Type.Object(
  {},
  { ref: 'ModifyWorkspaceStateResult' },
)

export type ModifyWorkspaceStateResult = Static<typeof ModifyWorkspaceStateResultSchema>

export const TargetWorkspaceStateSchema = Type.Union(
  [Type.Literal('AVAILABLE'), Type.Literal('ADMIN_MAINTENANCE')],
  { ref: 'TargetWorkspaceState' },
)

export type TargetWorkspaceState = Static<typeof TargetWorkspaceStateSchema>

export const ModifyWorkspaceStateRequestSchema = Type.Object(
  {
    WorkspaceId: Type.Intersect([
      WorkspaceIdSchema,
      Type.Any({ description: 'The identifier of the WorkSpace.' }),
    ]),
    WorkspaceState: Type.Intersect([
      TargetWorkspaceStateSchema,
      Type.Any({ description: 'The WorkSpace state.' }),
    ]),
  },
  { ref: 'ModifyWorkspaceStateRequest' },
)

export type ModifyWorkspaceStateRequest = Static<typeof ModifyWorkspaceStateRequestSchema>

export const FailedWorkspaceChangeRequestSchema = Type.Object(
  {
    WorkspaceId: Type.Optional(
      Type.Intersect([
        WorkspaceIdSchema,
        Type.Any({ description: 'The identifier of the WorkSpace.' }),
      ]),
    ),
    ErrorCode: Type.Optional(
      Type.Intersect([
        ErrorTypeSchema,
        Type.Any({
          description: 'The error code that is returned if the WorkSpace cannot be rebooted.',
        }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({
          description:
            'The text of the error message that is returned if the WorkSpace cannot be rebooted.',
        }),
      ]),
    ),
  },
  {
    ref: 'FailedWorkspaceChangeRequest',
    description:
      'Describes a WorkSpace that could not be rebooted. (<a>RebootWorkspaces</a>), rebuilt (<a>RebuildWorkspaces</a>), restored (<a>RestoreWorkspace</a>), terminated (<a>TerminateWorkspaces</a>), started (<a>StartWorkspaces</a>), or stopped (<a>StopWorkspaces</a>).',
  },
)

export type FailedWorkspaceChangeRequest = Static<typeof FailedWorkspaceChangeRequestSchema>

export const FailedRebootWorkspaceRequestsSchema = Type.Array(FailedWorkspaceChangeRequestSchema, {
  ref: 'FailedRebootWorkspaceRequests',
})

export type FailedRebootWorkspaceRequests = Static<typeof FailedRebootWorkspaceRequestsSchema>

export const RebootWorkspacesResultSchema = Type.Object(
  {
    FailedRequests: Type.Optional(
      Type.Intersect([
        FailedRebootWorkspaceRequestsSchema,
        Type.Any({ description: 'Information about the WorkSpaces that could not be rebooted.' }),
      ]),
    ),
  },
  { ref: 'RebootWorkspacesResult' },
)

export type RebootWorkspacesResult = Static<typeof RebootWorkspacesResultSchema>

export const RebootRequestSchema = Type.Object(
  {
    WorkspaceId: Type.Intersect([
      WorkspaceIdSchema,
      Type.Any({ description: 'The identifier of the WorkSpace.' }),
    ]),
  },
  { ref: 'RebootRequest', description: 'Describes the information used to reboot a WorkSpace.' },
)

export type RebootRequest = Static<typeof RebootRequestSchema>

export const RebootWorkspaceRequestsSchema = Type.Array(RebootRequestSchema, {
  ref: 'RebootWorkspaceRequests',
  minItems: 1,
  maxItems: 25,
})

export type RebootWorkspaceRequests = Static<typeof RebootWorkspaceRequestsSchema>

export const RebootWorkspacesRequestSchema = Type.Object(
  {
    RebootWorkspaceRequests: Type.Intersect([
      RebootWorkspaceRequestsSchema,
      Type.Any({ description: 'The WorkSpaces to reboot. You can specify up to 25 WorkSpaces.' }),
    ]),
  },
  { ref: 'RebootWorkspacesRequest' },
)

export type RebootWorkspacesRequest = Static<typeof RebootWorkspacesRequestSchema>

export const FailedRebuildWorkspaceRequestsSchema = Type.Array(FailedWorkspaceChangeRequestSchema, {
  ref: 'FailedRebuildWorkspaceRequests',
})

export type FailedRebuildWorkspaceRequests = Static<typeof FailedRebuildWorkspaceRequestsSchema>

export const RebuildWorkspacesResultSchema = Type.Object(
  {
    FailedRequests: Type.Optional(
      Type.Intersect([
        FailedRebuildWorkspaceRequestsSchema,
        Type.Any({ description: 'Information about the WorkSpace that could not be rebuilt.' }),
      ]),
    ),
  },
  { ref: 'RebuildWorkspacesResult' },
)

export type RebuildWorkspacesResult = Static<typeof RebuildWorkspacesResultSchema>

export const RebuildRequestSchema = Type.Object(
  {
    WorkspaceId: Type.Intersect([
      WorkspaceIdSchema,
      Type.Any({ description: 'The identifier of the WorkSpace.' }),
    ]),
  },
  { ref: 'RebuildRequest', description: 'Describes the information used to rebuild a WorkSpace.' },
)

export type RebuildRequest = Static<typeof RebuildRequestSchema>

export const RebuildWorkspaceRequestsSchema = Type.Array(RebuildRequestSchema, {
  ref: 'RebuildWorkspaceRequests',
  minItems: 1,
  maxItems: 1,
})

export type RebuildWorkspaceRequests = Static<typeof RebuildWorkspaceRequestsSchema>

export const RebuildWorkspacesRequestSchema = Type.Object(
  {
    RebuildWorkspaceRequests: Type.Intersect([
      RebuildWorkspaceRequestsSchema,
      Type.Any({ description: 'The WorkSpace to rebuild. You can specify a single WorkSpace.' }),
    ]),
  },
  { ref: 'RebuildWorkspacesRequest' },
)

export type RebuildWorkspacesRequest = Static<typeof RebuildWorkspacesRequestSchema>

export const RegisterWorkspaceDirectoryResultSchema = Type.Object(
  {},
  { ref: 'RegisterWorkspaceDirectoryResult' },
)

export type RegisterWorkspaceDirectoryResult = Static<typeof RegisterWorkspaceDirectoryResultSchema>

export const RegisterWorkspaceDirectoryRequestSchema = Type.Object(
  {
    DirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({
        description:
          'The identifier of the directory. You cannot register a directory if it does not have a status of Active. If the directory does not have a status of Active, you will receive an InvalidResourceStateException error. If you have already registered the maximum number of directories that you can register with Amazon WorkSpaces, you will receive a ResourceLimitExceededException error. Deregister directories that you are not using for WorkSpaces, and try again.',
      }),
    ]),
    SubnetIds: Type.Optional(
      Type.Intersect([
        SubnetIdsSchema,
        Type.Any({
          description:
            'The identifiers of the subnets for your virtual private cloud (VPC). Make sure that the subnets are in supported Availability Zones. The subnets must also be in separate Availability Zones. If these conditions are not met, you will receive an OperationNotSupportedException error.',
        }),
      ]),
    ),
    EnableWorkDocs: Type.Intersect([
      BooleanObjectSchema,
      Type.Any({
        description:
          'Indicates whether Amazon WorkDocs is enabled or disabled. If you have enabled this parameter and WorkDocs is not available in the Region, you will receive an OperationNotSupportedException error. Set <code>EnableWorkDocs</code> to disabled, and try again.',
      }),
    ]),
    EnableSelfService: Type.Optional(
      Type.Intersect([
        BooleanObjectSchema,
        Type.Any({
          description: 'Indicates whether self-service capabilities are enabled or disabled.',
        }),
      ]),
    ),
    Tenancy: Type.Optional(
      Type.Intersect([
        TenancySchema,
        Type.Any({
          description:
            'Indicates whether your WorkSpace directory is dedicated or shared. To use Bring Your Own License (BYOL) images, this value must be set to <code>DEDICATED</code> and your Amazon Web Services account must be enabled for BYOL. If your account has not been enabled for BYOL, you will receive an InvalidParameterValuesException error. For more information about BYOL images, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/byol-windows-images.html">Bring Your Own Windows Desktop Images</a>.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags associated with the directory.' }),
      ]),
    ),
  },
  { ref: 'RegisterWorkspaceDirectoryRequest' },
)

export type RegisterWorkspaceDirectoryRequest = Static<
  typeof RegisterWorkspaceDirectoryRequestSchema
>

export const WorkspacesDefaultRoleNotFoundExceptionSchema = Type.Any({
  ref: 'WorkspacesDefaultRoleNotFoundException',
})

export type WorkspacesDefaultRoleNotFoundException = Static<
  typeof WorkspacesDefaultRoleNotFoundExceptionSchema
>

export const UnsupportedNetworkConfigurationExceptionSchema = Type.Any({
  ref: 'UnsupportedNetworkConfigurationException',
})

export type UnsupportedNetworkConfigurationException = Static<
  typeof UnsupportedNetworkConfigurationExceptionSchema
>

export const RestoreWorkspaceResultSchema = Type.Object({}, { ref: 'RestoreWorkspaceResult' })

export type RestoreWorkspaceResult = Static<typeof RestoreWorkspaceResultSchema>

export const RestoreWorkspaceRequestSchema = Type.Object(
  {
    WorkspaceId: Type.Intersect([
      WorkspaceIdSchema,
      Type.Any({ description: 'The identifier of the WorkSpace.' }),
    ]),
  },
  { ref: 'RestoreWorkspaceRequest' },
)

export type RestoreWorkspaceRequest = Static<typeof RestoreWorkspaceRequestSchema>

export const RevokeIpRulesResultSchema = Type.Object({}, { ref: 'RevokeIpRulesResult' })

export type RevokeIpRulesResult = Static<typeof RevokeIpRulesResultSchema>

export const IpRevokedRuleListSchema = Type.Array(IpRuleSchema, { ref: 'IpRevokedRuleList' })

export type IpRevokedRuleList = Static<typeof IpRevokedRuleListSchema>

export const RevokeIpRulesRequestSchema = Type.Object(
  {
    GroupId: Type.Intersect([
      IpGroupIdSchema,
      Type.Any({ description: 'The identifier of the group.' }),
    ]),
    UserRules: Type.Intersect([
      IpRevokedRuleListSchema,
      Type.Any({ description: 'The rules to remove from the group.' }),
    ]),
  },
  { ref: 'RevokeIpRulesRequest' },
)

export type RevokeIpRulesRequest = Static<typeof RevokeIpRulesRequestSchema>

export const FailedStartWorkspaceRequestsSchema = Type.Array(FailedWorkspaceChangeRequestSchema, {
  ref: 'FailedStartWorkspaceRequests',
})

export type FailedStartWorkspaceRequests = Static<typeof FailedStartWorkspaceRequestsSchema>

export const StartWorkspacesResultSchema = Type.Object(
  {
    FailedRequests: Type.Optional(
      Type.Intersect([
        FailedStartWorkspaceRequestsSchema,
        Type.Any({ description: 'Information about the WorkSpaces that could not be started.' }),
      ]),
    ),
  },
  { ref: 'StartWorkspacesResult' },
)

export type StartWorkspacesResult = Static<typeof StartWorkspacesResultSchema>

export const StartRequestSchema = Type.Object(
  {
    WorkspaceId: Type.Optional(
      Type.Intersect([
        WorkspaceIdSchema,
        Type.Any({ description: 'The identifier of the WorkSpace.' }),
      ]),
    ),
  },
  { ref: 'StartRequest', description: 'Information used to start a WorkSpace.' },
)

export type StartRequest = Static<typeof StartRequestSchema>

export const StartWorkspaceRequestsSchema = Type.Array(StartRequestSchema, {
  ref: 'StartWorkspaceRequests',
  minItems: 1,
  maxItems: 25,
})

export type StartWorkspaceRequests = Static<typeof StartWorkspaceRequestsSchema>

export const StartWorkspacesRequestSchema = Type.Object(
  {
    StartWorkspaceRequests: Type.Intersect([
      StartWorkspaceRequestsSchema,
      Type.Any({ description: 'The WorkSpaces to start. You can specify up to 25 WorkSpaces.' }),
    ]),
  },
  { ref: 'StartWorkspacesRequest' },
)

export type StartWorkspacesRequest = Static<typeof StartWorkspacesRequestSchema>

export const FailedStopWorkspaceRequestsSchema = Type.Array(FailedWorkspaceChangeRequestSchema, {
  ref: 'FailedStopWorkspaceRequests',
})

export type FailedStopWorkspaceRequests = Static<typeof FailedStopWorkspaceRequestsSchema>

export const StopWorkspacesResultSchema = Type.Object(
  {
    FailedRequests: Type.Optional(
      Type.Intersect([
        FailedStopWorkspaceRequestsSchema,
        Type.Any({ description: 'Information about the WorkSpaces that could not be stopped.' }),
      ]),
    ),
  },
  { ref: 'StopWorkspacesResult' },
)

export type StopWorkspacesResult = Static<typeof StopWorkspacesResultSchema>

export const StopRequestSchema = Type.Object(
  {
    WorkspaceId: Type.Optional(
      Type.Intersect([
        WorkspaceIdSchema,
        Type.Any({ description: 'The identifier of the WorkSpace.' }),
      ]),
    ),
  },
  { ref: 'StopRequest', description: 'Describes the information used to stop a WorkSpace.' },
)

export type StopRequest = Static<typeof StopRequestSchema>

export const StopWorkspaceRequestsSchema = Type.Array(StopRequestSchema, {
  ref: 'StopWorkspaceRequests',
  minItems: 1,
  maxItems: 25,
})

export type StopWorkspaceRequests = Static<typeof StopWorkspaceRequestsSchema>

export const StopWorkspacesRequestSchema = Type.Object(
  {
    StopWorkspaceRequests: Type.Intersect([
      StopWorkspaceRequestsSchema,
      Type.Any({ description: 'The WorkSpaces to stop. You can specify up to 25 WorkSpaces.' }),
    ]),
  },
  { ref: 'StopWorkspacesRequest' },
)

export type StopWorkspacesRequest = Static<typeof StopWorkspacesRequestSchema>

export const FailedTerminateWorkspaceRequestsSchema = Type.Array(
  FailedWorkspaceChangeRequestSchema,
  { ref: 'FailedTerminateWorkspaceRequests' },
)

export type FailedTerminateWorkspaceRequests = Static<typeof FailedTerminateWorkspaceRequestsSchema>

export const TerminateWorkspacesResultSchema = Type.Object(
  {
    FailedRequests: Type.Optional(
      Type.Intersect([
        FailedTerminateWorkspaceRequestsSchema,
        Type.Any({ description: 'Information about the WorkSpaces that could not be terminated.' }),
      ]),
    ),
  },
  { ref: 'TerminateWorkspacesResult' },
)

export type TerminateWorkspacesResult = Static<typeof TerminateWorkspacesResultSchema>

export const TerminateRequestSchema = Type.Object(
  {
    WorkspaceId: Type.Intersect([
      WorkspaceIdSchema,
      Type.Any({ description: 'The identifier of the WorkSpace.' }),
    ]),
  },
  {
    ref: 'TerminateRequest',
    description: 'Describes the information used to terminate a WorkSpace.',
  },
)

export type TerminateRequest = Static<typeof TerminateRequestSchema>

export const TerminateWorkspaceRequestsSchema = Type.Array(TerminateRequestSchema, {
  ref: 'TerminateWorkspaceRequests',
  minItems: 1,
  maxItems: 25,
})

export type TerminateWorkspaceRequests = Static<typeof TerminateWorkspaceRequestsSchema>

export const TerminateWorkspacesRequestSchema = Type.Object(
  {
    TerminateWorkspaceRequests: Type.Intersect([
      TerminateWorkspaceRequestsSchema,
      Type.Any({
        description: 'The WorkSpaces to terminate. You can specify up to 25 WorkSpaces.',
      }),
    ]),
  },
  { ref: 'TerminateWorkspacesRequest' },
)

export type TerminateWorkspacesRequest = Static<typeof TerminateWorkspacesRequestSchema>

export const UpdateConnectClientAddInResultSchema = Type.Object(
  {},
  { ref: 'UpdateConnectClientAddInResult' },
)

export type UpdateConnectClientAddInResult = Static<typeof UpdateConnectClientAddInResultSchema>

export const UpdateConnectClientAddInRequestSchema = Type.Object(
  {
    AddInId: Type.Intersect([
      AmazonUuidSchema,
      Type.Any({ description: 'The identifier of the client add-in to update.' }),
    ]),
    ResourceId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({
        description: 'The directory identifier for which the client add-in is configured.',
      }),
    ]),
    Name: Type.Optional(
      Type.Intersect([
        AddInNameSchema,
        Type.Any({ description: 'The name of the client add-in.' }),
      ]),
    ),
    URL: Type.Optional(
      Type.Intersect([
        AddInUrlSchema,
        Type.Any({ description: 'The endpoint URL of the Amazon Connect client add-in.' }),
      ]),
    ),
  },
  { ref: 'UpdateConnectClientAddInRequest' },
)

export type UpdateConnectClientAddInRequest = Static<typeof UpdateConnectClientAddInRequestSchema>

export const UpdateConnectionAliasPermissionResultSchema = Type.Object(
  {},
  { ref: 'UpdateConnectionAliasPermissionResult' },
)

export type UpdateConnectionAliasPermissionResult = Static<
  typeof UpdateConnectionAliasPermissionResultSchema
>

export const UpdateConnectionAliasPermissionRequestSchema = Type.Object(
  {
    AliasId: Type.Intersect([
      ConnectionAliasIdSchema,
      Type.Any({
        description:
          'The identifier of the connection alias that you want to update permissions for.',
      }),
    ]),
    ConnectionAliasPermission: Type.Intersect([
      ConnectionAliasPermissionSchema,
      Type.Any({
        description:
          'Indicates whether to share or unshare the connection alias with the specified Amazon Web Services account.',
      }),
    ]),
  },
  { ref: 'UpdateConnectionAliasPermissionRequest' },
)

export type UpdateConnectionAliasPermissionRequest = Static<
  typeof UpdateConnectionAliasPermissionRequestSchema
>

export const UpdateRulesOfIpGroupResultSchema = Type.Object(
  {},
  { ref: 'UpdateRulesOfIpGroupResult' },
)

export type UpdateRulesOfIpGroupResult = Static<typeof UpdateRulesOfIpGroupResultSchema>

export const UpdateRulesOfIpGroupRequestSchema = Type.Object(
  {
    GroupId: Type.Intersect([
      IpGroupIdSchema,
      Type.Any({ description: 'The identifier of the group.' }),
    ]),
    UserRules: Type.Intersect([IpRuleListSchema, Type.Any({ description: 'One or more rules.' })]),
  },
  { ref: 'UpdateRulesOfIpGroupRequest' },
)

export type UpdateRulesOfIpGroupRequest = Static<typeof UpdateRulesOfIpGroupRequestSchema>

export const UpdateWorkspaceBundleResultSchema = Type.Object(
  {},
  { ref: 'UpdateWorkspaceBundleResult' },
)

export type UpdateWorkspaceBundleResult = Static<typeof UpdateWorkspaceBundleResultSchema>

export const UpdateWorkspaceBundleRequestSchema = Type.Object(
  {
    BundleId: Type.Optional(
      Type.Intersect([BundleIdSchema, Type.Any({ description: 'The identifier of the bundle.' })]),
    ),
    ImageId: Type.Optional(
      Type.Intersect([
        WorkspaceImageIdSchema,
        Type.Any({ description: 'The identifier of the image.' }),
      ]),
    ),
  },
  { ref: 'UpdateWorkspaceBundleRequest' },
)

export type UpdateWorkspaceBundleRequest = Static<typeof UpdateWorkspaceBundleRequestSchema>

export const UpdateWorkspaceImagePermissionResultSchema = Type.Object(
  {},
  { ref: 'UpdateWorkspaceImagePermissionResult' },
)

export type UpdateWorkspaceImagePermissionResult = Static<
  typeof UpdateWorkspaceImagePermissionResultSchema
>

export const UpdateWorkspaceImagePermissionRequestSchema = Type.Object(
  {
    ImageId: Type.Intersect([
      WorkspaceImageIdSchema,
      Type.Any({ description: 'The identifier of the image.' }),
    ]),
    AllowCopyImage: Type.Intersect([
      BooleanObjectSchema,
      Type.Any({
        description:
          'The permission to copy the image. This permission can be revoked only after an image has been shared.',
      }),
    ]),
    SharedAccountId: Type.Intersect([
      AwsAccountSchema,
      Type.Any({
        description:
          '<p>The identifier of the Amazon Web Services account to share or unshare the image with.</p> <important> <p>Before sharing the image, confirm that you are sharing to the correct Amazon Web Services account ID.</p> </important>',
      }),
    ]),
  },
  { ref: 'UpdateWorkspaceImagePermissionRequest' },
)

export type UpdateWorkspaceImagePermissionRequest = Static<
  typeof UpdateWorkspaceImagePermissionRequestSchema
>

export const ClientLocaleSchema = Type.String({
  ref: 'ClientLocale',
  pattern: '^[a-z]{2}_[A-Z]{2}$',
  minLength: 5,
  maxLength: 5,
})

export type ClientLocale = Static<typeof ClientLocaleSchema>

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
