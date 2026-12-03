import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ConnectionIdentifierSchema = z
  .string()
  .regex(/^[a-zA-Z0-9]+$/)
  .min(1)
  .max(20)

export type ConnectionIdentifier = z.infer<typeof ConnectionIdentifierSchema>

export const AssociateConnectionAliasResultSchema = z.object({
  ConnectionIdentifier: z
    .intersection(
      ConnectionIdentifierSchema,
      z
        .any()
        .meta({
          description:
            "The identifier of the connection alias association. You use the connection identifier in the DNS TXT record when you're configuring your DNS routing policies. ",
        }),
    )
    .exactOptional(),
})

export type AssociateConnectionAliasResult = z.infer<typeof AssociateConnectionAliasResultSchema>

export const ConnectionAliasIdSchema = z
  .string()
  .regex(/^wsca-[0-9a-z]{8,63}$/)
  .min(13)
  .max(68)

export type ConnectionAliasId = z.infer<typeof ConnectionAliasIdSchema>

export const NonEmptyStringSchema = z.string().min(1)

export type NonEmptyString = z.infer<typeof NonEmptyStringSchema>

export const AssociateConnectionAliasRequestSchema = z.object({
  AliasId: z.intersection(
    ConnectionAliasIdSchema,
    z.any().meta({ description: 'The identifier of the connection alias.' }),
  ),
  ResourceId: z.intersection(
    NonEmptyStringSchema,
    z
      .any()
      .meta({
        description: 'The identifier of the directory to associate the connection alias with.',
      }),
  ),
})

export type AssociateConnectionAliasRequest = z.infer<typeof AssociateConnectionAliasRequestSchema>

export const ResourceAssociatedExceptionSchema = z.any()

export type ResourceAssociatedException = z.infer<typeof ResourceAssociatedExceptionSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const InvalidParameterValuesExceptionSchema = z.any()

export type InvalidParameterValuesException = z.infer<typeof InvalidParameterValuesExceptionSchema>

export const InvalidResourceStateExceptionSchema = z.any()

export type InvalidResourceStateException = z.infer<typeof InvalidResourceStateExceptionSchema>

export const OperationNotSupportedExceptionSchema = z.any()

export type OperationNotSupportedException = z.infer<typeof OperationNotSupportedExceptionSchema>

export const AssociateIpGroupsResultSchema = z.object({})

export type AssociateIpGroupsResult = z.infer<typeof AssociateIpGroupsResultSchema>

export const DirectoryIdSchema = z
  .string()
  .regex(/^d-[0-9a-f]{8,63}$/)
  .min(10)
  .max(65)

export type DirectoryId = z.infer<typeof DirectoryIdSchema>

export const IpGroupIdSchema = z.string().regex(/wsipg-[0-9a-z]{8,63}$/)

export type IpGroupId = z.infer<typeof IpGroupIdSchema>

export const IpGroupIdListSchema = z.array(IpGroupIdSchema)

export type IpGroupIdList = z.infer<typeof IpGroupIdListSchema>

export const AssociateIpGroupsRequestSchema = z.object({
  DirectoryId: z.intersection(
    DirectoryIdSchema,
    z.any().meta({ description: 'The identifier of the directory.' }),
  ),
  GroupIds: z.intersection(
    IpGroupIdListSchema,
    z.any().meta({ description: 'The identifiers of one or more IP access control groups.' }),
  ),
})

export type AssociateIpGroupsRequest = z.infer<typeof AssociateIpGroupsRequestSchema>

export const ResourceLimitExceededExceptionSchema = z.any()

export type ResourceLimitExceededException = z.infer<typeof ResourceLimitExceededExceptionSchema>

export const AuthorizeIpRulesResultSchema = z.object({})

export type AuthorizeIpRulesResult = z.infer<typeof AuthorizeIpRulesResultSchema>

export const IpRuleSchema = z.string()

export type IpRule = z.infer<typeof IpRuleSchema>

export const IpRuleDescSchema = z.string()

export type IpRuleDesc = z.infer<typeof IpRuleDescSchema>

export const IpRuleItemSchema = z
  .object({
    ipRule: z
      .intersection(
        IpRuleSchema,
        z.any().meta({ description: 'The IP address range, in CIDR notation.' }),
      )
      .exactOptional(),
    ruleDesc: z
      .intersection(IpRuleDescSchema, z.any().meta({ description: 'The description.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes a rule for an IP access control group.' })

export type IpRuleItem = z.infer<typeof IpRuleItemSchema>

export const IpRuleListSchema = z.array(IpRuleItemSchema)

export type IpRuleList = z.infer<typeof IpRuleListSchema>

export const AuthorizeIpRulesRequestSchema = z.object({
  GroupId: z.intersection(
    IpGroupIdSchema,
    z.any().meta({ description: 'The identifier of the group.' }),
  ),
  UserRules: z.intersection(
    IpRuleListSchema,
    z.any().meta({ description: 'The rules to add to the group.' }),
  ),
})

export type AuthorizeIpRulesRequest = z.infer<typeof AuthorizeIpRulesRequestSchema>

export const WorkspaceImageIdSchema = z.string().regex(/wsi-[0-9a-z]{9,63}$/)

export type WorkspaceImageId = z.infer<typeof WorkspaceImageIdSchema>

export const CopyWorkspaceImageResultSchema = z.object({
  ImageId: z
    .intersection(
      WorkspaceImageIdSchema,
      z.any().meta({ description: 'The identifier of the image.' }),
    )
    .exactOptional(),
})

export type CopyWorkspaceImageResult = z.infer<typeof CopyWorkspaceImageResultSchema>

export const WorkspaceImageNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_.\/()\\-]+$/)
  .min(1)
  .max(64)

export type WorkspaceImageName = z.infer<typeof WorkspaceImageNameSchema>

export const WorkspaceImageDescriptionSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_.\/() -]+$/)
  .min(1)
  .max(256)

export type WorkspaceImageDescription = z.infer<typeof WorkspaceImageDescriptionSchema>

export const RegionSchema = z
  .string()
  .regex(/^[-0-9a-z]{1,31}$/)
  .min(1)
  .max(31)

export type Region = z.infer<typeof RegionSchema>

export const TagKeySchema = z.string().min(1).max(127)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string().max(255)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(TagKeySchema, z.any().meta({ description: 'The key of the tag.' })),
    Value: z
      .intersection(TagValueSchema, z.any().meta({ description: 'The value of the tag.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes a tag.' })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema)

export type TagList = z.infer<typeof TagListSchema>

export const CopyWorkspaceImageRequestSchema = z.object({
  Name: z.intersection(
    WorkspaceImageNameSchema,
    z.any().meta({ description: 'The name of the image.' }),
  ),
  Description: z
    .intersection(
      WorkspaceImageDescriptionSchema,
      z.any().meta({ description: 'A description of the image.' }),
    )
    .exactOptional(),
  SourceImageId: z.intersection(
    WorkspaceImageIdSchema,
    z.any().meta({ description: 'The identifier of the source image.' }),
  ),
  SourceRegion: z.intersection(
    RegionSchema,
    z.any().meta({ description: 'The identifier of the source Region.' }),
  ),
  Tags: z
    .intersection(TagListSchema, z.any().meta({ description: 'The tags for the image.' }))
    .exactOptional(),
})

export type CopyWorkspaceImageRequest = z.infer<typeof CopyWorkspaceImageRequestSchema>

export const ResourceAlreadyExistsExceptionSchema = z.any()

export type ResourceAlreadyExistsException = z.infer<typeof ResourceAlreadyExistsExceptionSchema>

export const ResourceUnavailableExceptionSchema = z.any()

export type ResourceUnavailableException = z.infer<typeof ResourceUnavailableExceptionSchema>

export const AmazonUuidSchema = z
  .string()
  .regex(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/)
  .length(36)

export type AmazonUuid = z.infer<typeof AmazonUuidSchema>

export const CreateConnectClientAddInResultSchema = z.object({
  AddInId: z
    .intersection(AmazonUuidSchema, z.any().meta({ description: 'The client add-in identifier.' }))
    .exactOptional(),
})

export type CreateConnectClientAddInResult = z.infer<typeof CreateConnectClientAddInResultSchema>

export const AddInNameSchema = z.string().regex(/^.*$/).min(1).max(64)

export type AddInName = z.infer<typeof AddInNameSchema>

export const AddInUrlSchema = z
  .string()
  .regex(/^(http|https)\:\/\/\S+/)
  .min(1)
  .max(1024)

export type AddInUrl = z.infer<typeof AddInUrlSchema>

export const CreateConnectClientAddInRequestSchema = z.object({
  ResourceId: z.intersection(
    DirectoryIdSchema,
    z
      .any()
      .meta({ description: 'The directory identifier for which to configure the client add-in.' }),
  ),
  Name: z.intersection(
    AddInNameSchema,
    z.any().meta({ description: 'The name of the client add-in.' }),
  ),
  URL: z.intersection(
    AddInUrlSchema,
    z.any().meta({ description: 'The endpoint URL of the Amazon Connect client add-in.' }),
  ),
})

export type CreateConnectClientAddInRequest = z.infer<typeof CreateConnectClientAddInRequestSchema>

export const ResourceCreationFailedExceptionSchema = z.any()

export type ResourceCreationFailedException = z.infer<typeof ResourceCreationFailedExceptionSchema>

export const CreateConnectionAliasResultSchema = z.object({
  AliasId: z
    .intersection(
      ConnectionAliasIdSchema,
      z.any().meta({ description: 'The identifier of the connection alias.' }),
    )
    .exactOptional(),
})

export type CreateConnectionAliasResult = z.infer<typeof CreateConnectionAliasResultSchema>

export const ConnectionStringSchema = z
  .string()
  .regex(/^[.0-9a-zA-Z\-]{1,255}$/)
  .min(1)
  .max(255)

export type ConnectionString = z.infer<typeof ConnectionStringSchema>

export const CreateConnectionAliasRequestSchema = z.object({
  ConnectionString: z.intersection(
    ConnectionStringSchema,
    z
      .any()
      .meta({
        description:
          '<p>A connection string in the form of a fully qualified domain name (FQDN), such as <code>www.example.com</code>.</p> <important> <p>After you create a connection string, it is always associated to your Amazon Web Services account. You cannot recreate the same connection string with a different account, even if you delete all instances of it from the original account. The connection string is globally reserved for your account.</p> </important>',
      }),
  ),
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags to associate with the connection alias.' }),
    )
    .exactOptional(),
})

export type CreateConnectionAliasRequest = z.infer<typeof CreateConnectionAliasRequestSchema>

export const CreateIpGroupResultSchema = z.object({
  GroupId: z
    .intersection(IpGroupIdSchema, z.any().meta({ description: 'The identifier of the group.' }))
    .exactOptional(),
})

export type CreateIpGroupResult = z.infer<typeof CreateIpGroupResultSchema>

export const IpGroupNameSchema = z.string()

export type IpGroupName = z.infer<typeof IpGroupNameSchema>

export const IpGroupDescSchema = z.string()

export type IpGroupDesc = z.infer<typeof IpGroupDescSchema>

export const CreateIpGroupRequestSchema = z.object({
  GroupName: z.intersection(
    IpGroupNameSchema,
    z.any().meta({ description: 'The name of the group.' }),
  ),
  GroupDesc: z
    .intersection(IpGroupDescSchema, z.any().meta({ description: 'The description of the group.' }))
    .exactOptional(),
  UserRules: z
    .intersection(IpRuleListSchema, z.any().meta({ description: 'The rules to add to the group.' }))
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({ description: 'The tags. Each WorkSpaces resource can have a maximum of 50 tags.' }),
    )
    .exactOptional(),
})

export type CreateIpGroupRequest = z.infer<typeof CreateIpGroupRequestSchema>

export const WorkspaceIdSchema = z.string().regex(/^ws-[0-9a-z]{8,63}$/)

export type WorkspaceId = z.infer<typeof WorkspaceIdSchema>

export const VolumeEncryptionKeySchema = z.string()

export type VolumeEncryptionKey = z.infer<typeof VolumeEncryptionKeySchema>

export const StandbyWorkspaceSchema = z
  .object({
    PrimaryWorkspaceId: z.intersection(
      WorkspaceIdSchema,
      z.any().meta({ description: 'The identifier of the standby WorkSpace.' }),
    ),
    VolumeEncryptionKey: z
      .intersection(
        VolumeEncryptionKeySchema,
        z.any().meta({ description: 'The volume encryption key of the standby WorkSpace.' }),
      )
      .exactOptional(),
    DirectoryId: z.intersection(
      DirectoryIdSchema,
      z.any().meta({ description: 'The identifier of the directory for the standby WorkSpace.' }),
    ),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The tags associated with the standby WorkSpace.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a standby WorkSpace.' })

export type StandbyWorkspace = z.infer<typeof StandbyWorkspaceSchema>

export const WorkspaceErrorCodeSchema = z.string()

export type WorkspaceErrorCode = z.infer<typeof WorkspaceErrorCodeSchema>

export const DescriptionSchema = z.string()

export type Description = z.infer<typeof DescriptionSchema>

export const FailedCreateStandbyWorkspacesRequestSchema = z
  .object({
    StandbyWorkspaceRequest: z
      .intersection(
        StandbyWorkspaceSchema,
        z
          .any()
          .meta({
            description: 'Information about the standby WorkSpace that could not be created.',
          }),
      )
      .exactOptional(),
    ErrorCode: z
      .intersection(
        WorkspaceErrorCodeSchema,
        z
          .any()
          .meta({
            description:
              'The error code that is returned if the standby WorkSpace could not be created.',
          }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        DescriptionSchema,
        z
          .any()
          .meta({
            description:
              'The text of the error message that is returned if the standby WorkSpace could not be created.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the standby WorkSpace that could not be created.' })

export type FailedCreateStandbyWorkspacesRequest = z.infer<
  typeof FailedCreateStandbyWorkspacesRequestSchema
>

export const FailedCreateStandbyWorkspacesRequestListSchema = z.array(
  FailedCreateStandbyWorkspacesRequestSchema,
)

export type FailedCreateStandbyWorkspacesRequestList = z.infer<
  typeof FailedCreateStandbyWorkspacesRequestListSchema
>

export const UserNameSchema = z.string().min(1).max(63)

export type UserName = z.infer<typeof UserNameSchema>

export const WorkspaceStateSchema = z.enum([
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
])

export type WorkspaceState = z.infer<typeof WorkspaceStateSchema>

export const PendingCreateStandbyWorkspacesRequestSchema = z
  .object({
    UserName: z
      .intersection(
        UserNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>Describes the standby WorkSpace that was created.</p> <p>Because this operation is asynchronous, the identifier returned is not immediately available for use with other operations. For example, if you call <a href="https://docs.aws.amazon.com/workspaces/latest/api/API_DescribeWorkspaces.html"> DescribeWorkspaces</a> before the WorkSpace is created, the information returned can be incomplete. </p>',
          }),
      )
      .exactOptional(),
    DirectoryId: z
      .intersection(
        DirectoryIdSchema,
        z.any().meta({ description: 'The identifier of the directory for the standby WorkSpace.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        WorkspaceStateSchema,
        z.any().meta({ description: 'The operational state of the standby WorkSpace.' }),
      )
      .exactOptional(),
    WorkspaceId: z
      .intersection(
        WorkspaceIdSchema,
        z.any().meta({ description: 'The identifier of the standby WorkSpace.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the standby WorkSpace.' })

export type PendingCreateStandbyWorkspacesRequest = z.infer<
  typeof PendingCreateStandbyWorkspacesRequestSchema
>

export const PendingCreateStandbyWorkspacesRequestListSchema = z.array(
  PendingCreateStandbyWorkspacesRequestSchema,
)

export type PendingCreateStandbyWorkspacesRequestList = z.infer<
  typeof PendingCreateStandbyWorkspacesRequestListSchema
>

export const CreateStandbyWorkspacesResultSchema = z.object({
  FailedStandbyRequests: z
    .intersection(
      FailedCreateStandbyWorkspacesRequestListSchema,
      z
        .any()
        .meta({
          description: 'Information about the standby WorkSpace that could not be created. ',
        }),
    )
    .exactOptional(),
  PendingStandbyRequests: z
    .intersection(
      PendingCreateStandbyWorkspacesRequestListSchema,
      z.any().meta({ description: 'Information about the standby WorkSpace that was created.' }),
    )
    .exactOptional(),
})

export type CreateStandbyWorkspacesResult = z.infer<typeof CreateStandbyWorkspacesResultSchema>

export const StandbyWorkspacesListSchema = z.array(StandbyWorkspaceSchema)

export type StandbyWorkspacesList = z.infer<typeof StandbyWorkspacesListSchema>

export const CreateStandbyWorkspacesRequestSchema = z.object({
  PrimaryRegion: z.intersection(
    RegionSchema,
    z.any().meta({ description: 'The Region of the primary WorkSpace.' }),
  ),
  StandbyWorkspaces: z.intersection(
    StandbyWorkspacesListSchema,
    z.any().meta({ description: 'Information about the standby WorkSpace to be created.' }),
  ),
})

export type CreateStandbyWorkspacesRequest = z.infer<typeof CreateStandbyWorkspacesRequestSchema>

export const CreateTagsResultSchema = z.object({})

export type CreateTagsResult = z.infer<typeof CreateTagsResultSchema>

export const CreateTagsRequestSchema = z.object({
  ResourceId: z.intersection(
    NonEmptyStringSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of the WorkSpaces resource. The supported resource types are WorkSpaces, registered directories, images, custom bundles, IP access control groups, and connection aliases.',
      }),
  ),
  Tags: z.intersection(
    TagListSchema,
    z
      .any()
      .meta({ description: 'The tags. Each WorkSpaces resource can have a maximum of 50 tags.' }),
  ),
})

export type CreateTagsRequest = z.infer<typeof CreateTagsRequestSchema>

export const CreateUpdatedWorkspaceImageResultSchema = z.object({
  ImageId: z
    .intersection(
      WorkspaceImageIdSchema,
      z.any().meta({ description: 'The identifier of the new updated WorkSpace image.' }),
    )
    .exactOptional(),
})

export type CreateUpdatedWorkspaceImageResult = z.infer<
  typeof CreateUpdatedWorkspaceImageResultSchema
>

export const CreateUpdatedWorkspaceImageRequestSchema = z.object({
  Name: z.intersection(
    WorkspaceImageNameSchema,
    z.any().meta({ description: 'The name of the new updated WorkSpace image.' }),
  ),
  Description: z.intersection(
    WorkspaceImageDescriptionSchema,
    z
      .any()
      .meta({
        description: 'A description of whether updates for the WorkSpace image are available.',
      }),
  ),
  SourceImageId: z.intersection(
    WorkspaceImageIdSchema,
    z.any().meta({ description: 'The identifier of the source WorkSpace image.' }),
  ),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            "<p>The tags that you want to add to the new updated WorkSpace image.</p> <note> <p>To add tags at the same time when you're creating the updated image, you must create an IAM policy that grants your IAM user permissions to use <code>workspaces:CreateTags</code>. </p> </note>",
        }),
    )
    .exactOptional(),
})

export type CreateUpdatedWorkspaceImageRequest = z.infer<
  typeof CreateUpdatedWorkspaceImageRequestSchema
>

export const BundleIdSchema = z.string().regex(/^wsb-[0-9a-z]{8,63}$/)

export type BundleId = z.infer<typeof BundleIdSchema>

export const BundleOwnerSchema = z.string()

export type BundleOwner = z.infer<typeof BundleOwnerSchema>

export const RootStorageSchema = z
  .object({
    Capacity: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The size of the root volume.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the root volume for a WorkSpace bundle.' })

export type RootStorage = z.infer<typeof RootStorageSchema>

export const UserStorageSchema = z
  .object({
    Capacity: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The size of the user volume.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the user volume for a WorkSpace bundle.' })

export type UserStorage = z.infer<typeof UserStorageSchema>

export const ComputeSchema = z.enum([
  'VALUE',
  'STANDARD',
  'PERFORMANCE',
  'POWER',
  'GRAPHICS',
  'POWERPRO',
  'GRAPHICSPRO',
  'GRAPHICS_G4DN',
  'GRAPHICSPRO_G4DN',
])

export type Compute = z.infer<typeof ComputeSchema>

export const ComputeTypeSchema = z
  .object({
    Name: z
      .intersection(ComputeSchema, z.any().meta({ description: 'The compute type.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes the compute type of the bundle.' })

export type ComputeType = z.infer<typeof ComputeTypeSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const WorkspaceBundleStateSchema = z.enum(['AVAILABLE', 'PENDING', 'ERROR'])

export type WorkspaceBundleState = z.infer<typeof WorkspaceBundleStateSchema>

export const BundleTypeSchema = z.enum(['REGULAR', 'STANDBY'])

export type BundleType = z.infer<typeof BundleTypeSchema>

export const WorkspaceBundleSchema = z
  .object({
    BundleId: z
      .intersection(BundleIdSchema, z.any().meta({ description: 'The identifier of the bundle.' }))
      .exactOptional(),
    Name: z
      .intersection(NonEmptyStringSchema, z.any().meta({ description: 'The name of the bundle.' }))
      .exactOptional(),
    Owner: z
      .intersection(
        BundleOwnerSchema,
        z
          .any()
          .meta({
            description:
              'The owner of the bundle. This is the account identifier of the owner, or <code>AMAZON</code> if the bundle is provided by Amazon Web Services.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the bundle.' }),
      )
      .exactOptional(),
    ImageId: z
      .intersection(
        WorkspaceImageIdSchema,
        z
          .any()
          .meta({ description: 'The identifier of the image that was used to create the bundle.' }),
      )
      .exactOptional(),
    RootStorage: z
      .intersection(
        RootStorageSchema,
        z.any().meta({ description: 'The size of the root volume.' }),
      )
      .exactOptional(),
    UserStorage: z
      .intersection(
        UserStorageSchema,
        z.any().meta({ description: 'The size of the user volume.' }),
      )
      .exactOptional(),
    ComputeType: z
      .intersection(
        ComputeTypeSchema,
        z
          .any()
          .meta({
            description:
              'The compute type of the bundle. For more information, see <a href="http://aws.amazon.com/workspaces/details/#Amazon_WorkSpaces_Bundles">Amazon WorkSpaces Bundles</a>.',
          }),
      )
      .exactOptional(),
    LastUpdatedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The last time that the bundle was updated.' }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time when the bundle was created.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        WorkspaceBundleStateSchema,
        z.any().meta({ description: 'The state of the WorkSpace bundle.' }),
      )
      .exactOptional(),
    BundleType: z
      .intersection(
        BundleTypeSchema,
        z.any().meta({ description: 'The type of WorkSpace bundle.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a WorkSpace bundle.' })

export type WorkspaceBundle = z.infer<typeof WorkspaceBundleSchema>

export const CreateWorkspaceBundleResultSchema = z.object({
  WorkspaceBundle: WorkspaceBundleSchema.exactOptional(),
})

export type CreateWorkspaceBundleResult = z.infer<typeof CreateWorkspaceBundleResultSchema>

export const WorkspaceBundleNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_.\/()\\-]+$/)
  .min(1)
  .max(64)

export type WorkspaceBundleName = z.infer<typeof WorkspaceBundleNameSchema>

export const WorkspaceBundleDescriptionSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_.\/() -]+$/)
  .min(1)
  .max(255)

export type WorkspaceBundleDescription = z.infer<typeof WorkspaceBundleDescriptionSchema>

export const CreateWorkspaceBundleRequestSchema = z.object({
  BundleName: z.intersection(
    WorkspaceBundleNameSchema,
    z.any().meta({ description: 'The name of the bundle.' }),
  ),
  BundleDescription: z.intersection(
    WorkspaceBundleDescriptionSchema,
    z.any().meta({ description: 'The description of the bundle.' }),
  ),
  ImageId: z.intersection(
    WorkspaceImageIdSchema,
    z.any().meta({ description: 'The identifier of the image that is used to create the bundle.' }),
  ),
  ComputeType: ComputeTypeSchema,
  UserStorage: UserStorageSchema,
  RootStorage: RootStorageSchema.exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            "<p>The tags associated with the bundle.</p> <note> <p>To add tags at the same time when you're creating the bundle, you must create an IAM policy that grants your IAM user permissions to use <code>workspaces:CreateTags</code>. </p> </note>",
        }),
    )
    .exactOptional(),
})

export type CreateWorkspaceBundleRequest = z.infer<typeof CreateWorkspaceBundleRequestSchema>

export const OperatingSystemTypeSchema = z.enum(['WINDOWS', 'LINUX'])

export type OperatingSystemType = z.infer<typeof OperatingSystemTypeSchema>

export const OperatingSystemSchema = z
  .object({
    Type: z
      .intersection(
        OperatingSystemTypeSchema,
        z.any().meta({ description: 'The operating system.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The operating system that the image is running.' })

export type OperatingSystem = z.infer<typeof OperatingSystemSchema>

export const WorkspaceImageStateSchema = z.enum(['AVAILABLE', 'PENDING', 'ERROR'])

export type WorkspaceImageState = z.infer<typeof WorkspaceImageStateSchema>

export const WorkspaceImageRequiredTenancySchema = z.enum(['DEFAULT', 'DEDICATED'])

export type WorkspaceImageRequiredTenancy = z.infer<typeof WorkspaceImageRequiredTenancySchema>

export const AwsAccountSchema = z.string().regex(/^\d{12}$/)

export type AwsAccount = z.infer<typeof AwsAccountSchema>

export const CreateWorkspaceImageResultSchema = z.object({
  ImageId: z
    .intersection(
      WorkspaceImageIdSchema,
      z.any().meta({ description: 'The identifier of the new WorkSpace image.' }),
    )
    .exactOptional(),
  Name: z
    .intersection(WorkspaceImageNameSchema, z.any().meta({ description: 'The name of the image.' }))
    .exactOptional(),
  Description: z
    .intersection(
      WorkspaceImageDescriptionSchema,
      z.any().meta({ description: 'The description of the image.' }),
    )
    .exactOptional(),
  OperatingSystem: z
    .intersection(
      OperatingSystemSchema,
      z.any().meta({ description: 'The operating system that the image is running.' }),
    )
    .exactOptional(),
  State: z
    .intersection(
      WorkspaceImageStateSchema,
      z.any().meta({ description: 'The availability status of the image.' }),
    )
    .exactOptional(),
  RequiredTenancy: z
    .intersection(
      WorkspaceImageRequiredTenancySchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether the image is running on dedicated hardware. When Bring Your Own License (BYOL) is enabled, this value is set to DEDICATED. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/byol-windows-images.htm"> Bring Your Own Windows Desktop Images.</a>.',
        }),
    )
    .exactOptional(),
  Created: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date when the image was created.' }),
    )
    .exactOptional(),
  OwnerAccountId: z
    .intersection(
      AwsAccountSchema,
      z
        .any()
        .meta({
          description: 'The identifier of the Amazon Web Services account that owns the image.',
        }),
    )
    .exactOptional(),
})

export type CreateWorkspaceImageResult = z.infer<typeof CreateWorkspaceImageResultSchema>

export const CreateWorkspaceImageRequestSchema = z.object({
  Name: z.intersection(
    WorkspaceImageNameSchema,
    z.any().meta({ description: 'The name of the new WorkSpace image.' }),
  ),
  Description: z.intersection(
    WorkspaceImageDescriptionSchema,
    z.any().meta({ description: 'The description of the new WorkSpace image.' }),
  ),
  WorkspaceId: z.intersection(
    WorkspaceIdSchema,
    z.any().meta({ description: 'The identifier of the source WorkSpace' }),
  ),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            "The tags that you want to add to the new WorkSpace image. To add tags when you're creating the image, you must create an IAM policy that grants your IAM user permission to use <code>workspaces:CreateTags</code>.",
        }),
    )
    .exactOptional(),
})

export type CreateWorkspaceImageRequest = z.infer<typeof CreateWorkspaceImageRequestSchema>

export const BooleanObjectSchema = z.boolean()

export type BooleanObject = z.infer<typeof BooleanObjectSchema>

export const RunningModeSchema = z.enum(['AUTO_STOP', 'ALWAYS_ON', 'MANUAL'])

export type RunningMode = z.infer<typeof RunningModeSchema>

export const RunningModeAutoStopTimeoutInMinutesSchema = z.int()

export type RunningModeAutoStopTimeoutInMinutes = z.infer<
  typeof RunningModeAutoStopTimeoutInMinutesSchema
>

export const RootVolumeSizeGibSchema = z.int()

export type RootVolumeSizeGib = z.infer<typeof RootVolumeSizeGibSchema>

export const UserVolumeSizeGibSchema = z.int()

export type UserVolumeSizeGib = z.infer<typeof UserVolumeSizeGibSchema>

export const ProtocolSchema = z.enum(['PCOIP', 'WSP'])

export type Protocol = z.infer<typeof ProtocolSchema>

export const ProtocolListSchema = z.array(ProtocolSchema)

export type ProtocolList = z.infer<typeof ProtocolListSchema>

export const WorkspacePropertiesSchema = z
  .object({
    RunningMode: z
      .intersection(
        RunningModeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The running mode. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/running-mode.html">Manage the WorkSpace Running Mode</a>.</p> <note> <p>The <code>MANUAL</code> value is only supported by Amazon WorkSpaces Core. Contact your account team to be allow-listed to use this value. For more information, see <a href="http://aws.amazon.com/workspaces/core/">Amazon WorkSpaces Core</a>.</p> </note>',
          }),
      )
      .exactOptional(),
    RunningModeAutoStopTimeoutInMinutes: z
      .intersection(
        RunningModeAutoStopTimeoutInMinutesSchema,
        z
          .any()
          .meta({
            description:
              'The time after a user logs off when WorkSpaces are automatically stopped. Configured in 60-minute intervals.',
          }),
      )
      .exactOptional(),
    RootVolumeSizeGib: z
      .intersection(
        RootVolumeSizeGibSchema,
        z
          .any()
          .meta({
            description:
              'The size of the root volume. For important information about how to modify the size of the root and user volumes, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/modify-workspaces.html">Modify a WorkSpace</a>.',
          }),
      )
      .exactOptional(),
    UserVolumeSizeGib: z
      .intersection(
        UserVolumeSizeGibSchema,
        z
          .any()
          .meta({
            description:
              'The size of the user storage. For important information about how to modify the size of the root and user volumes, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/modify-workspaces.html">Modify a WorkSpace</a>.',
          }),
      )
      .exactOptional(),
    ComputeTypeName: z
      .intersection(
        ComputeSchema,
        z
          .any()
          .meta({
            description:
              'The compute type. For more information, see <a href="http://aws.amazon.com/workspaces/details/#Amazon_WorkSpaces_Bundles">Amazon WorkSpaces Bundles</a>.',
          }),
      )
      .exactOptional(),
    Protocols: z
      .intersection(
        ProtocolListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The protocol. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/amazon-workspaces-protocols.html"> Protocols for Amazon WorkSpaces</a>.</p> <note> <ul> <li> <p>Only available for WorkSpaces created with PCoIP bundles.</p> </li> <li> <p>The <code>Protocols</code> property is case sensitive. Ensure you use <code>PCOIP</code> or <code>WSP</code>.</p> </li> <li> <p>Unavailable for Windows 7 WorkSpaces and WorkSpaces using GPU-based bundles (Graphics, GraphicsPro, Graphics.g4dn, and GraphicsPro.g4dn).</p> </li> </ul> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a WorkSpace.' })

export type WorkspaceProperties = z.infer<typeof WorkspacePropertiesSchema>

export const WorkspaceRequestSchema = z
  .object({
    DirectoryId: z.intersection(
      DirectoryIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the Directory Service directory for the WorkSpace. You can use <a>DescribeWorkspaceDirectories</a> to list the available directories.',
        }),
    ),
    UserName: z.intersection(
      UserNameSchema,
      z
        .any()
        .meta({
          description:
            'The user name of the user for the WorkSpace. This user name must exist in the Directory Service directory for the WorkSpace.',
        }),
    ),
    BundleId: z.intersection(
      BundleIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the bundle for the WorkSpace. You can use <a>DescribeWorkspaceBundles</a> to list the available bundles.',
        }),
    ),
    VolumeEncryptionKey: z
      .intersection(
        VolumeEncryptionKeySchema,
        z
          .any()
          .meta({
            description:
              'The symmetric KMS key used to encrypt data stored on your WorkSpace. Amazon WorkSpaces does not support asymmetric KMS keys.',
          }),
      )
      .exactOptional(),
    UserVolumeEncryptionEnabled: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({
            description: 'Indicates whether the data stored on the user volume is encrypted.',
          }),
      )
      .exactOptional(),
    RootVolumeEncryptionEnabled: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({
            description: 'Indicates whether the data stored on the root volume is encrypted.',
          }),
      )
      .exactOptional(),
    WorkspaceProperties: z
      .intersection(
        WorkspacePropertiesSchema,
        z.any().meta({ description: 'The WorkSpace properties.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(TagListSchema, z.any().meta({ description: 'The tags for the WorkSpace.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes the information used to create a WorkSpace.' })

export type WorkspaceRequest = z.infer<typeof WorkspaceRequestSchema>

export const ErrorTypeSchema = z.string()

export type ErrorType = z.infer<typeof ErrorTypeSchema>

export const FailedCreateWorkspaceRequestSchema = z
  .object({
    WorkspaceRequest: z
      .intersection(
        WorkspaceRequestSchema,
        z.any().meta({ description: 'Information about the WorkSpace.' }),
      )
      .exactOptional(),
    ErrorCode: z
      .intersection(
        ErrorTypeSchema,
        z
          .any()
          .meta({
            description: 'The error code that is returned if the WorkSpace cannot be created.',
          }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        DescriptionSchema,
        z
          .any()
          .meta({
            description:
              'The text of the error message that is returned if the WorkSpace cannot be created.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a WorkSpace that cannot be created.' })

export type FailedCreateWorkspaceRequest = z.infer<typeof FailedCreateWorkspaceRequestSchema>

export const FailedCreateWorkspaceRequestsSchema = z.array(FailedCreateWorkspaceRequestSchema)

export type FailedCreateWorkspaceRequests = z.infer<typeof FailedCreateWorkspaceRequestsSchema>

export const IpAddressSchema = z.string()

export type IpAddress = z.infer<typeof IpAddressSchema>

export const SubnetIdSchema = z
  .string()
  .regex(/^(subnet-([0-9a-f]{8}|[0-9a-f]{17}))$/)
  .min(15)
  .max(24)

export type SubnetId = z.infer<typeof SubnetIdSchema>

export const ComputerNameSchema = z.string()

export type ComputerName = z.infer<typeof ComputerNameSchema>

export const ModificationResourceEnumSchema = z.enum(['ROOT_VOLUME', 'USER_VOLUME', 'COMPUTE_TYPE'])

export type ModificationResourceEnum = z.infer<typeof ModificationResourceEnumSchema>

export const ModificationStateEnumSchema = z.enum(['UPDATE_INITIATED', 'UPDATE_IN_PROGRESS'])

export type ModificationStateEnum = z.infer<typeof ModificationStateEnumSchema>

export const ModificationStateSchema = z
  .object({
    Resource: z
      .intersection(ModificationResourceEnumSchema, z.any().meta({ description: 'The resource.' }))
      .exactOptional(),
    State: z
      .intersection(
        ModificationStateEnumSchema,
        z.any().meta({ description: 'The modification state.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a WorkSpace modification.' })

export type ModificationState = z.infer<typeof ModificationStateSchema>

export const ModificationStateListSchema = z.array(ModificationStateSchema)

export type ModificationStateList = z.infer<typeof ModificationStateListSchema>

export const StandbyWorkspaceRelationshipTypeSchema = z.enum(['PRIMARY', 'STANDBY'])

export type StandbyWorkspaceRelationshipType = z.infer<
  typeof StandbyWorkspaceRelationshipTypeSchema
>

export const RelatedWorkspacePropertiesSchema = z
  .object({
    WorkspaceId: z
      .intersection(
        WorkspaceIdSchema,
        z.any().meta({ description: 'The identifier of the related WorkSpace.' }),
      )
      .exactOptional(),
    Region: z
      .intersection(
        RegionSchema,
        z.any().meta({ description: 'The Region of the related WorkSpace.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        WorkspaceStateSchema,
        z.any().meta({ description: 'Indicates the state of the WorkSpace.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        StandbyWorkspaceRelationshipTypeSchema,
        z.any().meta({ description: 'Indicates the type of WorkSpace.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the related WorkSpace. The related WorkSpace could be a standby WorkSpace or primary WorkSpace related to the specified WorkSpace.',
  })

export type RelatedWorkspaceProperties = z.infer<typeof RelatedWorkspacePropertiesSchema>

export const RelatedWorkspacesSchema = z.array(RelatedWorkspacePropertiesSchema)

export type RelatedWorkspaces = z.infer<typeof RelatedWorkspacesSchema>

export const WorkspaceSchema = z
  .object({
    WorkspaceId: z
      .intersection(
        WorkspaceIdSchema,
        z.any().meta({ description: 'The identifier of the WorkSpace.' }),
      )
      .exactOptional(),
    DirectoryId: z
      .intersection(
        DirectoryIdSchema,
        z
          .any()
          .meta({
            description: 'The identifier of the Directory Service directory for the WorkSpace.',
          }),
      )
      .exactOptional(),
    UserName: z
      .intersection(UserNameSchema, z.any().meta({ description: 'The user for the WorkSpace.' }))
      .exactOptional(),
    IpAddress: z
      .intersection(
        IpAddressSchema,
        z.any().meta({ description: 'The IP address of the WorkSpace.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        WorkspaceStateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The operational state of the WorkSpace.</p> <note> <p>After a WorkSpace is terminated, the <code>TERMINATED</code> state is returned only briefly before the WorkSpace directory metadata is cleaned up, so this state is rarely returned. To confirm that a WorkSpace is terminated, check for the WorkSpace ID by using <a href="https://docs.aws.amazon.com/workspaces/latest/api/API_DescribeWorkspaces.html"> DescribeWorkSpaces</a>. If the WorkSpace ID isn\'t returned, then the WorkSpace has been successfully terminated.</p> </note>',
          }),
      )
      .exactOptional(),
    BundleId: z
      .intersection(
        BundleIdSchema,
        z.any().meta({ description: 'The identifier of the bundle used to create the WorkSpace.' }),
      )
      .exactOptional(),
    SubnetId: z
      .intersection(
        SubnetIdSchema,
        z.any().meta({ description: 'The identifier of the subnet for the WorkSpace.' }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        DescriptionSchema,
        z
          .any()
          .meta({
            description:
              'The text of the error message that is returned if the WorkSpace cannot be created.',
          }),
      )
      .exactOptional(),
    ErrorCode: z
      .intersection(
        WorkspaceErrorCodeSchema,
        z
          .any()
          .meta({
            description: 'The error code that is returned if the WorkSpace cannot be created.',
          }),
      )
      .exactOptional(),
    ComputerName: z
      .intersection(
        ComputerNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the WorkSpace, as seen by the operating system. The format of this name varies. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/launch-workspaces-tutorials.html"> Launch a WorkSpace</a>. ',
          }),
      )
      .exactOptional(),
    VolumeEncryptionKey: z
      .intersection(
        VolumeEncryptionKeySchema,
        z
          .any()
          .meta({
            description:
              'The symmetric KMS key used to encrypt data stored on your WorkSpace. Amazon WorkSpaces does not support asymmetric KMS keys.',
          }),
      )
      .exactOptional(),
    UserVolumeEncryptionEnabled: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({
            description: 'Indicates whether the data stored on the user volume is encrypted.',
          }),
      )
      .exactOptional(),
    RootVolumeEncryptionEnabled: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({
            description: 'Indicates whether the data stored on the root volume is encrypted.',
          }),
      )
      .exactOptional(),
    WorkspaceProperties: z
      .intersection(
        WorkspacePropertiesSchema,
        z.any().meta({ description: 'The properties of the WorkSpace.' }),
      )
      .exactOptional(),
    ModificationStates: z
      .intersection(
        ModificationStateListSchema,
        z.any().meta({ description: 'The modification states of the WorkSpace.' }),
      )
      .exactOptional(),
    RelatedWorkspaces: z
      .intersection(
        RelatedWorkspacesSchema,
        z
          .any()
          .meta({
            description:
              'The standby WorkSpace or primary WorkSpace related to the specified WorkSpace.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a WorkSpace.' })

export type Workspace = z.infer<typeof WorkspaceSchema>

export const WorkspaceListSchema = z.array(WorkspaceSchema)

export type WorkspaceList = z.infer<typeof WorkspaceListSchema>

export const CreateWorkspacesResultSchema = z.object({
  FailedRequests: z
    .intersection(
      FailedCreateWorkspaceRequestsSchema,
      z.any().meta({ description: 'Information about the WorkSpaces that could not be created.' }),
    )
    .exactOptional(),
  PendingRequests: z
    .intersection(
      WorkspaceListSchema,
      z
        .any()
        .meta({
          description:
            '<p>Information about the WorkSpaces that were created.</p> <p>Because this operation is asynchronous, the identifier returned is not immediately available for use with other operations. For example, if you call <a>DescribeWorkspaces</a> before the WorkSpace is created, the information returned can be incomplete.</p>',
        }),
    )
    .exactOptional(),
})

export type CreateWorkspacesResult = z.infer<typeof CreateWorkspacesResultSchema>

export const WorkspaceRequestListSchema = z.array(WorkspaceRequestSchema).min(1).max(25)

export type WorkspaceRequestList = z.infer<typeof WorkspaceRequestListSchema>

export const CreateWorkspacesRequestSchema = z.object({
  Workspaces: z.intersection(
    WorkspaceRequestListSchema,
    z.any().meta({ description: 'The WorkSpaces to create. You can specify up to 25 WorkSpaces.' }),
  ),
})

export type CreateWorkspacesRequest = z.infer<typeof CreateWorkspacesRequestSchema>

export const DeleteClientBrandingResultSchema = z.object({})

export type DeleteClientBrandingResult = z.infer<typeof DeleteClientBrandingResultSchema>

export const ClientDeviceTypeSchema = z.enum([
  'DeviceTypeWindows',
  'DeviceTypeOsx',
  'DeviceTypeAndroid',
  'DeviceTypeIos',
  'DeviceTypeLinux',
  'DeviceTypeWeb',
])

export type ClientDeviceType = z.infer<typeof ClientDeviceTypeSchema>

export const ClientDeviceTypeListSchema = z.array(ClientDeviceTypeSchema).min(1).max(6)

export type ClientDeviceTypeList = z.infer<typeof ClientDeviceTypeListSchema>

export const DeleteClientBrandingRequestSchema = z.object({
  ResourceId: z.intersection(
    DirectoryIdSchema,
    z
      .any()
      .meta({
        description:
          'The directory identifier of the WorkSpace for which you want to delete client branding.',
      }),
  ),
  Platforms: z.intersection(
    ClientDeviceTypeListSchema,
    z.any().meta({ description: 'The device type for which you want to delete client branding.' }),
  ),
})

export type DeleteClientBrandingRequest = z.infer<typeof DeleteClientBrandingRequestSchema>

export const DeleteConnectClientAddInResultSchema = z.object({})

export type DeleteConnectClientAddInResult = z.infer<typeof DeleteConnectClientAddInResultSchema>

export const DeleteConnectClientAddInRequestSchema = z.object({
  AddInId: z.intersection(
    AmazonUuidSchema,
    z.any().meta({ description: 'The identifier of the client add-in to delete.' }),
  ),
  ResourceId: z.intersection(
    DirectoryIdSchema,
    z
      .any()
      .meta({ description: 'The directory identifier for which the client add-in is configured.' }),
  ),
})

export type DeleteConnectClientAddInRequest = z.infer<typeof DeleteConnectClientAddInRequestSchema>

export const DeleteConnectionAliasResultSchema = z.object({})

export type DeleteConnectionAliasResult = z.infer<typeof DeleteConnectionAliasResultSchema>

export const DeleteConnectionAliasRequestSchema = z.object({
  AliasId: z.intersection(
    ConnectionAliasIdSchema,
    z.any().meta({ description: 'The identifier of the connection alias to delete.' }),
  ),
})

export type DeleteConnectionAliasRequest = z.infer<typeof DeleteConnectionAliasRequestSchema>

export const DeleteIpGroupResultSchema = z.object({})

export type DeleteIpGroupResult = z.infer<typeof DeleteIpGroupResultSchema>

export const DeleteIpGroupRequestSchema = z.object({
  GroupId: z.intersection(
    IpGroupIdSchema,
    z.any().meta({ description: 'The identifier of the IP access control group.' }),
  ),
})

export type DeleteIpGroupRequest = z.infer<typeof DeleteIpGroupRequestSchema>

export const DeleteTagsResultSchema = z.object({})

export type DeleteTagsResult = z.infer<typeof DeleteTagsResultSchema>

export const TagKeyListSchema = z.array(NonEmptyStringSchema)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const DeleteTagsRequestSchema = z.object({
  ResourceId: z.intersection(
    NonEmptyStringSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of the WorkSpaces resource. The supported resource types are WorkSpaces, registered directories, images, custom bundles, IP access control groups, and connection aliases.',
      }),
  ),
  TagKeys: z.intersection(TagKeyListSchema, z.any().meta({ description: 'The tag keys.' })),
})

export type DeleteTagsRequest = z.infer<typeof DeleteTagsRequestSchema>

export const DeleteWorkspaceBundleResultSchema = z.object({})

export type DeleteWorkspaceBundleResult = z.infer<typeof DeleteWorkspaceBundleResultSchema>

export const DeleteWorkspaceBundleRequestSchema = z.object({
  BundleId: z
    .intersection(BundleIdSchema, z.any().meta({ description: 'The identifier of the bundle.' }))
    .exactOptional(),
})

export type DeleteWorkspaceBundleRequest = z.infer<typeof DeleteWorkspaceBundleRequestSchema>

export const DeleteWorkspaceImageResultSchema = z.object({})

export type DeleteWorkspaceImageResult = z.infer<typeof DeleteWorkspaceImageResultSchema>

export const DeleteWorkspaceImageRequestSchema = z.object({
  ImageId: z.intersection(
    WorkspaceImageIdSchema,
    z.any().meta({ description: 'The identifier of the image.' }),
  ),
})

export type DeleteWorkspaceImageRequest = z.infer<typeof DeleteWorkspaceImageRequestSchema>

export const DeregisterWorkspaceDirectoryResultSchema = z.object({})

export type DeregisterWorkspaceDirectoryResult = z.infer<
  typeof DeregisterWorkspaceDirectoryResultSchema
>

export const DeregisterWorkspaceDirectoryRequestSchema = z.object({
  DirectoryId: z.intersection(
    DirectoryIdSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of the directory. If any WorkSpaces are registered to this directory, you must remove them before you deregister the directory, or you will receive an OperationNotSupportedException error.',
      }),
  ),
})

export type DeregisterWorkspaceDirectoryRequest = z.infer<
  typeof DeregisterWorkspaceDirectoryRequestSchema
>

export const DedicatedTenancySupportResultEnumSchema = z.enum(['ENABLED', 'DISABLED'])

export type DedicatedTenancySupportResultEnum = z.infer<
  typeof DedicatedTenancySupportResultEnumSchema
>

export const DedicatedTenancyManagementCidrRangeSchema = z
  .string()
  .regex(
    /(^([0-9]|[1-9][0-9]|1[0-9][0-9]|2[0-4][0-9]|25[0-5])\.([0-9]|[1-9][0-9]|1[0-9][0-9]|2[0-4][0-9]|25[0-5])\.0\.0)(\/(16$))$/,
  )

export type DedicatedTenancyManagementCidrRange = z.infer<
  typeof DedicatedTenancyManagementCidrRangeSchema
>

export const DescribeAccountResultSchema = z.object({
  DedicatedTenancySupport: z
    .intersection(
      DedicatedTenancySupportResultEnumSchema,
      z.any().meta({ description: 'The status of BYOL (whether BYOL is enabled or disabled).' }),
    )
    .exactOptional(),
  DedicatedTenancyManagementCidrRange: z
    .intersection(
      DedicatedTenancyManagementCidrRangeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The IP address range, specified as an IPv4 CIDR block, used for the management network interface.</p> <p>The management network interface is connected to a secure Amazon WorkSpaces management network. It is used for interactive streaming of the WorkSpace desktop to Amazon WorkSpaces clients, and to allow Amazon WorkSpaces to manage the WorkSpace.</p>',
        }),
    )
    .exactOptional(),
})

export type DescribeAccountResult = z.infer<typeof DescribeAccountResultSchema>

export const DescribeAccountRequestSchema = z.object({})

export type DescribeAccountRequest = z.infer<typeof DescribeAccountRequestSchema>

export const DedicatedTenancyModificationStateEnumSchema = z.enum([
  'PENDING',
  'COMPLETED',
  'FAILED',
])

export type DedicatedTenancyModificationStateEnum = z.infer<
  typeof DedicatedTenancyModificationStateEnumSchema
>

export const AccountModificationSchema = z
  .object({
    ModificationState: z
      .intersection(
        DedicatedTenancyModificationStateEnumSchema,
        z
          .any()
          .meta({ description: 'The state of the modification to the configuration of BYOL.' }),
      )
      .exactOptional(),
    DedicatedTenancySupport: z
      .intersection(
        DedicatedTenancySupportResultEnumSchema,
        z
          .any()
          .meta({ description: 'The status of BYOL (whether BYOL is being enabled or disabled).' }),
      )
      .exactOptional(),
    DedicatedTenancyManagementCidrRange: z
      .intersection(
        DedicatedTenancyManagementCidrRangeSchema,
        z
          .any()
          .meta({
            description:
              'The IP address range, specified as an IPv4 CIDR block, for the management network interface used for the account.',
          }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The timestamp when the modification of the BYOL configuration was started.',
          }),
      )
      .exactOptional(),
    ErrorCode: z
      .intersection(
        WorkspaceErrorCodeSchema,
        z
          .any()
          .meta({
            description:
              'The error code that is returned if the configuration of BYOL cannot be modified.',
          }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        DescriptionSchema,
        z
          .any()
          .meta({
            description:
              'The text of the error message that is returned if the configuration of BYOL cannot be modified.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a modification to the configuration of Bring Your Own License (BYOL) for the specified account. ',
  })

export type AccountModification = z.infer<typeof AccountModificationSchema>

export const AccountModificationListSchema = z.array(AccountModificationSchema)

export type AccountModificationList = z.infer<typeof AccountModificationListSchema>

export const PaginationTokenSchema = z.string().min(1).max(2048)

export type PaginationToken = z.infer<typeof PaginationTokenSchema>

export const DescribeAccountModificationsResultSchema = z.object({
  AccountModifications: z
    .intersection(
      AccountModificationListSchema,
      z.any().meta({ description: 'The list of modifications to the configuration of BYOL.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return. ',
        }),
    )
    .exactOptional(),
})

export type DescribeAccountModificationsResult = z.infer<
  typeof DescribeAccountModificationsResultSchema
>

export const DescribeAccountModificationsRequestSchema = z.object({
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.',
        }),
    )
    .exactOptional(),
})

export type DescribeAccountModificationsRequest = z.infer<
  typeof DescribeAccountModificationsRequestSchema
>

export const ClientUrlSchema = z
  .string()
  .regex(/^(http|https)\:\/\/\S+/)
  .min(1)
  .max(200)

export type ClientUrl = z.infer<typeof ClientUrlSchema>

export const ClientEmailSchema = z
  .string()
  .regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/)
  .min(6)
  .max(64)

export type ClientEmail = z.infer<typeof ClientEmailSchema>

export const ClientLoginMessageSchema = z.string().regex(/^.*$/).min(0).max(2000)

export type ClientLoginMessage = z.infer<typeof ClientLoginMessageSchema>

export const LoginMessageSchema = z.record(z.string(), ClientLoginMessageSchema)

export type LoginMessage = z.infer<typeof LoginMessageSchema>

export const DefaultClientBrandingAttributesSchema = z
  .object({
    LogoUrl: z
      .intersection(
        ClientUrlSchema,
        z
          .any()
          .meta({
            description:
              'The logo. The only image format accepted is a binary data object that is converted from a <code>.png</code> file.',
          }),
      )
      .exactOptional(),
    SupportEmail: z
      .intersection(
        ClientEmailSchema,
        z
          .any()
          .meta({
            description:
              "<p>The support email. The company's customer support email address.</p> <note> <ul> <li> <p>In each platform type, the <code>SupportEmail</code> and <code>SupportLink</code> parameters are mutually exclusive. You can specify one parameter for each platform type, but not both.</p> </li> <li> <p>The default email is <code>workspaces-feedback@amazon.com</code>.</p> </li> </ul> </note>",
          }),
      )
      .exactOptional(),
    SupportLink: z
      .intersection(
        ClientUrlSchema,
        z
          .any()
          .meta({
            description:
              "<p>The support link. The link for the company's customer support page for their WorkSpace.</p> <note> <ul> <li> <p>In each platform type, the <code>SupportEmail</code> and <code>SupportLink</code> parameters are mutually exclusive.You can specify one parameter for each platform type, but not both.</p> </li> <li> <p>The default support link is <code>workspaces-feedback@amazon.com</code>.</p> </li> </ul> </note>",
          }),
      )
      .exactOptional(),
    ForgotPasswordLink: z
      .intersection(
        ClientUrlSchema,
        z
          .any()
          .meta({
            description:
              'The forgotten password link. This is the web address that users can go to if they forget the password for their WorkSpace.',
          }),
      )
      .exactOptional(),
    LoginMessage: z
      .intersection(
        LoginMessageSchema,
        z
          .any()
          .meta({
            description:
              'The login message. Specified as a key value pair, in which the key is a locale and the value is the localized message for that locale. The only key supported is <code>en_US</code>. The HTML tags supported include the following: <code>a, b, blockquote, br, cite, code, dd, dl, dt, div, em, i, li, ol, p, pre, q, small, span, strike, strong, sub, sup, u, ul</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>Returns default client branding attributes that were imported. These attributes display on the client login screen.</p> <important> <p>Client branding attributes are public facing. Ensure that you don't include sensitive information.</p> </important>",
  })

export type DefaultClientBrandingAttributes = z.infer<typeof DefaultClientBrandingAttributesSchema>

export const IosClientBrandingAttributesSchema = z
  .object({
    LogoUrl: z
      .intersection(
        ClientUrlSchema,
        z
          .any()
          .meta({
            description:
              'The logo. This is the standard-resolution display that has a 1:1 pixel density (or @1x), where one pixel is equal to one point. The only image format accepted is a binary data object that is converted from a <code>.png</code> file.',
          }),
      )
      .exactOptional(),
    Logo2xUrl: z
      .intersection(
        ClientUrlSchema,
        z
          .any()
          .meta({
            description:
              '<p>The @2x version of the logo. This is the higher resolution display that offers a scale factor of 2.0 (or @2x). The only image format accepted is a binary data object that is converted from a <code>.png</code> file.</p> <note> <p> For more information about iOS image size and resolution, see <a href="https://developer.apple.com/design/human-interface-guidelines/ios/icons-and-images/image-size-and-resolution/">Image Size and Resolution </a> in the <i>Apple Human Interface Guidelines</i>.</p> </note>',
          }),
      )
      .exactOptional(),
    Logo3xUrl: z
      .intersection(
        ClientUrlSchema,
        z
          .any()
          .meta({
            description:
              '<p>The @3x version of the logo. This is the higher resolution display that offers a scale factor of 3.0 (or @3x).The only image format accepted is a binary data object that is converted from a <code>.png</code> file.</p> <note> <p> For more information about iOS image size and resolution, see <a href="https://developer.apple.com/design/human-interface-guidelines/ios/icons-and-images/image-size-and-resolution/">Image Size and Resolution </a> in the <i>Apple Human Interface Guidelines</i>.</p> </note>',
          }),
      )
      .exactOptional(),
    SupportEmail: z
      .intersection(
        ClientEmailSchema,
        z
          .any()
          .meta({
            description:
              "<p>The support email. The company's customer support email address.</p> <note> <ul> <li> <p>In each platform type, the <code>SupportEmail</code> and <code>SupportLink</code> parameters are mutually exclusive. You can specify one parameter for each platform type, but not both.</p> </li> <li> <p>The default email is <code>workspaces-feedback@amazon.com</code>.</p> </li> </ul> </note>",
          }),
      )
      .exactOptional(),
    SupportLink: z
      .intersection(
        ClientUrlSchema,
        z
          .any()
          .meta({
            description:
              "<p>The support link. The link for the company's customer support page for their WorkSpace.</p> <note> <ul> <li> <p>In each platform type, the <code>SupportEmail</code> and <code>SupportLink</code> parameters are mutually exclusive. You can specify one parameter for each platform type, but not both.</p> </li> <li> <p>The default support link is <code>workspaces-feedback@amazon.com</code>.</p> </li> </ul> </note>",
          }),
      )
      .exactOptional(),
    ForgotPasswordLink: z
      .intersection(
        ClientUrlSchema,
        z
          .any()
          .meta({
            description:
              'The forgotten password link. This is the web address that users can go to if they forget the password for their WorkSpace.',
          }),
      )
      .exactOptional(),
    LoginMessage: z
      .intersection(
        LoginMessageSchema,
        z
          .any()
          .meta({
            description:
              'The login message. Specified as a key value pair, in which the key is a locale and the value is the localized message for that locale. The only key supported is <code>en_US</code>. The HTML tags supported include the following: <code>a, b, blockquote, br, cite, code, dd, dl, dt, div, em, i, li, ol, p, pre, q, small, span, strike, strong, sub, sup, u, ul</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The client branding attributes for iOS device types. These attributes are displayed on the iOS client login screen only.</p> <important> <p>Client branding attributes are public facing. Ensure you do not include sensitive information.</p> </important>',
  })

export type IosClientBrandingAttributes = z.infer<typeof IosClientBrandingAttributesSchema>

export const DescribeClientBrandingResultSchema = z.object({
  DeviceTypeWindows: z
    .intersection(
      DefaultClientBrandingAttributesSchema,
      z.any().meta({ description: 'The branding information for Windows devices.' }),
    )
    .exactOptional(),
  DeviceTypeOsx: z
    .intersection(
      DefaultClientBrandingAttributesSchema,
      z.any().meta({ description: 'The branding information for macOS devices.' }),
    )
    .exactOptional(),
  DeviceTypeAndroid: z
    .intersection(
      DefaultClientBrandingAttributesSchema,
      z.any().meta({ description: 'The branding information for Android devices.' }),
    )
    .exactOptional(),
  DeviceTypeIos: z
    .intersection(
      IosClientBrandingAttributesSchema,
      z.any().meta({ description: 'The branding information for iOS devices.' }),
    )
    .exactOptional(),
  DeviceTypeLinux: z
    .intersection(
      DefaultClientBrandingAttributesSchema,
      z.any().meta({ description: 'The branding information for Linux devices.' }),
    )
    .exactOptional(),
  DeviceTypeWeb: z
    .intersection(
      DefaultClientBrandingAttributesSchema,
      z.any().meta({ description: 'The branding information for Web access.' }),
    )
    .exactOptional(),
})

export type DescribeClientBrandingResult = z.infer<typeof DescribeClientBrandingResultSchema>

export const DescribeClientBrandingRequestSchema = z.object({
  ResourceId: z.intersection(
    DirectoryIdSchema,
    z
      .any()
      .meta({
        description:
          'The directory identifier of the WorkSpace for which you want to view client branding information.',
      }),
  ),
})

export type DescribeClientBrandingRequest = z.infer<typeof DescribeClientBrandingRequestSchema>

export const ReconnectEnumSchema = z.enum(['ENABLED', 'DISABLED'])

export type ReconnectEnum = z.infer<typeof ReconnectEnumSchema>

export const LogUploadEnumSchema = z.enum(['ENABLED', 'DISABLED'])

export type LogUploadEnum = z.infer<typeof LogUploadEnumSchema>

export const ClientPropertiesSchema = z
  .object({
    ReconnectEnabled: z
      .intersection(
        ReconnectEnumSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether users can cache their credentials on the Amazon WorkSpaces client. When enabled, users can choose to reconnect to their WorkSpaces without re-entering their credentials. ',
          }),
      )
      .exactOptional(),
    LogUploadEnabled: z
      .intersection(
        LogUploadEnumSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether users can upload diagnostic log files of Amazon WorkSpaces client directly to WorkSpaces to troubleshoot issues when using the WorkSpaces client. When enabled, the log files will be sent to WorkSpaces automatically and will be applied to all users in the specified directory.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an Amazon WorkSpaces client.' })

export type ClientProperties = z.infer<typeof ClientPropertiesSchema>

export const ClientPropertiesResultSchema = z
  .object({
    ResourceId: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The resource identifier, in the form of a directory ID.' }),
      )
      .exactOptional(),
    ClientProperties: z
      .intersection(
        ClientPropertiesSchema,
        z.any().meta({ description: 'Information about the Amazon WorkSpaces client.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the Amazon WorkSpaces client.' })

export type ClientPropertiesResult = z.infer<typeof ClientPropertiesResultSchema>

export const ClientPropertiesListSchema = z.array(ClientPropertiesResultSchema)

export type ClientPropertiesList = z.infer<typeof ClientPropertiesListSchema>

export const DescribeClientPropertiesResultSchema = z.object({
  ClientPropertiesList: z
    .intersection(
      ClientPropertiesListSchema,
      z.any().meta({ description: 'Information about the specified Amazon WorkSpaces clients.' }),
    )
    .exactOptional(),
})

export type DescribeClientPropertiesResult = z.infer<typeof DescribeClientPropertiesResultSchema>

export const ResourceIdListSchema = z.array(NonEmptyStringSchema).min(1).max(25)

export type ResourceIdList = z.infer<typeof ResourceIdListSchema>

export const DescribeClientPropertiesRequestSchema = z.object({
  ResourceIds: z.intersection(
    ResourceIdListSchema,
    z.any().meta({ description: 'The resource identifier, in the form of directory IDs.' }),
  ),
})

export type DescribeClientPropertiesRequest = z.infer<typeof DescribeClientPropertiesRequestSchema>

export const ConnectClientAddInSchema = z
  .object({
    AddInId: z
      .intersection(
        AmazonUuidSchema,
        z.any().meta({ description: 'The client add-in identifier.' }),
      )
      .exactOptional(),
    ResourceId: z
      .intersection(
        DirectoryIdSchema,
        z
          .any()
          .meta({
            description: 'The directory identifier for which the client add-in is configured.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        AddInNameSchema,
        z.any().meta({ description: 'The name of the client add in.' }),
      )
      .exactOptional(),
    URL: z
      .intersection(
        AddInUrlSchema,
        z.any().meta({ description: 'The endpoint URL of the client add-in.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an Amazon Connect client add-in.' })

export type ConnectClientAddIn = z.infer<typeof ConnectClientAddInSchema>

export const ConnectClientAddInListSchema = z.array(ConnectClientAddInSchema)

export type ConnectClientAddInList = z.infer<typeof ConnectClientAddInListSchema>

export const DescribeConnectClientAddInsResultSchema = z.object({
  AddIns: z
    .intersection(
      ConnectClientAddInListSchema,
      z.any().meta({ description: 'Information about client add-ins.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return. ',
        }),
    )
    .exactOptional(),
})

export type DescribeConnectClientAddInsResult = z.infer<
  typeof DescribeConnectClientAddInsResultSchema
>

export const LimitSchema = z.int().min(1).max(25)

export type Limit = z.infer<typeof LimitSchema>

export const DescribeConnectClientAddInsRequestSchema = z.object({
  ResourceId: z.intersection(
    DirectoryIdSchema,
    z
      .any()
      .meta({ description: 'The directory identifier for which the client add-in is configured.' }),
  ),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      LimitSchema,
      z.any().meta({ description: 'The maximum number of items to return.' }),
    )
    .exactOptional(),
})

export type DescribeConnectClientAddInsRequest = z.infer<
  typeof DescribeConnectClientAddInsRequestSchema
>

export const ConnectionAliasPermissionSchema = z
  .object({
    SharedAccountId: z.intersection(
      AwsAccountSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the Amazon Web Services account that the connection alias is shared with.',
        }),
    ),
    AllowAssociation: z.intersection(
      BooleanObjectSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether the specified Amazon Web Services account is allowed to associate the connection alias with a directory.',
        }),
    ),
  })
  .meta({
    description:
      'Describes the permissions for a connection alias. Connection aliases are used for cross-Region redirection. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/cross-region-redirection.html"> Cross-Region Redirection for Amazon WorkSpaces</a>.',
  })

export type ConnectionAliasPermission = z.infer<typeof ConnectionAliasPermissionSchema>

export const ConnectionAliasPermissionsSchema = z
  .array(ConnectionAliasPermissionSchema)
  .min(1)
  .max(25)

export type ConnectionAliasPermissions = z.infer<typeof ConnectionAliasPermissionsSchema>

export const DescribeConnectionAliasPermissionsResultSchema = z.object({
  AliasId: z
    .intersection(
      ConnectionAliasIdSchema,
      z.any().meta({ description: 'The identifier of the connection alias.' }),
    )
    .exactOptional(),
  ConnectionAliasPermissions: z
    .intersection(
      ConnectionAliasPermissionsSchema,
      z.any().meta({ description: 'The permissions associated with a connection alias.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return. ',
        }),
    )
    .exactOptional(),
})

export type DescribeConnectionAliasPermissionsResult = z.infer<
  typeof DescribeConnectionAliasPermissionsResultSchema
>

export const DescribeConnectionAliasPermissionsRequestSchema = z.object({
  AliasId: z.intersection(
    ConnectionAliasIdSchema,
    z.any().meta({ description: 'The identifier of the connection alias.' }),
  ),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results. ',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      LimitSchema,
      z.any().meta({ description: 'The maximum number of results to return.' }),
    )
    .exactOptional(),
})

export type DescribeConnectionAliasPermissionsRequest = z.infer<
  typeof DescribeConnectionAliasPermissionsRequestSchema
>

export const ConnectionAliasStateSchema = z.enum(['CREATING', 'CREATED', 'DELETING'])

export type ConnectionAliasState = z.infer<typeof ConnectionAliasStateSchema>

export const AssociationStatusSchema = z.enum([
  'NOT_ASSOCIATED',
  'ASSOCIATED_WITH_OWNER_ACCOUNT',
  'ASSOCIATED_WITH_SHARED_ACCOUNT',
  'PENDING_ASSOCIATION',
  'PENDING_DISASSOCIATION',
])

export type AssociationStatus = z.infer<typeof AssociationStatusSchema>

export const ConnectionAliasAssociationSchema = z
  .object({
    AssociationStatus: z
      .intersection(
        AssociationStatusSchema,
        z.any().meta({ description: 'The association status of the connection alias.' }),
      )
      .exactOptional(),
    AssociatedAccountId: z
      .intersection(
        AwsAccountSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the Amazon Web Services account that associated the connection alias with a directory.',
          }),
      )
      .exactOptional(),
    ResourceId: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description: 'The identifier of the directory associated with a connection alias.',
          }),
      )
      .exactOptional(),
    ConnectionIdentifier: z
      .intersection(
        ConnectionIdentifierSchema,
        z
          .any()
          .meta({
            description:
              "The identifier of the connection alias association. You use the connection identifier in the DNS TXT record when you're configuring your DNS routing policies.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a connection alias association that is used for cross-Region redirection. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/cross-region-redirection.html"> Cross-Region Redirection for Amazon WorkSpaces</a>.',
  })

export type ConnectionAliasAssociation = z.infer<typeof ConnectionAliasAssociationSchema>

export const ConnectionAliasAssociationListSchema = z
  .array(ConnectionAliasAssociationSchema)
  .min(1)
  .max(25)

export type ConnectionAliasAssociationList = z.infer<typeof ConnectionAliasAssociationListSchema>

export const ConnectionAliasSchema = z
  .object({
    ConnectionString: z
      .intersection(
        ConnectionStringSchema,
        z
          .any()
          .meta({
            description:
              'The connection string specified for the connection alias. The connection string must be in the form of a fully qualified domain name (FQDN), such as <code>www.example.com</code>.',
          }),
      )
      .exactOptional(),
    AliasId: z
      .intersection(
        ConnectionAliasIdSchema,
        z.any().meta({ description: 'The identifier of the connection alias.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        ConnectionAliasStateSchema,
        z.any().meta({ description: 'The current state of the connection alias.' }),
      )
      .exactOptional(),
    OwnerAccountId: z
      .intersection(
        AwsAccountSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the Amazon Web Services account that owns the connection alias.',
          }),
      )
      .exactOptional(),
    Associations: z
      .intersection(
        ConnectionAliasAssociationListSchema,
        z.any().meta({ description: 'The association status of the connection alias.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a connection alias. Connection aliases are used for cross-Region redirection. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/cross-region-redirection.html"> Cross-Region Redirection for Amazon WorkSpaces</a>.',
  })

export type ConnectionAlias = z.infer<typeof ConnectionAliasSchema>

export const ConnectionAliasListSchema = z.array(ConnectionAliasSchema).min(1).max(25)

export type ConnectionAliasList = z.infer<typeof ConnectionAliasListSchema>

export const DescribeConnectionAliasesResultSchema = z.object({
  ConnectionAliases: z
    .intersection(
      ConnectionAliasListSchema,
      z.any().meta({ description: 'Information about the specified connection aliases.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return. ',
        }),
    )
    .exactOptional(),
})

export type DescribeConnectionAliasesResult = z.infer<typeof DescribeConnectionAliasesResultSchema>

export const ConnectionAliasIdListSchema = z.array(ConnectionAliasIdSchema).min(1).max(25)

export type ConnectionAliasIdList = z.infer<typeof ConnectionAliasIdListSchema>

export const DescribeConnectionAliasesRequestSchema = z.object({
  AliasIds: z
    .intersection(
      ConnectionAliasIdListSchema,
      z.any().meta({ description: 'The identifiers of the connection aliases to describe.' }),
    )
    .exactOptional(),
  ResourceId: z
    .intersection(
      NonEmptyStringSchema,
      z
        .any()
        .meta({
          description: 'The identifier of the directory associated with the connection alias.',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      LimitSchema,
      z.any().meta({ description: 'The maximum number of connection aliases to return.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results. ',
        }),
    )
    .exactOptional(),
})

export type DescribeConnectionAliasesRequest = z.infer<
  typeof DescribeConnectionAliasesRequestSchema
>

export const WorkspacesIpGroupSchema = z
  .object({
    groupId: z
      .intersection(IpGroupIdSchema, z.any().meta({ description: 'The identifier of the group.' }))
      .exactOptional(),
    groupName: z
      .intersection(IpGroupNameSchema, z.any().meta({ description: 'The name of the group.' }))
      .exactOptional(),
    groupDesc: z
      .intersection(
        IpGroupDescSchema,
        z.any().meta({ description: 'The description of the group.' }),
      )
      .exactOptional(),
    userRules: z
      .intersection(IpRuleListSchema, z.any().meta({ description: 'The rules.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes an IP access control group.' })

export type WorkspacesIpGroup = z.infer<typeof WorkspacesIpGroupSchema>

export const WorkspacesIpGroupsListSchema = z.array(WorkspacesIpGroupSchema)

export type WorkspacesIpGroupsList = z.infer<typeof WorkspacesIpGroupsListSchema>

export const DescribeIpGroupsResultSchema = z.object({
  Result: z
    .intersection(
      WorkspacesIpGroupsListSchema,
      z.any().meta({ description: 'Information about the IP access control groups.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return. ',
        }),
    )
    .exactOptional(),
})

export type DescribeIpGroupsResult = z.infer<typeof DescribeIpGroupsResultSchema>

export const DescribeIpGroupsRequestSchema = z.object({
  GroupIds: z
    .intersection(
      IpGroupIdListSchema,
      z.any().meta({ description: 'The identifiers of one or more IP access control groups.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      LimitSchema,
      z.any().meta({ description: 'The maximum number of items to return.' }),
    )
    .exactOptional(),
})

export type DescribeIpGroupsRequest = z.infer<typeof DescribeIpGroupsRequestSchema>

export const DescribeTagsResultSchema = z.object({
  TagList: z
    .intersection(TagListSchema, z.any().meta({ description: 'The tags.' }))
    .exactOptional(),
})

export type DescribeTagsResult = z.infer<typeof DescribeTagsResultSchema>

export const DescribeTagsRequestSchema = z.object({
  ResourceId: z.intersection(
    NonEmptyStringSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of the WorkSpaces resource. The supported resource types are WorkSpaces, registered directories, images, custom bundles, IP access control groups, and connection aliases.',
      }),
  ),
})

export type DescribeTagsRequest = z.infer<typeof DescribeTagsRequestSchema>

export const BundleListSchema = z.array(WorkspaceBundleSchema)

export type BundleList = z.infer<typeof BundleListSchema>

export const DescribeWorkspaceBundlesResultSchema = z.object({
  Bundles: z
    .intersection(BundleListSchema, z.any().meta({ description: 'Information about the bundles.' }))
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return. This token is valid for one day and must be used within that time frame.',
        }),
    )
    .exactOptional(),
})

export type DescribeWorkspaceBundlesResult = z.infer<typeof DescribeWorkspaceBundlesResultSchema>

export const BundleIdListSchema = z.array(BundleIdSchema).min(1).max(25)

export type BundleIdList = z.infer<typeof BundleIdListSchema>

export const DescribeWorkspaceBundlesRequestSchema = z.object({
  BundleIds: z
    .intersection(
      BundleIdListSchema,
      z
        .any()
        .meta({
          description:
            'The identifiers of the bundles. You cannot combine this parameter with any other filter.',
        }),
    )
    .exactOptional(),
  Owner: z
    .intersection(
      BundleOwnerSchema,
      z
        .any()
        .meta({
          description:
            "<p>The owner of the bundles. You cannot combine this parameter with any other filter.</p> <p>To describe the bundles provided by Amazon Web Services, specify <code>AMAZON</code>. To describe the bundles that belong to your account, don't specify a value.</p>",
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
})

export type DescribeWorkspaceBundlesRequest = z.infer<typeof DescribeWorkspaceBundlesRequestSchema>

export const AliasSchema = z.string()

export type Alias = z.infer<typeof AliasSchema>

export const DirectoryNameSchema = z.string()

export type DirectoryName = z.infer<typeof DirectoryNameSchema>

export const RegistrationCodeSchema = z.string().min(1).max(20)

export type RegistrationCode = z.infer<typeof RegistrationCodeSchema>

export const SubnetIdsSchema = z.array(SubnetIdSchema).max(2)

export type SubnetIds = z.infer<typeof SubnetIdsSchema>

export const DnsIpAddressesSchema = z.array(IpAddressSchema)

export type DnsIpAddresses = z.infer<typeof DnsIpAddressesSchema>

export const ARNSchema = z
  .string()
  .regex(
    /^arn:aws:[A-Za-z0-9][A-za-z0-9_\/.-]{0,62}:[A-za-z0-9_\/.-]{0,63}:[A-za-z0-9_\/.-]{0,63}:[A-Za-z0-9][A-za-z0-9_\/.-]{0,127}$/,
  )

export type ARN = z.infer<typeof ARNSchema>

export const WorkspaceDirectoryTypeSchema = z.enum(['SIMPLE_AD', 'AD_CONNECTOR'])

export type WorkspaceDirectoryType = z.infer<typeof WorkspaceDirectoryTypeSchema>

export const SecurityGroupIdSchema = z
  .string()
  .regex(/^(sg-([0-9a-f]{8}|[0-9a-f]{17}))$/)
  .min(11)
  .max(20)

export type SecurityGroupId = z.infer<typeof SecurityGroupIdSchema>

export const WorkspaceDirectoryStateSchema = z.enum([
  'REGISTERING',
  'REGISTERED',
  'DEREGISTERING',
  'DEREGISTERED',
  'ERROR',
])

export type WorkspaceDirectoryState = z.infer<typeof WorkspaceDirectoryStateSchema>

export const DefaultOuSchema = z.string()

export type DefaultOu = z.infer<typeof DefaultOuSchema>

export const DefaultWorkspaceCreationPropertiesSchema = z
  .object({
    EnableWorkDocs: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({ description: 'Specifies whether the directory is enabled for Amazon WorkDocs.' }),
      )
      .exactOptional(),
    EnableInternetAccess: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether to automatically assign an Elastic public IP address to WorkSpaces in this directory by default. If enabled, the Elastic public IP address allows outbound internet access from your WorkSpaces when you’re using an internet gateway in the Amazon VPC in which your WorkSpaces are located. If you\'re using a Network Address Translation (NAT) gateway for outbound internet access from your VPC, or if your WorkSpaces are in public subnets and you manually assign them Elastic IP addresses, you should disable this setting. This setting applies to new WorkSpaces that you launch or to existing WorkSpaces that you rebuild. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/amazon-workspaces-vpc.html"> Configure a VPC for Amazon WorkSpaces</a>.',
          }),
      )
      .exactOptional(),
    DefaultOu: z
      .intersection(
        DefaultOuSchema,
        z
          .any()
          .meta({
            description:
              'The organizational unit (OU) in the directory for the WorkSpace machine accounts.',
          }),
      )
      .exactOptional(),
    CustomSecurityGroupId: z
      .intersection(
        SecurityGroupIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the default security group to apply to WorkSpaces when they are created. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/amazon-workspaces-security-groups.html"> Security Groups for Your WorkSpaces</a>.',
          }),
      )
      .exactOptional(),
    UserEnabledAsLocalAdministrator: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether WorkSpace users are local administrators on their WorkSpaces.',
          }),
      )
      .exactOptional(),
    EnableMaintenanceMode: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether maintenance mode is enabled for WorkSpaces. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/workspace-maintenance.html">WorkSpace Maintenance</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the default values that are used to create WorkSpaces. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/update-directory-details.html">Update Directory Details for Your WorkSpaces</a>.',
  })

export type DefaultWorkspaceCreationProperties = z.infer<
  typeof DefaultWorkspaceCreationPropertiesSchema
>

export const AccessPropertyValueSchema = z.enum(['ALLOW', 'DENY'])

export type AccessPropertyValue = z.infer<typeof AccessPropertyValueSchema>

export const WorkspaceAccessPropertiesSchema = z
  .object({
    DeviceTypeWindows: z
      .intersection(
        AccessPropertyValueSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether users can use Windows clients to access their WorkSpaces.',
          }),
      )
      .exactOptional(),
    DeviceTypeOsx: z
      .intersection(
        AccessPropertyValueSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether users can use macOS clients to access their WorkSpaces.',
          }),
      )
      .exactOptional(),
    DeviceTypeWeb: z
      .intersection(
        AccessPropertyValueSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether users can access their WorkSpaces through a web browser.',
          }),
      )
      .exactOptional(),
    DeviceTypeIos: z
      .intersection(
        AccessPropertyValueSchema,
        z
          .any()
          .meta({
            description: 'Indicates whether users can use iOS devices to access their WorkSpaces.',
          }),
      )
      .exactOptional(),
    DeviceTypeAndroid: z
      .intersection(
        AccessPropertyValueSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether users can use Android and Android-compatible Chrome OS devices to access their WorkSpaces.',
          }),
      )
      .exactOptional(),
    DeviceTypeChromeOs: z
      .intersection(
        AccessPropertyValueSchema,
        z
          .any()
          .meta({
            description: 'Indicates whether users can use Chromebooks to access their WorkSpaces.',
          }),
      )
      .exactOptional(),
    DeviceTypeZeroClient: z
      .intersection(
        AccessPropertyValueSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether users can use zero client devices to access their WorkSpaces.',
          }),
      )
      .exactOptional(),
    DeviceTypeLinux: z
      .intersection(
        AccessPropertyValueSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether users can use Linux clients to access their WorkSpaces.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The device types and operating systems that can be used to access a WorkSpace. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/workspaces-network-requirements.html">Amazon WorkSpaces Client Network Requirements</a>.',
  })

export type WorkspaceAccessProperties = z.infer<typeof WorkspaceAccessPropertiesSchema>

export const TenancySchema = z.enum(['DEDICATED', 'SHARED'])

export type Tenancy = z.infer<typeof TenancySchema>

export const SelfservicePermissionsSchema = z
  .object({
    RestartWorkspace: z
      .intersection(
        ReconnectEnumSchema,
        z.any().meta({ description: 'Specifies whether users can restart their WorkSpace.' }),
      )
      .exactOptional(),
    IncreaseVolumeSize: z
      .intersection(
        ReconnectEnumSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether users can increase the volume size of the drives on their WorkSpace.',
          }),
      )
      .exactOptional(),
    ChangeComputeType: z
      .intersection(
        ReconnectEnumSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether users can change the compute type (bundle) for their WorkSpace.',
          }),
      )
      .exactOptional(),
    SwitchRunningMode: z
      .intersection(
        ReconnectEnumSchema,
        z
          .any()
          .meta({
            description: 'Specifies whether users can switch the running mode of their WorkSpace.',
          }),
      )
      .exactOptional(),
    RebuildWorkspace: z
      .intersection(
        ReconnectEnumSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether users can rebuild the operating system of a WorkSpace to its original state.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the self-service permissions for a directory. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/enable-user-self-service-workspace-management.html">Enable Self-Service WorkSpace Management Capabilities for Your Users</a>.',
  })

export type SelfservicePermissions = z.infer<typeof SelfservicePermissionsSchema>

export const SamlStatusEnumSchema = z.enum([
  'DISABLED',
  'ENABLED',
  'ENABLED_WITH_DIRECTORY_LOGIN_FALLBACK',
])

export type SamlStatusEnum = z.infer<typeof SamlStatusEnumSchema>

export const SamlUserAccessUrlSchema = z
  .string()
  .regex(/^(http|https)\:\/\/\S+$/)
  .min(8)
  .max(200)

export type SamlUserAccessUrl = z.infer<typeof SamlUserAccessUrlSchema>

export const SamlPropertiesSchema = z
  .object({
    Status: z
      .intersection(
        SamlStatusEnumSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates the status of SAML 2.0 authentication. These statuses include the following.</p> <ul> <li> <p>If the setting is <code>DISABLED</code>, end users will be directed to login with their directory credentials.</p> </li> <li> <p>If the setting is <code>ENABLED</code>, end users will be directed to login via the user access URL. Users attempting to connect to WorkSpaces from a client application that does not support SAML 2.0 authentication will not be able to connect.</p> </li> <li> <p>If the setting is <code>ENABLED_WITH_DIRECTORY_LOGIN_FALLBACK</code>, end users will be directed to login via the user access URL on supported client applications, but will not prevent clients that do not support SAML 2.0 authentication from connecting as if SAML 2.0 authentication was disabled.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    UserAccessUrl: z
      .intersection(
        SamlUserAccessUrlSchema,
        z
          .any()
          .meta({
            description:
              'The SAML 2.0 identity provider (IdP) user access URL is the URL a user would navigate to in their web browser in order to federate from the IdP and directly access the application, without any SAML 2.0 service provider (SP) bindings.',
          }),
      )
      .exactOptional(),
    RelayStateParameterName: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The relay state parameter name supported by the SAML 2.0 identity provider (IdP). When the end user is redirected to the user access URL from the WorkSpaces client application, this relay state parameter name is appended as a query parameter to the URL along with the relay state endpoint to return the user to the client application session.</p> <p>To use SAML 2.0 authentication with WorkSpaces, the IdP must support IdP-initiated deep linking for the relay state URL. Consult your IdP documentation for more information.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the enablement status, user access URL, and relay state parameter name that are used for configuring federation with an SAML 2.0 identity provider.',
  })

export type SamlProperties = z.infer<typeof SamlPropertiesSchema>

export const CertificateBasedAuthStatusEnumSchema = z.enum(['DISABLED', 'ENABLED'])

export type CertificateBasedAuthStatusEnum = z.infer<typeof CertificateBasedAuthStatusEnumSchema>

export const CertificateAuthorityArnSchema = z
  .string()
  .regex(/arn:[\w+=\/,.@-]+:[\w+=\/,.@-]+:[\w+=\/,.@-]*:[0-9]*:[\w+=,.@-]+(\/[\w+=,.@-]+)*/)
  .min(5)
  .max(200)

export type CertificateAuthorityArn = z.infer<typeof CertificateAuthorityArnSchema>

export const CertificateBasedAuthPropertiesSchema = z
  .object({
    Status: z
      .intersection(
        CertificateBasedAuthStatusEnumSchema,
        z
          .any()
          .meta({ description: 'The status of the certificate-based authentication properties.' }),
      )
      .exactOptional(),
    CertificateAuthorityArn: z
      .intersection(
        CertificateAuthorityArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Amazon Web Services Certificate Manager Private CA resource.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the properties of the certificate-based authentication you want to use with your WorkSpaces.',
  })

export type CertificateBasedAuthProperties = z.infer<typeof CertificateBasedAuthPropertiesSchema>

export const WorkspaceDirectorySchema = z
  .object({
    DirectoryId: z
      .intersection(DirectoryIdSchema, z.any().meta({ description: 'The directory identifier.' }))
      .exactOptional(),
    Alias: z
      .intersection(AliasSchema, z.any().meta({ description: 'The directory alias.' }))
      .exactOptional(),
    DirectoryName: z
      .intersection(
        DirectoryNameSchema,
        z.any().meta({ description: 'The name of the directory.' }),
      )
      .exactOptional(),
    RegistrationCode: z
      .intersection(
        RegistrationCodeSchema,
        z
          .any()
          .meta({
            description:
              'The registration code for the directory. This is the code that users enter in their Amazon WorkSpaces client application to connect to the directory.',
          }),
      )
      .exactOptional(),
    SubnetIds: z
      .intersection(
        SubnetIdsSchema,
        z.any().meta({ description: 'The identifiers of the subnets used with the directory.' }),
      )
      .exactOptional(),
    DnsIpAddresses: z
      .intersection(
        DnsIpAddressesSchema,
        z.any().meta({ description: 'The IP addresses of the DNS servers for the directory.' }),
      )
      .exactOptional(),
    CustomerUserName: z
      .intersection(
        UserNameSchema,
        z.any().meta({ description: 'The user name for the service account.' }),
      )
      .exactOptional(),
    IamRoleId: z
      .intersection(
        ARNSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the IAM role. This is the role that allows Amazon WorkSpaces to make calls to other services, such as Amazon EC2, on your behalf.',
          }),
      )
      .exactOptional(),
    DirectoryType: z
      .intersection(
        WorkspaceDirectoryTypeSchema,
        z.any().meta({ description: 'The directory type.' }),
      )
      .exactOptional(),
    WorkspaceSecurityGroupId: z
      .intersection(
        SecurityGroupIdSchema,
        z
          .any()
          .meta({
            description: 'The identifier of the security group that is assigned to new WorkSpaces.',
          }),
      )
      .exactOptional(),
    State: z
      .intersection(
        WorkspaceDirectoryStateSchema,
        z
          .any()
          .meta({
            description:
              'The state of the directory\'s registration with Amazon WorkSpaces. After a directory is deregistered, the <code>DEREGISTERED</code> state is returned very briefly before the directory metadata is cleaned up, so this state is rarely returned. To confirm that a directory is deregistered, check for the directory ID by using <a href="https://docs.aws.amazon.com/workspaces/latest/api/API_DescribeWorkspaceDirectories.html"> DescribeWorkspaceDirectories</a>. If the directory ID isn\'t returned, then the directory has been successfully deregistered.',
          }),
      )
      .exactOptional(),
    WorkspaceCreationProperties: z
      .intersection(
        DefaultWorkspaceCreationPropertiesSchema,
        z
          .any()
          .meta({
            description: 'The default creation properties for all WorkSpaces in the directory.',
          }),
      )
      .exactOptional(),
    ipGroupIds: z
      .intersection(
        IpGroupIdListSchema,
        z
          .any()
          .meta({
            description:
              'The identifiers of the IP access control groups associated with the directory.',
          }),
      )
      .exactOptional(),
    WorkspaceAccessProperties: z
      .intersection(
        WorkspaceAccessPropertiesSchema,
        z
          .any()
          .meta({
            description:
              'The devices and operating systems that users can use to access WorkSpaces.',
          }),
      )
      .exactOptional(),
    Tenancy: z
      .intersection(
        TenancySchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the directory is dedicated or shared. To use Bring Your Own License (BYOL), this value must be set to <code>DEDICATED</code>. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/byol-windows-images.html">Bring Your Own Windows Desktop Images</a>.',
          }),
      )
      .exactOptional(),
    SelfservicePermissions: z
      .intersection(
        SelfservicePermissionsSchema,
        z
          .any()
          .meta({
            description: 'The default self-service permissions for WorkSpaces in the directory.',
          }),
      )
      .exactOptional(),
    SamlProperties: z
      .intersection(
        SamlPropertiesSchema,
        z
          .any()
          .meta({
            description:
              'Describes the enablement status, user access URL, and relay state parameter name that are used for configuring federation with an SAML 2.0 identity provider.',
          }),
      )
      .exactOptional(),
    CertificateBasedAuthProperties: z
      .intersection(
        CertificateBasedAuthPropertiesSchema,
        z
          .any()
          .meta({
            description:
              'The certificate-based authentication properties used to authenticate SAML 2.0 Identity Provider (IdP) user identities to Active Directory for WorkSpaces login.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a directory that is used with Amazon WorkSpaces.' })

export type WorkspaceDirectory = z.infer<typeof WorkspaceDirectorySchema>

export const DirectoryListSchema = z.array(WorkspaceDirectorySchema)

export type DirectoryList = z.infer<typeof DirectoryListSchema>

export const DescribeWorkspaceDirectoriesResultSchema = z.object({
  Directories: z
    .intersection(
      DirectoryListSchema,
      z.any().meta({ description: 'Information about the directories.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return. ',
        }),
    )
    .exactOptional(),
})

export type DescribeWorkspaceDirectoriesResult = z.infer<
  typeof DescribeWorkspaceDirectoriesResultSchema
>

export const DirectoryIdListSchema = z.array(DirectoryIdSchema).min(1).max(25)

export type DirectoryIdList = z.infer<typeof DirectoryIdListSchema>

export const DescribeWorkspaceDirectoriesRequestSchema = z.object({
  DirectoryIds: z
    .intersection(
      DirectoryIdListSchema,
      z
        .any()
        .meta({
          description:
            'The identifiers of the directories. If the value is null, all directories are retrieved.',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      LimitSchema,
      z.any().meta({ description: 'The maximum number of directories to return.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.',
        }),
    )
    .exactOptional(),
})

export type DescribeWorkspaceDirectoriesRequest = z.infer<
  typeof DescribeWorkspaceDirectoriesRequestSchema
>

export const ImagePermissionSchema = z
  .object({
    SharedAccountId: z
      .intersection(
        AwsAccountSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the Amazon Web Services account that an image has been shared with.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the Amazon Web Services accounts that have been granted permission to use a shared image. For more information about sharing images, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/share-custom-image.html"> Share or Unshare a Custom WorkSpaces Image</a>.',
  })

export type ImagePermission = z.infer<typeof ImagePermissionSchema>

export const ImagePermissionsSchema = z.array(ImagePermissionSchema)

export type ImagePermissions = z.infer<typeof ImagePermissionsSchema>

export const DescribeWorkspaceImagePermissionsResultSchema = z.object({
  ImageId: z
    .intersection(
      WorkspaceImageIdSchema,
      z.any().meta({ description: 'The identifier of the image.' }),
    )
    .exactOptional(),
  ImagePermissions: z
    .intersection(
      ImagePermissionsSchema,
      z
        .any()
        .meta({
          description:
            'The identifiers of the Amazon Web Services accounts that the image has been shared with.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return. ',
        }),
    )
    .exactOptional(),
})

export type DescribeWorkspaceImagePermissionsResult = z.infer<
  typeof DescribeWorkspaceImagePermissionsResultSchema
>

export const DescribeWorkspaceImagePermissionsRequestSchema = z.object({
  ImageId: z.intersection(
    WorkspaceImageIdSchema,
    z.any().meta({ description: 'The identifier of the image.' }),
  ),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      LimitSchema,
      z.any().meta({ description: 'The maximum number of items to return.' }),
    )
    .exactOptional(),
})

export type DescribeWorkspaceImagePermissionsRequest = z.infer<
  typeof DescribeWorkspaceImagePermissionsRequestSchema
>

export const WorkspaceImageErrorCodeSchema = z.string()

export type WorkspaceImageErrorCode = z.infer<typeof WorkspaceImageErrorCodeSchema>

export const UpdateDescriptionSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_.\/() -]+$/)
  .min(1)
  .max(255)

export type UpdateDescription = z.infer<typeof UpdateDescriptionSchema>

export const UpdateResultSchema = z
  .object({
    UpdateAvailable: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether updated drivers or other components are available for the specified WorkSpace image.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        UpdateDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'A description of whether updates for the WorkSpace image are pending or available.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes whether a WorkSpace image needs to be updated with the latest drivers and other components required by Amazon WorkSpaces.</p> <note> <p>Only Windows 10 WorkSpace images can be programmatically updated at this time.</p> </note>',
  })

export type UpdateResult = z.infer<typeof UpdateResultSchema>

export const WorkspaceImageSchema = z
  .object({
    ImageId: z
      .intersection(
        WorkspaceImageIdSchema,
        z.any().meta({ description: 'The identifier of the image.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        WorkspaceImageNameSchema,
        z.any().meta({ description: 'The name of the image.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        WorkspaceImageDescriptionSchema,
        z.any().meta({ description: 'The description of the image.' }),
      )
      .exactOptional(),
    OperatingSystem: z
      .intersection(
        OperatingSystemSchema,
        z.any().meta({ description: 'The operating system that the image is running. ' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        WorkspaceImageStateSchema,
        z.any().meta({ description: 'The status of the image.' }),
      )
      .exactOptional(),
    RequiredTenancy: z
      .intersection(
        WorkspaceImageRequiredTenancySchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the image is running on dedicated hardware. When Bring Your Own License (BYOL) is enabled, this value is set to <code>DEDICATED</code>. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/byol-windows-images.html">Bring Your Own Windows Desktop Images</a>.',
          }),
      )
      .exactOptional(),
    ErrorCode: z
      .intersection(
        WorkspaceImageErrorCodeSchema,
        z.any().meta({ description: 'The error code that is returned for the image.' }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        DescriptionSchema,
        z
          .any()
          .meta({ description: 'The text of the error message that is returned for the image.' }),
      )
      .exactOptional(),
    Created: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date when the image was created. If the image has been shared, the Amazon Web Services account that the image has been shared with sees the original creation date of the image.',
          }),
      )
      .exactOptional(),
    OwnerAccountId: z
      .intersection(
        AwsAccountSchema,
        z
          .any()
          .meta({
            description: 'The identifier of the Amazon Web Services account that owns the image.',
          }),
      )
      .exactOptional(),
    Updates: z
      .intersection(
        UpdateResultSchema,
        z
          .any()
          .meta({
            description: 'The updates (if any) that are available for the specified image.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a WorkSpace image.' })

export type WorkspaceImage = z.infer<typeof WorkspaceImageSchema>

export const WorkspaceImageListSchema = z.array(WorkspaceImageSchema)

export type WorkspaceImageList = z.infer<typeof WorkspaceImageListSchema>

export const DescribeWorkspaceImagesResultSchema = z.object({
  Images: z
    .intersection(
      WorkspaceImageListSchema,
      z.any().meta({ description: 'Information about the images.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return. ',
        }),
    )
    .exactOptional(),
})

export type DescribeWorkspaceImagesResult = z.infer<typeof DescribeWorkspaceImagesResultSchema>

export const WorkspaceImageIdListSchema = z.array(WorkspaceImageIdSchema).min(1).max(25)

export type WorkspaceImageIdList = z.infer<typeof WorkspaceImageIdListSchema>

export const ImageTypeSchema = z.enum(['OWNED', 'SHARED'])

export type ImageType = z.infer<typeof ImageTypeSchema>

export const DescribeWorkspaceImagesRequestSchema = z.object({
  ImageIds: z
    .intersection(
      WorkspaceImageIdListSchema,
      z.any().meta({ description: 'The identifier of the image.' }),
    )
    .exactOptional(),
  ImageType: z
    .intersection(
      ImageTypeSchema,
      z.any().meta({ description: 'The type (owned or shared) of the image.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      LimitSchema,
      z.any().meta({ description: 'The maximum number of items to return.' }),
    )
    .exactOptional(),
})

export type DescribeWorkspaceImagesRequest = z.infer<typeof DescribeWorkspaceImagesRequestSchema>

export const SnapshotSchema = z
  .object({
    SnapshotTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time when the snapshot was created.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a snapshot.' })

export type Snapshot = z.infer<typeof SnapshotSchema>

export const SnapshotListSchema = z.array(SnapshotSchema)

export type SnapshotList = z.infer<typeof SnapshotListSchema>

export const DescribeWorkspaceSnapshotsResultSchema = z.object({
  RebuildSnapshots: z
    .intersection(
      SnapshotListSchema,
      z
        .any()
        .meta({
          description:
            'Information about the snapshots that can be used to rebuild a WorkSpace. These snapshots include the user volume.',
        }),
    )
    .exactOptional(),
  RestoreSnapshots: z
    .intersection(
      SnapshotListSchema,
      z
        .any()
        .meta({
          description:
            'Information about the snapshots that can be used to restore a WorkSpace. These snapshots include both the root volume and the user volume.',
        }),
    )
    .exactOptional(),
})

export type DescribeWorkspaceSnapshotsResult = z.infer<
  typeof DescribeWorkspaceSnapshotsResultSchema
>

export const DescribeWorkspaceSnapshotsRequestSchema = z.object({
  WorkspaceId: z.intersection(
    WorkspaceIdSchema,
    z.any().meta({ description: 'The identifier of the WorkSpace.' }),
  ),
})

export type DescribeWorkspaceSnapshotsRequest = z.infer<
  typeof DescribeWorkspaceSnapshotsRequestSchema
>

export const DescribeWorkspacesResultSchema = z.object({
  Workspaces: z
    .intersection(
      WorkspaceListSchema,
      z
        .any()
        .meta({
          description:
            '<p>Information about the WorkSpaces.</p> <p>Because <a>CreateWorkspaces</a> is an asynchronous operation, some of the returned information could be incomplete.</p>',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return. ',
        }),
    )
    .exactOptional(),
})

export type DescribeWorkspacesResult = z.infer<typeof DescribeWorkspacesResultSchema>

export const WorkspaceIdListSchema = z.array(WorkspaceIdSchema).min(1).max(25)

export type WorkspaceIdList = z.infer<typeof WorkspaceIdListSchema>

export const DescribeWorkspacesRequestSchema = z.object({
  WorkspaceIds: z
    .intersection(
      WorkspaceIdListSchema,
      z
        .any()
        .meta({
          description:
            '<p>The identifiers of the WorkSpaces. You cannot combine this parameter with any other filter.</p> <p>Because the <a>CreateWorkspaces</a> operation is asynchronous, the identifier it returns is not immediately available. If you immediately call <a>DescribeWorkspaces</a> with this identifier, no information is returned.</p>',
        }),
    )
    .exactOptional(),
  DirectoryId: z
    .intersection(
      DirectoryIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the directory. In addition, you can optionally specify a specific directory user (see <code>UserName</code>). You cannot combine this parameter with any other filter.',
        }),
    )
    .exactOptional(),
  UserName: z
    .intersection(
      UserNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the directory user. You must specify this parameter with <code>DirectoryId</code>.',
        }),
    )
    .exactOptional(),
  BundleId: z
    .intersection(
      BundleIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the bundle. All WorkSpaces that are created from this bundle are retrieved. You cannot combine this parameter with any other filter.',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      LimitSchema,
      z.any().meta({ description: 'The maximum number of items to return.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.',
        }),
    )
    .exactOptional(),
})

export type DescribeWorkspacesRequest = z.infer<typeof DescribeWorkspacesRequestSchema>

export const ConnectionStateSchema = z.enum(['CONNECTED', 'DISCONNECTED', 'UNKNOWN'])

export type ConnectionState = z.infer<typeof ConnectionStateSchema>

export const WorkspaceConnectionStatusSchema = z
  .object({
    WorkspaceId: z
      .intersection(
        WorkspaceIdSchema,
        z.any().meta({ description: 'The identifier of the WorkSpace.' }),
      )
      .exactOptional(),
    ConnectionState: z
      .intersection(
        ConnectionStateSchema,
        z
          .any()
          .meta({
            description:
              'The connection state of the WorkSpace. The connection state is unknown if the WorkSpace is stopped.',
          }),
      )
      .exactOptional(),
    ConnectionStateCheckTimestamp: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The timestamp of the connection status check.' }),
      )
      .exactOptional(),
    LastKnownUserConnectionTimestamp: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The timestamp of the last known user connection.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the connection status of a WorkSpace.' })

export type WorkspaceConnectionStatus = z.infer<typeof WorkspaceConnectionStatusSchema>

export const WorkspaceConnectionStatusListSchema = z.array(WorkspaceConnectionStatusSchema)

export type WorkspaceConnectionStatusList = z.infer<typeof WorkspaceConnectionStatusListSchema>

export const DescribeWorkspacesConnectionStatusResultSchema = z.object({
  WorkspacesConnectionStatus: z
    .intersection(
      WorkspaceConnectionStatusListSchema,
      z.any().meta({ description: 'Information about the connection status of the WorkSpace.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return. ',
        }),
    )
    .exactOptional(),
})

export type DescribeWorkspacesConnectionStatusResult = z.infer<
  typeof DescribeWorkspacesConnectionStatusResultSchema
>

export const DescribeWorkspacesConnectionStatusRequestSchema = z.object({
  WorkspaceIds: z
    .intersection(
      WorkspaceIdListSchema,
      z
        .any()
        .meta({
          description: 'The identifiers of the WorkSpaces. You can specify up to 25 WorkSpaces.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.',
        }),
    )
    .exactOptional(),
})

export type DescribeWorkspacesConnectionStatusRequest = z.infer<
  typeof DescribeWorkspacesConnectionStatusRequestSchema
>

export const DisassociateConnectionAliasResultSchema = z.object({})

export type DisassociateConnectionAliasResult = z.infer<
  typeof DisassociateConnectionAliasResultSchema
>

export const DisassociateConnectionAliasRequestSchema = z.object({
  AliasId: z.intersection(
    ConnectionAliasIdSchema,
    z.any().meta({ description: 'The identifier of the connection alias to disassociate.' }),
  ),
})

export type DisassociateConnectionAliasRequest = z.infer<
  typeof DisassociateConnectionAliasRequestSchema
>

export const DisassociateIpGroupsResultSchema = z.object({})

export type DisassociateIpGroupsResult = z.infer<typeof DisassociateIpGroupsResultSchema>

export const DisassociateIpGroupsRequestSchema = z.object({
  DirectoryId: z.intersection(
    DirectoryIdSchema,
    z.any().meta({ description: 'The identifier of the directory.' }),
  ),
  GroupIds: z.intersection(
    IpGroupIdListSchema,
    z.any().meta({ description: 'The identifiers of one or more IP access control groups.' }),
  ),
})

export type DisassociateIpGroupsRequest = z.infer<typeof DisassociateIpGroupsRequestSchema>

export const ImportClientBrandingResultSchema = z.object({
  DeviceTypeWindows: z
    .intersection(
      DefaultClientBrandingAttributesSchema,
      z.any().meta({ description: 'The branding information configured for Windows devices.' }),
    )
    .exactOptional(),
  DeviceTypeOsx: z
    .intersection(
      DefaultClientBrandingAttributesSchema,
      z.any().meta({ description: 'The branding information configured for macOS devices.' }),
    )
    .exactOptional(),
  DeviceTypeAndroid: z
    .intersection(
      DefaultClientBrandingAttributesSchema,
      z.any().meta({ description: 'The branding information configured for Android devices.' }),
    )
    .exactOptional(),
  DeviceTypeIos: z
    .intersection(
      IosClientBrandingAttributesSchema,
      z.any().meta({ description: 'The branding information configured for iOS devices.' }),
    )
    .exactOptional(),
  DeviceTypeLinux: z
    .intersection(
      DefaultClientBrandingAttributesSchema,
      z.any().meta({ description: 'The branding information configured for Linux devices.' }),
    )
    .exactOptional(),
  DeviceTypeWeb: z
    .intersection(
      DefaultClientBrandingAttributesSchema,
      z.any().meta({ description: 'The branding information configured for web access.' }),
    )
    .exactOptional(),
})

export type ImportClientBrandingResult = z.infer<typeof ImportClientBrandingResultSchema>

export const DefaultLogoSchema = z.string().min(1).max(1500000)

export type DefaultLogo = z.infer<typeof DefaultLogoSchema>

export const DefaultImportClientBrandingAttributesSchema = z
  .object({
    Logo: z
      .intersection(
        DefaultLogoSchema,
        z
          .any()
          .meta({
            description:
              'The logo. The only image format accepted is a binary data object that is converted from a <code>.png</code> file.',
          }),
      )
      .exactOptional(),
    SupportEmail: z
      .intersection(
        ClientEmailSchema,
        z
          .any()
          .meta({
            description:
              "<p>The support email. The company's customer support email address.</p> <note> <ul> <li> <p>In each platform type, the <code>SupportEmail</code> and <code>SupportLink</code> parameters are mutually exclusive. You can specify one parameter for each platform type, but not both.</p> </li> <li> <p>The default email is <code>workspaces-feedback@amazon.com</code>.</p> </li> </ul> </note>",
          }),
      )
      .exactOptional(),
    SupportLink: z
      .intersection(
        ClientUrlSchema,
        z
          .any()
          .meta({
            description:
              "<p>The support link. The link for the company's customer support page for their WorkSpace.</p> <note> <ul> <li> <p>In each platform type, the <code>SupportEmail</code> and <code>SupportLink</code> parameters are mutually exclusive. You can specify one parameter for each platform type, but not both.</p> </li> <li> <p>The default support link is <code>workspaces-feedback@amazon.com</code>.</p> </li> </ul> </note>",
          }),
      )
      .exactOptional(),
    ForgotPasswordLink: z
      .intersection(
        ClientUrlSchema,
        z
          .any()
          .meta({
            description:
              'The forgotten password link. This is the web address that users can go to if they forget the password for their WorkSpace.',
          }),
      )
      .exactOptional(),
    LoginMessage: z
      .intersection(
        LoginMessageSchema,
        z
          .any()
          .meta({
            description:
              'The login message. Specified as a key value pair, in which the key is a locale and the value is the localized message for that locale. The only key supported is <code>en_US</code>. The HTML tags supported include the following: <code>a, b, blockquote, br, cite, code, dd, dl, dt, div, em, i, li, ol, p, pre, q, small, span, strike, strong, sub, sup, u, ul</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The default client branding attributes to be imported. These attributes display on the client login screen.</p> <important> <p>Client branding attributes are public facing. Ensure that you do not include sensitive information.</p> </important>',
  })

export type DefaultImportClientBrandingAttributes = z.infer<
  typeof DefaultImportClientBrandingAttributesSchema
>

export const IosLogoSchema = z.string().min(1).max(447000)

export type IosLogo = z.infer<typeof IosLogoSchema>

export const Ios2XLogoSchema = z.string().min(1).max(1770000)

export type Ios2XLogo = z.infer<typeof Ios2XLogoSchema>

export const Ios3XLogoSchema = z.string().min(1).max(1770000)

export type Ios3XLogo = z.infer<typeof Ios3XLogoSchema>

export const IosImportClientBrandingAttributesSchema = z
  .object({
    Logo: z
      .intersection(
        IosLogoSchema,
        z
          .any()
          .meta({
            description:
              'The logo. This is the standard-resolution display that has a 1:1 pixel density (or @1x), where one pixel is equal to one point. The only image format accepted is a binary data object that is converted from a <code>.png</code> file.',
          }),
      )
      .exactOptional(),
    Logo2x: z
      .intersection(
        Ios2XLogoSchema,
        z
          .any()
          .meta({
            description:
              '<p>The @2x version of the logo. This is the higher resolution display that offers a scale factor of 2.0 (or @2x). The only image format accepted is a binary data object that is converted from a <code>.png</code> file.</p> <note> <p> For more information about iOS image size and resolution, see <a href="https://developer.apple.com/design/human-interface-guidelines/ios/icons-and-images/image-size-and-resolution/">Image Size and Resolution </a> in the <i>Apple Human Interface Guidelines</i>.</p> </note>',
          }),
      )
      .exactOptional(),
    Logo3x: z
      .intersection(
        Ios3XLogoSchema,
        z
          .any()
          .meta({
            description:
              '<p>The @3x version of the logo. This is the higher resolution display that offers a scale factor of 3.0 (or @3x). The only image format accepted is a binary data object that is converted from a <code>.png</code> file.</p> <note> <p> For more information about iOS image size and resolution, see <a href="https://developer.apple.com/design/human-interface-guidelines/ios/icons-and-images/image-size-and-resolution/">Image Size and Resolution </a> in the <i>Apple Human Interface Guidelines</i>.</p> </note>',
          }),
      )
      .exactOptional(),
    SupportEmail: z
      .intersection(
        ClientEmailSchema,
        z
          .any()
          .meta({
            description:
              "<p>The support email. The company's customer support email address.</p> <note> <ul> <li> <p>In each platform type, the <code>SupportEmail</code> and <code>SupportLink</code> parameters are mutually exclusive. You can specify one parameter for each platform type, but not both.</p> </li> <li> <p>The default email is <code>workspaces-feedback@amazon.com</code>.</p> </li> </ul> </note>",
          }),
      )
      .exactOptional(),
    SupportLink: z
      .intersection(
        ClientUrlSchema,
        z
          .any()
          .meta({
            description:
              "<p>The support link. The link for the company's customer support page for their WorkSpace.</p> <note> <ul> <li> <p>In each platform type, the <code>SupportEmail</code> and <code>SupportLink</code> parameters are mutually exclusive. You can specify one parameter for each platform type, but not both.</p> </li> <li> <p>The default support link is <code>workspaces-feedback@amazon.com</code>.</p> </li> </ul> </note>",
          }),
      )
      .exactOptional(),
    ForgotPasswordLink: z
      .intersection(
        ClientUrlSchema,
        z
          .any()
          .meta({
            description:
              'The forgotten password link. This is the web address that users can go to if they forget the password for their WorkSpace.',
          }),
      )
      .exactOptional(),
    LoginMessage: z
      .intersection(
        LoginMessageSchema,
        z
          .any()
          .meta({
            description:
              'The login message. Specified as a key value pair, in which the key is a locale and the value is the localized message for that locale. The only key supported is <code>en_US</code>. The HTML tags supported include the following: <code>a, b, blockquote, br, cite, code, dd, dl, dt, div, em, i, li, ol, p, pre, q, small, span, strike, strong, sub, sup, u, ul</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The client branding attributes to import for iOS device types. These attributes are displayed on the iOS client login screen.</p> <important> <p>Client branding attributes are public facing. Ensure you do not include sensitive information.</p> </important>',
  })

export type IosImportClientBrandingAttributes = z.infer<
  typeof IosImportClientBrandingAttributesSchema
>

export const ImportClientBrandingRequestSchema = z.object({
  ResourceId: z.intersection(
    DirectoryIdSchema,
    z
      .any()
      .meta({
        description:
          'The directory identifier of the WorkSpace for which you want to import client branding.',
      }),
  ),
  DeviceTypeWindows: z
    .intersection(
      DefaultImportClientBrandingAttributesSchema,
      z.any().meta({ description: 'The branding information to import for Windows devices.' }),
    )
    .exactOptional(),
  DeviceTypeOsx: z
    .intersection(
      DefaultImportClientBrandingAttributesSchema,
      z.any().meta({ description: 'The branding information to import for macOS devices.' }),
    )
    .exactOptional(),
  DeviceTypeAndroid: z
    .intersection(
      DefaultImportClientBrandingAttributesSchema,
      z.any().meta({ description: 'The branding information to import for Android devices.' }),
    )
    .exactOptional(),
  DeviceTypeIos: z
    .intersection(
      IosImportClientBrandingAttributesSchema,
      z.any().meta({ description: 'The branding information to import for iOS devices.' }),
    )
    .exactOptional(),
  DeviceTypeLinux: z
    .intersection(
      DefaultImportClientBrandingAttributesSchema,
      z.any().meta({ description: 'The branding information to import for Linux devices.' }),
    )
    .exactOptional(),
  DeviceTypeWeb: z
    .intersection(
      DefaultImportClientBrandingAttributesSchema,
      z.any().meta({ description: 'The branding information to import for web access.' }),
    )
    .exactOptional(),
})

export type ImportClientBrandingRequest = z.infer<typeof ImportClientBrandingRequestSchema>

export const ImportWorkspaceImageResultSchema = z.object({
  ImageId: z
    .intersection(
      WorkspaceImageIdSchema,
      z.any().meta({ description: 'The identifier of the WorkSpace image.' }),
    )
    .exactOptional(),
})

export type ImportWorkspaceImageResult = z.infer<typeof ImportWorkspaceImageResultSchema>

export const Ec2ImageIdSchema = z.string().regex(/^ami\-([a-f0-9]{8}|[a-f0-9]{17})$/)

export type Ec2ImageId = z.infer<typeof Ec2ImageIdSchema>

export const WorkspaceImageIngestionProcessSchema = z.enum([
  'BYOL_REGULAR',
  'BYOL_GRAPHICS',
  'BYOL_GRAPHICSPRO',
  'BYOL_GRAPHICS_G4DN',
  'BYOL_REGULAR_WSP',
  'BYOL_REGULAR_BYOP',
  'BYOL_GRAPHICS_G4DN_BYOP',
])

export type WorkspaceImageIngestionProcess = z.infer<typeof WorkspaceImageIngestionProcessSchema>

export const ApplicationSchema = z.enum(['Microsoft_Office_2016', 'Microsoft_Office_2019'])

export type Application = z.infer<typeof ApplicationSchema>

export const ApplicationListSchema = z.array(ApplicationSchema).min(1).max(5)

export type ApplicationList = z.infer<typeof ApplicationListSchema>

export const ImportWorkspaceImageRequestSchema = z.object({
  Ec2ImageId: z.intersection(
    Ec2ImageIdSchema,
    z.any().meta({ description: 'The identifier of the EC2 image.' }),
  ),
  IngestionProcess: z.intersection(
    WorkspaceImageIngestionProcessSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ingestion process to be used when importing the image, depending on which protocol you want to use for your BYOL Workspace image, either PCoIP, WorkSpaces Streaming Protocol (WSP), or bring your own protocol (BYOP). To use WSP, specify a value that ends in <code>_WSP</code>. To use PCoIP, specify a value that does not end in <code>_WSP</code>. To use BYOP, specify a value that ends in <code>_BYOP</code>.</p> <p>For non-GPU-enabled bundles (bundles other than Graphics or GraphicsPro), specify <code>BYOL_REGULAR</code>, <code>BYOL_REGULAR_WSP</code>, or <code>BYOL_REGULAR_BYOP</code>, depending on the protocol.</p> <note> <p>The <code>BYOL_REGULAR_BYOP</code> and <code>BYOL_GRAPHICS_G4DN_BYOP</code> values are only supported by Amazon WorkSpaces Core. Contact your account team to be allow-listed to use these values. For more information, see <a href="http://aws.amazon.com/workspaces/core/">Amazon WorkSpaces Core</a>.</p> </note>',
      }),
  ),
  ImageName: z.intersection(
    WorkspaceImageNameSchema,
    z.any().meta({ description: 'The name of the WorkSpace image.' }),
  ),
  ImageDescription: z.intersection(
    WorkspaceImageDescriptionSchema,
    z.any().meta({ description: 'The description of the WorkSpace image.' }),
  ),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({ description: 'The tags. Each WorkSpaces resource can have a maximum of 50 tags.' }),
    )
    .exactOptional(),
  Applications: z
    .intersection(
      ApplicationListSchema,
      z
        .any()
        .meta({
          description:
            '<p>If specified, the version of Microsoft Office to subscribe to. Valid only for Windows 10 BYOL images. For more information about subscribing to Office for BYOL images, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/byol-windows-images.html"> Bring Your Own Windows Desktop Licenses</a>.</p> <note> <p>Although this parameter is an array, only one item is allowed at this time.</p> </note>',
        }),
    )
    .exactOptional(),
})

export type ImportWorkspaceImageRequest = z.infer<typeof ImportWorkspaceImageRequestSchema>

export const DedicatedTenancyCidrRangeListSchema = z.array(
  DedicatedTenancyManagementCidrRangeSchema,
)

export type DedicatedTenancyCidrRangeList = z.infer<typeof DedicatedTenancyCidrRangeListSchema>

export const ListAvailableManagementCidrRangesResultSchema = z.object({
  ManagementCidrRanges: z
    .intersection(
      DedicatedTenancyCidrRangeListSchema,
      z
        .any()
        .meta({
          description: 'The list of available IP address ranges, specified as IPv4 CIDR blocks.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return. ',
        }),
    )
    .exactOptional(),
})

export type ListAvailableManagementCidrRangesResult = z.infer<
  typeof ListAvailableManagementCidrRangesResultSchema
>

export const ManagementCidrRangeConstraintSchema = z
  .string()
  .regex(
    /^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])(\/(3[0-2]|[1-2][0-9]|[0-9]))$/,
  )

export type ManagementCidrRangeConstraint = z.infer<typeof ManagementCidrRangeConstraintSchema>

export const ManagementCidrRangeMaxResultsSchema = z.int().min(1).max(5)

export type ManagementCidrRangeMaxResults = z.infer<typeof ManagementCidrRangeMaxResultsSchema>

export const ListAvailableManagementCidrRangesRequestSchema = z.object({
  ManagementCidrRangeConstraint: z.intersection(
    ManagementCidrRangeConstraintSchema,
    z
      .any()
      .meta({
        description:
          'The IP address range to search. Specify an IP address range that is compatible with your network and in CIDR notation (that is, specify the range as an IPv4 CIDR block).',
      }),
  ),
  MaxResults: z
    .intersection(
      ManagementCidrRangeMaxResultsSchema,
      z.any().meta({ description: 'The maximum number of items to return.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.',
        }),
    )
    .exactOptional(),
})

export type ListAvailableManagementCidrRangesRequest = z.infer<
  typeof ListAvailableManagementCidrRangesRequestSchema
>

export const MigrateWorkspaceResultSchema = z.object({
  SourceWorkspaceId: z
    .intersection(
      WorkspaceIdSchema,
      z
        .any()
        .meta({ description: 'The original identifier of the WorkSpace that is being migrated.' }),
    )
    .exactOptional(),
  TargetWorkspaceId: z
    .intersection(
      WorkspaceIdSchema,
      z
        .any()
        .meta({
          description:
            'The new identifier of the WorkSpace that is being migrated. If the migration does not succeed, the target WorkSpace ID will not be used, and the WorkSpace will still have the original WorkSpace ID.',
        }),
    )
    .exactOptional(),
})

export type MigrateWorkspaceResult = z.infer<typeof MigrateWorkspaceResultSchema>

export const MigrateWorkspaceRequestSchema = z.object({
  SourceWorkspaceId: z.intersection(
    WorkspaceIdSchema,
    z.any().meta({ description: 'The identifier of the WorkSpace to migrate from.' }),
  ),
  BundleId: z.intersection(
    BundleIdSchema,
    z
      .any()
      .meta({
        description: 'The identifier of the target bundle type to migrate the WorkSpace to.',
      }),
  ),
})

export type MigrateWorkspaceRequest = z.infer<typeof MigrateWorkspaceRequestSchema>

export const OperationInProgressExceptionSchema = z.any()

export type OperationInProgressException = z.infer<typeof OperationInProgressExceptionSchema>

export const ModifyAccountResultSchema = z.object({})

export type ModifyAccountResult = z.infer<typeof ModifyAccountResultSchema>

export const DedicatedTenancySupportEnumSchema = z.literal('ENABLED')

export type DedicatedTenancySupportEnum = z.infer<typeof DedicatedTenancySupportEnumSchema>

export const ModifyAccountRequestSchema = z.object({
  DedicatedTenancySupport: z
    .intersection(
      DedicatedTenancySupportEnumSchema,
      z.any().meta({ description: 'The status of BYOL.' }),
    )
    .exactOptional(),
  DedicatedTenancyManagementCidrRange: z
    .intersection(
      DedicatedTenancyManagementCidrRangeSchema,
      z
        .any()
        .meta({
          description:
            'The IP address range, specified as an IPv4 CIDR block, for the management network interface. Specify an IP address range that is compatible with your network and in CIDR notation (that is, specify the range as an IPv4 CIDR block). The CIDR block size must be /16 (for example, 203.0.113.25/16). It must also be specified as available by the <code>ListAvailableManagementCidrRanges</code> operation.',
        }),
    )
    .exactOptional(),
})

export type ModifyAccountRequest = z.infer<typeof ModifyAccountRequestSchema>

export const ModifyCertificateBasedAuthPropertiesResultSchema = z.object({})

export type ModifyCertificateBasedAuthPropertiesResult = z.infer<
  typeof ModifyCertificateBasedAuthPropertiesResultSchema
>

export const DeletableCertificateBasedAuthPropertySchema = z.literal(
  'CERTIFICATE_BASED_AUTH_PROPERTIES_CERTIFICATE_AUTHORITY_ARN',
)

export type DeletableCertificateBasedAuthProperty = z.infer<
  typeof DeletableCertificateBasedAuthPropertySchema
>

export const DeletableCertificateBasedAuthPropertiesListSchema = z.array(
  DeletableCertificateBasedAuthPropertySchema,
)

export type DeletableCertificateBasedAuthPropertiesList = z.infer<
  typeof DeletableCertificateBasedAuthPropertiesListSchema
>

export const ModifyCertificateBasedAuthPropertiesRequestSchema = z.object({
  ResourceId: z.intersection(
    DirectoryIdSchema,
    z.any().meta({ description: 'The resource identifiers, in the form of directory IDs.' }),
  ),
  CertificateBasedAuthProperties: z
    .intersection(
      CertificateBasedAuthPropertiesSchema,
      z.any().meta({ description: 'The properties of the certificate-based authentication.' }),
    )
    .exactOptional(),
  PropertiesToDelete: z
    .intersection(
      DeletableCertificateBasedAuthPropertiesListSchema,
      z
        .any()
        .meta({
          description: 'The properties of the certificate-based authentication you want to delete.',
        }),
    )
    .exactOptional(),
})

export type ModifyCertificateBasedAuthPropertiesRequest = z.infer<
  typeof ModifyCertificateBasedAuthPropertiesRequestSchema
>

export const ModifyClientPropertiesResultSchema = z.object({})

export type ModifyClientPropertiesResult = z.infer<typeof ModifyClientPropertiesResultSchema>

export const ModifyClientPropertiesRequestSchema = z.object({
  ResourceId: z.intersection(
    NonEmptyStringSchema,
    z.any().meta({ description: 'The resource identifiers, in the form of directory IDs.' }),
  ),
  ClientProperties: z.intersection(
    ClientPropertiesSchema,
    z.any().meta({ description: 'Information about the Amazon WorkSpaces client.' }),
  ),
})

export type ModifyClientPropertiesRequest = z.infer<typeof ModifyClientPropertiesRequestSchema>

export const ModifySamlPropertiesResultSchema = z.object({})

export type ModifySamlPropertiesResult = z.infer<typeof ModifySamlPropertiesResultSchema>

export const DeletableSamlPropertySchema = z.enum([
  'SAML_PROPERTIES_USER_ACCESS_URL',
  'SAML_PROPERTIES_RELAY_STATE_PARAMETER_NAME',
])

export type DeletableSamlProperty = z.infer<typeof DeletableSamlPropertySchema>

export const DeletableSamlPropertiesListSchema = z.array(DeletableSamlPropertySchema)

export type DeletableSamlPropertiesList = z.infer<typeof DeletableSamlPropertiesListSchema>

export const ModifySamlPropertiesRequestSchema = z.object({
  ResourceId: z.intersection(
    DirectoryIdSchema,
    z
      .any()
      .meta({
        description: 'The directory identifier for which you want to configure SAML properties.',
      }),
  ),
  SamlProperties: z
    .intersection(
      SamlPropertiesSchema,
      z.any().meta({ description: 'The properties for configuring SAML 2.0 authentication.' }),
    )
    .exactOptional(),
  PropertiesToDelete: z
    .intersection(
      DeletableSamlPropertiesListSchema,
      z
        .any()
        .meta({
          description:
            '<p>The SAML properties to delete as part of your request.</p> <p>Specify one of the following options:</p> <ul> <li> <p> <code>SAML_PROPERTIES_USER_ACCESS_URL</code> to delete the user access URL.</p> </li> <li> <p> <code>SAML_PROPERTIES_RELAY_STATE_PARAMETER_NAME</code> to delete the relay state parameter name.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type ModifySamlPropertiesRequest = z.infer<typeof ModifySamlPropertiesRequestSchema>

export const ModifySelfservicePermissionsResultSchema = z.object({})

export type ModifySelfservicePermissionsResult = z.infer<
  typeof ModifySelfservicePermissionsResultSchema
>

export const ModifySelfservicePermissionsRequestSchema = z.object({
  ResourceId: z.intersection(
    DirectoryIdSchema,
    z.any().meta({ description: 'The identifier of the directory.' }),
  ),
  SelfservicePermissions: z.intersection(
    SelfservicePermissionsSchema,
    z
      .any()
      .meta({ description: 'The permissions to enable or disable self-service capabilities.' }),
  ),
})

export type ModifySelfservicePermissionsRequest = z.infer<
  typeof ModifySelfservicePermissionsRequestSchema
>

export const ModifyWorkspaceAccessPropertiesResultSchema = z.object({})

export type ModifyWorkspaceAccessPropertiesResult = z.infer<
  typeof ModifyWorkspaceAccessPropertiesResultSchema
>

export const ModifyWorkspaceAccessPropertiesRequestSchema = z.object({
  ResourceId: z.intersection(
    DirectoryIdSchema,
    z.any().meta({ description: 'The identifier of the directory.' }),
  ),
  WorkspaceAccessProperties: z.intersection(
    WorkspaceAccessPropertiesSchema,
    z
      .any()
      .meta({
        description: 'The device types and operating systems to enable or disable for access.',
      }),
  ),
})

export type ModifyWorkspaceAccessPropertiesRequest = z.infer<
  typeof ModifyWorkspaceAccessPropertiesRequestSchema
>

export const ModifyWorkspaceCreationPropertiesResultSchema = z.object({})

export type ModifyWorkspaceCreationPropertiesResult = z.infer<
  typeof ModifyWorkspaceCreationPropertiesResultSchema
>

export const WorkspaceCreationPropertiesSchema = z
  .object({
    EnableWorkDocs: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether Amazon WorkDocs is enabled for your WorkSpaces.</p> <note> <p>If WorkDocs is already enabled for a WorkSpaces directory and you disable it, new WorkSpaces launched in the directory will not have WorkDocs enabled. However, WorkDocs remains enabled for any existing WorkSpaces, unless you either disable users\' access to WorkDocs or you delete the WorkDocs site. To disable users\' access to WorkDocs, see <a href="https://docs.aws.amazon.com/workdocs/latest/adminguide/inactive-user.html">Disabling Users</a> in the <i>Amazon WorkDocs Administration Guide</i>. To delete a WorkDocs site, see <a href="https://docs.aws.amazon.com/workdocs/latest/adminguide/manage-sites.html">Deleting a Site</a> in the <i>Amazon WorkDocs Administration Guide</i>.</p> <p>If you enable WorkDocs on a directory that already has existing WorkSpaces, the existing WorkSpaces and any new WorkSpaces that are launched in the directory will have WorkDocs enabled.</p> </note>',
          }),
      )
      .exactOptional(),
    EnableInternetAccess: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({
            description: 'Indicates whether internet access is enabled for your WorkSpaces.',
          }),
      )
      .exactOptional(),
    DefaultOu: z
      .intersection(
        DefaultOuSchema,
        z
          .any()
          .meta({
            description:
              '<p>The default organizational unit (OU) for your WorkSpaces directories. This string must be the full Lightweight Directory Access Protocol (LDAP) distinguished name for the target domain and OU. It must be in the form <code>"OU=<i>value</i>,DC=<i>value</i>,DC=<i>value</i>"</code>, where <i>value</i> is any string of characters, and the number of domain components (DCs) is two or more. For example, <code>OU=WorkSpaces_machines,DC=machines,DC=example,DC=com</code>. </p> <important> <ul> <li> <p>To avoid errors, certain characters in the distinguished name must be escaped. For more information, see <a href="https://docs.microsoft.com/previous-versions/windows/desktop/ldap/distinguished-names"> Distinguished Names</a> in the Microsoft documentation.</p> </li> <li> <p>The API doesn\'t validate whether the OU exists.</p> </li> </ul> </important>',
          }),
      )
      .exactOptional(),
    CustomSecurityGroupId: z
      .intersection(
        SecurityGroupIdSchema,
        z.any().meta({ description: 'The identifier of your custom security group.' }),
      )
      .exactOptional(),
    UserEnabledAsLocalAdministrator: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({
            description: 'Indicates whether users are local administrators of their WorkSpaces.',
          }),
      )
      .exactOptional(),
    EnableMaintenanceMode: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether maintenance mode is enabled for your WorkSpaces. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/workspace-maintenance.html">WorkSpace Maintenance</a>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the default properties that are used for creating WorkSpaces. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/update-directory-details.html">Update Directory Details for Your WorkSpaces</a>. ',
  })

export type WorkspaceCreationProperties = z.infer<typeof WorkspaceCreationPropertiesSchema>

export const ModifyWorkspaceCreationPropertiesRequestSchema = z.object({
  ResourceId: z.intersection(
    DirectoryIdSchema,
    z.any().meta({ description: 'The identifier of the directory.' }),
  ),
  WorkspaceCreationProperties: z.intersection(
    WorkspaceCreationPropertiesSchema,
    z.any().meta({ description: 'The default properties for creating WorkSpaces.' }),
  ),
})

export type ModifyWorkspaceCreationPropertiesRequest = z.infer<
  typeof ModifyWorkspaceCreationPropertiesRequestSchema
>

export const ModifyWorkspacePropertiesResultSchema = z.object({})

export type ModifyWorkspacePropertiesResult = z.infer<typeof ModifyWorkspacePropertiesResultSchema>

export const ModifyWorkspacePropertiesRequestSchema = z.object({
  WorkspaceId: z.intersection(
    WorkspaceIdSchema,
    z.any().meta({ description: 'The identifier of the WorkSpace.' }),
  ),
  WorkspaceProperties: z.intersection(
    WorkspacePropertiesSchema,
    z.any().meta({ description: 'The properties of the WorkSpace.' }),
  ),
})

export type ModifyWorkspacePropertiesRequest = z.infer<
  typeof ModifyWorkspacePropertiesRequestSchema
>

export const UnsupportedWorkspaceConfigurationExceptionSchema = z.any()

export type UnsupportedWorkspaceConfigurationException = z.infer<
  typeof UnsupportedWorkspaceConfigurationExceptionSchema
>

export const ModifyWorkspaceStateResultSchema = z.object({})

export type ModifyWorkspaceStateResult = z.infer<typeof ModifyWorkspaceStateResultSchema>

export const TargetWorkspaceStateSchema = z.enum(['AVAILABLE', 'ADMIN_MAINTENANCE'])

export type TargetWorkspaceState = z.infer<typeof TargetWorkspaceStateSchema>

export const ModifyWorkspaceStateRequestSchema = z.object({
  WorkspaceId: z.intersection(
    WorkspaceIdSchema,
    z.any().meta({ description: 'The identifier of the WorkSpace.' }),
  ),
  WorkspaceState: z.intersection(
    TargetWorkspaceStateSchema,
    z.any().meta({ description: 'The WorkSpace state.' }),
  ),
})

export type ModifyWorkspaceStateRequest = z.infer<typeof ModifyWorkspaceStateRequestSchema>

export const FailedWorkspaceChangeRequestSchema = z
  .object({
    WorkspaceId: z
      .intersection(
        WorkspaceIdSchema,
        z.any().meta({ description: 'The identifier of the WorkSpace.' }),
      )
      .exactOptional(),
    ErrorCode: z
      .intersection(
        ErrorTypeSchema,
        z
          .any()
          .meta({
            description: 'The error code that is returned if the WorkSpace cannot be rebooted.',
          }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        DescriptionSchema,
        z
          .any()
          .meta({
            description:
              'The text of the error message that is returned if the WorkSpace cannot be rebooted.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a WorkSpace that could not be rebooted. (<a>RebootWorkspaces</a>), rebuilt (<a>RebuildWorkspaces</a>), restored (<a>RestoreWorkspace</a>), terminated (<a>TerminateWorkspaces</a>), started (<a>StartWorkspaces</a>), or stopped (<a>StopWorkspaces</a>).',
  })

export type FailedWorkspaceChangeRequest = z.infer<typeof FailedWorkspaceChangeRequestSchema>

export const FailedRebootWorkspaceRequestsSchema = z.array(FailedWorkspaceChangeRequestSchema)

export type FailedRebootWorkspaceRequests = z.infer<typeof FailedRebootWorkspaceRequestsSchema>

export const RebootWorkspacesResultSchema = z.object({
  FailedRequests: z
    .intersection(
      FailedRebootWorkspaceRequestsSchema,
      z.any().meta({ description: 'Information about the WorkSpaces that could not be rebooted.' }),
    )
    .exactOptional(),
})

export type RebootWorkspacesResult = z.infer<typeof RebootWorkspacesResultSchema>

export const RebootRequestSchema = z
  .object({
    WorkspaceId: z.intersection(
      WorkspaceIdSchema,
      z.any().meta({ description: 'The identifier of the WorkSpace.' }),
    ),
  })
  .meta({ description: 'Describes the information used to reboot a WorkSpace.' })

export type RebootRequest = z.infer<typeof RebootRequestSchema>

export const RebootWorkspaceRequestsSchema = z.array(RebootRequestSchema).min(1).max(25)

export type RebootWorkspaceRequests = z.infer<typeof RebootWorkspaceRequestsSchema>

export const RebootWorkspacesRequestSchema = z.object({
  RebootWorkspaceRequests: z.intersection(
    RebootWorkspaceRequestsSchema,
    z.any().meta({ description: 'The WorkSpaces to reboot. You can specify up to 25 WorkSpaces.' }),
  ),
})

export type RebootWorkspacesRequest = z.infer<typeof RebootWorkspacesRequestSchema>

export const FailedRebuildWorkspaceRequestsSchema = z.array(FailedWorkspaceChangeRequestSchema)

export type FailedRebuildWorkspaceRequests = z.infer<typeof FailedRebuildWorkspaceRequestsSchema>

export const RebuildWorkspacesResultSchema = z.object({
  FailedRequests: z
    .intersection(
      FailedRebuildWorkspaceRequestsSchema,
      z.any().meta({ description: 'Information about the WorkSpace that could not be rebuilt.' }),
    )
    .exactOptional(),
})

export type RebuildWorkspacesResult = z.infer<typeof RebuildWorkspacesResultSchema>

export const RebuildRequestSchema = z
  .object({
    WorkspaceId: z.intersection(
      WorkspaceIdSchema,
      z.any().meta({ description: 'The identifier of the WorkSpace.' }),
    ),
  })
  .meta({ description: 'Describes the information used to rebuild a WorkSpace.' })

export type RebuildRequest = z.infer<typeof RebuildRequestSchema>

export const RebuildWorkspaceRequestsSchema = z.array(RebuildRequestSchema).length(1)

export type RebuildWorkspaceRequests = z.infer<typeof RebuildWorkspaceRequestsSchema>

export const RebuildWorkspacesRequestSchema = z.object({
  RebuildWorkspaceRequests: z.intersection(
    RebuildWorkspaceRequestsSchema,
    z.any().meta({ description: 'The WorkSpace to rebuild. You can specify a single WorkSpace.' }),
  ),
})

export type RebuildWorkspacesRequest = z.infer<typeof RebuildWorkspacesRequestSchema>

export const RegisterWorkspaceDirectoryResultSchema = z.object({})

export type RegisterWorkspaceDirectoryResult = z.infer<
  typeof RegisterWorkspaceDirectoryResultSchema
>

export const RegisterWorkspaceDirectoryRequestSchema = z.object({
  DirectoryId: z.intersection(
    DirectoryIdSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of the directory. You cannot register a directory if it does not have a status of Active. If the directory does not have a status of Active, you will receive an InvalidResourceStateException error. If you have already registered the maximum number of directories that you can register with Amazon WorkSpaces, you will receive a ResourceLimitExceededException error. Deregister directories that you are not using for WorkSpaces, and try again.',
      }),
  ),
  SubnetIds: z
    .intersection(
      SubnetIdsSchema,
      z
        .any()
        .meta({
          description:
            'The identifiers of the subnets for your virtual private cloud (VPC). Make sure that the subnets are in supported Availability Zones. The subnets must also be in separate Availability Zones. If these conditions are not met, you will receive an OperationNotSupportedException error.',
        }),
    )
    .exactOptional(),
  EnableWorkDocs: z.intersection(
    BooleanObjectSchema,
    z
      .any()
      .meta({
        description:
          'Indicates whether Amazon WorkDocs is enabled or disabled. If you have enabled this parameter and WorkDocs is not available in the Region, you will receive an OperationNotSupportedException error. Set <code>EnableWorkDocs</code> to disabled, and try again.',
      }),
  ),
  EnableSelfService: z
    .intersection(
      BooleanObjectSchema,
      z
        .any()
        .meta({
          description: 'Indicates whether self-service capabilities are enabled or disabled.',
        }),
    )
    .exactOptional(),
  Tenancy: z
    .intersection(
      TenancySchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether your WorkSpace directory is dedicated or shared. To use Bring Your Own License (BYOL) images, this value must be set to <code>DEDICATED</code> and your Amazon Web Services account must be enabled for BYOL. If your account has not been enabled for BYOL, you will receive an InvalidParameterValuesException error. For more information about BYOL images, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/byol-windows-images.html">Bring Your Own Windows Desktop Images</a>.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags associated with the directory.' }),
    )
    .exactOptional(),
})

export type RegisterWorkspaceDirectoryRequest = z.infer<
  typeof RegisterWorkspaceDirectoryRequestSchema
>

export const WorkspacesDefaultRoleNotFoundExceptionSchema = z.any()

export type WorkspacesDefaultRoleNotFoundException = z.infer<
  typeof WorkspacesDefaultRoleNotFoundExceptionSchema
>

export const UnsupportedNetworkConfigurationExceptionSchema = z.any()

export type UnsupportedNetworkConfigurationException = z.infer<
  typeof UnsupportedNetworkConfigurationExceptionSchema
>

export const RestoreWorkspaceResultSchema = z.object({})

export type RestoreWorkspaceResult = z.infer<typeof RestoreWorkspaceResultSchema>

export const RestoreWorkspaceRequestSchema = z.object({
  WorkspaceId: z.intersection(
    WorkspaceIdSchema,
    z.any().meta({ description: 'The identifier of the WorkSpace.' }),
  ),
})

export type RestoreWorkspaceRequest = z.infer<typeof RestoreWorkspaceRequestSchema>

export const RevokeIpRulesResultSchema = z.object({})

export type RevokeIpRulesResult = z.infer<typeof RevokeIpRulesResultSchema>

export const IpRevokedRuleListSchema = z.array(IpRuleSchema)

export type IpRevokedRuleList = z.infer<typeof IpRevokedRuleListSchema>

export const RevokeIpRulesRequestSchema = z.object({
  GroupId: z.intersection(
    IpGroupIdSchema,
    z.any().meta({ description: 'The identifier of the group.' }),
  ),
  UserRules: z.intersection(
    IpRevokedRuleListSchema,
    z.any().meta({ description: 'The rules to remove from the group.' }),
  ),
})

export type RevokeIpRulesRequest = z.infer<typeof RevokeIpRulesRequestSchema>

export const FailedStartWorkspaceRequestsSchema = z.array(FailedWorkspaceChangeRequestSchema)

export type FailedStartWorkspaceRequests = z.infer<typeof FailedStartWorkspaceRequestsSchema>

export const StartWorkspacesResultSchema = z.object({
  FailedRequests: z
    .intersection(
      FailedStartWorkspaceRequestsSchema,
      z.any().meta({ description: 'Information about the WorkSpaces that could not be started.' }),
    )
    .exactOptional(),
})

export type StartWorkspacesResult = z.infer<typeof StartWorkspacesResultSchema>

export const StartRequestSchema = z
  .object({
    WorkspaceId: z
      .intersection(
        WorkspaceIdSchema,
        z.any().meta({ description: 'The identifier of the WorkSpace.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information used to start a WorkSpace.' })

export type StartRequest = z.infer<typeof StartRequestSchema>

export const StartWorkspaceRequestsSchema = z.array(StartRequestSchema).min(1).max(25)

export type StartWorkspaceRequests = z.infer<typeof StartWorkspaceRequestsSchema>

export const StartWorkspacesRequestSchema = z.object({
  StartWorkspaceRequests: z.intersection(
    StartWorkspaceRequestsSchema,
    z.any().meta({ description: 'The WorkSpaces to start. You can specify up to 25 WorkSpaces.' }),
  ),
})

export type StartWorkspacesRequest = z.infer<typeof StartWorkspacesRequestSchema>

export const FailedStopWorkspaceRequestsSchema = z.array(FailedWorkspaceChangeRequestSchema)

export type FailedStopWorkspaceRequests = z.infer<typeof FailedStopWorkspaceRequestsSchema>

export const StopWorkspacesResultSchema = z.object({
  FailedRequests: z
    .intersection(
      FailedStopWorkspaceRequestsSchema,
      z.any().meta({ description: 'Information about the WorkSpaces that could not be stopped.' }),
    )
    .exactOptional(),
})

export type StopWorkspacesResult = z.infer<typeof StopWorkspacesResultSchema>

export const StopRequestSchema = z
  .object({
    WorkspaceId: z
      .intersection(
        WorkspaceIdSchema,
        z.any().meta({ description: 'The identifier of the WorkSpace.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the information used to stop a WorkSpace.' })

export type StopRequest = z.infer<typeof StopRequestSchema>

export const StopWorkspaceRequestsSchema = z.array(StopRequestSchema).min(1).max(25)

export type StopWorkspaceRequests = z.infer<typeof StopWorkspaceRequestsSchema>

export const StopWorkspacesRequestSchema = z.object({
  StopWorkspaceRequests: z.intersection(
    StopWorkspaceRequestsSchema,
    z.any().meta({ description: 'The WorkSpaces to stop. You can specify up to 25 WorkSpaces.' }),
  ),
})

export type StopWorkspacesRequest = z.infer<typeof StopWorkspacesRequestSchema>

export const FailedTerminateWorkspaceRequestsSchema = z.array(FailedWorkspaceChangeRequestSchema)

export type FailedTerminateWorkspaceRequests = z.infer<
  typeof FailedTerminateWorkspaceRequestsSchema
>

export const TerminateWorkspacesResultSchema = z.object({
  FailedRequests: z
    .intersection(
      FailedTerminateWorkspaceRequestsSchema,
      z
        .any()
        .meta({ description: 'Information about the WorkSpaces that could not be terminated.' }),
    )
    .exactOptional(),
})

export type TerminateWorkspacesResult = z.infer<typeof TerminateWorkspacesResultSchema>

export const TerminateRequestSchema = z
  .object({
    WorkspaceId: z.intersection(
      WorkspaceIdSchema,
      z.any().meta({ description: 'The identifier of the WorkSpace.' }),
    ),
  })
  .meta({ description: 'Describes the information used to terminate a WorkSpace.' })

export type TerminateRequest = z.infer<typeof TerminateRequestSchema>

export const TerminateWorkspaceRequestsSchema = z.array(TerminateRequestSchema).min(1).max(25)

export type TerminateWorkspaceRequests = z.infer<typeof TerminateWorkspaceRequestsSchema>

export const TerminateWorkspacesRequestSchema = z.object({
  TerminateWorkspaceRequests: z.intersection(
    TerminateWorkspaceRequestsSchema,
    z
      .any()
      .meta({ description: 'The WorkSpaces to terminate. You can specify up to 25 WorkSpaces.' }),
  ),
})

export type TerminateWorkspacesRequest = z.infer<typeof TerminateWorkspacesRequestSchema>

export const UpdateConnectClientAddInResultSchema = z.object({})

export type UpdateConnectClientAddInResult = z.infer<typeof UpdateConnectClientAddInResultSchema>

export const UpdateConnectClientAddInRequestSchema = z.object({
  AddInId: z.intersection(
    AmazonUuidSchema,
    z.any().meta({ description: 'The identifier of the client add-in to update.' }),
  ),
  ResourceId: z.intersection(
    DirectoryIdSchema,
    z
      .any()
      .meta({ description: 'The directory identifier for which the client add-in is configured.' }),
  ),
  Name: z
    .intersection(AddInNameSchema, z.any().meta({ description: 'The name of the client add-in.' }))
    .exactOptional(),
  URL: z
    .intersection(
      AddInUrlSchema,
      z.any().meta({ description: 'The endpoint URL of the Amazon Connect client add-in.' }),
    )
    .exactOptional(),
})

export type UpdateConnectClientAddInRequest = z.infer<typeof UpdateConnectClientAddInRequestSchema>

export const UpdateConnectionAliasPermissionResultSchema = z.object({})

export type UpdateConnectionAliasPermissionResult = z.infer<
  typeof UpdateConnectionAliasPermissionResultSchema
>

export const UpdateConnectionAliasPermissionRequestSchema = z.object({
  AliasId: z.intersection(
    ConnectionAliasIdSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of the connection alias that you want to update permissions for.',
      }),
  ),
  ConnectionAliasPermission: z.intersection(
    ConnectionAliasPermissionSchema,
    z
      .any()
      .meta({
        description:
          'Indicates whether to share or unshare the connection alias with the specified Amazon Web Services account.',
      }),
  ),
})

export type UpdateConnectionAliasPermissionRequest = z.infer<
  typeof UpdateConnectionAliasPermissionRequestSchema
>

export const UpdateRulesOfIpGroupResultSchema = z.object({})

export type UpdateRulesOfIpGroupResult = z.infer<typeof UpdateRulesOfIpGroupResultSchema>

export const UpdateRulesOfIpGroupRequestSchema = z.object({
  GroupId: z.intersection(
    IpGroupIdSchema,
    z.any().meta({ description: 'The identifier of the group.' }),
  ),
  UserRules: z.intersection(IpRuleListSchema, z.any().meta({ description: 'One or more rules.' })),
})

export type UpdateRulesOfIpGroupRequest = z.infer<typeof UpdateRulesOfIpGroupRequestSchema>

export const UpdateWorkspaceBundleResultSchema = z.object({})

export type UpdateWorkspaceBundleResult = z.infer<typeof UpdateWorkspaceBundleResultSchema>

export const UpdateWorkspaceBundleRequestSchema = z.object({
  BundleId: z
    .intersection(BundleIdSchema, z.any().meta({ description: 'The identifier of the bundle.' }))
    .exactOptional(),
  ImageId: z
    .intersection(
      WorkspaceImageIdSchema,
      z.any().meta({ description: 'The identifier of the image.' }),
    )
    .exactOptional(),
})

export type UpdateWorkspaceBundleRequest = z.infer<typeof UpdateWorkspaceBundleRequestSchema>

export const UpdateWorkspaceImagePermissionResultSchema = z.object({})

export type UpdateWorkspaceImagePermissionResult = z.infer<
  typeof UpdateWorkspaceImagePermissionResultSchema
>

export const UpdateWorkspaceImagePermissionRequestSchema = z.object({
  ImageId: z.intersection(
    WorkspaceImageIdSchema,
    z.any().meta({ description: 'The identifier of the image.' }),
  ),
  AllowCopyImage: z.intersection(
    BooleanObjectSchema,
    z
      .any()
      .meta({
        description:
          'The permission to copy the image. This permission can be revoked only after an image has been shared.',
      }),
  ),
  SharedAccountId: z.intersection(
    AwsAccountSchema,
    z
      .any()
      .meta({
        description:
          '<p>The identifier of the Amazon Web Services account to share or unshare the image with.</p> <important> <p>Before sharing the image, confirm that you are sharing to the correct Amazon Web Services account ID.</p> </important>',
      }),
  ),
})

export type UpdateWorkspaceImagePermissionRequest = z.infer<
  typeof UpdateWorkspaceImagePermissionRequestSchema
>

export const ClientLocaleSchema = z
  .string()
  .regex(/^[a-z]{2}_[A-Z]{2}$/)
  .length(5)

export type ClientLocale = z.infer<typeof ClientLocaleSchema>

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

export const postXAmzTargetWorkspacesServiceAssociateConnectionAliasHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.AssociateConnectionAlias'),
  }),
  json: AssociateConnectionAliasRequestSchema,
  response: AssociateConnectionAliasResultSchema,
})

export const postXAmzTargetWorkspacesServiceAssociateIpGroupsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.AssociateIpGroups'),
  }),
  json: AssociateIpGroupsRequestSchema,
  response: AssociateIpGroupsResultSchema,
})

export const postXAmzTargetWorkspacesServiceAuthorizeIpRulesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.AuthorizeIpRules'),
  }),
  json: AuthorizeIpRulesRequestSchema,
  response: AuthorizeIpRulesResultSchema,
})

export const postXAmzTargetWorkspacesServiceCopyWorkspaceImageHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.CopyWorkspaceImage'),
  }),
  json: CopyWorkspaceImageRequestSchema,
  response: CopyWorkspaceImageResultSchema,
})

export const postXAmzTargetWorkspacesServiceCreateConnectClientAddInHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.CreateConnectClientAddIn'),
  }),
  json: CreateConnectClientAddInRequestSchema,
  response: CreateConnectClientAddInResultSchema,
})

export const postXAmzTargetWorkspacesServiceCreateConnectionAliasHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.CreateConnectionAlias'),
  }),
  json: CreateConnectionAliasRequestSchema,
  response: CreateConnectionAliasResultSchema,
})

export const postXAmzTargetWorkspacesServiceCreateIpGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.CreateIpGroup'),
  }),
  json: CreateIpGroupRequestSchema,
  response: CreateIpGroupResultSchema,
})

export const postXAmzTargetWorkspacesServiceCreateStandbyWorkspacesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.CreateStandbyWorkspaces'),
  }),
  json: CreateStandbyWorkspacesRequestSchema,
  response: CreateStandbyWorkspacesResultSchema,
})

export const postXAmzTargetWorkspacesServiceCreateTagsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.CreateTags'),
  }),
  json: CreateTagsRequestSchema,
  response: CreateTagsResultSchema,
})

export const postXAmzTargetWorkspacesServiceCreateUpdatedWorkspaceImageHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.CreateUpdatedWorkspaceImage'),
  }),
  json: CreateUpdatedWorkspaceImageRequestSchema,
  response: CreateUpdatedWorkspaceImageResultSchema,
})

export const postXAmzTargetWorkspacesServiceCreateWorkspaceBundleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.CreateWorkspaceBundle'),
  }),
  json: CreateWorkspaceBundleRequestSchema,
  response: CreateWorkspaceBundleResultSchema,
})

export const postXAmzTargetWorkspacesServiceCreateWorkspaceImageHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.CreateWorkspaceImage'),
  }),
  json: CreateWorkspaceImageRequestSchema,
  response: CreateWorkspaceImageResultSchema,
})

export const postXAmzTargetWorkspacesServiceCreateWorkspacesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.CreateWorkspaces'),
  }),
  json: CreateWorkspacesRequestSchema,
  response: CreateWorkspacesResultSchema,
})

export const postXAmzTargetWorkspacesServiceDeleteClientBrandingHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.DeleteClientBranding'),
  }),
  json: DeleteClientBrandingRequestSchema,
  response: DeleteClientBrandingResultSchema,
})

export const postXAmzTargetWorkspacesServiceDeleteConnectClientAddInHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.DeleteConnectClientAddIn'),
  }),
  json: DeleteConnectClientAddInRequestSchema,
  response: DeleteConnectClientAddInResultSchema,
})

export const postXAmzTargetWorkspacesServiceDeleteConnectionAliasHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.DeleteConnectionAlias'),
  }),
  json: DeleteConnectionAliasRequestSchema,
  response: DeleteConnectionAliasResultSchema,
})

export const postXAmzTargetWorkspacesServiceDeleteIpGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.DeleteIpGroup'),
  }),
  json: DeleteIpGroupRequestSchema,
  response: DeleteIpGroupResultSchema,
})

export const postXAmzTargetWorkspacesServiceDeleteTagsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.DeleteTags'),
  }),
  json: DeleteTagsRequestSchema,
  response: DeleteTagsResultSchema,
})

export const postXAmzTargetWorkspacesServiceDeleteWorkspaceBundleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.DeleteWorkspaceBundle'),
  }),
  json: DeleteWorkspaceBundleRequestSchema,
  response: DeleteWorkspaceBundleResultSchema,
})

export const postXAmzTargetWorkspacesServiceDeleteWorkspaceImageHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.DeleteWorkspaceImage'),
  }),
  json: DeleteWorkspaceImageRequestSchema,
  response: DeleteWorkspaceImageResultSchema,
})

export const postXAmzTargetWorkspacesServiceDeregisterWorkspaceDirectoryHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.DeregisterWorkspaceDirectory'),
  }),
  json: DeregisterWorkspaceDirectoryRequestSchema,
  response: DeregisterWorkspaceDirectoryResultSchema,
})

export const postXAmzTargetWorkspacesServiceDescribeAccountHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.DescribeAccount'),
  }),
  json: DescribeAccountRequestSchema,
  response: DescribeAccountResultSchema,
})

export const postXAmzTargetWorkspacesServiceDescribeAccountModificationsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.DescribeAccountModifications'),
  }),
  json: DescribeAccountModificationsRequestSchema,
  response: DescribeAccountModificationsResultSchema,
})

export const postXAmzTargetWorkspacesServiceDescribeClientBrandingHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.DescribeClientBranding'),
  }),
  json: DescribeClientBrandingRequestSchema,
  response: DescribeClientBrandingResultSchema,
})

export const postXAmzTargetWorkspacesServiceDescribeClientPropertiesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.DescribeClientProperties'),
  }),
  json: DescribeClientPropertiesRequestSchema,
  response: DescribeClientPropertiesResultSchema,
})

export const postXAmzTargetWorkspacesServiceDescribeConnectClientAddInsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.DescribeConnectClientAddIns'),
  }),
  json: DescribeConnectClientAddInsRequestSchema,
  response: DescribeConnectClientAddInsResultSchema,
})

export const postXAmzTargetWorkspacesServiceDescribeConnectionAliasPermissionsHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('WorkspacesService.DescribeConnectionAliasPermissions'),
    }),
    json: DescribeConnectionAliasPermissionsRequestSchema,
    response: DescribeConnectionAliasPermissionsResultSchema,
  })

export const postXAmzTargetWorkspacesServiceDescribeConnectionAliasesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.DescribeConnectionAliases'),
  }),
  json: DescribeConnectionAliasesRequestSchema,
  response: DescribeConnectionAliasesResultSchema,
})

export const postXAmzTargetWorkspacesServiceDescribeIpGroupsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.DescribeIpGroups'),
  }),
  json: DescribeIpGroupsRequestSchema,
  response: DescribeIpGroupsResultSchema,
})

export const postXAmzTargetWorkspacesServiceDescribeTagsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.DescribeTags'),
  }),
  json: DescribeTagsRequestSchema,
  response: DescribeTagsResultSchema,
})

export const postXAmzTargetWorkspacesServiceDescribeWorkspaceBundlesHandler = defineHandler({
  query: z.object({ NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.DescribeWorkspaceBundles'),
  }),
  json: DescribeWorkspaceBundlesRequestSchema,
  response: DescribeWorkspaceBundlesResultSchema,
})

export const postXAmzTargetWorkspacesServiceDescribeWorkspaceDirectoriesHandler = defineHandler({
  query: z.object({ NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.DescribeWorkspaceDirectories'),
  }),
  json: DescribeWorkspaceDirectoriesRequestSchema,
  response: DescribeWorkspaceDirectoriesResultSchema,
})

export const postXAmzTargetWorkspacesServiceDescribeWorkspaceImagePermissionsHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('WorkspacesService.DescribeWorkspaceImagePermissions'),
    }),
    json: DescribeWorkspaceImagePermissionsRequestSchema,
    response: DescribeWorkspaceImagePermissionsResultSchema,
  })

export const postXAmzTargetWorkspacesServiceDescribeWorkspaceImagesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.DescribeWorkspaceImages'),
  }),
  json: DescribeWorkspaceImagesRequestSchema,
  response: DescribeWorkspaceImagesResultSchema,
})

export const postXAmzTargetWorkspacesServiceDescribeWorkspaceSnapshotsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.DescribeWorkspaceSnapshots'),
  }),
  json: DescribeWorkspaceSnapshotsRequestSchema,
  response: DescribeWorkspaceSnapshotsResultSchema,
})

export const postXAmzTargetWorkspacesServiceDescribeWorkspacesHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.DescribeWorkspaces'),
  }),
  json: DescribeWorkspacesRequestSchema,
  response: DescribeWorkspacesResultSchema,
})

export const postXAmzTargetWorkspacesServiceDescribeWorkspacesConnectionStatusHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('WorkspacesService.DescribeWorkspacesConnectionStatus'),
    }),
    json: DescribeWorkspacesConnectionStatusRequestSchema,
    response: DescribeWorkspacesConnectionStatusResultSchema,
  })

export const postXAmzTargetWorkspacesServiceDisassociateConnectionAliasHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.DisassociateConnectionAlias'),
  }),
  json: DisassociateConnectionAliasRequestSchema,
  response: DisassociateConnectionAliasResultSchema,
})

export const postXAmzTargetWorkspacesServiceDisassociateIpGroupsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.DisassociateIpGroups'),
  }),
  json: DisassociateIpGroupsRequestSchema,
  response: DisassociateIpGroupsResultSchema,
})

export const postXAmzTargetWorkspacesServiceImportClientBrandingHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.ImportClientBranding'),
  }),
  json: ImportClientBrandingRequestSchema,
  response: ImportClientBrandingResultSchema,
})

export const postXAmzTargetWorkspacesServiceImportWorkspaceImageHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.ImportWorkspaceImage'),
  }),
  json: ImportWorkspaceImageRequestSchema,
  response: ImportWorkspaceImageResultSchema,
})

export const postXAmzTargetWorkspacesServiceListAvailableManagementCidrRangesHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('WorkspacesService.ListAvailableManagementCidrRanges'),
    }),
    json: ListAvailableManagementCidrRangesRequestSchema,
    response: ListAvailableManagementCidrRangesResultSchema,
  })

export const postXAmzTargetWorkspacesServiceMigrateWorkspaceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.MigrateWorkspace'),
  }),
  json: MigrateWorkspaceRequestSchema,
  response: MigrateWorkspaceResultSchema,
})

export const postXAmzTargetWorkspacesServiceModifyAccountHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.ModifyAccount'),
  }),
  json: ModifyAccountRequestSchema,
  response: ModifyAccountResultSchema,
})

export const postXAmzTargetWorkspacesServiceModifyCertificateBasedAuthPropertiesHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('WorkspacesService.ModifyCertificateBasedAuthProperties'),
    }),
    json: ModifyCertificateBasedAuthPropertiesRequestSchema,
    response: ModifyCertificateBasedAuthPropertiesResultSchema,
  })

export const postXAmzTargetWorkspacesServiceModifyClientPropertiesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.ModifyClientProperties'),
  }),
  json: ModifyClientPropertiesRequestSchema,
  response: ModifyClientPropertiesResultSchema,
})

export const postXAmzTargetWorkspacesServiceModifySamlPropertiesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.ModifySamlProperties'),
  }),
  json: ModifySamlPropertiesRequestSchema,
  response: ModifySamlPropertiesResultSchema,
})

export const postXAmzTargetWorkspacesServiceModifySelfservicePermissionsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.ModifySelfservicePermissions'),
  }),
  json: ModifySelfservicePermissionsRequestSchema,
  response: ModifySelfservicePermissionsResultSchema,
})

export const postXAmzTargetWorkspacesServiceModifyWorkspaceAccessPropertiesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.ModifyWorkspaceAccessProperties'),
  }),
  json: ModifyWorkspaceAccessPropertiesRequestSchema,
  response: ModifyWorkspaceAccessPropertiesResultSchema,
})

export const postXAmzTargetWorkspacesServiceModifyWorkspaceCreationPropertiesHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('WorkspacesService.ModifyWorkspaceCreationProperties'),
    }),
    json: ModifyWorkspaceCreationPropertiesRequestSchema,
    response: ModifyWorkspaceCreationPropertiesResultSchema,
  })

export const postXAmzTargetWorkspacesServiceModifyWorkspacePropertiesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.ModifyWorkspaceProperties'),
  }),
  json: ModifyWorkspacePropertiesRequestSchema,
  response: ModifyWorkspacePropertiesResultSchema,
})

export const postXAmzTargetWorkspacesServiceModifyWorkspaceStateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.ModifyWorkspaceState'),
  }),
  json: ModifyWorkspaceStateRequestSchema,
  response: ModifyWorkspaceStateResultSchema,
})

export const postXAmzTargetWorkspacesServiceRebootWorkspacesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.RebootWorkspaces'),
  }),
  json: RebootWorkspacesRequestSchema,
  response: RebootWorkspacesResultSchema,
})

export const postXAmzTargetWorkspacesServiceRebuildWorkspacesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.RebuildWorkspaces'),
  }),
  json: RebuildWorkspacesRequestSchema,
  response: RebuildWorkspacesResultSchema,
})

export const postXAmzTargetWorkspacesServiceRegisterWorkspaceDirectoryHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.RegisterWorkspaceDirectory'),
  }),
  json: RegisterWorkspaceDirectoryRequestSchema,
  response: RegisterWorkspaceDirectoryResultSchema,
})

export const postXAmzTargetWorkspacesServiceRestoreWorkspaceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.RestoreWorkspace'),
  }),
  json: RestoreWorkspaceRequestSchema,
  response: RestoreWorkspaceResultSchema,
})

export const postXAmzTargetWorkspacesServiceRevokeIpRulesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.RevokeIpRules'),
  }),
  json: RevokeIpRulesRequestSchema,
  response: RevokeIpRulesResultSchema,
})

export const postXAmzTargetWorkspacesServiceStartWorkspacesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.StartWorkspaces'),
  }),
  json: StartWorkspacesRequestSchema,
  response: StartWorkspacesResultSchema,
})

export const postXAmzTargetWorkspacesServiceStopWorkspacesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.StopWorkspaces'),
  }),
  json: StopWorkspacesRequestSchema,
  response: StopWorkspacesResultSchema,
})

export const postXAmzTargetWorkspacesServiceTerminateWorkspacesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.TerminateWorkspaces'),
  }),
  json: TerminateWorkspacesRequestSchema,
  response: TerminateWorkspacesResultSchema,
})

export const postXAmzTargetWorkspacesServiceUpdateConnectClientAddInHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.UpdateConnectClientAddIn'),
  }),
  json: UpdateConnectClientAddInRequestSchema,
  response: UpdateConnectClientAddInResultSchema,
})

export const postXAmzTargetWorkspacesServiceUpdateConnectionAliasPermissionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.UpdateConnectionAliasPermission'),
  }),
  json: UpdateConnectionAliasPermissionRequestSchema,
  response: UpdateConnectionAliasPermissionResultSchema,
})

export const postXAmzTargetWorkspacesServiceUpdateRulesOfIpGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.UpdateRulesOfIpGroup'),
  }),
  json: UpdateRulesOfIpGroupRequestSchema,
  response: UpdateRulesOfIpGroupResultSchema,
})

export const postXAmzTargetWorkspacesServiceUpdateWorkspaceBundleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.UpdateWorkspaceBundle'),
  }),
  json: UpdateWorkspaceBundleRequestSchema,
  response: UpdateWorkspaceBundleResultSchema,
})

export const postXAmzTargetWorkspacesServiceUpdateWorkspaceImagePermissionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('WorkspacesService.UpdateWorkspaceImagePermission'),
  }),
  json: UpdateWorkspaceImagePermissionRequestSchema,
  response: UpdateWorkspaceImagePermissionResultSchema,
})
