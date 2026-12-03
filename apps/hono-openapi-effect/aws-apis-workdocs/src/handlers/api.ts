import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetDocumentVersionResponseSchema)),
            },
          },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema),
              ),
            },
          },
        },
        '483': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ProhibitedStateException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProhibitedStateExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InvalidPasswordException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidPasswordExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DocumentId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          VersionId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\w,]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          ),
          includeCustomMetadata: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          authentication: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 8199, {
                expected: 'a string of at most 8199 characters',
              }),
            ),
          ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ProhibitedStateException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProhibitedStateExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema),
              ),
            },
          },
        },
        '484': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DocumentId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          VersionId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          authentication: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 8199, {
                expected: 'a string of at most 8199 characters',
              }),
            ),
          ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ProhibitedStateException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProhibitedStateExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidOperationExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema),
              ),
            },
          },
        },
        '486': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DocumentId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          VersionId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          authentication: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 8199, {
                expected: 'a string of at most 8199 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          VersionStatus: Schema.optionalKey(
            Schema.Literal('ACTIVE').annotate({ description: 'The status of the version.' }),
          ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ActivateUserResponseSchema)),
            },
          },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema),
              ),
            },
          },
        },
        '483': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          UserId: Schema.String.check(
            Schema.isPattern(/[&\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          authentication: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 8199, {
                expected: 'a string of at most 8199 characters',
              }),
            ),
          ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema),
              ),
            },
          },
        },
        '483': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          UserId: Schema.String.check(
            Schema.isPattern(/[&\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          authentication: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 8199, {
                expected: 'a string of at most 8199 characters',
              }),
            ),
          ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(DescribeResourcePermissionsResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'InvalidArgumentException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidArgumentExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema),
              ),
            },
          },
        },
        '483': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ResourceId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          principalId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[&\w+-.@]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(999),
              ),
          ),
          marker: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          Limit: Schema.optionalKey(Schema.String),
          Marker: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          authentication: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 8199, {
                expected: 'a string of at most 8199 characters',
              }),
            ),
          ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AddResourcePermissionsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema),
              ),
            },
          },
        },
        '482': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ProhibitedStateException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProhibitedStateExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ResourceId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          authentication: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 8199, {
                expected: 'a string of at most 8199 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Principals: Schema.Array(SharePrincipalSchema).annotate({
            description: 'The users, groups, or organization being granted permission.',
          }),
          NotificationOptions: Schema.optionalKey(
            Schema.Struct({
              SendEmail: Schema.optionalKey(
                (() => {
                  const M0 = BooleanTypeSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Boolean value to indicate an email notification should be sent to the recipients.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              EmailMessage: Schema.optionalKey(
                (() => {
                  const M0 = MessageTypeSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Text value to be included in the email body.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description: 'Set of options which defines notification preferences of given action.',
            }),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema),
              ),
            },
          },
        },
        '482': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ResourceId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          authentication: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 8199, {
                expected: 'a string of at most 8199 characters',
              }),
            ),
          ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateCommentResponseSchema)),
            },
          },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ProhibitedStateException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProhibitedStateExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema),
              ),
            },
          },
        },
        '484': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'DocumentLockedForCommentsException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DocumentLockedForCommentsExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InvalidCommentOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidCommentOperationExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DocumentId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          VersionId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          authentication: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 8199, {
                expected: 'a string of at most 8199 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ParentId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\w+-.@]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'The ID of the parent comment.' }),
          ),
          ThreadId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\w+-.@]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'The ID of the root comment in the thread.' }),
          ),
          Text: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ).annotate({ description: 'The text of the comment.' }),
          Visibility: Schema.optionalKey(
            Schema.Literals(['PUBLIC', 'PRIVATE']).annotate({
              description:
                'The visibility of the comment. Options are either PRIVATE, where the comment is visible only to the comment author and document owner and co-owners, or PUBLIC, where the comment is visible to document owners, co-owners, and contributors.',
            }),
          ),
          NotifyCollaborators: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Set this parameter to TRUE to send an email out to the document collaborators after the comment is created.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateCustomMetadataResponseSchema)),
            },
          },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema),
              ),
            },
          },
        },
        '483': {
          description: 'ProhibitedStateException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProhibitedStateExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'CustomMetadataLimitExceededException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CustomMetadataLimitExceededExceptionSchema),
              ),
            },
          },
        },
        '485': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ResourceId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionid: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\w+-.@]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          authentication: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 8199, {
                expected: 'a string of at most 8199 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CustomMetadata: Schema.Record(Schema.String, CustomMetadataValueTypeSchema).annotate({
            description: 'Custom metadata in the form of name-value pairs.',
          }),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteCustomMetadataResponseSchema)),
            },
          },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema),
              ),
            },
          },
        },
        '483': {
          description: 'ProhibitedStateException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProhibitedStateExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ResourceId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\w+-.@]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
          keys: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(CustomMetadataKeyTypeSchema).check(Schema.isMaxLength(8)),
              ),
            ),
          ),
          deleteAll: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          authentication: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 8199, {
                expected: 'a string of at most 8199 characters',
              }),
            ),
          ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateFolderResponseSchema)),
            },
          },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'EntityAlreadyExistsException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityAlreadyExistsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ProhibitedStateException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProhibitedStateExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ConflictingOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConflictingOperationExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema),
              ),
            },
          },
        },
        '488': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          authentication: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 8199, {
                expected: 'a string of at most 8199 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\u0020-\u202D\u202F-\uFFFF]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'The name of the new folder.' }),
          ),
          ParentFolderId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ description: 'The ID of the parent folder.' }),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateLabelsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema),
              ),
            },
          },
        },
        '483': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'TooManyLabelsException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TooManyLabelsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ResourceId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          authentication: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 8199, {
                expected: 'a string of at most 8199 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Labels: Schema.Array(SharedLabelSchema)
            .check(Schema.isMaxLength(20))
            .annotate({ description: 'List of labels to add to the resource.' }),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteLabelsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema),
              ),
            },
          },
        },
        '483': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ProhibitedStateException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProhibitedStateExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ResourceId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          labels: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(SharedLabelSchema).check(Schema.isMaxLength(20))),
            ),
          ),
          deleteAll: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          authentication: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 8199, {
                expected: 'a string of at most 8199 characters',
              }),
            ),
          ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(DescribeNotificationSubscriptionsResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema),
              ),
            },
          },
        },
        '481': {
          description: 'EntityNotExistsException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          OrganizationId: Schema.String.check(
            Schema.isPattern(/[&\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marker: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(999),
              ),
          ),
          Limit: Schema.optionalKey(Schema.String),
          Marker: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CreateNotificationSubscriptionResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema),
              ),
            },
          },
        },
        '481': {
          description: 'TooManySubscriptionsException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TooManySubscriptionsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidArgumentException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidArgumentExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          OrganizationId: Schema.String.check(
            Schema.isPattern(/[&\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Endpoint: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description:
              'The endpoint to receive the notifications. If the protocol is HTTPS, the endpoint is a URL that begins with <code>https</code>.',
          }),
          Protocol: Schema.Literals(['HTTPS', 'SQS']).annotate({
            description:
              'The protocol to use. The supported value is https, which delivers JSON-encoded messages using HTTPS POST.',
          }),
          SubscriptionType: Schema.Literal('ALL').annotate({
            description: 'The notification type.',
          }),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DescribeUsersResponseSchema)),
            },
          },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema),
              ),
            },
          },
        },
        '483': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InvalidArgumentException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidArgumentExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'RequestedEntityTooLargeException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RequestedEntityTooLargeExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[&\w+-.@]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          ),
          userIds: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[&\w+-.@, ]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ),
          ),
          query: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\u0020-\uFFFF]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 512, {
                expected: 'a string of at most 512 characters',
              }),
            ),
          ),
          include: Schema.optionalKey(Schema.Literals(['ALL', 'ACTIVE_PENDING'])),
          order: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
          sort: Schema.optionalKey(
            Schema.Literals([
              'USER_NAME',
              'FULL_NAME',
              'STORAGE_LIMIT',
              'USER_STATUS',
              'STORAGE_USED',
            ]),
          ),
          marker: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(999),
              ),
          ),
          fields: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\w,]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          ),
          Limit: Schema.optionalKey(Schema.String),
          Marker: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          authentication: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 8199, {
                expected: 'a string of at most 8199 characters',
              }),
            ),
          ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateUserResponseSchema)),
            },
          },
        },
        '480': {
          description: 'EntityAlreadyExistsException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityAlreadyExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema),
              ),
            },
          },
        },
        '483': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          authentication: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 8199, {
                expected: 'a string of at most 8199 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          OrganizationId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[&\w+-.@]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'The ID of the organization.' }),
          ),
          Username: Schema.String.check(
            Schema.isPattern(/[\w\-+.]+(@[a-zA-Z0-9.\-]+\.[a-zA-Z]+)?/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'The login name of the user.' }),
          EmailAddress: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'The email address of the user.' }),
          ),
          GivenName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'The given name of the user.' }),
          Surname: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'The surname of the user.' }),
          Password: Schema.String.check(
            Schema.isPattern(/[\u0020-\u00FF]+/),
            Schema.makeFilter((input) => [...input].length >= 4, {
              expected: 'a string of at least 4 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ).annotate({ description: 'The password of the user.' }),
          TimeZoneId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'The time zone ID of the user.' }),
          ),
          StorageRule: Schema.optionalKey(
            Schema.Struct({
              StorageAllocatedInBytes: Schema.optionalKey(
                (() => {
                  const M0 = PositiveSizeTypeSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The amount of storage allocated, in bytes.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              StorageType: Schema.optionalKey(
                (() => {
                  const M0 = StorageTypeSchema
                  const M1 = Schema.Unknown.annotate({ description: 'The type of storage.' })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({ description: 'Describes the storage for a user.' }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ProhibitedStateException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProhibitedStateExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema),
              ),
            },
          },
        },
        '484': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'DocumentLockedForCommentsException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DocumentLockedForCommentsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DocumentId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          VersionId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          CommentId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          authentication: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 8199, {
                expected: 'a string of at most 8199 characters',
              }),
            ),
          ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetDocumentResponseSchema)),
            },
          },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema),
              ),
            },
          },
        },
        '483': {
          description: 'InvalidArgumentException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidArgumentExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InvalidPasswordException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidPasswordExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DocumentId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeCustomMetadata: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          authentication: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 8199, {
                expected: 'a string of at most 8199 characters',
              }),
            ),
          ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ProhibitedStateException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProhibitedStateExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ConflictingOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConflictingOperationExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema),
              ),
            },
          },
        },
        '487': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DocumentId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          authentication: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 8199, {
                expected: 'a string of at most 8199 characters',
              }),
            ),
          ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'EntityAlreadyExistsException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityAlreadyExistsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ProhibitedStateException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProhibitedStateExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ConflictingOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConflictingOperationExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema),
              ),
            },
          },
        },
        '488': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DocumentId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          authentication: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 8199, {
                expected: 'a string of at most 8199 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\u0020-\u202D\u202F-\uFFFF]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'The name of the document.' }),
          ),
          ParentFolderId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\w+-.@]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'The ID of the parent folder.' }),
          ),
          ResourceState: Schema.optionalKey(
            Schema.Literals(['ACTIVE', 'RESTORING', 'RECYCLING', 'RECYCLED']).annotate({
              description:
                'The resource state of the document. Only ACTIVE and RECYCLED are supported.',
            }),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ProhibitedStateException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProhibitedStateExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ConflictingOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConflictingOperationExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema),
              ),
            },
          },
        },
        '485': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InvalidOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidOperationExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DocumentId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          VersionId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deletePriorVersions: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          authentication: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 8199, {
                expected: 'a string of at most 8199 characters',
              }),
            ),
          ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetFolderResponseSchema)),
            },
          },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema),
              ),
            },
          },
        },
        '483': {
          description: 'InvalidArgumentException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidArgumentExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ProhibitedStateException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProhibitedStateExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FolderId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeCustomMetadata: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          authentication: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 8199, {
                expected: 'a string of at most 8199 characters',
              }),
            ),
          ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ProhibitedStateException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProhibitedStateExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ConflictingOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConflictingOperationExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema),
              ),
            },
          },
        },
        '487': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FolderId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          authentication: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 8199, {
                expected: 'a string of at most 8199 characters',
              }),
            ),
          ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'EntityAlreadyExistsException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityAlreadyExistsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ProhibitedStateException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProhibitedStateExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ConflictingOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConflictingOperationExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema),
              ),
            },
          },
        },
        '488': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FolderId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          authentication: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 8199, {
                expected: 'a string of at most 8199 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\u0020-\u202D\u202F-\uFFFF]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'The name of the folder.' }),
          ),
          ParentFolderId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\w+-.@]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'The ID of the parent folder.' }),
          ),
          ResourceState: Schema.optionalKey(
            Schema.Literals(['ACTIVE', 'RESTORING', 'RECYCLING', 'RECYCLED']).annotate({
              description:
                'The resource state of the folder. Only ACTIVE and RECYCLED are accepted values from the API.',
            }),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DescribeFolderContentsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema),
              ),
            },
          },
        },
        '482': {
          description: 'InvalidArgumentException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidArgumentExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ProhibitedStateException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProhibitedStateExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FolderId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort: Schema.optionalKey(Schema.Literals(['DATE', 'NAME'])),
          order: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(999),
              ),
          ),
          marker: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          type: Schema.optionalKey(Schema.Literals(['ALL', 'DOCUMENT', 'FOLDER'])),
          include: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\w,]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          ),
          Limit: Schema.optionalKey(Schema.String),
          Marker: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          authentication: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 8199, {
                expected: 'a string of at most 8199 characters',
              }),
            ),
          ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ProhibitedStateException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProhibitedStateExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ConflictingOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConflictingOperationExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema),
              ),
            },
          },
        },
        '485': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FolderId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          authentication: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 8199, {
                expected: 'a string of at most 8199 characters',
              }),
            ),
          ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema),
              ),
            },
          },
        },
        '481': {
          description: 'EntityNotExistsException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ProhibitedStateException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProhibitedStateExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SubscriptionId: Schema.String.check(
            Schema.isPattern(/[&\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
          OrganizationId: Schema.String.check(
            Schema.isPattern(/[&\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema),
              ),
            },
          },
        },
        '483': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          UserId: Schema.String.check(
            Schema.isPattern(/[&\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          authentication: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 8199, {
                expected: 'a string of at most 8199 characters',
              }),
            ),
          ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateUserResponseSchema)),
            },
          },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema),
              ),
            },
          },
        },
        '483': {
          description: 'IllegalUserStateException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IllegalUserStateExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ProhibitedStateException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProhibitedStateExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'DeactivatingLastSystemUserException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(DeactivatingLastSystemUserExceptionSchema),
              ),
            },
          },
        },
        '488': {
          description: 'InvalidArgumentException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidArgumentExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          UserId: Schema.String.check(
            Schema.isPattern(/[&\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          authentication: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 8199, {
                expected: 'a string of at most 8199 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          GivenName: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'The given name of the user.' }),
          ),
          Surname: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'The surname of the user.' }),
          ),
          Type: Schema.optionalKey(
            Schema.Literals([
              'USER',
              'ADMIN',
              'POWERUSER',
              'MINIMALUSER',
              'WORKSPACESUSER',
            ]).annotate({ description: 'The type of the user.' }),
          ),
          StorageRule: Schema.optionalKey(
            Schema.Struct({
              StorageAllocatedInBytes: Schema.optionalKey(
                (() => {
                  const M0 = PositiveSizeTypeSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The amount of storage allocated, in bytes.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              StorageType: Schema.optionalKey(
                (() => {
                  const M0 = StorageTypeSchema
                  const M1 = Schema.Unknown.annotate({ description: 'The type of storage.' })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({ description: 'Describes the storage for a user.' }),
          ),
          TimeZoneId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'The time zone ID of the user.' }),
          ),
          Locale: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({ description: 'The locale of the user.' }),
          ),
          GrantPoweruserPrivileges: Schema.optionalKey(
            Schema.Literals(['TRUE', 'FALSE']).annotate({
              description:
                'Boolean value to determine whether the user is granted Power user privileges.',
            }),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DescribeActivitiesResponseSchema)),
            },
          },
        },
        '480': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema),
              ),
            },
          },
        },
        '482': {
          description: 'InvalidArgumentException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidArgumentExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          endTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          organizationId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[&\w+-.@]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          ),
          activityTypes: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\w,]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
          resourceId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[&\w+-.@]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          ),
          userId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[&\w+-.@]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          ),
          includeIndirectActivities: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(999),
              ),
          ),
          marker: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\u0000-\u00FF]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 12288, {
                expected: 'a string of at most 12288 characters',
              }),
            ),
          ),
          Limit: Schema.optionalKey(Schema.String),
          Marker: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          authentication: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 8199, {
                expected: 'a string of at most 8199 characters',
              }),
            ),
          ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DescribeCommentsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ProhibitedStateException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProhibitedStateExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema),
              ),
            },
          },
        },
        '484': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DocumentId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          VersionId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(999),
              ),
          ),
          marker: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\u0000-\u00FF]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          Limit: Schema.optionalKey(Schema.String),
          Marker: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          authentication: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 8199, {
                expected: 'a string of at most 8199 characters',
              }),
            ),
          ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DescribeDocumentVersionsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema),
              ),
            },
          },
        },
        '483': {
          description: 'InvalidArgumentException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidArgumentExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ProhibitedStateException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProhibitedStateExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InvalidPasswordException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidPasswordExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DocumentId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marker: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(999),
              ),
          ),
          include: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\w,]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          ),
          fields: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\w,]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          ),
          Limit: Schema.optionalKey(Schema.String),
          Marker: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          authentication: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 8199, {
                expected: 'a string of at most 8199 characters',
              }),
            ),
          ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DescribeGroupsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema),
              ),
            },
          },
        },
        '482': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          searchQuery: Schema.String.check(
            Schema.isPattern(/[\u0020-\uFFFF]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 512, {
              expected: 'a string of at most 512 characters',
            }),
          ),
          organizationId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[&\w+-.@]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          ),
          marker: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\u0000-\u00FF]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          Limit: Schema.optionalKey(Schema.String),
          Marker: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          authentication: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 8199, {
                expected: 'a string of at most 8199 characters',
              }),
            ),
          ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DescribeRootFoldersResponseSchema)),
            },
          },
        },
        '480': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema),
              ),
            },
          },
        },
        '482': {
          description: 'InvalidArgumentException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidArgumentExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(999),
              ),
          ),
          marker: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          Limit: Schema.optionalKey(Schema.String),
          Marker: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          authentication: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 8199, {
              expected: 'a string of at most 8199 characters',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetCurrentUserResponseSchema)),
            },
          },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema),
              ),
            },
          },
        },
        '483': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          authentication: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 8199, {
              expected: 'a string of at most 8199 characters',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetDocumentPathResponseSchema)),
            },
          },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema),
              ),
            },
          },
        },
        '483': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DocumentId: Schema.String.check(
            Schema.isPattern(/[&\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(999),
              ),
          ),
          fields: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\w,]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          ),
          marker: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          authentication: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 8199, {
                expected: 'a string of at most 8199 characters',
              }),
            ),
          ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetFolderPathResponseSchema)),
            },
          },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema),
              ),
            },
          },
        },
        '483': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FolderId: Schema.String.check(
            Schema.isPattern(/[&\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(999),
              ),
          ),
          fields: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\w,]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          ),
          marker: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          authentication: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 8199, {
                expected: 'a string of at most 8199 characters',
              }),
            ),
          ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetResourcesResponseSchema)),
            },
          },
        },
        '480': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema),
              ),
            },
          },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidArgumentException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidArgumentExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[&\w+-.@]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          ),
          collectionType: Schema.optionalKey(Schema.Literal('SHARED_WITH_ME')),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(999),
              ),
          ),
          marker: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          authentication: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 8199, {
                expected: 'a string of at most 8199 characters',
              }),
            ),
          ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(InitiateDocumentVersionUploadResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'EntityAlreadyExistsException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityAlreadyExistsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'StorageLimitExceededException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StorageLimitExceededExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'StorageLimitWillExceedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StorageLimitWillExceedExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ProhibitedStateException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProhibitedStateExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema),
              ),
            },
          },
        },
        '488': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '490': {
          description: 'DraftUploadOutOfSyncException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DraftUploadOutOfSyncExceptionSchema)),
            },
          },
        },
        '491': {
          description: 'ResourceAlreadyCheckedOutException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceAlreadyCheckedOutExceptionSchema)),
            },
          },
        },
        '492': {
          description: 'InvalidPasswordException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidPasswordExceptionSchema)),
            },
          },
        },
        '493': {
          description: 'InvalidArgumentException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidArgumentExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          authentication: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 8199, {
                expected: 'a string of at most 8199 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\w+-.@]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'The ID of the document.' }),
          ),
          Name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\u0020-\u202D\u202F-\uFFFF]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'The name of the document.' }),
          ),
          ContentCreatedTimestamp: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The timestamp when the content of the document was originally created.',
            }),
          ),
          ContentModifiedTimestamp: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The timestamp when the content of the document was modified.',
            }),
          ),
          ContentType: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'The content type of the document.' }),
          ),
          DocumentSizeInBytes: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The size of the document, in bytes.',
            }),
          ),
          ParentFolderId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\w+-.@]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'The ID of the parent folder.' }),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema),
              ),
            },
          },
        },
        '482': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ResourceId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          PrincipalId: Schema.String.check(
            Schema.isPattern(/[&\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(
            Schema.Literals(['USER', 'GROUP', 'INVITE', 'ANONYMOUS', 'ORGANIZATION']),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          authentication: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 8199, {
                expected: 'a string of at most 8199 characters',
              }),
            ),
          ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ProhibitedStateException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProhibitedStateExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ConflictingOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConflictingOperationExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema),
              ),
            },
          },
        },
        '485': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InvalidOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidOperationExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DocumentId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          authentication: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 8199, {
                expected: 'a string of at most 8199 characters',
              }),
            ),
          ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SearchResourcesResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidArgumentException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidArgumentExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema),
              ),
            },
          },
        },
        '482': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Limit: Schema.optionalKey(Schema.String),
          Marker: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          authentication: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 8199, {
                expected: 'a string of at most 8199 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          QueryText: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\u0020-\uFFFF]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 512, {
                expected: 'a string of at most 512 characters',
              }),
            ).annotate({
              description:
                'The String to search for. Searches across different text fields based on request parameters. Use double quotes around the query string for exact phrase matches.',
            }),
          ),
          QueryScopes: Schema.optionalKey(
            Schema.Array(SearchQueryScopeTypeSchema)
              .check(Schema.isMaxLength(2))
              .annotate({
                description:
                  'Filter based on the text field type. A Folder has only a name and no content. A Comment has only content and no name. A Document or Document Version has a name and content',
              }),
          ),
          OrganizationId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[&\w+-.@]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({
              description:
                'Filters based on the resource owner OrgId. This is a mandatory parameter when using Admin SigV4 credentials.',
            }),
          ),
          AdditionalResponseFields: Schema.optionalKey(
            Schema.Array(AdditionalResponseFieldTypeSchema).annotate({
              description:
                'A list of attributes to include in the response. Used to request fields that are not normally returned in a standard response.',
            }),
          ),
          Filters: Schema.optionalKey(
            Schema.Struct({
              TextLocales: Schema.optionalKey(
                (() => {
                  const M0 = TextLocaleTypeListSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Filters by the locale of the content or comment.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              ContentCategories: Schema.optionalKey(
                (() => {
                  const M0 = SearchContentCategoryTypeListSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Filters by content category.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              ResourceTypes: Schema.optionalKey(
                (() => {
                  const M0 = SearchResourceTypeListSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Filters based on entity type.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              Labels: Schema.optionalKey(
                (() => {
                  const M0 = SearchLabelListSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Filter by labels using exact match.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              Principals: Schema.optionalKey(
                (() => {
                  const M0 = SearchPrincipalTypeListSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Filter based on UserIds or GroupIds.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              AncestorIds: Schema.optionalKey(
                (() => {
                  const M0 = SearchAncestorIdListSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Filter based on resource’s path.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              SearchCollectionTypes: Schema.optionalKey(
                (() => {
                  const M0 = SearchCollectionTypeListSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Filter based on file groupings.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              SizeRange: Schema.optionalKey(
                (() => {
                  const M0 = LongRangeTypeSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Filter based on size (in bytes).',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              CreatedRange: Schema.optionalKey(
                (() => {
                  const M0 = DateRangeTypeSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Filter based on resource’s creation timestamp.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              ModifiedRange: Schema.optionalKey(
                (() => {
                  const M0 = DateRangeTypeSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Filter based on resource’s modified timestamp.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({ description: 'Filters results based on entity metadata.' }),
          ),
          OrderBy: Schema.optionalKey(
            Schema.Array(SearchSortResultSchema)
              .check(Schema.isMaxLength(1))
              .annotate({ description: 'Order by results in one or more categories.' }),
          ),
          Limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ description: 'Max results count per page.' }),
          ),
          Marker: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\d]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({ description: 'The marker for the next set of results.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
