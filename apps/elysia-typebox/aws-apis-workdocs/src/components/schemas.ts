import { t } from 'elysia'

export const EntityNotExistsExceptionSchema = t.Unknown()

export const ProhibitedStateExceptionSchema = t.Unknown()

export const UnauthorizedOperationExceptionSchema = t.Unknown()

export const UnauthorizedResourceAccessExceptionSchema = t.Unknown()

export const FailedDependencyExceptionSchema = t.Unknown()

export const ServiceUnavailableExceptionSchema = t.Unknown()

export const ConcurrentModificationExceptionSchema = t.Unknown()

export const IdTypeSchema = t.String({ pattern: '[&\\w+-.@]+', minLength: 1, maxLength: 256 })

export const UsernameTypeSchema = t.String({
  pattern: '[\\w\\-+.]+(@[a-zA-Z0-9.\\-]+\\.[a-zA-Z]+)?',
  minLength: 1,
  maxLength: 256,
})

export const EmailAddressTypeSchema = t.String({
  pattern: '[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}',
  minLength: 1,
  maxLength: 256,
})

export const UserAttributeValueTypeSchema = t.String({ minLength: 1, maxLength: 64 })

export const ResourceIdTypeSchema = t.String({
  pattern: '[\\w+-.@]+',
  minLength: 1,
  maxLength: 128,
})

export const UserStatusTypeSchema = t.UnionEnum(['ACTIVE', 'INACTIVE', 'PENDING'], {
  default: undefined,
})

export const UserTypeSchema = t.UnionEnum(
  ['USER', 'ADMIN', 'POWERUSER', 'MINIMALUSER', 'WORKSPACESUSER'],
  { default: undefined },
)

export const TimestampTypeSchema = t.Date()

export const TimeZoneIdTypeSchema = t.String({ minLength: 1, maxLength: 256 })

export const LocaleTypeSchema = t.UnionEnum(
  ['en', 'fr', 'ko', 'de', 'es', 'ja', 'ru', 'zh_CN', 'zh_TW', 'pt_BR', 'default'],
  { default: undefined },
)

export const SizeTypeSchema = t.Integer({ maximum: 9007199254740991 })

export const PositiveSizeTypeSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const StorageTypeSchema = t.UnionEnum(['UNLIMITED', 'QUOTA'], { default: undefined })

export const StorageRuleTypeSchema = t.Object(
  {
    StorageAllocatedInBytes: t.Optional(t.Intersect([PositiveSizeTypeSchema, t.Unknown()])),
    StorageType: t.Optional(t.Intersect([StorageTypeSchema, t.Unknown()])),
  },
  { description: 'Describes the storage for a user.' },
)

export const UserStorageMetadataSchema = t.Object(
  {
    StorageUtilizedInBytes: t.Optional(t.Intersect([SizeTypeSchema, t.Unknown()])),
    StorageRule: t.Optional(t.Intersect([StorageRuleTypeSchema, t.Unknown()])),
  },
  { description: 'Describes the storage for a user.' },
)

export const UserSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([IdTypeSchema, t.Unknown()])),
    Username: t.Optional(t.Intersect([UsernameTypeSchema, t.Unknown()])),
    EmailAddress: t.Optional(t.Intersect([EmailAddressTypeSchema, t.Unknown()])),
    GivenName: t.Optional(t.Intersect([UserAttributeValueTypeSchema, t.Unknown()])),
    Surname: t.Optional(t.Intersect([UserAttributeValueTypeSchema, t.Unknown()])),
    OrganizationId: t.Optional(t.Intersect([IdTypeSchema, t.Unknown()])),
    RootFolderId: t.Optional(t.Intersect([ResourceIdTypeSchema, t.Unknown()])),
    RecycleBinFolderId: t.Optional(t.Intersect([ResourceIdTypeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([UserStatusTypeSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([UserTypeSchema, t.Unknown()])),
    CreatedTimestamp: t.Optional(t.Intersect([TimestampTypeSchema, t.Unknown()])),
    ModifiedTimestamp: t.Optional(t.Intersect([TimestampTypeSchema, t.Unknown()])),
    TimeZoneId: t.Optional(t.Intersect([TimeZoneIdTypeSchema, t.Unknown()])),
    Locale: t.Optional(t.Intersect([LocaleTypeSchema, t.Unknown()])),
    Storage: t.Optional(t.Intersect([UserStorageMetadataSchema, t.Unknown()])),
  },
  { description: 'Describes a user.' },
)

export const ActivateUserResponseSchema = t.Object({
  User: t.Optional(t.Intersect([UserSchema, t.Unknown()])),
})

export const RoleTypeSchema = t.UnionEnum(['VIEWER', 'CONTRIBUTOR', 'OWNER', 'COOWNER'], {
  default: undefined,
})

export const ShareStatusTypeSchema = t.UnionEnum(['SUCCESS', 'FAILURE'], { default: undefined })

export const MessageTypeSchema = t.String({ minLength: 0, maxLength: 2048 })

export const ShareResultSchema = t.Object(
  {
    PrincipalId: t.Optional(t.Intersect([IdTypeSchema, t.Unknown()])),
    InviteePrincipalId: t.Optional(t.Intersect([IdTypeSchema, t.Unknown()])),
    Role: t.Optional(t.Intersect([RoleTypeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ShareStatusTypeSchema, t.Unknown()])),
    ShareId: t.Optional(t.Intersect([ResourceIdTypeSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([MessageTypeSchema, t.Unknown()])),
  },
  { description: 'Describes the share results of a resource.' },
)

export const ShareResultsListSchema = t.Array(ShareResultSchema)

export const AddResourcePermissionsResponseSchema = t.Object({
  ShareResults: t.Optional(t.Intersect([ShareResultsListSchema, t.Unknown()])),
})

export const PrincipalTypeSchema = t.UnionEnum(
  ['USER', 'GROUP', 'INVITE', 'ANONYMOUS', 'ORGANIZATION'],
  { default: undefined },
)

export const SharePrincipalSchema = t.Object(
  {
    Id: t.Intersect([IdTypeSchema, t.Unknown()]),
    Type: t.Intersect([PrincipalTypeSchema, t.Unknown()]),
    Role: t.Intersect([RoleTypeSchema, t.Unknown()]),
  },
  { description: 'Describes the recipient type and ID, if available.' },
)

export const BooleanTypeSchema = t.Boolean()

export const CommentIdTypeSchema = t.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 })

export const CommentTextTypeSchema = t.String({ minLength: 1, maxLength: 2048 })

export const CommentStatusTypeSchema = t.UnionEnum(['DRAFT', 'PUBLISHED', 'DELETED'], {
  default: undefined,
})

export const CommentVisibilityTypeSchema = t.UnionEnum(['PUBLIC', 'PRIVATE'], {
  default: undefined,
})

export const CommentSchema = t.Object(
  {
    CommentId: t.Intersect([CommentIdTypeSchema, t.Unknown()]),
    ParentId: t.Optional(t.Intersect([CommentIdTypeSchema, t.Unknown()])),
    ThreadId: t.Optional(t.Intersect([CommentIdTypeSchema, t.Unknown()])),
    Text: t.Optional(t.Intersect([CommentTextTypeSchema, t.Unknown()])),
    Contributor: t.Optional(t.Intersect([UserSchema, t.Unknown()])),
    CreatedTimestamp: t.Optional(t.Intersect([TimestampTypeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([CommentStatusTypeSchema, t.Unknown()])),
    Visibility: t.Optional(t.Intersect([CommentVisibilityTypeSchema, t.Unknown()])),
    RecipientId: t.Optional(t.Intersect([IdTypeSchema, t.Unknown()])),
  },
  { description: 'Describes a comment.' },
)

export const CreateCommentResponseSchema = t.Object({
  Comment: t.Optional(t.Intersect([CommentSchema, t.Unknown()])),
})

export const DocumentLockedForCommentsExceptionSchema = t.Unknown()

export const InvalidCommentOperationExceptionSchema = t.Unknown()

export const CreateCustomMetadataResponseSchema = t.Object({})

export const CustomMetadataValueTypeSchema = t.String({
  pattern: '[a-zA-Z0-9._+-/=][a-zA-Z0-9 ._+-/=]*',
  minLength: 1,
  maxLength: 256,
})

export const CustomMetadataLimitExceededExceptionSchema = t.Unknown()

export const ResourceNameTypeSchema = t.String({
  pattern: '[\\u0020-\\u202D\\u202F-\\uFFFF]+',
  minLength: 1,
  maxLength: 255,
})

export const ResourceStateTypeSchema = t.UnionEnum(
  ['ACTIVE', 'RESTORING', 'RECYCLING', 'RECYCLED'],
  { default: undefined },
)

export const HashTypeSchema = t.String({ pattern: '[&\\w+-.@]+', minLength: 0, maxLength: 128 })

export const SharedLabelSchema = t.String({
  pattern: '[a-zA-Z0-9._+-/=][a-zA-Z0-9 ._+-/=]*',
  minLength: 1,
  maxLength: 32,
})

export const SharedLabelsSchema = t.Array(SharedLabelSchema, { maxItems: 20 })

export const FolderMetadataSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([ResourceIdTypeSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([ResourceNameTypeSchema, t.Unknown()])),
    CreatorId: t.Optional(t.Intersect([IdTypeSchema, t.Unknown()])),
    ParentFolderId: t.Optional(t.Intersect([ResourceIdTypeSchema, t.Unknown()])),
    CreatedTimestamp: t.Optional(t.Intersect([TimestampTypeSchema, t.Unknown()])),
    ModifiedTimestamp: t.Optional(t.Intersect([TimestampTypeSchema, t.Unknown()])),
    ResourceState: t.Optional(t.Intersect([ResourceStateTypeSchema, t.Unknown()])),
    Signature: t.Optional(t.Intersect([HashTypeSchema, t.Unknown()])),
    Labels: t.Optional(t.Intersect([SharedLabelsSchema, t.Unknown()])),
    Size: t.Optional(t.Intersect([SizeTypeSchema, t.Unknown()])),
    LatestVersionSize: t.Optional(t.Intersect([SizeTypeSchema, t.Unknown()])),
  },
  { description: 'Describes a folder.' },
)

export const CreateFolderResponseSchema = t.Object({
  Metadata: t.Optional(t.Intersect([FolderMetadataSchema, t.Unknown()])),
})

export const EntityAlreadyExistsExceptionSchema = t.Unknown()

export const ConflictingOperationExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const CreateLabelsResponseSchema = t.Object({})

export const TooManyLabelsExceptionSchema = t.Unknown()

export const SubscriptionEndPointTypeSchema = t.String({ minLength: 1, maxLength: 256 })

export const SubscriptionProtocolTypeSchema = t.UnionEnum(['HTTPS', 'SQS'], { default: undefined })

export const SubscriptionSchema = t.Object(
  {
    SubscriptionId: t.Optional(t.Intersect([IdTypeSchema, t.Unknown()])),
    EndPoint: t.Optional(t.Intersect([SubscriptionEndPointTypeSchema, t.Unknown()])),
    Protocol: t.Optional(t.Intersect([SubscriptionProtocolTypeSchema, t.Unknown()])),
  },
  { description: 'Describes a subscription.' },
)

export const CreateNotificationSubscriptionResponseSchema = t.Object({
  Subscription: t.Optional(t.Intersect([SubscriptionSchema, t.Unknown()])),
})

export const TooManySubscriptionsExceptionSchema = t.Unknown()

export const InvalidArgumentExceptionSchema = t.Unknown()

export const CreateUserResponseSchema = t.Object({
  User: t.Optional(t.Intersect([UserSchema, t.Unknown()])),
})

export const DeleteCustomMetadataResponseSchema = t.Object({})

export const CustomMetadataKeyTypeSchema = t.String({
  pattern: '[a-zA-Z0-9._+-/=][a-zA-Z0-9 ._+-/=]*',
  minLength: 1,
  maxLength: 56,
})

export const InvalidOperationExceptionSchema = t.Unknown()

export const DeleteLabelsResponseSchema = t.Object({})

export const ActivityTypeSchema = t.UnionEnum(
  [
    'DOCUMENT_CHECKED_IN',
    'DOCUMENT_CHECKED_OUT',
    'DOCUMENT_RENAMED',
    'DOCUMENT_VERSION_UPLOADED',
    'DOCUMENT_VERSION_DELETED',
    'DOCUMENT_VERSION_VIEWED',
    'DOCUMENT_VERSION_DOWNLOADED',
    'DOCUMENT_RECYCLED',
    'DOCUMENT_RESTORED',
    'DOCUMENT_REVERTED',
    'DOCUMENT_SHARED',
    'DOCUMENT_UNSHARED',
    'DOCUMENT_SHARE_PERMISSION_CHANGED',
    'DOCUMENT_SHAREABLE_LINK_CREATED',
    'DOCUMENT_SHAREABLE_LINK_REMOVED',
    'DOCUMENT_SHAREABLE_LINK_PERMISSION_CHANGED',
    'DOCUMENT_MOVED',
    'DOCUMENT_COMMENT_ADDED',
    'DOCUMENT_COMMENT_DELETED',
    'DOCUMENT_ANNOTATION_ADDED',
    'DOCUMENT_ANNOTATION_DELETED',
    'FOLDER_CREATED',
    'FOLDER_DELETED',
    'FOLDER_RENAMED',
    'FOLDER_RECYCLED',
    'FOLDER_RESTORED',
    'FOLDER_SHARED',
    'FOLDER_UNSHARED',
    'FOLDER_SHARE_PERMISSION_CHANGED',
    'FOLDER_SHAREABLE_LINK_CREATED',
    'FOLDER_SHAREABLE_LINK_REMOVED',
    'FOLDER_SHAREABLE_LINK_PERMISSION_CHANGED',
    'FOLDER_MOVED',
  ],
  { default: undefined },
)

export const UserMetadataSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([IdTypeSchema, t.Unknown()])),
    Username: t.Optional(t.Intersect([UsernameTypeSchema, t.Unknown()])),
    GivenName: t.Optional(t.Intersect([UserAttributeValueTypeSchema, t.Unknown()])),
    Surname: t.Optional(t.Intersect([UserAttributeValueTypeSchema, t.Unknown()])),
    EmailAddress: t.Optional(t.Intersect([EmailAddressTypeSchema, t.Unknown()])),
  },
  { description: 'Describes the metadata of the user.' },
)

export const UserMetadataListSchema = t.Array(UserMetadataSchema)

export const GroupNameTypeSchema = t.String()

export const GroupMetadataSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([IdTypeSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([GroupNameTypeSchema, t.Unknown()])),
  },
  { description: 'Describes the metadata of a user group.' },
)

export const GroupMetadataListSchema = t.Array(GroupMetadataSchema)

export const ParticipantsSchema = t.Object(
  {
    Users: t.Optional(t.Intersect([UserMetadataListSchema, t.Unknown()])),
    Groups: t.Optional(t.Intersect([GroupMetadataListSchema, t.Unknown()])),
  },
  { description: 'Describes the users or user groups.' },
)

export const ResourceTypeSchema = t.UnionEnum(['FOLDER', 'DOCUMENT'], { default: undefined })

export const DocumentVersionIdTypeSchema = t.String({
  pattern: '[\\w+-.@]+',
  minLength: 1,
  maxLength: 128,
})

export const ResourceMetadataSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([ResourceNameTypeSchema, t.Unknown()])),
    OriginalName: t.Optional(t.Intersect([ResourceNameTypeSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([ResourceIdTypeSchema, t.Unknown()])),
    VersionId: t.Optional(t.Intersect([DocumentVersionIdTypeSchema, t.Unknown()])),
    Owner: t.Optional(t.Intersect([UserMetadataSchema, t.Unknown()])),
    ParentId: t.Optional(t.Intersect([ResourceIdTypeSchema, t.Unknown()])),
  },
  { description: 'Describes the metadata of a resource.' },
)

export const CommentMetadataSchema = t.Object(
  {
    CommentId: t.Optional(t.Intersect([CommentIdTypeSchema, t.Unknown()])),
    Contributor: t.Optional(t.Intersect([UserSchema, t.Unknown()])),
    CreatedTimestamp: t.Optional(t.Intersect([TimestampTypeSchema, t.Unknown()])),
    CommentStatus: t.Optional(t.Intersect([CommentStatusTypeSchema, t.Unknown()])),
    RecipientId: t.Optional(t.Intersect([IdTypeSchema, t.Unknown()])),
    ContributorId: t.Optional(t.Intersect([IdTypeSchema, t.Unknown()])),
  },
  { description: 'Describes the metadata of a comment.' },
)

export const ActivitySchema = t.Object(
  {
    Type: t.Optional(t.Intersect([ActivityTypeSchema, t.Unknown()])),
    TimeStamp: t.Optional(t.Intersect([TimestampTypeSchema, t.Unknown()])),
    IsIndirectActivity: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    OrganizationId: t.Optional(t.Intersect([IdTypeSchema, t.Unknown()])),
    Initiator: t.Optional(t.Intersect([UserMetadataSchema, t.Unknown()])),
    Participants: t.Optional(t.Intersect([ParticipantsSchema, t.Unknown()])),
    ResourceMetadata: t.Optional(t.Intersect([ResourceMetadataSchema, t.Unknown()])),
    OriginalParent: t.Optional(t.Intersect([ResourceMetadataSchema, t.Unknown()])),
    CommentMetadata: t.Optional(t.Intersect([CommentMetadataSchema, t.Unknown()])),
  },
  { description: 'Describes the activity information.' },
)

export const UserActivitiesSchema = t.Array(ActivitySchema)

export const SearchMarkerTypeSchema = t.String({
  pattern: '[\\u0000-\\u00FF]+',
  minLength: 1,
  maxLength: 12288,
})

export const DescribeActivitiesResponseSchema = t.Object({
  UserActivities: t.Optional(t.Intersect([UserActivitiesSchema, t.Unknown()])),
  Marker: t.Optional(t.Intersect([SearchMarkerTypeSchema, t.Unknown()])),
})

export const CommentListSchema = t.Array(CommentSchema)

export const MarkerTypeSchema = t.String({
  pattern: '[\\u0000-\\u00FF]+',
  minLength: 1,
  maxLength: 2048,
})

export const DescribeCommentsResponseSchema = t.Object({
  Comments: t.Optional(t.Intersect([CommentListSchema, t.Unknown()])),
  Marker: t.Optional(t.Intersect([MarkerTypeSchema, t.Unknown()])),
})

export const DocumentContentTypeSchema = t.String({ minLength: 1, maxLength: 128 })

export const DocumentStatusTypeSchema = t.UnionEnum(['INITIALIZED', 'ACTIVE'], {
  default: undefined,
})

export const UrlTypeSchema = t.String({ minLength: 1, maxLength: 1024 })

export const DocumentThumbnailUrlMapSchema = t.Record(t.String(), UrlTypeSchema)

export const DocumentSourceUrlMapSchema = t.Record(t.String(), UrlTypeSchema)

export const DocumentVersionMetadataSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([DocumentVersionIdTypeSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([ResourceNameTypeSchema, t.Unknown()])),
    ContentType: t.Optional(t.Intersect([DocumentContentTypeSchema, t.Unknown()])),
    Size: t.Optional(t.Intersect([SizeTypeSchema, t.Unknown()])),
    Signature: t.Optional(t.Intersect([HashTypeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([DocumentStatusTypeSchema, t.Unknown()])),
    CreatedTimestamp: t.Optional(t.Intersect([TimestampTypeSchema, t.Unknown()])),
    ModifiedTimestamp: t.Optional(t.Intersect([TimestampTypeSchema, t.Unknown()])),
    ContentCreatedTimestamp: t.Optional(t.Intersect([TimestampTypeSchema, t.Unknown()])),
    ContentModifiedTimestamp: t.Optional(t.Intersect([TimestampTypeSchema, t.Unknown()])),
    CreatorId: t.Optional(t.Intersect([IdTypeSchema, t.Unknown()])),
    Thumbnail: t.Optional(t.Intersect([DocumentThumbnailUrlMapSchema, t.Unknown()])),
    Source: t.Optional(t.Intersect([DocumentSourceUrlMapSchema, t.Unknown()])),
  },
  { description: 'Describes a version of a document.' },
)

export const DocumentVersionMetadataListSchema = t.Array(DocumentVersionMetadataSchema)

export const PageMarkerTypeSchema = t.String({ minLength: 1, maxLength: 2048 })

export const DescribeDocumentVersionsResponseSchema = t.Object({
  DocumentVersions: t.Optional(t.Intersect([DocumentVersionMetadataListSchema, t.Unknown()])),
  Marker: t.Optional(t.Intersect([PageMarkerTypeSchema, t.Unknown()])),
})

export const InvalidPasswordExceptionSchema = t.Unknown()

export const FolderMetadataListSchema = t.Array(FolderMetadataSchema)

export const DocumentMetadataSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([ResourceIdTypeSchema, t.Unknown()])),
    CreatorId: t.Optional(t.Intersect([IdTypeSchema, t.Unknown()])),
    ParentFolderId: t.Optional(t.Intersect([ResourceIdTypeSchema, t.Unknown()])),
    CreatedTimestamp: t.Optional(t.Intersect([TimestampTypeSchema, t.Unknown()])),
    ModifiedTimestamp: t.Optional(t.Intersect([TimestampTypeSchema, t.Unknown()])),
    LatestVersionMetadata: t.Optional(t.Intersect([DocumentVersionMetadataSchema, t.Unknown()])),
    ResourceState: t.Optional(t.Intersect([ResourceStateTypeSchema, t.Unknown()])),
    Labels: t.Optional(t.Intersect([SharedLabelsSchema, t.Unknown()])),
  },
  { description: 'Describes the document.' },
)

export const DocumentMetadataListSchema = t.Array(DocumentMetadataSchema)

export const DescribeFolderContentsResponseSchema = t.Object({
  Folders: t.Optional(t.Intersect([FolderMetadataListSchema, t.Unknown()])),
  Documents: t.Optional(t.Intersect([DocumentMetadataListSchema, t.Unknown()])),
  Marker: t.Optional(t.Intersect([PageMarkerTypeSchema, t.Unknown()])),
})

export const DescribeGroupsResponseSchema = t.Object({
  Groups: t.Optional(t.Intersect([GroupMetadataListSchema, t.Unknown()])),
  Marker: t.Optional(t.Intersect([MarkerTypeSchema, t.Unknown()])),
})

export const SubscriptionListSchema = t.Array(SubscriptionSchema, { maxItems: 256 })

export const DescribeNotificationSubscriptionsResponseSchema = t.Object({
  Subscriptions: t.Optional(t.Intersect([SubscriptionListSchema, t.Unknown()])),
  Marker: t.Optional(t.Intersect([PageMarkerTypeSchema, t.Unknown()])),
})

export const RolePermissionTypeSchema = t.UnionEnum(['DIRECT', 'INHERITED'], { default: undefined })

export const PermissionInfoSchema = t.Object(
  {
    Role: t.Optional(t.Intersect([RoleTypeSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([RolePermissionTypeSchema, t.Unknown()])),
  },
  { description: 'Describes the permissions.' },
)

export const PermissionInfoListSchema = t.Array(PermissionInfoSchema)

export const PrincipalSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([IdTypeSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([PrincipalTypeSchema, t.Unknown()])),
    Roles: t.Optional(t.Intersect([PermissionInfoListSchema, t.Unknown()])),
  },
  { description: 'Describes a resource.' },
)

export const PrincipalListSchema = t.Array(PrincipalSchema)

export const DescribeResourcePermissionsResponseSchema = t.Object({
  Principals: t.Optional(t.Intersect([PrincipalListSchema, t.Unknown()])),
  Marker: t.Optional(t.Intersect([PageMarkerTypeSchema, t.Unknown()])),
})

export const DescribeRootFoldersResponseSchema = t.Object({
  Folders: t.Optional(t.Intersect([FolderMetadataListSchema, t.Unknown()])),
  Marker: t.Optional(t.Intersect([PageMarkerTypeSchema, t.Unknown()])),
})

export const OrganizationUserListSchema = t.Array(UserSchema)

export const DescribeUsersResponseSchema = t.Object({
  Users: t.Optional(t.Intersect([OrganizationUserListSchema, t.Unknown()])),
  TotalNumberOfUsers: t.Optional(t.Intersect([SizeTypeSchema, t.Unknown()])),
  Marker: t.Optional(t.Intersect([PageMarkerTypeSchema, t.Unknown()])),
})

export const RequestedEntityTooLargeExceptionSchema = t.Unknown()

export const GetCurrentUserResponseSchema = t.Object({
  User: t.Optional(t.Intersect([UserSchema, t.Unknown()])),
})

export const CustomMetadataMapSchema = t.Record(t.String(), CustomMetadataValueTypeSchema, {
  minProperties: 1,
  maxProperties: 8,
})

export const GetDocumentResponseSchema = t.Object({
  Metadata: t.Optional(t.Intersect([DocumentMetadataSchema, t.Unknown()])),
  CustomMetadata: t.Optional(t.Intersect([CustomMetadataMapSchema, t.Unknown()])),
})

export const ResourcePathComponentSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([IdTypeSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([ResourceNameTypeSchema, t.Unknown()])),
  },
  { description: 'Describes the resource path.' },
)

export const ResourcePathComponentListSchema = t.Array(ResourcePathComponentSchema)

export const ResourcePathSchema = t.Object(
  { Components: t.Optional(t.Intersect([ResourcePathComponentListSchema, t.Unknown()])) },
  { description: 'Describes the path information of a resource.' },
)

export const GetDocumentPathResponseSchema = t.Object({
  Path: t.Optional(t.Intersect([ResourcePathSchema, t.Unknown()])),
})

export const GetDocumentVersionResponseSchema = t.Object({
  Metadata: t.Optional(t.Intersect([DocumentVersionMetadataSchema, t.Unknown()])),
  CustomMetadata: t.Optional(t.Intersect([CustomMetadataMapSchema, t.Unknown()])),
})

export const GetFolderResponseSchema = t.Object({
  Metadata: t.Optional(t.Intersect([FolderMetadataSchema, t.Unknown()])),
  CustomMetadata: t.Optional(t.Intersect([CustomMetadataMapSchema, t.Unknown()])),
})

export const GetFolderPathResponseSchema = t.Object({
  Path: t.Optional(t.Intersect([ResourcePathSchema, t.Unknown()])),
})

export const GetResourcesResponseSchema = t.Object({
  Folders: t.Optional(t.Intersect([FolderMetadataListSchema, t.Unknown()])),
  Documents: t.Optional(t.Intersect([DocumentMetadataListSchema, t.Unknown()])),
  Marker: t.Optional(t.Intersect([PageMarkerTypeSchema, t.Unknown()])),
})

export const HeaderValueTypeSchema = t.String({ minLength: 1, maxLength: 1024 })

export const SignedHeaderMapSchema = t.Record(t.String(), HeaderValueTypeSchema)

export const UploadMetadataSchema = t.Object(
  {
    UploadUrl: t.Optional(t.Intersect([UrlTypeSchema, t.Unknown()])),
    SignedHeaders: t.Optional(t.Intersect([SignedHeaderMapSchema, t.Unknown()])),
  },
  { description: 'Describes the upload.' },
)

export const InitiateDocumentVersionUploadResponseSchema = t.Object({
  Metadata: t.Optional(t.Intersect([DocumentMetadataSchema, t.Unknown()])),
  UploadMetadata: t.Optional(t.Intersect([UploadMetadataSchema, t.Unknown()])),
})

export const StorageLimitExceededExceptionSchema = t.Unknown()

export const StorageLimitWillExceedExceptionSchema = t.Unknown()

export const DraftUploadOutOfSyncExceptionSchema = t.Unknown()

export const ResourceAlreadyCheckedOutExceptionSchema = t.Unknown()

export const ResponseItemTypeSchema = t.UnionEnum(
  ['DOCUMENT', 'FOLDER', 'COMMENT', 'DOCUMENT_VERSION'],
  { default: undefined },
)

export const ResponseItemWebUrlSchema = t.String({
  pattern: '[\\u0020-\\uFFFF]+',
  minLength: 1,
  maxLength: 512,
})

export const ResponseItemSchema = t.Object(
  {
    ResourceType: t.Optional(t.Intersect([ResponseItemTypeSchema, t.Unknown()])),
    WebUrl: t.Optional(t.Intersect([ResponseItemWebUrlSchema, t.Unknown()])),
    DocumentMetadata: t.Optional(t.Intersect([DocumentMetadataSchema, t.Unknown()])),
    FolderMetadata: t.Optional(t.Intersect([FolderMetadataSchema, t.Unknown()])),
    CommentMetadata: t.Optional(t.Intersect([CommentMetadataSchema, t.Unknown()])),
    DocumentVersionMetadata: t.Optional(t.Intersect([DocumentVersionMetadataSchema, t.Unknown()])),
  },
  {
    description: 'List of Documents, Folders, Comments, and Document Versions matching the query.',
  },
)

export const ResponseItemsListSchema = t.Array(ResponseItemSchema, { maxItems: 100 })

export const NextMarkerTypeSchema = t.String({ pattern: '[\\d]+', minLength: 1, maxLength: 2048 })

export const SearchResourcesResponseSchema = t.Object({
  Items: t.Optional(t.Intersect([ResponseItemsListSchema, t.Unknown()])),
  Marker: t.Optional(t.Intersect([NextMarkerTypeSchema, t.Unknown()])),
})

export const SearchQueryScopeTypeSchema = t.UnionEnum(['NAME', 'CONTENT'], { default: undefined })

export const AdditionalResponseFieldTypeSchema = t.Literal('WEBURL')

export const LanguageCodeTypeSchema = t.UnionEnum(
  [
    'AR',
    'BG',
    'BN',
    'DA',
    'DE',
    'CS',
    'EL',
    'EN',
    'ES',
    'FA',
    'FI',
    'FR',
    'HI',
    'HU',
    'ID',
    'IT',
    'JA',
    'KO',
    'LT',
    'LV',
    'NL',
    'NO',
    'PT',
    'RO',
    'RU',
    'SV',
    'SW',
    'TH',
    'TR',
    'ZH',
    'DEFAULT',
  ],
  { default: undefined },
)

export const TextLocaleTypeListSchema = t.Array(LanguageCodeTypeSchema, { maxItems: 1 })

export const ContentCategoryTypeSchema = t.UnionEnum(
  [
    'IMAGE',
    'DOCUMENT',
    'PDF',
    'SPREADSHEET',
    'PRESENTATION',
    'AUDIO',
    'VIDEO',
    'SOURCE_CODE',
    'OTHER',
  ],
  { default: undefined },
)

export const SearchContentCategoryTypeListSchema = t.Array(ContentCategoryTypeSchema, {
  maxItems: 9,
})

export const SearchResourceTypeSchema = t.UnionEnum(
  ['FOLDER', 'DOCUMENT', 'COMMENT', 'DOCUMENT_VERSION'],
  { default: undefined },
)

export const SearchResourceTypeListSchema = t.Array(SearchResourceTypeSchema, { maxItems: 4 })

export const SearchLabelSchema = t.String({ minLength: 1, maxLength: 128 })

export const SearchLabelListSchema = t.Array(SearchLabelSchema, { maxItems: 10 })

export const PrincipalRoleTypeSchema = t.UnionEnum(['VIEWER', 'CONTRIBUTOR', 'OWNER', 'COOWNER'], {
  default: undefined,
})

export const SearchPrincipalRoleListSchema = t.Array(PrincipalRoleTypeSchema, { maxItems: 4 })

export const SearchPrincipalTypeSchema = t.Object(
  {
    Id: t.Intersect([IdTypeSchema, t.Unknown()]),
    Roles: t.Optional(t.Intersect([SearchPrincipalRoleListSchema, t.Unknown()])),
  },
  { description: 'Filter based on UserIds or GroupIds.' },
)

export const SearchPrincipalTypeListSchema = t.Array(SearchPrincipalTypeSchema, { maxItems: 10 })

export const SearchAncestorIdSchema = t.String({ minLength: 1, maxLength: 128 })

export const SearchAncestorIdListSchema = t.Array(SearchAncestorIdSchema, { maxItems: 10 })

export const SearchCollectionTypeSchema = t.UnionEnum(['OWNED', 'SHARED_WITH_ME'], {
  default: undefined,
})

export const SearchCollectionTypeListSchema = t.Array(SearchCollectionTypeSchema, { maxItems: 2 })

export const LongTypeSchema = t.Integer({ maximum: 9007199254740991 })

export const LongRangeTypeSchema = t.Object(
  {
    StartValue: t.Optional(t.Intersect([LongTypeSchema, t.Unknown()])),
    EndValue: t.Optional(t.Intersect([LongTypeSchema, t.Unknown()])),
  },
  { description: 'Filter based on size (in bytes).' },
)

export const DateRangeTypeSchema = t.Object(
  {
    StartValue: t.Optional(t.Intersect([TimestampTypeSchema, t.Unknown()])),
    EndValue: t.Optional(t.Intersect([TimestampTypeSchema, t.Unknown()])),
  },
  { description: 'Filters results based on timestamp range (in epochs).' },
)

export const OrderByFieldTypeSchema = t.UnionEnum(
  ['RELEVANCE', 'NAME', 'SIZE', 'CREATED_TIMESTAMP', 'MODIFIED_TIMESTAMP'],
  { default: undefined },
)

export const SortOrderSchema = t.UnionEnum(['ASC', 'DESC'], { default: undefined })

export const SearchSortResultSchema = t.Object(
  {
    Field: t.Optional(t.Intersect([OrderByFieldTypeSchema, t.Unknown()])),
    Order: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
  },
  { description: 'The result of the sort operation.' },
)

export const UpdateUserResponseSchema = t.Object({
  User: t.Optional(t.Intersect([UserSchema, t.Unknown()])),
})

export const IllegalUserStateExceptionSchema = t.Unknown()

export const DeactivatingLastSystemUserExceptionSchema = t.Unknown()

export const AuthenticationHeaderTypeSchema = t.String({ minLength: 1, maxLength: 8199 })

export const AbortDocumentVersionUploadRequestSchema = t.Object(
  {},
  { title: 'AbortDocumentVersionUploadRequest' },
)

export const ActivateUserRequestSchema = t.Object({}, { title: 'ActivateUserRequest' })

export const ActivityNamesFilterTypeSchema = t.String({
  pattern: '[\\w,]+',
  minLength: 1,
  maxLength: 1024,
})

export const SharePrincipalListSchema = t.Array(SharePrincipalSchema)

export const NotificationOptionsSchema = t.Object(
  {
    SendEmail: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    EmailMessage: t.Optional(t.Intersect([MessageTypeSchema, t.Unknown()])),
  },
  { description: 'Set of options which defines notification preferences of given action.' },
)

export const AddResourcePermissionsRequestSchema = t.Object(
  {
    Principals: t.Intersect([SharePrincipalListSchema, t.Unknown()]),
    NotificationOptions: t.Optional(t.Intersect([NotificationOptionsSchema, t.Unknown()])),
  },
  { title: 'AddResourcePermissionsRequest' },
)

export const AdditionalResponseFieldsListSchema = t.Array(AdditionalResponseFieldTypeSchema)

export const BooleanEnumTypeSchema = t.UnionEnum(['TRUE', 'FALSE'], { default: undefined })

export const CreateCommentRequestSchema = t.Object(
  {
    ParentId: t.Optional(t.Intersect([CommentIdTypeSchema, t.Unknown()])),
    ThreadId: t.Optional(t.Intersect([CommentIdTypeSchema, t.Unknown()])),
    Text: t.Intersect([CommentTextTypeSchema, t.Unknown()]),
    Visibility: t.Optional(t.Intersect([CommentVisibilityTypeSchema, t.Unknown()])),
    NotifyCollaborators: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
  },
  { title: 'CreateCommentRequest' },
)

export const CreateCustomMetadataRequestSchema = t.Object(
  { CustomMetadata: t.Intersect([CustomMetadataMapSchema, t.Unknown()]) },
  { title: 'CreateCustomMetadataRequest' },
)

export const CreateFolderRequestSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([ResourceNameTypeSchema, t.Unknown()])),
    ParentFolderId: t.Intersect([ResourceIdTypeSchema, t.Unknown()]),
  },
  { title: 'CreateFolderRequest' },
)

export const CreateLabelsRequestSchema = t.Object(
  { Labels: t.Intersect([SharedLabelsSchema, t.Unknown()]) },
  { title: 'CreateLabelsRequest' },
)

export const SubscriptionTypeSchema = t.Literal('ALL')

export const CreateNotificationSubscriptionRequestSchema = t.Object(
  {
    Endpoint: t.Intersect([SubscriptionEndPointTypeSchema, t.Unknown()]),
    Protocol: t.Intersect([SubscriptionProtocolTypeSchema, t.Unknown()]),
    SubscriptionType: t.Intersect([SubscriptionTypeSchema, t.Unknown()]),
  },
  { title: 'CreateNotificationSubscriptionRequest' },
)

export const PasswordTypeSchema = t.String({
  pattern: '[\\u0020-\\u00FF]+',
  minLength: 4,
  maxLength: 32,
})

export const CreateUserRequestSchema = t.Object(
  {
    OrganizationId: t.Optional(t.Intersect([IdTypeSchema, t.Unknown()])),
    Username: t.Intersect([UsernameTypeSchema, t.Unknown()]),
    EmailAddress: t.Optional(t.Intersect([EmailAddressTypeSchema, t.Unknown()])),
    GivenName: t.Intersect([UserAttributeValueTypeSchema, t.Unknown()]),
    Surname: t.Intersect([UserAttributeValueTypeSchema, t.Unknown()]),
    Password: t.Intersect([PasswordTypeSchema, t.Unknown()]),
    TimeZoneId: t.Optional(t.Intersect([TimeZoneIdTypeSchema, t.Unknown()])),
    StorageRule: t.Optional(t.Intersect([StorageRuleTypeSchema, t.Unknown()])),
  },
  { title: 'CreateUserRequest' },
)

export const CustomMetadataKeyListSchema = t.Array(CustomMetadataKeyTypeSchema, { maxItems: 8 })

export const DeactivateUserRequestSchema = t.Object({}, { title: 'DeactivateUserRequest' })

export const DeleteCommentRequestSchema = t.Object({}, { title: 'DeleteCommentRequest' })

export const DeleteCustomMetadataRequestSchema = t.Object(
  {},
  { title: 'DeleteCustomMetadataRequest' },
)

export const DeleteDocumentRequestSchema = t.Object({}, { title: 'DeleteDocumentRequest' })

export const DeleteDocumentVersionRequestSchema = t.Object(
  {},
  { title: 'DeleteDocumentVersionRequest' },
)

export const DeleteFolderContentsRequestSchema = t.Object(
  {},
  { title: 'DeleteFolderContentsRequest' },
)

export const DeleteFolderRequestSchema = t.Object({}, { title: 'DeleteFolderRequest' })

export const DeleteLabelsRequestSchema = t.Object({}, { title: 'DeleteLabelsRequest' })

export const DeleteNotificationSubscriptionRequestSchema = t.Object(
  {},
  { title: 'DeleteNotificationSubscriptionRequest' },
)

export const DeleteUserRequestSchema = t.Object({}, { title: 'DeleteUserRequest' })

export const LimitTypeSchema = t.Integer({ minimum: 1, maximum: 999 })

export const DescribeActivitiesRequestSchema = t.Object({}, { title: 'DescribeActivitiesRequest' })

export const DescribeCommentsRequestSchema = t.Object({}, { title: 'DescribeCommentsRequest' })

export const FieldNamesTypeSchema = t.String({ pattern: '[\\w,]+', minLength: 1, maxLength: 256 })

export const DescribeDocumentVersionsRequestSchema = t.Object(
  {},
  { title: 'DescribeDocumentVersionsRequest' },
)

export const ResourceSortTypeSchema = t.UnionEnum(['DATE', 'NAME'], { default: undefined })

export const OrderTypeSchema = t.UnionEnum(['ASCENDING', 'DESCENDING'], { default: undefined })

export const FolderContentTypeSchema = t.UnionEnum(['ALL', 'DOCUMENT', 'FOLDER'], {
  default: undefined,
})

export const DescribeFolderContentsRequestSchema = t.Object(
  {},
  { title: 'DescribeFolderContentsRequest' },
)

export const SearchQueryTypeSchema = t.String({
  pattern: '[\\u0020-\\uFFFF]+',
  minLength: 1,
  maxLength: 512,
})

export const PositiveIntegerTypeSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const DescribeGroupsRequestSchema = t.Object({}, { title: 'DescribeGroupsRequest' })

export const DescribeNotificationSubscriptionsRequestSchema = t.Object(
  {},
  { title: 'DescribeNotificationSubscriptionsRequest' },
)

export const DescribeResourcePermissionsRequestSchema = t.Object(
  {},
  { title: 'DescribeResourcePermissionsRequest' },
)

export const DescribeRootFoldersRequestSchema = t.Object(
  {},
  { title: 'DescribeRootFoldersRequest' },
)

export const UserIdsTypeSchema = t.String({
  pattern: '[&\\w+-.@, ]+',
  minLength: 1,
  maxLength: 2000,
})

export const UserFilterTypeSchema = t.UnionEnum(['ALL', 'ACTIVE_PENDING'], { default: undefined })

export const UserSortTypeSchema = t.UnionEnum(
  ['USER_NAME', 'FULL_NAME', 'STORAGE_LIMIT', 'USER_STATUS', 'STORAGE_USED'],
  { default: undefined },
)

export const DescribeUsersRequestSchema = t.Object({}, { title: 'DescribeUsersRequest' })

export const DocumentSourceTypeSchema = t.UnionEnum(['ORIGINAL', 'WITH_COMMENTS'], {
  default: undefined,
})

export const DocumentThumbnailTypeSchema = t.UnionEnum(['SMALL', 'SMALL_HQ', 'LARGE'], {
  default: undefined,
})

export const DocumentVersionStatusSchema = t.Literal('ACTIVE')

export const FiltersSchema = t.Object(
  {
    TextLocales: t.Optional(t.Intersect([TextLocaleTypeListSchema, t.Unknown()])),
    ContentCategories: t.Optional(t.Intersect([SearchContentCategoryTypeListSchema, t.Unknown()])),
    ResourceTypes: t.Optional(t.Intersect([SearchResourceTypeListSchema, t.Unknown()])),
    Labels: t.Optional(t.Intersect([SearchLabelListSchema, t.Unknown()])),
    Principals: t.Optional(t.Intersect([SearchPrincipalTypeListSchema, t.Unknown()])),
    AncestorIds: t.Optional(t.Intersect([SearchAncestorIdListSchema, t.Unknown()])),
    SearchCollectionTypes: t.Optional(t.Intersect([SearchCollectionTypeListSchema, t.Unknown()])),
    SizeRange: t.Optional(t.Intersect([LongRangeTypeSchema, t.Unknown()])),
    CreatedRange: t.Optional(t.Intersect([DateRangeTypeSchema, t.Unknown()])),
    ModifiedRange: t.Optional(t.Intersect([DateRangeTypeSchema, t.Unknown()])),
  },
  { description: 'Filters results based on entity metadata.' },
)

export const GetCurrentUserRequestSchema = t.Object({}, { title: 'GetCurrentUserRequest' })

export const GetDocumentPathRequestSchema = t.Object({}, { title: 'GetDocumentPathRequest' })

export const GetDocumentRequestSchema = t.Object({}, { title: 'GetDocumentRequest' })

export const GetDocumentVersionRequestSchema = t.Object({}, { title: 'GetDocumentVersionRequest' })

export const GetFolderPathRequestSchema = t.Object({}, { title: 'GetFolderPathRequest' })

export const GetFolderRequestSchema = t.Object({}, { title: 'GetFolderRequest' })

export const ResourceCollectionTypeSchema = t.Literal('SHARED_WITH_ME')

export const GetResourcesRequestSchema = t.Object({}, { title: 'GetResourcesRequest' })

export const HeaderNameTypeSchema = t.String({ pattern: '[\\w-]+', minLength: 1, maxLength: 256 })

export const InitiateDocumentVersionUploadRequestSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([ResourceIdTypeSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([ResourceNameTypeSchema, t.Unknown()])),
    ContentCreatedTimestamp: t.Optional(t.Intersect([TimestampTypeSchema, t.Unknown()])),
    ContentModifiedTimestamp: t.Optional(t.Intersect([TimestampTypeSchema, t.Unknown()])),
    ContentType: t.Optional(t.Intersect([DocumentContentTypeSchema, t.Unknown()])),
    DocumentSizeInBytes: t.Optional(t.Intersect([SizeTypeSchema, t.Unknown()])),
    ParentFolderId: t.Optional(t.Intersect([ResourceIdTypeSchema, t.Unknown()])),
  },
  { title: 'InitiateDocumentVersionUploadRequest' },
)

export const RemoveAllResourcePermissionsRequestSchema = t.Object(
  {},
  { title: 'RemoveAllResourcePermissionsRequest' },
)

export const RemoveResourcePermissionRequestSchema = t.Object(
  {},
  { title: 'RemoveResourcePermissionRequest' },
)

export const RestoreDocumentVersionsRequestSchema = t.Object(
  {},
  { title: 'RestoreDocumentVersionsRequest' },
)

export const SearchQueryScopeTypeListSchema = t.Array(SearchQueryScopeTypeSchema, { maxItems: 2 })

export const SearchResultSortListSchema = t.Array(SearchSortResultSchema, { maxItems: 1 })

export const SearchResultsLimitTypeSchema = t.Integer({ minimum: 1, maximum: 100 })

export const SearchResourcesRequestSchema = t.Object(
  {
    QueryText: t.Optional(t.Intersect([SearchQueryTypeSchema, t.Unknown()])),
    QueryScopes: t.Optional(t.Intersect([SearchQueryScopeTypeListSchema, t.Unknown()])),
    OrganizationId: t.Optional(t.Intersect([IdTypeSchema, t.Unknown()])),
    AdditionalResponseFields: t.Optional(
      t.Intersect([AdditionalResponseFieldsListSchema, t.Unknown()]),
    ),
    Filters: t.Optional(t.Intersect([FiltersSchema, t.Unknown()])),
    OrderBy: t.Optional(t.Intersect([SearchResultSortListSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([SearchResultsLimitTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([NextMarkerTypeSchema, t.Unknown()])),
  },
  { title: 'SearchResourcesRequest' },
)

export const UpdateDocumentRequestSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([ResourceNameTypeSchema, t.Unknown()])),
    ParentFolderId: t.Optional(t.Intersect([ResourceIdTypeSchema, t.Unknown()])),
    ResourceState: t.Optional(t.Intersect([ResourceStateTypeSchema, t.Unknown()])),
  },
  { title: 'UpdateDocumentRequest' },
)

export const UpdateDocumentVersionRequestSchema = t.Object(
  { VersionStatus: t.Optional(t.Intersect([DocumentVersionStatusSchema, t.Unknown()])) },
  { title: 'UpdateDocumentVersionRequest' },
)

export const UpdateFolderRequestSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([ResourceNameTypeSchema, t.Unknown()])),
    ParentFolderId: t.Optional(t.Intersect([ResourceIdTypeSchema, t.Unknown()])),
    ResourceState: t.Optional(t.Intersect([ResourceStateTypeSchema, t.Unknown()])),
  },
  { title: 'UpdateFolderRequest' },
)

export const UpdateUserRequestSchema = t.Object(
  {
    GivenName: t.Optional(t.Intersect([UserAttributeValueTypeSchema, t.Unknown()])),
    Surname: t.Optional(t.Intersect([UserAttributeValueTypeSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([UserTypeSchema, t.Unknown()])),
    StorageRule: t.Optional(t.Intersect([StorageRuleTypeSchema, t.Unknown()])),
    TimeZoneId: t.Optional(t.Intersect([TimeZoneIdTypeSchema, t.Unknown()])),
    Locale: t.Optional(t.Intersect([LocaleTypeSchema, t.Unknown()])),
    GrantPoweruserPrivileges: t.Optional(t.Intersect([BooleanEnumTypeSchema, t.Unknown()])),
  },
  { title: 'UpdateUserRequest' },
)
