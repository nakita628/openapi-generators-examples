import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
              schema: resolver(toStandardSchemaV1(GetDocumentVersionResponseSchema)),
            },
          },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ProhibitedStateException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProhibitedStateExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InvalidPasswordException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidPasswordExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          DocumentId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
          VersionId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.String({ pattern: '[\\w,]+', minLength: 1, maxLength: 256 })),
          includeCustomMetadata: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          authentication: Type.Optional(Type.String({ minLength: 1, maxLength: 8199 })),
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
              schema: resolver(toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ProhibitedStateException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProhibitedStateExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          DocumentId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
          VersionId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          authentication: Type.Optional(Type.String({ minLength: 1, maxLength: 8199 })),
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
              schema: resolver(toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ProhibitedStateException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProhibitedStateExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidOperationExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          DocumentId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
          VersionId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          authentication: Type.Optional(Type.String({ minLength: 1, maxLength: 8199 })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          VersionStatus: Type.Optional(
            Type.Literal('ACTIVE', { description: 'The status of the version.' }),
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
              schema: resolver(toStandardSchemaV1(ActivateUserResponseSchema)),
            },
          },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          UserId: Type.String({ pattern: '[&\\w+-.@]+', minLength: 1, maxLength: 256 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          authentication: Type.Optional(Type.String({ minLength: 1, maxLength: 8199 })),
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
              schema: resolver(toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          UserId: Type.String({ pattern: '[&\\w+-.@]+', minLength: 1, maxLength: 256 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          authentication: Type.Optional(Type.String({ minLength: 1, maxLength: 8199 })),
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
              schema: resolver(toStandardSchemaV1(DescribeResourcePermissionsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidArgumentException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidArgumentExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ResourceId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          principalId: Type.Optional(
            Type.String({ pattern: '[&\\w+-.@]+', minLength: 1, maxLength: 256 }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 999,
                () => 'must be <= 999',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          marker: Type.Optional(Type.String({ minLength: 1, maxLength: 2048 })),
          Limit: Type.Optional(Type.String()),
          Marker: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          authentication: Type.Optional(Type.String({ minLength: 1, maxLength: 8199 })),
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
              schema: resolver(toStandardSchemaV1(AddResourcePermissionsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ProhibitedStateException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProhibitedStateExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ResourceId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          authentication: Type.Optional(Type.String({ minLength: 1, maxLength: 8199 })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Principals: Type.Array(SharePrincipalSchema, {
            description: 'The users, groups, or organization being granted permission.',
          }),
          NotificationOptions: Type.Optional(
            Type.Object(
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
                description:
                  'Set of options which defines notification preferences of given action.',
              },
            ),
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
              schema: resolver(toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ResourceId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          authentication: Type.Optional(Type.String({ minLength: 1, maxLength: 8199 })),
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
              schema: resolver(toStandardSchemaV1(CreateCommentResponseSchema)),
            },
          },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ProhibitedStateException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProhibitedStateExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'DocumentLockedForCommentsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DocumentLockedForCommentsExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InvalidCommentOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidCommentOperationExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          DocumentId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
          VersionId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          authentication: Type.Optional(Type.String({ minLength: 1, maxLength: 8199 })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          ParentId: Type.Optional(
            Type.String({
              pattern: '[\\w+-.@]+',
              minLength: 1,
              maxLength: 128,
              description: 'The ID of the parent comment.',
            }),
          ),
          ThreadId: Type.Optional(
            Type.String({
              pattern: '[\\w+-.@]+',
              minLength: 1,
              maxLength: 128,
              description: 'The ID of the root comment in the thread.',
            }),
          ),
          Text: Type.String({
            minLength: 1,
            maxLength: 2048,
            description: 'The text of the comment.',
          }),
          Visibility: Type.Optional(
            Type.Union([Type.Literal('PUBLIC'), Type.Literal('PRIVATE')], {
              description:
                'The visibility of the comment. Options are either PRIVATE, where the comment is visible only to the comment author and document owner and co-owners, or PUBLIC, where the comment is visible to document owners, co-owners, and contributors.',
            }),
          ),
          NotifyCollaborators: Type.Optional(
            Type.Boolean({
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
              schema: resolver(toStandardSchemaV1(CreateCustomMetadataResponseSchema)),
            },
          },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ProhibitedStateException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProhibitedStateExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'CustomMetadataLimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CustomMetadataLimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ResourceId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          versionid: Type.Optional(
            Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          authentication: Type.Optional(Type.String({ minLength: 1, maxLength: 8199 })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          CustomMetadata: Type.Record(Type.String(), CustomMetadataValueTypeSchema, {
            minProperties: 1,
            maxProperties: 8,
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
              schema: resolver(toStandardSchemaV1(DeleteCustomMetadataResponseSchema)),
            },
          },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ProhibitedStateException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProhibitedStateExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ResourceId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          versionId: Type.Optional(
            Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
          ),
          keys: Type.Optional(Type.Array(CustomMetadataKeyTypeSchema, { maxItems: 8 })),
          deleteAll: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          authentication: Type.Optional(Type.String({ minLength: 1, maxLength: 8199 })),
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
              schema: resolver(toStandardSchemaV1(CreateFolderResponseSchema)),
            },
          },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'EntityAlreadyExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EntityAlreadyExistsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ProhibitedStateException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProhibitedStateExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ConflictingOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConflictingOperationExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          authentication: Type.Optional(Type.String({ minLength: 1, maxLength: 8199 })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Name: Type.Optional(
            Type.String({
              pattern: '[\\u0020-\\u202D\\u202F-\\uFFFF]+',
              minLength: 1,
              maxLength: 255,
              description: 'The name of the new folder.',
            }),
          ),
          ParentFolderId: Type.String({
            pattern: '[\\w+-.@]+',
            minLength: 1,
            maxLength: 128,
            description: 'The ID of the parent folder.',
          }),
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
              schema: resolver(toStandardSchemaV1(CreateLabelsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'TooManyLabelsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyLabelsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ResourceId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          authentication: Type.Optional(Type.String({ minLength: 1, maxLength: 8199 })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Labels: Type.Array(SharedLabelSchema, {
            maxItems: 20,
            description: 'List of labels to add to the resource.',
          }),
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
              schema: resolver(toStandardSchemaV1(DeleteLabelsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ProhibitedStateException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProhibitedStateExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ResourceId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          labels: Type.Optional(Type.Array(SharedLabelSchema, { maxItems: 20 })),
          deleteAll: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          authentication: Type.Optional(Type.String({ minLength: 1, maxLength: 8199 })),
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
              schema: resolver(toStandardSchemaV1(DescribeNotificationSubscriptionsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'EntityNotExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          OrganizationId: Type.String({ pattern: '[&\\w+-.@]+', minLength: 1, maxLength: 256 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          marker: Type.Optional(Type.String({ minLength: 1, maxLength: 2048 })),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 999,
                () => 'must be <= 999',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Limit: Type.Optional(Type.String()),
          Marker: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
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
              schema: resolver(toStandardSchemaV1(CreateNotificationSubscriptionResponseSchema)),
            },
          },
        },
        '480': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'TooManySubscriptionsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManySubscriptionsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidArgumentException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidArgumentExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          OrganizationId: Type.String({ pattern: '[&\\w+-.@]+', minLength: 1, maxLength: 256 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Endpoint: Type.String({
            minLength: 1,
            maxLength: 256,
            description:
              'The endpoint to receive the notifications. If the protocol is HTTPS, the endpoint is a URL that begins with <code>https</code>.',
          }),
          Protocol: Type.Union([Type.Literal('HTTPS'), Type.Literal('SQS')], {
            description:
              'The protocol to use. The supported value is https, which delivers JSON-encoded messages using HTTPS POST.',
          }),
          SubscriptionType: Type.Literal('ALL', { description: 'The notification type.' }),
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
              schema: resolver(toStandardSchemaV1(DescribeUsersResponseSchema)),
            },
          },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InvalidArgumentException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidArgumentExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'RequestedEntityTooLargeException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RequestedEntityTooLargeExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          organizationId: Type.Optional(
            Type.String({ pattern: '[&\\w+-.@]+', minLength: 1, maxLength: 256 }),
          ),
          userIds: Type.Optional(
            Type.String({ pattern: '[&\\w+-.@, ]+', minLength: 1, maxLength: 2000 }),
          ),
          query: Type.Optional(
            Type.String({ pattern: '[\\u0020-\\uFFFF]+', minLength: 1, maxLength: 512 }),
          ),
          include: Type.Optional(Type.Union([Type.Literal('ALL'), Type.Literal('ACTIVE_PENDING')])),
          order: Type.Optional(Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')])),
          sort: Type.Optional(
            Type.Union([
              Type.Literal('USER_NAME'),
              Type.Literal('FULL_NAME'),
              Type.Literal('STORAGE_LIMIT'),
              Type.Literal('USER_STATUS'),
              Type.Literal('STORAGE_USED'),
            ]),
          ),
          marker: Type.Optional(Type.String({ minLength: 1, maxLength: 2048 })),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 999,
                () => 'must be <= 999',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          fields: Type.Optional(Type.String({ pattern: '[\\w,]+', minLength: 1, maxLength: 256 })),
          Limit: Type.Optional(Type.String()),
          Marker: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          authentication: Type.Optional(Type.String({ minLength: 1, maxLength: 8199 })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(CreateUserResponseSchema)) },
          },
        },
        '480': {
          description: 'EntityAlreadyExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EntityAlreadyExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          authentication: Type.Optional(Type.String({ minLength: 1, maxLength: 8199 })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          OrganizationId: Type.Optional(
            Type.String({
              pattern: '[&\\w+-.@]+',
              minLength: 1,
              maxLength: 256,
              description: 'The ID of the organization.',
            }),
          ),
          Username: Type.String({
            pattern: '[\\w\\-+.]+(@[a-zA-Z0-9.\\-]+\\.[a-zA-Z]+)?',
            minLength: 1,
            maxLength: 256,
            description: 'The login name of the user.',
          }),
          EmailAddress: Type.Optional(
            Type.String({
              pattern: '[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}',
              minLength: 1,
              maxLength: 256,
              description: 'The email address of the user.',
            }),
          ),
          GivenName: Type.String({
            minLength: 1,
            maxLength: 64,
            description: 'The given name of the user.',
          }),
          Surname: Type.String({
            minLength: 1,
            maxLength: 64,
            description: 'The surname of the user.',
          }),
          Password: Type.String({
            pattern: '[\\u0020-\\u00FF]+',
            minLength: 4,
            maxLength: 32,
            description: 'The password of the user.',
          }),
          TimeZoneId: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 256,
              description: 'The time zone ID of the user.',
            }),
          ),
          StorageRule: Type.Optional(
            Type.Object(
              {
                StorageAllocatedInBytes: Type.Optional(
                  Type.Intersect([
                    PositiveSizeTypeSchema,
                    Type.Any({ description: 'The amount of storage allocated, in bytes.' }),
                  ]),
                ),
                StorageType: Type.Optional(
                  Type.Intersect([
                    StorageTypeSchema,
                    Type.Any({ description: 'The type of storage.' }),
                  ]),
                ),
              },
              { description: 'Describes the storage for a user.' },
            ),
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
              schema: resolver(toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ProhibitedStateException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProhibitedStateExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'DocumentLockedForCommentsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DocumentLockedForCommentsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          DocumentId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
          VersionId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
          CommentId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          authentication: Type.Optional(Type.String({ minLength: 1, maxLength: 8199 })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(GetDocumentResponseSchema)) },
          },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidArgumentException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidArgumentExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InvalidPasswordException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidPasswordExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          DocumentId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          includeCustomMetadata: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          authentication: Type.Optional(Type.String({ minLength: 1, maxLength: 8199 })),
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
              schema: resolver(toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ProhibitedStateException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProhibitedStateExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ConflictingOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConflictingOperationExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          DocumentId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          authentication: Type.Optional(Type.String({ minLength: 1, maxLength: 8199 })),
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
              schema: resolver(toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'EntityAlreadyExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EntityAlreadyExistsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ProhibitedStateException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProhibitedStateExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ConflictingOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConflictingOperationExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          DocumentId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          authentication: Type.Optional(Type.String({ minLength: 1, maxLength: 8199 })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Name: Type.Optional(
            Type.String({
              pattern: '[\\u0020-\\u202D\\u202F-\\uFFFF]+',
              minLength: 1,
              maxLength: 255,
              description: 'The name of the document.',
            }),
          ),
          ParentFolderId: Type.Optional(
            Type.String({
              pattern: '[\\w+-.@]+',
              minLength: 1,
              maxLength: 128,
              description: 'The ID of the parent folder.',
            }),
          ),
          ResourceState: Type.Optional(
            Type.Union(
              [
                Type.Literal('ACTIVE'),
                Type.Literal('RESTORING'),
                Type.Literal('RECYCLING'),
                Type.Literal('RECYCLED'),
              ],
              {
                description:
                  'The resource state of the document. Only ACTIVE and RECYCLED are supported.',
              },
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ProhibitedStateException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProhibitedStateExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ConflictingOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConflictingOperationExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InvalidOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidOperationExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          DocumentId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
          VersionId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          deletePriorVersions: Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          authentication: Type.Optional(Type.String({ minLength: 1, maxLength: 8199 })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(GetFolderResponseSchema)) },
          },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidArgumentException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidArgumentExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ProhibitedStateException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProhibitedStateExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          FolderId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          includeCustomMetadata: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          authentication: Type.Optional(Type.String({ minLength: 1, maxLength: 8199 })),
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
              schema: resolver(toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ProhibitedStateException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProhibitedStateExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ConflictingOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConflictingOperationExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          FolderId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          authentication: Type.Optional(Type.String({ minLength: 1, maxLength: 8199 })),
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
              schema: resolver(toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'EntityAlreadyExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EntityAlreadyExistsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ProhibitedStateException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProhibitedStateExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ConflictingOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConflictingOperationExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          FolderId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          authentication: Type.Optional(Type.String({ minLength: 1, maxLength: 8199 })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Name: Type.Optional(
            Type.String({
              pattern: '[\\u0020-\\u202D\\u202F-\\uFFFF]+',
              minLength: 1,
              maxLength: 255,
              description: 'The name of the folder.',
            }),
          ),
          ParentFolderId: Type.Optional(
            Type.String({
              pattern: '[\\w+-.@]+',
              minLength: 1,
              maxLength: 128,
              description: 'The ID of the parent folder.',
            }),
          ),
          ResourceState: Type.Optional(
            Type.Union(
              [
                Type.Literal('ACTIVE'),
                Type.Literal('RESTORING'),
                Type.Literal('RECYCLING'),
                Type.Literal('RECYCLED'),
              ],
              {
                description:
                  'The resource state of the folder. Only ACTIVE and RECYCLED are accepted values from the API.',
              },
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeFolderContentsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidArgumentException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidArgumentExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ProhibitedStateException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProhibitedStateExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          FolderId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          sort: Type.Optional(Type.Union([Type.Literal('DATE'), Type.Literal('NAME')])),
          order: Type.Optional(Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')])),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 999,
                () => 'must be <= 999',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          marker: Type.Optional(Type.String({ minLength: 1, maxLength: 2048 })),
          type: Type.Optional(
            Type.Union([Type.Literal('ALL'), Type.Literal('DOCUMENT'), Type.Literal('FOLDER')]),
          ),
          include: Type.Optional(Type.String({ pattern: '[\\w,]+', minLength: 1, maxLength: 256 })),
          Limit: Type.Optional(Type.String()),
          Marker: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          authentication: Type.Optional(Type.String({ minLength: 1, maxLength: 8199 })),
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
              schema: resolver(toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ProhibitedStateException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProhibitedStateExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ConflictingOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConflictingOperationExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          FolderId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          authentication: Type.Optional(Type.String({ minLength: 1, maxLength: 8199 })),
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
              schema: resolver(toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'EntityNotExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ProhibitedStateException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProhibitedStateExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          SubscriptionId: Type.String({ pattern: '[&\\w+-.@]+', minLength: 1, maxLength: 256 }),
          OrganizationId: Type.String({ pattern: '[&\\w+-.@]+', minLength: 1, maxLength: 256 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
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
              schema: resolver(toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          UserId: Type.String({ pattern: '[&\\w+-.@]+', minLength: 1, maxLength: 256 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          authentication: Type.Optional(Type.String({ minLength: 1, maxLength: 8199 })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(UpdateUserResponseSchema)) },
          },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'IllegalUserStateException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IllegalUserStateExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ProhibitedStateException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProhibitedStateExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'DeactivatingLastSystemUserException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeactivatingLastSystemUserExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'InvalidArgumentException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidArgumentExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          UserId: Type.String({ pattern: '[&\\w+-.@]+', minLength: 1, maxLength: 256 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          authentication: Type.Optional(Type.String({ minLength: 1, maxLength: 8199 })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          GivenName: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 64,
              description: 'The given name of the user.',
            }),
          ),
          Surname: Type.Optional(
            Type.String({ minLength: 1, maxLength: 64, description: 'The surname of the user.' }),
          ),
          Type: Type.Optional(
            Type.Union(
              [
                Type.Literal('USER'),
                Type.Literal('ADMIN'),
                Type.Literal('POWERUSER'),
                Type.Literal('MINIMALUSER'),
                Type.Literal('WORKSPACESUSER'),
              ],
              { description: 'The type of the user.' },
            ),
          ),
          StorageRule: Type.Optional(
            Type.Object(
              {
                StorageAllocatedInBytes: Type.Optional(
                  Type.Intersect([
                    PositiveSizeTypeSchema,
                    Type.Any({ description: 'The amount of storage allocated, in bytes.' }),
                  ]),
                ),
                StorageType: Type.Optional(
                  Type.Intersect([
                    StorageTypeSchema,
                    Type.Any({ description: 'The type of storage.' }),
                  ]),
                ),
              },
              { description: 'Describes the storage for a user.' },
            ),
          ),
          TimeZoneId: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 256,
              description: 'The time zone ID of the user.',
            }),
          ),
          Locale: Type.Optional(
            Type.Union(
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
              { description: 'The locale of the user.' },
            ),
          ),
          GrantPoweruserPrivileges: Type.Optional(
            Type.Union([Type.Literal('TRUE'), Type.Literal('FALSE')], {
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
              schema: resolver(toStandardSchemaV1(DescribeActivitiesResponseSchema)),
            },
          },
        },
        '480': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidArgumentException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidArgumentExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          startTime: Type.Optional(Type.String({ format: 'date-time' })),
          endTime: Type.Optional(Type.String({ format: 'date-time' })),
          organizationId: Type.Optional(
            Type.String({ pattern: '[&\\w+-.@]+', minLength: 1, maxLength: 256 }),
          ),
          activityTypes: Type.Optional(
            Type.String({ pattern: '[\\w,]+', minLength: 1, maxLength: 1024 }),
          ),
          resourceId: Type.Optional(
            Type.String({ pattern: '[&\\w+-.@]+', minLength: 1, maxLength: 256 }),
          ),
          userId: Type.Optional(
            Type.String({ pattern: '[&\\w+-.@]+', minLength: 1, maxLength: 256 }),
          ),
          includeIndirectActivities: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 999,
                () => 'must be <= 999',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          marker: Type.Optional(
            Type.String({ pattern: '[\\u0000-\\u00FF]+', minLength: 1, maxLength: 12288 }),
          ),
          Limit: Type.Optional(Type.String()),
          Marker: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          authentication: Type.Optional(Type.String({ minLength: 1, maxLength: 8199 })),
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
              schema: resolver(toStandardSchemaV1(DescribeCommentsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ProhibitedStateException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProhibitedStateExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          DocumentId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
          VersionId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 999,
                () => 'must be <= 999',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          marker: Type.Optional(
            Type.String({ pattern: '[\\u0000-\\u00FF]+', minLength: 1, maxLength: 2048 }),
          ),
          Limit: Type.Optional(Type.String()),
          Marker: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          authentication: Type.Optional(Type.String({ minLength: 1, maxLength: 8199 })),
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
              schema: resolver(toStandardSchemaV1(DescribeDocumentVersionsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidArgumentException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidArgumentExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ProhibitedStateException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProhibitedStateExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InvalidPasswordException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidPasswordExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          DocumentId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          marker: Type.Optional(Type.String({ minLength: 1, maxLength: 2048 })),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 999,
                () => 'must be <= 999',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          include: Type.Optional(Type.String({ pattern: '[\\w,]+', minLength: 1, maxLength: 256 })),
          fields: Type.Optional(Type.String({ pattern: '[\\w,]+', minLength: 1, maxLength: 256 })),
          Limit: Type.Optional(Type.String()),
          Marker: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          authentication: Type.Optional(Type.String({ minLength: 1, maxLength: 8199 })),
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
              schema: resolver(toStandardSchemaV1(DescribeGroupsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          searchQuery: Type.String({ pattern: '[\\u0020-\\uFFFF]+', minLength: 1, maxLength: 512 }),
          organizationId: Type.Optional(
            Type.String({ pattern: '[&\\w+-.@]+', minLength: 1, maxLength: 256 }),
          ),
          marker: Type.Optional(
            Type.String({ pattern: '[\\u0000-\\u00FF]+', minLength: 1, maxLength: 2048 }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Limit: Type.Optional(Type.String()),
          Marker: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          authentication: Type.Optional(Type.String({ minLength: 1, maxLength: 8199 })),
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
              schema: resolver(toStandardSchemaV1(DescribeRootFoldersResponseSchema)),
            },
          },
        },
        '480': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidArgumentException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidArgumentExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 999,
                () => 'must be <= 999',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          marker: Type.Optional(Type.String({ minLength: 1, maxLength: 2048 })),
          Limit: Type.Optional(Type.String()),
          Marker: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          authentication: Type.String({ minLength: 1, maxLength: 8199 }),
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
              schema: resolver(toStandardSchemaV1(GetCurrentUserResponseSchema)),
            },
          },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          authentication: Type.String({ minLength: 1, maxLength: 8199 }),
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
              schema: resolver(toStandardSchemaV1(GetDocumentPathResponseSchema)),
            },
          },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          DocumentId: Type.String({ pattern: '[&\\w+-.@]+', minLength: 1, maxLength: 256 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 999,
                () => 'must be <= 999',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          fields: Type.Optional(Type.String({ pattern: '[\\w,]+', minLength: 1, maxLength: 256 })),
          marker: Type.Optional(Type.String({ minLength: 1, maxLength: 2048 })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          authentication: Type.Optional(Type.String({ minLength: 1, maxLength: 8199 })),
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
              schema: resolver(toStandardSchemaV1(GetFolderPathResponseSchema)),
            },
          },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          FolderId: Type.String({ pattern: '[&\\w+-.@]+', minLength: 1, maxLength: 256 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 999,
                () => 'must be <= 999',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          fields: Type.Optional(Type.String({ pattern: '[\\w,]+', minLength: 1, maxLength: 256 })),
          marker: Type.Optional(Type.String({ minLength: 1, maxLength: 2048 })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          authentication: Type.Optional(Type.String({ minLength: 1, maxLength: 8199 })),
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
              schema: resolver(toStandardSchemaV1(GetResourcesResponseSchema)),
            },
          },
        },
        '480': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidArgumentException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidArgumentExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          userId: Type.Optional(
            Type.String({ pattern: '[&\\w+-.@]+', minLength: 1, maxLength: 256 }),
          ),
          collectionType: Type.Optional(Type.Literal('SHARED_WITH_ME')),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 999,
                () => 'must be <= 999',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          marker: Type.Optional(Type.String({ minLength: 1, maxLength: 2048 })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          authentication: Type.Optional(Type.String({ minLength: 1, maxLength: 8199 })),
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
              schema: resolver(toStandardSchemaV1(InitiateDocumentVersionUploadResponseSchema)),
            },
          },
        },
        '480': {
          description: 'EntityNotExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'EntityAlreadyExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EntityAlreadyExistsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'StorageLimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StorageLimitExceededExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'StorageLimitWillExceedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StorageLimitWillExceedExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ProhibitedStateException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProhibitedStateExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '490': {
          description: 'DraftUploadOutOfSyncException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DraftUploadOutOfSyncExceptionSchema)),
            },
          },
        },
        '491': {
          description: 'ResourceAlreadyCheckedOutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceAlreadyCheckedOutExceptionSchema)),
            },
          },
        },
        '492': {
          description: 'InvalidPasswordException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidPasswordExceptionSchema)),
            },
          },
        },
        '493': {
          description: 'InvalidArgumentException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidArgumentExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          authentication: Type.Optional(Type.String({ minLength: 1, maxLength: 8199 })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Id: Type.Optional(
            Type.String({
              pattern: '[\\w+-.@]+',
              minLength: 1,
              maxLength: 128,
              description: 'The ID of the document.',
            }),
          ),
          Name: Type.Optional(
            Type.String({
              pattern: '[\\u0020-\\u202D\\u202F-\\uFFFF]+',
              minLength: 1,
              maxLength: 255,
              description: 'The name of the document.',
            }),
          ),
          ContentCreatedTimestamp: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'The timestamp when the content of the document was originally created.',
            }),
          ),
          ContentModifiedTimestamp: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'The timestamp when the content of the document was modified.',
            }),
          ),
          ContentType: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 128,
              description: 'The content type of the document.',
            }),
          ),
          DocumentSizeInBytes: Type.Optional(
            Type.Integer({ description: 'The size of the document, in bytes.' }),
          ),
          ParentFolderId: Type.Optional(
            Type.String({
              pattern: '[\\w+-.@]+',
              minLength: 1,
              maxLength: 128,
              description: 'The ID of the parent folder.',
            }),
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
              schema: resolver(toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ResourceId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
          PrincipalId: Type.String({ pattern: '[&\\w+-.@]+', minLength: 1, maxLength: 256 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Optional(
            Type.Union([
              Type.Literal('USER'),
              Type.Literal('GROUP'),
              Type.Literal('INVITE'),
              Type.Literal('ANONYMOUS'),
              Type.Literal('ORGANIZATION'),
            ]),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          authentication: Type.Optional(Type.String({ minLength: 1, maxLength: 8199 })),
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
              schema: resolver(toStandardSchemaV1(EntityNotExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ProhibitedStateException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProhibitedStateExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ConflictingOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConflictingOperationExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'FailedDependencyException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FailedDependencyExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InvalidOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidOperationExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          DocumentId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          authentication: Type.Optional(Type.String({ minLength: 1, maxLength: 8199 })),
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
              schema: resolver(toStandardSchemaV1(SearchResourcesResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidArgumentException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidArgumentExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedResourceAccessException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedResourceAccessExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ Limit: Type.Optional(Type.String()), Marker: Type.Optional(Type.String()) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          authentication: Type.Optional(Type.String({ minLength: 1, maxLength: 8199 })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          QueryText: Type.Optional(
            Type.String({
              pattern: '[\\u0020-\\uFFFF]+',
              minLength: 1,
              maxLength: 512,
              description:
                'The String to search for. Searches across different text fields based on request parameters. Use double quotes around the query string for exact phrase matches.',
            }),
          ),
          QueryScopes: Type.Optional(
            Type.Array(SearchQueryScopeTypeSchema, {
              maxItems: 2,
              description:
                'Filter based on the text field type. A Folder has only a name and no content. A Comment has only content and no name. A Document or Document Version has a name and content',
            }),
          ),
          OrganizationId: Type.Optional(
            Type.String({
              pattern: '[&\\w+-.@]+',
              minLength: 1,
              maxLength: 256,
              description:
                'Filters based on the resource owner OrgId. This is a mandatory parameter when using Admin SigV4 credentials.',
            }),
          ),
          AdditionalResponseFields: Type.Optional(
            Type.Array(AdditionalResponseFieldTypeSchema, {
              description:
                'A list of attributes to include in the response. Used to request fields that are not normally returned in a standard response.',
            }),
          ),
          Filters: Type.Optional(
            Type.Object(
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
              { description: 'Filters results based on entity metadata.' },
            ),
          ),
          OrderBy: Type.Optional(
            Type.Array(SearchSortResultSchema, {
              maxItems: 1,
              description: 'Order by results in one or more categories.',
            }),
          ),
          Limit: Type.Optional(
            Type.Integer({ minimum: 1, maximum: 100, description: 'Max results count per page.' }),
          ),
          Marker: Type.Optional(
            Type.String({
              pattern: '[\\d]+',
              minLength: 1,
              maxLength: 2048,
              description: 'The marker for the next set of results.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
