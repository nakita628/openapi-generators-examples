import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  EntityNotExistsExceptionSchema,
  ProhibitedStateExceptionSchema,
  UnauthorizedOperationExceptionSchema,
  UnauthorizedResourceAccessExceptionSchema,
  FailedDependencyExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ConcurrentModificationExceptionSchema,
  ActivateUserResponseSchema,
  AddResourcePermissionsResponseSchema,
  SharePrincipalSchema,
  BooleanTypeSchema,
  MessageTypeSchema,
  CreateCommentResponseSchema,
  DocumentLockedForCommentsExceptionSchema,
  InvalidCommentOperationExceptionSchema,
  CreateCustomMetadataResponseSchema,
  CustomMetadataValueTypeSchema,
  CustomMetadataLimitExceededExceptionSchema,
  CreateFolderResponseSchema,
  EntityAlreadyExistsExceptionSchema,
  ConflictingOperationExceptionSchema,
  LimitExceededExceptionSchema,
  CreateLabelsResponseSchema,
  SharedLabelSchema,
  TooManyLabelsExceptionSchema,
  CreateNotificationSubscriptionResponseSchema,
  TooManySubscriptionsExceptionSchema,
  InvalidArgumentExceptionSchema,
  CreateUserResponseSchema,
  PositiveSizeTypeSchema,
  StorageTypeSchema,
  DeleteCustomMetadataResponseSchema,
  CustomMetadataKeyTypeSchema,
  InvalidOperationExceptionSchema,
  DeleteLabelsResponseSchema,
  DescribeActivitiesResponseSchema,
  DescribeCommentsResponseSchema,
  DescribeDocumentVersionsResponseSchema,
  InvalidPasswordExceptionSchema,
  DescribeFolderContentsResponseSchema,
  DescribeGroupsResponseSchema,
  DescribeNotificationSubscriptionsResponseSchema,
  DescribeResourcePermissionsResponseSchema,
  DescribeRootFoldersResponseSchema,
  DescribeUsersResponseSchema,
  RequestedEntityTooLargeExceptionSchema,
  GetCurrentUserResponseSchema,
  GetDocumentResponseSchema,
  GetDocumentPathResponseSchema,
  GetDocumentVersionResponseSchema,
  GetFolderResponseSchema,
  GetFolderPathResponseSchema,
  GetResourcesResponseSchema,
  InitiateDocumentVersionUploadResponseSchema,
  StorageLimitExceededExceptionSchema,
  StorageLimitWillExceedExceptionSchema,
  DraftUploadOutOfSyncExceptionSchema,
  ResourceAlreadyCheckedOutExceptionSchema,
  SearchResourcesResponseSchema,
  SearchQueryScopeTypeSchema,
  AdditionalResponseFieldTypeSchema,
  TextLocaleTypeListSchema,
  SearchContentCategoryTypeListSchema,
  SearchResourceTypeListSchema,
  SearchLabelListSchema,
  SearchPrincipalTypeListSchema,
  SearchAncestorIdListSchema,
  SearchCollectionTypeListSchema,
  LongRangeTypeSchema,
  DateRangeTypeSchema,
  SearchSortResultSchema,
  UpdateUserResponseSchema,
  IllegalUserStateExceptionSchema,
  DeactivatingLastSystemUserExceptionSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v1/documents/:DocumentId/versions/:VersionId',
    describeRoute({
      operationId: 'GetDocumentVersion',
      description: 'Retrieves version metadata for the specified document.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetDocumentVersionResponseSchema) } },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: { 'application/json': { schema: resolver(EntityNotExistsExceptionSchema) } },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': { schema: resolver(UnauthorizedOperationExceptionSchema) },
          },
        },
        '482': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': { schema: resolver(UnauthorizedResourceAccessExceptionSchema) },
          },
        },
        '483': {
          description: 'FailedDependencyException',
          content: { 'application/json': { schema: resolver(FailedDependencyExceptionSchema) } },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '485': {
          description: 'ProhibitedStateException',
          content: { 'application/json': { schema: resolver(ProhibitedStateExceptionSchema) } },
        },
        '486': {
          description: 'InvalidPasswordException',
          content: { 'application/json': { schema: resolver(InvalidPasswordExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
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
    ),
    validator(
      'query',
      type({
        'fields?': type('string')
          .and(/[\w,]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        'includeCustomMetadata?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    validator(
      'header',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/documents/:DocumentId/versions/:VersionId',
    describeRoute({
      operationId: 'AbortDocumentVersionUpload',
      description:
        'Aborts the upload of the specified document version that was previously initiated by <a>InitiateDocumentVersionUpload</a>. The client should make this call only when it no longer intends to upload the document version, or fails to do so.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'EntityNotExistsException',
          content: { 'application/json': { schema: resolver(EntityNotExistsExceptionSchema) } },
        },
        '481': {
          description: 'ProhibitedStateException',
          content: { 'application/json': { schema: resolver(ProhibitedStateExceptionSchema) } },
        },
        '482': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': { schema: resolver(UnauthorizedOperationExceptionSchema) },
          },
        },
        '483': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': { schema: resolver(UnauthorizedResourceAccessExceptionSchema) },
          },
        },
        '484': {
          description: 'FailedDependencyException',
          content: { 'application/json': { schema: resolver(FailedDependencyExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '486': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'param',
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
    ),
    validator(
      'header',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/documents/:DocumentId/versions/:VersionId',
    describeRoute({
      operationId: 'UpdateDocumentVersion',
      description:
        '<p>Changes the status of the document version to ACTIVE. </p> <p>Amazon WorkDocs also sets its document container to ACTIVE. This is the last step in a document upload, after the client uploads the document to an S3-presigned URL returned by <a>InitiateDocumentVersionUpload</a>. </p>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'EntityNotExistsException',
          content: { 'application/json': { schema: resolver(EntityNotExistsExceptionSchema) } },
        },
        '481': {
          description: 'ProhibitedStateException',
          content: { 'application/json': { schema: resolver(ProhibitedStateExceptionSchema) } },
        },
        '482': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
          },
        },
        '483': {
          description: 'InvalidOperationException',
          content: { 'application/json': { schema: resolver(InvalidOperationExceptionSchema) } },
        },
        '484': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': { schema: resolver(UnauthorizedOperationExceptionSchema) },
          },
        },
        '485': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': { schema: resolver(UnauthorizedResourceAccessExceptionSchema) },
          },
        },
        '486': {
          description: 'FailedDependencyException',
          content: { 'application/json': { schema: resolver(FailedDependencyExceptionSchema) } },
        },
        '487': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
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
    ),
    validator(
      'header',
      type({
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
      }),
    ),
    validator(
      'json',
      type({ 'VersionStatus?': type("'ACTIVE'").describe('The status of the version.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:UserId/activation',
    describeRoute({
      operationId: 'ActivateUser',
      description: 'Activates the specified user. Only active users can access Amazon WorkDocs.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ActivateUserResponseSchema) } },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: { 'application/json': { schema: resolver(EntityNotExistsExceptionSchema) } },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': { schema: resolver(UnauthorizedOperationExceptionSchema) },
          },
        },
        '482': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': { schema: resolver(UnauthorizedResourceAccessExceptionSchema) },
          },
        },
        '483': {
          description: 'FailedDependencyException',
          content: { 'application/json': { schema: resolver(FailedDependencyExceptionSchema) } },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        UserId: type('string')
          .and(/[&\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    validator(
      'header',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/users/:UserId/activation',
    describeRoute({
      operationId: 'DeactivateUser',
      description:
        "Deactivates the specified user, which revokes the user's access to Amazon WorkDocs.",
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'EntityNotExistsException',
          content: { 'application/json': { schema: resolver(EntityNotExistsExceptionSchema) } },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': { schema: resolver(UnauthorizedOperationExceptionSchema) },
          },
        },
        '482': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': { schema: resolver(UnauthorizedResourceAccessExceptionSchema) },
          },
        },
        '483': {
          description: 'FailedDependencyException',
          content: { 'application/json': { schema: resolver(FailedDependencyExceptionSchema) } },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        UserId: type('string')
          .and(/[&\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    validator(
      'header',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/resources/:ResourceId/permissions',
    describeRoute({
      operationId: 'DescribeResourcePermissions',
      description: 'Describes the permissions of a specified resource.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeResourcePermissionsResponseSchema) },
          },
        },
        '480': {
          description: 'InvalidArgumentException',
          content: { 'application/json': { schema: resolver(InvalidArgumentExceptionSchema) } },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': { schema: resolver(UnauthorizedOperationExceptionSchema) },
          },
        },
        '482': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': { schema: resolver(UnauthorizedResourceAccessExceptionSchema) },
          },
        },
        '483': {
          description: 'FailedDependencyException',
          content: { 'application/json': { schema: resolver(FailedDependencyExceptionSchema) } },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        ResourceId: type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    validator(
      'query',
      type({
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
      }),
    ),
    validator(
      'header',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/resources/:ResourceId/permissions',
    describeRoute({
      operationId: 'AddResourcePermissions',
      description:
        'Creates a set of permissions for the specified folder or document. The resource permissions are overwritten if the principals already have different permissions.',
      responses: {
        '201': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(AddResourcePermissionsResponseSchema) },
          },
        },
        '480': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': { schema: resolver(UnauthorizedOperationExceptionSchema) },
          },
        },
        '481': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': { schema: resolver(UnauthorizedResourceAccessExceptionSchema) },
          },
        },
        '482': {
          description: 'FailedDependencyException',
          content: { 'application/json': { schema: resolver(FailedDependencyExceptionSchema) } },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '484': {
          description: 'ProhibitedStateException',
          content: { 'application/json': { schema: resolver(ProhibitedStateExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        ResourceId: type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    validator(
      'header',
      type({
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
      }),
    ),
    validator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/resources/:ResourceId/permissions',
    describeRoute({
      operationId: 'RemoveAllResourcePermissions',
      description: 'Removes all the permissions from the specified resource.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': { schema: resolver(UnauthorizedOperationExceptionSchema) },
          },
        },
        '481': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': { schema: resolver(UnauthorizedResourceAccessExceptionSchema) },
          },
        },
        '482': {
          description: 'FailedDependencyException',
          content: { 'application/json': { schema: resolver(FailedDependencyExceptionSchema) } },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        ResourceId: type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    validator(
      'header',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/documents/:DocumentId/versions/:VersionId/comment',
    describeRoute({
      operationId: 'CreateComment',
      description: 'Adds a new comment to the specified document version.',
      responses: {
        '201': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateCommentResponseSchema) } },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: { 'application/json': { schema: resolver(EntityNotExistsExceptionSchema) } },
        },
        '481': {
          description: 'ProhibitedStateException',
          content: { 'application/json': { schema: resolver(ProhibitedStateExceptionSchema) } },
        },
        '482': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': { schema: resolver(UnauthorizedOperationExceptionSchema) },
          },
        },
        '483': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': { schema: resolver(UnauthorizedResourceAccessExceptionSchema) },
          },
        },
        '484': {
          description: 'FailedDependencyException',
          content: { 'application/json': { schema: resolver(FailedDependencyExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '486': {
          description: 'DocumentLockedForCommentsException',
          content: {
            'application/json': { schema: resolver(DocumentLockedForCommentsExceptionSchema) },
          },
        },
        '487': {
          description: 'InvalidCommentOperationException',
          content: {
            'application/json': { schema: resolver(InvalidCommentOperationExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'param',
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
    ),
    validator(
      'header',
      type({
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
      }),
    ),
    validator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/resources/:ResourceId/customMetadata',
    describeRoute({
      operationId: 'CreateCustomMetadata',
      description:
        'Adds one or more custom properties to the specified resource (a folder, document, or version).',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateCustomMetadataResponseSchema) } },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: { 'application/json': { schema: resolver(EntityNotExistsExceptionSchema) } },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': { schema: resolver(UnauthorizedOperationExceptionSchema) },
          },
        },
        '482': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': { schema: resolver(UnauthorizedResourceAccessExceptionSchema) },
          },
        },
        '483': {
          description: 'ProhibitedStateException',
          content: { 'application/json': { schema: resolver(ProhibitedStateExceptionSchema) } },
        },
        '484': {
          description: 'CustomMetadataLimitExceededException',
          content: {
            'application/json': { schema: resolver(CustomMetadataLimitExceededExceptionSchema) },
          },
        },
        '485': {
          description: 'FailedDependencyException',
          content: { 'application/json': { schema: resolver(FailedDependencyExceptionSchema) } },
        },
        '486': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        ResourceId: type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    validator(
      'query',
      type({
        'versionid?': type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    validator(
      'header',
      type({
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
      }),
    ),
    validator(
      'json',
      type({
        CustomMetadata: type({ '[string]': CustomMetadataValueTypeSchema }).describe(
          'Custom metadata in the form of name-value pairs.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/resources/:ResourceId/customMetadata',
    describeRoute({
      operationId: 'DeleteCustomMetadata',
      description: 'Deletes custom metadata from the specified resource.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteCustomMetadataResponseSchema) } },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: { 'application/json': { schema: resolver(EntityNotExistsExceptionSchema) } },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': { schema: resolver(UnauthorizedOperationExceptionSchema) },
          },
        },
        '482': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': { schema: resolver(UnauthorizedResourceAccessExceptionSchema) },
          },
        },
        '483': {
          description: 'ProhibitedStateException',
          content: { 'application/json': { schema: resolver(ProhibitedStateExceptionSchema) } },
        },
        '484': {
          description: 'FailedDependencyException',
          content: { 'application/json': { schema: resolver(FailedDependencyExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        ResourceId: type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    validator(
      'query',
      type({
        'versionId?': type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'keys?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(CustomMetadataKeyTypeSchema).array()).and(type('unknown[] <= 8')),
        ),
        'deleteAll?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'header',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/folders',
    describeRoute({
      operationId: 'CreateFolder',
      description: 'Creates a folder with the specified name and parent folder.',
      responses: {
        '201': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateFolderResponseSchema) } },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: { 'application/json': { schema: resolver(EntityNotExistsExceptionSchema) } },
        },
        '481': {
          description: 'EntityAlreadyExistsException',
          content: { 'application/json': { schema: resolver(EntityAlreadyExistsExceptionSchema) } },
        },
        '482': {
          description: 'ProhibitedStateException',
          content: { 'application/json': { schema: resolver(ProhibitedStateExceptionSchema) } },
        },
        '483': {
          description: 'ConflictingOperationException',
          content: {
            'application/json': { schema: resolver(ConflictingOperationExceptionSchema) },
          },
        },
        '484': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
          },
        },
        '485': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '486': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': { schema: resolver(UnauthorizedOperationExceptionSchema) },
          },
        },
        '487': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': { schema: resolver(UnauthorizedResourceAccessExceptionSchema) },
          },
        },
        '488': {
          description: 'FailedDependencyException',
          content: { 'application/json': { schema: resolver(FailedDependencyExceptionSchema) } },
        },
        '489': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      type({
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
      }),
    ),
    validator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/resources/:ResourceId/labels',
    describeRoute({
      operationId: 'CreateLabels',
      description: 'Adds the specified list of labels to the given resource (a document or folder)',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateLabelsResponseSchema) } },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: { 'application/json': { schema: resolver(EntityNotExistsExceptionSchema) } },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': { schema: resolver(UnauthorizedOperationExceptionSchema) },
          },
        },
        '482': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': { schema: resolver(UnauthorizedResourceAccessExceptionSchema) },
          },
        },
        '483': {
          description: 'FailedDependencyException',
          content: { 'application/json': { schema: resolver(FailedDependencyExceptionSchema) } },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '485': {
          description: 'TooManyLabelsException',
          content: { 'application/json': { schema: resolver(TooManyLabelsExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        ResourceId: type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    validator(
      'header',
      type({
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
      }),
    ),
    validator(
      'json',
      type({
        Labels: type(type(SharedLabelSchema).array())
          .and(type('unknown[] <= 20'))
          .describe('List of labels to add to the resource.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/resources/:ResourceId/labels',
    describeRoute({
      operationId: 'DeleteLabels',
      description: 'Deletes the specified list of labels from a resource.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteLabelsResponseSchema) } },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: { 'application/json': { schema: resolver(EntityNotExistsExceptionSchema) } },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': { schema: resolver(UnauthorizedOperationExceptionSchema) },
          },
        },
        '482': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': { schema: resolver(UnauthorizedResourceAccessExceptionSchema) },
          },
        },
        '483': {
          description: 'FailedDependencyException',
          content: { 'application/json': { schema: resolver(FailedDependencyExceptionSchema) } },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '485': {
          description: 'ProhibitedStateException',
          content: { 'application/json': { schema: resolver(ProhibitedStateExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        ResourceId: type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    validator(
      'query',
      type({
        'labels?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(SharedLabelSchema).array()).and(type('unknown[] <= 20')),
        ),
        'deleteAll?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'header',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/organizations/:OrganizationId/subscriptions',
    describeRoute({
      operationId: 'DescribeNotificationSubscriptions',
      description: 'Lists the specified notification subscriptions.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DescribeNotificationSubscriptionsResponseSchema),
            },
          },
        },
        '480': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': { schema: resolver(UnauthorizedResourceAccessExceptionSchema) },
          },
        },
        '481': {
          description: 'EntityNotExistsException',
          content: { 'application/json': { schema: resolver(EntityNotExistsExceptionSchema) } },
        },
        '482': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        OrganizationId: type('string')
          .and(/[&\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    validator(
      'query',
      type({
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
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/organizations/:OrganizationId/subscriptions',
    describeRoute({
      operationId: 'CreateNotificationSubscription',
      description:
        '<p>Configure Amazon WorkDocs to use Amazon SNS notifications. The endpoint receives a confirmation message, and must confirm the subscription.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/workdocs/latest/developerguide/manage-notifications.html">Setting up notifications for an IAM user or role</a> in the <i>Amazon WorkDocs Developer Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(CreateNotificationSubscriptionResponseSchema) },
          },
        },
        '480': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': { schema: resolver(UnauthorizedResourceAccessExceptionSchema) },
          },
        },
        '481': {
          description: 'TooManySubscriptionsException',
          content: {
            'application/json': { schema: resolver(TooManySubscriptionsExceptionSchema) },
          },
        },
        '482': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '483': {
          description: 'InvalidArgumentException',
          content: { 'application/json': { schema: resolver(InvalidArgumentExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        OrganizationId: type('string')
          .and(/[&\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    validator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users',
    describeRoute({
      operationId: 'DescribeUsers',
      description:
        '<p>Describes the specified users. You can describe all users or filter the results (for example, by status or organization).</p> <p>By default, Amazon WorkDocs returns the first 24 active or pending users. If there are more results, the response includes a marker that you can use to request the next set of results.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DescribeUsersResponseSchema) } },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: { 'application/json': { schema: resolver(EntityNotExistsExceptionSchema) } },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': { schema: resolver(UnauthorizedOperationExceptionSchema) },
          },
        },
        '482': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': { schema: resolver(UnauthorizedResourceAccessExceptionSchema) },
          },
        },
        '483': {
          description: 'FailedDependencyException',
          content: { 'application/json': { schema: resolver(FailedDependencyExceptionSchema) } },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '485': {
          description: 'InvalidArgumentException',
          content: { 'application/json': { schema: resolver(InvalidArgumentExceptionSchema) } },
        },
        '486': {
          description: 'RequestedEntityTooLargeException',
          content: {
            'application/json': { schema: resolver(RequestedEntityTooLargeExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'query',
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
      }),
    ),
    validator(
      'header',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users',
    describeRoute({
      operationId: 'CreateUser',
      description:
        'Creates a user in a Simple AD or Microsoft AD directory. The status of a newly created user is "ACTIVE". New users can access Amazon WorkDocs.',
      responses: {
        '201': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateUserResponseSchema) } },
        },
        '480': {
          description: 'EntityAlreadyExistsException',
          content: { 'application/json': { schema: resolver(EntityAlreadyExistsExceptionSchema) } },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': { schema: resolver(UnauthorizedOperationExceptionSchema) },
          },
        },
        '482': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': { schema: resolver(UnauthorizedResourceAccessExceptionSchema) },
          },
        },
        '483': {
          description: 'FailedDependencyException',
          content: { 'application/json': { schema: resolver(FailedDependencyExceptionSchema) } },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      type({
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
      }),
    ),
    validator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/documents/:DocumentId/versions/:VersionId/comment/:CommentId',
    describeRoute({
      operationId: 'DeleteComment',
      description: 'Deletes the specified comment from the document version.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'EntityNotExistsException',
          content: { 'application/json': { schema: resolver(EntityNotExistsExceptionSchema) } },
        },
        '481': {
          description: 'ProhibitedStateException',
          content: { 'application/json': { schema: resolver(ProhibitedStateExceptionSchema) } },
        },
        '482': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': { schema: resolver(UnauthorizedOperationExceptionSchema) },
          },
        },
        '483': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': { schema: resolver(UnauthorizedResourceAccessExceptionSchema) },
          },
        },
        '484': {
          description: 'FailedDependencyException',
          content: { 'application/json': { schema: resolver(FailedDependencyExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '486': {
          description: 'DocumentLockedForCommentsException',
          content: {
            'application/json': { schema: resolver(DocumentLockedForCommentsExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'param',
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
    ),
    validator(
      'header',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/documents/:DocumentId',
    describeRoute({
      operationId: 'GetDocument',
      description: 'Retrieves details of a document.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetDocumentResponseSchema) } },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: { 'application/json': { schema: resolver(EntityNotExistsExceptionSchema) } },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': { schema: resolver(UnauthorizedOperationExceptionSchema) },
          },
        },
        '482': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': { schema: resolver(UnauthorizedResourceAccessExceptionSchema) },
          },
        },
        '483': {
          description: 'InvalidArgumentException',
          content: { 'application/json': { schema: resolver(InvalidArgumentExceptionSchema) } },
        },
        '484': {
          description: 'FailedDependencyException',
          content: { 'application/json': { schema: resolver(FailedDependencyExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '486': {
          description: 'InvalidPasswordException',
          content: { 'application/json': { schema: resolver(InvalidPasswordExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        DocumentId: type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    validator(
      'query',
      type({
        'includeCustomMetadata?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    validator(
      'header',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/documents/:DocumentId',
    describeRoute({
      operationId: 'DeleteDocument',
      description: 'Permanently deletes the specified document and its associated metadata.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'EntityNotExistsException',
          content: { 'application/json': { schema: resolver(EntityNotExistsExceptionSchema) } },
        },
        '481': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '482': {
          description: 'ProhibitedStateException',
          content: { 'application/json': { schema: resolver(ProhibitedStateExceptionSchema) } },
        },
        '483': {
          description: 'ConflictingOperationException',
          content: {
            'application/json': { schema: resolver(ConflictingOperationExceptionSchema) },
          },
        },
        '484': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
          },
        },
        '485': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': { schema: resolver(UnauthorizedOperationExceptionSchema) },
          },
        },
        '486': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': { schema: resolver(UnauthorizedResourceAccessExceptionSchema) },
          },
        },
        '487': {
          description: 'FailedDependencyException',
          content: { 'application/json': { schema: resolver(FailedDependencyExceptionSchema) } },
        },
        '488': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        DocumentId: type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    validator(
      'header',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/documents/:DocumentId',
    describeRoute({
      operationId: 'UpdateDocument',
      description:
        'Updates the specified attributes of a document. The user must have access to both the document and its parent folder, if applicable.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'EntityNotExistsException',
          content: { 'application/json': { schema: resolver(EntityNotExistsExceptionSchema) } },
        },
        '481': {
          description: 'EntityAlreadyExistsException',
          content: { 'application/json': { schema: resolver(EntityAlreadyExistsExceptionSchema) } },
        },
        '482': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '483': {
          description: 'ProhibitedStateException',
          content: { 'application/json': { schema: resolver(ProhibitedStateExceptionSchema) } },
        },
        '484': {
          description: 'ConflictingOperationException',
          content: {
            'application/json': { schema: resolver(ConflictingOperationExceptionSchema) },
          },
        },
        '485': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
          },
        },
        '486': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': { schema: resolver(UnauthorizedOperationExceptionSchema) },
          },
        },
        '487': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': { schema: resolver(UnauthorizedResourceAccessExceptionSchema) },
          },
        },
        '488': {
          description: 'FailedDependencyException',
          content: { 'application/json': { schema: resolver(FailedDependencyExceptionSchema) } },
        },
        '489': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        DocumentId: type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    validator(
      'header',
      type({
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
      }),
    ),
    validator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/documentVersions/:DocumentId/versions/:VersionId#deletePriorVersions',
    describeRoute({
      operationId: 'DeleteDocumentVersion',
      description: 'Deletes a specific version of a document.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'EntityNotExistsException',
          content: { 'application/json': { schema: resolver(EntityNotExistsExceptionSchema) } },
        },
        '481': {
          description: 'ProhibitedStateException',
          content: { 'application/json': { schema: resolver(ProhibitedStateExceptionSchema) } },
        },
        '482': {
          description: 'ConflictingOperationException',
          content: {
            'application/json': { schema: resolver(ConflictingOperationExceptionSchema) },
          },
        },
        '483': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
          },
        },
        '484': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': { schema: resolver(UnauthorizedResourceAccessExceptionSchema) },
          },
        },
        '485': {
          description: 'FailedDependencyException',
          content: { 'application/json': { schema: resolver(FailedDependencyExceptionSchema) } },
        },
        '486': {
          description: 'InvalidOperationException',
          content: { 'application/json': { schema: resolver(InvalidOperationExceptionSchema) } },
        },
        '487': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': { schema: resolver(UnauthorizedOperationExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'param',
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
    ),
    validator(
      'query',
      type({
        deletePriorVersions: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'header',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/folders/:FolderId',
    describeRoute({
      operationId: 'GetFolder',
      description: 'Retrieves the metadata of the specified folder.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetFolderResponseSchema) } },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: { 'application/json': { schema: resolver(EntityNotExistsExceptionSchema) } },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': { schema: resolver(UnauthorizedOperationExceptionSchema) },
          },
        },
        '482': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': { schema: resolver(UnauthorizedResourceAccessExceptionSchema) },
          },
        },
        '483': {
          description: 'InvalidArgumentException',
          content: { 'application/json': { schema: resolver(InvalidArgumentExceptionSchema) } },
        },
        '484': {
          description: 'FailedDependencyException',
          content: { 'application/json': { schema: resolver(FailedDependencyExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '486': {
          description: 'ProhibitedStateException',
          content: { 'application/json': { schema: resolver(ProhibitedStateExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        FolderId: type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    validator(
      'query',
      type({
        'includeCustomMetadata?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    validator(
      'header',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/folders/:FolderId',
    describeRoute({
      operationId: 'DeleteFolder',
      description: 'Permanently deletes the specified folder and its contents.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'EntityNotExistsException',
          content: { 'application/json': { schema: resolver(EntityNotExistsExceptionSchema) } },
        },
        '481': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '482': {
          description: 'ProhibitedStateException',
          content: { 'application/json': { schema: resolver(ProhibitedStateExceptionSchema) } },
        },
        '483': {
          description: 'ConflictingOperationException',
          content: {
            'application/json': { schema: resolver(ConflictingOperationExceptionSchema) },
          },
        },
        '484': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
          },
        },
        '485': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': { schema: resolver(UnauthorizedOperationExceptionSchema) },
          },
        },
        '486': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': { schema: resolver(UnauthorizedResourceAccessExceptionSchema) },
          },
        },
        '487': {
          description: 'FailedDependencyException',
          content: { 'application/json': { schema: resolver(FailedDependencyExceptionSchema) } },
        },
        '488': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        FolderId: type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    validator(
      'header',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/folders/:FolderId',
    describeRoute({
      operationId: 'UpdateFolder',
      description:
        'Updates the specified attributes of the specified folder. The user must have access to both the folder and its parent folder, if applicable.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'EntityNotExistsException',
          content: { 'application/json': { schema: resolver(EntityNotExistsExceptionSchema) } },
        },
        '481': {
          description: 'EntityAlreadyExistsException',
          content: { 'application/json': { schema: resolver(EntityAlreadyExistsExceptionSchema) } },
        },
        '482': {
          description: 'ProhibitedStateException',
          content: { 'application/json': { schema: resolver(ProhibitedStateExceptionSchema) } },
        },
        '483': {
          description: 'ConflictingOperationException',
          content: {
            'application/json': { schema: resolver(ConflictingOperationExceptionSchema) },
          },
        },
        '484': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
          },
        },
        '485': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '486': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': { schema: resolver(UnauthorizedOperationExceptionSchema) },
          },
        },
        '487': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': { schema: resolver(UnauthorizedResourceAccessExceptionSchema) },
          },
        },
        '488': {
          description: 'FailedDependencyException',
          content: { 'application/json': { schema: resolver(FailedDependencyExceptionSchema) } },
        },
        '489': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        FolderId: type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    validator(
      'header',
      type({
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
      }),
    ),
    validator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/folders/:FolderId/contents',
    describeRoute({
      operationId: 'DescribeFolderContents',
      description:
        '<p>Describes the contents of the specified folder, including its documents and subfolders.</p> <p>By default, Amazon WorkDocs returns the first 100 active document and folder metadata items. If there are more results, the response includes a marker that you can use to request the next set of results. You can also request initialized documents.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeFolderContentsResponseSchema) },
          },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: { 'application/json': { schema: resolver(EntityNotExistsExceptionSchema) } },
        },
        '481': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': { schema: resolver(UnauthorizedResourceAccessExceptionSchema) },
          },
        },
        '482': {
          description: 'InvalidArgumentException',
          content: { 'application/json': { schema: resolver(InvalidArgumentExceptionSchema) } },
        },
        '483': {
          description: 'FailedDependencyException',
          content: { 'application/json': { schema: resolver(FailedDependencyExceptionSchema) } },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '485': {
          description: 'ProhibitedStateException',
          content: { 'application/json': { schema: resolver(ProhibitedStateExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        FolderId: type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    validator(
      'query',
      type({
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
      }),
    ),
    validator(
      'header',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/folders/:FolderId/contents',
    describeRoute({
      operationId: 'DeleteFolderContents',
      description: 'Deletes the contents of the specified folder.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'EntityNotExistsException',
          content: { 'application/json': { schema: resolver(EntityNotExistsExceptionSchema) } },
        },
        '481': {
          description: 'ProhibitedStateException',
          content: { 'application/json': { schema: resolver(ProhibitedStateExceptionSchema) } },
        },
        '482': {
          description: 'ConflictingOperationException',
          content: {
            'application/json': { schema: resolver(ConflictingOperationExceptionSchema) },
          },
        },
        '483': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': { schema: resolver(UnauthorizedOperationExceptionSchema) },
          },
        },
        '484': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': { schema: resolver(UnauthorizedResourceAccessExceptionSchema) },
          },
        },
        '485': {
          description: 'FailedDependencyException',
          content: { 'application/json': { schema: resolver(FailedDependencyExceptionSchema) } },
        },
        '486': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        FolderId: type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    validator(
      'header',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/organizations/:OrganizationId/subscriptions/:SubscriptionId',
    describeRoute({
      operationId: 'DeleteNotificationSubscription',
      description: 'Deletes the specified subscription from the specified organization.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': { schema: resolver(UnauthorizedResourceAccessExceptionSchema) },
          },
        },
        '481': {
          description: 'EntityNotExistsException',
          content: { 'application/json': { schema: resolver(EntityNotExistsExceptionSchema) } },
        },
        '482': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '483': {
          description: 'ProhibitedStateException',
          content: { 'application/json': { schema: resolver(ProhibitedStateExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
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
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/users/:UserId',
    describeRoute({
      operationId: 'DeleteUser',
      description:
        "<p>Deletes the specified user from a Simple AD or Microsoft AD directory.</p> <important> <p>Deleting a user immediately and permanently deletes all content in that user's folder structure. Site retention policies do NOT apply to this type of deletion.</p> </important>",
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'EntityNotExistsException',
          content: { 'application/json': { schema: resolver(EntityNotExistsExceptionSchema) } },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': { schema: resolver(UnauthorizedOperationExceptionSchema) },
          },
        },
        '482': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': { schema: resolver(UnauthorizedResourceAccessExceptionSchema) },
          },
        },
        '483': {
          description: 'FailedDependencyException',
          content: { 'application/json': { schema: resolver(FailedDependencyExceptionSchema) } },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        UserId: type('string')
          .and(/[&\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    validator(
      'header',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/users/:UserId',
    describeRoute({
      operationId: 'UpdateUser',
      description:
        'Updates the specified attributes of the specified user, and grants or revokes administrative privileges to the Amazon WorkDocs site.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateUserResponseSchema) } },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: { 'application/json': { schema: resolver(EntityNotExistsExceptionSchema) } },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': { schema: resolver(UnauthorizedOperationExceptionSchema) },
          },
        },
        '482': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': { schema: resolver(UnauthorizedResourceAccessExceptionSchema) },
          },
        },
        '483': {
          description: 'IllegalUserStateException',
          content: { 'application/json': { schema: resolver(IllegalUserStateExceptionSchema) } },
        },
        '484': {
          description: 'ProhibitedStateException',
          content: { 'application/json': { schema: resolver(ProhibitedStateExceptionSchema) } },
        },
        '485': {
          description: 'FailedDependencyException',
          content: { 'application/json': { schema: resolver(FailedDependencyExceptionSchema) } },
        },
        '486': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '487': {
          description: 'DeactivatingLastSystemUserException',
          content: {
            'application/json': { schema: resolver(DeactivatingLastSystemUserExceptionSchema) },
          },
        },
        '488': {
          description: 'InvalidArgumentException',
          content: { 'application/json': { schema: resolver(InvalidArgumentExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        UserId: type('string')
          .and(/[&\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    validator(
      'header',
      type({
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
      }),
    ),
    validator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/activities',
    describeRoute({
      operationId: 'DescribeActivities',
      description: 'Describes the user activities in a specified time period.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DescribeActivitiesResponseSchema) } },
        },
        '480': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': { schema: resolver(UnauthorizedOperationExceptionSchema) },
          },
        },
        '481': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': { schema: resolver(UnauthorizedResourceAccessExceptionSchema) },
          },
        },
        '482': {
          description: 'InvalidArgumentException',
          content: { 'application/json': { schema: resolver(InvalidArgumentExceptionSchema) } },
        },
        '483': {
          description: 'FailedDependencyException',
          content: { 'application/json': { schema: resolver(FailedDependencyExceptionSchema) } },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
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
          .narrow(
            (data, ctx) => [...data].length <= 12288 || ctx.mustBe('at most 12288 characters'),
          ),
        'Limit?': 'string',
        'Marker?': 'string',
      }),
    ),
    validator(
      'header',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/documents/:DocumentId/versions/:VersionId/comments',
    describeRoute({
      operationId: 'DescribeComments',
      description: 'List all the comments for the specified document version.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DescribeCommentsResponseSchema) } },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: { 'application/json': { schema: resolver(EntityNotExistsExceptionSchema) } },
        },
        '481': {
          description: 'ProhibitedStateException',
          content: { 'application/json': { schema: resolver(ProhibitedStateExceptionSchema) } },
        },
        '482': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': { schema: resolver(UnauthorizedOperationExceptionSchema) },
          },
        },
        '483': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': { schema: resolver(UnauthorizedResourceAccessExceptionSchema) },
          },
        },
        '484': {
          description: 'FailedDependencyException',
          content: { 'application/json': { schema: resolver(FailedDependencyExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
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
    ),
    validator(
      'query',
      type({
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
      }),
    ),
    validator(
      'header',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/documents/:DocumentId/versions',
    describeRoute({
      operationId: 'DescribeDocumentVersions',
      description:
        '<p>Retrieves the document versions for the specified document.</p> <p>By default, only active versions are returned.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeDocumentVersionsResponseSchema) },
          },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: { 'application/json': { schema: resolver(EntityNotExistsExceptionSchema) } },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': { schema: resolver(UnauthorizedOperationExceptionSchema) },
          },
        },
        '482': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': { schema: resolver(UnauthorizedResourceAccessExceptionSchema) },
          },
        },
        '483': {
          description: 'InvalidArgumentException',
          content: { 'application/json': { schema: resolver(InvalidArgumentExceptionSchema) } },
        },
        '484': {
          description: 'FailedDependencyException',
          content: { 'application/json': { schema: resolver(FailedDependencyExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '486': {
          description: 'ProhibitedStateException',
          content: { 'application/json': { schema: resolver(ProhibitedStateExceptionSchema) } },
        },
        '487': {
          description: 'InvalidPasswordException',
          content: { 'application/json': { schema: resolver(InvalidPasswordExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        DocumentId: type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    validator(
      'query',
      type({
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
      }),
    ),
    validator(
      'header',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups#searchQuery',
    describeRoute({
      operationId: 'DescribeGroups',
      description:
        'Describes the groups specified by the query. Groups are defined by the underlying Active Directory.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DescribeGroupsResponseSchema) } },
        },
        '480': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': { schema: resolver(UnauthorizedOperationExceptionSchema) },
          },
        },
        '481': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': { schema: resolver(UnauthorizedResourceAccessExceptionSchema) },
          },
        },
        '482': {
          description: 'FailedDependencyException',
          content: { 'application/json': { schema: resolver(FailedDependencyExceptionSchema) } },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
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
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'Limit?': 'string',
        'Marker?': 'string',
      }),
    ),
    validator(
      'header',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/me/root#Authentication',
    describeRoute({
      operationId: 'DescribeRootFolders',
      description:
        '<p>Describes the current user\'s special folders; the <code>RootFolder</code> and the <code>RecycleBin</code>. <code>RootFolder</code> is the root of user\'s files and folders and <code>RecycleBin</code> is the root of recycled items. This is not a valid action for SigV4 (administrative API) clients.</p> <p>This action requires an authentication token. To get an authentication token, register an application with Amazon WorkDocs. For more information, see <a href="https://docs.aws.amazon.com/workdocs/latest/developerguide/wd-auth-user.html">Authentication and Access Control for User Applications</a> in the <i>Amazon WorkDocs Developer Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DescribeRootFoldersResponseSchema) } },
        },
        '480': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': { schema: resolver(UnauthorizedOperationExceptionSchema) },
          },
        },
        '481': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': { schema: resolver(UnauthorizedResourceAccessExceptionSchema) },
          },
        },
        '482': {
          description: 'InvalidArgumentException',
          content: { 'application/json': { schema: resolver(InvalidArgumentExceptionSchema) } },
        },
        '483': {
          description: 'FailedDependencyException',
          content: { 'application/json': { schema: resolver(FailedDependencyExceptionSchema) } },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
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
      }),
    ),
    validator(
      'header',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/me#Authentication',
    describeRoute({
      operationId: 'GetCurrentUser',
      description:
        '<p>Retrieves details of the current user for whom the authentication token was generated. This is not a valid action for SigV4 (administrative API) clients.</p> <p>This action requires an authentication token. To get an authentication token, register an application with Amazon WorkDocs. For more information, see <a href="https://docs.aws.amazon.com/workdocs/latest/developerguide/wd-auth-user.html">Authentication and Access Control for User Applications</a> in the <i>Amazon WorkDocs Developer Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetCurrentUserResponseSchema) } },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: { 'application/json': { schema: resolver(EntityNotExistsExceptionSchema) } },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': { schema: resolver(UnauthorizedOperationExceptionSchema) },
          },
        },
        '482': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': { schema: resolver(UnauthorizedResourceAccessExceptionSchema) },
          },
        },
        '483': {
          description: 'FailedDependencyException',
          content: { 'application/json': { schema: resolver(FailedDependencyExceptionSchema) } },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/documents/:DocumentId/path',
    describeRoute({
      operationId: 'GetDocumentPath',
      description:
        '<p>Retrieves the path information (the hierarchy from the root folder) for the requested document.</p> <p>By default, Amazon WorkDocs returns a maximum of 100 levels upwards from the requested document and only includes the IDs of the parent folders in the path. You can limit the maximum number of levels. You can also request the names of the parent folders.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetDocumentPathResponseSchema) } },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: { 'application/json': { schema: resolver(EntityNotExistsExceptionSchema) } },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': { schema: resolver(UnauthorizedOperationExceptionSchema) },
          },
        },
        '482': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': { schema: resolver(UnauthorizedResourceAccessExceptionSchema) },
          },
        },
        '483': {
          description: 'FailedDependencyException',
          content: { 'application/json': { schema: resolver(FailedDependencyExceptionSchema) } },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        DocumentId: type('string')
          .and(/[&\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    validator(
      'query',
      type({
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
      }),
    ),
    validator(
      'header',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/folders/:FolderId/path',
    describeRoute({
      operationId: 'GetFolderPath',
      description:
        '<p>Retrieves the path information (the hierarchy from the root folder) for the specified folder.</p> <p>By default, Amazon WorkDocs returns a maximum of 100 levels upwards from the requested folder and only includes the IDs of the parent folders in the path. You can limit the maximum number of levels. You can also request the parent folder names.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetFolderPathResponseSchema) } },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: { 'application/json': { schema: resolver(EntityNotExistsExceptionSchema) } },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': { schema: resolver(UnauthorizedOperationExceptionSchema) },
          },
        },
        '482': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': { schema: resolver(UnauthorizedResourceAccessExceptionSchema) },
          },
        },
        '483': {
          description: 'FailedDependencyException',
          content: { 'application/json': { schema: resolver(FailedDependencyExceptionSchema) } },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        FolderId: type('string')
          .and(/[&\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    validator(
      'query',
      type({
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
      }),
    ),
    validator(
      'header',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/resources',
    describeRoute({
      operationId: 'GetResources',
      description:
        'Retrieves a collection of resources, including folders and documents. The only <code>CollectionType</code> supported is <code>SHARED_WITH_ME</code>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetResourcesResponseSchema) } },
        },
        '480': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': { schema: resolver(UnauthorizedResourceAccessExceptionSchema) },
          },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': { schema: resolver(UnauthorizedOperationExceptionSchema) },
          },
        },
        '482': {
          description: 'InvalidArgumentException',
          content: { 'application/json': { schema: resolver(InvalidArgumentExceptionSchema) } },
        },
        '483': {
          description: 'FailedDependencyException',
          content: { 'application/json': { schema: resolver(FailedDependencyExceptionSchema) } },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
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
      }),
    ),
    validator(
      'header',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/documents',
    describeRoute({
      operationId: 'InitiateDocumentVersionUpload',
      description:
        '<p>Creates a new document object and version object.</p> <p>The client specifies the parent folder ID and name of the document to upload. The ID is optionally specified when creating a new version of an existing document. This is the first step to upload a document. Next, upload the document to the URL returned from the call, and then call <a>UpdateDocumentVersion</a>.</p> <p>To cancel the document upload, call <a>AbortDocumentVersionUpload</a>.</p>',
      responses: {
        '201': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(InitiateDocumentVersionUploadResponseSchema) },
          },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: { 'application/json': { schema: resolver(EntityNotExistsExceptionSchema) } },
        },
        '481': {
          description: 'EntityAlreadyExistsException',
          content: { 'application/json': { schema: resolver(EntityAlreadyExistsExceptionSchema) } },
        },
        '482': {
          description: 'StorageLimitExceededException',
          content: {
            'application/json': { schema: resolver(StorageLimitExceededExceptionSchema) },
          },
        },
        '483': {
          description: 'StorageLimitWillExceedException',
          content: {
            'application/json': { schema: resolver(StorageLimitWillExceedExceptionSchema) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '485': {
          description: 'ProhibitedStateException',
          content: { 'application/json': { schema: resolver(ProhibitedStateExceptionSchema) } },
        },
        '486': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': { schema: resolver(UnauthorizedOperationExceptionSchema) },
          },
        },
        '487': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': { schema: resolver(UnauthorizedResourceAccessExceptionSchema) },
          },
        },
        '488': {
          description: 'FailedDependencyException',
          content: { 'application/json': { schema: resolver(FailedDependencyExceptionSchema) } },
        },
        '489': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '490': {
          description: 'DraftUploadOutOfSyncException',
          content: {
            'application/json': { schema: resolver(DraftUploadOutOfSyncExceptionSchema) },
          },
        },
        '491': {
          description: 'ResourceAlreadyCheckedOutException',
          content: {
            'application/json': { schema: resolver(ResourceAlreadyCheckedOutExceptionSchema) },
          },
        },
        '492': {
          description: 'InvalidPasswordException',
          content: { 'application/json': { schema: resolver(InvalidPasswordExceptionSchema) } },
        },
        '493': {
          description: 'InvalidArgumentException',
          content: { 'application/json': { schema: resolver(InvalidArgumentExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      type({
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
      }),
    ),
    validator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/resources/:ResourceId/permissions/:PrincipalId',
    describeRoute({
      operationId: 'RemoveResourcePermission',
      description:
        'Removes the permission for the specified principal from the specified resource.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': { schema: resolver(UnauthorizedOperationExceptionSchema) },
          },
        },
        '481': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': { schema: resolver(UnauthorizedResourceAccessExceptionSchema) },
          },
        },
        '482': {
          description: 'FailedDependencyException',
          content: { 'application/json': { schema: resolver(FailedDependencyExceptionSchema) } },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        ResourceId: type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        PrincipalId: type('string')
          .and(/[&\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    validator(
      'query',
      type({ 'type?': "'USER' | 'GROUP' | 'INVITE' | 'ANONYMOUS' | 'ORGANIZATION'" }),
    ),
    validator(
      'header',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/documentVersions/restore/:DocumentId',
    describeRoute({
      operationId: 'RestoreDocumentVersions',
      description: 'Recovers a deleted version of an Amazon WorkDocs document.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'EntityNotExistsException',
          content: { 'application/json': { schema: resolver(EntityNotExistsExceptionSchema) } },
        },
        '481': {
          description: 'ProhibitedStateException',
          content: { 'application/json': { schema: resolver(ProhibitedStateExceptionSchema) } },
        },
        '482': {
          description: 'ConflictingOperationException',
          content: {
            'application/json': { schema: resolver(ConflictingOperationExceptionSchema) },
          },
        },
        '483': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
          },
        },
        '484': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': { schema: resolver(UnauthorizedResourceAccessExceptionSchema) },
          },
        },
        '485': {
          description: 'FailedDependencyException',
          content: { 'application/json': { schema: resolver(FailedDependencyExceptionSchema) } },
        },
        '486': {
          description: 'InvalidOperationException',
          content: { 'application/json': { schema: resolver(InvalidOperationExceptionSchema) } },
        },
        '487': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': { schema: resolver(UnauthorizedOperationExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        DocumentId: type('string')
          .and(/[\w+-.@]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    validator(
      'header',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/search',
    describeRoute({
      operationId: 'SearchResources',
      description:
        'Searches metadata and the content of folders, documents, document versions, and comments.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(SearchResourcesResponseSchema) } },
        },
        '480': {
          description: 'InvalidArgumentException',
          content: { 'application/json': { schema: resolver(InvalidArgumentExceptionSchema) } },
        },
        '481': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': { schema: resolver(UnauthorizedResourceAccessExceptionSchema) },
          },
        },
        '482': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': { schema: resolver(UnauthorizedOperationExceptionSchema) },
          },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator('query', type({ 'Limit?': 'string', 'Marker?': 'string' })),
    validator(
      'header',
      type({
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
      }),
    ),
    validator(
      'json',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
