import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const EntityNotExistsExceptionSchema = z.any()

export type EntityNotExistsException = z.infer<typeof EntityNotExistsExceptionSchema>

export const ProhibitedStateExceptionSchema = z.any()

export type ProhibitedStateException = z.infer<typeof ProhibitedStateExceptionSchema>

export const UnauthorizedOperationExceptionSchema = z.any()

export type UnauthorizedOperationException = z.infer<typeof UnauthorizedOperationExceptionSchema>

export const UnauthorizedResourceAccessExceptionSchema = z.any()

export type UnauthorizedResourceAccessException = z.infer<
  typeof UnauthorizedResourceAccessExceptionSchema
>

export const FailedDependencyExceptionSchema = z.any()

export type FailedDependencyException = z.infer<typeof FailedDependencyExceptionSchema>

export const ServiceUnavailableExceptionSchema = z.any()

export type ServiceUnavailableException = z.infer<typeof ServiceUnavailableExceptionSchema>

export const ConcurrentModificationExceptionSchema = z.any()

export type ConcurrentModificationException = z.infer<typeof ConcurrentModificationExceptionSchema>

export const IdTypeSchema = z
  .string()
  .regex(/[&\w+-.@]+/)
  .min(1)
  .max(256)

export type IdType = z.infer<typeof IdTypeSchema>

export const UsernameTypeSchema = z
  .string()
  .regex(/[\w\-+.]+(@[a-zA-Z0-9.\-]+\.[a-zA-Z]+)?/)
  .min(1)
  .max(256)

export type UsernameType = z.infer<typeof UsernameTypeSchema>

export const EmailAddressTypeSchema = z
  .string()
  .regex(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/)
  .min(1)
  .max(256)

export type EmailAddressType = z.infer<typeof EmailAddressTypeSchema>

export const UserAttributeValueTypeSchema = z.string().min(1).max(64)

export type UserAttributeValueType = z.infer<typeof UserAttributeValueTypeSchema>

export const ResourceIdTypeSchema = z
  .string()
  .regex(/[\w+-.@]+/)
  .min(1)
  .max(128)

export type ResourceIdType = z.infer<typeof ResourceIdTypeSchema>

export const UserStatusTypeSchema = z.enum(['ACTIVE', 'INACTIVE', 'PENDING'])

export type UserStatusType = z.infer<typeof UserStatusTypeSchema>

export const UserTypeSchema = z.enum([
  'USER',
  'ADMIN',
  'POWERUSER',
  'MINIMALUSER',
  'WORKSPACESUSER',
])

export type UserType = z.infer<typeof UserTypeSchema>

export const TimestampTypeSchema = z.iso.datetime({ offset: true })

export type TimestampType = z.infer<typeof TimestampTypeSchema>

export const TimeZoneIdTypeSchema = z.string().min(1).max(256)

export type TimeZoneIdType = z.infer<typeof TimeZoneIdTypeSchema>

export const LocaleTypeSchema = z.enum([
  'en',
  'fr',
  'ko',
  'de',
  'es',
  'ja',
  'ru',
  'zh_CN',
  'zh_TW',
  'pt_BR',
  'default',
])

export type LocaleType = z.infer<typeof LocaleTypeSchema>

export const SizeTypeSchema = z.int()

export type SizeType = z.infer<typeof SizeTypeSchema>

export const PositiveSizeTypeSchema = z.int().min(0)

export type PositiveSizeType = z.infer<typeof PositiveSizeTypeSchema>

export const StorageTypeSchema = z.enum(['UNLIMITED', 'QUOTA'])

export type StorageType = z.infer<typeof StorageTypeSchema>

export const StorageRuleTypeSchema = z
  .object({
    StorageAllocatedInBytes: z
      .intersection(
        PositiveSizeTypeSchema,
        z.any().meta({ description: 'The amount of storage allocated, in bytes.' }),
      )
      .exactOptional(),
    StorageType: z
      .intersection(StorageTypeSchema, z.any().meta({ description: 'The type of storage.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes the storage for a user.' })

export type StorageRuleType = z.infer<typeof StorageRuleTypeSchema>

export const UserStorageMetadataSchema = z
  .object({
    StorageUtilizedInBytes: z
      .intersection(
        SizeTypeSchema,
        z.any().meta({ description: 'The amount of storage used, in bytes.' }),
      )
      .exactOptional(),
    StorageRule: z
      .intersection(StorageRuleTypeSchema, z.any().meta({ description: 'The storage for a user.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes the storage for a user.' })

export type UserStorageMetadata = z.infer<typeof UserStorageMetadataSchema>

export const UserSchema = z
  .object({
    Id: z
      .intersection(IdTypeSchema, z.any().meta({ description: 'The ID of the user.' }))
      .exactOptional(),
    Username: z
      .intersection(
        UsernameTypeSchema,
        z.any().meta({ description: 'The login name of the user.' }),
      )
      .exactOptional(),
    EmailAddress: z
      .intersection(
        EmailAddressTypeSchema,
        z.any().meta({ description: 'The email address of the user.' }),
      )
      .exactOptional(),
    GivenName: z
      .intersection(
        UserAttributeValueTypeSchema,
        z.any().meta({ description: 'The given name of the user.' }),
      )
      .exactOptional(),
    Surname: z
      .intersection(
        UserAttributeValueTypeSchema,
        z.any().meta({ description: 'The surname of the user.' }),
      )
      .exactOptional(),
    OrganizationId: z
      .intersection(IdTypeSchema, z.any().meta({ description: 'The ID of the organization.' }))
      .exactOptional(),
    RootFolderId: z
      .intersection(
        ResourceIdTypeSchema,
        z.any().meta({ description: 'The ID of the root folder.' }),
      )
      .exactOptional(),
    RecycleBinFolderId: z
      .intersection(
        ResourceIdTypeSchema,
        z.any().meta({ description: 'The ID of the recycle bin folder.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(UserStatusTypeSchema, z.any().meta({ description: 'The status of the user.' }))
      .exactOptional(),
    Type: z
      .intersection(UserTypeSchema, z.any().meta({ description: 'The type of user.' }))
      .exactOptional(),
    CreatedTimestamp: z
      .intersection(
        TimestampTypeSchema,
        z.any().meta({ description: 'The time when the user was created.' }),
      )
      .exactOptional(),
    ModifiedTimestamp: z
      .intersection(
        TimestampTypeSchema,
        z.any().meta({ description: 'The time when the user was modified.' }),
      )
      .exactOptional(),
    TimeZoneId: z
      .intersection(
        TimeZoneIdTypeSchema,
        z.any().meta({ description: 'The time zone ID of the user.' }),
      )
      .exactOptional(),
    Locale: z
      .intersection(LocaleTypeSchema, z.any().meta({ description: 'The locale of the user.' }))
      .exactOptional(),
    Storage: z
      .intersection(
        UserStorageMetadataSchema,
        z.any().meta({ description: 'The storage for the user.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a user.' })

export type User = z.infer<typeof UserSchema>

export const ActivateUserResponseSchema = z.object({
  User: z
    .intersection(UserSchema, z.any().meta({ description: 'The user information.' }))
    .exactOptional(),
})

export type ActivateUserResponse = z.infer<typeof ActivateUserResponseSchema>

export const RoleTypeSchema = z.enum(['VIEWER', 'CONTRIBUTOR', 'OWNER', 'COOWNER'])

export type RoleType = z.infer<typeof RoleTypeSchema>

export const ShareStatusTypeSchema = z.enum(['SUCCESS', 'FAILURE'])

export type ShareStatusType = z.infer<typeof ShareStatusTypeSchema>

export const MessageTypeSchema = z.string().min(0).max(2048)

export type MessageType = z.infer<typeof MessageTypeSchema>

export const ShareResultSchema = z
  .object({
    PrincipalId: z
      .intersection(IdTypeSchema, z.any().meta({ description: 'The ID of the principal.' }))
      .exactOptional(),
    InviteePrincipalId: z
      .intersection(IdTypeSchema, z.any().meta({ description: 'The ID of the invited user.' }))
      .exactOptional(),
    Role: z
      .intersection(RoleTypeSchema, z.any().meta({ description: 'The role.' }))
      .exactOptional(),
    Status: z
      .intersection(ShareStatusTypeSchema, z.any().meta({ description: 'The status.' }))
      .exactOptional(),
    ShareId: z
      .intersection(
        ResourceIdTypeSchema,
        z.any().meta({ description: 'The ID of the resource that was shared.' }),
      )
      .exactOptional(),
    StatusMessage: z
      .intersection(MessageTypeSchema, z.any().meta({ description: 'The status message.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes the share results of a resource.' })

export type ShareResult = z.infer<typeof ShareResultSchema>

export const ShareResultsListSchema = z.array(ShareResultSchema)

export type ShareResultsList = z.infer<typeof ShareResultsListSchema>

export const AddResourcePermissionsResponseSchema = z.object({
  ShareResults: z
    .intersection(ShareResultsListSchema, z.any().meta({ description: 'The share results.' }))
    .exactOptional(),
})

export type AddResourcePermissionsResponse = z.infer<typeof AddResourcePermissionsResponseSchema>

export const PrincipalTypeSchema = z.enum(['USER', 'GROUP', 'INVITE', 'ANONYMOUS', 'ORGANIZATION'])

export type PrincipalType = z.infer<typeof PrincipalTypeSchema>

export const SharePrincipalSchema = z
  .object({
    Id: z.intersection(IdTypeSchema, z.any().meta({ description: 'The ID of the recipient.' })),
    Type: z.intersection(
      PrincipalTypeSchema,
      z.any().meta({ description: 'The type of the recipient.' }),
    ),
    Role: z.intersection(
      RoleTypeSchema,
      z.any().meta({ description: 'The role of the recipient.' }),
    ),
  })
  .meta({ description: 'Describes the recipient type and ID, if available.' })

export type SharePrincipal = z.infer<typeof SharePrincipalSchema>

export const BooleanTypeSchema = z.boolean()

export type BooleanType = z.infer<typeof BooleanTypeSchema>

export const CommentIdTypeSchema = z
  .string()
  .regex(/[\w+-.@]+/)
  .min(1)
  .max(128)

export type CommentIdType = z.infer<typeof CommentIdTypeSchema>

export const CommentTextTypeSchema = z.string().min(1).max(2048)

export type CommentTextType = z.infer<typeof CommentTextTypeSchema>

export const CommentStatusTypeSchema = z.enum(['DRAFT', 'PUBLISHED', 'DELETED'])

export type CommentStatusType = z.infer<typeof CommentStatusTypeSchema>

export const CommentVisibilityTypeSchema = z.enum(['PUBLIC', 'PRIVATE'])

export type CommentVisibilityType = z.infer<typeof CommentVisibilityTypeSchema>

export const CommentSchema = z
  .object({
    CommentId: z.intersection(
      CommentIdTypeSchema,
      z.any().meta({ description: 'The ID of the comment.' }),
    ),
    ParentId: z
      .intersection(
        CommentIdTypeSchema,
        z.any().meta({ description: 'The ID of the parent comment.' }),
      )
      .exactOptional(),
    ThreadId: z
      .intersection(
        CommentIdTypeSchema,
        z.any().meta({ description: 'The ID of the root comment in the thread.' }),
      )
      .exactOptional(),
    Text: z
      .intersection(
        CommentTextTypeSchema,
        z.any().meta({ description: 'The text of the comment.' }),
      )
      .exactOptional(),
    Contributor: z
      .intersection(
        UserSchema,
        z.any().meta({ description: 'The details of the user who made the comment.' }),
      )
      .exactOptional(),
    CreatedTimestamp: z
      .intersection(
        TimestampTypeSchema,
        z.any().meta({ description: 'The time that the comment was created.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        CommentStatusTypeSchema,
        z.any().meta({ description: 'The status of the comment.' }),
      )
      .exactOptional(),
    Visibility: z
      .intersection(
        CommentVisibilityTypeSchema,
        z
          .any()
          .meta({
            description:
              'The visibility of the comment. Options are either PRIVATE, where the comment is visible only to the comment author and document owner and co-owners, or PUBLIC, where the comment is visible to document owners, co-owners, and contributors.',
          }),
      )
      .exactOptional(),
    RecipientId: z
      .intersection(
        IdTypeSchema,
        z
          .any()
          .meta({
            description:
              "If the comment is a reply to another user's comment, this field contains the user ID of the user being replied to.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a comment.' })

export type Comment = z.infer<typeof CommentSchema>

export const CreateCommentResponseSchema = z.object({
  Comment: z
    .intersection(
      CommentSchema,
      z.any().meta({ description: 'The comment that has been created.' }),
    )
    .exactOptional(),
})

export type CreateCommentResponse = z.infer<typeof CreateCommentResponseSchema>

export const DocumentLockedForCommentsExceptionSchema = z.any()

export type DocumentLockedForCommentsException = z.infer<
  typeof DocumentLockedForCommentsExceptionSchema
>

export const InvalidCommentOperationExceptionSchema = z.any()

export type InvalidCommentOperationException = z.infer<
  typeof InvalidCommentOperationExceptionSchema
>

export const CreateCustomMetadataResponseSchema = z.object({})

export type CreateCustomMetadataResponse = z.infer<typeof CreateCustomMetadataResponseSchema>

export const CustomMetadataValueTypeSchema = z
  .string()
  .regex(/[a-zA-Z0-9._+-\/=][a-zA-Z0-9 ._+-\/=]*/)
  .min(1)
  .max(256)

export type CustomMetadataValueType = z.infer<typeof CustomMetadataValueTypeSchema>

export const CustomMetadataLimitExceededExceptionSchema = z.any()

export type CustomMetadataLimitExceededException = z.infer<
  typeof CustomMetadataLimitExceededExceptionSchema
>

export const ResourceNameTypeSchema = z
  .string()
  .regex(/[\u0020-\u202D\u202F-\uFFFF]+/)
  .min(1)
  .max(255)

export type ResourceNameType = z.infer<typeof ResourceNameTypeSchema>

export const ResourceStateTypeSchema = z.enum(['ACTIVE', 'RESTORING', 'RECYCLING', 'RECYCLED'])

export type ResourceStateType = z.infer<typeof ResourceStateTypeSchema>

export const HashTypeSchema = z
  .string()
  .regex(/[&\w+-.@]+/)
  .min(0)
  .max(128)

export type HashType = z.infer<typeof HashTypeSchema>

export const SharedLabelSchema = z
  .string()
  .regex(/[a-zA-Z0-9._+-\/=][a-zA-Z0-9 ._+-\/=]*/)
  .min(1)
  .max(32)

export type SharedLabel = z.infer<typeof SharedLabelSchema>

export const SharedLabelsSchema = z.array(SharedLabelSchema).max(20)

export type SharedLabels = z.infer<typeof SharedLabelsSchema>

export const FolderMetadataSchema = z
  .object({
    Id: z
      .intersection(ResourceIdTypeSchema, z.any().meta({ description: 'The ID of the folder.' }))
      .exactOptional(),
    Name: z
      .intersection(
        ResourceNameTypeSchema,
        z.any().meta({ description: 'The name of the folder.' }),
      )
      .exactOptional(),
    CreatorId: z
      .intersection(IdTypeSchema, z.any().meta({ description: 'The ID of the creator.' }))
      .exactOptional(),
    ParentFolderId: z
      .intersection(
        ResourceIdTypeSchema,
        z.any().meta({ description: 'The ID of the parent folder.' }),
      )
      .exactOptional(),
    CreatedTimestamp: z
      .intersection(
        TimestampTypeSchema,
        z.any().meta({ description: 'The time when the folder was created.' }),
      )
      .exactOptional(),
    ModifiedTimestamp: z
      .intersection(
        TimestampTypeSchema,
        z.any().meta({ description: 'The time when the folder was updated.' }),
      )
      .exactOptional(),
    ResourceState: z
      .intersection(
        ResourceStateTypeSchema,
        z.any().meta({ description: 'The resource state of the folder.' }),
      )
      .exactOptional(),
    Signature: z
      .intersection(
        HashTypeSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier created from the subfolders and documents of the folder.',
          }),
      )
      .exactOptional(),
    Labels: z
      .intersection(
        SharedLabelsSchema,
        z.any().meta({ description: 'List of labels on the folder.' }),
      )
      .exactOptional(),
    Size: z
      .intersection(
        SizeTypeSchema,
        z.any().meta({ description: 'The size of the folder metadata.' }),
      )
      .exactOptional(),
    LatestVersionSize: z
      .intersection(
        SizeTypeSchema,
        z.any().meta({ description: 'The size of the latest version of the folder metadata.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a folder.' })

export type FolderMetadata = z.infer<typeof FolderMetadataSchema>

export const CreateFolderResponseSchema = z.object({
  Metadata: z
    .intersection(
      FolderMetadataSchema,
      z.any().meta({ description: 'The metadata of the folder.' }),
    )
    .exactOptional(),
})

export type CreateFolderResponse = z.infer<typeof CreateFolderResponseSchema>

export const EntityAlreadyExistsExceptionSchema = z.any()

export type EntityAlreadyExistsException = z.infer<typeof EntityAlreadyExistsExceptionSchema>

export const ConflictingOperationExceptionSchema = z.any()

export type ConflictingOperationException = z.infer<typeof ConflictingOperationExceptionSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const CreateLabelsResponseSchema = z.object({})

export type CreateLabelsResponse = z.infer<typeof CreateLabelsResponseSchema>

export const TooManyLabelsExceptionSchema = z.any()

export type TooManyLabelsException = z.infer<typeof TooManyLabelsExceptionSchema>

export const SubscriptionEndPointTypeSchema = z.string().min(1).max(256)

export type SubscriptionEndPointType = z.infer<typeof SubscriptionEndPointTypeSchema>

export const SubscriptionProtocolTypeSchema = z.enum(['HTTPS', 'SQS'])

export type SubscriptionProtocolType = z.infer<typeof SubscriptionProtocolTypeSchema>

export const SubscriptionSchema = z
  .object({
    SubscriptionId: z
      .intersection(IdTypeSchema, z.any().meta({ description: 'The ID of the subscription.' }))
      .exactOptional(),
    EndPoint: z
      .intersection(
        SubscriptionEndPointTypeSchema,
        z.any().meta({ description: 'The endpoint of the subscription.' }),
      )
      .exactOptional(),
    Protocol: z
      .intersection(
        SubscriptionProtocolTypeSchema,
        z.any().meta({ description: 'The protocol of the subscription.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a subscription.' })

export type Subscription = z.infer<typeof SubscriptionSchema>

export const CreateNotificationSubscriptionResponseSchema = z.object({
  Subscription: z
    .intersection(SubscriptionSchema, z.any().meta({ description: 'The subscription.' }))
    .exactOptional(),
})

export type CreateNotificationSubscriptionResponse = z.infer<
  typeof CreateNotificationSubscriptionResponseSchema
>

export const TooManySubscriptionsExceptionSchema = z.any()

export type TooManySubscriptionsException = z.infer<typeof TooManySubscriptionsExceptionSchema>

export const InvalidArgumentExceptionSchema = z.any()

export type InvalidArgumentException = z.infer<typeof InvalidArgumentExceptionSchema>

export const CreateUserResponseSchema = z.object({
  User: z
    .intersection(UserSchema, z.any().meta({ description: 'The user information.' }))
    .exactOptional(),
})

export type CreateUserResponse = z.infer<typeof CreateUserResponseSchema>

export const DeleteCustomMetadataResponseSchema = z.object({})

export type DeleteCustomMetadataResponse = z.infer<typeof DeleteCustomMetadataResponseSchema>

export const CustomMetadataKeyTypeSchema = z
  .string()
  .regex(/[a-zA-Z0-9._+-\/=][a-zA-Z0-9 ._+-\/=]*/)
  .min(1)
  .max(56)

export type CustomMetadataKeyType = z.infer<typeof CustomMetadataKeyTypeSchema>

export const InvalidOperationExceptionSchema = z.any()

export type InvalidOperationException = z.infer<typeof InvalidOperationExceptionSchema>

export const DeleteLabelsResponseSchema = z.object({})

export type DeleteLabelsResponse = z.infer<typeof DeleteLabelsResponseSchema>

export const ActivityTypeSchema = z.enum([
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
])

export type ActivityType = z.infer<typeof ActivityTypeSchema>

export const UserMetadataSchema = z
  .object({
    Id: z
      .intersection(IdTypeSchema, z.any().meta({ description: 'The ID of the user.' }))
      .exactOptional(),
    Username: z
      .intersection(UsernameTypeSchema, z.any().meta({ description: 'The name of the user.' }))
      .exactOptional(),
    GivenName: z
      .intersection(
        UserAttributeValueTypeSchema,
        z.any().meta({ description: 'The given name of the user before a rename operation.' }),
      )
      .exactOptional(),
    Surname: z
      .intersection(
        UserAttributeValueTypeSchema,
        z.any().meta({ description: 'The surname of the user.' }),
      )
      .exactOptional(),
    EmailAddress: z
      .intersection(
        EmailAddressTypeSchema,
        z.any().meta({ description: 'The email address of the user.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the metadata of the user.' })

export type UserMetadata = z.infer<typeof UserMetadataSchema>

export const UserMetadataListSchema = z.array(UserMetadataSchema)

export type UserMetadataList = z.infer<typeof UserMetadataListSchema>

export const GroupNameTypeSchema = z.string()

export type GroupNameType = z.infer<typeof GroupNameTypeSchema>

export const GroupMetadataSchema = z
  .object({
    Id: z
      .intersection(IdTypeSchema, z.any().meta({ description: 'The ID of the user group.' }))
      .exactOptional(),
    Name: z
      .intersection(GroupNameTypeSchema, z.any().meta({ description: 'The name of the group.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes the metadata of a user group.' })

export type GroupMetadata = z.infer<typeof GroupMetadataSchema>

export const GroupMetadataListSchema = z.array(GroupMetadataSchema)

export type GroupMetadataList = z.infer<typeof GroupMetadataListSchema>

export const ParticipantsSchema = z
  .object({
    Users: z
      .intersection(UserMetadataListSchema, z.any().meta({ description: 'The list of users.' }))
      .exactOptional(),
    Groups: z
      .intersection(
        GroupMetadataListSchema,
        z.any().meta({ description: 'The list of user groups.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the users or user groups.' })

export type Participants = z.infer<typeof ParticipantsSchema>

export const ResourceTypeSchema = z.enum(['FOLDER', 'DOCUMENT'])

export type ResourceType = z.infer<typeof ResourceTypeSchema>

export const DocumentVersionIdTypeSchema = z
  .string()
  .regex(/[\w+-.@]+/)
  .min(1)
  .max(128)

export type DocumentVersionIdType = z.infer<typeof DocumentVersionIdTypeSchema>

export const ResourceMetadataSchema = z
  .object({
    Type: z
      .intersection(ResourceTypeSchema, z.any().meta({ description: 'The type of resource.' }))
      .exactOptional(),
    Name: z
      .intersection(
        ResourceNameTypeSchema,
        z.any().meta({ description: 'The name of the resource.' }),
      )
      .exactOptional(),
    OriginalName: z
      .intersection(
        ResourceNameTypeSchema,
        z
          .any()
          .meta({ description: 'The original name of the resource before a rename operation.' }),
      )
      .exactOptional(),
    Id: z
      .intersection(ResourceIdTypeSchema, z.any().meta({ description: 'The ID of the resource.' }))
      .exactOptional(),
    VersionId: z
      .intersection(
        DocumentVersionIdTypeSchema,
        z
          .any()
          .meta({
            description:
              'The version ID of the resource. This is an optional field and is filled for action on document version.',
          }),
      )
      .exactOptional(),
    Owner: z
      .intersection(UserMetadataSchema, z.any().meta({ description: 'The owner of the resource.' }))
      .exactOptional(),
    ParentId: z
      .intersection(
        ResourceIdTypeSchema,
        z.any().meta({ description: 'The parent ID of the resource before a rename operation.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the metadata of a resource.' })

export type ResourceMetadata = z.infer<typeof ResourceMetadataSchema>

export const CommentMetadataSchema = z
  .object({
    CommentId: z
      .intersection(CommentIdTypeSchema, z.any().meta({ description: 'The ID of the comment.' }))
      .exactOptional(),
    Contributor: z
      .intersection(UserSchema, z.any().meta({ description: 'The user who made the comment.' }))
      .exactOptional(),
    CreatedTimestamp: z
      .intersection(
        TimestampTypeSchema,
        z.any().meta({ description: 'The timestamp that the comment was created.' }),
      )
      .exactOptional(),
    CommentStatus: z
      .intersection(
        CommentStatusTypeSchema,
        z.any().meta({ description: 'The status of the comment.' }),
      )
      .exactOptional(),
    RecipientId: z
      .intersection(
        IdTypeSchema,
        z.any().meta({ description: 'The ID of the user being replied to.' }),
      )
      .exactOptional(),
    ContributorId: z
      .intersection(
        IdTypeSchema,
        z.any().meta({ description: 'The ID of the user who made the comment.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the metadata of a comment.' })

export type CommentMetadata = z.infer<typeof CommentMetadataSchema>

export const ActivitySchema = z
  .object({
    Type: z
      .intersection(ActivityTypeSchema, z.any().meta({ description: 'The activity type.' }))
      .exactOptional(),
    TimeStamp: z
      .intersection(
        TimestampTypeSchema,
        z.any().meta({ description: 'The timestamp when the action was performed.' }),
      )
      .exactOptional(),
    IsIndirectActivity: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether an activity is indirect or direct. An indirect activity results from a direct activity performed on a parent resource. For example, sharing a parent folder (the direct activity) shares all of the subfolders and documents within the parent folder (the indirect activity).',
          }),
      )
      .exactOptional(),
    OrganizationId: z
      .intersection(IdTypeSchema, z.any().meta({ description: 'The ID of the organization.' }))
      .exactOptional(),
    Initiator: z
      .intersection(
        UserMetadataSchema,
        z.any().meta({ description: 'The user who performed the action.' }),
      )
      .exactOptional(),
    Participants: z
      .intersection(
        ParticipantsSchema,
        z
          .any()
          .meta({
            description:
              'The list of users or groups impacted by this action. This is an optional field and is filled for the following sharing activities: DOCUMENT_SHARED, DOCUMENT_SHARED, DOCUMENT_UNSHARED, FOLDER_SHARED, FOLDER_UNSHARED.',
          }),
      )
      .exactOptional(),
    ResourceMetadata: z
      .intersection(
        ResourceMetadataSchema,
        z.any().meta({ description: 'The metadata of the resource involved in the user action.' }),
      )
      .exactOptional(),
    OriginalParent: z
      .intersection(
        ResourceMetadataSchema,
        z
          .any()
          .meta({
            description:
              'The original parent of the resource. This is an optional field and is filled for move activities.',
          }),
      )
      .exactOptional(),
    CommentMetadata: z
      .intersection(
        CommentMetadataSchema,
        z
          .any()
          .meta({
            description:
              'Metadata of the commenting activity. This is an optional field and is filled for commenting activities.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the activity information.' })

export type Activity = z.infer<typeof ActivitySchema>

export const UserActivitiesSchema = z.array(ActivitySchema)

export type UserActivities = z.infer<typeof UserActivitiesSchema>

export const SearchMarkerTypeSchema = z
  .string()
  .regex(/[\u0000-\u00FF]+/)
  .min(1)
  .max(12288)

export type SearchMarkerType = z.infer<typeof SearchMarkerTypeSchema>

export const DescribeActivitiesResponseSchema = z.object({
  UserActivities: z
    .intersection(
      UserActivitiesSchema,
      z
        .any()
        .meta({ description: 'The list of activities for the specified user and time period.' }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      SearchMarkerTypeSchema,
      z.any().meta({ description: 'The marker for the next set of results.' }),
    )
    .exactOptional(),
})

export type DescribeActivitiesResponse = z.infer<typeof DescribeActivitiesResponseSchema>

export const CommentListSchema = z.array(CommentSchema)

export type CommentList = z.infer<typeof CommentListSchema>

export const MarkerTypeSchema = z
  .string()
  .regex(/[\u0000-\u00FF]+/)
  .min(1)
  .max(2048)

export type MarkerType = z.infer<typeof MarkerTypeSchema>

export const DescribeCommentsResponseSchema = z.object({
  Comments: z
    .intersection(
      CommentListSchema,
      z.any().meta({ description: 'The list of comments for the specified document version.' }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      MarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'The marker for the next set of results. This marker was received from a previous call.',
        }),
    )
    .exactOptional(),
})

export type DescribeCommentsResponse = z.infer<typeof DescribeCommentsResponseSchema>

export const DocumentContentTypeSchema = z.string().min(1).max(128)

export type DocumentContentType = z.infer<typeof DocumentContentTypeSchema>

export const DocumentStatusTypeSchema = z.enum(['INITIALIZED', 'ACTIVE'])

export type DocumentStatusType = z.infer<typeof DocumentStatusTypeSchema>

export const UrlTypeSchema = z.string().min(1).max(1024)

export type UrlType = z.infer<typeof UrlTypeSchema>

export const DocumentThumbnailUrlMapSchema = z.record(z.string(), UrlTypeSchema)

export type DocumentThumbnailUrlMap = z.infer<typeof DocumentThumbnailUrlMapSchema>

export const DocumentSourceUrlMapSchema = z.record(z.string(), UrlTypeSchema)

export type DocumentSourceUrlMap = z.infer<typeof DocumentSourceUrlMapSchema>

export const DocumentVersionMetadataSchema = z
  .object({
    Id: z
      .intersection(
        DocumentVersionIdTypeSchema,
        z.any().meta({ description: 'The ID of the version.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        ResourceNameTypeSchema,
        z.any().meta({ description: 'The name of the version.' }),
      )
      .exactOptional(),
    ContentType: z
      .intersection(
        DocumentContentTypeSchema,
        z.any().meta({ description: 'The content type of the document.' }),
      )
      .exactOptional(),
    Size: z
      .intersection(
        SizeTypeSchema,
        z.any().meta({ description: 'The size of the document, in bytes.' }),
      )
      .exactOptional(),
    Signature: z
      .intersection(HashTypeSchema, z.any().meta({ description: 'The signature of the document.' }))
      .exactOptional(),
    Status: z
      .intersection(
        DocumentStatusTypeSchema,
        z.any().meta({ description: 'The status of the document.' }),
      )
      .exactOptional(),
    CreatedTimestamp: z
      .intersection(
        TimestampTypeSchema,
        z.any().meta({ description: 'The timestamp when the document was first uploaded.' }),
      )
      .exactOptional(),
    ModifiedTimestamp: z
      .intersection(
        TimestampTypeSchema,
        z.any().meta({ description: 'The timestamp when the document was last uploaded.' }),
      )
      .exactOptional(),
    ContentCreatedTimestamp: z
      .intersection(
        TimestampTypeSchema,
        z
          .any()
          .meta({
            description: 'The timestamp when the content of the document was originally created.',
          }),
      )
      .exactOptional(),
    ContentModifiedTimestamp: z
      .intersection(
        TimestampTypeSchema,
        z
          .any()
          .meta({ description: 'The timestamp when the content of the document was modified.' }),
      )
      .exactOptional(),
    CreatorId: z
      .intersection(IdTypeSchema, z.any().meta({ description: 'The ID of the creator.' }))
      .exactOptional(),
    Thumbnail: z
      .intersection(
        DocumentThumbnailUrlMapSchema,
        z.any().meta({ description: 'The thumbnail of the document.' }),
      )
      .exactOptional(),
    Source: z
      .intersection(
        DocumentSourceUrlMapSchema,
        z.any().meta({ description: 'The source of the document.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a version of a document.' })

export type DocumentVersionMetadata = z.infer<typeof DocumentVersionMetadataSchema>

export const DocumentVersionMetadataListSchema = z.array(DocumentVersionMetadataSchema)

export type DocumentVersionMetadataList = z.infer<typeof DocumentVersionMetadataListSchema>

export const PageMarkerTypeSchema = z.string().min(1).max(2048)

export type PageMarkerType = z.infer<typeof PageMarkerTypeSchema>

export const DescribeDocumentVersionsResponseSchema = z.object({
  DocumentVersions: z
    .intersection(
      DocumentVersionMetadataListSchema,
      z.any().meta({ description: 'The document versions.' }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      PageMarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
        }),
    )
    .exactOptional(),
})

export type DescribeDocumentVersionsResponse = z.infer<
  typeof DescribeDocumentVersionsResponseSchema
>

export const InvalidPasswordExceptionSchema = z.any()

export type InvalidPasswordException = z.infer<typeof InvalidPasswordExceptionSchema>

export const FolderMetadataListSchema = z.array(FolderMetadataSchema)

export type FolderMetadataList = z.infer<typeof FolderMetadataListSchema>

export const DocumentMetadataSchema = z
  .object({
    Id: z
      .intersection(ResourceIdTypeSchema, z.any().meta({ description: 'The ID of the document.' }))
      .exactOptional(),
    CreatorId: z
      .intersection(IdTypeSchema, z.any().meta({ description: 'The ID of the creator.' }))
      .exactOptional(),
    ParentFolderId: z
      .intersection(
        ResourceIdTypeSchema,
        z.any().meta({ description: 'The ID of the parent folder.' }),
      )
      .exactOptional(),
    CreatedTimestamp: z
      .intersection(
        TimestampTypeSchema,
        z.any().meta({ description: 'The time when the document was created.' }),
      )
      .exactOptional(),
    ModifiedTimestamp: z
      .intersection(
        TimestampTypeSchema,
        z.any().meta({ description: 'The time when the document was updated.' }),
      )
      .exactOptional(),
    LatestVersionMetadata: z
      .intersection(
        DocumentVersionMetadataSchema,
        z.any().meta({ description: 'The latest version of the document.' }),
      )
      .exactOptional(),
    ResourceState: z
      .intersection(ResourceStateTypeSchema, z.any().meta({ description: 'The resource state.' }))
      .exactOptional(),
    Labels: z
      .intersection(
        SharedLabelsSchema,
        z.any().meta({ description: 'List of labels on the document.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the document.' })

export type DocumentMetadata = z.infer<typeof DocumentMetadataSchema>

export const DocumentMetadataListSchema = z.array(DocumentMetadataSchema)

export type DocumentMetadataList = z.infer<typeof DocumentMetadataListSchema>

export const DescribeFolderContentsResponseSchema = z.object({
  Folders: z
    .intersection(
      FolderMetadataListSchema,
      z.any().meta({ description: 'The subfolders in the specified folder.' }),
    )
    .exactOptional(),
  Documents: z
    .intersection(
      DocumentMetadataListSchema,
      z.any().meta({ description: 'The documents in the specified folder.' }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      PageMarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
        }),
    )
    .exactOptional(),
})

export type DescribeFolderContentsResponse = z.infer<typeof DescribeFolderContentsResponseSchema>

export const DescribeGroupsResponseSchema = z.object({
  Groups: z
    .intersection(GroupMetadataListSchema, z.any().meta({ description: 'The list of groups.' }))
    .exactOptional(),
  Marker: z
    .intersection(
      MarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
        }),
    )
    .exactOptional(),
})

export type DescribeGroupsResponse = z.infer<typeof DescribeGroupsResponseSchema>

export const SubscriptionListSchema = z.array(SubscriptionSchema).max(256)

export type SubscriptionList = z.infer<typeof SubscriptionListSchema>

export const DescribeNotificationSubscriptionsResponseSchema = z.object({
  Subscriptions: z
    .intersection(SubscriptionListSchema, z.any().meta({ description: 'The subscriptions.' }))
    .exactOptional(),
  Marker: z
    .intersection(
      PageMarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
        }),
    )
    .exactOptional(),
})

export type DescribeNotificationSubscriptionsResponse = z.infer<
  typeof DescribeNotificationSubscriptionsResponseSchema
>

export const RolePermissionTypeSchema = z.enum(['DIRECT', 'INHERITED'])

export type RolePermissionType = z.infer<typeof RolePermissionTypeSchema>

export const PermissionInfoSchema = z
  .object({
    Role: z
      .intersection(RoleTypeSchema, z.any().meta({ description: 'The role of the user.' }))
      .exactOptional(),
    Type: z
      .intersection(
        RolePermissionTypeSchema,
        z.any().meta({ description: 'The type of permissions.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the permissions.' })

export type PermissionInfo = z.infer<typeof PermissionInfoSchema>

export const PermissionInfoListSchema = z.array(PermissionInfoSchema)

export type PermissionInfoList = z.infer<typeof PermissionInfoListSchema>

export const PrincipalSchema = z
  .object({
    Id: z
      .intersection(IdTypeSchema, z.any().meta({ description: 'The ID of the resource.' }))
      .exactOptional(),
    Type: z
      .intersection(PrincipalTypeSchema, z.any().meta({ description: 'The type of resource.' }))
      .exactOptional(),
    Roles: z
      .intersection(
        PermissionInfoListSchema,
        z.any().meta({ description: 'The permission information for the resource.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a resource.' })

export type Principal = z.infer<typeof PrincipalSchema>

export const PrincipalListSchema = z.array(PrincipalSchema)

export type PrincipalList = z.infer<typeof PrincipalListSchema>

export const DescribeResourcePermissionsResponseSchema = z.object({
  Principals: z
    .intersection(PrincipalListSchema, z.any().meta({ description: 'The principals.' }))
    .exactOptional(),
  Marker: z
    .intersection(
      PageMarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
        }),
    )
    .exactOptional(),
})

export type DescribeResourcePermissionsResponse = z.infer<
  typeof DescribeResourcePermissionsResponseSchema
>

export const DescribeRootFoldersResponseSchema = z.object({
  Folders: z
    .intersection(
      FolderMetadataListSchema,
      z.any().meta({ description: "The user's special folders." }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      PageMarkerTypeSchema,
      z.any().meta({ description: 'The marker for the next set of results.' }),
    )
    .exactOptional(),
})

export type DescribeRootFoldersResponse = z.infer<typeof DescribeRootFoldersResponseSchema>

export const OrganizationUserListSchema = z.array(UserSchema)

export type OrganizationUserList = z.infer<typeof OrganizationUserListSchema>

export const DescribeUsersResponseSchema = z.object({
  Users: z
    .intersection(OrganizationUserListSchema, z.any().meta({ description: 'The users.' }))
    .exactOptional(),
  TotalNumberOfUsers: z
    .intersection(
      SizeTypeSchema,
      z
        .any()
        .meta({
          description: 'The total number of users included in the results.',
          deprecated: true,
        }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      PageMarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
        }),
    )
    .exactOptional(),
})

export type DescribeUsersResponse = z.infer<typeof DescribeUsersResponseSchema>

export const RequestedEntityTooLargeExceptionSchema = z.any()

export type RequestedEntityTooLargeException = z.infer<
  typeof RequestedEntityTooLargeExceptionSchema
>

export const GetCurrentUserResponseSchema = z.object({
  User: z
    .intersection(UserSchema, z.any().meta({ description: 'Metadata of the user.' }))
    .exactOptional(),
})

export type GetCurrentUserResponse = z.infer<typeof GetCurrentUserResponseSchema>

export const CustomMetadataMapSchema = z.record(z.string(), CustomMetadataValueTypeSchema)

export type CustomMetadataMap = z.infer<typeof CustomMetadataMapSchema>

export const GetDocumentResponseSchema = z.object({
  Metadata: z
    .intersection(
      DocumentMetadataSchema,
      z.any().meta({ description: 'The metadata details of the document.' }),
    )
    .exactOptional(),
  CustomMetadata: z
    .intersection(
      CustomMetadataMapSchema,
      z.any().meta({ description: 'The custom metadata on the document.' }),
    )
    .exactOptional(),
})

export type GetDocumentResponse = z.infer<typeof GetDocumentResponseSchema>

export const ResourcePathComponentSchema = z
  .object({
    Id: z
      .intersection(IdTypeSchema, z.any().meta({ description: 'The ID of the resource path.' }))
      .exactOptional(),
    Name: z
      .intersection(
        ResourceNameTypeSchema,
        z.any().meta({ description: 'The name of the resource path.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the resource path.' })

export type ResourcePathComponent = z.infer<typeof ResourcePathComponentSchema>

export const ResourcePathComponentListSchema = z.array(ResourcePathComponentSchema)

export type ResourcePathComponentList = z.infer<typeof ResourcePathComponentListSchema>

export const ResourcePathSchema = z
  .object({
    Components: z
      .intersection(
        ResourcePathComponentListSchema,
        z.any().meta({ description: 'The components of the resource path.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the path information of a resource.' })

export type ResourcePath = z.infer<typeof ResourcePathSchema>

export const GetDocumentPathResponseSchema = z.object({
  Path: z
    .intersection(ResourcePathSchema, z.any().meta({ description: 'The path information.' }))
    .exactOptional(),
})

export type GetDocumentPathResponse = z.infer<typeof GetDocumentPathResponseSchema>

export const GetDocumentVersionResponseSchema = z.object({
  Metadata: z
    .intersection(
      DocumentVersionMetadataSchema,
      z.any().meta({ description: 'The version metadata.' }),
    )
    .exactOptional(),
  CustomMetadata: z
    .intersection(
      CustomMetadataMapSchema,
      z.any().meta({ description: 'The custom metadata on the document version.' }),
    )
    .exactOptional(),
})

export type GetDocumentVersionResponse = z.infer<typeof GetDocumentVersionResponseSchema>

export const GetFolderResponseSchema = z.object({
  Metadata: z
    .intersection(
      FolderMetadataSchema,
      z.any().meta({ description: 'The metadata of the folder.' }),
    )
    .exactOptional(),
  CustomMetadata: z
    .intersection(
      CustomMetadataMapSchema,
      z.any().meta({ description: 'The custom metadata on the folder.' }),
    )
    .exactOptional(),
})

export type GetFolderResponse = z.infer<typeof GetFolderResponseSchema>

export const GetFolderPathResponseSchema = z.object({
  Path: z
    .intersection(ResourcePathSchema, z.any().meta({ description: 'The path information.' }))
    .exactOptional(),
})

export type GetFolderPathResponse = z.infer<typeof GetFolderPathResponseSchema>

export const GetResourcesResponseSchema = z.object({
  Folders: z
    .intersection(
      FolderMetadataListSchema,
      z.any().meta({ description: 'The folders in the specified folder.' }),
    )
    .exactOptional(),
  Documents: z
    .intersection(
      DocumentMetadataListSchema,
      z.any().meta({ description: 'The documents in the specified collection.' }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      PageMarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
        }),
    )
    .exactOptional(),
})

export type GetResourcesResponse = z.infer<typeof GetResourcesResponseSchema>

export const HeaderValueTypeSchema = z.string().min(1).max(1024)

export type HeaderValueType = z.infer<typeof HeaderValueTypeSchema>

export const SignedHeaderMapSchema = z.record(z.string(), HeaderValueTypeSchema)

export type SignedHeaderMap = z.infer<typeof SignedHeaderMapSchema>

export const UploadMetadataSchema = z
  .object({
    UploadUrl: z
      .intersection(UrlTypeSchema, z.any().meta({ description: 'The URL of the upload.' }))
      .exactOptional(),
    SignedHeaders: z
      .intersection(SignedHeaderMapSchema, z.any().meta({ description: 'The signed headers.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes the upload.' })

export type UploadMetadata = z.infer<typeof UploadMetadataSchema>

export const InitiateDocumentVersionUploadResponseSchema = z.object({
  Metadata: z
    .intersection(DocumentMetadataSchema, z.any().meta({ description: 'The document metadata.' }))
    .exactOptional(),
  UploadMetadata: z
    .intersection(UploadMetadataSchema, z.any().meta({ description: 'The upload metadata.' }))
    .exactOptional(),
})

export type InitiateDocumentVersionUploadResponse = z.infer<
  typeof InitiateDocumentVersionUploadResponseSchema
>

export const StorageLimitExceededExceptionSchema = z.any()

export type StorageLimitExceededException = z.infer<typeof StorageLimitExceededExceptionSchema>

export const StorageLimitWillExceedExceptionSchema = z.any()

export type StorageLimitWillExceedException = z.infer<typeof StorageLimitWillExceedExceptionSchema>

export const DraftUploadOutOfSyncExceptionSchema = z.any()

export type DraftUploadOutOfSyncException = z.infer<typeof DraftUploadOutOfSyncExceptionSchema>

export const ResourceAlreadyCheckedOutExceptionSchema = z.any()

export type ResourceAlreadyCheckedOutException = z.infer<
  typeof ResourceAlreadyCheckedOutExceptionSchema
>

export const ResponseItemTypeSchema = z.enum(['DOCUMENT', 'FOLDER', 'COMMENT', 'DOCUMENT_VERSION'])

export type ResponseItemType = z.infer<typeof ResponseItemTypeSchema>

export const ResponseItemWebUrlSchema = z
  .string()
  .regex(/[\u0020-\uFFFF]+/)
  .min(1)
  .max(512)

export type ResponseItemWebUrl = z.infer<typeof ResponseItemWebUrlSchema>

export const ResponseItemSchema = z
  .object({
    ResourceType: z
      .intersection(
        ResponseItemTypeSchema,
        z.any().meta({ description: 'The type of item being returned.' }),
      )
      .exactOptional(),
    WebUrl: z
      .intersection(
        ResponseItemWebUrlSchema,
        z.any().meta({ description: 'The webUrl of the item being returned.' }),
      )
      .exactOptional(),
    DocumentMetadata: z
      .intersection(
        DocumentMetadataSchema,
        z.any().meta({ description: 'The document that matches the query.' }),
      )
      .exactOptional(),
    FolderMetadata: z
      .intersection(
        FolderMetadataSchema,
        z.any().meta({ description: 'The folder that matches the query.' }),
      )
      .exactOptional(),
    CommentMetadata: z
      .intersection(
        CommentMetadataSchema,
        z.any().meta({ description: 'The comment that matches the query.' }),
      )
      .exactOptional(),
    DocumentVersionMetadata: z
      .intersection(
        DocumentVersionMetadataSchema,
        z.any().meta({ description: 'The document version that matches the metadata.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'List of Documents, Folders, Comments, and Document Versions matching the query.',
  })

export type ResponseItem = z.infer<typeof ResponseItemSchema>

export const ResponseItemsListSchema = z.array(ResponseItemSchema).max(100)

export type ResponseItemsList = z.infer<typeof ResponseItemsListSchema>

export const NextMarkerTypeSchema = z.string().regex(/[\d]+/).min(1).max(2048)

export type NextMarkerType = z.infer<typeof NextMarkerTypeSchema>

export const SearchResourcesResponseSchema = z.object({
  Items: z
    .intersection(
      ResponseItemsListSchema,
      z
        .any()
        .meta({
          description:
            'List of Documents, Folders, Comments, and Document Versions matching the query.',
        }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      NextMarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
        }),
    )
    .exactOptional(),
})

export type SearchResourcesResponse = z.infer<typeof SearchResourcesResponseSchema>

export const SearchQueryScopeTypeSchema = z.enum(['NAME', 'CONTENT'])

export type SearchQueryScopeType = z.infer<typeof SearchQueryScopeTypeSchema>

export const AdditionalResponseFieldTypeSchema = z.literal('WEBURL')

export type AdditionalResponseFieldType = z.infer<typeof AdditionalResponseFieldTypeSchema>

export const LanguageCodeTypeSchema = z.enum([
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
])

export type LanguageCodeType = z.infer<typeof LanguageCodeTypeSchema>

export const TextLocaleTypeListSchema = z.array(LanguageCodeTypeSchema).max(1)

export type TextLocaleTypeList = z.infer<typeof TextLocaleTypeListSchema>

export const ContentCategoryTypeSchema = z.enum([
  'IMAGE',
  'DOCUMENT',
  'PDF',
  'SPREADSHEET',
  'PRESENTATION',
  'AUDIO',
  'VIDEO',
  'SOURCE_CODE',
  'OTHER',
])

export type ContentCategoryType = z.infer<typeof ContentCategoryTypeSchema>

export const SearchContentCategoryTypeListSchema = z.array(ContentCategoryTypeSchema).max(9)

export type SearchContentCategoryTypeList = z.infer<typeof SearchContentCategoryTypeListSchema>

export const SearchResourceTypeSchema = z.enum([
  'FOLDER',
  'DOCUMENT',
  'COMMENT',
  'DOCUMENT_VERSION',
])

export type SearchResourceType = z.infer<typeof SearchResourceTypeSchema>

export const SearchResourceTypeListSchema = z.array(SearchResourceTypeSchema).max(4)

export type SearchResourceTypeList = z.infer<typeof SearchResourceTypeListSchema>

export const SearchLabelSchema = z.string().min(1).max(128)

export type SearchLabel = z.infer<typeof SearchLabelSchema>

export const SearchLabelListSchema = z.array(SearchLabelSchema).max(10)

export type SearchLabelList = z.infer<typeof SearchLabelListSchema>

export const PrincipalRoleTypeSchema = z.enum(['VIEWER', 'CONTRIBUTOR', 'OWNER', 'COOWNER'])

export type PrincipalRoleType = z.infer<typeof PrincipalRoleTypeSchema>

export const SearchPrincipalRoleListSchema = z.array(PrincipalRoleTypeSchema).max(4)

export type SearchPrincipalRoleList = z.infer<typeof SearchPrincipalRoleListSchema>

export const SearchPrincipalTypeSchema = z
  .object({
    Id: z.intersection(IdTypeSchema, z.any().meta({ description: 'UserIds or GroupIds.' })),
    Roles: z
      .intersection(
        SearchPrincipalRoleListSchema,
        z.any().meta({ description: 'The Role of a User or Group.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Filter based on UserIds or GroupIds.' })

export type SearchPrincipalType = z.infer<typeof SearchPrincipalTypeSchema>

export const SearchPrincipalTypeListSchema = z.array(SearchPrincipalTypeSchema).max(10)

export type SearchPrincipalTypeList = z.infer<typeof SearchPrincipalTypeListSchema>

export const SearchAncestorIdSchema = z.string().min(1).max(128)

export type SearchAncestorId = z.infer<typeof SearchAncestorIdSchema>

export const SearchAncestorIdListSchema = z.array(SearchAncestorIdSchema).max(10)

export type SearchAncestorIdList = z.infer<typeof SearchAncestorIdListSchema>

export const SearchCollectionTypeSchema = z.enum(['OWNED', 'SHARED_WITH_ME'])

export type SearchCollectionType = z.infer<typeof SearchCollectionTypeSchema>

export const SearchCollectionTypeListSchema = z.array(SearchCollectionTypeSchema).max(2)

export type SearchCollectionTypeList = z.infer<typeof SearchCollectionTypeListSchema>

export const LongTypeSchema = z.int()

export type LongType = z.infer<typeof LongTypeSchema>

export const LongRangeTypeSchema = z
  .object({
    StartValue: z
      .intersection(
        LongTypeSchema,
        z.any().meta({ description: 'The size start range (in bytes).' }),
      )
      .exactOptional(),
    EndValue: z
      .intersection(LongTypeSchema, z.any().meta({ description: 'The size end range (in bytes).' }))
      .exactOptional(),
  })
  .meta({ description: 'Filter based on size (in bytes).' })

export type LongRangeType = z.infer<typeof LongRangeTypeSchema>

export const DateRangeTypeSchema = z
  .object({
    StartValue: z
      .intersection(
        TimestampTypeSchema,
        z.any().meta({ description: 'Timestamp range start value (in epochs)' }),
      )
      .exactOptional(),
    EndValue: z
      .intersection(
        TimestampTypeSchema,
        z.any().meta({ description: 'Timestamp range end value (in epochs).' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Filters results based on timestamp range (in epochs).' })

export type DateRangeType = z.infer<typeof DateRangeTypeSchema>

export const OrderByFieldTypeSchema = z.enum([
  'RELEVANCE',
  'NAME',
  'SIZE',
  'CREATED_TIMESTAMP',
  'MODIFIED_TIMESTAMP',
])

export type OrderByFieldType = z.infer<typeof OrderByFieldTypeSchema>

export const SortOrderSchema = z.enum(['ASC', 'DESC'])

export type SortOrder = z.infer<typeof SortOrderSchema>

export const SearchSortResultSchema = z
  .object({
    Field: z
      .intersection(
        OrderByFieldTypeSchema,
        z.any().meta({ description: 'Sort search results based on this field name.' }),
      )
      .exactOptional(),
    Order: z
      .intersection(SortOrderSchema, z.any().meta({ description: 'Sort direction.' }))
      .exactOptional(),
  })
  .meta({ description: 'The result of the sort operation.' })

export type SearchSortResult = z.infer<typeof SearchSortResultSchema>

export const UpdateUserResponseSchema = z.object({
  User: z
    .intersection(UserSchema, z.any().meta({ description: 'The user information.' }))
    .exactOptional(),
})

export type UpdateUserResponse = z.infer<typeof UpdateUserResponseSchema>

export const IllegalUserStateExceptionSchema = z.any()

export type IllegalUserStateException = z.infer<typeof IllegalUserStateExceptionSchema>

export const DeactivatingLastSystemUserExceptionSchema = z.any()

export type DeactivatingLastSystemUserException = z.infer<
  typeof DeactivatingLastSystemUserExceptionSchema
>

export const AuthenticationHeaderTypeSchema = z.string().min(1).max(8199)

export type AuthenticationHeaderType = z.infer<typeof AuthenticationHeaderTypeSchema>

export const AbortDocumentVersionUploadRequestSchema = z.object({})

export type AbortDocumentVersionUploadRequest = z.infer<
  typeof AbortDocumentVersionUploadRequestSchema
>

export const ActivateUserRequestSchema = z.object({})

export type ActivateUserRequest = z.infer<typeof ActivateUserRequestSchema>

export const ActivityNamesFilterTypeSchema = z
  .string()
  .regex(/[\w,]+/)
  .min(1)
  .max(1024)

export type ActivityNamesFilterType = z.infer<typeof ActivityNamesFilterTypeSchema>

export const SharePrincipalListSchema = z.array(SharePrincipalSchema)

export type SharePrincipalList = z.infer<typeof SharePrincipalListSchema>

export const NotificationOptionsSchema = z
  .object({
    SendEmail: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'Boolean value to indicate an email notification should be sent to the recipients.',
          }),
      )
      .exactOptional(),
    EmailMessage: z
      .intersection(
        MessageTypeSchema,
        z.any().meta({ description: 'Text value to be included in the email body.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Set of options which defines notification preferences of given action.' })

export type NotificationOptions = z.infer<typeof NotificationOptionsSchema>

export const AddResourcePermissionsRequestSchema = z.object({
  Principals: z.intersection(
    SharePrincipalListSchema,
    z.any().meta({ description: 'The users, groups, or organization being granted permission.' }),
  ),
  NotificationOptions: z
    .intersection(
      NotificationOptionsSchema,
      z.any().meta({ description: 'The notification options.' }),
    )
    .exactOptional(),
})

export type AddResourcePermissionsRequest = z.infer<typeof AddResourcePermissionsRequestSchema>

export const AdditionalResponseFieldsListSchema = z.array(AdditionalResponseFieldTypeSchema)

export type AdditionalResponseFieldsList = z.infer<typeof AdditionalResponseFieldsListSchema>

export const BooleanEnumTypeSchema = z.enum(['TRUE', 'FALSE'])

export type BooleanEnumType = z.infer<typeof BooleanEnumTypeSchema>

export const CreateCommentRequestSchema = z.object({
  ParentId: z
    .intersection(
      CommentIdTypeSchema,
      z.any().meta({ description: 'The ID of the parent comment.' }),
    )
    .exactOptional(),
  ThreadId: z
    .intersection(
      CommentIdTypeSchema,
      z.any().meta({ description: 'The ID of the root comment in the thread.' }),
    )
    .exactOptional(),
  Text: z.intersection(
    CommentTextTypeSchema,
    z.any().meta({ description: 'The text of the comment.' }),
  ),
  Visibility: z
    .intersection(
      CommentVisibilityTypeSchema,
      z
        .any()
        .meta({
          description:
            'The visibility of the comment. Options are either PRIVATE, where the comment is visible only to the comment author and document owner and co-owners, or PUBLIC, where the comment is visible to document owners, co-owners, and contributors.',
        }),
    )
    .exactOptional(),
  NotifyCollaborators: z
    .intersection(
      BooleanTypeSchema,
      z
        .any()
        .meta({
          description:
            'Set this parameter to TRUE to send an email out to the document collaborators after the comment is created.',
        }),
    )
    .exactOptional(),
})

export type CreateCommentRequest = z.infer<typeof CreateCommentRequestSchema>

export const CreateCustomMetadataRequestSchema = z.object({
  CustomMetadata: z.intersection(
    CustomMetadataMapSchema,
    z.any().meta({ description: 'Custom metadata in the form of name-value pairs.' }),
  ),
})

export type CreateCustomMetadataRequest = z.infer<typeof CreateCustomMetadataRequestSchema>

export const CreateFolderRequestSchema = z.object({
  Name: z
    .intersection(
      ResourceNameTypeSchema,
      z.any().meta({ description: 'The name of the new folder.' }),
    )
    .exactOptional(),
  ParentFolderId: z.intersection(
    ResourceIdTypeSchema,
    z.any().meta({ description: 'The ID of the parent folder.' }),
  ),
})

export type CreateFolderRequest = z.infer<typeof CreateFolderRequestSchema>

export const CreateLabelsRequestSchema = z.object({
  Labels: z.intersection(
    SharedLabelsSchema,
    z.any().meta({ description: 'List of labels to add to the resource.' }),
  ),
})

export type CreateLabelsRequest = z.infer<typeof CreateLabelsRequestSchema>

export const SubscriptionTypeSchema = z.literal('ALL')

export type SubscriptionType = z.infer<typeof SubscriptionTypeSchema>

export const CreateNotificationSubscriptionRequestSchema = z.object({
  Endpoint: z.intersection(
    SubscriptionEndPointTypeSchema,
    z
      .any()
      .meta({
        description:
          'The endpoint to receive the notifications. If the protocol is HTTPS, the endpoint is a URL that begins with <code>https</code>.',
      }),
  ),
  Protocol: z.intersection(
    SubscriptionProtocolTypeSchema,
    z
      .any()
      .meta({
        description:
          'The protocol to use. The supported value is https, which delivers JSON-encoded messages using HTTPS POST.',
      }),
  ),
  SubscriptionType: z.intersection(
    SubscriptionTypeSchema,
    z.any().meta({ description: 'The notification type.' }),
  ),
})

export type CreateNotificationSubscriptionRequest = z.infer<
  typeof CreateNotificationSubscriptionRequestSchema
>

export const PasswordTypeSchema = z
  .string()
  .regex(/[\u0020-\u00FF]+/)
  .min(4)
  .max(32)

export type PasswordType = z.infer<typeof PasswordTypeSchema>

export const CreateUserRequestSchema = z.object({
  OrganizationId: z
    .intersection(IdTypeSchema, z.any().meta({ description: 'The ID of the organization.' }))
    .exactOptional(),
  Username: z.intersection(
    UsernameTypeSchema,
    z.any().meta({ description: 'The login name of the user.' }),
  ),
  EmailAddress: z
    .intersection(
      EmailAddressTypeSchema,
      z.any().meta({ description: 'The email address of the user.' }),
    )
    .exactOptional(),
  GivenName: z.intersection(
    UserAttributeValueTypeSchema,
    z.any().meta({ description: 'The given name of the user.' }),
  ),
  Surname: z.intersection(
    UserAttributeValueTypeSchema,
    z.any().meta({ description: 'The surname of the user.' }),
  ),
  Password: z.intersection(
    PasswordTypeSchema,
    z.any().meta({ description: 'The password of the user.' }),
  ),
  TimeZoneId: z
    .intersection(
      TimeZoneIdTypeSchema,
      z.any().meta({ description: 'The time zone ID of the user.' }),
    )
    .exactOptional(),
  StorageRule: z
    .intersection(
      StorageRuleTypeSchema,
      z.any().meta({ description: 'The amount of storage for the user.' }),
    )
    .exactOptional(),
})

export type CreateUserRequest = z.infer<typeof CreateUserRequestSchema>

export const CustomMetadataKeyListSchema = z.array(CustomMetadataKeyTypeSchema).max(8)

export type CustomMetadataKeyList = z.infer<typeof CustomMetadataKeyListSchema>

export const DeactivateUserRequestSchema = z.object({})

export type DeactivateUserRequest = z.infer<typeof DeactivateUserRequestSchema>

export const DeleteCommentRequestSchema = z.object({})

export type DeleteCommentRequest = z.infer<typeof DeleteCommentRequestSchema>

export const DeleteCustomMetadataRequestSchema = z.object({})

export type DeleteCustomMetadataRequest = z.infer<typeof DeleteCustomMetadataRequestSchema>

export const DeleteDocumentRequestSchema = z.object({})

export type DeleteDocumentRequest = z.infer<typeof DeleteDocumentRequestSchema>

export const DeleteDocumentVersionRequestSchema = z.object({})

export type DeleteDocumentVersionRequest = z.infer<typeof DeleteDocumentVersionRequestSchema>

export const DeleteFolderContentsRequestSchema = z.object({})

export type DeleteFolderContentsRequest = z.infer<typeof DeleteFolderContentsRequestSchema>

export const DeleteFolderRequestSchema = z.object({})

export type DeleteFolderRequest = z.infer<typeof DeleteFolderRequestSchema>

export const DeleteLabelsRequestSchema = z.object({})

export type DeleteLabelsRequest = z.infer<typeof DeleteLabelsRequestSchema>

export const DeleteNotificationSubscriptionRequestSchema = z.object({})

export type DeleteNotificationSubscriptionRequest = z.infer<
  typeof DeleteNotificationSubscriptionRequestSchema
>

export const DeleteUserRequestSchema = z.object({})

export type DeleteUserRequest = z.infer<typeof DeleteUserRequestSchema>

export const LimitTypeSchema = z.int().min(1).max(999)

export type LimitType = z.infer<typeof LimitTypeSchema>

export const DescribeActivitiesRequestSchema = z.object({})

export type DescribeActivitiesRequest = z.infer<typeof DescribeActivitiesRequestSchema>

export const DescribeCommentsRequestSchema = z.object({})

export type DescribeCommentsRequest = z.infer<typeof DescribeCommentsRequestSchema>

export const FieldNamesTypeSchema = z
  .string()
  .regex(/[\w,]+/)
  .min(1)
  .max(256)

export type FieldNamesType = z.infer<typeof FieldNamesTypeSchema>

export const DescribeDocumentVersionsRequestSchema = z.object({})

export type DescribeDocumentVersionsRequest = z.infer<typeof DescribeDocumentVersionsRequestSchema>

export const ResourceSortTypeSchema = z.enum(['DATE', 'NAME'])

export type ResourceSortType = z.infer<typeof ResourceSortTypeSchema>

export const OrderTypeSchema = z.enum(['ASCENDING', 'DESCENDING'])

export type OrderType = z.infer<typeof OrderTypeSchema>

export const FolderContentTypeSchema = z.enum(['ALL', 'DOCUMENT', 'FOLDER'])

export type FolderContentType = z.infer<typeof FolderContentTypeSchema>

export const DescribeFolderContentsRequestSchema = z.object({})

export type DescribeFolderContentsRequest = z.infer<typeof DescribeFolderContentsRequestSchema>

export const SearchQueryTypeSchema = z
  .string()
  .regex(/[\u0020-\uFFFF]+/)
  .min(1)
  .max(512)

export type SearchQueryType = z.infer<typeof SearchQueryTypeSchema>

export const PositiveIntegerTypeSchema = z.int().min(1)

export type PositiveIntegerType = z.infer<typeof PositiveIntegerTypeSchema>

export const DescribeGroupsRequestSchema = z.object({})

export type DescribeGroupsRequest = z.infer<typeof DescribeGroupsRequestSchema>

export const DescribeNotificationSubscriptionsRequestSchema = z.object({})

export type DescribeNotificationSubscriptionsRequest = z.infer<
  typeof DescribeNotificationSubscriptionsRequestSchema
>

export const DescribeResourcePermissionsRequestSchema = z.object({})

export type DescribeResourcePermissionsRequest = z.infer<
  typeof DescribeResourcePermissionsRequestSchema
>

export const DescribeRootFoldersRequestSchema = z.object({})

export type DescribeRootFoldersRequest = z.infer<typeof DescribeRootFoldersRequestSchema>

export const UserIdsTypeSchema = z
  .string()
  .regex(/[&\w+-.@, ]+/)
  .min(1)
  .max(2000)

export type UserIdsType = z.infer<typeof UserIdsTypeSchema>

export const UserFilterTypeSchema = z.enum(['ALL', 'ACTIVE_PENDING'])

export type UserFilterType = z.infer<typeof UserFilterTypeSchema>

export const UserSortTypeSchema = z.enum([
  'USER_NAME',
  'FULL_NAME',
  'STORAGE_LIMIT',
  'USER_STATUS',
  'STORAGE_USED',
])

export type UserSortType = z.infer<typeof UserSortTypeSchema>

export const DescribeUsersRequestSchema = z.object({})

export type DescribeUsersRequest = z.infer<typeof DescribeUsersRequestSchema>

export const DocumentSourceTypeSchema = z.enum(['ORIGINAL', 'WITH_COMMENTS'])

export type DocumentSourceType = z.infer<typeof DocumentSourceTypeSchema>

export const DocumentThumbnailTypeSchema = z.enum(['SMALL', 'SMALL_HQ', 'LARGE'])

export type DocumentThumbnailType = z.infer<typeof DocumentThumbnailTypeSchema>

export const DocumentVersionStatusSchema = z.literal('ACTIVE')

export type DocumentVersionStatus = z.infer<typeof DocumentVersionStatusSchema>

export const FiltersSchema = z
  .object({
    TextLocales: z
      .intersection(
        TextLocaleTypeListSchema,
        z.any().meta({ description: 'Filters by the locale of the content or comment.' }),
      )
      .exactOptional(),
    ContentCategories: z
      .intersection(
        SearchContentCategoryTypeListSchema,
        z.any().meta({ description: 'Filters by content category.' }),
      )
      .exactOptional(),
    ResourceTypes: z
      .intersection(
        SearchResourceTypeListSchema,
        z.any().meta({ description: 'Filters based on entity type.' }),
      )
      .exactOptional(),
    Labels: z
      .intersection(
        SearchLabelListSchema,
        z.any().meta({ description: 'Filter by labels using exact match.' }),
      )
      .exactOptional(),
    Principals: z
      .intersection(
        SearchPrincipalTypeListSchema,
        z.any().meta({ description: 'Filter based on UserIds or GroupIds.' }),
      )
      .exactOptional(),
    AncestorIds: z
      .intersection(
        SearchAncestorIdListSchema,
        z.any().meta({ description: 'Filter based on resource’s path.' }),
      )
      .exactOptional(),
    SearchCollectionTypes: z
      .intersection(
        SearchCollectionTypeListSchema,
        z.any().meta({ description: 'Filter based on file groupings.' }),
      )
      .exactOptional(),
    SizeRange: z
      .intersection(
        LongRangeTypeSchema,
        z.any().meta({ description: 'Filter based on size (in bytes).' }),
      )
      .exactOptional(),
    CreatedRange: z
      .intersection(
        DateRangeTypeSchema,
        z.any().meta({ description: 'Filter based on resource’s creation timestamp.' }),
      )
      .exactOptional(),
    ModifiedRange: z
      .intersection(
        DateRangeTypeSchema,
        z.any().meta({ description: 'Filter based on resource’s modified timestamp.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Filters results based on entity metadata.' })

export type Filters = z.infer<typeof FiltersSchema>

export const GetCurrentUserRequestSchema = z.object({})

export type GetCurrentUserRequest = z.infer<typeof GetCurrentUserRequestSchema>

export const GetDocumentPathRequestSchema = z.object({})

export type GetDocumentPathRequest = z.infer<typeof GetDocumentPathRequestSchema>

export const GetDocumentRequestSchema = z.object({})

export type GetDocumentRequest = z.infer<typeof GetDocumentRequestSchema>

export const GetDocumentVersionRequestSchema = z.object({})

export type GetDocumentVersionRequest = z.infer<typeof GetDocumentVersionRequestSchema>

export const GetFolderPathRequestSchema = z.object({})

export type GetFolderPathRequest = z.infer<typeof GetFolderPathRequestSchema>

export const GetFolderRequestSchema = z.object({})

export type GetFolderRequest = z.infer<typeof GetFolderRequestSchema>

export const ResourceCollectionTypeSchema = z.literal('SHARED_WITH_ME')

export type ResourceCollectionType = z.infer<typeof ResourceCollectionTypeSchema>

export const GetResourcesRequestSchema = z.object({})

export type GetResourcesRequest = z.infer<typeof GetResourcesRequestSchema>

export const HeaderNameTypeSchema = z
  .string()
  .regex(/[\w-]+/)
  .min(1)
  .max(256)

export type HeaderNameType = z.infer<typeof HeaderNameTypeSchema>

export const InitiateDocumentVersionUploadRequestSchema = z.object({
  Id: z
    .intersection(ResourceIdTypeSchema, z.any().meta({ description: 'The ID of the document.' }))
    .exactOptional(),
  Name: z
    .intersection(
      ResourceNameTypeSchema,
      z.any().meta({ description: 'The name of the document.' }),
    )
    .exactOptional(),
  ContentCreatedTimestamp: z
    .intersection(
      TimestampTypeSchema,
      z
        .any()
        .meta({
          description: 'The timestamp when the content of the document was originally created.',
        }),
    )
    .exactOptional(),
  ContentModifiedTimestamp: z
    .intersection(
      TimestampTypeSchema,
      z.any().meta({ description: 'The timestamp when the content of the document was modified.' }),
    )
    .exactOptional(),
  ContentType: z
    .intersection(
      DocumentContentTypeSchema,
      z.any().meta({ description: 'The content type of the document.' }),
    )
    .exactOptional(),
  DocumentSizeInBytes: z
    .intersection(
      SizeTypeSchema,
      z.any().meta({ description: 'The size of the document, in bytes.' }),
    )
    .exactOptional(),
  ParentFolderId: z
    .intersection(
      ResourceIdTypeSchema,
      z.any().meta({ description: 'The ID of the parent folder.' }),
    )
    .exactOptional(),
})

export type InitiateDocumentVersionUploadRequest = z.infer<
  typeof InitiateDocumentVersionUploadRequestSchema
>

export const RemoveAllResourcePermissionsRequestSchema = z.object({})

export type RemoveAllResourcePermissionsRequest = z.infer<
  typeof RemoveAllResourcePermissionsRequestSchema
>

export const RemoveResourcePermissionRequestSchema = z.object({})

export type RemoveResourcePermissionRequest = z.infer<typeof RemoveResourcePermissionRequestSchema>

export const RestoreDocumentVersionsRequestSchema = z.object({})

export type RestoreDocumentVersionsRequest = z.infer<typeof RestoreDocumentVersionsRequestSchema>

export const SearchQueryScopeTypeListSchema = z.array(SearchQueryScopeTypeSchema).max(2)

export type SearchQueryScopeTypeList = z.infer<typeof SearchQueryScopeTypeListSchema>

export const SearchResultSortListSchema = z.array(SearchSortResultSchema).max(1)

export type SearchResultSortList = z.infer<typeof SearchResultSortListSchema>

export const SearchResultsLimitTypeSchema = z.int().min(1).max(100)

export type SearchResultsLimitType = z.infer<typeof SearchResultsLimitTypeSchema>

export const SearchResourcesRequestSchema = z.object({
  QueryText: z
    .intersection(
      SearchQueryTypeSchema,
      z
        .any()
        .meta({
          description:
            'The String to search for. Searches across different text fields based on request parameters. Use double quotes around the query string for exact phrase matches.',
        }),
    )
    .exactOptional(),
  QueryScopes: z
    .intersection(
      SearchQueryScopeTypeListSchema,
      z
        .any()
        .meta({
          description:
            'Filter based on the text field type. A Folder has only a name and no content. A Comment has only content and no name. A Document or Document Version has a name and content',
        }),
    )
    .exactOptional(),
  OrganizationId: z
    .intersection(
      IdTypeSchema,
      z
        .any()
        .meta({
          description:
            'Filters based on the resource owner OrgId. This is a mandatory parameter when using Admin SigV4 credentials.',
        }),
    )
    .exactOptional(),
  AdditionalResponseFields: z
    .intersection(
      AdditionalResponseFieldsListSchema,
      z
        .any()
        .meta({
          description:
            'A list of attributes to include in the response. Used to request fields that are not normally returned in a standard response.',
        }),
    )
    .exactOptional(),
  Filters: z
    .intersection(
      FiltersSchema,
      z.any().meta({ description: 'Filters results based on entity metadata.' }),
    )
    .exactOptional(),
  OrderBy: z
    .intersection(
      SearchResultSortListSchema,
      z.any().meta({ description: 'Order by results in one or more categories.' }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      SearchResultsLimitTypeSchema,
      z.any().meta({ description: 'Max results count per page.' }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      NextMarkerTypeSchema,
      z.any().meta({ description: 'The marker for the next set of results.' }),
    )
    .exactOptional(),
})

export type SearchResourcesRequest = z.infer<typeof SearchResourcesRequestSchema>

export const UpdateDocumentRequestSchema = z.object({
  Name: z
    .intersection(
      ResourceNameTypeSchema,
      z.any().meta({ description: 'The name of the document.' }),
    )
    .exactOptional(),
  ParentFolderId: z
    .intersection(
      ResourceIdTypeSchema,
      z.any().meta({ description: 'The ID of the parent folder.' }),
    )
    .exactOptional(),
  ResourceState: z
    .intersection(
      ResourceStateTypeSchema,
      z
        .any()
        .meta({
          description:
            'The resource state of the document. Only ACTIVE and RECYCLED are supported.',
        }),
    )
    .exactOptional(),
})

export type UpdateDocumentRequest = z.infer<typeof UpdateDocumentRequestSchema>

export const UpdateDocumentVersionRequestSchema = z.object({
  VersionStatus: z
    .intersection(
      DocumentVersionStatusSchema,
      z.any().meta({ description: 'The status of the version.' }),
    )
    .exactOptional(),
})

export type UpdateDocumentVersionRequest = z.infer<typeof UpdateDocumentVersionRequestSchema>

export const UpdateFolderRequestSchema = z.object({
  Name: z
    .intersection(ResourceNameTypeSchema, z.any().meta({ description: 'The name of the folder.' }))
    .exactOptional(),
  ParentFolderId: z
    .intersection(
      ResourceIdTypeSchema,
      z.any().meta({ description: 'The ID of the parent folder.' }),
    )
    .exactOptional(),
  ResourceState: z
    .intersection(
      ResourceStateTypeSchema,
      z
        .any()
        .meta({
          description:
            'The resource state of the folder. Only ACTIVE and RECYCLED are accepted values from the API.',
        }),
    )
    .exactOptional(),
})

export type UpdateFolderRequest = z.infer<typeof UpdateFolderRequestSchema>

export const UpdateUserRequestSchema = z.object({
  GivenName: z
    .intersection(
      UserAttributeValueTypeSchema,
      z.any().meta({ description: 'The given name of the user.' }),
    )
    .exactOptional(),
  Surname: z
    .intersection(
      UserAttributeValueTypeSchema,
      z.any().meta({ description: 'The surname of the user.' }),
    )
    .exactOptional(),
  Type: z
    .intersection(UserTypeSchema, z.any().meta({ description: 'The type of the user.' }))
    .exactOptional(),
  StorageRule: z
    .intersection(
      StorageRuleTypeSchema,
      z.any().meta({ description: 'The amount of storage for the user.' }),
    )
    .exactOptional(),
  TimeZoneId: z
    .intersection(
      TimeZoneIdTypeSchema,
      z.any().meta({ description: 'The time zone ID of the user.' }),
    )
    .exactOptional(),
  Locale: z
    .intersection(LocaleTypeSchema, z.any().meta({ description: 'The locale of the user.' }))
    .exactOptional(),
  GrantPoweruserPrivileges: z
    .intersection(
      BooleanEnumTypeSchema,
      z
        .any()
        .meta({
          description:
            'Boolean value to determine whether the user is granted Power user privileges.',
        }),
    )
    .exactOptional(),
})

export type UpdateUserRequest = z.infer<typeof UpdateUserRequestSchema>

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

export const getApiV1DocumentsDocumentIdVersionsVersionIdHandler = defineHandler({
  param: z.object({
    DocumentId: z
      .string()
      .regex(/[\w+-.@]+/)
      .min(1)
      .max(128),
    VersionId: z
      .string()
      .regex(/[\w+-.@]+/)
      .min(1)
      .max(128),
  }),
  query: z.object({
    fields: z
      .string()
      .regex(/[\w,]+/)
      .min(1)
      .max(256)
      .exactOptional(),
    includeCustomMetadata: z.stringbool().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    authentication: z.string().min(1).max(8199).exactOptional(),
  }),
  response: GetDocumentVersionResponseSchema,
})

export const deleteApiV1DocumentsDocumentIdVersionsVersionIdHandler = defineHandler({
  param: z.object({
    DocumentId: z
      .string()
      .regex(/[\w+-.@]+/)
      .min(1)
      .max(128),
    VersionId: z
      .string()
      .regex(/[\w+-.@]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    authentication: z.string().min(1).max(8199).exactOptional(),
  }),
})

export const patchApiV1DocumentsDocumentIdVersionsVersionIdHandler = defineHandler({
  param: z.object({
    DocumentId: z
      .string()
      .regex(/[\w+-.@]+/)
      .min(1)
      .max(128),
    VersionId: z
      .string()
      .regex(/[\w+-.@]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    authentication: z.string().min(1).max(8199).exactOptional(),
  }),
  json: z.object({
    VersionStatus: z
      .literal('ACTIVE')
      .meta({ description: 'The status of the version.' })
      .exactOptional(),
  }),
})

export const postApiV1UsersUserIdActivationHandler = defineHandler({
  param: z.object({
    UserId: z
      .string()
      .regex(/[&\w+-.@]+/)
      .min(1)
      .max(256),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    authentication: z.string().min(1).max(8199).exactOptional(),
  }),
  response: ActivateUserResponseSchema,
})

export const deleteApiV1UsersUserIdActivationHandler = defineHandler({
  param: z.object({
    UserId: z
      .string()
      .regex(/[&\w+-.@]+/)
      .min(1)
      .max(256),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    authentication: z.string().min(1).max(8199).exactOptional(),
  }),
})

export const getApiV1ResourcesResourceIdPermissionsHandler = defineHandler({
  param: z.object({
    ResourceId: z
      .string()
      .regex(/[\w+-.@]+/)
      .min(1)
      .max(128),
  }),
  query: z.object({
    principalId: z
      .string()
      .regex(/[&\w+-.@]+/)
      .min(1)
      .max(256)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(999),
      )
      .exactOptional(),
    marker: z.string().min(1).max(2048).exactOptional(),
    Limit: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    authentication: z.string().min(1).max(8199).exactOptional(),
  }),
  response: DescribeResourcePermissionsResponseSchema,
})

export const postApiV1ResourcesResourceIdPermissionsHandler = defineHandler({
  param: z.object({
    ResourceId: z
      .string()
      .regex(/[\w+-.@]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    authentication: z.string().min(1).max(8199).exactOptional(),
  }),
  json: z.object({
    Principals: z
      .array(SharePrincipalSchema)
      .meta({ description: 'The users, groups, or organization being granted permission.' }),
    NotificationOptions: z
      .object({
        SendEmail: z
          .intersection(
            BooleanTypeSchema,
            z
              .any()
              .meta({
                description:
                  'Boolean value to indicate an email notification should be sent to the recipients.',
              }),
          )
          .exactOptional(),
        EmailMessage: z
          .intersection(
            MessageTypeSchema,
            z.any().meta({ description: 'Text value to be included in the email body.' }),
          )
          .exactOptional(),
      })
      .meta({
        description: 'Set of options which defines notification preferences of given action.',
      })
      .exactOptional(),
  }),
  response: AddResourcePermissionsResponseSchema,
})

export const deleteApiV1ResourcesResourceIdPermissionsHandler = defineHandler({
  param: z.object({
    ResourceId: z
      .string()
      .regex(/[\w+-.@]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    authentication: z.string().min(1).max(8199).exactOptional(),
  }),
})

export const postApiV1DocumentsDocumentIdVersionsVersionIdCommentHandler = defineHandler({
  param: z.object({
    DocumentId: z
      .string()
      .regex(/[\w+-.@]+/)
      .min(1)
      .max(128),
    VersionId: z
      .string()
      .regex(/[\w+-.@]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    authentication: z.string().min(1).max(8199).exactOptional(),
  }),
  json: z.object({
    ParentId: z
      .string()
      .regex(/[\w+-.@]+/)
      .min(1)
      .max(128)
      .meta({ description: 'The ID of the parent comment.' })
      .exactOptional(),
    ThreadId: z
      .string()
      .regex(/[\w+-.@]+/)
      .min(1)
      .max(128)
      .meta({ description: 'The ID of the root comment in the thread.' })
      .exactOptional(),
    Text: z.string().min(1).max(2048).meta({ description: 'The text of the comment.' }),
    Visibility: z
      .enum(['PUBLIC', 'PRIVATE'])
      .meta({
        description:
          'The visibility of the comment. Options are either PRIVATE, where the comment is visible only to the comment author and document owner and co-owners, or PUBLIC, where the comment is visible to document owners, co-owners, and contributors.',
      })
      .exactOptional(),
    NotifyCollaborators: z
      .boolean()
      .meta({
        description:
          'Set this parameter to TRUE to send an email out to the document collaborators after the comment is created.',
      })
      .exactOptional(),
  }),
  response: CreateCommentResponseSchema,
})

export const putApiV1ResourcesResourceIdCustomMetadataHandler = defineHandler({
  param: z.object({
    ResourceId: z
      .string()
      .regex(/[\w+-.@]+/)
      .min(1)
      .max(128),
  }),
  query: z.object({
    versionid: z
      .string()
      .regex(/[\w+-.@]+/)
      .min(1)
      .max(128)
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    authentication: z.string().min(1).max(8199).exactOptional(),
  }),
  json: z.object({
    CustomMetadata: z
      .record(z.string(), CustomMetadataValueTypeSchema)
      .meta({ description: 'Custom metadata in the form of name-value pairs.' }),
  }),
  response: CreateCustomMetadataResponseSchema,
})

export const deleteApiV1ResourcesResourceIdCustomMetadataHandler = defineHandler({
  param: z.object({
    ResourceId: z
      .string()
      .regex(/[\w+-.@]+/)
      .min(1)
      .max(128),
  }),
  query: z.object({
    versionId: z
      .string()
      .regex(/[\w+-.@]+/)
      .min(1)
      .max(128)
      .exactOptional(),
    keys: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(CustomMetadataKeyTypeSchema).max(8),
      )
      .exactOptional(),
    deleteAll: z.stringbool().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    authentication: z.string().min(1).max(8199).exactOptional(),
  }),
  response: DeleteCustomMetadataResponseSchema,
})

export const postApiV1FoldersHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    authentication: z.string().min(1).max(8199).exactOptional(),
  }),
  json: z.object({
    Name: z
      .string()
      .regex(/[\u0020-\u202D\u202F-\uFFFF]+/)
      .min(1)
      .max(255)
      .meta({ description: 'The name of the new folder.' })
      .exactOptional(),
    ParentFolderId: z
      .string()
      .regex(/[\w+-.@]+/)
      .min(1)
      .max(128)
      .meta({ description: 'The ID of the parent folder.' }),
  }),
  response: CreateFolderResponseSchema,
})

export const putApiV1ResourcesResourceIdLabelsHandler = defineHandler({
  param: z.object({
    ResourceId: z
      .string()
      .regex(/[\w+-.@]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    authentication: z.string().min(1).max(8199).exactOptional(),
  }),
  json: z.object({
    Labels: z
      .array(SharedLabelSchema)
      .max(20)
      .meta({ description: 'List of labels to add to the resource.' }),
  }),
  response: CreateLabelsResponseSchema,
})

export const deleteApiV1ResourcesResourceIdLabelsHandler = defineHandler({
  param: z.object({
    ResourceId: z
      .string()
      .regex(/[\w+-.@]+/)
      .min(1)
      .max(128),
  }),
  query: z.object({
    labels: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(SharedLabelSchema).max(20),
      )
      .exactOptional(),
    deleteAll: z.stringbool().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    authentication: z.string().min(1).max(8199).exactOptional(),
  }),
  response: DeleteLabelsResponseSchema,
})

export const getApiV1OrganizationsOrganizationIdSubscriptionsHandler = defineHandler({
  param: z.object({
    OrganizationId: z
      .string()
      .regex(/[&\w+-.@]+/)
      .min(1)
      .max(256),
  }),
  query: z.object({
    marker: z.string().min(1).max(2048).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(999),
      )
      .exactOptional(),
    Limit: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeNotificationSubscriptionsResponseSchema,
})

export const postApiV1OrganizationsOrganizationIdSubscriptionsHandler = defineHandler({
  param: z.object({
    OrganizationId: z
      .string()
      .regex(/[&\w+-.@]+/)
      .min(1)
      .max(256),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Endpoint: z
      .string()
      .min(1)
      .max(256)
      .meta({
        description:
          'The endpoint to receive the notifications. If the protocol is HTTPS, the endpoint is a URL that begins with <code>https</code>.',
      }),
    Protocol: z
      .enum(['HTTPS', 'SQS'])
      .meta({
        description:
          'The protocol to use. The supported value is https, which delivers JSON-encoded messages using HTTPS POST.',
      }),
    SubscriptionType: z.literal('ALL').meta({ description: 'The notification type.' }),
  }),
  response: CreateNotificationSubscriptionResponseSchema,
})

export const getApiV1UsersHandler = defineHandler({
  query: z.object({
    organizationId: z
      .string()
      .regex(/[&\w+-.@]+/)
      .min(1)
      .max(256)
      .exactOptional(),
    userIds: z
      .string()
      .regex(/[&\w+-.@, ]+/)
      .min(1)
      .max(2000)
      .exactOptional(),
    query: z
      .string()
      .regex(/[\u0020-\uFFFF]+/)
      .min(1)
      .max(512)
      .exactOptional(),
    include: z.enum(['ALL', 'ACTIVE_PENDING']).exactOptional(),
    order: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
    sort: z
      .enum(['USER_NAME', 'FULL_NAME', 'STORAGE_LIMIT', 'USER_STATUS', 'STORAGE_USED'])
      .exactOptional(),
    marker: z.string().min(1).max(2048).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(999),
      )
      .exactOptional(),
    fields: z
      .string()
      .regex(/[\w,]+/)
      .min(1)
      .max(256)
      .exactOptional(),
    Limit: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    authentication: z.string().min(1).max(8199).exactOptional(),
  }),
  response: DescribeUsersResponseSchema,
})

export const postApiV1UsersHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    authentication: z.string().min(1).max(8199).exactOptional(),
  }),
  json: z.object({
    OrganizationId: z
      .string()
      .regex(/[&\w+-.@]+/)
      .min(1)
      .max(256)
      .meta({ description: 'The ID of the organization.' })
      .exactOptional(),
    Username: z
      .string()
      .regex(/[\w\-+.]+(@[a-zA-Z0-9.\-]+\.[a-zA-Z]+)?/)
      .min(1)
      .max(256)
      .meta({ description: 'The login name of the user.' }),
    EmailAddress: z
      .string()
      .regex(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/)
      .min(1)
      .max(256)
      .meta({ description: 'The email address of the user.' })
      .exactOptional(),
    GivenName: z.string().min(1).max(64).meta({ description: 'The given name of the user.' }),
    Surname: z.string().min(1).max(64).meta({ description: 'The surname of the user.' }),
    Password: z
      .string()
      .regex(/[\u0020-\u00FF]+/)
      .min(4)
      .max(32)
      .meta({ description: 'The password of the user.' }),
    TimeZoneId: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'The time zone ID of the user.' })
      .exactOptional(),
    StorageRule: z
      .object({
        StorageAllocatedInBytes: z
          .intersection(
            PositiveSizeTypeSchema,
            z.any().meta({ description: 'The amount of storage allocated, in bytes.' }),
          )
          .exactOptional(),
        StorageType: z
          .intersection(StorageTypeSchema, z.any().meta({ description: 'The type of storage.' }))
          .exactOptional(),
      })
      .meta({ description: 'Describes the storage for a user.' })
      .exactOptional(),
  }),
  response: CreateUserResponseSchema,
})

export const deleteApiV1DocumentsDocumentIdVersionsVersionIdCommentCommentIdHandler = defineHandler(
  {
    param: z.object({
      DocumentId: z
        .string()
        .regex(/[\w+-.@]+/)
        .min(1)
        .max(128),
      VersionId: z
        .string()
        .regex(/[\w+-.@]+/)
        .min(1)
        .max(128),
      CommentId: z
        .string()
        .regex(/[\w+-.@]+/)
        .min(1)
        .max(128),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      authentication: z.string().min(1).max(8199).exactOptional(),
    }),
  },
)

export const getApiV1DocumentsDocumentIdHandler = defineHandler({
  param: z.object({
    DocumentId: z
      .string()
      .regex(/[\w+-.@]+/)
      .min(1)
      .max(128),
  }),
  query: z.object({ includeCustomMetadata: z.stringbool().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    authentication: z.string().min(1).max(8199).exactOptional(),
  }),
  response: GetDocumentResponseSchema,
})

export const deleteApiV1DocumentsDocumentIdHandler = defineHandler({
  param: z.object({
    DocumentId: z
      .string()
      .regex(/[\w+-.@]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    authentication: z.string().min(1).max(8199).exactOptional(),
  }),
})

export const patchApiV1DocumentsDocumentIdHandler = defineHandler({
  param: z.object({
    DocumentId: z
      .string()
      .regex(/[\w+-.@]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    authentication: z.string().min(1).max(8199).exactOptional(),
  }),
  json: z.object({
    Name: z
      .string()
      .regex(/[\u0020-\u202D\u202F-\uFFFF]+/)
      .min(1)
      .max(255)
      .meta({ description: 'The name of the document.' })
      .exactOptional(),
    ParentFolderId: z
      .string()
      .regex(/[\w+-.@]+/)
      .min(1)
      .max(128)
      .meta({ description: 'The ID of the parent folder.' })
      .exactOptional(),
    ResourceState: z
      .enum(['ACTIVE', 'RESTORING', 'RECYCLING', 'RECYCLED'])
      .meta({
        description: 'The resource state of the document. Only ACTIVE and RECYCLED are supported.',
      })
      .exactOptional(),
  }),
})

export const deleteApiV1DocumentVersionsDocumentIdVersionsVersionIdDeletePriorVersionsHandler =
  defineHandler({
    param: z.object({
      DocumentId: z
        .string()
        .regex(/[\w+-.@]+/)
        .min(1)
        .max(128),
      VersionId: z
        .string()
        .regex(/[\w+-.@]+/)
        .min(1)
        .max(128),
    }),
    query: z.object({ deletePriorVersions: z.stringbool() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      authentication: z.string().min(1).max(8199).exactOptional(),
    }),
  })

export const getApiV1FoldersFolderIdHandler = defineHandler({
  param: z.object({
    FolderId: z
      .string()
      .regex(/[\w+-.@]+/)
      .min(1)
      .max(128),
  }),
  query: z.object({ includeCustomMetadata: z.stringbool().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    authentication: z.string().min(1).max(8199).exactOptional(),
  }),
  response: GetFolderResponseSchema,
})

export const deleteApiV1FoldersFolderIdHandler = defineHandler({
  param: z.object({
    FolderId: z
      .string()
      .regex(/[\w+-.@]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    authentication: z.string().min(1).max(8199).exactOptional(),
  }),
})

export const patchApiV1FoldersFolderIdHandler = defineHandler({
  param: z.object({
    FolderId: z
      .string()
      .regex(/[\w+-.@]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    authentication: z.string().min(1).max(8199).exactOptional(),
  }),
  json: z.object({
    Name: z
      .string()
      .regex(/[\u0020-\u202D\u202F-\uFFFF]+/)
      .min(1)
      .max(255)
      .meta({ description: 'The name of the folder.' })
      .exactOptional(),
    ParentFolderId: z
      .string()
      .regex(/[\w+-.@]+/)
      .min(1)
      .max(128)
      .meta({ description: 'The ID of the parent folder.' })
      .exactOptional(),
    ResourceState: z
      .enum(['ACTIVE', 'RESTORING', 'RECYCLING', 'RECYCLED'])
      .meta({
        description:
          'The resource state of the folder. Only ACTIVE and RECYCLED are accepted values from the API.',
      })
      .exactOptional(),
  }),
})

export const getApiV1FoldersFolderIdContentsHandler = defineHandler({
  param: z.object({
    FolderId: z
      .string()
      .regex(/[\w+-.@]+/)
      .min(1)
      .max(128),
  }),
  query: z.object({
    sort: z.enum(['DATE', 'NAME']).exactOptional(),
    order: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(999),
      )
      .exactOptional(),
    marker: z.string().min(1).max(2048).exactOptional(),
    type: z.enum(['ALL', 'DOCUMENT', 'FOLDER']).exactOptional(),
    include: z
      .string()
      .regex(/[\w,]+/)
      .min(1)
      .max(256)
      .exactOptional(),
    Limit: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    authentication: z.string().min(1).max(8199).exactOptional(),
  }),
  response: DescribeFolderContentsResponseSchema,
})

export const deleteApiV1FoldersFolderIdContentsHandler = defineHandler({
  param: z.object({
    FolderId: z
      .string()
      .regex(/[\w+-.@]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    authentication: z.string().min(1).max(8199).exactOptional(),
  }),
})

export const deleteApiV1OrganizationsOrganizationIdSubscriptionsSubscriptionIdHandler =
  defineHandler({
    param: z.object({
      SubscriptionId: z
        .string()
        .regex(/[&\w+-.@]+/)
        .min(1)
        .max(256),
      OrganizationId: z
        .string()
        .regex(/[&\w+-.@]+/)
        .min(1)
        .max(256),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  })

export const deleteApiV1UsersUserIdHandler = defineHandler({
  param: z.object({
    UserId: z
      .string()
      .regex(/[&\w+-.@]+/)
      .min(1)
      .max(256),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    authentication: z.string().min(1).max(8199).exactOptional(),
  }),
})

export const patchApiV1UsersUserIdHandler = defineHandler({
  param: z.object({
    UserId: z
      .string()
      .regex(/[&\w+-.@]+/)
      .min(1)
      .max(256),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    authentication: z.string().min(1).max(8199).exactOptional(),
  }),
  json: z.object({
    GivenName: z
      .string()
      .min(1)
      .max(64)
      .meta({ description: 'The given name of the user.' })
      .exactOptional(),
    Surname: z
      .string()
      .min(1)
      .max(64)
      .meta({ description: 'The surname of the user.' })
      .exactOptional(),
    Type: z
      .enum(['USER', 'ADMIN', 'POWERUSER', 'MINIMALUSER', 'WORKSPACESUSER'])
      .meta({ description: 'The type of the user.' })
      .exactOptional(),
    StorageRule: z
      .object({
        StorageAllocatedInBytes: z
          .intersection(
            PositiveSizeTypeSchema,
            z.any().meta({ description: 'The amount of storage allocated, in bytes.' }),
          )
          .exactOptional(),
        StorageType: z
          .intersection(StorageTypeSchema, z.any().meta({ description: 'The type of storage.' }))
          .exactOptional(),
      })
      .meta({ description: 'Describes the storage for a user.' })
      .exactOptional(),
    TimeZoneId: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'The time zone ID of the user.' })
      .exactOptional(),
    Locale: z
      .enum(['en', 'fr', 'ko', 'de', 'es', 'ja', 'ru', 'zh_CN', 'zh_TW', 'pt_BR', 'default'])
      .meta({ description: 'The locale of the user.' })
      .exactOptional(),
    GrantPoweruserPrivileges: z
      .enum(['TRUE', 'FALSE'])
      .meta({
        description:
          'Boolean value to determine whether the user is granted Power user privileges.',
      })
      .exactOptional(),
  }),
  response: UpdateUserResponseSchema,
})

export const getApiV1ActivitiesHandler = defineHandler({
  query: z.object({
    startTime: z.iso.datetime({ offset: true }).exactOptional(),
    endTime: z.iso.datetime({ offset: true }).exactOptional(),
    organizationId: z
      .string()
      .regex(/[&\w+-.@]+/)
      .min(1)
      .max(256)
      .exactOptional(),
    activityTypes: z
      .string()
      .regex(/[\w,]+/)
      .min(1)
      .max(1024)
      .exactOptional(),
    resourceId: z
      .string()
      .regex(/[&\w+-.@]+/)
      .min(1)
      .max(256)
      .exactOptional(),
    userId: z
      .string()
      .regex(/[&\w+-.@]+/)
      .min(1)
      .max(256)
      .exactOptional(),
    includeIndirectActivities: z.stringbool().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(999),
      )
      .exactOptional(),
    marker: z
      .string()
      .regex(/[\u0000-\u00FF]+/)
      .min(1)
      .max(12288)
      .exactOptional(),
    Limit: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    authentication: z.string().min(1).max(8199).exactOptional(),
  }),
  response: DescribeActivitiesResponseSchema,
})

export const getApiV1DocumentsDocumentIdVersionsVersionIdCommentsHandler = defineHandler({
  param: z.object({
    DocumentId: z
      .string()
      .regex(/[\w+-.@]+/)
      .min(1)
      .max(128),
    VersionId: z
      .string()
      .regex(/[\w+-.@]+/)
      .min(1)
      .max(128),
  }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(999),
      )
      .exactOptional(),
    marker: z
      .string()
      .regex(/[\u0000-\u00FF]+/)
      .min(1)
      .max(2048)
      .exactOptional(),
    Limit: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    authentication: z.string().min(1).max(8199).exactOptional(),
  }),
  response: DescribeCommentsResponseSchema,
})

export const getApiV1DocumentsDocumentIdVersionsHandler = defineHandler({
  param: z.object({
    DocumentId: z
      .string()
      .regex(/[\w+-.@]+/)
      .min(1)
      .max(128),
  }),
  query: z.object({
    marker: z.string().min(1).max(2048).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(999),
      )
      .exactOptional(),
    include: z
      .string()
      .regex(/[\w,]+/)
      .min(1)
      .max(256)
      .exactOptional(),
    fields: z
      .string()
      .regex(/[\w,]+/)
      .min(1)
      .max(256)
      .exactOptional(),
    Limit: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    authentication: z.string().min(1).max(8199).exactOptional(),
  }),
  response: DescribeDocumentVersionsResponseSchema,
})

export const getApiV1GroupsSearchQueryHandler = defineHandler({
  query: z.object({
    searchQuery: z
      .string()
      .regex(/[\u0020-\uFFFF]+/)
      .min(1)
      .max(512),
    organizationId: z
      .string()
      .regex(/[&\w+-.@]+/)
      .min(1)
      .max(256)
      .exactOptional(),
    marker: z
      .string()
      .regex(/[\u0000-\u00FF]+/)
      .min(1)
      .max(2048)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
    Limit: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    authentication: z.string().min(1).max(8199).exactOptional(),
  }),
  response: DescribeGroupsResponseSchema,
})

export const getApiV1MeRootAuthenticationHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(999),
      )
      .exactOptional(),
    marker: z.string().min(1).max(2048).exactOptional(),
    Limit: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    authentication: z.string().min(1).max(8199),
  }),
  response: DescribeRootFoldersResponseSchema,
})

export const getApiV1MeAuthenticationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    authentication: z.string().min(1).max(8199),
  }),
  response: GetCurrentUserResponseSchema,
})

export const getApiV1DocumentsDocumentIdPathHandler = defineHandler({
  param: z.object({
    DocumentId: z
      .string()
      .regex(/[&\w+-.@]+/)
      .min(1)
      .max(256),
  }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(999),
      )
      .exactOptional(),
    fields: z
      .string()
      .regex(/[\w,]+/)
      .min(1)
      .max(256)
      .exactOptional(),
    marker: z.string().min(1).max(2048).exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    authentication: z.string().min(1).max(8199).exactOptional(),
  }),
  response: GetDocumentPathResponseSchema,
})

export const getApiV1FoldersFolderIdPathHandler = defineHandler({
  param: z.object({
    FolderId: z
      .string()
      .regex(/[&\w+-.@]+/)
      .min(1)
      .max(256),
  }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(999),
      )
      .exactOptional(),
    fields: z
      .string()
      .regex(/[\w,]+/)
      .min(1)
      .max(256)
      .exactOptional(),
    marker: z.string().min(1).max(2048).exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    authentication: z.string().min(1).max(8199).exactOptional(),
  }),
  response: GetFolderPathResponseSchema,
})

export const getApiV1ResourcesHandler = defineHandler({
  query: z.object({
    userId: z
      .string()
      .regex(/[&\w+-.@]+/)
      .min(1)
      .max(256)
      .exactOptional(),
    collectionType: z.literal('SHARED_WITH_ME').exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(999),
      )
      .exactOptional(),
    marker: z.string().min(1).max(2048).exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    authentication: z.string().min(1).max(8199).exactOptional(),
  }),
  response: GetResourcesResponseSchema,
})

export const postApiV1DocumentsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    authentication: z.string().min(1).max(8199).exactOptional(),
  }),
  json: z.object({
    Id: z
      .string()
      .regex(/[\w+-.@]+/)
      .min(1)
      .max(128)
      .meta({ description: 'The ID of the document.' })
      .exactOptional(),
    Name: z
      .string()
      .regex(/[\u0020-\u202D\u202F-\uFFFF]+/)
      .min(1)
      .max(255)
      .meta({ description: 'The name of the document.' })
      .exactOptional(),
    ContentCreatedTimestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the content of the document was originally created.',
      })
      .exactOptional(),
    ContentModifiedTimestamp: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp when the content of the document was modified.' })
      .exactOptional(),
    ContentType: z
      .string()
      .min(1)
      .max(128)
      .meta({ description: 'The content type of the document.' })
      .exactOptional(),
    DocumentSizeInBytes: z
      .int()
      .meta({ description: 'The size of the document, in bytes.' })
      .exactOptional(),
    ParentFolderId: z
      .string()
      .regex(/[\w+-.@]+/)
      .min(1)
      .max(128)
      .meta({ description: 'The ID of the parent folder.' })
      .exactOptional(),
  }),
  response: InitiateDocumentVersionUploadResponseSchema,
})

export const deleteApiV1ResourcesResourceIdPermissionsPrincipalIdHandler = defineHandler({
  param: z.object({
    ResourceId: z
      .string()
      .regex(/[\w+-.@]+/)
      .min(1)
      .max(128),
    PrincipalId: z
      .string()
      .regex(/[&\w+-.@]+/)
      .min(1)
      .max(256),
  }),
  query: z.object({
    type: z.enum(['USER', 'GROUP', 'INVITE', 'ANONYMOUS', 'ORGANIZATION']).exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    authentication: z.string().min(1).max(8199).exactOptional(),
  }),
})

export const postApiV1DocumentVersionsRestoreDocumentIdHandler = defineHandler({
  param: z.object({
    DocumentId: z
      .string()
      .regex(/[\w+-.@]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    authentication: z.string().min(1).max(8199).exactOptional(),
  }),
})

export const postApiV1SearchHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), Marker: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    authentication: z.string().min(1).max(8199).exactOptional(),
  }),
  json: z.object({
    QueryText: z
      .string()
      .regex(/[\u0020-\uFFFF]+/)
      .min(1)
      .max(512)
      .meta({
        description:
          'The String to search for. Searches across different text fields based on request parameters. Use double quotes around the query string for exact phrase matches.',
      })
      .exactOptional(),
    QueryScopes: z
      .array(SearchQueryScopeTypeSchema)
      .max(2)
      .meta({
        description:
          'Filter based on the text field type. A Folder has only a name and no content. A Comment has only content and no name. A Document or Document Version has a name and content',
      })
      .exactOptional(),
    OrganizationId: z
      .string()
      .regex(/[&\w+-.@]+/)
      .min(1)
      .max(256)
      .meta({
        description:
          'Filters based on the resource owner OrgId. This is a mandatory parameter when using Admin SigV4 credentials.',
      })
      .exactOptional(),
    AdditionalResponseFields: z
      .array(AdditionalResponseFieldTypeSchema)
      .meta({
        description:
          'A list of attributes to include in the response. Used to request fields that are not normally returned in a standard response.',
      })
      .exactOptional(),
    Filters: z
      .object({
        TextLocales: z
          .intersection(
            TextLocaleTypeListSchema,
            z.any().meta({ description: 'Filters by the locale of the content or comment.' }),
          )
          .exactOptional(),
        ContentCategories: z
          .intersection(
            SearchContentCategoryTypeListSchema,
            z.any().meta({ description: 'Filters by content category.' }),
          )
          .exactOptional(),
        ResourceTypes: z
          .intersection(
            SearchResourceTypeListSchema,
            z.any().meta({ description: 'Filters based on entity type.' }),
          )
          .exactOptional(),
        Labels: z
          .intersection(
            SearchLabelListSchema,
            z.any().meta({ description: 'Filter by labels using exact match.' }),
          )
          .exactOptional(),
        Principals: z
          .intersection(
            SearchPrincipalTypeListSchema,
            z.any().meta({ description: 'Filter based on UserIds or GroupIds.' }),
          )
          .exactOptional(),
        AncestorIds: z
          .intersection(
            SearchAncestorIdListSchema,
            z.any().meta({ description: 'Filter based on resource’s path.' }),
          )
          .exactOptional(),
        SearchCollectionTypes: z
          .intersection(
            SearchCollectionTypeListSchema,
            z.any().meta({ description: 'Filter based on file groupings.' }),
          )
          .exactOptional(),
        SizeRange: z
          .intersection(
            LongRangeTypeSchema,
            z.any().meta({ description: 'Filter based on size (in bytes).' }),
          )
          .exactOptional(),
        CreatedRange: z
          .intersection(
            DateRangeTypeSchema,
            z.any().meta({ description: 'Filter based on resource’s creation timestamp.' }),
          )
          .exactOptional(),
        ModifiedRange: z
          .intersection(
            DateRangeTypeSchema,
            z.any().meta({ description: 'Filter based on resource’s modified timestamp.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Filters results based on entity metadata.' })
      .exactOptional(),
    OrderBy: z
      .array(SearchSortResultSchema)
      .max(1)
      .meta({ description: 'Order by results in one or more categories.' })
      .exactOptional(),
    Limit: z
      .int()
      .min(1)
      .max(100)
      .meta({ description: 'Max results count per page.' })
      .exactOptional(),
    Marker: z
      .string()
      .regex(/[\d]+/)
      .min(1)
      .max(2048)
      .meta({ description: 'The marker for the next set of results.' })
      .exactOptional(),
  }),
  response: SearchResourcesResponseSchema,
})
