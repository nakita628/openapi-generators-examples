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

export const EntityNotExistsExceptionSchema = Type.Any({ ref: 'EntityNotExistsException' })

export type EntityNotExistsException = Static<typeof EntityNotExistsExceptionSchema>

export const ProhibitedStateExceptionSchema = Type.Any({ ref: 'ProhibitedStateException' })

export type ProhibitedStateException = Static<typeof ProhibitedStateExceptionSchema>

export const UnauthorizedOperationExceptionSchema = Type.Any({
  ref: 'UnauthorizedOperationException',
})

export type UnauthorizedOperationException = Static<typeof UnauthorizedOperationExceptionSchema>

export const UnauthorizedResourceAccessExceptionSchema = Type.Any({
  ref: 'UnauthorizedResourceAccessException',
})

export type UnauthorizedResourceAccessException = Static<
  typeof UnauthorizedResourceAccessExceptionSchema
>

export const FailedDependencyExceptionSchema = Type.Any({ ref: 'FailedDependencyException' })

export type FailedDependencyException = Static<typeof FailedDependencyExceptionSchema>

export const ServiceUnavailableExceptionSchema = Type.Any({ ref: 'ServiceUnavailableException' })

export type ServiceUnavailableException = Static<typeof ServiceUnavailableExceptionSchema>

export const ConcurrentModificationExceptionSchema = Type.Any({
  ref: 'ConcurrentModificationException',
})

export type ConcurrentModificationException = Static<typeof ConcurrentModificationExceptionSchema>

export const IdTypeSchema = Type.String({
  ref: 'IdType',
  pattern: '[&\\w+-.@]+',
  minLength: 1,
  maxLength: 256,
})

export type IdType = Static<typeof IdTypeSchema>

export const UsernameTypeSchema = Type.String({
  ref: 'UsernameType',
  pattern: '[\\w\\-+.]+(@[a-zA-Z0-9.\\-]+\\.[a-zA-Z]+)?',
  minLength: 1,
  maxLength: 256,
})

export type UsernameType = Static<typeof UsernameTypeSchema>

export const EmailAddressTypeSchema = Type.String({
  ref: 'EmailAddressType',
  pattern: '[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}',
  minLength: 1,
  maxLength: 256,
})

export type EmailAddressType = Static<typeof EmailAddressTypeSchema>

export const UserAttributeValueTypeSchema = Type.String({
  ref: 'UserAttributeValueType',
  minLength: 1,
  maxLength: 64,
})

export type UserAttributeValueType = Static<typeof UserAttributeValueTypeSchema>

export const ResourceIdTypeSchema = Type.String({
  ref: 'ResourceIdType',
  pattern: '[\\w+-.@]+',
  minLength: 1,
  maxLength: 128,
})

export type ResourceIdType = Static<typeof ResourceIdTypeSchema>

export const UserStatusTypeSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('INACTIVE'), Type.Literal('PENDING')],
  { ref: 'UserStatusType' },
)

export type UserStatusType = Static<typeof UserStatusTypeSchema>

export const UserTypeSchema = Type.Union(
  [
    Type.Literal('USER'),
    Type.Literal('ADMIN'),
    Type.Literal('POWERUSER'),
    Type.Literal('MINIMALUSER'),
    Type.Literal('WORKSPACESUSER'),
  ],
  { ref: 'UserType' },
)

export type UserType = Static<typeof UserTypeSchema>

export const TimestampTypeSchema = Type.String({ ref: 'TimestampType', format: 'date-time' })

export type TimestampType = Static<typeof TimestampTypeSchema>

export const TimeZoneIdTypeSchema = Type.String({
  ref: 'TimeZoneIdType',
  minLength: 1,
  maxLength: 256,
})

export type TimeZoneIdType = Static<typeof TimeZoneIdTypeSchema>

export const LocaleTypeSchema = Type.Union(
  [
    Type.Literal('en'),
    Type.Literal('fr'),
    Type.Literal('ko'),
    Type.Literal('de'),
    Type.Literal('es'),
    Type.Literal('ja'),
    Type.Literal('ru'),
    Type.Literal('zh_CN'),
    Type.Literal('zh_TW'),
    Type.Literal('pt_BR'),
    Type.Literal('default'),
  ],
  { ref: 'LocaleType' },
)

export type LocaleType = Static<typeof LocaleTypeSchema>

export const SizeTypeSchema = Type.Integer({ ref: 'SizeType' })

export type SizeType = Static<typeof SizeTypeSchema>

export const PositiveSizeTypeSchema = Type.Integer({ ref: 'PositiveSizeType', minimum: 0 })

export type PositiveSizeType = Static<typeof PositiveSizeTypeSchema>

export const StorageTypeSchema = Type.Union([Type.Literal('UNLIMITED'), Type.Literal('QUOTA')], {
  ref: 'StorageType',
})

export type StorageType = Static<typeof StorageTypeSchema>

export const StorageRuleTypeSchema = Type.Object(
  {
    StorageAllocatedInBytes: Type.Optional(
      Type.Intersect([
        PositiveSizeTypeSchema,
        Type.Any({ description: 'The amount of storage allocated, in bytes.' }),
      ]),
    ),
    StorageType: Type.Optional(
      Type.Intersect([StorageTypeSchema, Type.Any({ description: 'The type of storage.' })]),
    ),
  },
  { ref: 'StorageRuleType', description: 'Describes the storage for a user.' },
)

export type StorageRuleType = Static<typeof StorageRuleTypeSchema>

export const UserStorageMetadataSchema = Type.Object(
  {
    StorageUtilizedInBytes: Type.Optional(
      Type.Intersect([
        SizeTypeSchema,
        Type.Any({ description: 'The amount of storage used, in bytes.' }),
      ]),
    ),
    StorageRule: Type.Optional(
      Type.Intersect([StorageRuleTypeSchema, Type.Any({ description: 'The storage for a user.' })]),
    ),
  },
  { ref: 'UserStorageMetadata', description: 'Describes the storage for a user.' },
)

export type UserStorageMetadata = Static<typeof UserStorageMetadataSchema>

export const UserSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([IdTypeSchema, Type.Any({ description: 'The ID of the user.' })]),
    ),
    Username: Type.Optional(
      Type.Intersect([
        UsernameTypeSchema,
        Type.Any({ description: 'The login name of the user.' }),
      ]),
    ),
    EmailAddress: Type.Optional(
      Type.Intersect([
        EmailAddressTypeSchema,
        Type.Any({ description: 'The email address of the user.' }),
      ]),
    ),
    GivenName: Type.Optional(
      Type.Intersect([
        UserAttributeValueTypeSchema,
        Type.Any({ description: 'The given name of the user.' }),
      ]),
    ),
    Surname: Type.Optional(
      Type.Intersect([
        UserAttributeValueTypeSchema,
        Type.Any({ description: 'The surname of the user.' }),
      ]),
    ),
    OrganizationId: Type.Optional(
      Type.Intersect([IdTypeSchema, Type.Any({ description: 'The ID of the organization.' })]),
    ),
    RootFolderId: Type.Optional(
      Type.Intersect([
        ResourceIdTypeSchema,
        Type.Any({ description: 'The ID of the root folder.' }),
      ]),
    ),
    RecycleBinFolderId: Type.Optional(
      Type.Intersect([
        ResourceIdTypeSchema,
        Type.Any({ description: 'The ID of the recycle bin folder.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([UserStatusTypeSchema, Type.Any({ description: 'The status of the user.' })]),
    ),
    Type: Type.Optional(
      Type.Intersect([UserTypeSchema, Type.Any({ description: 'The type of user.' })]),
    ),
    CreatedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampTypeSchema,
        Type.Any({ description: 'The time when the user was created.' }),
      ]),
    ),
    ModifiedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampTypeSchema,
        Type.Any({ description: 'The time when the user was modified.' }),
      ]),
    ),
    TimeZoneId: Type.Optional(
      Type.Intersect([
        TimeZoneIdTypeSchema,
        Type.Any({ description: 'The time zone ID of the user.' }),
      ]),
    ),
    Locale: Type.Optional(
      Type.Intersect([LocaleTypeSchema, Type.Any({ description: 'The locale of the user.' })]),
    ),
    Storage: Type.Optional(
      Type.Intersect([
        UserStorageMetadataSchema,
        Type.Any({ description: 'The storage for the user.' }),
      ]),
    ),
  },
  { ref: 'User', description: 'Describes a user.' },
)

export type User = Static<typeof UserSchema>

export const ActivateUserResponseSchema = Type.Object(
  {
    User: Type.Optional(
      Type.Intersect([UserSchema, Type.Any({ description: 'The user information.' })]),
    ),
  },
  { ref: 'ActivateUserResponse' },
)

export type ActivateUserResponse = Static<typeof ActivateUserResponseSchema>

export const RoleTypeSchema = Type.Union(
  [
    Type.Literal('VIEWER'),
    Type.Literal('CONTRIBUTOR'),
    Type.Literal('OWNER'),
    Type.Literal('COOWNER'),
  ],
  { ref: 'RoleType' },
)

export type RoleType = Static<typeof RoleTypeSchema>

export const ShareStatusTypeSchema = Type.Union(
  [Type.Literal('SUCCESS'), Type.Literal('FAILURE')],
  { ref: 'ShareStatusType' },
)

export type ShareStatusType = Static<typeof ShareStatusTypeSchema>

export const MessageTypeSchema = Type.String({ ref: 'MessageType', minLength: 0, maxLength: 2048 })

export type MessageType = Static<typeof MessageTypeSchema>

export const ShareResultSchema = Type.Object(
  {
    PrincipalId: Type.Optional(
      Type.Intersect([IdTypeSchema, Type.Any({ description: 'The ID of the principal.' })]),
    ),
    InviteePrincipalId: Type.Optional(
      Type.Intersect([IdTypeSchema, Type.Any({ description: 'The ID of the invited user.' })]),
    ),
    Role: Type.Optional(Type.Intersect([RoleTypeSchema, Type.Any({ description: 'The role.' })])),
    Status: Type.Optional(
      Type.Intersect([ShareStatusTypeSchema, Type.Any({ description: 'The status.' })]),
    ),
    ShareId: Type.Optional(
      Type.Intersect([
        ResourceIdTypeSchema,
        Type.Any({ description: 'The ID of the resource that was shared.' }),
      ]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([MessageTypeSchema, Type.Any({ description: 'The status message.' })]),
    ),
  },
  { ref: 'ShareResult', description: 'Describes the share results of a resource.' },
)

export type ShareResult = Static<typeof ShareResultSchema>

export const ShareResultsListSchema = Type.Array(ShareResultSchema, { ref: 'ShareResultsList' })

export type ShareResultsList = Static<typeof ShareResultsListSchema>

export const AddResourcePermissionsResponseSchema = Type.Object(
  {
    ShareResults: Type.Optional(
      Type.Intersect([ShareResultsListSchema, Type.Any({ description: 'The share results.' })]),
    ),
  },
  { ref: 'AddResourcePermissionsResponse' },
)

export type AddResourcePermissionsResponse = Static<typeof AddResourcePermissionsResponseSchema>

export const PrincipalTypeSchema = Type.Union(
  [
    Type.Literal('USER'),
    Type.Literal('GROUP'),
    Type.Literal('INVITE'),
    Type.Literal('ANONYMOUS'),
    Type.Literal('ORGANIZATION'),
  ],
  { ref: 'PrincipalType' },
)

export type PrincipalType = Static<typeof PrincipalTypeSchema>

export const SharePrincipalSchema = Type.Object(
  {
    Id: Type.Intersect([IdTypeSchema, Type.Any({ description: 'The ID of the recipient.' })]),
    Type: Type.Intersect([
      PrincipalTypeSchema,
      Type.Any({ description: 'The type of the recipient.' }),
    ]),
    Role: Type.Intersect([RoleTypeSchema, Type.Any({ description: 'The role of the recipient.' })]),
  },
  { ref: 'SharePrincipal', description: 'Describes the recipient type and ID, if available.' },
)

export type SharePrincipal = Static<typeof SharePrincipalSchema>

export const BooleanTypeSchema = Type.Boolean({ ref: 'BooleanType' })

export type BooleanType = Static<typeof BooleanTypeSchema>

export const CommentIdTypeSchema = Type.String({
  ref: 'CommentIdType',
  pattern: '[\\w+-.@]+',
  minLength: 1,
  maxLength: 128,
})

export type CommentIdType = Static<typeof CommentIdTypeSchema>

export const CommentTextTypeSchema = Type.String({
  ref: 'CommentTextType',
  minLength: 1,
  maxLength: 2048,
})

export type CommentTextType = Static<typeof CommentTextTypeSchema>

export const CommentStatusTypeSchema = Type.Union(
  [Type.Literal('DRAFT'), Type.Literal('PUBLISHED'), Type.Literal('DELETED')],
  { ref: 'CommentStatusType' },
)

export type CommentStatusType = Static<typeof CommentStatusTypeSchema>

export const CommentVisibilityTypeSchema = Type.Union(
  [Type.Literal('PUBLIC'), Type.Literal('PRIVATE')],
  { ref: 'CommentVisibilityType' },
)

export type CommentVisibilityType = Static<typeof CommentVisibilityTypeSchema>

export const CommentSchema = Type.Object(
  {
    CommentId: Type.Intersect([
      CommentIdTypeSchema,
      Type.Any({ description: 'The ID of the comment.' }),
    ]),
    ParentId: Type.Optional(
      Type.Intersect([
        CommentIdTypeSchema,
        Type.Any({ description: 'The ID of the parent comment.' }),
      ]),
    ),
    ThreadId: Type.Optional(
      Type.Intersect([
        CommentIdTypeSchema,
        Type.Any({ description: 'The ID of the root comment in the thread.' }),
      ]),
    ),
    Text: Type.Optional(
      Type.Intersect([
        CommentTextTypeSchema,
        Type.Any({ description: 'The text of the comment.' }),
      ]),
    ),
    Contributor: Type.Optional(
      Type.Intersect([
        UserSchema,
        Type.Any({ description: 'The details of the user who made the comment.' }),
      ]),
    ),
    CreatedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampTypeSchema,
        Type.Any({ description: 'The time that the comment was created.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        CommentStatusTypeSchema,
        Type.Any({ description: 'The status of the comment.' }),
      ]),
    ),
    Visibility: Type.Optional(
      Type.Intersect([
        CommentVisibilityTypeSchema,
        Type.Any({
          description:
            'The visibility of the comment. Options are either PRIVATE, where the comment is visible only to the comment author and document owner and co-owners, or PUBLIC, where the comment is visible to document owners, co-owners, and contributors.',
        }),
      ]),
    ),
    RecipientId: Type.Optional(
      Type.Intersect([
        IdTypeSchema,
        Type.Any({
          description:
            "If the comment is a reply to another user's comment, this field contains the user ID of the user being replied to.",
        }),
      ]),
    ),
  },
  { ref: 'Comment', description: 'Describes a comment.' },
)

export type Comment = Static<typeof CommentSchema>

export const CreateCommentResponseSchema = Type.Object(
  {
    Comment: Type.Optional(
      Type.Intersect([
        CommentSchema,
        Type.Any({ description: 'The comment that has been created.' }),
      ]),
    ),
  },
  { ref: 'CreateCommentResponse' },
)

export type CreateCommentResponse = Static<typeof CreateCommentResponseSchema>

export const DocumentLockedForCommentsExceptionSchema = Type.Any({
  ref: 'DocumentLockedForCommentsException',
})

export type DocumentLockedForCommentsException = Static<
  typeof DocumentLockedForCommentsExceptionSchema
>

export const InvalidCommentOperationExceptionSchema = Type.Any({
  ref: 'InvalidCommentOperationException',
})

export type InvalidCommentOperationException = Static<typeof InvalidCommentOperationExceptionSchema>

export const CreateCustomMetadataResponseSchema = Type.Object(
  {},
  { ref: 'CreateCustomMetadataResponse' },
)

export type CreateCustomMetadataResponse = Static<typeof CreateCustomMetadataResponseSchema>

export const CustomMetadataValueTypeSchema = Type.String({
  ref: 'CustomMetadataValueType',
  pattern: '[a-zA-Z0-9._+-/=][a-zA-Z0-9 ._+-/=]*',
  minLength: 1,
  maxLength: 256,
})

export type CustomMetadataValueType = Static<typeof CustomMetadataValueTypeSchema>

export const CustomMetadataLimitExceededExceptionSchema = Type.Any({
  ref: 'CustomMetadataLimitExceededException',
})

export type CustomMetadataLimitExceededException = Static<
  typeof CustomMetadataLimitExceededExceptionSchema
>

export const ResourceNameTypeSchema = Type.String({
  ref: 'ResourceNameType',
  pattern: '[\\u0020-\\u202D\\u202F-\\uFFFF]+',
  minLength: 1,
  maxLength: 255,
})

export type ResourceNameType = Static<typeof ResourceNameTypeSchema>

export const ResourceStateTypeSchema = Type.Union(
  [
    Type.Literal('ACTIVE'),
    Type.Literal('RESTORING'),
    Type.Literal('RECYCLING'),
    Type.Literal('RECYCLED'),
  ],
  { ref: 'ResourceStateType' },
)

export type ResourceStateType = Static<typeof ResourceStateTypeSchema>

export const HashTypeSchema = Type.String({
  ref: 'HashType',
  pattern: '[&\\w+-.@]+',
  minLength: 0,
  maxLength: 128,
})

export type HashType = Static<typeof HashTypeSchema>

export const SharedLabelSchema = Type.String({
  ref: 'SharedLabel',
  pattern: '[a-zA-Z0-9._+-/=][a-zA-Z0-9 ._+-/=]*',
  minLength: 1,
  maxLength: 32,
})

export type SharedLabel = Static<typeof SharedLabelSchema>

export const SharedLabelsSchema = Type.Array(SharedLabelSchema, {
  ref: 'SharedLabels',
  maxItems: 20,
})

export type SharedLabels = Static<typeof SharedLabelsSchema>

export const FolderMetadataSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([ResourceIdTypeSchema, Type.Any({ description: 'The ID of the folder.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        ResourceNameTypeSchema,
        Type.Any({ description: 'The name of the folder.' }),
      ]),
    ),
    CreatorId: Type.Optional(
      Type.Intersect([IdTypeSchema, Type.Any({ description: 'The ID of the creator.' })]),
    ),
    ParentFolderId: Type.Optional(
      Type.Intersect([
        ResourceIdTypeSchema,
        Type.Any({ description: 'The ID of the parent folder.' }),
      ]),
    ),
    CreatedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampTypeSchema,
        Type.Any({ description: 'The time when the folder was created.' }),
      ]),
    ),
    ModifiedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampTypeSchema,
        Type.Any({ description: 'The time when the folder was updated.' }),
      ]),
    ),
    ResourceState: Type.Optional(
      Type.Intersect([
        ResourceStateTypeSchema,
        Type.Any({ description: 'The resource state of the folder.' }),
      ]),
    ),
    Signature: Type.Optional(
      Type.Intersect([
        HashTypeSchema,
        Type.Any({
          description:
            'The unique identifier created from the subfolders and documents of the folder.',
        }),
      ]),
    ),
    Labels: Type.Optional(
      Type.Intersect([
        SharedLabelsSchema,
        Type.Any({ description: 'List of labels on the folder.' }),
      ]),
    ),
    Size: Type.Optional(
      Type.Intersect([
        SizeTypeSchema,
        Type.Any({ description: 'The size of the folder metadata.' }),
      ]),
    ),
    LatestVersionSize: Type.Optional(
      Type.Intersect([
        SizeTypeSchema,
        Type.Any({ description: 'The size of the latest version of the folder metadata.' }),
      ]),
    ),
  },
  { ref: 'FolderMetadata', description: 'Describes a folder.' },
)

export type FolderMetadata = Static<typeof FolderMetadataSchema>

export const CreateFolderResponseSchema = Type.Object(
  {
    Metadata: Type.Optional(
      Type.Intersect([
        FolderMetadataSchema,
        Type.Any({ description: 'The metadata of the folder.' }),
      ]),
    ),
  },
  { ref: 'CreateFolderResponse' },
)

export type CreateFolderResponse = Static<typeof CreateFolderResponseSchema>

export const EntityAlreadyExistsExceptionSchema = Type.Any({ ref: 'EntityAlreadyExistsException' })

export type EntityAlreadyExistsException = Static<typeof EntityAlreadyExistsExceptionSchema>

export const ConflictingOperationExceptionSchema = Type.Any({
  ref: 'ConflictingOperationException',
})

export type ConflictingOperationException = Static<typeof ConflictingOperationExceptionSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const CreateLabelsResponseSchema = Type.Object({}, { ref: 'CreateLabelsResponse' })

export type CreateLabelsResponse = Static<typeof CreateLabelsResponseSchema>

export const TooManyLabelsExceptionSchema = Type.Any({ ref: 'TooManyLabelsException' })

export type TooManyLabelsException = Static<typeof TooManyLabelsExceptionSchema>

export const SubscriptionEndPointTypeSchema = Type.String({
  ref: 'SubscriptionEndPointType',
  minLength: 1,
  maxLength: 256,
})

export type SubscriptionEndPointType = Static<typeof SubscriptionEndPointTypeSchema>

export const SubscriptionProtocolTypeSchema = Type.Union(
  [Type.Literal('HTTPS'), Type.Literal('SQS')],
  { ref: 'SubscriptionProtocolType' },
)

export type SubscriptionProtocolType = Static<typeof SubscriptionProtocolTypeSchema>

export const SubscriptionSchema = Type.Object(
  {
    SubscriptionId: Type.Optional(
      Type.Intersect([IdTypeSchema, Type.Any({ description: 'The ID of the subscription.' })]),
    ),
    EndPoint: Type.Optional(
      Type.Intersect([
        SubscriptionEndPointTypeSchema,
        Type.Any({ description: 'The endpoint of the subscription.' }),
      ]),
    ),
    Protocol: Type.Optional(
      Type.Intersect([
        SubscriptionProtocolTypeSchema,
        Type.Any({ description: 'The protocol of the subscription.' }),
      ]),
    ),
  },
  { ref: 'Subscription', description: 'Describes a subscription.' },
)

export type Subscription = Static<typeof SubscriptionSchema>

export const CreateNotificationSubscriptionResponseSchema = Type.Object(
  {
    Subscription: Type.Optional(
      Type.Intersect([SubscriptionSchema, Type.Any({ description: 'The subscription.' })]),
    ),
  },
  { ref: 'CreateNotificationSubscriptionResponse' },
)

export type CreateNotificationSubscriptionResponse = Static<
  typeof CreateNotificationSubscriptionResponseSchema
>

export const TooManySubscriptionsExceptionSchema = Type.Any({
  ref: 'TooManySubscriptionsException',
})

export type TooManySubscriptionsException = Static<typeof TooManySubscriptionsExceptionSchema>

export const InvalidArgumentExceptionSchema = Type.Any({ ref: 'InvalidArgumentException' })

export type InvalidArgumentException = Static<typeof InvalidArgumentExceptionSchema>

export const CreateUserResponseSchema = Type.Object(
  {
    User: Type.Optional(
      Type.Intersect([UserSchema, Type.Any({ description: 'The user information.' })]),
    ),
  },
  { ref: 'CreateUserResponse' },
)

export type CreateUserResponse = Static<typeof CreateUserResponseSchema>

export const DeleteCustomMetadataResponseSchema = Type.Object(
  {},
  { ref: 'DeleteCustomMetadataResponse' },
)

export type DeleteCustomMetadataResponse = Static<typeof DeleteCustomMetadataResponseSchema>

export const CustomMetadataKeyTypeSchema = Type.String({
  ref: 'CustomMetadataKeyType',
  pattern: '[a-zA-Z0-9._+-/=][a-zA-Z0-9 ._+-/=]*',
  minLength: 1,
  maxLength: 56,
})

export type CustomMetadataKeyType = Static<typeof CustomMetadataKeyTypeSchema>

export const InvalidOperationExceptionSchema = Type.Any({ ref: 'InvalidOperationException' })

export type InvalidOperationException = Static<typeof InvalidOperationExceptionSchema>

export const DeleteLabelsResponseSchema = Type.Object({}, { ref: 'DeleteLabelsResponse' })

export type DeleteLabelsResponse = Static<typeof DeleteLabelsResponseSchema>

export const ActivityTypeSchema = Type.Union(
  [
    Type.Literal('DOCUMENT_CHECKED_IN'),
    Type.Literal('DOCUMENT_CHECKED_OUT'),
    Type.Literal('DOCUMENT_RENAMED'),
    Type.Literal('DOCUMENT_VERSION_UPLOADED'),
    Type.Literal('DOCUMENT_VERSION_DELETED'),
    Type.Literal('DOCUMENT_VERSION_VIEWED'),
    Type.Literal('DOCUMENT_VERSION_DOWNLOADED'),
    Type.Literal('DOCUMENT_RECYCLED'),
    Type.Literal('DOCUMENT_RESTORED'),
    Type.Literal('DOCUMENT_REVERTED'),
    Type.Literal('DOCUMENT_SHARED'),
    Type.Literal('DOCUMENT_UNSHARED'),
    Type.Literal('DOCUMENT_SHARE_PERMISSION_CHANGED'),
    Type.Literal('DOCUMENT_SHAREABLE_LINK_CREATED'),
    Type.Literal('DOCUMENT_SHAREABLE_LINK_REMOVED'),
    Type.Literal('DOCUMENT_SHAREABLE_LINK_PERMISSION_CHANGED'),
    Type.Literal('DOCUMENT_MOVED'),
    Type.Literal('DOCUMENT_COMMENT_ADDED'),
    Type.Literal('DOCUMENT_COMMENT_DELETED'),
    Type.Literal('DOCUMENT_ANNOTATION_ADDED'),
    Type.Literal('DOCUMENT_ANNOTATION_DELETED'),
    Type.Literal('FOLDER_CREATED'),
    Type.Literal('FOLDER_DELETED'),
    Type.Literal('FOLDER_RENAMED'),
    Type.Literal('FOLDER_RECYCLED'),
    Type.Literal('FOLDER_RESTORED'),
    Type.Literal('FOLDER_SHARED'),
    Type.Literal('FOLDER_UNSHARED'),
    Type.Literal('FOLDER_SHARE_PERMISSION_CHANGED'),
    Type.Literal('FOLDER_SHAREABLE_LINK_CREATED'),
    Type.Literal('FOLDER_SHAREABLE_LINK_REMOVED'),
    Type.Literal('FOLDER_SHAREABLE_LINK_PERMISSION_CHANGED'),
    Type.Literal('FOLDER_MOVED'),
  ],
  { ref: 'ActivityType' },
)

export type ActivityType = Static<typeof ActivityTypeSchema>

export const UserMetadataSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([IdTypeSchema, Type.Any({ description: 'The ID of the user.' })]),
    ),
    Username: Type.Optional(
      Type.Intersect([UsernameTypeSchema, Type.Any({ description: 'The name of the user.' })]),
    ),
    GivenName: Type.Optional(
      Type.Intersect([
        UserAttributeValueTypeSchema,
        Type.Any({ description: 'The given name of the user before a rename operation.' }),
      ]),
    ),
    Surname: Type.Optional(
      Type.Intersect([
        UserAttributeValueTypeSchema,
        Type.Any({ description: 'The surname of the user.' }),
      ]),
    ),
    EmailAddress: Type.Optional(
      Type.Intersect([
        EmailAddressTypeSchema,
        Type.Any({ description: 'The email address of the user.' }),
      ]),
    ),
  },
  { ref: 'UserMetadata', description: 'Describes the metadata of the user.' },
)

export type UserMetadata = Static<typeof UserMetadataSchema>

export const UserMetadataListSchema = Type.Array(UserMetadataSchema, { ref: 'UserMetadataList' })

export type UserMetadataList = Static<typeof UserMetadataListSchema>

export const GroupNameTypeSchema = Type.String({ ref: 'GroupNameType' })

export type GroupNameType = Static<typeof GroupNameTypeSchema>

export const GroupMetadataSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([IdTypeSchema, Type.Any({ description: 'The ID of the user group.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([GroupNameTypeSchema, Type.Any({ description: 'The name of the group.' })]),
    ),
  },
  { ref: 'GroupMetadata', description: 'Describes the metadata of a user group.' },
)

export type GroupMetadata = Static<typeof GroupMetadataSchema>

export const GroupMetadataListSchema = Type.Array(GroupMetadataSchema, { ref: 'GroupMetadataList' })

export type GroupMetadataList = Static<typeof GroupMetadataListSchema>

export const ParticipantsSchema = Type.Object(
  {
    Users: Type.Optional(
      Type.Intersect([UserMetadataListSchema, Type.Any({ description: 'The list of users.' })]),
    ),
    Groups: Type.Optional(
      Type.Intersect([
        GroupMetadataListSchema,
        Type.Any({ description: 'The list of user groups.' }),
      ]),
    ),
  },
  { ref: 'Participants', description: 'Describes the users or user groups.' },
)

export type Participants = Static<typeof ParticipantsSchema>

export const ResourceTypeSchema = Type.Union([Type.Literal('FOLDER'), Type.Literal('DOCUMENT')], {
  ref: 'ResourceType',
})

export type ResourceType = Static<typeof ResourceTypeSchema>

export const DocumentVersionIdTypeSchema = Type.String({
  ref: 'DocumentVersionIdType',
  pattern: '[\\w+-.@]+',
  minLength: 1,
  maxLength: 128,
})

export type DocumentVersionIdType = Static<typeof DocumentVersionIdTypeSchema>

export const ResourceMetadataSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([ResourceTypeSchema, Type.Any({ description: 'The type of resource.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        ResourceNameTypeSchema,
        Type.Any({ description: 'The name of the resource.' }),
      ]),
    ),
    OriginalName: Type.Optional(
      Type.Intersect([
        ResourceNameTypeSchema,
        Type.Any({ description: 'The original name of the resource before a rename operation.' }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([ResourceIdTypeSchema, Type.Any({ description: 'The ID of the resource.' })]),
    ),
    VersionId: Type.Optional(
      Type.Intersect([
        DocumentVersionIdTypeSchema,
        Type.Any({
          description:
            'The version ID of the resource. This is an optional field and is filled for action on document version.',
        }),
      ]),
    ),
    Owner: Type.Optional(
      Type.Intersect([UserMetadataSchema, Type.Any({ description: 'The owner of the resource.' })]),
    ),
    ParentId: Type.Optional(
      Type.Intersect([
        ResourceIdTypeSchema,
        Type.Any({ description: 'The parent ID of the resource before a rename operation.' }),
      ]),
    ),
  },
  { ref: 'ResourceMetadata', description: 'Describes the metadata of a resource.' },
)

export type ResourceMetadata = Static<typeof ResourceMetadataSchema>

export const CommentMetadataSchema = Type.Object(
  {
    CommentId: Type.Optional(
      Type.Intersect([CommentIdTypeSchema, Type.Any({ description: 'The ID of the comment.' })]),
    ),
    Contributor: Type.Optional(
      Type.Intersect([UserSchema, Type.Any({ description: 'The user who made the comment.' })]),
    ),
    CreatedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampTypeSchema,
        Type.Any({ description: 'The timestamp that the comment was created.' }),
      ]),
    ),
    CommentStatus: Type.Optional(
      Type.Intersect([
        CommentStatusTypeSchema,
        Type.Any({ description: 'The status of the comment.' }),
      ]),
    ),
    RecipientId: Type.Optional(
      Type.Intersect([
        IdTypeSchema,
        Type.Any({ description: 'The ID of the user being replied to.' }),
      ]),
    ),
    ContributorId: Type.Optional(
      Type.Intersect([
        IdTypeSchema,
        Type.Any({ description: 'The ID of the user who made the comment.' }),
      ]),
    ),
  },
  { ref: 'CommentMetadata', description: 'Describes the metadata of a comment.' },
)

export type CommentMetadata = Static<typeof CommentMetadataSchema>

export const ActivitySchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([ActivityTypeSchema, Type.Any({ description: 'The activity type.' })]),
    ),
    TimeStamp: Type.Optional(
      Type.Intersect([
        TimestampTypeSchema,
        Type.Any({ description: 'The timestamp when the action was performed.' }),
      ]),
    ),
    IsIndirectActivity: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'Indicates whether an activity is indirect or direct. An indirect activity results from a direct activity performed on a parent resource. For example, sharing a parent folder (the direct activity) shares all of the subfolders and documents within the parent folder (the indirect activity).',
        }),
      ]),
    ),
    OrganizationId: Type.Optional(
      Type.Intersect([IdTypeSchema, Type.Any({ description: 'The ID of the organization.' })]),
    ),
    Initiator: Type.Optional(
      Type.Intersect([
        UserMetadataSchema,
        Type.Any({ description: 'The user who performed the action.' }),
      ]),
    ),
    Participants: Type.Optional(
      Type.Intersect([
        ParticipantsSchema,
        Type.Any({
          description:
            'The list of users or groups impacted by this action. This is an optional field and is filled for the following sharing activities: DOCUMENT_SHARED, DOCUMENT_SHARED, DOCUMENT_UNSHARED, FOLDER_SHARED, FOLDER_UNSHARED.',
        }),
      ]),
    ),
    ResourceMetadata: Type.Optional(
      Type.Intersect([
        ResourceMetadataSchema,
        Type.Any({ description: 'The metadata of the resource involved in the user action.' }),
      ]),
    ),
    OriginalParent: Type.Optional(
      Type.Intersect([
        ResourceMetadataSchema,
        Type.Any({
          description:
            'The original parent of the resource. This is an optional field and is filled for move activities.',
        }),
      ]),
    ),
    CommentMetadata: Type.Optional(
      Type.Intersect([
        CommentMetadataSchema,
        Type.Any({
          description:
            'Metadata of the commenting activity. This is an optional field and is filled for commenting activities.',
        }),
      ]),
    ),
  },
  { ref: 'Activity', description: 'Describes the activity information.' },
)

export type Activity = Static<typeof ActivitySchema>

export const UserActivitiesSchema = Type.Array(ActivitySchema, { ref: 'UserActivities' })

export type UserActivities = Static<typeof UserActivitiesSchema>

export const SearchMarkerTypeSchema = Type.String({
  ref: 'SearchMarkerType',
  pattern: '[\\u0000-\\u00FF]+',
  minLength: 1,
  maxLength: 12288,
})

export type SearchMarkerType = Static<typeof SearchMarkerTypeSchema>

export const DescribeActivitiesResponseSchema = Type.Object(
  {
    UserActivities: Type.Optional(
      Type.Intersect([
        UserActivitiesSchema,
        Type.Any({ description: 'The list of activities for the specified user and time period.' }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        SearchMarkerTypeSchema,
        Type.Any({ description: 'The marker for the next set of results.' }),
      ]),
    ),
  },
  { ref: 'DescribeActivitiesResponse' },
)

export type DescribeActivitiesResponse = Static<typeof DescribeActivitiesResponseSchema>

export const CommentListSchema = Type.Array(CommentSchema, { ref: 'CommentList' })

export type CommentList = Static<typeof CommentListSchema>

export const MarkerTypeSchema = Type.String({
  ref: 'MarkerType',
  pattern: '[\\u0000-\\u00FF]+',
  minLength: 1,
  maxLength: 2048,
})

export type MarkerType = Static<typeof MarkerTypeSchema>

export const DescribeCommentsResponseSchema = Type.Object(
  {
    Comments: Type.Optional(
      Type.Intersect([
        CommentListSchema,
        Type.Any({ description: 'The list of comments for the specified document version.' }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerTypeSchema,
        Type.Any({
          description:
            'The marker for the next set of results. This marker was received from a previous call.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeCommentsResponse' },
)

export type DescribeCommentsResponse = Static<typeof DescribeCommentsResponseSchema>

export const DocumentContentTypeSchema = Type.String({
  ref: 'DocumentContentType',
  minLength: 1,
  maxLength: 128,
})

export type DocumentContentType = Static<typeof DocumentContentTypeSchema>

export const DocumentStatusTypeSchema = Type.Union(
  [Type.Literal('INITIALIZED'), Type.Literal('ACTIVE')],
  { ref: 'DocumentStatusType' },
)

export type DocumentStatusType = Static<typeof DocumentStatusTypeSchema>

export const UrlTypeSchema = Type.String({ ref: 'UrlType', minLength: 1, maxLength: 1024 })

export type UrlType = Static<typeof UrlTypeSchema>

export const DocumentThumbnailUrlMapSchema = Type.Record(Type.String(), UrlTypeSchema, {
  ref: 'DocumentThumbnailUrlMap',
})

export type DocumentThumbnailUrlMap = Static<typeof DocumentThumbnailUrlMapSchema>

export const DocumentSourceUrlMapSchema = Type.Record(Type.String(), UrlTypeSchema, {
  ref: 'DocumentSourceUrlMap',
})

export type DocumentSourceUrlMap = Static<typeof DocumentSourceUrlMapSchema>

export const DocumentVersionMetadataSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        DocumentVersionIdTypeSchema,
        Type.Any({ description: 'The ID of the version.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        ResourceNameTypeSchema,
        Type.Any({ description: 'The name of the version.' }),
      ]),
    ),
    ContentType: Type.Optional(
      Type.Intersect([
        DocumentContentTypeSchema,
        Type.Any({ description: 'The content type of the document.' }),
      ]),
    ),
    Size: Type.Optional(
      Type.Intersect([
        SizeTypeSchema,
        Type.Any({ description: 'The size of the document, in bytes.' }),
      ]),
    ),
    Signature: Type.Optional(
      Type.Intersect([HashTypeSchema, Type.Any({ description: 'The signature of the document.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        DocumentStatusTypeSchema,
        Type.Any({ description: 'The status of the document.' }),
      ]),
    ),
    CreatedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampTypeSchema,
        Type.Any({ description: 'The timestamp when the document was first uploaded.' }),
      ]),
    ),
    ModifiedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampTypeSchema,
        Type.Any({ description: 'The timestamp when the document was last uploaded.' }),
      ]),
    ),
    ContentCreatedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampTypeSchema,
        Type.Any({
          description: 'The timestamp when the content of the document was originally created.',
        }),
      ]),
    ),
    ContentModifiedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampTypeSchema,
        Type.Any({ description: 'The timestamp when the content of the document was modified.' }),
      ]),
    ),
    CreatorId: Type.Optional(
      Type.Intersect([IdTypeSchema, Type.Any({ description: 'The ID of the creator.' })]),
    ),
    Thumbnail: Type.Optional(
      Type.Intersect([
        DocumentThumbnailUrlMapSchema,
        Type.Any({ description: 'The thumbnail of the document.' }),
      ]),
    ),
    Source: Type.Optional(
      Type.Intersect([
        DocumentSourceUrlMapSchema,
        Type.Any({ description: 'The source of the document.' }),
      ]),
    ),
  },
  { ref: 'DocumentVersionMetadata', description: 'Describes a version of a document.' },
)

export type DocumentVersionMetadata = Static<typeof DocumentVersionMetadataSchema>

export const DocumentVersionMetadataListSchema = Type.Array(DocumentVersionMetadataSchema, {
  ref: 'DocumentVersionMetadataList',
})

export type DocumentVersionMetadataList = Static<typeof DocumentVersionMetadataListSchema>

export const PageMarkerTypeSchema = Type.String({
  ref: 'PageMarkerType',
  minLength: 1,
  maxLength: 2048,
})

export type PageMarkerType = Static<typeof PageMarkerTypeSchema>

export const DescribeDocumentVersionsResponseSchema = Type.Object(
  {
    DocumentVersions: Type.Optional(
      Type.Intersect([
        DocumentVersionMetadataListSchema,
        Type.Any({ description: 'The document versions.' }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        PageMarkerTypeSchema,
        Type.Any({
          description:
            'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeDocumentVersionsResponse' },
)

export type DescribeDocumentVersionsResponse = Static<typeof DescribeDocumentVersionsResponseSchema>

export const InvalidPasswordExceptionSchema = Type.Any({ ref: 'InvalidPasswordException' })

export type InvalidPasswordException = Static<typeof InvalidPasswordExceptionSchema>

export const FolderMetadataListSchema = Type.Array(FolderMetadataSchema, {
  ref: 'FolderMetadataList',
})

export type FolderMetadataList = Static<typeof FolderMetadataListSchema>

export const DocumentMetadataSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([ResourceIdTypeSchema, Type.Any({ description: 'The ID of the document.' })]),
    ),
    CreatorId: Type.Optional(
      Type.Intersect([IdTypeSchema, Type.Any({ description: 'The ID of the creator.' })]),
    ),
    ParentFolderId: Type.Optional(
      Type.Intersect([
        ResourceIdTypeSchema,
        Type.Any({ description: 'The ID of the parent folder.' }),
      ]),
    ),
    CreatedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampTypeSchema,
        Type.Any({ description: 'The time when the document was created.' }),
      ]),
    ),
    ModifiedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampTypeSchema,
        Type.Any({ description: 'The time when the document was updated.' }),
      ]),
    ),
    LatestVersionMetadata: Type.Optional(
      Type.Intersect([
        DocumentVersionMetadataSchema,
        Type.Any({ description: 'The latest version of the document.' }),
      ]),
    ),
    ResourceState: Type.Optional(
      Type.Intersect([ResourceStateTypeSchema, Type.Any({ description: 'The resource state.' })]),
    ),
    Labels: Type.Optional(
      Type.Intersect([
        SharedLabelsSchema,
        Type.Any({ description: 'List of labels on the document.' }),
      ]),
    ),
  },
  { ref: 'DocumentMetadata', description: 'Describes the document.' },
)

export type DocumentMetadata = Static<typeof DocumentMetadataSchema>

export const DocumentMetadataListSchema = Type.Array(DocumentMetadataSchema, {
  ref: 'DocumentMetadataList',
})

export type DocumentMetadataList = Static<typeof DocumentMetadataListSchema>

export const DescribeFolderContentsResponseSchema = Type.Object(
  {
    Folders: Type.Optional(
      Type.Intersect([
        FolderMetadataListSchema,
        Type.Any({ description: 'The subfolders in the specified folder.' }),
      ]),
    ),
    Documents: Type.Optional(
      Type.Intersect([
        DocumentMetadataListSchema,
        Type.Any({ description: 'The documents in the specified folder.' }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        PageMarkerTypeSchema,
        Type.Any({
          description:
            'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeFolderContentsResponse' },
)

export type DescribeFolderContentsResponse = Static<typeof DescribeFolderContentsResponseSchema>

export const DescribeGroupsResponseSchema = Type.Object(
  {
    Groups: Type.Optional(
      Type.Intersect([GroupMetadataListSchema, Type.Any({ description: 'The list of groups.' })]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerTypeSchema,
        Type.Any({
          description:
            'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeGroupsResponse' },
)

export type DescribeGroupsResponse = Static<typeof DescribeGroupsResponseSchema>

export const SubscriptionListSchema = Type.Array(SubscriptionSchema, {
  ref: 'SubscriptionList',
  maxItems: 256,
})

export type SubscriptionList = Static<typeof SubscriptionListSchema>

export const DescribeNotificationSubscriptionsResponseSchema = Type.Object(
  {
    Subscriptions: Type.Optional(
      Type.Intersect([SubscriptionListSchema, Type.Any({ description: 'The subscriptions.' })]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        PageMarkerTypeSchema,
        Type.Any({
          description:
            'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeNotificationSubscriptionsResponse' },
)

export type DescribeNotificationSubscriptionsResponse = Static<
  typeof DescribeNotificationSubscriptionsResponseSchema
>

export const RolePermissionTypeSchema = Type.Union(
  [Type.Literal('DIRECT'), Type.Literal('INHERITED')],
  { ref: 'RolePermissionType' },
)

export type RolePermissionType = Static<typeof RolePermissionTypeSchema>

export const PermissionInfoSchema = Type.Object(
  {
    Role: Type.Optional(
      Type.Intersect([RoleTypeSchema, Type.Any({ description: 'The role of the user.' })]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        RolePermissionTypeSchema,
        Type.Any({ description: 'The type of permissions.' }),
      ]),
    ),
  },
  { ref: 'PermissionInfo', description: 'Describes the permissions.' },
)

export type PermissionInfo = Static<typeof PermissionInfoSchema>

export const PermissionInfoListSchema = Type.Array(PermissionInfoSchema, {
  ref: 'PermissionInfoList',
})

export type PermissionInfoList = Static<typeof PermissionInfoListSchema>

export const PrincipalSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([IdTypeSchema, Type.Any({ description: 'The ID of the resource.' })]),
    ),
    Type: Type.Optional(
      Type.Intersect([PrincipalTypeSchema, Type.Any({ description: 'The type of resource.' })]),
    ),
    Roles: Type.Optional(
      Type.Intersect([
        PermissionInfoListSchema,
        Type.Any({ description: 'The permission information for the resource.' }),
      ]),
    ),
  },
  { ref: 'Principal', description: 'Describes a resource.' },
)

export type Principal = Static<typeof PrincipalSchema>

export const PrincipalListSchema = Type.Array(PrincipalSchema, { ref: 'PrincipalList' })

export type PrincipalList = Static<typeof PrincipalListSchema>

export const DescribeResourcePermissionsResponseSchema = Type.Object(
  {
    Principals: Type.Optional(
      Type.Intersect([PrincipalListSchema, Type.Any({ description: 'The principals.' })]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        PageMarkerTypeSchema,
        Type.Any({
          description:
            'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeResourcePermissionsResponse' },
)

export type DescribeResourcePermissionsResponse = Static<
  typeof DescribeResourcePermissionsResponseSchema
>

export const DescribeRootFoldersResponseSchema = Type.Object(
  {
    Folders: Type.Optional(
      Type.Intersect([
        FolderMetadataListSchema,
        Type.Any({ description: "The user's special folders." }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        PageMarkerTypeSchema,
        Type.Any({ description: 'The marker for the next set of results.' }),
      ]),
    ),
  },
  { ref: 'DescribeRootFoldersResponse' },
)

export type DescribeRootFoldersResponse = Static<typeof DescribeRootFoldersResponseSchema>

export const OrganizationUserListSchema = Type.Array(UserSchema, { ref: 'OrganizationUserList' })

export type OrganizationUserList = Static<typeof OrganizationUserListSchema>

export const DescribeUsersResponseSchema = Type.Object(
  {
    Users: Type.Optional(
      Type.Intersect([OrganizationUserListSchema, Type.Any({ description: 'The users.' })]),
    ),
    TotalNumberOfUsers: Type.Optional(
      Type.Intersect([
        SizeTypeSchema,
        Type.Any({
          description: 'The total number of users included in the results.',
          deprecated: true,
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        PageMarkerTypeSchema,
        Type.Any({
          description:
            'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeUsersResponse' },
)

export type DescribeUsersResponse = Static<typeof DescribeUsersResponseSchema>

export const RequestedEntityTooLargeExceptionSchema = Type.Any({
  ref: 'RequestedEntityTooLargeException',
})

export type RequestedEntityTooLargeException = Static<typeof RequestedEntityTooLargeExceptionSchema>

export const GetCurrentUserResponseSchema = Type.Object(
  {
    User: Type.Optional(
      Type.Intersect([UserSchema, Type.Any({ description: 'Metadata of the user.' })]),
    ),
  },
  { ref: 'GetCurrentUserResponse' },
)

export type GetCurrentUserResponse = Static<typeof GetCurrentUserResponseSchema>

export const CustomMetadataMapSchema = Type.Record(Type.String(), CustomMetadataValueTypeSchema, {
  ref: 'CustomMetadataMap',
  minProperties: 1,
  maxProperties: 8,
})

export type CustomMetadataMap = Static<typeof CustomMetadataMapSchema>

export const GetDocumentResponseSchema = Type.Object(
  {
    Metadata: Type.Optional(
      Type.Intersect([
        DocumentMetadataSchema,
        Type.Any({ description: 'The metadata details of the document.' }),
      ]),
    ),
    CustomMetadata: Type.Optional(
      Type.Intersect([
        CustomMetadataMapSchema,
        Type.Any({ description: 'The custom metadata on the document.' }),
      ]),
    ),
  },
  { ref: 'GetDocumentResponse' },
)

export type GetDocumentResponse = Static<typeof GetDocumentResponseSchema>

export const ResourcePathComponentSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([IdTypeSchema, Type.Any({ description: 'The ID of the resource path.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        ResourceNameTypeSchema,
        Type.Any({ description: 'The name of the resource path.' }),
      ]),
    ),
  },
  { ref: 'ResourcePathComponent', description: 'Describes the resource path.' },
)

export type ResourcePathComponent = Static<typeof ResourcePathComponentSchema>

export const ResourcePathComponentListSchema = Type.Array(ResourcePathComponentSchema, {
  ref: 'ResourcePathComponentList',
})

export type ResourcePathComponentList = Static<typeof ResourcePathComponentListSchema>

export const ResourcePathSchema = Type.Object(
  {
    Components: Type.Optional(
      Type.Intersect([
        ResourcePathComponentListSchema,
        Type.Any({ description: 'The components of the resource path.' }),
      ]),
    ),
  },
  { ref: 'ResourcePath', description: 'Describes the path information of a resource.' },
)

export type ResourcePath = Static<typeof ResourcePathSchema>

export const GetDocumentPathResponseSchema = Type.Object(
  {
    Path: Type.Optional(
      Type.Intersect([ResourcePathSchema, Type.Any({ description: 'The path information.' })]),
    ),
  },
  { ref: 'GetDocumentPathResponse' },
)

export type GetDocumentPathResponse = Static<typeof GetDocumentPathResponseSchema>

export const GetDocumentVersionResponseSchema = Type.Object(
  {
    Metadata: Type.Optional(
      Type.Intersect([
        DocumentVersionMetadataSchema,
        Type.Any({ description: 'The version metadata.' }),
      ]),
    ),
    CustomMetadata: Type.Optional(
      Type.Intersect([
        CustomMetadataMapSchema,
        Type.Any({ description: 'The custom metadata on the document version.' }),
      ]),
    ),
  },
  { ref: 'GetDocumentVersionResponse' },
)

export type GetDocumentVersionResponse = Static<typeof GetDocumentVersionResponseSchema>

export const GetFolderResponseSchema = Type.Object(
  {
    Metadata: Type.Optional(
      Type.Intersect([
        FolderMetadataSchema,
        Type.Any({ description: 'The metadata of the folder.' }),
      ]),
    ),
    CustomMetadata: Type.Optional(
      Type.Intersect([
        CustomMetadataMapSchema,
        Type.Any({ description: 'The custom metadata on the folder.' }),
      ]),
    ),
  },
  { ref: 'GetFolderResponse' },
)

export type GetFolderResponse = Static<typeof GetFolderResponseSchema>

export const GetFolderPathResponseSchema = Type.Object(
  {
    Path: Type.Optional(
      Type.Intersect([ResourcePathSchema, Type.Any({ description: 'The path information.' })]),
    ),
  },
  { ref: 'GetFolderPathResponse' },
)

export type GetFolderPathResponse = Static<typeof GetFolderPathResponseSchema>

export const GetResourcesResponseSchema = Type.Object(
  {
    Folders: Type.Optional(
      Type.Intersect([
        FolderMetadataListSchema,
        Type.Any({ description: 'The folders in the specified folder.' }),
      ]),
    ),
    Documents: Type.Optional(
      Type.Intersect([
        DocumentMetadataListSchema,
        Type.Any({ description: 'The documents in the specified collection.' }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        PageMarkerTypeSchema,
        Type.Any({
          description:
            'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
        }),
      ]),
    ),
  },
  { ref: 'GetResourcesResponse' },
)

export type GetResourcesResponse = Static<typeof GetResourcesResponseSchema>

export const HeaderValueTypeSchema = Type.String({
  ref: 'HeaderValueType',
  minLength: 1,
  maxLength: 1024,
})

export type HeaderValueType = Static<typeof HeaderValueTypeSchema>

export const SignedHeaderMapSchema = Type.Record(Type.String(), HeaderValueTypeSchema, {
  ref: 'SignedHeaderMap',
})

export type SignedHeaderMap = Static<typeof SignedHeaderMapSchema>

export const UploadMetadataSchema = Type.Object(
  {
    UploadUrl: Type.Optional(
      Type.Intersect([UrlTypeSchema, Type.Any({ description: 'The URL of the upload.' })]),
    ),
    SignedHeaders: Type.Optional(
      Type.Intersect([SignedHeaderMapSchema, Type.Any({ description: 'The signed headers.' })]),
    ),
  },
  { ref: 'UploadMetadata', description: 'Describes the upload.' },
)

export type UploadMetadata = Static<typeof UploadMetadataSchema>

export const InitiateDocumentVersionUploadResponseSchema = Type.Object(
  {
    Metadata: Type.Optional(
      Type.Intersect([DocumentMetadataSchema, Type.Any({ description: 'The document metadata.' })]),
    ),
    UploadMetadata: Type.Optional(
      Type.Intersect([UploadMetadataSchema, Type.Any({ description: 'The upload metadata.' })]),
    ),
  },
  { ref: 'InitiateDocumentVersionUploadResponse' },
)

export type InitiateDocumentVersionUploadResponse = Static<
  typeof InitiateDocumentVersionUploadResponseSchema
>

export const StorageLimitExceededExceptionSchema = Type.Any({
  ref: 'StorageLimitExceededException',
})

export type StorageLimitExceededException = Static<typeof StorageLimitExceededExceptionSchema>

export const StorageLimitWillExceedExceptionSchema = Type.Any({
  ref: 'StorageLimitWillExceedException',
})

export type StorageLimitWillExceedException = Static<typeof StorageLimitWillExceedExceptionSchema>

export const DraftUploadOutOfSyncExceptionSchema = Type.Any({
  ref: 'DraftUploadOutOfSyncException',
})

export type DraftUploadOutOfSyncException = Static<typeof DraftUploadOutOfSyncExceptionSchema>

export const ResourceAlreadyCheckedOutExceptionSchema = Type.Any({
  ref: 'ResourceAlreadyCheckedOutException',
})

export type ResourceAlreadyCheckedOutException = Static<
  typeof ResourceAlreadyCheckedOutExceptionSchema
>

export const ResponseItemTypeSchema = Type.Union(
  [
    Type.Literal('DOCUMENT'),
    Type.Literal('FOLDER'),
    Type.Literal('COMMENT'),
    Type.Literal('DOCUMENT_VERSION'),
  ],
  { ref: 'ResponseItemType' },
)

export type ResponseItemType = Static<typeof ResponseItemTypeSchema>

export const ResponseItemWebUrlSchema = Type.String({
  ref: 'ResponseItemWebUrl',
  pattern: '[\\u0020-\\uFFFF]+',
  minLength: 1,
  maxLength: 512,
})

export type ResponseItemWebUrl = Static<typeof ResponseItemWebUrlSchema>

export const ResponseItemSchema = Type.Object(
  {
    ResourceType: Type.Optional(
      Type.Intersect([
        ResponseItemTypeSchema,
        Type.Any({ description: 'The type of item being returned.' }),
      ]),
    ),
    WebUrl: Type.Optional(
      Type.Intersect([
        ResponseItemWebUrlSchema,
        Type.Any({ description: 'The webUrl of the item being returned.' }),
      ]),
    ),
    DocumentMetadata: Type.Optional(
      Type.Intersect([
        DocumentMetadataSchema,
        Type.Any({ description: 'The document that matches the query.' }),
      ]),
    ),
    FolderMetadata: Type.Optional(
      Type.Intersect([
        FolderMetadataSchema,
        Type.Any({ description: 'The folder that matches the query.' }),
      ]),
    ),
    CommentMetadata: Type.Optional(
      Type.Intersect([
        CommentMetadataSchema,
        Type.Any({ description: 'The comment that matches the query.' }),
      ]),
    ),
    DocumentVersionMetadata: Type.Optional(
      Type.Intersect([
        DocumentVersionMetadataSchema,
        Type.Any({ description: 'The document version that matches the metadata.' }),
      ]),
    ),
  },
  {
    ref: 'ResponseItem',
    description: 'List of Documents, Folders, Comments, and Document Versions matching the query.',
  },
)

export type ResponseItem = Static<typeof ResponseItemSchema>

export const ResponseItemsListSchema = Type.Array(ResponseItemSchema, {
  ref: 'ResponseItemsList',
  maxItems: 100,
})

export type ResponseItemsList = Static<typeof ResponseItemsListSchema>

export const NextMarkerTypeSchema = Type.String({
  ref: 'NextMarkerType',
  pattern: '[\\d]+',
  minLength: 1,
  maxLength: 2048,
})

export type NextMarkerType = Static<typeof NextMarkerTypeSchema>

export const SearchResourcesResponseSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Intersect([
        ResponseItemsListSchema,
        Type.Any({
          description:
            'List of Documents, Folders, Comments, and Document Versions matching the query.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        NextMarkerTypeSchema,
        Type.Any({
          description:
            'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
        }),
      ]),
    ),
  },
  { ref: 'SearchResourcesResponse' },
)

export type SearchResourcesResponse = Static<typeof SearchResourcesResponseSchema>

export const SearchQueryScopeTypeSchema = Type.Union(
  [Type.Literal('NAME'), Type.Literal('CONTENT')],
  { ref: 'SearchQueryScopeType' },
)

export type SearchQueryScopeType = Static<typeof SearchQueryScopeTypeSchema>

export const AdditionalResponseFieldTypeSchema = Type.Literal('WEBURL', {
  ref: 'AdditionalResponseFieldType',
})

export type AdditionalResponseFieldType = Static<typeof AdditionalResponseFieldTypeSchema>

export const LanguageCodeTypeSchema = Type.Union(
  [
    Type.Literal('AR'),
    Type.Literal('BG'),
    Type.Literal('BN'),
    Type.Literal('DA'),
    Type.Literal('DE'),
    Type.Literal('CS'),
    Type.Literal('EL'),
    Type.Literal('EN'),
    Type.Literal('ES'),
    Type.Literal('FA'),
    Type.Literal('FI'),
    Type.Literal('FR'),
    Type.Literal('HI'),
    Type.Literal('HU'),
    Type.Literal('ID'),
    Type.Literal('IT'),
    Type.Literal('JA'),
    Type.Literal('KO'),
    Type.Literal('LT'),
    Type.Literal('LV'),
    Type.Literal('NL'),
    Type.Literal('NO'),
    Type.Literal('PT'),
    Type.Literal('RO'),
    Type.Literal('RU'),
    Type.Literal('SV'),
    Type.Literal('SW'),
    Type.Literal('TH'),
    Type.Literal('TR'),
    Type.Literal('ZH'),
    Type.Literal('DEFAULT'),
  ],
  { ref: 'LanguageCodeType' },
)

export type LanguageCodeType = Static<typeof LanguageCodeTypeSchema>

export const TextLocaleTypeListSchema = Type.Array(LanguageCodeTypeSchema, {
  ref: 'TextLocaleTypeList',
  maxItems: 1,
})

export type TextLocaleTypeList = Static<typeof TextLocaleTypeListSchema>

export const ContentCategoryTypeSchema = Type.Union(
  [
    Type.Literal('IMAGE'),
    Type.Literal('DOCUMENT'),
    Type.Literal('PDF'),
    Type.Literal('SPREADSHEET'),
    Type.Literal('PRESENTATION'),
    Type.Literal('AUDIO'),
    Type.Literal('VIDEO'),
    Type.Literal('SOURCE_CODE'),
    Type.Literal('OTHER'),
  ],
  { ref: 'ContentCategoryType' },
)

export type ContentCategoryType = Static<typeof ContentCategoryTypeSchema>

export const SearchContentCategoryTypeListSchema = Type.Array(ContentCategoryTypeSchema, {
  ref: 'SearchContentCategoryTypeList',
  maxItems: 9,
})

export type SearchContentCategoryTypeList = Static<typeof SearchContentCategoryTypeListSchema>

export const SearchResourceTypeSchema = Type.Union(
  [
    Type.Literal('FOLDER'),
    Type.Literal('DOCUMENT'),
    Type.Literal('COMMENT'),
    Type.Literal('DOCUMENT_VERSION'),
  ],
  { ref: 'SearchResourceType' },
)

export type SearchResourceType = Static<typeof SearchResourceTypeSchema>

export const SearchResourceTypeListSchema = Type.Array(SearchResourceTypeSchema, {
  ref: 'SearchResourceTypeList',
  maxItems: 4,
})

export type SearchResourceTypeList = Static<typeof SearchResourceTypeListSchema>

export const SearchLabelSchema = Type.String({ ref: 'SearchLabel', minLength: 1, maxLength: 128 })

export type SearchLabel = Static<typeof SearchLabelSchema>

export const SearchLabelListSchema = Type.Array(SearchLabelSchema, {
  ref: 'SearchLabelList',
  maxItems: 10,
})

export type SearchLabelList = Static<typeof SearchLabelListSchema>

export const PrincipalRoleTypeSchema = Type.Union(
  [
    Type.Literal('VIEWER'),
    Type.Literal('CONTRIBUTOR'),
    Type.Literal('OWNER'),
    Type.Literal('COOWNER'),
  ],
  { ref: 'PrincipalRoleType' },
)

export type PrincipalRoleType = Static<typeof PrincipalRoleTypeSchema>

export const SearchPrincipalRoleListSchema = Type.Array(PrincipalRoleTypeSchema, {
  ref: 'SearchPrincipalRoleList',
  maxItems: 4,
})

export type SearchPrincipalRoleList = Static<typeof SearchPrincipalRoleListSchema>

export const SearchPrincipalTypeSchema = Type.Object(
  {
    Id: Type.Intersect([IdTypeSchema, Type.Any({ description: 'UserIds or GroupIds.' })]),
    Roles: Type.Optional(
      Type.Intersect([
        SearchPrincipalRoleListSchema,
        Type.Any({ description: 'The Role of a User or Group.' }),
      ]),
    ),
  },
  { ref: 'SearchPrincipalType', description: 'Filter based on UserIds or GroupIds.' },
)

export type SearchPrincipalType = Static<typeof SearchPrincipalTypeSchema>

export const SearchPrincipalTypeListSchema = Type.Array(SearchPrincipalTypeSchema, {
  ref: 'SearchPrincipalTypeList',
  maxItems: 10,
})

export type SearchPrincipalTypeList = Static<typeof SearchPrincipalTypeListSchema>

export const SearchAncestorIdSchema = Type.String({
  ref: 'SearchAncestorId',
  minLength: 1,
  maxLength: 128,
})

export type SearchAncestorId = Static<typeof SearchAncestorIdSchema>

export const SearchAncestorIdListSchema = Type.Array(SearchAncestorIdSchema, {
  ref: 'SearchAncestorIdList',
  maxItems: 10,
})

export type SearchAncestorIdList = Static<typeof SearchAncestorIdListSchema>

export const SearchCollectionTypeSchema = Type.Union(
  [Type.Literal('OWNED'), Type.Literal('SHARED_WITH_ME')],
  { ref: 'SearchCollectionType' },
)

export type SearchCollectionType = Static<typeof SearchCollectionTypeSchema>

export const SearchCollectionTypeListSchema = Type.Array(SearchCollectionTypeSchema, {
  ref: 'SearchCollectionTypeList',
  maxItems: 2,
})

export type SearchCollectionTypeList = Static<typeof SearchCollectionTypeListSchema>

export const LongTypeSchema = Type.Integer({ ref: 'LongType' })

export type LongType = Static<typeof LongTypeSchema>

export const LongRangeTypeSchema = Type.Object(
  {
    StartValue: Type.Optional(
      Type.Intersect([
        LongTypeSchema,
        Type.Any({ description: 'The size start range (in bytes).' }),
      ]),
    ),
    EndValue: Type.Optional(
      Type.Intersect([LongTypeSchema, Type.Any({ description: 'The size end range (in bytes).' })]),
    ),
  },
  { ref: 'LongRangeType', description: 'Filter based on size (in bytes).' },
)

export type LongRangeType = Static<typeof LongRangeTypeSchema>

export const DateRangeTypeSchema = Type.Object(
  {
    StartValue: Type.Optional(
      Type.Intersect([
        TimestampTypeSchema,
        Type.Any({ description: 'Timestamp range start value (in epochs)' }),
      ]),
    ),
    EndValue: Type.Optional(
      Type.Intersect([
        TimestampTypeSchema,
        Type.Any({ description: 'Timestamp range end value (in epochs).' }),
      ]),
    ),
  },
  { ref: 'DateRangeType', description: 'Filters results based on timestamp range (in epochs).' },
)

export type DateRangeType = Static<typeof DateRangeTypeSchema>

export const OrderByFieldTypeSchema = Type.Union(
  [
    Type.Literal('RELEVANCE'),
    Type.Literal('NAME'),
    Type.Literal('SIZE'),
    Type.Literal('CREATED_TIMESTAMP'),
    Type.Literal('MODIFIED_TIMESTAMP'),
  ],
  { ref: 'OrderByFieldType' },
)

export type OrderByFieldType = Static<typeof OrderByFieldTypeSchema>

export const SortOrderSchema = Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], {
  ref: 'SortOrder',
})

export type SortOrder = Static<typeof SortOrderSchema>

export const SearchSortResultSchema = Type.Object(
  {
    Field: Type.Optional(
      Type.Intersect([
        OrderByFieldTypeSchema,
        Type.Any({ description: 'Sort search results based on this field name.' }),
      ]),
    ),
    Order: Type.Optional(
      Type.Intersect([SortOrderSchema, Type.Any({ description: 'Sort direction.' })]),
    ),
  },
  { ref: 'SearchSortResult', description: 'The result of the sort operation.' },
)

export type SearchSortResult = Static<typeof SearchSortResultSchema>

export const UpdateUserResponseSchema = Type.Object(
  {
    User: Type.Optional(
      Type.Intersect([UserSchema, Type.Any({ description: 'The user information.' })]),
    ),
  },
  { ref: 'UpdateUserResponse' },
)

export type UpdateUserResponse = Static<typeof UpdateUserResponseSchema>

export const IllegalUserStateExceptionSchema = Type.Any({ ref: 'IllegalUserStateException' })

export type IllegalUserStateException = Static<typeof IllegalUserStateExceptionSchema>

export const DeactivatingLastSystemUserExceptionSchema = Type.Any({
  ref: 'DeactivatingLastSystemUserException',
})

export type DeactivatingLastSystemUserException = Static<
  typeof DeactivatingLastSystemUserExceptionSchema
>

export const AuthenticationHeaderTypeSchema = Type.String({
  ref: 'AuthenticationHeaderType',
  minLength: 1,
  maxLength: 8199,
})

export type AuthenticationHeaderType = Static<typeof AuthenticationHeaderTypeSchema>

export const AbortDocumentVersionUploadRequestSchema = Type.Object(
  {},
  { ref: 'AbortDocumentVersionUploadRequest' },
)

export type AbortDocumentVersionUploadRequest = Static<
  typeof AbortDocumentVersionUploadRequestSchema
>

export const ActivateUserRequestSchema = Type.Object({}, { ref: 'ActivateUserRequest' })

export type ActivateUserRequest = Static<typeof ActivateUserRequestSchema>

export const ActivityNamesFilterTypeSchema = Type.String({
  ref: 'ActivityNamesFilterType',
  pattern: '[\\w,]+',
  minLength: 1,
  maxLength: 1024,
})

export type ActivityNamesFilterType = Static<typeof ActivityNamesFilterTypeSchema>

export const SharePrincipalListSchema = Type.Array(SharePrincipalSchema, {
  ref: 'SharePrincipalList',
})

export type SharePrincipalList = Static<typeof SharePrincipalListSchema>

export const NotificationOptionsSchema = Type.Object(
  {
    SendEmail: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'Boolean value to indicate an email notification should be sent to the recipients.',
        }),
      ]),
    ),
    EmailMessage: Type.Optional(
      Type.Intersect([
        MessageTypeSchema,
        Type.Any({ description: 'Text value to be included in the email body.' }),
      ]),
    ),
  },
  {
    ref: 'NotificationOptions',
    description: 'Set of options which defines notification preferences of given action.',
  },
)

export type NotificationOptions = Static<typeof NotificationOptionsSchema>

export const AddResourcePermissionsRequestSchema = Type.Object(
  {
    Principals: Type.Intersect([
      SharePrincipalListSchema,
      Type.Any({ description: 'The users, groups, or organization being granted permission.' }),
    ]),
    NotificationOptions: Type.Optional(
      Type.Intersect([
        NotificationOptionsSchema,
        Type.Any({ description: 'The notification options.' }),
      ]),
    ),
  },
  { ref: 'AddResourcePermissionsRequest' },
)

export type AddResourcePermissionsRequest = Static<typeof AddResourcePermissionsRequestSchema>

export const AdditionalResponseFieldsListSchema = Type.Array(AdditionalResponseFieldTypeSchema, {
  ref: 'AdditionalResponseFieldsList',
})

export type AdditionalResponseFieldsList = Static<typeof AdditionalResponseFieldsListSchema>

export const BooleanEnumTypeSchema = Type.Union([Type.Literal('TRUE'), Type.Literal('FALSE')], {
  ref: 'BooleanEnumType',
})

export type BooleanEnumType = Static<typeof BooleanEnumTypeSchema>

export const CreateCommentRequestSchema = Type.Object(
  {
    ParentId: Type.Optional(
      Type.Intersect([
        CommentIdTypeSchema,
        Type.Any({ description: 'The ID of the parent comment.' }),
      ]),
    ),
    ThreadId: Type.Optional(
      Type.Intersect([
        CommentIdTypeSchema,
        Type.Any({ description: 'The ID of the root comment in the thread.' }),
      ]),
    ),
    Text: Type.Intersect([
      CommentTextTypeSchema,
      Type.Any({ description: 'The text of the comment.' }),
    ]),
    Visibility: Type.Optional(
      Type.Intersect([
        CommentVisibilityTypeSchema,
        Type.Any({
          description:
            'The visibility of the comment. Options are either PRIVATE, where the comment is visible only to the comment author and document owner and co-owners, or PUBLIC, where the comment is visible to document owners, co-owners, and contributors.',
        }),
      ]),
    ),
    NotifyCollaborators: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'Set this parameter to TRUE to send an email out to the document collaborators after the comment is created.',
        }),
      ]),
    ),
  },
  { ref: 'CreateCommentRequest' },
)

export type CreateCommentRequest = Static<typeof CreateCommentRequestSchema>

export const CreateCustomMetadataRequestSchema = Type.Object(
  {
    CustomMetadata: Type.Intersect([
      CustomMetadataMapSchema,
      Type.Any({ description: 'Custom metadata in the form of name-value pairs.' }),
    ]),
  },
  { ref: 'CreateCustomMetadataRequest' },
)

export type CreateCustomMetadataRequest = Static<typeof CreateCustomMetadataRequestSchema>

export const CreateFolderRequestSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        ResourceNameTypeSchema,
        Type.Any({ description: 'The name of the new folder.' }),
      ]),
    ),
    ParentFolderId: Type.Intersect([
      ResourceIdTypeSchema,
      Type.Any({ description: 'The ID of the parent folder.' }),
    ]),
  },
  { ref: 'CreateFolderRequest' },
)

export type CreateFolderRequest = Static<typeof CreateFolderRequestSchema>

export const CreateLabelsRequestSchema = Type.Object(
  {
    Labels: Type.Intersect([
      SharedLabelsSchema,
      Type.Any({ description: 'List of labels to add to the resource.' }),
    ]),
  },
  { ref: 'CreateLabelsRequest' },
)

export type CreateLabelsRequest = Static<typeof CreateLabelsRequestSchema>

export const SubscriptionTypeSchema = Type.Literal('ALL', { ref: 'SubscriptionType' })

export type SubscriptionType = Static<typeof SubscriptionTypeSchema>

export const CreateNotificationSubscriptionRequestSchema = Type.Object(
  {
    Endpoint: Type.Intersect([
      SubscriptionEndPointTypeSchema,
      Type.Any({
        description:
          'The endpoint to receive the notifications. If the protocol is HTTPS, the endpoint is a URL that begins with <code>https</code>.',
      }),
    ]),
    Protocol: Type.Intersect([
      SubscriptionProtocolTypeSchema,
      Type.Any({
        description:
          'The protocol to use. The supported value is https, which delivers JSON-encoded messages using HTTPS POST.',
      }),
    ]),
    SubscriptionType: Type.Intersect([
      SubscriptionTypeSchema,
      Type.Any({ description: 'The notification type.' }),
    ]),
  },
  { ref: 'CreateNotificationSubscriptionRequest' },
)

export type CreateNotificationSubscriptionRequest = Static<
  typeof CreateNotificationSubscriptionRequestSchema
>

export const PasswordTypeSchema = Type.String({
  ref: 'PasswordType',
  pattern: '[\\u0020-\\u00FF]+',
  minLength: 4,
  maxLength: 32,
})

export type PasswordType = Static<typeof PasswordTypeSchema>

export const CreateUserRequestSchema = Type.Object(
  {
    OrganizationId: Type.Optional(
      Type.Intersect([IdTypeSchema, Type.Any({ description: 'The ID of the organization.' })]),
    ),
    Username: Type.Intersect([
      UsernameTypeSchema,
      Type.Any({ description: 'The login name of the user.' }),
    ]),
    EmailAddress: Type.Optional(
      Type.Intersect([
        EmailAddressTypeSchema,
        Type.Any({ description: 'The email address of the user.' }),
      ]),
    ),
    GivenName: Type.Intersect([
      UserAttributeValueTypeSchema,
      Type.Any({ description: 'The given name of the user.' }),
    ]),
    Surname: Type.Intersect([
      UserAttributeValueTypeSchema,
      Type.Any({ description: 'The surname of the user.' }),
    ]),
    Password: Type.Intersect([
      PasswordTypeSchema,
      Type.Any({ description: 'The password of the user.' }),
    ]),
    TimeZoneId: Type.Optional(
      Type.Intersect([
        TimeZoneIdTypeSchema,
        Type.Any({ description: 'The time zone ID of the user.' }),
      ]),
    ),
    StorageRule: Type.Optional(
      Type.Intersect([
        StorageRuleTypeSchema,
        Type.Any({ description: 'The amount of storage for the user.' }),
      ]),
    ),
  },
  { ref: 'CreateUserRequest' },
)

export type CreateUserRequest = Static<typeof CreateUserRequestSchema>

export const CustomMetadataKeyListSchema = Type.Array(CustomMetadataKeyTypeSchema, {
  ref: 'CustomMetadataKeyList',
  maxItems: 8,
})

export type CustomMetadataKeyList = Static<typeof CustomMetadataKeyListSchema>

export const DeactivateUserRequestSchema = Type.Object({}, { ref: 'DeactivateUserRequest' })

export type DeactivateUserRequest = Static<typeof DeactivateUserRequestSchema>

export const DeleteCommentRequestSchema = Type.Object({}, { ref: 'DeleteCommentRequest' })

export type DeleteCommentRequest = Static<typeof DeleteCommentRequestSchema>

export const DeleteCustomMetadataRequestSchema = Type.Object(
  {},
  { ref: 'DeleteCustomMetadataRequest' },
)

export type DeleteCustomMetadataRequest = Static<typeof DeleteCustomMetadataRequestSchema>

export const DeleteDocumentRequestSchema = Type.Object({}, { ref: 'DeleteDocumentRequest' })

export type DeleteDocumentRequest = Static<typeof DeleteDocumentRequestSchema>

export const DeleteDocumentVersionRequestSchema = Type.Object(
  {},
  { ref: 'DeleteDocumentVersionRequest' },
)

export type DeleteDocumentVersionRequest = Static<typeof DeleteDocumentVersionRequestSchema>

export const DeleteFolderContentsRequestSchema = Type.Object(
  {},
  { ref: 'DeleteFolderContentsRequest' },
)

export type DeleteFolderContentsRequest = Static<typeof DeleteFolderContentsRequestSchema>

export const DeleteFolderRequestSchema = Type.Object({}, { ref: 'DeleteFolderRequest' })

export type DeleteFolderRequest = Static<typeof DeleteFolderRequestSchema>

export const DeleteLabelsRequestSchema = Type.Object({}, { ref: 'DeleteLabelsRequest' })

export type DeleteLabelsRequest = Static<typeof DeleteLabelsRequestSchema>

export const DeleteNotificationSubscriptionRequestSchema = Type.Object(
  {},
  { ref: 'DeleteNotificationSubscriptionRequest' },
)

export type DeleteNotificationSubscriptionRequest = Static<
  typeof DeleteNotificationSubscriptionRequestSchema
>

export const DeleteUserRequestSchema = Type.Object({}, { ref: 'DeleteUserRequest' })

export type DeleteUserRequest = Static<typeof DeleteUserRequestSchema>

export const LimitTypeSchema = Type.Integer({ ref: 'LimitType', minimum: 1, maximum: 999 })

export type LimitType = Static<typeof LimitTypeSchema>

export const DescribeActivitiesRequestSchema = Type.Object({}, { ref: 'DescribeActivitiesRequest' })

export type DescribeActivitiesRequest = Static<typeof DescribeActivitiesRequestSchema>

export const DescribeCommentsRequestSchema = Type.Object({}, { ref: 'DescribeCommentsRequest' })

export type DescribeCommentsRequest = Static<typeof DescribeCommentsRequestSchema>

export const FieldNamesTypeSchema = Type.String({
  ref: 'FieldNamesType',
  pattern: '[\\w,]+',
  minLength: 1,
  maxLength: 256,
})

export type FieldNamesType = Static<typeof FieldNamesTypeSchema>

export const DescribeDocumentVersionsRequestSchema = Type.Object(
  {},
  { ref: 'DescribeDocumentVersionsRequest' },
)

export type DescribeDocumentVersionsRequest = Static<typeof DescribeDocumentVersionsRequestSchema>

export const ResourceSortTypeSchema = Type.Union([Type.Literal('DATE'), Type.Literal('NAME')], {
  ref: 'ResourceSortType',
})

export type ResourceSortType = Static<typeof ResourceSortTypeSchema>

export const OrderTypeSchema = Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')], {
  ref: 'OrderType',
})

export type OrderType = Static<typeof OrderTypeSchema>

export const FolderContentTypeSchema = Type.Union(
  [Type.Literal('ALL'), Type.Literal('DOCUMENT'), Type.Literal('FOLDER')],
  { ref: 'FolderContentType' },
)

export type FolderContentType = Static<typeof FolderContentTypeSchema>

export const DescribeFolderContentsRequestSchema = Type.Object(
  {},
  { ref: 'DescribeFolderContentsRequest' },
)

export type DescribeFolderContentsRequest = Static<typeof DescribeFolderContentsRequestSchema>

export const SearchQueryTypeSchema = Type.String({
  ref: 'SearchQueryType',
  pattern: '[\\u0020-\\uFFFF]+',
  minLength: 1,
  maxLength: 512,
})

export type SearchQueryType = Static<typeof SearchQueryTypeSchema>

export const PositiveIntegerTypeSchema = Type.Integer({ ref: 'PositiveIntegerType', minimum: 1 })

export type PositiveIntegerType = Static<typeof PositiveIntegerTypeSchema>

export const DescribeGroupsRequestSchema = Type.Object({}, { ref: 'DescribeGroupsRequest' })

export type DescribeGroupsRequest = Static<typeof DescribeGroupsRequestSchema>

export const DescribeNotificationSubscriptionsRequestSchema = Type.Object(
  {},
  { ref: 'DescribeNotificationSubscriptionsRequest' },
)

export type DescribeNotificationSubscriptionsRequest = Static<
  typeof DescribeNotificationSubscriptionsRequestSchema
>

export const DescribeResourcePermissionsRequestSchema = Type.Object(
  {},
  { ref: 'DescribeResourcePermissionsRequest' },
)

export type DescribeResourcePermissionsRequest = Static<
  typeof DescribeResourcePermissionsRequestSchema
>

export const DescribeRootFoldersRequestSchema = Type.Object(
  {},
  { ref: 'DescribeRootFoldersRequest' },
)

export type DescribeRootFoldersRequest = Static<typeof DescribeRootFoldersRequestSchema>

export const UserIdsTypeSchema = Type.String({
  ref: 'UserIdsType',
  pattern: '[&\\w+-.@, ]+',
  minLength: 1,
  maxLength: 2000,
})

export type UserIdsType = Static<typeof UserIdsTypeSchema>

export const UserFilterTypeSchema = Type.Union(
  [Type.Literal('ALL'), Type.Literal('ACTIVE_PENDING')],
  { ref: 'UserFilterType' },
)

export type UserFilterType = Static<typeof UserFilterTypeSchema>

export const UserSortTypeSchema = Type.Union(
  [
    Type.Literal('USER_NAME'),
    Type.Literal('FULL_NAME'),
    Type.Literal('STORAGE_LIMIT'),
    Type.Literal('USER_STATUS'),
    Type.Literal('STORAGE_USED'),
  ],
  { ref: 'UserSortType' },
)

export type UserSortType = Static<typeof UserSortTypeSchema>

export const DescribeUsersRequestSchema = Type.Object({}, { ref: 'DescribeUsersRequest' })

export type DescribeUsersRequest = Static<typeof DescribeUsersRequestSchema>

export const DocumentSourceTypeSchema = Type.Union(
  [Type.Literal('ORIGINAL'), Type.Literal('WITH_COMMENTS')],
  { ref: 'DocumentSourceType' },
)

export type DocumentSourceType = Static<typeof DocumentSourceTypeSchema>

export const DocumentThumbnailTypeSchema = Type.Union(
  [Type.Literal('SMALL'), Type.Literal('SMALL_HQ'), Type.Literal('LARGE')],
  { ref: 'DocumentThumbnailType' },
)

export type DocumentThumbnailType = Static<typeof DocumentThumbnailTypeSchema>

export const DocumentVersionStatusSchema = Type.Literal('ACTIVE', { ref: 'DocumentVersionStatus' })

export type DocumentVersionStatus = Static<typeof DocumentVersionStatusSchema>

export const FiltersSchema = Type.Object(
  {
    TextLocales: Type.Optional(
      Type.Intersect([
        TextLocaleTypeListSchema,
        Type.Any({ description: 'Filters by the locale of the content or comment.' }),
      ]),
    ),
    ContentCategories: Type.Optional(
      Type.Intersect([
        SearchContentCategoryTypeListSchema,
        Type.Any({ description: 'Filters by content category.' }),
      ]),
    ),
    ResourceTypes: Type.Optional(
      Type.Intersect([
        SearchResourceTypeListSchema,
        Type.Any({ description: 'Filters based on entity type.' }),
      ]),
    ),
    Labels: Type.Optional(
      Type.Intersect([
        SearchLabelListSchema,
        Type.Any({ description: 'Filter by labels using exact match.' }),
      ]),
    ),
    Principals: Type.Optional(
      Type.Intersect([
        SearchPrincipalTypeListSchema,
        Type.Any({ description: 'Filter based on UserIds or GroupIds.' }),
      ]),
    ),
    AncestorIds: Type.Optional(
      Type.Intersect([
        SearchAncestorIdListSchema,
        Type.Any({ description: 'Filter based on resource’s path.' }),
      ]),
    ),
    SearchCollectionTypes: Type.Optional(
      Type.Intersect([
        SearchCollectionTypeListSchema,
        Type.Any({ description: 'Filter based on file groupings.' }),
      ]),
    ),
    SizeRange: Type.Optional(
      Type.Intersect([
        LongRangeTypeSchema,
        Type.Any({ description: 'Filter based on size (in bytes).' }),
      ]),
    ),
    CreatedRange: Type.Optional(
      Type.Intersect([
        DateRangeTypeSchema,
        Type.Any({ description: 'Filter based on resource’s creation timestamp.' }),
      ]),
    ),
    ModifiedRange: Type.Optional(
      Type.Intersect([
        DateRangeTypeSchema,
        Type.Any({ description: 'Filter based on resource’s modified timestamp.' }),
      ]),
    ),
  },
  { ref: 'Filters', description: 'Filters results based on entity metadata.' },
)

export type Filters = Static<typeof FiltersSchema>

export const GetCurrentUserRequestSchema = Type.Object({}, { ref: 'GetCurrentUserRequest' })

export type GetCurrentUserRequest = Static<typeof GetCurrentUserRequestSchema>

export const GetDocumentPathRequestSchema = Type.Object({}, { ref: 'GetDocumentPathRequest' })

export type GetDocumentPathRequest = Static<typeof GetDocumentPathRequestSchema>

export const GetDocumentRequestSchema = Type.Object({}, { ref: 'GetDocumentRequest' })

export type GetDocumentRequest = Static<typeof GetDocumentRequestSchema>

export const GetDocumentVersionRequestSchema = Type.Object({}, { ref: 'GetDocumentVersionRequest' })

export type GetDocumentVersionRequest = Static<typeof GetDocumentVersionRequestSchema>

export const GetFolderPathRequestSchema = Type.Object({}, { ref: 'GetFolderPathRequest' })

export type GetFolderPathRequest = Static<typeof GetFolderPathRequestSchema>

export const GetFolderRequestSchema = Type.Object({}, { ref: 'GetFolderRequest' })

export type GetFolderRequest = Static<typeof GetFolderRequestSchema>

export const ResourceCollectionTypeSchema = Type.Literal('SHARED_WITH_ME', {
  ref: 'ResourceCollectionType',
})

export type ResourceCollectionType = Static<typeof ResourceCollectionTypeSchema>

export const GetResourcesRequestSchema = Type.Object({}, { ref: 'GetResourcesRequest' })

export type GetResourcesRequest = Static<typeof GetResourcesRequestSchema>

export const HeaderNameTypeSchema = Type.String({
  ref: 'HeaderNameType',
  pattern: '[\\w-]+',
  minLength: 1,
  maxLength: 256,
})

export type HeaderNameType = Static<typeof HeaderNameTypeSchema>

export const InitiateDocumentVersionUploadRequestSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([ResourceIdTypeSchema, Type.Any({ description: 'The ID of the document.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        ResourceNameTypeSchema,
        Type.Any({ description: 'The name of the document.' }),
      ]),
    ),
    ContentCreatedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampTypeSchema,
        Type.Any({
          description: 'The timestamp when the content of the document was originally created.',
        }),
      ]),
    ),
    ContentModifiedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampTypeSchema,
        Type.Any({ description: 'The timestamp when the content of the document was modified.' }),
      ]),
    ),
    ContentType: Type.Optional(
      Type.Intersect([
        DocumentContentTypeSchema,
        Type.Any({ description: 'The content type of the document.' }),
      ]),
    ),
    DocumentSizeInBytes: Type.Optional(
      Type.Intersect([
        SizeTypeSchema,
        Type.Any({ description: 'The size of the document, in bytes.' }),
      ]),
    ),
    ParentFolderId: Type.Optional(
      Type.Intersect([
        ResourceIdTypeSchema,
        Type.Any({ description: 'The ID of the parent folder.' }),
      ]),
    ),
  },
  { ref: 'InitiateDocumentVersionUploadRequest' },
)

export type InitiateDocumentVersionUploadRequest = Static<
  typeof InitiateDocumentVersionUploadRequestSchema
>

export const RemoveAllResourcePermissionsRequestSchema = Type.Object(
  {},
  { ref: 'RemoveAllResourcePermissionsRequest' },
)

export type RemoveAllResourcePermissionsRequest = Static<
  typeof RemoveAllResourcePermissionsRequestSchema
>

export const RemoveResourcePermissionRequestSchema = Type.Object(
  {},
  { ref: 'RemoveResourcePermissionRequest' },
)

export type RemoveResourcePermissionRequest = Static<typeof RemoveResourcePermissionRequestSchema>

export const RestoreDocumentVersionsRequestSchema = Type.Object(
  {},
  { ref: 'RestoreDocumentVersionsRequest' },
)

export type RestoreDocumentVersionsRequest = Static<typeof RestoreDocumentVersionsRequestSchema>

export const SearchQueryScopeTypeListSchema = Type.Array(SearchQueryScopeTypeSchema, {
  ref: 'SearchQueryScopeTypeList',
  maxItems: 2,
})

export type SearchQueryScopeTypeList = Static<typeof SearchQueryScopeTypeListSchema>

export const SearchResultSortListSchema = Type.Array(SearchSortResultSchema, {
  ref: 'SearchResultSortList',
  maxItems: 1,
})

export type SearchResultSortList = Static<typeof SearchResultSortListSchema>

export const SearchResultsLimitTypeSchema = Type.Integer({
  ref: 'SearchResultsLimitType',
  minimum: 1,
  maximum: 100,
})

export type SearchResultsLimitType = Static<typeof SearchResultsLimitTypeSchema>

export const SearchResourcesRequestSchema = Type.Object(
  {
    QueryText: Type.Optional(
      Type.Intersect([
        SearchQueryTypeSchema,
        Type.Any({
          description:
            'The String to search for. Searches across different text fields based on request parameters. Use double quotes around the query string for exact phrase matches.',
        }),
      ]),
    ),
    QueryScopes: Type.Optional(
      Type.Intersect([
        SearchQueryScopeTypeListSchema,
        Type.Any({
          description:
            'Filter based on the text field type. A Folder has only a name and no content. A Comment has only content and no name. A Document or Document Version has a name and content',
        }),
      ]),
    ),
    OrganizationId: Type.Optional(
      Type.Intersect([
        IdTypeSchema,
        Type.Any({
          description:
            'Filters based on the resource owner OrgId. This is a mandatory parameter when using Admin SigV4 credentials.',
        }),
      ]),
    ),
    AdditionalResponseFields: Type.Optional(
      Type.Intersect([
        AdditionalResponseFieldsListSchema,
        Type.Any({
          description:
            'A list of attributes to include in the response. Used to request fields that are not normally returned in a standard response.',
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        FiltersSchema,
        Type.Any({ description: 'Filters results based on entity metadata.' }),
      ]),
    ),
    OrderBy: Type.Optional(
      Type.Intersect([
        SearchResultSortListSchema,
        Type.Any({ description: 'Order by results in one or more categories.' }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        SearchResultsLimitTypeSchema,
        Type.Any({ description: 'Max results count per page.' }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        NextMarkerTypeSchema,
        Type.Any({ description: 'The marker for the next set of results.' }),
      ]),
    ),
  },
  { ref: 'SearchResourcesRequest' },
)

export type SearchResourcesRequest = Static<typeof SearchResourcesRequestSchema>

export const UpdateDocumentRequestSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        ResourceNameTypeSchema,
        Type.Any({ description: 'The name of the document.' }),
      ]),
    ),
    ParentFolderId: Type.Optional(
      Type.Intersect([
        ResourceIdTypeSchema,
        Type.Any({ description: 'The ID of the parent folder.' }),
      ]),
    ),
    ResourceState: Type.Optional(
      Type.Intersect([
        ResourceStateTypeSchema,
        Type.Any({
          description:
            'The resource state of the document. Only ACTIVE and RECYCLED are supported.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateDocumentRequest' },
)

export type UpdateDocumentRequest = Static<typeof UpdateDocumentRequestSchema>

export const UpdateDocumentVersionRequestSchema = Type.Object(
  {
    VersionStatus: Type.Optional(
      Type.Intersect([
        DocumentVersionStatusSchema,
        Type.Any({ description: 'The status of the version.' }),
      ]),
    ),
  },
  { ref: 'UpdateDocumentVersionRequest' },
)

export type UpdateDocumentVersionRequest = Static<typeof UpdateDocumentVersionRequestSchema>

export const UpdateFolderRequestSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        ResourceNameTypeSchema,
        Type.Any({ description: 'The name of the folder.' }),
      ]),
    ),
    ParentFolderId: Type.Optional(
      Type.Intersect([
        ResourceIdTypeSchema,
        Type.Any({ description: 'The ID of the parent folder.' }),
      ]),
    ),
    ResourceState: Type.Optional(
      Type.Intersect([
        ResourceStateTypeSchema,
        Type.Any({
          description:
            'The resource state of the folder. Only ACTIVE and RECYCLED are accepted values from the API.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateFolderRequest' },
)

export type UpdateFolderRequest = Static<typeof UpdateFolderRequestSchema>

export const UpdateUserRequestSchema = Type.Object(
  {
    GivenName: Type.Optional(
      Type.Intersect([
        UserAttributeValueTypeSchema,
        Type.Any({ description: 'The given name of the user.' }),
      ]),
    ),
    Surname: Type.Optional(
      Type.Intersect([
        UserAttributeValueTypeSchema,
        Type.Any({ description: 'The surname of the user.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([UserTypeSchema, Type.Any({ description: 'The type of the user.' })]),
    ),
    StorageRule: Type.Optional(
      Type.Intersect([
        StorageRuleTypeSchema,
        Type.Any({ description: 'The amount of storage for the user.' }),
      ]),
    ),
    TimeZoneId: Type.Optional(
      Type.Intersect([
        TimeZoneIdTypeSchema,
        Type.Any({ description: 'The time zone ID of the user.' }),
      ]),
    ),
    Locale: Type.Optional(
      Type.Intersect([LocaleTypeSchema, Type.Any({ description: 'The locale of the user.' })]),
    ),
    GrantPoweruserPrivileges: Type.Optional(
      Type.Intersect([
        BooleanEnumTypeSchema,
        Type.Any({
          description:
            'Boolean value to determine whether the user is granted Power user privileges.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateUserRequest' },
)

export type UpdateUserRequest = Static<typeof UpdateUserRequestSchema>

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
