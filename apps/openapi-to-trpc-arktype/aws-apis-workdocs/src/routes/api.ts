import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ActivateUserResponseSchema,
  AddResourcePermissionsResponseSchema,
  AdditionalResponseFieldTypeSchema,
  BooleanTypeSchema,
  CreateCommentResponseSchema,
  CreateCustomMetadataResponseSchema,
  CreateFolderResponseSchema,
  CreateLabelsResponseSchema,
  CreateNotificationSubscriptionResponseSchema,
  CreateUserResponseSchema,
  CustomMetadataKeyTypeSchema,
  CustomMetadataValueTypeSchema,
  DateRangeTypeSchema,
  DeleteCustomMetadataResponseSchema,
  DeleteLabelsResponseSchema,
  DescribeActivitiesResponseSchema,
  DescribeCommentsResponseSchema,
  DescribeDocumentVersionsResponseSchema,
  DescribeFolderContentsResponseSchema,
  DescribeGroupsResponseSchema,
  DescribeNotificationSubscriptionsResponseSchema,
  DescribeResourcePermissionsResponseSchema,
  DescribeRootFoldersResponseSchema,
  DescribeUsersResponseSchema,
  GetCurrentUserResponseSchema,
  GetDocumentPathResponseSchema,
  GetDocumentResponseSchema,
  GetDocumentVersionResponseSchema,
  GetFolderPathResponseSchema,
  GetFolderResponseSchema,
  GetResourcesResponseSchema,
  InitiateDocumentVersionUploadResponseSchema,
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
  SearchResourcesResponseSchema,
  SearchSortResultSchema,
  SharePrincipalSchema,
  SharedLabelSchema,
  StorageTypeSchema,
  TextLocaleTypeListSchema,
  UpdateUserResponseSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1DocumentsDocumentIdVersionsVersionId: t.procedure
    .input(
      type({
        DocumentId: type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        VersionId: type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'fields?': type('string')
          .and(/[\w,]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        'includeCustomMetadata?': 'boolean',
      }),
    )
    .output(GetDocumentVersionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DocumentsDocumentIdVersionsVersionId: t.procedure
    .input(
      type({
        DocumentId: type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        VersionId: type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1DocumentsDocumentIdVersionsVersionId: t.procedure
    .input(
      type({
        DocumentId: type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        VersionId: type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'VersionStatus?': type("'ACTIVE'").describe('The status of the version.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUserIdActivation: t.procedure
    .input(
      type({
        UserId: type('string')
          .and(/[&\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    )
    .output(ActivateUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersUserIdActivation: t.procedure
    .input(
      type({
        UserId: type('string')
          .and(/[&\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ResourcesResourceIdPermissions: t.procedure
    .input(
      type({
        ResourceId: type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'principalId?': type('string')
          .and(/[&\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        'limit?': 'number.integer >= 1 & number.integer <= 999',
        'marker?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'Limit?': 'string',
        'Marker?': 'string',
      }),
    )
    .output(DescribeResourcePermissionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ResourcesResourceIdPermissions: t.procedure
    .input(
      type({
        ResourceId: type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
      }),
    )
    .output(AddResourcePermissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ResourcesResourceIdPermissions: t.procedure
    .input(
      type({
        ResourceId: type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DocumentsDocumentIdVersionsVersionIdComment: t.procedure
    .input(
      type({
        DocumentId: type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        VersionId: type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
      }),
    )
    .output(CreateCommentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ResourcesResourceIdCustomMetadata: t.procedure
    .input(
      type({
        ResourceId: type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'versionid?': type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        CustomMetadata: type({ '[string]': CustomMetadataValueTypeSchema }).describe(
          'Custom metadata in the form of name-value pairs.',
        ),
      }),
    )
    .output(CreateCustomMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ResourcesResourceIdCustomMetadata: t.procedure
    .input(
      type({
        ResourceId: type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'versionId?': type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'keys?': type(type(CustomMetadataKeyTypeSchema).array()).and(type('unknown[] <= 8')),
        'deleteAll?': 'boolean',
      }),
    )
    .output(DeleteCustomMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Folders: t.procedure
    .input(
      type({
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
      }),
    )
    .output(CreateFolderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ResourcesResourceIdLabels: t.procedure
    .input(
      type({
        ResourceId: type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        Labels: type(type(SharedLabelSchema).array())
          .and(type('unknown[] <= 20'))
          .describe('List of labels to add to the resource.'),
      }),
    )
    .output(CreateLabelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ResourcesResourceIdLabels: t.procedure
    .input(
      type({
        ResourceId: type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'labels?': type(type(SharedLabelSchema).array()).and(type('unknown[] <= 20')),
        'deleteAll?': 'boolean',
      }),
    )
    .output(DeleteLabelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrganizationsOrganizationIdSubscriptions: t.procedure
    .input(
      type({
        OrganizationId: type('string')
          .and(/[&\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        'marker?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'limit?': 'number.integer >= 1 & number.integer <= 999',
        'Limit?': 'string',
        'Marker?': 'string',
      }),
    )
    .output(DescribeNotificationSubscriptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrganizationsOrganizationIdSubscriptions: t.procedure
    .input(
      type({
        OrganizationId: type('string')
          .and(/[&\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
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
      }),
    )
    .output(CreateNotificationSubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Users: t.procedure
    .input(
      type({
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
        'limit?': 'number.integer >= 1 & number.integer <= 999',
        'fields?': type('string')
          .and(/[\w,]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        'Limit?': 'string',
        'Marker?': 'string',
      }),
    )
    .output(DescribeUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Users: t.procedure
    .input(
      type({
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
      }),
    )
    .output(CreateUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DocumentsDocumentIdVersionsVersionIdCommentCommentId: t.procedure
    .input(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DocumentsDocumentId: t.procedure
    .input(
      type({
        DocumentId: type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'includeCustomMetadata?': 'boolean',
      }),
    )
    .output(GetDocumentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DocumentsDocumentId: t.procedure
    .input(
      type({
        DocumentId: type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1DocumentsDocumentId: t.procedure
    .input(
      type({
        DocumentId: type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DocumentVersionsDocumentIdVersionsVersionIdDeletePriorVersions: t.procedure
    .input(
      type({
        DocumentId: type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        VersionId: type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        deletePriorVersions: 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1FoldersFolderId: t.procedure
    .input(
      type({
        FolderId: type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'includeCustomMetadata?': 'boolean',
      }),
    )
    .output(GetFolderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1FoldersFolderId: t.procedure
    .input(
      type({
        FolderId: type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1FoldersFolderId: t.procedure
    .input(
      type({
        FolderId: type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1FoldersFolderIdContents: t.procedure
    .input(
      type({
        FolderId: type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'sort?': "'DATE' | 'NAME'",
        'order?': "'ASCENDING' | 'DESCENDING'",
        'limit?': 'number.integer >= 1 & number.integer <= 999',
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
      }),
    )
    .output(DescribeFolderContentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1FoldersFolderIdContents: t.procedure
    .input(
      type({
        FolderId: type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrganizationsOrganizationIdSubscriptionsSubscriptionId: t.procedure
    .input(
      type({
        SubscriptionId: type('string')
          .and(/[&\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        OrganizationId: type('string')
          .and(/[&\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersUserId: t.procedure
    .input(
      type({
        UserId: type('string')
          .and(/[&\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1UsersUserId: t.procedure
    .input(
      type({
        UserId: type('string')
          .and(/[&\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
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
      }),
    )
    .output(UpdateUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Activities: t.procedure
    .input(
      type({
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
        'includeIndirectActivities?': 'boolean',
        'limit?': 'number.integer >= 1 & number.integer <= 999',
        'marker?': type('string')
          .and(/[\u0000-\u00FF]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 12288 || ctx.mustBe('at most 12288 characters'),
          ),
        'Limit?': 'string',
        'Marker?': 'string',
      }),
    )
    .output(DescribeActivitiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DocumentsDocumentIdVersionsVersionIdComments: t.procedure
    .input(
      type({
        DocumentId: type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        VersionId: type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'limit?': 'number.integer >= 1 & number.integer <= 999',
        'marker?': type('string')
          .and(/[\u0000-\u00FF]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'Limit?': 'string',
        'Marker?': 'string',
      }),
    )
    .output(DescribeCommentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DocumentsDocumentIdVersions: t.procedure
    .input(
      type({
        DocumentId: type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'marker?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'limit?': 'number.integer >= 1 & number.integer <= 999',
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
      }),
    )
    .output(DescribeDocumentVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroupsSearchQuery: t.procedure
    .input(
      type({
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
        'limit?': 'number.integer >= 1',
        'Limit?': 'string',
        'Marker?': 'string',
      }),
    )
    .output(DescribeGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MeRootAuthentication: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 999',
        'marker?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'Limit?': 'string',
        'Marker?': 'string',
      }),
    )
    .output(DescribeRootFoldersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MeAuthentication: t.procedure.output(GetCurrentUserResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1DocumentsDocumentIdPath: t.procedure
    .input(
      type({
        DocumentId: type('string')
          .and(/[&\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        'limit?': 'number.integer >= 1 & number.integer <= 999',
        'fields?': type('string')
          .and(/[\w,]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        'marker?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      }),
    )
    .output(GetDocumentPathResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1FoldersFolderIdPath: t.procedure
    .input(
      type({
        FolderId: type('string')
          .and(/[&\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        'limit?': 'number.integer >= 1 & number.integer <= 999',
        'fields?': type('string')
          .and(/[\w,]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        'marker?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      }),
    )
    .output(GetFolderPathResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Resources: t.procedure
    .input(
      type({
        'userId?': type('string')
          .and(/[&\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        'collectionType?': "'SHARED_WITH_ME'",
        'limit?': 'number.integer >= 1 & number.integer <= 999',
        'marker?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      }),
    )
    .output(GetResourcesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Documents: t.procedure
    .input(
      type({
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
      }),
    )
    .output(InitiateDocumentVersionUploadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ResourcesResourceIdPermissionsPrincipalId: t.procedure
    .input(
      type({
        ResourceId: type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        PrincipalId: type('string')
          .and(/[&\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        'type?': "'USER' | 'GROUP' | 'INVITE' | 'ANONYMOUS' | 'ORGANIZATION'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DocumentVersionsRestoreDocumentId: t.procedure
    .input(
      type({
        DocumentId: type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Search: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'Marker?': 'string',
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
      }),
    )
    .output(SearchResourcesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
