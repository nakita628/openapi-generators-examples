import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const EntityNotExistsExceptionSchema = type('unknown')

export type EntityNotExistsException = typeof EntityNotExistsExceptionSchema.infer

export const ProhibitedStateExceptionSchema = type('unknown')

export type ProhibitedStateException = typeof ProhibitedStateExceptionSchema.infer

export const UnauthorizedOperationExceptionSchema = type('unknown')

export type UnauthorizedOperationException = typeof UnauthorizedOperationExceptionSchema.infer

export const UnauthorizedResourceAccessExceptionSchema = type('unknown')

export type UnauthorizedResourceAccessException =
  typeof UnauthorizedResourceAccessExceptionSchema.infer

export const FailedDependencyExceptionSchema = type('unknown')

export type FailedDependencyException = typeof FailedDependencyExceptionSchema.infer

export const ServiceUnavailableExceptionSchema = type('unknown')

export type ServiceUnavailableException = typeof ServiceUnavailableExceptionSchema.infer

export const ConcurrentModificationExceptionSchema = type('unknown')

export type ConcurrentModificationException = typeof ConcurrentModificationExceptionSchema.infer

export const IdTypeSchema = type('string')
  .and(/[&\w+-.@]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type IdType = typeof IdTypeSchema.infer

export const UsernameTypeSchema = type('string')
  .and(/[\w\-+.]+(@[a-zA-Z0-9.\-]+\.[a-zA-Z]+)?/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type UsernameType = typeof UsernameTypeSchema.infer

export const EmailAddressTypeSchema = type('string')
  .and(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type EmailAddressType = typeof EmailAddressTypeSchema.infer

export const UserAttributeValueTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type UserAttributeValueType = typeof UserAttributeValueTypeSchema.infer

export const ResourceIdTypeSchema = type('string')
  .and(/[\w+-.@]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ResourceIdType = typeof ResourceIdTypeSchema.infer

export const UserStatusTypeSchema = type("'ACTIVE' | 'INACTIVE' | 'PENDING'")

export type UserStatusType = typeof UserStatusTypeSchema.infer

export const UserTypeSchema = type(
  "'USER' | 'ADMIN' | 'POWERUSER' | 'MINIMALUSER' | 'WORKSPACESUSER'",
)

export type UserType = typeof UserTypeSchema.infer

export const TimestampTypeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type TimestampType = typeof TimestampTypeSchema.infer

export const TimeZoneIdTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TimeZoneIdType = typeof TimeZoneIdTypeSchema.infer

export const LocaleTypeSchema = type(
  "'en' | 'fr' | 'ko' | 'de' | 'es' | 'ja' | 'ru' | 'zh_CN' | 'zh_TW' | 'pt_BR' | 'default'",
)

export type LocaleType = typeof LocaleTypeSchema.infer

export const SizeTypeSchema = type('number.integer')

export type SizeType = typeof SizeTypeSchema.infer

export const PositiveSizeTypeSchema = type('number.integer >= 0')

export type PositiveSizeType = typeof PositiveSizeTypeSchema.infer

export const StorageTypeSchema = type("'UNLIMITED' | 'QUOTA'")

export type StorageType = typeof StorageTypeSchema.infer

export const StorageRuleTypeSchema = type({
  'StorageAllocatedInBytes?': type(PositiveSizeTypeSchema).and(
    type('unknown').describe('The amount of storage allocated, in bytes.'),
  ),
  'StorageType?': type(StorageTypeSchema).and(type('unknown').describe('The type of storage.')),
}).describe('Describes the storage for a user.')

export type StorageRuleType = typeof StorageRuleTypeSchema.infer

export const UserStorageMetadataSchema = type({
  'StorageUtilizedInBytes?': type(SizeTypeSchema).and(
    type('unknown').describe('The amount of storage used, in bytes.'),
  ),
  'StorageRule?': type(StorageRuleTypeSchema).and(
    type('unknown').describe('The storage for a user.'),
  ),
}).describe('Describes the storage for a user.')

export type UserStorageMetadata = typeof UserStorageMetadataSchema.infer

export const UserSchema = type({
  'Id?': type(IdTypeSchema).and(type('unknown').describe('The ID of the user.')),
  'Username?': type(UsernameTypeSchema).and(
    type('unknown').describe('The login name of the user.'),
  ),
  'EmailAddress?': type(EmailAddressTypeSchema).and(
    type('unknown').describe('The email address of the user.'),
  ),
  'GivenName?': type(UserAttributeValueTypeSchema).and(
    type('unknown').describe('The given name of the user.'),
  ),
  'Surname?': type(UserAttributeValueTypeSchema).and(
    type('unknown').describe('The surname of the user.'),
  ),
  'OrganizationId?': type(IdTypeSchema).and(
    type('unknown').describe('The ID of the organization.'),
  ),
  'RootFolderId?': type(ResourceIdTypeSchema).and(
    type('unknown').describe('The ID of the root folder.'),
  ),
  'RecycleBinFolderId?': type(ResourceIdTypeSchema).and(
    type('unknown').describe('The ID of the recycle bin folder.'),
  ),
  'Status?': type(UserStatusTypeSchema).and(type('unknown').describe('The status of the user.')),
  'Type?': type(UserTypeSchema).and(type('unknown').describe('The type of user.')),
  'CreatedTimestamp?': type(TimestampTypeSchema).and(
    type('unknown').describe('The time when the user was created.'),
  ),
  'ModifiedTimestamp?': type(TimestampTypeSchema).and(
    type('unknown').describe('The time when the user was modified.'),
  ),
  'TimeZoneId?': type(TimeZoneIdTypeSchema).and(
    type('unknown').describe('The time zone ID of the user.'),
  ),
  'Locale?': type(LocaleTypeSchema).and(type('unknown').describe('The locale of the user.')),
  'Storage?': type(UserStorageMetadataSchema).and(
    type('unknown').describe('The storage for the user.'),
  ),
}).describe('Describes a user.')

export type User = typeof UserSchema.infer

export const ActivateUserResponseSchema = type({
  'User?': type(UserSchema).and(type('unknown').describe('The user information.')),
})

export type ActivateUserResponse = typeof ActivateUserResponseSchema.infer

export const RoleTypeSchema = type("'VIEWER' | 'CONTRIBUTOR' | 'OWNER' | 'COOWNER'")

export type RoleType = typeof RoleTypeSchema.infer

export const ShareStatusTypeSchema = type("'SUCCESS' | 'FAILURE'")

export type ShareStatusType = typeof ShareStatusTypeSchema.infer

export const MessageTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type MessageType = typeof MessageTypeSchema.infer

export const ShareResultSchema = type({
  'PrincipalId?': type(IdTypeSchema).and(type('unknown').describe('The ID of the principal.')),
  'InviteePrincipalId?': type(IdTypeSchema).and(
    type('unknown').describe('The ID of the invited user.'),
  ),
  'Role?': type(RoleTypeSchema).and(type('unknown').describe('The role.')),
  'Status?': type(ShareStatusTypeSchema).and(type('unknown').describe('The status.')),
  'ShareId?': type(ResourceIdTypeSchema).and(
    type('unknown').describe('The ID of the resource that was shared.'),
  ),
  'StatusMessage?': type(MessageTypeSchema).and(type('unknown').describe('The status message.')),
}).describe('Describes the share results of a resource.')

export type ShareResult = typeof ShareResultSchema.infer

export const ShareResultsListSchema = type(ShareResultSchema).array()

export type ShareResultsList = typeof ShareResultsListSchema.infer

export const AddResourcePermissionsResponseSchema = type({
  'ShareResults?': type(ShareResultsListSchema).and(type('unknown').describe('The share results.')),
})

export type AddResourcePermissionsResponse = typeof AddResourcePermissionsResponseSchema.infer

export const PrincipalTypeSchema = type(
  "'USER' | 'GROUP' | 'INVITE' | 'ANONYMOUS' | 'ORGANIZATION'",
)

export type PrincipalType = typeof PrincipalTypeSchema.infer

export const SharePrincipalSchema = type({
  Id: type(IdTypeSchema).and(type('unknown').describe('The ID of the recipient.')),
  Type: type(PrincipalTypeSchema).and(type('unknown').describe('The type of the recipient.')),
  Role: type(RoleTypeSchema).and(type('unknown').describe('The role of the recipient.')),
}).describe('Describes the recipient type and ID, if available.')

export type SharePrincipal = typeof SharePrincipalSchema.infer

export const BooleanTypeSchema = type('boolean')

export type BooleanType = typeof BooleanTypeSchema.infer

export const CommentIdTypeSchema = type('string')
  .and(/[\w+-.@]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type CommentIdType = typeof CommentIdTypeSchema.infer

export const CommentTextTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type CommentTextType = typeof CommentTextTypeSchema.infer

export const CommentStatusTypeSchema = type("'DRAFT' | 'PUBLISHED' | 'DELETED'")

export type CommentStatusType = typeof CommentStatusTypeSchema.infer

export const CommentVisibilityTypeSchema = type("'PUBLIC' | 'PRIVATE'")

export type CommentVisibilityType = typeof CommentVisibilityTypeSchema.infer

export const CommentSchema = type({
  CommentId: type(CommentIdTypeSchema).and(type('unknown').describe('The ID of the comment.')),
  'ParentId?': type(CommentIdTypeSchema).and(
    type('unknown').describe('The ID of the parent comment.'),
  ),
  'ThreadId?': type(CommentIdTypeSchema).and(
    type('unknown').describe('The ID of the root comment in the thread.'),
  ),
  'Text?': type(CommentTextTypeSchema).and(type('unknown').describe('The text of the comment.')),
  'Contributor?': type(UserSchema).and(
    type('unknown').describe('The details of the user who made the comment.'),
  ),
  'CreatedTimestamp?': type(TimestampTypeSchema).and(
    type('unknown').describe('The time that the comment was created.'),
  ),
  'Status?': type(CommentStatusTypeSchema).and(
    type('unknown').describe('The status of the comment.'),
  ),
  'Visibility?': type(CommentVisibilityTypeSchema).and(
    type('unknown').describe(
      'The visibility of the comment. Options are either PRIVATE, where the comment is visible only to the comment author and document owner and co-owners, or PUBLIC, where the comment is visible to document owners, co-owners, and contributors.',
    ),
  ),
  'RecipientId?': type(IdTypeSchema).and(
    type('unknown').describe(
      "If the comment is a reply to another user's comment, this field contains the user ID of the user being replied to.",
    ),
  ),
}).describe('Describes a comment.')

export type Comment = typeof CommentSchema.infer

export const CreateCommentResponseSchema = type({
  'Comment?': type(CommentSchema).and(
    type('unknown').describe('The comment that has been created.'),
  ),
})

export type CreateCommentResponse = typeof CreateCommentResponseSchema.infer

export const DocumentLockedForCommentsExceptionSchema = type('unknown')

export type DocumentLockedForCommentsException =
  typeof DocumentLockedForCommentsExceptionSchema.infer

export const InvalidCommentOperationExceptionSchema = type('unknown')

export type InvalidCommentOperationException = typeof InvalidCommentOperationExceptionSchema.infer

export const CreateCustomMetadataResponseSchema = type({})

export type CreateCustomMetadataResponse = typeof CreateCustomMetadataResponseSchema.infer

export const CustomMetadataValueTypeSchema = type('string')
  .and(/[a-zA-Z0-9._+-\/=][a-zA-Z0-9 ._+-\/=]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type CustomMetadataValueType = typeof CustomMetadataValueTypeSchema.infer

export const CustomMetadataLimitExceededExceptionSchema = type('unknown')

export type CustomMetadataLimitExceededException =
  typeof CustomMetadataLimitExceededExceptionSchema.infer

export const ResourceNameTypeSchema = type('string')
  .and(/[\u0020-\u202D\u202F-\uFFFF]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type ResourceNameType = typeof ResourceNameTypeSchema.infer

export const ResourceStateTypeSchema = type("'ACTIVE' | 'RESTORING' | 'RECYCLING' | 'RECYCLED'")

export type ResourceStateType = typeof ResourceStateTypeSchema.infer

export const HashTypeSchema = type('string')
  .and(/[&\w+-.@]+/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type HashType = typeof HashTypeSchema.infer

export const SharedLabelSchema = type('string')
  .and(/[a-zA-Z0-9._+-\/=][a-zA-Z0-9 ._+-\/=]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type SharedLabel = typeof SharedLabelSchema.infer

export const SharedLabelsSchema = type(type(SharedLabelSchema).array()).and(type('unknown[] <= 20'))

export type SharedLabels = typeof SharedLabelsSchema.infer

export const FolderMetadataSchema = type({
  'Id?': type(ResourceIdTypeSchema).and(type('unknown').describe('The ID of the folder.')),
  'Name?': type(ResourceNameTypeSchema).and(type('unknown').describe('The name of the folder.')),
  'CreatorId?': type(IdTypeSchema).and(type('unknown').describe('The ID of the creator.')),
  'ParentFolderId?': type(ResourceIdTypeSchema).and(
    type('unknown').describe('The ID of the parent folder.'),
  ),
  'CreatedTimestamp?': type(TimestampTypeSchema).and(
    type('unknown').describe('The time when the folder was created.'),
  ),
  'ModifiedTimestamp?': type(TimestampTypeSchema).and(
    type('unknown').describe('The time when the folder was updated.'),
  ),
  'ResourceState?': type(ResourceStateTypeSchema).and(
    type('unknown').describe('The resource state of the folder.'),
  ),
  'Signature?': type(HashTypeSchema).and(
    type('unknown').describe(
      'The unique identifier created from the subfolders and documents of the folder.',
    ),
  ),
  'Labels?': type(SharedLabelsSchema).and(
    type('unknown').describe('List of labels on the folder.'),
  ),
  'Size?': type(SizeTypeSchema).and(type('unknown').describe('The size of the folder metadata.')),
  'LatestVersionSize?': type(SizeTypeSchema).and(
    type('unknown').describe('The size of the latest version of the folder metadata.'),
  ),
}).describe('Describes a folder.')

export type FolderMetadata = typeof FolderMetadataSchema.infer

export const CreateFolderResponseSchema = type({
  'Metadata?': type(FolderMetadataSchema).and(
    type('unknown').describe('The metadata of the folder.'),
  ),
})

export type CreateFolderResponse = typeof CreateFolderResponseSchema.infer

export const EntityAlreadyExistsExceptionSchema = type('unknown')

export type EntityAlreadyExistsException = typeof EntityAlreadyExistsExceptionSchema.infer

export const ConflictingOperationExceptionSchema = type('unknown')

export type ConflictingOperationException = typeof ConflictingOperationExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const CreateLabelsResponseSchema = type({})

export type CreateLabelsResponse = typeof CreateLabelsResponseSchema.infer

export const TooManyLabelsExceptionSchema = type('unknown')

export type TooManyLabelsException = typeof TooManyLabelsExceptionSchema.infer

export const SubscriptionEndPointTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type SubscriptionEndPointType = typeof SubscriptionEndPointTypeSchema.infer

export const SubscriptionProtocolTypeSchema = type("'HTTPS' | 'SQS'")

export type SubscriptionProtocolType = typeof SubscriptionProtocolTypeSchema.infer

export const SubscriptionSchema = type({
  'SubscriptionId?': type(IdTypeSchema).and(
    type('unknown').describe('The ID of the subscription.'),
  ),
  'EndPoint?': type(SubscriptionEndPointTypeSchema).and(
    type('unknown').describe('The endpoint of the subscription.'),
  ),
  'Protocol?': type(SubscriptionProtocolTypeSchema).and(
    type('unknown').describe('The protocol of the subscription.'),
  ),
}).describe('Describes a subscription.')

export type Subscription = typeof SubscriptionSchema.infer

export const CreateNotificationSubscriptionResponseSchema = type({
  'Subscription?': type(SubscriptionSchema).and(type('unknown').describe('The subscription.')),
})

export type CreateNotificationSubscriptionResponse =
  typeof CreateNotificationSubscriptionResponseSchema.infer

export const TooManySubscriptionsExceptionSchema = type('unknown')

export type TooManySubscriptionsException = typeof TooManySubscriptionsExceptionSchema.infer

export const InvalidArgumentExceptionSchema = type('unknown')

export type InvalidArgumentException = typeof InvalidArgumentExceptionSchema.infer

export const CreateUserResponseSchema = type({
  'User?': type(UserSchema).and(type('unknown').describe('The user information.')),
})

export type CreateUserResponse = typeof CreateUserResponseSchema.infer

export const DeleteCustomMetadataResponseSchema = type({})

export type DeleteCustomMetadataResponse = typeof DeleteCustomMetadataResponseSchema.infer

export const CustomMetadataKeyTypeSchema = type('string')
  .and(/[a-zA-Z0-9._+-\/=][a-zA-Z0-9 ._+-\/=]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 56 || ctx.mustBe('at most 56 characters'))

export type CustomMetadataKeyType = typeof CustomMetadataKeyTypeSchema.infer

export const InvalidOperationExceptionSchema = type('unknown')

export type InvalidOperationException = typeof InvalidOperationExceptionSchema.infer

export const DeleteLabelsResponseSchema = type({})

export type DeleteLabelsResponse = typeof DeleteLabelsResponseSchema.infer

export const ActivityTypeSchema = type.enumerated(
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
)

export type ActivityType = typeof ActivityTypeSchema.infer

export const UserMetadataSchema = type({
  'Id?': type(IdTypeSchema).and(type('unknown').describe('The ID of the user.')),
  'Username?': type(UsernameTypeSchema).and(type('unknown').describe('The name of the user.')),
  'GivenName?': type(UserAttributeValueTypeSchema).and(
    type('unknown').describe('The given name of the user before a rename operation.'),
  ),
  'Surname?': type(UserAttributeValueTypeSchema).and(
    type('unknown').describe('The surname of the user.'),
  ),
  'EmailAddress?': type(EmailAddressTypeSchema).and(
    type('unknown').describe('The email address of the user.'),
  ),
}).describe('Describes the metadata of the user.')

export type UserMetadata = typeof UserMetadataSchema.infer

export const UserMetadataListSchema = type(UserMetadataSchema).array()

export type UserMetadataList = typeof UserMetadataListSchema.infer

export const GroupNameTypeSchema = type('string')

export type GroupNameType = typeof GroupNameTypeSchema.infer

export const GroupMetadataSchema = type({
  'Id?': type(IdTypeSchema).and(type('unknown').describe('The ID of the user group.')),
  'Name?': type(GroupNameTypeSchema).and(type('unknown').describe('The name of the group.')),
}).describe('Describes the metadata of a user group.')

export type GroupMetadata = typeof GroupMetadataSchema.infer

export const GroupMetadataListSchema = type(GroupMetadataSchema).array()

export type GroupMetadataList = typeof GroupMetadataListSchema.infer

export const ParticipantsSchema = type({
  'Users?': type(UserMetadataListSchema).and(type('unknown').describe('The list of users.')),
  'Groups?': type(GroupMetadataListSchema).and(
    type('unknown').describe('The list of user groups.'),
  ),
}).describe('Describes the users or user groups.')

export type Participants = typeof ParticipantsSchema.infer

export const ResourceTypeSchema = type("'FOLDER' | 'DOCUMENT'")

export type ResourceType = typeof ResourceTypeSchema.infer

export const DocumentVersionIdTypeSchema = type('string')
  .and(/[\w+-.@]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type DocumentVersionIdType = typeof DocumentVersionIdTypeSchema.infer

export const ResourceMetadataSchema = type({
  'Type?': type(ResourceTypeSchema).and(type('unknown').describe('The type of resource.')),
  'Name?': type(ResourceNameTypeSchema).and(type('unknown').describe('The name of the resource.')),
  'OriginalName?': type(ResourceNameTypeSchema).and(
    type('unknown').describe('The original name of the resource before a rename operation.'),
  ),
  'Id?': type(ResourceIdTypeSchema).and(type('unknown').describe('The ID of the resource.')),
  'VersionId?': type(DocumentVersionIdTypeSchema).and(
    type('unknown').describe(
      'The version ID of the resource. This is an optional field and is filled for action on document version.',
    ),
  ),
  'Owner?': type(UserMetadataSchema).and(type('unknown').describe('The owner of the resource.')),
  'ParentId?': type(ResourceIdTypeSchema).and(
    type('unknown').describe('The parent ID of the resource before a rename operation.'),
  ),
}).describe('Describes the metadata of a resource.')

export type ResourceMetadata = typeof ResourceMetadataSchema.infer

export const CommentMetadataSchema = type({
  'CommentId?': type(CommentIdTypeSchema).and(type('unknown').describe('The ID of the comment.')),
  'Contributor?': type(UserSchema).and(type('unknown').describe('The user who made the comment.')),
  'CreatedTimestamp?': type(TimestampTypeSchema).and(
    type('unknown').describe('The timestamp that the comment was created.'),
  ),
  'CommentStatus?': type(CommentStatusTypeSchema).and(
    type('unknown').describe('The status of the comment.'),
  ),
  'RecipientId?': type(IdTypeSchema).and(
    type('unknown').describe('The ID of the user being replied to.'),
  ),
  'ContributorId?': type(IdTypeSchema).and(
    type('unknown').describe('The ID of the user who made the comment.'),
  ),
}).describe('Describes the metadata of a comment.')

export type CommentMetadata = typeof CommentMetadataSchema.infer

export const ActivitySchema = type({
  'Type?': type(ActivityTypeSchema).and(type('unknown').describe('The activity type.')),
  'TimeStamp?': type(TimestampTypeSchema).and(
    type('unknown').describe('The timestamp when the action was performed.'),
  ),
  'IsIndirectActivity?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'Indicates whether an activity is indirect or direct. An indirect activity results from a direct activity performed on a parent resource. For example, sharing a parent folder (the direct activity) shares all of the subfolders and documents within the parent folder (the indirect activity).',
    ),
  ),
  'OrganizationId?': type(IdTypeSchema).and(
    type('unknown').describe('The ID of the organization.'),
  ),
  'Initiator?': type(UserMetadataSchema).and(
    type('unknown').describe('The user who performed the action.'),
  ),
  'Participants?': type(ParticipantsSchema).and(
    type('unknown').describe(
      'The list of users or groups impacted by this action. This is an optional field and is filled for the following sharing activities: DOCUMENT_SHARED, DOCUMENT_SHARED, DOCUMENT_UNSHARED, FOLDER_SHARED, FOLDER_UNSHARED.',
    ),
  ),
  'ResourceMetadata?': type(ResourceMetadataSchema).and(
    type('unknown').describe('The metadata of the resource involved in the user action.'),
  ),
  'OriginalParent?': type(ResourceMetadataSchema).and(
    type('unknown').describe(
      'The original parent of the resource. This is an optional field and is filled for move activities.',
    ),
  ),
  'CommentMetadata?': type(CommentMetadataSchema).and(
    type('unknown').describe(
      'Metadata of the commenting activity. This is an optional field and is filled for commenting activities.',
    ),
  ),
}).describe('Describes the activity information.')

export type Activity = typeof ActivitySchema.infer

export const UserActivitiesSchema = type(ActivitySchema).array()

export type UserActivities = typeof UserActivitiesSchema.infer

export const SearchMarkerTypeSchema = type('string')
  .and(/[\u0000-\u00FF]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 12288 || ctx.mustBe('at most 12288 characters'))

export type SearchMarkerType = typeof SearchMarkerTypeSchema.infer

export const DescribeActivitiesResponseSchema = type({
  'UserActivities?': type(UserActivitiesSchema).and(
    type('unknown').describe('The list of activities for the specified user and time period.'),
  ),
  'Marker?': type(SearchMarkerTypeSchema).and(
    type('unknown').describe('The marker for the next set of results.'),
  ),
})

export type DescribeActivitiesResponse = typeof DescribeActivitiesResponseSchema.infer

export const CommentListSchema = type(CommentSchema).array()

export type CommentList = typeof CommentListSchema.infer

export const MarkerTypeSchema = type('string')
  .and(/[\u0000-\u00FF]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type MarkerType = typeof MarkerTypeSchema.infer

export const DescribeCommentsResponseSchema = type({
  'Comments?': type(CommentListSchema).and(
    type('unknown').describe('The list of comments for the specified document version.'),
  ),
  'Marker?': type(MarkerTypeSchema).and(
    type('unknown').describe(
      'The marker for the next set of results. This marker was received from a previous call.',
    ),
  ),
})

export type DescribeCommentsResponse = typeof DescribeCommentsResponseSchema.infer

export const DocumentContentTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type DocumentContentType = typeof DocumentContentTypeSchema.infer

export const DocumentStatusTypeSchema = type("'INITIALIZED' | 'ACTIVE'")

export type DocumentStatusType = typeof DocumentStatusTypeSchema.infer

export const UrlTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type UrlType = typeof UrlTypeSchema.infer

export const DocumentThumbnailUrlMapSchema = type({ '[string]': UrlTypeSchema })

export type DocumentThumbnailUrlMap = typeof DocumentThumbnailUrlMapSchema.infer

export const DocumentSourceUrlMapSchema = type({ '[string]': UrlTypeSchema })

export type DocumentSourceUrlMap = typeof DocumentSourceUrlMapSchema.infer

export const DocumentVersionMetadataSchema = type({
  'Id?': type(DocumentVersionIdTypeSchema).and(type('unknown').describe('The ID of the version.')),
  'Name?': type(ResourceNameTypeSchema).and(type('unknown').describe('The name of the version.')),
  'ContentType?': type(DocumentContentTypeSchema).and(
    type('unknown').describe('The content type of the document.'),
  ),
  'Size?': type(SizeTypeSchema).and(
    type('unknown').describe('The size of the document, in bytes.'),
  ),
  'Signature?': type(HashTypeSchema).and(
    type('unknown').describe('The signature of the document.'),
  ),
  'Status?': type(DocumentStatusTypeSchema).and(
    type('unknown').describe('The status of the document.'),
  ),
  'CreatedTimestamp?': type(TimestampTypeSchema).and(
    type('unknown').describe('The timestamp when the document was first uploaded.'),
  ),
  'ModifiedTimestamp?': type(TimestampTypeSchema).and(
    type('unknown').describe('The timestamp when the document was last uploaded.'),
  ),
  'ContentCreatedTimestamp?': type(TimestampTypeSchema).and(
    type('unknown').describe(
      'The timestamp when the content of the document was originally created.',
    ),
  ),
  'ContentModifiedTimestamp?': type(TimestampTypeSchema).and(
    type('unknown').describe('The timestamp when the content of the document was modified.'),
  ),
  'CreatorId?': type(IdTypeSchema).and(type('unknown').describe('The ID of the creator.')),
  'Thumbnail?': type(DocumentThumbnailUrlMapSchema).and(
    type('unknown').describe('The thumbnail of the document.'),
  ),
  'Source?': type(DocumentSourceUrlMapSchema).and(
    type('unknown').describe('The source of the document.'),
  ),
}).describe('Describes a version of a document.')

export type DocumentVersionMetadata = typeof DocumentVersionMetadataSchema.infer

export const DocumentVersionMetadataListSchema = type(DocumentVersionMetadataSchema).array()

export type DocumentVersionMetadataList = typeof DocumentVersionMetadataListSchema.infer

export const PageMarkerTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type PageMarkerType = typeof PageMarkerTypeSchema.infer

export const DescribeDocumentVersionsResponseSchema = type({
  'DocumentVersions?': type(DocumentVersionMetadataListSchema).and(
    type('unknown').describe('The document versions.'),
  ),
  'Marker?': type(PageMarkerTypeSchema).and(
    type('unknown').describe(
      'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
    ),
  ),
})

export type DescribeDocumentVersionsResponse = typeof DescribeDocumentVersionsResponseSchema.infer

export const InvalidPasswordExceptionSchema = type('unknown')

export type InvalidPasswordException = typeof InvalidPasswordExceptionSchema.infer

export const FolderMetadataListSchema = type(FolderMetadataSchema).array()

export type FolderMetadataList = typeof FolderMetadataListSchema.infer

export const DocumentMetadataSchema = type({
  'Id?': type(ResourceIdTypeSchema).and(type('unknown').describe('The ID of the document.')),
  'CreatorId?': type(IdTypeSchema).and(type('unknown').describe('The ID of the creator.')),
  'ParentFolderId?': type(ResourceIdTypeSchema).and(
    type('unknown').describe('The ID of the parent folder.'),
  ),
  'CreatedTimestamp?': type(TimestampTypeSchema).and(
    type('unknown').describe('The time when the document was created.'),
  ),
  'ModifiedTimestamp?': type(TimestampTypeSchema).and(
    type('unknown').describe('The time when the document was updated.'),
  ),
  'LatestVersionMetadata?': type(DocumentVersionMetadataSchema).and(
    type('unknown').describe('The latest version of the document.'),
  ),
  'ResourceState?': type(ResourceStateTypeSchema).and(
    type('unknown').describe('The resource state.'),
  ),
  'Labels?': type(SharedLabelsSchema).and(
    type('unknown').describe('List of labels on the document.'),
  ),
}).describe('Describes the document.')

export type DocumentMetadata = typeof DocumentMetadataSchema.infer

export const DocumentMetadataListSchema = type(DocumentMetadataSchema).array()

export type DocumentMetadataList = typeof DocumentMetadataListSchema.infer

export const DescribeFolderContentsResponseSchema = type({
  'Folders?': type(FolderMetadataListSchema).and(
    type('unknown').describe('The subfolders in the specified folder.'),
  ),
  'Documents?': type(DocumentMetadataListSchema).and(
    type('unknown').describe('The documents in the specified folder.'),
  ),
  'Marker?': type(PageMarkerTypeSchema).and(
    type('unknown').describe(
      'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
    ),
  ),
})

export type DescribeFolderContentsResponse = typeof DescribeFolderContentsResponseSchema.infer

export const DescribeGroupsResponseSchema = type({
  'Groups?': type(GroupMetadataListSchema).and(type('unknown').describe('The list of groups.')),
  'Marker?': type(MarkerTypeSchema).and(
    type('unknown').describe(
      'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
    ),
  ),
})

export type DescribeGroupsResponse = typeof DescribeGroupsResponseSchema.infer

export const SubscriptionListSchema = type(type(SubscriptionSchema).array()).and(
  type('unknown[] <= 256'),
)

export type SubscriptionList = typeof SubscriptionListSchema.infer

export const DescribeNotificationSubscriptionsResponseSchema = type({
  'Subscriptions?': type(SubscriptionListSchema).and(
    type('unknown').describe('The subscriptions.'),
  ),
  'Marker?': type(PageMarkerTypeSchema).and(
    type('unknown').describe(
      'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
    ),
  ),
})

export type DescribeNotificationSubscriptionsResponse =
  typeof DescribeNotificationSubscriptionsResponseSchema.infer

export const RolePermissionTypeSchema = type("'DIRECT' | 'INHERITED'")

export type RolePermissionType = typeof RolePermissionTypeSchema.infer

export const PermissionInfoSchema = type({
  'Role?': type(RoleTypeSchema).and(type('unknown').describe('The role of the user.')),
  'Type?': type(RolePermissionTypeSchema).and(type('unknown').describe('The type of permissions.')),
}).describe('Describes the permissions.')

export type PermissionInfo = typeof PermissionInfoSchema.infer

export const PermissionInfoListSchema = type(PermissionInfoSchema).array()

export type PermissionInfoList = typeof PermissionInfoListSchema.infer

export const PrincipalSchema = type({
  'Id?': type(IdTypeSchema).and(type('unknown').describe('The ID of the resource.')),
  'Type?': type(PrincipalTypeSchema).and(type('unknown').describe('The type of resource.')),
  'Roles?': type(PermissionInfoListSchema).and(
    type('unknown').describe('The permission information for the resource.'),
  ),
}).describe('Describes a resource.')

export type Principal = typeof PrincipalSchema.infer

export const PrincipalListSchema = type(PrincipalSchema).array()

export type PrincipalList = typeof PrincipalListSchema.infer

export const DescribeResourcePermissionsResponseSchema = type({
  'Principals?': type(PrincipalListSchema).and(type('unknown').describe('The principals.')),
  'Marker?': type(PageMarkerTypeSchema).and(
    type('unknown').describe(
      'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
    ),
  ),
})

export type DescribeResourcePermissionsResponse =
  typeof DescribeResourcePermissionsResponseSchema.infer

export const DescribeRootFoldersResponseSchema = type({
  'Folders?': type(FolderMetadataListSchema).and(
    type('unknown').describe("The user's special folders."),
  ),
  'Marker?': type(PageMarkerTypeSchema).and(
    type('unknown').describe('The marker for the next set of results.'),
  ),
})

export type DescribeRootFoldersResponse = typeof DescribeRootFoldersResponseSchema.infer

export const OrganizationUserListSchema = type(UserSchema).array()

export type OrganizationUserList = typeof OrganizationUserListSchema.infer

export const DescribeUsersResponseSchema = type({
  'Users?': type(OrganizationUserListSchema).and(type('unknown').describe('The users.')),
  'TotalNumberOfUsers?': type(SizeTypeSchema).and(
    type('unknown').describe('The total number of users included in the results.'),
  ),
  'Marker?': type(PageMarkerTypeSchema).and(
    type('unknown').describe(
      'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
    ),
  ),
})

export type DescribeUsersResponse = typeof DescribeUsersResponseSchema.infer

export const RequestedEntityTooLargeExceptionSchema = type('unknown')

export type RequestedEntityTooLargeException = typeof RequestedEntityTooLargeExceptionSchema.infer

export const GetCurrentUserResponseSchema = type({
  'User?': type(UserSchema).and(type('unknown').describe('Metadata of the user.')),
})

export type GetCurrentUserResponse = typeof GetCurrentUserResponseSchema.infer

export const CustomMetadataMapSchema = type({ '[string]': CustomMetadataValueTypeSchema })

export type CustomMetadataMap = typeof CustomMetadataMapSchema.infer

export const GetDocumentResponseSchema = type({
  'Metadata?': type(DocumentMetadataSchema).and(
    type('unknown').describe('The metadata details of the document.'),
  ),
  'CustomMetadata?': type(CustomMetadataMapSchema).and(
    type('unknown').describe('The custom metadata on the document.'),
  ),
})

export type GetDocumentResponse = typeof GetDocumentResponseSchema.infer

export const ResourcePathComponentSchema = type({
  'Id?': type(IdTypeSchema).and(type('unknown').describe('The ID of the resource path.')),
  'Name?': type(ResourceNameTypeSchema).and(
    type('unknown').describe('The name of the resource path.'),
  ),
}).describe('Describes the resource path.')

export type ResourcePathComponent = typeof ResourcePathComponentSchema.infer

export const ResourcePathComponentListSchema = type(ResourcePathComponentSchema).array()

export type ResourcePathComponentList = typeof ResourcePathComponentListSchema.infer

export const ResourcePathSchema = type({
  'Components?': type(ResourcePathComponentListSchema).and(
    type('unknown').describe('The components of the resource path.'),
  ),
}).describe('Describes the path information of a resource.')

export type ResourcePath = typeof ResourcePathSchema.infer

export const GetDocumentPathResponseSchema = type({
  'Path?': type(ResourcePathSchema).and(type('unknown').describe('The path information.')),
})

export type GetDocumentPathResponse = typeof GetDocumentPathResponseSchema.infer

export const GetDocumentVersionResponseSchema = type({
  'Metadata?': type(DocumentVersionMetadataSchema).and(
    type('unknown').describe('The version metadata.'),
  ),
  'CustomMetadata?': type(CustomMetadataMapSchema).and(
    type('unknown').describe('The custom metadata on the document version.'),
  ),
})

export type GetDocumentVersionResponse = typeof GetDocumentVersionResponseSchema.infer

export const GetFolderResponseSchema = type({
  'Metadata?': type(FolderMetadataSchema).and(
    type('unknown').describe('The metadata of the folder.'),
  ),
  'CustomMetadata?': type(CustomMetadataMapSchema).and(
    type('unknown').describe('The custom metadata on the folder.'),
  ),
})

export type GetFolderResponse = typeof GetFolderResponseSchema.infer

export const GetFolderPathResponseSchema = type({
  'Path?': type(ResourcePathSchema).and(type('unknown').describe('The path information.')),
})

export type GetFolderPathResponse = typeof GetFolderPathResponseSchema.infer

export const GetResourcesResponseSchema = type({
  'Folders?': type(FolderMetadataListSchema).and(
    type('unknown').describe('The folders in the specified folder.'),
  ),
  'Documents?': type(DocumentMetadataListSchema).and(
    type('unknown').describe('The documents in the specified collection.'),
  ),
  'Marker?': type(PageMarkerTypeSchema).and(
    type('unknown').describe(
      'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
    ),
  ),
})

export type GetResourcesResponse = typeof GetResourcesResponseSchema.infer

export const HeaderValueTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type HeaderValueType = typeof HeaderValueTypeSchema.infer

export const SignedHeaderMapSchema = type({ '[string]': HeaderValueTypeSchema })

export type SignedHeaderMap = typeof SignedHeaderMapSchema.infer

export const UploadMetadataSchema = type({
  'UploadUrl?': type(UrlTypeSchema).and(type('unknown').describe('The URL of the upload.')),
  'SignedHeaders?': type(SignedHeaderMapSchema).and(
    type('unknown').describe('The signed headers.'),
  ),
}).describe('Describes the upload.')

export type UploadMetadata = typeof UploadMetadataSchema.infer

export const InitiateDocumentVersionUploadResponseSchema = type({
  'Metadata?': type(DocumentMetadataSchema).and(type('unknown').describe('The document metadata.')),
  'UploadMetadata?': type(UploadMetadataSchema).and(
    type('unknown').describe('The upload metadata.'),
  ),
})

export type InitiateDocumentVersionUploadResponse =
  typeof InitiateDocumentVersionUploadResponseSchema.infer

export const StorageLimitExceededExceptionSchema = type('unknown')

export type StorageLimitExceededException = typeof StorageLimitExceededExceptionSchema.infer

export const StorageLimitWillExceedExceptionSchema = type('unknown')

export type StorageLimitWillExceedException = typeof StorageLimitWillExceedExceptionSchema.infer

export const DraftUploadOutOfSyncExceptionSchema = type('unknown')

export type DraftUploadOutOfSyncException = typeof DraftUploadOutOfSyncExceptionSchema.infer

export const ResourceAlreadyCheckedOutExceptionSchema = type('unknown')

export type ResourceAlreadyCheckedOutException =
  typeof ResourceAlreadyCheckedOutExceptionSchema.infer

export const ResponseItemTypeSchema = type("'DOCUMENT' | 'FOLDER' | 'COMMENT' | 'DOCUMENT_VERSION'")

export type ResponseItemType = typeof ResponseItemTypeSchema.infer

export const ResponseItemWebUrlSchema = type('string')
  .and(/[\u0020-\uFFFF]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type ResponseItemWebUrl = typeof ResponseItemWebUrlSchema.infer

export const ResponseItemSchema = type({
  'ResourceType?': type(ResponseItemTypeSchema).and(
    type('unknown').describe('The type of item being returned.'),
  ),
  'WebUrl?': type(ResponseItemWebUrlSchema).and(
    type('unknown').describe('The webUrl of the item being returned.'),
  ),
  'DocumentMetadata?': type(DocumentMetadataSchema).and(
    type('unknown').describe('The document that matches the query.'),
  ),
  'FolderMetadata?': type(FolderMetadataSchema).and(
    type('unknown').describe('The folder that matches the query.'),
  ),
  'CommentMetadata?': type(CommentMetadataSchema).and(
    type('unknown').describe('The comment that matches the query.'),
  ),
  'DocumentVersionMetadata?': type(DocumentVersionMetadataSchema).and(
    type('unknown').describe('The document version that matches the metadata.'),
  ),
}).describe('List of Documents, Folders, Comments, and Document Versions matching the query.')

export type ResponseItem = typeof ResponseItemSchema.infer

export const ResponseItemsListSchema = type(type(ResponseItemSchema).array()).and(
  type('unknown[] <= 100'),
)

export type ResponseItemsList = typeof ResponseItemsListSchema.infer

export const NextMarkerTypeSchema = type('string')
  .and(/[\d]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type NextMarkerType = typeof NextMarkerTypeSchema.infer

export const SearchResourcesResponseSchema = type({
  'Items?': type(ResponseItemsListSchema).and(
    type('unknown').describe(
      'List of Documents, Folders, Comments, and Document Versions matching the query.',
    ),
  ),
  'Marker?': type(NextMarkerTypeSchema).and(
    type('unknown').describe(
      'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
    ),
  ),
})

export type SearchResourcesResponse = typeof SearchResourcesResponseSchema.infer

export const SearchQueryScopeTypeSchema = type("'NAME' | 'CONTENT'")

export type SearchQueryScopeType = typeof SearchQueryScopeTypeSchema.infer

export const AdditionalResponseFieldTypeSchema = type("'WEBURL'")

export type AdditionalResponseFieldType = typeof AdditionalResponseFieldTypeSchema.infer

export const LanguageCodeTypeSchema = type.enumerated(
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
)

export type LanguageCodeType = typeof LanguageCodeTypeSchema.infer

export const TextLocaleTypeListSchema = type(type(LanguageCodeTypeSchema).array()).and(
  type('unknown[] <= 1'),
)

export type TextLocaleTypeList = typeof TextLocaleTypeListSchema.infer

export const ContentCategoryTypeSchema = type(
  "'IMAGE' | 'DOCUMENT' | 'PDF' | 'SPREADSHEET' | 'PRESENTATION' | 'AUDIO' | 'VIDEO' | 'SOURCE_CODE' | 'OTHER'",
)

export type ContentCategoryType = typeof ContentCategoryTypeSchema.infer

export const SearchContentCategoryTypeListSchema = type(
  type(ContentCategoryTypeSchema).array(),
).and(type('unknown[] <= 9'))

export type SearchContentCategoryTypeList = typeof SearchContentCategoryTypeListSchema.infer

export const SearchResourceTypeSchema = type(
  "'FOLDER' | 'DOCUMENT' | 'COMMENT' | 'DOCUMENT_VERSION'",
)

export type SearchResourceType = typeof SearchResourceTypeSchema.infer

export const SearchResourceTypeListSchema = type(type(SearchResourceTypeSchema).array()).and(
  type('unknown[] <= 4'),
)

export type SearchResourceTypeList = typeof SearchResourceTypeListSchema.infer

export const SearchLabelSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type SearchLabel = typeof SearchLabelSchema.infer

export const SearchLabelListSchema = type(type(SearchLabelSchema).array()).and(
  type('unknown[] <= 10'),
)

export type SearchLabelList = typeof SearchLabelListSchema.infer

export const PrincipalRoleTypeSchema = type("'VIEWER' | 'CONTRIBUTOR' | 'OWNER' | 'COOWNER'")

export type PrincipalRoleType = typeof PrincipalRoleTypeSchema.infer

export const SearchPrincipalRoleListSchema = type(type(PrincipalRoleTypeSchema).array()).and(
  type('unknown[] <= 4'),
)

export type SearchPrincipalRoleList = typeof SearchPrincipalRoleListSchema.infer

export const SearchPrincipalTypeSchema = type({
  Id: type(IdTypeSchema).and(type('unknown').describe('UserIds or GroupIds.')),
  'Roles?': type(SearchPrincipalRoleListSchema).and(
    type('unknown').describe('The Role of a User or Group.'),
  ),
}).describe('Filter based on UserIds or GroupIds.')

export type SearchPrincipalType = typeof SearchPrincipalTypeSchema.infer

export const SearchPrincipalTypeListSchema = type(type(SearchPrincipalTypeSchema).array()).and(
  type('unknown[] <= 10'),
)

export type SearchPrincipalTypeList = typeof SearchPrincipalTypeListSchema.infer

export const SearchAncestorIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type SearchAncestorId = typeof SearchAncestorIdSchema.infer

export const SearchAncestorIdListSchema = type(type(SearchAncestorIdSchema).array()).and(
  type('unknown[] <= 10'),
)

export type SearchAncestorIdList = typeof SearchAncestorIdListSchema.infer

export const SearchCollectionTypeSchema = type("'OWNED' | 'SHARED_WITH_ME'")

export type SearchCollectionType = typeof SearchCollectionTypeSchema.infer

export const SearchCollectionTypeListSchema = type(type(SearchCollectionTypeSchema).array()).and(
  type('unknown[] <= 2'),
)

export type SearchCollectionTypeList = typeof SearchCollectionTypeListSchema.infer

export const LongTypeSchema = type('number.integer')

export type LongType = typeof LongTypeSchema.infer

export const LongRangeTypeSchema = type({
  'StartValue?': type(LongTypeSchema).and(
    type('unknown').describe('The size start range (in bytes).'),
  ),
  'EndValue?': type(LongTypeSchema).and(type('unknown').describe('The size end range (in bytes).')),
}).describe('Filter based on size (in bytes).')

export type LongRangeType = typeof LongRangeTypeSchema.infer

export const DateRangeTypeSchema = type({
  'StartValue?': type(TimestampTypeSchema).and(
    type('unknown').describe('Timestamp range start value (in epochs)'),
  ),
  'EndValue?': type(TimestampTypeSchema).and(
    type('unknown').describe('Timestamp range end value (in epochs).'),
  ),
}).describe('Filters results based on timestamp range (in epochs).')

export type DateRangeType = typeof DateRangeTypeSchema.infer

export const OrderByFieldTypeSchema = type(
  "'RELEVANCE' | 'NAME' | 'SIZE' | 'CREATED_TIMESTAMP' | 'MODIFIED_TIMESTAMP'",
)

export type OrderByFieldType = typeof OrderByFieldTypeSchema.infer

export const SortOrderSchema = type("'ASC' | 'DESC'")

export type SortOrder = typeof SortOrderSchema.infer

export const SearchSortResultSchema = type({
  'Field?': type(OrderByFieldTypeSchema).and(
    type('unknown').describe('Sort search results based on this field name.'),
  ),
  'Order?': type(SortOrderSchema).and(type('unknown').describe('Sort direction.')),
}).describe('The result of the sort operation.')

export type SearchSortResult = typeof SearchSortResultSchema.infer

export const UpdateUserResponseSchema = type({
  'User?': type(UserSchema).and(type('unknown').describe('The user information.')),
})

export type UpdateUserResponse = typeof UpdateUserResponseSchema.infer

export const IllegalUserStateExceptionSchema = type('unknown')

export type IllegalUserStateException = typeof IllegalUserStateExceptionSchema.infer

export const DeactivatingLastSystemUserExceptionSchema = type('unknown')

export type DeactivatingLastSystemUserException =
  typeof DeactivatingLastSystemUserExceptionSchema.infer

export const AuthenticationHeaderTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 8199 || ctx.mustBe('at most 8199 characters'))

export type AuthenticationHeaderType = typeof AuthenticationHeaderTypeSchema.infer

export const AbortDocumentVersionUploadRequestSchema = type({})

export type AbortDocumentVersionUploadRequest = typeof AbortDocumentVersionUploadRequestSchema.infer

export const ActivateUserRequestSchema = type({})

export type ActivateUserRequest = typeof ActivateUserRequestSchema.infer

export const ActivityNamesFilterTypeSchema = type('string')
  .and(/[\w,]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ActivityNamesFilterType = typeof ActivityNamesFilterTypeSchema.infer

export const SharePrincipalListSchema = type(SharePrincipalSchema).array()

export type SharePrincipalList = typeof SharePrincipalListSchema.infer

export const NotificationOptionsSchema = type({
  'SendEmail?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'Boolean value to indicate an email notification should be sent to the recipients.',
    ),
  ),
  'EmailMessage?': type(MessageTypeSchema).and(
    type('unknown').describe('Text value to be included in the email body.'),
  ),
}).describe('Set of options which defines notification preferences of given action.')

export type NotificationOptions = typeof NotificationOptionsSchema.infer

export const AddResourcePermissionsRequestSchema = type({
  Principals: type(SharePrincipalListSchema).and(
    type('unknown').describe('The users, groups, or organization being granted permission.'),
  ),
  'NotificationOptions?': type(NotificationOptionsSchema).and(
    type('unknown').describe('The notification options.'),
  ),
})

export type AddResourcePermissionsRequest = typeof AddResourcePermissionsRequestSchema.infer

export const AdditionalResponseFieldsListSchema = type(AdditionalResponseFieldTypeSchema).array()

export type AdditionalResponseFieldsList = typeof AdditionalResponseFieldsListSchema.infer

export const BooleanEnumTypeSchema = type("'TRUE' | 'FALSE'")

export type BooleanEnumType = typeof BooleanEnumTypeSchema.infer

export const CreateCommentRequestSchema = type({
  'ParentId?': type(CommentIdTypeSchema).and(
    type('unknown').describe('The ID of the parent comment.'),
  ),
  'ThreadId?': type(CommentIdTypeSchema).and(
    type('unknown').describe('The ID of the root comment in the thread.'),
  ),
  Text: type(CommentTextTypeSchema).and(type('unknown').describe('The text of the comment.')),
  'Visibility?': type(CommentVisibilityTypeSchema).and(
    type('unknown').describe(
      'The visibility of the comment. Options are either PRIVATE, where the comment is visible only to the comment author and document owner and co-owners, or PUBLIC, where the comment is visible to document owners, co-owners, and contributors.',
    ),
  ),
  'NotifyCollaborators?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'Set this parameter to TRUE to send an email out to the document collaborators after the comment is created.',
    ),
  ),
})

export type CreateCommentRequest = typeof CreateCommentRequestSchema.infer

export const CreateCustomMetadataRequestSchema = type({
  CustomMetadata: type(CustomMetadataMapSchema).and(
    type('unknown').describe('Custom metadata in the form of name-value pairs.'),
  ),
})

export type CreateCustomMetadataRequest = typeof CreateCustomMetadataRequestSchema.infer

export const CreateFolderRequestSchema = type({
  'Name?': type(ResourceNameTypeSchema).and(
    type('unknown').describe('The name of the new folder.'),
  ),
  ParentFolderId: type(ResourceIdTypeSchema).and(
    type('unknown').describe('The ID of the parent folder.'),
  ),
})

export type CreateFolderRequest = typeof CreateFolderRequestSchema.infer

export const CreateLabelsRequestSchema = type({
  Labels: type(SharedLabelsSchema).and(
    type('unknown').describe('List of labels to add to the resource.'),
  ),
})

export type CreateLabelsRequest = typeof CreateLabelsRequestSchema.infer

export const SubscriptionTypeSchema = type("'ALL'")

export type SubscriptionType = typeof SubscriptionTypeSchema.infer

export const CreateNotificationSubscriptionRequestSchema = type({
  Endpoint: type(SubscriptionEndPointTypeSchema).and(
    type('unknown').describe(
      'The endpoint to receive the notifications. If the protocol is HTTPS, the endpoint is a URL that begins with <code>https</code>.',
    ),
  ),
  Protocol: type(SubscriptionProtocolTypeSchema).and(
    type('unknown').describe(
      'The protocol to use. The supported value is https, which delivers JSON-encoded messages using HTTPS POST.',
    ),
  ),
  SubscriptionType: type(SubscriptionTypeSchema).and(
    type('unknown').describe('The notification type.'),
  ),
})

export type CreateNotificationSubscriptionRequest =
  typeof CreateNotificationSubscriptionRequestSchema.infer

export const PasswordTypeSchema = type('string')
  .and(/[\u0020-\u00FF]+/)
  .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type PasswordType = typeof PasswordTypeSchema.infer

export const CreateUserRequestSchema = type({
  'OrganizationId?': type(IdTypeSchema).and(
    type('unknown').describe('The ID of the organization.'),
  ),
  Username: type(UsernameTypeSchema).and(type('unknown').describe('The login name of the user.')),
  'EmailAddress?': type(EmailAddressTypeSchema).and(
    type('unknown').describe('The email address of the user.'),
  ),
  GivenName: type(UserAttributeValueTypeSchema).and(
    type('unknown').describe('The given name of the user.'),
  ),
  Surname: type(UserAttributeValueTypeSchema).and(
    type('unknown').describe('The surname of the user.'),
  ),
  Password: type(PasswordTypeSchema).and(type('unknown').describe('The password of the user.')),
  'TimeZoneId?': type(TimeZoneIdTypeSchema).and(
    type('unknown').describe('The time zone ID of the user.'),
  ),
  'StorageRule?': type(StorageRuleTypeSchema).and(
    type('unknown').describe('The amount of storage for the user.'),
  ),
})

export type CreateUserRequest = typeof CreateUserRequestSchema.infer

export const CustomMetadataKeyListSchema = type(type(CustomMetadataKeyTypeSchema).array()).and(
  type('unknown[] <= 8'),
)

export type CustomMetadataKeyList = typeof CustomMetadataKeyListSchema.infer

export const DeactivateUserRequestSchema = type({})

export type DeactivateUserRequest = typeof DeactivateUserRequestSchema.infer

export const DeleteCommentRequestSchema = type({})

export type DeleteCommentRequest = typeof DeleteCommentRequestSchema.infer

export const DeleteCustomMetadataRequestSchema = type({})

export type DeleteCustomMetadataRequest = typeof DeleteCustomMetadataRequestSchema.infer

export const DeleteDocumentRequestSchema = type({})

export type DeleteDocumentRequest = typeof DeleteDocumentRequestSchema.infer

export const DeleteDocumentVersionRequestSchema = type({})

export type DeleteDocumentVersionRequest = typeof DeleteDocumentVersionRequestSchema.infer

export const DeleteFolderContentsRequestSchema = type({})

export type DeleteFolderContentsRequest = typeof DeleteFolderContentsRequestSchema.infer

export const DeleteFolderRequestSchema = type({})

export type DeleteFolderRequest = typeof DeleteFolderRequestSchema.infer

export const DeleteLabelsRequestSchema = type({})

export type DeleteLabelsRequest = typeof DeleteLabelsRequestSchema.infer

export const DeleteNotificationSubscriptionRequestSchema = type({})

export type DeleteNotificationSubscriptionRequest =
  typeof DeleteNotificationSubscriptionRequestSchema.infer

export const DeleteUserRequestSchema = type({})

export type DeleteUserRequest = typeof DeleteUserRequestSchema.infer

export const LimitTypeSchema = type('number.integer >= 1 & number.integer <= 999')

export type LimitType = typeof LimitTypeSchema.infer

export const DescribeActivitiesRequestSchema = type({})

export type DescribeActivitiesRequest = typeof DescribeActivitiesRequestSchema.infer

export const DescribeCommentsRequestSchema = type({})

export type DescribeCommentsRequest = typeof DescribeCommentsRequestSchema.infer

export const FieldNamesTypeSchema = type('string')
  .and(/[\w,]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type FieldNamesType = typeof FieldNamesTypeSchema.infer

export const DescribeDocumentVersionsRequestSchema = type({})

export type DescribeDocumentVersionsRequest = typeof DescribeDocumentVersionsRequestSchema.infer

export const ResourceSortTypeSchema = type("'DATE' | 'NAME'")

export type ResourceSortType = typeof ResourceSortTypeSchema.infer

export const OrderTypeSchema = type("'ASCENDING' | 'DESCENDING'")

export type OrderType = typeof OrderTypeSchema.infer

export const FolderContentTypeSchema = type("'ALL' | 'DOCUMENT' | 'FOLDER'")

export type FolderContentType = typeof FolderContentTypeSchema.infer

export const DescribeFolderContentsRequestSchema = type({})

export type DescribeFolderContentsRequest = typeof DescribeFolderContentsRequestSchema.infer

export const SearchQueryTypeSchema = type('string')
  .and(/[\u0020-\uFFFF]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type SearchQueryType = typeof SearchQueryTypeSchema.infer

export const PositiveIntegerTypeSchema = type('number.integer >= 1')

export type PositiveIntegerType = typeof PositiveIntegerTypeSchema.infer

export const DescribeGroupsRequestSchema = type({})

export type DescribeGroupsRequest = typeof DescribeGroupsRequestSchema.infer

export const DescribeNotificationSubscriptionsRequestSchema = type({})

export type DescribeNotificationSubscriptionsRequest =
  typeof DescribeNotificationSubscriptionsRequestSchema.infer

export const DescribeResourcePermissionsRequestSchema = type({})

export type DescribeResourcePermissionsRequest =
  typeof DescribeResourcePermissionsRequestSchema.infer

export const DescribeRootFoldersRequestSchema = type({})

export type DescribeRootFoldersRequest = typeof DescribeRootFoldersRequestSchema.infer

export const UserIdsTypeSchema = type('string')
  .and(/[&\w+-.@, ]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))

export type UserIdsType = typeof UserIdsTypeSchema.infer

export const UserFilterTypeSchema = type("'ALL' | 'ACTIVE_PENDING'")

export type UserFilterType = typeof UserFilterTypeSchema.infer

export const UserSortTypeSchema = type(
  "'USER_NAME' | 'FULL_NAME' | 'STORAGE_LIMIT' | 'USER_STATUS' | 'STORAGE_USED'",
)

export type UserSortType = typeof UserSortTypeSchema.infer

export const DescribeUsersRequestSchema = type({})

export type DescribeUsersRequest = typeof DescribeUsersRequestSchema.infer

export const DocumentSourceTypeSchema = type("'ORIGINAL' | 'WITH_COMMENTS'")

export type DocumentSourceType = typeof DocumentSourceTypeSchema.infer

export const DocumentThumbnailTypeSchema = type("'SMALL' | 'SMALL_HQ' | 'LARGE'")

export type DocumentThumbnailType = typeof DocumentThumbnailTypeSchema.infer

export const DocumentVersionStatusSchema = type("'ACTIVE'")

export type DocumentVersionStatus = typeof DocumentVersionStatusSchema.infer

export const FiltersSchema = type({
  'TextLocales?': type(TextLocaleTypeListSchema).and(
    type('unknown').describe('Filters by the locale of the content or comment.'),
  ),
  'ContentCategories?': type(SearchContentCategoryTypeListSchema).and(
    type('unknown').describe('Filters by content category.'),
  ),
  'ResourceTypes?': type(SearchResourceTypeListSchema).and(
    type('unknown').describe('Filters based on entity type.'),
  ),
  'Labels?': type(SearchLabelListSchema).and(
    type('unknown').describe('Filter by labels using exact match.'),
  ),
  'Principals?': type(SearchPrincipalTypeListSchema).and(
    type('unknown').describe('Filter based on UserIds or GroupIds.'),
  ),
  'AncestorIds?': type(SearchAncestorIdListSchema).and(
    type('unknown').describe('Filter based on resource’s path.'),
  ),
  'SearchCollectionTypes?': type(SearchCollectionTypeListSchema).and(
    type('unknown').describe('Filter based on file groupings.'),
  ),
  'SizeRange?': type(LongRangeTypeSchema).and(
    type('unknown').describe('Filter based on size (in bytes).'),
  ),
  'CreatedRange?': type(DateRangeTypeSchema).and(
    type('unknown').describe('Filter based on resource’s creation timestamp.'),
  ),
  'ModifiedRange?': type(DateRangeTypeSchema).and(
    type('unknown').describe('Filter based on resource’s modified timestamp.'),
  ),
}).describe('Filters results based on entity metadata.')

export type Filters = typeof FiltersSchema.infer

export const GetCurrentUserRequestSchema = type({})

export type GetCurrentUserRequest = typeof GetCurrentUserRequestSchema.infer

export const GetDocumentPathRequestSchema = type({})

export type GetDocumentPathRequest = typeof GetDocumentPathRequestSchema.infer

export const GetDocumentRequestSchema = type({})

export type GetDocumentRequest = typeof GetDocumentRequestSchema.infer

export const GetDocumentVersionRequestSchema = type({})

export type GetDocumentVersionRequest = typeof GetDocumentVersionRequestSchema.infer

export const GetFolderPathRequestSchema = type({})

export type GetFolderPathRequest = typeof GetFolderPathRequestSchema.infer

export const GetFolderRequestSchema = type({})

export type GetFolderRequest = typeof GetFolderRequestSchema.infer

export const ResourceCollectionTypeSchema = type("'SHARED_WITH_ME'")

export type ResourceCollectionType = typeof ResourceCollectionTypeSchema.infer

export const GetResourcesRequestSchema = type({})

export type GetResourcesRequest = typeof GetResourcesRequestSchema.infer

export const HeaderNameTypeSchema = type('string')
  .and(/[\w-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type HeaderNameType = typeof HeaderNameTypeSchema.infer

export const InitiateDocumentVersionUploadRequestSchema = type({
  'Id?': type(ResourceIdTypeSchema).and(type('unknown').describe('The ID of the document.')),
  'Name?': type(ResourceNameTypeSchema).and(type('unknown').describe('The name of the document.')),
  'ContentCreatedTimestamp?': type(TimestampTypeSchema).and(
    type('unknown').describe(
      'The timestamp when the content of the document was originally created.',
    ),
  ),
  'ContentModifiedTimestamp?': type(TimestampTypeSchema).and(
    type('unknown').describe('The timestamp when the content of the document was modified.'),
  ),
  'ContentType?': type(DocumentContentTypeSchema).and(
    type('unknown').describe('The content type of the document.'),
  ),
  'DocumentSizeInBytes?': type(SizeTypeSchema).and(
    type('unknown').describe('The size of the document, in bytes.'),
  ),
  'ParentFolderId?': type(ResourceIdTypeSchema).and(
    type('unknown').describe('The ID of the parent folder.'),
  ),
})

export type InitiateDocumentVersionUploadRequest =
  typeof InitiateDocumentVersionUploadRequestSchema.infer

export const RemoveAllResourcePermissionsRequestSchema = type({})

export type RemoveAllResourcePermissionsRequest =
  typeof RemoveAllResourcePermissionsRequestSchema.infer

export const RemoveResourcePermissionRequestSchema = type({})

export type RemoveResourcePermissionRequest = typeof RemoveResourcePermissionRequestSchema.infer

export const RestoreDocumentVersionsRequestSchema = type({})

export type RestoreDocumentVersionsRequest = typeof RestoreDocumentVersionsRequestSchema.infer

export const SearchQueryScopeTypeListSchema = type(type(SearchQueryScopeTypeSchema).array()).and(
  type('unknown[] <= 2'),
)

export type SearchQueryScopeTypeList = typeof SearchQueryScopeTypeListSchema.infer

export const SearchResultSortListSchema = type(type(SearchSortResultSchema).array()).and(
  type('unknown[] <= 1'),
)

export type SearchResultSortList = typeof SearchResultSortListSchema.infer

export const SearchResultsLimitTypeSchema = type('number.integer >= 1 & number.integer <= 100')

export type SearchResultsLimitType = typeof SearchResultsLimitTypeSchema.infer

export const SearchResourcesRequestSchema = type({
  'QueryText?': type(SearchQueryTypeSchema).and(
    type('unknown').describe(
      'The String to search for. Searches across different text fields based on request parameters. Use double quotes around the query string for exact phrase matches.',
    ),
  ),
  'QueryScopes?': type(SearchQueryScopeTypeListSchema).and(
    type('unknown').describe(
      'Filter based on the text field type. A Folder has only a name and no content. A Comment has only content and no name. A Document or Document Version has a name and content',
    ),
  ),
  'OrganizationId?': type(IdTypeSchema).and(
    type('unknown').describe(
      'Filters based on the resource owner OrgId. This is a mandatory parameter when using Admin SigV4 credentials.',
    ),
  ),
  'AdditionalResponseFields?': type(AdditionalResponseFieldsListSchema).and(
    type('unknown').describe(
      'A list of attributes to include in the response. Used to request fields that are not normally returned in a standard response.',
    ),
  ),
  'Filters?': type(FiltersSchema).and(
    type('unknown').describe('Filters results based on entity metadata.'),
  ),
  'OrderBy?': type(SearchResultSortListSchema).and(
    type('unknown').describe('Order by results in one or more categories.'),
  ),
  'Limit?': type(SearchResultsLimitTypeSchema).and(
    type('unknown').describe('Max results count per page.'),
  ),
  'Marker?': type(NextMarkerTypeSchema).and(
    type('unknown').describe('The marker for the next set of results.'),
  ),
})

export type SearchResourcesRequest = typeof SearchResourcesRequestSchema.infer

export const UpdateDocumentRequestSchema = type({
  'Name?': type(ResourceNameTypeSchema).and(type('unknown').describe('The name of the document.')),
  'ParentFolderId?': type(ResourceIdTypeSchema).and(
    type('unknown').describe('The ID of the parent folder.'),
  ),
  'ResourceState?': type(ResourceStateTypeSchema).and(
    type('unknown').describe(
      'The resource state of the document. Only ACTIVE and RECYCLED are supported.',
    ),
  ),
})

export type UpdateDocumentRequest = typeof UpdateDocumentRequestSchema.infer

export const UpdateDocumentVersionRequestSchema = type({
  'VersionStatus?': type(DocumentVersionStatusSchema).and(
    type('unknown').describe('The status of the version.'),
  ),
})

export type UpdateDocumentVersionRequest = typeof UpdateDocumentVersionRequestSchema.infer

export const UpdateFolderRequestSchema = type({
  'Name?': type(ResourceNameTypeSchema).and(type('unknown').describe('The name of the folder.')),
  'ParentFolderId?': type(ResourceIdTypeSchema).and(
    type('unknown').describe('The ID of the parent folder.'),
  ),
  'ResourceState?': type(ResourceStateTypeSchema).and(
    type('unknown').describe(
      'The resource state of the folder. Only ACTIVE and RECYCLED are accepted values from the API.',
    ),
  ),
})

export type UpdateFolderRequest = typeof UpdateFolderRequestSchema.infer

export const UpdateUserRequestSchema = type({
  'GivenName?': type(UserAttributeValueTypeSchema).and(
    type('unknown').describe('The given name of the user.'),
  ),
  'Surname?': type(UserAttributeValueTypeSchema).and(
    type('unknown').describe('The surname of the user.'),
  ),
  'Type?': type(UserTypeSchema).and(type('unknown').describe('The type of the user.')),
  'StorageRule?': type(StorageRuleTypeSchema).and(
    type('unknown').describe('The amount of storage for the user.'),
  ),
  'TimeZoneId?': type(TimeZoneIdTypeSchema).and(
    type('unknown').describe('The time zone ID of the user.'),
  ),
  'Locale?': type(LocaleTypeSchema).and(type('unknown').describe('The locale of the user.')),
  'GrantPoweruserPrivileges?': type(BooleanEnumTypeSchema).and(
    type('unknown').describe(
      'Boolean value to determine whether the user is granted Power user privileges.',
    ),
  ),
})

export type UpdateUserRequest = typeof UpdateUserRequestSchema.infer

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

export const getApiV1DocumentsDocumentIdVersionsVersionIdHandler = defineHandler({
  param: {
    '~standard': type({
      DocumentId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      VersionId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'fields?': type('string')
        .and(/[\w,]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'includeCustomMetadata?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'authentication?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 8199 || ctx.mustBe('at most 8199 characters')),
    })['~standard'],
  },
  response: { '~standard': GetDocumentVersionResponseSchema['~standard'] },
})

export const deleteApiV1DocumentsDocumentIdVersionsVersionIdHandler = defineHandler({
  param: {
    '~standard': type({
      DocumentId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      VersionId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'authentication?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 8199 || ctx.mustBe('at most 8199 characters')),
    })['~standard'],
  },
})

export const patchApiV1DocumentsDocumentIdVersionsVersionIdHandler = defineHandler({
  param: {
    '~standard': type({
      DocumentId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      VersionId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'authentication?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 8199 || ctx.mustBe('at most 8199 characters')),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'VersionStatus?': type("'ACTIVE'").describe('The status of the version.'),
    })['~standard'],
  },
})

export const postApiV1UsersUserIdActivationHandler = defineHandler({
  param: {
    '~standard': type({
      UserId: type('string')
        .and(/[&\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'authentication?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 8199 || ctx.mustBe('at most 8199 characters')),
    })['~standard'],
  },
  response: { '~standard': ActivateUserResponseSchema['~standard'] },
})

export const deleteApiV1UsersUserIdActivationHandler = defineHandler({
  param: {
    '~standard': type({
      UserId: type('string')
        .and(/[&\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'authentication?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 8199 || ctx.mustBe('at most 8199 characters')),
    })['~standard'],
  },
})

export const getApiV1ResourcesResourceIdPermissionsHandler = defineHandler({
  param: {
    '~standard': type({
      ResourceId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'principalId?': type('string')
        .and(/[&\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 999'),
      'marker?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'Limit?': 'string',
      'Marker?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'authentication?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 8199 || ctx.mustBe('at most 8199 characters')),
    })['~standard'],
  },
  response: { '~standard': DescribeResourcePermissionsResponseSchema['~standard'] },
})

export const postApiV1ResourcesResourceIdPermissionsHandler = defineHandler({
  param: {
    '~standard': type({
      ResourceId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'authentication?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 8199 || ctx.mustBe('at most 8199 characters')),
    })['~standard'],
  },
  json: {
    '~standard': type({
      Principals: type(SharePrincipalSchema)
        .array()
        .describe('The users, groups, or organization being granted permission.'),
      'NotificationOptions?': type({
        'SendEmail?': type(BooleanTypeSchema).and(
          type('unknown').describe(
            'Boolean value to indicate an email notification should be sent to the recipients.',
          ),
        ),
        'EmailMessage?': type(MessageTypeSchema).and(
          type('unknown').describe('Text value to be included in the email body.'),
        ),
      }).describe('Set of options which defines notification preferences of given action.'),
    })['~standard'],
  },
  response: { '~standard': AddResourcePermissionsResponseSchema['~standard'] },
})

export const deleteApiV1ResourcesResourceIdPermissionsHandler = defineHandler({
  param: {
    '~standard': type({
      ResourceId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'authentication?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 8199 || ctx.mustBe('at most 8199 characters')),
    })['~standard'],
  },
})

export const postApiV1DocumentsDocumentIdVersionsVersionIdCommentHandler = defineHandler({
  param: {
    '~standard': type({
      DocumentId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      VersionId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'authentication?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 8199 || ctx.mustBe('at most 8199 characters')),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'ParentId?': type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The ID of the parent comment.'),
      'ThreadId?': type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The ID of the root comment in the thread.'),
      Text: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The text of the comment.'),
      'Visibility?': type("'PUBLIC' | 'PRIVATE'").describe(
        'The visibility of the comment. Options are either PRIVATE, where the comment is visible only to the comment author and document owner and co-owners, or PUBLIC, where the comment is visible to document owners, co-owners, and contributors.',
      ),
      'NotifyCollaborators?': type('boolean').describe(
        'Set this parameter to TRUE to send an email out to the document collaborators after the comment is created.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateCommentResponseSchema['~standard'] },
})

export const putApiV1ResourcesResourceIdCustomMetadataHandler = defineHandler({
  param: {
    '~standard': type({
      ResourceId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'versionid?': type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'authentication?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 8199 || ctx.mustBe('at most 8199 characters')),
    })['~standard'],
  },
  json: {
    '~standard': type({
      CustomMetadata: type({ '[string]': CustomMetadataValueTypeSchema }).describe(
        'Custom metadata in the form of name-value pairs.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateCustomMetadataResponseSchema['~standard'] },
})

export const deleteApiV1ResourcesResourceIdCustomMetadataHandler = defineHandler({
  param: {
    '~standard': type({
      ResourceId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'versionId?': type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'keys?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(CustomMetadataKeyTypeSchema).array()).and(type('unknown[] <= 8')),
      ),
      'deleteAll?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'authentication?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 8199 || ctx.mustBe('at most 8199 characters')),
    })['~standard'],
  },
  response: { '~standard': DeleteCustomMetadataResponseSchema['~standard'] },
})

export const postApiV1FoldersHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'authentication?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 8199 || ctx.mustBe('at most 8199 characters')),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'Name?': type('string')
        .and(/[\u0020-\u202D\u202F-\uFFFF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The name of the new folder.'),
      ParentFolderId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The ID of the parent folder.'),
    })['~standard'],
  },
  response: { '~standard': CreateFolderResponseSchema['~standard'] },
})

export const putApiV1ResourcesResourceIdLabelsHandler = defineHandler({
  param: {
    '~standard': type({
      ResourceId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'authentication?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 8199 || ctx.mustBe('at most 8199 characters')),
    })['~standard'],
  },
  json: {
    '~standard': type({
      Labels: type(type(SharedLabelSchema).array())
        .and(type('unknown[] <= 20'))
        .describe('List of labels to add to the resource.'),
    })['~standard'],
  },
  response: { '~standard': CreateLabelsResponseSchema['~standard'] },
})

export const deleteApiV1ResourcesResourceIdLabelsHandler = defineHandler({
  param: {
    '~standard': type({
      ResourceId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'labels?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(SharedLabelSchema).array()).and(type('unknown[] <= 20')),
      ),
      'deleteAll?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'authentication?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 8199 || ctx.mustBe('at most 8199 characters')),
    })['~standard'],
  },
  response: { '~standard': DeleteLabelsResponseSchema['~standard'] },
})

export const getApiV1OrganizationsOrganizationIdSubscriptionsHandler = defineHandler({
  param: {
    '~standard': type({
      OrganizationId: type('string')
        .and(/[&\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'marker?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 999'),
      'Limit?': 'string',
      'Marker?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeNotificationSubscriptionsResponseSchema['~standard'] },
})

export const postApiV1OrganizationsOrganizationIdSubscriptionsHandler = defineHandler({
  param: {
    '~standard': type({
      OrganizationId: type('string')
        .and(/[&\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      Endpoint: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'The endpoint to receive the notifications. If the protocol is HTTPS, the endpoint is a URL that begins with <code>https</code>.',
        ),
      Protocol: type("'HTTPS' | 'SQS'").describe(
        'The protocol to use. The supported value is https, which delivers JSON-encoded messages using HTTPS POST.',
      ),
      SubscriptionType: type("'ALL'").describe('The notification type.'),
    })['~standard'],
  },
  response: { '~standard': CreateNotificationSubscriptionResponseSchema['~standard'] },
})

export const getApiV1UsersHandler = defineHandler({
  query: {
    '~standard': type({
      'organizationId?': type('string')
        .and(/[&\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'userIds?': type('string')
        .and(/[&\w+-.@, ]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
      'query?': type('string')
        .and(/[\u0020-\uFFFF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
      'include?': "'ALL' | 'ACTIVE_PENDING'",
      'order?': "'ASCENDING' | 'DESCENDING'",
      'sort?': "'USER_NAME' | 'FULL_NAME' | 'STORAGE_LIMIT' | 'USER_STATUS' | 'STORAGE_USED'",
      'marker?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 999'),
      'fields?': type('string')
        .and(/[\w,]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'Limit?': 'string',
      'Marker?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'authentication?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 8199 || ctx.mustBe('at most 8199 characters')),
    })['~standard'],
  },
  response: { '~standard': DescribeUsersResponseSchema['~standard'] },
})

export const postApiV1UsersHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'authentication?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 8199 || ctx.mustBe('at most 8199 characters')),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'OrganizationId?': type('string')
        .and(/[&\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ID of the organization.'),
      Username: type('string')
        .and(/[\w\-+.]+(@[a-zA-Z0-9.\-]+\.[a-zA-Z]+)?/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The login name of the user.'),
      'EmailAddress?': type('string')
        .and(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The email address of the user.'),
      GivenName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The given name of the user.'),
      Surname: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The surname of the user.'),
      Password: type('string')
        .and(/[\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
        .describe('The password of the user.'),
      'TimeZoneId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The time zone ID of the user.'),
      'StorageRule?': type({
        'StorageAllocatedInBytes?': type(PositiveSizeTypeSchema).and(
          type('unknown').describe('The amount of storage allocated, in bytes.'),
        ),
        'StorageType?': type(StorageTypeSchema).and(
          type('unknown').describe('The type of storage.'),
        ),
      }).describe('Describes the storage for a user.'),
    })['~standard'],
  },
  response: { '~standard': CreateUserResponseSchema['~standard'] },
})

export const deleteApiV1DocumentsDocumentIdVersionsVersionIdCommentCommentIdHandler = defineHandler(
  {
    param: {
      '~standard': type({
        DocumentId: type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        VersionId: type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        CommentId: type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'authentication?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 8199 || ctx.mustBe('at most 8199 characters')),
      })['~standard'],
    },
  },
)

export const getApiV1DocumentsDocumentIdHandler = defineHandler({
  param: {
    '~standard': type({
      DocumentId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'includeCustomMetadata?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'authentication?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 8199 || ctx.mustBe('at most 8199 characters')),
    })['~standard'],
  },
  response: { '~standard': GetDocumentResponseSchema['~standard'] },
})

export const deleteApiV1DocumentsDocumentIdHandler = defineHandler({
  param: {
    '~standard': type({
      DocumentId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'authentication?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 8199 || ctx.mustBe('at most 8199 characters')),
    })['~standard'],
  },
})

export const patchApiV1DocumentsDocumentIdHandler = defineHandler({
  param: {
    '~standard': type({
      DocumentId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'authentication?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 8199 || ctx.mustBe('at most 8199 characters')),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'Name?': type('string')
        .and(/[\u0020-\u202D\u202F-\uFFFF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The name of the document.'),
      'ParentFolderId?': type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The ID of the parent folder.'),
      'ResourceState?': type("'ACTIVE' | 'RESTORING' | 'RECYCLING' | 'RECYCLED'").describe(
        'The resource state of the document. Only ACTIVE and RECYCLED are supported.',
      ),
    })['~standard'],
  },
})

export const deleteApiV1DocumentVersionsDocumentIdVersionsVersionIdDeletePriorVersionsHandler =
  defineHandler({
    param: {
      '~standard': type({
        DocumentId: type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        VersionId: type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      })['~standard'],
    },
    query: {
      '~standard': type({
        deletePriorVersions: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'authentication?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 8199 || ctx.mustBe('at most 8199 characters')),
      })['~standard'],
    },
  })

export const getApiV1FoldersFolderIdHandler = defineHandler({
  param: {
    '~standard': type({
      FolderId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'includeCustomMetadata?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'authentication?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 8199 || ctx.mustBe('at most 8199 characters')),
    })['~standard'],
  },
  response: { '~standard': GetFolderResponseSchema['~standard'] },
})

export const deleteApiV1FoldersFolderIdHandler = defineHandler({
  param: {
    '~standard': type({
      FolderId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'authentication?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 8199 || ctx.mustBe('at most 8199 characters')),
    })['~standard'],
  },
})

export const patchApiV1FoldersFolderIdHandler = defineHandler({
  param: {
    '~standard': type({
      FolderId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'authentication?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 8199 || ctx.mustBe('at most 8199 characters')),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'Name?': type('string')
        .and(/[\u0020-\u202D\u202F-\uFFFF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The name of the folder.'),
      'ParentFolderId?': type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The ID of the parent folder.'),
      'ResourceState?': type("'ACTIVE' | 'RESTORING' | 'RECYCLING' | 'RECYCLED'").describe(
        'The resource state of the folder. Only ACTIVE and RECYCLED are accepted values from the API.',
      ),
    })['~standard'],
  },
})

export const getApiV1FoldersFolderIdContentsHandler = defineHandler({
  param: {
    '~standard': type({
      FolderId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'sort?': "'DATE' | 'NAME'",
      'order?': "'ASCENDING' | 'DESCENDING'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 999'),
      'marker?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'type?': "'ALL' | 'DOCUMENT' | 'FOLDER'",
      'include?': type('string')
        .and(/[\w,]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'Limit?': 'string',
      'Marker?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'authentication?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 8199 || ctx.mustBe('at most 8199 characters')),
    })['~standard'],
  },
  response: { '~standard': DescribeFolderContentsResponseSchema['~standard'] },
})

export const deleteApiV1FoldersFolderIdContentsHandler = defineHandler({
  param: {
    '~standard': type({
      FolderId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'authentication?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 8199 || ctx.mustBe('at most 8199 characters')),
    })['~standard'],
  },
})

export const deleteApiV1OrganizationsOrganizationIdSubscriptionsSubscriptionIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        SubscriptionId: type('string')
          .and(/[&\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        OrganizationId: type('string')
          .and(/[&\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
  })

export const deleteApiV1UsersUserIdHandler = defineHandler({
  param: {
    '~standard': type({
      UserId: type('string')
        .and(/[&\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'authentication?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 8199 || ctx.mustBe('at most 8199 characters')),
    })['~standard'],
  },
})

export const patchApiV1UsersUserIdHandler = defineHandler({
  param: {
    '~standard': type({
      UserId: type('string')
        .and(/[&\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'authentication?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 8199 || ctx.mustBe('at most 8199 characters')),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'GivenName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The given name of the user.'),
      'Surname?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The surname of the user.'),
      'Type?': type("'USER' | 'ADMIN' | 'POWERUSER' | 'MINIMALUSER' | 'WORKSPACESUSER'").describe(
        'The type of the user.',
      ),
      'StorageRule?': type({
        'StorageAllocatedInBytes?': type(PositiveSizeTypeSchema).and(
          type('unknown').describe('The amount of storage allocated, in bytes.'),
        ),
        'StorageType?': type(StorageTypeSchema).and(
          type('unknown').describe('The type of storage.'),
        ),
      }).describe('Describes the storage for a user.'),
      'TimeZoneId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The time zone ID of the user.'),
      'Locale?': type(
        "'en' | 'fr' | 'ko' | 'de' | 'es' | 'ja' | 'ru' | 'zh_CN' | 'zh_TW' | 'pt_BR' | 'default'",
      ).describe('The locale of the user.'),
      'GrantPoweruserPrivileges?': type("'TRUE' | 'FALSE'").describe(
        'Boolean value to determine whether the user is granted Power user privileges.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateUserResponseSchema['~standard'] },
})

export const getApiV1ActivitiesHandler = defineHandler({
  query: {
    '~standard': type({
      'startTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'endTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'organizationId?': type('string')
        .and(/[&\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'activityTypes?': type('string')
        .and(/[\w,]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'resourceId?': type('string')
        .and(/[&\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'userId?': type('string')
        .and(/[&\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'includeIndirectActivities?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 999'),
      'marker?': type('string')
        .and(/[\u0000-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 12288 || ctx.mustBe('at most 12288 characters')),
      'Limit?': 'string',
      'Marker?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'authentication?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 8199 || ctx.mustBe('at most 8199 characters')),
    })['~standard'],
  },
  response: { '~standard': DescribeActivitiesResponseSchema['~standard'] },
})

export const getApiV1DocumentsDocumentIdVersionsVersionIdCommentsHandler = defineHandler({
  param: {
    '~standard': type({
      DocumentId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      VersionId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 999'),
      'marker?': type('string')
        .and(/[\u0000-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'Limit?': 'string',
      'Marker?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'authentication?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 8199 || ctx.mustBe('at most 8199 characters')),
    })['~standard'],
  },
  response: { '~standard': DescribeCommentsResponseSchema['~standard'] },
})

export const getApiV1DocumentsDocumentIdVersionsHandler = defineHandler({
  param: {
    '~standard': type({
      DocumentId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'marker?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 999'),
      'include?': type('string')
        .and(/[\w,]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'fields?': type('string')
        .and(/[\w,]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'Limit?': 'string',
      'Marker?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'authentication?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 8199 || ctx.mustBe('at most 8199 characters')),
    })['~standard'],
  },
  response: { '~standard': DescribeDocumentVersionsResponseSchema['~standard'] },
})

export const getApiV1GroupsSearchQueryHandler = defineHandler({
  query: {
    '~standard': type({
      searchQuery: type('string')
        .and(/[\u0020-\uFFFF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
      'organizationId?': type('string')
        .and(/[&\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'marker?': type('string')
        .and(/[\u0000-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'Limit?': 'string',
      'Marker?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'authentication?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 8199 || ctx.mustBe('at most 8199 characters')),
    })['~standard'],
  },
  response: { '~standard': DescribeGroupsResponseSchema['~standard'] },
})

export const getApiV1MeRootAuthenticationHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 999'),
      'marker?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'Limit?': 'string',
      'Marker?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      authentication: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 8199 || ctx.mustBe('at most 8199 characters')),
    })['~standard'],
  },
  response: { '~standard': DescribeRootFoldersResponseSchema['~standard'] },
})

export const getApiV1MeAuthenticationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      authentication: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 8199 || ctx.mustBe('at most 8199 characters')),
    })['~standard'],
  },
  response: { '~standard': GetCurrentUserResponseSchema['~standard'] },
})

export const getApiV1DocumentsDocumentIdPathHandler = defineHandler({
  param: {
    '~standard': type({
      DocumentId: type('string')
        .and(/[&\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 999'),
      'fields?': type('string')
        .and(/[\w,]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'marker?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'authentication?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 8199 || ctx.mustBe('at most 8199 characters')),
    })['~standard'],
  },
  response: { '~standard': GetDocumentPathResponseSchema['~standard'] },
})

export const getApiV1FoldersFolderIdPathHandler = defineHandler({
  param: {
    '~standard': type({
      FolderId: type('string')
        .and(/[&\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 999'),
      'fields?': type('string')
        .and(/[\w,]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'marker?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'authentication?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 8199 || ctx.mustBe('at most 8199 characters')),
    })['~standard'],
  },
  response: { '~standard': GetFolderPathResponseSchema['~standard'] },
})

export const getApiV1ResourcesHandler = defineHandler({
  query: {
    '~standard': type({
      'userId?': type('string')
        .and(/[&\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'collectionType?': "'SHARED_WITH_ME'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 999'),
      'marker?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'authentication?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 8199 || ctx.mustBe('at most 8199 characters')),
    })['~standard'],
  },
  response: { '~standard': GetResourcesResponseSchema['~standard'] },
})

export const postApiV1DocumentsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'authentication?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 8199 || ctx.mustBe('at most 8199 characters')),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'Id?': type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The ID of the document.'),
      'Name?': type('string')
        .and(/[\u0020-\u202D\u202F-\uFFFF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The name of the document.'),
      'ContentCreatedTimestamp?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The timestamp when the content of the document was originally created.'),
      'ContentModifiedTimestamp?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The timestamp when the content of the document was modified.'),
      'ContentType?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The content type of the document.'),
      'DocumentSizeInBytes?': type('number.integer').describe(
        'The size of the document, in bytes.',
      ),
      'ParentFolderId?': type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The ID of the parent folder.'),
    })['~standard'],
  },
  response: { '~standard': InitiateDocumentVersionUploadResponseSchema['~standard'] },
})

export const deleteApiV1ResourcesResourceIdPermissionsPrincipalIdHandler = defineHandler({
  param: {
    '~standard': type({
      ResourceId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      PrincipalId: type('string')
        .and(/[&\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({ 'type?': "'USER' | 'GROUP' | 'INVITE' | 'ANONYMOUS' | 'ORGANIZATION'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'authentication?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 8199 || ctx.mustBe('at most 8199 characters')),
    })['~standard'],
  },
})

export const postApiV1DocumentVersionsRestoreDocumentIdHandler = defineHandler({
  param: {
    '~standard': type({
      DocumentId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'authentication?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 8199 || ctx.mustBe('at most 8199 characters')),
    })['~standard'],
  },
})

export const postApiV1SearchHandler = defineHandler({
  query: { '~standard': type({ 'Limit?': 'string', 'Marker?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'authentication?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 8199 || ctx.mustBe('at most 8199 characters')),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'QueryText?': type('string')
        .and(/[\u0020-\uFFFF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
        .describe(
          'The String to search for. Searches across different text fields based on request parameters. Use double quotes around the query string for exact phrase matches.',
        ),
      'QueryScopes?': type(type(SearchQueryScopeTypeSchema).array())
        .and(type('unknown[] <= 2'))
        .describe(
          'Filter based on the text field type. A Folder has only a name and no content. A Comment has only content and no name. A Document or Document Version has a name and content',
        ),
      'OrganizationId?': type('string')
        .and(/[&\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'Filters based on the resource owner OrgId. This is a mandatory parameter when using Admin SigV4 credentials.',
        ),
      'AdditionalResponseFields?': type(AdditionalResponseFieldTypeSchema)
        .array()
        .describe(
          'A list of attributes to include in the response. Used to request fields that are not normally returned in a standard response.',
        ),
      'Filters?': type({
        'TextLocales?': type(TextLocaleTypeListSchema).and(
          type('unknown').describe('Filters by the locale of the content or comment.'),
        ),
        'ContentCategories?': type(SearchContentCategoryTypeListSchema).and(
          type('unknown').describe('Filters by content category.'),
        ),
        'ResourceTypes?': type(SearchResourceTypeListSchema).and(
          type('unknown').describe('Filters based on entity type.'),
        ),
        'Labels?': type(SearchLabelListSchema).and(
          type('unknown').describe('Filter by labels using exact match.'),
        ),
        'Principals?': type(SearchPrincipalTypeListSchema).and(
          type('unknown').describe('Filter based on UserIds or GroupIds.'),
        ),
        'AncestorIds?': type(SearchAncestorIdListSchema).and(
          type('unknown').describe('Filter based on resource’s path.'),
        ),
        'SearchCollectionTypes?': type(SearchCollectionTypeListSchema).and(
          type('unknown').describe('Filter based on file groupings.'),
        ),
        'SizeRange?': type(LongRangeTypeSchema).and(
          type('unknown').describe('Filter based on size (in bytes).'),
        ),
        'CreatedRange?': type(DateRangeTypeSchema).and(
          type('unknown').describe('Filter based on resource’s creation timestamp.'),
        ),
        'ModifiedRange?': type(DateRangeTypeSchema).and(
          type('unknown').describe('Filter based on resource’s modified timestamp.'),
        ),
      }).describe('Filters results based on entity metadata.'),
      'OrderBy?': type(type(SearchSortResultSchema).array())
        .and(type('unknown[] <= 1'))
        .describe('Order by results in one or more categories.'),
      'Limit?': type('number.integer >= 1 & number.integer <= 100').describe(
        'Max results count per page.',
      ),
      'Marker?': type('string')
        .and(/[\d]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The marker for the next set of results.'),
    })['~standard'],
  },
  response: { '~standard': SearchResourcesResponseSchema['~standard'] },
})
