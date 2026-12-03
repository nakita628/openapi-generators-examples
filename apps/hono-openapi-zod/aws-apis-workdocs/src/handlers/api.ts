import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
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
    ),
    validator(
      'query',
      z.object({
        fields: z
          .string()
          .regex(/[\w,]+/)
          .min(1)
          .max(256)
          .exactOptional(),
        includeCustomMetadata: z.stringbool().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        authentication: z.string().min(1).max(8199).exactOptional(),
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
      z.object({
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
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        authentication: z.string().min(1).max(8199).exactOptional(),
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
      z.object({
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
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        authentication: z.string().min(1).max(8199).exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        VersionStatus: z
          .literal('ACTIVE')
          .meta({ description: 'The status of the version.' })
          .exactOptional(),
      }),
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
      z.object({
        UserId: z
          .string()
          .regex(/[&\w+-.@]+/)
          .min(1)
          .max(256),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        authentication: z.string().min(1).max(8199).exactOptional(),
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
      z.object({
        UserId: z
          .string()
          .regex(/[&\w+-.@]+/)
          .min(1)
          .max(256),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        authentication: z.string().min(1).max(8199).exactOptional(),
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
      z.object({
        ResourceId: z
          .string()
          .regex(/[\w+-.@]+/)
          .min(1)
          .max(128),
      }),
    ),
    validator(
      'query',
      z.object({
        principalId: z
          .string()
          .regex(/[&\w+-.@]+/)
          .min(1)
          .max(256)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(999),
          )
          .exactOptional(),
        marker: z.string().min(1).max(2048).exactOptional(),
        Limit: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        authentication: z.string().min(1).max(8199).exactOptional(),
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
      z.object({
        ResourceId: z
          .string()
          .regex(/[\w+-.@]+/)
          .min(1)
          .max(128),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        authentication: z.string().min(1).max(8199).exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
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
      z.object({
        ResourceId: z
          .string()
          .regex(/[\w+-.@]+/)
          .min(1)
          .max(128),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        authentication: z.string().min(1).max(8199).exactOptional(),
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
      z.object({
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
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        authentication: z.string().min(1).max(8199).exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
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
      z.object({
        ResourceId: z
          .string()
          .regex(/[\w+-.@]+/)
          .min(1)
          .max(128),
      }),
    ),
    validator(
      'query',
      z.object({
        versionid: z
          .string()
          .regex(/[\w+-.@]+/)
          .min(1)
          .max(128)
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        authentication: z.string().min(1).max(8199).exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        CustomMetadata: z
          .record(z.string(), CustomMetadataValueTypeSchema)
          .meta({ description: 'Custom metadata in the form of name-value pairs.' }),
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
      z.object({
        ResourceId: z
          .string()
          .regex(/[\w+-.@]+/)
          .min(1)
          .max(128),
      }),
    ),
    validator(
      'query',
      z.object({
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
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        authentication: z.string().min(1).max(8199).exactOptional(),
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
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        authentication: z.string().min(1).max(8199).exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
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
      z.object({
        ResourceId: z
          .string()
          .regex(/[\w+-.@]+/)
          .min(1)
          .max(128),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        authentication: z.string().min(1).max(8199).exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        Labels: z
          .array(SharedLabelSchema)
          .max(20)
          .meta({ description: 'List of labels to add to the resource.' }),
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
      z.object({
        ResourceId: z
          .string()
          .regex(/[\w+-.@]+/)
          .min(1)
          .max(128),
      }),
    ),
    validator(
      'query',
      z.object({
        labels: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SharedLabelSchema).max(20),
          )
          .exactOptional(),
        deleteAll: z.stringbool().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        authentication: z.string().min(1).max(8199).exactOptional(),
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
      z.object({
        OrganizationId: z
          .string()
          .regex(/[&\w+-.@]+/)
          .min(1)
          .max(256),
      }),
    ),
    validator(
      'query',
      z.object({
        marker: z.string().min(1).max(2048).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(999),
          )
          .exactOptional(),
        Limit: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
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
      z.object({
        OrganizationId: z
          .string()
          .regex(/[&\w+-.@]+/)
          .min(1)
          .max(256),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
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
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        authentication: z.string().min(1).max(8199).exactOptional(),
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
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        authentication: z.string().min(1).max(8199).exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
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
              .intersection(
                StorageTypeSchema,
                z.any().meta({ description: 'The type of storage.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes the storage for a user.' })
          .exactOptional(),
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
      z.object({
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
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        authentication: z.string().min(1).max(8199).exactOptional(),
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
      z.object({
        DocumentId: z
          .string()
          .regex(/[\w+-.@]+/)
          .min(1)
          .max(128),
      }),
    ),
    validator('query', z.object({ includeCustomMetadata: z.stringbool().exactOptional() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        authentication: z.string().min(1).max(8199).exactOptional(),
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
      z.object({
        DocumentId: z
          .string()
          .regex(/[\w+-.@]+/)
          .min(1)
          .max(128),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        authentication: z.string().min(1).max(8199).exactOptional(),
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
      z.object({
        DocumentId: z
          .string()
          .regex(/[\w+-.@]+/)
          .min(1)
          .max(128),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        authentication: z.string().min(1).max(8199).exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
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
            description:
              'The resource state of the document. Only ACTIVE and RECYCLED are supported.',
          })
          .exactOptional(),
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
      z.object({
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
    ),
    validator('query', z.object({ deletePriorVersions: z.stringbool() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        authentication: z.string().min(1).max(8199).exactOptional(),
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
      z.object({
        FolderId: z
          .string()
          .regex(/[\w+-.@]+/)
          .min(1)
          .max(128),
      }),
    ),
    validator('query', z.object({ includeCustomMetadata: z.stringbool().exactOptional() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        authentication: z.string().min(1).max(8199).exactOptional(),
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
      z.object({
        FolderId: z
          .string()
          .regex(/[\w+-.@]+/)
          .min(1)
          .max(128),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        authentication: z.string().min(1).max(8199).exactOptional(),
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
      z.object({
        FolderId: z
          .string()
          .regex(/[\w+-.@]+/)
          .min(1)
          .max(128),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        authentication: z.string().min(1).max(8199).exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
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
      z.object({
        FolderId: z
          .string()
          .regex(/[\w+-.@]+/)
          .min(1)
          .max(128),
      }),
    ),
    validator(
      'query',
      z.object({
        sort: z.enum(['DATE', 'NAME']).exactOptional(),
        order: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        authentication: z.string().min(1).max(8199).exactOptional(),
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
      z.object({
        FolderId: z
          .string()
          .regex(/[\w+-.@]+/)
          .min(1)
          .max(128),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        authentication: z.string().min(1).max(8199).exactOptional(),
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
      z.object({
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
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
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
      z.object({
        UserId: z
          .string()
          .regex(/[&\w+-.@]+/)
          .min(1)
          .max(256),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        authentication: z.string().min(1).max(8199).exactOptional(),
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
      z.object({
        UserId: z
          .string()
          .regex(/[&\w+-.@]+/)
          .min(1)
          .max(256),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        authentication: z.string().min(1).max(8199).exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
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
              .intersection(
                StorageTypeSchema,
                z.any().meta({ description: 'The type of storage.' }),
              )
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
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        authentication: z.string().min(1).max(8199).exactOptional(),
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
      z.object({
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
    ),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        authentication: z.string().min(1).max(8199).exactOptional(),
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
      z.object({
        DocumentId: z
          .string()
          .regex(/[\w+-.@]+/)
          .min(1)
          .max(128),
      }),
    ),
    validator(
      'query',
      z.object({
        marker: z.string().min(1).max(2048).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        authentication: z.string().min(1).max(8199).exactOptional(),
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
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        Limit: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        authentication: z.string().min(1).max(8199).exactOptional(),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(999),
          )
          .exactOptional(),
        marker: z.string().min(1).max(2048).exactOptional(),
        Limit: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        authentication: z.string().min(1).max(8199),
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
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        authentication: z.string().min(1).max(8199),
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
      z.object({
        DocumentId: z
          .string()
          .regex(/[&\w+-.@]+/)
          .min(1)
          .max(256),
      }),
    ),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        authentication: z.string().min(1).max(8199).exactOptional(),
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
      z.object({
        FolderId: z
          .string()
          .regex(/[&\w+-.@]+/)
          .min(1)
          .max(256),
      }),
    ),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        authentication: z.string().min(1).max(8199).exactOptional(),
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
      z.object({
        userId: z
          .string()
          .regex(/[&\w+-.@]+/)
          .min(1)
          .max(256)
          .exactOptional(),
        collectionType: z.literal('SHARED_WITH_ME').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(999),
          )
          .exactOptional(),
        marker: z.string().min(1).max(2048).exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        authentication: z.string().min(1).max(8199).exactOptional(),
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
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        authentication: z.string().min(1).max(8199).exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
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
      z.object({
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
    ),
    validator(
      'query',
      z.object({
        type: z.enum(['USER', 'GROUP', 'INVITE', 'ANONYMOUS', 'ORGANIZATION']).exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        authentication: z.string().min(1).max(8199).exactOptional(),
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
      z.object({
        DocumentId: z
          .string()
          .regex(/[\w+-.@]+/)
          .min(1)
          .max(128),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        authentication: z.string().min(1).max(8199).exactOptional(),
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
    validator(
      'query',
      z.object({ Limit: z.string().exactOptional(), Marker: z.string().exactOptional() }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        authentication: z.string().min(1).max(8199).exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
