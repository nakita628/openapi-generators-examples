import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        UserId: z
          .string()
          .regex(/[&\w+-.@]+/)
          .min(1)
          .max(256),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        UserId: z
          .string()
          .regex(/[&\w+-.@]+/)
          .min(1)
          .max(256),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        ResourceId: z
          .string()
          .regex(/[\w+-.@]+/)
          .min(1)
          .max(128),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        ResourceId: z
          .string()
          .regex(/[\w+-.@]+/)
          .min(1)
          .max(128),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        ResourceId: z
          .string()
          .regex(/[\w+-.@]+/)
          .min(1)
          .max(128),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        ResourceId: z
          .string()
          .regex(/[\w+-.@]+/)
          .min(1)
          .max(128),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        ResourceId: z
          .string()
          .regex(/[\w+-.@]+/)
          .min(1)
          .max(128),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        ResourceId: z
          .string()
          .regex(/[\w+-.@]+/)
          .min(1)
          .max(128),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        ResourceId: z
          .string()
          .regex(/[\w+-.@]+/)
          .min(1)
          .max(128),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        OrganizationId: z
          .string()
          .regex(/[&\w+-.@]+/)
          .min(1)
          .max(256),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        OrganizationId: z
          .string()
          .regex(/[&\w+-.@]+/)
          .min(1)
          .max(256),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        DocumentId: z
          .string()
          .regex(/[\w+-.@]+/)
          .min(1)
          .max(128),
      }),
    ),
    sValidator('query', z.object({ includeCustomMetadata: z.stringbool().exactOptional() })),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        DocumentId: z
          .string()
          .regex(/[\w+-.@]+/)
          .min(1)
          .max(128),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        DocumentId: z
          .string()
          .regex(/[\w+-.@]+/)
          .min(1)
          .max(128),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('query', z.object({ deletePriorVersions: z.stringbool() })),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        FolderId: z
          .string()
          .regex(/[\w+-.@]+/)
          .min(1)
          .max(128),
      }),
    ),
    sValidator('query', z.object({ includeCustomMetadata: z.stringbool().exactOptional() })),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        FolderId: z
          .string()
          .regex(/[\w+-.@]+/)
          .min(1)
          .max(128),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        FolderId: z
          .string()
          .regex(/[\w+-.@]+/)
          .min(1)
          .max(128),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        FolderId: z
          .string()
          .regex(/[\w+-.@]+/)
          .min(1)
          .max(128),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        FolderId: z
          .string()
          .regex(/[\w+-.@]+/)
          .min(1)
          .max(128),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        UserId: z
          .string()
          .regex(/[&\w+-.@]+/)
          .min(1)
          .max(256),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        UserId: z
          .string()
          .regex(/[&\w+-.@]+/)
          .min(1)
          .max(256),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        DocumentId: z
          .string()
          .regex(/[\w+-.@]+/)
          .min(1)
          .max(128),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        DocumentId: z
          .string()
          .regex(/[&\w+-.@]+/)
          .min(1)
          .max(256),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        FolderId: z
          .string()
          .regex(/[&\w+-.@]+/)
          .min(1)
          .max(256),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'query',
      z.object({
        type: z.enum(['USER', 'GROUP', 'INVITE', 'ANONYMOUS', 'ORGANIZATION']).exactOptional(),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        DocumentId: z
          .string()
          .regex(/[\w+-.@]+/)
          .min(1)
          .max(128),
      }),
    ),
    sValidator(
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
    sValidator(
      'query',
      z.object({ Limit: z.string().exactOptional(), Marker: z.string().exactOptional() }),
    ),
    sValidator(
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
    sValidator(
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
