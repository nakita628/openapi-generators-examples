import { resolver } from 'hono-openapi'
import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const PermissionSchema = type("'read' | 'read_write'").configure({ ref: 'Permission' })

export type Permission = typeof PermissionSchema.infer

export const TextEditModeSchema = type("'append' | 'prepend' | 'replace' | 'patch'")
  .describe(
    'The editing mode for text updates to a document. When set to `patch`, the `findText` parameter is required and the existing occurrence of `findText` will be replaced with the value of `text`.',
  )
  .configure({ ref: 'TextEditMode' })

export type TextEditMode = typeof TextEditModeSchema.infer

export const UserRoleSchema = type("'admin' | 'member' | 'viewer' | 'guest'").configure({
  ref: 'UserRole',
})

export type UserRole = typeof UserRoleSchema.infer

export const UserSchema = scope({
  UserRoleSchema: UserRoleSchema,
  UserSchema: {
    'id?': ['string.uuid', '@', 'Unique identifier for the object.'],
    'name?': [
      'string',
      '@',
      'The name of this user, it is migrated from Slack or Google Workspace when the SSO connection is made but can be changed if necessary.',
    ],
    'avatarUrl?': [
      'string.url',
      '@',
      'The URL for the image associated with this user, it will be displayed in the application UI and email notifications.',
    ],
    'color?': [
      'string',
      '@',
      'A color representing the user, used in the UI for avatars without an image.',
    ],
    'email?': [
      'string.email',
      '@',
      'The email associated with this user, it is migrated from Slack or Google Workspace when the SSO connection is made but can be changed if necessary.',
    ],
    'role?': 'UserRoleSchema',
    'isSuspended?': ['boolean', '@', 'Whether this user has been suspended.'],
    'lastActiveAt?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe(
        'The last time this user made an API request, this value is updated at most every 5 minutes.',
      ),
    'timezone?': ['string | null', '@', 'The timezone this user has registered.'],
    'createdAt?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The date and time that this user first signed in or was invited as a guest.'),
    'updatedAt?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The date and time that this user was last updated.'),
    'deletedAt?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe('The date and time that this user was deleted, if applicable.'),
    'invitedBy?': [
      'UserSchema | null',
      '@',
      'The user that invited this user, if they were invited. Only included in responses to admin users.',
    ],
  },
})
  .export()
  .UserSchema.configure({ ref: 'User' })

export type User = typeof UserSchema.infer

export const AccessRequestSchema = type({
  'id?': type('string.uuid').describe('Unique identifier for the object.'),
  'documentId?': type('string.uuid').describe('Identifier for the document this request is for.'),
  'userId?': type('string.uuid').describe('Identifier for the user that made the request.'),
  'user?': UserSchema,
  'teamId?': type('string.uuid').describe('Identifier for the workspace the request belongs to.'),
  'status?': type("'pending' | 'approved' | 'dismissed'").describe(
    'The current status of the access request.',
  ),
  'responderId?': type('string.uuid | null').describe(
    'Identifier for the user that responded to the request, if any.',
  ),
  'responder?': UserSchema,
  'respondedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date and time the request was responded to, if any.'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time that this object was created'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time that this object was last changed'),
}).configure({ ref: 'AccessRequest' })

export type AccessRequest = typeof AccessRequestSchema.infer

export const AttachmentSchema = type({
  'contentType?': 'string',
  'size?': type('string').describe(
    'The size of the attachment in bytes. Returned as a string as the value may exceed the safe integer range.',
  ),
  'name?': 'string',
  'url?': 'string.url',
  'documentId?': type('string.uuid | null').describe(
    'Identifier for the associated document, if any.',
  ),
  'userId?': type('string.uuid').describe('Identifier for the user that created the attachment.'),
}).configure({ ref: 'Attachment' })

export type Attachment = typeof AttachmentSchema.infer

export const PaginationSchema = type({ 'offset?': 'number', 'limit?': 'number' }).configure({
  ref: 'Pagination',
})

export type Pagination = typeof PaginationSchema.infer

export const SortingSchema = type({ 'sort?': 'string', 'direction?': "'ASC' | 'DESC'" }).configure({
  ref: 'Sorting',
})

export type Sorting = typeof SortingSchema.infer

export const DocumentFilterSchema = scope({
  DocumentFilterSchema: [
    [
      [
        {
          field: [
            "'createdAt' | 'updatedAt' | 'publishedAt' | 'archivedAt' | 'title' | 'templateId' | 'collectionId' | 'createdById' | 'userId' | 'ownerIds' | 'documentId' | 'parentDocumentId'",
            '@',
            'Name of the document field to filter on.',
          ],
          operator: [
            "'eq' | 'neq' | 'lt' | 'lte' | 'gt' | 'gte' | 'contains' | 'startsWith' | 'endsWith' | 'containsStrict' | 'startsWithStrict' | 'endsWithStrict' | 'in' | 'notIn' | 'isNull' | 'isNotNull'",
            '@',
            'Comparison operator to apply. Note that some fields only accept a subset of operators – for example `createdById`, `userId`, `ownerIds` and `documentId` only support `eq` and `in`.',
          ],
          'value?': [
            'unknown',
            '@',
            'Value to compare against. May be a string, number, boolean or array of these depending on the field and operator. Date fields accept an ISO 8601 date or an ISO 8601 duration (relative to now). Omit for `isNull` and `isNotNull`.',
          ],
        },
        '@',
        'A condition that compares a document field against a value.',
      ],
      '|',
      [
        { operator: "'AND' | 'OR'", filters: 'DocumentFilterSchema[]' },
        '@',
        'A logical group that combines nested filters with an `AND` or `OR` operator. Groups may themselves contain further groups.',
      ],
    ],
    '@',
    'A single filter node, either a leaf condition matching a document field or a group combining nested filters with a logical operator.',
  ],
})
  .export()
  .DocumentFilterSchema.configure({ ref: 'DocumentFilter' })

export type DocumentFilter = typeof DocumentFilterSchema.infer

export const DocumentsDeletedFilterSchema = scope({
  DocumentsDeletedFilterSchema: [
    [
      [
        {
          field: ["'deletedAt' | 'deletedById'", '@', 'Name of the field to filter on.'],
          operator: [
            "'eq' | 'neq' | 'lt' | 'lte' | 'gt' | 'gte' | 'in' | 'notIn' | 'isNull' | 'isNotNull'",
            '@',
            'Comparison operator to apply. `deletedById` only supports `eq` and `in`.',
          ],
          'value?': [
            'unknown',
            '@',
            'Value to compare against. `deletedAt` accepts an ISO 8601 date or an ISO 8601 duration (relative to now); `deletedById` accepts a user UUID (or an array of UUIDs with `in`/`notIn`). Omit for `isNull` and `isNotNull`.',
          ],
        },
        '@',
        'A condition that compares a deleted-document field against a value.',
      ],
      '|',
      [
        { operator: "'AND' | 'OR'", filters: 'DocumentsDeletedFilterSchema[]' },
        '@',
        'A logical group that combines nested filters with an `AND` or `OR` operator. Groups may themselves contain further groups.',
      ],
    ],
    '@',
    'A single filter node for `/documents.deleted`, either a leaf condition matching a supported field or a group combining nested filters with a logical operator.',
  ],
})
  .export()
  .DocumentsDeletedFilterSchema.configure({ ref: 'DocumentsDeletedFilter' })

export type DocumentsDeletedFilter = typeof DocumentsDeletedFilterSchema.infer

export const CollectionFilterSchema = scope({
  CollectionFilterSchema: [
    [
      [
        {
          field: [
            "'name' | 'createdAt' | 'updatedAt' | 'archivedAt' | 'createdById' | 'permission'",
            '@',
            'Name of the collection field to filter on.',
          ],
          operator: [
            "'eq' | 'neq' | 'lt' | 'lte' | 'gt' | 'gte' | 'contains' | 'startsWith' | 'endsWith' | 'containsStrict' | 'startsWithStrict' | 'endsWithStrict' | 'in' | 'notIn' | 'isNull' | 'isNotNull'",
            '@',
            'Comparison operator to apply. Note that some fields only accept a subset of operators – for example `permission` only supports `eq`, `neq`, `in`, `notIn`, `isNull` and `isNotNull`.',
          ],
          'value?': [
            'unknown',
            '@',
            'Value to compare against. May be a string, boolean or array of these depending on the field and operator. Date fields accept an ISO 8601 date or an ISO 8601 duration (relative to now). `permission` accepts a `Permission` enum value (or an array with `in`/`notIn`). Omit for `isNull` and `isNotNull`.',
          ],
        },
        '@',
        'A condition that compares a collection field against a value.',
      ],
      '|',
      [
        { operator: "'AND' | 'OR'", filters: 'CollectionFilterSchema[]' },
        '@',
        'A logical group that combines nested filters with an `AND` or `OR` operator. Groups may themselves contain further groups.',
      ],
    ],
    '@',
    'A single filter node for `/collections.list`, either a leaf condition matching a collection field or a group combining nested filters with a logical operator.',
  ],
})
  .export()
  .CollectionFilterSchema.configure({ ref: 'CollectionFilter' })

export type CollectionFilter = typeof CollectionFilterSchema.infer

export const UserFilterSchema = scope({
  UserFilterSchema: [
    [
      [
        {
          field: [
            "'id' | 'name' | 'email' | 'role' | 'createdAt' | 'updatedAt' | 'lastActiveAt' | 'suspendedAt'",
            '@',
            'Name of the user field to filter on.',
          ],
          operator: [
            "'eq' | 'neq' | 'lt' | 'lte' | 'gt' | 'gte' | 'contains' | 'startsWith' | 'endsWith' | 'containsStrict' | 'startsWithStrict' | 'endsWithStrict' | 'in' | 'notIn' | 'isNull' | 'isNotNull'",
            '@',
            'Comparison operator to apply. Note that some fields only accept a subset of operators – `id` and `role` only support `eq`, `neq`, `in` and `notIn`.',
          ],
          'value?': [
            'unknown',
            '@',
            'Value to compare against. May be a string, number, boolean or array of these depending on the field and operator. Date fields accept an ISO 8601 date or an ISO 8601 duration (relative to now). `role` accepts one of the values in `UserRole`. Omit for `isNull` and `isNotNull`.',
          ],
        },
        '@',
        'A condition that compares a user field against a value.',
      ],
      '|',
      [
        { operator: "'AND' | 'OR'", filters: 'UserFilterSchema[]' },
        '@',
        'A logical group that combines nested filters with an `AND` or `OR` operator. Groups may themselves contain further groups.',
      ],
    ],
    '@',
    'A single filter node for `/users.list`, either a leaf condition matching a user field or a group combining nested filters with a logical operator.',
  ],
})
  .export()
  .UserFilterSchema.configure({ ref: 'UserFilter' })

export type UserFilter = typeof UserFilterSchema.infer

export const NavigationNodeSchema = scope({
  NavigationNodeSchema: {
    'id?': ['string.uuid', '@', 'Unique identifier for the document.'],
    'title?': 'string',
    'url?': 'string',
    'children?': 'NavigationNodeSchema[]',
  },
})
  .export()
  .NavigationNodeSchema.configure({ ref: 'NavigationNode' })

export type NavigationNode = typeof NavigationNodeSchema.infer

export const PlanSchema = type("'community' | 'standard' | 'business' | 'enterprise' | 'legacy'")
  .describe('The subscription plan that a workspace is on.')
  .configure({ ref: 'Plan' })

export type Plan = typeof PlanSchema.infer

export const PlanFeatureSchema = type(
  "'auditLog' | 'advancedSecurity' | 'guests' | 'groupSync' | 'premiumIntegrations' | 'apiKeyManagement' | 'contentManagement' | 'aiAnswers' | 'customDomain' | 'saml'",
)
  .describe('A feature that may be entitled to a workspace based on its plan.')
  .configure({ ref: 'PlanFeature' })

export type PlanFeature = typeof PlanFeatureSchema.infer

export const TeamSchema = type({
  'id?': type('string.uuid').describe('Unique identifier for the object.'),
  'name?': type('string').describe(
    'The name of this workspace, it is usually auto-generated when the first SSO connection is made but can be changed if necessary.',
  ),
  'description?': type('string | null').describe('A short description of this workspace.'),
  'avatarUrl?': type('string.url').describe(
    'The URL for the image associated with this workspace, it will be displayed in the workspace switcher and in the top left of the knowledge base along with the name.',
  ),
  'sharing?': type('boolean').describe(
    'Whether this workspace has share links globally enabled. If this value is false then all sharing UI and APIs are disabled.',
  ),
  'defaultCollectionId?': type('string.uuid').describe(
    'If set then the referenced collection is where users will be redirected to after signing in instead of the Home screen',
  ),
  'defaultUserRole?': UserRoleSchema,
  'memberCollectionCreate?': type('boolean').describe(
    'Whether members are allowed to create new collections. If false then only admins can create collections.',
  ),
  'memberTeamCreate?': type('boolean').describe(
    'Whether members are allowed to create new groups. If false then only admins can create groups.',
  ),
  'documentEmbeds?': type('boolean').describe(
    'Whether this workspace has embeds in documents globally enabled. It can be disabled to reduce potential data leakage to third parties.',
  ),
  'inviteRequired?': type('boolean').describe(
    'Whether an invite is required to join this workspace, if false users may join with a linked SSO provider.',
  ),
  'allowedDomains?': type(
    type('string').describe('A hostname that user emails are restricted to'),
  ).array(),
  'guestSignin?': type('boolean').describe(
    'Whether this workspace has guest signin enabled. Guests can signin with an email address and are not required to have a Google Workspace/Slack SSO account once invited.',
  ),
  'subdomain?': type('string').describe(
    "Represents the subdomain at which this workspace's knowledge base can be accessed.",
  ),
  'domain?': type('string | null').describe(
    'The custom domain configured for this workspace, if any.',
  ),
  'url?': type('string.url').describe(
    "The fully qualified URL at which this workspace's knowledge base can be accessed.",
  ),
  'passkeysEnabled?': type('boolean').describe(
    'Whether passkey authentication is enabled for this workspace.',
  ),
  'preferences?': type(type({})).or('null').describe('Workspace-level preference flags.'),
  'guidanceMCP?': type('string | null').describe('Guidance text provided to MCP integrations.'),
  'plan?': PlanSchema.describe('The plan that this workspace is currently on.'),
  'entitlements?': type(PlanFeatureSchema)
    .array()
    .describe(
      'The set of plan-based features that this workspace is entitled to use, derived from its current plan.',
    ),
}).configure({ ref: 'Team' })

export type Team = typeof TeamSchema.infer

export const AuthSchema = type({ 'user?': UserSchema, 'team?': TeamSchema }).configure({
  ref: 'Auth',
})

export type Auth = typeof AuthSchema.infer

export const CollectionSchema = type({
  'id?': type('string.uuid').describe('Unique identifier for the object.'),
  'url?': type('string').describe('The relative URL path at which the collection can be accessed.'),
  'urlId?': type('string').describe(
    'A short unique identifier that can be used to identify the collection instead of the UUID.',
  ),
  'name?': type('string').describe('The name of the collection.'),
  'description?': type('string | null').describe(
    'A description of the collection, may contain markdown formatting',
  ),
  'data?': type(type({}))
    .or('null')
    .describe('The collection description as rich-text JSON, when available.'),
  'sort?': type({ 'field?': 'string', 'direction?': "'asc' | 'desc'" }).describe(
    'The sort of documents in the collection. Note that not all API responses respect this and it is left as a frontend concern to implement.',
  ),
  'index?': type('string | null').describe('The position of the collection in the sidebar'),
  'color?': type('string | null').describe(
    'A color representing the collection, this is used to help make collections more identifiable in the UI. It should be in HEX format including the #',
  ),
  'icon?': type('string | null').describe(
    'A string that represents an icon in the outline-icons package or an emoji',
  ),
  'ownerId?': type('string.uuid | null').describe(
    'The identifier of the user who owns this collection when it is a personal collection. This is `null` for regular shared collections.',
  ),
  'ownerIds?': type('string.uuid[]').describe(
    'Identifiers of the users who own the collection. Owners are responsible for the collection and can manage its access. Collection owners also own every document in the collection. A collection can have at most 5 owners.',
  ),
  'permission?': PermissionSchema,
  'templateManagement?': PermissionSchema,
  'sharing?': type('boolean').describe(
    'Whether public document sharing is enabled in this collection',
  ),
  'commenting?': type('boolean | null').describe(
    'Whether commenting is enabled in this collection',
  ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time that this object was created'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time that this object was last changed'),
  'deletedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date and time that this object was deleted'),
  'archivedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date and time that this object was archived'),
  'archivedBy?': UserSchema,
  'deprecatedReason?': type('string | null').describe(
    'The reason the collection was archived or deleted, if one was provided.',
  ),
  'sourceMetadata?': type(
    type({ 'externalId?': 'string', 'externalName?': 'string', 'createdByName?': 'string' }),
  )
    .or('null')
    .describe('Metadata about the external source this collection was imported from, if any.'),
}).configure({ ref: 'Collection' })

export type Collection = typeof CollectionSchema.infer

export const CommentSchema = type({
  'id?': type('string.uuid').describe('Unique identifier for the object.'),
  'data?': type({}).describe('The editor data representing this comment.'),
  'documentId?': type('string.uuid').describe('Identifier for the document this is related to.'),
  'parentCommentId?': type('string.uuid').describe(
    'Identifier for the comment this is a child of, if any.',
  ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time that this object was created'),
  'createdBy?': UserSchema,
  'createdById?': type('string.uuid').describe('Identifier for the user who created this comment.'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time that this object was last changed'),
  'resolvedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date and time that this comment was resolved, if it has been.'),
  'resolvedBy?': type(UserSchema).or('null'),
  'resolvedById?': type('string.uuid | null').describe(
    'Identifier for the user who resolved this comment, if any.',
  ),
  'reactions?': type(type({})).array().describe('List of emoji reactions on this comment.'),
  'anchorText?': type('string').describe(
    'The document text that the comment is anchored to, only included if includeAnchorText=true.',
  ),
}).configure({ ref: 'Comment' })

export type Comment = typeof CommentSchema.infer

export const DataAttributeDataTypeSchema = type("'string' | 'number' | 'boolean' | 'list'")
  .describe('The data type of the attribute value.')
  .configure({ ref: 'DataAttributeDataType' })

export type DataAttributeDataType = typeof DataAttributeDataTypeSchema.infer

export const DataAttributeOptionsSchema = type({
  'icon?': type('string').describe(
    'An icon representing the data attribute from the outline-icons package.',
  ),
  'options?': type(
    type({
      'value?': type('string').describe('The label/value of the option.'),
      'color?': type('string').describe('Optional color for the option.'),
    }),
  )
    .array()
    .describe('Valid options for list data type.'),
})
  .describe('Additional options for certain data attribute types.')
  .configure({ ref: 'DataAttributeOptions' })

export type DataAttributeOptions = typeof DataAttributeOptionsSchema.infer

export const DataAttributeSchema = type({
  'id?': type('string.uuid').describe('Unique identifier for the object.'),
  'name?': type('string').describe('The name of this data attribute.'),
  'description?': type('string').describe('A description of the data attribute.'),
  'dataType?': DataAttributeDataTypeSchema,
  'options?': DataAttributeOptionsSchema,
  'pinned?': type('boolean').describe(
    'Whether this data attribute is pinned to the top of documents.',
  ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time that this object was created'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time that this object was last changed'),
  'deletedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date and time that this object was deleted'),
}).configure({ ref: 'DataAttribute' })

export type DataAttribute = typeof DataAttributeSchema.infer

export const DocumentDataAttributeSchema = type({
  'dataAttributeId?': type('string.uuid').describe(
    'Unique identifier for the associated data attribute.',
  ),
  'value?': type('string | boolean | number').describe(
    'The value of the data attribute for this document.',
  ),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time that this object attribute was last changed'),
}).configure({ ref: 'DocumentDataAttribute' })

export type DocumentDataAttribute = typeof DocumentDataAttributeSchema.infer

export const DocumentSchema = type({
  'id?': type('string.uuid').describe('Unique identifier for the object.'),
  'collectionId?': type('string.uuid | null').describe('Identifier for the associated collection.'),
  'parentDocumentId?': type('string.uuid | null').describe(
    'Identifier for the document this is a child of, if any.',
  ),
  'title?': type('string').describe('The title of the document.'),
  'fullWidth?': type('boolean').describe(
    'Whether this document should be displayed in a full-width view.',
  ),
  'icon?': type('string | null').describe('An emoji or icon associated with the document.'),
  'color?': type('string | null').describe('The color of the document icon in hex format.'),
  'text?': type('string').describe(
    'The text content of the document, contains markdown formatting',
  ),
  'data?': type(type({}))
    .or('null')
    .describe(
      'The body of the document as a Prosemirror document, returned in place of text when requested.',
    ),
  'url?': type('string').describe(
    'A URL path to access the document. Deprecated – prefer the `path` field.',
  ),
  'path?': type('string').describe('A URL path to access the document.'),
  'urlId?': type('string').describe(
    'A short unique ID that can be used to identify the document as an alternative to the UUID',
  ),
  'collaboratorIds?': type('string.uuid[]').describe(
    'Identifiers of users who have edited the document.',
  ),
  'ownerIds?': type('string.uuid[]').describe(
    'Identifiers of the users who own the document. Owners are responsible for the document and can manage its access. A document can have at most 5 owners.',
  ),
  'tasks?': type({ 'completed?': 'number', 'total?': 'number' }).describe(
    'Task completion counts for the document.',
  ),
  'templateId?': type('string.uuid').describe(
    'Unique identifier for the template this document was created from, if any',
  ),
  'revision?': type('number').describe(
    'A number that is auto incrementing with every revision of the document that is saved',
  ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time that this object was created'),
  'createdBy?': UserSchema,
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time that this object was last changed'),
  'updatedBy?': UserSchema,
  'publishedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date and time that this object was published'),
  'dataAttributes?': type(type(DocumentDataAttributeSchema).array()).or('null'),
  'archivedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date and time that this object was archived'),
  'deletedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date and time that this object was deleted'),
  'deletedBy?': type(UserSchema)
    .or('null')
    .describe('The user who deleted this document, if any. Only present on deleted documents.'),
  'deprecatedReason?': type('string | null').describe(
    'The reason the document was archived or deleted, if one was provided.',
  ),
  'preferences?': type(
    type({
      'headingPrefix?': type("'none' | 'numeric' | 'alphanumeric' | 'outline'").describe(
        "Numbering style applied to the document's headings when rendered.",
      ),
    }),
  )
    .or('null')
    .describe('Document-level display preferences.'),
}).configure({ ref: 'Document' })

export type Document = typeof DocumentSchema.infer

export const DocumentInsightSchema = type({
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The UTC day the rollup represents. For weekly rollups this is the first day (Monday) of the week.',
  ),
  'period?': type("'day' | 'week'").describe(
    'The length of time the rollup covers. Daily rollups are stored for recent activity, older rollups are aggregated into weekly buckets.',
  ),
  'viewCount?': type('number.integer').describe('Total number of document views on this day.'),
  'viewerCount?': type('number.integer').describe('Number of unique viewers on this day.'),
  'commentCount?': type('number.integer').describe('Total comments made on this day.'),
  'reactionCount?': type('number.integer').describe('Total reactions added on this day.'),
  'revisionCount?': type('number.integer').describe('Number of document revisions on this day.'),
  'editorCount?': type('number.integer').describe('Number of unique editors on this day.'),
})
  .describe('A rollup of activity counts for a document over a daily or weekly period.')
  .configure({ ref: 'DocumentInsight' })

export type DocumentInsight = typeof DocumentInsightSchema.infer

export const EventSchema = type({
  'id?': type('string.uuid').describe('Unique identifier for the object.'),
  'name?': 'string',
  'modelId?': type('string.uuid').describe(
    'Identifier for the object this event is associated with when it is not one of document, collection, or user.',
  ),
  'userId?': type('string.uuid').describe(
    'Identifier for the user associated with the event, if any.',
  ),
  'actorId?': type('string.uuid').describe('The user that performed the action.'),
  'authType?': type("'api' | 'app' | 'mcp' | 'oauth' | null").describe(
    'The authentication method used to perform the action.',
  ),
  'actorIpAddress?': type('string').describe(
    'The ip address the action was performed from. This field is only returned when the `auditLog` boolean is true.',
  ),
  'collectionId?': type('string.uuid').describe('Identifier for the associated collection, if any'),
  'documentId?': type('string.uuid').describe('Identifier for the associated document, if any'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time that this event was created'),
  'data?': type({}).describe('Additional unstructured data associated with the event'),
  'changes?': type(type({}))
    .or('null')
    .describe(
      'The set of changes made by this event. This field is only returned when the `auditLog` boolean is true.',
    ),
  'actor?': UserSchema,
}).configure({ ref: 'Event' })

export type Event = typeof EventSchema.infer

export const ErrorSchema = type({
  'ok?': 'boolean',
  'error?': 'string',
  'message?': 'string',
  'status?': 'number',
  'data?': type({}),
}).configure({ ref: 'Error' })

export type Error = typeof ErrorSchema.infer

export const FileOperationSchema = type({
  'id?': type('string.uuid').describe('Unique identifier for the object.'),
  'type?': type("'import' | 'export'").describe('The type of file operation.'),
  'format?': type('string').describe('The file format of the resulting file.'),
  'name?': type('string').describe(
    'The name of the file operation, derived from the collection name, document title, or file name.',
  ),
  'state?': type("'creating' | 'uploading' | 'complete' | 'error' | 'expired'").describe(
    'The state of the file operation.',
  ),
  'error?': type('string | null').describe('An error message if the file operation failed.'),
  'size?': type('string').describe(
    'The size of the resulting file in bytes. Returned as a string as the value may exceed the safe integer range.',
  ),
  'collectionId?': type('string.uuid | null').describe(
    'Identifier for the associated collection, if the file operation is scoped to a single collection.',
  ),
  'documentId?': type('string.uuid | null').describe(
    'Identifier for the associated document, if the file operation is scoped to a single document.',
  ),
  'user?': UserSchema,
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time that this object was created'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time that this object was last changed'),
}).configure({ ref: 'FileOperation' })

export type FileOperation = typeof FileOperationSchema.infer

export const GroupSchema = type({
  'id?': type('string.uuid').describe('Unique identifier for the object.'),
  'name?': type('string').describe('The name of this group.'),
  'description?': type('string | null').describe('A short description of this group.'),
  'icon?': type('string | null').describe('An icon or emoji to use as the group icon.'),
  'color?': type(type('string').and(/^#[0-9A-Fa-f]{6}$/))
    .or('null')
    .describe('The color of the group icon in hex format.'),
  'externalId?': type('string | null').describe(
    'An identifier for this group in an external system, if linked.',
  ),
  'disableMentions?': type('boolean').describe('Whether mentioning this group is disabled.'),
  'externalGroup?': type(type({}))
    .or('null')
    .describe('Details of the linked external group, if any.'),
  'memberCount?': type('number').describe('The number of users that are members of the group'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time that this object was created'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time that this object was last changed'),
}).configure({ ref: 'Group' })

export type Group = typeof GroupSchema.infer

export const OAuthClientSchema = type({
  'id?': type('string.uuid').describe('Unique identifier for the object.'),
  'name?': type('string').describe('The name of this OAuth client.'),
  'description?': type('string | null').describe('A short description of this OAuth client.'),
  'developerName?': type('string | null').describe(
    'The name of the developer who created this OAuth client.',
  ),
  'developerUrl?': type('string | null').describe(
    'The URL of the developer who created this OAuth client.',
  ),
  'avatarUrl?': type('string | null').describe(
    'A URL pointing to an image representing the OAuth client.',
  ),
  'clientId?': type('string').describe('The client ID for the OAuth client.'),
  'clientSecret?': type('string').describe(
    'The client secret for the OAuth client. Only returned when the request is authenticated with a credential whose scope permits managing OAuth clients.',
  ),
  'clientType?': type("'public' | 'confidential'").describe('The type of the OAuth client.'),
  'redirectUris?': type('string[]').describe('The redirect URIs for the OAuth client.'),
  'published?': type('boolean').describe(
    'Whether the OAuth client is available to other workspaces.',
  ),
  'lastActiveAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Date and time when this OAuth client was last used.'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date and time when this OAuth client was created'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date and time when this OAuth client was updated'),
}).configure({ ref: 'OAuthClient' })

export type OAuthClient = typeof OAuthClientSchema.infer

export const OAuthAuthenticationSchema = type({
  'id?': type('string.uuid').describe('Unique identifier for the object.'),
  'oauthClientId?': type('string.uuid').describe('Identifier for the associated OAuthClient.'),
  'oauthClient?': type({
    'name?': 'string',
    'description?': 'string | null',
    'developerName?': 'string | null',
    'developerUrl?': 'string | null',
    'avatarUrl?': 'string | null',
    'clientId?': 'string',
    'published?': 'boolean',
  }).describe('A reduced, public representation of the associated OAuth client.'),
  'userId?': type('string.uuid').describe('Identifier for the associated User.'),
  'scope?': 'string[]',
  'lastActiveAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date and time when this authentication was last used'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date and time when this authentication was created'),
}).configure({ ref: 'OAuthAuthentication' })

export type OAuthAuthentication = typeof OAuthAuthenticationSchema.infer

export const RevisionSchema = type({
  'id?': type('string.uuid').describe('Unique identifier for the object.'),
  'documentId?': type('string.uuid').describe('Identifier for the associated document.'),
  'title?': type('string').describe('Title of the document.'),
  'name?': type('string | null').describe('The name of the revision, if any.'),
  'icon?': type('string | null').describe('An emoji or icon associated with the revision.'),
  'color?': type('string | null').describe('The color of the revision icon in hex format.'),
  'collaborators?': type(UserSchema).array(),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date and time when this revision was created'),
  'createdBy?': UserSchema,
  'createdById?': type('string.uuid').describe(
    'Identifier for the user who created this revision.',
  ),
  'deletedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Date and time when this revision was deleted, if applicable.'),
  'sourceMetadata?': type(
    type({
      'authType?': type("'api' | 'app' | 'mcp' | 'oauth' | null").describe(
        'The authentication method used to create the revision.',
      ),
    }),
  )
    .or('null')
    .describe('Metadata about how the revision was created, if any.'),
}).configure({ ref: 'Revision' })

export type Revision = typeof RevisionSchema.infer

export const RevisionDetailSchema = type(RevisionSchema)
  .and(
    type({
      'data?': type({}).describe('The body of the revision as a Prosemirror document.'),
      'text?': type('string').describe('Body of the document, may contain markdown formatting'),
    }),
  )
  .configure({ ref: 'RevisionDetail' })

export type RevisionDetail = typeof RevisionDetailSchema.infer

export const ShareSchema = type({
  'id?': type('string.uuid').describe('Unique identifier for the object.'),
  'documentTitle?': type('string').describe('Title of the shared document.'),
  'documentUrl?': type('string.url').describe('URL of the original document.'),
  'sourceTitle?': type('string').describe('Title of the shared document or collection.'),
  'sourcePath?': type('string').describe('Path of the shared document or collection.'),
  'documentId?': type('string.uuid | null').describe('Identifier of the shared document, if any.'),
  'collectionId?': type('string.uuid | null').describe(
    'Identifier of the shared collection, if any.',
  ),
  'urlId?': type('string | null').describe('Short URL identifier for the share, if set.'),
  'url?': type('string.url').describe('URL of the publicly shared document.'),
  'domain?': type('string | null').describe('Custom domain the share is served on, if any.'),
  'title?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe(
      'Override title displayed on the publicly shared page. If not set the source document or collection title is used.',
    ),
  'iconUrl?': type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  )
    .or('null')
    .describe(
      'URL of an icon displayed on the publicly shared page, overriding the workspace branding.',
    ),
  'published?': type('boolean').describe('If true the share can be loaded without a user account.'),
  'includeChildDocuments?': type('boolean').describe(
    'If to also give permission to view documents nested beneath this one.',
  ),
  'allowSubscriptions?': type('boolean').describe(
    'Whether visitors to the public share can subscribe to receive email notifications when the document is updated. Requires SMTP to be configured on the workspace.',
  ),
  'allowIndexing?': type('boolean').describe(
    'Whether the shared page may be indexed by search engines.',
  ),
  'showLastUpdated?': type('boolean').describe(
    'Whether to show the last-updated time on the shared page.',
  ),
  'showTOC?': type('boolean').describe('Whether to show a table of contents on the shared page.'),
  'expiresAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Date and time when the share link expires and can no longer be used to access the document. When `null` the share does not expire.',
    ),
  'views?': type('number').describe('The number of times the shared page has been viewed.'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date and time when this share was created'),
  'createdBy?': type(UserSchema)
    .or('null')
    .describe(
      'The user that created the share. Only returned to viewers with access to read the share; omitted from responses to unauthenticated viewers of a published share, and when the creating user has been deleted.',
    ),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date and time when this share was edited'),
  'lastAccessedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Date and time when this share was last viewed. Only returned to workspace admins.'),
}).configure({ ref: 'Share' })

export type Share = typeof ShareSchema.infer

export const StarSchema = type({
  'id?': type('string.uuid').describe('Unique identifier for the object.'),
  'index?': type('string').describe('Index of the star in the list of stars.'),
  'documentId?': type('string.uuid | null').describe('Unique identifier for the starred document.'),
  'collectionId?': type('string.uuid | null').describe(
    'Unique identifier for the starred collection.',
  ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date and time when this star was created'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date and time when this star was last changed'),
}).configure({ ref: 'Star' })

export type Star = typeof StarSchema.infer

export const InviteSchema = type({
  'name?': type('string').describe('The full name of the user being invited'),
  'email?': type('string').describe('The email address to invite'),
  'role?': UserRoleSchema,
}).configure({ ref: 'Invite' })

export type Invite = typeof InviteSchema.infer

export const CollectionStatusSchema = type("'archived'").configure({ ref: 'CollectionStatus' })

export type CollectionStatus = typeof CollectionStatusSchema.infer

export const MembershipSchema = type({
  'id?': type('string').describe('Unique identifier for the object.'),
  'userId?': type('string.uuid').describe('Identifier for the associated user.'),
  'documentId?': type('string.uuid | null').describe(
    'Identifier for the associated document, if any.',
  ),
  'collectionId?': type('string.uuid | null').describe(
    'Identifier for the associated collection, if any.',
  ),
  'permission?': PermissionSchema,
  'createdById?': type('string.uuid').describe(
    'Identifier for the user who created this membership.',
  ),
  'sourceId?': type('string.uuid | null').describe(
    'Identifier for the membership this one was inherited from, if any.',
  ),
  'index?': type('string | null').describe("The position of the collection in the user's sidebar."),
}).configure({ ref: 'Membership' })

export type Membership = typeof MembershipSchema.infer

export const SearchResultSchema = type({
  'id?': 'string.uuid',
  'query?': type('string').describe('The user-provided search query'),
  'answer?': type('string').describe('An answer to the query, if possible'),
  'source?': type("'api' | 'app' | 'mcp'").describe('The source of the query'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time that this object was created'),
}).configure({ ref: 'SearchResult' })

export type SearchResult = typeof SearchResultSchema.infer

export const AbilitySchema = type('string[] | boolean')
  .describe('A single permission granted by a policy')
  .configure({ ref: 'Ability' })

export type Ability = typeof AbilitySchema.infer

export const PolicySchema = type({
  'id?': type('string.uuid').describe('Unique identifier for the object this policy references.'),
  'abilities?': type({ '[string]': AbilitySchema }).describe(
    "The abilities that are allowed by this policy, if an array is returned then the individual ID's in the array represent the memberships that grant the ability.",
  ),
}).configure({ ref: 'Policy' })

export type Policy = typeof PolicySchema.infer

export const GroupMembershipSchema = type({
  'id?': type('string').describe('Unique identifier for the object.'),
  'groupId?': type('string.uuid').describe('Identifier for the associated group.'),
  'documentId?': type('string.uuid | null').describe(
    'Identifier for the associated document, if any.',
  ),
  'collectionId?': type('string.uuid | null').describe(
    'Identifier for the associated collection, if any.',
  ),
  'permission?': PermissionSchema,
  'createdById?': type('string.uuid | null').describe(
    'Identifier for the user who created this membership.',
  ),
  'createdBy?': UserSchema,
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time that this membership was created.'),
  'sourceId?': type('string.uuid | null').describe(
    'Identifier for the membership this one was inherited from, if any.',
  ),
}).configure({ ref: 'GroupMembership' })

export type GroupMembership = typeof GroupMembershipSchema.infer

export const CollectionGroupMembershipSchema = type({
  'id?': type('string').describe('Unique identifier for the object.'),
  'groupId?': type('string.uuid').describe('Identifier for the associated group.'),
  'documentId?': type('string.uuid | null').describe(
    'Identifier for the associated document, if any.',
  ),
  'collectionId?': type('string.uuid | null').describe(
    'Identifier for the associated collection, if any.',
  ),
  'permission?': PermissionSchema,
  'sourceId?': type('string.uuid | null').describe(
    'Identifier for the membership this one was inherited from, if any.',
  ),
}).configure({ ref: 'CollectionGroupMembership' })

export type CollectionGroupMembership = typeof CollectionGroupMembershipSchema.infer

export const TemplateSchema = type({
  'id?': type('string.uuid').describe('Unique identifier for the object.'),
  'url?': type('string').describe(
    'A URL path to access the template. Deprecated – prefer the `path` field.',
  ),
  'path?': type('string').describe('A URL path to access the template.'),
  'urlId?': type('string').describe('A short unique identifier for the template used in URLs.'),
  'title?': type('string').describe('The title of the template.'),
  'data?': type({}).describe('The body of the template as a Prosemirror document.'),
  'icon?': type('string | null').describe('An emoji to use as the template icon.'),
  'color?': type('string | null').describe('The color of the template icon in hex format.'),
  'fullWidth?': type('boolean').describe('Whether the template should be displayed full width.'),
  'collectionId?': type('string.uuid | null').describe(
    'Identifier for the associated collection, if any.',
  ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time that the template was created.'),
  'createdBy?': UserSchema,
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time that the template was last changed.'),
  'updatedBy?': UserSchema,
  'deletedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date and time that the template was deleted.'),
  'publishedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date and time that the template was published.'),
}).configure({ ref: 'Template' })

export type Template = typeof TemplateSchema.infer

export const WebhookSubscriptionSchema = type({
  'id?': type('string.uuid').describe('Unique identifier for the webhook subscription.'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The descriptive name of the webhook subscription.'),
  'url?': type('string.url')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('The URL that receives webhook requests.'),
  'secret?': type('string | null').describe('The optional secret used to sign webhook requests.'),
  'events?': type('string[]').describe(
    'Event names or namespaces that trigger the webhook. `*` subscribes to all events.',
  ),
  'enabled?': type('boolean').describe('Whether the webhook subscription is enabled.'),
  'createdBy?': UserSchema.describe('The user who created the webhook subscription, if available.'),
  'createdById?': type('string.uuid').describe(
    'Identifier for the user who created the webhook subscription.',
  ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time that the webhook subscription was created.'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time that the webhook subscription was last changed.'),
}).configure({ ref: 'WebhookSubscription' })

export type WebhookSubscription = typeof WebhookSubscriptionSchema.infer

export const ViewSchema = type({
  'id?': type('string').describe('Unique identifier for the object.'),
  'documentId?': type('string.uuid').describe('Identifier for the associated document.'),
  'firstViewedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the document was first viewed by the user'),
  'lastViewedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the document was last viewed by the user'),
  'count?': type('number').describe('The number of times the user has viewed the document.'),
  'userId?': type('string.uuid').describe('Identifier of the user who viewed the document.'),
  'user?': UserSchema,
}).configure({ ref: 'View' })

export type View = typeof ViewSchema.infer

export const ApiKeySchema = type({
  'id?': type('string.uuid').describe('Unique identifier for the object.'),
  'name?': type('string').describe('A user provided name for the API key.'),
  'scope?': type('string[] | null').describe(
    'An optional list of scopes that restrict which endpoints the key can access. When `null` the key has access to all endpoints available to the user.',
  ),
  'last4?': type('string').describe(
    'The last four characters of the key, used to help identify it.',
  ),
  'value?': type('string').describe(
    'The full secret value of the key. Only returned once, in the response to `apiKeys.create`.',
  ),
  'expiresAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Date and time when this key expires, if ever.'),
  'lastActiveAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Date and time when this key was last used.'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date and time when this key was created.'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date and time when this key was last updated.'),
}).configure({ ref: 'ApiKey' })

export type ApiKey = typeof ApiKeySchema.infer

export const PinSchema = type({
  'id?': type('string.uuid').describe('Unique identifier for the object.'),
  'documentId?': type('string.uuid').describe('Identifier for the pinned document.'),
  'collectionId?': type('string.uuid | null').describe(
    'Identifier for the collection the document is pinned to. When `null` the document is pinned to the home screen.',
  ),
  'index?': type('string').describe('The position of the pin, used for ordering.'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date and time when this pin was created.'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date and time when this pin was last updated.'),
}).configure({ ref: 'Pin' })

export type Pin = typeof PinSchema.infer

export const SubscriptionSchema = type({
  'id?': type('string.uuid').describe('Unique identifier for the object.'),
  'userId?': type('string.uuid').describe('Identifier for the subscribed user.'),
  'documentId?': type('string.uuid | null').describe(
    'Identifier for the subscribed document, if any.',
  ),
  'collectionId?': type('string.uuid | null').describe(
    'Identifier for the subscribed collection, if any.',
  ),
  'event?': type('string').describe('The type of event that is subscribed to.'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date and time when this subscription was created.'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date and time when this subscription was last updated.'),
}).configure({ ref: 'Subscription' })

export type Subscription = typeof SubscriptionSchema.infer

export const NotificationSchema = type({
  'id?': type('string.uuid').describe('Unique identifier for the object.'),
  'event?': type('string').describe('The type of event that triggered the notification.'),
  'userId?': type('string.uuid').describe('Identifier for the user the notification belongs to.'),
  'actorId?': type('string.uuid | null').describe(
    'Identifier for the user that triggered the notification, if any.',
  ),
  'actor?': UserSchema,
  'documentId?': type('string.uuid | null').describe(
    'Identifier for the associated document, if any.',
  ),
  'collectionId?': type('string.uuid | null').describe(
    'Identifier for the associated collection, if any.',
  ),
  'commentId?': type('string.uuid | null').describe(
    'Identifier for the associated comment, if any.',
  ),
  'revisionId?': type('string.uuid | null').describe(
    'Identifier for the associated revision, if any.',
  ),
  'fileOperationId?': type('string.uuid | null').describe(
    'Identifier for the associated file operation, such as an export, if any.',
  ),
  'fileOperation?': FileOperationSchema,
  'viewedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Date and time the notification was marked as viewed, if it has been.'),
  'archivedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Date and time the notification was archived, if it has been.'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date and time when this notification was created.'),
}).configure({ ref: 'Notification' })

export type Notification = typeof NotificationSchema.infer

export const ReactionSchema = type({
  'id?': type('string.uuid').describe('Unique identifier for the object.'),
  'emoji?': type('string').describe('The native emoji that was reacted with.'),
  'commentId?': type('string.uuid').describe(
    'Identifier for the comment this reaction belongs to.',
  ),
  'userId?': type('string.uuid').describe('Identifier for the user that added the reaction.'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date and time when this reaction was created.'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date and time when this reaction was last updated.'),
}).configure({ ref: 'Reaction' })

export type Reaction = typeof ReactionSchema.infer

export const RetryAfterHeaderSchema = resolver(type('number.integer'))
export const RateLimitLimitHeaderSchema = resolver(type('number.integer'))
export const RateLimitRemainingHeaderSchema = resolver(type('number.integer'))
export const RateLimitResetHeaderSchema = resolver(type('string'))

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
      schema: resolver(type({ 'ok?': 'boolean', 'error?': 'string', 'status?': 'number' })),
    },
  },
}
