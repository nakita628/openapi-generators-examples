import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const PermissionSchema = v.picklist(['read', 'read_write'])

export type Permission = v.InferOutput<typeof PermissionSchema>

export const TextEditModeSchema = v.pipe(
  v.picklist(['append', 'prepend', 'replace', 'patch']),
  v.description(
    'The editing mode for text updates to a document. When set to `patch`, the `findText` parameter is required and the existing occurrence of `findText` will be replaced with the value of `text`.',
  ),
)

export type TextEditMode = v.InferOutput<typeof TextEditModeSchema>

export const UserRoleSchema = v.picklist(['admin', 'member', 'viewer', 'guest'])

export type UserRole = v.InferOutput<typeof UserRoleSchema>

type UserType = {
  id?: string | undefined
  name?: string | undefined
  avatarUrl?: string | undefined
  color?: string | undefined
  email?: string | undefined
  role?: v.InferOutput<typeof UserRoleSchema> | undefined
  isSuspended?: boolean | undefined
  lastActiveAt?: (string | null) | undefined
  timezone?: (string | null) | undefined
  createdAt?: string | undefined
  updatedAt?: string | undefined
  deletedAt?: (string | null) | undefined
  invitedBy?: UserType | undefined
}

export const UserSchema: v.GenericSchema<UserType> = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the object.'),
      v.metadata({ readOnly: true }),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'The name of this user, it is migrated from Slack or Google Workspace when the SSO connection is made but can be changed if necessary.',
      ),
      v.metadata({ examples: ['Jane Doe'] }),
    ),
    avatarUrl: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description(
        'The URL for the image associated with this user, it will be displayed in the application UI and email notifications.',
      ),
    ),
    color: v.pipe(
      v.string(),
      v.description('A color representing the user, used in the UI for avatars without an image.'),
      v.metadata({ readOnly: true }),
    ),
    email: v.pipe(
      v.pipe(v.string(), v.email()),
      v.description(
        'The email associated with this user, it is migrated from Slack or Google Workspace when the SSO connection is made but can be changed if necessary.',
      ),
      v.metadata({ readOnly: true }),
    ),
    role: UserRoleSchema,
    isSuspended: v.pipe(
      v.boolean(),
      v.description('Whether this user has been suspended.'),
      v.metadata({ readOnly: true }),
    ),
    lastActiveAt: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'The last time this user made an API request, this value is updated at most every 5 minutes.',
      ),
      v.metadata({ readOnly: true }),
    ),
    timezone: v.pipe(
      v.nullable(v.string()),
      v.description('The timezone this user has registered.'),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time that this user first signed in or was invited as a guest.'),
      v.metadata({ readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time that this user was last updated.'),
      v.metadata({ readOnly: true }),
    ),
    deletedAt: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('The date and time that this user was deleted, if applicable.'),
      v.metadata({ readOnly: true }),
    ),
    invitedBy: v.pipe(
      v.nullable(v.lazy(() => UserSchema)),
      v.description(
        'The user that invited this user, if they were invited. Only included in responses to admin users.',
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type User = v.InferOutput<typeof UserSchema>

export const AccessRequestSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the object.'),
      v.metadata({ readOnly: true }),
    ),
    documentId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifier for the document this request is for.'),
    ),
    userId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifier for the user that made the request.'),
    ),
    user: UserSchema,
    teamId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifier for the workspace the request belongs to.'),
    ),
    status: v.pipe(
      v.picklist(['pending', 'approved', 'dismissed']),
      v.description('The current status of the access request.'),
    ),
    responderId: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('Identifier for the user that responded to the request, if any.'),
    ),
    responder: UserSchema,
    respondedAt: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('The date and time the request was responded to, if any.'),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time that this object was created'),
      v.metadata({ readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time that this object was last changed'),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type AccessRequest = v.InferOutput<typeof AccessRequestSchema>

export const AttachmentSchema = v.partial(
  v.object({
    contentType: v.pipe(v.string(), v.metadata({ examples: ['image/png'] })),
    size: v.pipe(
      v.string(),
      v.description(
        'The size of the attachment in bytes. Returned as a string as the value may exceed the safe integer range.',
      ),
    ),
    name: v.string(),
    url: v.pipe(v.string(), v.url()),
    documentId: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('Identifier for the associated document, if any.'),
    ),
    userId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifier for the user that created the attachment.'),
    ),
  }),
)

export type Attachment = v.InferOutput<typeof AttachmentSchema>

export const PaginationSchema = v.partial(
  v.object({
    offset: v.pipe(v.number(), v.metadata({ examples: [0] })),
    limit: v.pipe(v.number(), v.metadata({ examples: [25] })),
  }),
)

export type Pagination = v.InferOutput<typeof PaginationSchema>

export const SortingSchema = v.partial(
  v.object({
    sort: v.pipe(v.string(), v.metadata({ examples: ['updatedAt'] })),
    direction: v.pipe(v.picklist(['ASC', 'DESC']), v.metadata({ examples: ['DESC'] })),
  }),
)

export type Sorting = v.InferOutput<typeof SortingSchema>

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
      value?: { [key: string]: unknown } | undefined
    }
  | { operator: 'AND' | 'OR'; filters: DocumentFilterType[] }

export const DocumentFilterSchema: v.GenericSchema<DocumentFilterType> = v.pipe(
  v.union([
    v.pipe(
      v.object({
        field: v.pipe(
          v.picklist([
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
          ]),
          v.description('Name of the document field to filter on.'),
        ),
        operator: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'Comparison operator to apply. Note that some fields only accept a subset of operators – for example `createdById`, `userId`, `ownerIds` and `documentId` only support `eq` and `in`.',
          ),
        ),
        value: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'Value to compare against. May be a string, number, boolean or array of these depending on the field and operator. Date fields accept an ISO 8601 date or an ISO 8601 duration (relative to now). Omit for `isNull` and `isNotNull`.',
            ),
          ),
        ),
      }),
      v.description('A condition that compares a document field against a value.'),
    ),
    v.pipe(
      v.object({
        operator: v.picklist(['AND', 'OR']),
        filters: v.array(v.lazy(() => DocumentFilterSchema)),
      }),
      v.description(
        'A logical group that combines nested filters with an `AND` or `OR` operator. Groups may themselves contain further groups.',
      ),
    ),
  ]),
  v.description(
    'A single filter node, either a leaf condition matching a document field or a group combining nested filters with a logical operator.',
  ),
)

export type DocumentFilter = v.InferOutput<typeof DocumentFilterSchema>

type DocumentsDeletedFilterType =
  | {
      field: 'deletedAt' | 'deletedById'
      operator: 'eq' | 'neq' | 'lt' | 'lte' | 'gt' | 'gte' | 'in' | 'notIn' | 'isNull' | 'isNotNull'
      value?: { [key: string]: unknown } | undefined
    }
  | { operator: 'AND' | 'OR'; filters: DocumentsDeletedFilterType[] }

export const DocumentsDeletedFilterSchema: v.GenericSchema<DocumentsDeletedFilterType> = v.pipe(
  v.union([
    v.pipe(
      v.object({
        field: v.pipe(
          v.picklist(['deletedAt', 'deletedById']),
          v.description('Name of the field to filter on.'),
        ),
        operator: v.pipe(
          v.picklist(['eq', 'neq', 'lt', 'lte', 'gt', 'gte', 'in', 'notIn', 'isNull', 'isNotNull']),
          v.description('Comparison operator to apply. `deletedById` only supports `eq` and `in`.'),
        ),
        value: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'Value to compare against. `deletedAt` accepts an ISO 8601 date or an ISO 8601 duration (relative to now); `deletedById` accepts a user UUID (or an array of UUIDs with `in`/`notIn`). Omit for `isNull` and `isNotNull`.',
            ),
          ),
        ),
      }),
      v.description('A condition that compares a deleted-document field against a value.'),
    ),
    v.pipe(
      v.object({
        operator: v.picklist(['AND', 'OR']),
        filters: v.array(v.lazy(() => DocumentsDeletedFilterSchema)),
      }),
      v.description(
        'A logical group that combines nested filters with an `AND` or `OR` operator. Groups may themselves contain further groups.',
      ),
    ),
  ]),
  v.description(
    'A single filter node for `/documents.deleted`, either a leaf condition matching a supported field or a group combining nested filters with a logical operator.',
  ),
)

export type DocumentsDeletedFilter = v.InferOutput<typeof DocumentsDeletedFilterSchema>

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
      value?: { [key: string]: unknown } | undefined
    }
  | { operator: 'AND' | 'OR'; filters: CollectionFilterType[] }

export const CollectionFilterSchema: v.GenericSchema<CollectionFilterType> = v.pipe(
  v.union([
    v.pipe(
      v.object({
        field: v.pipe(
          v.picklist(['name', 'createdAt', 'updatedAt', 'archivedAt', 'createdById', 'permission']),
          v.description('Name of the collection field to filter on.'),
        ),
        operator: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'Comparison operator to apply. Note that some fields only accept a subset of operators – for example `permission` only supports `eq`, `neq`, `in`, `notIn`, `isNull` and `isNotNull`.',
          ),
        ),
        value: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'Value to compare against. May be a string, boolean or array of these depending on the field and operator. Date fields accept an ISO 8601 date or an ISO 8601 duration (relative to now). `permission` accepts a `Permission` enum value (or an array with `in`/`notIn`). Omit for `isNull` and `isNotNull`.',
            ),
          ),
        ),
      }),
      v.description('A condition that compares a collection field against a value.'),
    ),
    v.pipe(
      v.object({
        operator: v.picklist(['AND', 'OR']),
        filters: v.array(v.lazy(() => CollectionFilterSchema)),
      }),
      v.description(
        'A logical group that combines nested filters with an `AND` or `OR` operator. Groups may themselves contain further groups.',
      ),
    ),
  ]),
  v.description(
    'A single filter node for `/collections.list`, either a leaf condition matching a collection field or a group combining nested filters with a logical operator.',
  ),
)

export type CollectionFilter = v.InferOutput<typeof CollectionFilterSchema>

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
      value?: { [key: string]: unknown } | undefined
    }
  | { operator: 'AND' | 'OR'; filters: UserFilterType[] }

export const UserFilterSchema: v.GenericSchema<UserFilterType> = v.pipe(
  v.union([
    v.pipe(
      v.object({
        field: v.pipe(
          v.picklist([
            'id',
            'name',
            'email',
            'role',
            'createdAt',
            'updatedAt',
            'lastActiveAt',
            'suspendedAt',
          ]),
          v.description('Name of the user field to filter on.'),
        ),
        operator: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'Comparison operator to apply. Note that some fields only accept a subset of operators – `id` and `role` only support `eq`, `neq`, `in` and `notIn`.',
          ),
        ),
        value: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'Value to compare against. May be a string, number, boolean or array of these depending on the field and operator. Date fields accept an ISO 8601 date or an ISO 8601 duration (relative to now). `role` accepts one of the values in `UserRole`. Omit for `isNull` and `isNotNull`.',
            ),
          ),
        ),
      }),
      v.description('A condition that compares a user field against a value.'),
    ),
    v.pipe(
      v.object({
        operator: v.picklist(['AND', 'OR']),
        filters: v.array(v.lazy(() => UserFilterSchema)),
      }),
      v.description(
        'A logical group that combines nested filters with an `AND` or `OR` operator. Groups may themselves contain further groups.',
      ),
    ),
  ]),
  v.description(
    'A single filter node for `/users.list`, either a leaf condition matching a user field or a group combining nested filters with a logical operator.',
  ),
)

export type UserFilter = v.InferOutput<typeof UserFilterSchema>

type NavigationNodeType = {
  id?: string | undefined
  title?: string | undefined
  url?: string | undefined
  children?: NavigationNodeType[] | undefined
}

export const NavigationNodeSchema: v.GenericSchema<NavigationNodeType> = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the document.'),
    ),
    title: v.string(),
    url: v.string(),
    children: v.array(v.lazy(() => NavigationNodeSchema)),
  }),
)

export type NavigationNode = v.InferOutput<typeof NavigationNodeSchema>

export const PlanSchema = v.pipe(
  v.picklist(['community', 'standard', 'business', 'enterprise', 'legacy']),
  v.description('The subscription plan that a workspace is on.'),
)

export type Plan = v.InferOutput<typeof PlanSchema>

export const PlanFeatureSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('A feature that may be entitled to a workspace based on its plan.'),
)

export type PlanFeature = v.InferOutput<typeof PlanFeatureSchema>

export const TeamSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the object.'),
      v.metadata({ readOnly: true }),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'The name of this workspace, it is usually auto-generated when the first SSO connection is made but can be changed if necessary.',
      ),
    ),
    description: v.pipe(
      v.nullable(v.string()),
      v.description('A short description of this workspace.'),
    ),
    avatarUrl: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description(
        'The URL for the image associated with this workspace, it will be displayed in the workspace switcher and in the top left of the knowledge base along with the name.',
      ),
    ),
    sharing: v.pipe(
      v.boolean(),
      v.description(
        'Whether this workspace has share links globally enabled. If this value is false then all sharing UI and APIs are disabled.',
      ),
    ),
    defaultCollectionId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'If set then the referenced collection is where users will be redirected to after signing in instead of the Home screen',
      ),
    ),
    defaultUserRole: UserRoleSchema,
    memberCollectionCreate: v.pipe(
      v.boolean(),
      v.description(
        'Whether members are allowed to create new collections. If false then only admins can create collections.',
      ),
    ),
    memberTeamCreate: v.pipe(
      v.boolean(),
      v.description(
        'Whether members are allowed to create new groups. If false then only admins can create groups.',
      ),
    ),
    documentEmbeds: v.pipe(
      v.boolean(),
      v.description(
        'Whether this workspace has embeds in documents globally enabled. It can be disabled to reduce potential data leakage to third parties.',
      ),
    ),
    inviteRequired: v.pipe(
      v.boolean(),
      v.description(
        'Whether an invite is required to join this workspace, if false users may join with a linked SSO provider.',
      ),
    ),
    allowedDomains: v.array(
      v.pipe(v.string(), v.description('A hostname that user emails are restricted to')),
    ),
    guestSignin: v.pipe(
      v.boolean(),
      v.description(
        'Whether this workspace has guest signin enabled. Guests can signin with an email address and are not required to have a Google Workspace/Slack SSO account once invited.',
      ),
    ),
    subdomain: v.pipe(
      v.string(),
      v.description(
        "Represents the subdomain at which this workspace's knowledge base can be accessed.",
      ),
    ),
    domain: v.pipe(
      v.nullable(v.string()),
      v.description('The custom domain configured for this workspace, if any.'),
    ),
    url: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description(
        "The fully qualified URL at which this workspace's knowledge base can be accessed.",
      ),
      v.metadata({ readOnly: true }),
    ),
    passkeysEnabled: v.pipe(
      v.boolean(),
      v.description('Whether passkey authentication is enabled for this workspace.'),
    ),
    preferences: v.pipe(
      v.nullable(v.object({})),
      v.description('Workspace-level preference flags.'),
    ),
    guidanceMCP: v.pipe(
      v.nullable(v.string()),
      v.description('Guidance text provided to MCP integrations.'),
    ),
    plan: v.pipe(
      PlanSchema,
      v.description('The plan that this workspace is currently on.'),
      v.metadata({ readOnly: true }),
    ),
    entitlements: v.pipe(
      v.array(PlanFeatureSchema),
      v.description(
        'The set of plan-based features that this workspace is entitled to use, derived from its current plan.',
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type Team = v.InferOutput<typeof TeamSchema>

export const AuthSchema = v.partial(v.object({ user: UserSchema, team: TeamSchema }))

export type Auth = v.InferOutput<typeof AuthSchema>

export const CollectionSchema = v.object({
  id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the object.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  url: v.optional(
    v.pipe(
      v.string(),
      v.description('The relative URL path at which the collection can be accessed.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  urlId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'A short unique identifier that can be used to identify the collection instead of the UUID.',
      ),
      v.metadata({ examples: ['hDYep1TPAM'], readOnly: true }),
    ),
  ),
  name: v.optional(
    v.pipe(
      v.string(),
      v.description('The name of the collection.'),
      v.metadata({ examples: ['Human Resources'] }),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('A description of the collection, may contain markdown formatting'),
      v.metadata({ examples: [''] }),
    ),
  ),
  data: v.optional(
    v.pipe(
      v.nullable(v.object({})),
      v.description('The collection description as rich-text JSON, when available.'),
    ),
  ),
  sort: v.optional(
    v.pipe(
      v.partial(v.object({ field: v.string(), direction: v.picklist(['asc', 'desc']) })),
      v.description(
        'The sort of documents in the collection. Note that not all API responses respect this and it is left as a frontend concern to implement.',
      ),
    ),
  ),
  index: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The position of the collection in the sidebar'),
      v.metadata({ examples: ['P'] }),
    ),
  ),
  color: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'A color representing the collection, this is used to help make collections more identifiable in the UI. It should be in HEX format including the #',
      ),
      v.metadata({ examples: ['#123123'] }),
    ),
  ),
  icon: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('A string that represents an icon in the outline-icons package or an emoji'),
    ),
  ),
  ownerId: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        'The identifier of the user who owns this collection when it is a personal collection. This is `null` for regular shared collections.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  ownerIds: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        'Identifiers of the users who own the collection. Owners are responsible for the collection and can manage its access. Collection owners also own every document in the collection. A collection can have at most 5 owners.',
      ),
    ),
  ),
  permission: v.optional(PermissionSchema),
  templateManagement: v.optional(PermissionSchema),
  sharing: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Whether public document sharing is enabled in this collection'),
  ),
  commenting: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description('Whether commenting is enabled in this collection'),
    ),
  ),
  createdAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time that this object was created'),
      v.metadata({ readOnly: true }),
    ),
  ),
  updatedAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time that this object was last changed'),
      v.metadata({ readOnly: true }),
    ),
  ),
  deletedAt: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('The date and time that this object was deleted'),
      v.metadata({ readOnly: true }),
    ),
  ),
  archivedAt: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('The date and time that this object was archived'),
      v.metadata({ readOnly: true }),
    ),
  ),
  archivedBy: v.optional(UserSchema),
  deprecatedReason: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The reason the collection was archived or deleted, if one was provided.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  sourceMetadata: v.optional(
    v.pipe(
      v.nullable(
        v.partial(
          v.object({ externalId: v.string(), externalName: v.string(), createdByName: v.string() }),
        ),
      ),
      v.description(
        'Metadata about the external source this collection was imported from, if any.',
      ),
    ),
  ),
})

export type Collection = v.InferOutput<typeof CollectionSchema>

export const CommentSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the object.'),
      v.metadata({ readOnly: true }),
    ),
    data: v.pipe(v.object({}), v.description('The editor data representing this comment.')),
    documentId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifier for the document this is related to.'),
    ),
    parentCommentId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifier for the comment this is a child of, if any.'),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time that this object was created'),
      v.metadata({ readOnly: true }),
    ),
    createdBy: UserSchema,
    createdById: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifier for the user who created this comment.'),
      v.metadata({ readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time that this object was last changed'),
      v.metadata({ readOnly: true }),
    ),
    resolvedAt: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('The date and time that this comment was resolved, if it has been.'),
      v.metadata({ readOnly: true }),
    ),
    resolvedBy: v.nullable(UserSchema),
    resolvedById: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('Identifier for the user who resolved this comment, if any.'),
      v.metadata({ readOnly: true }),
    ),
    reactions: v.pipe(
      v.array(v.object({})),
      v.description('List of emoji reactions on this comment.'),
      v.metadata({ readOnly: true }),
    ),
    anchorText: v.pipe(
      v.string(),
      v.description(
        'The document text that the comment is anchored to, only included if includeAnchorText=true.',
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type Comment = v.InferOutput<typeof CommentSchema>

export const DataAttributeDataTypeSchema = v.pipe(
  v.picklist(['string', 'number', 'boolean', 'list']),
  v.description('The data type of the attribute value.'),
)

export type DataAttributeDataType = v.InferOutput<typeof DataAttributeDataTypeSchema>

export const DataAttributeOptionsSchema = v.pipe(
  v.partial(
    v.object({
      icon: v.pipe(
        v.string(),
        v.description('An icon representing the data attribute from the outline-icons package.'),
      ),
      options: v.pipe(
        v.array(
          v.partial(
            v.object({
              value: v.pipe(v.string(), v.description('The label/value of the option.')),
              color: v.pipe(v.string(), v.description('Optional color for the option.')),
            }),
          ),
        ),
        v.description('Valid options for list data type.'),
      ),
    }),
  ),
  v.description('Additional options for certain data attribute types.'),
)

export type DataAttributeOptions = v.InferOutput<typeof DataAttributeOptionsSchema>

export const DataAttributeSchema = v.object({
  id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the object.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.optional(
    v.pipe(
      v.string(),
      v.description('The name of this data attribute.'),
      v.metadata({ examples: ['Status'] }),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('A description of the data attribute.'),
      v.metadata({ examples: ['The current status of the document.'] }),
    ),
  ),
  dataType: v.optional(DataAttributeDataTypeSchema),
  options: v.optional(DataAttributeOptionsSchema),
  pinned: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Whether this data attribute is pinned to the top of documents.'),
  ),
  createdAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time that this object was created'),
      v.metadata({ readOnly: true }),
    ),
  ),
  updatedAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time that this object was last changed'),
      v.metadata({ readOnly: true }),
    ),
  ),
  deletedAt: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('The date and time that this object was deleted'),
      v.metadata({ readOnly: true }),
    ),
  ),
})

export type DataAttribute = v.InferOutput<typeof DataAttributeSchema>

export const DocumentDataAttributeSchema = v.partial(
  v.object({
    dataAttributeId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the associated data attribute.'),
    ),
    value: v.pipe(
      v.union([v.string(), v.boolean(), v.number()]),
      v.description('The value of the data attribute for this document.'),
      v.metadata({ examples: ['In Progress'] }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time that this object attribute was last changed'),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type DocumentDataAttribute = v.InferOutput<typeof DocumentDataAttributeSchema>

export const DocumentSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the object.'),
      v.metadata({ readOnly: true }),
    ),
    collectionId: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('Identifier for the associated collection.'),
    ),
    parentDocumentId: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('Identifier for the document this is a child of, if any.'),
    ),
    title: v.pipe(
      v.string(),
      v.description('The title of the document.'),
      v.metadata({ examples: ['Welcome to Acme Inc'] }),
    ),
    fullWidth: v.pipe(
      v.boolean(),
      v.description('Whether this document should be displayed in a full-width view.'),
    ),
    icon: v.pipe(
      v.nullable(v.string()),
      v.description('An emoji or icon associated with the document.'),
      v.metadata({ examples: ['🎉'] }),
    ),
    color: v.pipe(
      v.nullable(v.string()),
      v.description('The color of the document icon in hex format.'),
    ),
    text: v.pipe(
      v.string(),
      v.description('The text content of the document, contains markdown formatting'),
      v.metadata({ examples: ['…'] }),
    ),
    data: v.pipe(
      v.nullable(v.object({})),
      v.description(
        'The body of the document as a Prosemirror document, returned in place of text when requested.',
      ),
    ),
    url: v.pipe(
      v.string(),
      v.description('A URL path to access the document. Deprecated – prefer the `path` field.'),
      v.metadata({ deprecated: true, readOnly: true }),
    ),
    path: v.pipe(
      v.string(),
      v.description('A URL path to access the document.'),
      v.metadata({ readOnly: true }),
    ),
    urlId: v.pipe(
      v.string(),
      v.description(
        'A short unique ID that can be used to identify the document as an alternative to the UUID',
      ),
      v.metadata({ examples: ['hDYep1TPAM'] }),
    ),
    collaboratorIds: v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('Identifiers of users who have edited the document.'),
    ),
    ownerIds: v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        'Identifiers of the users who own the document. Owners are responsible for the document and can manage its access. A document can have at most 5 owners.',
      ),
    ),
    tasks: v.pipe(
      v.partial(v.object({ completed: v.number(), total: v.number() })),
      v.description('Task completion counts for the document.'),
    ),
    templateId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the template this document was created from, if any'),
    ),
    revision: v.pipe(
      v.number(),
      v.description(
        'A number that is auto incrementing with every revision of the document that is saved',
      ),
      v.metadata({ readOnly: true }),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time that this object was created'),
      v.metadata({ readOnly: true }),
    ),
    createdBy: UserSchema,
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time that this object was last changed'),
      v.metadata({ readOnly: true }),
    ),
    updatedBy: UserSchema,
    publishedAt: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('The date and time that this object was published'),
      v.metadata({ readOnly: true }),
    ),
    dataAttributes: v.nullable(v.array(DocumentDataAttributeSchema)),
    archivedAt: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('The date and time that this object was archived'),
      v.metadata({ readOnly: true }),
    ),
    deletedAt: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('The date and time that this object was deleted'),
      v.metadata({ readOnly: true }),
    ),
    deletedBy: v.pipe(
      v.nullable(UserSchema),
      v.description(
        'The user who deleted this document, if any. Only present on deleted documents.',
      ),
    ),
    deprecatedReason: v.pipe(
      v.nullable(v.string()),
      v.description('The reason the document was archived or deleted, if one was provided.'),
      v.metadata({ readOnly: true }),
    ),
    preferences: v.pipe(
      v.nullable(
        v.partial(
          v.object({
            headingPrefix: v.pipe(
              v.picklist(['none', 'numeric', 'alphanumeric', 'outline']),
              v.description("Numbering style applied to the document's headings when rendered."),
            ),
          }),
        ),
      ),
      v.description('Document-level display preferences.'),
    ),
  }),
)

export type Document = v.InferOutput<typeof DocumentSchema>

export const DocumentInsightSchema = v.pipe(
  v.partial(
    v.object({
      date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          'The UTC day the rollup represents. For weekly rollups this is the first day (Monday) of the week.',
        ),
      ),
      period: v.pipe(
        v.picklist(['day', 'week']),
        v.description(
          'The length of time the rollup covers. Daily rollups are stored for recent activity, older rollups are aggregated into weekly buckets.',
        ),
      ),
      viewCount: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of document views on this day.'),
      ),
      viewerCount: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of unique viewers on this day.'),
      ),
      commentCount: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total comments made on this day.'),
      ),
      reactionCount: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total reactions added on this day.'),
      ),
      revisionCount: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of document revisions on this day.'),
      ),
      editorCount: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of unique editors on this day.'),
      ),
    }),
  ),
  v.description('A rollup of activity counts for a document over a daily or weekly period.'),
)

export type DocumentInsight = v.InferOutput<typeof DocumentInsightSchema>

export const EventSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the object.'),
      v.metadata({ readOnly: true }),
    ),
    name: v.pipe(v.string(), v.metadata({ examples: ['documents.create'], readOnly: true })),
    modelId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'Identifier for the object this event is associated with when it is not one of document, collection, or user.',
      ),
      v.metadata({ readOnly: true }),
    ),
    userId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifier for the user associated with the event, if any.'),
      v.metadata({ readOnly: true }),
    ),
    actorId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The user that performed the action.'),
      v.metadata({ readOnly: true }),
    ),
    authType: v.pipe(
      v.nullable(v.picklist(['api', 'app', 'mcp', 'oauth'])),
      v.description('The authentication method used to perform the action.'),
      v.metadata({ readOnly: true }),
    ),
    actorIpAddress: v.pipe(
      v.string(),
      v.description(
        'The ip address the action was performed from. This field is only returned when the `auditLog` boolean is true.',
      ),
      v.metadata({ examples: ['60.169.88.100'], readOnly: true }),
    ),
    collectionId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifier for the associated collection, if any'),
      v.metadata({ readOnly: true }),
    ),
    documentId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifier for the associated document, if any'),
      v.metadata({ readOnly: true }),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time that this event was created'),
      v.metadata({ readOnly: true }),
    ),
    data: v.pipe(
      v.object({}),
      v.description('Additional unstructured data associated with the event'),
      v.metadata({ examples: [{ name: 'Equipment list' }], readOnly: true }),
    ),
    changes: v.pipe(
      v.nullable(v.object({})),
      v.description(
        'The set of changes made by this event. This field is only returned when the `auditLog` boolean is true.',
      ),
      v.metadata({ readOnly: true }),
    ),
    actor: UserSchema,
  }),
)

export type Event = v.InferOutput<typeof EventSchema>

export const ErrorSchema = v.partial(
  v.object({
    ok: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    error: v.string(),
    message: v.string(),
    status: v.number(),
    data: v.object({}),
  }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const FileOperationSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the object.'),
      v.metadata({ readOnly: true }),
    ),
    type: v.pipe(
      v.picklist(['import', 'export']),
      v.description('The type of file operation.'),
      v.metadata({ examples: ['export'], readOnly: true }),
    ),
    format: v.pipe(
      v.string(),
      v.description('The file format of the resulting file.'),
      v.metadata({ examples: ['outline-markdown'], readOnly: true }),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'The name of the file operation, derived from the collection name, document title, or file name.',
      ),
      v.metadata({ readOnly: true }),
    ),
    state: v.pipe(
      v.picklist(['creating', 'uploading', 'complete', 'error', 'expired']),
      v.description('The state of the file operation.'),
      v.metadata({ examples: ['complete'], readOnly: true }),
    ),
    error: v.pipe(
      v.nullable(v.string()),
      v.description('An error message if the file operation failed.'),
      v.metadata({ readOnly: true }),
    ),
    size: v.pipe(
      v.string(),
      v.description(
        'The size of the resulting file in bytes. Returned as a string as the value may exceed the safe integer range.',
      ),
      v.metadata({ examples: ['2048'], readOnly: true }),
    ),
    collectionId: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        'Identifier for the associated collection, if the file operation is scoped to a single collection.',
      ),
      v.metadata({ readOnly: true }),
    ),
    documentId: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        'Identifier for the associated document, if the file operation is scoped to a single document.',
      ),
      v.metadata({ readOnly: true }),
    ),
    user: UserSchema,
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time that this object was created'),
      v.metadata({ readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time that this object was last changed'),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type FileOperation = v.InferOutput<typeof FileOperationSchema>

export const GroupSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the object.'),
      v.metadata({ readOnly: true }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of this group.'),
      v.metadata({ examples: ['Engineering'] }),
    ),
    description: v.pipe(
      v.nullable(v.string()),
      v.description('A short description of this group.'),
    ),
    icon: v.pipe(
      v.nullable(v.string()),
      v.description('An icon or emoji to use as the group icon.'),
    ),
    color: v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^#[0-9A-Fa-f]{6}$/))),
      v.description('The color of the group icon in hex format.'),
    ),
    externalId: v.pipe(
      v.nullable(v.string()),
      v.description('An identifier for this group in an external system, if linked.'),
    ),
    disableMentions: v.pipe(
      v.boolean(),
      v.description('Whether mentioning this group is disabled.'),
    ),
    externalGroup: v.pipe(
      v.nullable(v.object({})),
      v.description('Details of the linked external group, if any.'),
    ),
    memberCount: v.pipe(
      v.number(),
      v.description('The number of users that are members of the group'),
      v.metadata({ examples: [11], readOnly: true }),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time that this object was created'),
      v.metadata({ readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time that this object was last changed'),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type Group = v.InferOutput<typeof GroupSchema>

export const OAuthClientSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the object.'),
      v.metadata({ readOnly: true }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of this OAuth client.'),
      v.metadata({ examples: ['Acme Inc'] }),
    ),
    description: v.pipe(
      v.nullable(v.string()),
      v.description('A short description of this OAuth client.'),
      v.metadata({ examples: ["Integrate Acme Inc's services into Outline."] }),
    ),
    developerName: v.pipe(
      v.nullable(v.string()),
      v.description('The name of the developer who created this OAuth client.'),
      v.metadata({ examples: ['Acme Inc'] }),
    ),
    developerUrl: v.pipe(
      v.nullable(v.string()),
      v.description('The URL of the developer who created this OAuth client.'),
      v.metadata({ examples: ['https://example.com'] }),
    ),
    avatarUrl: v.pipe(
      v.nullable(v.string()),
      v.description('A URL pointing to an image representing the OAuth client.'),
    ),
    clientId: v.pipe(
      v.string(),
      v.description('The client ID for the OAuth client.'),
      v.metadata({ examples: ['2bquf8avrpdv31par42a'], readOnly: true }),
    ),
    clientSecret: v.pipe(
      v.string(),
      v.description(
        'The client secret for the OAuth client. Only returned when the request is authenticated with a credential whose scope permits managing OAuth clients.',
      ),
      v.metadata({ examples: ['ol_sk_rapdv31...'], readOnly: true }),
    ),
    clientType: v.pipe(
      v.picklist(['public', 'confidential']),
      v.description('The type of the OAuth client.'),
      v.metadata({ readOnly: true }),
    ),
    redirectUris: v.pipe(
      v.array(v.string()),
      v.description('The redirect URIs for the OAuth client.'),
      v.metadata({ examples: [['https://example.com/callback']] }),
    ),
    published: v.pipe(
      v.boolean(),
      v.description('Whether the OAuth client is available to other workspaces.'),
      v.metadata({ examples: [true] }),
    ),
    lastActiveAt: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Date and time when this OAuth client was last used.'),
      v.metadata({ readOnly: true }),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date and time when this OAuth client was created'),
      v.metadata({ readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date and time when this OAuth client was updated'),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type OAuthClient = v.InferOutput<typeof OAuthClientSchema>

export const OAuthAuthenticationSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the object.'),
      v.metadata({ readOnly: true }),
    ),
    oauthClientId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifier for the associated OAuthClient.'),
      v.metadata({ readOnly: true }),
    ),
    oauthClient: v.pipe(
      v.partial(
        v.object({
          name: v.string(),
          description: v.nullable(v.string()),
          developerName: v.nullable(v.string()),
          developerUrl: v.nullable(v.string()),
          avatarUrl: v.nullable(v.string()),
          clientId: v.string(),
          published: v.boolean(),
        }),
      ),
      v.description('A reduced, public representation of the associated OAuth client.'),
      v.metadata({ readOnly: true }),
    ),
    userId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifier for the associated User.'),
      v.metadata({ readOnly: true }),
    ),
    scope: v.array(v.string()),
    lastActiveAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date and time when this authentication was last used'),
      v.metadata({ readOnly: true }),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date and time when this authentication was created'),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type OAuthAuthentication = v.InferOutput<typeof OAuthAuthenticationSchema>

export const RevisionSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the object.'),
      v.metadata({ readOnly: true }),
    ),
    documentId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifier for the associated document.'),
      v.metadata({ readOnly: true }),
    ),
    title: v.pipe(
      v.string(),
      v.description('Title of the document.'),
      v.metadata({ readOnly: true }),
    ),
    name: v.pipe(
      v.nullable(v.string()),
      v.description('The name of the revision, if any.'),
      v.metadata({ readOnly: true }),
    ),
    icon: v.pipe(
      v.nullable(v.string()),
      v.description('An emoji or icon associated with the revision.'),
      v.metadata({ readOnly: true }),
    ),
    color: v.pipe(
      v.nullable(v.string()),
      v.description('The color of the revision icon in hex format.'),
      v.metadata({ readOnly: true }),
    ),
    collaborators: v.array(UserSchema),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date and time when this revision was created'),
      v.metadata({ readOnly: true }),
    ),
    createdBy: UserSchema,
    createdById: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifier for the user who created this revision.'),
      v.metadata({ readOnly: true }),
    ),
    deletedAt: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Date and time when this revision was deleted, if applicable.'),
      v.metadata({ readOnly: true }),
    ),
    sourceMetadata: v.pipe(
      v.nullable(
        v.partial(
          v.object({
            authType: v.pipe(
              v.nullable(v.picklist(['api', 'app', 'mcp', 'oauth'])),
              v.description('The authentication method used to create the revision.'),
              v.metadata({ readOnly: true }),
            ),
          }),
        ),
      ),
      v.description('Metadata about how the revision was created, if any.'),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type Revision = v.InferOutput<typeof RevisionSchema>

export const RevisionDetailSchema = v.intersect([
  RevisionSchema,
  v.partial(
    v.object({
      data: v.pipe(
        v.object({}),
        v.description('The body of the revision as a Prosemirror document.'),
        v.metadata({ readOnly: true }),
      ),
      text: v.pipe(
        v.string(),
        v.description('Body of the document, may contain markdown formatting'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
])

export type RevisionDetail = v.InferOutput<typeof RevisionDetailSchema>

export const ShareSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the object.'),
      v.metadata({ readOnly: true }),
    ),
    documentTitle: v.pipe(
      v.string(),
      v.description('Title of the shared document.'),
      v.metadata({ examples: ['React best practices'], readOnly: true }),
    ),
    documentUrl: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('URL of the original document.'),
      v.metadata({ readOnly: true }),
    ),
    sourceTitle: v.pipe(
      v.string(),
      v.description('Title of the shared document or collection.'),
      v.metadata({ readOnly: true }),
    ),
    sourcePath: v.pipe(
      v.string(),
      v.description('Path of the shared document or collection.'),
      v.metadata({ readOnly: true }),
    ),
    documentId: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('Identifier of the shared document, if any.'),
      v.metadata({ readOnly: true }),
    ),
    collectionId: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('Identifier of the shared collection, if any.'),
      v.metadata({ readOnly: true }),
    ),
    urlId: v.pipe(
      v.nullable(v.string()),
      v.description('Short URL identifier for the share, if set.'),
      v.metadata({ readOnly: true }),
    ),
    url: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('URL of the publicly shared document.'),
      v.metadata({ readOnly: true }),
    ),
    domain: v.pipe(
      v.nullable(v.string()),
      v.description('Custom domain the share is served on, if any.'),
    ),
    title: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description(
        'Override title displayed on the publicly shared page. If not set the source document or collection title is used.',
      ),
    ),
    iconUrl: v.pipe(
      v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(4096))),
      v.description(
        'URL of an icon displayed on the publicly shared page, overriding the workspace branding.',
      ),
    ),
    published: v.pipe(
      v.boolean(),
      v.description('If true the share can be loaded without a user account.'),
      v.metadata({ examples: [false] }),
    ),
    includeChildDocuments: v.pipe(
      v.boolean(),
      v.description('If to also give permission to view documents nested beneath this one.'),
      v.metadata({ examples: [true] }),
    ),
    allowSubscriptions: v.pipe(
      v.boolean(),
      v.description(
        'Whether visitors to the public share can subscribe to receive email notifications when the document is updated. Requires SMTP to be configured on the workspace.',
      ),
      v.metadata({ examples: [true] }),
    ),
    allowIndexing: v.pipe(
      v.boolean(),
      v.description('Whether the shared page may be indexed by search engines.'),
    ),
    showLastUpdated: v.pipe(
      v.boolean(),
      v.description('Whether to show the last-updated time on the shared page.'),
    ),
    showTOC: v.pipe(
      v.boolean(),
      v.description('Whether to show a table of contents on the shared page.'),
    ),
    expiresAt: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'Date and time when the share link expires and can no longer be used to access the document. When `null` the share does not expire.',
      ),
    ),
    views: v.pipe(
      v.number(),
      v.description('The number of times the shared page has been viewed.'),
      v.metadata({ readOnly: true }),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date and time when this share was created'),
      v.metadata({ readOnly: true }),
    ),
    createdBy: v.pipe(
      v.nullable(UserSchema),
      v.description(
        'The user that created the share. Only returned to viewers with access to read the share; omitted from responses to unauthenticated viewers of a published share, and when the creating user has been deleted.',
      ),
      v.metadata({ readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date and time when this share was edited'),
      v.metadata({ readOnly: true }),
    ),
    lastAccessedAt: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'Date and time when this share was last viewed. Only returned to workspace admins.',
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type Share = v.InferOutput<typeof ShareSchema>

export const StarSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the object.'),
      v.metadata({ readOnly: true }),
    ),
    index: v.pipe(v.string(), v.description('Index of the star in the list of stars.')),
    documentId: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('Unique identifier for the starred document.'),
      v.metadata({ readOnly: true }),
    ),
    collectionId: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('Unique identifier for the starred collection.'),
      v.metadata({ readOnly: true }),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date and time when this star was created'),
      v.metadata({ readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date and time when this star was last changed'),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type Star = v.InferOutput<typeof StarSchema>

export const InviteSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.description('The full name of the user being invited')),
    email: v.pipe(v.string(), v.description('The email address to invite')),
    role: UserRoleSchema,
  }),
)

export type Invite = v.InferOutput<typeof InviteSchema>

export const CollectionStatusSchema = v.literal('archived')

export type CollectionStatus = v.InferOutput<typeof CollectionStatusSchema>

export const MembershipSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('Unique identifier for the object.'),
      v.metadata({ readOnly: true }),
    ),
    userId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifier for the associated user.'),
      v.metadata({ readOnly: true }),
    ),
    documentId: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('Identifier for the associated document, if any.'),
      v.metadata({ readOnly: true }),
    ),
    collectionId: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('Identifier for the associated collection, if any.'),
      v.metadata({ readOnly: true }),
    ),
    permission: PermissionSchema,
    createdById: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifier for the user who created this membership.'),
      v.metadata({ readOnly: true }),
    ),
    sourceId: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('Identifier for the membership this one was inherited from, if any.'),
      v.metadata({ readOnly: true }),
    ),
    index: v.pipe(
      v.nullable(v.string()),
      v.description("The position of the collection in the user's sidebar."),
    ),
  }),
)

export type Membership = v.InferOutput<typeof MembershipSchema>

export const SearchResultSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    query: v.pipe(
      v.string(),
      v.description('The user-provided search query'),
      v.metadata({ examples: ['What is our hiring policy?'], readOnly: true }),
    ),
    answer: v.pipe(
      v.string(),
      v.description('An answer to the query, if possible'),
      v.metadata({ examples: ['Our hiring policy can be summarized as…'], readOnly: true }),
    ),
    source: v.pipe(
      v.picklist(['api', 'app', 'mcp']),
      v.description('The source of the query'),
      v.metadata({ examples: ['app'], readOnly: true }),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time that this object was created'),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type SearchResult = v.InferOutput<typeof SearchResultSchema>

export const AbilitySchema = v.pipe(
  v.union([v.array(v.string()), v.boolean()]),
  v.description('A single permission granted by a policy'),
  v.metadata({ examples: [true] }),
)

export type Ability = v.InferOutput<typeof AbilitySchema>

export const PolicySchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the object this policy references.'),
      v.metadata({ readOnly: true }),
    ),
    abilities: v.pipe(
      v.record(v.string(), AbilitySchema),
      v.description(
        "The abilities that are allowed by this policy, if an array is returned then the individual ID's in the array represent the memberships that grant the ability.",
      ),
      v.metadata({ examples: [{ read: true, update: true, delete: false }] }),
    ),
  }),
)

export type Policy = v.InferOutput<typeof PolicySchema>

export const GroupMembershipSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('Unique identifier for the object.'),
      v.metadata({ readOnly: true }),
    ),
    groupId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifier for the associated group.'),
      v.metadata({ readOnly: true }),
    ),
    documentId: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('Identifier for the associated document, if any.'),
      v.metadata({ readOnly: true }),
    ),
    collectionId: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('Identifier for the associated collection, if any.'),
      v.metadata({ readOnly: true }),
    ),
    permission: PermissionSchema,
    createdById: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('Identifier for the user who created this membership.'),
      v.metadata({ readOnly: true }),
    ),
    createdBy: UserSchema,
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time that this membership was created.'),
      v.metadata({ readOnly: true }),
    ),
    sourceId: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('Identifier for the membership this one was inherited from, if any.'),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type GroupMembership = v.InferOutput<typeof GroupMembershipSchema>

export const CollectionGroupMembershipSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('Unique identifier for the object.'),
      v.metadata({ readOnly: true }),
    ),
    groupId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifier for the associated group.'),
      v.metadata({ readOnly: true }),
    ),
    documentId: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('Identifier for the associated document, if any.'),
      v.metadata({ readOnly: true }),
    ),
    collectionId: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('Identifier for the associated collection, if any.'),
      v.metadata({ readOnly: true }),
    ),
    permission: PermissionSchema,
    sourceId: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('Identifier for the membership this one was inherited from, if any.'),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type CollectionGroupMembership = v.InferOutput<typeof CollectionGroupMembershipSchema>

export const TemplateSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the object.'),
      v.metadata({ readOnly: true }),
    ),
    url: v.pipe(
      v.string(),
      v.description('A URL path to access the template. Deprecated – prefer the `path` field.'),
      v.metadata({ deprecated: true, readOnly: true }),
    ),
    path: v.pipe(
      v.string(),
      v.description('A URL path to access the template.'),
      v.metadata({ readOnly: true }),
    ),
    urlId: v.pipe(
      v.string(),
      v.description('A short unique identifier for the template used in URLs.'),
      v.metadata({ readOnly: true }),
    ),
    title: v.pipe(v.string(), v.description('The title of the template.')),
    data: v.pipe(
      v.object({}),
      v.description('The body of the template as a Prosemirror document.'),
    ),
    icon: v.pipe(v.nullable(v.string()), v.description('An emoji to use as the template icon.')),
    color: v.pipe(
      v.nullable(v.string()),
      v.description('The color of the template icon in hex format.'),
    ),
    fullWidth: v.pipe(
      v.boolean(),
      v.description('Whether the template should be displayed full width.'),
    ),
    collectionId: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('Identifier for the associated collection, if any.'),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time that the template was created.'),
      v.metadata({ readOnly: true }),
    ),
    createdBy: UserSchema,
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time that the template was last changed.'),
      v.metadata({ readOnly: true }),
    ),
    updatedBy: UserSchema,
    deletedAt: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('The date and time that the template was deleted.'),
      v.metadata({ readOnly: true }),
    ),
    publishedAt: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('The date and time that the template was published.'),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type Template = v.InferOutput<typeof TemplateSchema>

export const WebhookSubscriptionSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the webhook subscription.'),
      v.metadata({ readOnly: true }),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('The descriptive name of the webhook subscription.'),
      v.metadata({ examples: ['Production webhook'] }),
    ),
    url: v.pipe(
      v.pipe(v.string(), v.url(), v.maxCodePoints(1024)),
      v.description('The URL that receives webhook requests.'),
      v.metadata({ examples: ['https://example.com/webhooks/outline'] }),
    ),
    secret: v.pipe(
      v.nullable(v.string()),
      v.description('The optional secret used to sign webhook requests.'),
      v.metadata({ examples: ['ol_whs_1234567890abcdef'] }),
    ),
    events: v.pipe(
      v.array(v.string()),
      v.description(
        'Event names or namespaces that trigger the webhook. `*` subscribes to all events.',
      ),
      v.metadata({ examples: [['documents.create', 'documents.update']] }),
    ),
    enabled: v.pipe(
      v.boolean(),
      v.description('Whether the webhook subscription is enabled.'),
      v.metadata({ readOnly: true }),
    ),
    createdBy: v.pipe(
      UserSchema,
      v.description('The user who created the webhook subscription, if available.'),
      v.metadata({ readOnly: true }),
    ),
    createdById: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifier for the user who created the webhook subscription.'),
      v.metadata({ readOnly: true }),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time that the webhook subscription was created.'),
      v.metadata({ readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time that the webhook subscription was last changed.'),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type WebhookSubscription = v.InferOutput<typeof WebhookSubscriptionSchema>

export const ViewSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('Unique identifier for the object.'),
      v.metadata({ readOnly: true }),
    ),
    documentId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifier for the associated document.'),
      v.metadata({ readOnly: true }),
    ),
    firstViewedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the document was first viewed by the user'),
      v.metadata({ readOnly: true }),
    ),
    lastViewedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the document was last viewed by the user'),
      v.metadata({ readOnly: true }),
    ),
    count: v.pipe(
      v.number(),
      v.description('The number of times the user has viewed the document.'),
      v.metadata({ examples: [22], readOnly: true }),
    ),
    userId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifier of the user who viewed the document.'),
      v.metadata({ readOnly: true }),
    ),
    user: UserSchema,
  }),
)

export type View = v.InferOutput<typeof ViewSchema>

export const ApiKeySchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the object.'),
      v.metadata({ readOnly: true }),
    ),
    name: v.pipe(v.string(), v.description('A user provided name for the API key.')),
    scope: v.pipe(
      v.nullable(v.array(v.string())),
      v.description(
        'An optional list of scopes that restrict which endpoints the key can access. When `null` the key has access to all endpoints available to the user.',
      ),
    ),
    last4: v.pipe(
      v.string(),
      v.description('The last four characters of the key, used to help identify it.'),
      v.metadata({ readOnly: true }),
    ),
    value: v.pipe(
      v.string(),
      v.description(
        'The full secret value of the key. Only returned once, in the response to `apiKeys.create`.',
      ),
      v.metadata({ readOnly: true }),
    ),
    expiresAt: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Date and time when this key expires, if ever.'),
    ),
    lastActiveAt: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Date and time when this key was last used.'),
      v.metadata({ readOnly: true }),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date and time when this key was created.'),
      v.metadata({ readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date and time when this key was last updated.'),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type ApiKey = v.InferOutput<typeof ApiKeySchema>

export const PinSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the object.'),
      v.metadata({ readOnly: true }),
    ),
    documentId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifier for the pinned document.'),
    ),
    collectionId: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        'Identifier for the collection the document is pinned to. When `null` the document is pinned to the home screen.',
      ),
    ),
    index: v.pipe(v.string(), v.description('The position of the pin, used for ordering.')),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date and time when this pin was created.'),
      v.metadata({ readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date and time when this pin was last updated.'),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type Pin = v.InferOutput<typeof PinSchema>

export const SubscriptionSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the object.'),
      v.metadata({ readOnly: true }),
    ),
    userId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifier for the subscribed user.'),
      v.metadata({ readOnly: true }),
    ),
    documentId: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('Identifier for the subscribed document, if any.'),
    ),
    collectionId: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('Identifier for the subscribed collection, if any.'),
    ),
    event: v.pipe(
      v.string(),
      v.description('The type of event that is subscribed to.'),
      v.metadata({ examples: ['documents'] }),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date and time when this subscription was created.'),
      v.metadata({ readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date and time when this subscription was last updated.'),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type Subscription = v.InferOutput<typeof SubscriptionSchema>

export const NotificationSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the object.'),
      v.metadata({ readOnly: true }),
    ),
    event: v.pipe(v.string(), v.description('The type of event that triggered the notification.')),
    userId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifier for the user the notification belongs to.'),
      v.metadata({ readOnly: true }),
    ),
    actorId: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('Identifier for the user that triggered the notification, if any.'),
    ),
    actor: UserSchema,
    documentId: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('Identifier for the associated document, if any.'),
    ),
    collectionId: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('Identifier for the associated collection, if any.'),
    ),
    commentId: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('Identifier for the associated comment, if any.'),
    ),
    revisionId: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('Identifier for the associated revision, if any.'),
    ),
    fileOperationId: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('Identifier for the associated file operation, such as an export, if any.'),
    ),
    fileOperation: FileOperationSchema,
    viewedAt: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Date and time the notification was marked as viewed, if it has been.'),
    ),
    archivedAt: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Date and time the notification was archived, if it has been.'),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date and time when this notification was created.'),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type Notification = v.InferOutput<typeof NotificationSchema>

export const ReactionSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the object.'),
      v.metadata({ readOnly: true }),
    ),
    emoji: v.pipe(v.string(), v.description('The native emoji that was reacted with.')),
    commentId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifier for the comment this reaction belongs to.'),
      v.metadata({ readOnly: true }),
    ),
    userId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifier for the user that added the reaction.'),
      v.metadata({ readOnly: true }),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date and time when this reaction was created.'),
      v.metadata({ readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date and time when this reaction was last updated.'),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type Reaction = v.InferOutput<typeof ReactionSchema>

export const RetryAfterHeaderSchema = v.pipe(v.number(), v.integer())
export const RateLimitLimitHeaderSchema = v.pipe(v.number(), v.integer())
export const RateLimitRemainingHeaderSchema = v.pipe(v.number(), v.integer())
export const RateLimitResetHeaderSchema = v.string()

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
      schema: v.partial(
        v.object({
          ok: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          error: v.pipe(v.string(), v.metadata({ examples: ['rate_limit_exceeded'] })),
          status: v.pipe(v.number(), v.metadata({ examples: [429] })),
        }),
      ),
    },
  },
}

export const postAccessRequestsCreateHandler = defineHandler({
  json: v.object({
    documentId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifier for the document to request access to.'),
    ),
  }),
  response: v.partial(v.object({ data: AccessRequestSchema, policies: v.array(PolicySchema) })),
})

export const postAccessRequestsInfoHandler = defineHandler({
  json: v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier for the access request.'),
      ),
      documentId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'Identifier for the document to find a pending request for the current user.',
        ),
      ),
    }),
  ),
  response: v.partial(v.object({ data: AccessRequestSchema, policies: v.array(PolicySchema) })),
})

export const postAccessRequestsApproveHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the access request.'),
    ),
    permission: v.pipe(
      v.optional(v.picklist(['read', 'read_write', 'admin']), 'read'),
      v.description('The permission to grant the requesting user.'),
    ),
  }),
  response: v.partial(v.object({ data: AccessRequestSchema, policies: v.array(PolicySchema) })),
})

export const postAccessRequestsDismissHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the access request.'),
    ),
  }),
  response: v.partial(v.object({ data: AccessRequestSchema, policies: v.array(PolicySchema) })),
})

export const postApiKeysCreateHandler = defineHandler({
  json: v.object({
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('A name to identify the API key.'),
    ),
    expiresAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('An optional date and time when the key should expire.'),
      ),
    ),
    scope: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('An optional list of scopes to restrict which endpoints the key can access.'),
      ),
    ),
  }),
  response: v.partial(v.object({ data: ApiKeySchema })),
})

export const postApiKeysListHandler = defineHandler({
  json: v.intersect([
    PaginationSchema,
    SortingSchema,
    v.partial(
      v.object({
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Filter to keys belonging to this user (admin only).'),
        ),
        query: v.pipe(
          v.string(),
          v.description('Filter to keys whose name matches this search term.'),
        ),
      }),
    ),
  ]),
  response: v.partial(
    v.object({
      data: v.array(ApiKeySchema),
      pagination: PaginationSchema,
      policies: v.array(PolicySchema),
    }),
  ),
})

export const postApiKeysDeleteHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the API key.'),
    ),
  }),
  response: v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
})

export const postAttachmentsCreateHandler = defineHandler({
  json: v.object({
    name: v.pipe(
      v.string(),
      v.description('Name of the file attachment.'),
      v.metadata({ examples: ['image.png'] }),
    ),
    documentId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifier for the associated document, if any.'),
      ),
    ),
    contentType: v.pipe(
      v.string(),
      v.description('MIME type of the file attachment.'),
      v.metadata({ examples: ['image/png'] }),
    ),
    size: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('Size of the file attachment in bytes.'),
    ),
  }),
  response: v.partial(
    v.object({
      data: v.partial(
        v.object({
          maxUploadSize: v.number(),
          mode: v.pipe(
            v.picklist(['post', 'put']),
            v.description(
              'Indicates which presigned upload method the server is configured to use. When `post`, the client should perform a multipart form POST using `uploadUrl` and `form`. When `put`, the client should perform a PUT request to `url` with the supplied `headers`.',
            ),
          ),
          uploadUrl: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              'Present when `mode` is `post`. The endpoint to POST a multipart form upload to.',
            ),
          ),
          form: v.pipe(
            v.object({}),
            v.description(
              'Present when `mode` is `post`. The form fields to include in the multipart upload, including signed credentials.',
            ),
          ),
          url: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              'Present when `mode` is `put`. The presigned URL to PUT the file contents to.',
            ),
          ),
          headers: v.pipe(
            v.object({}),
            v.description(
              'Present when `mode` is `put`. The HTTP headers that must be sent with the PUT request.',
            ),
          ),
          attachment: AttachmentSchema,
        }),
      ),
    }),
  ),
})

export const postAttachmentsRedirectHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the attachment.'),
    ),
  }),
})

export const postAttachmentsDeleteHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the attachment.'),
    ),
  }),
  response: v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
})

export const postAttachmentsListHandler = defineHandler({
  json: v.intersect([
    PaginationSchema,
    SortingSchema,
    v.partial(
      v.object({
        documentId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Filter to attachments associated with this document.'),
        ),
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Filter to attachments uploaded by this user.'),
        ),
      }),
    ),
  ]),
  response: v.partial(
    v.object({
      data: v.array(AttachmentSchema),
      pagination: PaginationSchema,
      policies: v.array(PolicySchema),
    }),
  ),
})

export const postAttachmentsCreateFromUrlHandler = defineHandler({
  json: v.object({
    url: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('The remote URL to fetch the file from.'),
    ),
    documentId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifier for the associated document, if any.'),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('An optional client-generated identifier for the attachment.'),
      ),
    ),
  }),
  response: v.partial(v.object({ data: AttachmentSchema })),
})

export const postAuthInfoHandler = defineHandler({
  response: v.partial(v.object({ data: AuthSchema })),
})

export const postAuthConfigHandler = defineHandler({
  response: v.partial(
    v.object({
      data: v.partial(
        v.object({
          name: v.pipe(v.string(), v.metadata({ examples: ['Acme Inc'] })),
          hostname: v.pipe(v.string(), v.metadata({ examples: ['acme-inc.getoutline.com'] })),
          services: v.array(
            v.partial(
              v.object({
                id: v.pipe(v.string(), v.metadata({ examples: ['slack'] })),
                name: v.pipe(v.string(), v.metadata({ examples: ['Slack'] })),
                authUrl: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['https://acme-inc.getoutline.com/auth/slack'] }),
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
  json: v.object({}),
  response: v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
})

export const postCollectionsInfoHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the collection.'),
    ),
  }),
  response: v.partial(v.object({ data: CollectionSchema, policies: v.array(PolicySchema) })),
})

export const postCollectionsDocumentsHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the collection.'),
    ),
  }),
  response: v.partial(
    v.object({ data: v.pipe(v.array(NavigationNodeSchema), v.metadata({ examples: [[]] })) }),
  ),
})

export const postCollectionsListHandler = defineHandler({
  json: v.intersect([
    PaginationSchema,
    SortingSchema,
    v.partial(
      v.object({
        filters: v.pipe(
          v.array(CollectionFilterSchema),
          v.description(
            'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `query` or `statusFilter` parameters.',
          ),
        ),
        query: v.pipe(
          v.string(),
          v.description(
            'If set, will filter the results by collection name. Deprecated – prefer the `filters` parameter.',
          ),
          v.metadata({ deprecated: true }),
        ),
        statusFilter: v.pipe(
          v.array(CollectionStatusSchema),
          v.description(
            'An optional array of statuses to filter by. Deprecated – prefer the `filters` parameter.',
          ),
          v.metadata({ deprecated: true }),
        ),
      }),
    ),
  ]),
  response: v.partial(
    v.object({
      data: v.array(CollectionSchema),
      pagination: PaginationSchema,
      policies: v.array(PolicySchema),
    }),
  ),
})

export const postCollectionsCreateHandler = defineHandler({
  json: v.object({
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(100)),
      v.metadata({ examples: ['Human Resources'] }),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(100000)),
        v.description(
          'A brief description of the collection, markdown supported. Only one of `description` or `data` may be provided.',
        ),
        v.metadata({
          examples: ['HR documentation is confidential and should be handled with care.'],
        }),
      ),
    ),
    data: v.optional(
      v.pipe(
        v.object({}),
        v.description(
          'The collection description as a rich-text ProseMirror JSON document. Only one of `description` or `data` may be provided.',
        ),
      ),
    ),
    permission: v.optional(PermissionSchema),
    icon: v.optional(
      v.pipe(
        v.string(),
        v.description('A string that represents an icon in the outline-icons package or an emoji'),
      ),
    ),
    color: v.optional(
      v.pipe(
        v.string(),
        v.description('A hex color code for the collection icon'),
        v.metadata({ examples: ['#123123'] }),
      ),
    ),
    sharing: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether public sharing of documents is allowed'),
        v.metadata({ examples: [false] }),
      ),
    ),
    ownerIds: v.optional(
      v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.maxLength(5),
        ),
        v.description(
          'Identifiers of up to 5 users who own the collection. Owners are responsible for the collection and can manage its access, and also own every document in the collection.',
        ),
      ),
    ),
  }),
  response: v.partial(v.object({ data: CollectionSchema, policies: v.array(PolicySchema) })),
})

export const postCollectionsDuplicateHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the collection to duplicate.'),
    ),
    name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(100)),
        v.description(
          "An optional name for the new collection. If omitted, the original collection's name is reused.",
        ),
      ),
    ),
  }),
  response: v.partial(v.object({ data: CollectionSchema, policies: v.array(PolicySchema) })),
})

export const postCollectionsUpdateHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(100)),
        v.metadata({ examples: ['Human Resources'] }),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(100000)),
        v.description(
          'A brief description of the collection, markdown supported. Only one of `description` or `data` may be provided.',
        ),
        v.metadata({
          examples: ['HR documentation is confidential and should be handled with care.'],
        }),
      ),
    ),
    data: v.optional(
      v.pipe(
        v.object({}),
        v.description(
          'The collection description as a rich-text ProseMirror JSON document. Only one of `description` or `data` may be provided.',
        ),
      ),
    ),
    permission: v.optional(PermissionSchema),
    icon: v.optional(
      v.pipe(
        v.string(),
        v.description('A string that represents an icon in the outline-icons package or an emoji'),
      ),
    ),
    color: v.optional(
      v.pipe(
        v.string(),
        v.description('A hex color code for the collection icon'),
        v.metadata({ examples: ['#123123'] }),
      ),
    ),
    sharing: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether public sharing of documents is allowed'),
        v.metadata({ examples: [false] }),
      ),
    ),
    deprecatedReason: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(2000))),
        v.description(
          'The reason the collection was archived. Can only be updated on an archived collection.',
        ),
      ),
    ),
    ownerIds: v.optional(
      v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.maxLength(5),
        ),
        v.description(
          'Identifiers of up to 5 users who own the collection. Owners are responsible for the collection and can manage its access, and also own every document in the collection. Replaces the existing set of owners.',
        ),
      ),
    ),
  }),
  response: v.partial(v.object({ data: CollectionSchema, policies: v.array(PolicySchema) })),
})

export const postCollectionsAddUserHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifier for the collection'),
    ),
    userId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifier for the user to add to the collection'),
    ),
    permission: v.optional(PermissionSchema),
    owner: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether the user is an owner of the collection. Owners are responsible for the collection and can manage its access. An owner must be granted the manage permission.',
        ),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      data: v.partial(
        v.object({ users: v.array(UserSchema), memberships: v.array(MembershipSchema) }),
      ),
    }),
  ),
})

export const postCollectionsRemoveUserHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifier for the collection'),
    ),
    userId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifier for the user to remove from the collection'),
    ),
  }),
  response: v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
})

export const postCollectionsMembershipsHandler = defineHandler({
  json: v.intersect([
    PaginationSchema,
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifier for the collection'),
      ),
      query: v.optional(
        v.pipe(
          v.string(),
          v.description('Filter memberships by user names'),
          v.metadata({ examples: ['jenny'] }),
        ),
      ),
      permission: v.optional(PermissionSchema),
    }),
  ]),
  response: v.partial(
    v.object({
      data: v.partial(
        v.object({ users: v.array(UserSchema), memberships: v.array(MembershipSchema) }),
      ),
      pagination: PaginationSchema,
    }),
  ),
})

export const postCollectionsAddGroupHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    groupId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    permission: v.optional(PermissionSchema),
  }),
  response: v.partial(
    v.object({
      data: v.partial(
        v.object({ collectionGroupMemberships: v.array(CollectionGroupMembershipSchema) }),
      ),
    }),
  ),
})

export const postCollectionsRemoveGroupHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifier for the collection'),
    ),
    groupId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
})

export const postCollectionsGroupMembershipsHandler = defineHandler({
  json: v.intersect([
    PaginationSchema,
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifier for the collection'),
      ),
      query: v.optional(
        v.pipe(
          v.string(),
          v.description('Filter memberships by group names'),
          v.metadata({ examples: ['developers'] }),
        ),
      ),
      permission: v.optional(PermissionSchema),
    }),
  ]),
  response: v.partial(
    v.object({
      data: v.partial(
        v.object({
          groups: v.array(GroupSchema),
          collectionGroupMemberships: v.array(CollectionGroupMembershipSchema),
        }),
      ),
      pagination: PaginationSchema,
    }),
  ),
})

export const postCollectionsDeleteHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    reason: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(2000))),
        v.description(
          'An optional reason for deleting the collection. This is stored and returned as `deprecatedReason`.',
        ),
      ),
    ),
  }),
  response: v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
})

export const postCollectionsExportHandler = defineHandler({
  json: v.object({
    format: v.optional(v.picklist(['outline-markdown', 'json', 'html', 'okf'])),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(
    v.object({ data: v.partial(v.object({ fileOperation: FileOperationSchema })) }),
  ),
})

export const postCollectionsExportAllHandler = defineHandler({
  json: v.object({
    format: v.optional(v.picklist(['outline-markdown', 'json', 'html', 'okf'])),
    includeAttachments: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Whether to include attachments in the export.'),
    ),
    includePrivate: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Whether to include private collections in the export.'),
    ),
  }),
  response: v.partial(
    v.object({ data: v.partial(v.object({ fileOperation: FileOperationSchema })) }),
  ),
})

export const postCollectionsArchiveHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the collection.'),
    ),
    reason: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(2000))),
        v.description(
          'An optional reason for archiving the collection. This is stored and returned as `deprecatedReason`.',
        ),
      ),
    ),
  }),
  response: v.partial(v.object({ data: CollectionSchema, policies: v.array(PolicySchema) })),
})

export const postCollectionsRestoreHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the collection.'),
    ),
  }),
  response: v.partial(v.object({ data: CollectionSchema, policies: v.array(PolicySchema) })),
})

export const postCollectionsMoveHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the collection.'),
    ),
    index: v.pipe(
      v.string(),
      v.description(
        'The fractional index to move the collection to, used for ordering in the sidebar.',
      ),
    ),
  }),
  response: v.partial(
    v.object({
      success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      data: v.partial(
        v.object({
          index: v.pipe(
            v.string(),
            v.description('The fractional index the collection was moved to.'),
          ),
        }),
      ),
    }),
  ),
})

export const postCollectionsImportHandler = defineHandler({
  json: v.object({
    attachmentId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifier for the attachment that contains the file to import.'),
    ),
    format: v.pipe(
      v.optional(v.picklist(['outline-markdown', 'json']), 'outline-markdown'),
      v.description('The format of the file being imported.'),
    ),
    permission: v.optional(PermissionSchema),
  }),
  response: v.partial(
    v.object({ data: v.partial(v.object({ fileOperation: FileOperationSchema })) }),
  ),
})

export const postCommentsCreateHandler = defineHandler({
  json: v.object({
    id: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    documentId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    parentCommentId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    data: v.optional(v.pipe(v.object({}), v.description('The body of the comment.'))),
    text: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(10000)),
        v.description('The body of the comment in markdown.'),
        v.metadata({ examples: ['Sounds great'] }),
      ),
    ),
    anchorText: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Plain text substring to anchor the comment to as an inline comment. The first occurrence in the document's plain text is used unless disambiguated by `anchorPrefix` and/or `anchorSuffix`.",
        ),
      ),
    ),
    anchorPrefix: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Text immediately preceding `anchorText`, used to disambiguate between multiple occurrences. Requires `anchorText`.',
        ),
      ),
    ),
    anchorSuffix: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Text immediately following `anchorText`, used to disambiguate between multiple occurrences. Requires `anchorText`.',
        ),
      ),
    ),
  }),
  response: v.partial(v.object({ data: CommentSchema })),
})

export const postCommentsInfoHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    includeAnchorText: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Include the document text that the comment is anchored to, if any, in the response.',
        ),
      ),
    ),
  }),
  response: v.partial(v.object({ data: CommentSchema, policies: v.array(PolicySchema) })),
})

export const postCommentsUpdateHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    data: v.optional(v.pipe(v.object({}), v.description('The body of the comment.'))),
    text: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(10000)),
        v.description('The body of the comment in markdown.'),
        v.metadata({ examples: ['Sounds great'] }),
      ),
    ),
  }),
  response: v.partial(v.object({ data: CommentSchema, policies: v.array(PolicySchema) })),
})

export const postCommentsDeleteHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
})

export const postCommentsListHandler = defineHandler({
  json: v.intersect([
    PaginationSchema,
    SortingSchema,
    v.partial(
      v.object({
        documentId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Filter to a specific document'),
        ),
        collectionId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Filter to a specific collection'),
        ),
        includeAnchorText: v.pipe(
          v.boolean(),
          v.description(
            'Include the document text that the comment is anchored to, if any, in the response.',
          ),
        ),
      }),
    ),
  ]),
  response: v.partial(
    v.object({
      data: v.array(CommentSchema),
      policies: v.array(PolicySchema),
      pagination: PaginationSchema,
    }),
  ),
})

export const postCommentsResolveHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the comment.'),
    ),
  }),
  response: v.partial(v.object({ data: CommentSchema, policies: v.array(PolicySchema) })),
})

export const postCommentsUnresolveHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the comment.'),
    ),
  }),
  response: v.partial(v.object({ data: CommentSchema, policies: v.array(PolicySchema) })),
})

export const postCommentsAddReactionHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the comment.'),
    ),
    emoji: v.pipe(v.string(), v.description('A native emoji to react with, for example `😄`.')),
  }),
  response: v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
})

export const postCommentsRemoveReactionHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the comment.'),
    ),
    emoji: v.pipe(
      v.string(),
      v.description('The native emoji reaction to remove, for example `😄`.'),
    ),
  }),
  response: v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
})

export const postDataAttributesInfoHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the data attribute.'),
    ),
  }),
  response: v.partial(v.object({ data: DataAttributeSchema })),
})

export const postDataAttributesListHandler = defineHandler({
  json: v.intersect([PaginationSchema, SortingSchema]),
  response: v.partial(
    v.object({ data: v.array(DataAttributeSchema), pagination: PaginationSchema }),
  ),
})

export const postDataAttributesCreateHandler = defineHandler({
  json: v.object({
    name: v.pipe(
      v.string(),
      v.description('Name of the data attribute.'),
      v.metadata({ examples: ['Status'] }),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('Description of the data attribute.'),
        v.metadata({ examples: ['The current status of the document.'] }),
      ),
    ),
    dataType: DataAttributeDataTypeSchema,
    options: v.optional(DataAttributeOptionsSchema),
    pinned: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether the data attribute is pinned to the top of document.'),
    ),
  }),
  response: v.partial(v.object({ data: DataAttributeSchema, policies: v.array(PolicySchema) })),
})

export const postDataAttributesUpdateHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the data attribute.'),
    ),
    name: v.pipe(
      v.string(),
      v.description('Name of the data attribute.'),
      v.metadata({ examples: ['Status'] }),
    ),
    description: v.optional(
      v.pipe(v.string(), v.description('Description of the data attribute.')),
    ),
    options: v.optional(DataAttributeOptionsSchema),
    pinned: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether the data attribute is pinned to the top of document.'),
      ),
    ),
  }),
  response: v.partial(v.object({ data: DataAttributeSchema, policies: v.array(PolicySchema) })),
})

export const postDataAttributesDeleteHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the data attribute.'),
    ),
  }),
  response: v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
})

export const postDocumentsInfoHandler = defineHandler({
  json: v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        ),
      ),
      shareId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'Unique identifier for a document share, a shareId may be used in place of a document UUID',
        ),
      ),
    }),
  ),
  response: v.partial(v.object({ data: DocumentSchema, policies: v.array(PolicySchema) })),
})

export const postDocumentsInsightsHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the document.'),
    ),
    startDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Start of the insights window (inclusive). Defaults to 30 days ago.'),
      ),
    ),
    endDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('End of the insights window (inclusive). Defaults to today.'),
      ),
    ),
  }),
  response: v.partial(v.object({ data: v.array(DocumentInsightSchema) })),
})

export const postDocumentsImportHandler = defineHandler({
  form: v.object({
    file: v.pipe(
      v.object({}),
      v.description(
        'Plain text, markdown, docx, pdf, csv, tsv, html, mhtml (or mht) web pages, eml email messages, and textbundle/textpack bundles are supported.',
      ),
    ),
    collectionId: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          "Identifier for the collection to import into. One of collectionId or parentDocumentId is required. Pass the literal string `personal` to import into the authenticated user's personal collection.",
        ),
      ),
    ),
    parentDocumentId: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description(
          'Identifier for the parent document to import under. One of collectionId or parentDocumentId is required.',
        ),
      ),
    ),
    publish: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Whether to publish the imported document'),
      ),
    ),
  }),
  response: v.partial(v.object({ data: DocumentSchema, policies: v.array(PolicySchema) })),
})

export const postDocumentsExportHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.string(),
      v.description(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
    ),
    paperSize: v.optional(
      v.pipe(v.string(), v.description('Paper size for PDF export (e.g., "A4", "Letter")')),
    ),
    signedUrls: v.optional(
      v.pipe(
        v.number(),
        v.description('How long signed URLs should remain valid for attachment links (in seconds)'),
      ),
    ),
    includeChildDocuments: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Whether to include child documents in the export. Using this option will always return a zip file.',
      ),
    ),
  }),
  response: v.partial(
    v.object({
      data: v.pipe(v.string(), v.description('The document content in Markdown formatting')),
    }),
  ),
})

export const postDocumentsListHandler = defineHandler({
  json: v.intersect([
    PaginationSchema,
    SortingSchema,
    v.partial(
      v.object({
        filters: v.pipe(
          v.array(DocumentFilterSchema),
          v.description(
            'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `collectionId`, `userId`, `parentDocumentId` or `statusFilter` parameters.',
          ),
        ),
        collectionId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'Optionally filter to a specific collection. Deprecated – prefer the `filters` parameter.',
          ),
          v.metadata({ deprecated: true }),
        ),
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'Optionally filter to documents created by a specific user. Deprecated – prefer the `filters` parameter.',
          ),
          v.metadata({ deprecated: true }),
        ),
        backlinkDocumentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        parentDocumentId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'Optionally filter to child documents of a specific parent. Deprecated – prefer the `filters` parameter.',
          ),
          v.metadata({ deprecated: true }),
        ),
        statusFilter: v.pipe(
          v.array(v.picklist(['draft', 'archived', 'published'])),
          v.description(
            'Document statuses to include in results. Deprecated – prefer the `filters` parameter.',
          ),
          v.metadata({ deprecated: true }),
        ),
      }),
    ),
  ]),
  response: v.partial(
    v.object({
      data: v.array(DocumentSchema),
      policies: v.array(PolicySchema),
      pagination: PaginationSchema,
    }),
  ),
})

export const postDocumentsDocumentsHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.string(),
      v.description(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
    ),
  }),
  response: v.partial(v.object({ data: NavigationNodeSchema })),
})

export const postDocumentsDraftsHandler = defineHandler({
  json: v.intersect([
    PaginationSchema,
    SortingSchema,
    v.partial(
      v.object({
        collectionId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A collection to search within'),
        ),
        dateFilter: v.pipe(
          v.picklist(['day', 'week', 'month', 'year']),
          v.description(
            'Any documents that have not been updated within the specified period will be filtered out',
          ),
          v.metadata({ examples: ['month'] }),
        ),
      }),
    ),
  ]),
  response: v.partial(
    v.object({
      data: v.array(DocumentSchema),
      policies: v.array(PolicySchema),
      pagination: PaginationSchema,
    }),
  ),
})

export const postDocumentsViewedHandler = defineHandler({
  json: v.intersect([
    PaginationSchema,
    v.object({
      sort: v.pipe(
        v.optional(v.picklist(['updatedAt', 'createdAt']), 'updatedAt'),
        v.description(
          'The field to sort by. Note that sorting is by a column of the view record, not the document itself.',
        ),
      ),
      direction: v.pipe(
        v.optional(v.picklist(['ASC', 'DESC']), 'DESC'),
        v.metadata({ examples: ['DESC'] }),
      ),
    }),
  ]),
  response: v.partial(
    v.object({
      data: v.array(DocumentSchema),
      policies: v.array(PolicySchema),
      pagination: PaginationSchema,
    }),
  ),
})

export const postDocumentsAnswerQuestionHandler = defineHandler({
  json: v.partial(
    v.object({
      query: v.pipe(v.string(), v.metadata({ examples: ['What is our holiday policy?'] })),
      userId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'Any documents that have not been edited by the user identifier will be filtered out',
        ),
      ),
      collectionId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('A collection to search within'),
      ),
      documentId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('A document to search within'),
      ),
      statusFilter: v.pipe(
        v.picklist(['draft', 'archived', 'published']),
        v.description('Any documents that are not in the specified status will be filtered out'),
      ),
      dateFilter: v.pipe(
        v.picklist(['day', 'week', 'month', 'year']),
        v.description(
          'Any documents that have not been updated within the specified period will be filtered out',
        ),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      documents: v.array(DocumentSchema),
      policies: v.array(PolicySchema),
      search: SearchResultSchema,
    }),
  ),
})

export const postDocumentsSearchTitlesHandler = defineHandler({
  json: v.intersect([
    PaginationSchema,
    v.object({
      query: v.pipe(v.string(), v.description('Search query to match against document titles')),
      filters: v.optional(
        v.pipe(
          v.array(DocumentFilterSchema),
          v.description(
            'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `collectionId`, `userId`, `documentId`, `dateFilter` or `statusFilter` parameters.',
          ),
        ),
      ),
      collectionId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'Filter to a specific collection. Deprecated – prefer the `filters` parameter.',
          ),
          v.metadata({ deprecated: true }),
        ),
      ),
      userId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'Filter results based on user. Deprecated – prefer the `filters` parameter.',
          ),
          v.metadata({ deprecated: true }),
        ),
      ),
      documentId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'Filter results based on content within a document and its children. Deprecated – prefer the `filters` parameter.',
          ),
          v.metadata({ deprecated: true }),
        ),
      ),
      statusFilter: v.optional(
        v.pipe(
          v.array(v.picklist(['draft', 'archived', 'published'])),
          v.description(
            'Document statuses to include in results. Deprecated – prefer the `filters` parameter.',
          ),
          v.metadata({ deprecated: true }),
        ),
      ),
      dateFilter: v.optional(
        v.pipe(
          v.picklist(['day', 'week', 'month', 'year']),
          v.description(
            'Any documents that have not been updated within the specified period will be filtered out. Deprecated – prefer the `filters` parameter with a date field and an ISO 8601 duration value.',
          ),
          v.metadata({ deprecated: true }),
        ),
      ),
      shareId: v.optional(
        v.pipe(
          v.string(),
          v.description('Filter results for the collection or document referenced by the shareId'),
        ),
      ),
      sort: v.optional(
        v.pipe(
          v.picklist(['relevance', 'createdAt', 'updatedAt', 'title']),
          v.description('Specifies the attributes by which search results will be sorted'),
        ),
      ),
      direction: v.optional(
        v.pipe(
          v.picklist(['ASC', 'DESC']),
          v.description('Specifies the sort order with respect to sort field'),
        ),
      ),
    }),
  ]),
  response: v.partial(
    v.object({
      data: v.array(DocumentSchema),
      policies: v.array(PolicySchema),
      pagination: PaginationSchema,
    }),
  ),
})

export const postDocumentsSearchHandler = defineHandler({
  json: v.intersect([
    PaginationSchema,
    v.object({
      query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['hiring'] }))),
      filters: v.optional(
        v.pipe(
          v.array(DocumentFilterSchema),
          v.description(
            'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `collectionId`, `userId`, `documentId`, `dateFilter` or `statusFilter` parameters.',
          ),
        ),
      ),
      userId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'Any documents that have not been edited by the user identifier will be filtered out. Deprecated – prefer the `filters` parameter.',
          ),
          v.metadata({ deprecated: true }),
        ),
      ),
      collectionId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'A collection to search within. Deprecated – prefer the `filters` parameter.',
          ),
          v.metadata({ deprecated: true }),
        ),
      ),
      documentId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'A document to search within. Deprecated – prefer the `filters` parameter.',
          ),
          v.metadata({ deprecated: true }),
        ),
      ),
      statusFilter: v.optional(
        v.pipe(
          v.array(v.picklist(['draft', 'archived', 'published'])),
          v.description(
            'Document statuses to include in results. Deprecated – prefer the `filters` parameter.',
          ),
          v.metadata({ deprecated: true }),
        ),
      ),
      dateFilter: v.optional(
        v.pipe(
          v.picklist(['day', 'week', 'month', 'year']),
          v.description(
            'Any documents that have not been updated within the specified period will be filtered out. Deprecated – prefer the `filters` parameter with a date field and an ISO 8601 duration value.',
          ),
          v.metadata({ examples: ['month'], deprecated: true }),
        ),
      ),
      shareId: v.optional(
        v.pipe(
          v.string(),
          v.description('Filter results to the collection or document referenced by the shareId'),
        ),
      ),
      snippetMinWords: v.pipe(
        v.optional(v.number(), 20),
        v.description('Minimum number of words to show in search result snippets'),
      ),
      snippetMaxWords: v.pipe(
        v.optional(v.number(), 30),
        v.description('Maximum number of words to show in search result snippets'),
      ),
      sort: v.optional(
        v.pipe(
          v.picklist(['relevance', 'createdAt', 'updatedAt', 'title']),
          v.description('Specifies the attributes by which search results will be sorted'),
        ),
      ),
      direction: v.optional(
        v.pipe(
          v.picklist(['ASC', 'DESC']),
          v.description('Specifies the sort order with respect to sort field'),
        ),
      ),
    }),
  ]),
  response: v.partial(
    v.object({
      data: v.array(
        v.partial(
          v.object({
            context: v.pipe(
              v.string(),
              v.description(
                'A short snippet of context from the document that includes the search query.',
              ),
              v.metadata({ examples: ['At Acme Inc our hiring practices are inclusive'] }),
            ),
            ranking: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.description('The ranking used to order search results based on relevance.'),
              v.metadata({ examples: [1.1844109] }),
            ),
            document: DocumentSchema,
          }),
        ),
      ),
      policies: v.array(PolicySchema),
      pagination: PaginationSchema,
    }),
  ),
})

export const postDocumentsCreateHandler = defineHandler({
  json: v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Optional identifier for the document'),
      ),
      title: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(100)),
        v.metadata({ examples: ['Welcome to Acme Inc'] }),
      ),
      text: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1536000)),
        v.description('The body of the document in markdown'),
      ),
      icon: v.pipe(v.string(), v.description('Icon displayed alongside the document title')),
      color: v.pipe(
        v.nullable(v.string()),
        v.description('Color for the document icon (hex format)'),
      ),
      collectionId: v.pipe(
        v.nullable(v.string()),
        v.description(
          "Identifier for the collection. Required to publish unless parentDocumentId is provided. Pass the literal string `personal` to create the document in the authenticated user's personal collection.",
        ),
      ),
      parentDocumentId: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description(
          'Identifier for the parent document. Required to publish unless collectionId is provided',
        ),
      ),
      templateId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      publish: v.pipe(
        v.boolean(),
        v.description(
          'Whether this document should be immediately published and made visible to other workspace members.',
        ),
      ),
      fullWidth: v.pipe(
        v.boolean(),
        v.description('Whether the document should be displayed in full width'),
      ),
      preferences: v.pipe(
        v.nullable(
          v.partial(
            v.object({
              headingPrefix: v.pipe(
                v.picklist(['none', 'numeric', 'alphanumeric', 'outline']),
                v.description("Numbering style applied to the document's headings when rendered."),
              ),
            }),
          ),
        ),
        v.description(
          'Document-level display preferences. Only the fields supplied are updated; existing values for other preferences are preserved. Pass `null` to clear all preferences.',
        ),
      ),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Optionally set the created date in the past'),
      ),
      dataAttributes: v.pipe(
        v.array(
          v.object({
            dataAttributeId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Unique identifier for the data attribute.'),
            ),
            value: v.pipe(
              v.union([v.string(), v.boolean(), v.number()]),
              v.description(
                'The value of the data attribute. Can be a string, boolean, or number depending on the data attribute type.',
              ),
              v.metadata({ examples: ['In Progress'] }),
            ),
          }),
        ),
        v.description('Data attributes to be included on the document.'),
      ),
      ownerIds: v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.maxLength(5),
        ),
        v.description(
          'Identifiers of up to 5 users who own the document. Owners are responsible for the document and can manage its access.',
        ),
      ),
    }),
  ),
  response: v.partial(v.object({ data: DocumentSchema, policies: v.array(PolicySchema) })),
})

export const postDocumentsUpdateHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.string(),
      v.description(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
      v.metadata({ examples: ['hDYep1TPAM'] }),
    ),
    title: v.optional(
      v.pipe(v.pipe(v.string(), v.maxCodePoints(100)), v.description('The title of the document.')),
    ),
    text: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1536000)),
        v.description('The body of the document in markdown.'),
      ),
    ),
    icon: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Icon displayed alongside the document title')),
    ),
    color: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Color for the document icon (hex format)')),
    ),
    fullWidth: v.optional(
      v.pipe(v.boolean(), v.description('Whether the document should be displayed in full width')),
    ),
    preferences: v.optional(
      v.pipe(
        v.nullable(
          v.partial(
            v.object({
              headingPrefix: v.pipe(
                v.picklist(['none', 'numeric', 'alphanumeric', 'outline']),
                v.description("Numbering style applied to the document's headings when rendered."),
              ),
            }),
          ),
        ),
        v.description(
          'Document-level display preferences. Only the fields supplied are updated; existing values for other preferences are preserved. Pass `null` to clear all preferences.',
        ),
      ),
    ),
    templateId: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('Identifier for the template this document is based on'),
      ),
    ),
    collectionId: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('Identifier for the collection to move the document to'),
      ),
    ),
    insightsEnabled: v.optional(
      v.pipe(v.boolean(), v.description('Whether insights should be visible on the document')),
    ),
    editMode: v.optional(TextEditModeSchema),
    findText: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The text to find within the document when using `patch` editMode. This text will be replaced with the value of `text`. Required when `editMode` is `patch`.',
        ),
      ),
    ),
    publish: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether this document should be published and made visible to other workspace members, if a draft',
        ),
      ),
    ),
    lastRevision: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description(
          "If set, the update is rejected with a 409 response when the document's current revision number does not match this value. Use this for optimistic concurrency control to avoid overwriting changes made since the client last loaded the document.",
        ),
      ),
    ),
    dataAttributes: v.optional(
      v.pipe(
        v.nullable(
          v.array(
            v.object({
              dataAttributeId: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('Unique identifier for the data attribute.'),
              ),
              value: v.pipe(
                v.union([v.string(), v.boolean(), v.number()]),
                v.description(
                  'The value of the data attribute. Can be a string, boolean, or number depending on the data attribute type.',
                ),
                v.metadata({ examples: ['In Progress'] }),
              ),
            }),
          ),
        ),
        v.description(
          'Data attributes to be updated. Attributes not included will be removed from the document.',
        ),
      ),
    ),
    deprecatedReason: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(2000))),
        v.description(
          'The reason the document was archived or deleted. Can only be updated on an archived or deleted document.',
        ),
      ),
    ),
    ownerIds: v.optional(
      v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.maxLength(5),
        ),
        v.description(
          'Identifiers of up to 5 users who own the document. Owners are responsible for the document and can manage its access. Replaces the existing set of owners.',
        ),
      ),
    ),
  }),
  response: v.partial(v.object({ data: DocumentSchema, policies: v.array(PolicySchema) })),
})

export const postDocumentsTemplatizeHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    collectionId: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('Identifier for the collection where the template should be created'),
      ),
    ),
    publish: v.pipe(v.boolean(), v.description('Whether the new template should be published')),
  }),
  response: v.partial(v.object({ data: TemplateSchema, policies: v.array(PolicySchema) })),
})

export const postDocumentsUnpublishHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.string(),
      v.description(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
      v.metadata({ examples: ['hDYep1TPAM'] }),
    ),
    detach: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether to detach the document from the collection'),
    ),
  }),
  response: v.partial(v.object({ data: DocumentSchema, policies: v.array(PolicySchema) })),
})

export const postDocumentsMoveHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.string(),
      v.description(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
      v.metadata({ examples: ['hDYep1TPAM'] }),
    ),
    collectionId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    parentDocumentId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    index: v.optional(
      v.pipe(v.number(), v.description('The position index in the collection structure')),
    ),
  }),
  response: v.partial(
    v.object({
      data: v.partial(
        v.object({ documents: v.array(DocumentSchema), collections: v.array(CollectionSchema) }),
      ),
      policies: v.array(PolicySchema),
    }),
  ),
})

export const postDocumentsArchiveHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.string(),
      v.description(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
      v.metadata({ examples: ['hDYep1TPAM'] }),
    ),
    reason: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(2000))),
        v.description(
          'An optional reason for archiving the document. This is stored and returned as `deprecatedReason`.',
        ),
      ),
    ),
  }),
  response: v.partial(v.object({ data: DocumentSchema, policies: v.array(PolicySchema) })),
})

export const postDocumentsRestoreHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.string(),
      v.description(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
      v.metadata({ examples: ['hDYep1TPAM'] }),
    ),
    collectionId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifier for the collection to restore the document to.'),
      ),
    ),
    revisionId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifier for the revision to restore to.'),
      ),
    ),
  }),
  response: v.partial(v.object({ data: DocumentSchema, policies: v.array(PolicySchema) })),
})

export const postDocumentsDeleteHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.string(),
      v.description(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
      v.metadata({ examples: ['hDYep1TPAM'] }),
    ),
    permanent: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'If set to true the document will be destroyed with no way to recover rather than moved to the trash.',
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
    reason: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(2000))),
        v.description(
          'An optional reason for deleting the document. This is stored and returned as `deprecatedReason`.',
        ),
      ),
    ),
  }),
  response: v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
})

export const postDocumentsUsersHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.string(),
      v.description(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
      v.metadata({ examples: ['hDYep1TPAM'] }),
    ),
    query: v.optional(
      v.pipe(v.string(), v.description('If set, will filter the results by user name.')),
    ),
    userId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('If set, will filter the results to a specific user.'),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      data: v.array(UserSchema),
      pagination: PaginationSchema,
      policies: v.array(PolicySchema),
    }),
  ),
})

export const postDocumentsMembershipsHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.string(),
      v.description(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
      v.metadata({ examples: ['hDYep1TPAM'] }),
    ),
    query: v.optional(
      v.pipe(v.string(), v.description('If set, will filter the results by user name')),
    ),
    permission: v.optional(PermissionSchema),
  }),
  response: v.partial(
    v.object({
      data: v.partial(
        v.object({ users: v.array(UserSchema), memberships: v.array(MembershipSchema) }),
      ),
      pagination: PaginationSchema,
    }),
  ),
})

export const postDocumentsAddUserHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.string(),
      v.description(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
    ),
    userId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    permission: v.optional(PermissionSchema),
    owner: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether the user is an owner of the document. Owners are responsible for the document and can manage its access. An owner must be granted the manage permission.',
        ),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      data: v.partial(
        v.object({ users: v.array(UserSchema), memberships: v.array(MembershipSchema) }),
      ),
    }),
  ),
})

export const postDocumentsRemoveUserHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.string(),
      v.description(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
    ),
    userId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
})

export const postDocumentsArchivedHandler = defineHandler({
  json: v.intersect([
    PaginationSchema,
    SortingSchema,
    v.partial(
      v.object({
        collectionId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Optionally filter to a specific collection'),
        ),
      }),
    ),
  ]),
  response: v.partial(
    v.object({
      data: v.array(DocumentSchema),
      policies: v.array(PolicySchema),
      pagination: PaginationSchema,
    }),
  ),
})

export const postDocumentsDeletedHandler = defineHandler({
  json: v.intersect([
    PaginationSchema,
    SortingSchema,
    v.partial(
      v.object({
        filters: v.pipe(
          v.array(DocumentsDeletedFilterSchema),
          v.description(
            'Structured filter expression, evaluated as an AND of top-level entries. Supported fields are `deletedAt` (date) and `deletedById` (uuid, identifier of the user who deleted the document).',
          ),
        ),
      }),
    ),
  ]),
  response: v.partial(
    v.object({
      data: v.array(DocumentSchema),
      policies: v.array(PolicySchema),
      pagination: PaginationSchema,
    }),
  ),
})

export const postDocumentsDuplicateHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.string(),
      v.description(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
    ),
    title: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(100)),
        v.description('New title for the duplicated document'),
      ),
    ),
    recursive: v.optional(
      v.pipe(v.boolean(), v.description('Whether child documents should also be duplicated')),
    ),
    publish: v.optional(
      v.pipe(v.boolean(), v.description('Whether the new document should be published')),
    ),
    collectionId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifier for the collection the document should be copied to'),
      ),
    ),
    parentDocumentId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifier for the parent document the document should be copied to'),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      data: v.partial(v.object({ documents: v.array(DocumentSchema) })),
      policies: v.array(PolicySchema),
    }),
  ),
})

export const postDocumentsAddGroupHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.string(),
      v.description(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
    ),
    groupId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    permission: v.optional(PermissionSchema),
  }),
  response: v.partial(
    v.object({
      data: v.partial(v.object({ groupMemberships: v.array(CollectionGroupMembershipSchema) })),
    }),
  ),
})

export const postDocumentsRemoveGroupHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.string(),
      v.description(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
    ),
    groupId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
})

export const postDocumentsGroupMembershipsHandler = defineHandler({
  json: v.intersect([
    PaginationSchema,
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        ),
      ),
      query: v.optional(v.pipe(v.string(), v.description('Filter memberships by group names'))),
      permission: v.optional(PermissionSchema),
    }),
  ]),
  response: v.partial(
    v.object({
      data: v.partial(
        v.object({
          groups: v.array(GroupSchema),
          groupMemberships: v.array(CollectionGroupMembershipSchema),
        }),
      ),
      pagination: PaginationSchema,
    }),
  ),
})

export const postDocumentsEmptyTrashHandler = defineHandler({
  response: v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
})

export const postEventsListHandler = defineHandler({
  json: v.intersect([
    PaginationSchema,
    SortingSchema,
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description(
            'Filter to a specific event, e.g. "collections.create". Event names are in the format "objects.verb"',
          ),
        ),
        actorId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Filter to events performed by the selected user'),
        ),
        documentId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Filter to events performed in the selected document'),
        ),
        collectionId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Filter to events performed in the selected collection'),
        ),
        auditLog: v.pipe(
          v.boolean(),
          v.description(
            'Whether to return detailed events suitable for an audit log. Without this flag less detailed event types will be returned.',
          ),
        ),
      }),
    ),
  ]),
  response: v.partial(v.object({ data: v.array(EventSchema), pagination: PaginationSchema })),
})

export const postFileOperationsInfoHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the file operation.'),
    ),
  }),
  response: v.partial(v.object({ data: FileOperationSchema })),
})

export const postFileOperationsDeleteHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the file operation.'),
    ),
  }),
  response: v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
})

export const postFileOperationsRedirectHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the file operation.'),
    ),
  }),
})

export const postFileOperationsListHandler = defineHandler({
  json: v.intersect([
    PaginationSchema,
    SortingSchema,
    v.object({
      type: v.pipe(
        v.picklist(['export', 'import']),
        v.description('The type of fileOperation'),
        v.metadata({ examples: ['export'] }),
      ),
    }),
  ]),
  response: v.partial(
    v.object({ data: v.array(FileOperationSchema), pagination: PaginationSchema }),
  ),
})

export const postGroupMembershipsListHandler = defineHandler({
  json: v.intersect([
    PaginationSchema,
    v.partial(
      v.object({
        groupId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Filter to memberships for a specific group.'),
        ),
      }),
    ),
  ]),
  response: v.partial(
    v.object({
      data: v.partial(
        v.object({
          groupMemberships: v.array(GroupMembershipSchema),
          groups: v.array(GroupSchema),
          documents: v.array(DocumentSchema),
        }),
      ),
      pagination: PaginationSchema,
      policies: v.array(PolicySchema),
    }),
  ),
})

export const postGroupsInfoHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the group.'),
    ),
  }),
  response: v.partial(v.object({ data: GroupSchema, policies: v.array(PolicySchema) })),
})

export const postGroupsListHandler = defineHandler({
  json: v.intersect([
    PaginationSchema,
    SortingSchema,
    v.partial(
      v.object({
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Filter to groups including a specific user'),
        ),
        externalId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Filter to groups matching an external ID'),
        ),
        query: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Filter to groups matching a search query'),
        ),
      }),
    ),
  ]),
  response: v.partial(
    v.object({
      data: v.partial(
        v.object({
          groups: v.array(GroupSchema),
          groupMemberships: v.pipe(
            v.array(GroupMembershipSchema),
            v.description(
              'A preview of memberships in the group, note that this is not all memberships which can be queried from `groups.memberships`.',
            ),
          ),
        }),
      ),
      policies: v.array(PolicySchema),
      pagination: PaginationSchema,
    }),
  ),
})

export const postGroupsCreateHandler = defineHandler({
  json: v.object({
    name: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.metadata({ examples: ['Designers'] })),
    description: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(2000))),
        v.description('A short description of the group.'),
      ),
    ),
    icon: v.optional(
      v.pipe(v.nullable(v.string()), v.description('An icon or emoji to use as the group icon.')),
    ),
    color: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.regex(/^#[0-9A-Fa-f]{6}$/))),
        v.description('The color of the group icon in hex format.'),
      ),
    ),
  }),
  response: v.partial(v.object({ data: GroupSchema, policies: v.array(PolicySchema) })),
})

export const postGroupsUpdateHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    name: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.metadata({ examples: ['Designers'] })),
    icon: v.optional(
      v.pipe(v.nullable(v.string()), v.description('An icon or emoji to use as the group icon.')),
    ),
    color: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.regex(/^#[0-9A-Fa-f]{6}$/))),
        v.description('The color of the group icon in hex format.'),
      ),
    ),
  }),
  response: v.partial(v.object({ data: GroupSchema, policies: v.array(PolicySchema) })),
})

export const postGroupsDeleteHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
})

export const postGroupsMembershipsHandler = defineHandler({
  json: v.intersect([
    PaginationSchema,
    v.object({
      id: v.pipe(
        v.string(),
        v.description('Group id'),
        v.metadata({ examples: ['a32c2ee6-fbde-4654-841b-0eabdc71b812'] }),
      ),
      query: v.optional(
        v.pipe(
          v.string(),
          v.description('Filter memberships by user names'),
          v.metadata({ examples: ['jenny'] }),
        ),
      ),
    }),
  ]),
  response: v.partial(
    v.object({
      data: v.partial(
        v.object({ users: v.array(UserSchema), groupMemberships: v.array(GroupMembershipSchema) }),
      ),
      pagination: PaginationSchema,
    }),
  ),
})

export const postGroupsAddUserHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifier for the group'),
    ),
    userId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifier for the user to add to the group'),
    ),
    permission: v.optional(
      v.pipe(
        v.picklist(['member', 'admin']),
        v.description(
          "The permission level for the user within the group. When omitted for a new membership this defaults to `member`, and an existing membership's permission is left unchanged.",
        ),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      data: v.partial(
        v.object({
          users: v.array(UserSchema),
          groups: v.array(GroupSchema),
          groupMemberships: v.array(GroupMembershipSchema),
        }),
      ),
    }),
  ),
})

export const postGroupsRemoveUserHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifier for the group'),
    ),
    userId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifier for the user to remove from the group'),
    ),
  }),
  response: v.partial(v.object({ data: v.partial(v.object({ groups: v.array(GroupSchema) })) })),
})

export const postGroupsUpdateUserHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifier for the group'),
    ),
    userId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifier for the user whose membership should be updated'),
    ),
    permission: v.pipe(
      v.picklist(['member', 'admin']),
      v.description('The permission the user should have within the group'),
    ),
  }),
  response: v.partial(
    v.object({
      data: v.partial(
        v.object({
          users: v.array(UserSchema),
          groups: v.array(GroupSchema),
          groupMemberships: v.array(GroupMembershipSchema),
        }),
      ),
    }),
  ),
})

export const postNotificationsListHandler = defineHandler({
  json: v.intersect([
    PaginationSchema,
    v.partial(
      v.object({
        eventType: v.pipe(
          v.string(),
          v.description('Filter to notifications of a specific event type.'),
        ),
        archived: v.pipe(
          v.boolean(),
          v.description('When true, only archived notifications are returned.'),
        ),
      }),
    ),
  ]),
  response: v.partial(
    v.object({
      data: v.array(NotificationSchema),
      pagination: PaginationSchema,
      policies: v.array(PolicySchema),
    }),
  ),
})

export const postNotificationsUpdateHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the notification.'),
    ),
    viewedAt: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'The date and time the notification was viewed, or `null` to mark it unviewed.',
        ),
      ),
    ),
    archivedAt: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'The date and time the notification was archived, or `null` to unarchive it.',
        ),
      ),
    ),
  }),
  response: v.partial(v.object({ data: NotificationSchema, policies: v.array(PolicySchema) })),
})

export const postNotificationsUpdateAllHandler = defineHandler({
  json: v.partial(
    v.object({
      viewedAt: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'The date and time to mark notifications viewed, or `null` to mark them unviewed.',
        ),
      ),
      archivedAt: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The date and time to archive notifications, or `null` to unarchive them.'),
      ),
    }),
  ),
  response: v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
})

export const postOauthAuthenticationsListHandler = defineHandler({
  json: PaginationSchema,
  response: v.partial(
    v.object({
      data: v.array(OAuthAuthenticationSchema),
      policies: v.array(PolicySchema),
      pagination: PaginationSchema,
    }),
  ),
})

export const postOauthAuthenticationsDeleteHandler = defineHandler({
  json: v.object({
    oauthClientId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    scope: v.optional(v.array(v.string())),
  }),
  response: v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
})

export const postOauthClientsInfoHandler = defineHandler({
  json: v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier for the OAuth client.'),
      ),
      clientId: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description(
          "Public identifier for the OAuth client. This may also be the URL of a client ID metadata document, in which case the client's details are resolved from that document.",
        ),
        v.metadata({ examples: ['2bquf8avrpdv31par42a'] }),
      ),
    }),
  ),
  response: v.partial(v.object({ data: OAuthClientSchema, policies: v.array(PolicySchema) })),
})

export const postOauthClientsListHandler = defineHandler({
  json: PaginationSchema,
  response: v.partial(
    v.object({
      data: v.array(OAuthClientSchema),
      policies: v.array(PolicySchema),
      pagination: PaginationSchema,
    }),
  ),
})

export const postOauthClientsCreateHandler = defineHandler({
  json: v.object({
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(100)),
      v.description('Name of the OAuth client.'),
      v.metadata({ examples: ['My App'] }),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('A short description of this OAuth client.'),
        v.metadata({ examples: ["Integrate Acme Inc's services into Outline."] }),
      ),
    ),
    developerName: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(100)),
        v.description('The name of the developer who created this OAuth client.'),
        v.metadata({ examples: ['Acme Inc'] }),
      ),
    ),
    developerUrl: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('The URL of the developer who created this OAuth client.'),
        v.metadata({ examples: ['https://example.com'] }),
      ),
    ),
    avatarUrl: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('A URL pointing to an image representing the OAuth client.'),
      ),
    ),
    redirectUris: v.pipe(
      v.array(v.pipe(v.string(), v.maxCodePoints(1024))),
      v.description(
        'List of redirect URIs for the OAuth client. Each entry must be an absolute URL that includes a scheme, for example `https://example.com/callback`. Private-use URI schemes for native applications are also accepted, for example `com.example.app:/oauth2redirect` (see RFC 8252).',
      ),
      v.metadata({
        examples: [['https://example.com/callback', 'com.example.app:/oauth2redirect']],
      }),
    ),
    published: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether the OAuth client is available to other workspaces.'),
        v.metadata({ examples: [true] }),
      ),
    ),
  }),
  response: v.partial(v.object({ data: OAuthClientSchema, policies: v.array(PolicySchema) })),
})

export const postOauthClientsUpdateHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the OAuth client.'),
    ),
    name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(100)),
        v.description('Name of the OAuth client.'),
        v.metadata({ examples: ['My App'] }),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('A short description of this OAuth client.'),
        v.metadata({ examples: ["Integrate Acme Inc's services into Outline."] }),
      ),
    ),
    developerName: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(100)),
        v.description('The name of the developer who created this OAuth client.'),
        v.metadata({ examples: ['Acme Inc'] }),
      ),
    ),
    developerUrl: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('The URL of the developer who created this OAuth client.'),
        v.metadata({ examples: ['https://example.com'] }),
      ),
    ),
    avatarUrl: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('A URL pointing to an image representing the OAuth client.'),
      ),
    ),
    redirectUris: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.maxCodePoints(1024))),
        v.description(
          'List of redirect URIs for the OAuth client. Each entry must be an absolute URL that includes a scheme, for example `https://example.com/callback`. Private-use URI schemes for native applications are also accepted, for example `com.example.app:/oauth2redirect` (see RFC 8252).',
        ),
        v.metadata({
          examples: [['https://example.com/callback', 'com.example.app:/oauth2redirect']],
        }),
      ),
    ),
    published: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether the OAuth client is available to other workspaces.'),
        v.metadata({ examples: [true] }),
      ),
    ),
  }),
  response: v.partial(v.object({ data: OAuthClientSchema, policies: v.array(PolicySchema) })),
})

export const postOauthClientsRotateSecretHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the OAuth client.'),
    ),
  }),
  response: v.partial(v.object({ data: OAuthClientSchema, policies: v.array(PolicySchema) })),
})

export const postOauthClientsDeleteHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the OAuth client.'),
    ),
  }),
  response: v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
})

export const postPinsCreateHandler = defineHandler({
  json: v.object({
    documentId: v.pipe(
      v.string(),
      v.description(
        'Identifier for the document to pin. Either the UUID or the urlId is acceptable.',
      ),
    ),
    collectionId: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description(
          'Identifier for the collection to pin the document to. Omit to pin to the home screen.',
        ),
      ),
    ),
    index: v.optional(
      v.pipe(
        v.string(),
        v.description('An optional fractional index to control the position of the pin.'),
      ),
    ),
  }),
  response: v.partial(v.object({ data: PinSchema, policies: v.array(PolicySchema) })),
})

export const postPinsInfoHandler = defineHandler({
  json: v.object({
    documentId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifier for the pinned document.'),
    ),
    collectionId: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('Identifier for the collection. Omit to retrieve the home screen pin.'),
      ),
    ),
  }),
  response: v.partial(v.object({ data: PinSchema, policies: v.array(PolicySchema) })),
})

export const postPinsListHandler = defineHandler({
  json: v.intersect([
    PaginationSchema,
    v.partial(
      v.object({
        collectionId: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('The collection to list pins for. Omit to list home screen pins.'),
        ),
      }),
    ),
  ]),
  response: v.partial(
    v.object({
      data: v.array(PinSchema),
      pagination: PaginationSchema,
      policies: v.array(PolicySchema),
    }),
  ),
})

export const postPinsUpdateHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the pin.'),
    ),
    index: v.pipe(v.string(), v.description('The fractional index to move the pin to.')),
  }),
  response: v.partial(v.object({ data: PinSchema, policies: v.array(PolicySchema) })),
})

export const postPinsDeleteHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the pin.'),
    ),
  }),
  response: v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
})

export const postReactionsListHandler = defineHandler({
  json: v.intersect([
    PaginationSchema,
    v.object({
      commentId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifier for the comment to list reactions for.'),
      ),
    }),
  ]),
  response: v.partial(
    v.object({
      data: v.array(ReactionSchema),
      pagination: PaginationSchema,
      policies: v.array(PolicySchema),
    }),
  ),
})

export const postRevisionsInfoHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the revision.'),
    ),
  }),
  response: v.partial(v.object({ data: RevisionDetailSchema })),
})

export const postRevisionsListHandler = defineHandler({
  json: v.intersect([
    PaginationSchema,
    SortingSchema,
    v.partial(
      v.object({
        documentId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The document ID to retrieve revisions for'),
        ),
      }),
    ),
  ]),
  response: v.partial(v.object({ data: v.array(RevisionSchema), pagination: PaginationSchema })),
})

export const postRevisionsUpdateHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the revision.'),
    ),
    name: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description('The name of the revision, or `null` to remove an existing name.'),
    ),
  }),
  response: v.partial(v.object({ data: RevisionSchema })),
})

export const postRevisionsDeleteHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the revision.'),
    ),
  }),
  response: v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
})

export const postRevisionsExportHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the revision.'),
    ),
  }),
  response: v.partial(
    v.object({ data: v.partial(v.object({ fileOperation: FileOperationSchema })) }),
  ),
})

export const postSharesInfoHandler = defineHandler({
  json: v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'Unique identifier for the share. Either the UUID or the share slug is acceptable.',
        ),
      ),
      documentId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'Unique identifier for a document. One of id or documentId must be provided.',
        ),
      ),
    }),
  ),
  response: v.partial(v.object({ data: ShareSchema, policies: v.array(PolicySchema) })),
})

export const postSharesListHandler = defineHandler({
  json: v.intersect([
    PaginationSchema,
    SortingSchema,
    v.partial(
      v.object({
        query: v.pipe(
          v.string(),
          v.description('Filter to shared documents matching a search query'),
        ),
      }),
    ),
  ]),
  response: v.partial(
    v.object({
      data: v.array(ShareSchema),
      policies: v.array(PolicySchema),
      pagination: PaginationSchema,
    }),
  ),
})

export const postSharesCreateHandler = defineHandler({
  json: v.union([v.any(), v.any()]),
  response: v.partial(v.object({ data: ShareSchema, policies: v.array(PolicySchema) })),
})

export const postSharesUpdateHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    published: v.boolean(),
    title: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
        v.description(
          'Override title displayed on the publicly shared page. If not set the source document or collection title is used.',
        ),
      ),
    ),
    iconUrl: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(4096))),
        v.description(
          'URL of an icon to display on the publicly shared page, overriding the workspace branding.',
        ),
      ),
    ),
    expiresAt: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'Date and time when the share link should expire and no longer be usable. Set to `null` to remove an existing expiry.',
        ),
      ),
    ),
  }),
  response: v.partial(v.object({ data: ShareSchema, policies: v.array(PolicySchema) })),
})

export const postSharesRevokeHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
})

export const postStarsCreateHandler = defineHandler({
  json: v.partial(
    v.object({
      documentId: v.pipe(
        v.string(),
        v.description(
          'Identifier for the document to star. Either the UUID or the urlId is acceptable.',
        ),
      ),
      collectionId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      index: v.string(),
    }),
  ),
  response: v.partial(v.object({ data: StarSchema, policies: v.array(PolicySchema) })),
})

export const postStarsListHandler = defineHandler({
  json: PaginationSchema,
  response: v.partial(
    v.object({
      data: v.partial(v.object({ stars: v.array(StarSchema), documents: v.array(DocumentSchema) })),
      pagination: PaginationSchema,
      policies: v.array(PolicySchema),
    }),
  ),
})

export const postStarsUpdateHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    index: v.string(),
  }),
  response: v.partial(v.object({ data: StarSchema, policies: v.array(PolicySchema) })),
})

export const postStarsDeleteHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
})

export const postSubscriptionsListHandler = defineHandler({
  json: v.intersect([
    PaginationSchema,
    v.object({
      event: v.pipe(
        v.literal('documents'),
        v.description('The type of event that is subscribed to.'),
      ),
      documentId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Filter to subscriptions for this document. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
          ),
        ),
      ),
      collectionId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'Filter to subscriptions for this collection. Provide exactly one of documentId or collectionId.',
          ),
        ),
      ),
    }),
  ]),
  response: v.partial(
    v.object({
      data: v.array(SubscriptionSchema),
      pagination: PaginationSchema,
      policies: v.array(PolicySchema),
    }),
  ),
})

export const postSubscriptionsInfoHandler = defineHandler({
  json: v.object({
    event: v.pipe(
      v.literal('documents'),
      v.description('The type of event that is subscribed to.'),
    ),
    documentId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The subscribed document. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
        ),
      ),
    ),
    collectionId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'The subscribed collection. Provide exactly one of documentId or collectionId.',
        ),
      ),
    ),
  }),
  response: v.partial(v.object({ data: SubscriptionSchema, policies: v.array(PolicySchema) })),
})

export const postSubscriptionsCreateHandler = defineHandler({
  json: v.object({
    event: v.pipe(v.literal('documents'), v.description('The type of event to subscribe to.')),
    documentId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The document to subscribe to. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
        ),
      ),
    ),
    collectionId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'The collection to subscribe to. Provide exactly one of documentId or collectionId.',
        ),
      ),
    ),
  }),
  response: v.partial(v.object({ data: SubscriptionSchema, policies: v.array(PolicySchema) })),
})

export const postSubscriptionsDeleteHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the subscription.'),
    ),
  }),
  response: v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
})

export const postTemplatesCreateHandler = defineHandler({
  json: v.object({
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Optionally provide a specific UUID for the template.'),
      ),
    ),
    title: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('The title of the template. Required when publishing.'),
      ),
    ),
    data: v.optional(
      v.pipe(
        v.object({}),
        v.description(
          'The body of the template as a Prosemirror document. Required when publishing.',
        ),
      ),
    ),
    icon: v.optional(
      v.pipe(v.nullable(v.string()), v.description('An emoji to use as the template icon.')),
    ),
    color: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.regex(/^#[0-9A-Fa-f]{6}$/))),
        v.description('The color of the template icon in hex format.'),
      ),
    ),
    collectionId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifier for the collection to which the template belongs.'),
      ),
    ),
    publish: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Whether the template is available to other members. Set to false to create a draft that is only visible to its creator.',
      ),
    ),
  }),
  response: v.partial(v.object({ data: TemplateSchema, policies: v.array(PolicySchema) })),
})

export const postTemplatesListHandler = defineHandler({
  json: v.intersect([
    PaginationSchema,
    SortingSchema,
    v.partial(
      v.object({
        collectionId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Optionally filter to a specific collection'),
        ),
        query: v.pipe(v.string(), v.description('Search query to filter templates by title')),
      }),
    ),
  ]),
  response: v.partial(
    v.object({
      data: v.array(TemplateSchema),
      policies: v.array(PolicySchema),
      pagination: PaginationSchema,
    }),
  ),
})

export const postTemplatesInfoHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.string(),
      v.description(
        'Unique identifier for the template. Either the UUID or the urlId is acceptable.',
      ),
    ),
  }),
  response: v.partial(v.object({ data: TemplateSchema, policies: v.array(PolicySchema) })),
})

export const postTemplatesUpdateHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.string(),
      v.description(
        'Unique identifier for the template. Either the UUID or the urlId is acceptable.',
      ),
    ),
    title: v.optional(v.pipe(v.string(), v.description('The title of the template.'))),
    data: v.optional(
      v.pipe(v.object({}), v.description('The body of the template as a Prosemirror document.')),
    ),
    icon: v.optional(
      v.pipe(v.nullable(v.string()), v.description('An emoji to use as the template icon.')),
    ),
    color: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.regex(/^#[0-9A-Fa-f]{6}$/))),
        v.description('The color of the template icon in hex format.'),
      ),
    ),
    fullWidth: v.optional(
      v.pipe(v.boolean(), v.description('Whether the template should be displayed full width.')),
    ),
    collectionId: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description(
          'Identifier for the collection to which the template belongs. Set to null for a workspace-wide template.',
        ),
      ),
    ),
    publish: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Set to true to publish a draft template so it becomes available to other members.',
        ),
      ),
    ),
  }),
  response: v.partial(v.object({ data: TemplateSchema, policies: v.array(PolicySchema) })),
})

export const postTemplatesDeleteHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.string(),
      v.description(
        'Unique identifier for the template. Either the UUID or the urlId is acceptable.',
      ),
    ),
  }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const postTemplatesRestoreHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.string(),
      v.description(
        'Unique identifier for the template. Either the UUID or the urlId is acceptable.',
      ),
    ),
  }),
  response: v.partial(v.object({ data: TemplateSchema, policies: v.array(PolicySchema) })),
})

export const postTemplatesDuplicateHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.string(),
      v.description(
        'Unique identifier for the template to duplicate. Either the UUID or the urlId is acceptable.',
      ),
    ),
    title: v.optional(
      v.pipe(v.string(), v.description('Override the title of the duplicated template.')),
    ),
    collectionId: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description(
          "Identifier for the collection to place the duplicated template in. If not provided, uses the original template's collection.",
        ),
      ),
    ),
  }),
  response: v.partial(v.object({ data: TemplateSchema, policies: v.array(PolicySchema) })),
})

export const postUserMembershipsListHandler = defineHandler({
  json: PaginationSchema,
  response: v.partial(
    v.object({
      data: v.partial(
        v.object({ memberships: v.array(MembershipSchema), documents: v.array(DocumentSchema) }),
      ),
      pagination: PaginationSchema,
      policies: v.array(PolicySchema),
    }),
  ),
})

export const postUserMembershipsUpdateHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the membership.'),
    ),
    index: v.pipe(
      v.string(),
      v.description('The fractional index to move the document to in the sidebar.'),
    ),
  }),
  response: v.partial(v.object({ data: MembershipSchema, policies: v.array(PolicySchema) })),
})

export const postUsersInviteHandler = defineHandler({
  json: v.object({
    invites: v.array(InviteSchema),
    suppressEmail: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'If true, the invitation emails will not be sent to the invited users. Defaults to false.',
        ),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      data: v.partial(v.object({ sent: v.array(InviteSchema), users: v.array(UserSchema) })),
    }),
  ),
})

export const postUsersInfoHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the user.'),
    ),
  }),
  response: v.partial(v.object({ data: UserSchema, policies: v.array(PolicySchema) })),
})

export const postUsersListHandler = defineHandler({
  json: v.intersect([
    PaginationSchema,
    SortingSchema,
    v.partial(
      v.object({
        query: v.pipe(v.string(), v.metadata({ examples: ['jane'] })),
        filters: v.pipe(
          v.array(UserFilterSchema),
          v.description(
            'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `emails`, `role` or `filter` parameters.',
          ),
        ),
        emails: v.pipe(
          v.array(v.string()),
          v.description(
            'Array of emails. Deprecated – prefer the `filters` parameter with an `email` field and the `in` operator.',
          ),
          v.metadata({
            examples: [['jane.crandall@mail.com', 'prudence.crandall@mail.com']],
            deprecated: true,
          }),
        ),
        filter: v.pipe(
          v.picklist(['all', 'invited', 'active', 'suspended']),
          v.description(
            'The status to filter by. Deprecated – prefer the `filters` parameter (for example filter on `suspendedAt` or `lastActiveAt`).',
          ),
          v.metadata({ deprecated: true }),
        ),
        role: v.pipe(
          UserRoleSchema,
          v.description(
            'The role to filter by. Deprecated – prefer the `filters` parameter with a `role` field.',
          ),
          v.metadata({ deprecated: true }),
        ),
      }),
    ),
  ]),
  response: v.partial(
    v.object({
      data: v.array(UserSchema),
      policies: v.array(PolicySchema),
      pagination: PaginationSchema,
    }),
  ),
})

export const postUsersUpdateHandler = defineHandler({
  json: v.partial(
    v.object({
      name: v.pipe(v.string(), v.maxCodePoints(255)),
      language: v.string(),
      avatarUrl: v.pipe(v.string(), v.url()),
      preferences: v.pipe(
        v.partial(
          v.object({
            sidebarSectionOrder: v.pipe(
              v.array(v.picklist(['starred', 'shared', 'collections'])),
              v.description(
                'The order in which the top-level sections appear in the sidebar of the app UI.',
              ),
            ),
          }),
        ),
        v.description(
          'User-level preference flags. Only the fields supplied are updated; existing values for other preferences are preserved.',
        ),
      ),
    }),
  ),
  response: v.partial(v.object({ data: UserSchema, policies: v.array(PolicySchema) })),
})

export const postUsersUpdateRoleHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the user.'),
    ),
    role: UserRoleSchema,
  }),
  response: v.partial(v.object({ data: UserSchema, policies: v.array(PolicySchema) })),
})

export const postUsersSuspendHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the user.'),
    ),
  }),
  response: v.partial(v.object({ data: UserSchema, policies: v.array(PolicySchema) })),
})

export const postUsersActivateHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the user.'),
    ),
  }),
  response: v.partial(v.object({ data: UserSchema, policies: v.array(PolicySchema) })),
})

export const postUsersDeleteHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the user.'),
    ),
  }),
  response: v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
})

export const postUsersResendInviteHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifier for the invited user.'),
    ),
  }),
  response: v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
})

export const postUsersNotificationsSubscribeHandler = defineHandler({
  json: v.partial(
    v.object({
      eventType: v.pipe(
        v.picklist([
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
        ]),
        v.description('The notification event type to subscribe to.'),
      ),
    }),
  ),
  response: v.partial(v.object({ data: UserSchema })),
})

export const postUsersNotificationsUnsubscribeHandler = defineHandler({
  json: v.partial(
    v.object({
      eventType: v.pipe(
        v.picklist([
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
        ]),
        v.description('The notification event type to unsubscribe from.'),
      ),
    }),
  ),
  response: v.partial(v.object({ data: UserSchema })),
})

export const postViewsListHandler = defineHandler({
  json: v.intersect([
    PaginationSchema,
    v.object({
      documentId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The document ID to retrieve views for'),
      ),
      includeSuspended: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Whether to include views from suspended users'),
      ),
    }),
  ]),
  response: v.partial(v.object({ data: v.array(ViewSchema), pagination: PaginationSchema })),
})

export const postWebhookSubscriptionsListHandler = defineHandler({
  json: v.intersect([
    PaginationSchema,
    SortingSchema,
    v.partial(
      v.object({
        query: v.pipe(
          v.string(),
          v.description('Search query to filter webhook subscriptions by name.'),
        ),
      }),
    ),
  ]),
  response: v.partial(
    v.object({ data: v.array(WebhookSubscriptionSchema), pagination: PaginationSchema }),
  ),
})

export const postWebhookSubscriptionsCreateHandler = defineHandler({
  json: v.object({
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('A descriptive name for the webhook subscription.'),
      v.metadata({ examples: ['Production webhook'] }),
    ),
    url: v.pipe(
      v.pipe(v.string(), v.url(), v.maxCodePoints(1024)),
      v.description(
        'The URL that receives webhook requests. Cloud-hosted workspaces require an HTTPS URL.',
      ),
      v.metadata({ examples: ['https://example.com/webhooks/outline'] }),
    ),
    secret: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('An optional secret used to sign webhook requests.'),
        v.metadata({ examples: ['ol_whs_1234567890abcdef'] }),
      ),
    ),
    events: v.pipe(
      v.array(v.string()),
      v.description(
        'Event names or namespaces that trigger the webhook. Use `*` to subscribe to all events.',
      ),
      v.metadata({ examples: [['documents.create', 'documents.update']] }),
    ),
  }),
  response: v.partial(v.object({ data: WebhookSubscriptionSchema })),
})

export const postWebhookSubscriptionsUpdateHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the webhook subscription.'),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('A descriptive name for the webhook subscription.'),
      v.metadata({ examples: ['Production webhook'] }),
    ),
    url: v.pipe(
      v.pipe(v.string(), v.url(), v.maxCodePoints(1024)),
      v.description(
        'The URL that receives webhook requests. Cloud-hosted workspaces require an HTTPS URL.',
      ),
      v.metadata({ examples: ['https://example.com/webhooks/outline'] }),
    ),
    secret: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('An optional secret used to sign webhook requests.'),
        v.metadata({ examples: ['ol_whs_1234567890abcdef'] }),
      ),
    ),
    events: v.pipe(
      v.array(v.string()),
      v.description(
        'Event names or namespaces that trigger the webhook. Use `*` to subscribe to all events.',
      ),
      v.metadata({ examples: [['documents.create', 'documents.update']] }),
    ),
  }),
  response: v.partial(v.object({ data: WebhookSubscriptionSchema })),
})

export const postWebhookSubscriptionsDeleteHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the webhook subscription.'),
    ),
  }),
  response: v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
})
