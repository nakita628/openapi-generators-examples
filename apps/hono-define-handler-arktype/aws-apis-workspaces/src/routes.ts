import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ConnectionIdentifierSchema = type('string')
  .and(/^[a-zA-Z0-9]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))

export type ConnectionIdentifier = typeof ConnectionIdentifierSchema.infer

export const AssociateConnectionAliasResultSchema = type({
  'ConnectionIdentifier?': type(ConnectionIdentifierSchema).and(
    type('unknown').describe(
      "The identifier of the connection alias association. You use the connection identifier in the DNS TXT record when you're configuring your DNS routing policies. ",
    ),
  ),
})

export type AssociateConnectionAliasResult = typeof AssociateConnectionAliasResultSchema.infer

export const ConnectionAliasIdSchema = type('string')
  .and(/^wsca-[0-9a-z]{8,63}$/)
  .narrow((data, ctx) => [...data].length >= 13 || ctx.mustBe('at least 13 characters'))
  .narrow((data, ctx) => [...data].length <= 68 || ctx.mustBe('at most 68 characters'))

export type ConnectionAliasId = typeof ConnectionAliasIdSchema.infer

export const NonEmptyStringSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type NonEmptyString = typeof NonEmptyStringSchema.infer

export const AssociateConnectionAliasRequestSchema = type({
  AliasId: type(ConnectionAliasIdSchema).and(
    type('unknown').describe('The identifier of the connection alias.'),
  ),
  ResourceId: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The identifier of the directory to associate the connection alias with.',
    ),
  ),
})

export type AssociateConnectionAliasRequest = typeof AssociateConnectionAliasRequestSchema.infer

export const ResourceAssociatedExceptionSchema = type('unknown')

export type ResourceAssociatedException = typeof ResourceAssociatedExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const InvalidParameterValuesExceptionSchema = type('unknown')

export type InvalidParameterValuesException = typeof InvalidParameterValuesExceptionSchema.infer

export const InvalidResourceStateExceptionSchema = type('unknown')

export type InvalidResourceStateException = typeof InvalidResourceStateExceptionSchema.infer

export const OperationNotSupportedExceptionSchema = type('unknown')

export type OperationNotSupportedException = typeof OperationNotSupportedExceptionSchema.infer

export const AssociateIpGroupsResultSchema = type({})

export type AssociateIpGroupsResult = typeof AssociateIpGroupsResultSchema.infer

export const DirectoryIdSchema = type('string')
  .and(/^d-[0-9a-f]{8,63}$/)
  .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
  .narrow((data, ctx) => [...data].length <= 65 || ctx.mustBe('at most 65 characters'))

export type DirectoryId = typeof DirectoryIdSchema.infer

export const IpGroupIdSchema = type('string').and(/wsipg-[0-9a-z]{8,63}$/)

export type IpGroupId = typeof IpGroupIdSchema.infer

export const IpGroupIdListSchema = type(IpGroupIdSchema).array()

export type IpGroupIdList = typeof IpGroupIdListSchema.infer

export const AssociateIpGroupsRequestSchema = type({
  DirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe('The identifier of the directory.'),
  ),
  GroupIds: type(IpGroupIdListSchema).and(
    type('unknown').describe('The identifiers of one or more IP access control groups.'),
  ),
})

export type AssociateIpGroupsRequest = typeof AssociateIpGroupsRequestSchema.infer

export const ResourceLimitExceededExceptionSchema = type('unknown')

export type ResourceLimitExceededException = typeof ResourceLimitExceededExceptionSchema.infer

export const AuthorizeIpRulesResultSchema = type({})

export type AuthorizeIpRulesResult = typeof AuthorizeIpRulesResultSchema.infer

export const IpRuleSchema = type('string')

export type IpRule = typeof IpRuleSchema.infer

export const IpRuleDescSchema = type('string')

export type IpRuleDesc = typeof IpRuleDescSchema.infer

export const IpRuleItemSchema = type({
  'ipRule?': type(IpRuleSchema).and(
    type('unknown').describe('The IP address range, in CIDR notation.'),
  ),
  'ruleDesc?': type(IpRuleDescSchema).and(type('unknown').describe('The description.')),
}).describe('Describes a rule for an IP access control group.')

export type IpRuleItem = typeof IpRuleItemSchema.infer

export const IpRuleListSchema = type(IpRuleItemSchema).array()

export type IpRuleList = typeof IpRuleListSchema.infer

export const AuthorizeIpRulesRequestSchema = type({
  GroupId: type(IpGroupIdSchema).and(type('unknown').describe('The identifier of the group.')),
  UserRules: type(IpRuleListSchema).and(type('unknown').describe('The rules to add to the group.')),
})

export type AuthorizeIpRulesRequest = typeof AuthorizeIpRulesRequestSchema.infer

export const WorkspaceImageIdSchema = type('string').and(/wsi-[0-9a-z]{9,63}$/)

export type WorkspaceImageId = typeof WorkspaceImageIdSchema.infer

export const CopyWorkspaceImageResultSchema = type({
  'ImageId?': type(WorkspaceImageIdSchema).and(
    type('unknown').describe('The identifier of the image.'),
  ),
})

export type CopyWorkspaceImageResult = typeof CopyWorkspaceImageResultSchema.infer

export const WorkspaceImageNameSchema = type('string')
  .and(/^[a-zA-Z0-9_.\/()\\-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type WorkspaceImageName = typeof WorkspaceImageNameSchema.infer

export const WorkspaceImageDescriptionSchema = type('string')
  .and(/^[a-zA-Z0-9_.\/() -]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type WorkspaceImageDescription = typeof WorkspaceImageDescriptionSchema.infer

export const RegionSchema = type('string')
  .and(/^[-0-9a-z]{1,31}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 31 || ctx.mustBe('at most 31 characters'))

export type Region = typeof RegionSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(type('unknown').describe('The key of the tag.')),
  'Value?': type(TagValueSchema).and(type('unknown').describe('The value of the tag.')),
}).describe('Describes a tag.')

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(TagSchema).array()

export type TagList = typeof TagListSchema.infer

export const CopyWorkspaceImageRequestSchema = type({
  Name: type(WorkspaceImageNameSchema).and(type('unknown').describe('The name of the image.')),
  'Description?': type(WorkspaceImageDescriptionSchema).and(
    type('unknown').describe('A description of the image.'),
  ),
  SourceImageId: type(WorkspaceImageIdSchema).and(
    type('unknown').describe('The identifier of the source image.'),
  ),
  SourceRegion: type(RegionSchema).and(
    type('unknown').describe('The identifier of the source Region.'),
  ),
  'Tags?': type(TagListSchema).and(type('unknown').describe('The tags for the image.')),
})

export type CopyWorkspaceImageRequest = typeof CopyWorkspaceImageRequestSchema.infer

export const ResourceAlreadyExistsExceptionSchema = type('unknown')

export type ResourceAlreadyExistsException = typeof ResourceAlreadyExistsExceptionSchema.infer

export const ResourceUnavailableExceptionSchema = type('unknown')

export type ResourceUnavailableException = typeof ResourceUnavailableExceptionSchema.infer

export const AmazonUuidSchema = type('string')
  .and(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/)
  .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))

export type AmazonUuid = typeof AmazonUuidSchema.infer

export const CreateConnectClientAddInResultSchema = type({
  'AddInId?': type(AmazonUuidSchema).and(type('unknown').describe('The client add-in identifier.')),
})

export type CreateConnectClientAddInResult = typeof CreateConnectClientAddInResultSchema.infer

export const AddInNameSchema = type('string')
  .and(/^.*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type AddInName = typeof AddInNameSchema.infer

export const AddInUrlSchema = type('string')
  .and(/^(http|https)\:\/\/\S+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type AddInUrl = typeof AddInUrlSchema.infer

export const CreateConnectClientAddInRequestSchema = type({
  ResourceId: type(DirectoryIdSchema).and(
    type('unknown').describe('The directory identifier for which to configure the client add-in.'),
  ),
  Name: type(AddInNameSchema).and(type('unknown').describe('The name of the client add-in.')),
  URL: type(AddInUrlSchema).and(
    type('unknown').describe('The endpoint URL of the Amazon Connect client add-in.'),
  ),
})

export type CreateConnectClientAddInRequest = typeof CreateConnectClientAddInRequestSchema.infer

export const ResourceCreationFailedExceptionSchema = type('unknown')

export type ResourceCreationFailedException = typeof ResourceCreationFailedExceptionSchema.infer

export const CreateConnectionAliasResultSchema = type({
  'AliasId?': type(ConnectionAliasIdSchema).and(
    type('unknown').describe('The identifier of the connection alias.'),
  ),
})

export type CreateConnectionAliasResult = typeof CreateConnectionAliasResultSchema.infer

export const ConnectionStringSchema = type('string')
  .and(/^[.0-9a-zA-Z\-]{1,255}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type ConnectionString = typeof ConnectionStringSchema.infer

export const CreateConnectionAliasRequestSchema = type({
  ConnectionString: type(ConnectionStringSchema).and(
    type('unknown').describe(
      '<p>A connection string in the form of a fully qualified domain name (FQDN), such as <code>www.example.com</code>.</p> <important> <p>After you create a connection string, it is always associated to your Amazon Web Services account. You cannot recreate the same connection string with a different account, even if you delete all instances of it from the original account. The connection string is globally reserved for your account.</p> </important>',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The tags to associate with the connection alias.'),
  ),
})

export type CreateConnectionAliasRequest = typeof CreateConnectionAliasRequestSchema.infer

export const CreateIpGroupResultSchema = type({
  'GroupId?': type(IpGroupIdSchema).and(type('unknown').describe('The identifier of the group.')),
})

export type CreateIpGroupResult = typeof CreateIpGroupResultSchema.infer

export const IpGroupNameSchema = type('string')

export type IpGroupName = typeof IpGroupNameSchema.infer

export const IpGroupDescSchema = type('string')

export type IpGroupDesc = typeof IpGroupDescSchema.infer

export const CreateIpGroupRequestSchema = type({
  GroupName: type(IpGroupNameSchema).and(type('unknown').describe('The name of the group.')),
  'GroupDesc?': type(IpGroupDescSchema).and(
    type('unknown').describe('The description of the group.'),
  ),
  'UserRules?': type(IpRuleListSchema).and(
    type('unknown').describe('The rules to add to the group.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The tags. Each WorkSpaces resource can have a maximum of 50 tags.'),
  ),
})

export type CreateIpGroupRequest = typeof CreateIpGroupRequestSchema.infer

export const WorkspaceIdSchema = type('string').and(/^ws-[0-9a-z]{8,63}$/)

export type WorkspaceId = typeof WorkspaceIdSchema.infer

export const VolumeEncryptionKeySchema = type('string')

export type VolumeEncryptionKey = typeof VolumeEncryptionKeySchema.infer

export const StandbyWorkspaceSchema = type({
  PrimaryWorkspaceId: type(WorkspaceIdSchema).and(
    type('unknown').describe('The identifier of the standby WorkSpace.'),
  ),
  'VolumeEncryptionKey?': type(VolumeEncryptionKeySchema).and(
    type('unknown').describe('The volume encryption key of the standby WorkSpace.'),
  ),
  DirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe('The identifier of the directory for the standby WorkSpace.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The tags associated with the standby WorkSpace.'),
  ),
}).describe('Describes a standby WorkSpace.')

export type StandbyWorkspace = typeof StandbyWorkspaceSchema.infer

export const WorkspaceErrorCodeSchema = type('string')

export type WorkspaceErrorCode = typeof WorkspaceErrorCodeSchema.infer

export const DescriptionSchema = type('string')

export type Description = typeof DescriptionSchema.infer

export const FailedCreateStandbyWorkspacesRequestSchema = type({
  'StandbyWorkspaceRequest?': type(StandbyWorkspaceSchema).and(
    type('unknown').describe('Information about the standby WorkSpace that could not be created.'),
  ),
  'ErrorCode?': type(WorkspaceErrorCodeSchema).and(
    type('unknown').describe(
      'The error code that is returned if the standby WorkSpace could not be created.',
    ),
  ),
  'ErrorMessage?': type(DescriptionSchema).and(
    type('unknown').describe(
      'The text of the error message that is returned if the standby WorkSpace could not be created.',
    ),
  ),
}).describe('Describes the standby WorkSpace that could not be created.')

export type FailedCreateStandbyWorkspacesRequest =
  typeof FailedCreateStandbyWorkspacesRequestSchema.infer

export const FailedCreateStandbyWorkspacesRequestListSchema = type(
  FailedCreateStandbyWorkspacesRequestSchema,
).array()

export type FailedCreateStandbyWorkspacesRequestList =
  typeof FailedCreateStandbyWorkspacesRequestListSchema.infer

export const UserNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type UserName = typeof UserNameSchema.infer

export const WorkspaceStateSchema = type.enumerated(
  'PENDING',
  'AVAILABLE',
  'IMPAIRED',
  'UNHEALTHY',
  'REBOOTING',
  'STARTING',
  'REBUILDING',
  'RESTORING',
  'MAINTENANCE',
  'ADMIN_MAINTENANCE',
  'TERMINATING',
  'TERMINATED',
  'SUSPENDED',
  'UPDATING',
  'STOPPING',
  'STOPPED',
  'ERROR',
)

export type WorkspaceState = typeof WorkspaceStateSchema.infer

export const PendingCreateStandbyWorkspacesRequestSchema = type({
  'UserName?': type(UserNameSchema).and(
    type('unknown').describe(
      '<p>Describes the standby WorkSpace that was created.</p> <p>Because this operation is asynchronous, the identifier returned is not immediately available for use with other operations. For example, if you call <a href="https://docs.aws.amazon.com/workspaces/latest/api/API_DescribeWorkspaces.html"> DescribeWorkspaces</a> before the WorkSpace is created, the information returned can be incomplete. </p>',
    ),
  ),
  'DirectoryId?': type(DirectoryIdSchema).and(
    type('unknown').describe('The identifier of the directory for the standby WorkSpace.'),
  ),
  'State?': type(WorkspaceStateSchema).and(
    type('unknown').describe('The operational state of the standby WorkSpace.'),
  ),
  'WorkspaceId?': type(WorkspaceIdSchema).and(
    type('unknown').describe('The identifier of the standby WorkSpace.'),
  ),
}).describe('Information about the standby WorkSpace.')

export type PendingCreateStandbyWorkspacesRequest =
  typeof PendingCreateStandbyWorkspacesRequestSchema.infer

export const PendingCreateStandbyWorkspacesRequestListSchema = type(
  PendingCreateStandbyWorkspacesRequestSchema,
).array()

export type PendingCreateStandbyWorkspacesRequestList =
  typeof PendingCreateStandbyWorkspacesRequestListSchema.infer

export const CreateStandbyWorkspacesResultSchema = type({
  'FailedStandbyRequests?': type(FailedCreateStandbyWorkspacesRequestListSchema).and(
    type('unknown').describe('Information about the standby WorkSpace that could not be created. '),
  ),
  'PendingStandbyRequests?': type(PendingCreateStandbyWorkspacesRequestListSchema).and(
    type('unknown').describe('Information about the standby WorkSpace that was created.'),
  ),
})

export type CreateStandbyWorkspacesResult = typeof CreateStandbyWorkspacesResultSchema.infer

export const StandbyWorkspacesListSchema = type(StandbyWorkspaceSchema).array()

export type StandbyWorkspacesList = typeof StandbyWorkspacesListSchema.infer

export const CreateStandbyWorkspacesRequestSchema = type({
  PrimaryRegion: type(RegionSchema).and(
    type('unknown').describe('The Region of the primary WorkSpace.'),
  ),
  StandbyWorkspaces: type(StandbyWorkspacesListSchema).and(
    type('unknown').describe('Information about the standby WorkSpace to be created.'),
  ),
})

export type CreateStandbyWorkspacesRequest = typeof CreateStandbyWorkspacesRequestSchema.infer

export const CreateTagsResultSchema = type({})

export type CreateTagsResult = typeof CreateTagsResultSchema.infer

export const CreateTagsRequestSchema = type({
  ResourceId: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The identifier of the WorkSpaces resource. The supported resource types are WorkSpaces, registered directories, images, custom bundles, IP access control groups, and connection aliases.',
    ),
  ),
  Tags: type(TagListSchema).and(
    type('unknown').describe('The tags. Each WorkSpaces resource can have a maximum of 50 tags.'),
  ),
})

export type CreateTagsRequest = typeof CreateTagsRequestSchema.infer

export const CreateUpdatedWorkspaceImageResultSchema = type({
  'ImageId?': type(WorkspaceImageIdSchema).and(
    type('unknown').describe('The identifier of the new updated WorkSpace image.'),
  ),
})

export type CreateUpdatedWorkspaceImageResult = typeof CreateUpdatedWorkspaceImageResultSchema.infer

export const CreateUpdatedWorkspaceImageRequestSchema = type({
  Name: type(WorkspaceImageNameSchema).and(
    type('unknown').describe('The name of the new updated WorkSpace image.'),
  ),
  Description: type(WorkspaceImageDescriptionSchema).and(
    type('unknown').describe(
      'A description of whether updates for the WorkSpace image are available.',
    ),
  ),
  SourceImageId: type(WorkspaceImageIdSchema).and(
    type('unknown').describe('The identifier of the source WorkSpace image.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      "<p>The tags that you want to add to the new updated WorkSpace image.</p> <note> <p>To add tags at the same time when you're creating the updated image, you must create an IAM policy that grants your IAM user permissions to use <code>workspaces:CreateTags</code>. </p> </note>",
    ),
  ),
})

export type CreateUpdatedWorkspaceImageRequest =
  typeof CreateUpdatedWorkspaceImageRequestSchema.infer

export const BundleIdSchema = type('string').and(/^wsb-[0-9a-z]{8,63}$/)

export type BundleId = typeof BundleIdSchema.infer

export const BundleOwnerSchema = type('string')

export type BundleOwner = typeof BundleOwnerSchema.infer

export const RootStorageSchema = type({
  'Capacity?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The size of the root volume.'),
  ),
}).describe('Describes the root volume for a WorkSpace bundle.')

export type RootStorage = typeof RootStorageSchema.infer

export const UserStorageSchema = type({
  'Capacity?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The size of the user volume.'),
  ),
}).describe('Describes the user volume for a WorkSpace bundle.')

export type UserStorage = typeof UserStorageSchema.infer

export const ComputeSchema = type(
  "'VALUE' | 'STANDARD' | 'PERFORMANCE' | 'POWER' | 'GRAPHICS' | 'POWERPRO' | 'GRAPHICSPRO' | 'GRAPHICS_G4DN' | 'GRAPHICSPRO_G4DN'",
)

export type Compute = typeof ComputeSchema.infer

export const ComputeTypeSchema = type({
  'Name?': type(ComputeSchema).and(type('unknown').describe('The compute type.')),
}).describe('Describes the compute type of the bundle.')

export type ComputeType = typeof ComputeTypeSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const WorkspaceBundleStateSchema = type("'AVAILABLE' | 'PENDING' | 'ERROR'")

export type WorkspaceBundleState = typeof WorkspaceBundleStateSchema.infer

export const BundleTypeSchema = type("'REGULAR' | 'STANDBY'")

export type BundleType = typeof BundleTypeSchema.infer

export const WorkspaceBundleSchema = type({
  'BundleId?': type(BundleIdSchema).and(type('unknown').describe('The identifier of the bundle.')),
  'Name?': type(NonEmptyStringSchema).and(type('unknown').describe('The name of the bundle.')),
  'Owner?': type(BundleOwnerSchema).and(
    type('unknown').describe(
      'The owner of the bundle. This is the account identifier of the owner, or <code>AMAZON</code> if the bundle is provided by Amazon Web Services.',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the bundle.'),
  ),
  'ImageId?': type(WorkspaceImageIdSchema).and(
    type('unknown').describe('The identifier of the image that was used to create the bundle.'),
  ),
  'RootStorage?': type(RootStorageSchema).and(
    type('unknown').describe('The size of the root volume.'),
  ),
  'UserStorage?': type(UserStorageSchema).and(
    type('unknown').describe('The size of the user volume.'),
  ),
  'ComputeType?': type(ComputeTypeSchema).and(
    type('unknown').describe(
      'The compute type of the bundle. For more information, see <a href="http://aws.amazon.com/workspaces/details/#Amazon_WorkSpaces_Bundles">Amazon WorkSpaces Bundles</a>.',
    ),
  ),
  'LastUpdatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The last time that the bundle was updated.'),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('The time when the bundle was created.'),
  ),
  'State?': type(WorkspaceBundleStateSchema).and(
    type('unknown').describe('The state of the WorkSpace bundle.'),
  ),
  'BundleType?': type(BundleTypeSchema).and(
    type('unknown').describe('The type of WorkSpace bundle.'),
  ),
}).describe('Describes a WorkSpace bundle.')

export type WorkspaceBundle = typeof WorkspaceBundleSchema.infer

export const CreateWorkspaceBundleResultSchema = type({ 'WorkspaceBundle?': WorkspaceBundleSchema })

export type CreateWorkspaceBundleResult = typeof CreateWorkspaceBundleResultSchema.infer

export const WorkspaceBundleNameSchema = type('string')
  .and(/^[a-zA-Z0-9_.\/()\\-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type WorkspaceBundleName = typeof WorkspaceBundleNameSchema.infer

export const WorkspaceBundleDescriptionSchema = type('string')
  .and(/^[a-zA-Z0-9_.\/() -]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type WorkspaceBundleDescription = typeof WorkspaceBundleDescriptionSchema.infer

export const CreateWorkspaceBundleRequestSchema = type({
  BundleName: type(WorkspaceBundleNameSchema).and(
    type('unknown').describe('The name of the bundle.'),
  ),
  BundleDescription: type(WorkspaceBundleDescriptionSchema).and(
    type('unknown').describe('The description of the bundle.'),
  ),
  ImageId: type(WorkspaceImageIdSchema).and(
    type('unknown').describe('The identifier of the image that is used to create the bundle.'),
  ),
  ComputeType: ComputeTypeSchema,
  UserStorage: UserStorageSchema,
  'RootStorage?': RootStorageSchema,
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      "<p>The tags associated with the bundle.</p> <note> <p>To add tags at the same time when you're creating the bundle, you must create an IAM policy that grants your IAM user permissions to use <code>workspaces:CreateTags</code>. </p> </note>",
    ),
  ),
})

export type CreateWorkspaceBundleRequest = typeof CreateWorkspaceBundleRequestSchema.infer

export const OperatingSystemTypeSchema = type("'WINDOWS' | 'LINUX'")

export type OperatingSystemType = typeof OperatingSystemTypeSchema.infer

export const OperatingSystemSchema = type({
  'Type?': type(OperatingSystemTypeSchema).and(type('unknown').describe('The operating system.')),
}).describe('The operating system that the image is running.')

export type OperatingSystem = typeof OperatingSystemSchema.infer

export const WorkspaceImageStateSchema = type("'AVAILABLE' | 'PENDING' | 'ERROR'")

export type WorkspaceImageState = typeof WorkspaceImageStateSchema.infer

export const WorkspaceImageRequiredTenancySchema = type("'DEFAULT' | 'DEDICATED'")

export type WorkspaceImageRequiredTenancy = typeof WorkspaceImageRequiredTenancySchema.infer

export const AwsAccountSchema = type('string').and(/^\d{12}$/)

export type AwsAccount = typeof AwsAccountSchema.infer

export const CreateWorkspaceImageResultSchema = type({
  'ImageId?': type(WorkspaceImageIdSchema).and(
    type('unknown').describe('The identifier of the new WorkSpace image.'),
  ),
  'Name?': type(WorkspaceImageNameSchema).and(type('unknown').describe('The name of the image.')),
  'Description?': type(WorkspaceImageDescriptionSchema).and(
    type('unknown').describe('The description of the image.'),
  ),
  'OperatingSystem?': type(OperatingSystemSchema).and(
    type('unknown').describe('The operating system that the image is running.'),
  ),
  'State?': type(WorkspaceImageStateSchema).and(
    type('unknown').describe('The availability status of the image.'),
  ),
  'RequiredTenancy?': type(WorkspaceImageRequiredTenancySchema).and(
    type('unknown').describe(
      'Specifies whether the image is running on dedicated hardware. When Bring Your Own License (BYOL) is enabled, this value is set to DEDICATED. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/byol-windows-images.htm"> Bring Your Own Windows Desktop Images.</a>.',
    ),
  ),
  'Created?': type(TimestampSchema).and(
    type('unknown').describe('The date when the image was created.'),
  ),
  'OwnerAccountId?': type(AwsAccountSchema).and(
    type('unknown').describe(
      'The identifier of the Amazon Web Services account that owns the image.',
    ),
  ),
})

export type CreateWorkspaceImageResult = typeof CreateWorkspaceImageResultSchema.infer

export const CreateWorkspaceImageRequestSchema = type({
  Name: type(WorkspaceImageNameSchema).and(
    type('unknown').describe('The name of the new WorkSpace image.'),
  ),
  Description: type(WorkspaceImageDescriptionSchema).and(
    type('unknown').describe('The description of the new WorkSpace image.'),
  ),
  WorkspaceId: type(WorkspaceIdSchema).and(
    type('unknown').describe('The identifier of the source WorkSpace'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      "The tags that you want to add to the new WorkSpace image. To add tags when you're creating the image, you must create an IAM policy that grants your IAM user permission to use <code>workspaces:CreateTags</code>.",
    ),
  ),
})

export type CreateWorkspaceImageRequest = typeof CreateWorkspaceImageRequestSchema.infer

export const BooleanObjectSchema = type('boolean')

export type BooleanObject = typeof BooleanObjectSchema.infer

export const RunningModeSchema = type("'AUTO_STOP' | 'ALWAYS_ON' | 'MANUAL'")

export type RunningMode = typeof RunningModeSchema.infer

export const RunningModeAutoStopTimeoutInMinutesSchema = type('number.integer')

export type RunningModeAutoStopTimeoutInMinutes =
  typeof RunningModeAutoStopTimeoutInMinutesSchema.infer

export const RootVolumeSizeGibSchema = type('number.integer')

export type RootVolumeSizeGib = typeof RootVolumeSizeGibSchema.infer

export const UserVolumeSizeGibSchema = type('number.integer')

export type UserVolumeSizeGib = typeof UserVolumeSizeGibSchema.infer

export const ProtocolSchema = type("'PCOIP' | 'WSP'")

export type Protocol = typeof ProtocolSchema.infer

export const ProtocolListSchema = type(ProtocolSchema).array()

export type ProtocolList = typeof ProtocolListSchema.infer

export const WorkspacePropertiesSchema = type({
  'RunningMode?': type(RunningModeSchema).and(
    type('unknown').describe(
      '<p>The running mode. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/running-mode.html">Manage the WorkSpace Running Mode</a>.</p> <note> <p>The <code>MANUAL</code> value is only supported by Amazon WorkSpaces Core. Contact your account team to be allow-listed to use this value. For more information, see <a href="http://aws.amazon.com/workspaces/core/">Amazon WorkSpaces Core</a>.</p> </note>',
    ),
  ),
  'RunningModeAutoStopTimeoutInMinutes?': type(RunningModeAutoStopTimeoutInMinutesSchema).and(
    type('unknown').describe(
      'The time after a user logs off when WorkSpaces are automatically stopped. Configured in 60-minute intervals.',
    ),
  ),
  'RootVolumeSizeGib?': type(RootVolumeSizeGibSchema).and(
    type('unknown').describe(
      'The size of the root volume. For important information about how to modify the size of the root and user volumes, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/modify-workspaces.html">Modify a WorkSpace</a>.',
    ),
  ),
  'UserVolumeSizeGib?': type(UserVolumeSizeGibSchema).and(
    type('unknown').describe(
      'The size of the user storage. For important information about how to modify the size of the root and user volumes, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/modify-workspaces.html">Modify a WorkSpace</a>.',
    ),
  ),
  'ComputeTypeName?': type(ComputeSchema).and(
    type('unknown').describe(
      'The compute type. For more information, see <a href="http://aws.amazon.com/workspaces/details/#Amazon_WorkSpaces_Bundles">Amazon WorkSpaces Bundles</a>.',
    ),
  ),
  'Protocols?': type(ProtocolListSchema).and(
    type('unknown').describe(
      '<p>The protocol. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/amazon-workspaces-protocols.html"> Protocols for Amazon WorkSpaces</a>.</p> <note> <ul> <li> <p>Only available for WorkSpaces created with PCoIP bundles.</p> </li> <li> <p>The <code>Protocols</code> property is case sensitive. Ensure you use <code>PCOIP</code> or <code>WSP</code>.</p> </li> <li> <p>Unavailable for Windows 7 WorkSpaces and WorkSpaces using GPU-based bundles (Graphics, GraphicsPro, Graphics.g4dn, and GraphicsPro.g4dn).</p> </li> </ul> </note>',
    ),
  ),
}).describe('Describes a WorkSpace.')

export type WorkspaceProperties = typeof WorkspacePropertiesSchema.infer

export const WorkspaceRequestSchema = type({
  DirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe(
      'The identifier of the Directory Service directory for the WorkSpace. You can use <a>DescribeWorkspaceDirectories</a> to list the available directories.',
    ),
  ),
  UserName: type(UserNameSchema).and(
    type('unknown').describe(
      'The user name of the user for the WorkSpace. This user name must exist in the Directory Service directory for the WorkSpace.',
    ),
  ),
  BundleId: type(BundleIdSchema).and(
    type('unknown').describe(
      'The identifier of the bundle for the WorkSpace. You can use <a>DescribeWorkspaceBundles</a> to list the available bundles.',
    ),
  ),
  'VolumeEncryptionKey?': type(VolumeEncryptionKeySchema).and(
    type('unknown').describe(
      'The symmetric KMS key used to encrypt data stored on your WorkSpace. Amazon WorkSpaces does not support asymmetric KMS keys.',
    ),
  ),
  'UserVolumeEncryptionEnabled?': type(BooleanObjectSchema).and(
    type('unknown').describe('Indicates whether the data stored on the user volume is encrypted.'),
  ),
  'RootVolumeEncryptionEnabled?': type(BooleanObjectSchema).and(
    type('unknown').describe('Indicates whether the data stored on the root volume is encrypted.'),
  ),
  'WorkspaceProperties?': type(WorkspacePropertiesSchema).and(
    type('unknown').describe('The WorkSpace properties.'),
  ),
  'Tags?': type(TagListSchema).and(type('unknown').describe('The tags for the WorkSpace.')),
}).describe('Describes the information used to create a WorkSpace.')

export type WorkspaceRequest = typeof WorkspaceRequestSchema.infer

export const ErrorTypeSchema = type('string')

export type ErrorType = typeof ErrorTypeSchema.infer

export const FailedCreateWorkspaceRequestSchema = type({
  'WorkspaceRequest?': type(WorkspaceRequestSchema).and(
    type('unknown').describe('Information about the WorkSpace.'),
  ),
  'ErrorCode?': type(ErrorTypeSchema).and(
    type('unknown').describe('The error code that is returned if the WorkSpace cannot be created.'),
  ),
  'ErrorMessage?': type(DescriptionSchema).and(
    type('unknown').describe(
      'The text of the error message that is returned if the WorkSpace cannot be created.',
    ),
  ),
}).describe('Describes a WorkSpace that cannot be created.')

export type FailedCreateWorkspaceRequest = typeof FailedCreateWorkspaceRequestSchema.infer

export const FailedCreateWorkspaceRequestsSchema = type(FailedCreateWorkspaceRequestSchema).array()

export type FailedCreateWorkspaceRequests = typeof FailedCreateWorkspaceRequestsSchema.infer

export const IpAddressSchema = type('string')

export type IpAddress = typeof IpAddressSchema.infer

export const SubnetIdSchema = type('string')
  .and(/^(subnet-([0-9a-f]{8}|[0-9a-f]{17}))$/)
  .narrow((data, ctx) => [...data].length >= 15 || ctx.mustBe('at least 15 characters'))
  .narrow((data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters'))

export type SubnetId = typeof SubnetIdSchema.infer

export const ComputerNameSchema = type('string')

export type ComputerName = typeof ComputerNameSchema.infer

export const ModificationResourceEnumSchema = type("'ROOT_VOLUME' | 'USER_VOLUME' | 'COMPUTE_TYPE'")

export type ModificationResourceEnum = typeof ModificationResourceEnumSchema.infer

export const ModificationStateEnumSchema = type("'UPDATE_INITIATED' | 'UPDATE_IN_PROGRESS'")

export type ModificationStateEnum = typeof ModificationStateEnumSchema.infer

export const ModificationStateSchema = type({
  'Resource?': type(ModificationResourceEnumSchema).and(type('unknown').describe('The resource.')),
  'State?': type(ModificationStateEnumSchema).and(
    type('unknown').describe('The modification state.'),
  ),
}).describe('Describes a WorkSpace modification.')

export type ModificationState = typeof ModificationStateSchema.infer

export const ModificationStateListSchema = type(ModificationStateSchema).array()

export type ModificationStateList = typeof ModificationStateListSchema.infer

export const StandbyWorkspaceRelationshipTypeSchema = type("'PRIMARY' | 'STANDBY'")

export type StandbyWorkspaceRelationshipType = typeof StandbyWorkspaceRelationshipTypeSchema.infer

export const RelatedWorkspacePropertiesSchema = type({
  'WorkspaceId?': type(WorkspaceIdSchema).and(
    type('unknown').describe('The identifier of the related WorkSpace.'),
  ),
  'Region?': type(RegionSchema).and(
    type('unknown').describe('The Region of the related WorkSpace.'),
  ),
  'State?': type(WorkspaceStateSchema).and(
    type('unknown').describe('Indicates the state of the WorkSpace.'),
  ),
  'Type?': type(StandbyWorkspaceRelationshipTypeSchema).and(
    type('unknown').describe('Indicates the type of WorkSpace.'),
  ),
}).describe(
  'Describes the related WorkSpace. The related WorkSpace could be a standby WorkSpace or primary WorkSpace related to the specified WorkSpace.',
)

export type RelatedWorkspaceProperties = typeof RelatedWorkspacePropertiesSchema.infer

export const RelatedWorkspacesSchema = type(RelatedWorkspacePropertiesSchema).array()

export type RelatedWorkspaces = typeof RelatedWorkspacesSchema.infer

export const WorkspaceSchema = type({
  'WorkspaceId?': type(WorkspaceIdSchema).and(
    type('unknown').describe('The identifier of the WorkSpace.'),
  ),
  'DirectoryId?': type(DirectoryIdSchema).and(
    type('unknown').describe(
      'The identifier of the Directory Service directory for the WorkSpace.',
    ),
  ),
  'UserName?': type(UserNameSchema).and(type('unknown').describe('The user for the WorkSpace.')),
  'IpAddress?': type(IpAddressSchema).and(
    type('unknown').describe('The IP address of the WorkSpace.'),
  ),
  'State?': type(WorkspaceStateSchema).and(
    type('unknown').describe(
      '<p>The operational state of the WorkSpace.</p> <note> <p>After a WorkSpace is terminated, the <code>TERMINATED</code> state is returned only briefly before the WorkSpace directory metadata is cleaned up, so this state is rarely returned. To confirm that a WorkSpace is terminated, check for the WorkSpace ID by using <a href="https://docs.aws.amazon.com/workspaces/latest/api/API_DescribeWorkspaces.html"> DescribeWorkSpaces</a>. If the WorkSpace ID isn\'t returned, then the WorkSpace has been successfully terminated.</p> </note>',
    ),
  ),
  'BundleId?': type(BundleIdSchema).and(
    type('unknown').describe('The identifier of the bundle used to create the WorkSpace.'),
  ),
  'SubnetId?': type(SubnetIdSchema).and(
    type('unknown').describe('The identifier of the subnet for the WorkSpace.'),
  ),
  'ErrorMessage?': type(DescriptionSchema).and(
    type('unknown').describe(
      'The text of the error message that is returned if the WorkSpace cannot be created.',
    ),
  ),
  'ErrorCode?': type(WorkspaceErrorCodeSchema).and(
    type('unknown').describe('The error code that is returned if the WorkSpace cannot be created.'),
  ),
  'ComputerName?': type(ComputerNameSchema).and(
    type('unknown').describe(
      'The name of the WorkSpace, as seen by the operating system. The format of this name varies. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/launch-workspaces-tutorials.html"> Launch a WorkSpace</a>. ',
    ),
  ),
  'VolumeEncryptionKey?': type(VolumeEncryptionKeySchema).and(
    type('unknown').describe(
      'The symmetric KMS key used to encrypt data stored on your WorkSpace. Amazon WorkSpaces does not support asymmetric KMS keys.',
    ),
  ),
  'UserVolumeEncryptionEnabled?': type(BooleanObjectSchema).and(
    type('unknown').describe('Indicates whether the data stored on the user volume is encrypted.'),
  ),
  'RootVolumeEncryptionEnabled?': type(BooleanObjectSchema).and(
    type('unknown').describe('Indicates whether the data stored on the root volume is encrypted.'),
  ),
  'WorkspaceProperties?': type(WorkspacePropertiesSchema).and(
    type('unknown').describe('The properties of the WorkSpace.'),
  ),
  'ModificationStates?': type(ModificationStateListSchema).and(
    type('unknown').describe('The modification states of the WorkSpace.'),
  ),
  'RelatedWorkspaces?': type(RelatedWorkspacesSchema).and(
    type('unknown').describe(
      'The standby WorkSpace or primary WorkSpace related to the specified WorkSpace.',
    ),
  ),
}).describe('Describes a WorkSpace.')

export type Workspace = typeof WorkspaceSchema.infer

export const WorkspaceListSchema = type(WorkspaceSchema).array()

export type WorkspaceList = typeof WorkspaceListSchema.infer

export const CreateWorkspacesResultSchema = type({
  'FailedRequests?': type(FailedCreateWorkspaceRequestsSchema).and(
    type('unknown').describe('Information about the WorkSpaces that could not be created.'),
  ),
  'PendingRequests?': type(WorkspaceListSchema).and(
    type('unknown').describe(
      '<p>Information about the WorkSpaces that were created.</p> <p>Because this operation is asynchronous, the identifier returned is not immediately available for use with other operations. For example, if you call <a>DescribeWorkspaces</a> before the WorkSpace is created, the information returned can be incomplete.</p>',
    ),
  ),
})

export type CreateWorkspacesResult = typeof CreateWorkspacesResultSchema.infer

export const WorkspaceRequestListSchema = type(type(WorkspaceRequestSchema).array()).and(
  type('1 <= unknown[] <= 25'),
)

export type WorkspaceRequestList = typeof WorkspaceRequestListSchema.infer

export const CreateWorkspacesRequestSchema = type({
  Workspaces: type(WorkspaceRequestListSchema).and(
    type('unknown').describe('The WorkSpaces to create. You can specify up to 25 WorkSpaces.'),
  ),
})

export type CreateWorkspacesRequest = typeof CreateWorkspacesRequestSchema.infer

export const DeleteClientBrandingResultSchema = type({})

export type DeleteClientBrandingResult = typeof DeleteClientBrandingResultSchema.infer

export const ClientDeviceTypeSchema = type(
  "'DeviceTypeWindows' | 'DeviceTypeOsx' | 'DeviceTypeAndroid' | 'DeviceTypeIos' | 'DeviceTypeLinux' | 'DeviceTypeWeb'",
)

export type ClientDeviceType = typeof ClientDeviceTypeSchema.infer

export const ClientDeviceTypeListSchema = type(type(ClientDeviceTypeSchema).array()).and(
  type('1 <= unknown[] <= 6'),
)

export type ClientDeviceTypeList = typeof ClientDeviceTypeListSchema.infer

export const DeleteClientBrandingRequestSchema = type({
  ResourceId: type(DirectoryIdSchema).and(
    type('unknown').describe(
      'The directory identifier of the WorkSpace for which you want to delete client branding.',
    ),
  ),
  Platforms: type(ClientDeviceTypeListSchema).and(
    type('unknown').describe('The device type for which you want to delete client branding.'),
  ),
})

export type DeleteClientBrandingRequest = typeof DeleteClientBrandingRequestSchema.infer

export const DeleteConnectClientAddInResultSchema = type({})

export type DeleteConnectClientAddInResult = typeof DeleteConnectClientAddInResultSchema.infer

export const DeleteConnectClientAddInRequestSchema = type({
  AddInId: type(AmazonUuidSchema).and(
    type('unknown').describe('The identifier of the client add-in to delete.'),
  ),
  ResourceId: type(DirectoryIdSchema).and(
    type('unknown').describe('The directory identifier for which the client add-in is configured.'),
  ),
})

export type DeleteConnectClientAddInRequest = typeof DeleteConnectClientAddInRequestSchema.infer

export const DeleteConnectionAliasResultSchema = type({})

export type DeleteConnectionAliasResult = typeof DeleteConnectionAliasResultSchema.infer

export const DeleteConnectionAliasRequestSchema = type({
  AliasId: type(ConnectionAliasIdSchema).and(
    type('unknown').describe('The identifier of the connection alias to delete.'),
  ),
})

export type DeleteConnectionAliasRequest = typeof DeleteConnectionAliasRequestSchema.infer

export const DeleteIpGroupResultSchema = type({})

export type DeleteIpGroupResult = typeof DeleteIpGroupResultSchema.infer

export const DeleteIpGroupRequestSchema = type({
  GroupId: type(IpGroupIdSchema).and(
    type('unknown').describe('The identifier of the IP access control group.'),
  ),
})

export type DeleteIpGroupRequest = typeof DeleteIpGroupRequestSchema.infer

export const DeleteTagsResultSchema = type({})

export type DeleteTagsResult = typeof DeleteTagsResultSchema.infer

export const TagKeyListSchema = type(NonEmptyStringSchema).array()

export type TagKeyList = typeof TagKeyListSchema.infer

export const DeleteTagsRequestSchema = type({
  ResourceId: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The identifier of the WorkSpaces resource. The supported resource types are WorkSpaces, registered directories, images, custom bundles, IP access control groups, and connection aliases.',
    ),
  ),
  TagKeys: type(TagKeyListSchema).and(type('unknown').describe('The tag keys.')),
})

export type DeleteTagsRequest = typeof DeleteTagsRequestSchema.infer

export const DeleteWorkspaceBundleResultSchema = type({})

export type DeleteWorkspaceBundleResult = typeof DeleteWorkspaceBundleResultSchema.infer

export const DeleteWorkspaceBundleRequestSchema = type({
  'BundleId?': type(BundleIdSchema).and(type('unknown').describe('The identifier of the bundle.')),
})

export type DeleteWorkspaceBundleRequest = typeof DeleteWorkspaceBundleRequestSchema.infer

export const DeleteWorkspaceImageResultSchema = type({})

export type DeleteWorkspaceImageResult = typeof DeleteWorkspaceImageResultSchema.infer

export const DeleteWorkspaceImageRequestSchema = type({
  ImageId: type(WorkspaceImageIdSchema).and(
    type('unknown').describe('The identifier of the image.'),
  ),
})

export type DeleteWorkspaceImageRequest = typeof DeleteWorkspaceImageRequestSchema.infer

export const DeregisterWorkspaceDirectoryResultSchema = type({})

export type DeregisterWorkspaceDirectoryResult =
  typeof DeregisterWorkspaceDirectoryResultSchema.infer

export const DeregisterWorkspaceDirectoryRequestSchema = type({
  DirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe(
      'The identifier of the directory. If any WorkSpaces are registered to this directory, you must remove them before you deregister the directory, or you will receive an OperationNotSupportedException error.',
    ),
  ),
})

export type DeregisterWorkspaceDirectoryRequest =
  typeof DeregisterWorkspaceDirectoryRequestSchema.infer

export const DedicatedTenancySupportResultEnumSchema = type("'ENABLED' | 'DISABLED'")

export type DedicatedTenancySupportResultEnum = typeof DedicatedTenancySupportResultEnumSchema.infer

export const DedicatedTenancyManagementCidrRangeSchema = type('string').and(
  /(^([0-9]|[1-9][0-9]|1[0-9][0-9]|2[0-4][0-9]|25[0-5])\.([0-9]|[1-9][0-9]|1[0-9][0-9]|2[0-4][0-9]|25[0-5])\.0\.0)(\/(16$))$/,
)

export type DedicatedTenancyManagementCidrRange =
  typeof DedicatedTenancyManagementCidrRangeSchema.infer

export const DescribeAccountResultSchema = type({
  'DedicatedTenancySupport?': type(DedicatedTenancySupportResultEnumSchema).and(
    type('unknown').describe('The status of BYOL (whether BYOL is enabled or disabled).'),
  ),
  'DedicatedTenancyManagementCidrRange?': type(DedicatedTenancyManagementCidrRangeSchema).and(
    type('unknown').describe(
      '<p>The IP address range, specified as an IPv4 CIDR block, used for the management network interface.</p> <p>The management network interface is connected to a secure Amazon WorkSpaces management network. It is used for interactive streaming of the WorkSpace desktop to Amazon WorkSpaces clients, and to allow Amazon WorkSpaces to manage the WorkSpace.</p>',
    ),
  ),
})

export type DescribeAccountResult = typeof DescribeAccountResultSchema.infer

export const DescribeAccountRequestSchema = type({})

export type DescribeAccountRequest = typeof DescribeAccountRequestSchema.infer

export const DedicatedTenancyModificationStateEnumSchema = type(
  "'PENDING' | 'COMPLETED' | 'FAILED'",
)

export type DedicatedTenancyModificationStateEnum =
  typeof DedicatedTenancyModificationStateEnumSchema.infer

export const AccountModificationSchema = type({
  'ModificationState?': type(DedicatedTenancyModificationStateEnumSchema).and(
    type('unknown').describe('The state of the modification to the configuration of BYOL.'),
  ),
  'DedicatedTenancySupport?': type(DedicatedTenancySupportResultEnumSchema).and(
    type('unknown').describe('The status of BYOL (whether BYOL is being enabled or disabled).'),
  ),
  'DedicatedTenancyManagementCidrRange?': type(DedicatedTenancyManagementCidrRangeSchema).and(
    type('unknown').describe(
      'The IP address range, specified as an IPv4 CIDR block, for the management network interface used for the account.',
    ),
  ),
  'StartTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp when the modification of the BYOL configuration was started.',
    ),
  ),
  'ErrorCode?': type(WorkspaceErrorCodeSchema).and(
    type('unknown').describe(
      'The error code that is returned if the configuration of BYOL cannot be modified.',
    ),
  ),
  'ErrorMessage?': type(DescriptionSchema).and(
    type('unknown').describe(
      'The text of the error message that is returned if the configuration of BYOL cannot be modified.',
    ),
  ),
}).describe(
  'Describes a modification to the configuration of Bring Your Own License (BYOL) for the specified account. ',
)

export type AccountModification = typeof AccountModificationSchema.infer

export const AccountModificationListSchema = type(AccountModificationSchema).array()

export type AccountModificationList = typeof AccountModificationListSchema.infer

export const PaginationTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type PaginationToken = typeof PaginationTokenSchema.infer

export const DescribeAccountModificationsResultSchema = type({
  'AccountModifications?': type(AccountModificationListSchema).and(
    type('unknown').describe('The list of modifications to the configuration of BYOL.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. This value is null when there are no more results to return. ',
    ),
  ),
})

export type DescribeAccountModificationsResult =
  typeof DescribeAccountModificationsResultSchema.infer

export const DescribeAccountModificationsRequestSchema = type({
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.',
    ),
  ),
})

export type DescribeAccountModificationsRequest =
  typeof DescribeAccountModificationsRequestSchema.infer

export const ClientUrlSchema = type('string')
  .and(/^(http|https)\:\/\/\S+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type ClientUrl = typeof ClientUrlSchema.infer

export const ClientEmailSchema = type('string')
  .and(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/)
  .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ClientEmail = typeof ClientEmailSchema.infer

export const ClientLoginMessageSchema = type('string')
  .and(/^.*$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))

export type ClientLoginMessage = typeof ClientLoginMessageSchema.infer

export const LoginMessageSchema = type({ '[string]': ClientLoginMessageSchema })

export type LoginMessage = typeof LoginMessageSchema.infer

export const DefaultClientBrandingAttributesSchema = type({
  'LogoUrl?': type(ClientUrlSchema).and(
    type('unknown').describe(
      'The logo. The only image format accepted is a binary data object that is converted from a <code>.png</code> file.',
    ),
  ),
  'SupportEmail?': type(ClientEmailSchema).and(
    type('unknown').describe(
      "<p>The support email. The company's customer support email address.</p> <note> <ul> <li> <p>In each platform type, the <code>SupportEmail</code> and <code>SupportLink</code> parameters are mutually exclusive. You can specify one parameter for each platform type, but not both.</p> </li> <li> <p>The default email is <code>workspaces-feedback@amazon.com</code>.</p> </li> </ul> </note>",
    ),
  ),
  'SupportLink?': type(ClientUrlSchema).and(
    type('unknown').describe(
      "<p>The support link. The link for the company's customer support page for their WorkSpace.</p> <note> <ul> <li> <p>In each platform type, the <code>SupportEmail</code> and <code>SupportLink</code> parameters are mutually exclusive.You can specify one parameter for each platform type, but not both.</p> </li> <li> <p>The default support link is <code>workspaces-feedback@amazon.com</code>.</p> </li> </ul> </note>",
    ),
  ),
  'ForgotPasswordLink?': type(ClientUrlSchema).and(
    type('unknown').describe(
      'The forgotten password link. This is the web address that users can go to if they forget the password for their WorkSpace.',
    ),
  ),
  'LoginMessage?': type(LoginMessageSchema).and(
    type('unknown').describe(
      'The login message. Specified as a key value pair, in which the key is a locale and the value is the localized message for that locale. The only key supported is <code>en_US</code>. The HTML tags supported include the following: <code>a, b, blockquote, br, cite, code, dd, dl, dt, div, em, i, li, ol, p, pre, q, small, span, strike, strong, sub, sup, u, ul</code>.',
    ),
  ),
}).describe(
  "<p>Returns default client branding attributes that were imported. These attributes display on the client login screen.</p> <important> <p>Client branding attributes are public facing. Ensure that you don't include sensitive information.</p> </important>",
)

export type DefaultClientBrandingAttributes = typeof DefaultClientBrandingAttributesSchema.infer

export const IosClientBrandingAttributesSchema = type({
  'LogoUrl?': type(ClientUrlSchema).and(
    type('unknown').describe(
      'The logo. This is the standard-resolution display that has a 1:1 pixel density (or @1x), where one pixel is equal to one point. The only image format accepted is a binary data object that is converted from a <code>.png</code> file.',
    ),
  ),
  'Logo2xUrl?': type(ClientUrlSchema).and(
    type('unknown').describe(
      '<p>The @2x version of the logo. This is the higher resolution display that offers a scale factor of 2.0 (or @2x). The only image format accepted is a binary data object that is converted from a <code>.png</code> file.</p> <note> <p> For more information about iOS image size and resolution, see <a href="https://developer.apple.com/design/human-interface-guidelines/ios/icons-and-images/image-size-and-resolution/">Image Size and Resolution </a> in the <i>Apple Human Interface Guidelines</i>.</p> </note>',
    ),
  ),
  'Logo3xUrl?': type(ClientUrlSchema).and(
    type('unknown').describe(
      '<p>The @3x version of the logo. This is the higher resolution display that offers a scale factor of 3.0 (or @3x).The only image format accepted is a binary data object that is converted from a <code>.png</code> file.</p> <note> <p> For more information about iOS image size and resolution, see <a href="https://developer.apple.com/design/human-interface-guidelines/ios/icons-and-images/image-size-and-resolution/">Image Size and Resolution </a> in the <i>Apple Human Interface Guidelines</i>.</p> </note>',
    ),
  ),
  'SupportEmail?': type(ClientEmailSchema).and(
    type('unknown').describe(
      "<p>The support email. The company's customer support email address.</p> <note> <ul> <li> <p>In each platform type, the <code>SupportEmail</code> and <code>SupportLink</code> parameters are mutually exclusive. You can specify one parameter for each platform type, but not both.</p> </li> <li> <p>The default email is <code>workspaces-feedback@amazon.com</code>.</p> </li> </ul> </note>",
    ),
  ),
  'SupportLink?': type(ClientUrlSchema).and(
    type('unknown').describe(
      "<p>The support link. The link for the company's customer support page for their WorkSpace.</p> <note> <ul> <li> <p>In each platform type, the <code>SupportEmail</code> and <code>SupportLink</code> parameters are mutually exclusive. You can specify one parameter for each platform type, but not both.</p> </li> <li> <p>The default support link is <code>workspaces-feedback@amazon.com</code>.</p> </li> </ul> </note>",
    ),
  ),
  'ForgotPasswordLink?': type(ClientUrlSchema).and(
    type('unknown').describe(
      'The forgotten password link. This is the web address that users can go to if they forget the password for their WorkSpace.',
    ),
  ),
  'LoginMessage?': type(LoginMessageSchema).and(
    type('unknown').describe(
      'The login message. Specified as a key value pair, in which the key is a locale and the value is the localized message for that locale. The only key supported is <code>en_US</code>. The HTML tags supported include the following: <code>a, b, blockquote, br, cite, code, dd, dl, dt, div, em, i, li, ol, p, pre, q, small, span, strike, strong, sub, sup, u, ul</code>.',
    ),
  ),
}).describe(
  '<p>The client branding attributes for iOS device types. These attributes are displayed on the iOS client login screen only.</p> <important> <p>Client branding attributes are public facing. Ensure you do not include sensitive information.</p> </important>',
)

export type IosClientBrandingAttributes = typeof IosClientBrandingAttributesSchema.infer

export const DescribeClientBrandingResultSchema = type({
  'DeviceTypeWindows?': type(DefaultClientBrandingAttributesSchema).and(
    type('unknown').describe('The branding information for Windows devices.'),
  ),
  'DeviceTypeOsx?': type(DefaultClientBrandingAttributesSchema).and(
    type('unknown').describe('The branding information for macOS devices.'),
  ),
  'DeviceTypeAndroid?': type(DefaultClientBrandingAttributesSchema).and(
    type('unknown').describe('The branding information for Android devices.'),
  ),
  'DeviceTypeIos?': type(IosClientBrandingAttributesSchema).and(
    type('unknown').describe('The branding information for iOS devices.'),
  ),
  'DeviceTypeLinux?': type(DefaultClientBrandingAttributesSchema).and(
    type('unknown').describe('The branding information for Linux devices.'),
  ),
  'DeviceTypeWeb?': type(DefaultClientBrandingAttributesSchema).and(
    type('unknown').describe('The branding information for Web access.'),
  ),
})

export type DescribeClientBrandingResult = typeof DescribeClientBrandingResultSchema.infer

export const DescribeClientBrandingRequestSchema = type({
  ResourceId: type(DirectoryIdSchema).and(
    type('unknown').describe(
      'The directory identifier of the WorkSpace for which you want to view client branding information.',
    ),
  ),
})

export type DescribeClientBrandingRequest = typeof DescribeClientBrandingRequestSchema.infer

export const ReconnectEnumSchema = type("'ENABLED' | 'DISABLED'")

export type ReconnectEnum = typeof ReconnectEnumSchema.infer

export const LogUploadEnumSchema = type("'ENABLED' | 'DISABLED'")

export type LogUploadEnum = typeof LogUploadEnumSchema.infer

export const ClientPropertiesSchema = type({
  'ReconnectEnabled?': type(ReconnectEnumSchema).and(
    type('unknown').describe(
      'Specifies whether users can cache their credentials on the Amazon WorkSpaces client. When enabled, users can choose to reconnect to their WorkSpaces without re-entering their credentials. ',
    ),
  ),
  'LogUploadEnabled?': type(LogUploadEnumSchema).and(
    type('unknown').describe(
      'Specifies whether users can upload diagnostic log files of Amazon WorkSpaces client directly to WorkSpaces to troubleshoot issues when using the WorkSpaces client. When enabled, the log files will be sent to WorkSpaces automatically and will be applied to all users in the specified directory.',
    ),
  ),
}).describe('Describes an Amazon WorkSpaces client.')

export type ClientProperties = typeof ClientPropertiesSchema.infer

export const ClientPropertiesResultSchema = type({
  'ResourceId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The resource identifier, in the form of a directory ID.'),
  ),
  'ClientProperties?': type(ClientPropertiesSchema).and(
    type('unknown').describe('Information about the Amazon WorkSpaces client.'),
  ),
}).describe('Information about the Amazon WorkSpaces client.')

export type ClientPropertiesResult = typeof ClientPropertiesResultSchema.infer

export const ClientPropertiesListSchema = type(ClientPropertiesResultSchema).array()

export type ClientPropertiesList = typeof ClientPropertiesListSchema.infer

export const DescribeClientPropertiesResultSchema = type({
  'ClientPropertiesList?': type(ClientPropertiesListSchema).and(
    type('unknown').describe('Information about the specified Amazon WorkSpaces clients.'),
  ),
})

export type DescribeClientPropertiesResult = typeof DescribeClientPropertiesResultSchema.infer

export const ResourceIdListSchema = type(type(NonEmptyStringSchema).array()).and(
  type('1 <= unknown[] <= 25'),
)

export type ResourceIdList = typeof ResourceIdListSchema.infer

export const DescribeClientPropertiesRequestSchema = type({
  ResourceIds: type(ResourceIdListSchema).and(
    type('unknown').describe('The resource identifier, in the form of directory IDs.'),
  ),
})

export type DescribeClientPropertiesRequest = typeof DescribeClientPropertiesRequestSchema.infer

export const ConnectClientAddInSchema = type({
  'AddInId?': type(AmazonUuidSchema).and(type('unknown').describe('The client add-in identifier.')),
  'ResourceId?': type(DirectoryIdSchema).and(
    type('unknown').describe('The directory identifier for which the client add-in is configured.'),
  ),
  'Name?': type(AddInNameSchema).and(type('unknown').describe('The name of the client add in.')),
  'URL?': type(AddInUrlSchema).and(
    type('unknown').describe('The endpoint URL of the client add-in.'),
  ),
}).describe('Describes an Amazon Connect client add-in.')

export type ConnectClientAddIn = typeof ConnectClientAddInSchema.infer

export const ConnectClientAddInListSchema = type(ConnectClientAddInSchema).array()

export type ConnectClientAddInList = typeof ConnectClientAddInListSchema.infer

export const DescribeConnectClientAddInsResultSchema = type({
  'AddIns?': type(ConnectClientAddInListSchema).and(
    type('unknown').describe('Information about client add-ins.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. This value is null when there are no more results to return. ',
    ),
  ),
})

export type DescribeConnectClientAddInsResult = typeof DescribeConnectClientAddInsResultSchema.infer

export const LimitSchema = type('number.integer >= 1 & number.integer <= 25')

export type Limit = typeof LimitSchema.infer

export const DescribeConnectClientAddInsRequestSchema = type({
  ResourceId: type(DirectoryIdSchema).and(
    type('unknown').describe('The directory identifier for which the client add-in is configured.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.',
    ),
  ),
  'MaxResults?': type(LimitSchema).and(
    type('unknown').describe('The maximum number of items to return.'),
  ),
})

export type DescribeConnectClientAddInsRequest =
  typeof DescribeConnectClientAddInsRequestSchema.infer

export const ConnectionAliasPermissionSchema = type({
  SharedAccountId: type(AwsAccountSchema).and(
    type('unknown').describe(
      'The identifier of the Amazon Web Services account that the connection alias is shared with.',
    ),
  ),
  AllowAssociation: type(BooleanObjectSchema).and(
    type('unknown').describe(
      'Indicates whether the specified Amazon Web Services account is allowed to associate the connection alias with a directory.',
    ),
  ),
}).describe(
  'Describes the permissions for a connection alias. Connection aliases are used for cross-Region redirection. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/cross-region-redirection.html"> Cross-Region Redirection for Amazon WorkSpaces</a>.',
)

export type ConnectionAliasPermission = typeof ConnectionAliasPermissionSchema.infer

export const ConnectionAliasPermissionsSchema = type(
  type(ConnectionAliasPermissionSchema).array(),
).and(type('1 <= unknown[] <= 25'))

export type ConnectionAliasPermissions = typeof ConnectionAliasPermissionsSchema.infer

export const DescribeConnectionAliasPermissionsResultSchema = type({
  'AliasId?': type(ConnectionAliasIdSchema).and(
    type('unknown').describe('The identifier of the connection alias.'),
  ),
  'ConnectionAliasPermissions?': type(ConnectionAliasPermissionsSchema).and(
    type('unknown').describe('The permissions associated with a connection alias.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. This value is null when there are no more results to return. ',
    ),
  ),
})

export type DescribeConnectionAliasPermissionsResult =
  typeof DescribeConnectionAliasPermissionsResultSchema.infer

export const DescribeConnectionAliasPermissionsRequestSchema = type({
  AliasId: type(ConnectionAliasIdSchema).and(
    type('unknown').describe('The identifier of the connection alias.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results. ',
    ),
  ),
  'MaxResults?': type(LimitSchema).and(
    type('unknown').describe('The maximum number of results to return.'),
  ),
})

export type DescribeConnectionAliasPermissionsRequest =
  typeof DescribeConnectionAliasPermissionsRequestSchema.infer

export const ConnectionAliasStateSchema = type("'CREATING' | 'CREATED' | 'DELETING'")

export type ConnectionAliasState = typeof ConnectionAliasStateSchema.infer

export const AssociationStatusSchema = type(
  "'NOT_ASSOCIATED' | 'ASSOCIATED_WITH_OWNER_ACCOUNT' | 'ASSOCIATED_WITH_SHARED_ACCOUNT' | 'PENDING_ASSOCIATION' | 'PENDING_DISASSOCIATION'",
)

export type AssociationStatus = typeof AssociationStatusSchema.infer

export const ConnectionAliasAssociationSchema = type({
  'AssociationStatus?': type(AssociationStatusSchema).and(
    type('unknown').describe('The association status of the connection alias.'),
  ),
  'AssociatedAccountId?': type(AwsAccountSchema).and(
    type('unknown').describe(
      'The identifier of the Amazon Web Services account that associated the connection alias with a directory.',
    ),
  ),
  'ResourceId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The identifier of the directory associated with a connection alias.'),
  ),
  'ConnectionIdentifier?': type(ConnectionIdentifierSchema).and(
    type('unknown').describe(
      "The identifier of the connection alias association. You use the connection identifier in the DNS TXT record when you're configuring your DNS routing policies.",
    ),
  ),
}).describe(
  'Describes a connection alias association that is used for cross-Region redirection. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/cross-region-redirection.html"> Cross-Region Redirection for Amazon WorkSpaces</a>.',
)

export type ConnectionAliasAssociation = typeof ConnectionAliasAssociationSchema.infer

export const ConnectionAliasAssociationListSchema = type(
  type(ConnectionAliasAssociationSchema).array(),
).and(type('1 <= unknown[] <= 25'))

export type ConnectionAliasAssociationList = typeof ConnectionAliasAssociationListSchema.infer

export const ConnectionAliasSchema = type({
  'ConnectionString?': type(ConnectionStringSchema).and(
    type('unknown').describe(
      'The connection string specified for the connection alias. The connection string must be in the form of a fully qualified domain name (FQDN), such as <code>www.example.com</code>.',
    ),
  ),
  'AliasId?': type(ConnectionAliasIdSchema).and(
    type('unknown').describe('The identifier of the connection alias.'),
  ),
  'State?': type(ConnectionAliasStateSchema).and(
    type('unknown').describe('The current state of the connection alias.'),
  ),
  'OwnerAccountId?': type(AwsAccountSchema).and(
    type('unknown').describe(
      'The identifier of the Amazon Web Services account that owns the connection alias.',
    ),
  ),
  'Associations?': type(ConnectionAliasAssociationListSchema).and(
    type('unknown').describe('The association status of the connection alias.'),
  ),
}).describe(
  'Describes a connection alias. Connection aliases are used for cross-Region redirection. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/cross-region-redirection.html"> Cross-Region Redirection for Amazon WorkSpaces</a>.',
)

export type ConnectionAlias = typeof ConnectionAliasSchema.infer

export const ConnectionAliasListSchema = type(type(ConnectionAliasSchema).array()).and(
  type('1 <= unknown[] <= 25'),
)

export type ConnectionAliasList = typeof ConnectionAliasListSchema.infer

export const DescribeConnectionAliasesResultSchema = type({
  'ConnectionAliases?': type(ConnectionAliasListSchema).and(
    type('unknown').describe('Information about the specified connection aliases.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. This value is null when there are no more results to return. ',
    ),
  ),
})

export type DescribeConnectionAliasesResult = typeof DescribeConnectionAliasesResultSchema.infer

export const ConnectionAliasIdListSchema = type(type(ConnectionAliasIdSchema).array()).and(
  type('1 <= unknown[] <= 25'),
)

export type ConnectionAliasIdList = typeof ConnectionAliasIdListSchema.infer

export const DescribeConnectionAliasesRequestSchema = type({
  'AliasIds?': type(ConnectionAliasIdListSchema).and(
    type('unknown').describe('The identifiers of the connection aliases to describe.'),
  ),
  'ResourceId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The identifier of the directory associated with the connection alias.',
    ),
  ),
  'Limit?': type(LimitSchema).and(
    type('unknown').describe('The maximum number of connection aliases to return.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results. ',
    ),
  ),
})

export type DescribeConnectionAliasesRequest = typeof DescribeConnectionAliasesRequestSchema.infer

export const WorkspacesIpGroupSchema = type({
  'groupId?': type(IpGroupIdSchema).and(type('unknown').describe('The identifier of the group.')),
  'groupName?': type(IpGroupNameSchema).and(type('unknown').describe('The name of the group.')),
  'groupDesc?': type(IpGroupDescSchema).and(
    type('unknown').describe('The description of the group.'),
  ),
  'userRules?': type(IpRuleListSchema).and(type('unknown').describe('The rules.')),
}).describe('Describes an IP access control group.')

export type WorkspacesIpGroup = typeof WorkspacesIpGroupSchema.infer

export const WorkspacesIpGroupsListSchema = type(WorkspacesIpGroupSchema).array()

export type WorkspacesIpGroupsList = typeof WorkspacesIpGroupsListSchema.infer

export const DescribeIpGroupsResultSchema = type({
  'Result?': type(WorkspacesIpGroupsListSchema).and(
    type('unknown').describe('Information about the IP access control groups.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. This value is null when there are no more results to return. ',
    ),
  ),
})

export type DescribeIpGroupsResult = typeof DescribeIpGroupsResultSchema.infer

export const DescribeIpGroupsRequestSchema = type({
  'GroupIds?': type(IpGroupIdListSchema).and(
    type('unknown').describe('The identifiers of one or more IP access control groups.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.',
    ),
  ),
  'MaxResults?': type(LimitSchema).and(
    type('unknown').describe('The maximum number of items to return.'),
  ),
})

export type DescribeIpGroupsRequest = typeof DescribeIpGroupsRequestSchema.infer

export const DescribeTagsResultSchema = type({
  'TagList?': type(TagListSchema).and(type('unknown').describe('The tags.')),
})

export type DescribeTagsResult = typeof DescribeTagsResultSchema.infer

export const DescribeTagsRequestSchema = type({
  ResourceId: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The identifier of the WorkSpaces resource. The supported resource types are WorkSpaces, registered directories, images, custom bundles, IP access control groups, and connection aliases.',
    ),
  ),
})

export type DescribeTagsRequest = typeof DescribeTagsRequestSchema.infer

export const BundleListSchema = type(WorkspaceBundleSchema).array()

export type BundleList = typeof BundleListSchema.infer

export const DescribeWorkspaceBundlesResultSchema = type({
  'Bundles?': type(BundleListSchema).and(
    type('unknown').describe('Information about the bundles.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. This value is null when there are no more results to return. This token is valid for one day and must be used within that time frame.',
    ),
  ),
})

export type DescribeWorkspaceBundlesResult = typeof DescribeWorkspaceBundlesResultSchema.infer

export const BundleIdListSchema = type(type(BundleIdSchema).array()).and(
  type('1 <= unknown[] <= 25'),
)

export type BundleIdList = typeof BundleIdListSchema.infer

export const DescribeWorkspaceBundlesRequestSchema = type({
  'BundleIds?': type(BundleIdListSchema).and(
    type('unknown').describe(
      'The identifiers of the bundles. You cannot combine this parameter with any other filter.',
    ),
  ),
  'Owner?': type(BundleOwnerSchema).and(
    type('unknown').describe(
      "<p>The owner of the bundles. You cannot combine this parameter with any other filter.</p> <p>To describe the bundles provided by Amazon Web Services, specify <code>AMAZON</code>. To describe the bundles that belong to your account, don't specify a value.</p>",
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results. (You received this token from a previous call.)',
    ),
  ),
})

export type DescribeWorkspaceBundlesRequest = typeof DescribeWorkspaceBundlesRequestSchema.infer

export const AliasSchema = type('string')

export type Alias = typeof AliasSchema.infer

export const DirectoryNameSchema = type('string')

export type DirectoryName = typeof DirectoryNameSchema.infer

export const RegistrationCodeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))

export type RegistrationCode = typeof RegistrationCodeSchema.infer

export const SubnetIdsSchema = type(type(SubnetIdSchema).array()).and(type('unknown[] <= 2'))

export type SubnetIds = typeof SubnetIdsSchema.infer

export const DnsIpAddressesSchema = type(IpAddressSchema).array()

export type DnsIpAddresses = typeof DnsIpAddressesSchema.infer

export const ARNSchema = type('string').and(
  /^arn:aws:[A-Za-z0-9][A-za-z0-9_\/.-]{0,62}:[A-za-z0-9_\/.-]{0,63}:[A-za-z0-9_\/.-]{0,63}:[A-Za-z0-9][A-za-z0-9_\/.-]{0,127}$/,
)

export type ARN = typeof ARNSchema.infer

export const WorkspaceDirectoryTypeSchema = type("'SIMPLE_AD' | 'AD_CONNECTOR'")

export type WorkspaceDirectoryType = typeof WorkspaceDirectoryTypeSchema.infer

export const SecurityGroupIdSchema = type('string')
  .and(/^(sg-([0-9a-f]{8}|[0-9a-f]{17}))$/)
  .narrow((data, ctx) => [...data].length >= 11 || ctx.mustBe('at least 11 characters'))
  .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))

export type SecurityGroupId = typeof SecurityGroupIdSchema.infer

export const WorkspaceDirectoryStateSchema = type(
  "'REGISTERING' | 'REGISTERED' | 'DEREGISTERING' | 'DEREGISTERED' | 'ERROR'",
)

export type WorkspaceDirectoryState = typeof WorkspaceDirectoryStateSchema.infer

export const DefaultOuSchema = type('string')

export type DefaultOu = typeof DefaultOuSchema.infer

export const DefaultWorkspaceCreationPropertiesSchema = type({
  'EnableWorkDocs?': type(BooleanObjectSchema).and(
    type('unknown').describe('Specifies whether the directory is enabled for Amazon WorkDocs.'),
  ),
  'EnableInternetAccess?': type(BooleanObjectSchema).and(
    type('unknown').describe(
      'Specifies whether to automatically assign an Elastic public IP address to WorkSpaces in this directory by default. If enabled, the Elastic public IP address allows outbound internet access from your WorkSpaces when you’re using an internet gateway in the Amazon VPC in which your WorkSpaces are located. If you\'re using a Network Address Translation (NAT) gateway for outbound internet access from your VPC, or if your WorkSpaces are in public subnets and you manually assign them Elastic IP addresses, you should disable this setting. This setting applies to new WorkSpaces that you launch or to existing WorkSpaces that you rebuild. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/amazon-workspaces-vpc.html"> Configure a VPC for Amazon WorkSpaces</a>.',
    ),
  ),
  'DefaultOu?': type(DefaultOuSchema).and(
    type('unknown').describe(
      'The organizational unit (OU) in the directory for the WorkSpace machine accounts.',
    ),
  ),
  'CustomSecurityGroupId?': type(SecurityGroupIdSchema).and(
    type('unknown').describe(
      'The identifier of the default security group to apply to WorkSpaces when they are created. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/amazon-workspaces-security-groups.html"> Security Groups for Your WorkSpaces</a>.',
    ),
  ),
  'UserEnabledAsLocalAdministrator?': type(BooleanObjectSchema).and(
    type('unknown').describe(
      'Specifies whether WorkSpace users are local administrators on their WorkSpaces.',
    ),
  ),
  'EnableMaintenanceMode?': type(BooleanObjectSchema).and(
    type('unknown').describe(
      'Specifies whether maintenance mode is enabled for WorkSpaces. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/workspace-maintenance.html">WorkSpace Maintenance</a>.',
    ),
  ),
}).describe(
  'Describes the default values that are used to create WorkSpaces. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/update-directory-details.html">Update Directory Details for Your WorkSpaces</a>.',
)

export type DefaultWorkspaceCreationProperties =
  typeof DefaultWorkspaceCreationPropertiesSchema.infer

export const AccessPropertyValueSchema = type("'ALLOW' | 'DENY'")

export type AccessPropertyValue = typeof AccessPropertyValueSchema.infer

export const WorkspaceAccessPropertiesSchema = type({
  'DeviceTypeWindows?': type(AccessPropertyValueSchema).and(
    type('unknown').describe(
      'Indicates whether users can use Windows clients to access their WorkSpaces.',
    ),
  ),
  'DeviceTypeOsx?': type(AccessPropertyValueSchema).and(
    type('unknown').describe(
      'Indicates whether users can use macOS clients to access their WorkSpaces.',
    ),
  ),
  'DeviceTypeWeb?': type(AccessPropertyValueSchema).and(
    type('unknown').describe(
      'Indicates whether users can access their WorkSpaces through a web browser.',
    ),
  ),
  'DeviceTypeIos?': type(AccessPropertyValueSchema).and(
    type('unknown').describe(
      'Indicates whether users can use iOS devices to access their WorkSpaces.',
    ),
  ),
  'DeviceTypeAndroid?': type(AccessPropertyValueSchema).and(
    type('unknown').describe(
      'Indicates whether users can use Android and Android-compatible Chrome OS devices to access their WorkSpaces.',
    ),
  ),
  'DeviceTypeChromeOs?': type(AccessPropertyValueSchema).and(
    type('unknown').describe(
      'Indicates whether users can use Chromebooks to access their WorkSpaces.',
    ),
  ),
  'DeviceTypeZeroClient?': type(AccessPropertyValueSchema).and(
    type('unknown').describe(
      'Indicates whether users can use zero client devices to access their WorkSpaces.',
    ),
  ),
  'DeviceTypeLinux?': type(AccessPropertyValueSchema).and(
    type('unknown').describe(
      'Indicates whether users can use Linux clients to access their WorkSpaces.',
    ),
  ),
}).describe(
  'The device types and operating systems that can be used to access a WorkSpace. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/workspaces-network-requirements.html">Amazon WorkSpaces Client Network Requirements</a>.',
)

export type WorkspaceAccessProperties = typeof WorkspaceAccessPropertiesSchema.infer

export const TenancySchema = type("'DEDICATED' | 'SHARED'")

export type Tenancy = typeof TenancySchema.infer

export const SelfservicePermissionsSchema = type({
  'RestartWorkspace?': type(ReconnectEnumSchema).and(
    type('unknown').describe('Specifies whether users can restart their WorkSpace.'),
  ),
  'IncreaseVolumeSize?': type(ReconnectEnumSchema).and(
    type('unknown').describe(
      'Specifies whether users can increase the volume size of the drives on their WorkSpace.',
    ),
  ),
  'ChangeComputeType?': type(ReconnectEnumSchema).and(
    type('unknown').describe(
      'Specifies whether users can change the compute type (bundle) for their WorkSpace.',
    ),
  ),
  'SwitchRunningMode?': type(ReconnectEnumSchema).and(
    type('unknown').describe(
      'Specifies whether users can switch the running mode of their WorkSpace.',
    ),
  ),
  'RebuildWorkspace?': type(ReconnectEnumSchema).and(
    type('unknown').describe(
      'Specifies whether users can rebuild the operating system of a WorkSpace to its original state.',
    ),
  ),
}).describe(
  'Describes the self-service permissions for a directory. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/enable-user-self-service-workspace-management.html">Enable Self-Service WorkSpace Management Capabilities for Your Users</a>.',
)

export type SelfservicePermissions = typeof SelfservicePermissionsSchema.infer

export const SamlStatusEnumSchema = type(
  "'DISABLED' | 'ENABLED' | 'ENABLED_WITH_DIRECTORY_LOGIN_FALLBACK'",
)

export type SamlStatusEnum = typeof SamlStatusEnumSchema.infer

export const SamlUserAccessUrlSchema = type('string')
  .and(/^(http|https)\:\/\/\S+$/)
  .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type SamlUserAccessUrl = typeof SamlUserAccessUrlSchema.infer

export const SamlPropertiesSchema = type({
  'Status?': type(SamlStatusEnumSchema).and(
    type('unknown').describe(
      '<p>Indicates the status of SAML 2.0 authentication. These statuses include the following.</p> <ul> <li> <p>If the setting is <code>DISABLED</code>, end users will be directed to login with their directory credentials.</p> </li> <li> <p>If the setting is <code>ENABLED</code>, end users will be directed to login via the user access URL. Users attempting to connect to WorkSpaces from a client application that does not support SAML 2.0 authentication will not be able to connect.</p> </li> <li> <p>If the setting is <code>ENABLED_WITH_DIRECTORY_LOGIN_FALLBACK</code>, end users will be directed to login via the user access URL on supported client applications, but will not prevent clients that do not support SAML 2.0 authentication from connecting as if SAML 2.0 authentication was disabled.</p> </li> </ul>',
    ),
  ),
  'UserAccessUrl?': type(SamlUserAccessUrlSchema).and(
    type('unknown').describe(
      'The SAML 2.0 identity provider (IdP) user access URL is the URL a user would navigate to in their web browser in order to federate from the IdP and directly access the application, without any SAML 2.0 service provider (SP) bindings.',
    ),
  ),
  'RelayStateParameterName?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The relay state parameter name supported by the SAML 2.0 identity provider (IdP). When the end user is redirected to the user access URL from the WorkSpaces client application, this relay state parameter name is appended as a query parameter to the URL along with the relay state endpoint to return the user to the client application session.</p> <p>To use SAML 2.0 authentication with WorkSpaces, the IdP must support IdP-initiated deep linking for the relay state URL. Consult your IdP documentation for more information.</p>',
    ),
  ),
}).describe(
  'Describes the enablement status, user access URL, and relay state parameter name that are used for configuring federation with an SAML 2.0 identity provider.',
)

export type SamlProperties = typeof SamlPropertiesSchema.infer

export const CertificateBasedAuthStatusEnumSchema = type("'DISABLED' | 'ENABLED'")

export type CertificateBasedAuthStatusEnum = typeof CertificateBasedAuthStatusEnumSchema.infer

export const CertificateAuthorityArnSchema = type('string')
  .and(/arn:[\w+=\/,.@-]+:[\w+=\/,.@-]+:[\w+=\/,.@-]*:[0-9]*:[\w+=,.@-]+(\/[\w+=,.@-]+)*/)
  .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type CertificateAuthorityArn = typeof CertificateAuthorityArnSchema.infer

export const CertificateBasedAuthPropertiesSchema = type({
  'Status?': type(CertificateBasedAuthStatusEnumSchema).and(
    type('unknown').describe('The status of the certificate-based authentication properties.'),
  ),
  'CertificateAuthorityArn?': type(CertificateAuthorityArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon Web Services Certificate Manager Private CA resource.',
    ),
  ),
}).describe(
  'Describes the properties of the certificate-based authentication you want to use with your WorkSpaces.',
)

export type CertificateBasedAuthProperties = typeof CertificateBasedAuthPropertiesSchema.infer

export const WorkspaceDirectorySchema = type({
  'DirectoryId?': type(DirectoryIdSchema).and(
    type('unknown').describe('The directory identifier.'),
  ),
  'Alias?': type(AliasSchema).and(type('unknown').describe('The directory alias.')),
  'DirectoryName?': type(DirectoryNameSchema).and(
    type('unknown').describe('The name of the directory.'),
  ),
  'RegistrationCode?': type(RegistrationCodeSchema).and(
    type('unknown').describe(
      'The registration code for the directory. This is the code that users enter in their Amazon WorkSpaces client application to connect to the directory.',
    ),
  ),
  'SubnetIds?': type(SubnetIdsSchema).and(
    type('unknown').describe('The identifiers of the subnets used with the directory.'),
  ),
  'DnsIpAddresses?': type(DnsIpAddressesSchema).and(
    type('unknown').describe('The IP addresses of the DNS servers for the directory.'),
  ),
  'CustomerUserName?': type(UserNameSchema).and(
    type('unknown').describe('The user name for the service account.'),
  ),
  'IamRoleId?': type(ARNSchema).and(
    type('unknown').describe(
      'The identifier of the IAM role. This is the role that allows Amazon WorkSpaces to make calls to other services, such as Amazon EC2, on your behalf.',
    ),
  ),
  'DirectoryType?': type(WorkspaceDirectoryTypeSchema).and(
    type('unknown').describe('The directory type.'),
  ),
  'WorkspaceSecurityGroupId?': type(SecurityGroupIdSchema).and(
    type('unknown').describe(
      'The identifier of the security group that is assigned to new WorkSpaces.',
    ),
  ),
  'State?': type(WorkspaceDirectoryStateSchema).and(
    type('unknown').describe(
      'The state of the directory\'s registration with Amazon WorkSpaces. After a directory is deregistered, the <code>DEREGISTERED</code> state is returned very briefly before the directory metadata is cleaned up, so this state is rarely returned. To confirm that a directory is deregistered, check for the directory ID by using <a href="https://docs.aws.amazon.com/workspaces/latest/api/API_DescribeWorkspaceDirectories.html"> DescribeWorkspaceDirectories</a>. If the directory ID isn\'t returned, then the directory has been successfully deregistered.',
    ),
  ),
  'WorkspaceCreationProperties?': type(DefaultWorkspaceCreationPropertiesSchema).and(
    type('unknown').describe(
      'The default creation properties for all WorkSpaces in the directory.',
    ),
  ),
  'ipGroupIds?': type(IpGroupIdListSchema).and(
    type('unknown').describe(
      'The identifiers of the IP access control groups associated with the directory.',
    ),
  ),
  'WorkspaceAccessProperties?': type(WorkspaceAccessPropertiesSchema).and(
    type('unknown').describe(
      'The devices and operating systems that users can use to access WorkSpaces.',
    ),
  ),
  'Tenancy?': type(TenancySchema).and(
    type('unknown').describe(
      'Specifies whether the directory is dedicated or shared. To use Bring Your Own License (BYOL), this value must be set to <code>DEDICATED</code>. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/byol-windows-images.html">Bring Your Own Windows Desktop Images</a>.',
    ),
  ),
  'SelfservicePermissions?': type(SelfservicePermissionsSchema).and(
    type('unknown').describe(
      'The default self-service permissions for WorkSpaces in the directory.',
    ),
  ),
  'SamlProperties?': type(SamlPropertiesSchema).and(
    type('unknown').describe(
      'Describes the enablement status, user access URL, and relay state parameter name that are used for configuring federation with an SAML 2.0 identity provider.',
    ),
  ),
  'CertificateBasedAuthProperties?': type(CertificateBasedAuthPropertiesSchema).and(
    type('unknown').describe(
      'The certificate-based authentication properties used to authenticate SAML 2.0 Identity Provider (IdP) user identities to Active Directory for WorkSpaces login.',
    ),
  ),
}).describe('Describes a directory that is used with Amazon WorkSpaces.')

export type WorkspaceDirectory = typeof WorkspaceDirectorySchema.infer

export const DirectoryListSchema = type(WorkspaceDirectorySchema).array()

export type DirectoryList = typeof DirectoryListSchema.infer

export const DescribeWorkspaceDirectoriesResultSchema = type({
  'Directories?': type(DirectoryListSchema).and(
    type('unknown').describe('Information about the directories.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. This value is null when there are no more results to return. ',
    ),
  ),
})

export type DescribeWorkspaceDirectoriesResult =
  typeof DescribeWorkspaceDirectoriesResultSchema.infer

export const DirectoryIdListSchema = type(type(DirectoryIdSchema).array()).and(
  type('1 <= unknown[] <= 25'),
)

export type DirectoryIdList = typeof DirectoryIdListSchema.infer

export const DescribeWorkspaceDirectoriesRequestSchema = type({
  'DirectoryIds?': type(DirectoryIdListSchema).and(
    type('unknown').describe(
      'The identifiers of the directories. If the value is null, all directories are retrieved.',
    ),
  ),
  'Limit?': type(LimitSchema).and(
    type('unknown').describe('The maximum number of directories to return.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.',
    ),
  ),
})

export type DescribeWorkspaceDirectoriesRequest =
  typeof DescribeWorkspaceDirectoriesRequestSchema.infer

export const ImagePermissionSchema = type({
  'SharedAccountId?': type(AwsAccountSchema).and(
    type('unknown').describe(
      'The identifier of the Amazon Web Services account that an image has been shared with.',
    ),
  ),
}).describe(
  'Describes the Amazon Web Services accounts that have been granted permission to use a shared image. For more information about sharing images, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/share-custom-image.html"> Share or Unshare a Custom WorkSpaces Image</a>.',
)

export type ImagePermission = typeof ImagePermissionSchema.infer

export const ImagePermissionsSchema = type(ImagePermissionSchema).array()

export type ImagePermissions = typeof ImagePermissionsSchema.infer

export const DescribeWorkspaceImagePermissionsResultSchema = type({
  'ImageId?': type(WorkspaceImageIdSchema).and(
    type('unknown').describe('The identifier of the image.'),
  ),
  'ImagePermissions?': type(ImagePermissionsSchema).and(
    type('unknown').describe(
      'The identifiers of the Amazon Web Services accounts that the image has been shared with.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. This value is null when there are no more results to return. ',
    ),
  ),
})

export type DescribeWorkspaceImagePermissionsResult =
  typeof DescribeWorkspaceImagePermissionsResultSchema.infer

export const DescribeWorkspaceImagePermissionsRequestSchema = type({
  ImageId: type(WorkspaceImageIdSchema).and(
    type('unknown').describe('The identifier of the image.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.',
    ),
  ),
  'MaxResults?': type(LimitSchema).and(
    type('unknown').describe('The maximum number of items to return.'),
  ),
})

export type DescribeWorkspaceImagePermissionsRequest =
  typeof DescribeWorkspaceImagePermissionsRequestSchema.infer

export const WorkspaceImageErrorCodeSchema = type('string')

export type WorkspaceImageErrorCode = typeof WorkspaceImageErrorCodeSchema.infer

export const UpdateDescriptionSchema = type('string')
  .and(/^[a-zA-Z0-9_.\/() -]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type UpdateDescription = typeof UpdateDescriptionSchema.infer

export const UpdateResultSchema = type({
  'UpdateAvailable?': type(BooleanObjectSchema).and(
    type('unknown').describe(
      'Indicates whether updated drivers or other components are available for the specified WorkSpace image.',
    ),
  ),
  'Description?': type(UpdateDescriptionSchema).and(
    type('unknown').describe(
      'A description of whether updates for the WorkSpace image are pending or available.',
    ),
  ),
}).describe(
  '<p>Describes whether a WorkSpace image needs to be updated with the latest drivers and other components required by Amazon WorkSpaces.</p> <note> <p>Only Windows 10 WorkSpace images can be programmatically updated at this time.</p> </note>',
)

export type UpdateResult = typeof UpdateResultSchema.infer

export const WorkspaceImageSchema = type({
  'ImageId?': type(WorkspaceImageIdSchema).and(
    type('unknown').describe('The identifier of the image.'),
  ),
  'Name?': type(WorkspaceImageNameSchema).and(type('unknown').describe('The name of the image.')),
  'Description?': type(WorkspaceImageDescriptionSchema).and(
    type('unknown').describe('The description of the image.'),
  ),
  'OperatingSystem?': type(OperatingSystemSchema).and(
    type('unknown').describe('The operating system that the image is running. '),
  ),
  'State?': type(WorkspaceImageStateSchema).and(
    type('unknown').describe('The status of the image.'),
  ),
  'RequiredTenancy?': type(WorkspaceImageRequiredTenancySchema).and(
    type('unknown').describe(
      'Specifies whether the image is running on dedicated hardware. When Bring Your Own License (BYOL) is enabled, this value is set to <code>DEDICATED</code>. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/byol-windows-images.html">Bring Your Own Windows Desktop Images</a>.',
    ),
  ),
  'ErrorCode?': type(WorkspaceImageErrorCodeSchema).and(
    type('unknown').describe('The error code that is returned for the image.'),
  ),
  'ErrorMessage?': type(DescriptionSchema).and(
    type('unknown').describe('The text of the error message that is returned for the image.'),
  ),
  'Created?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date when the image was created. If the image has been shared, the Amazon Web Services account that the image has been shared with sees the original creation date of the image.',
    ),
  ),
  'OwnerAccountId?': type(AwsAccountSchema).and(
    type('unknown').describe(
      'The identifier of the Amazon Web Services account that owns the image.',
    ),
  ),
  'Updates?': type(UpdateResultSchema).and(
    type('unknown').describe('The updates (if any) that are available for the specified image.'),
  ),
}).describe('Describes a WorkSpace image.')

export type WorkspaceImage = typeof WorkspaceImageSchema.infer

export const WorkspaceImageListSchema = type(WorkspaceImageSchema).array()

export type WorkspaceImageList = typeof WorkspaceImageListSchema.infer

export const DescribeWorkspaceImagesResultSchema = type({
  'Images?': type(WorkspaceImageListSchema).and(
    type('unknown').describe('Information about the images.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. This value is null when there are no more results to return. ',
    ),
  ),
})

export type DescribeWorkspaceImagesResult = typeof DescribeWorkspaceImagesResultSchema.infer

export const WorkspaceImageIdListSchema = type(type(WorkspaceImageIdSchema).array()).and(
  type('1 <= unknown[] <= 25'),
)

export type WorkspaceImageIdList = typeof WorkspaceImageIdListSchema.infer

export const ImageTypeSchema = type("'OWNED' | 'SHARED'")

export type ImageType = typeof ImageTypeSchema.infer

export const DescribeWorkspaceImagesRequestSchema = type({
  'ImageIds?': type(WorkspaceImageIdListSchema).and(
    type('unknown').describe('The identifier of the image.'),
  ),
  'ImageType?': type(ImageTypeSchema).and(
    type('unknown').describe('The type (owned or shared) of the image.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.',
    ),
  ),
  'MaxResults?': type(LimitSchema).and(
    type('unknown').describe('The maximum number of items to return.'),
  ),
})

export type DescribeWorkspaceImagesRequest = typeof DescribeWorkspaceImagesRequestSchema.infer

export const SnapshotSchema = type({
  'SnapshotTime?': type(TimestampSchema).and(
    type('unknown').describe('The time when the snapshot was created.'),
  ),
}).describe('Describes a snapshot.')

export type Snapshot = typeof SnapshotSchema.infer

export const SnapshotListSchema = type(SnapshotSchema).array()

export type SnapshotList = typeof SnapshotListSchema.infer

export const DescribeWorkspaceSnapshotsResultSchema = type({
  'RebuildSnapshots?': type(SnapshotListSchema).and(
    type('unknown').describe(
      'Information about the snapshots that can be used to rebuild a WorkSpace. These snapshots include the user volume.',
    ),
  ),
  'RestoreSnapshots?': type(SnapshotListSchema).and(
    type('unknown').describe(
      'Information about the snapshots that can be used to restore a WorkSpace. These snapshots include both the root volume and the user volume.',
    ),
  ),
})

export type DescribeWorkspaceSnapshotsResult = typeof DescribeWorkspaceSnapshotsResultSchema.infer

export const DescribeWorkspaceSnapshotsRequestSchema = type({
  WorkspaceId: type(WorkspaceIdSchema).and(
    type('unknown').describe('The identifier of the WorkSpace.'),
  ),
})

export type DescribeWorkspaceSnapshotsRequest = typeof DescribeWorkspaceSnapshotsRequestSchema.infer

export const DescribeWorkspacesResultSchema = type({
  'Workspaces?': type(WorkspaceListSchema).and(
    type('unknown').describe(
      '<p>Information about the WorkSpaces.</p> <p>Because <a>CreateWorkspaces</a> is an asynchronous operation, some of the returned information could be incomplete.</p>',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. This value is null when there are no more results to return. ',
    ),
  ),
})

export type DescribeWorkspacesResult = typeof DescribeWorkspacesResultSchema.infer

export const WorkspaceIdListSchema = type(type(WorkspaceIdSchema).array()).and(
  type('1 <= unknown[] <= 25'),
)

export type WorkspaceIdList = typeof WorkspaceIdListSchema.infer

export const DescribeWorkspacesRequestSchema = type({
  'WorkspaceIds?': type(WorkspaceIdListSchema).and(
    type('unknown').describe(
      '<p>The identifiers of the WorkSpaces. You cannot combine this parameter with any other filter.</p> <p>Because the <a>CreateWorkspaces</a> operation is asynchronous, the identifier it returns is not immediately available. If you immediately call <a>DescribeWorkspaces</a> with this identifier, no information is returned.</p>',
    ),
  ),
  'DirectoryId?': type(DirectoryIdSchema).and(
    type('unknown').describe(
      'The identifier of the directory. In addition, you can optionally specify a specific directory user (see <code>UserName</code>). You cannot combine this parameter with any other filter.',
    ),
  ),
  'UserName?': type(UserNameSchema).and(
    type('unknown').describe(
      'The name of the directory user. You must specify this parameter with <code>DirectoryId</code>.',
    ),
  ),
  'BundleId?': type(BundleIdSchema).and(
    type('unknown').describe(
      'The identifier of the bundle. All WorkSpaces that are created from this bundle are retrieved. You cannot combine this parameter with any other filter.',
    ),
  ),
  'Limit?': type(LimitSchema).and(
    type('unknown').describe('The maximum number of items to return.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.',
    ),
  ),
})

export type DescribeWorkspacesRequest = typeof DescribeWorkspacesRequestSchema.infer

export const ConnectionStateSchema = type("'CONNECTED' | 'DISCONNECTED' | 'UNKNOWN'")

export type ConnectionState = typeof ConnectionStateSchema.infer

export const WorkspaceConnectionStatusSchema = type({
  'WorkspaceId?': type(WorkspaceIdSchema).and(
    type('unknown').describe('The identifier of the WorkSpace.'),
  ),
  'ConnectionState?': type(ConnectionStateSchema).and(
    type('unknown').describe(
      'The connection state of the WorkSpace. The connection state is unknown if the WorkSpace is stopped.',
    ),
  ),
  'ConnectionStateCheckTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('The timestamp of the connection status check.'),
  ),
  'LastKnownUserConnectionTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('The timestamp of the last known user connection.'),
  ),
}).describe('Describes the connection status of a WorkSpace.')

export type WorkspaceConnectionStatus = typeof WorkspaceConnectionStatusSchema.infer

export const WorkspaceConnectionStatusListSchema = type(WorkspaceConnectionStatusSchema).array()

export type WorkspaceConnectionStatusList = typeof WorkspaceConnectionStatusListSchema.infer

export const DescribeWorkspacesConnectionStatusResultSchema = type({
  'WorkspacesConnectionStatus?': type(WorkspaceConnectionStatusListSchema).and(
    type('unknown').describe('Information about the connection status of the WorkSpace.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. This value is null when there are no more results to return. ',
    ),
  ),
})

export type DescribeWorkspacesConnectionStatusResult =
  typeof DescribeWorkspacesConnectionStatusResultSchema.infer

export const DescribeWorkspacesConnectionStatusRequestSchema = type({
  'WorkspaceIds?': type(WorkspaceIdListSchema).and(
    type('unknown').describe(
      'The identifiers of the WorkSpaces. You can specify up to 25 WorkSpaces.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.',
    ),
  ),
})

export type DescribeWorkspacesConnectionStatusRequest =
  typeof DescribeWorkspacesConnectionStatusRequestSchema.infer

export const DisassociateConnectionAliasResultSchema = type({})

export type DisassociateConnectionAliasResult = typeof DisassociateConnectionAliasResultSchema.infer

export const DisassociateConnectionAliasRequestSchema = type({
  AliasId: type(ConnectionAliasIdSchema).and(
    type('unknown').describe('The identifier of the connection alias to disassociate.'),
  ),
})

export type DisassociateConnectionAliasRequest =
  typeof DisassociateConnectionAliasRequestSchema.infer

export const DisassociateIpGroupsResultSchema = type({})

export type DisassociateIpGroupsResult = typeof DisassociateIpGroupsResultSchema.infer

export const DisassociateIpGroupsRequestSchema = type({
  DirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe('The identifier of the directory.'),
  ),
  GroupIds: type(IpGroupIdListSchema).and(
    type('unknown').describe('The identifiers of one or more IP access control groups.'),
  ),
})

export type DisassociateIpGroupsRequest = typeof DisassociateIpGroupsRequestSchema.infer

export const ImportClientBrandingResultSchema = type({
  'DeviceTypeWindows?': type(DefaultClientBrandingAttributesSchema).and(
    type('unknown').describe('The branding information configured for Windows devices.'),
  ),
  'DeviceTypeOsx?': type(DefaultClientBrandingAttributesSchema).and(
    type('unknown').describe('The branding information configured for macOS devices.'),
  ),
  'DeviceTypeAndroid?': type(DefaultClientBrandingAttributesSchema).and(
    type('unknown').describe('The branding information configured for Android devices.'),
  ),
  'DeviceTypeIos?': type(IosClientBrandingAttributesSchema).and(
    type('unknown').describe('The branding information configured for iOS devices.'),
  ),
  'DeviceTypeLinux?': type(DefaultClientBrandingAttributesSchema).and(
    type('unknown').describe('The branding information configured for Linux devices.'),
  ),
  'DeviceTypeWeb?': type(DefaultClientBrandingAttributesSchema).and(
    type('unknown').describe('The branding information configured for web access.'),
  ),
})

export type ImportClientBrandingResult = typeof ImportClientBrandingResultSchema.infer

export const DefaultLogoSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1500000 || ctx.mustBe('at most 1500000 characters'))

export type DefaultLogo = typeof DefaultLogoSchema.infer

export const DefaultImportClientBrandingAttributesSchema = type({
  'Logo?': type(DefaultLogoSchema).and(
    type('unknown').describe(
      'The logo. The only image format accepted is a binary data object that is converted from a <code>.png</code> file.',
    ),
  ),
  'SupportEmail?': type(ClientEmailSchema).and(
    type('unknown').describe(
      "<p>The support email. The company's customer support email address.</p> <note> <ul> <li> <p>In each platform type, the <code>SupportEmail</code> and <code>SupportLink</code> parameters are mutually exclusive. You can specify one parameter for each platform type, but not both.</p> </li> <li> <p>The default email is <code>workspaces-feedback@amazon.com</code>.</p> </li> </ul> </note>",
    ),
  ),
  'SupportLink?': type(ClientUrlSchema).and(
    type('unknown').describe(
      "<p>The support link. The link for the company's customer support page for their WorkSpace.</p> <note> <ul> <li> <p>In each platform type, the <code>SupportEmail</code> and <code>SupportLink</code> parameters are mutually exclusive. You can specify one parameter for each platform type, but not both.</p> </li> <li> <p>The default support link is <code>workspaces-feedback@amazon.com</code>.</p> </li> </ul> </note>",
    ),
  ),
  'ForgotPasswordLink?': type(ClientUrlSchema).and(
    type('unknown').describe(
      'The forgotten password link. This is the web address that users can go to if they forget the password for their WorkSpace.',
    ),
  ),
  'LoginMessage?': type(LoginMessageSchema).and(
    type('unknown').describe(
      'The login message. Specified as a key value pair, in which the key is a locale and the value is the localized message for that locale. The only key supported is <code>en_US</code>. The HTML tags supported include the following: <code>a, b, blockquote, br, cite, code, dd, dl, dt, div, em, i, li, ol, p, pre, q, small, span, strike, strong, sub, sup, u, ul</code>.',
    ),
  ),
}).describe(
  '<p>The default client branding attributes to be imported. These attributes display on the client login screen.</p> <important> <p>Client branding attributes are public facing. Ensure that you do not include sensitive information.</p> </important>',
)

export type DefaultImportClientBrandingAttributes =
  typeof DefaultImportClientBrandingAttributesSchema.infer

export const IosLogoSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 447000 || ctx.mustBe('at most 447000 characters'))

export type IosLogo = typeof IosLogoSchema.infer

export const Ios2XLogoSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1770000 || ctx.mustBe('at most 1770000 characters'))

export type Ios2XLogo = typeof Ios2XLogoSchema.infer

export const Ios3XLogoSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1770000 || ctx.mustBe('at most 1770000 characters'))

export type Ios3XLogo = typeof Ios3XLogoSchema.infer

export const IosImportClientBrandingAttributesSchema = type({
  'Logo?': type(IosLogoSchema).and(
    type('unknown').describe(
      'The logo. This is the standard-resolution display that has a 1:1 pixel density (or @1x), where one pixel is equal to one point. The only image format accepted is a binary data object that is converted from a <code>.png</code> file.',
    ),
  ),
  'Logo2x?': type(Ios2XLogoSchema).and(
    type('unknown').describe(
      '<p>The @2x version of the logo. This is the higher resolution display that offers a scale factor of 2.0 (or @2x). The only image format accepted is a binary data object that is converted from a <code>.png</code> file.</p> <note> <p> For more information about iOS image size and resolution, see <a href="https://developer.apple.com/design/human-interface-guidelines/ios/icons-and-images/image-size-and-resolution/">Image Size and Resolution </a> in the <i>Apple Human Interface Guidelines</i>.</p> </note>',
    ),
  ),
  'Logo3x?': type(Ios3XLogoSchema).and(
    type('unknown').describe(
      '<p>The @3x version of the logo. This is the higher resolution display that offers a scale factor of 3.0 (or @3x). The only image format accepted is a binary data object that is converted from a <code>.png</code> file.</p> <note> <p> For more information about iOS image size and resolution, see <a href="https://developer.apple.com/design/human-interface-guidelines/ios/icons-and-images/image-size-and-resolution/">Image Size and Resolution </a> in the <i>Apple Human Interface Guidelines</i>.</p> </note>',
    ),
  ),
  'SupportEmail?': type(ClientEmailSchema).and(
    type('unknown').describe(
      "<p>The support email. The company's customer support email address.</p> <note> <ul> <li> <p>In each platform type, the <code>SupportEmail</code> and <code>SupportLink</code> parameters are mutually exclusive. You can specify one parameter for each platform type, but not both.</p> </li> <li> <p>The default email is <code>workspaces-feedback@amazon.com</code>.</p> </li> </ul> </note>",
    ),
  ),
  'SupportLink?': type(ClientUrlSchema).and(
    type('unknown').describe(
      "<p>The support link. The link for the company's customer support page for their WorkSpace.</p> <note> <ul> <li> <p>In each platform type, the <code>SupportEmail</code> and <code>SupportLink</code> parameters are mutually exclusive. You can specify one parameter for each platform type, but not both.</p> </li> <li> <p>The default support link is <code>workspaces-feedback@amazon.com</code>.</p> </li> </ul> </note>",
    ),
  ),
  'ForgotPasswordLink?': type(ClientUrlSchema).and(
    type('unknown').describe(
      'The forgotten password link. This is the web address that users can go to if they forget the password for their WorkSpace.',
    ),
  ),
  'LoginMessage?': type(LoginMessageSchema).and(
    type('unknown').describe(
      'The login message. Specified as a key value pair, in which the key is a locale and the value is the localized message for that locale. The only key supported is <code>en_US</code>. The HTML tags supported include the following: <code>a, b, blockquote, br, cite, code, dd, dl, dt, div, em, i, li, ol, p, pre, q, small, span, strike, strong, sub, sup, u, ul</code>.',
    ),
  ),
}).describe(
  '<p>The client branding attributes to import for iOS device types. These attributes are displayed on the iOS client login screen.</p> <important> <p>Client branding attributes are public facing. Ensure you do not include sensitive information.</p> </important>',
)

export type IosImportClientBrandingAttributes = typeof IosImportClientBrandingAttributesSchema.infer

export const ImportClientBrandingRequestSchema = type({
  ResourceId: type(DirectoryIdSchema).and(
    type('unknown').describe(
      'The directory identifier of the WorkSpace for which you want to import client branding.',
    ),
  ),
  'DeviceTypeWindows?': type(DefaultImportClientBrandingAttributesSchema).and(
    type('unknown').describe('The branding information to import for Windows devices.'),
  ),
  'DeviceTypeOsx?': type(DefaultImportClientBrandingAttributesSchema).and(
    type('unknown').describe('The branding information to import for macOS devices.'),
  ),
  'DeviceTypeAndroid?': type(DefaultImportClientBrandingAttributesSchema).and(
    type('unknown').describe('The branding information to import for Android devices.'),
  ),
  'DeviceTypeIos?': type(IosImportClientBrandingAttributesSchema).and(
    type('unknown').describe('The branding information to import for iOS devices.'),
  ),
  'DeviceTypeLinux?': type(DefaultImportClientBrandingAttributesSchema).and(
    type('unknown').describe('The branding information to import for Linux devices.'),
  ),
  'DeviceTypeWeb?': type(DefaultImportClientBrandingAttributesSchema).and(
    type('unknown').describe('The branding information to import for web access.'),
  ),
})

export type ImportClientBrandingRequest = typeof ImportClientBrandingRequestSchema.infer

export const ImportWorkspaceImageResultSchema = type({
  'ImageId?': type(WorkspaceImageIdSchema).and(
    type('unknown').describe('The identifier of the WorkSpace image.'),
  ),
})

export type ImportWorkspaceImageResult = typeof ImportWorkspaceImageResultSchema.infer

export const Ec2ImageIdSchema = type('string').and(/^ami\-([a-f0-9]{8}|[a-f0-9]{17})$/)

export type Ec2ImageId = typeof Ec2ImageIdSchema.infer

export const WorkspaceImageIngestionProcessSchema = type(
  "'BYOL_REGULAR' | 'BYOL_GRAPHICS' | 'BYOL_GRAPHICSPRO' | 'BYOL_GRAPHICS_G4DN' | 'BYOL_REGULAR_WSP' | 'BYOL_REGULAR_BYOP' | 'BYOL_GRAPHICS_G4DN_BYOP'",
)

export type WorkspaceImageIngestionProcess = typeof WorkspaceImageIngestionProcessSchema.infer

export const ApplicationSchema = type("'Microsoft_Office_2016' | 'Microsoft_Office_2019'")

export type Application = typeof ApplicationSchema.infer

export const ApplicationListSchema = type(type(ApplicationSchema).array()).and(
  type('1 <= unknown[] <= 5'),
)

export type ApplicationList = typeof ApplicationListSchema.infer

export const ImportWorkspaceImageRequestSchema = type({
  Ec2ImageId: type(Ec2ImageIdSchema).and(
    type('unknown').describe('The identifier of the EC2 image.'),
  ),
  IngestionProcess: type(WorkspaceImageIngestionProcessSchema).and(
    type('unknown').describe(
      '<p>The ingestion process to be used when importing the image, depending on which protocol you want to use for your BYOL Workspace image, either PCoIP, WorkSpaces Streaming Protocol (WSP), or bring your own protocol (BYOP). To use WSP, specify a value that ends in <code>_WSP</code>. To use PCoIP, specify a value that does not end in <code>_WSP</code>. To use BYOP, specify a value that ends in <code>_BYOP</code>.</p> <p>For non-GPU-enabled bundles (bundles other than Graphics or GraphicsPro), specify <code>BYOL_REGULAR</code>, <code>BYOL_REGULAR_WSP</code>, or <code>BYOL_REGULAR_BYOP</code>, depending on the protocol.</p> <note> <p>The <code>BYOL_REGULAR_BYOP</code> and <code>BYOL_GRAPHICS_G4DN_BYOP</code> values are only supported by Amazon WorkSpaces Core. Contact your account team to be allow-listed to use these values. For more information, see <a href="http://aws.amazon.com/workspaces/core/">Amazon WorkSpaces Core</a>.</p> </note>',
    ),
  ),
  ImageName: type(WorkspaceImageNameSchema).and(
    type('unknown').describe('The name of the WorkSpace image.'),
  ),
  ImageDescription: type(WorkspaceImageDescriptionSchema).and(
    type('unknown').describe('The description of the WorkSpace image.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The tags. Each WorkSpaces resource can have a maximum of 50 tags.'),
  ),
  'Applications?': type(ApplicationListSchema).and(
    type('unknown').describe(
      '<p>If specified, the version of Microsoft Office to subscribe to. Valid only for Windows 10 BYOL images. For more information about subscribing to Office for BYOL images, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/byol-windows-images.html"> Bring Your Own Windows Desktop Licenses</a>.</p> <note> <p>Although this parameter is an array, only one item is allowed at this time.</p> </note>',
    ),
  ),
})

export type ImportWorkspaceImageRequest = typeof ImportWorkspaceImageRequestSchema.infer

export const DedicatedTenancyCidrRangeListSchema = type(
  DedicatedTenancyManagementCidrRangeSchema,
).array()

export type DedicatedTenancyCidrRangeList = typeof DedicatedTenancyCidrRangeListSchema.infer

export const ListAvailableManagementCidrRangesResultSchema = type({
  'ManagementCidrRanges?': type(DedicatedTenancyCidrRangeListSchema).and(
    type('unknown').describe(
      'The list of available IP address ranges, specified as IPv4 CIDR blocks.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. This value is null when there are no more results to return. ',
    ),
  ),
})

export type ListAvailableManagementCidrRangesResult =
  typeof ListAvailableManagementCidrRangesResultSchema.infer

export const ManagementCidrRangeConstraintSchema = type('string').and(
  /^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])(\/(3[0-2]|[1-2][0-9]|[0-9]))$/,
)

export type ManagementCidrRangeConstraint = typeof ManagementCidrRangeConstraintSchema.infer

export const ManagementCidrRangeMaxResultsSchema = type('number.integer >= 1 & number.integer <= 5')

export type ManagementCidrRangeMaxResults = typeof ManagementCidrRangeMaxResultsSchema.infer

export const ListAvailableManagementCidrRangesRequestSchema = type({
  ManagementCidrRangeConstraint: type(ManagementCidrRangeConstraintSchema).and(
    type('unknown').describe(
      'The IP address range to search. Specify an IP address range that is compatible with your network and in CIDR notation (that is, specify the range as an IPv4 CIDR block).',
    ),
  ),
  'MaxResults?': type(ManagementCidrRangeMaxResultsSchema).and(
    type('unknown').describe('The maximum number of items to return.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.',
    ),
  ),
})

export type ListAvailableManagementCidrRangesRequest =
  typeof ListAvailableManagementCidrRangesRequestSchema.infer

export const MigrateWorkspaceResultSchema = type({
  'SourceWorkspaceId?': type(WorkspaceIdSchema).and(
    type('unknown').describe('The original identifier of the WorkSpace that is being migrated.'),
  ),
  'TargetWorkspaceId?': type(WorkspaceIdSchema).and(
    type('unknown').describe(
      'The new identifier of the WorkSpace that is being migrated. If the migration does not succeed, the target WorkSpace ID will not be used, and the WorkSpace will still have the original WorkSpace ID.',
    ),
  ),
})

export type MigrateWorkspaceResult = typeof MigrateWorkspaceResultSchema.infer

export const MigrateWorkspaceRequestSchema = type({
  SourceWorkspaceId: type(WorkspaceIdSchema).and(
    type('unknown').describe('The identifier of the WorkSpace to migrate from.'),
  ),
  BundleId: type(BundleIdSchema).and(
    type('unknown').describe(
      'The identifier of the target bundle type to migrate the WorkSpace to.',
    ),
  ),
})

export type MigrateWorkspaceRequest = typeof MigrateWorkspaceRequestSchema.infer

export const OperationInProgressExceptionSchema = type('unknown')

export type OperationInProgressException = typeof OperationInProgressExceptionSchema.infer

export const ModifyAccountResultSchema = type({})

export type ModifyAccountResult = typeof ModifyAccountResultSchema.infer

export const DedicatedTenancySupportEnumSchema = type("'ENABLED'")

export type DedicatedTenancySupportEnum = typeof DedicatedTenancySupportEnumSchema.infer

export const ModifyAccountRequestSchema = type({
  'DedicatedTenancySupport?': type(DedicatedTenancySupportEnumSchema).and(
    type('unknown').describe('The status of BYOL.'),
  ),
  'DedicatedTenancyManagementCidrRange?': type(DedicatedTenancyManagementCidrRangeSchema).and(
    type('unknown').describe(
      'The IP address range, specified as an IPv4 CIDR block, for the management network interface. Specify an IP address range that is compatible with your network and in CIDR notation (that is, specify the range as an IPv4 CIDR block). The CIDR block size must be /16 (for example, 203.0.113.25/16). It must also be specified as available by the <code>ListAvailableManagementCidrRanges</code> operation.',
    ),
  ),
})

export type ModifyAccountRequest = typeof ModifyAccountRequestSchema.infer

export const ModifyCertificateBasedAuthPropertiesResultSchema = type({})

export type ModifyCertificateBasedAuthPropertiesResult =
  typeof ModifyCertificateBasedAuthPropertiesResultSchema.infer

export const DeletableCertificateBasedAuthPropertySchema = type(
  "'CERTIFICATE_BASED_AUTH_PROPERTIES_CERTIFICATE_AUTHORITY_ARN'",
)

export type DeletableCertificateBasedAuthProperty =
  typeof DeletableCertificateBasedAuthPropertySchema.infer

export const DeletableCertificateBasedAuthPropertiesListSchema = type(
  DeletableCertificateBasedAuthPropertySchema,
).array()

export type DeletableCertificateBasedAuthPropertiesList =
  typeof DeletableCertificateBasedAuthPropertiesListSchema.infer

export const ModifyCertificateBasedAuthPropertiesRequestSchema = type({
  ResourceId: type(DirectoryIdSchema).and(
    type('unknown').describe('The resource identifiers, in the form of directory IDs.'),
  ),
  'CertificateBasedAuthProperties?': type(CertificateBasedAuthPropertiesSchema).and(
    type('unknown').describe('The properties of the certificate-based authentication.'),
  ),
  'PropertiesToDelete?': type(DeletableCertificateBasedAuthPropertiesListSchema).and(
    type('unknown').describe(
      'The properties of the certificate-based authentication you want to delete.',
    ),
  ),
})

export type ModifyCertificateBasedAuthPropertiesRequest =
  typeof ModifyCertificateBasedAuthPropertiesRequestSchema.infer

export const ModifyClientPropertiesResultSchema = type({})

export type ModifyClientPropertiesResult = typeof ModifyClientPropertiesResultSchema.infer

export const ModifyClientPropertiesRequestSchema = type({
  ResourceId: type(NonEmptyStringSchema).and(
    type('unknown').describe('The resource identifiers, in the form of directory IDs.'),
  ),
  ClientProperties: type(ClientPropertiesSchema).and(
    type('unknown').describe('Information about the Amazon WorkSpaces client.'),
  ),
})

export type ModifyClientPropertiesRequest = typeof ModifyClientPropertiesRequestSchema.infer

export const ModifySamlPropertiesResultSchema = type({})

export type ModifySamlPropertiesResult = typeof ModifySamlPropertiesResultSchema.infer

export const DeletableSamlPropertySchema = type(
  "'SAML_PROPERTIES_USER_ACCESS_URL' | 'SAML_PROPERTIES_RELAY_STATE_PARAMETER_NAME'",
)

export type DeletableSamlProperty = typeof DeletableSamlPropertySchema.infer

export const DeletableSamlPropertiesListSchema = type(DeletableSamlPropertySchema).array()

export type DeletableSamlPropertiesList = typeof DeletableSamlPropertiesListSchema.infer

export const ModifySamlPropertiesRequestSchema = type({
  ResourceId: type(DirectoryIdSchema).and(
    type('unknown').describe(
      'The directory identifier for which you want to configure SAML properties.',
    ),
  ),
  'SamlProperties?': type(SamlPropertiesSchema).and(
    type('unknown').describe('The properties for configuring SAML 2.0 authentication.'),
  ),
  'PropertiesToDelete?': type(DeletableSamlPropertiesListSchema).and(
    type('unknown').describe(
      '<p>The SAML properties to delete as part of your request.</p> <p>Specify one of the following options:</p> <ul> <li> <p> <code>SAML_PROPERTIES_USER_ACCESS_URL</code> to delete the user access URL.</p> </li> <li> <p> <code>SAML_PROPERTIES_RELAY_STATE_PARAMETER_NAME</code> to delete the relay state parameter name.</p> </li> </ul>',
    ),
  ),
})

export type ModifySamlPropertiesRequest = typeof ModifySamlPropertiesRequestSchema.infer

export const ModifySelfservicePermissionsResultSchema = type({})

export type ModifySelfservicePermissionsResult =
  typeof ModifySelfservicePermissionsResultSchema.infer

export const ModifySelfservicePermissionsRequestSchema = type({
  ResourceId: type(DirectoryIdSchema).and(
    type('unknown').describe('The identifier of the directory.'),
  ),
  SelfservicePermissions: type(SelfservicePermissionsSchema).and(
    type('unknown').describe('The permissions to enable or disable self-service capabilities.'),
  ),
})

export type ModifySelfservicePermissionsRequest =
  typeof ModifySelfservicePermissionsRequestSchema.infer

export const ModifyWorkspaceAccessPropertiesResultSchema = type({})

export type ModifyWorkspaceAccessPropertiesResult =
  typeof ModifyWorkspaceAccessPropertiesResultSchema.infer

export const ModifyWorkspaceAccessPropertiesRequestSchema = type({
  ResourceId: type(DirectoryIdSchema).and(
    type('unknown').describe('The identifier of the directory.'),
  ),
  WorkspaceAccessProperties: type(WorkspaceAccessPropertiesSchema).and(
    type('unknown').describe(
      'The device types and operating systems to enable or disable for access.',
    ),
  ),
})

export type ModifyWorkspaceAccessPropertiesRequest =
  typeof ModifyWorkspaceAccessPropertiesRequestSchema.infer

export const ModifyWorkspaceCreationPropertiesResultSchema = type({})

export type ModifyWorkspaceCreationPropertiesResult =
  typeof ModifyWorkspaceCreationPropertiesResultSchema.infer

export const WorkspaceCreationPropertiesSchema = type({
  'EnableWorkDocs?': type(BooleanObjectSchema).and(
    type('unknown').describe(
      '<p>Indicates whether Amazon WorkDocs is enabled for your WorkSpaces.</p> <note> <p>If WorkDocs is already enabled for a WorkSpaces directory and you disable it, new WorkSpaces launched in the directory will not have WorkDocs enabled. However, WorkDocs remains enabled for any existing WorkSpaces, unless you either disable users\' access to WorkDocs or you delete the WorkDocs site. To disable users\' access to WorkDocs, see <a href="https://docs.aws.amazon.com/workdocs/latest/adminguide/inactive-user.html">Disabling Users</a> in the <i>Amazon WorkDocs Administration Guide</i>. To delete a WorkDocs site, see <a href="https://docs.aws.amazon.com/workdocs/latest/adminguide/manage-sites.html">Deleting a Site</a> in the <i>Amazon WorkDocs Administration Guide</i>.</p> <p>If you enable WorkDocs on a directory that already has existing WorkSpaces, the existing WorkSpaces and any new WorkSpaces that are launched in the directory will have WorkDocs enabled.</p> </note>',
    ),
  ),
  'EnableInternetAccess?': type(BooleanObjectSchema).and(
    type('unknown').describe('Indicates whether internet access is enabled for your WorkSpaces.'),
  ),
  'DefaultOu?': type(DefaultOuSchema).and(
    type('unknown').describe(
      '<p>The default organizational unit (OU) for your WorkSpaces directories. This string must be the full Lightweight Directory Access Protocol (LDAP) distinguished name for the target domain and OU. It must be in the form <code>"OU=<i>value</i>,DC=<i>value</i>,DC=<i>value</i>"</code>, where <i>value</i> is any string of characters, and the number of domain components (DCs) is two or more. For example, <code>OU=WorkSpaces_machines,DC=machines,DC=example,DC=com</code>. </p> <important> <ul> <li> <p>To avoid errors, certain characters in the distinguished name must be escaped. For more information, see <a href="https://docs.microsoft.com/previous-versions/windows/desktop/ldap/distinguished-names"> Distinguished Names</a> in the Microsoft documentation.</p> </li> <li> <p>The API doesn\'t validate whether the OU exists.</p> </li> </ul> </important>',
    ),
  ),
  'CustomSecurityGroupId?': type(SecurityGroupIdSchema).and(
    type('unknown').describe('The identifier of your custom security group.'),
  ),
  'UserEnabledAsLocalAdministrator?': type(BooleanObjectSchema).and(
    type('unknown').describe(
      'Indicates whether users are local administrators of their WorkSpaces.',
    ),
  ),
  'EnableMaintenanceMode?': type(BooleanObjectSchema).and(
    type('unknown').describe(
      'Indicates whether maintenance mode is enabled for your WorkSpaces. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/workspace-maintenance.html">WorkSpace Maintenance</a>. ',
    ),
  ),
}).describe(
  'Describes the default properties that are used for creating WorkSpaces. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/update-directory-details.html">Update Directory Details for Your WorkSpaces</a>. ',
)

export type WorkspaceCreationProperties = typeof WorkspaceCreationPropertiesSchema.infer

export const ModifyWorkspaceCreationPropertiesRequestSchema = type({
  ResourceId: type(DirectoryIdSchema).and(
    type('unknown').describe('The identifier of the directory.'),
  ),
  WorkspaceCreationProperties: type(WorkspaceCreationPropertiesSchema).and(
    type('unknown').describe('The default properties for creating WorkSpaces.'),
  ),
})

export type ModifyWorkspaceCreationPropertiesRequest =
  typeof ModifyWorkspaceCreationPropertiesRequestSchema.infer

export const ModifyWorkspacePropertiesResultSchema = type({})

export type ModifyWorkspacePropertiesResult = typeof ModifyWorkspacePropertiesResultSchema.infer

export const ModifyWorkspacePropertiesRequestSchema = type({
  WorkspaceId: type(WorkspaceIdSchema).and(
    type('unknown').describe('The identifier of the WorkSpace.'),
  ),
  WorkspaceProperties: type(WorkspacePropertiesSchema).and(
    type('unknown').describe('The properties of the WorkSpace.'),
  ),
})

export type ModifyWorkspacePropertiesRequest = typeof ModifyWorkspacePropertiesRequestSchema.infer

export const UnsupportedWorkspaceConfigurationExceptionSchema = type('unknown')

export type UnsupportedWorkspaceConfigurationException =
  typeof UnsupportedWorkspaceConfigurationExceptionSchema.infer

export const ModifyWorkspaceStateResultSchema = type({})

export type ModifyWorkspaceStateResult = typeof ModifyWorkspaceStateResultSchema.infer

export const TargetWorkspaceStateSchema = type("'AVAILABLE' | 'ADMIN_MAINTENANCE'")

export type TargetWorkspaceState = typeof TargetWorkspaceStateSchema.infer

export const ModifyWorkspaceStateRequestSchema = type({
  WorkspaceId: type(WorkspaceIdSchema).and(
    type('unknown').describe('The identifier of the WorkSpace.'),
  ),
  WorkspaceState: type(TargetWorkspaceStateSchema).and(
    type('unknown').describe('The WorkSpace state.'),
  ),
})

export type ModifyWorkspaceStateRequest = typeof ModifyWorkspaceStateRequestSchema.infer

export const FailedWorkspaceChangeRequestSchema = type({
  'WorkspaceId?': type(WorkspaceIdSchema).and(
    type('unknown').describe('The identifier of the WorkSpace.'),
  ),
  'ErrorCode?': type(ErrorTypeSchema).and(
    type('unknown').describe(
      'The error code that is returned if the WorkSpace cannot be rebooted.',
    ),
  ),
  'ErrorMessage?': type(DescriptionSchema).and(
    type('unknown').describe(
      'The text of the error message that is returned if the WorkSpace cannot be rebooted.',
    ),
  ),
}).describe(
  'Describes a WorkSpace that could not be rebooted. (<a>RebootWorkspaces</a>), rebuilt (<a>RebuildWorkspaces</a>), restored (<a>RestoreWorkspace</a>), terminated (<a>TerminateWorkspaces</a>), started (<a>StartWorkspaces</a>), or stopped (<a>StopWorkspaces</a>).',
)

export type FailedWorkspaceChangeRequest = typeof FailedWorkspaceChangeRequestSchema.infer

export const FailedRebootWorkspaceRequestsSchema = type(FailedWorkspaceChangeRequestSchema).array()

export type FailedRebootWorkspaceRequests = typeof FailedRebootWorkspaceRequestsSchema.infer

export const RebootWorkspacesResultSchema = type({
  'FailedRequests?': type(FailedRebootWorkspaceRequestsSchema).and(
    type('unknown').describe('Information about the WorkSpaces that could not be rebooted.'),
  ),
})

export type RebootWorkspacesResult = typeof RebootWorkspacesResultSchema.infer

export const RebootRequestSchema = type({
  WorkspaceId: type(WorkspaceIdSchema).and(
    type('unknown').describe('The identifier of the WorkSpace.'),
  ),
}).describe('Describes the information used to reboot a WorkSpace.')

export type RebootRequest = typeof RebootRequestSchema.infer

export const RebootWorkspaceRequestsSchema = type(type(RebootRequestSchema).array()).and(
  type('1 <= unknown[] <= 25'),
)

export type RebootWorkspaceRequests = typeof RebootWorkspaceRequestsSchema.infer

export const RebootWorkspacesRequestSchema = type({
  RebootWorkspaceRequests: type(RebootWorkspaceRequestsSchema).and(
    type('unknown').describe('The WorkSpaces to reboot. You can specify up to 25 WorkSpaces.'),
  ),
})

export type RebootWorkspacesRequest = typeof RebootWorkspacesRequestSchema.infer

export const FailedRebuildWorkspaceRequestsSchema = type(FailedWorkspaceChangeRequestSchema).array()

export type FailedRebuildWorkspaceRequests = typeof FailedRebuildWorkspaceRequestsSchema.infer

export const RebuildWorkspacesResultSchema = type({
  'FailedRequests?': type(FailedRebuildWorkspaceRequestsSchema).and(
    type('unknown').describe('Information about the WorkSpace that could not be rebuilt.'),
  ),
})

export type RebuildWorkspacesResult = typeof RebuildWorkspacesResultSchema.infer

export const RebuildRequestSchema = type({
  WorkspaceId: type(WorkspaceIdSchema).and(
    type('unknown').describe('The identifier of the WorkSpace.'),
  ),
}).describe('Describes the information used to rebuild a WorkSpace.')

export type RebuildRequest = typeof RebuildRequestSchema.infer

export const RebuildWorkspaceRequestsSchema = type(type(RebuildRequestSchema).array()).and(
  type('unknown[] == 1'),
)

export type RebuildWorkspaceRequests = typeof RebuildWorkspaceRequestsSchema.infer

export const RebuildWorkspacesRequestSchema = type({
  RebuildWorkspaceRequests: type(RebuildWorkspaceRequestsSchema).and(
    type('unknown').describe('The WorkSpace to rebuild. You can specify a single WorkSpace.'),
  ),
})

export type RebuildWorkspacesRequest = typeof RebuildWorkspacesRequestSchema.infer

export const RegisterWorkspaceDirectoryResultSchema = type({})

export type RegisterWorkspaceDirectoryResult = typeof RegisterWorkspaceDirectoryResultSchema.infer

export const RegisterWorkspaceDirectoryRequestSchema = type({
  DirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe(
      'The identifier of the directory. You cannot register a directory if it does not have a status of Active. If the directory does not have a status of Active, you will receive an InvalidResourceStateException error. If you have already registered the maximum number of directories that you can register with Amazon WorkSpaces, you will receive a ResourceLimitExceededException error. Deregister directories that you are not using for WorkSpaces, and try again.',
    ),
  ),
  'SubnetIds?': type(SubnetIdsSchema).and(
    type('unknown').describe(
      'The identifiers of the subnets for your virtual private cloud (VPC). Make sure that the subnets are in supported Availability Zones. The subnets must also be in separate Availability Zones. If these conditions are not met, you will receive an OperationNotSupportedException error.',
    ),
  ),
  EnableWorkDocs: type(BooleanObjectSchema).and(
    type('unknown').describe(
      'Indicates whether Amazon WorkDocs is enabled or disabled. If you have enabled this parameter and WorkDocs is not available in the Region, you will receive an OperationNotSupportedException error. Set <code>EnableWorkDocs</code> to disabled, and try again.',
    ),
  ),
  'EnableSelfService?': type(BooleanObjectSchema).and(
    type('unknown').describe(
      'Indicates whether self-service capabilities are enabled or disabled.',
    ),
  ),
  'Tenancy?': type(TenancySchema).and(
    type('unknown').describe(
      'Indicates whether your WorkSpace directory is dedicated or shared. To use Bring Your Own License (BYOL) images, this value must be set to <code>DEDICATED</code> and your Amazon Web Services account must be enabled for BYOL. If your account has not been enabled for BYOL, you will receive an InvalidParameterValuesException error. For more information about BYOL images, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/byol-windows-images.html">Bring Your Own Windows Desktop Images</a>.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The tags associated with the directory.'),
  ),
})

export type RegisterWorkspaceDirectoryRequest = typeof RegisterWorkspaceDirectoryRequestSchema.infer

export const WorkspacesDefaultRoleNotFoundExceptionSchema = type('unknown')

export type WorkspacesDefaultRoleNotFoundException =
  typeof WorkspacesDefaultRoleNotFoundExceptionSchema.infer

export const UnsupportedNetworkConfigurationExceptionSchema = type('unknown')

export type UnsupportedNetworkConfigurationException =
  typeof UnsupportedNetworkConfigurationExceptionSchema.infer

export const RestoreWorkspaceResultSchema = type({})

export type RestoreWorkspaceResult = typeof RestoreWorkspaceResultSchema.infer

export const RestoreWorkspaceRequestSchema = type({
  WorkspaceId: type(WorkspaceIdSchema).and(
    type('unknown').describe('The identifier of the WorkSpace.'),
  ),
})

export type RestoreWorkspaceRequest = typeof RestoreWorkspaceRequestSchema.infer

export const RevokeIpRulesResultSchema = type({})

export type RevokeIpRulesResult = typeof RevokeIpRulesResultSchema.infer

export const IpRevokedRuleListSchema = type(IpRuleSchema).array()

export type IpRevokedRuleList = typeof IpRevokedRuleListSchema.infer

export const RevokeIpRulesRequestSchema = type({
  GroupId: type(IpGroupIdSchema).and(type('unknown').describe('The identifier of the group.')),
  UserRules: type(IpRevokedRuleListSchema).and(
    type('unknown').describe('The rules to remove from the group.'),
  ),
})

export type RevokeIpRulesRequest = typeof RevokeIpRulesRequestSchema.infer

export const FailedStartWorkspaceRequestsSchema = type(FailedWorkspaceChangeRequestSchema).array()

export type FailedStartWorkspaceRequests = typeof FailedStartWorkspaceRequestsSchema.infer

export const StartWorkspacesResultSchema = type({
  'FailedRequests?': type(FailedStartWorkspaceRequestsSchema).and(
    type('unknown').describe('Information about the WorkSpaces that could not be started.'),
  ),
})

export type StartWorkspacesResult = typeof StartWorkspacesResultSchema.infer

export const StartRequestSchema = type({
  'WorkspaceId?': type(WorkspaceIdSchema).and(
    type('unknown').describe('The identifier of the WorkSpace.'),
  ),
}).describe('Information used to start a WorkSpace.')

export type StartRequest = typeof StartRequestSchema.infer

export const StartWorkspaceRequestsSchema = type(type(StartRequestSchema).array()).and(
  type('1 <= unknown[] <= 25'),
)

export type StartWorkspaceRequests = typeof StartWorkspaceRequestsSchema.infer

export const StartWorkspacesRequestSchema = type({
  StartWorkspaceRequests: type(StartWorkspaceRequestsSchema).and(
    type('unknown').describe('The WorkSpaces to start. You can specify up to 25 WorkSpaces.'),
  ),
})

export type StartWorkspacesRequest = typeof StartWorkspacesRequestSchema.infer

export const FailedStopWorkspaceRequestsSchema = type(FailedWorkspaceChangeRequestSchema).array()

export type FailedStopWorkspaceRequests = typeof FailedStopWorkspaceRequestsSchema.infer

export const StopWorkspacesResultSchema = type({
  'FailedRequests?': type(FailedStopWorkspaceRequestsSchema).and(
    type('unknown').describe('Information about the WorkSpaces that could not be stopped.'),
  ),
})

export type StopWorkspacesResult = typeof StopWorkspacesResultSchema.infer

export const StopRequestSchema = type({
  'WorkspaceId?': type(WorkspaceIdSchema).and(
    type('unknown').describe('The identifier of the WorkSpace.'),
  ),
}).describe('Describes the information used to stop a WorkSpace.')

export type StopRequest = typeof StopRequestSchema.infer

export const StopWorkspaceRequestsSchema = type(type(StopRequestSchema).array()).and(
  type('1 <= unknown[] <= 25'),
)

export type StopWorkspaceRequests = typeof StopWorkspaceRequestsSchema.infer

export const StopWorkspacesRequestSchema = type({
  StopWorkspaceRequests: type(StopWorkspaceRequestsSchema).and(
    type('unknown').describe('The WorkSpaces to stop. You can specify up to 25 WorkSpaces.'),
  ),
})

export type StopWorkspacesRequest = typeof StopWorkspacesRequestSchema.infer

export const FailedTerminateWorkspaceRequestsSchema = type(
  FailedWorkspaceChangeRequestSchema,
).array()

export type FailedTerminateWorkspaceRequests = typeof FailedTerminateWorkspaceRequestsSchema.infer

export const TerminateWorkspacesResultSchema = type({
  'FailedRequests?': type(FailedTerminateWorkspaceRequestsSchema).and(
    type('unknown').describe('Information about the WorkSpaces that could not be terminated.'),
  ),
})

export type TerminateWorkspacesResult = typeof TerminateWorkspacesResultSchema.infer

export const TerminateRequestSchema = type({
  WorkspaceId: type(WorkspaceIdSchema).and(
    type('unknown').describe('The identifier of the WorkSpace.'),
  ),
}).describe('Describes the information used to terminate a WorkSpace.')

export type TerminateRequest = typeof TerminateRequestSchema.infer

export const TerminateWorkspaceRequestsSchema = type(type(TerminateRequestSchema).array()).and(
  type('1 <= unknown[] <= 25'),
)

export type TerminateWorkspaceRequests = typeof TerminateWorkspaceRequestsSchema.infer

export const TerminateWorkspacesRequestSchema = type({
  TerminateWorkspaceRequests: type(TerminateWorkspaceRequestsSchema).and(
    type('unknown').describe('The WorkSpaces to terminate. You can specify up to 25 WorkSpaces.'),
  ),
})

export type TerminateWorkspacesRequest = typeof TerminateWorkspacesRequestSchema.infer

export const UpdateConnectClientAddInResultSchema = type({})

export type UpdateConnectClientAddInResult = typeof UpdateConnectClientAddInResultSchema.infer

export const UpdateConnectClientAddInRequestSchema = type({
  AddInId: type(AmazonUuidSchema).and(
    type('unknown').describe('The identifier of the client add-in to update.'),
  ),
  ResourceId: type(DirectoryIdSchema).and(
    type('unknown').describe('The directory identifier for which the client add-in is configured.'),
  ),
  'Name?': type(AddInNameSchema).and(type('unknown').describe('The name of the client add-in.')),
  'URL?': type(AddInUrlSchema).and(
    type('unknown').describe('The endpoint URL of the Amazon Connect client add-in.'),
  ),
})

export type UpdateConnectClientAddInRequest = typeof UpdateConnectClientAddInRequestSchema.infer

export const UpdateConnectionAliasPermissionResultSchema = type({})

export type UpdateConnectionAliasPermissionResult =
  typeof UpdateConnectionAliasPermissionResultSchema.infer

export const UpdateConnectionAliasPermissionRequestSchema = type({
  AliasId: type(ConnectionAliasIdSchema).and(
    type('unknown').describe(
      'The identifier of the connection alias that you want to update permissions for.',
    ),
  ),
  ConnectionAliasPermission: type(ConnectionAliasPermissionSchema).and(
    type('unknown').describe(
      'Indicates whether to share or unshare the connection alias with the specified Amazon Web Services account.',
    ),
  ),
})

export type UpdateConnectionAliasPermissionRequest =
  typeof UpdateConnectionAliasPermissionRequestSchema.infer

export const UpdateRulesOfIpGroupResultSchema = type({})

export type UpdateRulesOfIpGroupResult = typeof UpdateRulesOfIpGroupResultSchema.infer

export const UpdateRulesOfIpGroupRequestSchema = type({
  GroupId: type(IpGroupIdSchema).and(type('unknown').describe('The identifier of the group.')),
  UserRules: type(IpRuleListSchema).and(type('unknown').describe('One or more rules.')),
})

export type UpdateRulesOfIpGroupRequest = typeof UpdateRulesOfIpGroupRequestSchema.infer

export const UpdateWorkspaceBundleResultSchema = type({})

export type UpdateWorkspaceBundleResult = typeof UpdateWorkspaceBundleResultSchema.infer

export const UpdateWorkspaceBundleRequestSchema = type({
  'BundleId?': type(BundleIdSchema).and(type('unknown').describe('The identifier of the bundle.')),
  'ImageId?': type(WorkspaceImageIdSchema).and(
    type('unknown').describe('The identifier of the image.'),
  ),
})

export type UpdateWorkspaceBundleRequest = typeof UpdateWorkspaceBundleRequestSchema.infer

export const UpdateWorkspaceImagePermissionResultSchema = type({})

export type UpdateWorkspaceImagePermissionResult =
  typeof UpdateWorkspaceImagePermissionResultSchema.infer

export const UpdateWorkspaceImagePermissionRequestSchema = type({
  ImageId: type(WorkspaceImageIdSchema).and(
    type('unknown').describe('The identifier of the image.'),
  ),
  AllowCopyImage: type(BooleanObjectSchema).and(
    type('unknown').describe(
      'The permission to copy the image. This permission can be revoked only after an image has been shared.',
    ),
  ),
  SharedAccountId: type(AwsAccountSchema).and(
    type('unknown').describe(
      '<p>The identifier of the Amazon Web Services account to share or unshare the image with.</p> <important> <p>Before sharing the image, confirm that you are sharing to the correct Amazon Web Services account ID.</p> </important>',
    ),
  ),
})

export type UpdateWorkspaceImagePermissionRequest =
  typeof UpdateWorkspaceImagePermissionRequestSchema.infer

export const ClientLocaleSchema = type('string')
  .and(/^[a-z]{2}_[A-Z]{2}$/)
  .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters'))

export type ClientLocale = typeof ClientLocaleSchema.infer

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

export const postXAmzTargetWorkspacesServiceAssociateConnectionAliasHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.AssociateConnectionAlias'",
    })['~standard'],
  },
  json: { '~standard': AssociateConnectionAliasRequestSchema['~standard'] },
  response: { '~standard': AssociateConnectionAliasResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceAssociateIpGroupsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.AssociateIpGroups'",
    })['~standard'],
  },
  json: { '~standard': AssociateIpGroupsRequestSchema['~standard'] },
  response: { '~standard': AssociateIpGroupsResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceAuthorizeIpRulesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.AuthorizeIpRules'",
    })['~standard'],
  },
  json: { '~standard': AuthorizeIpRulesRequestSchema['~standard'] },
  response: { '~standard': AuthorizeIpRulesResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceCopyWorkspaceImageHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.CopyWorkspaceImage'",
    })['~standard'],
  },
  json: { '~standard': CopyWorkspaceImageRequestSchema['~standard'] },
  response: { '~standard': CopyWorkspaceImageResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceCreateConnectClientAddInHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.CreateConnectClientAddIn'",
    })['~standard'],
  },
  json: { '~standard': CreateConnectClientAddInRequestSchema['~standard'] },
  response: { '~standard': CreateConnectClientAddInResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceCreateConnectionAliasHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.CreateConnectionAlias'",
    })['~standard'],
  },
  json: { '~standard': CreateConnectionAliasRequestSchema['~standard'] },
  response: { '~standard': CreateConnectionAliasResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceCreateIpGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.CreateIpGroup'",
    })['~standard'],
  },
  json: { '~standard': CreateIpGroupRequestSchema['~standard'] },
  response: { '~standard': CreateIpGroupResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceCreateStandbyWorkspacesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.CreateStandbyWorkspaces'",
    })['~standard'],
  },
  json: { '~standard': CreateStandbyWorkspacesRequestSchema['~standard'] },
  response: { '~standard': CreateStandbyWorkspacesResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceCreateTagsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.CreateTags'",
    })['~standard'],
  },
  json: { '~standard': CreateTagsRequestSchema['~standard'] },
  response: { '~standard': CreateTagsResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceCreateUpdatedWorkspaceImageHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.CreateUpdatedWorkspaceImage'",
    })['~standard'],
  },
  json: { '~standard': CreateUpdatedWorkspaceImageRequestSchema['~standard'] },
  response: { '~standard': CreateUpdatedWorkspaceImageResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceCreateWorkspaceBundleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.CreateWorkspaceBundle'",
    })['~standard'],
  },
  json: { '~standard': CreateWorkspaceBundleRequestSchema['~standard'] },
  response: { '~standard': CreateWorkspaceBundleResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceCreateWorkspaceImageHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.CreateWorkspaceImage'",
    })['~standard'],
  },
  json: { '~standard': CreateWorkspaceImageRequestSchema['~standard'] },
  response: { '~standard': CreateWorkspaceImageResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceCreateWorkspacesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.CreateWorkspaces'",
    })['~standard'],
  },
  json: { '~standard': CreateWorkspacesRequestSchema['~standard'] },
  response: { '~standard': CreateWorkspacesResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceDeleteClientBrandingHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.DeleteClientBranding'",
    })['~standard'],
  },
  json: { '~standard': DeleteClientBrandingRequestSchema['~standard'] },
  response: { '~standard': DeleteClientBrandingResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceDeleteConnectClientAddInHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.DeleteConnectClientAddIn'",
    })['~standard'],
  },
  json: { '~standard': DeleteConnectClientAddInRequestSchema['~standard'] },
  response: { '~standard': DeleteConnectClientAddInResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceDeleteConnectionAliasHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.DeleteConnectionAlias'",
    })['~standard'],
  },
  json: { '~standard': DeleteConnectionAliasRequestSchema['~standard'] },
  response: { '~standard': DeleteConnectionAliasResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceDeleteIpGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.DeleteIpGroup'",
    })['~standard'],
  },
  json: { '~standard': DeleteIpGroupRequestSchema['~standard'] },
  response: { '~standard': DeleteIpGroupResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceDeleteTagsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.DeleteTags'",
    })['~standard'],
  },
  json: { '~standard': DeleteTagsRequestSchema['~standard'] },
  response: { '~standard': DeleteTagsResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceDeleteWorkspaceBundleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.DeleteWorkspaceBundle'",
    })['~standard'],
  },
  json: { '~standard': DeleteWorkspaceBundleRequestSchema['~standard'] },
  response: { '~standard': DeleteWorkspaceBundleResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceDeleteWorkspaceImageHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.DeleteWorkspaceImage'",
    })['~standard'],
  },
  json: { '~standard': DeleteWorkspaceImageRequestSchema['~standard'] },
  response: { '~standard': DeleteWorkspaceImageResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceDeregisterWorkspaceDirectoryHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.DeregisterWorkspaceDirectory'",
    })['~standard'],
  },
  json: { '~standard': DeregisterWorkspaceDirectoryRequestSchema['~standard'] },
  response: { '~standard': DeregisterWorkspaceDirectoryResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceDescribeAccountHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.DescribeAccount'",
    })['~standard'],
  },
  json: { '~standard': DescribeAccountRequestSchema['~standard'] },
  response: { '~standard': DescribeAccountResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceDescribeAccountModificationsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.DescribeAccountModifications'",
    })['~standard'],
  },
  json: { '~standard': DescribeAccountModificationsRequestSchema['~standard'] },
  response: { '~standard': DescribeAccountModificationsResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceDescribeClientBrandingHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.DescribeClientBranding'",
    })['~standard'],
  },
  json: { '~standard': DescribeClientBrandingRequestSchema['~standard'] },
  response: { '~standard': DescribeClientBrandingResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceDescribeClientPropertiesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.DescribeClientProperties'",
    })['~standard'],
  },
  json: { '~standard': DescribeClientPropertiesRequestSchema['~standard'] },
  response: { '~standard': DescribeClientPropertiesResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceDescribeConnectClientAddInsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.DescribeConnectClientAddIns'",
    })['~standard'],
  },
  json: { '~standard': DescribeConnectClientAddInsRequestSchema['~standard'] },
  response: { '~standard': DescribeConnectClientAddInsResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceDescribeConnectionAliasPermissionsHandler =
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
        'x-amz-target': "'WorkspacesService.DescribeConnectionAliasPermissions'",
      })['~standard'],
    },
    json: { '~standard': DescribeConnectionAliasPermissionsRequestSchema['~standard'] },
    response: { '~standard': DescribeConnectionAliasPermissionsResultSchema['~standard'] },
  })

export const postXAmzTargetWorkspacesServiceDescribeConnectionAliasesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.DescribeConnectionAliases'",
    })['~standard'],
  },
  json: { '~standard': DescribeConnectionAliasesRequestSchema['~standard'] },
  response: { '~standard': DescribeConnectionAliasesResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceDescribeIpGroupsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.DescribeIpGroups'",
    })['~standard'],
  },
  json: { '~standard': DescribeIpGroupsRequestSchema['~standard'] },
  response: { '~standard': DescribeIpGroupsResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceDescribeTagsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.DescribeTags'",
    })['~standard'],
  },
  json: { '~standard': DescribeTagsRequestSchema['~standard'] },
  response: { '~standard': DescribeTagsResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceDescribeWorkspaceBundlesHandler = defineHandler({
  query: { '~standard': type({ 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.DescribeWorkspaceBundles'",
    })['~standard'],
  },
  json: { '~standard': DescribeWorkspaceBundlesRequestSchema['~standard'] },
  response: { '~standard': DescribeWorkspaceBundlesResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceDescribeWorkspaceDirectoriesHandler = defineHandler({
  query: { '~standard': type({ 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.DescribeWorkspaceDirectories'",
    })['~standard'],
  },
  json: { '~standard': DescribeWorkspaceDirectoriesRequestSchema['~standard'] },
  response: { '~standard': DescribeWorkspaceDirectoriesResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceDescribeWorkspaceImagePermissionsHandler =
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
        'x-amz-target': "'WorkspacesService.DescribeWorkspaceImagePermissions'",
      })['~standard'],
    },
    json: { '~standard': DescribeWorkspaceImagePermissionsRequestSchema['~standard'] },
    response: { '~standard': DescribeWorkspaceImagePermissionsResultSchema['~standard'] },
  })

export const postXAmzTargetWorkspacesServiceDescribeWorkspaceImagesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.DescribeWorkspaceImages'",
    })['~standard'],
  },
  json: { '~standard': DescribeWorkspaceImagesRequestSchema['~standard'] },
  response: { '~standard': DescribeWorkspaceImagesResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceDescribeWorkspaceSnapshotsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.DescribeWorkspaceSnapshots'",
    })['~standard'],
  },
  json: { '~standard': DescribeWorkspaceSnapshotsRequestSchema['~standard'] },
  response: { '~standard': DescribeWorkspaceSnapshotsResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceDescribeWorkspacesHandler = defineHandler({
  query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.DescribeWorkspaces'",
    })['~standard'],
  },
  json: { '~standard': DescribeWorkspacesRequestSchema['~standard'] },
  response: { '~standard': DescribeWorkspacesResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceDescribeWorkspacesConnectionStatusHandler =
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
        'x-amz-target': "'WorkspacesService.DescribeWorkspacesConnectionStatus'",
      })['~standard'],
    },
    json: { '~standard': DescribeWorkspacesConnectionStatusRequestSchema['~standard'] },
    response: { '~standard': DescribeWorkspacesConnectionStatusResultSchema['~standard'] },
  })

export const postXAmzTargetWorkspacesServiceDisassociateConnectionAliasHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.DisassociateConnectionAlias'",
    })['~standard'],
  },
  json: { '~standard': DisassociateConnectionAliasRequestSchema['~standard'] },
  response: { '~standard': DisassociateConnectionAliasResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceDisassociateIpGroupsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.DisassociateIpGroups'",
    })['~standard'],
  },
  json: { '~standard': DisassociateIpGroupsRequestSchema['~standard'] },
  response: { '~standard': DisassociateIpGroupsResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceImportClientBrandingHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.ImportClientBranding'",
    })['~standard'],
  },
  json: { '~standard': ImportClientBrandingRequestSchema['~standard'] },
  response: { '~standard': ImportClientBrandingResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceImportWorkspaceImageHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.ImportWorkspaceImage'",
    })['~standard'],
  },
  json: { '~standard': ImportWorkspaceImageRequestSchema['~standard'] },
  response: { '~standard': ImportWorkspaceImageResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceListAvailableManagementCidrRangesHandler =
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
        'x-amz-target': "'WorkspacesService.ListAvailableManagementCidrRanges'",
      })['~standard'],
    },
    json: { '~standard': ListAvailableManagementCidrRangesRequestSchema['~standard'] },
    response: { '~standard': ListAvailableManagementCidrRangesResultSchema['~standard'] },
  })

export const postXAmzTargetWorkspacesServiceMigrateWorkspaceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.MigrateWorkspace'",
    })['~standard'],
  },
  json: { '~standard': MigrateWorkspaceRequestSchema['~standard'] },
  response: { '~standard': MigrateWorkspaceResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceModifyAccountHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.ModifyAccount'",
    })['~standard'],
  },
  json: { '~standard': ModifyAccountRequestSchema['~standard'] },
  response: { '~standard': ModifyAccountResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceModifyCertificateBasedAuthPropertiesHandler =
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
        'x-amz-target': "'WorkspacesService.ModifyCertificateBasedAuthProperties'",
      })['~standard'],
    },
    json: { '~standard': ModifyCertificateBasedAuthPropertiesRequestSchema['~standard'] },
    response: { '~standard': ModifyCertificateBasedAuthPropertiesResultSchema['~standard'] },
  })

export const postXAmzTargetWorkspacesServiceModifyClientPropertiesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.ModifyClientProperties'",
    })['~standard'],
  },
  json: { '~standard': ModifyClientPropertiesRequestSchema['~standard'] },
  response: { '~standard': ModifyClientPropertiesResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceModifySamlPropertiesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.ModifySamlProperties'",
    })['~standard'],
  },
  json: { '~standard': ModifySamlPropertiesRequestSchema['~standard'] },
  response: { '~standard': ModifySamlPropertiesResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceModifySelfservicePermissionsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.ModifySelfservicePermissions'",
    })['~standard'],
  },
  json: { '~standard': ModifySelfservicePermissionsRequestSchema['~standard'] },
  response: { '~standard': ModifySelfservicePermissionsResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceModifyWorkspaceAccessPropertiesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.ModifyWorkspaceAccessProperties'",
    })['~standard'],
  },
  json: { '~standard': ModifyWorkspaceAccessPropertiesRequestSchema['~standard'] },
  response: { '~standard': ModifyWorkspaceAccessPropertiesResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceModifyWorkspaceCreationPropertiesHandler =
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
        'x-amz-target': "'WorkspacesService.ModifyWorkspaceCreationProperties'",
      })['~standard'],
    },
    json: { '~standard': ModifyWorkspaceCreationPropertiesRequestSchema['~standard'] },
    response: { '~standard': ModifyWorkspaceCreationPropertiesResultSchema['~standard'] },
  })

export const postXAmzTargetWorkspacesServiceModifyWorkspacePropertiesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.ModifyWorkspaceProperties'",
    })['~standard'],
  },
  json: { '~standard': ModifyWorkspacePropertiesRequestSchema['~standard'] },
  response: { '~standard': ModifyWorkspacePropertiesResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceModifyWorkspaceStateHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.ModifyWorkspaceState'",
    })['~standard'],
  },
  json: { '~standard': ModifyWorkspaceStateRequestSchema['~standard'] },
  response: { '~standard': ModifyWorkspaceStateResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceRebootWorkspacesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.RebootWorkspaces'",
    })['~standard'],
  },
  json: { '~standard': RebootWorkspacesRequestSchema['~standard'] },
  response: { '~standard': RebootWorkspacesResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceRebuildWorkspacesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.RebuildWorkspaces'",
    })['~standard'],
  },
  json: { '~standard': RebuildWorkspacesRequestSchema['~standard'] },
  response: { '~standard': RebuildWorkspacesResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceRegisterWorkspaceDirectoryHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.RegisterWorkspaceDirectory'",
    })['~standard'],
  },
  json: { '~standard': RegisterWorkspaceDirectoryRequestSchema['~standard'] },
  response: { '~standard': RegisterWorkspaceDirectoryResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceRestoreWorkspaceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.RestoreWorkspace'",
    })['~standard'],
  },
  json: { '~standard': RestoreWorkspaceRequestSchema['~standard'] },
  response: { '~standard': RestoreWorkspaceResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceRevokeIpRulesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.RevokeIpRules'",
    })['~standard'],
  },
  json: { '~standard': RevokeIpRulesRequestSchema['~standard'] },
  response: { '~standard': RevokeIpRulesResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceStartWorkspacesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.StartWorkspaces'",
    })['~standard'],
  },
  json: { '~standard': StartWorkspacesRequestSchema['~standard'] },
  response: { '~standard': StartWorkspacesResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceStopWorkspacesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.StopWorkspaces'",
    })['~standard'],
  },
  json: { '~standard': StopWorkspacesRequestSchema['~standard'] },
  response: { '~standard': StopWorkspacesResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceTerminateWorkspacesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.TerminateWorkspaces'",
    })['~standard'],
  },
  json: { '~standard': TerminateWorkspacesRequestSchema['~standard'] },
  response: { '~standard': TerminateWorkspacesResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceUpdateConnectClientAddInHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.UpdateConnectClientAddIn'",
    })['~standard'],
  },
  json: { '~standard': UpdateConnectClientAddInRequestSchema['~standard'] },
  response: { '~standard': UpdateConnectClientAddInResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceUpdateConnectionAliasPermissionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.UpdateConnectionAliasPermission'",
    })['~standard'],
  },
  json: { '~standard': UpdateConnectionAliasPermissionRequestSchema['~standard'] },
  response: { '~standard': UpdateConnectionAliasPermissionResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceUpdateRulesOfIpGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.UpdateRulesOfIpGroup'",
    })['~standard'],
  },
  json: { '~standard': UpdateRulesOfIpGroupRequestSchema['~standard'] },
  response: { '~standard': UpdateRulesOfIpGroupResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceUpdateWorkspaceBundleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.UpdateWorkspaceBundle'",
    })['~standard'],
  },
  json: { '~standard': UpdateWorkspaceBundleRequestSchema['~standard'] },
  response: { '~standard': UpdateWorkspaceBundleResultSchema['~standard'] },
})

export const postXAmzTargetWorkspacesServiceUpdateWorkspaceImagePermissionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.UpdateWorkspaceImagePermission'",
    })['~standard'],
  },
  json: { '~standard': UpdateWorkspaceImagePermissionRequestSchema['~standard'] },
  response: { '~standard': UpdateWorkspaceImagePermissionResultSchema['~standard'] },
})
