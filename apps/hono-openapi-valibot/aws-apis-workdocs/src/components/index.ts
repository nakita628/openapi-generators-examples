import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const EntityNotExistsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'EntityNotExistsException' }),
)

export type EntityNotExistsException = v.InferOutput<typeof EntityNotExistsExceptionSchema>

export const ProhibitedStateExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ProhibitedStateException' }),
)

export type ProhibitedStateException = v.InferOutput<typeof ProhibitedStateExceptionSchema>

export const UnauthorizedOperationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UnauthorizedOperationException' }),
)

export type UnauthorizedOperationException = v.InferOutput<
  typeof UnauthorizedOperationExceptionSchema
>

export const UnauthorizedResourceAccessExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UnauthorizedResourceAccessException' }),
)

export type UnauthorizedResourceAccessException = v.InferOutput<
  typeof UnauthorizedResourceAccessExceptionSchema
>

export const FailedDependencyExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'FailedDependencyException' }),
)

export type FailedDependencyException = v.InferOutput<typeof FailedDependencyExceptionSchema>

export const ServiceUnavailableExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ServiceUnavailableException' }),
)

export type ServiceUnavailableException = v.InferOutput<typeof ServiceUnavailableExceptionSchema>

export const ConcurrentModificationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ConcurrentModificationException' }),
)

export type ConcurrentModificationException = v.InferOutput<
  typeof ConcurrentModificationExceptionSchema
>

export const IdTypeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[&\w+-.@]+/), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'IdType' }),
)

export type IdType = v.InferOutput<typeof IdTypeSchema>

export const UsernameTypeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[\w\-+.]+(@[a-zA-Z0-9.\-]+\.[a-zA-Z]+)?/),
    v.minCodePoints(1),
    v.maxCodePoints(256),
  ),
  v.metadata({ ref: 'UsernameType' }),
)

export type UsernameType = v.InferOutput<typeof UsernameTypeSchema>

export const EmailAddressTypeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/),
    v.minCodePoints(1),
    v.maxCodePoints(256),
  ),
  v.metadata({ ref: 'EmailAddressType' }),
)

export type EmailAddressType = v.InferOutput<typeof EmailAddressTypeSchema>

export const UserAttributeValueTypeSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'UserAttributeValueType' }),
)

export type UserAttributeValueType = v.InferOutput<typeof UserAttributeValueTypeSchema>

export const ResourceIdTypeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\w+-.@]+/), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'ResourceIdType' }),
)

export type ResourceIdType = v.InferOutput<typeof ResourceIdTypeSchema>

export const UserStatusTypeSchema = v.pipe(
  v.picklist(['ACTIVE', 'INACTIVE', 'PENDING']),
  v.metadata({ ref: 'UserStatusType' }),
)

export type UserStatusType = v.InferOutput<typeof UserStatusTypeSchema>

export const UserTypeSchema = v.pipe(
  v.picklist(['USER', 'ADMIN', 'POWERUSER', 'MINIMALUSER', 'WORKSPACESUSER']),
  v.metadata({ ref: 'UserType' }),
)

export type UserType = v.InferOutput<typeof UserTypeSchema>

export const TimestampTypeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'TimestampType' }),
)

export type TimestampType = v.InferOutput<typeof TimestampTypeSchema>

export const TimeZoneIdTypeSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'TimeZoneIdType' }),
)

export type TimeZoneIdType = v.InferOutput<typeof TimeZoneIdTypeSchema>

export const LocaleTypeSchema = v.pipe(
  v.picklist(['en', 'fr', 'ko', 'de', 'es', 'ja', 'ru', 'zh_CN', 'zh_TW', 'pt_BR', 'default']),
  v.metadata({ ref: 'LocaleType' }),
)

export type LocaleType = v.InferOutput<typeof LocaleTypeSchema>

export const SizeTypeSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'SizeType' }),
)

export type SizeType = v.InferOutput<typeof SizeTypeSchema>

export const PositiveSizeTypeSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'PositiveSizeType' }),
)

export type PositiveSizeType = v.InferOutput<typeof PositiveSizeTypeSchema>

export const StorageTypeSchema = v.pipe(
  v.picklist(['UNLIMITED', 'QUOTA']),
  v.metadata({ ref: 'StorageType' }),
)

export type StorageType = v.InferOutput<typeof StorageTypeSchema>

export const StorageRuleTypeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        StorageAllocatedInBytes: v.intersect([
          PositiveSizeTypeSchema,
          v.pipe(v.any(), v.description('The amount of storage allocated, in bytes.')),
        ]),
        StorageType: v.intersect([
          StorageTypeSchema,
          v.pipe(v.any(), v.description('The type of storage.')),
        ]),
      }),
    ),
    v.description('Describes the storage for a user.'),
  ),
  v.metadata({ ref: 'StorageRuleType' }),
)

export type StorageRuleType = v.InferOutput<typeof StorageRuleTypeSchema>

export const UserStorageMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        StorageUtilizedInBytes: v.intersect([
          SizeTypeSchema,
          v.pipe(v.any(), v.description('The amount of storage used, in bytes.')),
        ]),
        StorageRule: v.intersect([
          StorageRuleTypeSchema,
          v.pipe(v.any(), v.description('The storage for a user.')),
        ]),
      }),
    ),
    v.description('Describes the storage for a user.'),
  ),
  v.metadata({ ref: 'UserStorageMetadata' }),
)

export type UserStorageMetadata = v.InferOutput<typeof UserStorageMetadataSchema>

export const UserSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([IdTypeSchema, v.pipe(v.any(), v.description('The ID of the user.'))]),
        Username: v.intersect([
          UsernameTypeSchema,
          v.pipe(v.any(), v.description('The login name of the user.')),
        ]),
        EmailAddress: v.intersect([
          EmailAddressTypeSchema,
          v.pipe(v.any(), v.description('The email address of the user.')),
        ]),
        GivenName: v.intersect([
          UserAttributeValueTypeSchema,
          v.pipe(v.any(), v.description('The given name of the user.')),
        ]),
        Surname: v.intersect([
          UserAttributeValueTypeSchema,
          v.pipe(v.any(), v.description('The surname of the user.')),
        ]),
        OrganizationId: v.intersect([
          IdTypeSchema,
          v.pipe(v.any(), v.description('The ID of the organization.')),
        ]),
        RootFolderId: v.intersect([
          ResourceIdTypeSchema,
          v.pipe(v.any(), v.description('The ID of the root folder.')),
        ]),
        RecycleBinFolderId: v.intersect([
          ResourceIdTypeSchema,
          v.pipe(v.any(), v.description('The ID of the recycle bin folder.')),
        ]),
        Status: v.intersect([
          UserStatusTypeSchema,
          v.pipe(v.any(), v.description('The status of the user.')),
        ]),
        Type: v.intersect([UserTypeSchema, v.pipe(v.any(), v.description('The type of user.'))]),
        CreatedTimestamp: v.intersect([
          TimestampTypeSchema,
          v.pipe(v.any(), v.description('The time when the user was created.')),
        ]),
        ModifiedTimestamp: v.intersect([
          TimestampTypeSchema,
          v.pipe(v.any(), v.description('The time when the user was modified.')),
        ]),
        TimeZoneId: v.intersect([
          TimeZoneIdTypeSchema,
          v.pipe(v.any(), v.description('The time zone ID of the user.')),
        ]),
        Locale: v.intersect([
          LocaleTypeSchema,
          v.pipe(v.any(), v.description('The locale of the user.')),
        ]),
        Storage: v.intersect([
          UserStorageMetadataSchema,
          v.pipe(v.any(), v.description('The storage for the user.')),
        ]),
      }),
    ),
    v.description('Describes a user.'),
  ),
  v.metadata({ ref: 'User' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const ActivateUserResponseSchema = v.pipe(
  v.partial(
    v.object({
      User: v.intersect([UserSchema, v.pipe(v.any(), v.description('The user information.'))]),
    }),
  ),
  v.metadata({ ref: 'ActivateUserResponse' }),
)

export type ActivateUserResponse = v.InferOutput<typeof ActivateUserResponseSchema>

export const RoleTypeSchema = v.pipe(
  v.picklist(['VIEWER', 'CONTRIBUTOR', 'OWNER', 'COOWNER']),
  v.metadata({ ref: 'RoleType' }),
)

export type RoleType = v.InferOutput<typeof RoleTypeSchema>

export const ShareStatusTypeSchema = v.pipe(
  v.picklist(['SUCCESS', 'FAILURE']),
  v.metadata({ ref: 'ShareStatusType' }),
)

export type ShareStatusType = v.InferOutput<typeof ShareStatusTypeSchema>

export const MessageTypeSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048)),
  v.metadata({ ref: 'MessageType' }),
)

export type MessageType = v.InferOutput<typeof MessageTypeSchema>

export const ShareResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PrincipalId: v.intersect([
          IdTypeSchema,
          v.pipe(v.any(), v.description('The ID of the principal.')),
        ]),
        InviteePrincipalId: v.intersect([
          IdTypeSchema,
          v.pipe(v.any(), v.description('The ID of the invited user.')),
        ]),
        Role: v.intersect([RoleTypeSchema, v.pipe(v.any(), v.description('The role.'))]),
        Status: v.intersect([ShareStatusTypeSchema, v.pipe(v.any(), v.description('The status.'))]),
        ShareId: v.intersect([
          ResourceIdTypeSchema,
          v.pipe(v.any(), v.description('The ID of the resource that was shared.')),
        ]),
        StatusMessage: v.intersect([
          MessageTypeSchema,
          v.pipe(v.any(), v.description('The status message.')),
        ]),
      }),
    ),
    v.description('Describes the share results of a resource.'),
  ),
  v.metadata({ ref: 'ShareResult' }),
)

export type ShareResult = v.InferOutput<typeof ShareResultSchema>

export const ShareResultsListSchema = v.pipe(
  v.array(ShareResultSchema),
  v.metadata({ ref: 'ShareResultsList' }),
)

export type ShareResultsList = v.InferOutput<typeof ShareResultsListSchema>

export const AddResourcePermissionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      ShareResults: v.intersect([
        ShareResultsListSchema,
        v.pipe(v.any(), v.description('The share results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'AddResourcePermissionsResponse' }),
)

export type AddResourcePermissionsResponse = v.InferOutput<
  typeof AddResourcePermissionsResponseSchema
>

export const PrincipalTypeSchema = v.pipe(
  v.picklist(['USER', 'GROUP', 'INVITE', 'ANONYMOUS', 'ORGANIZATION']),
  v.metadata({ ref: 'PrincipalType' }),
)

export type PrincipalType = v.InferOutput<typeof PrincipalTypeSchema>

export const SharePrincipalSchema = v.pipe(
  v.pipe(
    v.object({
      Id: v.intersect([IdTypeSchema, v.pipe(v.any(), v.description('The ID of the recipient.'))]),
      Type: v.intersect([
        PrincipalTypeSchema,
        v.pipe(v.any(), v.description('The type of the recipient.')),
      ]),
      Role: v.intersect([
        RoleTypeSchema,
        v.pipe(v.any(), v.description('The role of the recipient.')),
      ]),
    }),
    v.description('Describes the recipient type and ID, if available.'),
  ),
  v.metadata({ ref: 'SharePrincipal' }),
)

export type SharePrincipal = v.InferOutput<typeof SharePrincipalSchema>

export const BooleanTypeSchema = v.pipe(v.boolean(), v.metadata({ ref: 'BooleanType' }))

export type BooleanType = v.InferOutput<typeof BooleanTypeSchema>

export const CommentIdTypeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\w+-.@]+/), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'CommentIdType' }),
)

export type CommentIdType = v.InferOutput<typeof CommentIdTypeSchema>

export const CommentTextTypeSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'CommentTextType' }),
)

export type CommentTextType = v.InferOutput<typeof CommentTextTypeSchema>

export const CommentStatusTypeSchema = v.pipe(
  v.picklist(['DRAFT', 'PUBLISHED', 'DELETED']),
  v.metadata({ ref: 'CommentStatusType' }),
)

export type CommentStatusType = v.InferOutput<typeof CommentStatusTypeSchema>

export const CommentVisibilityTypeSchema = v.pipe(
  v.picklist(['PUBLIC', 'PRIVATE']),
  v.metadata({ ref: 'CommentVisibilityType' }),
)

export type CommentVisibilityType = v.InferOutput<typeof CommentVisibilityTypeSchema>

export const CommentSchema = v.pipe(
  v.pipe(
    v.object({
      CommentId: v.intersect([
        CommentIdTypeSchema,
        v.pipe(v.any(), v.description('The ID of the comment.')),
      ]),
      ParentId: v.optional(
        v.intersect([
          CommentIdTypeSchema,
          v.pipe(v.any(), v.description('The ID of the parent comment.')),
        ]),
      ),
      ThreadId: v.optional(
        v.intersect([
          CommentIdTypeSchema,
          v.pipe(v.any(), v.description('The ID of the root comment in the thread.')),
        ]),
      ),
      Text: v.optional(
        v.intersect([
          CommentTextTypeSchema,
          v.pipe(v.any(), v.description('The text of the comment.')),
        ]),
      ),
      Contributor: v.optional(
        v.intersect([
          UserSchema,
          v.pipe(v.any(), v.description('The details of the user who made the comment.')),
        ]),
      ),
      CreatedTimestamp: v.optional(
        v.intersect([
          TimestampTypeSchema,
          v.pipe(v.any(), v.description('The time that the comment was created.')),
        ]),
      ),
      Status: v.optional(
        v.intersect([
          CommentStatusTypeSchema,
          v.pipe(v.any(), v.description('The status of the comment.')),
        ]),
      ),
      Visibility: v.optional(
        v.intersect([
          CommentVisibilityTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The visibility of the comment. Options are either PRIVATE, where the comment is visible only to the comment author and document owner and co-owners, or PUBLIC, where the comment is visible to document owners, co-owners, and contributors.',
            ),
          ),
        ]),
      ),
      RecipientId: v.optional(
        v.intersect([
          IdTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              "If the comment is a reply to another user's comment, this field contains the user ID of the user being replied to.",
            ),
          ),
        ]),
      ),
    }),
    v.description('Describes a comment.'),
  ),
  v.metadata({ ref: 'Comment' }),
)

export type Comment = v.InferOutput<typeof CommentSchema>

export const CreateCommentResponseSchema = v.pipe(
  v.partial(
    v.object({
      Comment: v.intersect([
        CommentSchema,
        v.pipe(v.any(), v.description('The comment that has been created.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateCommentResponse' }),
)

export type CreateCommentResponse = v.InferOutput<typeof CreateCommentResponseSchema>

export const DocumentLockedForCommentsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DocumentLockedForCommentsException' }),
)

export type DocumentLockedForCommentsException = v.InferOutput<
  typeof DocumentLockedForCommentsExceptionSchema
>

export const InvalidCommentOperationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidCommentOperationException' }),
)

export type InvalidCommentOperationException = v.InferOutput<
  typeof InvalidCommentOperationExceptionSchema
>

export const CreateCustomMetadataResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'CreateCustomMetadataResponse' }),
)

export type CreateCustomMetadataResponse = v.InferOutput<typeof CreateCustomMetadataResponseSchema>

export const CustomMetadataValueTypeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[a-zA-Z0-9._+-\/=][a-zA-Z0-9 ._+-\/=]*/),
    v.minCodePoints(1),
    v.maxCodePoints(256),
  ),
  v.metadata({ ref: 'CustomMetadataValueType' }),
)

export type CustomMetadataValueType = v.InferOutput<typeof CustomMetadataValueTypeSchema>

export const CustomMetadataLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CustomMetadataLimitExceededException' }),
)

export type CustomMetadataLimitExceededException = v.InferOutput<
  typeof CustomMetadataLimitExceededExceptionSchema
>

export const ResourceNameTypeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[\u0020-\u202D\u202F-\uFFFF]+/),
    v.minCodePoints(1),
    v.maxCodePoints(255),
  ),
  v.metadata({ ref: 'ResourceNameType' }),
)

export type ResourceNameType = v.InferOutput<typeof ResourceNameTypeSchema>

export const ResourceStateTypeSchema = v.pipe(
  v.picklist(['ACTIVE', 'RESTORING', 'RECYCLING', 'RECYCLED']),
  v.metadata({ ref: 'ResourceStateType' }),
)

export type ResourceStateType = v.InferOutput<typeof ResourceStateTypeSchema>

export const HashTypeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[&\w+-.@]+/), v.minCodePoints(0), v.maxCodePoints(128)),
  v.metadata({ ref: 'HashType' }),
)

export type HashType = v.InferOutput<typeof HashTypeSchema>

export const SharedLabelSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[a-zA-Z0-9._+-\/=][a-zA-Z0-9 ._+-\/=]*/),
    v.minCodePoints(1),
    v.maxCodePoints(32),
  ),
  v.metadata({ ref: 'SharedLabel' }),
)

export type SharedLabel = v.InferOutput<typeof SharedLabelSchema>

export const SharedLabelsSchema = v.pipe(
  v.pipe(v.array(SharedLabelSchema), v.maxLength(20)),
  v.metadata({ ref: 'SharedLabels' }),
)

export type SharedLabels = v.InferOutput<typeof SharedLabelsSchema>

export const FolderMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          ResourceIdTypeSchema,
          v.pipe(v.any(), v.description('The ID of the folder.')),
        ]),
        Name: v.intersect([
          ResourceNameTypeSchema,
          v.pipe(v.any(), v.description('The name of the folder.')),
        ]),
        CreatorId: v.intersect([
          IdTypeSchema,
          v.pipe(v.any(), v.description('The ID of the creator.')),
        ]),
        ParentFolderId: v.intersect([
          ResourceIdTypeSchema,
          v.pipe(v.any(), v.description('The ID of the parent folder.')),
        ]),
        CreatedTimestamp: v.intersect([
          TimestampTypeSchema,
          v.pipe(v.any(), v.description('The time when the folder was created.')),
        ]),
        ModifiedTimestamp: v.intersect([
          TimestampTypeSchema,
          v.pipe(v.any(), v.description('The time when the folder was updated.')),
        ]),
        ResourceState: v.intersect([
          ResourceStateTypeSchema,
          v.pipe(v.any(), v.description('The resource state of the folder.')),
        ]),
        Signature: v.intersect([
          HashTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The unique identifier created from the subfolders and documents of the folder.',
            ),
          ),
        ]),
        Labels: v.intersect([
          SharedLabelsSchema,
          v.pipe(v.any(), v.description('List of labels on the folder.')),
        ]),
        Size: v.intersect([
          SizeTypeSchema,
          v.pipe(v.any(), v.description('The size of the folder metadata.')),
        ]),
        LatestVersionSize: v.intersect([
          SizeTypeSchema,
          v.pipe(v.any(), v.description('The size of the latest version of the folder metadata.')),
        ]),
      }),
    ),
    v.description('Describes a folder.'),
  ),
  v.metadata({ ref: 'FolderMetadata' }),
)

export type FolderMetadata = v.InferOutput<typeof FolderMetadataSchema>

export const CreateFolderResponseSchema = v.pipe(
  v.partial(
    v.object({
      Metadata: v.intersect([
        FolderMetadataSchema,
        v.pipe(v.any(), v.description('The metadata of the folder.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateFolderResponse' }),
)

export type CreateFolderResponse = v.InferOutput<typeof CreateFolderResponseSchema>

export const EntityAlreadyExistsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'EntityAlreadyExistsException' }),
)

export type EntityAlreadyExistsException = v.InferOutput<typeof EntityAlreadyExistsExceptionSchema>

export const ConflictingOperationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ConflictingOperationException' }),
)

export type ConflictingOperationException = v.InferOutput<
  typeof ConflictingOperationExceptionSchema
>

export const LimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'LimitExceededException' }),
)

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const CreateLabelsResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'CreateLabelsResponse' }),
)

export type CreateLabelsResponse = v.InferOutput<typeof CreateLabelsResponseSchema>

export const TooManyLabelsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyLabelsException' }),
)

export type TooManyLabelsException = v.InferOutput<typeof TooManyLabelsExceptionSchema>

export const SubscriptionEndPointTypeSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'SubscriptionEndPointType' }),
)

export type SubscriptionEndPointType = v.InferOutput<typeof SubscriptionEndPointTypeSchema>

export const SubscriptionProtocolTypeSchema = v.pipe(
  v.picklist(['HTTPS', 'SQS']),
  v.metadata({ ref: 'SubscriptionProtocolType' }),
)

export type SubscriptionProtocolType = v.InferOutput<typeof SubscriptionProtocolTypeSchema>

export const SubscriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SubscriptionId: v.intersect([
          IdTypeSchema,
          v.pipe(v.any(), v.description('The ID of the subscription.')),
        ]),
        EndPoint: v.intersect([
          SubscriptionEndPointTypeSchema,
          v.pipe(v.any(), v.description('The endpoint of the subscription.')),
        ]),
        Protocol: v.intersect([
          SubscriptionProtocolTypeSchema,
          v.pipe(v.any(), v.description('The protocol of the subscription.')),
        ]),
      }),
    ),
    v.description('Describes a subscription.'),
  ),
  v.metadata({ ref: 'Subscription' }),
)

export type Subscription = v.InferOutput<typeof SubscriptionSchema>

export const CreateNotificationSubscriptionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Subscription: v.intersect([
        SubscriptionSchema,
        v.pipe(v.any(), v.description('The subscription.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateNotificationSubscriptionResponse' }),
)

export type CreateNotificationSubscriptionResponse = v.InferOutput<
  typeof CreateNotificationSubscriptionResponseSchema
>

export const TooManySubscriptionsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManySubscriptionsException' }),
)

export type TooManySubscriptionsException = v.InferOutput<
  typeof TooManySubscriptionsExceptionSchema
>

export const InvalidArgumentExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidArgumentException' }),
)

export type InvalidArgumentException = v.InferOutput<typeof InvalidArgumentExceptionSchema>

export const CreateUserResponseSchema = v.pipe(
  v.partial(
    v.object({
      User: v.intersect([UserSchema, v.pipe(v.any(), v.description('The user information.'))]),
    }),
  ),
  v.metadata({ ref: 'CreateUserResponse' }),
)

export type CreateUserResponse = v.InferOutput<typeof CreateUserResponseSchema>

export const DeleteCustomMetadataResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteCustomMetadataResponse' }),
)

export type DeleteCustomMetadataResponse = v.InferOutput<typeof DeleteCustomMetadataResponseSchema>

export const CustomMetadataKeyTypeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[a-zA-Z0-9._+-\/=][a-zA-Z0-9 ._+-\/=]*/),
    v.minCodePoints(1),
    v.maxCodePoints(56),
  ),
  v.metadata({ ref: 'CustomMetadataKeyType' }),
)

export type CustomMetadataKeyType = v.InferOutput<typeof CustomMetadataKeyTypeSchema>

export const InvalidOperationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidOperationException' }),
)

export type InvalidOperationException = v.InferOutput<typeof InvalidOperationExceptionSchema>

export const DeleteLabelsResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteLabelsResponse' }),
)

export type DeleteLabelsResponse = v.InferOutput<typeof DeleteLabelsResponseSchema>

export const ActivityTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'ActivityType' }),
)

export type ActivityType = v.InferOutput<typeof ActivityTypeSchema>

export const UserMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([IdTypeSchema, v.pipe(v.any(), v.description('The ID of the user.'))]),
        Username: v.intersect([
          UsernameTypeSchema,
          v.pipe(v.any(), v.description('The name of the user.')),
        ]),
        GivenName: v.intersect([
          UserAttributeValueTypeSchema,
          v.pipe(v.any(), v.description('The given name of the user before a rename operation.')),
        ]),
        Surname: v.intersect([
          UserAttributeValueTypeSchema,
          v.pipe(v.any(), v.description('The surname of the user.')),
        ]),
        EmailAddress: v.intersect([
          EmailAddressTypeSchema,
          v.pipe(v.any(), v.description('The email address of the user.')),
        ]),
      }),
    ),
    v.description('Describes the metadata of the user.'),
  ),
  v.metadata({ ref: 'UserMetadata' }),
)

export type UserMetadata = v.InferOutput<typeof UserMetadataSchema>

export const UserMetadataListSchema = v.pipe(
  v.array(UserMetadataSchema),
  v.metadata({ ref: 'UserMetadataList' }),
)

export type UserMetadataList = v.InferOutput<typeof UserMetadataListSchema>

export const GroupNameTypeSchema = v.pipe(v.string(), v.metadata({ ref: 'GroupNameType' }))

export type GroupNameType = v.InferOutput<typeof GroupNameTypeSchema>

export const GroupMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          IdTypeSchema,
          v.pipe(v.any(), v.description('The ID of the user group.')),
        ]),
        Name: v.intersect([
          GroupNameTypeSchema,
          v.pipe(v.any(), v.description('The name of the group.')),
        ]),
      }),
    ),
    v.description('Describes the metadata of a user group.'),
  ),
  v.metadata({ ref: 'GroupMetadata' }),
)

export type GroupMetadata = v.InferOutput<typeof GroupMetadataSchema>

export const GroupMetadataListSchema = v.pipe(
  v.array(GroupMetadataSchema),
  v.metadata({ ref: 'GroupMetadataList' }),
)

export type GroupMetadataList = v.InferOutput<typeof GroupMetadataListSchema>

export const ParticipantsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Users: v.intersect([
          UserMetadataListSchema,
          v.pipe(v.any(), v.description('The list of users.')),
        ]),
        Groups: v.intersect([
          GroupMetadataListSchema,
          v.pipe(v.any(), v.description('The list of user groups.')),
        ]),
      }),
    ),
    v.description('Describes the users or user groups.'),
  ),
  v.metadata({ ref: 'Participants' }),
)

export type Participants = v.InferOutput<typeof ParticipantsSchema>

export const ResourceTypeSchema = v.pipe(
  v.picklist(['FOLDER', 'DOCUMENT']),
  v.metadata({ ref: 'ResourceType' }),
)

export type ResourceType = v.InferOutput<typeof ResourceTypeSchema>

export const DocumentVersionIdTypeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\w+-.@]+/), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'DocumentVersionIdType' }),
)

export type DocumentVersionIdType = v.InferOutput<typeof DocumentVersionIdTypeSchema>

export const ResourceMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Type: v.intersect([
          ResourceTypeSchema,
          v.pipe(v.any(), v.description('The type of resource.')),
        ]),
        Name: v.intersect([
          ResourceNameTypeSchema,
          v.pipe(v.any(), v.description('The name of the resource.')),
        ]),
        OriginalName: v.intersect([
          ResourceNameTypeSchema,
          v.pipe(
            v.any(),
            v.description('The original name of the resource before a rename operation.'),
          ),
        ]),
        Id: v.intersect([
          ResourceIdTypeSchema,
          v.pipe(v.any(), v.description('The ID of the resource.')),
        ]),
        VersionId: v.intersect([
          DocumentVersionIdTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The version ID of the resource. This is an optional field and is filled for action on document version.',
            ),
          ),
        ]),
        Owner: v.intersect([
          UserMetadataSchema,
          v.pipe(v.any(), v.description('The owner of the resource.')),
        ]),
        ParentId: v.intersect([
          ResourceIdTypeSchema,
          v.pipe(
            v.any(),
            v.description('The parent ID of the resource before a rename operation.'),
          ),
        ]),
      }),
    ),
    v.description('Describes the metadata of a resource.'),
  ),
  v.metadata({ ref: 'ResourceMetadata' }),
)

export type ResourceMetadata = v.InferOutput<typeof ResourceMetadataSchema>

export const CommentMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CommentId: v.intersect([
          CommentIdTypeSchema,
          v.pipe(v.any(), v.description('The ID of the comment.')),
        ]),
        Contributor: v.intersect([
          UserSchema,
          v.pipe(v.any(), v.description('The user who made the comment.')),
        ]),
        CreatedTimestamp: v.intersect([
          TimestampTypeSchema,
          v.pipe(v.any(), v.description('The timestamp that the comment was created.')),
        ]),
        CommentStatus: v.intersect([
          CommentStatusTypeSchema,
          v.pipe(v.any(), v.description('The status of the comment.')),
        ]),
        RecipientId: v.intersect([
          IdTypeSchema,
          v.pipe(v.any(), v.description('The ID of the user being replied to.')),
        ]),
        ContributorId: v.intersect([
          IdTypeSchema,
          v.pipe(v.any(), v.description('The ID of the user who made the comment.')),
        ]),
      }),
    ),
    v.description('Describes the metadata of a comment.'),
  ),
  v.metadata({ ref: 'CommentMetadata' }),
)

export type CommentMetadata = v.InferOutput<typeof CommentMetadataSchema>

export const ActivitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Type: v.intersect([
          ActivityTypeSchema,
          v.pipe(v.any(), v.description('The activity type.')),
        ]),
        TimeStamp: v.intersect([
          TimestampTypeSchema,
          v.pipe(v.any(), v.description('The timestamp when the action was performed.')),
        ]),
        IsIndirectActivity: v.intersect([
          BooleanTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether an activity is indirect or direct. An indirect activity results from a direct activity performed on a parent resource. For example, sharing a parent folder (the direct activity) shares all of the subfolders and documents within the parent folder (the indirect activity).',
            ),
          ),
        ]),
        OrganizationId: v.intersect([
          IdTypeSchema,
          v.pipe(v.any(), v.description('The ID of the organization.')),
        ]),
        Initiator: v.intersect([
          UserMetadataSchema,
          v.pipe(v.any(), v.description('The user who performed the action.')),
        ]),
        Participants: v.intersect([
          ParticipantsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The list of users or groups impacted by this action. This is an optional field and is filled for the following sharing activities: DOCUMENT_SHARED, DOCUMENT_SHARED, DOCUMENT_UNSHARED, FOLDER_SHARED, FOLDER_UNSHARED.',
            ),
          ),
        ]),
        ResourceMetadata: v.intersect([
          ResourceMetadataSchema,
          v.pipe(
            v.any(),
            v.description('The metadata of the resource involved in the user action.'),
          ),
        ]),
        OriginalParent: v.intersect([
          ResourceMetadataSchema,
          v.pipe(
            v.any(),
            v.description(
              'The original parent of the resource. This is an optional field and is filled for move activities.',
            ),
          ),
        ]),
        CommentMetadata: v.intersect([
          CommentMetadataSchema,
          v.pipe(
            v.any(),
            v.description(
              'Metadata of the commenting activity. This is an optional field and is filled for commenting activities.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Describes the activity information.'),
  ),
  v.metadata({ ref: 'Activity' }),
)

export type Activity = v.InferOutput<typeof ActivitySchema>

export const UserActivitiesSchema = v.pipe(
  v.array(ActivitySchema),
  v.metadata({ ref: 'UserActivities' }),
)

export type UserActivities = v.InferOutput<typeof UserActivitiesSchema>

export const SearchMarkerTypeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\u0000-\u00FF]+/), v.minCodePoints(1), v.maxCodePoints(12288)),
  v.metadata({ ref: 'SearchMarkerType' }),
)

export type SearchMarkerType = v.InferOutput<typeof SearchMarkerTypeSchema>

export const DescribeActivitiesResponseSchema = v.pipe(
  v.partial(
    v.object({
      UserActivities: v.intersect([
        UserActivitiesSchema,
        v.pipe(
          v.any(),
          v.description('The list of activities for the specified user and time period.'),
        ),
      ]),
      Marker: v.intersect([
        SearchMarkerTypeSchema,
        v.pipe(v.any(), v.description('The marker for the next set of results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeActivitiesResponse' }),
)

export type DescribeActivitiesResponse = v.InferOutput<typeof DescribeActivitiesResponseSchema>

export const CommentListSchema = v.pipe(v.array(CommentSchema), v.metadata({ ref: 'CommentList' }))

export type CommentList = v.InferOutput<typeof CommentListSchema>

export const MarkerTypeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\u0000-\u00FF]+/), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'MarkerType' }),
)

export type MarkerType = v.InferOutput<typeof MarkerTypeSchema>

export const DescribeCommentsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Comments: v.intersect([
        CommentListSchema,
        v.pipe(v.any(), v.description('The list of comments for the specified document version.')),
      ]),
      Marker: v.intersect([
        MarkerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The marker for the next set of results. This marker was received from a previous call.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeCommentsResponse' }),
)

export type DescribeCommentsResponse = v.InferOutput<typeof DescribeCommentsResponseSchema>

export const DocumentContentTypeSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'DocumentContentType' }),
)

export type DocumentContentType = v.InferOutput<typeof DocumentContentTypeSchema>

export const DocumentStatusTypeSchema = v.pipe(
  v.picklist(['INITIALIZED', 'ACTIVE']),
  v.metadata({ ref: 'DocumentStatusType' }),
)

export type DocumentStatusType = v.InferOutput<typeof DocumentStatusTypeSchema>

export const UrlTypeSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'UrlType' }),
)

export type UrlType = v.InferOutput<typeof UrlTypeSchema>

export const DocumentThumbnailUrlMapSchema = v.pipe(
  v.record(v.string(), UrlTypeSchema),
  v.metadata({ ref: 'DocumentThumbnailUrlMap' }),
)

export type DocumentThumbnailUrlMap = v.InferOutput<typeof DocumentThumbnailUrlMapSchema>

export const DocumentSourceUrlMapSchema = v.pipe(
  v.record(v.string(), UrlTypeSchema),
  v.metadata({ ref: 'DocumentSourceUrlMap' }),
)

export type DocumentSourceUrlMap = v.InferOutput<typeof DocumentSourceUrlMapSchema>

export const DocumentVersionMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          DocumentVersionIdTypeSchema,
          v.pipe(v.any(), v.description('The ID of the version.')),
        ]),
        Name: v.intersect([
          ResourceNameTypeSchema,
          v.pipe(v.any(), v.description('The name of the version.')),
        ]),
        ContentType: v.intersect([
          DocumentContentTypeSchema,
          v.pipe(v.any(), v.description('The content type of the document.')),
        ]),
        Size: v.intersect([
          SizeTypeSchema,
          v.pipe(v.any(), v.description('The size of the document, in bytes.')),
        ]),
        Signature: v.intersect([
          HashTypeSchema,
          v.pipe(v.any(), v.description('The signature of the document.')),
        ]),
        Status: v.intersect([
          DocumentStatusTypeSchema,
          v.pipe(v.any(), v.description('The status of the document.')),
        ]),
        CreatedTimestamp: v.intersect([
          TimestampTypeSchema,
          v.pipe(v.any(), v.description('The timestamp when the document was first uploaded.')),
        ]),
        ModifiedTimestamp: v.intersect([
          TimestampTypeSchema,
          v.pipe(v.any(), v.description('The timestamp when the document was last uploaded.')),
        ]),
        ContentCreatedTimestamp: v.intersect([
          TimestampTypeSchema,
          v.pipe(
            v.any(),
            v.description('The timestamp when the content of the document was originally created.'),
          ),
        ]),
        ContentModifiedTimestamp: v.intersect([
          TimestampTypeSchema,
          v.pipe(
            v.any(),
            v.description('The timestamp when the content of the document was modified.'),
          ),
        ]),
        CreatorId: v.intersect([
          IdTypeSchema,
          v.pipe(v.any(), v.description('The ID of the creator.')),
        ]),
        Thumbnail: v.intersect([
          DocumentThumbnailUrlMapSchema,
          v.pipe(v.any(), v.description('The thumbnail of the document.')),
        ]),
        Source: v.intersect([
          DocumentSourceUrlMapSchema,
          v.pipe(v.any(), v.description('The source of the document.')),
        ]),
      }),
    ),
    v.description('Describes a version of a document.'),
  ),
  v.metadata({ ref: 'DocumentVersionMetadata' }),
)

export type DocumentVersionMetadata = v.InferOutput<typeof DocumentVersionMetadataSchema>

export const DocumentVersionMetadataListSchema = v.pipe(
  v.array(DocumentVersionMetadataSchema),
  v.metadata({ ref: 'DocumentVersionMetadataList' }),
)

export type DocumentVersionMetadataList = v.InferOutput<typeof DocumentVersionMetadataListSchema>

export const PageMarkerTypeSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'PageMarkerType' }),
)

export type PageMarkerType = v.InferOutput<typeof PageMarkerTypeSchema>

export const DescribeDocumentVersionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      DocumentVersions: v.intersect([
        DocumentVersionMetadataListSchema,
        v.pipe(v.any(), v.description('The document versions.')),
      ]),
      Marker: v.intersect([
        PageMarkerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeDocumentVersionsResponse' }),
)

export type DescribeDocumentVersionsResponse = v.InferOutput<
  typeof DescribeDocumentVersionsResponseSchema
>

export const InvalidPasswordExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidPasswordException' }),
)

export type InvalidPasswordException = v.InferOutput<typeof InvalidPasswordExceptionSchema>

export const FolderMetadataListSchema = v.pipe(
  v.array(FolderMetadataSchema),
  v.metadata({ ref: 'FolderMetadataList' }),
)

export type FolderMetadataList = v.InferOutput<typeof FolderMetadataListSchema>

export const DocumentMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          ResourceIdTypeSchema,
          v.pipe(v.any(), v.description('The ID of the document.')),
        ]),
        CreatorId: v.intersect([
          IdTypeSchema,
          v.pipe(v.any(), v.description('The ID of the creator.')),
        ]),
        ParentFolderId: v.intersect([
          ResourceIdTypeSchema,
          v.pipe(v.any(), v.description('The ID of the parent folder.')),
        ]),
        CreatedTimestamp: v.intersect([
          TimestampTypeSchema,
          v.pipe(v.any(), v.description('The time when the document was created.')),
        ]),
        ModifiedTimestamp: v.intersect([
          TimestampTypeSchema,
          v.pipe(v.any(), v.description('The time when the document was updated.')),
        ]),
        LatestVersionMetadata: v.intersect([
          DocumentVersionMetadataSchema,
          v.pipe(v.any(), v.description('The latest version of the document.')),
        ]),
        ResourceState: v.intersect([
          ResourceStateTypeSchema,
          v.pipe(v.any(), v.description('The resource state.')),
        ]),
        Labels: v.intersect([
          SharedLabelsSchema,
          v.pipe(v.any(), v.description('List of labels on the document.')),
        ]),
      }),
    ),
    v.description('Describes the document.'),
  ),
  v.metadata({ ref: 'DocumentMetadata' }),
)

export type DocumentMetadata = v.InferOutput<typeof DocumentMetadataSchema>

export const DocumentMetadataListSchema = v.pipe(
  v.array(DocumentMetadataSchema),
  v.metadata({ ref: 'DocumentMetadataList' }),
)

export type DocumentMetadataList = v.InferOutput<typeof DocumentMetadataListSchema>

export const DescribeFolderContentsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Folders: v.intersect([
        FolderMetadataListSchema,
        v.pipe(v.any(), v.description('The subfolders in the specified folder.')),
      ]),
      Documents: v.intersect([
        DocumentMetadataListSchema,
        v.pipe(v.any(), v.description('The documents in the specified folder.')),
      ]),
      Marker: v.intersect([
        PageMarkerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeFolderContentsResponse' }),
)

export type DescribeFolderContentsResponse = v.InferOutput<
  typeof DescribeFolderContentsResponseSchema
>

export const DescribeGroupsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Groups: v.intersect([
        GroupMetadataListSchema,
        v.pipe(v.any(), v.description('The list of groups.')),
      ]),
      Marker: v.intersect([
        MarkerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeGroupsResponse' }),
)

export type DescribeGroupsResponse = v.InferOutput<typeof DescribeGroupsResponseSchema>

export const SubscriptionListSchema = v.pipe(
  v.pipe(v.array(SubscriptionSchema), v.maxLength(256)),
  v.metadata({ ref: 'SubscriptionList' }),
)

export type SubscriptionList = v.InferOutput<typeof SubscriptionListSchema>

export const DescribeNotificationSubscriptionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Subscriptions: v.intersect([
        SubscriptionListSchema,
        v.pipe(v.any(), v.description('The subscriptions.')),
      ]),
      Marker: v.intersect([
        PageMarkerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeNotificationSubscriptionsResponse' }),
)

export type DescribeNotificationSubscriptionsResponse = v.InferOutput<
  typeof DescribeNotificationSubscriptionsResponseSchema
>

export const RolePermissionTypeSchema = v.pipe(
  v.picklist(['DIRECT', 'INHERITED']),
  v.metadata({ ref: 'RolePermissionType' }),
)

export type RolePermissionType = v.InferOutput<typeof RolePermissionTypeSchema>

export const PermissionInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Role: v.intersect([
          RoleTypeSchema,
          v.pipe(v.any(), v.description('The role of the user.')),
        ]),
        Type: v.intersect([
          RolePermissionTypeSchema,
          v.pipe(v.any(), v.description('The type of permissions.')),
        ]),
      }),
    ),
    v.description('Describes the permissions.'),
  ),
  v.metadata({ ref: 'PermissionInfo' }),
)

export type PermissionInfo = v.InferOutput<typeof PermissionInfoSchema>

export const PermissionInfoListSchema = v.pipe(
  v.array(PermissionInfoSchema),
  v.metadata({ ref: 'PermissionInfoList' }),
)

export type PermissionInfoList = v.InferOutput<typeof PermissionInfoListSchema>

export const PrincipalSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([IdTypeSchema, v.pipe(v.any(), v.description('The ID of the resource.'))]),
        Type: v.intersect([
          PrincipalTypeSchema,
          v.pipe(v.any(), v.description('The type of resource.')),
        ]),
        Roles: v.intersect([
          PermissionInfoListSchema,
          v.pipe(v.any(), v.description('The permission information for the resource.')),
        ]),
      }),
    ),
    v.description('Describes a resource.'),
  ),
  v.metadata({ ref: 'Principal' }),
)

export type Principal = v.InferOutput<typeof PrincipalSchema>

export const PrincipalListSchema = v.pipe(
  v.array(PrincipalSchema),
  v.metadata({ ref: 'PrincipalList' }),
)

export type PrincipalList = v.InferOutput<typeof PrincipalListSchema>

export const DescribeResourcePermissionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Principals: v.intersect([
        PrincipalListSchema,
        v.pipe(v.any(), v.description('The principals.')),
      ]),
      Marker: v.intersect([
        PageMarkerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeResourcePermissionsResponse' }),
)

export type DescribeResourcePermissionsResponse = v.InferOutput<
  typeof DescribeResourcePermissionsResponseSchema
>

export const DescribeRootFoldersResponseSchema = v.pipe(
  v.partial(
    v.object({
      Folders: v.intersect([
        FolderMetadataListSchema,
        v.pipe(v.any(), v.description("The user's special folders.")),
      ]),
      Marker: v.intersect([
        PageMarkerTypeSchema,
        v.pipe(v.any(), v.description('The marker for the next set of results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeRootFoldersResponse' }),
)

export type DescribeRootFoldersResponse = v.InferOutput<typeof DescribeRootFoldersResponseSchema>

export const OrganizationUserListSchema = v.pipe(
  v.array(UserSchema),
  v.metadata({ ref: 'OrganizationUserList' }),
)

export type OrganizationUserList = v.InferOutput<typeof OrganizationUserListSchema>

export const DescribeUsersResponseSchema = v.pipe(
  v.partial(
    v.object({
      Users: v.intersect([
        OrganizationUserListSchema,
        v.pipe(v.any(), v.description('The users.')),
      ]),
      TotalNumberOfUsers: v.intersect([
        SizeTypeSchema,
        v.pipe(
          v.any(),
          v.description('The total number of users included in the results.'),
          v.metadata({ deprecated: true }),
        ),
      ]),
      Marker: v.intersect([
        PageMarkerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeUsersResponse' }),
)

export type DescribeUsersResponse = v.InferOutput<typeof DescribeUsersResponseSchema>

export const RequestedEntityTooLargeExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'RequestedEntityTooLargeException' }),
)

export type RequestedEntityTooLargeException = v.InferOutput<
  typeof RequestedEntityTooLargeExceptionSchema
>

export const GetCurrentUserResponseSchema = v.pipe(
  v.partial(
    v.object({
      User: v.intersect([UserSchema, v.pipe(v.any(), v.description('Metadata of the user.'))]),
    }),
  ),
  v.metadata({ ref: 'GetCurrentUserResponse' }),
)

export type GetCurrentUserResponse = v.InferOutput<typeof GetCurrentUserResponseSchema>

export const CustomMetadataMapSchema = v.pipe(
  v.record(v.string(), CustomMetadataValueTypeSchema),
  v.metadata({ ref: 'CustomMetadataMap' }),
)

export type CustomMetadataMap = v.InferOutput<typeof CustomMetadataMapSchema>

export const GetDocumentResponseSchema = v.pipe(
  v.partial(
    v.object({
      Metadata: v.intersect([
        DocumentMetadataSchema,
        v.pipe(v.any(), v.description('The metadata details of the document.')),
      ]),
      CustomMetadata: v.intersect([
        CustomMetadataMapSchema,
        v.pipe(v.any(), v.description('The custom metadata on the document.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetDocumentResponse' }),
)

export type GetDocumentResponse = v.InferOutput<typeof GetDocumentResponseSchema>

export const ResourcePathComponentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          IdTypeSchema,
          v.pipe(v.any(), v.description('The ID of the resource path.')),
        ]),
        Name: v.intersect([
          ResourceNameTypeSchema,
          v.pipe(v.any(), v.description('The name of the resource path.')),
        ]),
      }),
    ),
    v.description('Describes the resource path.'),
  ),
  v.metadata({ ref: 'ResourcePathComponent' }),
)

export type ResourcePathComponent = v.InferOutput<typeof ResourcePathComponentSchema>

export const ResourcePathComponentListSchema = v.pipe(
  v.array(ResourcePathComponentSchema),
  v.metadata({ ref: 'ResourcePathComponentList' }),
)

export type ResourcePathComponentList = v.InferOutput<typeof ResourcePathComponentListSchema>

export const ResourcePathSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Components: v.intersect([
          ResourcePathComponentListSchema,
          v.pipe(v.any(), v.description('The components of the resource path.')),
        ]),
      }),
    ),
    v.description('Describes the path information of a resource.'),
  ),
  v.metadata({ ref: 'ResourcePath' }),
)

export type ResourcePath = v.InferOutput<typeof ResourcePathSchema>

export const GetDocumentPathResponseSchema = v.pipe(
  v.partial(
    v.object({
      Path: v.intersect([
        ResourcePathSchema,
        v.pipe(v.any(), v.description('The path information.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetDocumentPathResponse' }),
)

export type GetDocumentPathResponse = v.InferOutput<typeof GetDocumentPathResponseSchema>

export const GetDocumentVersionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Metadata: v.intersect([
        DocumentVersionMetadataSchema,
        v.pipe(v.any(), v.description('The version metadata.')),
      ]),
      CustomMetadata: v.intersect([
        CustomMetadataMapSchema,
        v.pipe(v.any(), v.description('The custom metadata on the document version.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetDocumentVersionResponse' }),
)

export type GetDocumentVersionResponse = v.InferOutput<typeof GetDocumentVersionResponseSchema>

export const GetFolderResponseSchema = v.pipe(
  v.partial(
    v.object({
      Metadata: v.intersect([
        FolderMetadataSchema,
        v.pipe(v.any(), v.description('The metadata of the folder.')),
      ]),
      CustomMetadata: v.intersect([
        CustomMetadataMapSchema,
        v.pipe(v.any(), v.description('The custom metadata on the folder.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetFolderResponse' }),
)

export type GetFolderResponse = v.InferOutput<typeof GetFolderResponseSchema>

export const GetFolderPathResponseSchema = v.pipe(
  v.partial(
    v.object({
      Path: v.intersect([
        ResourcePathSchema,
        v.pipe(v.any(), v.description('The path information.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetFolderPathResponse' }),
)

export type GetFolderPathResponse = v.InferOutput<typeof GetFolderPathResponseSchema>

export const GetResourcesResponseSchema = v.pipe(
  v.partial(
    v.object({
      Folders: v.intersect([
        FolderMetadataListSchema,
        v.pipe(v.any(), v.description('The folders in the specified folder.')),
      ]),
      Documents: v.intersect([
        DocumentMetadataListSchema,
        v.pipe(v.any(), v.description('The documents in the specified collection.')),
      ]),
      Marker: v.intersect([
        PageMarkerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetResourcesResponse' }),
)

export type GetResourcesResponse = v.InferOutput<typeof GetResourcesResponseSchema>

export const HeaderValueTypeSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'HeaderValueType' }),
)

export type HeaderValueType = v.InferOutput<typeof HeaderValueTypeSchema>

export const SignedHeaderMapSchema = v.pipe(
  v.record(v.string(), HeaderValueTypeSchema),
  v.metadata({ ref: 'SignedHeaderMap' }),
)

export type SignedHeaderMap = v.InferOutput<typeof SignedHeaderMapSchema>

export const UploadMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        UploadUrl: v.intersect([
          UrlTypeSchema,
          v.pipe(v.any(), v.description('The URL of the upload.')),
        ]),
        SignedHeaders: v.intersect([
          SignedHeaderMapSchema,
          v.pipe(v.any(), v.description('The signed headers.')),
        ]),
      }),
    ),
    v.description('Describes the upload.'),
  ),
  v.metadata({ ref: 'UploadMetadata' }),
)

export type UploadMetadata = v.InferOutput<typeof UploadMetadataSchema>

export const InitiateDocumentVersionUploadResponseSchema = v.pipe(
  v.partial(
    v.object({
      Metadata: v.intersect([
        DocumentMetadataSchema,
        v.pipe(v.any(), v.description('The document metadata.')),
      ]),
      UploadMetadata: v.intersect([
        UploadMetadataSchema,
        v.pipe(v.any(), v.description('The upload metadata.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'InitiateDocumentVersionUploadResponse' }),
)

export type InitiateDocumentVersionUploadResponse = v.InferOutput<
  typeof InitiateDocumentVersionUploadResponseSchema
>

export const StorageLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'StorageLimitExceededException' }),
)

export type StorageLimitExceededException = v.InferOutput<
  typeof StorageLimitExceededExceptionSchema
>

export const StorageLimitWillExceedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'StorageLimitWillExceedException' }),
)

export type StorageLimitWillExceedException = v.InferOutput<
  typeof StorageLimitWillExceedExceptionSchema
>

export const DraftUploadOutOfSyncExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DraftUploadOutOfSyncException' }),
)

export type DraftUploadOutOfSyncException = v.InferOutput<
  typeof DraftUploadOutOfSyncExceptionSchema
>

export const ResourceAlreadyCheckedOutExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceAlreadyCheckedOutException' }),
)

export type ResourceAlreadyCheckedOutException = v.InferOutput<
  typeof ResourceAlreadyCheckedOutExceptionSchema
>

export const ResponseItemTypeSchema = v.pipe(
  v.picklist(['DOCUMENT', 'FOLDER', 'COMMENT', 'DOCUMENT_VERSION']),
  v.metadata({ ref: 'ResponseItemType' }),
)

export type ResponseItemType = v.InferOutput<typeof ResponseItemTypeSchema>

export const ResponseItemWebUrlSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\u0020-\uFFFF]+/), v.minCodePoints(1), v.maxCodePoints(512)),
  v.metadata({ ref: 'ResponseItemWebUrl' }),
)

export type ResponseItemWebUrl = v.InferOutput<typeof ResponseItemWebUrlSchema>

export const ResponseItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ResourceType: v.intersect([
          ResponseItemTypeSchema,
          v.pipe(v.any(), v.description('The type of item being returned.')),
        ]),
        WebUrl: v.intersect([
          ResponseItemWebUrlSchema,
          v.pipe(v.any(), v.description('The webUrl of the item being returned.')),
        ]),
        DocumentMetadata: v.intersect([
          DocumentMetadataSchema,
          v.pipe(v.any(), v.description('The document that matches the query.')),
        ]),
        FolderMetadata: v.intersect([
          FolderMetadataSchema,
          v.pipe(v.any(), v.description('The folder that matches the query.')),
        ]),
        CommentMetadata: v.intersect([
          CommentMetadataSchema,
          v.pipe(v.any(), v.description('The comment that matches the query.')),
        ]),
        DocumentVersionMetadata: v.intersect([
          DocumentVersionMetadataSchema,
          v.pipe(v.any(), v.description('The document version that matches the metadata.')),
        ]),
      }),
    ),
    v.description(
      'List of Documents, Folders, Comments, and Document Versions matching the query.',
    ),
  ),
  v.metadata({ ref: 'ResponseItem' }),
)

export type ResponseItem = v.InferOutput<typeof ResponseItemSchema>

export const ResponseItemsListSchema = v.pipe(
  v.pipe(v.array(ResponseItemSchema), v.maxLength(100)),
  v.metadata({ ref: 'ResponseItemsList' }),
)

export type ResponseItemsList = v.InferOutput<typeof ResponseItemsListSchema>

export const NextMarkerTypeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\d]+/), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'NextMarkerType' }),
)

export type NextMarkerType = v.InferOutput<typeof NextMarkerTypeSchema>

export const SearchResourcesResponseSchema = v.pipe(
  v.partial(
    v.object({
      Items: v.intersect([
        ResponseItemsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'List of Documents, Folders, Comments, and Document Versions matching the query.',
          ),
        ),
      ]),
      Marker: v.intersect([
        NextMarkerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'SearchResourcesResponse' }),
)

export type SearchResourcesResponse = v.InferOutput<typeof SearchResourcesResponseSchema>

export const SearchQueryScopeTypeSchema = v.pipe(
  v.picklist(['NAME', 'CONTENT']),
  v.metadata({ ref: 'SearchQueryScopeType' }),
)

export type SearchQueryScopeType = v.InferOutput<typeof SearchQueryScopeTypeSchema>

export const AdditionalResponseFieldTypeSchema = v.pipe(
  v.literal('WEBURL'),
  v.metadata({ ref: 'AdditionalResponseFieldType' }),
)

export type AdditionalResponseFieldType = v.InferOutput<typeof AdditionalResponseFieldTypeSchema>

export const LanguageCodeTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'LanguageCodeType' }),
)

export type LanguageCodeType = v.InferOutput<typeof LanguageCodeTypeSchema>

export const TextLocaleTypeListSchema = v.pipe(
  v.pipe(v.array(LanguageCodeTypeSchema), v.maxLength(1)),
  v.metadata({ ref: 'TextLocaleTypeList' }),
)

export type TextLocaleTypeList = v.InferOutput<typeof TextLocaleTypeListSchema>

export const ContentCategoryTypeSchema = v.pipe(
  v.picklist([
    'IMAGE',
    'DOCUMENT',
    'PDF',
    'SPREADSHEET',
    'PRESENTATION',
    'AUDIO',
    'VIDEO',
    'SOURCE_CODE',
    'OTHER',
  ]),
  v.metadata({ ref: 'ContentCategoryType' }),
)

export type ContentCategoryType = v.InferOutput<typeof ContentCategoryTypeSchema>

export const SearchContentCategoryTypeListSchema = v.pipe(
  v.pipe(v.array(ContentCategoryTypeSchema), v.maxLength(9)),
  v.metadata({ ref: 'SearchContentCategoryTypeList' }),
)

export type SearchContentCategoryTypeList = v.InferOutput<
  typeof SearchContentCategoryTypeListSchema
>

export const SearchResourceTypeSchema = v.pipe(
  v.picklist(['FOLDER', 'DOCUMENT', 'COMMENT', 'DOCUMENT_VERSION']),
  v.metadata({ ref: 'SearchResourceType' }),
)

export type SearchResourceType = v.InferOutput<typeof SearchResourceTypeSchema>

export const SearchResourceTypeListSchema = v.pipe(
  v.pipe(v.array(SearchResourceTypeSchema), v.maxLength(4)),
  v.metadata({ ref: 'SearchResourceTypeList' }),
)

export type SearchResourceTypeList = v.InferOutput<typeof SearchResourceTypeListSchema>

export const SearchLabelSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'SearchLabel' }),
)

export type SearchLabel = v.InferOutput<typeof SearchLabelSchema>

export const SearchLabelListSchema = v.pipe(
  v.pipe(v.array(SearchLabelSchema), v.maxLength(10)),
  v.metadata({ ref: 'SearchLabelList' }),
)

export type SearchLabelList = v.InferOutput<typeof SearchLabelListSchema>

export const PrincipalRoleTypeSchema = v.pipe(
  v.picklist(['VIEWER', 'CONTRIBUTOR', 'OWNER', 'COOWNER']),
  v.metadata({ ref: 'PrincipalRoleType' }),
)

export type PrincipalRoleType = v.InferOutput<typeof PrincipalRoleTypeSchema>

export const SearchPrincipalRoleListSchema = v.pipe(
  v.pipe(v.array(PrincipalRoleTypeSchema), v.maxLength(4)),
  v.metadata({ ref: 'SearchPrincipalRoleList' }),
)

export type SearchPrincipalRoleList = v.InferOutput<typeof SearchPrincipalRoleListSchema>

export const SearchPrincipalTypeSchema = v.pipe(
  v.pipe(
    v.object({
      Id: v.intersect([IdTypeSchema, v.pipe(v.any(), v.description('UserIds or GroupIds.'))]),
      Roles: v.optional(
        v.intersect([
          SearchPrincipalRoleListSchema,
          v.pipe(v.any(), v.description('The Role of a User or Group.')),
        ]),
      ),
    }),
    v.description('Filter based on UserIds or GroupIds.'),
  ),
  v.metadata({ ref: 'SearchPrincipalType' }),
)

export type SearchPrincipalType = v.InferOutput<typeof SearchPrincipalTypeSchema>

export const SearchPrincipalTypeListSchema = v.pipe(
  v.pipe(v.array(SearchPrincipalTypeSchema), v.maxLength(10)),
  v.metadata({ ref: 'SearchPrincipalTypeList' }),
)

export type SearchPrincipalTypeList = v.InferOutput<typeof SearchPrincipalTypeListSchema>

export const SearchAncestorIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'SearchAncestorId' }),
)

export type SearchAncestorId = v.InferOutput<typeof SearchAncestorIdSchema>

export const SearchAncestorIdListSchema = v.pipe(
  v.pipe(v.array(SearchAncestorIdSchema), v.maxLength(10)),
  v.metadata({ ref: 'SearchAncestorIdList' }),
)

export type SearchAncestorIdList = v.InferOutput<typeof SearchAncestorIdListSchema>

export const SearchCollectionTypeSchema = v.pipe(
  v.picklist(['OWNED', 'SHARED_WITH_ME']),
  v.metadata({ ref: 'SearchCollectionType' }),
)

export type SearchCollectionType = v.InferOutput<typeof SearchCollectionTypeSchema>

export const SearchCollectionTypeListSchema = v.pipe(
  v.pipe(v.array(SearchCollectionTypeSchema), v.maxLength(2)),
  v.metadata({ ref: 'SearchCollectionTypeList' }),
)

export type SearchCollectionTypeList = v.InferOutput<typeof SearchCollectionTypeListSchema>

export const LongTypeSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'LongType' }),
)

export type LongType = v.InferOutput<typeof LongTypeSchema>

export const LongRangeTypeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        StartValue: v.intersect([
          LongTypeSchema,
          v.pipe(v.any(), v.description('The size start range (in bytes).')),
        ]),
        EndValue: v.intersect([
          LongTypeSchema,
          v.pipe(v.any(), v.description('The size end range (in bytes).')),
        ]),
      }),
    ),
    v.description('Filter based on size (in bytes).'),
  ),
  v.metadata({ ref: 'LongRangeType' }),
)

export type LongRangeType = v.InferOutput<typeof LongRangeTypeSchema>

export const DateRangeTypeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        StartValue: v.intersect([
          TimestampTypeSchema,
          v.pipe(v.any(), v.description('Timestamp range start value (in epochs)')),
        ]),
        EndValue: v.intersect([
          TimestampTypeSchema,
          v.pipe(v.any(), v.description('Timestamp range end value (in epochs).')),
        ]),
      }),
    ),
    v.description('Filters results based on timestamp range (in epochs).'),
  ),
  v.metadata({ ref: 'DateRangeType' }),
)

export type DateRangeType = v.InferOutput<typeof DateRangeTypeSchema>

export const OrderByFieldTypeSchema = v.pipe(
  v.picklist(['RELEVANCE', 'NAME', 'SIZE', 'CREATED_TIMESTAMP', 'MODIFIED_TIMESTAMP']),
  v.metadata({ ref: 'OrderByFieldType' }),
)

export type OrderByFieldType = v.InferOutput<typeof OrderByFieldTypeSchema>

export const SortOrderSchema = v.pipe(v.picklist(['ASC', 'DESC']), v.metadata({ ref: 'SortOrder' }))

export type SortOrder = v.InferOutput<typeof SortOrderSchema>

export const SearchSortResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Field: v.intersect([
          OrderByFieldTypeSchema,
          v.pipe(v.any(), v.description('Sort search results based on this field name.')),
        ]),
        Order: v.intersect([SortOrderSchema, v.pipe(v.any(), v.description('Sort direction.'))]),
      }),
    ),
    v.description('The result of the sort operation.'),
  ),
  v.metadata({ ref: 'SearchSortResult' }),
)

export type SearchSortResult = v.InferOutput<typeof SearchSortResultSchema>

export const UpdateUserResponseSchema = v.pipe(
  v.partial(
    v.object({
      User: v.intersect([UserSchema, v.pipe(v.any(), v.description('The user information.'))]),
    }),
  ),
  v.metadata({ ref: 'UpdateUserResponse' }),
)

export type UpdateUserResponse = v.InferOutput<typeof UpdateUserResponseSchema>

export const IllegalUserStateExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'IllegalUserStateException' }),
)

export type IllegalUserStateException = v.InferOutput<typeof IllegalUserStateExceptionSchema>

export const DeactivatingLastSystemUserExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DeactivatingLastSystemUserException' }),
)

export type DeactivatingLastSystemUserException = v.InferOutput<
  typeof DeactivatingLastSystemUserExceptionSchema
>

export const AuthenticationHeaderTypeSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8199)),
  v.metadata({ ref: 'AuthenticationHeaderType' }),
)

export type AuthenticationHeaderType = v.InferOutput<typeof AuthenticationHeaderTypeSchema>

export const AbortDocumentVersionUploadRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'AbortDocumentVersionUploadRequest' }),
)

export type AbortDocumentVersionUploadRequest = v.InferOutput<
  typeof AbortDocumentVersionUploadRequestSchema
>

export const ActivateUserRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ActivateUserRequest' }),
)

export type ActivateUserRequest = v.InferOutput<typeof ActivateUserRequestSchema>

export const ActivityNamesFilterTypeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\w,]+/), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'ActivityNamesFilterType' }),
)

export type ActivityNamesFilterType = v.InferOutput<typeof ActivityNamesFilterTypeSchema>

export const SharePrincipalListSchema = v.pipe(
  v.array(SharePrincipalSchema),
  v.metadata({ ref: 'SharePrincipalList' }),
)

export type SharePrincipalList = v.InferOutput<typeof SharePrincipalListSchema>

export const NotificationOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SendEmail: v.intersect([
          BooleanTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Boolean value to indicate an email notification should be sent to the recipients.',
            ),
          ),
        ]),
        EmailMessage: v.intersect([
          MessageTypeSchema,
          v.pipe(v.any(), v.description('Text value to be included in the email body.')),
        ]),
      }),
    ),
    v.description('Set of options which defines notification preferences of given action.'),
  ),
  v.metadata({ ref: 'NotificationOptions' }),
)

export type NotificationOptions = v.InferOutput<typeof NotificationOptionsSchema>

export const AddResourcePermissionsRequestSchema = v.pipe(
  v.object({
    Principals: v.intersect([
      SharePrincipalListSchema,
      v.pipe(
        v.any(),
        v.description('The users, groups, or organization being granted permission.'),
      ),
    ]),
    NotificationOptions: v.optional(
      v.intersect([
        NotificationOptionsSchema,
        v.pipe(v.any(), v.description('The notification options.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'AddResourcePermissionsRequest' }),
)

export type AddResourcePermissionsRequest = v.InferOutput<
  typeof AddResourcePermissionsRequestSchema
>

export const AdditionalResponseFieldsListSchema = v.pipe(
  v.array(AdditionalResponseFieldTypeSchema),
  v.metadata({ ref: 'AdditionalResponseFieldsList' }),
)

export type AdditionalResponseFieldsList = v.InferOutput<typeof AdditionalResponseFieldsListSchema>

export const BooleanEnumTypeSchema = v.pipe(
  v.picklist(['TRUE', 'FALSE']),
  v.metadata({ ref: 'BooleanEnumType' }),
)

export type BooleanEnumType = v.InferOutput<typeof BooleanEnumTypeSchema>

export const CreateCommentRequestSchema = v.pipe(
  v.object({
    ParentId: v.optional(
      v.intersect([
        CommentIdTypeSchema,
        v.pipe(v.any(), v.description('The ID of the parent comment.')),
      ]),
    ),
    ThreadId: v.optional(
      v.intersect([
        CommentIdTypeSchema,
        v.pipe(v.any(), v.description('The ID of the root comment in the thread.')),
      ]),
    ),
    Text: v.intersect([
      CommentTextTypeSchema,
      v.pipe(v.any(), v.description('The text of the comment.')),
    ]),
    Visibility: v.optional(
      v.intersect([
        CommentVisibilityTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The visibility of the comment. Options are either PRIVATE, where the comment is visible only to the comment author and document owner and co-owners, or PUBLIC, where the comment is visible to document owners, co-owners, and contributors.',
          ),
        ),
      ]),
    ),
    NotifyCollaborators: v.optional(
      v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Set this parameter to TRUE to send an email out to the document collaborators after the comment is created.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateCommentRequest' }),
)

export type CreateCommentRequest = v.InferOutput<typeof CreateCommentRequestSchema>

export const CreateCustomMetadataRequestSchema = v.pipe(
  v.object({
    CustomMetadata: v.intersect([
      CustomMetadataMapSchema,
      v.pipe(v.any(), v.description('Custom metadata in the form of name-value pairs.')),
    ]),
  }),
  v.metadata({ ref: 'CreateCustomMetadataRequest' }),
)

export type CreateCustomMetadataRequest = v.InferOutput<typeof CreateCustomMetadataRequestSchema>

export const CreateFolderRequestSchema = v.pipe(
  v.object({
    Name: v.optional(
      v.intersect([
        ResourceNameTypeSchema,
        v.pipe(v.any(), v.description('The name of the new folder.')),
      ]),
    ),
    ParentFolderId: v.intersect([
      ResourceIdTypeSchema,
      v.pipe(v.any(), v.description('The ID of the parent folder.')),
    ]),
  }),
  v.metadata({ ref: 'CreateFolderRequest' }),
)

export type CreateFolderRequest = v.InferOutput<typeof CreateFolderRequestSchema>

export const CreateLabelsRequestSchema = v.pipe(
  v.object({
    Labels: v.intersect([
      SharedLabelsSchema,
      v.pipe(v.any(), v.description('List of labels to add to the resource.')),
    ]),
  }),
  v.metadata({ ref: 'CreateLabelsRequest' }),
)

export type CreateLabelsRequest = v.InferOutput<typeof CreateLabelsRequestSchema>

export const SubscriptionTypeSchema = v.pipe(
  v.literal('ALL'),
  v.metadata({ ref: 'SubscriptionType' }),
)

export type SubscriptionType = v.InferOutput<typeof SubscriptionTypeSchema>

export const CreateNotificationSubscriptionRequestSchema = v.pipe(
  v.object({
    Endpoint: v.intersect([
      SubscriptionEndPointTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The endpoint to receive the notifications. If the protocol is HTTPS, the endpoint is a URL that begins with <code>https</code>.',
        ),
      ),
    ]),
    Protocol: v.intersect([
      SubscriptionProtocolTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The protocol to use. The supported value is https, which delivers JSON-encoded messages using HTTPS POST.',
        ),
      ),
    ]),
    SubscriptionType: v.intersect([
      SubscriptionTypeSchema,
      v.pipe(v.any(), v.description('The notification type.')),
    ]),
  }),
  v.metadata({ ref: 'CreateNotificationSubscriptionRequest' }),
)

export type CreateNotificationSubscriptionRequest = v.InferOutput<
  typeof CreateNotificationSubscriptionRequestSchema
>

export const PasswordTypeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(4), v.maxCodePoints(32)),
  v.metadata({ ref: 'PasswordType' }),
)

export type PasswordType = v.InferOutput<typeof PasswordTypeSchema>

export const CreateUserRequestSchema = v.pipe(
  v.object({
    OrganizationId: v.optional(
      v.intersect([IdTypeSchema, v.pipe(v.any(), v.description('The ID of the organization.'))]),
    ),
    Username: v.intersect([
      UsernameTypeSchema,
      v.pipe(v.any(), v.description('The login name of the user.')),
    ]),
    EmailAddress: v.optional(
      v.intersect([
        EmailAddressTypeSchema,
        v.pipe(v.any(), v.description('The email address of the user.')),
      ]),
    ),
    GivenName: v.intersect([
      UserAttributeValueTypeSchema,
      v.pipe(v.any(), v.description('The given name of the user.')),
    ]),
    Surname: v.intersect([
      UserAttributeValueTypeSchema,
      v.pipe(v.any(), v.description('The surname of the user.')),
    ]),
    Password: v.intersect([
      PasswordTypeSchema,
      v.pipe(v.any(), v.description('The password of the user.')),
    ]),
    TimeZoneId: v.optional(
      v.intersect([
        TimeZoneIdTypeSchema,
        v.pipe(v.any(), v.description('The time zone ID of the user.')),
      ]),
    ),
    StorageRule: v.optional(
      v.intersect([
        StorageRuleTypeSchema,
        v.pipe(v.any(), v.description('The amount of storage for the user.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateUserRequest' }),
)

export type CreateUserRequest = v.InferOutput<typeof CreateUserRequestSchema>

export const CustomMetadataKeyListSchema = v.pipe(
  v.pipe(v.array(CustomMetadataKeyTypeSchema), v.maxLength(8)),
  v.metadata({ ref: 'CustomMetadataKeyList' }),
)

export type CustomMetadataKeyList = v.InferOutput<typeof CustomMetadataKeyListSchema>

export const DeactivateUserRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeactivateUserRequest' }),
)

export type DeactivateUserRequest = v.InferOutput<typeof DeactivateUserRequestSchema>

export const DeleteCommentRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteCommentRequest' }),
)

export type DeleteCommentRequest = v.InferOutput<typeof DeleteCommentRequestSchema>

export const DeleteCustomMetadataRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteCustomMetadataRequest' }),
)

export type DeleteCustomMetadataRequest = v.InferOutput<typeof DeleteCustomMetadataRequestSchema>

export const DeleteDocumentRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteDocumentRequest' }),
)

export type DeleteDocumentRequest = v.InferOutput<typeof DeleteDocumentRequestSchema>

export const DeleteDocumentVersionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteDocumentVersionRequest' }),
)

export type DeleteDocumentVersionRequest = v.InferOutput<typeof DeleteDocumentVersionRequestSchema>

export const DeleteFolderContentsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteFolderContentsRequest' }),
)

export type DeleteFolderContentsRequest = v.InferOutput<typeof DeleteFolderContentsRequestSchema>

export const DeleteFolderRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteFolderRequest' }),
)

export type DeleteFolderRequest = v.InferOutput<typeof DeleteFolderRequestSchema>

export const DeleteLabelsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteLabelsRequest' }),
)

export type DeleteLabelsRequest = v.InferOutput<typeof DeleteLabelsRequestSchema>

export const DeleteNotificationSubscriptionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteNotificationSubscriptionRequest' }),
)

export type DeleteNotificationSubscriptionRequest = v.InferOutput<
  typeof DeleteNotificationSubscriptionRequestSchema
>

export const DeleteUserRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteUserRequest' }),
)

export type DeleteUserRequest = v.InferOutput<typeof DeleteUserRequestSchema>

export const LimitTypeSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(999)),
  v.metadata({ ref: 'LimitType' }),
)

export type LimitType = v.InferOutput<typeof LimitTypeSchema>

export const DescribeActivitiesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeActivitiesRequest' }),
)

export type DescribeActivitiesRequest = v.InferOutput<typeof DescribeActivitiesRequestSchema>

export const DescribeCommentsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeCommentsRequest' }),
)

export type DescribeCommentsRequest = v.InferOutput<typeof DescribeCommentsRequestSchema>

export const FieldNamesTypeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\w,]+/), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'FieldNamesType' }),
)

export type FieldNamesType = v.InferOutput<typeof FieldNamesTypeSchema>

export const DescribeDocumentVersionsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeDocumentVersionsRequest' }),
)

export type DescribeDocumentVersionsRequest = v.InferOutput<
  typeof DescribeDocumentVersionsRequestSchema
>

export const ResourceSortTypeSchema = v.pipe(
  v.picklist(['DATE', 'NAME']),
  v.metadata({ ref: 'ResourceSortType' }),
)

export type ResourceSortType = v.InferOutput<typeof ResourceSortTypeSchema>

export const OrderTypeSchema = v.pipe(
  v.picklist(['ASCENDING', 'DESCENDING']),
  v.metadata({ ref: 'OrderType' }),
)

export type OrderType = v.InferOutput<typeof OrderTypeSchema>

export const FolderContentTypeSchema = v.pipe(
  v.picklist(['ALL', 'DOCUMENT', 'FOLDER']),
  v.metadata({ ref: 'FolderContentType' }),
)

export type FolderContentType = v.InferOutput<typeof FolderContentTypeSchema>

export const DescribeFolderContentsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeFolderContentsRequest' }),
)

export type DescribeFolderContentsRequest = v.InferOutput<
  typeof DescribeFolderContentsRequestSchema
>

export const SearchQueryTypeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\u0020-\uFFFF]+/), v.minCodePoints(1), v.maxCodePoints(512)),
  v.metadata({ ref: 'SearchQueryType' }),
)

export type SearchQueryType = v.InferOutput<typeof SearchQueryTypeSchema>

export const PositiveIntegerTypeSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1)),
  v.metadata({ ref: 'PositiveIntegerType' }),
)

export type PositiveIntegerType = v.InferOutput<typeof PositiveIntegerTypeSchema>

export const DescribeGroupsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeGroupsRequest' }),
)

export type DescribeGroupsRequest = v.InferOutput<typeof DescribeGroupsRequestSchema>

export const DescribeNotificationSubscriptionsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeNotificationSubscriptionsRequest' }),
)

export type DescribeNotificationSubscriptionsRequest = v.InferOutput<
  typeof DescribeNotificationSubscriptionsRequestSchema
>

export const DescribeResourcePermissionsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeResourcePermissionsRequest' }),
)

export type DescribeResourcePermissionsRequest = v.InferOutput<
  typeof DescribeResourcePermissionsRequestSchema
>

export const DescribeRootFoldersRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeRootFoldersRequest' }),
)

export type DescribeRootFoldersRequest = v.InferOutput<typeof DescribeRootFoldersRequestSchema>

export const UserIdsTypeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[&\w+-.@, ]+/), v.minCodePoints(1), v.maxCodePoints(2000)),
  v.metadata({ ref: 'UserIdsType' }),
)

export type UserIdsType = v.InferOutput<typeof UserIdsTypeSchema>

export const UserFilterTypeSchema = v.pipe(
  v.picklist(['ALL', 'ACTIVE_PENDING']),
  v.metadata({ ref: 'UserFilterType' }),
)

export type UserFilterType = v.InferOutput<typeof UserFilterTypeSchema>

export const UserSortTypeSchema = v.pipe(
  v.picklist(['USER_NAME', 'FULL_NAME', 'STORAGE_LIMIT', 'USER_STATUS', 'STORAGE_USED']),
  v.metadata({ ref: 'UserSortType' }),
)

export type UserSortType = v.InferOutput<typeof UserSortTypeSchema>

export const DescribeUsersRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeUsersRequest' }),
)

export type DescribeUsersRequest = v.InferOutput<typeof DescribeUsersRequestSchema>

export const DocumentSourceTypeSchema = v.pipe(
  v.picklist(['ORIGINAL', 'WITH_COMMENTS']),
  v.metadata({ ref: 'DocumentSourceType' }),
)

export type DocumentSourceType = v.InferOutput<typeof DocumentSourceTypeSchema>

export const DocumentThumbnailTypeSchema = v.pipe(
  v.picklist(['SMALL', 'SMALL_HQ', 'LARGE']),
  v.metadata({ ref: 'DocumentThumbnailType' }),
)

export type DocumentThumbnailType = v.InferOutput<typeof DocumentThumbnailTypeSchema>

export const DocumentVersionStatusSchema = v.pipe(
  v.literal('ACTIVE'),
  v.metadata({ ref: 'DocumentVersionStatus' }),
)

export type DocumentVersionStatus = v.InferOutput<typeof DocumentVersionStatusSchema>

export const FiltersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TextLocales: v.intersect([
          TextLocaleTypeListSchema,
          v.pipe(v.any(), v.description('Filters by the locale of the content or comment.')),
        ]),
        ContentCategories: v.intersect([
          SearchContentCategoryTypeListSchema,
          v.pipe(v.any(), v.description('Filters by content category.')),
        ]),
        ResourceTypes: v.intersect([
          SearchResourceTypeListSchema,
          v.pipe(v.any(), v.description('Filters based on entity type.')),
        ]),
        Labels: v.intersect([
          SearchLabelListSchema,
          v.pipe(v.any(), v.description('Filter by labels using exact match.')),
        ]),
        Principals: v.intersect([
          SearchPrincipalTypeListSchema,
          v.pipe(v.any(), v.description('Filter based on UserIds or GroupIds.')),
        ]),
        AncestorIds: v.intersect([
          SearchAncestorIdListSchema,
          v.pipe(v.any(), v.description('Filter based on resource’s path.')),
        ]),
        SearchCollectionTypes: v.intersect([
          SearchCollectionTypeListSchema,
          v.pipe(v.any(), v.description('Filter based on file groupings.')),
        ]),
        SizeRange: v.intersect([
          LongRangeTypeSchema,
          v.pipe(v.any(), v.description('Filter based on size (in bytes).')),
        ]),
        CreatedRange: v.intersect([
          DateRangeTypeSchema,
          v.pipe(v.any(), v.description('Filter based on resource’s creation timestamp.')),
        ]),
        ModifiedRange: v.intersect([
          DateRangeTypeSchema,
          v.pipe(v.any(), v.description('Filter based on resource’s modified timestamp.')),
        ]),
      }),
    ),
    v.description('Filters results based on entity metadata.'),
  ),
  v.metadata({ ref: 'Filters' }),
)

export type Filters = v.InferOutput<typeof FiltersSchema>

export const GetCurrentUserRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetCurrentUserRequest' }),
)

export type GetCurrentUserRequest = v.InferOutput<typeof GetCurrentUserRequestSchema>

export const GetDocumentPathRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetDocumentPathRequest' }),
)

export type GetDocumentPathRequest = v.InferOutput<typeof GetDocumentPathRequestSchema>

export const GetDocumentRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetDocumentRequest' }),
)

export type GetDocumentRequest = v.InferOutput<typeof GetDocumentRequestSchema>

export const GetDocumentVersionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetDocumentVersionRequest' }),
)

export type GetDocumentVersionRequest = v.InferOutput<typeof GetDocumentVersionRequestSchema>

export const GetFolderPathRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetFolderPathRequest' }),
)

export type GetFolderPathRequest = v.InferOutput<typeof GetFolderPathRequestSchema>

export const GetFolderRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetFolderRequest' }),
)

export type GetFolderRequest = v.InferOutput<typeof GetFolderRequestSchema>

export const ResourceCollectionTypeSchema = v.pipe(
  v.literal('SHARED_WITH_ME'),
  v.metadata({ ref: 'ResourceCollectionType' }),
)

export type ResourceCollectionType = v.InferOutput<typeof ResourceCollectionTypeSchema>

export const GetResourcesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetResourcesRequest' }),
)

export type GetResourcesRequest = v.InferOutput<typeof GetResourcesRequestSchema>

export const HeaderNameTypeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\w-]+/), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'HeaderNameType' }),
)

export type HeaderNameType = v.InferOutput<typeof HeaderNameTypeSchema>

export const InitiateDocumentVersionUploadRequestSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        ResourceIdTypeSchema,
        v.pipe(v.any(), v.description('The ID of the document.')),
      ]),
      Name: v.intersect([
        ResourceNameTypeSchema,
        v.pipe(v.any(), v.description('The name of the document.')),
      ]),
      ContentCreatedTimestamp: v.intersect([
        TimestampTypeSchema,
        v.pipe(
          v.any(),
          v.description('The timestamp when the content of the document was originally created.'),
        ),
      ]),
      ContentModifiedTimestamp: v.intersect([
        TimestampTypeSchema,
        v.pipe(
          v.any(),
          v.description('The timestamp when the content of the document was modified.'),
        ),
      ]),
      ContentType: v.intersect([
        DocumentContentTypeSchema,
        v.pipe(v.any(), v.description('The content type of the document.')),
      ]),
      DocumentSizeInBytes: v.intersect([
        SizeTypeSchema,
        v.pipe(v.any(), v.description('The size of the document, in bytes.')),
      ]),
      ParentFolderId: v.intersect([
        ResourceIdTypeSchema,
        v.pipe(v.any(), v.description('The ID of the parent folder.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'InitiateDocumentVersionUploadRequest' }),
)

export type InitiateDocumentVersionUploadRequest = v.InferOutput<
  typeof InitiateDocumentVersionUploadRequestSchema
>

export const RemoveAllResourcePermissionsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'RemoveAllResourcePermissionsRequest' }),
)

export type RemoveAllResourcePermissionsRequest = v.InferOutput<
  typeof RemoveAllResourcePermissionsRequestSchema
>

export const RemoveResourcePermissionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'RemoveResourcePermissionRequest' }),
)

export type RemoveResourcePermissionRequest = v.InferOutput<
  typeof RemoveResourcePermissionRequestSchema
>

export const RestoreDocumentVersionsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'RestoreDocumentVersionsRequest' }),
)

export type RestoreDocumentVersionsRequest = v.InferOutput<
  typeof RestoreDocumentVersionsRequestSchema
>

export const SearchQueryScopeTypeListSchema = v.pipe(
  v.pipe(v.array(SearchQueryScopeTypeSchema), v.maxLength(2)),
  v.metadata({ ref: 'SearchQueryScopeTypeList' }),
)

export type SearchQueryScopeTypeList = v.InferOutput<typeof SearchQueryScopeTypeListSchema>

export const SearchResultSortListSchema = v.pipe(
  v.pipe(v.array(SearchSortResultSchema), v.maxLength(1)),
  v.metadata({ ref: 'SearchResultSortList' }),
)

export type SearchResultSortList = v.InferOutput<typeof SearchResultSortListSchema>

export const SearchResultsLimitTypeSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'SearchResultsLimitType' }),
)

export type SearchResultsLimitType = v.InferOutput<typeof SearchResultsLimitTypeSchema>

export const SearchResourcesRequestSchema = v.pipe(
  v.partial(
    v.object({
      QueryText: v.intersect([
        SearchQueryTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The String to search for. Searches across different text fields based on request parameters. Use double quotes around the query string for exact phrase matches.',
          ),
        ),
      ]),
      QueryScopes: v.intersect([
        SearchQueryScopeTypeListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filter based on the text field type. A Folder has only a name and no content. A Comment has only content and no name. A Document or Document Version has a name and content',
          ),
        ),
      ]),
      OrganizationId: v.intersect([
        IdTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters based on the resource owner OrgId. This is a mandatory parameter when using Admin SigV4 credentials.',
          ),
        ),
      ]),
      AdditionalResponseFields: v.intersect([
        AdditionalResponseFieldsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of attributes to include in the response. Used to request fields that are not normally returned in a standard response.',
          ),
        ),
      ]),
      Filters: v.intersect([
        FiltersSchema,
        v.pipe(v.any(), v.description('Filters results based on entity metadata.')),
      ]),
      OrderBy: v.intersect([
        SearchResultSortListSchema,
        v.pipe(v.any(), v.description('Order by results in one or more categories.')),
      ]),
      Limit: v.intersect([
        SearchResultsLimitTypeSchema,
        v.pipe(v.any(), v.description('Max results count per page.')),
      ]),
      Marker: v.intersect([
        NextMarkerTypeSchema,
        v.pipe(v.any(), v.description('The marker for the next set of results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'SearchResourcesRequest' }),
)

export type SearchResourcesRequest = v.InferOutput<typeof SearchResourcesRequestSchema>

export const UpdateDocumentRequestSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        ResourceNameTypeSchema,
        v.pipe(v.any(), v.description('The name of the document.')),
      ]),
      ParentFolderId: v.intersect([
        ResourceIdTypeSchema,
        v.pipe(v.any(), v.description('The ID of the parent folder.')),
      ]),
      ResourceState: v.intersect([
        ResourceStateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The resource state of the document. Only ACTIVE and RECYCLED are supported.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateDocumentRequest' }),
)

export type UpdateDocumentRequest = v.InferOutput<typeof UpdateDocumentRequestSchema>

export const UpdateDocumentVersionRequestSchema = v.pipe(
  v.partial(
    v.object({
      VersionStatus: v.intersect([
        DocumentVersionStatusSchema,
        v.pipe(v.any(), v.description('The status of the version.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateDocumentVersionRequest' }),
)

export type UpdateDocumentVersionRequest = v.InferOutput<typeof UpdateDocumentVersionRequestSchema>

export const UpdateFolderRequestSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        ResourceNameTypeSchema,
        v.pipe(v.any(), v.description('The name of the folder.')),
      ]),
      ParentFolderId: v.intersect([
        ResourceIdTypeSchema,
        v.pipe(v.any(), v.description('The ID of the parent folder.')),
      ]),
      ResourceState: v.intersect([
        ResourceStateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The resource state of the folder. Only ACTIVE and RECYCLED are accepted values from the API.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateFolderRequest' }),
)

export type UpdateFolderRequest = v.InferOutput<typeof UpdateFolderRequestSchema>

export const UpdateUserRequestSchema = v.pipe(
  v.partial(
    v.object({
      GivenName: v.intersect([
        UserAttributeValueTypeSchema,
        v.pipe(v.any(), v.description('The given name of the user.')),
      ]),
      Surname: v.intersect([
        UserAttributeValueTypeSchema,
        v.pipe(v.any(), v.description('The surname of the user.')),
      ]),
      Type: v.intersect([UserTypeSchema, v.pipe(v.any(), v.description('The type of the user.'))]),
      StorageRule: v.intersect([
        StorageRuleTypeSchema,
        v.pipe(v.any(), v.description('The amount of storage for the user.')),
      ]),
      TimeZoneId: v.intersect([
        TimeZoneIdTypeSchema,
        v.pipe(v.any(), v.description('The time zone ID of the user.')),
      ]),
      Locale: v.intersect([
        LocaleTypeSchema,
        v.pipe(v.any(), v.description('The locale of the user.')),
      ]),
      GrantPoweruserPrivileges: v.intersect([
        BooleanEnumTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Boolean value to determine whether the user is granted Power user privileges.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateUserRequest' }),
)

export type UpdateUserRequest = v.InferOutput<typeof UpdateUserRequestSchema>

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
