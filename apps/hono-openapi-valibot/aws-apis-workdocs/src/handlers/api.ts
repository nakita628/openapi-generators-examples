import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        DocumentId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        VersionId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(v.string(), v.regex(/[\w,]+/), v.minCodePoints(1), v.maxCodePoints(256)),
          includeCustomMetadata: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
          authentication: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8199)),
        }),
      ),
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
      v.object({
        DocumentId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        VersionId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
          authentication: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8199)),
        }),
      ),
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
      v.object({
        DocumentId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        VersionId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
          authentication: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8199)),
        }),
      ),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          VersionStatus: v.pipe(v.literal('ACTIVE'), v.description('The status of the version.')),
        }),
      ),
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
      v.object({
        UserId: v.pipe(v.string(), v.regex(/[&\w+-.@]+/), v.minCodePoints(1), v.maxCodePoints(256)),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
          authentication: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8199)),
        }),
      ),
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
      v.object({
        UserId: v.pipe(v.string(), v.regex(/[&\w+-.@]+/), v.minCodePoints(1), v.maxCodePoints(256)),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
          authentication: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8199)),
        }),
      ),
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
      v.object({
        ResourceId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          principalId: v.pipe(
            v.string(),
            v.regex(/[&\w+-.@]+/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 999 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(999),
          ),
          marker: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          Limit: v.string(),
          Marker: v.string(),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
          authentication: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8199)),
        }),
      ),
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
      v.object({
        ResourceId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
          authentication: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8199)),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        Principals: v.pipe(
          v.array(SharePrincipalSchema),
          v.description('The users, groups, or organization being granted permission.'),
        ),
        NotificationOptions: v.optional(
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
        ),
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
      v.object({
        ResourceId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
          authentication: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8199)),
        }),
      ),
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
      v.object({
        DocumentId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        VersionId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
          authentication: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8199)),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        ParentId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\w+-.@]+/), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('The ID of the parent comment.'),
          ),
        ),
        ThreadId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\w+-.@]+/), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('The ID of the root comment in the thread.'),
          ),
        ),
        Text: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.description('The text of the comment.'),
        ),
        Visibility: v.optional(
          v.pipe(
            v.picklist(['PUBLIC', 'PRIVATE']),
            v.description(
              'The visibility of the comment. Options are either PRIVATE, where the comment is visible only to the comment author and document owner and co-owners, or PUBLIC, where the comment is visible to document owners, co-owners, and contributors.',
            ),
          ),
        ),
        NotifyCollaborators: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set this parameter to TRUE to send an email out to the document collaborators after the comment is created.',
            ),
          ),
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
      v.object({
        ResourceId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          versionid: v.pipe(
            v.string(),
            v.regex(/[\w+-.@]+/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
          authentication: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8199)),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        CustomMetadata: v.pipe(
          v.record(v.string(), CustomMetadataValueTypeSchema),
          v.description('Custom metadata in the form of name-value pairs.'),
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
      v.object({
        ResourceId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          versionId: v.pipe(
            v.string(),
            v.regex(/[\w+-.@]+/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
          keys: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(CustomMetadataKeyTypeSchema),
            v.maxLength(8),
          ),
          deleteAll: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
          authentication: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8199)),
        }),
      ),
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
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
          authentication: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8199)),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        Name: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[\u0020-\u202D\u202F-\uFFFF]+/),
              v.minCodePoints(1),
              v.maxCodePoints(255),
            ),
            v.description('The name of the new folder.'),
          ),
        ),
        ParentFolderId: v.pipe(
          v.pipe(v.string(), v.regex(/[\w+-.@]+/), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('The ID of the parent folder.'),
        ),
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
      v.object({
        ResourceId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
          authentication: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8199)),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        Labels: v.pipe(
          v.pipe(v.array(SharedLabelSchema), v.maxLength(20)),
          v.description('List of labels to add to the resource.'),
        ),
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
      v.object({
        ResourceId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          labels: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(SharedLabelSchema),
            v.maxLength(20),
          ),
          deleteAll: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
          authentication: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8199)),
        }),
      ),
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
      v.object({
        OrganizationId: v.pipe(
          v.string(),
          v.regex(/[&\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          marker: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 999 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(999),
          ),
          Limit: v.string(),
          Marker: v.string(),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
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
      v.object({
        OrganizationId: v.pipe(
          v.string(),
          v.regex(/[&\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        Endpoint: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description(
            'The endpoint to receive the notifications. If the protocol is HTTPS, the endpoint is a URL that begins with <code>https</code>.',
          ),
        ),
        Protocol: v.pipe(
          v.picklist(['HTTPS', 'SQS']),
          v.description(
            'The protocol to use. The supported value is https, which delivers JSON-encoded messages using HTTPS POST.',
          ),
        ),
        SubscriptionType: v.pipe(v.literal('ALL'), v.description('The notification type.')),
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
      v.partial(
        v.object({
          organizationId: v.pipe(
            v.string(),
            v.regex(/[&\w+-.@]+/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          userIds: v.pipe(
            v.string(),
            v.regex(/[&\w+-.@, ]+/),
            v.minCodePoints(1),
            v.maxCodePoints(2000),
          ),
          query: v.pipe(
            v.string(),
            v.regex(/[\u0020-\uFFFF]+/),
            v.minCodePoints(1),
            v.maxCodePoints(512),
          ),
          include: v.picklist(['ALL', 'ACTIVE_PENDING']),
          order: v.picklist(['ASCENDING', 'DESCENDING']),
          sort: v.picklist([
            'USER_NAME',
            'FULL_NAME',
            'STORAGE_LIMIT',
            'USER_STATUS',
            'STORAGE_USED',
          ]),
          marker: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 999 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(999),
          ),
          fields: v.pipe(v.string(), v.regex(/[\w,]+/), v.minCodePoints(1), v.maxCodePoints(256)),
          Limit: v.string(),
          Marker: v.string(),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
          authentication: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8199)),
        }),
      ),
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
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
          authentication: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8199)),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        OrganizationId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[&\w+-.@]+/), v.minCodePoints(1), v.maxCodePoints(256)),
            v.description('The ID of the organization.'),
          ),
        ),
        Username: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[\w\-+.]+(@[a-zA-Z0-9.\-]+\.[a-zA-Z]+)?/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description('The login name of the user.'),
        ),
        EmailAddress: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/),
              v.minCodePoints(1),
              v.maxCodePoints(256),
            ),
            v.description('The email address of the user.'),
          ),
        ),
        GivenName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('The given name of the user.'),
        ),
        Surname: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('The surname of the user.'),
        ),
        Password: v.pipe(
          v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(4), v.maxCodePoints(32)),
          v.description('The password of the user.'),
        ),
        TimeZoneId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
            v.description('The time zone ID of the user.'),
          ),
        ),
        StorageRule: v.optional(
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
        ),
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
      v.object({
        DocumentId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        VersionId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        CommentId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
          authentication: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8199)),
        }),
      ),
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
      v.object({
        DocumentId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          includeCustomMetadata: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
          authentication: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8199)),
        }),
      ),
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
      v.object({
        DocumentId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
          authentication: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8199)),
        }),
      ),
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
      v.object({
        DocumentId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
          authentication: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8199)),
        }),
      ),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          Name: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[\u0020-\u202D\u202F-\uFFFF]+/),
              v.minCodePoints(1),
              v.maxCodePoints(255),
            ),
            v.description('The name of the document.'),
          ),
          ParentFolderId: v.pipe(
            v.pipe(v.string(), v.regex(/[\w+-.@]+/), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('The ID of the parent folder.'),
          ),
          ResourceState: v.pipe(
            v.picklist(['ACTIVE', 'RESTORING', 'RECYCLING', 'RECYCLED']),
            v.description(
              'The resource state of the document. Only ACTIVE and RECYCLED are supported.',
            ),
          ),
        }),
      ),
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
      v.object({
        DocumentId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        VersionId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        deletePriorVersions: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
          authentication: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8199)),
        }),
      ),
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
      v.object({
        FolderId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          includeCustomMetadata: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
          authentication: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8199)),
        }),
      ),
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
      v.object({
        FolderId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
          authentication: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8199)),
        }),
      ),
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
      v.object({
        FolderId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
          authentication: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8199)),
        }),
      ),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          Name: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[\u0020-\u202D\u202F-\uFFFF]+/),
              v.minCodePoints(1),
              v.maxCodePoints(255),
            ),
            v.description('The name of the folder.'),
          ),
          ParentFolderId: v.pipe(
            v.pipe(v.string(), v.regex(/[\w+-.@]+/), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('The ID of the parent folder.'),
          ),
          ResourceState: v.pipe(
            v.picklist(['ACTIVE', 'RESTORING', 'RECYCLING', 'RECYCLED']),
            v.description(
              'The resource state of the folder. Only ACTIVE and RECYCLED are accepted values from the API.',
            ),
          ),
        }),
      ),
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
      v.object({
        FolderId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          sort: v.picklist(['DATE', 'NAME']),
          order: v.picklist(['ASCENDING', 'DESCENDING']),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 999 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(999),
          ),
          marker: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          type: v.picklist(['ALL', 'DOCUMENT', 'FOLDER']),
          include: v.pipe(v.string(), v.regex(/[\w,]+/), v.minCodePoints(1), v.maxCodePoints(256)),
          Limit: v.string(),
          Marker: v.string(),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
          authentication: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8199)),
        }),
      ),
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
      v.object({
        FolderId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
          authentication: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8199)),
        }),
      ),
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
      v.object({
        SubscriptionId: v.pipe(
          v.string(),
          v.regex(/[&\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
        OrganizationId: v.pipe(
          v.string(),
          v.regex(/[&\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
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
      v.object({
        UserId: v.pipe(v.string(), v.regex(/[&\w+-.@]+/), v.minCodePoints(1), v.maxCodePoints(256)),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
          authentication: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8199)),
        }),
      ),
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
      v.object({
        UserId: v.pipe(v.string(), v.regex(/[&\w+-.@]+/), v.minCodePoints(1), v.maxCodePoints(256)),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
          authentication: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8199)),
        }),
      ),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          GivenName: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('The given name of the user.'),
          ),
          Surname: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('The surname of the user.'),
          ),
          Type: v.pipe(
            v.picklist(['USER', 'ADMIN', 'POWERUSER', 'MINIMALUSER', 'WORKSPACESUSER']),
            v.description('The type of the user.'),
          ),
          StorageRule: v.pipe(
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
          TimeZoneId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
            v.description('The time zone ID of the user.'),
          ),
          Locale: v.pipe(
            v.picklist([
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
            ]),
            v.description('The locale of the user.'),
          ),
          GrantPoweruserPrivileges: v.pipe(
            v.picklist(['TRUE', 'FALSE']),
            v.description(
              'Boolean value to determine whether the user is granted Power user privileges.',
            ),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          startTime: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          endTime: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          organizationId: v.pipe(
            v.string(),
            v.regex(/[&\w+-.@]+/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          activityTypes: v.pipe(
            v.string(),
            v.regex(/[\w,]+/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
          resourceId: v.pipe(
            v.string(),
            v.regex(/[&\w+-.@]+/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          userId: v.pipe(
            v.string(),
            v.regex(/[&\w+-.@]+/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          includeIndirectActivities: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 999 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(999),
          ),
          marker: v.pipe(
            v.string(),
            v.regex(/[\u0000-\u00FF]+/),
            v.minCodePoints(1),
            v.maxCodePoints(12288),
          ),
          Limit: v.string(),
          Marker: v.string(),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
          authentication: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8199)),
        }),
      ),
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
      v.object({
        DocumentId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        VersionId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 999 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(999),
          ),
          marker: v.pipe(
            v.string(),
            v.regex(/[\u0000-\u00FF]+/),
            v.minCodePoints(1),
            v.maxCodePoints(2048),
          ),
          Limit: v.string(),
          Marker: v.string(),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
          authentication: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8199)),
        }),
      ),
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
      v.object({
        DocumentId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          marker: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 999 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(999),
          ),
          include: v.pipe(v.string(), v.regex(/[\w,]+/), v.minCodePoints(1), v.maxCodePoints(256)),
          fields: v.pipe(v.string(), v.regex(/[\w,]+/), v.minCodePoints(1), v.maxCodePoints(256)),
          Limit: v.string(),
          Marker: v.string(),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
          authentication: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8199)),
        }),
      ),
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
      v.object({
        searchQuery: v.pipe(
          v.string(),
          v.regex(/[\u0020-\uFFFF]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
        organizationId: v.optional(
          v.pipe(v.string(), v.regex(/[&\w+-.@]+/), v.minCodePoints(1), v.maxCodePoints(256)),
        ),
        marker: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[\u0000-\u00FF]+/),
            v.minCodePoints(1),
            v.maxCodePoints(2048),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
        Limit: v.optional(v.string()),
        Marker: v.optional(v.string()),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
          authentication: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8199)),
        }),
      ),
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
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 999 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(999),
          ),
          marker: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          Limit: v.string(),
          Marker: v.string(),
        }),
      ),
    ),
    validator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        authentication: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8199)),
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
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        authentication: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8199)),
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
      v.object({
        DocumentId: v.pipe(
          v.string(),
          v.regex(/[&\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 999 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(999),
          ),
          fields: v.pipe(v.string(), v.regex(/[\w,]+/), v.minCodePoints(1), v.maxCodePoints(256)),
          marker: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
          authentication: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8199)),
        }),
      ),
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
      v.object({
        FolderId: v.pipe(
          v.string(),
          v.regex(/[&\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 999 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(999),
          ),
          fields: v.pipe(v.string(), v.regex(/[\w,]+/), v.minCodePoints(1), v.maxCodePoints(256)),
          marker: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
          authentication: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8199)),
        }),
      ),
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
      v.partial(
        v.object({
          userId: v.pipe(
            v.string(),
            v.regex(/[&\w+-.@]+/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          collectionType: v.literal('SHARED_WITH_ME'),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 999 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(999),
          ),
          marker: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
          authentication: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8199)),
        }),
      ),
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
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
          authentication: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8199)),
        }),
      ),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          Id: v.pipe(
            v.pipe(v.string(), v.regex(/[\w+-.@]+/), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('The ID of the document.'),
          ),
          Name: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[\u0020-\u202D\u202F-\uFFFF]+/),
              v.minCodePoints(1),
              v.maxCodePoints(255),
            ),
            v.description('The name of the document.'),
          ),
          ContentCreatedTimestamp: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The timestamp when the content of the document was originally created.'),
          ),
          ContentModifiedTimestamp: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The timestamp when the content of the document was modified.'),
          ),
          ContentType: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('The content type of the document.'),
          ),
          DocumentSizeInBytes: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The size of the document, in bytes.'),
          ),
          ParentFolderId: v.pipe(
            v.pipe(v.string(), v.regex(/[\w+-.@]+/), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('The ID of the parent folder.'),
          ),
        }),
      ),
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
      v.object({
        ResourceId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        PrincipalId: v.pipe(
          v.string(),
          v.regex(/[&\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({ type: v.picklist(['USER', 'GROUP', 'INVITE', 'ANONYMOUS', 'ORGANIZATION']) }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
          authentication: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8199)),
        }),
      ),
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
      v.object({
        DocumentId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
          authentication: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8199)),
        }),
      ),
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
    validator('query', v.partial(v.object({ Limit: v.string(), Marker: v.string() }))),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
          authentication: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8199)),
        }),
      ),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          QueryText: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[\u0020-\uFFFF]+/),
              v.minCodePoints(1),
              v.maxCodePoints(512),
            ),
            v.description(
              'The String to search for. Searches across different text fields based on request parameters. Use double quotes around the query string for exact phrase matches.',
            ),
          ),
          QueryScopes: v.pipe(
            v.pipe(v.array(SearchQueryScopeTypeSchema), v.maxLength(2)),
            v.description(
              'Filter based on the text field type. A Folder has only a name and no content. A Comment has only content and no name. A Document or Document Version has a name and content',
            ),
          ),
          OrganizationId: v.pipe(
            v.pipe(v.string(), v.regex(/[&\w+-.@]+/), v.minCodePoints(1), v.maxCodePoints(256)),
            v.description(
              'Filters based on the resource owner OrgId. This is a mandatory parameter when using Admin SigV4 credentials.',
            ),
          ),
          AdditionalResponseFields: v.pipe(
            v.array(AdditionalResponseFieldTypeSchema),
            v.description(
              'A list of attributes to include in the response. Used to request fields that are not normally returned in a standard response.',
            ),
          ),
          Filters: v.pipe(
            v.partial(
              v.object({
                TextLocales: v.intersect([
                  TextLocaleTypeListSchema,
                  v.pipe(
                    v.any(),
                    v.description('Filters by the locale of the content or comment.'),
                  ),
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
          OrderBy: v.pipe(
            v.pipe(v.array(SearchSortResultSchema), v.maxLength(1)),
            v.description('Order by results in one or more categories.'),
          ),
          Limit: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.description('Max results count per page.'),
          ),
          Marker: v.pipe(
            v.pipe(v.string(), v.regex(/[\d]+/), v.minCodePoints(1), v.maxCodePoints(2048)),
            v.description('The marker for the next set of results.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
