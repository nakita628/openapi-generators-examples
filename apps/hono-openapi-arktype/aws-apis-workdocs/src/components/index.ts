import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const EntityNotExistsExceptionSchema = type('unknown').configure({
  ref: 'EntityNotExistsException',
})

export type EntityNotExistsException = typeof EntityNotExistsExceptionSchema.infer

export const ProhibitedStateExceptionSchema = type('unknown').configure({
  ref: 'ProhibitedStateException',
})

export type ProhibitedStateException = typeof ProhibitedStateExceptionSchema.infer

export const UnauthorizedOperationExceptionSchema = type('unknown').configure({
  ref: 'UnauthorizedOperationException',
})

export type UnauthorizedOperationException = typeof UnauthorizedOperationExceptionSchema.infer

export const UnauthorizedResourceAccessExceptionSchema = type('unknown').configure({
  ref: 'UnauthorizedResourceAccessException',
})

export type UnauthorizedResourceAccessException =
  typeof UnauthorizedResourceAccessExceptionSchema.infer

export const FailedDependencyExceptionSchema = type('unknown').configure({
  ref: 'FailedDependencyException',
})

export type FailedDependencyException = typeof FailedDependencyExceptionSchema.infer

export const ServiceUnavailableExceptionSchema = type('unknown').configure({
  ref: 'ServiceUnavailableException',
})

export type ServiceUnavailableException = typeof ServiceUnavailableExceptionSchema.infer

export const ConcurrentModificationExceptionSchema = type('unknown').configure({
  ref: 'ConcurrentModificationException',
})

export type ConcurrentModificationException = typeof ConcurrentModificationExceptionSchema.infer

export const IdTypeSchema = type('string')
  .and(/[&\w+-.@]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'IdType' })

export type IdType = typeof IdTypeSchema.infer

export const UsernameTypeSchema = type('string')
  .and(/[\w\-+.]+(@[a-zA-Z0-9.\-]+\.[a-zA-Z]+)?/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'UsernameType' })

export type UsernameType = typeof UsernameTypeSchema.infer

export const EmailAddressTypeSchema = type('string')
  .and(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'EmailAddressType' })

export type EmailAddressType = typeof EmailAddressTypeSchema.infer

export const UserAttributeValueTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'UserAttributeValueType' })

export type UserAttributeValueType = typeof UserAttributeValueTypeSchema.infer

export const ResourceIdTypeSchema = type('string')
  .and(/[\w+-.@]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'ResourceIdType' })

export type ResourceIdType = typeof ResourceIdTypeSchema.infer

export const UserStatusTypeSchema = type("'ACTIVE' | 'INACTIVE' | 'PENDING'").configure({
  ref: 'UserStatusType',
})

export type UserStatusType = typeof UserStatusTypeSchema.infer

export const UserTypeSchema = type(
  "'USER' | 'ADMIN' | 'POWERUSER' | 'MINIMALUSER' | 'WORKSPACESUSER'",
).configure({ ref: 'UserType' })

export type UserType = typeof UserTypeSchema.infer

export const TimestampTypeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'TimestampType' })

export type TimestampType = typeof TimestampTypeSchema.infer

export const TimeZoneIdTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'TimeZoneIdType' })

export type TimeZoneIdType = typeof TimeZoneIdTypeSchema.infer

export const LocaleTypeSchema = type(
  "'en' | 'fr' | 'ko' | 'de' | 'es' | 'ja' | 'ru' | 'zh_CN' | 'zh_TW' | 'pt_BR' | 'default'",
).configure({ ref: 'LocaleType' })

export type LocaleType = typeof LocaleTypeSchema.infer

export const SizeTypeSchema = type('number.integer').configure({ ref: 'SizeType' })

export type SizeType = typeof SizeTypeSchema.infer

export const PositiveSizeTypeSchema = type('number.integer >= 0').configure({
  ref: 'PositiveSizeType',
})

export type PositiveSizeType = typeof PositiveSizeTypeSchema.infer

export const StorageTypeSchema = type("'UNLIMITED' | 'QUOTA'").configure({ ref: 'StorageType' })

export type StorageType = typeof StorageTypeSchema.infer

export const StorageRuleTypeSchema = type({
  'StorageAllocatedInBytes?': type(PositiveSizeTypeSchema).and(
    type('unknown').describe('The amount of storage allocated, in bytes.'),
  ),
  'StorageType?': type(StorageTypeSchema).and(type('unknown').describe('The type of storage.')),
})
  .describe('Describes the storage for a user.')
  .configure({ ref: 'StorageRuleType' })

export type StorageRuleType = typeof StorageRuleTypeSchema.infer

export const UserStorageMetadataSchema = type({
  'StorageUtilizedInBytes?': type(SizeTypeSchema).and(
    type('unknown').describe('The amount of storage used, in bytes.'),
  ),
  'StorageRule?': type(StorageRuleTypeSchema).and(
    type('unknown').describe('The storage for a user.'),
  ),
})
  .describe('Describes the storage for a user.')
  .configure({ ref: 'UserStorageMetadata' })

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
})
  .describe('Describes a user.')
  .configure({ ref: 'User' })

export type User = typeof UserSchema.infer

export const ActivateUserResponseSchema = type({
  'User?': type(UserSchema).and(type('unknown').describe('The user information.')),
}).configure({ ref: 'ActivateUserResponse' })

export type ActivateUserResponse = typeof ActivateUserResponseSchema.infer

export const RoleTypeSchema = type("'VIEWER' | 'CONTRIBUTOR' | 'OWNER' | 'COOWNER'").configure({
  ref: 'RoleType',
})

export type RoleType = typeof RoleTypeSchema.infer

export const ShareStatusTypeSchema = type("'SUCCESS' | 'FAILURE'").configure({
  ref: 'ShareStatusType',
})

export type ShareStatusType = typeof ShareStatusTypeSchema.infer

export const MessageTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'MessageType' })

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
})
  .describe('Describes the share results of a resource.')
  .configure({ ref: 'ShareResult' })

export type ShareResult = typeof ShareResultSchema.infer

export const ShareResultsListSchema = type(ShareResultSchema)
  .array()
  .configure({ ref: 'ShareResultsList' })

export type ShareResultsList = typeof ShareResultsListSchema.infer

export const AddResourcePermissionsResponseSchema = type({
  'ShareResults?': type(ShareResultsListSchema).and(type('unknown').describe('The share results.')),
}).configure({ ref: 'AddResourcePermissionsResponse' })

export type AddResourcePermissionsResponse = typeof AddResourcePermissionsResponseSchema.infer

export const PrincipalTypeSchema = type(
  "'USER' | 'GROUP' | 'INVITE' | 'ANONYMOUS' | 'ORGANIZATION'",
).configure({ ref: 'PrincipalType' })

export type PrincipalType = typeof PrincipalTypeSchema.infer

export const SharePrincipalSchema = type({
  Id: type(IdTypeSchema).and(type('unknown').describe('The ID of the recipient.')),
  Type: type(PrincipalTypeSchema).and(type('unknown').describe('The type of the recipient.')),
  Role: type(RoleTypeSchema).and(type('unknown').describe('The role of the recipient.')),
})
  .describe('Describes the recipient type and ID, if available.')
  .configure({ ref: 'SharePrincipal' })

export type SharePrincipal = typeof SharePrincipalSchema.infer

export const BooleanTypeSchema = type('boolean').configure({ ref: 'BooleanType' })

export type BooleanType = typeof BooleanTypeSchema.infer

export const CommentIdTypeSchema = type('string')
  .and(/[\w+-.@]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'CommentIdType' })

export type CommentIdType = typeof CommentIdTypeSchema.infer

export const CommentTextTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'CommentTextType' })

export type CommentTextType = typeof CommentTextTypeSchema.infer

export const CommentStatusTypeSchema = type("'DRAFT' | 'PUBLISHED' | 'DELETED'").configure({
  ref: 'CommentStatusType',
})

export type CommentStatusType = typeof CommentStatusTypeSchema.infer

export const CommentVisibilityTypeSchema = type("'PUBLIC' | 'PRIVATE'").configure({
  ref: 'CommentVisibilityType',
})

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
})
  .describe('Describes a comment.')
  .configure({ ref: 'Comment' })

export type Comment = typeof CommentSchema.infer

export const CreateCommentResponseSchema = type({
  'Comment?': type(CommentSchema).and(
    type('unknown').describe('The comment that has been created.'),
  ),
}).configure({ ref: 'CreateCommentResponse' })

export type CreateCommentResponse = typeof CreateCommentResponseSchema.infer

export const DocumentLockedForCommentsExceptionSchema = type('unknown').configure({
  ref: 'DocumentLockedForCommentsException',
})

export type DocumentLockedForCommentsException =
  typeof DocumentLockedForCommentsExceptionSchema.infer

export const InvalidCommentOperationExceptionSchema = type('unknown').configure({
  ref: 'InvalidCommentOperationException',
})

export type InvalidCommentOperationException = typeof InvalidCommentOperationExceptionSchema.infer

export const CreateCustomMetadataResponseSchema = type({}).configure({
  ref: 'CreateCustomMetadataResponse',
})

export type CreateCustomMetadataResponse = typeof CreateCustomMetadataResponseSchema.infer

export const CustomMetadataValueTypeSchema = type('string')
  .and(/[a-zA-Z0-9._+-\/=][a-zA-Z0-9 ._+-\/=]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'CustomMetadataValueType' })

export type CustomMetadataValueType = typeof CustomMetadataValueTypeSchema.infer

export const CustomMetadataLimitExceededExceptionSchema = type('unknown').configure({
  ref: 'CustomMetadataLimitExceededException',
})

export type CustomMetadataLimitExceededException =
  typeof CustomMetadataLimitExceededExceptionSchema.infer

export const ResourceNameTypeSchema = type('string')
  .and(/[\u0020-\u202D\u202F-\uFFFF]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'ResourceNameType' })

export type ResourceNameType = typeof ResourceNameTypeSchema.infer

export const ResourceStateTypeSchema = type(
  "'ACTIVE' | 'RESTORING' | 'RECYCLING' | 'RECYCLED'",
).configure({ ref: 'ResourceStateType' })

export type ResourceStateType = typeof ResourceStateTypeSchema.infer

export const HashTypeSchema = type('string')
  .and(/[&\w+-.@]+/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'HashType' })

export type HashType = typeof HashTypeSchema.infer

export const SharedLabelSchema = type('string')
  .and(/[a-zA-Z0-9._+-\/=][a-zA-Z0-9 ._+-\/=]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
  .configure({ ref: 'SharedLabel' })

export type SharedLabel = typeof SharedLabelSchema.infer

export const SharedLabelsSchema = type(type(SharedLabelSchema).array())
  .and(type('unknown[] <= 20'))
  .configure({ ref: 'SharedLabels' })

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
})
  .describe('Describes a folder.')
  .configure({ ref: 'FolderMetadata' })

export type FolderMetadata = typeof FolderMetadataSchema.infer

export const CreateFolderResponseSchema = type({
  'Metadata?': type(FolderMetadataSchema).and(
    type('unknown').describe('The metadata of the folder.'),
  ),
}).configure({ ref: 'CreateFolderResponse' })

export type CreateFolderResponse = typeof CreateFolderResponseSchema.infer

export const EntityAlreadyExistsExceptionSchema = type('unknown').configure({
  ref: 'EntityAlreadyExistsException',
})

export type EntityAlreadyExistsException = typeof EntityAlreadyExistsExceptionSchema.infer

export const ConflictingOperationExceptionSchema = type('unknown').configure({
  ref: 'ConflictingOperationException',
})

export type ConflictingOperationException = typeof ConflictingOperationExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown').configure({
  ref: 'LimitExceededException',
})

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const CreateLabelsResponseSchema = type({}).configure({ ref: 'CreateLabelsResponse' })

export type CreateLabelsResponse = typeof CreateLabelsResponseSchema.infer

export const TooManyLabelsExceptionSchema = type('unknown').configure({
  ref: 'TooManyLabelsException',
})

export type TooManyLabelsException = typeof TooManyLabelsExceptionSchema.infer

export const SubscriptionEndPointTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'SubscriptionEndPointType' })

export type SubscriptionEndPointType = typeof SubscriptionEndPointTypeSchema.infer

export const SubscriptionProtocolTypeSchema = type("'HTTPS' | 'SQS'").configure({
  ref: 'SubscriptionProtocolType',
})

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
})
  .describe('Describes a subscription.')
  .configure({ ref: 'Subscription' })

export type Subscription = typeof SubscriptionSchema.infer

export const CreateNotificationSubscriptionResponseSchema = type({
  'Subscription?': type(SubscriptionSchema).and(type('unknown').describe('The subscription.')),
}).configure({ ref: 'CreateNotificationSubscriptionResponse' })

export type CreateNotificationSubscriptionResponse =
  typeof CreateNotificationSubscriptionResponseSchema.infer

export const TooManySubscriptionsExceptionSchema = type('unknown').configure({
  ref: 'TooManySubscriptionsException',
})

export type TooManySubscriptionsException = typeof TooManySubscriptionsExceptionSchema.infer

export const InvalidArgumentExceptionSchema = type('unknown').configure({
  ref: 'InvalidArgumentException',
})

export type InvalidArgumentException = typeof InvalidArgumentExceptionSchema.infer

export const CreateUserResponseSchema = type({
  'User?': type(UserSchema).and(type('unknown').describe('The user information.')),
}).configure({ ref: 'CreateUserResponse' })

export type CreateUserResponse = typeof CreateUserResponseSchema.infer

export const DeleteCustomMetadataResponseSchema = type({}).configure({
  ref: 'DeleteCustomMetadataResponse',
})

export type DeleteCustomMetadataResponse = typeof DeleteCustomMetadataResponseSchema.infer

export const CustomMetadataKeyTypeSchema = type('string')
  .and(/[a-zA-Z0-9._+-\/=][a-zA-Z0-9 ._+-\/=]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 56 || ctx.mustBe('at most 56 characters'))
  .configure({ ref: 'CustomMetadataKeyType' })

export type CustomMetadataKeyType = typeof CustomMetadataKeyTypeSchema.infer

export const InvalidOperationExceptionSchema = type('unknown').configure({
  ref: 'InvalidOperationException',
})

export type InvalidOperationException = typeof InvalidOperationExceptionSchema.infer

export const DeleteLabelsResponseSchema = type({}).configure({ ref: 'DeleteLabelsResponse' })

export type DeleteLabelsResponse = typeof DeleteLabelsResponseSchema.infer

export const ActivityTypeSchema = type
  .enumerated(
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
  .configure({ ref: 'ActivityType' })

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
})
  .describe('Describes the metadata of the user.')
  .configure({ ref: 'UserMetadata' })

export type UserMetadata = typeof UserMetadataSchema.infer

export const UserMetadataListSchema = type(UserMetadataSchema)
  .array()
  .configure({ ref: 'UserMetadataList' })

export type UserMetadataList = typeof UserMetadataListSchema.infer

export const GroupNameTypeSchema = type('string').configure({ ref: 'GroupNameType' })

export type GroupNameType = typeof GroupNameTypeSchema.infer

export const GroupMetadataSchema = type({
  'Id?': type(IdTypeSchema).and(type('unknown').describe('The ID of the user group.')),
  'Name?': type(GroupNameTypeSchema).and(type('unknown').describe('The name of the group.')),
})
  .describe('Describes the metadata of a user group.')
  .configure({ ref: 'GroupMetadata' })

export type GroupMetadata = typeof GroupMetadataSchema.infer

export const GroupMetadataListSchema = type(GroupMetadataSchema)
  .array()
  .configure({ ref: 'GroupMetadataList' })

export type GroupMetadataList = typeof GroupMetadataListSchema.infer

export const ParticipantsSchema = type({
  'Users?': type(UserMetadataListSchema).and(type('unknown').describe('The list of users.')),
  'Groups?': type(GroupMetadataListSchema).and(
    type('unknown').describe('The list of user groups.'),
  ),
})
  .describe('Describes the users or user groups.')
  .configure({ ref: 'Participants' })

export type Participants = typeof ParticipantsSchema.infer

export const ResourceTypeSchema = type("'FOLDER' | 'DOCUMENT'").configure({ ref: 'ResourceType' })

export type ResourceType = typeof ResourceTypeSchema.infer

export const DocumentVersionIdTypeSchema = type('string')
  .and(/[\w+-.@]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'DocumentVersionIdType' })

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
})
  .describe('Describes the metadata of a resource.')
  .configure({ ref: 'ResourceMetadata' })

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
})
  .describe('Describes the metadata of a comment.')
  .configure({ ref: 'CommentMetadata' })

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
})
  .describe('Describes the activity information.')
  .configure({ ref: 'Activity' })

export type Activity = typeof ActivitySchema.infer

export const UserActivitiesSchema = type(ActivitySchema)
  .array()
  .configure({ ref: 'UserActivities' })

export type UserActivities = typeof UserActivitiesSchema.infer

export const SearchMarkerTypeSchema = type('string')
  .and(/[\u0000-\u00FF]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 12288 || ctx.mustBe('at most 12288 characters'))
  .configure({ ref: 'SearchMarkerType' })

export type SearchMarkerType = typeof SearchMarkerTypeSchema.infer

export const DescribeActivitiesResponseSchema = type({
  'UserActivities?': type(UserActivitiesSchema).and(
    type('unknown').describe('The list of activities for the specified user and time period.'),
  ),
  'Marker?': type(SearchMarkerTypeSchema).and(
    type('unknown').describe('The marker for the next set of results.'),
  ),
}).configure({ ref: 'DescribeActivitiesResponse' })

export type DescribeActivitiesResponse = typeof DescribeActivitiesResponseSchema.infer

export const CommentListSchema = type(CommentSchema).array().configure({ ref: 'CommentList' })

export type CommentList = typeof CommentListSchema.infer

export const MarkerTypeSchema = type('string')
  .and(/[\u0000-\u00FF]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'MarkerType' })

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
}).configure({ ref: 'DescribeCommentsResponse' })

export type DescribeCommentsResponse = typeof DescribeCommentsResponseSchema.infer

export const DocumentContentTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'DocumentContentType' })

export type DocumentContentType = typeof DocumentContentTypeSchema.infer

export const DocumentStatusTypeSchema = type("'INITIALIZED' | 'ACTIVE'").configure({
  ref: 'DocumentStatusType',
})

export type DocumentStatusType = typeof DocumentStatusTypeSchema.infer

export const UrlTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'UrlType' })

export type UrlType = typeof UrlTypeSchema.infer

export const DocumentThumbnailUrlMapSchema = type({ '[string]': UrlTypeSchema }).configure({
  ref: 'DocumentThumbnailUrlMap',
})

export type DocumentThumbnailUrlMap = typeof DocumentThumbnailUrlMapSchema.infer

export const DocumentSourceUrlMapSchema = type({ '[string]': UrlTypeSchema }).configure({
  ref: 'DocumentSourceUrlMap',
})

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
})
  .describe('Describes a version of a document.')
  .configure({ ref: 'DocumentVersionMetadata' })

export type DocumentVersionMetadata = typeof DocumentVersionMetadataSchema.infer

export const DocumentVersionMetadataListSchema = type(DocumentVersionMetadataSchema)
  .array()
  .configure({ ref: 'DocumentVersionMetadataList' })

export type DocumentVersionMetadataList = typeof DocumentVersionMetadataListSchema.infer

export const PageMarkerTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'PageMarkerType' })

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
}).configure({ ref: 'DescribeDocumentVersionsResponse' })

export type DescribeDocumentVersionsResponse = typeof DescribeDocumentVersionsResponseSchema.infer

export const InvalidPasswordExceptionSchema = type('unknown').configure({
  ref: 'InvalidPasswordException',
})

export type InvalidPasswordException = typeof InvalidPasswordExceptionSchema.infer

export const FolderMetadataListSchema = type(FolderMetadataSchema)
  .array()
  .configure({ ref: 'FolderMetadataList' })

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
})
  .describe('Describes the document.')
  .configure({ ref: 'DocumentMetadata' })

export type DocumentMetadata = typeof DocumentMetadataSchema.infer

export const DocumentMetadataListSchema = type(DocumentMetadataSchema)
  .array()
  .configure({ ref: 'DocumentMetadataList' })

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
}).configure({ ref: 'DescribeFolderContentsResponse' })

export type DescribeFolderContentsResponse = typeof DescribeFolderContentsResponseSchema.infer

export const DescribeGroupsResponseSchema = type({
  'Groups?': type(GroupMetadataListSchema).and(type('unknown').describe('The list of groups.')),
  'Marker?': type(MarkerTypeSchema).and(
    type('unknown').describe(
      'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
    ),
  ),
}).configure({ ref: 'DescribeGroupsResponse' })

export type DescribeGroupsResponse = typeof DescribeGroupsResponseSchema.infer

export const SubscriptionListSchema = type(type(SubscriptionSchema).array())
  .and(type('unknown[] <= 256'))
  .configure({ ref: 'SubscriptionList' })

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
}).configure({ ref: 'DescribeNotificationSubscriptionsResponse' })

export type DescribeNotificationSubscriptionsResponse =
  typeof DescribeNotificationSubscriptionsResponseSchema.infer

export const RolePermissionTypeSchema = type("'DIRECT' | 'INHERITED'").configure({
  ref: 'RolePermissionType',
})

export type RolePermissionType = typeof RolePermissionTypeSchema.infer

export const PermissionInfoSchema = type({
  'Role?': type(RoleTypeSchema).and(type('unknown').describe('The role of the user.')),
  'Type?': type(RolePermissionTypeSchema).and(type('unknown').describe('The type of permissions.')),
})
  .describe('Describes the permissions.')
  .configure({ ref: 'PermissionInfo' })

export type PermissionInfo = typeof PermissionInfoSchema.infer

export const PermissionInfoListSchema = type(PermissionInfoSchema)
  .array()
  .configure({ ref: 'PermissionInfoList' })

export type PermissionInfoList = typeof PermissionInfoListSchema.infer

export const PrincipalSchema = type({
  'Id?': type(IdTypeSchema).and(type('unknown').describe('The ID of the resource.')),
  'Type?': type(PrincipalTypeSchema).and(type('unknown').describe('The type of resource.')),
  'Roles?': type(PermissionInfoListSchema).and(
    type('unknown').describe('The permission information for the resource.'),
  ),
})
  .describe('Describes a resource.')
  .configure({ ref: 'Principal' })

export type Principal = typeof PrincipalSchema.infer

export const PrincipalListSchema = type(PrincipalSchema).array().configure({ ref: 'PrincipalList' })

export type PrincipalList = typeof PrincipalListSchema.infer

export const DescribeResourcePermissionsResponseSchema = type({
  'Principals?': type(PrincipalListSchema).and(type('unknown').describe('The principals.')),
  'Marker?': type(PageMarkerTypeSchema).and(
    type('unknown').describe(
      'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
    ),
  ),
}).configure({ ref: 'DescribeResourcePermissionsResponse' })

export type DescribeResourcePermissionsResponse =
  typeof DescribeResourcePermissionsResponseSchema.infer

export const DescribeRootFoldersResponseSchema = type({
  'Folders?': type(FolderMetadataListSchema).and(
    type('unknown').describe("The user's special folders."),
  ),
  'Marker?': type(PageMarkerTypeSchema).and(
    type('unknown').describe('The marker for the next set of results.'),
  ),
}).configure({ ref: 'DescribeRootFoldersResponse' })

export type DescribeRootFoldersResponse = typeof DescribeRootFoldersResponseSchema.infer

export const OrganizationUserListSchema = type(UserSchema)
  .array()
  .configure({ ref: 'OrganizationUserList' })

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
}).configure({ ref: 'DescribeUsersResponse' })

export type DescribeUsersResponse = typeof DescribeUsersResponseSchema.infer

export const RequestedEntityTooLargeExceptionSchema = type('unknown').configure({
  ref: 'RequestedEntityTooLargeException',
})

export type RequestedEntityTooLargeException = typeof RequestedEntityTooLargeExceptionSchema.infer

export const GetCurrentUserResponseSchema = type({
  'User?': type(UserSchema).and(type('unknown').describe('Metadata of the user.')),
}).configure({ ref: 'GetCurrentUserResponse' })

export type GetCurrentUserResponse = typeof GetCurrentUserResponseSchema.infer

export const CustomMetadataMapSchema = type({
  '[string]': CustomMetadataValueTypeSchema,
}).configure({ ref: 'CustomMetadataMap' })

export type CustomMetadataMap = typeof CustomMetadataMapSchema.infer

export const GetDocumentResponseSchema = type({
  'Metadata?': type(DocumentMetadataSchema).and(
    type('unknown').describe('The metadata details of the document.'),
  ),
  'CustomMetadata?': type(CustomMetadataMapSchema).and(
    type('unknown').describe('The custom metadata on the document.'),
  ),
}).configure({ ref: 'GetDocumentResponse' })

export type GetDocumentResponse = typeof GetDocumentResponseSchema.infer

export const ResourcePathComponentSchema = type({
  'Id?': type(IdTypeSchema).and(type('unknown').describe('The ID of the resource path.')),
  'Name?': type(ResourceNameTypeSchema).and(
    type('unknown').describe('The name of the resource path.'),
  ),
})
  .describe('Describes the resource path.')
  .configure({ ref: 'ResourcePathComponent' })

export type ResourcePathComponent = typeof ResourcePathComponentSchema.infer

export const ResourcePathComponentListSchema = type(ResourcePathComponentSchema)
  .array()
  .configure({ ref: 'ResourcePathComponentList' })

export type ResourcePathComponentList = typeof ResourcePathComponentListSchema.infer

export const ResourcePathSchema = type({
  'Components?': type(ResourcePathComponentListSchema).and(
    type('unknown').describe('The components of the resource path.'),
  ),
})
  .describe('Describes the path information of a resource.')
  .configure({ ref: 'ResourcePath' })

export type ResourcePath = typeof ResourcePathSchema.infer

export const GetDocumentPathResponseSchema = type({
  'Path?': type(ResourcePathSchema).and(type('unknown').describe('The path information.')),
}).configure({ ref: 'GetDocumentPathResponse' })

export type GetDocumentPathResponse = typeof GetDocumentPathResponseSchema.infer

export const GetDocumentVersionResponseSchema = type({
  'Metadata?': type(DocumentVersionMetadataSchema).and(
    type('unknown').describe('The version metadata.'),
  ),
  'CustomMetadata?': type(CustomMetadataMapSchema).and(
    type('unknown').describe('The custom metadata on the document version.'),
  ),
}).configure({ ref: 'GetDocumentVersionResponse' })

export type GetDocumentVersionResponse = typeof GetDocumentVersionResponseSchema.infer

export const GetFolderResponseSchema = type({
  'Metadata?': type(FolderMetadataSchema).and(
    type('unknown').describe('The metadata of the folder.'),
  ),
  'CustomMetadata?': type(CustomMetadataMapSchema).and(
    type('unknown').describe('The custom metadata on the folder.'),
  ),
}).configure({ ref: 'GetFolderResponse' })

export type GetFolderResponse = typeof GetFolderResponseSchema.infer

export const GetFolderPathResponseSchema = type({
  'Path?': type(ResourcePathSchema).and(type('unknown').describe('The path information.')),
}).configure({ ref: 'GetFolderPathResponse' })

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
}).configure({ ref: 'GetResourcesResponse' })

export type GetResourcesResponse = typeof GetResourcesResponseSchema.infer

export const HeaderValueTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'HeaderValueType' })

export type HeaderValueType = typeof HeaderValueTypeSchema.infer

export const SignedHeaderMapSchema = type({ '[string]': HeaderValueTypeSchema }).configure({
  ref: 'SignedHeaderMap',
})

export type SignedHeaderMap = typeof SignedHeaderMapSchema.infer

export const UploadMetadataSchema = type({
  'UploadUrl?': type(UrlTypeSchema).and(type('unknown').describe('The URL of the upload.')),
  'SignedHeaders?': type(SignedHeaderMapSchema).and(
    type('unknown').describe('The signed headers.'),
  ),
})
  .describe('Describes the upload.')
  .configure({ ref: 'UploadMetadata' })

export type UploadMetadata = typeof UploadMetadataSchema.infer

export const InitiateDocumentVersionUploadResponseSchema = type({
  'Metadata?': type(DocumentMetadataSchema).and(type('unknown').describe('The document metadata.')),
  'UploadMetadata?': type(UploadMetadataSchema).and(
    type('unknown').describe('The upload metadata.'),
  ),
}).configure({ ref: 'InitiateDocumentVersionUploadResponse' })

export type InitiateDocumentVersionUploadResponse =
  typeof InitiateDocumentVersionUploadResponseSchema.infer

export const StorageLimitExceededExceptionSchema = type('unknown').configure({
  ref: 'StorageLimitExceededException',
})

export type StorageLimitExceededException = typeof StorageLimitExceededExceptionSchema.infer

export const StorageLimitWillExceedExceptionSchema = type('unknown').configure({
  ref: 'StorageLimitWillExceedException',
})

export type StorageLimitWillExceedException = typeof StorageLimitWillExceedExceptionSchema.infer

export const DraftUploadOutOfSyncExceptionSchema = type('unknown').configure({
  ref: 'DraftUploadOutOfSyncException',
})

export type DraftUploadOutOfSyncException = typeof DraftUploadOutOfSyncExceptionSchema.infer

export const ResourceAlreadyCheckedOutExceptionSchema = type('unknown').configure({
  ref: 'ResourceAlreadyCheckedOutException',
})

export type ResourceAlreadyCheckedOutException =
  typeof ResourceAlreadyCheckedOutExceptionSchema.infer

export const ResponseItemTypeSchema = type(
  "'DOCUMENT' | 'FOLDER' | 'COMMENT' | 'DOCUMENT_VERSION'",
).configure({ ref: 'ResponseItemType' })

export type ResponseItemType = typeof ResponseItemTypeSchema.infer

export const ResponseItemWebUrlSchema = type('string')
  .and(/[\u0020-\uFFFF]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
  .configure({ ref: 'ResponseItemWebUrl' })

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
})
  .describe('List of Documents, Folders, Comments, and Document Versions matching the query.')
  .configure({ ref: 'ResponseItem' })

export type ResponseItem = typeof ResponseItemSchema.infer

export const ResponseItemsListSchema = type(type(ResponseItemSchema).array())
  .and(type('unknown[] <= 100'))
  .configure({ ref: 'ResponseItemsList' })

export type ResponseItemsList = typeof ResponseItemsListSchema.infer

export const NextMarkerTypeSchema = type('string')
  .and(/[\d]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'NextMarkerType' })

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
}).configure({ ref: 'SearchResourcesResponse' })

export type SearchResourcesResponse = typeof SearchResourcesResponseSchema.infer

export const SearchQueryScopeTypeSchema = type("'NAME' | 'CONTENT'").configure({
  ref: 'SearchQueryScopeType',
})

export type SearchQueryScopeType = typeof SearchQueryScopeTypeSchema.infer

export const AdditionalResponseFieldTypeSchema = type("'WEBURL'").configure({
  ref: 'AdditionalResponseFieldType',
})

export type AdditionalResponseFieldType = typeof AdditionalResponseFieldTypeSchema.infer

export const LanguageCodeTypeSchema = type
  .enumerated(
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
  .configure({ ref: 'LanguageCodeType' })

export type LanguageCodeType = typeof LanguageCodeTypeSchema.infer

export const TextLocaleTypeListSchema = type(type(LanguageCodeTypeSchema).array())
  .and(type('unknown[] <= 1'))
  .configure({ ref: 'TextLocaleTypeList' })

export type TextLocaleTypeList = typeof TextLocaleTypeListSchema.infer

export const ContentCategoryTypeSchema = type(
  "'IMAGE' | 'DOCUMENT' | 'PDF' | 'SPREADSHEET' | 'PRESENTATION' | 'AUDIO' | 'VIDEO' | 'SOURCE_CODE' | 'OTHER'",
).configure({ ref: 'ContentCategoryType' })

export type ContentCategoryType = typeof ContentCategoryTypeSchema.infer

export const SearchContentCategoryTypeListSchema = type(type(ContentCategoryTypeSchema).array())
  .and(type('unknown[] <= 9'))
  .configure({ ref: 'SearchContentCategoryTypeList' })

export type SearchContentCategoryTypeList = typeof SearchContentCategoryTypeListSchema.infer

export const SearchResourceTypeSchema = type(
  "'FOLDER' | 'DOCUMENT' | 'COMMENT' | 'DOCUMENT_VERSION'",
).configure({ ref: 'SearchResourceType' })

export type SearchResourceType = typeof SearchResourceTypeSchema.infer

export const SearchResourceTypeListSchema = type(type(SearchResourceTypeSchema).array())
  .and(type('unknown[] <= 4'))
  .configure({ ref: 'SearchResourceTypeList' })

export type SearchResourceTypeList = typeof SearchResourceTypeListSchema.infer

export const SearchLabelSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'SearchLabel' })

export type SearchLabel = typeof SearchLabelSchema.infer

export const SearchLabelListSchema = type(type(SearchLabelSchema).array())
  .and(type('unknown[] <= 10'))
  .configure({ ref: 'SearchLabelList' })

export type SearchLabelList = typeof SearchLabelListSchema.infer

export const PrincipalRoleTypeSchema = type(
  "'VIEWER' | 'CONTRIBUTOR' | 'OWNER' | 'COOWNER'",
).configure({ ref: 'PrincipalRoleType' })

export type PrincipalRoleType = typeof PrincipalRoleTypeSchema.infer

export const SearchPrincipalRoleListSchema = type(type(PrincipalRoleTypeSchema).array())
  .and(type('unknown[] <= 4'))
  .configure({ ref: 'SearchPrincipalRoleList' })

export type SearchPrincipalRoleList = typeof SearchPrincipalRoleListSchema.infer

export const SearchPrincipalTypeSchema = type({
  Id: type(IdTypeSchema).and(type('unknown').describe('UserIds or GroupIds.')),
  'Roles?': type(SearchPrincipalRoleListSchema).and(
    type('unknown').describe('The Role of a User or Group.'),
  ),
})
  .describe('Filter based on UserIds or GroupIds.')
  .configure({ ref: 'SearchPrincipalType' })

export type SearchPrincipalType = typeof SearchPrincipalTypeSchema.infer

export const SearchPrincipalTypeListSchema = type(type(SearchPrincipalTypeSchema).array())
  .and(type('unknown[] <= 10'))
  .configure({ ref: 'SearchPrincipalTypeList' })

export type SearchPrincipalTypeList = typeof SearchPrincipalTypeListSchema.infer

export const SearchAncestorIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'SearchAncestorId' })

export type SearchAncestorId = typeof SearchAncestorIdSchema.infer

export const SearchAncestorIdListSchema = type(type(SearchAncestorIdSchema).array())
  .and(type('unknown[] <= 10'))
  .configure({ ref: 'SearchAncestorIdList' })

export type SearchAncestorIdList = typeof SearchAncestorIdListSchema.infer

export const SearchCollectionTypeSchema = type("'OWNED' | 'SHARED_WITH_ME'").configure({
  ref: 'SearchCollectionType',
})

export type SearchCollectionType = typeof SearchCollectionTypeSchema.infer

export const SearchCollectionTypeListSchema = type(type(SearchCollectionTypeSchema).array())
  .and(type('unknown[] <= 2'))
  .configure({ ref: 'SearchCollectionTypeList' })

export type SearchCollectionTypeList = typeof SearchCollectionTypeListSchema.infer

export const LongTypeSchema = type('number.integer').configure({ ref: 'LongType' })

export type LongType = typeof LongTypeSchema.infer

export const LongRangeTypeSchema = type({
  'StartValue?': type(LongTypeSchema).and(
    type('unknown').describe('The size start range (in bytes).'),
  ),
  'EndValue?': type(LongTypeSchema).and(type('unknown').describe('The size end range (in bytes).')),
})
  .describe('Filter based on size (in bytes).')
  .configure({ ref: 'LongRangeType' })

export type LongRangeType = typeof LongRangeTypeSchema.infer

export const DateRangeTypeSchema = type({
  'StartValue?': type(TimestampTypeSchema).and(
    type('unknown').describe('Timestamp range start value (in epochs)'),
  ),
  'EndValue?': type(TimestampTypeSchema).and(
    type('unknown').describe('Timestamp range end value (in epochs).'),
  ),
})
  .describe('Filters results based on timestamp range (in epochs).')
  .configure({ ref: 'DateRangeType' })

export type DateRangeType = typeof DateRangeTypeSchema.infer

export const OrderByFieldTypeSchema = type(
  "'RELEVANCE' | 'NAME' | 'SIZE' | 'CREATED_TIMESTAMP' | 'MODIFIED_TIMESTAMP'",
).configure({ ref: 'OrderByFieldType' })

export type OrderByFieldType = typeof OrderByFieldTypeSchema.infer

export const SortOrderSchema = type("'ASC' | 'DESC'").configure({ ref: 'SortOrder' })

export type SortOrder = typeof SortOrderSchema.infer

export const SearchSortResultSchema = type({
  'Field?': type(OrderByFieldTypeSchema).and(
    type('unknown').describe('Sort search results based on this field name.'),
  ),
  'Order?': type(SortOrderSchema).and(type('unknown').describe('Sort direction.')),
})
  .describe('The result of the sort operation.')
  .configure({ ref: 'SearchSortResult' })

export type SearchSortResult = typeof SearchSortResultSchema.infer

export const UpdateUserResponseSchema = type({
  'User?': type(UserSchema).and(type('unknown').describe('The user information.')),
}).configure({ ref: 'UpdateUserResponse' })

export type UpdateUserResponse = typeof UpdateUserResponseSchema.infer

export const IllegalUserStateExceptionSchema = type('unknown').configure({
  ref: 'IllegalUserStateException',
})

export type IllegalUserStateException = typeof IllegalUserStateExceptionSchema.infer

export const DeactivatingLastSystemUserExceptionSchema = type('unknown').configure({
  ref: 'DeactivatingLastSystemUserException',
})

export type DeactivatingLastSystemUserException =
  typeof DeactivatingLastSystemUserExceptionSchema.infer

export const AuthenticationHeaderTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 8199 || ctx.mustBe('at most 8199 characters'))
  .configure({ ref: 'AuthenticationHeaderType' })

export type AuthenticationHeaderType = typeof AuthenticationHeaderTypeSchema.infer

export const AbortDocumentVersionUploadRequestSchema = type({}).configure({
  ref: 'AbortDocumentVersionUploadRequest',
})

export type AbortDocumentVersionUploadRequest = typeof AbortDocumentVersionUploadRequestSchema.infer

export const ActivateUserRequestSchema = type({}).configure({ ref: 'ActivateUserRequest' })

export type ActivateUserRequest = typeof ActivateUserRequestSchema.infer

export const ActivityNamesFilterTypeSchema = type('string')
  .and(/[\w,]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'ActivityNamesFilterType' })

export type ActivityNamesFilterType = typeof ActivityNamesFilterTypeSchema.infer

export const SharePrincipalListSchema = type(SharePrincipalSchema)
  .array()
  .configure({ ref: 'SharePrincipalList' })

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
})
  .describe('Set of options which defines notification preferences of given action.')
  .configure({ ref: 'NotificationOptions' })

export type NotificationOptions = typeof NotificationOptionsSchema.infer

export const AddResourcePermissionsRequestSchema = type({
  Principals: type(SharePrincipalListSchema).and(
    type('unknown').describe('The users, groups, or organization being granted permission.'),
  ),
  'NotificationOptions?': type(NotificationOptionsSchema).and(
    type('unknown').describe('The notification options.'),
  ),
}).configure({ ref: 'AddResourcePermissionsRequest' })

export type AddResourcePermissionsRequest = typeof AddResourcePermissionsRequestSchema.infer

export const AdditionalResponseFieldsListSchema = type(AdditionalResponseFieldTypeSchema)
  .array()
  .configure({ ref: 'AdditionalResponseFieldsList' })

export type AdditionalResponseFieldsList = typeof AdditionalResponseFieldsListSchema.infer

export const BooleanEnumTypeSchema = type("'TRUE' | 'FALSE'").configure({ ref: 'BooleanEnumType' })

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
}).configure({ ref: 'CreateCommentRequest' })

export type CreateCommentRequest = typeof CreateCommentRequestSchema.infer

export const CreateCustomMetadataRequestSchema = type({
  CustomMetadata: type(CustomMetadataMapSchema).and(
    type('unknown').describe('Custom metadata in the form of name-value pairs.'),
  ),
}).configure({ ref: 'CreateCustomMetadataRequest' })

export type CreateCustomMetadataRequest = typeof CreateCustomMetadataRequestSchema.infer

export const CreateFolderRequestSchema = type({
  'Name?': type(ResourceNameTypeSchema).and(
    type('unknown').describe('The name of the new folder.'),
  ),
  ParentFolderId: type(ResourceIdTypeSchema).and(
    type('unknown').describe('The ID of the parent folder.'),
  ),
}).configure({ ref: 'CreateFolderRequest' })

export type CreateFolderRequest = typeof CreateFolderRequestSchema.infer

export const CreateLabelsRequestSchema = type({
  Labels: type(SharedLabelsSchema).and(
    type('unknown').describe('List of labels to add to the resource.'),
  ),
}).configure({ ref: 'CreateLabelsRequest' })

export type CreateLabelsRequest = typeof CreateLabelsRequestSchema.infer

export const SubscriptionTypeSchema = type("'ALL'").configure({ ref: 'SubscriptionType' })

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
}).configure({ ref: 'CreateNotificationSubscriptionRequest' })

export type CreateNotificationSubscriptionRequest =
  typeof CreateNotificationSubscriptionRequestSchema.infer

export const PasswordTypeSchema = type('string')
  .and(/[\u0020-\u00FF]+/)
  .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
  .configure({ ref: 'PasswordType' })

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
}).configure({ ref: 'CreateUserRequest' })

export type CreateUserRequest = typeof CreateUserRequestSchema.infer

export const CustomMetadataKeyListSchema = type(type(CustomMetadataKeyTypeSchema).array())
  .and(type('unknown[] <= 8'))
  .configure({ ref: 'CustomMetadataKeyList' })

export type CustomMetadataKeyList = typeof CustomMetadataKeyListSchema.infer

export const DeactivateUserRequestSchema = type({}).configure({ ref: 'DeactivateUserRequest' })

export type DeactivateUserRequest = typeof DeactivateUserRequestSchema.infer

export const DeleteCommentRequestSchema = type({}).configure({ ref: 'DeleteCommentRequest' })

export type DeleteCommentRequest = typeof DeleteCommentRequestSchema.infer

export const DeleteCustomMetadataRequestSchema = type({}).configure({
  ref: 'DeleteCustomMetadataRequest',
})

export type DeleteCustomMetadataRequest = typeof DeleteCustomMetadataRequestSchema.infer

export const DeleteDocumentRequestSchema = type({}).configure({ ref: 'DeleteDocumentRequest' })

export type DeleteDocumentRequest = typeof DeleteDocumentRequestSchema.infer

export const DeleteDocumentVersionRequestSchema = type({}).configure({
  ref: 'DeleteDocumentVersionRequest',
})

export type DeleteDocumentVersionRequest = typeof DeleteDocumentVersionRequestSchema.infer

export const DeleteFolderContentsRequestSchema = type({}).configure({
  ref: 'DeleteFolderContentsRequest',
})

export type DeleteFolderContentsRequest = typeof DeleteFolderContentsRequestSchema.infer

export const DeleteFolderRequestSchema = type({}).configure({ ref: 'DeleteFolderRequest' })

export type DeleteFolderRequest = typeof DeleteFolderRequestSchema.infer

export const DeleteLabelsRequestSchema = type({}).configure({ ref: 'DeleteLabelsRequest' })

export type DeleteLabelsRequest = typeof DeleteLabelsRequestSchema.infer

export const DeleteNotificationSubscriptionRequestSchema = type({}).configure({
  ref: 'DeleteNotificationSubscriptionRequest',
})

export type DeleteNotificationSubscriptionRequest =
  typeof DeleteNotificationSubscriptionRequestSchema.infer

export const DeleteUserRequestSchema = type({}).configure({ ref: 'DeleteUserRequest' })

export type DeleteUserRequest = typeof DeleteUserRequestSchema.infer

export const LimitTypeSchema = type('number.integer >= 1 & number.integer <= 999').configure({
  ref: 'LimitType',
})

export type LimitType = typeof LimitTypeSchema.infer

export const DescribeActivitiesRequestSchema = type({}).configure({
  ref: 'DescribeActivitiesRequest',
})

export type DescribeActivitiesRequest = typeof DescribeActivitiesRequestSchema.infer

export const DescribeCommentsRequestSchema = type({}).configure({ ref: 'DescribeCommentsRequest' })

export type DescribeCommentsRequest = typeof DescribeCommentsRequestSchema.infer

export const FieldNamesTypeSchema = type('string')
  .and(/[\w,]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'FieldNamesType' })

export type FieldNamesType = typeof FieldNamesTypeSchema.infer

export const DescribeDocumentVersionsRequestSchema = type({}).configure({
  ref: 'DescribeDocumentVersionsRequest',
})

export type DescribeDocumentVersionsRequest = typeof DescribeDocumentVersionsRequestSchema.infer

export const ResourceSortTypeSchema = type("'DATE' | 'NAME'").configure({ ref: 'ResourceSortType' })

export type ResourceSortType = typeof ResourceSortTypeSchema.infer

export const OrderTypeSchema = type("'ASCENDING' | 'DESCENDING'").configure({ ref: 'OrderType' })

export type OrderType = typeof OrderTypeSchema.infer

export const FolderContentTypeSchema = type("'ALL' | 'DOCUMENT' | 'FOLDER'").configure({
  ref: 'FolderContentType',
})

export type FolderContentType = typeof FolderContentTypeSchema.infer

export const DescribeFolderContentsRequestSchema = type({}).configure({
  ref: 'DescribeFolderContentsRequest',
})

export type DescribeFolderContentsRequest = typeof DescribeFolderContentsRequestSchema.infer

export const SearchQueryTypeSchema = type('string')
  .and(/[\u0020-\uFFFF]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
  .configure({ ref: 'SearchQueryType' })

export type SearchQueryType = typeof SearchQueryTypeSchema.infer

export const PositiveIntegerTypeSchema = type('number.integer >= 1').configure({
  ref: 'PositiveIntegerType',
})

export type PositiveIntegerType = typeof PositiveIntegerTypeSchema.infer

export const DescribeGroupsRequestSchema = type({}).configure({ ref: 'DescribeGroupsRequest' })

export type DescribeGroupsRequest = typeof DescribeGroupsRequestSchema.infer

export const DescribeNotificationSubscriptionsRequestSchema = type({}).configure({
  ref: 'DescribeNotificationSubscriptionsRequest',
})

export type DescribeNotificationSubscriptionsRequest =
  typeof DescribeNotificationSubscriptionsRequestSchema.infer

export const DescribeResourcePermissionsRequestSchema = type({}).configure({
  ref: 'DescribeResourcePermissionsRequest',
})

export type DescribeResourcePermissionsRequest =
  typeof DescribeResourcePermissionsRequestSchema.infer

export const DescribeRootFoldersRequestSchema = type({}).configure({
  ref: 'DescribeRootFoldersRequest',
})

export type DescribeRootFoldersRequest = typeof DescribeRootFoldersRequestSchema.infer

export const UserIdsTypeSchema = type('string')
  .and(/[&\w+-.@, ]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
  .configure({ ref: 'UserIdsType' })

export type UserIdsType = typeof UserIdsTypeSchema.infer

export const UserFilterTypeSchema = type("'ALL' | 'ACTIVE_PENDING'").configure({
  ref: 'UserFilterType',
})

export type UserFilterType = typeof UserFilterTypeSchema.infer

export const UserSortTypeSchema = type(
  "'USER_NAME' | 'FULL_NAME' | 'STORAGE_LIMIT' | 'USER_STATUS' | 'STORAGE_USED'",
).configure({ ref: 'UserSortType' })

export type UserSortType = typeof UserSortTypeSchema.infer

export const DescribeUsersRequestSchema = type({}).configure({ ref: 'DescribeUsersRequest' })

export type DescribeUsersRequest = typeof DescribeUsersRequestSchema.infer

export const DocumentSourceTypeSchema = type("'ORIGINAL' | 'WITH_COMMENTS'").configure({
  ref: 'DocumentSourceType',
})

export type DocumentSourceType = typeof DocumentSourceTypeSchema.infer

export const DocumentThumbnailTypeSchema = type("'SMALL' | 'SMALL_HQ' | 'LARGE'").configure({
  ref: 'DocumentThumbnailType',
})

export type DocumentThumbnailType = typeof DocumentThumbnailTypeSchema.infer

export const DocumentVersionStatusSchema = type("'ACTIVE'").configure({
  ref: 'DocumentVersionStatus',
})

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
})
  .describe('Filters results based on entity metadata.')
  .configure({ ref: 'Filters' })

export type Filters = typeof FiltersSchema.infer

export const GetCurrentUserRequestSchema = type({}).configure({ ref: 'GetCurrentUserRequest' })

export type GetCurrentUserRequest = typeof GetCurrentUserRequestSchema.infer

export const GetDocumentPathRequestSchema = type({}).configure({ ref: 'GetDocumentPathRequest' })

export type GetDocumentPathRequest = typeof GetDocumentPathRequestSchema.infer

export const GetDocumentRequestSchema = type({}).configure({ ref: 'GetDocumentRequest' })

export type GetDocumentRequest = typeof GetDocumentRequestSchema.infer

export const GetDocumentVersionRequestSchema = type({}).configure({
  ref: 'GetDocumentVersionRequest',
})

export type GetDocumentVersionRequest = typeof GetDocumentVersionRequestSchema.infer

export const GetFolderPathRequestSchema = type({}).configure({ ref: 'GetFolderPathRequest' })

export type GetFolderPathRequest = typeof GetFolderPathRequestSchema.infer

export const GetFolderRequestSchema = type({}).configure({ ref: 'GetFolderRequest' })

export type GetFolderRequest = typeof GetFolderRequestSchema.infer

export const ResourceCollectionTypeSchema = type("'SHARED_WITH_ME'").configure({
  ref: 'ResourceCollectionType',
})

export type ResourceCollectionType = typeof ResourceCollectionTypeSchema.infer

export const GetResourcesRequestSchema = type({}).configure({ ref: 'GetResourcesRequest' })

export type GetResourcesRequest = typeof GetResourcesRequestSchema.infer

export const HeaderNameTypeSchema = type('string')
  .and(/[\w-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'HeaderNameType' })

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
}).configure({ ref: 'InitiateDocumentVersionUploadRequest' })

export type InitiateDocumentVersionUploadRequest =
  typeof InitiateDocumentVersionUploadRequestSchema.infer

export const RemoveAllResourcePermissionsRequestSchema = type({}).configure({
  ref: 'RemoveAllResourcePermissionsRequest',
})

export type RemoveAllResourcePermissionsRequest =
  typeof RemoveAllResourcePermissionsRequestSchema.infer

export const RemoveResourcePermissionRequestSchema = type({}).configure({
  ref: 'RemoveResourcePermissionRequest',
})

export type RemoveResourcePermissionRequest = typeof RemoveResourcePermissionRequestSchema.infer

export const RestoreDocumentVersionsRequestSchema = type({}).configure({
  ref: 'RestoreDocumentVersionsRequest',
})

export type RestoreDocumentVersionsRequest = typeof RestoreDocumentVersionsRequestSchema.infer

export const SearchQueryScopeTypeListSchema = type(type(SearchQueryScopeTypeSchema).array())
  .and(type('unknown[] <= 2'))
  .configure({ ref: 'SearchQueryScopeTypeList' })

export type SearchQueryScopeTypeList = typeof SearchQueryScopeTypeListSchema.infer

export const SearchResultSortListSchema = type(type(SearchSortResultSchema).array())
  .and(type('unknown[] <= 1'))
  .configure({ ref: 'SearchResultSortList' })

export type SearchResultSortList = typeof SearchResultSortListSchema.infer

export const SearchResultsLimitTypeSchema = type(
  'number.integer >= 1 & number.integer <= 100',
).configure({ ref: 'SearchResultsLimitType' })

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
}).configure({ ref: 'SearchResourcesRequest' })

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
}).configure({ ref: 'UpdateDocumentRequest' })

export type UpdateDocumentRequest = typeof UpdateDocumentRequestSchema.infer

export const UpdateDocumentVersionRequestSchema = type({
  'VersionStatus?': type(DocumentVersionStatusSchema).and(
    type('unknown').describe('The status of the version.'),
  ),
}).configure({ ref: 'UpdateDocumentVersionRequest' })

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
}).configure({ ref: 'UpdateFolderRequest' })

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
}).configure({ ref: 'UpdateUserRequest' })

export type UpdateUserRequest = typeof UpdateUserRequestSchema.infer

export const XAmzContentSha256ParamsSchema = resolver(type('string'))
export const XAmzDateParamsSchema = resolver(type('string'))
export const XAmzAlgorithmParamsSchema = resolver(type('string'))
export const XAmzCredentialParamsSchema = resolver(type('string'))
export const XAmzSecurityTokenParamsSchema = resolver(type('string'))
export const XAmzSignatureParamsSchema = resolver(type('string'))
export const XAmzSignedHeadersParamsSchema = resolver(type('string'))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
