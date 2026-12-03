import { t } from 'elysia'

export const ConnectionIdentifierSchema = t.String({
  pattern: '^[a-zA-Z0-9]+$',
  minLength: 1,
  maxLength: 20,
})

export const AssociateConnectionAliasResultSchema = t.Object({
  ConnectionIdentifier: t.Optional(t.Intersect([ConnectionIdentifierSchema, t.Unknown()])),
})

export const ConnectionAliasIdSchema = t.String({
  pattern: '^wsca-[0-9a-z]{8,63}$',
  minLength: 13,
  maxLength: 68,
})

export const NonEmptyStringSchema = t.String({ minLength: 1 })

export const AssociateConnectionAliasRequestSchema = t.Object(
  {
    AliasId: t.Intersect([ConnectionAliasIdSchema, t.Unknown()]),
    ResourceId: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
  },
  { title: 'AssociateConnectionAliasRequest' },
)

export const ResourceAssociatedExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const InvalidParameterValuesExceptionSchema = t.Unknown()

export const InvalidResourceStateExceptionSchema = t.Unknown()

export const OperationNotSupportedExceptionSchema = t.Unknown()

export const AssociateIpGroupsResultSchema = t.Object({})

export const DirectoryIdSchema = t.String({
  pattern: '^d-[0-9a-f]{8,63}$',
  minLength: 10,
  maxLength: 65,
})

export const IpGroupIdSchema = t.String({ pattern: 'wsipg-[0-9a-z]{8,63}$' })

export const IpGroupIdListSchema = t.Array(IpGroupIdSchema)

export const AssociateIpGroupsRequestSchema = t.Object(
  {
    DirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    GroupIds: t.Intersect([IpGroupIdListSchema, t.Unknown()]),
  },
  { title: 'AssociateIpGroupsRequest' },
)

export const ResourceLimitExceededExceptionSchema = t.Unknown()

export const AuthorizeIpRulesResultSchema = t.Object({})

export const IpRuleSchema = t.String()

export const IpRuleDescSchema = t.String()

export const IpRuleItemSchema = t.Object(
  {
    ipRule: t.Optional(t.Intersect([IpRuleSchema, t.Unknown()])),
    ruleDesc: t.Optional(t.Intersect([IpRuleDescSchema, t.Unknown()])),
  },
  { description: 'Describes a rule for an IP access control group.' },
)

export const IpRuleListSchema = t.Array(IpRuleItemSchema)

export const AuthorizeIpRulesRequestSchema = t.Object(
  {
    GroupId: t.Intersect([IpGroupIdSchema, t.Unknown()]),
    UserRules: t.Intersect([IpRuleListSchema, t.Unknown()]),
  },
  { title: 'AuthorizeIpRulesRequest' },
)

export const WorkspaceImageIdSchema = t.String({ pattern: 'wsi-[0-9a-z]{9,63}$' })

export const CopyWorkspaceImageResultSchema = t.Object({
  ImageId: t.Optional(t.Intersect([WorkspaceImageIdSchema, t.Unknown()])),
})

export const WorkspaceImageNameSchema = t.String({
  pattern: '^[a-zA-Z0-9_./()\\\\-]+$',
  minLength: 1,
  maxLength: 64,
})

export const WorkspaceImageDescriptionSchema = t.String({
  pattern: '^[a-zA-Z0-9_./() -]+$',
  minLength: 1,
  maxLength: 256,
})

export const RegionSchema = t.String({ pattern: '^[-0-9a-z]{1,31}$', minLength: 1, maxLength: 31 })

export const TagKeySchema = t.String({ minLength: 1, maxLength: 127 })

export const TagValueSchema = t.String({ maxLength: 255 })

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])),
  },
  { description: 'Describes a tag.' },
)

export const TagListSchema = t.Array(TagSchema)

export const CopyWorkspaceImageRequestSchema = t.Object(
  {
    Name: t.Intersect([WorkspaceImageNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([WorkspaceImageDescriptionSchema, t.Unknown()])),
    SourceImageId: t.Intersect([WorkspaceImageIdSchema, t.Unknown()]),
    SourceRegion: t.Intersect([RegionSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CopyWorkspaceImageRequest' },
)

export const ResourceAlreadyExistsExceptionSchema = t.Unknown()

export const ResourceUnavailableExceptionSchema = t.Unknown()

export const AmazonUuidSchema = t.String({
  pattern: '[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}',
  minLength: 36,
  maxLength: 36,
})

export const CreateConnectClientAddInResultSchema = t.Object({
  AddInId: t.Optional(t.Intersect([AmazonUuidSchema, t.Unknown()])),
})

export const AddInNameSchema = t.String({ pattern: '^.*$', minLength: 1, maxLength: 64 })

export const AddInUrlSchema = t.String({
  pattern: '^(http|https)\\://\\S+',
  minLength: 1,
  maxLength: 1024,
})

export const CreateConnectClientAddInRequestSchema = t.Object(
  {
    ResourceId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    Name: t.Intersect([AddInNameSchema, t.Unknown()]),
    URL: t.Intersect([AddInUrlSchema, t.Unknown()]),
  },
  { title: 'CreateConnectClientAddInRequest' },
)

export const ResourceCreationFailedExceptionSchema = t.Unknown()

export const CreateConnectionAliasResultSchema = t.Object({
  AliasId: t.Optional(t.Intersect([ConnectionAliasIdSchema, t.Unknown()])),
})

export const ConnectionStringSchema = t.String({
  pattern: '^[.0-9a-zA-Z\\-]{1,255}$',
  minLength: 1,
  maxLength: 255,
})

export const CreateConnectionAliasRequestSchema = t.Object(
  {
    ConnectionString: t.Intersect([ConnectionStringSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateConnectionAliasRequest' },
)

export const CreateIpGroupResultSchema = t.Object({
  GroupId: t.Optional(t.Intersect([IpGroupIdSchema, t.Unknown()])),
})

export const IpGroupNameSchema = t.String()

export const IpGroupDescSchema = t.String()

export const CreateIpGroupRequestSchema = t.Object(
  {
    GroupName: t.Intersect([IpGroupNameSchema, t.Unknown()]),
    GroupDesc: t.Optional(t.Intersect([IpGroupDescSchema, t.Unknown()])),
    UserRules: t.Optional(t.Intersect([IpRuleListSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateIpGroupRequest' },
)

export const WorkspaceIdSchema = t.String({ pattern: '^ws-[0-9a-z]{8,63}$' })

export const VolumeEncryptionKeySchema = t.String()

export const StandbyWorkspaceSchema = t.Object(
  {
    PrimaryWorkspaceId: t.Intersect([WorkspaceIdSchema, t.Unknown()]),
    VolumeEncryptionKey: t.Optional(t.Intersect([VolumeEncryptionKeySchema, t.Unknown()])),
    DirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes a standby WorkSpace.' },
)

export const WorkspaceErrorCodeSchema = t.String()

export const DescriptionSchema = t.String()

export const FailedCreateStandbyWorkspacesRequestSchema = t.Object(
  {
    StandbyWorkspaceRequest: t.Optional(t.Intersect([StandbyWorkspaceSchema, t.Unknown()])),
    ErrorCode: t.Optional(t.Intersect([WorkspaceErrorCodeSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  },
  { description: 'Describes the standby WorkSpace that could not be created.' },
)

export const FailedCreateStandbyWorkspacesRequestListSchema = t.Array(
  FailedCreateStandbyWorkspacesRequestSchema,
)

export const UserNameSchema = t.String({ minLength: 1, maxLength: 63 })

export const WorkspaceStateSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const PendingCreateStandbyWorkspacesRequestSchema = t.Object(
  {
    UserName: t.Optional(t.Intersect([UserNameSchema, t.Unknown()])),
    DirectoryId: t.Optional(t.Intersect([DirectoryIdSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([WorkspaceStateSchema, t.Unknown()])),
    WorkspaceId: t.Optional(t.Intersect([WorkspaceIdSchema, t.Unknown()])),
  },
  { description: 'Information about the standby WorkSpace.' },
)

export const PendingCreateStandbyWorkspacesRequestListSchema = t.Array(
  PendingCreateStandbyWorkspacesRequestSchema,
)

export const CreateStandbyWorkspacesResultSchema = t.Object({
  FailedStandbyRequests: t.Optional(
    t.Intersect([FailedCreateStandbyWorkspacesRequestListSchema, t.Unknown()]),
  ),
  PendingStandbyRequests: t.Optional(
    t.Intersect([PendingCreateStandbyWorkspacesRequestListSchema, t.Unknown()]),
  ),
})

export const StandbyWorkspacesListSchema = t.Array(StandbyWorkspaceSchema)

export const CreateStandbyWorkspacesRequestSchema = t.Object(
  {
    PrimaryRegion: t.Intersect([RegionSchema, t.Unknown()]),
    StandbyWorkspaces: t.Intersect([StandbyWorkspacesListSchema, t.Unknown()]),
  },
  { title: 'CreateStandbyWorkspacesRequest' },
)

export const CreateTagsResultSchema = t.Object({})

export const CreateTagsRequestSchema = t.Object(
  {
    ResourceId: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'CreateTagsRequest' },
)

export const CreateUpdatedWorkspaceImageResultSchema = t.Object({
  ImageId: t.Optional(t.Intersect([WorkspaceImageIdSchema, t.Unknown()])),
})

export const CreateUpdatedWorkspaceImageRequestSchema = t.Object(
  {
    Name: t.Intersect([WorkspaceImageNameSchema, t.Unknown()]),
    Description: t.Intersect([WorkspaceImageDescriptionSchema, t.Unknown()]),
    SourceImageId: t.Intersect([WorkspaceImageIdSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateUpdatedWorkspaceImageRequest' },
)

export const BundleIdSchema = t.String({ pattern: '^wsb-[0-9a-z]{8,63}$' })

export const BundleOwnerSchema = t.String()

export const RootStorageSchema = t.Object(
  { Capacity: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  { description: 'Describes the root volume for a WorkSpace bundle.' },
)

export const UserStorageSchema = t.Object(
  { Capacity: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  { description: 'Describes the user volume for a WorkSpace bundle.' },
)

export const ComputeSchema = t.UnionEnum(
  [
    'VALUE',
    'STANDARD',
    'PERFORMANCE',
    'POWER',
    'GRAPHICS',
    'POWERPRO',
    'GRAPHICSPRO',
    'GRAPHICS_G4DN',
    'GRAPHICSPRO_G4DN',
  ],
  { default: undefined },
)

export const ComputeTypeSchema = t.Object(
  { Name: t.Optional(t.Intersect([ComputeSchema, t.Unknown()])) },
  { description: 'Describes the compute type of the bundle.' },
)

export const TimestampSchema = t.Date()

export const WorkspaceBundleStateSchema = t.UnionEnum(['AVAILABLE', 'PENDING', 'ERROR'], {
  default: undefined,
})

export const BundleTypeSchema = t.UnionEnum(['REGULAR', 'STANDBY'], { default: undefined })

export const WorkspaceBundleSchema = t.Object(
  {
    BundleId: t.Optional(t.Intersect([BundleIdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Owner: t.Optional(t.Intersect([BundleOwnerSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    ImageId: t.Optional(t.Intersect([WorkspaceImageIdSchema, t.Unknown()])),
    RootStorage: t.Optional(t.Intersect([RootStorageSchema, t.Unknown()])),
    UserStorage: t.Optional(t.Intersect([UserStorageSchema, t.Unknown()])),
    ComputeType: t.Optional(t.Intersect([ComputeTypeSchema, t.Unknown()])),
    LastUpdatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([WorkspaceBundleStateSchema, t.Unknown()])),
    BundleType: t.Optional(t.Intersect([BundleTypeSchema, t.Unknown()])),
  },
  { description: 'Describes a WorkSpace bundle.' },
)

export const CreateWorkspaceBundleResultSchema = t.Object({
  WorkspaceBundle: t.Optional(WorkspaceBundleSchema),
})

export const WorkspaceBundleNameSchema = t.String({
  pattern: '^[a-zA-Z0-9_./()\\\\-]+$',
  minLength: 1,
  maxLength: 64,
})

export const WorkspaceBundleDescriptionSchema = t.String({
  pattern: '^[a-zA-Z0-9_./() -]+$',
  minLength: 1,
  maxLength: 255,
})

export const CreateWorkspaceBundleRequestSchema = t.Object(
  {
    BundleName: t.Intersect([WorkspaceBundleNameSchema, t.Unknown()]),
    BundleDescription: t.Intersect([WorkspaceBundleDescriptionSchema, t.Unknown()]),
    ImageId: t.Intersect([WorkspaceImageIdSchema, t.Unknown()]),
    ComputeType: ComputeTypeSchema,
    UserStorage: UserStorageSchema,
    RootStorage: t.Optional(RootStorageSchema),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateWorkspaceBundleRequest' },
)

export const OperatingSystemTypeSchema = t.UnionEnum(['WINDOWS', 'LINUX'], { default: undefined })

export const OperatingSystemSchema = t.Object(
  { Type: t.Optional(t.Intersect([OperatingSystemTypeSchema, t.Unknown()])) },
  { description: 'The operating system that the image is running.' },
)

export const WorkspaceImageStateSchema = t.UnionEnum(['AVAILABLE', 'PENDING', 'ERROR'], {
  default: undefined,
})

export const WorkspaceImageRequiredTenancySchema = t.UnionEnum(['DEFAULT', 'DEDICATED'], {
  default: undefined,
})

export const AwsAccountSchema = t.String({ pattern: '^\\d{12}$' })

export const CreateWorkspaceImageResultSchema = t.Object({
  ImageId: t.Optional(t.Intersect([WorkspaceImageIdSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([WorkspaceImageNameSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([WorkspaceImageDescriptionSchema, t.Unknown()])),
  OperatingSystem: t.Optional(t.Intersect([OperatingSystemSchema, t.Unknown()])),
  State: t.Optional(t.Intersect([WorkspaceImageStateSchema, t.Unknown()])),
  RequiredTenancy: t.Optional(t.Intersect([WorkspaceImageRequiredTenancySchema, t.Unknown()])),
  Created: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  OwnerAccountId: t.Optional(t.Intersect([AwsAccountSchema, t.Unknown()])),
})

export const CreateWorkspaceImageRequestSchema = t.Object(
  {
    Name: t.Intersect([WorkspaceImageNameSchema, t.Unknown()]),
    Description: t.Intersect([WorkspaceImageDescriptionSchema, t.Unknown()]),
    WorkspaceId: t.Intersect([WorkspaceIdSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateWorkspaceImageRequest' },
)

export const BooleanObjectSchema = t.Boolean()

export const RunningModeSchema = t.UnionEnum(['AUTO_STOP', 'ALWAYS_ON', 'MANUAL'], {
  default: undefined,
})

export const RunningModeAutoStopTimeoutInMinutesSchema = t.Integer({ maximum: 9007199254740991 })

export const RootVolumeSizeGibSchema = t.Integer({ maximum: 9007199254740991 })

export const UserVolumeSizeGibSchema = t.Integer({ maximum: 9007199254740991 })

export const ProtocolSchema = t.UnionEnum(['PCOIP', 'WSP'], { default: undefined })

export const ProtocolListSchema = t.Array(ProtocolSchema)

export const WorkspacePropertiesSchema = t.Object(
  {
    RunningMode: t.Optional(t.Intersect([RunningModeSchema, t.Unknown()])),
    RunningModeAutoStopTimeoutInMinutes: t.Optional(
      t.Intersect([RunningModeAutoStopTimeoutInMinutesSchema, t.Unknown()]),
    ),
    RootVolumeSizeGib: t.Optional(t.Intersect([RootVolumeSizeGibSchema, t.Unknown()])),
    UserVolumeSizeGib: t.Optional(t.Intersect([UserVolumeSizeGibSchema, t.Unknown()])),
    ComputeTypeName: t.Optional(t.Intersect([ComputeSchema, t.Unknown()])),
    Protocols: t.Optional(t.Intersect([ProtocolListSchema, t.Unknown()])),
  },
  { description: 'Describes a WorkSpace.' },
)

export const WorkspaceRequestSchema = t.Object(
  {
    DirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    UserName: t.Intersect([UserNameSchema, t.Unknown()]),
    BundleId: t.Intersect([BundleIdSchema, t.Unknown()]),
    VolumeEncryptionKey: t.Optional(t.Intersect([VolumeEncryptionKeySchema, t.Unknown()])),
    UserVolumeEncryptionEnabled: t.Optional(t.Intersect([BooleanObjectSchema, t.Unknown()])),
    RootVolumeEncryptionEnabled: t.Optional(t.Intersect([BooleanObjectSchema, t.Unknown()])),
    WorkspaceProperties: t.Optional(t.Intersect([WorkspacePropertiesSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes the information used to create a WorkSpace.' },
)

export const ErrorTypeSchema = t.String()

export const FailedCreateWorkspaceRequestSchema = t.Object(
  {
    WorkspaceRequest: t.Optional(t.Intersect([WorkspaceRequestSchema, t.Unknown()])),
    ErrorCode: t.Optional(t.Intersect([ErrorTypeSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  },
  { description: 'Describes a WorkSpace that cannot be created.' },
)

export const FailedCreateWorkspaceRequestsSchema = t.Array(FailedCreateWorkspaceRequestSchema)

export const IpAddressSchema = t.String()

export const SubnetIdSchema = t.String({
  pattern: '^(subnet-([0-9a-f]{8}|[0-9a-f]{17}))$',
  minLength: 15,
  maxLength: 24,
})

export const ComputerNameSchema = t.String()

export const ModificationResourceEnumSchema = t.UnionEnum(
  ['ROOT_VOLUME', 'USER_VOLUME', 'COMPUTE_TYPE'],
  { default: undefined },
)

export const ModificationStateEnumSchema = t.UnionEnum(['UPDATE_INITIATED', 'UPDATE_IN_PROGRESS'], {
  default: undefined,
})

export const ModificationStateSchema = t.Object(
  {
    Resource: t.Optional(t.Intersect([ModificationResourceEnumSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([ModificationStateEnumSchema, t.Unknown()])),
  },
  { description: 'Describes a WorkSpace modification.' },
)

export const ModificationStateListSchema = t.Array(ModificationStateSchema)

export const StandbyWorkspaceRelationshipTypeSchema = t.UnionEnum(['PRIMARY', 'STANDBY'], {
  default: undefined,
})

export const RelatedWorkspacePropertiesSchema = t.Object(
  {
    WorkspaceId: t.Optional(t.Intersect([WorkspaceIdSchema, t.Unknown()])),
    Region: t.Optional(t.Intersect([RegionSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([WorkspaceStateSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([StandbyWorkspaceRelationshipTypeSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the related WorkSpace. The related WorkSpace could be a standby WorkSpace or primary WorkSpace related to the specified WorkSpace.',
  },
)

export const RelatedWorkspacesSchema = t.Array(RelatedWorkspacePropertiesSchema)

export const WorkspaceSchema = t.Object(
  {
    WorkspaceId: t.Optional(t.Intersect([WorkspaceIdSchema, t.Unknown()])),
    DirectoryId: t.Optional(t.Intersect([DirectoryIdSchema, t.Unknown()])),
    UserName: t.Optional(t.Intersect([UserNameSchema, t.Unknown()])),
    IpAddress: t.Optional(t.Intersect([IpAddressSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([WorkspaceStateSchema, t.Unknown()])),
    BundleId: t.Optional(t.Intersect([BundleIdSchema, t.Unknown()])),
    SubnetId: t.Optional(t.Intersect([SubnetIdSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    ErrorCode: t.Optional(t.Intersect([WorkspaceErrorCodeSchema, t.Unknown()])),
    ComputerName: t.Optional(t.Intersect([ComputerNameSchema, t.Unknown()])),
    VolumeEncryptionKey: t.Optional(t.Intersect([VolumeEncryptionKeySchema, t.Unknown()])),
    UserVolumeEncryptionEnabled: t.Optional(t.Intersect([BooleanObjectSchema, t.Unknown()])),
    RootVolumeEncryptionEnabled: t.Optional(t.Intersect([BooleanObjectSchema, t.Unknown()])),
    WorkspaceProperties: t.Optional(t.Intersect([WorkspacePropertiesSchema, t.Unknown()])),
    ModificationStates: t.Optional(t.Intersect([ModificationStateListSchema, t.Unknown()])),
    RelatedWorkspaces: t.Optional(t.Intersect([RelatedWorkspacesSchema, t.Unknown()])),
  },
  { description: 'Describes a WorkSpace.' },
)

export const WorkspaceListSchema = t.Array(WorkspaceSchema)

export const CreateWorkspacesResultSchema = t.Object({
  FailedRequests: t.Optional(t.Intersect([FailedCreateWorkspaceRequestsSchema, t.Unknown()])),
  PendingRequests: t.Optional(t.Intersect([WorkspaceListSchema, t.Unknown()])),
})

export const WorkspaceRequestListSchema = t.Array(WorkspaceRequestSchema, {
  minItems: 1,
  maxItems: 25,
})

export const CreateWorkspacesRequestSchema = t.Object(
  { Workspaces: t.Intersect([WorkspaceRequestListSchema, t.Unknown()]) },
  { title: 'CreateWorkspacesRequest' },
)

export const DeleteClientBrandingResultSchema = t.Object({})

export const ClientDeviceTypeSchema = t.UnionEnum(
  [
    'DeviceTypeWindows',
    'DeviceTypeOsx',
    'DeviceTypeAndroid',
    'DeviceTypeIos',
    'DeviceTypeLinux',
    'DeviceTypeWeb',
  ],
  { default: undefined },
)

export const ClientDeviceTypeListSchema = t.Array(ClientDeviceTypeSchema, {
  minItems: 1,
  maxItems: 6,
})

export const DeleteClientBrandingRequestSchema = t.Object(
  {
    ResourceId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    Platforms: t.Intersect([ClientDeviceTypeListSchema, t.Unknown()]),
  },
  { title: 'DeleteClientBrandingRequest' },
)

export const DeleteConnectClientAddInResultSchema = t.Object({})

export const DeleteConnectClientAddInRequestSchema = t.Object(
  {
    AddInId: t.Intersect([AmazonUuidSchema, t.Unknown()]),
    ResourceId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
  },
  { title: 'DeleteConnectClientAddInRequest' },
)

export const DeleteConnectionAliasResultSchema = t.Object({})

export const DeleteConnectionAliasRequestSchema = t.Object(
  { AliasId: t.Intersect([ConnectionAliasIdSchema, t.Unknown()]) },
  { title: 'DeleteConnectionAliasRequest' },
)

export const DeleteIpGroupResultSchema = t.Object({})

export const DeleteIpGroupRequestSchema = t.Object(
  { GroupId: t.Intersect([IpGroupIdSchema, t.Unknown()]) },
  { title: 'DeleteIpGroupRequest' },
)

export const DeleteTagsResultSchema = t.Object({})

export const TagKeyListSchema = t.Array(NonEmptyStringSchema)

export const DeleteTagsRequestSchema = t.Object(
  {
    ResourceId: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'DeleteTagsRequest' },
)

export const DeleteWorkspaceBundleResultSchema = t.Object({})

export const DeleteWorkspaceBundleRequestSchema = t.Object(
  { BundleId: t.Optional(t.Intersect([BundleIdSchema, t.Unknown()])) },
  { title: 'DeleteWorkspaceBundleRequest' },
)

export const DeleteWorkspaceImageResultSchema = t.Object({})

export const DeleteWorkspaceImageRequestSchema = t.Object(
  { ImageId: t.Intersect([WorkspaceImageIdSchema, t.Unknown()]) },
  { title: 'DeleteWorkspaceImageRequest' },
)

export const DeregisterWorkspaceDirectoryResultSchema = t.Object({})

export const DeregisterWorkspaceDirectoryRequestSchema = t.Object(
  { DirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]) },
  { title: 'DeregisterWorkspaceDirectoryRequest' },
)

export const DedicatedTenancySupportResultEnumSchema = t.UnionEnum(['ENABLED', 'DISABLED'], {
  default: undefined,
})

export const DedicatedTenancyManagementCidrRangeSchema = t.String({
  pattern:
    '(^([0-9]|[1-9][0-9]|1[0-9][0-9]|2[0-4][0-9]|25[0-5])\\.([0-9]|[1-9][0-9]|1[0-9][0-9]|2[0-4][0-9]|25[0-5])\\.0\\.0)(\\/(16$))$',
})

export const DescribeAccountResultSchema = t.Object({
  DedicatedTenancySupport: t.Optional(
    t.Intersect([DedicatedTenancySupportResultEnumSchema, t.Unknown()]),
  ),
  DedicatedTenancyManagementCidrRange: t.Optional(
    t.Intersect([DedicatedTenancyManagementCidrRangeSchema, t.Unknown()]),
  ),
})

export const DescribeAccountRequestSchema = t.Object({}, { title: 'DescribeAccountRequest' })

export const DedicatedTenancyModificationStateEnumSchema = t.UnionEnum(
  ['PENDING', 'COMPLETED', 'FAILED'],
  { default: undefined },
)

export const AccountModificationSchema = t.Object(
  {
    ModificationState: t.Optional(
      t.Intersect([DedicatedTenancyModificationStateEnumSchema, t.Unknown()]),
    ),
    DedicatedTenancySupport: t.Optional(
      t.Intersect([DedicatedTenancySupportResultEnumSchema, t.Unknown()]),
    ),
    DedicatedTenancyManagementCidrRange: t.Optional(
      t.Intersect([DedicatedTenancyManagementCidrRangeSchema, t.Unknown()]),
    ),
    StartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ErrorCode: t.Optional(t.Intersect([WorkspaceErrorCodeSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  },
  {
    description:
      'Describes a modification to the configuration of Bring Your Own License (BYOL) for the specified account. ',
  },
)

export const AccountModificationListSchema = t.Array(AccountModificationSchema)

export const PaginationTokenSchema = t.String({ minLength: 1, maxLength: 2048 })

export const DescribeAccountModificationsResultSchema = t.Object({
  AccountModifications: t.Optional(t.Intersect([AccountModificationListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const DescribeAccountModificationsRequestSchema = t.Object(
  { NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])) },
  { title: 'DescribeAccountModificationsRequest' },
)

export const ClientUrlSchema = t.String({
  pattern: '^(http|https)\\://\\S+',
  minLength: 1,
  maxLength: 200,
})

export const ClientEmailSchema = t.String({
  pattern: '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,4}$',
  minLength: 6,
  maxLength: 64,
})

export const ClientLoginMessageSchema = t.String({ pattern: '^.*$', minLength: 0, maxLength: 2000 })

export const LoginMessageSchema = t.Record(t.String(), ClientLoginMessageSchema)

export const DefaultClientBrandingAttributesSchema = t.Object(
  {
    LogoUrl: t.Optional(t.Intersect([ClientUrlSchema, t.Unknown()])),
    SupportEmail: t.Optional(t.Intersect([ClientEmailSchema, t.Unknown()])),
    SupportLink: t.Optional(t.Intersect([ClientUrlSchema, t.Unknown()])),
    ForgotPasswordLink: t.Optional(t.Intersect([ClientUrlSchema, t.Unknown()])),
    LoginMessage: t.Optional(t.Intersect([LoginMessageSchema, t.Unknown()])),
  },
  {
    description:
      "<p>Returns default client branding attributes that were imported. These attributes display on the client login screen.</p> <important> <p>Client branding attributes are public facing. Ensure that you don't include sensitive information.</p> </important>",
  },
)

export const IosClientBrandingAttributesSchema = t.Object(
  {
    LogoUrl: t.Optional(t.Intersect([ClientUrlSchema, t.Unknown()])),
    Logo2xUrl: t.Optional(t.Intersect([ClientUrlSchema, t.Unknown()])),
    Logo3xUrl: t.Optional(t.Intersect([ClientUrlSchema, t.Unknown()])),
    SupportEmail: t.Optional(t.Intersect([ClientEmailSchema, t.Unknown()])),
    SupportLink: t.Optional(t.Intersect([ClientUrlSchema, t.Unknown()])),
    ForgotPasswordLink: t.Optional(t.Intersect([ClientUrlSchema, t.Unknown()])),
    LoginMessage: t.Optional(t.Intersect([LoginMessageSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The client branding attributes for iOS device types. These attributes are displayed on the iOS client login screen only.</p> <important> <p>Client branding attributes are public facing. Ensure you do not include sensitive information.</p> </important>',
  },
)

export const DescribeClientBrandingResultSchema = t.Object({
  DeviceTypeWindows: t.Optional(t.Intersect([DefaultClientBrandingAttributesSchema, t.Unknown()])),
  DeviceTypeOsx: t.Optional(t.Intersect([DefaultClientBrandingAttributesSchema, t.Unknown()])),
  DeviceTypeAndroid: t.Optional(t.Intersect([DefaultClientBrandingAttributesSchema, t.Unknown()])),
  DeviceTypeIos: t.Optional(t.Intersect([IosClientBrandingAttributesSchema, t.Unknown()])),
  DeviceTypeLinux: t.Optional(t.Intersect([DefaultClientBrandingAttributesSchema, t.Unknown()])),
  DeviceTypeWeb: t.Optional(t.Intersect([DefaultClientBrandingAttributesSchema, t.Unknown()])),
})

export const DescribeClientBrandingRequestSchema = t.Object(
  { ResourceId: t.Intersect([DirectoryIdSchema, t.Unknown()]) },
  { title: 'DescribeClientBrandingRequest' },
)

export const ReconnectEnumSchema = t.UnionEnum(['ENABLED', 'DISABLED'], { default: undefined })

export const LogUploadEnumSchema = t.UnionEnum(['ENABLED', 'DISABLED'], { default: undefined })

export const ClientPropertiesSchema = t.Object(
  {
    ReconnectEnabled: t.Optional(t.Intersect([ReconnectEnumSchema, t.Unknown()])),
    LogUploadEnabled: t.Optional(t.Intersect([LogUploadEnumSchema, t.Unknown()])),
  },
  { description: 'Describes an Amazon WorkSpaces client.' },
)

export const ClientPropertiesResultSchema = t.Object(
  {
    ResourceId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ClientProperties: t.Optional(t.Intersect([ClientPropertiesSchema, t.Unknown()])),
  },
  { description: 'Information about the Amazon WorkSpaces client.' },
)

export const ClientPropertiesListSchema = t.Array(ClientPropertiesResultSchema)

export const DescribeClientPropertiesResultSchema = t.Object({
  ClientPropertiesList: t.Optional(t.Intersect([ClientPropertiesListSchema, t.Unknown()])),
})

export const ResourceIdListSchema = t.Array(NonEmptyStringSchema, { minItems: 1, maxItems: 25 })

export const DescribeClientPropertiesRequestSchema = t.Object(
  { ResourceIds: t.Intersect([ResourceIdListSchema, t.Unknown()]) },
  { title: 'DescribeClientPropertiesRequest' },
)

export const ConnectClientAddInSchema = t.Object(
  {
    AddInId: t.Optional(t.Intersect([AmazonUuidSchema, t.Unknown()])),
    ResourceId: t.Optional(t.Intersect([DirectoryIdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([AddInNameSchema, t.Unknown()])),
    URL: t.Optional(t.Intersect([AddInUrlSchema, t.Unknown()])),
  },
  { description: 'Describes an Amazon Connect client add-in.' },
)

export const ConnectClientAddInListSchema = t.Array(ConnectClientAddInSchema)

export const DescribeConnectClientAddInsResultSchema = t.Object({
  AddIns: t.Optional(t.Intersect([ConnectClientAddInListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const LimitSchema = t.Integer({ minimum: 1, maximum: 25 })

export const DescribeConnectClientAddInsRequestSchema = t.Object(
  {
    ResourceId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([LimitSchema, t.Unknown()])),
  },
  { title: 'DescribeConnectClientAddInsRequest' },
)

export const ConnectionAliasPermissionSchema = t.Object(
  {
    SharedAccountId: t.Intersect([AwsAccountSchema, t.Unknown()]),
    AllowAssociation: t.Intersect([BooleanObjectSchema, t.Unknown()]),
  },
  {
    description:
      'Describes the permissions for a connection alias. Connection aliases are used for cross-Region redirection. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/cross-region-redirection.html"> Cross-Region Redirection for Amazon WorkSpaces</a>.',
  },
)

export const ConnectionAliasPermissionsSchema = t.Array(ConnectionAliasPermissionSchema, {
  minItems: 1,
  maxItems: 25,
})

export const DescribeConnectionAliasPermissionsResultSchema = t.Object({
  AliasId: t.Optional(t.Intersect([ConnectionAliasIdSchema, t.Unknown()])),
  ConnectionAliasPermissions: t.Optional(
    t.Intersect([ConnectionAliasPermissionsSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const DescribeConnectionAliasPermissionsRequestSchema = t.Object(
  {
    AliasId: t.Intersect([ConnectionAliasIdSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([LimitSchema, t.Unknown()])),
  },
  { title: 'DescribeConnectionAliasPermissionsRequest' },
)

export const ConnectionAliasStateSchema = t.UnionEnum(['CREATING', 'CREATED', 'DELETING'], {
  default: undefined,
})

export const AssociationStatusSchema = t.UnionEnum(
  [
    'NOT_ASSOCIATED',
    'ASSOCIATED_WITH_OWNER_ACCOUNT',
    'ASSOCIATED_WITH_SHARED_ACCOUNT',
    'PENDING_ASSOCIATION',
    'PENDING_DISASSOCIATION',
  ],
  { default: undefined },
)

export const ConnectionAliasAssociationSchema = t.Object(
  {
    AssociationStatus: t.Optional(t.Intersect([AssociationStatusSchema, t.Unknown()])),
    AssociatedAccountId: t.Optional(t.Intersect([AwsAccountSchema, t.Unknown()])),
    ResourceId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ConnectionIdentifier: t.Optional(t.Intersect([ConnectionIdentifierSchema, t.Unknown()])),
  },
  {
    description:
      'Describes a connection alias association that is used for cross-Region redirection. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/cross-region-redirection.html"> Cross-Region Redirection for Amazon WorkSpaces</a>.',
  },
)

export const ConnectionAliasAssociationListSchema = t.Array(ConnectionAliasAssociationSchema, {
  minItems: 1,
  maxItems: 25,
})

export const ConnectionAliasSchema = t.Object(
  {
    ConnectionString: t.Optional(t.Intersect([ConnectionStringSchema, t.Unknown()])),
    AliasId: t.Optional(t.Intersect([ConnectionAliasIdSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([ConnectionAliasStateSchema, t.Unknown()])),
    OwnerAccountId: t.Optional(t.Intersect([AwsAccountSchema, t.Unknown()])),
    Associations: t.Optional(t.Intersect([ConnectionAliasAssociationListSchema, t.Unknown()])),
  },
  {
    description:
      'Describes a connection alias. Connection aliases are used for cross-Region redirection. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/cross-region-redirection.html"> Cross-Region Redirection for Amazon WorkSpaces</a>.',
  },
)

export const ConnectionAliasListSchema = t.Array(ConnectionAliasSchema, {
  minItems: 1,
  maxItems: 25,
})

export const DescribeConnectionAliasesResultSchema = t.Object({
  ConnectionAliases: t.Optional(t.Intersect([ConnectionAliasListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ConnectionAliasIdListSchema = t.Array(ConnectionAliasIdSchema, {
  minItems: 1,
  maxItems: 25,
})

export const DescribeConnectionAliasesRequestSchema = t.Object(
  {
    AliasIds: t.Optional(t.Intersect([ConnectionAliasIdListSchema, t.Unknown()])),
    ResourceId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([LimitSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeConnectionAliasesRequest' },
)

export const WorkspacesIpGroupSchema = t.Object(
  {
    groupId: t.Optional(t.Intersect([IpGroupIdSchema, t.Unknown()])),
    groupName: t.Optional(t.Intersect([IpGroupNameSchema, t.Unknown()])),
    groupDesc: t.Optional(t.Intersect([IpGroupDescSchema, t.Unknown()])),
    userRules: t.Optional(t.Intersect([IpRuleListSchema, t.Unknown()])),
  },
  { description: 'Describes an IP access control group.' },
)

export const WorkspacesIpGroupsListSchema = t.Array(WorkspacesIpGroupSchema)

export const DescribeIpGroupsResultSchema = t.Object({
  Result: t.Optional(t.Intersect([WorkspacesIpGroupsListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const DescribeIpGroupsRequestSchema = t.Object(
  {
    GroupIds: t.Optional(t.Intersect([IpGroupIdListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([LimitSchema, t.Unknown()])),
  },
  { title: 'DescribeIpGroupsRequest' },
)

export const DescribeTagsResultSchema = t.Object({
  TagList: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
})

export const DescribeTagsRequestSchema = t.Object(
  { ResourceId: t.Intersect([NonEmptyStringSchema, t.Unknown()]) },
  { title: 'DescribeTagsRequest' },
)

export const BundleListSchema = t.Array(WorkspaceBundleSchema)

export const DescribeWorkspaceBundlesResultSchema = t.Object({
  Bundles: t.Optional(t.Intersect([BundleListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const BundleIdListSchema = t.Array(BundleIdSchema, { minItems: 1, maxItems: 25 })

export const DescribeWorkspaceBundlesRequestSchema = t.Object(
  {
    BundleIds: t.Optional(t.Intersect([BundleIdListSchema, t.Unknown()])),
    Owner: t.Optional(t.Intersect([BundleOwnerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeWorkspaceBundlesRequest' },
)

export const AliasSchema = t.String()

export const DirectoryNameSchema = t.String()

export const RegistrationCodeSchema = t.String({ minLength: 1, maxLength: 20 })

export const SubnetIdsSchema = t.Array(SubnetIdSchema, { maxItems: 2 })

export const DnsIpAddressesSchema = t.Array(IpAddressSchema)

export const ARNSchema = t.String({
  pattern:
    '^arn:aws:[A-Za-z0-9][A-za-z0-9_/.-]{0,62}:[A-za-z0-9_/.-]{0,63}:[A-za-z0-9_/.-]{0,63}:[A-Za-z0-9][A-za-z0-9_/.-]{0,127}$',
})

export const WorkspaceDirectoryTypeSchema = t.UnionEnum(['SIMPLE_AD', 'AD_CONNECTOR'], {
  default: undefined,
})

export const SecurityGroupIdSchema = t.String({
  pattern: '^(sg-([0-9a-f]{8}|[0-9a-f]{17}))$',
  minLength: 11,
  maxLength: 20,
})

export const WorkspaceDirectoryStateSchema = t.UnionEnum(
  ['REGISTERING', 'REGISTERED', 'DEREGISTERING', 'DEREGISTERED', 'ERROR'],
  { default: undefined },
)

export const DefaultOuSchema = t.String()

export const DefaultWorkspaceCreationPropertiesSchema = t.Object(
  {
    EnableWorkDocs: t.Optional(t.Intersect([BooleanObjectSchema, t.Unknown()])),
    EnableInternetAccess: t.Optional(t.Intersect([BooleanObjectSchema, t.Unknown()])),
    DefaultOu: t.Optional(t.Intersect([DefaultOuSchema, t.Unknown()])),
    CustomSecurityGroupId: t.Optional(t.Intersect([SecurityGroupIdSchema, t.Unknown()])),
    UserEnabledAsLocalAdministrator: t.Optional(t.Intersect([BooleanObjectSchema, t.Unknown()])),
    EnableMaintenanceMode: t.Optional(t.Intersect([BooleanObjectSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the default values that are used to create WorkSpaces. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/update-directory-details.html">Update Directory Details for Your WorkSpaces</a>.',
  },
)

export const AccessPropertyValueSchema = t.UnionEnum(['ALLOW', 'DENY'], { default: undefined })

export const WorkspaceAccessPropertiesSchema = t.Object(
  {
    DeviceTypeWindows: t.Optional(t.Intersect([AccessPropertyValueSchema, t.Unknown()])),
    DeviceTypeOsx: t.Optional(t.Intersect([AccessPropertyValueSchema, t.Unknown()])),
    DeviceTypeWeb: t.Optional(t.Intersect([AccessPropertyValueSchema, t.Unknown()])),
    DeviceTypeIos: t.Optional(t.Intersect([AccessPropertyValueSchema, t.Unknown()])),
    DeviceTypeAndroid: t.Optional(t.Intersect([AccessPropertyValueSchema, t.Unknown()])),
    DeviceTypeChromeOs: t.Optional(t.Intersect([AccessPropertyValueSchema, t.Unknown()])),
    DeviceTypeZeroClient: t.Optional(t.Intersect([AccessPropertyValueSchema, t.Unknown()])),
    DeviceTypeLinux: t.Optional(t.Intersect([AccessPropertyValueSchema, t.Unknown()])),
  },
  {
    description:
      'The device types and operating systems that can be used to access a WorkSpace. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/workspaces-network-requirements.html">Amazon WorkSpaces Client Network Requirements</a>.',
  },
)

export const TenancySchema = t.UnionEnum(['DEDICATED', 'SHARED'], { default: undefined })

export const SelfservicePermissionsSchema = t.Object(
  {
    RestartWorkspace: t.Optional(t.Intersect([ReconnectEnumSchema, t.Unknown()])),
    IncreaseVolumeSize: t.Optional(t.Intersect([ReconnectEnumSchema, t.Unknown()])),
    ChangeComputeType: t.Optional(t.Intersect([ReconnectEnumSchema, t.Unknown()])),
    SwitchRunningMode: t.Optional(t.Intersect([ReconnectEnumSchema, t.Unknown()])),
    RebuildWorkspace: t.Optional(t.Intersect([ReconnectEnumSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the self-service permissions for a directory. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/enable-user-self-service-workspace-management.html">Enable Self-Service WorkSpace Management Capabilities for Your Users</a>.',
  },
)

export const SamlStatusEnumSchema = t.UnionEnum(
  ['DISABLED', 'ENABLED', 'ENABLED_WITH_DIRECTORY_LOGIN_FALLBACK'],
  { default: undefined },
)

export const SamlUserAccessUrlSchema = t.String({
  pattern: '^(http|https)\\://\\S+$',
  minLength: 8,
  maxLength: 200,
})

export const SamlPropertiesSchema = t.Object(
  {
    Status: t.Optional(t.Intersect([SamlStatusEnumSchema, t.Unknown()])),
    UserAccessUrl: t.Optional(t.Intersect([SamlUserAccessUrlSchema, t.Unknown()])),
    RelayStateParameterName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the enablement status, user access URL, and relay state parameter name that are used for configuring federation with an SAML 2.0 identity provider.',
  },
)

export const CertificateBasedAuthStatusEnumSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  default: undefined,
})

export const CertificateAuthorityArnSchema = t.String({
  pattern: 'arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:[\\w+=/,.@-]*:[0-9]*:[\\w+=,.@-]+(/[\\w+=,.@-]+)*',
  minLength: 5,
  maxLength: 200,
})

export const CertificateBasedAuthPropertiesSchema = t.Object(
  {
    Status: t.Optional(t.Intersect([CertificateBasedAuthStatusEnumSchema, t.Unknown()])),
    CertificateAuthorityArn: t.Optional(t.Intersect([CertificateAuthorityArnSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the properties of the certificate-based authentication you want to use with your WorkSpaces.',
  },
)

export const WorkspaceDirectorySchema = t.Object(
  {
    DirectoryId: t.Optional(t.Intersect([DirectoryIdSchema, t.Unknown()])),
    Alias: t.Optional(t.Intersect([AliasSchema, t.Unknown()])),
    DirectoryName: t.Optional(t.Intersect([DirectoryNameSchema, t.Unknown()])),
    RegistrationCode: t.Optional(t.Intersect([RegistrationCodeSchema, t.Unknown()])),
    SubnetIds: t.Optional(t.Intersect([SubnetIdsSchema, t.Unknown()])),
    DnsIpAddresses: t.Optional(t.Intersect([DnsIpAddressesSchema, t.Unknown()])),
    CustomerUserName: t.Optional(t.Intersect([UserNameSchema, t.Unknown()])),
    IamRoleId: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    DirectoryType: t.Optional(t.Intersect([WorkspaceDirectoryTypeSchema, t.Unknown()])),
    WorkspaceSecurityGroupId: t.Optional(t.Intersect([SecurityGroupIdSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([WorkspaceDirectoryStateSchema, t.Unknown()])),
    WorkspaceCreationProperties: t.Optional(
      t.Intersect([DefaultWorkspaceCreationPropertiesSchema, t.Unknown()]),
    ),
    ipGroupIds: t.Optional(t.Intersect([IpGroupIdListSchema, t.Unknown()])),
    WorkspaceAccessProperties: t.Optional(
      t.Intersect([WorkspaceAccessPropertiesSchema, t.Unknown()]),
    ),
    Tenancy: t.Optional(t.Intersect([TenancySchema, t.Unknown()])),
    SelfservicePermissions: t.Optional(t.Intersect([SelfservicePermissionsSchema, t.Unknown()])),
    SamlProperties: t.Optional(t.Intersect([SamlPropertiesSchema, t.Unknown()])),
    CertificateBasedAuthProperties: t.Optional(
      t.Intersect([CertificateBasedAuthPropertiesSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes a directory that is used with Amazon WorkSpaces.' },
)

export const DirectoryListSchema = t.Array(WorkspaceDirectorySchema)

export const DescribeWorkspaceDirectoriesResultSchema = t.Object({
  Directories: t.Optional(t.Intersect([DirectoryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const DirectoryIdListSchema = t.Array(DirectoryIdSchema, { minItems: 1, maxItems: 25 })

export const DescribeWorkspaceDirectoriesRequestSchema = t.Object(
  {
    DirectoryIds: t.Optional(t.Intersect([DirectoryIdListSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([LimitSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeWorkspaceDirectoriesRequest' },
)

export const ImagePermissionSchema = t.Object(
  { SharedAccountId: t.Optional(t.Intersect([AwsAccountSchema, t.Unknown()])) },
  {
    description:
      'Describes the Amazon Web Services accounts that have been granted permission to use a shared image. For more information about sharing images, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/share-custom-image.html"> Share or Unshare a Custom WorkSpaces Image</a>.',
  },
)

export const ImagePermissionsSchema = t.Array(ImagePermissionSchema)

export const DescribeWorkspaceImagePermissionsResultSchema = t.Object({
  ImageId: t.Optional(t.Intersect([WorkspaceImageIdSchema, t.Unknown()])),
  ImagePermissions: t.Optional(t.Intersect([ImagePermissionsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const DescribeWorkspaceImagePermissionsRequestSchema = t.Object(
  {
    ImageId: t.Intersect([WorkspaceImageIdSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([LimitSchema, t.Unknown()])),
  },
  { title: 'DescribeWorkspaceImagePermissionsRequest' },
)

export const WorkspaceImageErrorCodeSchema = t.String()

export const UpdateDescriptionSchema = t.String({
  pattern: '^[a-zA-Z0-9_./() -]+$',
  minLength: 1,
  maxLength: 255,
})

export const UpdateResultSchema = t.Object(
  {
    UpdateAvailable: t.Optional(t.Intersect([BooleanObjectSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([UpdateDescriptionSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes whether a WorkSpace image needs to be updated with the latest drivers and other components required by Amazon WorkSpaces.</p> <note> <p>Only Windows 10 WorkSpace images can be programmatically updated at this time.</p> </note>',
  },
)

export const WorkspaceImageSchema = t.Object(
  {
    ImageId: t.Optional(t.Intersect([WorkspaceImageIdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([WorkspaceImageNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([WorkspaceImageDescriptionSchema, t.Unknown()])),
    OperatingSystem: t.Optional(t.Intersect([OperatingSystemSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([WorkspaceImageStateSchema, t.Unknown()])),
    RequiredTenancy: t.Optional(t.Intersect([WorkspaceImageRequiredTenancySchema, t.Unknown()])),
    ErrorCode: t.Optional(t.Intersect([WorkspaceImageErrorCodeSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    Created: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    OwnerAccountId: t.Optional(t.Intersect([AwsAccountSchema, t.Unknown()])),
    Updates: t.Optional(t.Intersect([UpdateResultSchema, t.Unknown()])),
  },
  { description: 'Describes a WorkSpace image.' },
)

export const WorkspaceImageListSchema = t.Array(WorkspaceImageSchema)

export const DescribeWorkspaceImagesResultSchema = t.Object({
  Images: t.Optional(t.Intersect([WorkspaceImageListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const WorkspaceImageIdListSchema = t.Array(WorkspaceImageIdSchema, {
  minItems: 1,
  maxItems: 25,
})

export const ImageTypeSchema = t.UnionEnum(['OWNED', 'SHARED'], { default: undefined })

export const DescribeWorkspaceImagesRequestSchema = t.Object(
  {
    ImageIds: t.Optional(t.Intersect([WorkspaceImageIdListSchema, t.Unknown()])),
    ImageType: t.Optional(t.Intersect([ImageTypeSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([LimitSchema, t.Unknown()])),
  },
  { title: 'DescribeWorkspaceImagesRequest' },
)

export const SnapshotSchema = t.Object(
  { SnapshotTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])) },
  { description: 'Describes a snapshot.' },
)

export const SnapshotListSchema = t.Array(SnapshotSchema)

export const DescribeWorkspaceSnapshotsResultSchema = t.Object({
  RebuildSnapshots: t.Optional(t.Intersect([SnapshotListSchema, t.Unknown()])),
  RestoreSnapshots: t.Optional(t.Intersect([SnapshotListSchema, t.Unknown()])),
})

export const DescribeWorkspaceSnapshotsRequestSchema = t.Object(
  { WorkspaceId: t.Intersect([WorkspaceIdSchema, t.Unknown()]) },
  { title: 'DescribeWorkspaceSnapshotsRequest' },
)

export const DescribeWorkspacesResultSchema = t.Object({
  Workspaces: t.Optional(t.Intersect([WorkspaceListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const WorkspaceIdListSchema = t.Array(WorkspaceIdSchema, { minItems: 1, maxItems: 25 })

export const DescribeWorkspacesRequestSchema = t.Object(
  {
    WorkspaceIds: t.Optional(t.Intersect([WorkspaceIdListSchema, t.Unknown()])),
    DirectoryId: t.Optional(t.Intersect([DirectoryIdSchema, t.Unknown()])),
    UserName: t.Optional(t.Intersect([UserNameSchema, t.Unknown()])),
    BundleId: t.Optional(t.Intersect([BundleIdSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([LimitSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeWorkspacesRequest' },
)

export const ConnectionStateSchema = t.UnionEnum(['CONNECTED', 'DISCONNECTED', 'UNKNOWN'], {
  default: undefined,
})

export const WorkspaceConnectionStatusSchema = t.Object(
  {
    WorkspaceId: t.Optional(t.Intersect([WorkspaceIdSchema, t.Unknown()])),
    ConnectionState: t.Optional(t.Intersect([ConnectionStateSchema, t.Unknown()])),
    ConnectionStateCheckTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastKnownUserConnectionTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Describes the connection status of a WorkSpace.' },
)

export const WorkspaceConnectionStatusListSchema = t.Array(WorkspaceConnectionStatusSchema)

export const DescribeWorkspacesConnectionStatusResultSchema = t.Object({
  WorkspacesConnectionStatus: t.Optional(
    t.Intersect([WorkspaceConnectionStatusListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const DescribeWorkspacesConnectionStatusRequestSchema = t.Object(
  {
    WorkspaceIds: t.Optional(t.Intersect([WorkspaceIdListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeWorkspacesConnectionStatusRequest' },
)

export const DisassociateConnectionAliasResultSchema = t.Object({})

export const DisassociateConnectionAliasRequestSchema = t.Object(
  { AliasId: t.Intersect([ConnectionAliasIdSchema, t.Unknown()]) },
  { title: 'DisassociateConnectionAliasRequest' },
)

export const DisassociateIpGroupsResultSchema = t.Object({})

export const DisassociateIpGroupsRequestSchema = t.Object(
  {
    DirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    GroupIds: t.Intersect([IpGroupIdListSchema, t.Unknown()]),
  },
  { title: 'DisassociateIpGroupsRequest' },
)

export const ImportClientBrandingResultSchema = t.Object({
  DeviceTypeWindows: t.Optional(t.Intersect([DefaultClientBrandingAttributesSchema, t.Unknown()])),
  DeviceTypeOsx: t.Optional(t.Intersect([DefaultClientBrandingAttributesSchema, t.Unknown()])),
  DeviceTypeAndroid: t.Optional(t.Intersect([DefaultClientBrandingAttributesSchema, t.Unknown()])),
  DeviceTypeIos: t.Optional(t.Intersect([IosClientBrandingAttributesSchema, t.Unknown()])),
  DeviceTypeLinux: t.Optional(t.Intersect([DefaultClientBrandingAttributesSchema, t.Unknown()])),
  DeviceTypeWeb: t.Optional(t.Intersect([DefaultClientBrandingAttributesSchema, t.Unknown()])),
})

export const DefaultLogoSchema = t.String({ minLength: 1, maxLength: 1500000 })

export const DefaultImportClientBrandingAttributesSchema = t.Object(
  {
    Logo: t.Optional(t.Intersect([DefaultLogoSchema, t.Unknown()])),
    SupportEmail: t.Optional(t.Intersect([ClientEmailSchema, t.Unknown()])),
    SupportLink: t.Optional(t.Intersect([ClientUrlSchema, t.Unknown()])),
    ForgotPasswordLink: t.Optional(t.Intersect([ClientUrlSchema, t.Unknown()])),
    LoginMessage: t.Optional(t.Intersect([LoginMessageSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The default client branding attributes to be imported. These attributes display on the client login screen.</p> <important> <p>Client branding attributes are public facing. Ensure that you do not include sensitive information.</p> </important>',
  },
)

export const IosLogoSchema = t.String({ minLength: 1, maxLength: 447000 })

export const Ios2XLogoSchema = t.String({ minLength: 1, maxLength: 1770000 })

export const Ios3XLogoSchema = t.String({ minLength: 1, maxLength: 1770000 })

export const IosImportClientBrandingAttributesSchema = t.Object(
  {
    Logo: t.Optional(t.Intersect([IosLogoSchema, t.Unknown()])),
    Logo2x: t.Optional(t.Intersect([Ios2XLogoSchema, t.Unknown()])),
    Logo3x: t.Optional(t.Intersect([Ios3XLogoSchema, t.Unknown()])),
    SupportEmail: t.Optional(t.Intersect([ClientEmailSchema, t.Unknown()])),
    SupportLink: t.Optional(t.Intersect([ClientUrlSchema, t.Unknown()])),
    ForgotPasswordLink: t.Optional(t.Intersect([ClientUrlSchema, t.Unknown()])),
    LoginMessage: t.Optional(t.Intersect([LoginMessageSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The client branding attributes to import for iOS device types. These attributes are displayed on the iOS client login screen.</p> <important> <p>Client branding attributes are public facing. Ensure you do not include sensitive information.</p> </important>',
  },
)

export const ImportClientBrandingRequestSchema = t.Object(
  {
    ResourceId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    DeviceTypeWindows: t.Optional(
      t.Intersect([DefaultImportClientBrandingAttributesSchema, t.Unknown()]),
    ),
    DeviceTypeOsx: t.Optional(
      t.Intersect([DefaultImportClientBrandingAttributesSchema, t.Unknown()]),
    ),
    DeviceTypeAndroid: t.Optional(
      t.Intersect([DefaultImportClientBrandingAttributesSchema, t.Unknown()]),
    ),
    DeviceTypeIos: t.Optional(t.Intersect([IosImportClientBrandingAttributesSchema, t.Unknown()])),
    DeviceTypeLinux: t.Optional(
      t.Intersect([DefaultImportClientBrandingAttributesSchema, t.Unknown()]),
    ),
    DeviceTypeWeb: t.Optional(
      t.Intersect([DefaultImportClientBrandingAttributesSchema, t.Unknown()]),
    ),
  },
  { title: 'ImportClientBrandingRequest' },
)

export const ImportWorkspaceImageResultSchema = t.Object({
  ImageId: t.Optional(t.Intersect([WorkspaceImageIdSchema, t.Unknown()])),
})

export const Ec2ImageIdSchema = t.String({ pattern: '^ami\\-([a-f0-9]{8}|[a-f0-9]{17})$' })

export const WorkspaceImageIngestionProcessSchema = t.UnionEnum(
  [
    'BYOL_REGULAR',
    'BYOL_GRAPHICS',
    'BYOL_GRAPHICSPRO',
    'BYOL_GRAPHICS_G4DN',
    'BYOL_REGULAR_WSP',
    'BYOL_REGULAR_BYOP',
    'BYOL_GRAPHICS_G4DN_BYOP',
  ],
  { default: undefined },
)

export const ApplicationSchema = t.UnionEnum(['Microsoft_Office_2016', 'Microsoft_Office_2019'], {
  default: undefined,
})

export const ApplicationListSchema = t.Array(ApplicationSchema, { minItems: 1, maxItems: 5 })

export const ImportWorkspaceImageRequestSchema = t.Object(
  {
    Ec2ImageId: t.Intersect([Ec2ImageIdSchema, t.Unknown()]),
    IngestionProcess: t.Intersect([WorkspaceImageIngestionProcessSchema, t.Unknown()]),
    ImageName: t.Intersect([WorkspaceImageNameSchema, t.Unknown()]),
    ImageDescription: t.Intersect([WorkspaceImageDescriptionSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    Applications: t.Optional(t.Intersect([ApplicationListSchema, t.Unknown()])),
  },
  { title: 'ImportWorkspaceImageRequest' },
)

export const DedicatedTenancyCidrRangeListSchema = t.Array(
  DedicatedTenancyManagementCidrRangeSchema,
)

export const ListAvailableManagementCidrRangesResultSchema = t.Object({
  ManagementCidrRanges: t.Optional(t.Intersect([DedicatedTenancyCidrRangeListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ManagementCidrRangeConstraintSchema = t.String({
  pattern:
    '^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])(\\/(3[0-2]|[1-2][0-9]|[0-9]))$',
})

export const ManagementCidrRangeMaxResultsSchema = t.Integer({ minimum: 1, maximum: 5 })

export const ListAvailableManagementCidrRangesRequestSchema = t.Object(
  {
    ManagementCidrRangeConstraint: t.Intersect([ManagementCidrRangeConstraintSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([ManagementCidrRangeMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'ListAvailableManagementCidrRangesRequest' },
)

export const MigrateWorkspaceResultSchema = t.Object({
  SourceWorkspaceId: t.Optional(t.Intersect([WorkspaceIdSchema, t.Unknown()])),
  TargetWorkspaceId: t.Optional(t.Intersect([WorkspaceIdSchema, t.Unknown()])),
})

export const MigrateWorkspaceRequestSchema = t.Object(
  {
    SourceWorkspaceId: t.Intersect([WorkspaceIdSchema, t.Unknown()]),
    BundleId: t.Intersect([BundleIdSchema, t.Unknown()]),
  },
  { title: 'MigrateWorkspaceRequest' },
)

export const OperationInProgressExceptionSchema = t.Unknown()

export const ModifyAccountResultSchema = t.Object({})

export const DedicatedTenancySupportEnumSchema = t.Literal('ENABLED')

export const ModifyAccountRequestSchema = t.Object(
  {
    DedicatedTenancySupport: t.Optional(
      t.Intersect([DedicatedTenancySupportEnumSchema, t.Unknown()]),
    ),
    DedicatedTenancyManagementCidrRange: t.Optional(
      t.Intersect([DedicatedTenancyManagementCidrRangeSchema, t.Unknown()]),
    ),
  },
  { title: 'ModifyAccountRequest' },
)

export const ModifyCertificateBasedAuthPropertiesResultSchema = t.Object({})

export const DeletableCertificateBasedAuthPropertySchema = t.Literal(
  'CERTIFICATE_BASED_AUTH_PROPERTIES_CERTIFICATE_AUTHORITY_ARN',
)

export const DeletableCertificateBasedAuthPropertiesListSchema = t.Array(
  DeletableCertificateBasedAuthPropertySchema,
)

export const ModifyCertificateBasedAuthPropertiesRequestSchema = t.Object(
  {
    ResourceId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    CertificateBasedAuthProperties: t.Optional(
      t.Intersect([CertificateBasedAuthPropertiesSchema, t.Unknown()]),
    ),
    PropertiesToDelete: t.Optional(
      t.Intersect([DeletableCertificateBasedAuthPropertiesListSchema, t.Unknown()]),
    ),
  },
  { title: 'ModifyCertificateBasedAuthPropertiesRequest' },
)

export const ModifyClientPropertiesResultSchema = t.Object({})

export const ModifyClientPropertiesRequestSchema = t.Object(
  {
    ResourceId: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    ClientProperties: t.Intersect([ClientPropertiesSchema, t.Unknown()]),
  },
  { title: 'ModifyClientPropertiesRequest' },
)

export const ModifySamlPropertiesResultSchema = t.Object({})

export const DeletableSamlPropertySchema = t.UnionEnum(
  ['SAML_PROPERTIES_USER_ACCESS_URL', 'SAML_PROPERTIES_RELAY_STATE_PARAMETER_NAME'],
  { default: undefined },
)

export const DeletableSamlPropertiesListSchema = t.Array(DeletableSamlPropertySchema)

export const ModifySamlPropertiesRequestSchema = t.Object(
  {
    ResourceId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    SamlProperties: t.Optional(t.Intersect([SamlPropertiesSchema, t.Unknown()])),
    PropertiesToDelete: t.Optional(t.Intersect([DeletableSamlPropertiesListSchema, t.Unknown()])),
  },
  { title: 'ModifySamlPropertiesRequest' },
)

export const ModifySelfservicePermissionsResultSchema = t.Object({})

export const ModifySelfservicePermissionsRequestSchema = t.Object(
  {
    ResourceId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    SelfservicePermissions: t.Intersect([SelfservicePermissionsSchema, t.Unknown()]),
  },
  { title: 'ModifySelfservicePermissionsRequest' },
)

export const ModifyWorkspaceAccessPropertiesResultSchema = t.Object({})

export const ModifyWorkspaceAccessPropertiesRequestSchema = t.Object(
  {
    ResourceId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    WorkspaceAccessProperties: t.Intersect([WorkspaceAccessPropertiesSchema, t.Unknown()]),
  },
  { title: 'ModifyWorkspaceAccessPropertiesRequest' },
)

export const ModifyWorkspaceCreationPropertiesResultSchema = t.Object({})

export const WorkspaceCreationPropertiesSchema = t.Object(
  {
    EnableWorkDocs: t.Optional(t.Intersect([BooleanObjectSchema, t.Unknown()])),
    EnableInternetAccess: t.Optional(t.Intersect([BooleanObjectSchema, t.Unknown()])),
    DefaultOu: t.Optional(t.Intersect([DefaultOuSchema, t.Unknown()])),
    CustomSecurityGroupId: t.Optional(t.Intersect([SecurityGroupIdSchema, t.Unknown()])),
    UserEnabledAsLocalAdministrator: t.Optional(t.Intersect([BooleanObjectSchema, t.Unknown()])),
    EnableMaintenanceMode: t.Optional(t.Intersect([BooleanObjectSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the default properties that are used for creating WorkSpaces. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/update-directory-details.html">Update Directory Details for Your WorkSpaces</a>. ',
  },
)

export const ModifyWorkspaceCreationPropertiesRequestSchema = t.Object(
  {
    ResourceId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    WorkspaceCreationProperties: t.Intersect([WorkspaceCreationPropertiesSchema, t.Unknown()]),
  },
  { title: 'ModifyWorkspaceCreationPropertiesRequest' },
)

export const ModifyWorkspacePropertiesResultSchema = t.Object({})

export const ModifyWorkspacePropertiesRequestSchema = t.Object(
  {
    WorkspaceId: t.Intersect([WorkspaceIdSchema, t.Unknown()]),
    WorkspaceProperties: t.Intersect([WorkspacePropertiesSchema, t.Unknown()]),
  },
  { title: 'ModifyWorkspacePropertiesRequest' },
)

export const UnsupportedWorkspaceConfigurationExceptionSchema = t.Unknown()

export const ModifyWorkspaceStateResultSchema = t.Object({})

export const TargetWorkspaceStateSchema = t.UnionEnum(['AVAILABLE', 'ADMIN_MAINTENANCE'], {
  default: undefined,
})

export const ModifyWorkspaceStateRequestSchema = t.Object(
  {
    WorkspaceId: t.Intersect([WorkspaceIdSchema, t.Unknown()]),
    WorkspaceState: t.Intersect([TargetWorkspaceStateSchema, t.Unknown()]),
  },
  { title: 'ModifyWorkspaceStateRequest' },
)

export const FailedWorkspaceChangeRequestSchema = t.Object(
  {
    WorkspaceId: t.Optional(t.Intersect([WorkspaceIdSchema, t.Unknown()])),
    ErrorCode: t.Optional(t.Intersect([ErrorTypeSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  },
  {
    description:
      'Describes a WorkSpace that could not be rebooted. (<a>RebootWorkspaces</a>), rebuilt (<a>RebuildWorkspaces</a>), restored (<a>RestoreWorkspace</a>), terminated (<a>TerminateWorkspaces</a>), started (<a>StartWorkspaces</a>), or stopped (<a>StopWorkspaces</a>).',
  },
)

export const FailedRebootWorkspaceRequestsSchema = t.Array(FailedWorkspaceChangeRequestSchema)

export const RebootWorkspacesResultSchema = t.Object({
  FailedRequests: t.Optional(t.Intersect([FailedRebootWorkspaceRequestsSchema, t.Unknown()])),
})

export const RebootRequestSchema = t.Object(
  { WorkspaceId: t.Intersect([WorkspaceIdSchema, t.Unknown()]) },
  { description: 'Describes the information used to reboot a WorkSpace.' },
)

export const RebootWorkspaceRequestsSchema = t.Array(RebootRequestSchema, {
  minItems: 1,
  maxItems: 25,
})

export const RebootWorkspacesRequestSchema = t.Object(
  { RebootWorkspaceRequests: t.Intersect([RebootWorkspaceRequestsSchema, t.Unknown()]) },
  { title: 'RebootWorkspacesRequest' },
)

export const FailedRebuildWorkspaceRequestsSchema = t.Array(FailedWorkspaceChangeRequestSchema)

export const RebuildWorkspacesResultSchema = t.Object({
  FailedRequests: t.Optional(t.Intersect([FailedRebuildWorkspaceRequestsSchema, t.Unknown()])),
})

export const RebuildRequestSchema = t.Object(
  { WorkspaceId: t.Intersect([WorkspaceIdSchema, t.Unknown()]) },
  { description: 'Describes the information used to rebuild a WorkSpace.' },
)

export const RebuildWorkspaceRequestsSchema = t.Array(RebuildRequestSchema, {
  minItems: 1,
  maxItems: 1,
})

export const RebuildWorkspacesRequestSchema = t.Object(
  { RebuildWorkspaceRequests: t.Intersect([RebuildWorkspaceRequestsSchema, t.Unknown()]) },
  { title: 'RebuildWorkspacesRequest' },
)

export const RegisterWorkspaceDirectoryResultSchema = t.Object({})

export const RegisterWorkspaceDirectoryRequestSchema = t.Object(
  {
    DirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    SubnetIds: t.Optional(t.Intersect([SubnetIdsSchema, t.Unknown()])),
    EnableWorkDocs: t.Intersect([BooleanObjectSchema, t.Unknown()]),
    EnableSelfService: t.Optional(t.Intersect([BooleanObjectSchema, t.Unknown()])),
    Tenancy: t.Optional(t.Intersect([TenancySchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'RegisterWorkspaceDirectoryRequest' },
)

export const WorkspacesDefaultRoleNotFoundExceptionSchema = t.Unknown()

export const UnsupportedNetworkConfigurationExceptionSchema = t.Unknown()

export const RestoreWorkspaceResultSchema = t.Object({})

export const RestoreWorkspaceRequestSchema = t.Object(
  { WorkspaceId: t.Intersect([WorkspaceIdSchema, t.Unknown()]) },
  { title: 'RestoreWorkspaceRequest' },
)

export const RevokeIpRulesResultSchema = t.Object({})

export const IpRevokedRuleListSchema = t.Array(IpRuleSchema)

export const RevokeIpRulesRequestSchema = t.Object(
  {
    GroupId: t.Intersect([IpGroupIdSchema, t.Unknown()]),
    UserRules: t.Intersect([IpRevokedRuleListSchema, t.Unknown()]),
  },
  { title: 'RevokeIpRulesRequest' },
)

export const FailedStartWorkspaceRequestsSchema = t.Array(FailedWorkspaceChangeRequestSchema)

export const StartWorkspacesResultSchema = t.Object({
  FailedRequests: t.Optional(t.Intersect([FailedStartWorkspaceRequestsSchema, t.Unknown()])),
})

export const StartRequestSchema = t.Object(
  { WorkspaceId: t.Optional(t.Intersect([WorkspaceIdSchema, t.Unknown()])) },
  { description: 'Information used to start a WorkSpace.' },
)

export const StartWorkspaceRequestsSchema = t.Array(StartRequestSchema, {
  minItems: 1,
  maxItems: 25,
})

export const StartWorkspacesRequestSchema = t.Object(
  { StartWorkspaceRequests: t.Intersect([StartWorkspaceRequestsSchema, t.Unknown()]) },
  { title: 'StartWorkspacesRequest' },
)

export const FailedStopWorkspaceRequestsSchema = t.Array(FailedWorkspaceChangeRequestSchema)

export const StopWorkspacesResultSchema = t.Object({
  FailedRequests: t.Optional(t.Intersect([FailedStopWorkspaceRequestsSchema, t.Unknown()])),
})

export const StopRequestSchema = t.Object(
  { WorkspaceId: t.Optional(t.Intersect([WorkspaceIdSchema, t.Unknown()])) },
  { description: 'Describes the information used to stop a WorkSpace.' },
)

export const StopWorkspaceRequestsSchema = t.Array(StopRequestSchema, { minItems: 1, maxItems: 25 })

export const StopWorkspacesRequestSchema = t.Object(
  { StopWorkspaceRequests: t.Intersect([StopWorkspaceRequestsSchema, t.Unknown()]) },
  { title: 'StopWorkspacesRequest' },
)

export const FailedTerminateWorkspaceRequestsSchema = t.Array(FailedWorkspaceChangeRequestSchema)

export const TerminateWorkspacesResultSchema = t.Object({
  FailedRequests: t.Optional(t.Intersect([FailedTerminateWorkspaceRequestsSchema, t.Unknown()])),
})

export const TerminateRequestSchema = t.Object(
  { WorkspaceId: t.Intersect([WorkspaceIdSchema, t.Unknown()]) },
  { description: 'Describes the information used to terminate a WorkSpace.' },
)

export const TerminateWorkspaceRequestsSchema = t.Array(TerminateRequestSchema, {
  minItems: 1,
  maxItems: 25,
})

export const TerminateWorkspacesRequestSchema = t.Object(
  { TerminateWorkspaceRequests: t.Intersect([TerminateWorkspaceRequestsSchema, t.Unknown()]) },
  { title: 'TerminateWorkspacesRequest' },
)

export const UpdateConnectClientAddInResultSchema = t.Object({})

export const UpdateConnectClientAddInRequestSchema = t.Object(
  {
    AddInId: t.Intersect([AmazonUuidSchema, t.Unknown()]),
    ResourceId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([AddInNameSchema, t.Unknown()])),
    URL: t.Optional(t.Intersect([AddInUrlSchema, t.Unknown()])),
  },
  { title: 'UpdateConnectClientAddInRequest' },
)

export const UpdateConnectionAliasPermissionResultSchema = t.Object({})

export const UpdateConnectionAliasPermissionRequestSchema = t.Object(
  {
    AliasId: t.Intersect([ConnectionAliasIdSchema, t.Unknown()]),
    ConnectionAliasPermission: t.Intersect([ConnectionAliasPermissionSchema, t.Unknown()]),
  },
  { title: 'UpdateConnectionAliasPermissionRequest' },
)

export const UpdateRulesOfIpGroupResultSchema = t.Object({})

export const UpdateRulesOfIpGroupRequestSchema = t.Object(
  {
    GroupId: t.Intersect([IpGroupIdSchema, t.Unknown()]),
    UserRules: t.Intersect([IpRuleListSchema, t.Unknown()]),
  },
  { title: 'UpdateRulesOfIpGroupRequest' },
)

export const UpdateWorkspaceBundleResultSchema = t.Object({})

export const UpdateWorkspaceBundleRequestSchema = t.Object(
  {
    BundleId: t.Optional(t.Intersect([BundleIdSchema, t.Unknown()])),
    ImageId: t.Optional(t.Intersect([WorkspaceImageIdSchema, t.Unknown()])),
  },
  { title: 'UpdateWorkspaceBundleRequest' },
)

export const UpdateWorkspaceImagePermissionResultSchema = t.Object({})

export const UpdateWorkspaceImagePermissionRequestSchema = t.Object(
  {
    ImageId: t.Intersect([WorkspaceImageIdSchema, t.Unknown()]),
    AllowCopyImage: t.Intersect([BooleanObjectSchema, t.Unknown()]),
    SharedAccountId: t.Intersect([AwsAccountSchema, t.Unknown()]),
  },
  { title: 'UpdateWorkspaceImagePermissionRequest' },
)

export const ClientLocaleSchema = t.String({
  pattern: '^[a-z]{2}_[A-Z]{2}$',
  minLength: 5,
  maxLength: 5,
})
