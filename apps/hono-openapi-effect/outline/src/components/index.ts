import { resolver } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const PermissionSchema = Schema.Literals(['read', 'read_write']).annotate({
  identifier: 'Permission',
})

export type Permission = Schema.Schema.Type<typeof PermissionSchema>

export const TextEditModeSchema = Schema.Literals(['append', 'prepend', 'replace', 'patch'])
  .annotate({
    description:
      'The editing mode for text updates to a document. When set to `patch`, the `findText` parameter is required and the existing occurrence of `findText` will be replaced with the value of `text`.',
  })
  .annotate({ identifier: 'TextEditMode' })

export type TextEditMode = Schema.Schema.Type<typeof TextEditModeSchema>

export const UserRoleSchema = Schema.Literals(['admin', 'member', 'viewer', 'guest']).annotate({
  identifier: 'UserRole',
})

export type UserRole = Schema.Schema.Type<typeof UserRoleSchema>

type UserType = {
  id?: string
  name?: string
  avatarUrl?: string
  color?: string
  email?: string
  role?: Schema.Schema.Type<typeof UserRoleSchema>
  isSuspended?: boolean
  lastActiveAt?: string | null
  timezone?: string | null
  createdAt?: string
  updatedAt?: string
  deletedAt?: string | null
  invitedBy?: UserType
}

export const UserSchema: Schema.Codec<UserType, unknown> = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier for the object.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of this user, it is migrated from Slack or Google Workspace when the SSO connection is made but can be changed if necessary.',
      jsonSchemaExamples: ['Jane Doe'],
    }),
  ),
  avatarUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'The URL for the image associated with this user, it will be displayed in the application UI and email notifications.',
    }),
  ),
  color: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A color representing the user, used in the UI for avatars without an image.',
      readOnly: true,
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({
      description:
        'The email associated with this user, it is migrated from Slack or Google Workspace when the SSO connection is made but can be changed if necessary.',
      readOnly: true,
    }),
  ),
  role: Schema.optionalKey(UserRoleSchema),
  isSuspended: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this user has been suspended.',
      readOnly: true,
    }),
  ),
  lastActiveAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The last time this user made an API request, this value is updated at most every 5 minutes.',
      readOnly: true,
    }),
  ),
  timezone: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The timezone this user has registered.',
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time that this user first signed in or was invited as a guest.',
      readOnly: true,
    }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time that this user was last updated.',
      readOnly: true,
    }),
  ),
  deletedAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'The date and time that this user was deleted, if applicable.',
      readOnly: true,
    }),
  ),
  invitedBy: Schema.optionalKey(
    Schema.NullOr(Schema.suspend(() => UserSchema)).annotate({
      description:
        'The user that invited this user, if they were invited. Only included in responses to admin users.',
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'User' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const AccessRequestSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier for the object.',
      readOnly: true,
    }),
  ),
  documentId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Identifier for the document this request is for.',
    }),
  ),
  userId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Identifier for the user that made the request.',
    }),
  ),
  user: Schema.optionalKey(UserSchema),
  teamId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Identifier for the workspace the request belongs to.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['pending', 'approved', 'dismissed']).annotate({
      description: 'The current status of the access request.',
    }),
  ),
  responderId: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Identifier for the user that responded to the request, if any.',
    }),
  ),
  responder: Schema.optionalKey(UserSchema),
  respondedAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The date and time the request was responded to, if any.' }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time that this object was created', readOnly: true }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time that this object was last changed',
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'AccessRequest' })

export type AccessRequest = Schema.Schema.Type<typeof AccessRequestSchema>

export const AttachmentSchema = Schema.Struct({
  contentType: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['image/png'] })),
  size: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The size of the attachment in bytes. Returned as a string as the value may exceed the safe integer range.',
    }),
  ),
  name: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  documentId: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Identifier for the associated document, if any.',
    }),
  ),
  userId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Identifier for the user that created the attachment.',
    }),
  ),
}).annotate({ identifier: 'Attachment' })

export type Attachment = Schema.Schema.Type<typeof AttachmentSchema>

export const PaginationSchema = Schema.Struct({
  offset: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
  limit: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [25] })),
}).annotate({ identifier: 'Pagination' })

export type Pagination = Schema.Schema.Type<typeof PaginationSchema>

export const SortingSchema = Schema.Struct({
  sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['updatedAt'] })),
  direction: Schema.optionalKey(
    Schema.Literals(['ASC', 'DESC']).annotate({ jsonSchemaExamples: ['DESC'] }),
  ),
}).annotate({ identifier: 'Sorting' })

export type Sorting = Schema.Schema.Type<typeof SortingSchema>

type DocumentFilterType =
  | {
      field:
        | 'createdAt'
        | 'updatedAt'
        | 'publishedAt'
        | 'archivedAt'
        | 'title'
        | 'templateId'
        | 'collectionId'
        | 'createdById'
        | 'userId'
        | 'ownerIds'
        | 'documentId'
        | 'parentDocumentId'
      operator:
        | 'eq'
        | 'neq'
        | 'lt'
        | 'lte'
        | 'gt'
        | 'gte'
        | 'contains'
        | 'startsWith'
        | 'endsWith'
        | 'containsStrict'
        | 'startsWithStrict'
        | 'endsWithStrict'
        | 'in'
        | 'notIn'
        | 'isNull'
        | 'isNotNull'
      value?: { [key: string]: unknown }
    }
  | { operator: 'AND' | 'OR'; filters: readonly DocumentFilterType[] }

export const DocumentFilterSchema: Schema.Codec<DocumentFilterType, unknown> = Schema.Union([
  Schema.Struct({
    field: Schema.Literals([
      'createdAt',
      'updatedAt',
      'publishedAt',
      'archivedAt',
      'title',
      'templateId',
      'collectionId',
      'createdById',
      'userId',
      'ownerIds',
      'documentId',
      'parentDocumentId',
    ]).annotate({ description: 'Name of the document field to filter on.' }),
    operator: Schema.Literals([
      'eq',
      'neq',
      'lt',
      'lte',
      'gt',
      'gte',
      'contains',
      'startsWith',
      'endsWith',
      'containsStrict',
      'startsWithStrict',
      'endsWithStrict',
      'in',
      'notIn',
      'isNull',
      'isNotNull',
    ]).annotate({
      description:
        'Comparison operator to apply. Note that some fields only accept a subset of operators – for example `createdById`, `userId`, `ownerIds` and `documentId` only support `eq` and `in`.',
    }),
    value: Schema.optionalKey(
      Schema.Unknown.annotate({
        description:
          'Value to compare against. May be a string, number, boolean or array of these depending on the field and operator. Date fields accept an ISO 8601 date or an ISO 8601 duration (relative to now). Omit for `isNull` and `isNotNull`.',
      }),
    ),
  }).annotate({ description: 'A condition that compares a document field against a value.' }),
  Schema.Struct({
    operator: Schema.Literals(['AND', 'OR']),
    filters: Schema.Array(Schema.suspend(() => DocumentFilterSchema)),
  }).annotate({
    description:
      'A logical group that combines nested filters with an `AND` or `OR` operator. Groups may themselves contain further groups.',
  }),
])
  .annotate({
    description:
      'A single filter node, either a leaf condition matching a document field or a group combining nested filters with a logical operator.',
  })
  .annotate({ identifier: 'DocumentFilter' })

export type DocumentFilter = Schema.Schema.Type<typeof DocumentFilterSchema>

type DocumentsDeletedFilterType =
  | {
      field: 'deletedAt' | 'deletedById'
      operator: 'eq' | 'neq' | 'lt' | 'lte' | 'gt' | 'gte' | 'in' | 'notIn' | 'isNull' | 'isNotNull'
      value?: { [key: string]: unknown }
    }
  | { operator: 'AND' | 'OR'; filters: readonly DocumentsDeletedFilterType[] }

export const DocumentsDeletedFilterSchema: Schema.Codec<DocumentsDeletedFilterType, unknown> =
  Schema.Union([
    Schema.Struct({
      field: Schema.Literals(['deletedAt', 'deletedById']).annotate({
        description: 'Name of the field to filter on.',
      }),
      operator: Schema.Literals([
        'eq',
        'neq',
        'lt',
        'lte',
        'gt',
        'gte',
        'in',
        'notIn',
        'isNull',
        'isNotNull',
      ]).annotate({
        description: 'Comparison operator to apply. `deletedById` only supports `eq` and `in`.',
      }),
      value: Schema.optionalKey(
        Schema.Unknown.annotate({
          description:
            'Value to compare against. `deletedAt` accepts an ISO 8601 date or an ISO 8601 duration (relative to now); `deletedById` accepts a user UUID (or an array of UUIDs with `in`/`notIn`). Omit for `isNull` and `isNotNull`.',
        }),
      ),
    }).annotate({
      description: 'A condition that compares a deleted-document field against a value.',
    }),
    Schema.Struct({
      operator: Schema.Literals(['AND', 'OR']),
      filters: Schema.Array(Schema.suspend(() => DocumentsDeletedFilterSchema)),
    }).annotate({
      description:
        'A logical group that combines nested filters with an `AND` or `OR` operator. Groups may themselves contain further groups.',
    }),
  ])
    .annotate({
      description:
        'A single filter node for `/documents.deleted`, either a leaf condition matching a supported field or a group combining nested filters with a logical operator.',
    })
    .annotate({ identifier: 'DocumentsDeletedFilter' })

export type DocumentsDeletedFilter = Schema.Schema.Type<typeof DocumentsDeletedFilterSchema>

type CollectionFilterType =
  | {
      field: 'name' | 'createdAt' | 'updatedAt' | 'archivedAt' | 'createdById' | 'permission'
      operator:
        | 'eq'
        | 'neq'
        | 'lt'
        | 'lte'
        | 'gt'
        | 'gte'
        | 'contains'
        | 'startsWith'
        | 'endsWith'
        | 'containsStrict'
        | 'startsWithStrict'
        | 'endsWithStrict'
        | 'in'
        | 'notIn'
        | 'isNull'
        | 'isNotNull'
      value?: { [key: string]: unknown }
    }
  | { operator: 'AND' | 'OR'; filters: readonly CollectionFilterType[] }

export const CollectionFilterSchema: Schema.Codec<CollectionFilterType, unknown> = Schema.Union([
  Schema.Struct({
    field: Schema.Literals([
      'name',
      'createdAt',
      'updatedAt',
      'archivedAt',
      'createdById',
      'permission',
    ]).annotate({ description: 'Name of the collection field to filter on.' }),
    operator: Schema.Literals([
      'eq',
      'neq',
      'lt',
      'lte',
      'gt',
      'gte',
      'contains',
      'startsWith',
      'endsWith',
      'containsStrict',
      'startsWithStrict',
      'endsWithStrict',
      'in',
      'notIn',
      'isNull',
      'isNotNull',
    ]).annotate({
      description:
        'Comparison operator to apply. Note that some fields only accept a subset of operators – for example `permission` only supports `eq`, `neq`, `in`, `notIn`, `isNull` and `isNotNull`.',
    }),
    value: Schema.optionalKey(
      Schema.Unknown.annotate({
        description:
          'Value to compare against. May be a string, boolean or array of these depending on the field and operator. Date fields accept an ISO 8601 date or an ISO 8601 duration (relative to now). `permission` accepts a `Permission` enum value (or an array with `in`/`notIn`). Omit for `isNull` and `isNotNull`.',
      }),
    ),
  }).annotate({ description: 'A condition that compares a collection field against a value.' }),
  Schema.Struct({
    operator: Schema.Literals(['AND', 'OR']),
    filters: Schema.Array(Schema.suspend(() => CollectionFilterSchema)),
  }).annotate({
    description:
      'A logical group that combines nested filters with an `AND` or `OR` operator. Groups may themselves contain further groups.',
  }),
])
  .annotate({
    description:
      'A single filter node for `/collections.list`, either a leaf condition matching a collection field or a group combining nested filters with a logical operator.',
  })
  .annotate({ identifier: 'CollectionFilter' })

export type CollectionFilter = Schema.Schema.Type<typeof CollectionFilterSchema>

type UserFilterType =
  | {
      field:
        | 'id'
        | 'name'
        | 'email'
        | 'role'
        | 'createdAt'
        | 'updatedAt'
        | 'lastActiveAt'
        | 'suspendedAt'
      operator:
        | 'eq'
        | 'neq'
        | 'lt'
        | 'lte'
        | 'gt'
        | 'gte'
        | 'contains'
        | 'startsWith'
        | 'endsWith'
        | 'containsStrict'
        | 'startsWithStrict'
        | 'endsWithStrict'
        | 'in'
        | 'notIn'
        | 'isNull'
        | 'isNotNull'
      value?: { [key: string]: unknown }
    }
  | { operator: 'AND' | 'OR'; filters: readonly UserFilterType[] }

export const UserFilterSchema: Schema.Codec<UserFilterType, unknown> = Schema.Union([
  Schema.Struct({
    field: Schema.Literals([
      'id',
      'name',
      'email',
      'role',
      'createdAt',
      'updatedAt',
      'lastActiveAt',
      'suspendedAt',
    ]).annotate({ description: 'Name of the user field to filter on.' }),
    operator: Schema.Literals([
      'eq',
      'neq',
      'lt',
      'lte',
      'gt',
      'gte',
      'contains',
      'startsWith',
      'endsWith',
      'containsStrict',
      'startsWithStrict',
      'endsWithStrict',
      'in',
      'notIn',
      'isNull',
      'isNotNull',
    ]).annotate({
      description:
        'Comparison operator to apply. Note that some fields only accept a subset of operators – `id` and `role` only support `eq`, `neq`, `in` and `notIn`.',
    }),
    value: Schema.optionalKey(
      Schema.Unknown.annotate({
        description:
          'Value to compare against. May be a string, number, boolean or array of these depending on the field and operator. Date fields accept an ISO 8601 date or an ISO 8601 duration (relative to now). `role` accepts one of the values in `UserRole`. Omit for `isNull` and `isNotNull`.',
      }),
    ),
  }).annotate({ description: 'A condition that compares a user field against a value.' }),
  Schema.Struct({
    operator: Schema.Literals(['AND', 'OR']),
    filters: Schema.Array(Schema.suspend(() => UserFilterSchema)),
  }).annotate({
    description:
      'A logical group that combines nested filters with an `AND` or `OR` operator. Groups may themselves contain further groups.',
  }),
])
  .annotate({
    description:
      'A single filter node for `/users.list`, either a leaf condition matching a user field or a group combining nested filters with a logical operator.',
  })
  .annotate({ identifier: 'UserFilter' })

export type UserFilter = Schema.Schema.Type<typeof UserFilterSchema>

type NavigationNodeType = {
  id?: string
  title?: string
  url?: string
  children?: readonly NavigationNodeType[]
}

export const NavigationNodeSchema: Schema.Codec<NavigationNodeType, unknown> = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier for the document.',
    }),
  ),
  title: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
  children: Schema.optionalKey(Schema.Array(Schema.suspend(() => NavigationNodeSchema))),
}).annotate({ identifier: 'NavigationNode' })

export type NavigationNode = Schema.Schema.Type<typeof NavigationNodeSchema>

export const PlanSchema = Schema.Literals([
  'community',
  'standard',
  'business',
  'enterprise',
  'legacy',
])
  .annotate({ description: 'The subscription plan that a workspace is on.' })
  .annotate({ identifier: 'Plan' })

export type Plan = Schema.Schema.Type<typeof PlanSchema>

export const PlanFeatureSchema = Schema.Literals([
  'auditLog',
  'advancedSecurity',
  'guests',
  'groupSync',
  'premiumIntegrations',
  'apiKeyManagement',
  'contentManagement',
  'aiAnswers',
  'customDomain',
  'saml',
])
  .annotate({ description: 'A feature that may be entitled to a workspace based on its plan.' })
  .annotate({ identifier: 'PlanFeature' })

export type PlanFeature = Schema.Schema.Type<typeof PlanFeatureSchema>

export const TeamSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier for the object.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of this workspace, it is usually auto-generated when the first SSO connection is made but can be changed if necessary.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A short description of this workspace.',
    }),
  ),
  avatarUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'The URL for the image associated with this workspace, it will be displayed in the workspace switcher and in the top left of the knowledge base along with the name.',
    }),
  ),
  sharing: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this workspace has share links globally enabled. If this value is false then all sharing UI and APIs are disabled.',
    }),
  ),
  defaultCollectionId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'If set then the referenced collection is where users will be redirected to after signing in instead of the Home screen',
    }),
  ),
  defaultUserRole: Schema.optionalKey(UserRoleSchema),
  memberCollectionCreate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether members are allowed to create new collections. If false then only admins can create collections.',
    }),
  ),
  memberTeamCreate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether members are allowed to create new groups. If false then only admins can create groups.',
    }),
  ),
  documentEmbeds: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this workspace has embeds in documents globally enabled. It can be disabled to reduce potential data leakage to third parties.',
    }),
  ),
  inviteRequired: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether an invite is required to join this workspace, if false users may join with a linked SSO provider.',
    }),
  ),
  allowedDomains: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ description: 'A hostname that user emails are restricted to' }),
    ),
  ),
  guestSignin: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this workspace has guest signin enabled. Guests can signin with an email address and are not required to have a Google Workspace/Slack SSO account once invited.',
    }),
  ),
  subdomain: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Represents the subdomain at which this workspace's knowledge base can be accessed.",
    }),
  ),
  domain: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The custom domain configured for this workspace, if any.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        "The fully qualified URL at which this workspace's knowledge base can be accessed.",
      readOnly: true,
    }),
  ),
  passkeysEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether passkey authentication is enabled for this workspace.',
    }),
  ),
  preferences: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({ description: 'Workspace-level preference flags.' }),
  ),
  guidanceMCP: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Guidance text provided to MCP integrations.',
    }),
  ),
  plan: Schema.optionalKey(
    PlanSchema.annotate({
      description: 'The plan that this workspace is currently on.',
      readOnly: true,
    }),
  ),
  entitlements: Schema.optionalKey(
    Schema.Array(PlanFeatureSchema).annotate({
      description:
        'The set of plan-based features that this workspace is entitled to use, derived from its current plan.',
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'Team' })

export type Team = Schema.Schema.Type<typeof TeamSchema>

export const AuthSchema = Schema.Struct({
  user: Schema.optionalKey(UserSchema),
  team: Schema.optionalKey(TeamSchema),
}).annotate({ identifier: 'Auth' })

export type Auth = Schema.Schema.Type<typeof AuthSchema>

export const CollectionSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier for the object.',
      readOnly: true,
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The relative URL path at which the collection can be accessed.',
      readOnly: true,
    }),
  ),
  urlId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A short unique identifier that can be used to identify the collection instead of the UUID.',
      jsonSchemaExamples: ['hDYep1TPAM'],
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the collection.',
      jsonSchemaExamples: ['Human Resources'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A description of the collection, may contain markdown formatting',
      jsonSchemaExamples: [''],
    }),
  ),
  data: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description: 'The collection description as rich-text JSON, when available.',
    }),
  ),
  sort: Schema.optionalKey(
    Schema.Struct({
      field: Schema.optionalKey(Schema.String),
      direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
    }).annotate({
      description:
        'The sort of documents in the collection. Note that not all API responses respect this and it is left as a frontend concern to implement.',
    }),
  ),
  index: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The position of the collection in the sidebar',
      jsonSchemaExamples: ['P'],
    }),
  ),
  color: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'A color representing the collection, this is used to help make collections more identifiable in the UI. It should be in HEX format including the #',
      jsonSchemaExamples: ['#123123'],
    }),
  ),
  icon: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A string that represents an icon in the outline-icons package or an emoji',
    }),
  ),
  ownerId: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description:
        'The identifier of the user who owns this collection when it is a personal collection. This is `null` for regular shared collections.',
      readOnly: true,
    }),
  ),
  ownerIds: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
      description:
        'Identifiers of the users who own the collection. Owners are responsible for the collection and can manage its access. Collection owners also own every document in the collection. A collection can have at most 5 owners.',
    }),
  ),
  permission: Schema.optionalKey(PermissionSchema),
  templateManagement: Schema.optionalKey(PermissionSchema),
  sharing: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Whether public document sharing is enabled in this collection',
  }),
  commenting: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Whether commenting is enabled in this collection',
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time that this object was created', readOnly: true }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time that this object was last changed',
      readOnly: true,
    }),
  ),
  deletedAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The date and time that this object was deleted', readOnly: true }),
  ),
  archivedAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The date and time that this object was archived', readOnly: true }),
  ),
  archivedBy: Schema.optionalKey(UserSchema),
  deprecatedReason: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The reason the collection was archived or deleted, if one was provided.',
      readOnly: true,
    }),
  ),
  sourceMetadata: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        externalId: Schema.optionalKey(Schema.String),
        externalName: Schema.optionalKey(Schema.String),
        createdByName: Schema.optionalKey(Schema.String),
      }),
    ).annotate({
      description: 'Metadata about the external source this collection was imported from, if any.',
    }),
  ),
}).annotate({ identifier: 'Collection' })

export type Collection = Schema.Schema.Type<typeof CollectionSchema>

export const CommentSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier for the object.',
      readOnly: true,
    }),
  ),
  data: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'The editor data representing this comment.' }),
  ),
  documentId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Identifier for the document this is related to.',
    }),
  ),
  parentCommentId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Identifier for the comment this is a child of, if any.',
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time that this object was created', readOnly: true }),
  ),
  createdBy: Schema.optionalKey(UserSchema),
  createdById: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Identifier for the user who created this comment.',
      readOnly: true,
    }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time that this object was last changed',
      readOnly: true,
    }),
  ),
  resolvedAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'The date and time that this comment was resolved, if it has been.',
      readOnly: true,
    }),
  ),
  resolvedBy: Schema.optionalKey(Schema.NullOr(UserSchema)),
  resolvedById: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Identifier for the user who resolved this comment, if any.',
      readOnly: true,
    }),
  ),
  reactions: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({
      description: 'List of emoji reactions on this comment.',
      readOnly: true,
    }),
  ),
  anchorText: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The document text that the comment is anchored to, only included if includeAnchorText=true.',
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'Comment' })

export type Comment = Schema.Schema.Type<typeof CommentSchema>

export const DataAttributeDataTypeSchema = Schema.Literals(['string', 'number', 'boolean', 'list'])
  .annotate({ description: 'The data type of the attribute value.' })
  .annotate({ identifier: 'DataAttributeDataType' })

export type DataAttributeDataType = Schema.Schema.Type<typeof DataAttributeDataTypeSchema>

export const DataAttributeOptionsSchema = Schema.Struct({
  icon: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An icon representing the data attribute from the outline-icons package.',
    }),
  ),
  options: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        value: Schema.optionalKey(
          Schema.String.annotate({ description: 'The label/value of the option.' }),
        ),
        color: Schema.optionalKey(
          Schema.String.annotate({ description: 'Optional color for the option.' }),
        ),
      }),
    ).annotate({ description: 'Valid options for list data type.' }),
  ),
})
  .annotate({ description: 'Additional options for certain data attribute types.' })
  .annotate({ identifier: 'DataAttributeOptions' })

export type DataAttributeOptions = Schema.Schema.Type<typeof DataAttributeOptionsSchema>

export const DataAttributeSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier for the object.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of this data attribute.',
      jsonSchemaExamples: ['Status'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A description of the data attribute.',
      jsonSchemaExamples: ['The current status of the document.'],
    }),
  ),
  dataType: Schema.optionalKey(DataAttributeDataTypeSchema),
  options: Schema.optionalKey(DataAttributeOptionsSchema),
  pinned: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Whether this data attribute is pinned to the top of documents.',
  }),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time that this object was created', readOnly: true }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time that this object was last changed',
      readOnly: true,
    }),
  ),
  deletedAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The date and time that this object was deleted', readOnly: true }),
  ),
}).annotate({ identifier: 'DataAttribute' })

export type DataAttribute = Schema.Schema.Type<typeof DataAttributeSchema>

export const DocumentDataAttributeSchema = Schema.Struct({
  dataAttributeId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier for the associated data attribute.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Boolean, Schema.Number]).annotate({
      description: 'The value of the data attribute for this document.',
      jsonSchemaExamples: ['In Progress'],
    }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time that this object attribute was last changed',
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'DocumentDataAttribute' })

export type DocumentDataAttribute = Schema.Schema.Type<typeof DocumentDataAttributeSchema>

export const DocumentSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier for the object.',
      readOnly: true,
    }),
  ),
  collectionId: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Identifier for the associated collection.',
    }),
  ),
  parentDocumentId: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Identifier for the document this is a child of, if any.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The title of the document.',
      jsonSchemaExamples: ['Welcome to Acme Inc'],
    }),
  ),
  fullWidth: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this document should be displayed in a full-width view.',
    }),
  ),
  icon: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'An emoji or icon associated with the document.',
      jsonSchemaExamples: ['🎉'],
    }),
  ),
  color: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The color of the document icon in hex format.',
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The text content of the document, contains markdown formatting',
      jsonSchemaExamples: ['…'],
    }),
  ),
  data: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description:
        'The body of the document as a Prosemirror document, returned in place of text when requested.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A URL path to access the document. Deprecated – prefer the `path` field.',
      jsonSchemaDeprecated: true,
      readOnly: true,
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: 'A URL path to access the document.', readOnly: true }),
  ),
  urlId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A short unique ID that can be used to identify the document as an alternative to the UUID',
      jsonSchemaExamples: ['hDYep1TPAM'],
    }),
  ),
  collaboratorIds: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Identifiers of users who have edited the document.',
    }),
  ),
  ownerIds: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
      description:
        'Identifiers of the users who own the document. Owners are responsible for the document and can manage its access. A document can have at most 5 owners.',
    }),
  ),
  tasks: Schema.optionalKey(
    Schema.Struct({
      completed: Schema.optionalKey(Schema.Number),
      total: Schema.optionalKey(Schema.Number),
    }).annotate({ description: 'Task completion counts for the document.' }),
  ),
  templateId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier for the template this document was created from, if any',
    }),
  ),
  revision: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'A number that is auto incrementing with every revision of the document that is saved',
      readOnly: true,
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time that this object was created', readOnly: true }),
  ),
  createdBy: Schema.optionalKey(UserSchema),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time that this object was last changed',
      readOnly: true,
    }),
  ),
  updatedBy: Schema.optionalKey(UserSchema),
  publishedAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The date and time that this object was published', readOnly: true }),
  ),
  dataAttributes: Schema.optionalKey(Schema.NullOr(Schema.Array(DocumentDataAttributeSchema))),
  archivedAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The date and time that this object was archived', readOnly: true }),
  ),
  deletedAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The date and time that this object was deleted', readOnly: true }),
  ),
  deletedBy: Schema.optionalKey(
    Schema.NullOr(UserSchema).annotate({
      description: 'The user who deleted this document, if any. Only present on deleted documents.',
    }),
  ),
  deprecatedReason: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The reason the document was archived or deleted, if one was provided.',
      readOnly: true,
    }),
  ),
  preferences: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        headingPrefix: Schema.optionalKey(
          Schema.Literals(['none', 'numeric', 'alphanumeric', 'outline']).annotate({
            description: "Numbering style applied to the document's headings when rendered.",
          }),
        ),
      }),
    ).annotate({ description: 'Document-level display preferences.' }),
  ),
}).annotate({ identifier: 'Document' })

export type Document = Schema.Schema.Type<typeof DocumentSchema>

export const DocumentInsightSchema = Schema.Struct({
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'The UTC day the rollup represents. For weekly rollups this is the first day (Monday) of the week.',
    }),
  ),
  period: Schema.optionalKey(
    Schema.Literals(['day', 'week']).annotate({
      description:
        'The length of time the rollup covers. Daily rollups are stored for recent activity, older rollups are aggregated into weekly buckets.',
    }),
  ),
  viewCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of document views on this day.',
    }),
  ),
  viewerCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of unique viewers on this day.',
    }),
  ),
  commentCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total comments made on this day.',
    }),
  ),
  reactionCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total reactions added on this day.',
    }),
  ),
  revisionCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of document revisions on this day.',
    }),
  ),
  editorCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of unique editors on this day.',
    }),
  ),
})
  .annotate({
    description: 'A rollup of activity counts for a document over a daily or weekly period.',
  })
  .annotate({ identifier: 'DocumentInsight' })

export type DocumentInsight = Schema.Schema.Type<typeof DocumentInsightSchema>

export const EventSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier for the object.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['documents.create'], readOnly: true }),
  ),
  modelId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Identifier for the object this event is associated with when it is not one of document, collection, or user.',
      readOnly: true,
    }),
  ),
  userId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Identifier for the user associated with the event, if any.',
      readOnly: true,
    }),
  ),
  actorId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The user that performed the action.',
      readOnly: true,
    }),
  ),
  authType: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['api', 'app', 'mcp', 'oauth'])).annotate({
      description: 'The authentication method used to perform the action.',
      readOnly: true,
    }),
  ),
  actorIpAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ip address the action was performed from. This field is only returned when the `auditLog` boolean is true.',
      jsonSchemaExamples: ['60.169.88.100'],
      readOnly: true,
    }),
  ),
  collectionId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Identifier for the associated collection, if any',
      readOnly: true,
    }),
  ),
  documentId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Identifier for the associated document, if any',
      readOnly: true,
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time that this event was created', readOnly: true }),
  ),
  data: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Additional unstructured data associated with the event',
      jsonSchemaExamples: [{ name: 'Equipment list' }],
      readOnly: true,
    }),
  ),
  changes: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description:
        'The set of changes made by this event. This field is only returned when the `auditLog` boolean is true.',
      readOnly: true,
    }),
  ),
  actor: Schema.optionalKey(UserSchema),
}).annotate({ identifier: 'Event' })

export type Event = Schema.Schema.Type<typeof EventSchema>

export const ErrorSchema = Schema.Struct({
  ok: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  error: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.Number),
  data: Schema.optionalKey(Schema.Struct({})),
}).annotate({ identifier: 'Error' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const FileOperationSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier for the object.',
      readOnly: true,
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['import', 'export']).annotate({
      description: 'The type of file operation.',
      jsonSchemaExamples: ['export'],
      readOnly: true,
    }),
  ),
  format: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The file format of the resulting file.',
      jsonSchemaExamples: ['outline-markdown'],
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the file operation, derived from the collection name, document title, or file name.',
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['creating', 'uploading', 'complete', 'error', 'expired']).annotate({
      description: 'The state of the file operation.',
      jsonSchemaExamples: ['complete'],
      readOnly: true,
    }),
  ),
  error: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'An error message if the file operation failed.',
      readOnly: true,
    }),
  ),
  size: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The size of the resulting file in bytes. Returned as a string as the value may exceed the safe integer range.',
      jsonSchemaExamples: ['2048'],
      readOnly: true,
    }),
  ),
  collectionId: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description:
        'Identifier for the associated collection, if the file operation is scoped to a single collection.',
      readOnly: true,
    }),
  ),
  documentId: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description:
        'Identifier for the associated document, if the file operation is scoped to a single document.',
      readOnly: true,
    }),
  ),
  user: Schema.optionalKey(UserSchema),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time that this object was created', readOnly: true }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time that this object was last changed',
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'FileOperation' })

export type FileOperation = Schema.Schema.Type<typeof FileOperationSchema>

export const GroupSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier for the object.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of this group.',
      jsonSchemaExamples: ['Engineering'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'A short description of this group.' }),
  ),
  icon: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'An icon or emoji to use as the group icon.',
    }),
  ),
  color: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isPattern(/^#[0-9A-Fa-f]{6}$/))).annotate({
      description: 'The color of the group icon in hex format.',
    }),
  ),
  externalId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'An identifier for this group in an external system, if linked.',
    }),
  ),
  disableMentions: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether mentioning this group is disabled.' }),
  ),
  externalGroup: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description: 'Details of the linked external group, if any.',
    }),
  ),
  memberCount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The number of users that are members of the group',
      jsonSchemaExamples: [11],
      readOnly: true,
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time that this object was created', readOnly: true }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time that this object was last changed',
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'Group' })

export type Group = Schema.Schema.Type<typeof GroupSchema>

export const OAuthClientSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier for the object.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of this OAuth client.',
      jsonSchemaExamples: ['Acme Inc'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A short description of this OAuth client.',
      jsonSchemaExamples: ["Integrate Acme Inc's services into Outline."],
    }),
  ),
  developerName: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The name of the developer who created this OAuth client.',
      jsonSchemaExamples: ['Acme Inc'],
    }),
  ),
  developerUrl: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The URL of the developer who created this OAuth client.',
      jsonSchemaExamples: ['https://example.com'],
    }),
  ),
  avatarUrl: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A URL pointing to an image representing the OAuth client.',
    }),
  ),
  clientId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The client ID for the OAuth client.',
      jsonSchemaExamples: ['2bquf8avrpdv31par42a'],
      readOnly: true,
    }),
  ),
  clientSecret: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The client secret for the OAuth client. Only returned when the request is authenticated with a credential whose scope permits managing OAuth clients.',
      jsonSchemaExamples: ['ol_sk_rapdv31...'],
      readOnly: true,
    }),
  ),
  clientType: Schema.optionalKey(
    Schema.Literals(['public', 'confidential']).annotate({
      description: 'The type of the OAuth client.',
      readOnly: true,
    }),
  ),
  redirectUris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The redirect URIs for the OAuth client.',
      jsonSchemaExamples: [['https://example.com/callback']],
    }),
  ),
  published: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the OAuth client is available to other workspaces.',
      jsonSchemaExamples: [true],
    }),
  ),
  lastActiveAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'Date and time when this OAuth client was last used.',
      readOnly: true,
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date and time when this OAuth client was created', readOnly: true }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date and time when this OAuth client was updated', readOnly: true }),
  ),
}).annotate({ identifier: 'OAuthClient' })

export type OAuthClient = Schema.Schema.Type<typeof OAuthClientSchema>

export const OAuthAuthenticationSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier for the object.',
      readOnly: true,
    }),
  ),
  oauthClientId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Identifier for the associated OAuthClient.',
      readOnly: true,
    }),
  ),
  oauthClient: Schema.optionalKey(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      description: Schema.optionalKey(Schema.NullOr(Schema.String)),
      developerName: Schema.optionalKey(Schema.NullOr(Schema.String)),
      developerUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
      avatarUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
      clientId: Schema.optionalKey(Schema.String),
      published: Schema.optionalKey(Schema.Boolean),
    }).annotate({
      description: 'A reduced, public representation of the associated OAuth client.',
      readOnly: true,
    }),
  ),
  userId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Identifier for the associated User.',
      readOnly: true,
    }),
  ),
  scope: Schema.optionalKey(Schema.Array(Schema.String)),
  lastActiveAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Date and time when this authentication was last used',
      readOnly: true,
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Date and time when this authentication was created',
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'OAuthAuthentication' })

export type OAuthAuthentication = Schema.Schema.Type<typeof OAuthAuthenticationSchema>

export const RevisionSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier for the object.',
      readOnly: true,
    }),
  ),
  documentId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Identifier for the associated document.',
      readOnly: true,
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Title of the document.', readOnly: true }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The name of the revision, if any.',
      readOnly: true,
    }),
  ),
  icon: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'An emoji or icon associated with the revision.',
      readOnly: true,
    }),
  ),
  color: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The color of the revision icon in hex format.',
      readOnly: true,
    }),
  ),
  collaborators: Schema.optionalKey(Schema.Array(UserSchema)),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date and time when this revision was created', readOnly: true }),
  ),
  createdBy: Schema.optionalKey(UserSchema),
  createdById: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Identifier for the user who created this revision.',
      readOnly: true,
    }),
  ),
  deletedAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'Date and time when this revision was deleted, if applicable.',
      readOnly: true,
    }),
  ),
  sourceMetadata: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        authType: Schema.optionalKey(
          Schema.NullOr(Schema.Literals(['api', 'app', 'mcp', 'oauth'])).annotate({
            description: 'The authentication method used to create the revision.',
            readOnly: true,
          }),
        ),
      }),
    ).annotate({
      description: 'Metadata about how the revision was created, if any.',
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'Revision' })

export type Revision = Schema.Schema.Type<typeof RevisionSchema>

export const RevisionDetailSchema = (() => {
  const M0 = RevisionSchema
  const M1 = Schema.Struct({
    data: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description: 'The body of the revision as a Prosemirror document.',
        readOnly: true,
      }),
    ),
    text: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Body of the document, may contain markdown formatting',
        readOnly: true,
      }),
    ),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({ identifier: 'RevisionDetail' })

export type RevisionDetail = Schema.Schema.Type<typeof RevisionDetailSchema>

export const ShareSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier for the object.',
      readOnly: true,
    }),
  ),
  documentTitle: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Title of the shared document.',
      jsonSchemaExamples: ['React best practices'],
      readOnly: true,
    }),
  ),
  documentUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'URL of the original document.',
      readOnly: true,
    }),
  ),
  sourceTitle: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Title of the shared document or collection.',
      readOnly: true,
    }),
  ),
  sourcePath: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Path of the shared document or collection.',
      readOnly: true,
    }),
  ),
  documentId: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Identifier of the shared document, if any.',
      readOnly: true,
    }),
  ),
  collectionId: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Identifier of the shared collection, if any.',
      readOnly: true,
    }),
  ),
  urlId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Short URL identifier for the share, if set.',
      readOnly: true,
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'URL of the publicly shared document.',
      readOnly: true,
    }),
  ),
  domain: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Custom domain the share is served on, if any.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({
      description:
        'Override title displayed on the publicly shared page. If not set the source document or collection title is used.',
    }),
  ),
  iconUrl: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => URL.canParse(input)),
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ).annotate({
      description:
        'URL of an icon displayed on the publicly shared page, overriding the workspace branding.',
    }),
  ),
  published: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true the share can be loaded without a user account.',
      jsonSchemaExamples: [false],
    }),
  ),
  includeChildDocuments: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If to also give permission to view documents nested beneath this one.',
      jsonSchemaExamples: [true],
    }),
  ),
  allowSubscriptions: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether visitors to the public share can subscribe to receive email notifications when the document is updated. Requires SMTP to be configured on the workspace.',
      jsonSchemaExamples: [true],
    }),
  ),
  allowIndexing: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the shared page may be indexed by search engines.',
    }),
  ),
  showLastUpdated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to show the last-updated time on the shared page.',
    }),
  ),
  showTOC: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to show a table of contents on the shared page.',
    }),
  ),
  expiresAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'Date and time when the share link expires and can no longer be used to access the document. When `null` the share does not expire.',
    }),
  ),
  views: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The number of times the shared page has been viewed.',
      readOnly: true,
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date and time when this share was created', readOnly: true }),
  ),
  createdBy: Schema.optionalKey(
    Schema.NullOr(UserSchema).annotate({
      description:
        'The user that created the share. Only returned to viewers with access to read the share; omitted from responses to unauthenticated viewers of a published share, and when the creating user has been deleted.',
      readOnly: true,
    }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date and time when this share was edited', readOnly: true }),
  ),
  lastAccessedAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'Date and time when this share was last viewed. Only returned to workspace admins.',
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'Share' })

export type Share = Schema.Schema.Type<typeof ShareSchema>

export const StarSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier for the object.',
      readOnly: true,
    }),
  ),
  index: Schema.optionalKey(
    Schema.String.annotate({ description: 'Index of the star in the list of stars.' }),
  ),
  documentId: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Unique identifier for the starred document.',
      readOnly: true,
    }),
  ),
  collectionId: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Unique identifier for the starred collection.',
      readOnly: true,
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date and time when this star was created', readOnly: true }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date and time when this star was last changed', readOnly: true }),
  ),
}).annotate({ identifier: 'Star' })

export type Star = Schema.Schema.Type<typeof StarSchema>

export const InviteSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The full name of the user being invited' }),
  ),
  email: Schema.optionalKey(Schema.String.annotate({ description: 'The email address to invite' })),
  role: Schema.optionalKey(UserRoleSchema),
}).annotate({ identifier: 'Invite' })

export type Invite = Schema.Schema.Type<typeof InviteSchema>

export const CollectionStatusSchema = Schema.Literal('archived').annotate({
  identifier: 'CollectionStatus',
})

export type CollectionStatus = Schema.Schema.Type<typeof CollectionStatusSchema>

export const MembershipSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier for the object.', readOnly: true }),
  ),
  userId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Identifier for the associated user.',
      readOnly: true,
    }),
  ),
  documentId: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Identifier for the associated document, if any.',
      readOnly: true,
    }),
  ),
  collectionId: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Identifier for the associated collection, if any.',
      readOnly: true,
    }),
  ),
  permission: Schema.optionalKey(PermissionSchema),
  createdById: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Identifier for the user who created this membership.',
      readOnly: true,
    }),
  ),
  sourceId: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Identifier for the membership this one was inherited from, if any.',
      readOnly: true,
    }),
  ),
  index: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: "The position of the collection in the user's sidebar.",
    }),
  ),
}).annotate({ identifier: 'Membership' })

export type Membership = Schema.Schema.Type<typeof MembershipSchema>

export const SearchResultSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  query: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The user-provided search query',
      jsonSchemaExamples: ['What is our hiring policy?'],
      readOnly: true,
    }),
  ),
  answer: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An answer to the query, if possible',
      jsonSchemaExamples: ['Our hiring policy can be summarized as…'],
      readOnly: true,
    }),
  ),
  source: Schema.optionalKey(
    Schema.Literals(['api', 'app', 'mcp']).annotate({
      description: 'The source of the query',
      jsonSchemaExamples: ['app'],
      readOnly: true,
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time that this object was created', readOnly: true }),
  ),
}).annotate({ identifier: 'SearchResult' })

export type SearchResult = Schema.Schema.Type<typeof SearchResultSchema>

export const AbilitySchema = Schema.Union([Schema.Array(Schema.String), Schema.Boolean])
  .annotate({ description: 'A single permission granted by a policy', jsonSchemaExamples: [true] })
  .annotate({ identifier: 'Ability' })

export type Ability = Schema.Schema.Type<typeof AbilitySchema>

export const PolicySchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier for the object this policy references.',
      readOnly: true,
    }),
  ),
  abilities: Schema.optionalKey(
    Schema.Record(Schema.String, AbilitySchema).annotate({
      description:
        "The abilities that are allowed by this policy, if an array is returned then the individual ID's in the array represent the memberships that grant the ability.",
      jsonSchemaExamples: [{ read: true, update: true, delete: false }],
    }),
  ),
}).annotate({ identifier: 'Policy' })

export type Policy = Schema.Schema.Type<typeof PolicySchema>

export const GroupMembershipSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier for the object.', readOnly: true }),
  ),
  groupId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Identifier for the associated group.',
      readOnly: true,
    }),
  ),
  documentId: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Identifier for the associated document, if any.',
      readOnly: true,
    }),
  ),
  collectionId: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Identifier for the associated collection, if any.',
      readOnly: true,
    }),
  ),
  permission: Schema.optionalKey(PermissionSchema),
  createdById: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Identifier for the user who created this membership.',
      readOnly: true,
    }),
  ),
  createdBy: Schema.optionalKey(UserSchema),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time that this membership was created.',
      readOnly: true,
    }),
  ),
  sourceId: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Identifier for the membership this one was inherited from, if any.',
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'GroupMembership' })

export type GroupMembership = Schema.Schema.Type<typeof GroupMembershipSchema>

export const CollectionGroupMembershipSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier for the object.', readOnly: true }),
  ),
  groupId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Identifier for the associated group.',
      readOnly: true,
    }),
  ),
  documentId: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Identifier for the associated document, if any.',
      readOnly: true,
    }),
  ),
  collectionId: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Identifier for the associated collection, if any.',
      readOnly: true,
    }),
  ),
  permission: Schema.optionalKey(PermissionSchema),
  sourceId: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Identifier for the membership this one was inherited from, if any.',
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'CollectionGroupMembership' })

export type CollectionGroupMembership = Schema.Schema.Type<typeof CollectionGroupMembershipSchema>

export const TemplateSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier for the object.',
      readOnly: true,
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A URL path to access the template. Deprecated – prefer the `path` field.',
      jsonSchemaDeprecated: true,
      readOnly: true,
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: 'A URL path to access the template.', readOnly: true }),
  ),
  urlId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A short unique identifier for the template used in URLs.',
      readOnly: true,
    }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'The title of the template.' })),
  data: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'The body of the template as a Prosemirror document.',
    }),
  ),
  icon: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'An emoji to use as the template icon.' }),
  ),
  color: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The color of the template icon in hex format.',
    }),
  ),
  fullWidth: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the template should be displayed full width.',
    }),
  ),
  collectionId: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Identifier for the associated collection, if any.',
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time that the template was created.', readOnly: true }),
  ),
  createdBy: Schema.optionalKey(UserSchema),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time that the template was last changed.',
      readOnly: true,
    }),
  ),
  updatedBy: Schema.optionalKey(UserSchema),
  deletedAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The date and time that the template was deleted.', readOnly: true }),
  ),
  publishedAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'The date and time that the template was published.',
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'Template' })

export type Template = Schema.Schema.Type<typeof TemplateSchema>

export const WebhookSubscriptionSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier for the webhook subscription.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description: 'The descriptive name of the webhook subscription.',
      jsonSchemaExamples: ['Production webhook'],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({
      description: 'The URL that receives webhook requests.',
      jsonSchemaExamples: ['https://example.com/webhooks/outline'],
    }),
  ),
  secret: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The optional secret used to sign webhook requests.',
      jsonSchemaExamples: ['ol_whs_1234567890abcdef'],
    }),
  ),
  events: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Event names or namespaces that trigger the webhook. `*` subscribes to all events.',
      jsonSchemaExamples: [['documents.create', 'documents.update']],
    }),
  ),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the webhook subscription is enabled.',
      readOnly: true,
    }),
  ),
  createdBy: Schema.optionalKey(
    UserSchema.annotate({
      description: 'The user who created the webhook subscription, if available.',
      readOnly: true,
    }),
  ),
  createdById: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Identifier for the user who created the webhook subscription.',
      readOnly: true,
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time that the webhook subscription was created.',
      readOnly: true,
    }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time that the webhook subscription was last changed.',
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'WebhookSubscription' })

export type WebhookSubscription = Schema.Schema.Type<typeof WebhookSubscriptionSchema>

export const ViewSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier for the object.', readOnly: true }),
  ),
  documentId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Identifier for the associated document.',
      readOnly: true,
    }),
  ),
  firstViewedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When the document was first viewed by the user', readOnly: true }),
  ),
  lastViewedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When the document was last viewed by the user', readOnly: true }),
  ),
  count: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The number of times the user has viewed the document.',
      jsonSchemaExamples: [22],
      readOnly: true,
    }),
  ),
  userId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Identifier of the user who viewed the document.',
      readOnly: true,
    }),
  ),
  user: Schema.optionalKey(UserSchema),
}).annotate({ identifier: 'View' })

export type View = Schema.Schema.Type<typeof ViewSchema>

export const ApiKeySchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier for the object.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'A user provided name for the API key.' }),
  ),
  scope: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description:
        'An optional list of scopes that restrict which endpoints the key can access. When `null` the key has access to all endpoints available to the user.',
    }),
  ),
  last4: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The last four characters of the key, used to help identify it.',
      readOnly: true,
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The full secret value of the key. Only returned once, in the response to `apiKeys.create`.',
      readOnly: true,
    }),
  ),
  expiresAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Date and time when this key expires, if ever.' }),
  ),
  lastActiveAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Date and time when this key was last used.', readOnly: true }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date and time when this key was created.', readOnly: true }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date and time when this key was last updated.', readOnly: true }),
  ),
}).annotate({ identifier: 'ApiKey' })

export type ApiKey = Schema.Schema.Type<typeof ApiKeySchema>

export const PinSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier for the object.',
      readOnly: true,
    }),
  ),
  documentId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Identifier for the pinned document.',
    }),
  ),
  collectionId: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description:
        'Identifier for the collection the document is pinned to. When `null` the document is pinned to the home screen.',
    }),
  ),
  index: Schema.optionalKey(
    Schema.String.annotate({ description: 'The position of the pin, used for ordering.' }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date and time when this pin was created.', readOnly: true }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date and time when this pin was last updated.', readOnly: true }),
  ),
}).annotate({ identifier: 'Pin' })

export type Pin = Schema.Schema.Type<typeof PinSchema>

export const SubscriptionSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier for the object.',
      readOnly: true,
    }),
  ),
  userId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Identifier for the subscribed user.',
      readOnly: true,
    }),
  ),
  documentId: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Identifier for the subscribed document, if any.',
    }),
  ),
  collectionId: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Identifier for the subscribed collection, if any.',
    }),
  ),
  event: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of event that is subscribed to.',
      jsonSchemaExamples: ['documents'],
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Date and time when this subscription was created.',
      readOnly: true,
    }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Date and time when this subscription was last updated.',
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'Subscription' })

export type Subscription = Schema.Schema.Type<typeof SubscriptionSchema>

export const NotificationSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier for the object.',
      readOnly: true,
    }),
  ),
  event: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of event that triggered the notification.' }),
  ),
  userId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Identifier for the user the notification belongs to.',
      readOnly: true,
    }),
  ),
  actorId: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Identifier for the user that triggered the notification, if any.',
    }),
  ),
  actor: Schema.optionalKey(UserSchema),
  documentId: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Identifier for the associated document, if any.',
    }),
  ),
  collectionId: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Identifier for the associated collection, if any.',
    }),
  ),
  commentId: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Identifier for the associated comment, if any.',
    }),
  ),
  revisionId: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Identifier for the associated revision, if any.',
    }),
  ),
  fileOperationId: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Identifier for the associated file operation, such as an export, if any.',
    }),
  ),
  fileOperation: Schema.optionalKey(FileOperationSchema),
  viewedAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'Date and time the notification was marked as viewed, if it has been.',
    }),
  ),
  archivedAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Date and time the notification was archived, if it has been.' }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Date and time when this notification was created.',
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'Notification' })

export type Notification = Schema.Schema.Type<typeof NotificationSchema>

export const ReactionSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier for the object.',
      readOnly: true,
    }),
  ),
  emoji: Schema.optionalKey(
    Schema.String.annotate({ description: 'The native emoji that was reacted with.' }),
  ),
  commentId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Identifier for the comment this reaction belongs to.',
      readOnly: true,
    }),
  ),
  userId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Identifier for the user that added the reaction.',
      readOnly: true,
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date and time when this reaction was created.', readOnly: true }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Date and time when this reaction was last updated.',
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'Reaction' })

export type Reaction = Schema.Schema.Type<typeof ReactionSchema>

export const RetryAfterHeaderSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt())),
)
export const RateLimitLimitHeaderSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt())),
)
export const RateLimitRemainingHeaderSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt())),
)
export const RateLimitResetHeaderSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }
export const OAuth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.getoutline.com/oauth/authorize',
      tokenUrl: 'https://app.getoutline.com/oauth/token',
      refreshUrl: 'https://app.getoutline.com/oauth/token',
      scopes: { read: 'Read access', write: 'Write access' },
    },
  },
}

export const NotFoundResponse = {
  description: 'The specified resource was not found.',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
}
export const ValidationResponse = {
  description: 'The request failed one or more validations.',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
}
export const UnauthorizedResponse = {
  description: 'The current API key is not authorized to perform this action.',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
}
export const UnauthenticatedResponse = {
  description: 'The API key is missing or otherwise invalid.',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
}
export const RateLimitedResponse = {
  description: 'The request was rate limited.',
  headers: {
    'Retry-After': { $ref: '#/components/headers/Retry-After' },
    'RateLimit-Limit': { $ref: '#/components/headers/RateLimit-Limit' },
    'RateLimit-Remaining': { $ref: '#/components/headers/RateLimit-Remaining' },
    'RateLimit-Reset': { $ref: '#/components/headers/RateLimit-Reset' },
  },
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            ok: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
            error: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['rate_limit_exceeded'] }),
            ),
            status: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [429] })),
          }),
        ),
      ),
    },
  },
}
