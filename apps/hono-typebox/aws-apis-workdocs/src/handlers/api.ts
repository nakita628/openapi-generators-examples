import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  SharePrincipalSchema,
  BooleanTypeSchema,
  MessageTypeSchema,
  CustomMetadataValueTypeSchema,
  SharedLabelSchema,
  PositiveSizeTypeSchema,
  StorageTypeSchema,
  CustomMetadataKeyTypeSchema,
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
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v1/documents/:DocumentId/versions/:VersionId',
    tbValidator(
      'param',
      Type.Object({
        DocumentId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
        VersionId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
      }),
    ),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/documents/:DocumentId/versions/:VersionId',
    tbValidator(
      'param',
      Type.Object({
        DocumentId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
        VersionId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/documents/:DocumentId/versions/:VersionId',
    tbValidator(
      'param',
      Type.Object({
        DocumentId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
        VersionId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
      Type.Object({
        VersionStatus: Type.Optional(
          Type.Literal('ACTIVE', { description: 'The status of the version.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:UserId/activation',
    tbValidator(
      'param',
      Type.Object({
        UserId: Type.String({ pattern: '[&\\w+-.@]+', minLength: 1, maxLength: 256 }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/users/:UserId/activation',
    tbValidator(
      'param',
      Type.Object({
        UserId: Type.String({ pattern: '[&\\w+-.@]+', minLength: 1, maxLength: 256 }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/resources/:ResourceId/permissions',
    tbValidator(
      'param',
      Type.Object({
        ResourceId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
      }),
    ),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/resources/:ResourceId/permissions',
    tbValidator(
      'param',
      Type.Object({
        ResourceId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
              description: 'Set of options which defines notification preferences of given action.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/resources/:ResourceId/permissions',
    tbValidator(
      'param',
      Type.Object({
        ResourceId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/documents/:DocumentId/versions/:VersionId/comment',
    tbValidator(
      'param',
      Type.Object({
        DocumentId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
        VersionId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/resources/:ResourceId/customMetadata',
    tbValidator(
      'param',
      Type.Object({
        ResourceId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        versionid: Type.Optional(
          Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
        ),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
      Type.Object({
        CustomMetadata: Type.Record(Type.String(), CustomMetadataValueTypeSchema, {
          minProperties: 1,
          maxProperties: 8,
          description: 'Custom metadata in the form of name-value pairs.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/resources/:ResourceId/customMetadata',
    tbValidator(
      'param',
      Type.Object({
        ResourceId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
      }),
    ),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/folders',
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/resources/:ResourceId/labels',
    tbValidator(
      'param',
      Type.Object({
        ResourceId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
      Type.Object({
        Labels: Type.Array(SharedLabelSchema, {
          maxItems: 20,
          description: 'List of labels to add to the resource.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/resources/:ResourceId/labels',
    tbValidator(
      'param',
      Type.Object({
        ResourceId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
      }),
    ),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/organizations/:OrganizationId/subscriptions',
    tbValidator(
      'param',
      Type.Object({
        OrganizationId: Type.String({ pattern: '[&\\w+-.@]+', minLength: 1, maxLength: 256 }),
      }),
    ),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/organizations/:OrganizationId/subscriptions',
    tbValidator(
      'param',
      Type.Object({
        OrganizationId: Type.String({ pattern: '[&\\w+-.@]+', minLength: 1, maxLength: 256 }),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users',
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users',
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/documents/:DocumentId/versions/:VersionId/comment/:CommentId',
    tbValidator(
      'param',
      Type.Object({
        DocumentId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
        VersionId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
        CommentId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/documents/:DocumentId',
    tbValidator(
      'param',
      Type.Object({
        DocumentId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
      }),
    ),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/documents/:DocumentId',
    tbValidator(
      'param',
      Type.Object({
        DocumentId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/documents/:DocumentId',
    tbValidator(
      'param',
      Type.Object({
        DocumentId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/documentVersions/:DocumentId/versions/:VersionId#deletePriorVersions',
    tbValidator(
      'param',
      Type.Object({
        DocumentId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
        VersionId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
      }),
    ),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/folders/:FolderId',
    tbValidator(
      'param',
      Type.Object({
        FolderId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
      }),
    ),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/folders/:FolderId',
    tbValidator(
      'param',
      Type.Object({
        FolderId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/folders/:FolderId',
    tbValidator(
      'param',
      Type.Object({
        FolderId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/folders/:FolderId/contents',
    tbValidator(
      'param',
      Type.Object({
        FolderId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
      }),
    ),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/folders/:FolderId/contents',
    tbValidator(
      'param',
      Type.Object({
        FolderId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/organizations/:OrganizationId/subscriptions/:SubscriptionId',
    tbValidator(
      'param',
      Type.Object({
        SubscriptionId: Type.String({ pattern: '[&\\w+-.@]+', minLength: 1, maxLength: 256 }),
        OrganizationId: Type.String({ pattern: '[&\\w+-.@]+', minLength: 1, maxLength: 256 }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/users/:UserId',
    tbValidator(
      'param',
      Type.Object({
        UserId: Type.String({ pattern: '[&\\w+-.@]+', minLength: 1, maxLength: 256 }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/users/:UserId',
    tbValidator(
      'param',
      Type.Object({
        UserId: Type.String({ pattern: '[&\\w+-.@]+', minLength: 1, maxLength: 256 }),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
      Type.Object({
        GivenName: Type.Optional(
          Type.String({ minLength: 1, maxLength: 64, description: 'The given name of the user.' }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/activities',
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/documents/:DocumentId/versions/:VersionId/comments',
    tbValidator(
      'param',
      Type.Object({
        DocumentId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
        VersionId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
      }),
    ),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/documents/:DocumentId/versions',
    tbValidator(
      'param',
      Type.Object({
        DocumentId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
      }),
    ),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups#searchQuery',
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/me/root#Authentication',
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/me#Authentication',
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/documents/:DocumentId/path',
    tbValidator(
      'param',
      Type.Object({
        DocumentId: Type.String({ pattern: '[&\\w+-.@]+', minLength: 1, maxLength: 256 }),
      }),
    ),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/folders/:FolderId/path',
    tbValidator(
      'param',
      Type.Object({
        FolderId: Type.String({ pattern: '[&\\w+-.@]+', minLength: 1, maxLength: 256 }),
      }),
    ),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/resources',
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/documents',
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/resources/:ResourceId/permissions/:PrincipalId',
    tbValidator(
      'param',
      Type.Object({
        ResourceId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
        PrincipalId: Type.String({ pattern: '[&\\w+-.@]+', minLength: 1, maxLength: 256 }),
      }),
    ),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/documentVersions/restore/:DocumentId',
    tbValidator(
      'param',
      Type.Object({
        DocumentId: Type.String({ pattern: '[\\w+-.@]+', minLength: 1, maxLength: 128 }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/search',
    tbValidator(
      'query',
      Type.Object({ Limit: Type.Optional(Type.String()), Marker: Type.Optional(Type.String()) }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
