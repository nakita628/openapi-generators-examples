import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ConnectionIdentifierSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]+$/), v.minCodePoints(1), v.maxCodePoints(20)),
  v.metadata({ ref: 'ConnectionIdentifier' }),
)

export type ConnectionIdentifier = v.InferOutput<typeof ConnectionIdentifierSchema>

export const AssociateConnectionAliasResultSchema = v.pipe(
  v.partial(
    v.object({
      ConnectionIdentifier: v.intersect([
        ConnectionIdentifierSchema,
        v.pipe(
          v.any(),
          v.description(
            "The identifier of the connection alias association. You use the connection identifier in the DNS TXT record when you're configuring your DNS routing policies. ",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'AssociateConnectionAliasResult' }),
)

export type AssociateConnectionAliasResult = v.InferOutput<
  typeof AssociateConnectionAliasResultSchema
>

export const ConnectionAliasIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^wsca-[0-9a-z]{8,63}$/), v.minCodePoints(13), v.maxCodePoints(68)),
  v.metadata({ ref: 'ConnectionAliasId' }),
)

export type ConnectionAliasId = v.InferOutput<typeof ConnectionAliasIdSchema>

export const NonEmptyStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1)),
  v.metadata({ ref: 'NonEmptyString' }),
)

export type NonEmptyString = v.InferOutput<typeof NonEmptyStringSchema>

export const AssociateConnectionAliasRequestSchema = v.pipe(
  v.object({
    AliasId: v.intersect([
      ConnectionAliasIdSchema,
      v.pipe(v.any(), v.description('The identifier of the connection alias.')),
    ]),
    ResourceId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the directory to associate the connection alias with.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'AssociateConnectionAliasRequest' }),
)

export type AssociateConnectionAliasRequest = v.InferOutput<
  typeof AssociateConnectionAliasRequestSchema
>

export const ResourceAssociatedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceAssociatedException' }),
)

export type ResourceAssociatedException = v.InferOutput<typeof ResourceAssociatedExceptionSchema>

export const AccessDeniedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AccessDeniedException' }),
)

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const InvalidParameterValuesExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidParameterValuesException' }),
)

export type InvalidParameterValuesException = v.InferOutput<
  typeof InvalidParameterValuesExceptionSchema
>

export const InvalidResourceStateExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidResourceStateException' }),
)

export type InvalidResourceStateException = v.InferOutput<
  typeof InvalidResourceStateExceptionSchema
>

export const OperationNotSupportedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'OperationNotSupportedException' }),
)

export type OperationNotSupportedException = v.InferOutput<
  typeof OperationNotSupportedExceptionSchema
>

export const AssociateIpGroupsResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'AssociateIpGroupsResult' }),
)

export type AssociateIpGroupsResult = v.InferOutput<typeof AssociateIpGroupsResultSchema>

export const DirectoryIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^d-[0-9a-f]{8,63}$/), v.minCodePoints(10), v.maxCodePoints(65)),
  v.metadata({ ref: 'DirectoryId' }),
)

export type DirectoryId = v.InferOutput<typeof DirectoryIdSchema>

export const IpGroupIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/wsipg-[0-9a-z]{8,63}$/)),
  v.metadata({ ref: 'IpGroupId' }),
)

export type IpGroupId = v.InferOutput<typeof IpGroupIdSchema>

export const IpGroupIdListSchema = v.pipe(
  v.array(IpGroupIdSchema),
  v.metadata({ ref: 'IpGroupIdList' }),
)

export type IpGroupIdList = v.InferOutput<typeof IpGroupIdListSchema>

export const AssociateIpGroupsRequestSchema = v.pipe(
  v.object({
    DirectoryId: v.intersect([
      DirectoryIdSchema,
      v.pipe(v.any(), v.description('The identifier of the directory.')),
    ]),
    GroupIds: v.intersect([
      IpGroupIdListSchema,
      v.pipe(v.any(), v.description('The identifiers of one or more IP access control groups.')),
    ]),
  }),
  v.metadata({ ref: 'AssociateIpGroupsRequest' }),
)

export type AssociateIpGroupsRequest = v.InferOutput<typeof AssociateIpGroupsRequestSchema>

export const ResourceLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceLimitExceededException' }),
)

export type ResourceLimitExceededException = v.InferOutput<
  typeof ResourceLimitExceededExceptionSchema
>

export const AuthorizeIpRulesResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'AuthorizeIpRulesResult' }),
)

export type AuthorizeIpRulesResult = v.InferOutput<typeof AuthorizeIpRulesResultSchema>

export const IpRuleSchema = v.pipe(v.string(), v.metadata({ ref: 'IpRule' }))

export type IpRule = v.InferOutput<typeof IpRuleSchema>

export const IpRuleDescSchema = v.pipe(v.string(), v.metadata({ ref: 'IpRuleDesc' }))

export type IpRuleDesc = v.InferOutput<typeof IpRuleDescSchema>

export const IpRuleItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ipRule: v.intersect([
          IpRuleSchema,
          v.pipe(v.any(), v.description('The IP address range, in CIDR notation.')),
        ]),
        ruleDesc: v.intersect([
          IpRuleDescSchema,
          v.pipe(v.any(), v.description('The description.')),
        ]),
      }),
    ),
    v.description('Describes a rule for an IP access control group.'),
  ),
  v.metadata({ ref: 'IpRuleItem' }),
)

export type IpRuleItem = v.InferOutput<typeof IpRuleItemSchema>

export const IpRuleListSchema = v.pipe(v.array(IpRuleItemSchema), v.metadata({ ref: 'IpRuleList' }))

export type IpRuleList = v.InferOutput<typeof IpRuleListSchema>

export const AuthorizeIpRulesRequestSchema = v.pipe(
  v.object({
    GroupId: v.intersect([
      IpGroupIdSchema,
      v.pipe(v.any(), v.description('The identifier of the group.')),
    ]),
    UserRules: v.intersect([
      IpRuleListSchema,
      v.pipe(v.any(), v.description('The rules to add to the group.')),
    ]),
  }),
  v.metadata({ ref: 'AuthorizeIpRulesRequest' }),
)

export type AuthorizeIpRulesRequest = v.InferOutput<typeof AuthorizeIpRulesRequestSchema>

export const WorkspaceImageIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/wsi-[0-9a-z]{9,63}$/)),
  v.metadata({ ref: 'WorkspaceImageId' }),
)

export type WorkspaceImageId = v.InferOutput<typeof WorkspaceImageIdSchema>

export const CopyWorkspaceImageResultSchema = v.pipe(
  v.partial(
    v.object({
      ImageId: v.intersect([
        WorkspaceImageIdSchema,
        v.pipe(v.any(), v.description('The identifier of the image.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CopyWorkspaceImageResult' }),
)

export type CopyWorkspaceImageResult = v.InferOutput<typeof CopyWorkspaceImageResultSchema>

export const WorkspaceImageNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_.\/()\\-]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'WorkspaceImageName' }),
)

export type WorkspaceImageName = v.InferOutput<typeof WorkspaceImageNameSchema>

export const WorkspaceImageDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_.\/() -]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'WorkspaceImageDescription' }),
)

export type WorkspaceImageDescription = v.InferOutput<typeof WorkspaceImageDescriptionSchema>

export const RegionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[-0-9a-z]{1,31}$/), v.minCodePoints(1), v.maxCodePoints(31)),
  v.metadata({ ref: 'Region' }),
)

export type Region = v.InferOutput<typeof RegionSchema>

export const TagKeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(127)),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(255)),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.pipe(
    v.object({
      Key: v.intersect([TagKeySchema, v.pipe(v.any(), v.description('The key of the tag.'))]),
      Value: v.optional(
        v.intersect([TagValueSchema, v.pipe(v.any(), v.description('The value of the tag.'))]),
      ),
    }),
    v.description('Describes a tag.'),
  ),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.pipe(v.array(TagSchema), v.metadata({ ref: 'TagList' }))

export type TagList = v.InferOutput<typeof TagListSchema>

export const CopyWorkspaceImageRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      WorkspaceImageNameSchema,
      v.pipe(v.any(), v.description('The name of the image.')),
    ]),
    Description: v.optional(
      v.intersect([
        WorkspaceImageDescriptionSchema,
        v.pipe(v.any(), v.description('A description of the image.')),
      ]),
    ),
    SourceImageId: v.intersect([
      WorkspaceImageIdSchema,
      v.pipe(v.any(), v.description('The identifier of the source image.')),
    ]),
    SourceRegion: v.intersect([
      RegionSchema,
      v.pipe(v.any(), v.description('The identifier of the source Region.')),
    ]),
    Tags: v.optional(
      v.intersect([TagListSchema, v.pipe(v.any(), v.description('The tags for the image.'))]),
    ),
  }),
  v.metadata({ ref: 'CopyWorkspaceImageRequest' }),
)

export type CopyWorkspaceImageRequest = v.InferOutput<typeof CopyWorkspaceImageRequestSchema>

export const ResourceAlreadyExistsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceAlreadyExistsException' }),
)

export type ResourceAlreadyExistsException = v.InferOutput<
  typeof ResourceAlreadyExistsExceptionSchema
>

export const ResourceUnavailableExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceUnavailableException' }),
)

export type ResourceUnavailableException = v.InferOutput<typeof ResourceUnavailableExceptionSchema>

export const AmazonUuidSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/),
    v.codePoints(36),
  ),
  v.metadata({ ref: 'AmazonUuid' }),
)

export type AmazonUuid = v.InferOutput<typeof AmazonUuidSchema>

export const CreateConnectClientAddInResultSchema = v.pipe(
  v.partial(
    v.object({
      AddInId: v.intersect([
        AmazonUuidSchema,
        v.pipe(v.any(), v.description('The client add-in identifier.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateConnectClientAddInResult' }),
)

export type CreateConnectClientAddInResult = v.InferOutput<
  typeof CreateConnectClientAddInResultSchema
>

export const AddInNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'AddInName' }),
)

export type AddInName = v.InferOutput<typeof AddInNameSchema>

export const AddInUrlSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(http|https)\:\/\/\S+/), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'AddInUrl' }),
)

export type AddInUrl = v.InferOutput<typeof AddInUrlSchema>

export const CreateConnectClientAddInRequestSchema = v.pipe(
  v.object({
    ResourceId: v.intersect([
      DirectoryIdSchema,
      v.pipe(
        v.any(),
        v.description('The directory identifier for which to configure the client add-in.'),
      ),
    ]),
    Name: v.intersect([
      AddInNameSchema,
      v.pipe(v.any(), v.description('The name of the client add-in.')),
    ]),
    URL: v.intersect([
      AddInUrlSchema,
      v.pipe(v.any(), v.description('The endpoint URL of the Amazon Connect client add-in.')),
    ]),
  }),
  v.metadata({ ref: 'CreateConnectClientAddInRequest' }),
)

export type CreateConnectClientAddInRequest = v.InferOutput<
  typeof CreateConnectClientAddInRequestSchema
>

export const ResourceCreationFailedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceCreationFailedException' }),
)

export type ResourceCreationFailedException = v.InferOutput<
  typeof ResourceCreationFailedExceptionSchema
>

export const CreateConnectionAliasResultSchema = v.pipe(
  v.partial(
    v.object({
      AliasId: v.intersect([
        ConnectionAliasIdSchema,
        v.pipe(v.any(), v.description('The identifier of the connection alias.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateConnectionAliasResult' }),
)

export type CreateConnectionAliasResult = v.InferOutput<typeof CreateConnectionAliasResultSchema>

export const ConnectionStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[.0-9a-zA-Z\-]{1,255}$/), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'ConnectionString' }),
)

export type ConnectionString = v.InferOutput<typeof ConnectionStringSchema>

export const CreateConnectionAliasRequestSchema = v.pipe(
  v.object({
    ConnectionString: v.intersect([
      ConnectionStringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A connection string in the form of a fully qualified domain name (FQDN), such as <code>www.example.com</code>.</p> <important> <p>After you create a connection string, it is always associated to your Amazon Web Services account. You cannot recreate the same connection string with a different account, even if you delete all instances of it from the original account. The connection string is globally reserved for your account.</p> </important>',
        ),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The tags to associate with the connection alias.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateConnectionAliasRequest' }),
)

export type CreateConnectionAliasRequest = v.InferOutput<typeof CreateConnectionAliasRequestSchema>

export const CreateIpGroupResultSchema = v.pipe(
  v.partial(
    v.object({
      GroupId: v.intersect([
        IpGroupIdSchema,
        v.pipe(v.any(), v.description('The identifier of the group.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateIpGroupResult' }),
)

export type CreateIpGroupResult = v.InferOutput<typeof CreateIpGroupResultSchema>

export const IpGroupNameSchema = v.pipe(v.string(), v.metadata({ ref: 'IpGroupName' }))

export type IpGroupName = v.InferOutput<typeof IpGroupNameSchema>

export const IpGroupDescSchema = v.pipe(v.string(), v.metadata({ ref: 'IpGroupDesc' }))

export type IpGroupDesc = v.InferOutput<typeof IpGroupDescSchema>

export const CreateIpGroupRequestSchema = v.pipe(
  v.object({
    GroupName: v.intersect([
      IpGroupNameSchema,
      v.pipe(v.any(), v.description('The name of the group.')),
    ]),
    GroupDesc: v.optional(
      v.intersect([
        IpGroupDescSchema,
        v.pipe(v.any(), v.description('The description of the group.')),
      ]),
    ),
    UserRules: v.optional(
      v.intersect([
        IpRuleListSchema,
        v.pipe(v.any(), v.description('The rules to add to the group.')),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description('The tags. Each WorkSpaces resource can have a maximum of 50 tags.'),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateIpGroupRequest' }),
)

export type CreateIpGroupRequest = v.InferOutput<typeof CreateIpGroupRequestSchema>

export const WorkspaceIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^ws-[0-9a-z]{8,63}$/)),
  v.metadata({ ref: 'WorkspaceId' }),
)

export type WorkspaceId = v.InferOutput<typeof WorkspaceIdSchema>

export const VolumeEncryptionKeySchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'VolumeEncryptionKey' }),
)

export type VolumeEncryptionKey = v.InferOutput<typeof VolumeEncryptionKeySchema>

export const StandbyWorkspaceSchema = v.pipe(
  v.pipe(
    v.object({
      PrimaryWorkspaceId: v.intersect([
        WorkspaceIdSchema,
        v.pipe(v.any(), v.description('The identifier of the standby WorkSpace.')),
      ]),
      VolumeEncryptionKey: v.optional(
        v.intersect([
          VolumeEncryptionKeySchema,
          v.pipe(v.any(), v.description('The volume encryption key of the standby WorkSpace.')),
        ]),
      ),
      DirectoryId: v.intersect([
        DirectoryIdSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the directory for the standby WorkSpace.'),
        ),
      ]),
      Tags: v.optional(
        v.intersect([
          TagListSchema,
          v.pipe(v.any(), v.description('The tags associated with the standby WorkSpace.')),
        ]),
      ),
    }),
    v.description('Describes a standby WorkSpace.'),
  ),
  v.metadata({ ref: 'StandbyWorkspace' }),
)

export type StandbyWorkspace = v.InferOutput<typeof StandbyWorkspaceSchema>

export const WorkspaceErrorCodeSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'WorkspaceErrorCode' }),
)

export type WorkspaceErrorCode = v.InferOutput<typeof WorkspaceErrorCodeSchema>

export const DescriptionSchema = v.pipe(v.string(), v.metadata({ ref: 'Description' }))

export type Description = v.InferOutput<typeof DescriptionSchema>

export const FailedCreateStandbyWorkspacesRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        StandbyWorkspaceRequest: v.intersect([
          StandbyWorkspaceSchema,
          v.pipe(
            v.any(),
            v.description('Information about the standby WorkSpace that could not be created.'),
          ),
        ]),
        ErrorCode: v.intersect([
          WorkspaceErrorCodeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The error code that is returned if the standby WorkSpace could not be created.',
            ),
          ),
        ]),
        ErrorMessage: v.intersect([
          DescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The text of the error message that is returned if the standby WorkSpace could not be created.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Describes the standby WorkSpace that could not be created.'),
  ),
  v.metadata({ ref: 'FailedCreateStandbyWorkspacesRequest' }),
)

export type FailedCreateStandbyWorkspacesRequest = v.InferOutput<
  typeof FailedCreateStandbyWorkspacesRequestSchema
>

export const FailedCreateStandbyWorkspacesRequestListSchema = v.pipe(
  v.array(FailedCreateStandbyWorkspacesRequestSchema),
  v.metadata({ ref: 'FailedCreateStandbyWorkspacesRequestList' }),
)

export type FailedCreateStandbyWorkspacesRequestList = v.InferOutput<
  typeof FailedCreateStandbyWorkspacesRequestListSchema
>

export const UserNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(63)),
  v.metadata({ ref: 'UserName' }),
)

export type UserName = v.InferOutput<typeof UserNameSchema>

export const WorkspaceStateSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'WorkspaceState' }),
)

export type WorkspaceState = v.InferOutput<typeof WorkspaceStateSchema>

export const PendingCreateStandbyWorkspacesRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        UserName: v.intersect([
          UserNameSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Describes the standby WorkSpace that was created.</p> <p>Because this operation is asynchronous, the identifier returned is not immediately available for use with other operations. For example, if you call <a href="https://docs.aws.amazon.com/workspaces/latest/api/API_DescribeWorkspaces.html"> DescribeWorkspaces</a> before the WorkSpace is created, the information returned can be incomplete. </p>',
            ),
          ),
        ]),
        DirectoryId: v.intersect([
          DirectoryIdSchema,
          v.pipe(
            v.any(),
            v.description('The identifier of the directory for the standby WorkSpace.'),
          ),
        ]),
        State: v.intersect([
          WorkspaceStateSchema,
          v.pipe(v.any(), v.description('The operational state of the standby WorkSpace.')),
        ]),
        WorkspaceId: v.intersect([
          WorkspaceIdSchema,
          v.pipe(v.any(), v.description('The identifier of the standby WorkSpace.')),
        ]),
      }),
    ),
    v.description('Information about the standby WorkSpace.'),
  ),
  v.metadata({ ref: 'PendingCreateStandbyWorkspacesRequest' }),
)

export type PendingCreateStandbyWorkspacesRequest = v.InferOutput<
  typeof PendingCreateStandbyWorkspacesRequestSchema
>

export const PendingCreateStandbyWorkspacesRequestListSchema = v.pipe(
  v.array(PendingCreateStandbyWorkspacesRequestSchema),
  v.metadata({ ref: 'PendingCreateStandbyWorkspacesRequestList' }),
)

export type PendingCreateStandbyWorkspacesRequestList = v.InferOutput<
  typeof PendingCreateStandbyWorkspacesRequestListSchema
>

export const CreateStandbyWorkspacesResultSchema = v.pipe(
  v.partial(
    v.object({
      FailedStandbyRequests: v.intersect([
        FailedCreateStandbyWorkspacesRequestListSchema,
        v.pipe(
          v.any(),
          v.description('Information about the standby WorkSpace that could not be created. '),
        ),
      ]),
      PendingStandbyRequests: v.intersect([
        PendingCreateStandbyWorkspacesRequestListSchema,
        v.pipe(v.any(), v.description('Information about the standby WorkSpace that was created.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateStandbyWorkspacesResult' }),
)

export type CreateStandbyWorkspacesResult = v.InferOutput<
  typeof CreateStandbyWorkspacesResultSchema
>

export const StandbyWorkspacesListSchema = v.pipe(
  v.array(StandbyWorkspaceSchema),
  v.metadata({ ref: 'StandbyWorkspacesList' }),
)

export type StandbyWorkspacesList = v.InferOutput<typeof StandbyWorkspacesListSchema>

export const CreateStandbyWorkspacesRequestSchema = v.pipe(
  v.object({
    PrimaryRegion: v.intersect([
      RegionSchema,
      v.pipe(v.any(), v.description('The Region of the primary WorkSpace.')),
    ]),
    StandbyWorkspaces: v.intersect([
      StandbyWorkspacesListSchema,
      v.pipe(v.any(), v.description('Information about the standby WorkSpace to be created.')),
    ]),
  }),
  v.metadata({ ref: 'CreateStandbyWorkspacesRequest' }),
)

export type CreateStandbyWorkspacesRequest = v.InferOutput<
  typeof CreateStandbyWorkspacesRequestSchema
>

export const CreateTagsResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'CreateTagsResult' }),
)

export type CreateTagsResult = v.InferOutput<typeof CreateTagsResultSchema>

export const CreateTagsRequestSchema = v.pipe(
  v.object({
    ResourceId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the WorkSpaces resource. The supported resource types are WorkSpaces, registered directories, images, custom bundles, IP access control groups, and connection aliases.',
        ),
      ),
    ]),
    Tags: v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description('The tags. Each WorkSpaces resource can have a maximum of 50 tags.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateTagsRequest' }),
)

export type CreateTagsRequest = v.InferOutput<typeof CreateTagsRequestSchema>

export const CreateUpdatedWorkspaceImageResultSchema = v.pipe(
  v.partial(
    v.object({
      ImageId: v.intersect([
        WorkspaceImageIdSchema,
        v.pipe(v.any(), v.description('The identifier of the new updated WorkSpace image.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateUpdatedWorkspaceImageResult' }),
)

export type CreateUpdatedWorkspaceImageResult = v.InferOutput<
  typeof CreateUpdatedWorkspaceImageResultSchema
>

export const CreateUpdatedWorkspaceImageRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      WorkspaceImageNameSchema,
      v.pipe(v.any(), v.description('The name of the new updated WorkSpace image.')),
    ]),
    Description: v.intersect([
      WorkspaceImageDescriptionSchema,
      v.pipe(
        v.any(),
        v.description('A description of whether updates for the WorkSpace image are available.'),
      ),
    ]),
    SourceImageId: v.intersect([
      WorkspaceImageIdSchema,
      v.pipe(v.any(), v.description('The identifier of the source WorkSpace image.')),
    ]),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The tags that you want to add to the new updated WorkSpace image.</p> <note> <p>To add tags at the same time when you're creating the updated image, you must create an IAM policy that grants your IAM user permissions to use <code>workspaces:CreateTags</code>. </p> </note>",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateUpdatedWorkspaceImageRequest' }),
)

export type CreateUpdatedWorkspaceImageRequest = v.InferOutput<
  typeof CreateUpdatedWorkspaceImageRequestSchema
>

export const BundleIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^wsb-[0-9a-z]{8,63}$/)),
  v.metadata({ ref: 'BundleId' }),
)

export type BundleId = v.InferOutput<typeof BundleIdSchema>

export const BundleOwnerSchema = v.pipe(v.string(), v.metadata({ ref: 'BundleOwner' }))

export type BundleOwner = v.InferOutput<typeof BundleOwnerSchema>

export const RootStorageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Capacity: v.intersect([
          NonEmptyStringSchema,
          v.pipe(v.any(), v.description('The size of the root volume.')),
        ]),
      }),
    ),
    v.description('Describes the root volume for a WorkSpace bundle.'),
  ),
  v.metadata({ ref: 'RootStorage' }),
)

export type RootStorage = v.InferOutput<typeof RootStorageSchema>

export const UserStorageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Capacity: v.intersect([
          NonEmptyStringSchema,
          v.pipe(v.any(), v.description('The size of the user volume.')),
        ]),
      }),
    ),
    v.description('Describes the user volume for a WorkSpace bundle.'),
  ),
  v.metadata({ ref: 'UserStorage' }),
)

export type UserStorage = v.InferOutput<typeof UserStorageSchema>

export const ComputeSchema = v.pipe(
  v.picklist([
    'VALUE',
    'STANDARD',
    'PERFORMANCE',
    'POWER',
    'GRAPHICS',
    'POWERPRO',
    'GRAPHICSPRO',
    'GRAPHICS_G4DN',
    'GRAPHICSPRO_G4DN',
  ]),
  v.metadata({ ref: 'Compute' }),
)

export type Compute = v.InferOutput<typeof ComputeSchema>

export const ComputeTypeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([ComputeSchema, v.pipe(v.any(), v.description('The compute type.'))]),
      }),
    ),
    v.description('Describes the compute type of the bundle.'),
  ),
  v.metadata({ ref: 'ComputeType' }),
)

export type ComputeType = v.InferOutput<typeof ComputeTypeSchema>

export const TimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'Timestamp' }),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const WorkspaceBundleStateSchema = v.pipe(
  v.picklist(['AVAILABLE', 'PENDING', 'ERROR']),
  v.metadata({ ref: 'WorkspaceBundleState' }),
)

export type WorkspaceBundleState = v.InferOutput<typeof WorkspaceBundleStateSchema>

export const BundleTypeSchema = v.pipe(
  v.picklist(['REGULAR', 'STANDBY']),
  v.metadata({ ref: 'BundleType' }),
)

export type BundleType = v.InferOutput<typeof BundleTypeSchema>

export const WorkspaceBundleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        BundleId: v.intersect([
          BundleIdSchema,
          v.pipe(v.any(), v.description('The identifier of the bundle.')),
        ]),
        Name: v.intersect([
          NonEmptyStringSchema,
          v.pipe(v.any(), v.description('The name of the bundle.')),
        ]),
        Owner: v.intersect([
          BundleOwnerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The owner of the bundle. This is the account identifier of the owner, or <code>AMAZON</code> if the bundle is provided by Amazon Web Services.',
            ),
          ),
        ]),
        Description: v.intersect([
          DescriptionSchema,
          v.pipe(v.any(), v.description('The description of the bundle.')),
        ]),
        ImageId: v.intersect([
          WorkspaceImageIdSchema,
          v.pipe(
            v.any(),
            v.description('The identifier of the image that was used to create the bundle.'),
          ),
        ]),
        RootStorage: v.intersect([
          RootStorageSchema,
          v.pipe(v.any(), v.description('The size of the root volume.')),
        ]),
        UserStorage: v.intersect([
          UserStorageSchema,
          v.pipe(v.any(), v.description('The size of the user volume.')),
        ]),
        ComputeType: v.intersect([
          ComputeTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The compute type of the bundle. For more information, see <a href="http://aws.amazon.com/workspaces/details/#Amazon_WorkSpaces_Bundles">Amazon WorkSpaces Bundles</a>.',
            ),
          ),
        ]),
        LastUpdatedTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The last time that the bundle was updated.')),
        ]),
        CreationTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time when the bundle was created.')),
        ]),
        State: v.intersect([
          WorkspaceBundleStateSchema,
          v.pipe(v.any(), v.description('The state of the WorkSpace bundle.')),
        ]),
        BundleType: v.intersect([
          BundleTypeSchema,
          v.pipe(v.any(), v.description('The type of WorkSpace bundle.')),
        ]),
      }),
    ),
    v.description('Describes a WorkSpace bundle.'),
  ),
  v.metadata({ ref: 'WorkspaceBundle' }),
)

export type WorkspaceBundle = v.InferOutput<typeof WorkspaceBundleSchema>

export const CreateWorkspaceBundleResultSchema = v.pipe(
  v.partial(v.object({ WorkspaceBundle: WorkspaceBundleSchema })),
  v.metadata({ ref: 'CreateWorkspaceBundleResult' }),
)

export type CreateWorkspaceBundleResult = v.InferOutput<typeof CreateWorkspaceBundleResultSchema>

export const WorkspaceBundleNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_.\/()\\-]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'WorkspaceBundleName' }),
)

export type WorkspaceBundleName = v.InferOutput<typeof WorkspaceBundleNameSchema>

export const WorkspaceBundleDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_.\/() -]+$/), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'WorkspaceBundleDescription' }),
)

export type WorkspaceBundleDescription = v.InferOutput<typeof WorkspaceBundleDescriptionSchema>

export const CreateWorkspaceBundleRequestSchema = v.pipe(
  v.object({
    BundleName: v.intersect([
      WorkspaceBundleNameSchema,
      v.pipe(v.any(), v.description('The name of the bundle.')),
    ]),
    BundleDescription: v.intersect([
      WorkspaceBundleDescriptionSchema,
      v.pipe(v.any(), v.description('The description of the bundle.')),
    ]),
    ImageId: v.intersect([
      WorkspaceImageIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the image that is used to create the bundle.'),
      ),
    ]),
    ComputeType: ComputeTypeSchema,
    UserStorage: UserStorageSchema,
    RootStorage: v.optional(RootStorageSchema),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The tags associated with the bundle.</p> <note> <p>To add tags at the same time when you're creating the bundle, you must create an IAM policy that grants your IAM user permissions to use <code>workspaces:CreateTags</code>. </p> </note>",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateWorkspaceBundleRequest' }),
)

export type CreateWorkspaceBundleRequest = v.InferOutput<typeof CreateWorkspaceBundleRequestSchema>

export const OperatingSystemTypeSchema = v.pipe(
  v.picklist(['WINDOWS', 'LINUX']),
  v.metadata({ ref: 'OperatingSystemType' }),
)

export type OperatingSystemType = v.InferOutput<typeof OperatingSystemTypeSchema>

export const OperatingSystemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Type: v.intersect([
          OperatingSystemTypeSchema,
          v.pipe(v.any(), v.description('The operating system.')),
        ]),
      }),
    ),
    v.description('The operating system that the image is running.'),
  ),
  v.metadata({ ref: 'OperatingSystem' }),
)

export type OperatingSystem = v.InferOutput<typeof OperatingSystemSchema>

export const WorkspaceImageStateSchema = v.pipe(
  v.picklist(['AVAILABLE', 'PENDING', 'ERROR']),
  v.metadata({ ref: 'WorkspaceImageState' }),
)

export type WorkspaceImageState = v.InferOutput<typeof WorkspaceImageStateSchema>

export const WorkspaceImageRequiredTenancySchema = v.pipe(
  v.picklist(['DEFAULT', 'DEDICATED']),
  v.metadata({ ref: 'WorkspaceImageRequiredTenancy' }),
)

export type WorkspaceImageRequiredTenancy = v.InferOutput<
  typeof WorkspaceImageRequiredTenancySchema
>

export const AwsAccountSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d{12}$/)),
  v.metadata({ ref: 'AwsAccount' }),
)

export type AwsAccount = v.InferOutput<typeof AwsAccountSchema>

export const CreateWorkspaceImageResultSchema = v.pipe(
  v.partial(
    v.object({
      ImageId: v.intersect([
        WorkspaceImageIdSchema,
        v.pipe(v.any(), v.description('The identifier of the new WorkSpace image.')),
      ]),
      Name: v.intersect([
        WorkspaceImageNameSchema,
        v.pipe(v.any(), v.description('The name of the image.')),
      ]),
      Description: v.intersect([
        WorkspaceImageDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the image.')),
      ]),
      OperatingSystem: v.intersect([
        OperatingSystemSchema,
        v.pipe(v.any(), v.description('The operating system that the image is running.')),
      ]),
      State: v.intersect([
        WorkspaceImageStateSchema,
        v.pipe(v.any(), v.description('The availability status of the image.')),
      ]),
      RequiredTenancy: v.intersect([
        WorkspaceImageRequiredTenancySchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the image is running on dedicated hardware. When Bring Your Own License (BYOL) is enabled, this value is set to DEDICATED. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/byol-windows-images.htm"> Bring Your Own Windows Desktop Images.</a>.',
          ),
        ),
      ]),
      Created: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date when the image was created.')),
      ]),
      OwnerAccountId: v.intersect([
        AwsAccountSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the Amazon Web Services account that owns the image.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateWorkspaceImageResult' }),
)

export type CreateWorkspaceImageResult = v.InferOutput<typeof CreateWorkspaceImageResultSchema>

export const CreateWorkspaceImageRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      WorkspaceImageNameSchema,
      v.pipe(v.any(), v.description('The name of the new WorkSpace image.')),
    ]),
    Description: v.intersect([
      WorkspaceImageDescriptionSchema,
      v.pipe(v.any(), v.description('The description of the new WorkSpace image.')),
    ]),
    WorkspaceId: v.intersect([
      WorkspaceIdSchema,
      v.pipe(v.any(), v.description('The identifier of the source WorkSpace')),
    ]),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            "The tags that you want to add to the new WorkSpace image. To add tags when you're creating the image, you must create an IAM policy that grants your IAM user permission to use <code>workspaces:CreateTags</code>.",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateWorkspaceImageRequest' }),
)

export type CreateWorkspaceImageRequest = v.InferOutput<typeof CreateWorkspaceImageRequestSchema>

export const BooleanObjectSchema = v.pipe(v.boolean(), v.metadata({ ref: 'BooleanObject' }))

export type BooleanObject = v.InferOutput<typeof BooleanObjectSchema>

export const RunningModeSchema = v.pipe(
  v.picklist(['AUTO_STOP', 'ALWAYS_ON', 'MANUAL']),
  v.metadata({ ref: 'RunningMode' }),
)

export type RunningMode = v.InferOutput<typeof RunningModeSchema>

export const RunningModeAutoStopTimeoutInMinutesSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'RunningModeAutoStopTimeoutInMinutes' }),
)

export type RunningModeAutoStopTimeoutInMinutes = v.InferOutput<
  typeof RunningModeAutoStopTimeoutInMinutesSchema
>

export const RootVolumeSizeGibSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'RootVolumeSizeGib' }),
)

export type RootVolumeSizeGib = v.InferOutput<typeof RootVolumeSizeGibSchema>

export const UserVolumeSizeGibSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'UserVolumeSizeGib' }),
)

export type UserVolumeSizeGib = v.InferOutput<typeof UserVolumeSizeGibSchema>

export const ProtocolSchema = v.pipe(v.picklist(['PCOIP', 'WSP']), v.metadata({ ref: 'Protocol' }))

export type Protocol = v.InferOutput<typeof ProtocolSchema>

export const ProtocolListSchema = v.pipe(
  v.array(ProtocolSchema),
  v.metadata({ ref: 'ProtocolList' }),
)

export type ProtocolList = v.InferOutput<typeof ProtocolListSchema>

export const WorkspacePropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RunningMode: v.intersect([
          RunningModeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The running mode. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/running-mode.html">Manage the WorkSpace Running Mode</a>.</p> <note> <p>The <code>MANUAL</code> value is only supported by Amazon WorkSpaces Core. Contact your account team to be allow-listed to use this value. For more information, see <a href="http://aws.amazon.com/workspaces/core/">Amazon WorkSpaces Core</a>.</p> </note>',
            ),
          ),
        ]),
        RunningModeAutoStopTimeoutInMinutes: v.intersect([
          RunningModeAutoStopTimeoutInMinutesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time after a user logs off when WorkSpaces are automatically stopped. Configured in 60-minute intervals.',
            ),
          ),
        ]),
        RootVolumeSizeGib: v.intersect([
          RootVolumeSizeGibSchema,
          v.pipe(
            v.any(),
            v.description(
              'The size of the root volume. For important information about how to modify the size of the root and user volumes, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/modify-workspaces.html">Modify a WorkSpace</a>.',
            ),
          ),
        ]),
        UserVolumeSizeGib: v.intersect([
          UserVolumeSizeGibSchema,
          v.pipe(
            v.any(),
            v.description(
              'The size of the user storage. For important information about how to modify the size of the root and user volumes, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/modify-workspaces.html">Modify a WorkSpace</a>.',
            ),
          ),
        ]),
        ComputeTypeName: v.intersect([
          ComputeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The compute type. For more information, see <a href="http://aws.amazon.com/workspaces/details/#Amazon_WorkSpaces_Bundles">Amazon WorkSpaces Bundles</a>.',
            ),
          ),
        ]),
        Protocols: v.intersect([
          ProtocolListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The protocol. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/amazon-workspaces-protocols.html"> Protocols for Amazon WorkSpaces</a>.</p> <note> <ul> <li> <p>Only available for WorkSpaces created with PCoIP bundles.</p> </li> <li> <p>The <code>Protocols</code> property is case sensitive. Ensure you use <code>PCOIP</code> or <code>WSP</code>.</p> </li> <li> <p>Unavailable for Windows 7 WorkSpaces and WorkSpaces using GPU-based bundles (Graphics, GraphicsPro, Graphics.g4dn, and GraphicsPro.g4dn).</p> </li> </ul> </note>',
            ),
          ),
        ]),
      }),
    ),
    v.description('Describes a WorkSpace.'),
  ),
  v.metadata({ ref: 'WorkspaceProperties' }),
)

export type WorkspaceProperties = v.InferOutput<typeof WorkspacePropertiesSchema>

export const WorkspaceRequestSchema = v.pipe(
  v.pipe(
    v.object({
      DirectoryId: v.intersect([
        DirectoryIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the Directory Service directory for the WorkSpace. You can use <a>DescribeWorkspaceDirectories</a> to list the available directories.',
          ),
        ),
      ]),
      UserName: v.intersect([
        UserNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The user name of the user for the WorkSpace. This user name must exist in the Directory Service directory for the WorkSpace.',
          ),
        ),
      ]),
      BundleId: v.intersect([
        BundleIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the bundle for the WorkSpace. You can use <a>DescribeWorkspaceBundles</a> to list the available bundles.',
          ),
        ),
      ]),
      VolumeEncryptionKey: v.optional(
        v.intersect([
          VolumeEncryptionKeySchema,
          v.pipe(
            v.any(),
            v.description(
              'The symmetric KMS key used to encrypt data stored on your WorkSpace. Amazon WorkSpaces does not support asymmetric KMS keys.',
            ),
          ),
        ]),
      ),
      UserVolumeEncryptionEnabled: v.optional(
        v.intersect([
          BooleanObjectSchema,
          v.pipe(
            v.any(),
            v.description('Indicates whether the data stored on the user volume is encrypted.'),
          ),
        ]),
      ),
      RootVolumeEncryptionEnabled: v.optional(
        v.intersect([
          BooleanObjectSchema,
          v.pipe(
            v.any(),
            v.description('Indicates whether the data stored on the root volume is encrypted.'),
          ),
        ]),
      ),
      WorkspaceProperties: v.optional(
        v.intersect([
          WorkspacePropertiesSchema,
          v.pipe(v.any(), v.description('The WorkSpace properties.')),
        ]),
      ),
      Tags: v.optional(
        v.intersect([TagListSchema, v.pipe(v.any(), v.description('The tags for the WorkSpace.'))]),
      ),
    }),
    v.description('Describes the information used to create a WorkSpace.'),
  ),
  v.metadata({ ref: 'WorkspaceRequest' }),
)

export type WorkspaceRequest = v.InferOutput<typeof WorkspaceRequestSchema>

export const ErrorTypeSchema = v.pipe(v.string(), v.metadata({ ref: 'ErrorType' }))

export type ErrorType = v.InferOutput<typeof ErrorTypeSchema>

export const FailedCreateWorkspaceRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        WorkspaceRequest: v.intersect([
          WorkspaceRequestSchema,
          v.pipe(v.any(), v.description('Information about the WorkSpace.')),
        ]),
        ErrorCode: v.intersect([
          ErrorTypeSchema,
          v.pipe(
            v.any(),
            v.description('The error code that is returned if the WorkSpace cannot be created.'),
          ),
        ]),
        ErrorMessage: v.intersect([
          DescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The text of the error message that is returned if the WorkSpace cannot be created.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Describes a WorkSpace that cannot be created.'),
  ),
  v.metadata({ ref: 'FailedCreateWorkspaceRequest' }),
)

export type FailedCreateWorkspaceRequest = v.InferOutput<typeof FailedCreateWorkspaceRequestSchema>

export const FailedCreateWorkspaceRequestsSchema = v.pipe(
  v.array(FailedCreateWorkspaceRequestSchema),
  v.metadata({ ref: 'FailedCreateWorkspaceRequests' }),
)

export type FailedCreateWorkspaceRequests = v.InferOutput<
  typeof FailedCreateWorkspaceRequestsSchema
>

export const IpAddressSchema = v.pipe(v.string(), v.metadata({ ref: 'IpAddress' }))

export type IpAddress = v.InferOutput<typeof IpAddressSchema>

export const SubnetIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^(subnet-([0-9a-f]{8}|[0-9a-f]{17}))$/),
    v.minCodePoints(15),
    v.maxCodePoints(24),
  ),
  v.metadata({ ref: 'SubnetId' }),
)

export type SubnetId = v.InferOutput<typeof SubnetIdSchema>

export const ComputerNameSchema = v.pipe(v.string(), v.metadata({ ref: 'ComputerName' }))

export type ComputerName = v.InferOutput<typeof ComputerNameSchema>

export const ModificationResourceEnumSchema = v.pipe(
  v.picklist(['ROOT_VOLUME', 'USER_VOLUME', 'COMPUTE_TYPE']),
  v.metadata({ ref: 'ModificationResourceEnum' }),
)

export type ModificationResourceEnum = v.InferOutput<typeof ModificationResourceEnumSchema>

export const ModificationStateEnumSchema = v.pipe(
  v.picklist(['UPDATE_INITIATED', 'UPDATE_IN_PROGRESS']),
  v.metadata({ ref: 'ModificationStateEnum' }),
)

export type ModificationStateEnum = v.InferOutput<typeof ModificationStateEnumSchema>

export const ModificationStateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Resource: v.intersect([
          ModificationResourceEnumSchema,
          v.pipe(v.any(), v.description('The resource.')),
        ]),
        State: v.intersect([
          ModificationStateEnumSchema,
          v.pipe(v.any(), v.description('The modification state.')),
        ]),
      }),
    ),
    v.description('Describes a WorkSpace modification.'),
  ),
  v.metadata({ ref: 'ModificationState' }),
)

export type ModificationState = v.InferOutput<typeof ModificationStateSchema>

export const ModificationStateListSchema = v.pipe(
  v.array(ModificationStateSchema),
  v.metadata({ ref: 'ModificationStateList' }),
)

export type ModificationStateList = v.InferOutput<typeof ModificationStateListSchema>

export const StandbyWorkspaceRelationshipTypeSchema = v.pipe(
  v.picklist(['PRIMARY', 'STANDBY']),
  v.metadata({ ref: 'StandbyWorkspaceRelationshipType' }),
)

export type StandbyWorkspaceRelationshipType = v.InferOutput<
  typeof StandbyWorkspaceRelationshipTypeSchema
>

export const RelatedWorkspacePropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        WorkspaceId: v.intersect([
          WorkspaceIdSchema,
          v.pipe(v.any(), v.description('The identifier of the related WorkSpace.')),
        ]),
        Region: v.intersect([
          RegionSchema,
          v.pipe(v.any(), v.description('The Region of the related WorkSpace.')),
        ]),
        State: v.intersect([
          WorkspaceStateSchema,
          v.pipe(v.any(), v.description('Indicates the state of the WorkSpace.')),
        ]),
        Type: v.intersect([
          StandbyWorkspaceRelationshipTypeSchema,
          v.pipe(v.any(), v.description('Indicates the type of WorkSpace.')),
        ]),
      }),
    ),
    v.description(
      'Describes the related WorkSpace. The related WorkSpace could be a standby WorkSpace or primary WorkSpace related to the specified WorkSpace.',
    ),
  ),
  v.metadata({ ref: 'RelatedWorkspaceProperties' }),
)

export type RelatedWorkspaceProperties = v.InferOutput<typeof RelatedWorkspacePropertiesSchema>

export const RelatedWorkspacesSchema = v.pipe(
  v.array(RelatedWorkspacePropertiesSchema),
  v.metadata({ ref: 'RelatedWorkspaces' }),
)

export type RelatedWorkspaces = v.InferOutput<typeof RelatedWorkspacesSchema>

export const WorkspaceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        WorkspaceId: v.intersect([
          WorkspaceIdSchema,
          v.pipe(v.any(), v.description('The identifier of the WorkSpace.')),
        ]),
        DirectoryId: v.intersect([
          DirectoryIdSchema,
          v.pipe(
            v.any(),
            v.description('The identifier of the Directory Service directory for the WorkSpace.'),
          ),
        ]),
        UserName: v.intersect([
          UserNameSchema,
          v.pipe(v.any(), v.description('The user for the WorkSpace.')),
        ]),
        IpAddress: v.intersect([
          IpAddressSchema,
          v.pipe(v.any(), v.description('The IP address of the WorkSpace.')),
        ]),
        State: v.intersect([
          WorkspaceStateSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The operational state of the WorkSpace.</p> <note> <p>After a WorkSpace is terminated, the <code>TERMINATED</code> state is returned only briefly before the WorkSpace directory metadata is cleaned up, so this state is rarely returned. To confirm that a WorkSpace is terminated, check for the WorkSpace ID by using <a href="https://docs.aws.amazon.com/workspaces/latest/api/API_DescribeWorkspaces.html"> DescribeWorkSpaces</a>. If the WorkSpace ID isn\'t returned, then the WorkSpace has been successfully terminated.</p> </note>',
            ),
          ),
        ]),
        BundleId: v.intersect([
          BundleIdSchema,
          v.pipe(
            v.any(),
            v.description('The identifier of the bundle used to create the WorkSpace.'),
          ),
        ]),
        SubnetId: v.intersect([
          SubnetIdSchema,
          v.pipe(v.any(), v.description('The identifier of the subnet for the WorkSpace.')),
        ]),
        ErrorMessage: v.intersect([
          DescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The text of the error message that is returned if the WorkSpace cannot be created.',
            ),
          ),
        ]),
        ErrorCode: v.intersect([
          WorkspaceErrorCodeSchema,
          v.pipe(
            v.any(),
            v.description('The error code that is returned if the WorkSpace cannot be created.'),
          ),
        ]),
        ComputerName: v.intersect([
          ComputerNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the WorkSpace, as seen by the operating system. The format of this name varies. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/launch-workspaces-tutorials.html"> Launch a WorkSpace</a>. ',
            ),
          ),
        ]),
        VolumeEncryptionKey: v.intersect([
          VolumeEncryptionKeySchema,
          v.pipe(
            v.any(),
            v.description(
              'The symmetric KMS key used to encrypt data stored on your WorkSpace. Amazon WorkSpaces does not support asymmetric KMS keys.',
            ),
          ),
        ]),
        UserVolumeEncryptionEnabled: v.intersect([
          BooleanObjectSchema,
          v.pipe(
            v.any(),
            v.description('Indicates whether the data stored on the user volume is encrypted.'),
          ),
        ]),
        RootVolumeEncryptionEnabled: v.intersect([
          BooleanObjectSchema,
          v.pipe(
            v.any(),
            v.description('Indicates whether the data stored on the root volume is encrypted.'),
          ),
        ]),
        WorkspaceProperties: v.intersect([
          WorkspacePropertiesSchema,
          v.pipe(v.any(), v.description('The properties of the WorkSpace.')),
        ]),
        ModificationStates: v.intersect([
          ModificationStateListSchema,
          v.pipe(v.any(), v.description('The modification states of the WorkSpace.')),
        ]),
        RelatedWorkspaces: v.intersect([
          RelatedWorkspacesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The standby WorkSpace or primary WorkSpace related to the specified WorkSpace.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Describes a WorkSpace.'),
  ),
  v.metadata({ ref: 'Workspace' }),
)

export type Workspace = v.InferOutput<typeof WorkspaceSchema>

export const WorkspaceListSchema = v.pipe(
  v.array(WorkspaceSchema),
  v.metadata({ ref: 'WorkspaceList' }),
)

export type WorkspaceList = v.InferOutput<typeof WorkspaceListSchema>

export const CreateWorkspacesResultSchema = v.pipe(
  v.partial(
    v.object({
      FailedRequests: v.intersect([
        FailedCreateWorkspaceRequestsSchema,
        v.pipe(
          v.any(),
          v.description('Information about the WorkSpaces that could not be created.'),
        ),
      ]),
      PendingRequests: v.intersect([
        WorkspaceListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Information about the WorkSpaces that were created.</p> <p>Because this operation is asynchronous, the identifier returned is not immediately available for use with other operations. For example, if you call <a>DescribeWorkspaces</a> before the WorkSpace is created, the information returned can be incomplete.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateWorkspacesResult' }),
)

export type CreateWorkspacesResult = v.InferOutput<typeof CreateWorkspacesResultSchema>

export const WorkspaceRequestListSchema = v.pipe(
  v.pipe(v.array(WorkspaceRequestSchema), v.minLength(1), v.maxLength(25)),
  v.metadata({ ref: 'WorkspaceRequestList' }),
)

export type WorkspaceRequestList = v.InferOutput<typeof WorkspaceRequestListSchema>

export const CreateWorkspacesRequestSchema = v.pipe(
  v.object({
    Workspaces: v.intersect([
      WorkspaceRequestListSchema,
      v.pipe(
        v.any(),
        v.description('The WorkSpaces to create. You can specify up to 25 WorkSpaces.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateWorkspacesRequest' }),
)

export type CreateWorkspacesRequest = v.InferOutput<typeof CreateWorkspacesRequestSchema>

export const DeleteClientBrandingResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteClientBrandingResult' }),
)

export type DeleteClientBrandingResult = v.InferOutput<typeof DeleteClientBrandingResultSchema>

export const ClientDeviceTypeSchema = v.pipe(
  v.picklist([
    'DeviceTypeWindows',
    'DeviceTypeOsx',
    'DeviceTypeAndroid',
    'DeviceTypeIos',
    'DeviceTypeLinux',
    'DeviceTypeWeb',
  ]),
  v.metadata({ ref: 'ClientDeviceType' }),
)

export type ClientDeviceType = v.InferOutput<typeof ClientDeviceTypeSchema>

export const ClientDeviceTypeListSchema = v.pipe(
  v.pipe(v.array(ClientDeviceTypeSchema), v.minLength(1), v.maxLength(6)),
  v.metadata({ ref: 'ClientDeviceTypeList' }),
)

export type ClientDeviceTypeList = v.InferOutput<typeof ClientDeviceTypeListSchema>

export const DeleteClientBrandingRequestSchema = v.pipe(
  v.object({
    ResourceId: v.intersect([
      DirectoryIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The directory identifier of the WorkSpace for which you want to delete client branding.',
        ),
      ),
    ]),
    Platforms: v.intersect([
      ClientDeviceTypeListSchema,
      v.pipe(
        v.any(),
        v.description('The device type for which you want to delete client branding.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteClientBrandingRequest' }),
)

export type DeleteClientBrandingRequest = v.InferOutput<typeof DeleteClientBrandingRequestSchema>

export const DeleteConnectClientAddInResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteConnectClientAddInResult' }),
)

export type DeleteConnectClientAddInResult = v.InferOutput<
  typeof DeleteConnectClientAddInResultSchema
>

export const DeleteConnectClientAddInRequestSchema = v.pipe(
  v.object({
    AddInId: v.intersect([
      AmazonUuidSchema,
      v.pipe(v.any(), v.description('The identifier of the client add-in to delete.')),
    ]),
    ResourceId: v.intersect([
      DirectoryIdSchema,
      v.pipe(
        v.any(),
        v.description('The directory identifier for which the client add-in is configured.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteConnectClientAddInRequest' }),
)

export type DeleteConnectClientAddInRequest = v.InferOutput<
  typeof DeleteConnectClientAddInRequestSchema
>

export const DeleteConnectionAliasResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteConnectionAliasResult' }),
)

export type DeleteConnectionAliasResult = v.InferOutput<typeof DeleteConnectionAliasResultSchema>

export const DeleteConnectionAliasRequestSchema = v.pipe(
  v.object({
    AliasId: v.intersect([
      ConnectionAliasIdSchema,
      v.pipe(v.any(), v.description('The identifier of the connection alias to delete.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteConnectionAliasRequest' }),
)

export type DeleteConnectionAliasRequest = v.InferOutput<typeof DeleteConnectionAliasRequestSchema>

export const DeleteIpGroupResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteIpGroupResult' }),
)

export type DeleteIpGroupResult = v.InferOutput<typeof DeleteIpGroupResultSchema>

export const DeleteIpGroupRequestSchema = v.pipe(
  v.object({
    GroupId: v.intersect([
      IpGroupIdSchema,
      v.pipe(v.any(), v.description('The identifier of the IP access control group.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteIpGroupRequest' }),
)

export type DeleteIpGroupRequest = v.InferOutput<typeof DeleteIpGroupRequestSchema>

export const DeleteTagsResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteTagsResult' }),
)

export type DeleteTagsResult = v.InferOutput<typeof DeleteTagsResultSchema>

export const TagKeyListSchema = v.pipe(
  v.array(NonEmptyStringSchema),
  v.metadata({ ref: 'TagKeyList' }),
)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const DeleteTagsRequestSchema = v.pipe(
  v.object({
    ResourceId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the WorkSpaces resource. The supported resource types are WorkSpaces, registered directories, images, custom bundles, IP access control groups, and connection aliases.',
        ),
      ),
    ]),
    TagKeys: v.intersect([TagKeyListSchema, v.pipe(v.any(), v.description('The tag keys.'))]),
  }),
  v.metadata({ ref: 'DeleteTagsRequest' }),
)

export type DeleteTagsRequest = v.InferOutput<typeof DeleteTagsRequestSchema>

export const DeleteWorkspaceBundleResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteWorkspaceBundleResult' }),
)

export type DeleteWorkspaceBundleResult = v.InferOutput<typeof DeleteWorkspaceBundleResultSchema>

export const DeleteWorkspaceBundleRequestSchema = v.pipe(
  v.partial(
    v.object({
      BundleId: v.intersect([
        BundleIdSchema,
        v.pipe(v.any(), v.description('The identifier of the bundle.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteWorkspaceBundleRequest' }),
)

export type DeleteWorkspaceBundleRequest = v.InferOutput<typeof DeleteWorkspaceBundleRequestSchema>

export const DeleteWorkspaceImageResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteWorkspaceImageResult' }),
)

export type DeleteWorkspaceImageResult = v.InferOutput<typeof DeleteWorkspaceImageResultSchema>

export const DeleteWorkspaceImageRequestSchema = v.pipe(
  v.object({
    ImageId: v.intersect([
      WorkspaceImageIdSchema,
      v.pipe(v.any(), v.description('The identifier of the image.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteWorkspaceImageRequest' }),
)

export type DeleteWorkspaceImageRequest = v.InferOutput<typeof DeleteWorkspaceImageRequestSchema>

export const DeregisterWorkspaceDirectoryResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeregisterWorkspaceDirectoryResult' }),
)

export type DeregisterWorkspaceDirectoryResult = v.InferOutput<
  typeof DeregisterWorkspaceDirectoryResultSchema
>

export const DeregisterWorkspaceDirectoryRequestSchema = v.pipe(
  v.object({
    DirectoryId: v.intersect([
      DirectoryIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the directory. If any WorkSpaces are registered to this directory, you must remove them before you deregister the directory, or you will receive an OperationNotSupportedException error.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeregisterWorkspaceDirectoryRequest' }),
)

export type DeregisterWorkspaceDirectoryRequest = v.InferOutput<
  typeof DeregisterWorkspaceDirectoryRequestSchema
>

export const DedicatedTenancySupportResultEnumSchema = v.pipe(
  v.picklist(['ENABLED', 'DISABLED']),
  v.metadata({ ref: 'DedicatedTenancySupportResultEnum' }),
)

export type DedicatedTenancySupportResultEnum = v.InferOutput<
  typeof DedicatedTenancySupportResultEnumSchema
>

export const DedicatedTenancyManagementCidrRangeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /(^([0-9]|[1-9][0-9]|1[0-9][0-9]|2[0-4][0-9]|25[0-5])\.([0-9]|[1-9][0-9]|1[0-9][0-9]|2[0-4][0-9]|25[0-5])\.0\.0)(\/(16$))$/,
    ),
  ),
  v.metadata({ ref: 'DedicatedTenancyManagementCidrRange' }),
)

export type DedicatedTenancyManagementCidrRange = v.InferOutput<
  typeof DedicatedTenancyManagementCidrRangeSchema
>

export const DescribeAccountResultSchema = v.pipe(
  v.partial(
    v.object({
      DedicatedTenancySupport: v.intersect([
        DedicatedTenancySupportResultEnumSchema,
        v.pipe(v.any(), v.description('The status of BYOL (whether BYOL is enabled or disabled).')),
      ]),
      DedicatedTenancyManagementCidrRange: v.intersect([
        DedicatedTenancyManagementCidrRangeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The IP address range, specified as an IPv4 CIDR block, used for the management network interface.</p> <p>The management network interface is connected to a secure Amazon WorkSpaces management network. It is used for interactive streaming of the WorkSpace desktop to Amazon WorkSpaces clients, and to allow Amazon WorkSpaces to manage the WorkSpace.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeAccountResult' }),
)

export type DescribeAccountResult = v.InferOutput<typeof DescribeAccountResultSchema>

export const DescribeAccountRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeAccountRequest' }),
)

export type DescribeAccountRequest = v.InferOutput<typeof DescribeAccountRequestSchema>

export const DedicatedTenancyModificationStateEnumSchema = v.pipe(
  v.picklist(['PENDING', 'COMPLETED', 'FAILED']),
  v.metadata({ ref: 'DedicatedTenancyModificationStateEnum' }),
)

export type DedicatedTenancyModificationStateEnum = v.InferOutput<
  typeof DedicatedTenancyModificationStateEnumSchema
>

export const AccountModificationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ModificationState: v.intersect([
          DedicatedTenancyModificationStateEnumSchema,
          v.pipe(
            v.any(),
            v.description('The state of the modification to the configuration of BYOL.'),
          ),
        ]),
        DedicatedTenancySupport: v.intersect([
          DedicatedTenancySupportResultEnumSchema,
          v.pipe(
            v.any(),
            v.description('The status of BYOL (whether BYOL is being enabled or disabled).'),
          ),
        ]),
        DedicatedTenancyManagementCidrRange: v.intersect([
          DedicatedTenancyManagementCidrRangeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The IP address range, specified as an IPv4 CIDR block, for the management network interface used for the account.',
            ),
          ),
        ]),
        StartTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The timestamp when the modification of the BYOL configuration was started.',
            ),
          ),
        ]),
        ErrorCode: v.intersect([
          WorkspaceErrorCodeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The error code that is returned if the configuration of BYOL cannot be modified.',
            ),
          ),
        ]),
        ErrorMessage: v.intersect([
          DescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The text of the error message that is returned if the configuration of BYOL cannot be modified.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Describes a modification to the configuration of Bring Your Own License (BYOL) for the specified account. ',
    ),
  ),
  v.metadata({ ref: 'AccountModification' }),
)

export type AccountModification = v.InferOutput<typeof AccountModificationSchema>

export const AccountModificationListSchema = v.pipe(
  v.array(AccountModificationSchema),
  v.metadata({ ref: 'AccountModificationList' }),
)

export type AccountModificationList = v.InferOutput<typeof AccountModificationListSchema>

export const PaginationTokenSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'PaginationToken' }),
)

export type PaginationToken = v.InferOutput<typeof PaginationTokenSchema>

export const DescribeAccountModificationsResultSchema = v.pipe(
  v.partial(
    v.object({
      AccountModifications: v.intersect([
        AccountModificationListSchema,
        v.pipe(v.any(), v.description('The list of modifications to the configuration of BYOL.')),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeAccountModificationsResult' }),
)

export type DescribeAccountModificationsResult = v.InferOutput<
  typeof DescribeAccountModificationsResultSchema
>

export const DescribeAccountModificationsRequestSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeAccountModificationsRequest' }),
)

export type DescribeAccountModificationsRequest = v.InferOutput<
  typeof DescribeAccountModificationsRequestSchema
>

export const ClientUrlSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(http|https)\:\/\/\S+/), v.minCodePoints(1), v.maxCodePoints(200)),
  v.metadata({ ref: 'ClientUrl' }),
)

export type ClientUrl = v.InferOutput<typeof ClientUrlSchema>

export const ClientEmailSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/),
    v.minCodePoints(6),
    v.maxCodePoints(64),
  ),
  v.metadata({ ref: 'ClientEmail' }),
)

export type ClientEmail = v.InferOutput<typeof ClientEmailSchema>

export const ClientLoginMessageSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(0), v.maxCodePoints(2000)),
  v.metadata({ ref: 'ClientLoginMessage' }),
)

export type ClientLoginMessage = v.InferOutput<typeof ClientLoginMessageSchema>

export const LoginMessageSchema = v.pipe(
  v.record(v.string(), ClientLoginMessageSchema),
  v.metadata({ ref: 'LoginMessage' }),
)

export type LoginMessage = v.InferOutput<typeof LoginMessageSchema>

export const DefaultClientBrandingAttributesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        LogoUrl: v.intersect([
          ClientUrlSchema,
          v.pipe(
            v.any(),
            v.description(
              'The logo. The only image format accepted is a binary data object that is converted from a <code>.png</code> file.',
            ),
          ),
        ]),
        SupportEmail: v.intersect([
          ClientEmailSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The support email. The company's customer support email address.</p> <note> <ul> <li> <p>In each platform type, the <code>SupportEmail</code> and <code>SupportLink</code> parameters are mutually exclusive. You can specify one parameter for each platform type, but not both.</p> </li> <li> <p>The default email is <code>workspaces-feedback@amazon.com</code>.</p> </li> </ul> </note>",
            ),
          ),
        ]),
        SupportLink: v.intersect([
          ClientUrlSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The support link. The link for the company's customer support page for their WorkSpace.</p> <note> <ul> <li> <p>In each platform type, the <code>SupportEmail</code> and <code>SupportLink</code> parameters are mutually exclusive.You can specify one parameter for each platform type, but not both.</p> </li> <li> <p>The default support link is <code>workspaces-feedback@amazon.com</code>.</p> </li> </ul> </note>",
            ),
          ),
        ]),
        ForgotPasswordLink: v.intersect([
          ClientUrlSchema,
          v.pipe(
            v.any(),
            v.description(
              'The forgotten password link. This is the web address that users can go to if they forget the password for their WorkSpace.',
            ),
          ),
        ]),
        LoginMessage: v.intersect([
          LoginMessageSchema,
          v.pipe(
            v.any(),
            v.description(
              'The login message. Specified as a key value pair, in which the key is a locale and the value is the localized message for that locale. The only key supported is <code>en_US</code>. The HTML tags supported include the following: <code>a, b, blockquote, br, cite, code, dd, dl, dt, div, em, i, li, ol, p, pre, q, small, span, strike, strong, sub, sup, u, ul</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      "<p>Returns default client branding attributes that were imported. These attributes display on the client login screen.</p> <important> <p>Client branding attributes are public facing. Ensure that you don't include sensitive information.</p> </important>",
    ),
  ),
  v.metadata({ ref: 'DefaultClientBrandingAttributes' }),
)

export type DefaultClientBrandingAttributes = v.InferOutput<
  typeof DefaultClientBrandingAttributesSchema
>

export const IosClientBrandingAttributesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        LogoUrl: v.intersect([
          ClientUrlSchema,
          v.pipe(
            v.any(),
            v.description(
              'The logo. This is the standard-resolution display that has a 1:1 pixel density (or @1x), where one pixel is equal to one point. The only image format accepted is a binary data object that is converted from a <code>.png</code> file.',
            ),
          ),
        ]),
        Logo2xUrl: v.intersect([
          ClientUrlSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The @2x version of the logo. This is the higher resolution display that offers a scale factor of 2.0 (or @2x). The only image format accepted is a binary data object that is converted from a <code>.png</code> file.</p> <note> <p> For more information about iOS image size and resolution, see <a href="https://developer.apple.com/design/human-interface-guidelines/ios/icons-and-images/image-size-and-resolution/">Image Size and Resolution </a> in the <i>Apple Human Interface Guidelines</i>.</p> </note>',
            ),
          ),
        ]),
        Logo3xUrl: v.intersect([
          ClientUrlSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The @3x version of the logo. This is the higher resolution display that offers a scale factor of 3.0 (or @3x).The only image format accepted is a binary data object that is converted from a <code>.png</code> file.</p> <note> <p> For more information about iOS image size and resolution, see <a href="https://developer.apple.com/design/human-interface-guidelines/ios/icons-and-images/image-size-and-resolution/">Image Size and Resolution </a> in the <i>Apple Human Interface Guidelines</i>.</p> </note>',
            ),
          ),
        ]),
        SupportEmail: v.intersect([
          ClientEmailSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The support email. The company's customer support email address.</p> <note> <ul> <li> <p>In each platform type, the <code>SupportEmail</code> and <code>SupportLink</code> parameters are mutually exclusive. You can specify one parameter for each platform type, but not both.</p> </li> <li> <p>The default email is <code>workspaces-feedback@amazon.com</code>.</p> </li> </ul> </note>",
            ),
          ),
        ]),
        SupportLink: v.intersect([
          ClientUrlSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The support link. The link for the company's customer support page for their WorkSpace.</p> <note> <ul> <li> <p>In each platform type, the <code>SupportEmail</code> and <code>SupportLink</code> parameters are mutually exclusive. You can specify one parameter for each platform type, but not both.</p> </li> <li> <p>The default support link is <code>workspaces-feedback@amazon.com</code>.</p> </li> </ul> </note>",
            ),
          ),
        ]),
        ForgotPasswordLink: v.intersect([
          ClientUrlSchema,
          v.pipe(
            v.any(),
            v.description(
              'The forgotten password link. This is the web address that users can go to if they forget the password for their WorkSpace.',
            ),
          ),
        ]),
        LoginMessage: v.intersect([
          LoginMessageSchema,
          v.pipe(
            v.any(),
            v.description(
              'The login message. Specified as a key value pair, in which the key is a locale and the value is the localized message for that locale. The only key supported is <code>en_US</code>. The HTML tags supported include the following: <code>a, b, blockquote, br, cite, code, dd, dl, dt, div, em, i, li, ol, p, pre, q, small, span, strike, strong, sub, sup, u, ul</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>The client branding attributes for iOS device types. These attributes are displayed on the iOS client login screen only.</p> <important> <p>Client branding attributes are public facing. Ensure you do not include sensitive information.</p> </important>',
    ),
  ),
  v.metadata({ ref: 'IosClientBrandingAttributes' }),
)

export type IosClientBrandingAttributes = v.InferOutput<typeof IosClientBrandingAttributesSchema>

export const DescribeClientBrandingResultSchema = v.pipe(
  v.partial(
    v.object({
      DeviceTypeWindows: v.intersect([
        DefaultClientBrandingAttributesSchema,
        v.pipe(v.any(), v.description('The branding information for Windows devices.')),
      ]),
      DeviceTypeOsx: v.intersect([
        DefaultClientBrandingAttributesSchema,
        v.pipe(v.any(), v.description('The branding information for macOS devices.')),
      ]),
      DeviceTypeAndroid: v.intersect([
        DefaultClientBrandingAttributesSchema,
        v.pipe(v.any(), v.description('The branding information for Android devices.')),
      ]),
      DeviceTypeIos: v.intersect([
        IosClientBrandingAttributesSchema,
        v.pipe(v.any(), v.description('The branding information for iOS devices.')),
      ]),
      DeviceTypeLinux: v.intersect([
        DefaultClientBrandingAttributesSchema,
        v.pipe(v.any(), v.description('The branding information for Linux devices.')),
      ]),
      DeviceTypeWeb: v.intersect([
        DefaultClientBrandingAttributesSchema,
        v.pipe(v.any(), v.description('The branding information for Web access.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeClientBrandingResult' }),
)

export type DescribeClientBrandingResult = v.InferOutput<typeof DescribeClientBrandingResultSchema>

export const DescribeClientBrandingRequestSchema = v.pipe(
  v.object({
    ResourceId: v.intersect([
      DirectoryIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The directory identifier of the WorkSpace for which you want to view client branding information.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribeClientBrandingRequest' }),
)

export type DescribeClientBrandingRequest = v.InferOutput<
  typeof DescribeClientBrandingRequestSchema
>

export const ReconnectEnumSchema = v.pipe(
  v.picklist(['ENABLED', 'DISABLED']),
  v.metadata({ ref: 'ReconnectEnum' }),
)

export type ReconnectEnum = v.InferOutput<typeof ReconnectEnumSchema>

export const LogUploadEnumSchema = v.pipe(
  v.picklist(['ENABLED', 'DISABLED']),
  v.metadata({ ref: 'LogUploadEnum' }),
)

export type LogUploadEnum = v.InferOutput<typeof LogUploadEnumSchema>

export const ClientPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ReconnectEnabled: v.intersect([
          ReconnectEnumSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies whether users can cache their credentials on the Amazon WorkSpaces client. When enabled, users can choose to reconnect to their WorkSpaces without re-entering their credentials. ',
            ),
          ),
        ]),
        LogUploadEnabled: v.intersect([
          LogUploadEnumSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies whether users can upload diagnostic log files of Amazon WorkSpaces client directly to WorkSpaces to troubleshoot issues when using the WorkSpaces client. When enabled, the log files will be sent to WorkSpaces automatically and will be applied to all users in the specified directory.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Describes an Amazon WorkSpaces client.'),
  ),
  v.metadata({ ref: 'ClientProperties' }),
)

export type ClientProperties = v.InferOutput<typeof ClientPropertiesSchema>

export const ClientPropertiesResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ResourceId: v.intersect([
          NonEmptyStringSchema,
          v.pipe(v.any(), v.description('The resource identifier, in the form of a directory ID.')),
        ]),
        ClientProperties: v.intersect([
          ClientPropertiesSchema,
          v.pipe(v.any(), v.description('Information about the Amazon WorkSpaces client.')),
        ]),
      }),
    ),
    v.description('Information about the Amazon WorkSpaces client.'),
  ),
  v.metadata({ ref: 'ClientPropertiesResult' }),
)

export type ClientPropertiesResult = v.InferOutput<typeof ClientPropertiesResultSchema>

export const ClientPropertiesListSchema = v.pipe(
  v.array(ClientPropertiesResultSchema),
  v.metadata({ ref: 'ClientPropertiesList' }),
)

export type ClientPropertiesList = v.InferOutput<typeof ClientPropertiesListSchema>

export const DescribeClientPropertiesResultSchema = v.pipe(
  v.partial(
    v.object({
      ClientPropertiesList: v.intersect([
        ClientPropertiesListSchema,
        v.pipe(
          v.any(),
          v.description('Information about the specified Amazon WorkSpaces clients.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeClientPropertiesResult' }),
)

export type DescribeClientPropertiesResult = v.InferOutput<
  typeof DescribeClientPropertiesResultSchema
>

export const ResourceIdListSchema = v.pipe(
  v.pipe(v.array(NonEmptyStringSchema), v.minLength(1), v.maxLength(25)),
  v.metadata({ ref: 'ResourceIdList' }),
)

export type ResourceIdList = v.InferOutput<typeof ResourceIdListSchema>

export const DescribeClientPropertiesRequestSchema = v.pipe(
  v.object({
    ResourceIds: v.intersect([
      ResourceIdListSchema,
      v.pipe(v.any(), v.description('The resource identifier, in the form of directory IDs.')),
    ]),
  }),
  v.metadata({ ref: 'DescribeClientPropertiesRequest' }),
)

export type DescribeClientPropertiesRequest = v.InferOutput<
  typeof DescribeClientPropertiesRequestSchema
>

export const ConnectClientAddInSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AddInId: v.intersect([
          AmazonUuidSchema,
          v.pipe(v.any(), v.description('The client add-in identifier.')),
        ]),
        ResourceId: v.intersect([
          DirectoryIdSchema,
          v.pipe(
            v.any(),
            v.description('The directory identifier for which the client add-in is configured.'),
          ),
        ]),
        Name: v.intersect([
          AddInNameSchema,
          v.pipe(v.any(), v.description('The name of the client add in.')),
        ]),
        URL: v.intersect([
          AddInUrlSchema,
          v.pipe(v.any(), v.description('The endpoint URL of the client add-in.')),
        ]),
      }),
    ),
    v.description('Describes an Amazon Connect client add-in.'),
  ),
  v.metadata({ ref: 'ConnectClientAddIn' }),
)

export type ConnectClientAddIn = v.InferOutput<typeof ConnectClientAddInSchema>

export const ConnectClientAddInListSchema = v.pipe(
  v.array(ConnectClientAddInSchema),
  v.metadata({ ref: 'ConnectClientAddInList' }),
)

export type ConnectClientAddInList = v.InferOutput<typeof ConnectClientAddInListSchema>

export const DescribeConnectClientAddInsResultSchema = v.pipe(
  v.partial(
    v.object({
      AddIns: v.intersect([
        ConnectClientAddInListSchema,
        v.pipe(v.any(), v.description('Information about client add-ins.')),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeConnectClientAddInsResult' }),
)

export type DescribeConnectClientAddInsResult = v.InferOutput<
  typeof DescribeConnectClientAddInsResultSchema
>

export const LimitSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(25)),
  v.metadata({ ref: 'Limit' }),
)

export type Limit = v.InferOutput<typeof LimitSchema>

export const DescribeConnectClientAddInsRequestSchema = v.pipe(
  v.object({
    ResourceId: v.intersect([
      DirectoryIdSchema,
      v.pipe(
        v.any(),
        v.description('The directory identifier for which the client add-in is configured.'),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        LimitSchema,
        v.pipe(v.any(), v.description('The maximum number of items to return.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'DescribeConnectClientAddInsRequest' }),
)

export type DescribeConnectClientAddInsRequest = v.InferOutput<
  typeof DescribeConnectClientAddInsRequestSchema
>

export const ConnectionAliasPermissionSchema = v.pipe(
  v.pipe(
    v.object({
      SharedAccountId: v.intersect([
        AwsAccountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the Amazon Web Services account that the connection alias is shared with.',
          ),
        ),
      ]),
      AllowAssociation: v.intersect([
        BooleanObjectSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether the specified Amazon Web Services account is allowed to associate the connection alias with a directory.',
          ),
        ),
      ]),
    }),
    v.description(
      'Describes the permissions for a connection alias. Connection aliases are used for cross-Region redirection. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/cross-region-redirection.html"> Cross-Region Redirection for Amazon WorkSpaces</a>.',
    ),
  ),
  v.metadata({ ref: 'ConnectionAliasPermission' }),
)

export type ConnectionAliasPermission = v.InferOutput<typeof ConnectionAliasPermissionSchema>

export const ConnectionAliasPermissionsSchema = v.pipe(
  v.pipe(v.array(ConnectionAliasPermissionSchema), v.minLength(1), v.maxLength(25)),
  v.metadata({ ref: 'ConnectionAliasPermissions' }),
)

export type ConnectionAliasPermissions = v.InferOutput<typeof ConnectionAliasPermissionsSchema>

export const DescribeConnectionAliasPermissionsResultSchema = v.pipe(
  v.partial(
    v.object({
      AliasId: v.intersect([
        ConnectionAliasIdSchema,
        v.pipe(v.any(), v.description('The identifier of the connection alias.')),
      ]),
      ConnectionAliasPermissions: v.intersect([
        ConnectionAliasPermissionsSchema,
        v.pipe(v.any(), v.description('The permissions associated with a connection alias.')),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeConnectionAliasPermissionsResult' }),
)

export type DescribeConnectionAliasPermissionsResult = v.InferOutput<
  typeof DescribeConnectionAliasPermissionsResultSchema
>

export const DescribeConnectionAliasPermissionsRequestSchema = v.pipe(
  v.object({
    AliasId: v.intersect([
      ConnectionAliasIdSchema,
      v.pipe(v.any(), v.description('The identifier of the connection alias.')),
    ]),
    NextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results. ',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        LimitSchema,
        v.pipe(v.any(), v.description('The maximum number of results to return.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'DescribeConnectionAliasPermissionsRequest' }),
)

export type DescribeConnectionAliasPermissionsRequest = v.InferOutput<
  typeof DescribeConnectionAliasPermissionsRequestSchema
>

export const ConnectionAliasStateSchema = v.pipe(
  v.picklist(['CREATING', 'CREATED', 'DELETING']),
  v.metadata({ ref: 'ConnectionAliasState' }),
)

export type ConnectionAliasState = v.InferOutput<typeof ConnectionAliasStateSchema>

export const AssociationStatusSchema = v.pipe(
  v.picklist([
    'NOT_ASSOCIATED',
    'ASSOCIATED_WITH_OWNER_ACCOUNT',
    'ASSOCIATED_WITH_SHARED_ACCOUNT',
    'PENDING_ASSOCIATION',
    'PENDING_DISASSOCIATION',
  ]),
  v.metadata({ ref: 'AssociationStatus' }),
)

export type AssociationStatus = v.InferOutput<typeof AssociationStatusSchema>

export const ConnectionAliasAssociationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AssociationStatus: v.intersect([
          AssociationStatusSchema,
          v.pipe(v.any(), v.description('The association status of the connection alias.')),
        ]),
        AssociatedAccountId: v.intersect([
          AwsAccountSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier of the Amazon Web Services account that associated the connection alias with a directory.',
            ),
          ),
        ]),
        ResourceId: v.intersect([
          NonEmptyStringSchema,
          v.pipe(
            v.any(),
            v.description('The identifier of the directory associated with a connection alias.'),
          ),
        ]),
        ConnectionIdentifier: v.intersect([
          ConnectionIdentifierSchema,
          v.pipe(
            v.any(),
            v.description(
              "The identifier of the connection alias association. You use the connection identifier in the DNS TXT record when you're configuring your DNS routing policies.",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Describes a connection alias association that is used for cross-Region redirection. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/cross-region-redirection.html"> Cross-Region Redirection for Amazon WorkSpaces</a>.',
    ),
  ),
  v.metadata({ ref: 'ConnectionAliasAssociation' }),
)

export type ConnectionAliasAssociation = v.InferOutput<typeof ConnectionAliasAssociationSchema>

export const ConnectionAliasAssociationListSchema = v.pipe(
  v.pipe(v.array(ConnectionAliasAssociationSchema), v.minLength(1), v.maxLength(25)),
  v.metadata({ ref: 'ConnectionAliasAssociationList' }),
)

export type ConnectionAliasAssociationList = v.InferOutput<
  typeof ConnectionAliasAssociationListSchema
>

export const ConnectionAliasSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ConnectionString: v.intersect([
          ConnectionStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The connection string specified for the connection alias. The connection string must be in the form of a fully qualified domain name (FQDN), such as <code>www.example.com</code>.',
            ),
          ),
        ]),
        AliasId: v.intersect([
          ConnectionAliasIdSchema,
          v.pipe(v.any(), v.description('The identifier of the connection alias.')),
        ]),
        State: v.intersect([
          ConnectionAliasStateSchema,
          v.pipe(v.any(), v.description('The current state of the connection alias.')),
        ]),
        OwnerAccountId: v.intersect([
          AwsAccountSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier of the Amazon Web Services account that owns the connection alias.',
            ),
          ),
        ]),
        Associations: v.intersect([
          ConnectionAliasAssociationListSchema,
          v.pipe(v.any(), v.description('The association status of the connection alias.')),
        ]),
      }),
    ),
    v.description(
      'Describes a connection alias. Connection aliases are used for cross-Region redirection. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/cross-region-redirection.html"> Cross-Region Redirection for Amazon WorkSpaces</a>.',
    ),
  ),
  v.metadata({ ref: 'ConnectionAlias' }),
)

export type ConnectionAlias = v.InferOutput<typeof ConnectionAliasSchema>

export const ConnectionAliasListSchema = v.pipe(
  v.pipe(v.array(ConnectionAliasSchema), v.minLength(1), v.maxLength(25)),
  v.metadata({ ref: 'ConnectionAliasList' }),
)

export type ConnectionAliasList = v.InferOutput<typeof ConnectionAliasListSchema>

export const DescribeConnectionAliasesResultSchema = v.pipe(
  v.partial(
    v.object({
      ConnectionAliases: v.intersect([
        ConnectionAliasListSchema,
        v.pipe(v.any(), v.description('Information about the specified connection aliases.')),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeConnectionAliasesResult' }),
)

export type DescribeConnectionAliasesResult = v.InferOutput<
  typeof DescribeConnectionAliasesResultSchema
>

export const ConnectionAliasIdListSchema = v.pipe(
  v.pipe(v.array(ConnectionAliasIdSchema), v.minLength(1), v.maxLength(25)),
  v.metadata({ ref: 'ConnectionAliasIdList' }),
)

export type ConnectionAliasIdList = v.InferOutput<typeof ConnectionAliasIdListSchema>

export const DescribeConnectionAliasesRequestSchema = v.pipe(
  v.partial(
    v.object({
      AliasIds: v.intersect([
        ConnectionAliasIdListSchema,
        v.pipe(v.any(), v.description('The identifiers of the connection aliases to describe.')),
      ]),
      ResourceId: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the directory associated with the connection alias.'),
        ),
      ]),
      Limit: v.intersect([
        LimitSchema,
        v.pipe(v.any(), v.description('The maximum number of connection aliases to return.')),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeConnectionAliasesRequest' }),
)

export type DescribeConnectionAliasesRequest = v.InferOutput<
  typeof DescribeConnectionAliasesRequestSchema
>

export const WorkspacesIpGroupSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        groupId: v.intersect([
          IpGroupIdSchema,
          v.pipe(v.any(), v.description('The identifier of the group.')),
        ]),
        groupName: v.intersect([
          IpGroupNameSchema,
          v.pipe(v.any(), v.description('The name of the group.')),
        ]),
        groupDesc: v.intersect([
          IpGroupDescSchema,
          v.pipe(v.any(), v.description('The description of the group.')),
        ]),
        userRules: v.intersect([IpRuleListSchema, v.pipe(v.any(), v.description('The rules.'))]),
      }),
    ),
    v.description('Describes an IP access control group.'),
  ),
  v.metadata({ ref: 'WorkspacesIpGroup' }),
)

export type WorkspacesIpGroup = v.InferOutput<typeof WorkspacesIpGroupSchema>

export const WorkspacesIpGroupsListSchema = v.pipe(
  v.array(WorkspacesIpGroupSchema),
  v.metadata({ ref: 'WorkspacesIpGroupsList' }),
)

export type WorkspacesIpGroupsList = v.InferOutput<typeof WorkspacesIpGroupsListSchema>

export const DescribeIpGroupsResultSchema = v.pipe(
  v.partial(
    v.object({
      Result: v.intersect([
        WorkspacesIpGroupsListSchema,
        v.pipe(v.any(), v.description('Information about the IP access control groups.')),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeIpGroupsResult' }),
)

export type DescribeIpGroupsResult = v.InferOutput<typeof DescribeIpGroupsResultSchema>

export const DescribeIpGroupsRequestSchema = v.pipe(
  v.partial(
    v.object({
      GroupIds: v.intersect([
        IpGroupIdListSchema,
        v.pipe(v.any(), v.description('The identifiers of one or more IP access control groups.')),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        LimitSchema,
        v.pipe(v.any(), v.description('The maximum number of items to return.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeIpGroupsRequest' }),
)

export type DescribeIpGroupsRequest = v.InferOutput<typeof DescribeIpGroupsRequestSchema>

export const DescribeTagsResultSchema = v.pipe(
  v.partial(
    v.object({
      TagList: v.intersect([TagListSchema, v.pipe(v.any(), v.description('The tags.'))]),
    }),
  ),
  v.metadata({ ref: 'DescribeTagsResult' }),
)

export type DescribeTagsResult = v.InferOutput<typeof DescribeTagsResultSchema>

export const DescribeTagsRequestSchema = v.pipe(
  v.object({
    ResourceId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the WorkSpaces resource. The supported resource types are WorkSpaces, registered directories, images, custom bundles, IP access control groups, and connection aliases.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribeTagsRequest' }),
)

export type DescribeTagsRequest = v.InferOutput<typeof DescribeTagsRequestSchema>

export const BundleListSchema = v.pipe(
  v.array(WorkspaceBundleSchema),
  v.metadata({ ref: 'BundleList' }),
)

export type BundleList = v.InferOutput<typeof BundleListSchema>

export const DescribeWorkspaceBundlesResultSchema = v.pipe(
  v.partial(
    v.object({
      Bundles: v.intersect([
        BundleListSchema,
        v.pipe(v.any(), v.description('Information about the bundles.')),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return. This token is valid for one day and must be used within that time frame.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeWorkspaceBundlesResult' }),
)

export type DescribeWorkspaceBundlesResult = v.InferOutput<
  typeof DescribeWorkspaceBundlesResultSchema
>

export const BundleIdListSchema = v.pipe(
  v.pipe(v.array(BundleIdSchema), v.minLength(1), v.maxLength(25)),
  v.metadata({ ref: 'BundleIdList' }),
)

export type BundleIdList = v.InferOutput<typeof BundleIdListSchema>

export const DescribeWorkspaceBundlesRequestSchema = v.pipe(
  v.partial(
    v.object({
      BundleIds: v.intersect([
        BundleIdListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifiers of the bundles. You cannot combine this parameter with any other filter.',
          ),
        ),
      ]),
      Owner: v.intersect([
        BundleOwnerSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The owner of the bundles. You cannot combine this parameter with any other filter.</p> <p>To describe the bundles provided by Amazon Web Services, specify <code>AMAZON</code>. To describe the bundles that belong to your account, don't specify a value.</p>",
          ),
        ),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of results. (You received this token from a previous call.)',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeWorkspaceBundlesRequest' }),
)

export type DescribeWorkspaceBundlesRequest = v.InferOutput<
  typeof DescribeWorkspaceBundlesRequestSchema
>

export const AliasSchema = v.pipe(v.string(), v.metadata({ ref: 'Alias' }))

export type Alias = v.InferOutput<typeof AliasSchema>

export const DirectoryNameSchema = v.pipe(v.string(), v.metadata({ ref: 'DirectoryName' }))

export type DirectoryName = v.InferOutput<typeof DirectoryNameSchema>

export const RegistrationCodeSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(20)),
  v.metadata({ ref: 'RegistrationCode' }),
)

export type RegistrationCode = v.InferOutput<typeof RegistrationCodeSchema>

export const SubnetIdsSchema = v.pipe(
  v.pipe(v.array(SubnetIdSchema), v.maxLength(2)),
  v.metadata({ ref: 'SubnetIds' }),
)

export type SubnetIds = v.InferOutput<typeof SubnetIdsSchema>

export const DnsIpAddressesSchema = v.pipe(
  v.array(IpAddressSchema),
  v.metadata({ ref: 'DnsIpAddresses' }),
)

export type DnsIpAddresses = v.InferOutput<typeof DnsIpAddressesSchema>

export const ARNSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^arn:aws:[A-Za-z0-9][A-za-z0-9_\/.-]{0,62}:[A-za-z0-9_\/.-]{0,63}:[A-za-z0-9_\/.-]{0,63}:[A-Za-z0-9][A-za-z0-9_\/.-]{0,127}$/,
    ),
  ),
  v.metadata({ ref: 'ARN' }),
)

export type ARN = v.InferOutput<typeof ARNSchema>

export const WorkspaceDirectoryTypeSchema = v.pipe(
  v.picklist(['SIMPLE_AD', 'AD_CONNECTOR']),
  v.metadata({ ref: 'WorkspaceDirectoryType' }),
)

export type WorkspaceDirectoryType = v.InferOutput<typeof WorkspaceDirectoryTypeSchema>

export const SecurityGroupIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^(sg-([0-9a-f]{8}|[0-9a-f]{17}))$/),
    v.minCodePoints(11),
    v.maxCodePoints(20),
  ),
  v.metadata({ ref: 'SecurityGroupId' }),
)

export type SecurityGroupId = v.InferOutput<typeof SecurityGroupIdSchema>

export const WorkspaceDirectoryStateSchema = v.pipe(
  v.picklist(['REGISTERING', 'REGISTERED', 'DEREGISTERING', 'DEREGISTERED', 'ERROR']),
  v.metadata({ ref: 'WorkspaceDirectoryState' }),
)

export type WorkspaceDirectoryState = v.InferOutput<typeof WorkspaceDirectoryStateSchema>

export const DefaultOuSchema = v.pipe(v.string(), v.metadata({ ref: 'DefaultOu' }))

export type DefaultOu = v.InferOutput<typeof DefaultOuSchema>

export const DefaultWorkspaceCreationPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EnableWorkDocs: v.intersect([
          BooleanObjectSchema,
          v.pipe(
            v.any(),
            v.description('Specifies whether the directory is enabled for Amazon WorkDocs.'),
          ),
        ]),
        EnableInternetAccess: v.intersect([
          BooleanObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies whether to automatically assign an Elastic public IP address to WorkSpaces in this directory by default. If enabled, the Elastic public IP address allows outbound internet access from your WorkSpaces when you’re using an internet gateway in the Amazon VPC in which your WorkSpaces are located. If you\'re using a Network Address Translation (NAT) gateway for outbound internet access from your VPC, or if your WorkSpaces are in public subnets and you manually assign them Elastic IP addresses, you should disable this setting. This setting applies to new WorkSpaces that you launch or to existing WorkSpaces that you rebuild. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/amazon-workspaces-vpc.html"> Configure a VPC for Amazon WorkSpaces</a>.',
            ),
          ),
        ]),
        DefaultOu: v.intersect([
          DefaultOuSchema,
          v.pipe(
            v.any(),
            v.description(
              'The organizational unit (OU) in the directory for the WorkSpace machine accounts.',
            ),
          ),
        ]),
        CustomSecurityGroupId: v.intersect([
          SecurityGroupIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier of the default security group to apply to WorkSpaces when they are created. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/amazon-workspaces-security-groups.html"> Security Groups for Your WorkSpaces</a>.',
            ),
          ),
        ]),
        UserEnabledAsLocalAdministrator: v.intersect([
          BooleanObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies whether WorkSpace users are local administrators on their WorkSpaces.',
            ),
          ),
        ]),
        EnableMaintenanceMode: v.intersect([
          BooleanObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies whether maintenance mode is enabled for WorkSpaces. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/workspace-maintenance.html">WorkSpace Maintenance</a>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Describes the default values that are used to create WorkSpaces. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/update-directory-details.html">Update Directory Details for Your WorkSpaces</a>.',
    ),
  ),
  v.metadata({ ref: 'DefaultWorkspaceCreationProperties' }),
)

export type DefaultWorkspaceCreationProperties = v.InferOutput<
  typeof DefaultWorkspaceCreationPropertiesSchema
>

export const AccessPropertyValueSchema = v.pipe(
  v.picklist(['ALLOW', 'DENY']),
  v.metadata({ ref: 'AccessPropertyValue' }),
)

export type AccessPropertyValue = v.InferOutput<typeof AccessPropertyValueSchema>

export const WorkspaceAccessPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DeviceTypeWindows: v.intersect([
          AccessPropertyValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether users can use Windows clients to access their WorkSpaces.',
            ),
          ),
        ]),
        DeviceTypeOsx: v.intersect([
          AccessPropertyValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether users can use macOS clients to access their WorkSpaces.',
            ),
          ),
        ]),
        DeviceTypeWeb: v.intersect([
          AccessPropertyValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether users can access their WorkSpaces through a web browser.',
            ),
          ),
        ]),
        DeviceTypeIos: v.intersect([
          AccessPropertyValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether users can use iOS devices to access their WorkSpaces.',
            ),
          ),
        ]),
        DeviceTypeAndroid: v.intersect([
          AccessPropertyValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether users can use Android and Android-compatible Chrome OS devices to access their WorkSpaces.',
            ),
          ),
        ]),
        DeviceTypeChromeOs: v.intersect([
          AccessPropertyValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether users can use Chromebooks to access their WorkSpaces.',
            ),
          ),
        ]),
        DeviceTypeZeroClient: v.intersect([
          AccessPropertyValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether users can use zero client devices to access their WorkSpaces.',
            ),
          ),
        ]),
        DeviceTypeLinux: v.intersect([
          AccessPropertyValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether users can use Linux clients to access their WorkSpaces.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The device types and operating systems that can be used to access a WorkSpace. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/workspaces-network-requirements.html">Amazon WorkSpaces Client Network Requirements</a>.',
    ),
  ),
  v.metadata({ ref: 'WorkspaceAccessProperties' }),
)

export type WorkspaceAccessProperties = v.InferOutput<typeof WorkspaceAccessPropertiesSchema>

export const TenancySchema = v.pipe(
  v.picklist(['DEDICATED', 'SHARED']),
  v.metadata({ ref: 'Tenancy' }),
)

export type Tenancy = v.InferOutput<typeof TenancySchema>

export const SelfservicePermissionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RestartWorkspace: v.intersect([
          ReconnectEnumSchema,
          v.pipe(v.any(), v.description('Specifies whether users can restart their WorkSpace.')),
        ]),
        IncreaseVolumeSize: v.intersect([
          ReconnectEnumSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies whether users can increase the volume size of the drives on their WorkSpace.',
            ),
          ),
        ]),
        ChangeComputeType: v.intersect([
          ReconnectEnumSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies whether users can change the compute type (bundle) for their WorkSpace.',
            ),
          ),
        ]),
        SwitchRunningMode: v.intersect([
          ReconnectEnumSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies whether users can switch the running mode of their WorkSpace.',
            ),
          ),
        ]),
        RebuildWorkspace: v.intersect([
          ReconnectEnumSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies whether users can rebuild the operating system of a WorkSpace to its original state.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Describes the self-service permissions for a directory. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/enable-user-self-service-workspace-management.html">Enable Self-Service WorkSpace Management Capabilities for Your Users</a>.',
    ),
  ),
  v.metadata({ ref: 'SelfservicePermissions' }),
)

export type SelfservicePermissions = v.InferOutput<typeof SelfservicePermissionsSchema>

export const SamlStatusEnumSchema = v.pipe(
  v.picklist(['DISABLED', 'ENABLED', 'ENABLED_WITH_DIRECTORY_LOGIN_FALLBACK']),
  v.metadata({ ref: 'SamlStatusEnum' }),
)

export type SamlStatusEnum = v.InferOutput<typeof SamlStatusEnumSchema>

export const SamlUserAccessUrlSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(http|https)\:\/\/\S+$/), v.minCodePoints(8), v.maxCodePoints(200)),
  v.metadata({ ref: 'SamlUserAccessUrl' }),
)

export type SamlUserAccessUrl = v.InferOutput<typeof SamlUserAccessUrlSchema>

export const SamlPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Status: v.intersect([
          SamlStatusEnumSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Indicates the status of SAML 2.0 authentication. These statuses include the following.</p> <ul> <li> <p>If the setting is <code>DISABLED</code>, end users will be directed to login with their directory credentials.</p> </li> <li> <p>If the setting is <code>ENABLED</code>, end users will be directed to login via the user access URL. Users attempting to connect to WorkSpaces from a client application that does not support SAML 2.0 authentication will not be able to connect.</p> </li> <li> <p>If the setting is <code>ENABLED_WITH_DIRECTORY_LOGIN_FALLBACK</code>, end users will be directed to login via the user access URL on supported client applications, but will not prevent clients that do not support SAML 2.0 authentication from connecting as if SAML 2.0 authentication was disabled.</p> </li> </ul>',
            ),
          ),
        ]),
        UserAccessUrl: v.intersect([
          SamlUserAccessUrlSchema,
          v.pipe(
            v.any(),
            v.description(
              'The SAML 2.0 identity provider (IdP) user access URL is the URL a user would navigate to in their web browser in order to federate from the IdP and directly access the application, without any SAML 2.0 service provider (SP) bindings.',
            ),
          ),
        ]),
        RelayStateParameterName: v.intersect([
          NonEmptyStringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The relay state parameter name supported by the SAML 2.0 identity provider (IdP). When the end user is redirected to the user access URL from the WorkSpaces client application, this relay state parameter name is appended as a query parameter to the URL along with the relay state endpoint to return the user to the client application session.</p> <p>To use SAML 2.0 authentication with WorkSpaces, the IdP must support IdP-initiated deep linking for the relay state URL. Consult your IdP documentation for more information.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Describes the enablement status, user access URL, and relay state parameter name that are used for configuring federation with an SAML 2.0 identity provider.',
    ),
  ),
  v.metadata({ ref: 'SamlProperties' }),
)

export type SamlProperties = v.InferOutput<typeof SamlPropertiesSchema>

export const CertificateBasedAuthStatusEnumSchema = v.pipe(
  v.picklist(['DISABLED', 'ENABLED']),
  v.metadata({ ref: 'CertificateBasedAuthStatusEnum' }),
)

export type CertificateBasedAuthStatusEnum = v.InferOutput<
  typeof CertificateBasedAuthStatusEnumSchema
>

export const CertificateAuthorityArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/arn:[\w+=\/,.@-]+:[\w+=\/,.@-]+:[\w+=\/,.@-]*:[0-9]*:[\w+=,.@-]+(\/[\w+=,.@-]+)*/),
    v.minCodePoints(5),
    v.maxCodePoints(200),
  ),
  v.metadata({ ref: 'CertificateAuthorityArn' }),
)

export type CertificateAuthorityArn = v.InferOutput<typeof CertificateAuthorityArnSchema>

export const CertificateBasedAuthPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Status: v.intersect([
          CertificateBasedAuthStatusEnumSchema,
          v.pipe(
            v.any(),
            v.description('The status of the certificate-based authentication properties.'),
          ),
        ]),
        CertificateAuthorityArn: v.intersect([
          CertificateAuthorityArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the Amazon Web Services Certificate Manager Private CA resource.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Describes the properties of the certificate-based authentication you want to use with your WorkSpaces.',
    ),
  ),
  v.metadata({ ref: 'CertificateBasedAuthProperties' }),
)

export type CertificateBasedAuthProperties = v.InferOutput<
  typeof CertificateBasedAuthPropertiesSchema
>

export const WorkspaceDirectorySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DirectoryId: v.intersect([
          DirectoryIdSchema,
          v.pipe(v.any(), v.description('The directory identifier.')),
        ]),
        Alias: v.intersect([AliasSchema, v.pipe(v.any(), v.description('The directory alias.'))]),
        DirectoryName: v.intersect([
          DirectoryNameSchema,
          v.pipe(v.any(), v.description('The name of the directory.')),
        ]),
        RegistrationCode: v.intersect([
          RegistrationCodeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The registration code for the directory. This is the code that users enter in their Amazon WorkSpaces client application to connect to the directory.',
            ),
          ),
        ]),
        SubnetIds: v.intersect([
          SubnetIdsSchema,
          v.pipe(v.any(), v.description('The identifiers of the subnets used with the directory.')),
        ]),
        DnsIpAddresses: v.intersect([
          DnsIpAddressesSchema,
          v.pipe(v.any(), v.description('The IP addresses of the DNS servers for the directory.')),
        ]),
        CustomerUserName: v.intersect([
          UserNameSchema,
          v.pipe(v.any(), v.description('The user name for the service account.')),
        ]),
        IamRoleId: v.intersect([
          ARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier of the IAM role. This is the role that allows Amazon WorkSpaces to make calls to other services, such as Amazon EC2, on your behalf.',
            ),
          ),
        ]),
        DirectoryType: v.intersect([
          WorkspaceDirectoryTypeSchema,
          v.pipe(v.any(), v.description('The directory type.')),
        ]),
        WorkspaceSecurityGroupId: v.intersect([
          SecurityGroupIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier of the security group that is assigned to new WorkSpaces.',
            ),
          ),
        ]),
        State: v.intersect([
          WorkspaceDirectoryStateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The state of the directory\'s registration with Amazon WorkSpaces. After a directory is deregistered, the <code>DEREGISTERED</code> state is returned very briefly before the directory metadata is cleaned up, so this state is rarely returned. To confirm that a directory is deregistered, check for the directory ID by using <a href="https://docs.aws.amazon.com/workspaces/latest/api/API_DescribeWorkspaceDirectories.html"> DescribeWorkspaceDirectories</a>. If the directory ID isn\'t returned, then the directory has been successfully deregistered.',
            ),
          ),
        ]),
        WorkspaceCreationProperties: v.intersect([
          DefaultWorkspaceCreationPropertiesSchema,
          v.pipe(
            v.any(),
            v.description('The default creation properties for all WorkSpaces in the directory.'),
          ),
        ]),
        ipGroupIds: v.intersect([
          IpGroupIdListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifiers of the IP access control groups associated with the directory.',
            ),
          ),
        ]),
        WorkspaceAccessProperties: v.intersect([
          WorkspaceAccessPropertiesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The devices and operating systems that users can use to access WorkSpaces.',
            ),
          ),
        ]),
        Tenancy: v.intersect([
          TenancySchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies whether the directory is dedicated or shared. To use Bring Your Own License (BYOL), this value must be set to <code>DEDICATED</code>. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/byol-windows-images.html">Bring Your Own Windows Desktop Images</a>.',
            ),
          ),
        ]),
        SelfservicePermissions: v.intersect([
          SelfservicePermissionsSchema,
          v.pipe(
            v.any(),
            v.description('The default self-service permissions for WorkSpaces in the directory.'),
          ),
        ]),
        SamlProperties: v.intersect([
          SamlPropertiesSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the enablement status, user access URL, and relay state parameter name that are used for configuring federation with an SAML 2.0 identity provider.',
            ),
          ),
        ]),
        CertificateBasedAuthProperties: v.intersect([
          CertificateBasedAuthPropertiesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The certificate-based authentication properties used to authenticate SAML 2.0 Identity Provider (IdP) user identities to Active Directory for WorkSpaces login.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Describes a directory that is used with Amazon WorkSpaces.'),
  ),
  v.metadata({ ref: 'WorkspaceDirectory' }),
)

export type WorkspaceDirectory = v.InferOutput<typeof WorkspaceDirectorySchema>

export const DirectoryListSchema = v.pipe(
  v.array(WorkspaceDirectorySchema),
  v.metadata({ ref: 'DirectoryList' }),
)

export type DirectoryList = v.InferOutput<typeof DirectoryListSchema>

export const DescribeWorkspaceDirectoriesResultSchema = v.pipe(
  v.partial(
    v.object({
      Directories: v.intersect([
        DirectoryListSchema,
        v.pipe(v.any(), v.description('Information about the directories.')),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeWorkspaceDirectoriesResult' }),
)

export type DescribeWorkspaceDirectoriesResult = v.InferOutput<
  typeof DescribeWorkspaceDirectoriesResultSchema
>

export const DirectoryIdListSchema = v.pipe(
  v.pipe(v.array(DirectoryIdSchema), v.minLength(1), v.maxLength(25)),
  v.metadata({ ref: 'DirectoryIdList' }),
)

export type DirectoryIdList = v.InferOutput<typeof DirectoryIdListSchema>

export const DescribeWorkspaceDirectoriesRequestSchema = v.pipe(
  v.partial(
    v.object({
      DirectoryIds: v.intersect([
        DirectoryIdListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifiers of the directories. If the value is null, all directories are retrieved.',
          ),
        ),
      ]),
      Limit: v.intersect([
        LimitSchema,
        v.pipe(v.any(), v.description('The maximum number of directories to return.')),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeWorkspaceDirectoriesRequest' }),
)

export type DescribeWorkspaceDirectoriesRequest = v.InferOutput<
  typeof DescribeWorkspaceDirectoriesRequestSchema
>

export const ImagePermissionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SharedAccountId: v.intersect([
          AwsAccountSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier of the Amazon Web Services account that an image has been shared with.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Describes the Amazon Web Services accounts that have been granted permission to use a shared image. For more information about sharing images, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/share-custom-image.html"> Share or Unshare a Custom WorkSpaces Image</a>.',
    ),
  ),
  v.metadata({ ref: 'ImagePermission' }),
)

export type ImagePermission = v.InferOutput<typeof ImagePermissionSchema>

export const ImagePermissionsSchema = v.pipe(
  v.array(ImagePermissionSchema),
  v.metadata({ ref: 'ImagePermissions' }),
)

export type ImagePermissions = v.InferOutput<typeof ImagePermissionsSchema>

export const DescribeWorkspaceImagePermissionsResultSchema = v.pipe(
  v.partial(
    v.object({
      ImageId: v.intersect([
        WorkspaceImageIdSchema,
        v.pipe(v.any(), v.description('The identifier of the image.')),
      ]),
      ImagePermissions: v.intersect([
        ImagePermissionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifiers of the Amazon Web Services accounts that the image has been shared with.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeWorkspaceImagePermissionsResult' }),
)

export type DescribeWorkspaceImagePermissionsResult = v.InferOutput<
  typeof DescribeWorkspaceImagePermissionsResultSchema
>

export const DescribeWorkspaceImagePermissionsRequestSchema = v.pipe(
  v.object({
    ImageId: v.intersect([
      WorkspaceImageIdSchema,
      v.pipe(v.any(), v.description('The identifier of the image.')),
    ]),
    NextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        LimitSchema,
        v.pipe(v.any(), v.description('The maximum number of items to return.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'DescribeWorkspaceImagePermissionsRequest' }),
)

export type DescribeWorkspaceImagePermissionsRequest = v.InferOutput<
  typeof DescribeWorkspaceImagePermissionsRequestSchema
>

export const WorkspaceImageErrorCodeSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'WorkspaceImageErrorCode' }),
)

export type WorkspaceImageErrorCode = v.InferOutput<typeof WorkspaceImageErrorCodeSchema>

export const UpdateDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_.\/() -]+$/), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'UpdateDescription' }),
)

export type UpdateDescription = v.InferOutput<typeof UpdateDescriptionSchema>

export const UpdateResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        UpdateAvailable: v.intersect([
          BooleanObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether updated drivers or other components are available for the specified WorkSpace image.',
            ),
          ),
        ]),
        Description: v.intersect([
          UpdateDescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'A description of whether updates for the WorkSpace image are pending or available.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Describes whether a WorkSpace image needs to be updated with the latest drivers and other components required by Amazon WorkSpaces.</p> <note> <p>Only Windows 10 WorkSpace images can be programmatically updated at this time.</p> </note>',
    ),
  ),
  v.metadata({ ref: 'UpdateResult' }),
)

export type UpdateResult = v.InferOutput<typeof UpdateResultSchema>

export const WorkspaceImageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ImageId: v.intersect([
          WorkspaceImageIdSchema,
          v.pipe(v.any(), v.description('The identifier of the image.')),
        ]),
        Name: v.intersect([
          WorkspaceImageNameSchema,
          v.pipe(v.any(), v.description('The name of the image.')),
        ]),
        Description: v.intersect([
          WorkspaceImageDescriptionSchema,
          v.pipe(v.any(), v.description('The description of the image.')),
        ]),
        OperatingSystem: v.intersect([
          OperatingSystemSchema,
          v.pipe(v.any(), v.description('The operating system that the image is running. ')),
        ]),
        State: v.intersect([
          WorkspaceImageStateSchema,
          v.pipe(v.any(), v.description('The status of the image.')),
        ]),
        RequiredTenancy: v.intersect([
          WorkspaceImageRequiredTenancySchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies whether the image is running on dedicated hardware. When Bring Your Own License (BYOL) is enabled, this value is set to <code>DEDICATED</code>. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/byol-windows-images.html">Bring Your Own Windows Desktop Images</a>.',
            ),
          ),
        ]),
        ErrorCode: v.intersect([
          WorkspaceImageErrorCodeSchema,
          v.pipe(v.any(), v.description('The error code that is returned for the image.')),
        ]),
        ErrorMessage: v.intersect([
          DescriptionSchema,
          v.pipe(
            v.any(),
            v.description('The text of the error message that is returned for the image.'),
          ),
        ]),
        Created: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date when the image was created. If the image has been shared, the Amazon Web Services account that the image has been shared with sees the original creation date of the image.',
            ),
          ),
        ]),
        OwnerAccountId: v.intersect([
          AwsAccountSchema,
          v.pipe(
            v.any(),
            v.description('The identifier of the Amazon Web Services account that owns the image.'),
          ),
        ]),
        Updates: v.intersect([
          UpdateResultSchema,
          v.pipe(
            v.any(),
            v.description('The updates (if any) that are available for the specified image.'),
          ),
        ]),
      }),
    ),
    v.description('Describes a WorkSpace image.'),
  ),
  v.metadata({ ref: 'WorkspaceImage' }),
)

export type WorkspaceImage = v.InferOutput<typeof WorkspaceImageSchema>

export const WorkspaceImageListSchema = v.pipe(
  v.array(WorkspaceImageSchema),
  v.metadata({ ref: 'WorkspaceImageList' }),
)

export type WorkspaceImageList = v.InferOutput<typeof WorkspaceImageListSchema>

export const DescribeWorkspaceImagesResultSchema = v.pipe(
  v.partial(
    v.object({
      Images: v.intersect([
        WorkspaceImageListSchema,
        v.pipe(v.any(), v.description('Information about the images.')),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeWorkspaceImagesResult' }),
)

export type DescribeWorkspaceImagesResult = v.InferOutput<
  typeof DescribeWorkspaceImagesResultSchema
>

export const WorkspaceImageIdListSchema = v.pipe(
  v.pipe(v.array(WorkspaceImageIdSchema), v.minLength(1), v.maxLength(25)),
  v.metadata({ ref: 'WorkspaceImageIdList' }),
)

export type WorkspaceImageIdList = v.InferOutput<typeof WorkspaceImageIdListSchema>

export const ImageTypeSchema = v.pipe(
  v.picklist(['OWNED', 'SHARED']),
  v.metadata({ ref: 'ImageType' }),
)

export type ImageType = v.InferOutput<typeof ImageTypeSchema>

export const DescribeWorkspaceImagesRequestSchema = v.pipe(
  v.partial(
    v.object({
      ImageIds: v.intersect([
        WorkspaceImageIdListSchema,
        v.pipe(v.any(), v.description('The identifier of the image.')),
      ]),
      ImageType: v.intersect([
        ImageTypeSchema,
        v.pipe(v.any(), v.description('The type (owned or shared) of the image.')),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        LimitSchema,
        v.pipe(v.any(), v.description('The maximum number of items to return.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeWorkspaceImagesRequest' }),
)

export type DescribeWorkspaceImagesRequest = v.InferOutput<
  typeof DescribeWorkspaceImagesRequestSchema
>

export const SnapshotSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SnapshotTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time when the snapshot was created.')),
        ]),
      }),
    ),
    v.description('Describes a snapshot.'),
  ),
  v.metadata({ ref: 'Snapshot' }),
)

export type Snapshot = v.InferOutput<typeof SnapshotSchema>

export const SnapshotListSchema = v.pipe(
  v.array(SnapshotSchema),
  v.metadata({ ref: 'SnapshotList' }),
)

export type SnapshotList = v.InferOutput<typeof SnapshotListSchema>

export const DescribeWorkspaceSnapshotsResultSchema = v.pipe(
  v.partial(
    v.object({
      RebuildSnapshots: v.intersect([
        SnapshotListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the snapshots that can be used to rebuild a WorkSpace. These snapshots include the user volume.',
          ),
        ),
      ]),
      RestoreSnapshots: v.intersect([
        SnapshotListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the snapshots that can be used to restore a WorkSpace. These snapshots include both the root volume and the user volume.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeWorkspaceSnapshotsResult' }),
)

export type DescribeWorkspaceSnapshotsResult = v.InferOutput<
  typeof DescribeWorkspaceSnapshotsResultSchema
>

export const DescribeWorkspaceSnapshotsRequestSchema = v.pipe(
  v.object({
    WorkspaceId: v.intersect([
      WorkspaceIdSchema,
      v.pipe(v.any(), v.description('The identifier of the WorkSpace.')),
    ]),
  }),
  v.metadata({ ref: 'DescribeWorkspaceSnapshotsRequest' }),
)

export type DescribeWorkspaceSnapshotsRequest = v.InferOutput<
  typeof DescribeWorkspaceSnapshotsRequestSchema
>

export const DescribeWorkspacesResultSchema = v.pipe(
  v.partial(
    v.object({
      Workspaces: v.intersect([
        WorkspaceListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Information about the WorkSpaces.</p> <p>Because <a>CreateWorkspaces</a> is an asynchronous operation, some of the returned information could be incomplete.</p>',
          ),
        ),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeWorkspacesResult' }),
)

export type DescribeWorkspacesResult = v.InferOutput<typeof DescribeWorkspacesResultSchema>

export const WorkspaceIdListSchema = v.pipe(
  v.pipe(v.array(WorkspaceIdSchema), v.minLength(1), v.maxLength(25)),
  v.metadata({ ref: 'WorkspaceIdList' }),
)

export type WorkspaceIdList = v.InferOutput<typeof WorkspaceIdListSchema>

export const DescribeWorkspacesRequestSchema = v.pipe(
  v.partial(
    v.object({
      WorkspaceIds: v.intersect([
        WorkspaceIdListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The identifiers of the WorkSpaces. You cannot combine this parameter with any other filter.</p> <p>Because the <a>CreateWorkspaces</a> operation is asynchronous, the identifier it returns is not immediately available. If you immediately call <a>DescribeWorkspaces</a> with this identifier, no information is returned.</p>',
          ),
        ),
      ]),
      DirectoryId: v.intersect([
        DirectoryIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the directory. In addition, you can optionally specify a specific directory user (see <code>UserName</code>). You cannot combine this parameter with any other filter.',
          ),
        ),
      ]),
      UserName: v.intersect([
        UserNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the directory user. You must specify this parameter with <code>DirectoryId</code>.',
          ),
        ),
      ]),
      BundleId: v.intersect([
        BundleIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the bundle. All WorkSpaces that are created from this bundle are retrieved. You cannot combine this parameter with any other filter.',
          ),
        ),
      ]),
      Limit: v.intersect([
        LimitSchema,
        v.pipe(v.any(), v.description('The maximum number of items to return.')),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeWorkspacesRequest' }),
)

export type DescribeWorkspacesRequest = v.InferOutput<typeof DescribeWorkspacesRequestSchema>

export const ConnectionStateSchema = v.pipe(
  v.picklist(['CONNECTED', 'DISCONNECTED', 'UNKNOWN']),
  v.metadata({ ref: 'ConnectionState' }),
)

export type ConnectionState = v.InferOutput<typeof ConnectionStateSchema>

export const WorkspaceConnectionStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        WorkspaceId: v.intersect([
          WorkspaceIdSchema,
          v.pipe(v.any(), v.description('The identifier of the WorkSpace.')),
        ]),
        ConnectionState: v.intersect([
          ConnectionStateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The connection state of the WorkSpace. The connection state is unknown if the WorkSpace is stopped.',
            ),
          ),
        ]),
        ConnectionStateCheckTimestamp: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The timestamp of the connection status check.')),
        ]),
        LastKnownUserConnectionTimestamp: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The timestamp of the last known user connection.')),
        ]),
      }),
    ),
    v.description('Describes the connection status of a WorkSpace.'),
  ),
  v.metadata({ ref: 'WorkspaceConnectionStatus' }),
)

export type WorkspaceConnectionStatus = v.InferOutput<typeof WorkspaceConnectionStatusSchema>

export const WorkspaceConnectionStatusListSchema = v.pipe(
  v.array(WorkspaceConnectionStatusSchema),
  v.metadata({ ref: 'WorkspaceConnectionStatusList' }),
)

export type WorkspaceConnectionStatusList = v.InferOutput<
  typeof WorkspaceConnectionStatusListSchema
>

export const DescribeWorkspacesConnectionStatusResultSchema = v.pipe(
  v.partial(
    v.object({
      WorkspacesConnectionStatus: v.intersect([
        WorkspaceConnectionStatusListSchema,
        v.pipe(v.any(), v.description('Information about the connection status of the WorkSpace.')),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeWorkspacesConnectionStatusResult' }),
)

export type DescribeWorkspacesConnectionStatusResult = v.InferOutput<
  typeof DescribeWorkspacesConnectionStatusResultSchema
>

export const DescribeWorkspacesConnectionStatusRequestSchema = v.pipe(
  v.partial(
    v.object({
      WorkspaceIds: v.intersect([
        WorkspaceIdListSchema,
        v.pipe(
          v.any(),
          v.description('The identifiers of the WorkSpaces. You can specify up to 25 WorkSpaces.'),
        ),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeWorkspacesConnectionStatusRequest' }),
)

export type DescribeWorkspacesConnectionStatusRequest = v.InferOutput<
  typeof DescribeWorkspacesConnectionStatusRequestSchema
>

export const DisassociateConnectionAliasResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateConnectionAliasResult' }),
)

export type DisassociateConnectionAliasResult = v.InferOutput<
  typeof DisassociateConnectionAliasResultSchema
>

export const DisassociateConnectionAliasRequestSchema = v.pipe(
  v.object({
    AliasId: v.intersect([
      ConnectionAliasIdSchema,
      v.pipe(v.any(), v.description('The identifier of the connection alias to disassociate.')),
    ]),
  }),
  v.metadata({ ref: 'DisassociateConnectionAliasRequest' }),
)

export type DisassociateConnectionAliasRequest = v.InferOutput<
  typeof DisassociateConnectionAliasRequestSchema
>

export const DisassociateIpGroupsResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateIpGroupsResult' }),
)

export type DisassociateIpGroupsResult = v.InferOutput<typeof DisassociateIpGroupsResultSchema>

export const DisassociateIpGroupsRequestSchema = v.pipe(
  v.object({
    DirectoryId: v.intersect([
      DirectoryIdSchema,
      v.pipe(v.any(), v.description('The identifier of the directory.')),
    ]),
    GroupIds: v.intersect([
      IpGroupIdListSchema,
      v.pipe(v.any(), v.description('The identifiers of one or more IP access control groups.')),
    ]),
  }),
  v.metadata({ ref: 'DisassociateIpGroupsRequest' }),
)

export type DisassociateIpGroupsRequest = v.InferOutput<typeof DisassociateIpGroupsRequestSchema>

export const ImportClientBrandingResultSchema = v.pipe(
  v.partial(
    v.object({
      DeviceTypeWindows: v.intersect([
        DefaultClientBrandingAttributesSchema,
        v.pipe(v.any(), v.description('The branding information configured for Windows devices.')),
      ]),
      DeviceTypeOsx: v.intersect([
        DefaultClientBrandingAttributesSchema,
        v.pipe(v.any(), v.description('The branding information configured for macOS devices.')),
      ]),
      DeviceTypeAndroid: v.intersect([
        DefaultClientBrandingAttributesSchema,
        v.pipe(v.any(), v.description('The branding information configured for Android devices.')),
      ]),
      DeviceTypeIos: v.intersect([
        IosClientBrandingAttributesSchema,
        v.pipe(v.any(), v.description('The branding information configured for iOS devices.')),
      ]),
      DeviceTypeLinux: v.intersect([
        DefaultClientBrandingAttributesSchema,
        v.pipe(v.any(), v.description('The branding information configured for Linux devices.')),
      ]),
      DeviceTypeWeb: v.intersect([
        DefaultClientBrandingAttributesSchema,
        v.pipe(v.any(), v.description('The branding information configured for web access.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ImportClientBrandingResult' }),
)

export type ImportClientBrandingResult = v.InferOutput<typeof ImportClientBrandingResultSchema>

export const DefaultLogoSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1500000)),
  v.metadata({ ref: 'DefaultLogo' }),
)

export type DefaultLogo = v.InferOutput<typeof DefaultLogoSchema>

export const DefaultImportClientBrandingAttributesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Logo: v.intersect([
          DefaultLogoSchema,
          v.pipe(
            v.any(),
            v.description(
              'The logo. The only image format accepted is a binary data object that is converted from a <code>.png</code> file.',
            ),
          ),
        ]),
        SupportEmail: v.intersect([
          ClientEmailSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The support email. The company's customer support email address.</p> <note> <ul> <li> <p>In each platform type, the <code>SupportEmail</code> and <code>SupportLink</code> parameters are mutually exclusive. You can specify one parameter for each platform type, but not both.</p> </li> <li> <p>The default email is <code>workspaces-feedback@amazon.com</code>.</p> </li> </ul> </note>",
            ),
          ),
        ]),
        SupportLink: v.intersect([
          ClientUrlSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The support link. The link for the company's customer support page for their WorkSpace.</p> <note> <ul> <li> <p>In each platform type, the <code>SupportEmail</code> and <code>SupportLink</code> parameters are mutually exclusive. You can specify one parameter for each platform type, but not both.</p> </li> <li> <p>The default support link is <code>workspaces-feedback@amazon.com</code>.</p> </li> </ul> </note>",
            ),
          ),
        ]),
        ForgotPasswordLink: v.intersect([
          ClientUrlSchema,
          v.pipe(
            v.any(),
            v.description(
              'The forgotten password link. This is the web address that users can go to if they forget the password for their WorkSpace.',
            ),
          ),
        ]),
        LoginMessage: v.intersect([
          LoginMessageSchema,
          v.pipe(
            v.any(),
            v.description(
              'The login message. Specified as a key value pair, in which the key is a locale and the value is the localized message for that locale. The only key supported is <code>en_US</code>. The HTML tags supported include the following: <code>a, b, blockquote, br, cite, code, dd, dl, dt, div, em, i, li, ol, p, pre, q, small, span, strike, strong, sub, sup, u, ul</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>The default client branding attributes to be imported. These attributes display on the client login screen.</p> <important> <p>Client branding attributes are public facing. Ensure that you do not include sensitive information.</p> </important>',
    ),
  ),
  v.metadata({ ref: 'DefaultImportClientBrandingAttributes' }),
)

export type DefaultImportClientBrandingAttributes = v.InferOutput<
  typeof DefaultImportClientBrandingAttributesSchema
>

export const IosLogoSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(447000)),
  v.metadata({ ref: 'IosLogo' }),
)

export type IosLogo = v.InferOutput<typeof IosLogoSchema>

export const Ios2XLogoSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1770000)),
  v.metadata({ ref: 'Ios2XLogo' }),
)

export type Ios2XLogo = v.InferOutput<typeof Ios2XLogoSchema>

export const Ios3XLogoSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1770000)),
  v.metadata({ ref: 'Ios3XLogo' }),
)

export type Ios3XLogo = v.InferOutput<typeof Ios3XLogoSchema>

export const IosImportClientBrandingAttributesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Logo: v.intersect([
          IosLogoSchema,
          v.pipe(
            v.any(),
            v.description(
              'The logo. This is the standard-resolution display that has a 1:1 pixel density (or @1x), where one pixel is equal to one point. The only image format accepted is a binary data object that is converted from a <code>.png</code> file.',
            ),
          ),
        ]),
        Logo2x: v.intersect([
          Ios2XLogoSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The @2x version of the logo. This is the higher resolution display that offers a scale factor of 2.0 (or @2x). The only image format accepted is a binary data object that is converted from a <code>.png</code> file.</p> <note> <p> For more information about iOS image size and resolution, see <a href="https://developer.apple.com/design/human-interface-guidelines/ios/icons-and-images/image-size-and-resolution/">Image Size and Resolution </a> in the <i>Apple Human Interface Guidelines</i>.</p> </note>',
            ),
          ),
        ]),
        Logo3x: v.intersect([
          Ios3XLogoSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The @3x version of the logo. This is the higher resolution display that offers a scale factor of 3.0 (or @3x). The only image format accepted is a binary data object that is converted from a <code>.png</code> file.</p> <note> <p> For more information about iOS image size and resolution, see <a href="https://developer.apple.com/design/human-interface-guidelines/ios/icons-and-images/image-size-and-resolution/">Image Size and Resolution </a> in the <i>Apple Human Interface Guidelines</i>.</p> </note>',
            ),
          ),
        ]),
        SupportEmail: v.intersect([
          ClientEmailSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The support email. The company's customer support email address.</p> <note> <ul> <li> <p>In each platform type, the <code>SupportEmail</code> and <code>SupportLink</code> parameters are mutually exclusive. You can specify one parameter for each platform type, but not both.</p> </li> <li> <p>The default email is <code>workspaces-feedback@amazon.com</code>.</p> </li> </ul> </note>",
            ),
          ),
        ]),
        SupportLink: v.intersect([
          ClientUrlSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The support link. The link for the company's customer support page for their WorkSpace.</p> <note> <ul> <li> <p>In each platform type, the <code>SupportEmail</code> and <code>SupportLink</code> parameters are mutually exclusive. You can specify one parameter for each platform type, but not both.</p> </li> <li> <p>The default support link is <code>workspaces-feedback@amazon.com</code>.</p> </li> </ul> </note>",
            ),
          ),
        ]),
        ForgotPasswordLink: v.intersect([
          ClientUrlSchema,
          v.pipe(
            v.any(),
            v.description(
              'The forgotten password link. This is the web address that users can go to if they forget the password for their WorkSpace.',
            ),
          ),
        ]),
        LoginMessage: v.intersect([
          LoginMessageSchema,
          v.pipe(
            v.any(),
            v.description(
              'The login message. Specified as a key value pair, in which the key is a locale and the value is the localized message for that locale. The only key supported is <code>en_US</code>. The HTML tags supported include the following: <code>a, b, blockquote, br, cite, code, dd, dl, dt, div, em, i, li, ol, p, pre, q, small, span, strike, strong, sub, sup, u, ul</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>The client branding attributes to import for iOS device types. These attributes are displayed on the iOS client login screen.</p> <important> <p>Client branding attributes are public facing. Ensure you do not include sensitive information.</p> </important>',
    ),
  ),
  v.metadata({ ref: 'IosImportClientBrandingAttributes' }),
)

export type IosImportClientBrandingAttributes = v.InferOutput<
  typeof IosImportClientBrandingAttributesSchema
>

export const ImportClientBrandingRequestSchema = v.pipe(
  v.object({
    ResourceId: v.intersect([
      DirectoryIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The directory identifier of the WorkSpace for which you want to import client branding.',
        ),
      ),
    ]),
    DeviceTypeWindows: v.optional(
      v.intersect([
        DefaultImportClientBrandingAttributesSchema,
        v.pipe(v.any(), v.description('The branding information to import for Windows devices.')),
      ]),
    ),
    DeviceTypeOsx: v.optional(
      v.intersect([
        DefaultImportClientBrandingAttributesSchema,
        v.pipe(v.any(), v.description('The branding information to import for macOS devices.')),
      ]),
    ),
    DeviceTypeAndroid: v.optional(
      v.intersect([
        DefaultImportClientBrandingAttributesSchema,
        v.pipe(v.any(), v.description('The branding information to import for Android devices.')),
      ]),
    ),
    DeviceTypeIos: v.optional(
      v.intersect([
        IosImportClientBrandingAttributesSchema,
        v.pipe(v.any(), v.description('The branding information to import for iOS devices.')),
      ]),
    ),
    DeviceTypeLinux: v.optional(
      v.intersect([
        DefaultImportClientBrandingAttributesSchema,
        v.pipe(v.any(), v.description('The branding information to import for Linux devices.')),
      ]),
    ),
    DeviceTypeWeb: v.optional(
      v.intersect([
        DefaultImportClientBrandingAttributesSchema,
        v.pipe(v.any(), v.description('The branding information to import for web access.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'ImportClientBrandingRequest' }),
)

export type ImportClientBrandingRequest = v.InferOutput<typeof ImportClientBrandingRequestSchema>

export const ImportWorkspaceImageResultSchema = v.pipe(
  v.partial(
    v.object({
      ImageId: v.intersect([
        WorkspaceImageIdSchema,
        v.pipe(v.any(), v.description('The identifier of the WorkSpace image.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ImportWorkspaceImageResult' }),
)

export type ImportWorkspaceImageResult = v.InferOutput<typeof ImportWorkspaceImageResultSchema>

export const Ec2ImageIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^ami\-([a-f0-9]{8}|[a-f0-9]{17})$/)),
  v.metadata({ ref: 'Ec2ImageId' }),
)

export type Ec2ImageId = v.InferOutput<typeof Ec2ImageIdSchema>

export const WorkspaceImageIngestionProcessSchema = v.pipe(
  v.picklist([
    'BYOL_REGULAR',
    'BYOL_GRAPHICS',
    'BYOL_GRAPHICSPRO',
    'BYOL_GRAPHICS_G4DN',
    'BYOL_REGULAR_WSP',
    'BYOL_REGULAR_BYOP',
    'BYOL_GRAPHICS_G4DN_BYOP',
  ]),
  v.metadata({ ref: 'WorkspaceImageIngestionProcess' }),
)

export type WorkspaceImageIngestionProcess = v.InferOutput<
  typeof WorkspaceImageIngestionProcessSchema
>

export const ApplicationSchema = v.pipe(
  v.picklist(['Microsoft_Office_2016', 'Microsoft_Office_2019']),
  v.metadata({ ref: 'Application' }),
)

export type Application = v.InferOutput<typeof ApplicationSchema>

export const ApplicationListSchema = v.pipe(
  v.pipe(v.array(ApplicationSchema), v.minLength(1), v.maxLength(5)),
  v.metadata({ ref: 'ApplicationList' }),
)

export type ApplicationList = v.InferOutput<typeof ApplicationListSchema>

export const ImportWorkspaceImageRequestSchema = v.pipe(
  v.object({
    Ec2ImageId: v.intersect([
      Ec2ImageIdSchema,
      v.pipe(v.any(), v.description('The identifier of the EC2 image.')),
    ]),
    IngestionProcess: v.intersect([
      WorkspaceImageIngestionProcessSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The ingestion process to be used when importing the image, depending on which protocol you want to use for your BYOL Workspace image, either PCoIP, WorkSpaces Streaming Protocol (WSP), or bring your own protocol (BYOP). To use WSP, specify a value that ends in <code>_WSP</code>. To use PCoIP, specify a value that does not end in <code>_WSP</code>. To use BYOP, specify a value that ends in <code>_BYOP</code>.</p> <p>For non-GPU-enabled bundles (bundles other than Graphics or GraphicsPro), specify <code>BYOL_REGULAR</code>, <code>BYOL_REGULAR_WSP</code>, or <code>BYOL_REGULAR_BYOP</code>, depending on the protocol.</p> <note> <p>The <code>BYOL_REGULAR_BYOP</code> and <code>BYOL_GRAPHICS_G4DN_BYOP</code> values are only supported by Amazon WorkSpaces Core. Contact your account team to be allow-listed to use these values. For more information, see <a href="http://aws.amazon.com/workspaces/core/">Amazon WorkSpaces Core</a>.</p> </note>',
        ),
      ),
    ]),
    ImageName: v.intersect([
      WorkspaceImageNameSchema,
      v.pipe(v.any(), v.description('The name of the WorkSpace image.')),
    ]),
    ImageDescription: v.intersect([
      WorkspaceImageDescriptionSchema,
      v.pipe(v.any(), v.description('The description of the WorkSpace image.')),
    ]),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description('The tags. Each WorkSpaces resource can have a maximum of 50 tags.'),
        ),
      ]),
    ),
    Applications: v.optional(
      v.intersect([
        ApplicationListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If specified, the version of Microsoft Office to subscribe to. Valid only for Windows 10 BYOL images. For more information about subscribing to Office for BYOL images, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/byol-windows-images.html"> Bring Your Own Windows Desktop Licenses</a>.</p> <note> <p>Although this parameter is an array, only one item is allowed at this time.</p> </note>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ImportWorkspaceImageRequest' }),
)

export type ImportWorkspaceImageRequest = v.InferOutput<typeof ImportWorkspaceImageRequestSchema>

export const DedicatedTenancyCidrRangeListSchema = v.pipe(
  v.array(DedicatedTenancyManagementCidrRangeSchema),
  v.metadata({ ref: 'DedicatedTenancyCidrRangeList' }),
)

export type DedicatedTenancyCidrRangeList = v.InferOutput<
  typeof DedicatedTenancyCidrRangeListSchema
>

export const ListAvailableManagementCidrRangesResultSchema = v.pipe(
  v.partial(
    v.object({
      ManagementCidrRanges: v.intersect([
        DedicatedTenancyCidrRangeListSchema,
        v.pipe(
          v.any(),
          v.description('The list of available IP address ranges, specified as IPv4 CIDR blocks.'),
        ),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListAvailableManagementCidrRangesResult' }),
)

export type ListAvailableManagementCidrRangesResult = v.InferOutput<
  typeof ListAvailableManagementCidrRangesResultSchema
>

export const ManagementCidrRangeConstraintSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])(\/(3[0-2]|[1-2][0-9]|[0-9]))$/,
    ),
  ),
  v.metadata({ ref: 'ManagementCidrRangeConstraint' }),
)

export type ManagementCidrRangeConstraint = v.InferOutput<
  typeof ManagementCidrRangeConstraintSchema
>

export const ManagementCidrRangeMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5)),
  v.metadata({ ref: 'ManagementCidrRangeMaxResults' }),
)

export type ManagementCidrRangeMaxResults = v.InferOutput<
  typeof ManagementCidrRangeMaxResultsSchema
>

export const ListAvailableManagementCidrRangesRequestSchema = v.pipe(
  v.object({
    ManagementCidrRangeConstraint: v.intersect([
      ManagementCidrRangeConstraintSchema,
      v.pipe(
        v.any(),
        v.description(
          'The IP address range to search. Specify an IP address range that is compatible with your network and in CIDR notation (that is, specify the range as an IPv4 CIDR block).',
        ),
      ),
    ]),
    MaxResults: v.optional(
      v.intersect([
        ManagementCidrRangeMaxResultsSchema,
        v.pipe(v.any(), v.description('The maximum number of items to return.')),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListAvailableManagementCidrRangesRequest' }),
)

export type ListAvailableManagementCidrRangesRequest = v.InferOutput<
  typeof ListAvailableManagementCidrRangesRequestSchema
>

export const MigrateWorkspaceResultSchema = v.pipe(
  v.partial(
    v.object({
      SourceWorkspaceId: v.intersect([
        WorkspaceIdSchema,
        v.pipe(
          v.any(),
          v.description('The original identifier of the WorkSpace that is being migrated.'),
        ),
      ]),
      TargetWorkspaceId: v.intersect([
        WorkspaceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The new identifier of the WorkSpace that is being migrated. If the migration does not succeed, the target WorkSpace ID will not be used, and the WorkSpace will still have the original WorkSpace ID.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'MigrateWorkspaceResult' }),
)

export type MigrateWorkspaceResult = v.InferOutput<typeof MigrateWorkspaceResultSchema>

export const MigrateWorkspaceRequestSchema = v.pipe(
  v.object({
    SourceWorkspaceId: v.intersect([
      WorkspaceIdSchema,
      v.pipe(v.any(), v.description('The identifier of the WorkSpace to migrate from.')),
    ]),
    BundleId: v.intersect([
      BundleIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the target bundle type to migrate the WorkSpace to.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'MigrateWorkspaceRequest' }),
)

export type MigrateWorkspaceRequest = v.InferOutput<typeof MigrateWorkspaceRequestSchema>

export const OperationInProgressExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'OperationInProgressException' }),
)

export type OperationInProgressException = v.InferOutput<typeof OperationInProgressExceptionSchema>

export const ModifyAccountResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ModifyAccountResult' }),
)

export type ModifyAccountResult = v.InferOutput<typeof ModifyAccountResultSchema>

export const DedicatedTenancySupportEnumSchema = v.pipe(
  v.literal('ENABLED'),
  v.metadata({ ref: 'DedicatedTenancySupportEnum' }),
)

export type DedicatedTenancySupportEnum = v.InferOutput<typeof DedicatedTenancySupportEnumSchema>

export const ModifyAccountRequestSchema = v.pipe(
  v.partial(
    v.object({
      DedicatedTenancySupport: v.intersect([
        DedicatedTenancySupportEnumSchema,
        v.pipe(v.any(), v.description('The status of BYOL.')),
      ]),
      DedicatedTenancyManagementCidrRange: v.intersect([
        DedicatedTenancyManagementCidrRangeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The IP address range, specified as an IPv4 CIDR block, for the management network interface. Specify an IP address range that is compatible with your network and in CIDR notation (that is, specify the range as an IPv4 CIDR block). The CIDR block size must be /16 (for example, 203.0.113.25/16). It must also be specified as available by the <code>ListAvailableManagementCidrRanges</code> operation.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ModifyAccountRequest' }),
)

export type ModifyAccountRequest = v.InferOutput<typeof ModifyAccountRequestSchema>

export const ModifyCertificateBasedAuthPropertiesResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ModifyCertificateBasedAuthPropertiesResult' }),
)

export type ModifyCertificateBasedAuthPropertiesResult = v.InferOutput<
  typeof ModifyCertificateBasedAuthPropertiesResultSchema
>

export const DeletableCertificateBasedAuthPropertySchema = v.pipe(
  v.literal('CERTIFICATE_BASED_AUTH_PROPERTIES_CERTIFICATE_AUTHORITY_ARN'),
  v.metadata({ ref: 'DeletableCertificateBasedAuthProperty' }),
)

export type DeletableCertificateBasedAuthProperty = v.InferOutput<
  typeof DeletableCertificateBasedAuthPropertySchema
>

export const DeletableCertificateBasedAuthPropertiesListSchema = v.pipe(
  v.array(DeletableCertificateBasedAuthPropertySchema),
  v.metadata({ ref: 'DeletableCertificateBasedAuthPropertiesList' }),
)

export type DeletableCertificateBasedAuthPropertiesList = v.InferOutput<
  typeof DeletableCertificateBasedAuthPropertiesListSchema
>

export const ModifyCertificateBasedAuthPropertiesRequestSchema = v.pipe(
  v.object({
    ResourceId: v.intersect([
      DirectoryIdSchema,
      v.pipe(v.any(), v.description('The resource identifiers, in the form of directory IDs.')),
    ]),
    CertificateBasedAuthProperties: v.optional(
      v.intersect([
        CertificateBasedAuthPropertiesSchema,
        v.pipe(v.any(), v.description('The properties of the certificate-based authentication.')),
      ]),
    ),
    PropertiesToDelete: v.optional(
      v.intersect([
        DeletableCertificateBasedAuthPropertiesListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The properties of the certificate-based authentication you want to delete.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ModifyCertificateBasedAuthPropertiesRequest' }),
)

export type ModifyCertificateBasedAuthPropertiesRequest = v.InferOutput<
  typeof ModifyCertificateBasedAuthPropertiesRequestSchema
>

export const ModifyClientPropertiesResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ModifyClientPropertiesResult' }),
)

export type ModifyClientPropertiesResult = v.InferOutput<typeof ModifyClientPropertiesResultSchema>

export const ModifyClientPropertiesRequestSchema = v.pipe(
  v.object({
    ResourceId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The resource identifiers, in the form of directory IDs.')),
    ]),
    ClientProperties: v.intersect([
      ClientPropertiesSchema,
      v.pipe(v.any(), v.description('Information about the Amazon WorkSpaces client.')),
    ]),
  }),
  v.metadata({ ref: 'ModifyClientPropertiesRequest' }),
)

export type ModifyClientPropertiesRequest = v.InferOutput<
  typeof ModifyClientPropertiesRequestSchema
>

export const ModifySamlPropertiesResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ModifySamlPropertiesResult' }),
)

export type ModifySamlPropertiesResult = v.InferOutput<typeof ModifySamlPropertiesResultSchema>

export const DeletableSamlPropertySchema = v.pipe(
  v.picklist(['SAML_PROPERTIES_USER_ACCESS_URL', 'SAML_PROPERTIES_RELAY_STATE_PARAMETER_NAME']),
  v.metadata({ ref: 'DeletableSamlProperty' }),
)

export type DeletableSamlProperty = v.InferOutput<typeof DeletableSamlPropertySchema>

export const DeletableSamlPropertiesListSchema = v.pipe(
  v.array(DeletableSamlPropertySchema),
  v.metadata({ ref: 'DeletableSamlPropertiesList' }),
)

export type DeletableSamlPropertiesList = v.InferOutput<typeof DeletableSamlPropertiesListSchema>

export const ModifySamlPropertiesRequestSchema = v.pipe(
  v.object({
    ResourceId: v.intersect([
      DirectoryIdSchema,
      v.pipe(
        v.any(),
        v.description('The directory identifier for which you want to configure SAML properties.'),
      ),
    ]),
    SamlProperties: v.optional(
      v.intersect([
        SamlPropertiesSchema,
        v.pipe(v.any(), v.description('The properties for configuring SAML 2.0 authentication.')),
      ]),
    ),
    PropertiesToDelete: v.optional(
      v.intersect([
        DeletableSamlPropertiesListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The SAML properties to delete as part of your request.</p> <p>Specify one of the following options:</p> <ul> <li> <p> <code>SAML_PROPERTIES_USER_ACCESS_URL</code> to delete the user access URL.</p> </li> <li> <p> <code>SAML_PROPERTIES_RELAY_STATE_PARAMETER_NAME</code> to delete the relay state parameter name.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ModifySamlPropertiesRequest' }),
)

export type ModifySamlPropertiesRequest = v.InferOutput<typeof ModifySamlPropertiesRequestSchema>

export const ModifySelfservicePermissionsResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ModifySelfservicePermissionsResult' }),
)

export type ModifySelfservicePermissionsResult = v.InferOutput<
  typeof ModifySelfservicePermissionsResultSchema
>

export const ModifySelfservicePermissionsRequestSchema = v.pipe(
  v.object({
    ResourceId: v.intersect([
      DirectoryIdSchema,
      v.pipe(v.any(), v.description('The identifier of the directory.')),
    ]),
    SelfservicePermissions: v.intersect([
      SelfservicePermissionsSchema,
      v.pipe(
        v.any(),
        v.description('The permissions to enable or disable self-service capabilities.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'ModifySelfservicePermissionsRequest' }),
)

export type ModifySelfservicePermissionsRequest = v.InferOutput<
  typeof ModifySelfservicePermissionsRequestSchema
>

export const ModifyWorkspaceAccessPropertiesResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ModifyWorkspaceAccessPropertiesResult' }),
)

export type ModifyWorkspaceAccessPropertiesResult = v.InferOutput<
  typeof ModifyWorkspaceAccessPropertiesResultSchema
>

export const ModifyWorkspaceAccessPropertiesRequestSchema = v.pipe(
  v.object({
    ResourceId: v.intersect([
      DirectoryIdSchema,
      v.pipe(v.any(), v.description('The identifier of the directory.')),
    ]),
    WorkspaceAccessProperties: v.intersect([
      WorkspaceAccessPropertiesSchema,
      v.pipe(
        v.any(),
        v.description('The device types and operating systems to enable or disable for access.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'ModifyWorkspaceAccessPropertiesRequest' }),
)

export type ModifyWorkspaceAccessPropertiesRequest = v.InferOutput<
  typeof ModifyWorkspaceAccessPropertiesRequestSchema
>

export const ModifyWorkspaceCreationPropertiesResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ModifyWorkspaceCreationPropertiesResult' }),
)

export type ModifyWorkspaceCreationPropertiesResult = v.InferOutput<
  typeof ModifyWorkspaceCreationPropertiesResultSchema
>

export const WorkspaceCreationPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EnableWorkDocs: v.intersect([
          BooleanObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Indicates whether Amazon WorkDocs is enabled for your WorkSpaces.</p> <note> <p>If WorkDocs is already enabled for a WorkSpaces directory and you disable it, new WorkSpaces launched in the directory will not have WorkDocs enabled. However, WorkDocs remains enabled for any existing WorkSpaces, unless you either disable users\' access to WorkDocs or you delete the WorkDocs site. To disable users\' access to WorkDocs, see <a href="https://docs.aws.amazon.com/workdocs/latest/adminguide/inactive-user.html">Disabling Users</a> in the <i>Amazon WorkDocs Administration Guide</i>. To delete a WorkDocs site, see <a href="https://docs.aws.amazon.com/workdocs/latest/adminguide/manage-sites.html">Deleting a Site</a> in the <i>Amazon WorkDocs Administration Guide</i>.</p> <p>If you enable WorkDocs on a directory that already has existing WorkSpaces, the existing WorkSpaces and any new WorkSpaces that are launched in the directory will have WorkDocs enabled.</p> </note>',
            ),
          ),
        ]),
        EnableInternetAccess: v.intersect([
          BooleanObjectSchema,
          v.pipe(
            v.any(),
            v.description('Indicates whether internet access is enabled for your WorkSpaces.'),
          ),
        ]),
        DefaultOu: v.intersect([
          DefaultOuSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The default organizational unit (OU) for your WorkSpaces directories. This string must be the full Lightweight Directory Access Protocol (LDAP) distinguished name for the target domain and OU. It must be in the form <code>"OU=<i>value</i>,DC=<i>value</i>,DC=<i>value</i>"</code>, where <i>value</i> is any string of characters, and the number of domain components (DCs) is two or more. For example, <code>OU=WorkSpaces_machines,DC=machines,DC=example,DC=com</code>. </p> <important> <ul> <li> <p>To avoid errors, certain characters in the distinguished name must be escaped. For more information, see <a href="https://docs.microsoft.com/previous-versions/windows/desktop/ldap/distinguished-names"> Distinguished Names</a> in the Microsoft documentation.</p> </li> <li> <p>The API doesn\'t validate whether the OU exists.</p> </li> </ul> </important>',
            ),
          ),
        ]),
        CustomSecurityGroupId: v.intersect([
          SecurityGroupIdSchema,
          v.pipe(v.any(), v.description('The identifier of your custom security group.')),
        ]),
        UserEnabledAsLocalAdministrator: v.intersect([
          BooleanObjectSchema,
          v.pipe(
            v.any(),
            v.description('Indicates whether users are local administrators of their WorkSpaces.'),
          ),
        ]),
        EnableMaintenanceMode: v.intersect([
          BooleanObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether maintenance mode is enabled for your WorkSpaces. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/workspace-maintenance.html">WorkSpace Maintenance</a>. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Describes the default properties that are used for creating WorkSpaces. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/update-directory-details.html">Update Directory Details for Your WorkSpaces</a>. ',
    ),
  ),
  v.metadata({ ref: 'WorkspaceCreationProperties' }),
)

export type WorkspaceCreationProperties = v.InferOutput<typeof WorkspaceCreationPropertiesSchema>

export const ModifyWorkspaceCreationPropertiesRequestSchema = v.pipe(
  v.object({
    ResourceId: v.intersect([
      DirectoryIdSchema,
      v.pipe(v.any(), v.description('The identifier of the directory.')),
    ]),
    WorkspaceCreationProperties: v.intersect([
      WorkspaceCreationPropertiesSchema,
      v.pipe(v.any(), v.description('The default properties for creating WorkSpaces.')),
    ]),
  }),
  v.metadata({ ref: 'ModifyWorkspaceCreationPropertiesRequest' }),
)

export type ModifyWorkspaceCreationPropertiesRequest = v.InferOutput<
  typeof ModifyWorkspaceCreationPropertiesRequestSchema
>

export const ModifyWorkspacePropertiesResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ModifyWorkspacePropertiesResult' }),
)

export type ModifyWorkspacePropertiesResult = v.InferOutput<
  typeof ModifyWorkspacePropertiesResultSchema
>

export const ModifyWorkspacePropertiesRequestSchema = v.pipe(
  v.object({
    WorkspaceId: v.intersect([
      WorkspaceIdSchema,
      v.pipe(v.any(), v.description('The identifier of the WorkSpace.')),
    ]),
    WorkspaceProperties: v.intersect([
      WorkspacePropertiesSchema,
      v.pipe(v.any(), v.description('The properties of the WorkSpace.')),
    ]),
  }),
  v.metadata({ ref: 'ModifyWorkspacePropertiesRequest' }),
)

export type ModifyWorkspacePropertiesRequest = v.InferOutput<
  typeof ModifyWorkspacePropertiesRequestSchema
>

export const UnsupportedWorkspaceConfigurationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UnsupportedWorkspaceConfigurationException' }),
)

export type UnsupportedWorkspaceConfigurationException = v.InferOutput<
  typeof UnsupportedWorkspaceConfigurationExceptionSchema
>

export const ModifyWorkspaceStateResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ModifyWorkspaceStateResult' }),
)

export type ModifyWorkspaceStateResult = v.InferOutput<typeof ModifyWorkspaceStateResultSchema>

export const TargetWorkspaceStateSchema = v.pipe(
  v.picklist(['AVAILABLE', 'ADMIN_MAINTENANCE']),
  v.metadata({ ref: 'TargetWorkspaceState' }),
)

export type TargetWorkspaceState = v.InferOutput<typeof TargetWorkspaceStateSchema>

export const ModifyWorkspaceStateRequestSchema = v.pipe(
  v.object({
    WorkspaceId: v.intersect([
      WorkspaceIdSchema,
      v.pipe(v.any(), v.description('The identifier of the WorkSpace.')),
    ]),
    WorkspaceState: v.intersect([
      TargetWorkspaceStateSchema,
      v.pipe(v.any(), v.description('The WorkSpace state.')),
    ]),
  }),
  v.metadata({ ref: 'ModifyWorkspaceStateRequest' }),
)

export type ModifyWorkspaceStateRequest = v.InferOutput<typeof ModifyWorkspaceStateRequestSchema>

export const FailedWorkspaceChangeRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        WorkspaceId: v.intersect([
          WorkspaceIdSchema,
          v.pipe(v.any(), v.description('The identifier of the WorkSpace.')),
        ]),
        ErrorCode: v.intersect([
          ErrorTypeSchema,
          v.pipe(
            v.any(),
            v.description('The error code that is returned if the WorkSpace cannot be rebooted.'),
          ),
        ]),
        ErrorMessage: v.intersect([
          DescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The text of the error message that is returned if the WorkSpace cannot be rebooted.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Describes a WorkSpace that could not be rebooted. (<a>RebootWorkspaces</a>), rebuilt (<a>RebuildWorkspaces</a>), restored (<a>RestoreWorkspace</a>), terminated (<a>TerminateWorkspaces</a>), started (<a>StartWorkspaces</a>), or stopped (<a>StopWorkspaces</a>).',
    ),
  ),
  v.metadata({ ref: 'FailedWorkspaceChangeRequest' }),
)

export type FailedWorkspaceChangeRequest = v.InferOutput<typeof FailedWorkspaceChangeRequestSchema>

export const FailedRebootWorkspaceRequestsSchema = v.pipe(
  v.array(FailedWorkspaceChangeRequestSchema),
  v.metadata({ ref: 'FailedRebootWorkspaceRequests' }),
)

export type FailedRebootWorkspaceRequests = v.InferOutput<
  typeof FailedRebootWorkspaceRequestsSchema
>

export const RebootWorkspacesResultSchema = v.pipe(
  v.partial(
    v.object({
      FailedRequests: v.intersect([
        FailedRebootWorkspaceRequestsSchema,
        v.pipe(
          v.any(),
          v.description('Information about the WorkSpaces that could not be rebooted.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'RebootWorkspacesResult' }),
)

export type RebootWorkspacesResult = v.InferOutput<typeof RebootWorkspacesResultSchema>

export const RebootRequestSchema = v.pipe(
  v.pipe(
    v.object({
      WorkspaceId: v.intersect([
        WorkspaceIdSchema,
        v.pipe(v.any(), v.description('The identifier of the WorkSpace.')),
      ]),
    }),
    v.description('Describes the information used to reboot a WorkSpace.'),
  ),
  v.metadata({ ref: 'RebootRequest' }),
)

export type RebootRequest = v.InferOutput<typeof RebootRequestSchema>

export const RebootWorkspaceRequestsSchema = v.pipe(
  v.pipe(v.array(RebootRequestSchema), v.minLength(1), v.maxLength(25)),
  v.metadata({ ref: 'RebootWorkspaceRequests' }),
)

export type RebootWorkspaceRequests = v.InferOutput<typeof RebootWorkspaceRequestsSchema>

export const RebootWorkspacesRequestSchema = v.pipe(
  v.object({
    RebootWorkspaceRequests: v.intersect([
      RebootWorkspaceRequestsSchema,
      v.pipe(
        v.any(),
        v.description('The WorkSpaces to reboot. You can specify up to 25 WorkSpaces.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'RebootWorkspacesRequest' }),
)

export type RebootWorkspacesRequest = v.InferOutput<typeof RebootWorkspacesRequestSchema>

export const FailedRebuildWorkspaceRequestsSchema = v.pipe(
  v.array(FailedWorkspaceChangeRequestSchema),
  v.metadata({ ref: 'FailedRebuildWorkspaceRequests' }),
)

export type FailedRebuildWorkspaceRequests = v.InferOutput<
  typeof FailedRebuildWorkspaceRequestsSchema
>

export const RebuildWorkspacesResultSchema = v.pipe(
  v.partial(
    v.object({
      FailedRequests: v.intersect([
        FailedRebuildWorkspaceRequestsSchema,
        v.pipe(
          v.any(),
          v.description('Information about the WorkSpace that could not be rebuilt.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'RebuildWorkspacesResult' }),
)

export type RebuildWorkspacesResult = v.InferOutput<typeof RebuildWorkspacesResultSchema>

export const RebuildRequestSchema = v.pipe(
  v.pipe(
    v.object({
      WorkspaceId: v.intersect([
        WorkspaceIdSchema,
        v.pipe(v.any(), v.description('The identifier of the WorkSpace.')),
      ]),
    }),
    v.description('Describes the information used to rebuild a WorkSpace.'),
  ),
  v.metadata({ ref: 'RebuildRequest' }),
)

export type RebuildRequest = v.InferOutput<typeof RebuildRequestSchema>

export const RebuildWorkspaceRequestsSchema = v.pipe(
  v.pipe(v.array(RebuildRequestSchema), v.length(1)),
  v.metadata({ ref: 'RebuildWorkspaceRequests' }),
)

export type RebuildWorkspaceRequests = v.InferOutput<typeof RebuildWorkspaceRequestsSchema>

export const RebuildWorkspacesRequestSchema = v.pipe(
  v.object({
    RebuildWorkspaceRequests: v.intersect([
      RebuildWorkspaceRequestsSchema,
      v.pipe(
        v.any(),
        v.description('The WorkSpace to rebuild. You can specify a single WorkSpace.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'RebuildWorkspacesRequest' }),
)

export type RebuildWorkspacesRequest = v.InferOutput<typeof RebuildWorkspacesRequestSchema>

export const RegisterWorkspaceDirectoryResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'RegisterWorkspaceDirectoryResult' }),
)

export type RegisterWorkspaceDirectoryResult = v.InferOutput<
  typeof RegisterWorkspaceDirectoryResultSchema
>

export const RegisterWorkspaceDirectoryRequestSchema = v.pipe(
  v.object({
    DirectoryId: v.intersect([
      DirectoryIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the directory. You cannot register a directory if it does not have a status of Active. If the directory does not have a status of Active, you will receive an InvalidResourceStateException error. If you have already registered the maximum number of directories that you can register with Amazon WorkSpaces, you will receive a ResourceLimitExceededException error. Deregister directories that you are not using for WorkSpaces, and try again.',
        ),
      ),
    ]),
    SubnetIds: v.optional(
      v.intersect([
        SubnetIdsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifiers of the subnets for your virtual private cloud (VPC). Make sure that the subnets are in supported Availability Zones. The subnets must also be in separate Availability Zones. If these conditions are not met, you will receive an OperationNotSupportedException error.',
          ),
        ),
      ]),
    ),
    EnableWorkDocs: v.intersect([
      BooleanObjectSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether Amazon WorkDocs is enabled or disabled. If you have enabled this parameter and WorkDocs is not available in the Region, you will receive an OperationNotSupportedException error. Set <code>EnableWorkDocs</code> to disabled, and try again.',
        ),
      ),
    ]),
    EnableSelfService: v.optional(
      v.intersect([
        BooleanObjectSchema,
        v.pipe(
          v.any(),
          v.description('Indicates whether self-service capabilities are enabled or disabled.'),
        ),
      ]),
    ),
    Tenancy: v.optional(
      v.intersect([
        TenancySchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether your WorkSpace directory is dedicated or shared. To use Bring Your Own License (BYOL) images, this value must be set to <code>DEDICATED</code> and your Amazon Web Services account must be enabled for BYOL. If your account has not been enabled for BYOL, you will receive an InvalidParameterValuesException error. For more information about BYOL images, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/byol-windows-images.html">Bring Your Own Windows Desktop Images</a>.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The tags associated with the directory.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'RegisterWorkspaceDirectoryRequest' }),
)

export type RegisterWorkspaceDirectoryRequest = v.InferOutput<
  typeof RegisterWorkspaceDirectoryRequestSchema
>

export const WorkspacesDefaultRoleNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'WorkspacesDefaultRoleNotFoundException' }),
)

export type WorkspacesDefaultRoleNotFoundException = v.InferOutput<
  typeof WorkspacesDefaultRoleNotFoundExceptionSchema
>

export const UnsupportedNetworkConfigurationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UnsupportedNetworkConfigurationException' }),
)

export type UnsupportedNetworkConfigurationException = v.InferOutput<
  typeof UnsupportedNetworkConfigurationExceptionSchema
>

export const RestoreWorkspaceResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'RestoreWorkspaceResult' }),
)

export type RestoreWorkspaceResult = v.InferOutput<typeof RestoreWorkspaceResultSchema>

export const RestoreWorkspaceRequestSchema = v.pipe(
  v.object({
    WorkspaceId: v.intersect([
      WorkspaceIdSchema,
      v.pipe(v.any(), v.description('The identifier of the WorkSpace.')),
    ]),
  }),
  v.metadata({ ref: 'RestoreWorkspaceRequest' }),
)

export type RestoreWorkspaceRequest = v.InferOutput<typeof RestoreWorkspaceRequestSchema>

export const RevokeIpRulesResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'RevokeIpRulesResult' }),
)

export type RevokeIpRulesResult = v.InferOutput<typeof RevokeIpRulesResultSchema>

export const IpRevokedRuleListSchema = v.pipe(
  v.array(IpRuleSchema),
  v.metadata({ ref: 'IpRevokedRuleList' }),
)

export type IpRevokedRuleList = v.InferOutput<typeof IpRevokedRuleListSchema>

export const RevokeIpRulesRequestSchema = v.pipe(
  v.object({
    GroupId: v.intersect([
      IpGroupIdSchema,
      v.pipe(v.any(), v.description('The identifier of the group.')),
    ]),
    UserRules: v.intersect([
      IpRevokedRuleListSchema,
      v.pipe(v.any(), v.description('The rules to remove from the group.')),
    ]),
  }),
  v.metadata({ ref: 'RevokeIpRulesRequest' }),
)

export type RevokeIpRulesRequest = v.InferOutput<typeof RevokeIpRulesRequestSchema>

export const FailedStartWorkspaceRequestsSchema = v.pipe(
  v.array(FailedWorkspaceChangeRequestSchema),
  v.metadata({ ref: 'FailedStartWorkspaceRequests' }),
)

export type FailedStartWorkspaceRequests = v.InferOutput<typeof FailedStartWorkspaceRequestsSchema>

export const StartWorkspacesResultSchema = v.pipe(
  v.partial(
    v.object({
      FailedRequests: v.intersect([
        FailedStartWorkspaceRequestsSchema,
        v.pipe(
          v.any(),
          v.description('Information about the WorkSpaces that could not be started.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartWorkspacesResult' }),
)

export type StartWorkspacesResult = v.InferOutput<typeof StartWorkspacesResultSchema>

export const StartRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        WorkspaceId: v.intersect([
          WorkspaceIdSchema,
          v.pipe(v.any(), v.description('The identifier of the WorkSpace.')),
        ]),
      }),
    ),
    v.description('Information used to start a WorkSpace.'),
  ),
  v.metadata({ ref: 'StartRequest' }),
)

export type StartRequest = v.InferOutput<typeof StartRequestSchema>

export const StartWorkspaceRequestsSchema = v.pipe(
  v.pipe(v.array(StartRequestSchema), v.minLength(1), v.maxLength(25)),
  v.metadata({ ref: 'StartWorkspaceRequests' }),
)

export type StartWorkspaceRequests = v.InferOutput<typeof StartWorkspaceRequestsSchema>

export const StartWorkspacesRequestSchema = v.pipe(
  v.object({
    StartWorkspaceRequests: v.intersect([
      StartWorkspaceRequestsSchema,
      v.pipe(
        v.any(),
        v.description('The WorkSpaces to start. You can specify up to 25 WorkSpaces.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'StartWorkspacesRequest' }),
)

export type StartWorkspacesRequest = v.InferOutput<typeof StartWorkspacesRequestSchema>

export const FailedStopWorkspaceRequestsSchema = v.pipe(
  v.array(FailedWorkspaceChangeRequestSchema),
  v.metadata({ ref: 'FailedStopWorkspaceRequests' }),
)

export type FailedStopWorkspaceRequests = v.InferOutput<typeof FailedStopWorkspaceRequestsSchema>

export const StopWorkspacesResultSchema = v.pipe(
  v.partial(
    v.object({
      FailedRequests: v.intersect([
        FailedStopWorkspaceRequestsSchema,
        v.pipe(
          v.any(),
          v.description('Information about the WorkSpaces that could not be stopped.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'StopWorkspacesResult' }),
)

export type StopWorkspacesResult = v.InferOutput<typeof StopWorkspacesResultSchema>

export const StopRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        WorkspaceId: v.intersect([
          WorkspaceIdSchema,
          v.pipe(v.any(), v.description('The identifier of the WorkSpace.')),
        ]),
      }),
    ),
    v.description('Describes the information used to stop a WorkSpace.'),
  ),
  v.metadata({ ref: 'StopRequest' }),
)

export type StopRequest = v.InferOutput<typeof StopRequestSchema>

export const StopWorkspaceRequestsSchema = v.pipe(
  v.pipe(v.array(StopRequestSchema), v.minLength(1), v.maxLength(25)),
  v.metadata({ ref: 'StopWorkspaceRequests' }),
)

export type StopWorkspaceRequests = v.InferOutput<typeof StopWorkspaceRequestsSchema>

export const StopWorkspacesRequestSchema = v.pipe(
  v.object({
    StopWorkspaceRequests: v.intersect([
      StopWorkspaceRequestsSchema,
      v.pipe(
        v.any(),
        v.description('The WorkSpaces to stop. You can specify up to 25 WorkSpaces.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'StopWorkspacesRequest' }),
)

export type StopWorkspacesRequest = v.InferOutput<typeof StopWorkspacesRequestSchema>

export const FailedTerminateWorkspaceRequestsSchema = v.pipe(
  v.array(FailedWorkspaceChangeRequestSchema),
  v.metadata({ ref: 'FailedTerminateWorkspaceRequests' }),
)

export type FailedTerminateWorkspaceRequests = v.InferOutput<
  typeof FailedTerminateWorkspaceRequestsSchema
>

export const TerminateWorkspacesResultSchema = v.pipe(
  v.partial(
    v.object({
      FailedRequests: v.intersect([
        FailedTerminateWorkspaceRequestsSchema,
        v.pipe(
          v.any(),
          v.description('Information about the WorkSpaces that could not be terminated.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'TerminateWorkspacesResult' }),
)

export type TerminateWorkspacesResult = v.InferOutput<typeof TerminateWorkspacesResultSchema>

export const TerminateRequestSchema = v.pipe(
  v.pipe(
    v.object({
      WorkspaceId: v.intersect([
        WorkspaceIdSchema,
        v.pipe(v.any(), v.description('The identifier of the WorkSpace.')),
      ]),
    }),
    v.description('Describes the information used to terminate a WorkSpace.'),
  ),
  v.metadata({ ref: 'TerminateRequest' }),
)

export type TerminateRequest = v.InferOutput<typeof TerminateRequestSchema>

export const TerminateWorkspaceRequestsSchema = v.pipe(
  v.pipe(v.array(TerminateRequestSchema), v.minLength(1), v.maxLength(25)),
  v.metadata({ ref: 'TerminateWorkspaceRequests' }),
)

export type TerminateWorkspaceRequests = v.InferOutput<typeof TerminateWorkspaceRequestsSchema>

export const TerminateWorkspacesRequestSchema = v.pipe(
  v.object({
    TerminateWorkspaceRequests: v.intersect([
      TerminateWorkspaceRequestsSchema,
      v.pipe(
        v.any(),
        v.description('The WorkSpaces to terminate. You can specify up to 25 WorkSpaces.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'TerminateWorkspacesRequest' }),
)

export type TerminateWorkspacesRequest = v.InferOutput<typeof TerminateWorkspacesRequestSchema>

export const UpdateConnectClientAddInResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateConnectClientAddInResult' }),
)

export type UpdateConnectClientAddInResult = v.InferOutput<
  typeof UpdateConnectClientAddInResultSchema
>

export const UpdateConnectClientAddInRequestSchema = v.pipe(
  v.object({
    AddInId: v.intersect([
      AmazonUuidSchema,
      v.pipe(v.any(), v.description('The identifier of the client add-in to update.')),
    ]),
    ResourceId: v.intersect([
      DirectoryIdSchema,
      v.pipe(
        v.any(),
        v.description('The directory identifier for which the client add-in is configured.'),
      ),
    ]),
    Name: v.optional(
      v.intersect([
        AddInNameSchema,
        v.pipe(v.any(), v.description('The name of the client add-in.')),
      ]),
    ),
    URL: v.optional(
      v.intersect([
        AddInUrlSchema,
        v.pipe(v.any(), v.description('The endpoint URL of the Amazon Connect client add-in.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateConnectClientAddInRequest' }),
)

export type UpdateConnectClientAddInRequest = v.InferOutput<
  typeof UpdateConnectClientAddInRequestSchema
>

export const UpdateConnectionAliasPermissionResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateConnectionAliasPermissionResult' }),
)

export type UpdateConnectionAliasPermissionResult = v.InferOutput<
  typeof UpdateConnectionAliasPermissionResultSchema
>

export const UpdateConnectionAliasPermissionRequestSchema = v.pipe(
  v.object({
    AliasId: v.intersect([
      ConnectionAliasIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the connection alias that you want to update permissions for.',
        ),
      ),
    ]),
    ConnectionAliasPermission: v.intersect([
      ConnectionAliasPermissionSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether to share or unshare the connection alias with the specified Amazon Web Services account.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateConnectionAliasPermissionRequest' }),
)

export type UpdateConnectionAliasPermissionRequest = v.InferOutput<
  typeof UpdateConnectionAliasPermissionRequestSchema
>

export const UpdateRulesOfIpGroupResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateRulesOfIpGroupResult' }),
)

export type UpdateRulesOfIpGroupResult = v.InferOutput<typeof UpdateRulesOfIpGroupResultSchema>

export const UpdateRulesOfIpGroupRequestSchema = v.pipe(
  v.object({
    GroupId: v.intersect([
      IpGroupIdSchema,
      v.pipe(v.any(), v.description('The identifier of the group.')),
    ]),
    UserRules: v.intersect([
      IpRuleListSchema,
      v.pipe(v.any(), v.description('One or more rules.')),
    ]),
  }),
  v.metadata({ ref: 'UpdateRulesOfIpGroupRequest' }),
)

export type UpdateRulesOfIpGroupRequest = v.InferOutput<typeof UpdateRulesOfIpGroupRequestSchema>

export const UpdateWorkspaceBundleResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateWorkspaceBundleResult' }),
)

export type UpdateWorkspaceBundleResult = v.InferOutput<typeof UpdateWorkspaceBundleResultSchema>

export const UpdateWorkspaceBundleRequestSchema = v.pipe(
  v.partial(
    v.object({
      BundleId: v.intersect([
        BundleIdSchema,
        v.pipe(v.any(), v.description('The identifier of the bundle.')),
      ]),
      ImageId: v.intersect([
        WorkspaceImageIdSchema,
        v.pipe(v.any(), v.description('The identifier of the image.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateWorkspaceBundleRequest' }),
)

export type UpdateWorkspaceBundleRequest = v.InferOutput<typeof UpdateWorkspaceBundleRequestSchema>

export const UpdateWorkspaceImagePermissionResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateWorkspaceImagePermissionResult' }),
)

export type UpdateWorkspaceImagePermissionResult = v.InferOutput<
  typeof UpdateWorkspaceImagePermissionResultSchema
>

export const UpdateWorkspaceImagePermissionRequestSchema = v.pipe(
  v.object({
    ImageId: v.intersect([
      WorkspaceImageIdSchema,
      v.pipe(v.any(), v.description('The identifier of the image.')),
    ]),
    AllowCopyImage: v.intersect([
      BooleanObjectSchema,
      v.pipe(
        v.any(),
        v.description(
          'The permission to copy the image. This permission can be revoked only after an image has been shared.',
        ),
      ),
    ]),
    SharedAccountId: v.intersect([
      AwsAccountSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The identifier of the Amazon Web Services account to share or unshare the image with.</p> <important> <p>Before sharing the image, confirm that you are sharing to the correct Amazon Web Services account ID.</p> </important>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateWorkspaceImagePermissionRequest' }),
)

export type UpdateWorkspaceImagePermissionRequest = v.InferOutput<
  typeof UpdateWorkspaceImagePermissionRequestSchema
>

export const ClientLocaleSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-z]{2}_[A-Z]{2}$/), v.codePoints(5)),
  v.metadata({ ref: 'ClientLocale' }),
)

export type ClientLocale = v.InferOutput<typeof ClientLocaleSchema>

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
