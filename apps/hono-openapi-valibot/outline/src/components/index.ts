import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const PermissionSchema = v.pipe(
  v.picklist(['read', 'read_write']),
  v.metadata({ ref: 'Permission' }),
)

export type Permission = v.InferOutput<typeof PermissionSchema>

export const TextEditModeSchema = v.pipe(
  v.pipe(
    v.picklist(['append', 'prepend', 'replace', 'patch']),
    v.description(
      'The editing mode for text updates to a document. When set to `patch`, the `findText` parameter is required and the existing occurrence of `findText` will be replaced with the value of `text`.',
    ),
  ),
  v.metadata({ ref: 'TextEditMode' }),
)

export type TextEditMode = v.InferOutput<typeof TextEditModeSchema>

export const UserRoleSchema = v.pipe(
  v.picklist(['admin', 'member', 'viewer', 'guest']),
  v.metadata({ ref: 'UserRole' }),
)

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

export const UserSchema: v.GenericSchema<UserType> = v.pipe(
  v.partial(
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
        v.description(
          'A color representing the user, used in the UI for avatars without an image.',
        ),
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
        v.description(
          'The date and time that this user first signed in or was invited as a guest.',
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
  ),
  v.metadata({ ref: 'User' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const AccessRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AccessRequest' }),
)

export type AccessRequest = v.InferOutput<typeof AccessRequestSchema>

export const AttachmentSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Attachment' }),
)

export type Attachment = v.InferOutput<typeof AttachmentSchema>

export const PaginationSchema = v.pipe(
  v.partial(
    v.object({
      offset: v.pipe(v.number(), v.metadata({ examples: [0] })),
      limit: v.pipe(v.number(), v.metadata({ examples: [25] })),
    }),
  ),
  v.metadata({ ref: 'Pagination' }),
)

export type Pagination = v.InferOutput<typeof PaginationSchema>

export const SortingSchema = v.pipe(
  v.partial(
    v.object({
      sort: v.pipe(v.string(), v.metadata({ examples: ['updatedAt'] })),
      direction: v.pipe(v.picklist(['ASC', 'DESC']), v.metadata({ examples: ['DESC'] })),
    }),
  ),
  v.metadata({ ref: 'Sorting' }),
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
  v.pipe(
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
  ),
  v.metadata({ ref: 'DocumentFilter' }),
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
  v.pipe(
    v.union([
      v.pipe(
        v.object({
          field: v.pipe(
            v.picklist(['deletedAt', 'deletedById']),
            v.description('Name of the field to filter on.'),
          ),
          operator: v.pipe(
            v.picklist([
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
            ]),
            v.description(
              'Comparison operator to apply. `deletedById` only supports `eq` and `in`.',
            ),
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
  ),
  v.metadata({ ref: 'DocumentsDeletedFilter' }),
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
  v.pipe(
    v.union([
      v.pipe(
        v.object({
          field: v.pipe(
            v.picklist([
              'name',
              'createdAt',
              'updatedAt',
              'archivedAt',
              'createdById',
              'permission',
            ]),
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
  ),
  v.metadata({ ref: 'CollectionFilter' }),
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
  v.pipe(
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
  ),
  v.metadata({ ref: 'UserFilter' }),
)

export type UserFilter = v.InferOutput<typeof UserFilterSchema>

type NavigationNodeType = {
  id?: string | undefined
  title?: string | undefined
  url?: string | undefined
  children?: NavigationNodeType[] | undefined
}

export const NavigationNodeSchema: v.GenericSchema<NavigationNodeType> = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'NavigationNode' }),
)

export type NavigationNode = v.InferOutput<typeof NavigationNodeSchema>

export const PlanSchema = v.pipe(
  v.pipe(
    v.picklist(['community', 'standard', 'business', 'enterprise', 'legacy']),
    v.description('The subscription plan that a workspace is on.'),
  ),
  v.metadata({ ref: 'Plan' }),
)

export type Plan = v.InferOutput<typeof PlanSchema>

export const PlanFeatureSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'PlanFeature' }),
)

export type PlanFeature = v.InferOutput<typeof PlanFeatureSchema>

export const TeamSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Team' }),
)

export type Team = v.InferOutput<typeof TeamSchema>

export const AuthSchema = v.pipe(
  v.partial(v.object({ user: UserSchema, team: TeamSchema })),
  v.metadata({ ref: 'Auth' }),
)

export type Auth = v.InferOutput<typeof AuthSchema>

export const CollectionSchema = v.pipe(
  v.object({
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
            v.object({
              externalId: v.string(),
              externalName: v.string(),
              createdByName: v.string(),
            }),
          ),
        ),
        v.description(
          'Metadata about the external source this collection was imported from, if any.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'Collection' }),
)

export type Collection = v.InferOutput<typeof CollectionSchema>

export const CommentSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Comment' }),
)

export type Comment = v.InferOutput<typeof CommentSchema>

export const DataAttributeDataTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['string', 'number', 'boolean', 'list']),
    v.description('The data type of the attribute value.'),
  ),
  v.metadata({ ref: 'DataAttributeDataType' }),
)

export type DataAttributeDataType = v.InferOutput<typeof DataAttributeDataTypeSchema>

export const DataAttributeOptionsSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DataAttributeOptions' }),
)

export type DataAttributeOptions = v.InferOutput<typeof DataAttributeOptionsSchema>

export const DataAttributeSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DataAttribute' }),
)

export type DataAttribute = v.InferOutput<typeof DataAttributeSchema>

export const DocumentDataAttributeSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DocumentDataAttribute' }),
)

export type DocumentDataAttribute = v.InferOutput<typeof DocumentDataAttributeSchema>

export const DocumentSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Document' }),
)

export type Document = v.InferOutput<typeof DocumentSchema>

export const DocumentInsightSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DocumentInsight' }),
)

export type DocumentInsight = v.InferOutput<typeof DocumentInsightSchema>

export const EventSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Event' }),
)

export type Event = v.InferOutput<typeof EventSchema>

export const ErrorSchema = v.pipe(
  v.partial(
    v.object({
      ok: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      error: v.string(),
      message: v.string(),
      status: v.number(),
      data: v.object({}),
    }),
  ),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const FileOperationSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'FileOperation' }),
)

export type FileOperation = v.InferOutput<typeof FileOperationSchema>

export const GroupSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Group' }),
)

export type Group = v.InferOutput<typeof GroupSchema>

export const OAuthClientSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'OAuthClient' }),
)

export type OAuthClient = v.InferOutput<typeof OAuthClientSchema>

export const OAuthAuthenticationSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'OAuthAuthentication' }),
)

export type OAuthAuthentication = v.InferOutput<typeof OAuthAuthenticationSchema>

export const RevisionSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Revision' }),
)

export type Revision = v.InferOutput<typeof RevisionSchema>

export const RevisionDetailSchema = v.pipe(
  v.intersect([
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
  ]),
  v.metadata({ ref: 'RevisionDetail' }),
)

export type RevisionDetail = v.InferOutput<typeof RevisionDetailSchema>

export const ShareSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Share' }),
)

export type Share = v.InferOutput<typeof ShareSchema>

export const StarSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Star' }),
)

export type Star = v.InferOutput<typeof StarSchema>

export const InviteSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('The full name of the user being invited')),
      email: v.pipe(v.string(), v.description('The email address to invite')),
      role: UserRoleSchema,
    }),
  ),
  v.metadata({ ref: 'Invite' }),
)

export type Invite = v.InferOutput<typeof InviteSchema>

export const CollectionStatusSchema = v.pipe(
  v.literal('archived'),
  v.metadata({ ref: 'CollectionStatus' }),
)

export type CollectionStatus = v.InferOutput<typeof CollectionStatusSchema>

export const MembershipSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Membership' }),
)

export type Membership = v.InferOutput<typeof MembershipSchema>

export const SearchResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SearchResult' }),
)

export type SearchResult = v.InferOutput<typeof SearchResultSchema>

export const AbilitySchema = v.pipe(
  v.pipe(
    v.union([v.array(v.string()), v.boolean()]),
    v.description('A single permission granted by a policy'),
    v.metadata({ examples: [true] }),
  ),
  v.metadata({ ref: 'Ability' }),
)

export type Ability = v.InferOutput<typeof AbilitySchema>

export const PolicySchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Policy' }),
)

export type Policy = v.InferOutput<typeof PolicySchema>

export const GroupMembershipSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'GroupMembership' }),
)

export type GroupMembership = v.InferOutput<typeof GroupMembershipSchema>

export const CollectionGroupMembershipSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'CollectionGroupMembership' }),
)

export type CollectionGroupMembership = v.InferOutput<typeof CollectionGroupMembershipSchema>

export const TemplateSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Template' }),
)

export type Template = v.InferOutput<typeof TemplateSchema>

export const WebhookSubscriptionSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'WebhookSubscription' }),
)

export type WebhookSubscription = v.InferOutput<typeof WebhookSubscriptionSchema>

export const ViewSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'View' }),
)

export type View = v.InferOutput<typeof ViewSchema>

export const ApiKeySchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ApiKey' }),
)

export type ApiKey = v.InferOutput<typeof ApiKeySchema>

export const PinSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Pin' }),
)

export type Pin = v.InferOutput<typeof PinSchema>

export const SubscriptionSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Subscription' }),
)

export type Subscription = v.InferOutput<typeof SubscriptionSchema>

export const NotificationSchema = v.pipe(
  v.partial(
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
      event: v.pipe(
        v.string(),
        v.description('The type of event that triggered the notification.'),
      ),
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
  ),
  v.metadata({ ref: 'Notification' }),
)

export type Notification = v.InferOutput<typeof NotificationSchema>

export const ReactionSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Reaction' }),
)

export type Reaction = v.InferOutput<typeof ReactionSchema>

export const RetryAfterHeaderSchema = resolver(v.pipe(v.number(), v.integer()))
export const RateLimitLimitHeaderSchema = resolver(v.pipe(v.number(), v.integer()))
export const RateLimitRemainingHeaderSchema = resolver(v.pipe(v.number(), v.integer()))
export const RateLimitResetHeaderSchema = resolver(v.string())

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
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
}
export const ValidationResponse = {
  description: 'The request failed one or more validations.',
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
}
export const UnauthorizedResponse = {
  description: 'The current API key is not authorized to perform this action.',
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
}
export const UnauthenticatedResponse = {
  description: 'The API key is missing or otherwise invalid.',
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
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
        v.partial(
          v.object({
            ok: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
            error: v.pipe(v.string(), v.metadata({ examples: ['rate_limit_exceeded'] })),
            status: v.pipe(v.number(), v.metadata({ examples: [429] })),
          }),
        ),
      ),
    },
  },
}
