import { t, type UnwrapSchema } from 'elysia'
import {
  AdditionalResponseFieldTypeSchema,
  BooleanTypeSchema,
  CustomMetadataValueTypeSchema,
  DateRangeTypeSchema,
  LongRangeTypeSchema,
  MessageTypeSchema,
  PositiveSizeTypeSchema,
  SearchAncestorIdListSchema,
  SearchCollectionTypeListSchema,
  SearchContentCategoryTypeListSchema,
  SearchLabelListSchema,
  SearchPrincipalTypeListSchema,
  SearchQueryScopeTypeSchema,
  SearchResourceTypeListSchema,
  SearchSortResultSchema,
  SharePrincipalSchema,
  SharedLabelSchema,
  StorageTypeSchema,
  TextLocaleTypeListSchema,
} from '../../components/schemas'

export const ApiModel = {
  GetDocumentVersionParams: t.Object({
    DocumentId: t.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
    VersionId: t.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
  }),
  GetDocumentVersionQuery: t.Object({
    fields: t.Optional(t.String({ pattern: '[\\w,]+', minLength: 1, maxLength: 256 })),
    includeCustomMetadata: t.Optional(t.Boolean()),
  }),
  GetDocumentVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    authentication: t.Optional(t.String({ minLength: 1, maxLength: 8199 })),
  }),
  AbortDocumentVersionUploadParams: t.Object({
    DocumentId: t.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
    VersionId: t.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
  }),
  AbortDocumentVersionUploadHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    authentication: t.Optional(t.String({ minLength: 1, maxLength: 8199 })),
  }),
  UpdateDocumentVersionParams: t.Object({
    DocumentId: t.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
    VersionId: t.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
  }),
  UpdateDocumentVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    authentication: t.Optional(t.String({ minLength: 1, maxLength: 8199 })),
  }),
  UpdateDocumentVersionBody: t.Object({
    VersionStatus: t.Optional(t.Literal('ACTIVE', { description: 'The status of the version.' })),
  }),
  ActivateUserParams: t.Object({
    UserId: t.String({ pattern: '[&\\w+-.@]+', minLength: 1, maxLength: 256 }),
  }),
  ActivateUserHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    authentication: t.Optional(t.String({ minLength: 1, maxLength: 8199 })),
  }),
  DeactivateUserParams: t.Object({
    UserId: t.String({ pattern: '[&\\w+-.@]+', minLength: 1, maxLength: 256 }),
  }),
  DeactivateUserHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    authentication: t.Optional(t.String({ minLength: 1, maxLength: 8199 })),
  }),
  DescribeResourcePermissionsParams: t.Object({
    ResourceId: t.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
  }),
  DescribeResourcePermissionsQuery: t.Object({
    principalId: t.Optional(t.String({ pattern: '[&\\w+-.@]+', minLength: 1, maxLength: 256 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 999 })),
    marker: t.Optional(t.String({ minLength: 1, maxLength: 2048 })),
    Limit: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
  }),
  DescribeResourcePermissionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    authentication: t.Optional(t.String({ minLength: 1, maxLength: 8199 })),
  }),
  AddResourcePermissionsParams: t.Object({
    ResourceId: t.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
  }),
  AddResourcePermissionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    authentication: t.Optional(t.String({ minLength: 1, maxLength: 8199 })),
  }),
  AddResourcePermissionsBody: t.Object({
    Principals: t.Array(SharePrincipalSchema, {
      description: 'The users, groups, or organization being granted permission.',
    }),
    NotificationOptions: t.Optional(
      t.Object(
        {
          SendEmail: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
          EmailMessage: t.Optional(t.Intersect([MessageTypeSchema, t.Unknown()])),
        },
        { description: 'Set of options which defines notification preferences of given action.' },
      ),
    ),
  }),
  RemoveAllResourcePermissionsParams: t.Object({
    ResourceId: t.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
  }),
  RemoveAllResourcePermissionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    authentication: t.Optional(t.String({ minLength: 1, maxLength: 8199 })),
  }),
  CreateCommentParams: t.Object({
    DocumentId: t.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
    VersionId: t.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
  }),
  CreateCommentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    authentication: t.Optional(t.String({ minLength: 1, maxLength: 8199 })),
  }),
  CreateCommentBody: t.Object({
    ParentId: t.Optional(
      t.String({
        pattern: '[\\w+-.@]+',
        minLength: 1,
        maxLength: 128,
        description: 'The ID of the parent comment.',
      }),
    ),
    ThreadId: t.Optional(
      t.String({
        pattern: '[\\w+-.@]+',
        minLength: 1,
        maxLength: 128,
        description: 'The ID of the root comment in the thread.',
      }),
    ),
    Text: t.String({ minLength: 1, maxLength: 2048, description: 'The text of the comment.' }),
    Visibility: t.Optional(
      t.UnionEnum(['PUBLIC', 'PRIVATE'], {
        description:
          'The visibility of the comment. Options are either PRIVATE, where the comment is visible only to the comment author and document owner and co-owners, or PUBLIC, where the comment is visible to document owners, co-owners, and contributors.',
        default: undefined,
      }),
    ),
    NotifyCollaborators: t.Optional(
      t.Boolean({
        description:
          'Set this parameter to TRUE to send an email out to the document collaborators after the comment is created.',
      }),
    ),
  }),
  CreateCustomMetadataParams: t.Object({
    ResourceId: t.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
  }),
  CreateCustomMetadataQuery: t.Object({
    versionid: t.Optional(t.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 })),
  }),
  CreateCustomMetadataHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    authentication: t.Optional(t.String({ minLength: 1, maxLength: 8199 })),
  }),
  CreateCustomMetadataBody: t.Object({
    CustomMetadata: t.Record(t.String(), CustomMetadataValueTypeSchema, {
      minProperties: 1,
      maxProperties: 8,
      description: 'Custom metadata in the form of name-value pairs.',
    }),
  }),
  DeleteCustomMetadataParams: t.Object({
    ResourceId: t.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
  }),
  DeleteCustomMetadataQuery: t.Object({
    versionId: t.Optional(t.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 })),
    keys: t.Optional(
      t.Array(
        t.String({ pattern: '[a-zA-Z0-9._+-/=][a-zA-Z0-9 ._+-/=]*', minLength: 1, maxLength: 56 }),
        { maxItems: 8 },
      ),
    ),
    deleteAll: t.Optional(t.Boolean()),
  }),
  DeleteCustomMetadataHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    authentication: t.Optional(t.String({ minLength: 1, maxLength: 8199 })),
  }),
  CreateFolderHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    authentication: t.Optional(t.String({ minLength: 1, maxLength: 8199 })),
  }),
  CreateFolderBody: t.Object({
    Name: t.Optional(
      t.String({
        pattern: '[\\u0020-\\u202D\\u202F-\\uFFFF]+',
        minLength: 1,
        maxLength: 255,
        description: 'The name of the new folder.',
      }),
    ),
    ParentFolderId: t.String({
      pattern: '[\\w+-.@]+',
      minLength: 1,
      maxLength: 128,
      description: 'The ID of the parent folder.',
    }),
  }),
  CreateLabelsParams: t.Object({
    ResourceId: t.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
  }),
  CreateLabelsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    authentication: t.Optional(t.String({ minLength: 1, maxLength: 8199 })),
  }),
  CreateLabelsBody: t.Object({
    Labels: t.Array(SharedLabelSchema, {
      maxItems: 20,
      description: 'List of labels to add to the resource.',
    }),
  }),
  DeleteLabelsParams: t.Object({
    ResourceId: t.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
  }),
  DeleteLabelsQuery: t.Object({
    labels: t.Optional(
      t.Array(
        t.String({ pattern: '[a-zA-Z0-9._+-/=][a-zA-Z0-9 ._+-/=]*', minLength: 1, maxLength: 32 }),
        { maxItems: 20 },
      ),
    ),
    deleteAll: t.Optional(t.Boolean()),
  }),
  DeleteLabelsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    authentication: t.Optional(t.String({ minLength: 1, maxLength: 8199 })),
  }),
  DescribeNotificationSubscriptionsParams: t.Object({
    OrganizationId: t.String({ pattern: '[&\\w+-.@]+', minLength: 1, maxLength: 256 }),
  }),
  DescribeNotificationSubscriptionsQuery: t.Object({
    marker: t.Optional(t.String({ minLength: 1, maxLength: 2048 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 999 })),
    Limit: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
  }),
  DescribeNotificationSubscriptionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateNotificationSubscriptionParams: t.Object({
    OrganizationId: t.String({ pattern: '[&\\w+-.@]+', minLength: 1, maxLength: 256 }),
  }),
  CreateNotificationSubscriptionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateNotificationSubscriptionBody: t.Object({
    Endpoint: t.String({
      minLength: 1,
      maxLength: 256,
      description:
        'The endpoint to receive the notifications. If the protocol is HTTPS, the endpoint is a URL that begins with <code>https</code>.',
    }),
    Protocol: t.UnionEnum(['HTTPS', 'SQS'], {
      description:
        'The protocol to use. The supported value is https, which delivers JSON-encoded messages using HTTPS POST.',
      default: undefined,
    }),
    SubscriptionType: t.Literal('ALL', { description: 'The notification type.' }),
  }),
  DescribeUsersQuery: t.Object({
    organizationId: t.Optional(t.String({ pattern: '[&\\w+-.@]+', minLength: 1, maxLength: 256 })),
    userIds: t.Optional(t.String({ pattern: '[&\\w+-.@, ]+', minLength: 1, maxLength: 2000 })),
    query: t.Optional(t.String({ pattern: '[\\u0020-\\uFFFF]+', minLength: 1, maxLength: 512 })),
    include: t.Optional(t.UnionEnum(['ALL', 'ACTIVE_PENDING'], { default: undefined })),
    order: t.Optional(t.UnionEnum(['ASCENDING', 'DESCENDING'], { default: undefined })),
    sort: t.Optional(
      t.UnionEnum(['USER_NAME', 'FULL_NAME', 'STORAGE_LIMIT', 'USER_STATUS', 'STORAGE_USED'], {
        default: undefined,
      }),
    ),
    marker: t.Optional(t.String({ minLength: 1, maxLength: 2048 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 999 })),
    fields: t.Optional(t.String({ pattern: '[\\w,]+', minLength: 1, maxLength: 256 })),
    Limit: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
  }),
  DescribeUsersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    authentication: t.Optional(t.String({ minLength: 1, maxLength: 8199 })),
  }),
  CreateUserHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    authentication: t.Optional(t.String({ minLength: 1, maxLength: 8199 })),
  }),
  CreateUserBody: t.Object({
    OrganizationId: t.Optional(
      t.String({
        pattern: '[&\\w+-.@]+',
        minLength: 1,
        maxLength: 256,
        description: 'The ID of the organization.',
      }),
    ),
    Username: t.String({
      pattern: '[\\w\\-+.]+(@[a-zA-Z0-9.\\-]+\\.[a-zA-Z]+)?',
      minLength: 1,
      maxLength: 256,
      description: 'The login name of the user.',
    }),
    EmailAddress: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}',
        minLength: 1,
        maxLength: 256,
        description: 'The email address of the user.',
      }),
    ),
    GivenName: t.String({
      minLength: 1,
      maxLength: 64,
      description: 'The given name of the user.',
    }),
    Surname: t.String({ minLength: 1, maxLength: 64, description: 'The surname of the user.' }),
    Password: t.String({
      pattern: '[\\u0020-\\u00FF]+',
      minLength: 4,
      maxLength: 32,
      description: 'The password of the user.',
    }),
    TimeZoneId: t.Optional(
      t.String({ minLength: 1, maxLength: 256, description: 'The time zone ID of the user.' }),
    ),
    StorageRule: t.Optional(
      t.Object(
        {
          StorageAllocatedInBytes: t.Optional(t.Intersect([PositiveSizeTypeSchema, t.Unknown()])),
          StorageType: t.Optional(t.Intersect([StorageTypeSchema, t.Unknown()])),
        },
        { description: 'Describes the storage for a user.' },
      ),
    ),
  }),
  DeleteCommentParams: t.Object({
    DocumentId: t.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
    VersionId: t.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
    CommentId: t.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
  }),
  DeleteCommentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    authentication: t.Optional(t.String({ minLength: 1, maxLength: 8199 })),
  }),
  GetDocumentParams: t.Object({
    DocumentId: t.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
  }),
  GetDocumentQuery: t.Object({ includeCustomMetadata: t.Optional(t.Boolean()) }),
  GetDocumentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    authentication: t.Optional(t.String({ minLength: 1, maxLength: 8199 })),
  }),
  DeleteDocumentParams: t.Object({
    DocumentId: t.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
  }),
  DeleteDocumentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    authentication: t.Optional(t.String({ minLength: 1, maxLength: 8199 })),
  }),
  UpdateDocumentParams: t.Object({
    DocumentId: t.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
  }),
  UpdateDocumentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    authentication: t.Optional(t.String({ minLength: 1, maxLength: 8199 })),
  }),
  UpdateDocumentBody: t.Object({
    Name: t.Optional(
      t.String({
        pattern: '[\\u0020-\\u202D\\u202F-\\uFFFF]+',
        minLength: 1,
        maxLength: 255,
        description: 'The name of the document.',
      }),
    ),
    ParentFolderId: t.Optional(
      t.String({
        pattern: '[\\w+-.@]+',
        minLength: 1,
        maxLength: 128,
        description: 'The ID of the parent folder.',
      }),
    ),
    ResourceState: t.Optional(
      t.UnionEnum(['ACTIVE', 'RESTORING', 'RECYCLING', 'RECYCLED'], {
        description: 'The resource state of the document. Only ACTIVE and RECYCLED are supported.',
        default: undefined,
      }),
    ),
  }),
  GetFolderParams: t.Object({
    FolderId: t.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
  }),
  GetFolderQuery: t.Object({ includeCustomMetadata: t.Optional(t.Boolean()) }),
  GetFolderHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    authentication: t.Optional(t.String({ minLength: 1, maxLength: 8199 })),
  }),
  DeleteFolderParams: t.Object({
    FolderId: t.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
  }),
  DeleteFolderHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    authentication: t.Optional(t.String({ minLength: 1, maxLength: 8199 })),
  }),
  UpdateFolderParams: t.Object({
    FolderId: t.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
  }),
  UpdateFolderHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    authentication: t.Optional(t.String({ minLength: 1, maxLength: 8199 })),
  }),
  UpdateFolderBody: t.Object({
    Name: t.Optional(
      t.String({
        pattern: '[\\u0020-\\u202D\\u202F-\\uFFFF]+',
        minLength: 1,
        maxLength: 255,
        description: 'The name of the folder.',
      }),
    ),
    ParentFolderId: t.Optional(
      t.String({
        pattern: '[\\w+-.@]+',
        minLength: 1,
        maxLength: 128,
        description: 'The ID of the parent folder.',
      }),
    ),
    ResourceState: t.Optional(
      t.UnionEnum(['ACTIVE', 'RESTORING', 'RECYCLING', 'RECYCLED'], {
        description:
          'The resource state of the folder. Only ACTIVE and RECYCLED are accepted values from the API.',
        default: undefined,
      }),
    ),
  }),
  DescribeFolderContentsParams: t.Object({
    FolderId: t.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
  }),
  DescribeFolderContentsQuery: t.Object({
    sort: t.Optional(t.UnionEnum(['DATE', 'NAME'], { default: undefined })),
    order: t.Optional(t.UnionEnum(['ASCENDING', 'DESCENDING'], { default: undefined })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 999 })),
    marker: t.Optional(t.String({ minLength: 1, maxLength: 2048 })),
    type: t.Optional(t.UnionEnum(['ALL', 'DOCUMENT', 'FOLDER'], { default: undefined })),
    include: t.Optional(t.String({ pattern: '[\\w,]+', minLength: 1, maxLength: 256 })),
    Limit: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
  }),
  DescribeFolderContentsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    authentication: t.Optional(t.String({ minLength: 1, maxLength: 8199 })),
  }),
  DeleteFolderContentsParams: t.Object({
    FolderId: t.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
  }),
  DeleteFolderContentsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    authentication: t.Optional(t.String({ minLength: 1, maxLength: 8199 })),
  }),
  DeleteNotificationSubscriptionParams: t.Object({
    SubscriptionId: t.String({ pattern: '[&\\w+-.@]+', minLength: 1, maxLength: 256 }),
    OrganizationId: t.String({ pattern: '[&\\w+-.@]+', minLength: 1, maxLength: 256 }),
  }),
  DeleteNotificationSubscriptionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteUserParams: t.Object({
    UserId: t.String({ pattern: '[&\\w+-.@]+', minLength: 1, maxLength: 256 }),
  }),
  DeleteUserHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    authentication: t.Optional(t.String({ minLength: 1, maxLength: 8199 })),
  }),
  UpdateUserParams: t.Object({
    UserId: t.String({ pattern: '[&\\w+-.@]+', minLength: 1, maxLength: 256 }),
  }),
  UpdateUserHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    authentication: t.Optional(t.String({ minLength: 1, maxLength: 8199 })),
  }),
  UpdateUserBody: t.Object({
    GivenName: t.Optional(
      t.String({ minLength: 1, maxLength: 64, description: 'The given name of the user.' }),
    ),
    Surname: t.Optional(
      t.String({ minLength: 1, maxLength: 64, description: 'The surname of the user.' }),
    ),
    Type: t.Optional(
      t.UnionEnum(['USER', 'ADMIN', 'POWERUSER', 'MINIMALUSER', 'WORKSPACESUSER'], {
        description: 'The type of the user.',
        default: undefined,
      }),
    ),
    StorageRule: t.Optional(
      t.Object(
        {
          StorageAllocatedInBytes: t.Optional(t.Intersect([PositiveSizeTypeSchema, t.Unknown()])),
          StorageType: t.Optional(t.Intersect([StorageTypeSchema, t.Unknown()])),
        },
        { description: 'Describes the storage for a user.' },
      ),
    ),
    TimeZoneId: t.Optional(
      t.String({ minLength: 1, maxLength: 256, description: 'The time zone ID of the user.' }),
    ),
    Locale: t.Optional(
      t.UnionEnum(
        ['en', 'fr', 'ko', 'de', 'es', 'ja', 'ru', 'zh_CN', 'zh_TW', 'pt_BR', 'default'],
        { description: 'The locale of the user.', default: undefined },
      ),
    ),
    GrantPoweruserPrivileges: t.Optional(
      t.UnionEnum(['TRUE', 'FALSE'], {
        description:
          'Boolean value to determine whether the user is granted Power user privileges.',
        default: undefined,
      }),
    ),
  }),
  DescribeActivitiesQuery: t.Object({
    startTime: t.Optional(t.Date()),
    endTime: t.Optional(t.Date()),
    organizationId: t.Optional(t.String({ pattern: '[&\\w+-.@]+', minLength: 1, maxLength: 256 })),
    activityTypes: t.Optional(t.String({ pattern: '[\\w,]+', minLength: 1, maxLength: 1024 })),
    resourceId: t.Optional(t.String({ pattern: '[&\\w+-.@]+', minLength: 1, maxLength: 256 })),
    userId: t.Optional(t.String({ pattern: '[&\\w+-.@]+', minLength: 1, maxLength: 256 })),
    includeIndirectActivities: t.Optional(t.Boolean()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 999 })),
    marker: t.Optional(t.String({ pattern: '[\\u0000-\\u00FF]+', minLength: 1, maxLength: 12288 })),
    Limit: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
  }),
  DescribeActivitiesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    authentication: t.Optional(t.String({ minLength: 1, maxLength: 8199 })),
  }),
  DescribeCommentsParams: t.Object({
    DocumentId: t.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
    VersionId: t.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
  }),
  DescribeCommentsQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 999 })),
    marker: t.Optional(t.String({ pattern: '[\\u0000-\\u00FF]+', minLength: 1, maxLength: 2048 })),
    Limit: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
  }),
  DescribeCommentsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    authentication: t.Optional(t.String({ minLength: 1, maxLength: 8199 })),
  }),
  DescribeDocumentVersionsParams: t.Object({
    DocumentId: t.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
  }),
  DescribeDocumentVersionsQuery: t.Object({
    marker: t.Optional(t.String({ minLength: 1, maxLength: 2048 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 999 })),
    include: t.Optional(t.String({ pattern: '[\\w,]+', minLength: 1, maxLength: 256 })),
    fields: t.Optional(t.String({ pattern: '[\\w,]+', minLength: 1, maxLength: 256 })),
    Limit: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
  }),
  DescribeDocumentVersionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    authentication: t.Optional(t.String({ minLength: 1, maxLength: 8199 })),
  }),
  DescribeGroupsQuery: t.Object({
    searchQuery: t.String({ pattern: '[\\u0020-\\uFFFF]+', minLength: 1, maxLength: 512 }),
    organizationId: t.Optional(t.String({ pattern: '[&\\w+-.@]+', minLength: 1, maxLength: 256 })),
    marker: t.Optional(t.String({ pattern: '[\\u0000-\\u00FF]+', minLength: 1, maxLength: 2048 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    Limit: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
  }),
  DescribeGroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    authentication: t.Optional(t.String({ minLength: 1, maxLength: 8199 })),
  }),
  DescribeRootFoldersQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 999 })),
    marker: t.Optional(t.String({ minLength: 1, maxLength: 2048 })),
    Limit: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
  }),
  DescribeRootFoldersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    authentication: t.String({ minLength: 1, maxLength: 8199 }),
  }),
  GetCurrentUserHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    authentication: t.String({ minLength: 1, maxLength: 8199 }),
  }),
  GetDocumentPathParams: t.Object({
    DocumentId: t.String({ pattern: '[&\\w+-.@]+', minLength: 1, maxLength: 256 }),
  }),
  GetDocumentPathQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 999 })),
    fields: t.Optional(t.String({ pattern: '[\\w,]+', minLength: 1, maxLength: 256 })),
    marker: t.Optional(t.String({ minLength: 1, maxLength: 2048 })),
  }),
  GetDocumentPathHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    authentication: t.Optional(t.String({ minLength: 1, maxLength: 8199 })),
  }),
  GetFolderPathParams: t.Object({
    FolderId: t.String({ pattern: '[&\\w+-.@]+', minLength: 1, maxLength: 256 }),
  }),
  GetFolderPathQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 999 })),
    fields: t.Optional(t.String({ pattern: '[\\w,]+', minLength: 1, maxLength: 256 })),
    marker: t.Optional(t.String({ minLength: 1, maxLength: 2048 })),
  }),
  GetFolderPathHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    authentication: t.Optional(t.String({ minLength: 1, maxLength: 8199 })),
  }),
  GetResourcesQuery: t.Object({
    userId: t.Optional(t.String({ pattern: '[&\\w+-.@]+', minLength: 1, maxLength: 256 })),
    collectionType: t.Optional(t.Literal('SHARED_WITH_ME')),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 999 })),
    marker: t.Optional(t.String({ minLength: 1, maxLength: 2048 })),
  }),
  GetResourcesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    authentication: t.Optional(t.String({ minLength: 1, maxLength: 8199 })),
  }),
  InitiateDocumentVersionUploadHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    authentication: t.Optional(t.String({ minLength: 1, maxLength: 8199 })),
  }),
  InitiateDocumentVersionUploadBody: t.Object({
    Id: t.Optional(
      t.String({
        pattern: '[\\w+-.@]+',
        minLength: 1,
        maxLength: 128,
        description: 'The ID of the document.',
      }),
    ),
    Name: t.Optional(
      t.String({
        pattern: '[\\u0020-\\u202D\\u202F-\\uFFFF]+',
        minLength: 1,
        maxLength: 255,
        description: 'The name of the document.',
      }),
    ),
    ContentCreatedTimestamp: t.Optional(
      t.Date({
        description: 'The timestamp when the content of the document was originally created.',
      }),
    ),
    ContentModifiedTimestamp: t.Optional(
      t.Date({ description: 'The timestamp when the content of the document was modified.' }),
    ),
    ContentType: t.Optional(
      t.String({ minLength: 1, maxLength: 128, description: 'The content type of the document.' }),
    ),
    DocumentSizeInBytes: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The size of the document, in bytes.' }),
    ),
    ParentFolderId: t.Optional(
      t.String({
        pattern: '[\\w+-.@]+',
        minLength: 1,
        maxLength: 128,
        description: 'The ID of the parent folder.',
      }),
    ),
  }),
  RemoveResourcePermissionParams: t.Object({
    ResourceId: t.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
    PrincipalId: t.String({ pattern: '[&\\w+-.@]+', minLength: 1, maxLength: 256 }),
  }),
  RemoveResourcePermissionQuery: t.Object({
    type: t.Optional(
      t.UnionEnum(['USER', 'GROUP', 'INVITE', 'ANONYMOUS', 'ORGANIZATION'], { default: undefined }),
    ),
  }),
  RemoveResourcePermissionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    authentication: t.Optional(t.String({ minLength: 1, maxLength: 8199 })),
  }),
  RestoreDocumentVersionsParams: t.Object({
    DocumentId: t.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
  }),
  RestoreDocumentVersionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    authentication: t.Optional(t.String({ minLength: 1, maxLength: 8199 })),
  }),
  SearchResourcesQuery: t.Object({ Limit: t.Optional(t.String()), Marker: t.Optional(t.String()) }),
  SearchResourcesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    authentication: t.Optional(t.String({ minLength: 1, maxLength: 8199 })),
  }),
  SearchResourcesBody: t.Object({
    QueryText: t.Optional(
      t.String({
        pattern: '[\\u0020-\\uFFFF]+',
        minLength: 1,
        maxLength: 512,
        description:
          'The String to search for. Searches across different text fields based on request parameters. Use double quotes around the query string for exact phrase matches.',
      }),
    ),
    QueryScopes: t.Optional(
      t.Array(SearchQueryScopeTypeSchema, {
        maxItems: 2,
        description:
          'Filter based on the text field type. A Folder has only a name and no content. A Comment has only content and no name. A Document or Document Version has a name and content',
      }),
    ),
    OrganizationId: t.Optional(
      t.String({
        pattern: '[&\\w+-.@]+',
        minLength: 1,
        maxLength: 256,
        description:
          'Filters based on the resource owner OrgId. This is a mandatory parameter when using Admin SigV4 credentials.',
      }),
    ),
    AdditionalResponseFields: t.Optional(
      t.Array(AdditionalResponseFieldTypeSchema, {
        description:
          'A list of attributes to include in the response. Used to request fields that are not normally returned in a standard response.',
      }),
    ),
    Filters: t.Optional(
      t.Object(
        {
          TextLocales: t.Optional(t.Intersect([TextLocaleTypeListSchema, t.Unknown()])),
          ContentCategories: t.Optional(
            t.Intersect([SearchContentCategoryTypeListSchema, t.Unknown()]),
          ),
          ResourceTypes: t.Optional(t.Intersect([SearchResourceTypeListSchema, t.Unknown()])),
          Labels: t.Optional(t.Intersect([SearchLabelListSchema, t.Unknown()])),
          Principals: t.Optional(t.Intersect([SearchPrincipalTypeListSchema, t.Unknown()])),
          AncestorIds: t.Optional(t.Intersect([SearchAncestorIdListSchema, t.Unknown()])),
          SearchCollectionTypes: t.Optional(
            t.Intersect([SearchCollectionTypeListSchema, t.Unknown()]),
          ),
          SizeRange: t.Optional(t.Intersect([LongRangeTypeSchema, t.Unknown()])),
          CreatedRange: t.Optional(t.Intersect([DateRangeTypeSchema, t.Unknown()])),
          ModifiedRange: t.Optional(t.Intersect([DateRangeTypeSchema, t.Unknown()])),
        },
        { description: 'Filters results based on entity metadata.' },
      ),
    ),
    OrderBy: t.Optional(
      t.Array(SearchSortResultSchema, {
        maxItems: 1,
        description: 'Order by results in one or more categories.',
      }),
    ),
    Limit: t.Optional(
      t.Integer({ minimum: 1, maximum: 100, description: 'Max results count per page.' }),
    ),
    Marker: t.Optional(
      t.String({
        pattern: '[\\d]+',
        minLength: 1,
        maxLength: 2048,
        description: 'The marker for the next set of results.',
      }),
    ),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
