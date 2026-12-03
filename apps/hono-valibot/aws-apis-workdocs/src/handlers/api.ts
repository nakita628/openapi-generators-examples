import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      v.object({
        UserId: v.pipe(v.string(), v.regex(/[&\w+-.@]+/), v.minCodePoints(1), v.maxCodePoints(256)),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      v.object({
        UserId: v.pipe(v.string(), v.regex(/[&\w+-.@]+/), v.minCodePoints(1), v.maxCodePoints(256)),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'query',
      v.object({
        deletePriorVersions: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      v.object({
        UserId: v.pipe(v.string(), v.regex(/[&\w+-.@]+/), v.minCodePoints(1), v.maxCodePoints(256)),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      v.object({
        UserId: v.pipe(v.string(), v.regex(/[&\w+-.@]+/), v.minCodePoints(1), v.maxCodePoints(256)),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'query',
      v.partial(
        v.object({ type: v.picklist(['USER', 'GROUP', 'INVITE', 'ANONYMOUS', 'ORGANIZATION']) }),
      ),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('query', v.partial(v.object({ Limit: v.string(), Marker: v.string() }))),
    sValidator(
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
    sValidator(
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
