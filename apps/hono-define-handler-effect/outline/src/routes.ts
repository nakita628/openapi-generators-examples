import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const PermissionSchema = Schema.Literals(['read', 'read_write'])

export type Permission = Schema.Schema.Type<typeof PermissionSchema>

export const TextEditModeSchema = Schema.Literals([
  'append',
  'prepend',
  'replace',
  'patch',
]).annotate({
  description:
    'The editing mode for text updates to a document. When set to `patch`, the `findText` parameter is required and the existing occurrence of `findText` will be replaced with the value of `text`.',
})

export type TextEditMode = Schema.Schema.Type<typeof TextEditModeSchema>

export const UserRoleSchema = Schema.Literals(['admin', 'member', 'viewer', 'guest'])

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
})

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
})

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
})

export type Attachment = Schema.Schema.Type<typeof AttachmentSchema>

export const PaginationSchema = Schema.Struct({
  offset: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
  limit: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [25] })),
})

export type Pagination = Schema.Schema.Type<typeof PaginationSchema>

export const SortingSchema = Schema.Struct({
  sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['updatedAt'] })),
  direction: Schema.optionalKey(
    Schema.Literals(['ASC', 'DESC']).annotate({ jsonSchemaExamples: ['DESC'] }),
  ),
})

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
]).annotate({
  description:
    'A single filter node, either a leaf condition matching a document field or a group combining nested filters with a logical operator.',
})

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
  ]).annotate({
    description:
      'A single filter node for `/documents.deleted`, either a leaf condition matching a supported field or a group combining nested filters with a logical operator.',
  })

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
]).annotate({
  description:
    'A single filter node for `/collections.list`, either a leaf condition matching a collection field or a group combining nested filters with a logical operator.',
})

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
]).annotate({
  description:
    'A single filter node for `/users.list`, either a leaf condition matching a user field or a group combining nested filters with a logical operator.',
})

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
})

export type NavigationNode = Schema.Schema.Type<typeof NavigationNodeSchema>

export const PlanSchema = Schema.Literals([
  'community',
  'standard',
  'business',
  'enterprise',
  'legacy',
]).annotate({ description: 'The subscription plan that a workspace is on.' })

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
]).annotate({ description: 'A feature that may be entitled to a workspace based on its plan.' })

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
})

export type Team = Schema.Schema.Type<typeof TeamSchema>

export const AuthSchema = Schema.Struct({
  user: Schema.optionalKey(UserSchema),
  team: Schema.optionalKey(TeamSchema),
})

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
})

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
})

export type Comment = Schema.Schema.Type<typeof CommentSchema>

export const DataAttributeDataTypeSchema = Schema.Literals([
  'string',
  'number',
  'boolean',
  'list',
]).annotate({ description: 'The data type of the attribute value.' })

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
}).annotate({ description: 'Additional options for certain data attribute types.' })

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
})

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
})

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
})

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
}).annotate({
  description: 'A rollup of activity counts for a document over a daily or weekly period.',
})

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
})

export type Event = Schema.Schema.Type<typeof EventSchema>

export const ErrorSchema = Schema.Struct({
  ok: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  error: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.Number),
  data: Schema.optionalKey(Schema.Struct({})),
})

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
})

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
})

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
})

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
})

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
})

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
})()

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
})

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
})

export type Star = Schema.Schema.Type<typeof StarSchema>

export const InviteSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The full name of the user being invited' }),
  ),
  email: Schema.optionalKey(Schema.String.annotate({ description: 'The email address to invite' })),
  role: Schema.optionalKey(UserRoleSchema),
})

export type Invite = Schema.Schema.Type<typeof InviteSchema>

export const CollectionStatusSchema = Schema.Literal('archived')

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
})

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
})

export type SearchResult = Schema.Schema.Type<typeof SearchResultSchema>

export const AbilitySchema = Schema.Union([Schema.Array(Schema.String), Schema.Boolean]).annotate({
  description: 'A single permission granted by a policy',
  jsonSchemaExamples: [true],
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

export type Reaction = Schema.Schema.Type<typeof ReactionSchema>

export const RetryAfterHeaderSchema = Schema.Number.check(Schema.isInt())
export const RateLimitLimitHeaderSchema = Schema.Number.check(Schema.isInt())
export const RateLimitRemainingHeaderSchema = Schema.Number.check(Schema.isInt())
export const RateLimitResetHeaderSchema = Schema.String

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
  content: { 'application/json': { schema: ErrorSchema } },
}
export const ValidationResponse = {
  description: 'The request failed one or more validations.',
  content: { 'application/json': { schema: ErrorSchema } },
}
export const UnauthorizedResponse = {
  description: 'The current API key is not authorized to perform this action.',
  content: { 'application/json': { schema: ErrorSchema } },
}
export const UnauthenticatedResponse = {
  description: 'The API key is missing or otherwise invalid.',
  content: { 'application/json': { schema: ErrorSchema } },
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
      schema: Schema.Struct({
        ok: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        error: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['rate_limit_exceeded'] }),
        ),
        status: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [429] })),
      }),
    },
  },
}

export const postAccessRequestsCreateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      documentId: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Identifier for the document to request access to.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(AccessRequestSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postAccessRequestsInfoHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique identifier for the access request.',
        }),
      ),
      documentId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description:
            'Identifier for the document to find a pending request for the current user.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(AccessRequestSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postAccessRequestsApproveHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Unique identifier for the access request.',
      }),
      permission: Schema.Literals(['read', 'read_write', 'admin'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('read')))
        .annotate({ description: 'The permission to grant the requesting user.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(AccessRequestSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postAccessRequestsDismissHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Unique identifier for the access request.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(AccessRequestSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postApiKeysCreateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({ description: 'A name to identify the API key.' }),
      expiresAt: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'An optional date and time when the key should expire.' }),
      ),
      scope: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'An optional list of scopes to restrict which endpoints the key can access.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ApiKeySchema) })),
})

export const postApiKeysListHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = PaginationSchema
      const M1 = SortingSchema
      const M2 = Schema.Struct({
        userId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Filter to keys belonging to this user (admin only).',
          }),
        ),
        query: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Filter to keys whose name matches this search term.',
          }),
        ),
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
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
    })(),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(ApiKeySchema)),
      pagination: Schema.optionalKey(PaginationSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postApiKeysDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Unique identifier for the API key.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
    }),
  ),
})

export const postAttachmentsCreateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({
        description: 'Name of the file attachment.',
        jsonSchemaExamples: ['image.png'],
      }),
      documentId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Identifier for the associated document, if any.',
        }),
      ),
      contentType: Schema.String.annotate({
        description: 'MIME type of the file attachment.',
        jsonSchemaExamples: ['image/png'],
      }),
      size: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'Size of the file attachment in bytes.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Struct({
          maxUploadSize: Schema.optionalKey(Schema.Number),
          mode: Schema.optionalKey(
            Schema.Literals(['post', 'put']).annotate({
              description:
                'Indicates which presigned upload method the server is configured to use. When `post`, the client should perform a multipart form POST using `uploadUrl` and `form`. When `put`, the client should perform a PUT request to `url` with the supplied `headers`.',
            }),
          ),
          uploadUrl: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                'Present when `mode` is `post`. The endpoint to POST a multipart form upload to.',
            }),
          ),
          form: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Present when `mode` is `post`. The form fields to include in the multipart upload, including signed credentials.',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                'Present when `mode` is `put`. The presigned URL to PUT the file contents to.',
            }),
          ),
          headers: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Present when `mode` is `put`. The HTTP headers that must be sent with the PUT request.',
            }),
          ),
          attachment: Schema.optionalKey(AttachmentSchema),
        }),
      ),
    }),
  ),
})

export const postAttachmentsRedirectHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Unique identifier for the attachment.',
      }),
    }),
  ),
})

export const postAttachmentsDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Unique identifier for the attachment.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
    }),
  ),
})

export const postAttachmentsListHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = PaginationSchema
      const M1 = SortingSchema
      const M2 = Schema.Struct({
        documentId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Filter to attachments associated with this document.',
          }),
        ),
        userId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Filter to attachments uploaded by this user.',
          }),
        ),
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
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
    })(),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(AttachmentSchema)),
      pagination: Schema.optionalKey(PaginationSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postAttachmentsCreateFromUrlHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The remote URL to fetch the file from.',
      }),
      documentId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Identifier for the associated document, if any.',
        }),
      ),
      id: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'An optional client-generated identifier for the attachment.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(AttachmentSchema) }),
  ),
})

export const postAuthInfoHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(AuthSchema) })),
})

export const postAuthConfigHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Acme Inc'] })),
          hostname: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['acme-inc.getoutline.com'] }),
          ),
          services: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['slack'] })),
                name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Slack'] })),
                authUrl: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['https://acme-inc.getoutline.com/auth/slack'],
                  }),
                ),
              }),
            ),
          ),
        }),
      ),
    }),
  ),
})

export const postAuthDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
    }),
  ),
})

export const postCollectionsInfoHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Unique identifier for the collection.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(CollectionSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postCollectionsDocumentsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Unique identifier for the collection.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(NavigationNodeSchema).annotate({ jsonSchemaExamples: [[]] }),
      ),
    }),
  ),
})

export const postCollectionsListHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = PaginationSchema
      const M1 = SortingSchema
      const M2 = Schema.Struct({
        filters: Schema.optionalKey(
          Schema.Array(CollectionFilterSchema).annotate({
            description:
              'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `query` or `statusFilter` parameters.',
          }),
        ),
        query: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'If set, will filter the results by collection name. Deprecated – prefer the `filters` parameter.',
            jsonSchemaDeprecated: true,
          }),
        ),
        statusFilter: Schema.optionalKey(
          Schema.Array(CollectionStatusSchema).annotate({
            description:
              'An optional array of statuses to filter by. Deprecated – prefer the `filters` parameter.',
            jsonSchemaDeprecated: true,
          }),
        ),
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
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
    })(),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(CollectionSchema)),
      pagination: Schema.optionalKey(PaginationSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postCollectionsCreateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['Human Resources'] }),
      description: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100000, {
            expected: 'a string of at most 100000 characters',
          }),
        ).annotate({
          description:
            'A brief description of the collection, markdown supported. Only one of `description` or `data` may be provided.',
          jsonSchemaExamples: ['HR documentation is confidential and should be handled with care.'],
        }),
      ),
      data: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description:
            'The collection description as a rich-text ProseMirror JSON document. Only one of `description` or `data` may be provided.',
        }),
      ),
      permission: Schema.optionalKey(PermissionSchema),
      icon: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A string that represents an icon in the outline-icons package or an emoji',
        }),
      ),
      color: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A hex color code for the collection icon',
          jsonSchemaExamples: ['#123123'],
        }),
      ),
      sharing: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether public sharing of documents is allowed',
          jsonSchemaExamples: [false],
        }),
      ),
      ownerIds: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isUUID()))
          .check(Schema.isMaxLength(5))
          .annotate({
            description:
              'Identifiers of up to 5 users who own the collection. Owners are responsible for the collection and can manage its access, and also own every document in the collection.',
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(CollectionSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postCollectionsDuplicateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Unique identifier for the collection to duplicate.',
      }),
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ).annotate({
          description:
            "An optional name for the new collection. If omitted, the original collection's name is reused.",
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(CollectionSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postCollectionsUpdateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()),
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['Human Resources'] }),
      ),
      description: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100000, {
            expected: 'a string of at most 100000 characters',
          }),
        ).annotate({
          description:
            'A brief description of the collection, markdown supported. Only one of `description` or `data` may be provided.',
          jsonSchemaExamples: ['HR documentation is confidential and should be handled with care.'],
        }),
      ),
      data: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description:
            'The collection description as a rich-text ProseMirror JSON document. Only one of `description` or `data` may be provided.',
        }),
      ),
      permission: Schema.optionalKey(PermissionSchema),
      icon: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A string that represents an icon in the outline-icons package or an emoji',
        }),
      ),
      color: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A hex color code for the collection icon',
          jsonSchemaExamples: ['#123123'],
        }),
      ),
      sharing: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether public sharing of documents is allowed',
          jsonSchemaExamples: [false],
        }),
      ),
      deprecatedReason: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2000, {
              expected: 'a string of at most 2000 characters',
            }),
          ),
        ).annotate({
          description:
            'The reason the collection was archived. Can only be updated on an archived collection.',
        }),
      ),
      ownerIds: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isUUID()))
          .check(Schema.isMaxLength(5))
          .annotate({
            description:
              'Identifiers of up to 5 users who own the collection. Owners are responsible for the collection and can manage its access, and also own every document in the collection. Replaces the existing set of owners.',
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(CollectionSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postCollectionsAddUserHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Identifier for the collection',
      }),
      userId: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Identifier for the user to add to the collection',
      }),
      permission: Schema.optionalKey(PermissionSchema),
      owner: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether the user is an owner of the collection. Owners are responsible for the collection and can manage its access. An owner must be granted the manage permission.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Struct({
          users: Schema.optionalKey(Schema.Array(UserSchema)),
          memberships: Schema.optionalKey(Schema.Array(MembershipSchema)),
        }),
      ),
    }),
  ),
})

export const postCollectionsRemoveUserHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Identifier for the collection',
      }),
      userId: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Identifier for the user to remove from the collection',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
    }),
  ),
})

export const postCollectionsMembershipsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = PaginationSchema
      const M1 = Schema.Struct({
        id: Schema.String.check(Schema.isUUID()).annotate({
          description: 'Identifier for the collection',
        }),
        query: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Filter memberships by user names',
            jsonSchemaExamples: ['jenny'],
          }),
        ),
        permission: Schema.optionalKey(PermissionSchema),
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
    })(),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Struct({
          users: Schema.optionalKey(Schema.Array(UserSchema)),
          memberships: Schema.optionalKey(Schema.Array(MembershipSchema)),
        }),
      ),
      pagination: Schema.optionalKey(PaginationSchema),
    }),
  ),
})

export const postCollectionsAddGroupHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()),
      groupId: Schema.String.check(Schema.isUUID()),
      permission: Schema.optionalKey(PermissionSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Struct({
          collectionGroupMemberships: Schema.optionalKey(
            Schema.Array(CollectionGroupMembershipSchema),
          ),
        }),
      ),
    }),
  ),
})

export const postCollectionsRemoveGroupHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Identifier for the collection',
      }),
      groupId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
    }),
  ),
})

export const postCollectionsGroupMembershipsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = PaginationSchema
      const M1 = Schema.Struct({
        id: Schema.String.check(Schema.isUUID()).annotate({
          description: 'Identifier for the collection',
        }),
        query: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Filter memberships by group names',
            jsonSchemaExamples: ['developers'],
          }),
        ),
        permission: Schema.optionalKey(PermissionSchema),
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
    })(),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Struct({
          groups: Schema.optionalKey(Schema.Array(GroupSchema)),
          collectionGroupMemberships: Schema.optionalKey(
            Schema.Array(CollectionGroupMembershipSchema),
          ),
        }),
      ),
      pagination: Schema.optionalKey(PaginationSchema),
    }),
  ),
})

export const postCollectionsDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()),
      reason: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2000, {
              expected: 'a string of at most 2000 characters',
            }),
          ),
        ).annotate({
          description:
            'An optional reason for deleting the collection. This is stored and returned as `deprecatedReason`.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
    }),
  ),
})

export const postCollectionsExportHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.optionalKey(Schema.Literals(['outline-markdown', 'json', 'html', 'okf'])),
      id: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Struct({ fileOperation: Schema.optionalKey(FileOperationSchema) }),
      ),
    }),
  ),
})

export const postCollectionsExportAllHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.optionalKey(Schema.Literals(['outline-markdown', 'json', 'html', 'okf'])),
      includeAttachments: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(true)),
      ).annotate({ description: 'Whether to include attachments in the export.' }),
      includePrivate: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(true)),
      ).annotate({ description: 'Whether to include private collections in the export.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Struct({ fileOperation: Schema.optionalKey(FileOperationSchema) }),
      ),
    }),
  ),
})

export const postCollectionsArchiveHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Unique identifier for the collection.',
      }),
      reason: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2000, {
              expected: 'a string of at most 2000 characters',
            }),
          ),
        ).annotate({
          description:
            'An optional reason for archiving the collection. This is stored and returned as `deprecatedReason`.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(CollectionSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postCollectionsRestoreHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Unique identifier for the collection.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(CollectionSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postCollectionsMoveHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Unique identifier for the collection.',
      }),
      index: Schema.String.annotate({
        description:
          'The fractional index to move the collection to, used for ordering in the sidebar.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
      data: Schema.optionalKey(
        Schema.Struct({
          index: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The fractional index the collection was moved to.',
            }),
          ),
        }),
      ),
    }),
  ),
})

export const postCollectionsImportHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      attachmentId: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Identifier for the attachment that contains the file to import.',
      }),
      format: Schema.Literals(['outline-markdown', 'json'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('outline-markdown')))
        .annotate({ description: 'The format of the file being imported.' }),
      permission: Schema.optionalKey(PermissionSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Struct({ fileOperation: Schema.optionalKey(FileOperationSchema) }),
      ),
    }),
  ),
})

export const postCommentsCreateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      documentId: Schema.String.check(Schema.isUUID()),
      parentCommentId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      data: Schema.optionalKey(
        Schema.Struct({}).annotate({ description: 'The body of the comment.' }),
      ),
      text: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 10000, {
            expected: 'a string of at most 10000 characters',
          }),
        ).annotate({
          description: 'The body of the comment in markdown.',
          jsonSchemaExamples: ['Sounds great'],
        }),
      ),
      anchorText: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Plain text substring to anchor the comment to as an inline comment. The first occurrence in the document's plain text is used unless disambiguated by `anchorPrefix` and/or `anchorSuffix`.",
        }),
      ),
      anchorPrefix: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Text immediately preceding `anchorText`, used to disambiguate between multiple occurrences. Requires `anchorText`.',
        }),
      ),
      anchorSuffix: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Text immediately following `anchorText`, used to disambiguate between multiple occurrences. Requires `anchorText`.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CommentSchema) })),
})

export const postCommentsInfoHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()),
      includeAnchorText: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Include the document text that the comment is anchored to, if any, in the response.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(CommentSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postCommentsUpdateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()),
      data: Schema.optionalKey(
        Schema.Struct({}).annotate({ description: 'The body of the comment.' }),
      ),
      text: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 10000, {
            expected: 'a string of at most 10000 characters',
          }),
        ).annotate({
          description: 'The body of the comment in markdown.',
          jsonSchemaExamples: ['Sounds great'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(CommentSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postCommentsDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
    }),
  ),
})

export const postCommentsListHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = PaginationSchema
      const M1 = SortingSchema
      const M2 = Schema.Struct({
        documentId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Filter to a specific document',
          }),
        ),
        collectionId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Filter to a specific collection',
          }),
        ),
        includeAnchorText: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Include the document text that the comment is anchored to, if any, in the response.',
          }),
        ),
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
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
    })(),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(CommentSchema)),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
      pagination: Schema.optionalKey(PaginationSchema),
    }),
  ),
})

export const postCommentsResolveHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Unique identifier for the comment.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(CommentSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postCommentsUnresolveHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Unique identifier for the comment.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(CommentSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postCommentsAddReactionHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Unique identifier for the comment.',
      }),
      emoji: Schema.String.annotate({
        description: 'A native emoji to react with, for example `😄`.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
    }),
  ),
})

export const postCommentsRemoveReactionHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Unique identifier for the comment.',
      }),
      emoji: Schema.String.annotate({
        description: 'The native emoji reaction to remove, for example `😄`.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
    }),
  ),
})

export const postDataAttributesInfoHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Unique identifier for the data attribute.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(DataAttributeSchema) }),
  ),
})

export const postDataAttributesListHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = PaginationSchema
      const M1 = SortingSchema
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
    })(),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(DataAttributeSchema)),
      pagination: Schema.optionalKey(PaginationSchema),
    }),
  ),
})

export const postDataAttributesCreateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({
        description: 'Name of the data attribute.',
        jsonSchemaExamples: ['Status'],
      }),
      description: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Description of the data attribute.',
          jsonSchemaExamples: ['The current status of the document.'],
        }),
      ),
      dataType: DataAttributeDataTypeSchema,
      options: Schema.optionalKey(DataAttributeOptionsSchema),
      pinned: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description: 'Whether the data attribute is pinned to the top of document.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(DataAttributeSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postDataAttributesUpdateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Unique identifier for the data attribute.',
      }),
      name: Schema.String.annotate({
        description: 'Name of the data attribute.',
        jsonSchemaExamples: ['Status'],
      }),
      description: Schema.optionalKey(
        Schema.String.annotate({ description: 'Description of the data attribute.' }),
      ),
      options: Schema.optionalKey(DataAttributeOptionsSchema),
      pinned: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the data attribute is pinned to the top of document.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(DataAttributeSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postDataAttributesDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Unique identifier for the data attribute.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
    }),
  ),
})

export const postDocumentsInfoHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        }),
      ),
      shareId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description:
            'Unique identifier for a document share, a shareId may be used in place of a document UUID',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(DocumentSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postDocumentsInsightsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Unique identifier for the document.',
      }),
      startDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description: 'Start of the insights window (inclusive). Defaults to 30 days ago.',
        }),
      ),
      endDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'End of the insights window (inclusive). Defaults to today.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(DocumentInsightSchema)) }),
  ),
})

export const postDocumentsImportHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      file: Schema.Struct({}).annotate({
        description:
          'Plain text, markdown, docx, pdf, csv, tsv, html, mhtml (or mht) web pages, eml email messages, and textbundle/textpack bundles are supported.',
      }),
      collectionId: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            "Identifier for the collection to import into. One of collectionId or parentDocumentId is required. Pass the literal string `personal` to import into the authenticated user's personal collection.",
        }),
      ),
      parentDocumentId: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
          description:
            'Identifier for the parent document to import under. One of collectionId or parentDocumentId is required.',
        }),
      ),
      publish: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: 'Whether to publish the imported document' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(DocumentSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postDocumentsExportHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({
        description:
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      }),
      paperSize: Schema.optionalKey(
        Schema.String.annotate({ description: 'Paper size for PDF export (e.g., "A4", "Letter")' }),
      ),
      signedUrls: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'How long signed URLs should remain valid for attachment links (in seconds)',
        }),
      ),
      includeChildDocuments: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({
        description:
          'Whether to include child documents in the export. Using this option will always return a zip file.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.String.annotate({ description: 'The document content in Markdown formatting' }),
      ),
    }),
  ),
})

export const postDocumentsListHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = PaginationSchema
      const M1 = SortingSchema
      const M2 = Schema.Struct({
        filters: Schema.optionalKey(
          Schema.Array(DocumentFilterSchema).annotate({
            description:
              'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `collectionId`, `userId`, `parentDocumentId` or `statusFilter` parameters.',
          }),
        ),
        collectionId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description:
              'Optionally filter to a specific collection. Deprecated – prefer the `filters` parameter.',
            jsonSchemaDeprecated: true,
          }),
        ),
        userId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description:
              'Optionally filter to documents created by a specific user. Deprecated – prefer the `filters` parameter.',
            jsonSchemaDeprecated: true,
          }),
        ),
        backlinkDocumentId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        parentDocumentId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description:
              'Optionally filter to child documents of a specific parent. Deprecated – prefer the `filters` parameter.',
            jsonSchemaDeprecated: true,
          }),
        ),
        statusFilter: Schema.optionalKey(
          Schema.Array(Schema.Literals(['draft', 'archived', 'published'])).annotate({
            description:
              'Document statuses to include in results. Deprecated – prefer the `filters` parameter.',
            jsonSchemaDeprecated: true,
          }),
        ),
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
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
    })(),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(DocumentSchema)),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
      pagination: Schema.optionalKey(PaginationSchema),
    }),
  ),
})

export const postDocumentsDocumentsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({
        description:
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(NavigationNodeSchema) }),
  ),
})

export const postDocumentsDraftsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = PaginationSchema
      const M1 = SortingSchema
      const M2 = Schema.Struct({
        collectionId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'A collection to search within',
          }),
        ),
        dateFilter: Schema.optionalKey(
          Schema.Literals(['day', 'week', 'month', 'year']).annotate({
            description:
              'Any documents that have not been updated within the specified period will be filtered out',
            jsonSchemaExamples: ['month'],
          }),
        ),
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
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
    })(),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(DocumentSchema)),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
      pagination: Schema.optionalKey(PaginationSchema),
    }),
  ),
})

export const postDocumentsViewedHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = PaginationSchema
      const M1 = Schema.Struct({
        sort: Schema.Literals(['updatedAt', 'createdAt'])
          .pipe(Schema.withDecodingDefault(Effect.succeed('updatedAt')))
          .annotate({
            description:
              'The field to sort by. Note that sorting is by a column of the view record, not the document itself.',
          }),
        direction: Schema.Literals(['ASC', 'DESC'])
          .pipe(Schema.withDecodingDefault(Effect.succeed('DESC')))
          .annotate({ jsonSchemaExamples: ['DESC'] }),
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
    })(),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(DocumentSchema)),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
      pagination: Schema.optionalKey(PaginationSchema),
    }),
  ),
})

export const postDocumentsAnswerQuestionHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['What is our holiday policy?'] }),
      ),
      userId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description:
            'Any documents that have not been edited by the user identifier will be filtered out',
        }),
      ),
      collectionId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'A collection to search within',
        }),
      ),
      documentId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'A document to search within',
        }),
      ),
      statusFilter: Schema.optionalKey(
        Schema.Literals(['draft', 'archived', 'published']).annotate({
          description: 'Any documents that are not in the specified status will be filtered out',
        }),
      ),
      dateFilter: Schema.optionalKey(
        Schema.Literals(['day', 'week', 'month', 'year']).annotate({
          description:
            'Any documents that have not been updated within the specified period will be filtered out',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      documents: Schema.optionalKey(Schema.Array(DocumentSchema)),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
      search: Schema.optionalKey(SearchResultSchema),
    }),
  ),
})

export const postDocumentsSearchTitlesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = PaginationSchema
      const M1 = Schema.Struct({
        query: Schema.String.annotate({
          description: 'Search query to match against document titles',
        }),
        filters: Schema.optionalKey(
          Schema.Array(DocumentFilterSchema).annotate({
            description:
              'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `collectionId`, `userId`, `documentId`, `dateFilter` or `statusFilter` parameters.',
          }),
        ),
        collectionId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description:
              'Filter to a specific collection. Deprecated – prefer the `filters` parameter.',
            jsonSchemaDeprecated: true,
          }),
        ),
        userId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description:
              'Filter results based on user. Deprecated – prefer the `filters` parameter.',
            jsonSchemaDeprecated: true,
          }),
        ),
        documentId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description:
              'Filter results based on content within a document and its children. Deprecated – prefer the `filters` parameter.',
            jsonSchemaDeprecated: true,
          }),
        ),
        statusFilter: Schema.optionalKey(
          Schema.Array(Schema.Literals(['draft', 'archived', 'published'])).annotate({
            description:
              'Document statuses to include in results. Deprecated – prefer the `filters` parameter.',
            jsonSchemaDeprecated: true,
          }),
        ),
        dateFilter: Schema.optionalKey(
          Schema.Literals(['day', 'week', 'month', 'year']).annotate({
            description:
              'Any documents that have not been updated within the specified period will be filtered out. Deprecated – prefer the `filters` parameter with a date field and an ISO 8601 duration value.',
            jsonSchemaDeprecated: true,
          }),
        ),
        shareId: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Filter results for the collection or document referenced by the shareId',
          }),
        ),
        sort: Schema.optionalKey(
          Schema.Literals(['relevance', 'createdAt', 'updatedAt', 'title']).annotate({
            description: 'Specifies the attributes by which search results will be sorted',
          }),
        ),
        direction: Schema.optionalKey(
          Schema.Literals(['ASC', 'DESC']).annotate({
            description: 'Specifies the sort order with respect to sort field',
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
    })(),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(DocumentSchema)),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
      pagination: Schema.optionalKey(PaginationSchema),
    }),
  ),
})

export const postDocumentsSearchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = PaginationSchema
      const M1 = Schema.Struct({
        query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['hiring'] })),
        filters: Schema.optionalKey(
          Schema.Array(DocumentFilterSchema).annotate({
            description:
              'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `collectionId`, `userId`, `documentId`, `dateFilter` or `statusFilter` parameters.',
          }),
        ),
        userId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description:
              'Any documents that have not been edited by the user identifier will be filtered out. Deprecated – prefer the `filters` parameter.',
            jsonSchemaDeprecated: true,
          }),
        ),
        collectionId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description:
              'A collection to search within. Deprecated – prefer the `filters` parameter.',
            jsonSchemaDeprecated: true,
          }),
        ),
        documentId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description:
              'A document to search within. Deprecated – prefer the `filters` parameter.',
            jsonSchemaDeprecated: true,
          }),
        ),
        statusFilter: Schema.optionalKey(
          Schema.Array(Schema.Literals(['draft', 'archived', 'published'])).annotate({
            description:
              'Document statuses to include in results. Deprecated – prefer the `filters` parameter.',
            jsonSchemaDeprecated: true,
          }),
        ),
        dateFilter: Schema.optionalKey(
          Schema.Literals(['day', 'week', 'month', 'year']).annotate({
            description:
              'Any documents that have not been updated within the specified period will be filtered out. Deprecated – prefer the `filters` parameter with a date field and an ISO 8601 duration value.',
            jsonSchemaExamples: ['month'],
            jsonSchemaDeprecated: true,
          }),
        ),
        shareId: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Filter results to the collection or document referenced by the shareId',
          }),
        ),
        snippetMinWords: Schema.Number.pipe(
          Schema.withDecodingDefault(Effect.succeed(20)),
        ).annotate({ description: 'Minimum number of words to show in search result snippets' }),
        snippetMaxWords: Schema.Number.pipe(
          Schema.withDecodingDefault(Effect.succeed(30)),
        ).annotate({ description: 'Maximum number of words to show in search result snippets' }),
        sort: Schema.optionalKey(
          Schema.Literals(['relevance', 'createdAt', 'updatedAt', 'title']).annotate({
            description: 'Specifies the attributes by which search results will be sorted',
          }),
        ),
        direction: Schema.optionalKey(
          Schema.Literals(['ASC', 'DESC']).annotate({
            description: 'Specifies the sort order with respect to sort field',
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
    })(),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            context: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A short snippet of context from the document that includes the search query.',
                jsonSchemaExamples: ['At Acme Inc our hiring practices are inclusive'],
              }),
            ),
            ranking: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({
                description: 'The ranking used to order search results based on relevance.',
                jsonSchemaExamples: [1.1844109],
              }),
            ),
            document: Schema.optionalKey(DocumentSchema),
          }),
        ),
      ),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
      pagination: Schema.optionalKey(PaginationSchema),
    }),
  ),
})

export const postDocumentsCreateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Optional identifier for the document',
        }),
      ),
      title: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['Welcome to Acme Inc'] }),
      ),
      text: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1536000, {
            expected: 'a string of at most 1536000 characters',
          }),
        ).annotate({ description: 'The body of the document in markdown' }),
      ),
      icon: Schema.optionalKey(
        Schema.String.annotate({ description: 'Icon displayed alongside the document title' }),
      ),
      color: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Color for the document icon (hex format)',
        }),
      ),
      collectionId: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            "Identifier for the collection. Required to publish unless parentDocumentId is provided. Pass the literal string `personal` to create the document in the authenticated user's personal collection.",
        }),
      ),
      parentDocumentId: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
          description:
            'Identifier for the parent document. Required to publish unless collectionId is provided',
        }),
      ),
      templateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      publish: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether this document should be immediately published and made visible to other workspace members.',
        }),
      ),
      fullWidth: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the document should be displayed in full width',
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
        ).annotate({
          description:
            'Document-level display preferences. Only the fields supplied are updated; existing values for other preferences are preserved. Pass `null` to clear all preferences.',
        }),
      ),
      createdAt: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'Optionally set the created date in the past' }),
      ),
      dataAttributes: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            dataAttributeId: Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique identifier for the data attribute.',
            }),
            value: Schema.Union([Schema.String, Schema.Boolean, Schema.Number]).annotate({
              description:
                'The value of the data attribute. Can be a string, boolean, or number depending on the data attribute type.',
              jsonSchemaExamples: ['In Progress'],
            }),
          }),
        ).annotate({ description: 'Data attributes to be included on the document.' }),
      ),
      ownerIds: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isUUID()))
          .check(Schema.isMaxLength(5))
          .annotate({
            description:
              'Identifiers of up to 5 users who own the document. Owners are responsible for the document and can manage its access.',
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(DocumentSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postDocumentsUpdateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({
        description:
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        jsonSchemaExamples: ['hDYep1TPAM'],
      }),
      title: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ).annotate({ description: 'The title of the document.' }),
      ),
      text: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1536000, {
            expected: 'a string of at most 1536000 characters',
          }),
        ).annotate({ description: 'The body of the document in markdown.' }),
      ),
      icon: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Icon displayed alongside the document title',
        }),
      ),
      color: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Color for the document icon (hex format)',
        }),
      ),
      fullWidth: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the document should be displayed in full width',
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
        ).annotate({
          description:
            'Document-level display preferences. Only the fields supplied are updated; existing values for other preferences are preserved. Pass `null` to clear all preferences.',
        }),
      ),
      templateId: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
          description: 'Identifier for the template this document is based on',
        }),
      ),
      collectionId: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
          description: 'Identifier for the collection to move the document to',
        }),
      ),
      insightsEnabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether insights should be visible on the document',
        }),
      ),
      editMode: Schema.optionalKey(TextEditModeSchema),
      findText: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The text to find within the document when using `patch` editMode. This text will be replaced with the value of `text`. Required when `editMode` is `patch`.',
        }),
      ),
      publish: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether this document should be published and made visible to other workspace members, if a draft',
        }),
      ),
      lastRevision: Schema.optionalKey(
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
          description:
            "If set, the update is rejected with a 409 response when the document's current revision number does not match this value. Use this for optimistic concurrency control to avoid overwriting changes made since the client last loaded the document.",
        }),
      ),
      dataAttributes: Schema.optionalKey(
        Schema.NullOr(
          Schema.Array(
            Schema.Struct({
              dataAttributeId: Schema.String.check(Schema.isUUID()).annotate({
                description: 'Unique identifier for the data attribute.',
              }),
              value: Schema.Union([Schema.String, Schema.Boolean, Schema.Number]).annotate({
                description:
                  'The value of the data attribute. Can be a string, boolean, or number depending on the data attribute type.',
                jsonSchemaExamples: ['In Progress'],
              }),
            }),
          ),
        ).annotate({
          description:
            'Data attributes to be updated. Attributes not included will be removed from the document.',
        }),
      ),
      deprecatedReason: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2000, {
              expected: 'a string of at most 2000 characters',
            }),
          ),
        ).annotate({
          description:
            'The reason the document was archived or deleted. Can only be updated on an archived or deleted document.',
        }),
      ),
      ownerIds: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isUUID()))
          .check(Schema.isMaxLength(5))
          .annotate({
            description:
              'Identifiers of up to 5 users who own the document. Owners are responsible for the document and can manage its access. Replaces the existing set of owners.',
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(DocumentSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postDocumentsTemplatizeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()),
      collectionId: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
          description: 'Identifier for the collection where the template should be created',
        }),
      ),
      publish: Schema.Boolean.annotate({
        description: 'Whether the new template should be published',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(TemplateSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postDocumentsUnpublishHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({
        description:
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        jsonSchemaExamples: ['hDYep1TPAM'],
      }),
      detach: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description: 'Whether to detach the document from the collection',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(DocumentSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postDocumentsMoveHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({
        description:
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        jsonSchemaExamples: ['hDYep1TPAM'],
      }),
      collectionId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      parentDocumentId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      index: Schema.optionalKey(
        Schema.Number.annotate({ description: 'The position index in the collection structure' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Struct({
          documents: Schema.optionalKey(Schema.Array(DocumentSchema)),
          collections: Schema.optionalKey(Schema.Array(CollectionSchema)),
        }),
      ),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postDocumentsArchiveHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({
        description:
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        jsonSchemaExamples: ['hDYep1TPAM'],
      }),
      reason: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2000, {
              expected: 'a string of at most 2000 characters',
            }),
          ),
        ).annotate({
          description:
            'An optional reason for archiving the document. This is stored and returned as `deprecatedReason`.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(DocumentSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postDocumentsRestoreHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({
        description:
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        jsonSchemaExamples: ['hDYep1TPAM'],
      }),
      collectionId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Identifier for the collection to restore the document to.',
        }),
      ),
      revisionId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Identifier for the revision to restore to.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(DocumentSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postDocumentsDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({
        description:
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        jsonSchemaExamples: ['hDYep1TPAM'],
      }),
      permanent: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to true the document will be destroyed with no way to recover rather than moved to the trash.',
          jsonSchemaExamples: [false],
        }),
      ),
      reason: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2000, {
              expected: 'a string of at most 2000 characters',
            }),
          ),
        ).annotate({
          description:
            'An optional reason for deleting the document. This is stored and returned as `deprecatedReason`.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
    }),
  ),
})

export const postDocumentsUsersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({
        description:
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        jsonSchemaExamples: ['hDYep1TPAM'],
      }),
      query: Schema.optionalKey(
        Schema.String.annotate({ description: 'If set, will filter the results by user name.' }),
      ),
      userId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'If set, will filter the results to a specific user.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(UserSchema)),
      pagination: Schema.optionalKey(PaginationSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postDocumentsMembershipsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({
        description:
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        jsonSchemaExamples: ['hDYep1TPAM'],
      }),
      query: Schema.optionalKey(
        Schema.String.annotate({ description: 'If set, will filter the results by user name' }),
      ),
      permission: Schema.optionalKey(PermissionSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Struct({
          users: Schema.optionalKey(Schema.Array(UserSchema)),
          memberships: Schema.optionalKey(Schema.Array(MembershipSchema)),
        }),
      ),
      pagination: Schema.optionalKey(PaginationSchema),
    }),
  ),
})

export const postDocumentsAddUserHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({
        description:
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      }),
      userId: Schema.String.check(Schema.isUUID()),
      permission: Schema.optionalKey(PermissionSchema),
      owner: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether the user is an owner of the document. Owners are responsible for the document and can manage its access. An owner must be granted the manage permission.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Struct({
          users: Schema.optionalKey(Schema.Array(UserSchema)),
          memberships: Schema.optionalKey(Schema.Array(MembershipSchema)),
        }),
      ),
    }),
  ),
})

export const postDocumentsRemoveUserHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({
        description:
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      }),
      userId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
    }),
  ),
})

export const postDocumentsArchivedHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = PaginationSchema
      const M1 = SortingSchema
      const M2 = Schema.Struct({
        collectionId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Optionally filter to a specific collection',
          }),
        ),
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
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
    })(),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(DocumentSchema)),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
      pagination: Schema.optionalKey(PaginationSchema),
    }),
  ),
})

export const postDocumentsDeletedHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = PaginationSchema
      const M1 = SortingSchema
      const M2 = Schema.Struct({
        filters: Schema.optionalKey(
          Schema.Array(DocumentsDeletedFilterSchema).annotate({
            description:
              'Structured filter expression, evaluated as an AND of top-level entries. Supported fields are `deletedAt` (date) and `deletedById` (uuid, identifier of the user who deleted the document).',
          }),
        ),
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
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
    })(),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(DocumentSchema)),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
      pagination: Schema.optionalKey(PaginationSchema),
    }),
  ),
})

export const postDocumentsDuplicateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({
        description:
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      }),
      title: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ).annotate({ description: 'New title for the duplicated document' }),
      ),
      recursive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether child documents should also be duplicated',
        }),
      ),
      publish: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Whether the new document should be published' }),
      ),
      collectionId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Identifier for the collection the document should be copied to',
        }),
      ),
      parentDocumentId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Identifier for the parent document the document should be copied to',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Struct({ documents: Schema.optionalKey(Schema.Array(DocumentSchema)) }),
      ),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postDocumentsAddGroupHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({
        description:
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      }),
      groupId: Schema.String.check(Schema.isUUID()),
      permission: Schema.optionalKey(PermissionSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Struct({
          groupMemberships: Schema.optionalKey(Schema.Array(CollectionGroupMembershipSchema)),
        }),
      ),
    }),
  ),
})

export const postDocumentsRemoveGroupHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({
        description:
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      }),
      groupId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
    }),
  ),
})

export const postDocumentsGroupMembershipsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = PaginationSchema
      const M1 = Schema.Struct({
        id: Schema.String.annotate({
          description:
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        }),
        query: Schema.optionalKey(
          Schema.String.annotate({ description: 'Filter memberships by group names' }),
        ),
        permission: Schema.optionalKey(PermissionSchema),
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
    })(),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Struct({
          groups: Schema.optionalKey(Schema.Array(GroupSchema)),
          groupMemberships: Schema.optionalKey(Schema.Array(CollectionGroupMembershipSchema)),
        }),
      ),
      pagination: Schema.optionalKey(PaginationSchema),
    }),
  ),
})

export const postDocumentsEmptyTrashHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
    }),
  ),
})

export const postEventsListHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = PaginationSchema
      const M1 = SortingSchema
      const M2 = Schema.Struct({
        name: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Filter to a specific event, e.g. "collections.create". Event names are in the format "objects.verb"',
          }),
        ),
        actorId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Filter to events performed by the selected user',
          }),
        ),
        documentId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Filter to events performed in the selected document',
          }),
        ),
        collectionId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Filter to events performed in the selected collection',
          }),
        ),
        auditLog: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Whether to return detailed events suitable for an audit log. Without this flag less detailed event types will be returned.',
          }),
        ),
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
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
    })(),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(EventSchema)),
      pagination: Schema.optionalKey(PaginationSchema),
    }),
  ),
})

export const postFileOperationsInfoHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Unique identifier for the file operation.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(FileOperationSchema) }),
  ),
})

export const postFileOperationsDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Unique identifier for the file operation.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
    }),
  ),
})

export const postFileOperationsRedirectHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Unique identifier for the file operation.',
      }),
    }),
  ),
})

export const postFileOperationsListHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = PaginationSchema
      const M1 = SortingSchema
      const M2 = Schema.Struct({
        type: Schema.Literals(['export', 'import']).annotate({
          description: 'The type of fileOperation',
          jsonSchemaExamples: ['export'],
        }),
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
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
    })(),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(FileOperationSchema)),
      pagination: Schema.optionalKey(PaginationSchema),
    }),
  ),
})

export const postGroupMembershipsListHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = PaginationSchema
      const M1 = Schema.Struct({
        groupId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Filter to memberships for a specific group.',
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
    })(),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Struct({
          groupMemberships: Schema.optionalKey(Schema.Array(GroupMembershipSchema)),
          groups: Schema.optionalKey(Schema.Array(GroupSchema)),
          documents: Schema.optionalKey(Schema.Array(DocumentSchema)),
        }),
      ),
      pagination: Schema.optionalKey(PaginationSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postGroupsInfoHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Unique identifier for the group.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(GroupSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postGroupsListHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = PaginationSchema
      const M1 = SortingSchema
      const M2 = Schema.Struct({
        userId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Filter to groups including a specific user',
          }),
        ),
        externalId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Filter to groups matching an external ID',
          }),
        ),
        query: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Filter to groups matching a search query',
          }),
        ),
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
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
    })(),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Struct({
          groups: Schema.optionalKey(Schema.Array(GroupSchema)),
          groupMemberships: Schema.optionalKey(
            Schema.Array(GroupMembershipSchema).annotate({
              description:
                'A preview of memberships in the group, note that this is not all memberships which can be queried from `groups.memberships`.',
            }),
          ),
        }),
      ),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
      pagination: Schema.optionalKey(PaginationSchema),
    }),
  ),
})

export const postGroupsCreateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['Designers'] }),
      description: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2000, {
              expected: 'a string of at most 2000 characters',
            }),
          ),
        ).annotate({ description: 'A short description of the group.' }),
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(GroupSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postGroupsUpdateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()),
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['Designers'] }),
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(GroupSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postGroupsDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
    }),
  ),
})

export const postGroupsMembershipsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = PaginationSchema
      const M1 = Schema.Struct({
        id: Schema.String.annotate({
          description: 'Group id',
          jsonSchemaExamples: ['a32c2ee6-fbde-4654-841b-0eabdc71b812'],
        }),
        query: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Filter memberships by user names',
            jsonSchemaExamples: ['jenny'],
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
    })(),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Struct({
          users: Schema.optionalKey(Schema.Array(UserSchema)),
          groupMemberships: Schema.optionalKey(Schema.Array(GroupMembershipSchema)),
        }),
      ),
      pagination: Schema.optionalKey(PaginationSchema),
    }),
  ),
})

export const postGroupsAddUserHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Identifier for the group',
      }),
      userId: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Identifier for the user to add to the group',
      }),
      permission: Schema.optionalKey(
        Schema.Literals(['member', 'admin']).annotate({
          description:
            "The permission level for the user within the group. When omitted for a new membership this defaults to `member`, and an existing membership's permission is left unchanged.",
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Struct({
          users: Schema.optionalKey(Schema.Array(UserSchema)),
          groups: Schema.optionalKey(Schema.Array(GroupSchema)),
          groupMemberships: Schema.optionalKey(Schema.Array(GroupMembershipSchema)),
        }),
      ),
    }),
  ),
})

export const postGroupsRemoveUserHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Identifier for the group',
      }),
      userId: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Identifier for the user to remove from the group',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Struct({ groups: Schema.optionalKey(Schema.Array(GroupSchema)) }),
      ),
    }),
  ),
})

export const postGroupsUpdateUserHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Identifier for the group',
      }),
      userId: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Identifier for the user whose membership should be updated',
      }),
      permission: Schema.Literals(['member', 'admin']).annotate({
        description: 'The permission the user should have within the group',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Struct({
          users: Schema.optionalKey(Schema.Array(UserSchema)),
          groups: Schema.optionalKey(Schema.Array(GroupSchema)),
          groupMemberships: Schema.optionalKey(Schema.Array(GroupMembershipSchema)),
        }),
      ),
    }),
  ),
})

export const postNotificationsListHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = PaginationSchema
      const M1 = Schema.Struct({
        eventType: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Filter to notifications of a specific event type.',
          }),
        ),
        archived: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'When true, only archived notifications are returned.',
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
    })(),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(NotificationSchema)),
      pagination: Schema.optionalKey(PaginationSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postNotificationsUpdateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Unique identifier for the notification.',
      }),
      viewedAt: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({
          description:
            'The date and time the notification was viewed, or `null` to mark it unviewed.',
        }),
      ),
      archivedAt: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({
          description:
            'The date and time the notification was archived, or `null` to unarchive it.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(NotificationSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postNotificationsUpdateAllHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      viewedAt: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({
          description:
            'The date and time to mark notifications viewed, or `null` to mark them unviewed.',
        }),
      ),
      archivedAt: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({
          description: 'The date and time to archive notifications, or `null` to unarchive them.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
    }),
  ),
})

export const postOauthAuthenticationsListHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PaginationSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(OAuthAuthenticationSchema)),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
      pagination: Schema.optionalKey(PaginationSchema),
    }),
  ),
})

export const postOauthAuthenticationsDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      oauthClientId: Schema.String.check(Schema.isUUID()),
      scope: Schema.optionalKey(Schema.Array(Schema.String)),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
    }),
  ),
})

export const postOauthClientsInfoHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique identifier for the OAuth client.',
        }),
      ),
      clientId: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1024, {
            expected: 'a string of at most 1024 characters',
          }),
        ).annotate({
          description:
            "Public identifier for the OAuth client. This may also be the URL of a client ID metadata document, in which case the client's details are resolved from that document.",
          jsonSchemaExamples: ['2bquf8avrpdv31par42a'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(OAuthClientSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postOauthClientsListHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PaginationSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(OAuthClientSchema)),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
      pagination: Schema.optionalKey(PaginationSchema),
    }),
  ),
})

export const postOauthClientsCreateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ).annotate({ description: 'Name of the OAuth client.', jsonSchemaExamples: ['My App'] }),
      description: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({
          description: 'A short description of this OAuth client.',
          jsonSchemaExamples: ["Integrate Acme Inc's services into Outline."],
        }),
      ),
      developerName: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ).annotate({
          description: 'The name of the developer who created this OAuth client.',
          jsonSchemaExamples: ['Acme Inc'],
        }),
      ),
      developerUrl: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1024, {
            expected: 'a string of at most 1024 characters',
          }),
        ).annotate({
          description: 'The URL of the developer who created this OAuth client.',
          jsonSchemaExamples: ['https://example.com'],
        }),
      ),
      avatarUrl: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1024, {
            expected: 'a string of at most 1024 characters',
          }),
        ).annotate({ description: 'A URL pointing to an image representing the OAuth client.' }),
      ),
      redirectUris: Schema.Array(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1024, {
            expected: 'a string of at most 1024 characters',
          }),
        ),
      ).annotate({
        description:
          'List of redirect URIs for the OAuth client. Each entry must be an absolute URL that includes a scheme, for example `https://example.com/callback`. Private-use URI schemes for native applications are also accepted, for example `com.example.app:/oauth2redirect` (see RFC 8252).',
        jsonSchemaExamples: [['https://example.com/callback', 'com.example.app:/oauth2redirect']],
      }),
      published: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the OAuth client is available to other workspaces.',
          jsonSchemaExamples: [true],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(OAuthClientSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postOauthClientsUpdateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Unique identifier for the OAuth client.',
      }),
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ).annotate({ description: 'Name of the OAuth client.', jsonSchemaExamples: ['My App'] }),
      ),
      description: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({
          description: 'A short description of this OAuth client.',
          jsonSchemaExamples: ["Integrate Acme Inc's services into Outline."],
        }),
      ),
      developerName: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ).annotate({
          description: 'The name of the developer who created this OAuth client.',
          jsonSchemaExamples: ['Acme Inc'],
        }),
      ),
      developerUrl: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1024, {
            expected: 'a string of at most 1024 characters',
          }),
        ).annotate({
          description: 'The URL of the developer who created this OAuth client.',
          jsonSchemaExamples: ['https://example.com'],
        }),
      ),
      avatarUrl: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1024, {
            expected: 'a string of at most 1024 characters',
          }),
        ).annotate({ description: 'A URL pointing to an image representing the OAuth client.' }),
      ),
      redirectUris: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ),
        ).annotate({
          description:
            'List of redirect URIs for the OAuth client. Each entry must be an absolute URL that includes a scheme, for example `https://example.com/callback`. Private-use URI schemes for native applications are also accepted, for example `com.example.app:/oauth2redirect` (see RFC 8252).',
          jsonSchemaExamples: [['https://example.com/callback', 'com.example.app:/oauth2redirect']],
        }),
      ),
      published: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the OAuth client is available to other workspaces.',
          jsonSchemaExamples: [true],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(OAuthClientSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postOauthClientsRotateSecretHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Unique identifier for the OAuth client.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(OAuthClientSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postOauthClientsDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Unique identifier for the OAuth client.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
    }),
  ),
})

export const postPinsCreateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      documentId: Schema.String.annotate({
        description:
          'Identifier for the document to pin. Either the UUID or the urlId is acceptable.',
      }),
      collectionId: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
          description:
            'Identifier for the collection to pin the document to. Omit to pin to the home screen.',
        }),
      ),
      index: Schema.optionalKey(
        Schema.String.annotate({
          description: 'An optional fractional index to control the position of the pin.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(PinSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postPinsInfoHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      documentId: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Identifier for the pinned document.',
      }),
      collectionId: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
          description: 'Identifier for the collection. Omit to retrieve the home screen pin.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(PinSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postPinsListHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = PaginationSchema
      const M1 = Schema.Struct({
        collectionId: Schema.optionalKey(
          Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
            description: 'The collection to list pins for. Omit to list home screen pins.',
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
    })(),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(PinSchema)),
      pagination: Schema.optionalKey(PaginationSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postPinsUpdateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Unique identifier for the pin.',
      }),
      index: Schema.String.annotate({ description: 'The fractional index to move the pin to.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(PinSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postPinsDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Unique identifier for the pin.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
    }),
  ),
})

export const postReactionsListHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = PaginationSchema
      const M1 = Schema.Struct({
        commentId: Schema.String.check(Schema.isUUID()).annotate({
          description: 'Identifier for the comment to list reactions for.',
        }),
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
    })(),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(ReactionSchema)),
      pagination: Schema.optionalKey(PaginationSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postRevisionsInfoHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Unique identifier for the revision.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(RevisionDetailSchema) }),
  ),
})

export const postRevisionsListHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = PaginationSchema
      const M1 = SortingSchema
      const M2 = Schema.Struct({
        documentId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'The document ID to retrieve revisions for',
          }),
        ),
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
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
    })(),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(RevisionSchema)),
      pagination: Schema.optionalKey(PaginationSchema),
    }),
  ),
})

export const postRevisionsUpdateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Unique identifier for the revision.',
      }),
      name: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ).annotate({
        description: 'The name of the revision, or `null` to remove an existing name.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(RevisionSchema) })),
})

export const postRevisionsDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Unique identifier for the revision.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
    }),
  ),
})

export const postRevisionsExportHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Unique identifier for the revision.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Struct({ fileOperation: Schema.optionalKey(FileOperationSchema) }),
      ),
    }),
  ),
})

export const postSharesInfoHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Unique identifier for the share. Either the UUID or the share slug is acceptable.',
        }),
      ),
      documentId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description:
            'Unique identifier for a document. One of id or documentId must be provided.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(ShareSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postSharesListHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = PaginationSchema
      const M1 = SortingSchema
      const M2 = Schema.Struct({
        query: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Filter to shared documents matching a search query',
          }),
        ),
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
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
    })(),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(ShareSchema)),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
      pagination: Schema.optionalKey(PaginationSchema),
    }),
  ),
})

export const postSharesCreateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Union([Schema.Unknown, Schema.Unknown])),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(ShareSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postSharesUpdateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()),
      published: Schema.Boolean,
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
            'URL of an icon to display on the publicly shared page, overriding the workspace branding.',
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
            'Date and time when the share link should expire and no longer be usable. Set to `null` to remove an existing expiry.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(ShareSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postSharesRevokeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
    }),
  ),
})

export const postStarsCreateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      documentId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Identifier for the document to star. Either the UUID or the urlId is acceptable.',
        }),
      ),
      collectionId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      index: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(StarSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postStarsListHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PaginationSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Struct({
          stars: Schema.optionalKey(Schema.Array(StarSchema)),
          documents: Schema.optionalKey(Schema.Array(DocumentSchema)),
        }),
      ),
      pagination: Schema.optionalKey(PaginationSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postStarsUpdateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isUUID()), index: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(StarSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postStarsDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
    }),
  ),
})

export const postSubscriptionsListHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = PaginationSchema
      const M1 = Schema.Struct({
        event: Schema.Literal('documents').annotate({
          description: 'The type of event that is subscribed to.',
        }),
        documentId: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Filter to subscriptions for this document. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
          }),
        ),
        collectionId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description:
              'Filter to subscriptions for this collection. Provide exactly one of documentId or collectionId.',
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
    })(),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(SubscriptionSchema)),
      pagination: Schema.optionalKey(PaginationSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postSubscriptionsInfoHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      event: Schema.Literal('documents').annotate({
        description: 'The type of event that is subscribed to.',
      }),
      documentId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The subscribed document. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
        }),
      ),
      collectionId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description:
            'The subscribed collection. Provide exactly one of documentId or collectionId.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(SubscriptionSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postSubscriptionsCreateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      event: Schema.Literal('documents').annotate({
        description: 'The type of event to subscribe to.',
      }),
      documentId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The document to subscribe to. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
        }),
      ),
      collectionId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description:
            'The collection to subscribe to. Provide exactly one of documentId or collectionId.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(SubscriptionSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postSubscriptionsDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Unique identifier for the subscription.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
    }),
  ),
})

export const postTemplatesCreateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Optionally provide a specific UUID for the template.',
        }),
      ),
      title: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({ description: 'The title of the template. Required when publishing.' }),
      ),
      data: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description:
            'The body of the template as a Prosemirror document. Required when publishing.',
        }),
      ),
      icon: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'An emoji to use as the template icon.',
        }),
      ),
      color: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.isPattern(/^#[0-9A-Fa-f]{6}$/))).annotate({
          description: 'The color of the template icon in hex format.',
        }),
      ),
      collectionId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Identifier for the collection to which the template belongs.',
        }),
      ),
      publish: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
        description:
          'Whether the template is available to other members. Set to false to create a draft that is only visible to its creator.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(TemplateSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postTemplatesListHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = PaginationSchema
      const M1 = SortingSchema
      const M2 = Schema.Struct({
        collectionId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Optionally filter to a specific collection',
          }),
        ),
        query: Schema.optionalKey(
          Schema.String.annotate({ description: 'Search query to filter templates by title' }),
        ),
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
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
    })(),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(TemplateSchema)),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
      pagination: Schema.optionalKey(PaginationSchema),
    }),
  ),
})

export const postTemplatesInfoHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({
        description:
          'Unique identifier for the template. Either the UUID or the urlId is acceptable.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(TemplateSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postTemplatesUpdateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({
        description:
          'Unique identifier for the template. Either the UUID or the urlId is acceptable.',
      }),
      title: Schema.optionalKey(
        Schema.String.annotate({ description: 'The title of the template.' }),
      ),
      data: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description: 'The body of the template as a Prosemirror document.',
        }),
      ),
      icon: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'An emoji to use as the template icon.',
        }),
      ),
      color: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.isPattern(/^#[0-9A-Fa-f]{6}$/))).annotate({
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
          description:
            'Identifier for the collection to which the template belongs. Set to null for a workspace-wide template.',
        }),
      ),
      publish: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Set to true to publish a draft template so it becomes available to other members.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(TemplateSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postTemplatesDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({
        description:
          'Unique identifier for the template. Either the UUID or the urlId is acceptable.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postTemplatesRestoreHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({
        description:
          'Unique identifier for the template. Either the UUID or the urlId is acceptable.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(TemplateSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postTemplatesDuplicateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({
        description:
          'Unique identifier for the template to duplicate. Either the UUID or the urlId is acceptable.',
      }),
      title: Schema.optionalKey(
        Schema.String.annotate({ description: 'Override the title of the duplicated template.' }),
      ),
      collectionId: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
          description:
            "Identifier for the collection to place the duplicated template in. If not provided, uses the original template's collection.",
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(TemplateSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postUserMembershipsListHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PaginationSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Struct({
          memberships: Schema.optionalKey(Schema.Array(MembershipSchema)),
          documents: Schema.optionalKey(Schema.Array(DocumentSchema)),
        }),
      ),
      pagination: Schema.optionalKey(PaginationSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postUserMembershipsUpdateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Unique identifier for the membership.',
      }),
      index: Schema.String.annotate({
        description: 'The fractional index to move the document to in the sidebar.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(MembershipSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postUsersInviteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      invites: Schema.Array(InviteSchema),
      suppressEmail: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If true, the invitation emails will not be sent to the invited users. Defaults to false.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Struct({
          sent: Schema.optionalKey(Schema.Array(InviteSchema)),
          users: Schema.optionalKey(Schema.Array(UserSchema)),
        }),
      ),
    }),
  ),
})

export const postUsersInfoHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Unique identifier for the user.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(UserSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postUsersListHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = PaginationSchema
      const M1 = SortingSchema
      const M2 = Schema.Struct({
        query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['jane'] })),
        filters: Schema.optionalKey(
          Schema.Array(UserFilterSchema).annotate({
            description:
              'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `emails`, `role` or `filter` parameters.',
          }),
        ),
        emails: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description:
              'Array of emails. Deprecated – prefer the `filters` parameter with an `email` field and the `in` operator.',
            jsonSchemaExamples: [['jane.crandall@mail.com', 'prudence.crandall@mail.com']],
            jsonSchemaDeprecated: true,
          }),
        ),
        filter: Schema.optionalKey(
          Schema.Literals(['all', 'invited', 'active', 'suspended']).annotate({
            description:
              'The status to filter by. Deprecated – prefer the `filters` parameter (for example filter on `suspendedAt` or `lastActiveAt`).',
            jsonSchemaDeprecated: true,
          }),
        ),
        role: Schema.optionalKey(
          UserRoleSchema.annotate({
            description:
              'The role to filter by. Deprecated – prefer the `filters` parameter with a `role` field.',
            jsonSchemaDeprecated: true,
          }),
        ),
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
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
    })(),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(UserSchema)),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
      pagination: Schema.optionalKey(PaginationSchema),
    }),
  ),
})

export const postUsersUpdateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ),
      language: Schema.optionalKey(Schema.String),
      avatarUrl: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      preferences: Schema.optionalKey(
        Schema.Struct({
          sidebarSectionOrder: Schema.optionalKey(
            Schema.Array(Schema.Literals(['starred', 'shared', 'collections'])).annotate({
              description:
                'The order in which the top-level sections appear in the sidebar of the app UI.',
            }),
          ),
        }).annotate({
          description:
            'User-level preference flags. Only the fields supplied are updated; existing values for other preferences are preserved.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(UserSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postUsersUpdateRoleHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Unique identifier for the user.',
      }),
      role: UserRoleSchema,
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(UserSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postUsersSuspendHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Unique identifier for the user.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(UserSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postUsersActivateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Unique identifier for the user.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(UserSchema),
      policies: Schema.optionalKey(Schema.Array(PolicySchema)),
    }),
  ),
})

export const postUsersDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Unique identifier for the user.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
    }),
  ),
})

export const postUsersResendInviteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Identifier for the invited user.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
    }),
  ),
})

export const postUsersNotificationsSubscribeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      eventType: Schema.optionalKey(
        Schema.Literals([
          'documents.publish',
          'documents.update',
          'documents.add_user',
          'collections.add_user',
          'revisions.create',
          'collections.create',
          'comments.create',
          'comments.resolve',
          'reactions.create',
          'documents.mentioned',
          'comments.mentioned',
          'documents.group_mentioned',
          'comments.group_mentioned',
          'emails.invite_accepted',
          'emails.onboarding',
          'emails.features',
          'emails.export_completed',
          'access_requests.create',
        ]).annotate({ description: 'The notification event type to subscribe to.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(UserSchema) })),
})

export const postUsersNotificationsUnsubscribeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      eventType: Schema.optionalKey(
        Schema.Literals([
          'documents.publish',
          'documents.update',
          'documents.add_user',
          'collections.add_user',
          'revisions.create',
          'collections.create',
          'comments.create',
          'comments.resolve',
          'reactions.create',
          'documents.mentioned',
          'comments.mentioned',
          'documents.group_mentioned',
          'comments.group_mentioned',
          'emails.invite_accepted',
          'emails.onboarding',
          'emails.features',
          'emails.export_completed',
          'access_requests.create',
        ]).annotate({ description: 'The notification event type to unsubscribe from.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(UserSchema) })),
})

export const postViewsListHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = PaginationSchema
      const M1 = Schema.Struct({
        documentId: Schema.String.check(Schema.isUUID()).annotate({
          description: 'The document ID to retrieve views for',
        }),
        includeSuspended: Schema.Boolean.pipe(
          Schema.withDecodingDefault(Effect.succeed(false)),
        ).annotate({ description: 'Whether to include views from suspended users' }),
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
    })(),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(ViewSchema)),
      pagination: Schema.optionalKey(PaginationSchema),
    }),
  ),
})

export const postWebhookSubscriptionsListHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = PaginationSchema
      const M1 = SortingSchema
      const M2 = Schema.Struct({
        query: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Search query to filter webhook subscriptions by name.',
          }),
        ),
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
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
    })(),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(WebhookSubscriptionSchema)),
      pagination: Schema.optionalKey(PaginationSchema),
    }),
  ),
})

export const postWebhookSubscriptionsCreateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({
        description: 'A descriptive name for the webhook subscription.',
        jsonSchemaExamples: ['Production webhook'],
      }),
      url: Schema.String.check(
        Schema.makeFilter((input) => URL.canParse(input)),
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ).annotate({
        description:
          'The URL that receives webhook requests. Cloud-hosted workspaces require an HTTPS URL.',
        jsonSchemaExamples: ['https://example.com/webhooks/outline'],
      }),
      secret: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'An optional secret used to sign webhook requests.',
          jsonSchemaExamples: ['ol_whs_1234567890abcdef'],
        }),
      ),
      events: Schema.Array(Schema.String).annotate({
        description:
          'Event names or namespaces that trigger the webhook. Use `*` to subscribe to all events.',
        jsonSchemaExamples: [['documents.create', 'documents.update']],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(WebhookSubscriptionSchema) }),
  ),
})

export const postWebhookSubscriptionsUpdateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Unique identifier for the webhook subscription.',
      }),
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({
        description: 'A descriptive name for the webhook subscription.',
        jsonSchemaExamples: ['Production webhook'],
      }),
      url: Schema.String.check(
        Schema.makeFilter((input) => URL.canParse(input)),
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ).annotate({
        description:
          'The URL that receives webhook requests. Cloud-hosted workspaces require an HTTPS URL.',
        jsonSchemaExamples: ['https://example.com/webhooks/outline'],
      }),
      secret: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'An optional secret used to sign webhook requests.',
          jsonSchemaExamples: ['ol_whs_1234567890abcdef'],
        }),
      ),
      events: Schema.Array(Schema.String).annotate({
        description:
          'Event names or namespaces that trigger the webhook. Use `*` to subscribe to all events.',
        jsonSchemaExamples: [['documents.create', 'documents.update']],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(WebhookSubscriptionSchema) }),
  ),
})

export const postWebhookSubscriptionsDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Unique identifier for the webhook subscription.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
    }),
  ),
})
