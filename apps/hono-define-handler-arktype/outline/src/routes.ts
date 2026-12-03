import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const PermissionSchema = type("'read' | 'read_write'")

export type Permission = typeof PermissionSchema.infer

export const TextEditModeSchema = type("'append' | 'prepend' | 'replace' | 'patch'").describe(
  'The editing mode for text updates to a document. When set to `patch`, the `findText` parameter is required and the existing occurrence of `findText` will be replaced with the value of `text`.',
)

export type TextEditMode = typeof TextEditModeSchema.infer

export const UserRoleSchema = type("'admin' | 'member' | 'viewer' | 'guest'")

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
}).export().UserSchema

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
})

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
})

export type Attachment = typeof AttachmentSchema.infer

export const PaginationSchema = type({ 'offset?': 'number', 'limit?': 'number' })

export type Pagination = typeof PaginationSchema.infer

export const SortingSchema = type({ 'sort?': 'string', 'direction?': "'ASC' | 'DESC'" })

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
}).export().DocumentFilterSchema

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
}).export().DocumentsDeletedFilterSchema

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
}).export().CollectionFilterSchema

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
}).export().UserFilterSchema

export type UserFilter = typeof UserFilterSchema.infer

export const NavigationNodeSchema = scope({
  NavigationNodeSchema: {
    'id?': ['string.uuid', '@', 'Unique identifier for the document.'],
    'title?': 'string',
    'url?': 'string',
    'children?': 'NavigationNodeSchema[]',
  },
}).export().NavigationNodeSchema

export type NavigationNode = typeof NavigationNodeSchema.infer

export const PlanSchema = type(
  "'community' | 'standard' | 'business' | 'enterprise' | 'legacy'",
).describe('The subscription plan that a workspace is on.')

export type Plan = typeof PlanSchema.infer

export const PlanFeatureSchema = type(
  "'auditLog' | 'advancedSecurity' | 'guests' | 'groupSync' | 'premiumIntegrations' | 'apiKeyManagement' | 'contentManagement' | 'aiAnswers' | 'customDomain' | 'saml'",
).describe('A feature that may be entitled to a workspace based on its plan.')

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
})

export type Team = typeof TeamSchema.infer

export const AuthSchema = type({ 'user?': UserSchema, 'team?': TeamSchema })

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
})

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
})

export type Comment = typeof CommentSchema.infer

export const DataAttributeDataTypeSchema = type(
  "'string' | 'number' | 'boolean' | 'list'",
).describe('The data type of the attribute value.')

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
}).describe('Additional options for certain data attribute types.')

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
})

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
})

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
})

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
}).describe('A rollup of activity counts for a document over a daily or weekly period.')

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
})

export type Event = typeof EventSchema.infer

export const ErrorSchema = type({
  'ok?': 'boolean',
  'error?': 'string',
  'message?': 'string',
  'status?': 'number',
  'data?': type({}),
})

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
})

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
})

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
})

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
})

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
})

export type Revision = typeof RevisionSchema.infer

export const RevisionDetailSchema = type(RevisionSchema).and(
  type({
    'data?': type({}).describe('The body of the revision as a Prosemirror document.'),
    'text?': type('string').describe('Body of the document, may contain markdown formatting'),
  }),
)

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
})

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
})

export type Star = typeof StarSchema.infer

export const InviteSchema = type({
  'name?': type('string').describe('The full name of the user being invited'),
  'email?': type('string').describe('The email address to invite'),
  'role?': UserRoleSchema,
})

export type Invite = typeof InviteSchema.infer

export const CollectionStatusSchema = type("'archived'")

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
})

export type Membership = typeof MembershipSchema.infer

export const SearchResultSchema = type({
  'id?': 'string.uuid',
  'query?': type('string').describe('The user-provided search query'),
  'answer?': type('string').describe('An answer to the query, if possible'),
  'source?': type("'api' | 'app' | 'mcp'").describe('The source of the query'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time that this object was created'),
})

export type SearchResult = typeof SearchResultSchema.infer

export const AbilitySchema = type('string[] | boolean').describe(
  'A single permission granted by a policy',
)

export type Ability = typeof AbilitySchema.infer

export const PolicySchema = type({
  'id?': type('string.uuid').describe('Unique identifier for the object this policy references.'),
  'abilities?': type({ '[string]': AbilitySchema }).describe(
    "The abilities that are allowed by this policy, if an array is returned then the individual ID's in the array represent the memberships that grant the ability.",
  ),
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

export type Reaction = typeof ReactionSchema.infer

export const RetryAfterHeaderSchema = type('number.integer')
export const RateLimitLimitHeaderSchema = type('number.integer')
export const RateLimitRemainingHeaderSchema = type('number.integer')
export const RateLimitResetHeaderSchema = type('string')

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
      schema: type({ 'ok?': 'boolean', 'error?': 'string', 'status?': 'number' }),
    },
  },
}

export const postAccessRequestsCreateHandler = defineHandler({
  json: {
    '~standard': type({
      documentId: type('string.uuid').describe('Identifier for the document to request access to.'),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': AccessRequestSchema, 'policies?': type(PolicySchema).array() })[
      '~standard'
    ],
  },
})

export const postAccessRequestsInfoHandler = defineHandler({
  json: {
    '~standard': type({
      'id?': type('string.uuid').describe('Unique identifier for the access request.'),
      'documentId?': type('string.uuid').describe(
        'Identifier for the document to find a pending request for the current user.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': AccessRequestSchema, 'policies?': type(PolicySchema).array() })[
      '~standard'
    ],
  },
})

export const postAccessRequestsApproveHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string.uuid').describe('Unique identifier for the access request.'),
      'permission?': type("'read' | 'read_write' | 'admin'").describe(
        'The permission to grant the requesting user.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': AccessRequestSchema, 'policies?': type(PolicySchema).array() })[
      '~standard'
    ],
  },
})

export const postAccessRequestsDismissHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string.uuid').describe('Unique identifier for the access request.'),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': AccessRequestSchema, 'policies?': type(PolicySchema).array() })[
      '~standard'
    ],
  },
})

export const postApiKeysCreateHandler = defineHandler({
  json: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('A name to identify the API key.'),
      'expiresAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('An optional date and time when the key should expire.'),
      'scope?': type('string[]').describe(
        'An optional list of scopes to restrict which endpoints the key can access.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': ApiKeySchema })['~standard'] },
})

export const postApiKeysListHandler = defineHandler({
  json: {
    '~standard': type(type(PaginationSchema).and(SortingSchema)).and(
      type({
        'userId?': type('string.uuid').describe(
          'Filter to keys belonging to this user (admin only).',
        ),
        'query?': type('string').describe('Filter to keys whose name matches this search term.'),
      }),
    )['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(ApiKeySchema).array(),
      'pagination?': PaginationSchema,
      'policies?': type(PolicySchema).array(),
    })['~standard'],
  },
})

export const postApiKeysDeleteHandler = defineHandler({
  json: {
    '~standard': type({ id: type('string.uuid').describe('Unique identifier for the API key.') })[
      '~standard'
    ],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postAttachmentsCreateHandler = defineHandler({
  json: {
    '~standard': type({
      name: type('string').describe('Name of the file attachment.'),
      'documentId?': type('string.uuid').describe(
        'Identifier for the associated document, if any.',
      ),
      contentType: type('string').describe('MIME type of the file attachment.'),
      size: type('number.integer >= 0').describe('Size of the file attachment in bytes.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type({
        'maxUploadSize?': 'number',
        'mode?': type("'post' | 'put'").describe(
          'Indicates which presigned upload method the server is configured to use. When `post`, the client should perform a multipart form POST using `uploadUrl` and `form`. When `put`, the client should perform a PUT request to `url` with the supplied `headers`.',
        ),
        'uploadUrl?': type('string.url').describe(
          'Present when `mode` is `post`. The endpoint to POST a multipart form upload to.',
        ),
        'form?': type({}).describe(
          'Present when `mode` is `post`. The form fields to include in the multipart upload, including signed credentials.',
        ),
        'url?': type('string.url').describe(
          'Present when `mode` is `put`. The presigned URL to PUT the file contents to.',
        ),
        'headers?': type({}).describe(
          'Present when `mode` is `put`. The HTTP headers that must be sent with the PUT request.',
        ),
        'attachment?': AttachmentSchema,
      }),
    })['~standard'],
  },
})

export const postAttachmentsRedirectHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string.uuid').describe('Unique identifier for the attachment.'),
    })['~standard'],
  },
})

export const postAttachmentsDeleteHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string.uuid').describe('Unique identifier for the attachment.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postAttachmentsListHandler = defineHandler({
  json: {
    '~standard': type(type(PaginationSchema).and(SortingSchema)).and(
      type({
        'documentId?': type('string.uuid').describe(
          'Filter to attachments associated with this document.',
        ),
        'userId?': type('string.uuid').describe('Filter to attachments uploaded by this user.'),
      }),
    )['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(AttachmentSchema).array(),
      'pagination?': PaginationSchema,
      'policies?': type(PolicySchema).array(),
    })['~standard'],
  },
})

export const postAttachmentsCreateFromUrlHandler = defineHandler({
  json: {
    '~standard': type({
      url: type('string.url').describe('The remote URL to fetch the file from.'),
      'documentId?': type('string.uuid').describe(
        'Identifier for the associated document, if any.',
      ),
      'id?': type('string.uuid').describe(
        'An optional client-generated identifier for the attachment.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': AttachmentSchema })['~standard'] },
})

export const postAuthInfoHandler = defineHandler({
  response: { '~standard': type({ 'data?': AuthSchema })['~standard'] },
})

export const postAuthConfigHandler = defineHandler({
  response: {
    '~standard': type({
      'data?': type({
        'name?': 'string',
        'hostname?': 'string',
        'services?': type(
          type({ 'id?': 'string', 'name?': 'string', 'authUrl?': 'string' }),
        ).array(),
      }),
    })['~standard'],
  },
})

export const postAuthDeleteHandler = defineHandler({
  json: { '~standard': type({})['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postCollectionsInfoHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string.uuid').describe('Unique identifier for the collection.'),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': CollectionSchema, 'policies?': type(PolicySchema).array() })[
      '~standard'
    ],
  },
})

export const postCollectionsDocumentsHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string.uuid').describe('Unique identifier for the collection.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(NavigationNodeSchema).array() })['~standard'] },
})

export const postCollectionsListHandler = defineHandler({
  json: {
    '~standard': type(type(PaginationSchema).and(SortingSchema)).and(
      type({
        'filters?': type(CollectionFilterSchema)
          .array()
          .describe(
            'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `query` or `statusFilter` parameters.',
          ),
        'query?': type('string').describe(
          'If set, will filter the results by collection name. Deprecated – prefer the `filters` parameter.',
        ),
        'statusFilter?': type(CollectionStatusSchema)
          .array()
          .describe(
            'An optional array of statuses to filter by. Deprecated – prefer the `filters` parameter.',
          ),
      }),
    )['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(CollectionSchema).array(),
      'pagination?': PaginationSchema,
      'policies?': type(PolicySchema).array(),
    })['~standard'],
  },
})

export const postCollectionsCreateHandler = defineHandler({
  json: {
    '~standard': type({
      name: type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'description?': type('string')
        .narrow(
          (data, ctx) => [...data].length <= 100000 || ctx.mustBe('at most 100000 characters'),
        )
        .describe(
          'A brief description of the collection, markdown supported. Only one of `description` or `data` may be provided.',
        ),
      'data?': type({}).describe(
        'The collection description as a rich-text ProseMirror JSON document. Only one of `description` or `data` may be provided.',
      ),
      'permission?': PermissionSchema,
      'icon?': type('string').describe(
        'A string that represents an icon in the outline-icons package or an emoji',
      ),
      'color?': type('string').describe('A hex color code for the collection icon'),
      'sharing?': type('boolean').describe('Whether public sharing of documents is allowed'),
      'ownerIds?': type('string.uuid[]')
        .and(type('unknown[] <= 5'))
        .describe(
          'Identifiers of up to 5 users who own the collection. Owners are responsible for the collection and can manage its access, and also own every document in the collection.',
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': CollectionSchema, 'policies?': type(PolicySchema).array() })[
      '~standard'
    ],
  },
})

export const postCollectionsDuplicateHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string.uuid').describe('Unique identifier for the collection to duplicate.'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(
          "An optional name for the new collection. If omitted, the original collection's name is reused.",
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': CollectionSchema, 'policies?': type(PolicySchema).array() })[
      '~standard'
    ],
  },
})

export const postCollectionsUpdateHandler = defineHandler({
  json: {
    '~standard': type({
      id: 'string.uuid',
      'name?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'description?': type('string')
        .narrow(
          (data, ctx) => [...data].length <= 100000 || ctx.mustBe('at most 100000 characters'),
        )
        .describe(
          'A brief description of the collection, markdown supported. Only one of `description` or `data` may be provided.',
        ),
      'data?': type({}).describe(
        'The collection description as a rich-text ProseMirror JSON document. Only one of `description` or `data` may be provided.',
      ),
      'permission?': PermissionSchema,
      'icon?': type('string').describe(
        'A string that represents an icon in the outline-icons package or an emoji',
      ),
      'color?': type('string').describe('A hex color code for the collection icon'),
      'sharing?': type('boolean').describe('Whether public sharing of documents is allowed'),
      'deprecatedReason?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
        ),
      )
        .or('null')
        .describe(
          'The reason the collection was archived. Can only be updated on an archived collection.',
        ),
      'ownerIds?': type('string.uuid[]')
        .and(type('unknown[] <= 5'))
        .describe(
          'Identifiers of up to 5 users who own the collection. Owners are responsible for the collection and can manage its access, and also own every document in the collection. Replaces the existing set of owners.',
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': CollectionSchema, 'policies?': type(PolicySchema).array() })[
      '~standard'
    ],
  },
})

export const postCollectionsAddUserHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string.uuid').describe('Identifier for the collection'),
      userId: type('string.uuid').describe('Identifier for the user to add to the collection'),
      'permission?': PermissionSchema,
      'owner?': type('boolean').describe(
        'Whether the user is an owner of the collection. Owners are responsible for the collection and can manage its access. An owner must be granted the manage permission.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type({
        'users?': type(UserSchema).array(),
        'memberships?': type(MembershipSchema).array(),
      }),
    })['~standard'],
  },
})

export const postCollectionsRemoveUserHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string.uuid').describe('Identifier for the collection'),
      userId: type('string.uuid').describe('Identifier for the user to remove from the collection'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postCollectionsMembershipsHandler = defineHandler({
  json: {
    '~standard': type(PaginationSchema).and(
      type({
        id: type('string.uuid').describe('Identifier for the collection'),
        'query?': type('string').describe('Filter memberships by user names'),
        'permission?': PermissionSchema,
      }),
    )['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type({
        'users?': type(UserSchema).array(),
        'memberships?': type(MembershipSchema).array(),
      }),
      'pagination?': PaginationSchema,
    })['~standard'],
  },
})

export const postCollectionsAddGroupHandler = defineHandler({
  json: {
    '~standard': type({
      id: 'string.uuid',
      groupId: 'string.uuid',
      'permission?': PermissionSchema,
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type({
        'collectionGroupMemberships?': type(CollectionGroupMembershipSchema).array(),
      }),
    })['~standard'],
  },
})

export const postCollectionsRemoveGroupHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string.uuid').describe('Identifier for the collection'),
      groupId: 'string.uuid',
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postCollectionsGroupMembershipsHandler = defineHandler({
  json: {
    '~standard': type(PaginationSchema).and(
      type({
        id: type('string.uuid').describe('Identifier for the collection'),
        'query?': type('string').describe('Filter memberships by group names'),
        'permission?': PermissionSchema,
      }),
    )['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type({
        'groups?': type(GroupSchema).array(),
        'collectionGroupMemberships?': type(CollectionGroupMembershipSchema).array(),
      }),
      'pagination?': PaginationSchema,
    })['~standard'],
  },
})

export const postCollectionsDeleteHandler = defineHandler({
  json: {
    '~standard': type({
      id: 'string.uuid',
      'reason?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
        ),
      )
        .or('null')
        .describe(
          'An optional reason for deleting the collection. This is stored and returned as `deprecatedReason`.',
        ),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postCollectionsExportHandler = defineHandler({
  json: {
    '~standard': type({
      'format?': "'outline-markdown' | 'json' | 'html' | 'okf'",
      id: 'string.uuid',
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type({ 'fileOperation?': FileOperationSchema }) })['~standard'],
  },
})

export const postCollectionsExportAllHandler = defineHandler({
  json: {
    '~standard': type({
      'format?': "'outline-markdown' | 'json' | 'html' | 'okf'",
      'includeAttachments?': type('boolean').describe(
        'Whether to include attachments in the export.',
      ),
      'includePrivate?': type('boolean').describe(
        'Whether to include private collections in the export.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type({ 'fileOperation?': FileOperationSchema }) })['~standard'],
  },
})

export const postCollectionsArchiveHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string.uuid').describe('Unique identifier for the collection.'),
      'reason?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
        ),
      )
        .or('null')
        .describe(
          'An optional reason for archiving the collection. This is stored and returned as `deprecatedReason`.',
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': CollectionSchema, 'policies?': type(PolicySchema).array() })[
      '~standard'
    ],
  },
})

export const postCollectionsRestoreHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string.uuid').describe('Unique identifier for the collection.'),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': CollectionSchema, 'policies?': type(PolicySchema).array() })[
      '~standard'
    ],
  },
})

export const postCollectionsMoveHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string.uuid').describe('Unique identifier for the collection.'),
      index: type('string').describe(
        'The fractional index to move the collection to, used for ordering in the sidebar.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'success?': 'boolean',
      'data?': type({
        'index?': type('string').describe('The fractional index the collection was moved to.'),
      }),
    })['~standard'],
  },
})

export const postCollectionsImportHandler = defineHandler({
  json: {
    '~standard': type({
      attachmentId: type('string.uuid').describe(
        'Identifier for the attachment that contains the file to import.',
      ),
      'format?': type("'outline-markdown' | 'json'").describe(
        'The format of the file being imported.',
      ),
      'permission?': PermissionSchema,
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type({ 'fileOperation?': FileOperationSchema }) })['~standard'],
  },
})

export const postCommentsCreateHandler = defineHandler({
  json: {
    '~standard': type({
      'id?': 'string.uuid',
      documentId: 'string.uuid',
      'parentCommentId?': 'string.uuid',
      'data?': type({}).describe('The body of the comment.'),
      'text?': type('string')
        .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
        .describe('The body of the comment in markdown.'),
      'anchorText?': type('string').describe(
        "Plain text substring to anchor the comment to as an inline comment. The first occurrence in the document's plain text is used unless disambiguated by `anchorPrefix` and/or `anchorSuffix`.",
      ),
      'anchorPrefix?': type('string').describe(
        'Text immediately preceding `anchorText`, used to disambiguate between multiple occurrences. Requires `anchorText`.',
      ),
      'anchorSuffix?': type('string').describe(
        'Text immediately following `anchorText`, used to disambiguate between multiple occurrences. Requires `anchorText`.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': CommentSchema })['~standard'] },
})

export const postCommentsInfoHandler = defineHandler({
  json: {
    '~standard': type({
      id: 'string.uuid',
      'includeAnchorText?': type('boolean').describe(
        'Include the document text that the comment is anchored to, if any, in the response.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': CommentSchema, 'policies?': type(PolicySchema).array() })[
      '~standard'
    ],
  },
})

export const postCommentsUpdateHandler = defineHandler({
  json: {
    '~standard': type({
      id: 'string.uuid',
      'data?': type({}).describe('The body of the comment.'),
      'text?': type('string')
        .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
        .describe('The body of the comment in markdown.'),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': CommentSchema, 'policies?': type(PolicySchema).array() })[
      '~standard'
    ],
  },
})

export const postCommentsDeleteHandler = defineHandler({
  json: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postCommentsListHandler = defineHandler({
  json: {
    '~standard': type(type(PaginationSchema).and(SortingSchema)).and(
      type({
        'documentId?': type('string.uuid').describe('Filter to a specific document'),
        'collectionId?': type('string.uuid').describe('Filter to a specific collection'),
        'includeAnchorText?': type('boolean').describe(
          'Include the document text that the comment is anchored to, if any, in the response.',
        ),
      }),
    )['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(CommentSchema).array(),
      'policies?': type(PolicySchema).array(),
      'pagination?': PaginationSchema,
    })['~standard'],
  },
})

export const postCommentsResolveHandler = defineHandler({
  json: {
    '~standard': type({ id: type('string.uuid').describe('Unique identifier for the comment.') })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({ 'data?': CommentSchema, 'policies?': type(PolicySchema).array() })[
      '~standard'
    ],
  },
})

export const postCommentsUnresolveHandler = defineHandler({
  json: {
    '~standard': type({ id: type('string.uuid').describe('Unique identifier for the comment.') })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({ 'data?': CommentSchema, 'policies?': type(PolicySchema).array() })[
      '~standard'
    ],
  },
})

export const postCommentsAddReactionHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string.uuid').describe('Unique identifier for the comment.'),
      emoji: type('string').describe('A native emoji to react with, for example `😄`.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postCommentsRemoveReactionHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string.uuid').describe('Unique identifier for the comment.'),
      emoji: type('string').describe('The native emoji reaction to remove, for example `😄`.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postDataAttributesInfoHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string.uuid').describe('Unique identifier for the data attribute.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': DataAttributeSchema })['~standard'] },
})

export const postDataAttributesListHandler = defineHandler({
  json: { '~standard': type(PaginationSchema).and(SortingSchema)['~standard'] },
  response: {
    '~standard': type({
      'data?': type(DataAttributeSchema).array(),
      'pagination?': PaginationSchema,
    })['~standard'],
  },
})

export const postDataAttributesCreateHandler = defineHandler({
  json: {
    '~standard': type({
      name: type('string').describe('Name of the data attribute.'),
      'description?': type('string').describe('Description of the data attribute.'),
      dataType: DataAttributeDataTypeSchema,
      'options?': DataAttributeOptionsSchema,
      'pinned?': type('boolean').describe(
        'Whether the data attribute is pinned to the top of document.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': DataAttributeSchema, 'policies?': type(PolicySchema).array() })[
      '~standard'
    ],
  },
})

export const postDataAttributesUpdateHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string.uuid').describe('Unique identifier for the data attribute.'),
      name: type('string').describe('Name of the data attribute.'),
      'description?': type('string').describe('Description of the data attribute.'),
      'options?': DataAttributeOptionsSchema,
      'pinned?': type('boolean').describe(
        'Whether the data attribute is pinned to the top of document.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': DataAttributeSchema, 'policies?': type(PolicySchema).array() })[
      '~standard'
    ],
  },
})

export const postDataAttributesDeleteHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string.uuid').describe('Unique identifier for the data attribute.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postDocumentsInfoHandler = defineHandler({
  json: {
    '~standard': type({
      'id?': type('string').describe(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
      'shareId?': type('string.uuid').describe(
        'Unique identifier for a document share, a shareId may be used in place of a document UUID',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': DocumentSchema, 'policies?': type(PolicySchema).array() })[
      '~standard'
    ],
  },
})

export const postDocumentsInsightsHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string.uuid').describe('Unique identifier for the document.'),
      'startDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Start of the insights window (inclusive). Defaults to 30 days ago.'),
      'endDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('End of the insights window (inclusive). Defaults to today.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(DocumentInsightSchema).array() })['~standard'] },
})

export const postDocumentsImportHandler = defineHandler({
  form: {
    '~standard': type({
      file: type({}).describe(
        'Plain text, markdown, docx, pdf, csv, tsv, html, mhtml (or mht) web pages, eml email messages, and textbundle/textpack bundles are supported.',
      ),
      'collectionId?': type('string | null').describe(
        "Identifier for the collection to import into. One of collectionId or parentDocumentId is required. Pass the literal string `personal` to import into the authenticated user's personal collection.",
      ),
      'parentDocumentId?': type('string.uuid | null').describe(
        'Identifier for the parent document to import under. One of collectionId or parentDocumentId is required.',
      ),
      'publish?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether to publish the imported document'),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': DocumentSchema, 'policies?': type(PolicySchema).array() })[
      '~standard'
    ],
  },
})

export const postDocumentsExportHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string').describe(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
      'paperSize?': type('string').describe('Paper size for PDF export (e.g., "A4", "Letter")'),
      'signedUrls?': type('number').describe(
        'How long signed URLs should remain valid for attachment links (in seconds)',
      ),
      'includeChildDocuments?': type('boolean').describe(
        'Whether to include child documents in the export. Using this option will always return a zip file.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type('string').describe('The document content in Markdown formatting'),
    })['~standard'],
  },
})

export const postDocumentsListHandler = defineHandler({
  json: {
    '~standard': type(type(PaginationSchema).and(SortingSchema)).and(
      type({
        'filters?': type(DocumentFilterSchema)
          .array()
          .describe(
            'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `collectionId`, `userId`, `parentDocumentId` or `statusFilter` parameters.',
          ),
        'collectionId?': type('string.uuid').describe(
          'Optionally filter to a specific collection. Deprecated – prefer the `filters` parameter.',
        ),
        'userId?': type('string.uuid').describe(
          'Optionally filter to documents created by a specific user. Deprecated – prefer the `filters` parameter.',
        ),
        'backlinkDocumentId?': 'string.uuid',
        'parentDocumentId?': type('string.uuid').describe(
          'Optionally filter to child documents of a specific parent. Deprecated – prefer the `filters` parameter.',
        ),
        'statusFilter?': type("'draft' | 'archived' | 'published'")
          .array()
          .describe(
            'Document statuses to include in results. Deprecated – prefer the `filters` parameter.',
          ),
      }),
    )['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(DocumentSchema).array(),
      'policies?': type(PolicySchema).array(),
      'pagination?': PaginationSchema,
    })['~standard'],
  },
})

export const postDocumentsDocumentsHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string').describe(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': NavigationNodeSchema })['~standard'] },
})

export const postDocumentsDraftsHandler = defineHandler({
  json: {
    '~standard': type(type(PaginationSchema).and(SortingSchema)).and(
      type({
        'collectionId?': type('string.uuid').describe('A collection to search within'),
        'dateFilter?': type("'day' | 'week' | 'month' | 'year'").describe(
          'Any documents that have not been updated within the specified period will be filtered out',
        ),
      }),
    )['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(DocumentSchema).array(),
      'policies?': type(PolicySchema).array(),
      'pagination?': PaginationSchema,
    })['~standard'],
  },
})

export const postDocumentsViewedHandler = defineHandler({
  json: {
    '~standard': type(PaginationSchema).and(
      type({
        'sort?': type("'updatedAt' | 'createdAt'").describe(
          'The field to sort by. Note that sorting is by a column of the view record, not the document itself.',
        ),
        'direction?': "'ASC' | 'DESC'",
      }),
    )['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(DocumentSchema).array(),
      'policies?': type(PolicySchema).array(),
      'pagination?': PaginationSchema,
    })['~standard'],
  },
})

export const postDocumentsAnswerQuestionHandler = defineHandler({
  json: {
    '~standard': type({
      'query?': 'string',
      'userId?': type('string.uuid').describe(
        'Any documents that have not been edited by the user identifier will be filtered out',
      ),
      'collectionId?': type('string.uuid').describe('A collection to search within'),
      'documentId?': type('string.uuid').describe('A document to search within'),
      'statusFilter?': type("'draft' | 'archived' | 'published'").describe(
        'Any documents that are not in the specified status will be filtered out',
      ),
      'dateFilter?': type("'day' | 'week' | 'month' | 'year'").describe(
        'Any documents that have not been updated within the specified period will be filtered out',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'documents?': type(DocumentSchema).array(),
      'policies?': type(PolicySchema).array(),
      'search?': SearchResultSchema,
    })['~standard'],
  },
})

export const postDocumentsSearchTitlesHandler = defineHandler({
  json: {
    '~standard': type(PaginationSchema).and(
      type({
        query: type('string').describe('Search query to match against document titles'),
        'filters?': type(DocumentFilterSchema)
          .array()
          .describe(
            'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `collectionId`, `userId`, `documentId`, `dateFilter` or `statusFilter` parameters.',
          ),
        'collectionId?': type('string.uuid').describe(
          'Filter to a specific collection. Deprecated – prefer the `filters` parameter.',
        ),
        'userId?': type('string.uuid').describe(
          'Filter results based on user. Deprecated – prefer the `filters` parameter.',
        ),
        'documentId?': type('string.uuid').describe(
          'Filter results based on content within a document and its children. Deprecated – prefer the `filters` parameter.',
        ),
        'statusFilter?': type("'draft' | 'archived' | 'published'")
          .array()
          .describe(
            'Document statuses to include in results. Deprecated – prefer the `filters` parameter.',
          ),
        'dateFilter?': type("'day' | 'week' | 'month' | 'year'").describe(
          'Any documents that have not been updated within the specified period will be filtered out. Deprecated – prefer the `filters` parameter with a date field and an ISO 8601 duration value.',
        ),
        'shareId?': type('string').describe(
          'Filter results for the collection or document referenced by the shareId',
        ),
        'sort?': type("'relevance' | 'createdAt' | 'updatedAt' | 'title'").describe(
          'Specifies the attributes by which search results will be sorted',
        ),
        'direction?': type("'ASC' | 'DESC'").describe(
          'Specifies the sort order with respect to sort field',
        ),
      }),
    )['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(DocumentSchema).array(),
      'policies?': type(PolicySchema).array(),
      'pagination?': PaginationSchema,
    })['~standard'],
  },
})

export const postDocumentsSearchHandler = defineHandler({
  json: {
    '~standard': type(PaginationSchema).and(
      type({
        'query?': 'string',
        'filters?': type(DocumentFilterSchema)
          .array()
          .describe(
            'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `collectionId`, `userId`, `documentId`, `dateFilter` or `statusFilter` parameters.',
          ),
        'userId?': type('string.uuid').describe(
          'Any documents that have not been edited by the user identifier will be filtered out. Deprecated – prefer the `filters` parameter.',
        ),
        'collectionId?': type('string.uuid').describe(
          'A collection to search within. Deprecated – prefer the `filters` parameter.',
        ),
        'documentId?': type('string.uuid').describe(
          'A document to search within. Deprecated – prefer the `filters` parameter.',
        ),
        'statusFilter?': type("'draft' | 'archived' | 'published'")
          .array()
          .describe(
            'Document statuses to include in results. Deprecated – prefer the `filters` parameter.',
          ),
        'dateFilter?': type("'day' | 'week' | 'month' | 'year'").describe(
          'Any documents that have not been updated within the specified period will be filtered out. Deprecated – prefer the `filters` parameter with a date field and an ISO 8601 duration value.',
        ),
        'shareId?': type('string').describe(
          'Filter results to the collection or document referenced by the shareId',
        ),
        'snippetMinWords?': type('number').describe(
          'Minimum number of words to show in search result snippets',
        ),
        'snippetMaxWords?': type('number').describe(
          'Maximum number of words to show in search result snippets',
        ),
        'sort?': type("'relevance' | 'createdAt' | 'updatedAt' | 'title'").describe(
          'Specifies the attributes by which search results will be sorted',
        ),
        'direction?': type("'ASC' | 'DESC'").describe(
          'Specifies the sort order with respect to sort field',
        ),
      }),
    )['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(
        type({
          'context?': type('string').describe(
            'A short snippet of context from the document that includes the search query.',
          ),
          'ranking?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('The ranking used to order search results based on relevance.'),
          'document?': DocumentSchema,
        }),
      ).array(),
      'policies?': type(PolicySchema).array(),
      'pagination?': PaginationSchema,
    })['~standard'],
  },
})

export const postDocumentsCreateHandler = defineHandler({
  json: {
    '~standard': type({
      'id?': type('string.uuid').describe('Optional identifier for the document'),
      'title?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'text?': type('string')
        .narrow(
          (data, ctx) => [...data].length <= 1536000 || ctx.mustBe('at most 1536000 characters'),
        )
        .describe('The body of the document in markdown'),
      'icon?': type('string').describe('Icon displayed alongside the document title'),
      'color?': type('string | null').describe('Color for the document icon (hex format)'),
      'collectionId?': type('string | null').describe(
        "Identifier for the collection. Required to publish unless parentDocumentId is provided. Pass the literal string `personal` to create the document in the authenticated user's personal collection.",
      ),
      'parentDocumentId?': type('string.uuid | null').describe(
        'Identifier for the parent document. Required to publish unless collectionId is provided',
      ),
      'templateId?': 'string.uuid',
      'publish?': type('boolean').describe(
        'Whether this document should be immediately published and made visible to other workspace members.',
      ),
      'fullWidth?': type('boolean').describe(
        'Whether the document should be displayed in full width',
      ),
      'preferences?': type(
        type({
          'headingPrefix?': type("'none' | 'numeric' | 'alphanumeric' | 'outline'").describe(
            "Numbering style applied to the document's headings when rendered.",
          ),
        }),
      )
        .or('null')
        .describe(
          'Document-level display preferences. Only the fields supplied are updated; existing values for other preferences are preserved. Pass `null` to clear all preferences.',
        ),
      'createdAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Optionally set the created date in the past'),
      'dataAttributes?': type(
        type({
          dataAttributeId: type('string.uuid').describe(
            'Unique identifier for the data attribute.',
          ),
          value: type('string | boolean | number').describe(
            'The value of the data attribute. Can be a string, boolean, or number depending on the data attribute type.',
          ),
        }),
      )
        .array()
        .describe('Data attributes to be included on the document.'),
      'ownerIds?': type('string.uuid[]')
        .and(type('unknown[] <= 5'))
        .describe(
          'Identifiers of up to 5 users who own the document. Owners are responsible for the document and can manage its access.',
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': DocumentSchema, 'policies?': type(PolicySchema).array() })[
      '~standard'
    ],
  },
})

export const postDocumentsUpdateHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string').describe(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
      'title?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The title of the document.'),
      'text?': type('string')
        .narrow(
          (data, ctx) => [...data].length <= 1536000 || ctx.mustBe('at most 1536000 characters'),
        )
        .describe('The body of the document in markdown.'),
      'icon?': type('string | null').describe('Icon displayed alongside the document title'),
      'color?': type('string | null').describe('Color for the document icon (hex format)'),
      'fullWidth?': type('boolean').describe(
        'Whether the document should be displayed in full width',
      ),
      'preferences?': type(
        type({
          'headingPrefix?': type("'none' | 'numeric' | 'alphanumeric' | 'outline'").describe(
            "Numbering style applied to the document's headings when rendered.",
          ),
        }),
      )
        .or('null')
        .describe(
          'Document-level display preferences. Only the fields supplied are updated; existing values for other preferences are preserved. Pass `null` to clear all preferences.',
        ),
      'templateId?': type('string.uuid | null').describe(
        'Identifier for the template this document is based on',
      ),
      'collectionId?': type('string.uuid | null').describe(
        'Identifier for the collection to move the document to',
      ),
      'insightsEnabled?': type('boolean').describe(
        'Whether insights should be visible on the document',
      ),
      'editMode?': TextEditModeSchema,
      'findText?': type('string').describe(
        'The text to find within the document when using `patch` editMode. This text will be replaced with the value of `text`. Required when `editMode` is `patch`.',
      ),
      'publish?': type('boolean').describe(
        'Whether this document should be published and made visible to other workspace members, if a draft',
      ),
      'lastRevision?': type('number.integer >= 0').describe(
        "If set, the update is rejected with a 409 response when the document's current revision number does not match this value. Use this for optimistic concurrency control to avoid overwriting changes made since the client last loaded the document.",
      ),
      'dataAttributes?': type(
        type(
          type({
            dataAttributeId: type('string.uuid').describe(
              'Unique identifier for the data attribute.',
            ),
            value: type('string | boolean | number').describe(
              'The value of the data attribute. Can be a string, boolean, or number depending on the data attribute type.',
            ),
          }),
        ).array(),
      )
        .or('null')
        .describe(
          'Data attributes to be updated. Attributes not included will be removed from the document.',
        ),
      'deprecatedReason?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
        ),
      )
        .or('null')
        .describe(
          'The reason the document was archived or deleted. Can only be updated on an archived or deleted document.',
        ),
      'ownerIds?': type('string.uuid[]')
        .and(type('unknown[] <= 5'))
        .describe(
          'Identifiers of up to 5 users who own the document. Owners are responsible for the document and can manage its access. Replaces the existing set of owners.',
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': DocumentSchema, 'policies?': type(PolicySchema).array() })[
      '~standard'
    ],
  },
})

export const postDocumentsTemplatizeHandler = defineHandler({
  json: {
    '~standard': type({
      id: 'string.uuid',
      'collectionId?': type('string.uuid | null').describe(
        'Identifier for the collection where the template should be created',
      ),
      publish: type('boolean').describe('Whether the new template should be published'),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': TemplateSchema, 'policies?': type(PolicySchema).array() })[
      '~standard'
    ],
  },
})

export const postDocumentsUnpublishHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string').describe(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
      'detach?': type('boolean').describe('Whether to detach the document from the collection'),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': DocumentSchema, 'policies?': type(PolicySchema).array() })[
      '~standard'
    ],
  },
})

export const postDocumentsMoveHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string').describe(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
      'collectionId?': 'string.uuid',
      'parentDocumentId?': 'string.uuid',
      'index?': type('number').describe('The position index in the collection structure'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type({
        'documents?': type(DocumentSchema).array(),
        'collections?': type(CollectionSchema).array(),
      }),
      'policies?': type(PolicySchema).array(),
    })['~standard'],
  },
})

export const postDocumentsArchiveHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string').describe(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
      'reason?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
        ),
      )
        .or('null')
        .describe(
          'An optional reason for archiving the document. This is stored and returned as `deprecatedReason`.',
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': DocumentSchema, 'policies?': type(PolicySchema).array() })[
      '~standard'
    ],
  },
})

export const postDocumentsRestoreHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string').describe(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
      'collectionId?': type('string.uuid').describe(
        'Identifier for the collection to restore the document to.',
      ),
      'revisionId?': type('string.uuid').describe('Identifier for the revision to restore to.'),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': DocumentSchema, 'policies?': type(PolicySchema).array() })[
      '~standard'
    ],
  },
})

export const postDocumentsDeleteHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string').describe(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
      'permanent?': type('boolean').describe(
        'If set to true the document will be destroyed with no way to recover rather than moved to the trash.',
      ),
      'reason?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
        ),
      )
        .or('null')
        .describe(
          'An optional reason for deleting the document. This is stored and returned as `deprecatedReason`.',
        ),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postDocumentsUsersHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string').describe(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
      'query?': type('string').describe('If set, will filter the results by user name.'),
      'userId?': type('string.uuid').describe(
        'If set, will filter the results to a specific user.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(UserSchema).array(),
      'pagination?': PaginationSchema,
      'policies?': type(PolicySchema).array(),
    })['~standard'],
  },
})

export const postDocumentsMembershipsHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string').describe(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
      'query?': type('string').describe('If set, will filter the results by user name'),
      'permission?': PermissionSchema,
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type({
        'users?': type(UserSchema).array(),
        'memberships?': type(MembershipSchema).array(),
      }),
      'pagination?': PaginationSchema,
    })['~standard'],
  },
})

export const postDocumentsAddUserHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string').describe(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
      userId: 'string.uuid',
      'permission?': PermissionSchema,
      'owner?': type('boolean').describe(
        'Whether the user is an owner of the document. Owners are responsible for the document and can manage its access. An owner must be granted the manage permission.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type({
        'users?': type(UserSchema).array(),
        'memberships?': type(MembershipSchema).array(),
      }),
    })['~standard'],
  },
})

export const postDocumentsRemoveUserHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string').describe(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
      userId: 'string.uuid',
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postDocumentsArchivedHandler = defineHandler({
  json: {
    '~standard': type(type(PaginationSchema).and(SortingSchema)).and(
      type({
        'collectionId?': type('string.uuid').describe('Optionally filter to a specific collection'),
      }),
    )['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(DocumentSchema).array(),
      'policies?': type(PolicySchema).array(),
      'pagination?': PaginationSchema,
    })['~standard'],
  },
})

export const postDocumentsDeletedHandler = defineHandler({
  json: {
    '~standard': type(type(PaginationSchema).and(SortingSchema)).and(
      type({
        'filters?': type(DocumentsDeletedFilterSchema)
          .array()
          .describe(
            'Structured filter expression, evaluated as an AND of top-level entries. Supported fields are `deletedAt` (date) and `deletedById` (uuid, identifier of the user who deleted the document).',
          ),
      }),
    )['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(DocumentSchema).array(),
      'policies?': type(PolicySchema).array(),
      'pagination?': PaginationSchema,
    })['~standard'],
  },
})

export const postDocumentsDuplicateHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string').describe(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
      'title?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('New title for the duplicated document'),
      'recursive?': type('boolean').describe('Whether child documents should also be duplicated'),
      'publish?': type('boolean').describe('Whether the new document should be published'),
      'collectionId?': type('string.uuid').describe(
        'Identifier for the collection the document should be copied to',
      ),
      'parentDocumentId?': type('string.uuid').describe(
        'Identifier for the parent document the document should be copied to',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type({ 'documents?': type(DocumentSchema).array() }),
      'policies?': type(PolicySchema).array(),
    })['~standard'],
  },
})

export const postDocumentsAddGroupHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string').describe(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
      groupId: 'string.uuid',
      'permission?': PermissionSchema,
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type({ 'groupMemberships?': type(CollectionGroupMembershipSchema).array() }),
    })['~standard'],
  },
})

export const postDocumentsRemoveGroupHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string').describe(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
      groupId: 'string.uuid',
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postDocumentsGroupMembershipsHandler = defineHandler({
  json: {
    '~standard': type(PaginationSchema).and(
      type({
        id: type('string').describe(
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        ),
        'query?': type('string').describe('Filter memberships by group names'),
        'permission?': PermissionSchema,
      }),
    )['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type({
        'groups?': type(GroupSchema).array(),
        'groupMemberships?': type(CollectionGroupMembershipSchema).array(),
      }),
      'pagination?': PaginationSchema,
    })['~standard'],
  },
})

export const postDocumentsEmptyTrashHandler = defineHandler({
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postEventsListHandler = defineHandler({
  json: {
    '~standard': type(type(PaginationSchema).and(SortingSchema)).and(
      type({
        'name?': type('string').describe(
          'Filter to a specific event, e.g. "collections.create". Event names are in the format "objects.verb"',
        ),
        'actorId?': type('string.uuid').describe('Filter to events performed by the selected user'),
        'documentId?': type('string.uuid').describe(
          'Filter to events performed in the selected document',
        ),
        'collectionId?': type('string.uuid').describe(
          'Filter to events performed in the selected collection',
        ),
        'auditLog?': type('boolean').describe(
          'Whether to return detailed events suitable for an audit log. Without this flag less detailed event types will be returned.',
        ),
      }),
    )['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(EventSchema).array(), 'pagination?': PaginationSchema })[
      '~standard'
    ],
  },
})

export const postFileOperationsInfoHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string.uuid').describe('Unique identifier for the file operation.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': FileOperationSchema })['~standard'] },
})

export const postFileOperationsDeleteHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string.uuid').describe('Unique identifier for the file operation.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postFileOperationsRedirectHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string.uuid').describe('Unique identifier for the file operation.'),
    })['~standard'],
  },
})

export const postFileOperationsListHandler = defineHandler({
  json: {
    '~standard': type(type(PaginationSchema).and(SortingSchema)).and(
      type({ type: type("'export' | 'import'").describe('The type of fileOperation') }),
    )['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(FileOperationSchema).array(),
      'pagination?': PaginationSchema,
    })['~standard'],
  },
})

export const postGroupMembershipsListHandler = defineHandler({
  json: {
    '~standard': type(PaginationSchema).and(
      type({
        'groupId?': type('string.uuid').describe('Filter to memberships for a specific group.'),
      }),
    )['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type({
        'groupMemberships?': type(GroupMembershipSchema).array(),
        'groups?': type(GroupSchema).array(),
        'documents?': type(DocumentSchema).array(),
      }),
      'pagination?': PaginationSchema,
      'policies?': type(PolicySchema).array(),
    })['~standard'],
  },
})

export const postGroupsInfoHandler = defineHandler({
  json: {
    '~standard': type({ id: type('string.uuid').describe('Unique identifier for the group.') })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({ 'data?': GroupSchema, 'policies?': type(PolicySchema).array() })[
      '~standard'
    ],
  },
})

export const postGroupsListHandler = defineHandler({
  json: {
    '~standard': type(type(PaginationSchema).and(SortingSchema)).and(
      type({
        'userId?': type('string.uuid').describe('Filter to groups including a specific user'),
        'externalId?': type('string.uuid').describe('Filter to groups matching an external ID'),
        'query?': type('string.uuid').describe('Filter to groups matching a search query'),
      }),
    )['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type({
        'groups?': type(GroupSchema).array(),
        'groupMemberships?': type(GroupMembershipSchema)
          .array()
          .describe(
            'A preview of memberships in the group, note that this is not all memberships which can be queried from `groups.memberships`.',
          ),
      }),
      'policies?': type(PolicySchema).array(),
      'pagination?': PaginationSchema,
    })['~standard'],
  },
})

export const postGroupsCreateHandler = defineHandler({
  json: {
    '~standard': type({
      name: type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
        ),
      )
        .or('null')
        .describe('A short description of the group.'),
      'icon?': type('string | null').describe('An icon or emoji to use as the group icon.'),
      'color?': type(type('string').and(/^#[0-9A-Fa-f]{6}$/))
        .or('null')
        .describe('The color of the group icon in hex format.'),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': GroupSchema, 'policies?': type(PolicySchema).array() })[
      '~standard'
    ],
  },
})

export const postGroupsUpdateHandler = defineHandler({
  json: {
    '~standard': type({
      id: 'string.uuid',
      name: type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
      'icon?': type('string | null').describe('An icon or emoji to use as the group icon.'),
      'color?': type(type('string').and(/^#[0-9A-Fa-f]{6}$/))
        .or('null')
        .describe('The color of the group icon in hex format.'),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': GroupSchema, 'policies?': type(PolicySchema).array() })[
      '~standard'
    ],
  },
})

export const postGroupsDeleteHandler = defineHandler({
  json: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postGroupsMembershipsHandler = defineHandler({
  json: {
    '~standard': type(PaginationSchema).and(
      type({
        id: type('string').describe('Group id'),
        'query?': type('string').describe('Filter memberships by user names'),
      }),
    )['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type({
        'users?': type(UserSchema).array(),
        'groupMemberships?': type(GroupMembershipSchema).array(),
      }),
      'pagination?': PaginationSchema,
    })['~standard'],
  },
})

export const postGroupsAddUserHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string.uuid').describe('Identifier for the group'),
      userId: type('string.uuid').describe('Identifier for the user to add to the group'),
      'permission?': type("'member' | 'admin'").describe(
        "The permission level for the user within the group. When omitted for a new membership this defaults to `member`, and an existing membership's permission is left unchanged.",
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type({
        'users?': type(UserSchema).array(),
        'groups?': type(GroupSchema).array(),
        'groupMemberships?': type(GroupMembershipSchema).array(),
      }),
    })['~standard'],
  },
})

export const postGroupsRemoveUserHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string.uuid').describe('Identifier for the group'),
      userId: type('string.uuid').describe('Identifier for the user to remove from the group'),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type({ 'groups?': type(GroupSchema).array() }) })['~standard'],
  },
})

export const postGroupsUpdateUserHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string.uuid').describe('Identifier for the group'),
      userId: type('string.uuid').describe(
        'Identifier for the user whose membership should be updated',
      ),
      permission: type("'member' | 'admin'").describe(
        'The permission the user should have within the group',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type({
        'users?': type(UserSchema).array(),
        'groups?': type(GroupSchema).array(),
        'groupMemberships?': type(GroupMembershipSchema).array(),
      }),
    })['~standard'],
  },
})

export const postNotificationsListHandler = defineHandler({
  json: {
    '~standard': type(PaginationSchema).and(
      type({
        'eventType?': type('string').describe('Filter to notifications of a specific event type.'),
        'archived?': type('boolean').describe(
          'When true, only archived notifications are returned.',
        ),
      }),
    )['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(NotificationSchema).array(),
      'pagination?': PaginationSchema,
      'policies?': type(PolicySchema).array(),
    })['~standard'],
  },
})

export const postNotificationsUpdateHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string.uuid').describe('Unique identifier for the notification.'),
      'viewedAt?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The date and time the notification was viewed, or `null` to mark it unviewed.'),
      'archivedAt?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The date and time the notification was archived, or `null` to unarchive it.'),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': NotificationSchema, 'policies?': type(PolicySchema).array() })[
      '~standard'
    ],
  },
})

export const postNotificationsUpdateAllHandler = defineHandler({
  json: {
    '~standard': type({
      'viewedAt?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe(
          'The date and time to mark notifications viewed, or `null` to mark them unviewed.',
        ),
      'archivedAt?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The date and time to archive notifications, or `null` to unarchive them.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postOauthAuthenticationsListHandler = defineHandler({
  json: { '~standard': PaginationSchema['~standard'] },
  response: {
    '~standard': type({
      'data?': type(OAuthAuthenticationSchema).array(),
      'policies?': type(PolicySchema).array(),
      'pagination?': PaginationSchema,
    })['~standard'],
  },
})

export const postOauthAuthenticationsDeleteHandler = defineHandler({
  json: { '~standard': type({ oauthClientId: 'string.uuid', 'scope?': 'string[]' })['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postOauthClientsInfoHandler = defineHandler({
  json: {
    '~standard': type({
      'id?': type('string.uuid').describe('Unique identifier for the OAuth client.'),
      'clientId?': type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          "Public identifier for the OAuth client. This may also be the URL of a client ID metadata document, in which case the client's details are resolved from that document.",
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': OAuthClientSchema, 'policies?': type(PolicySchema).array() })[
      '~standard'
    ],
  },
})

export const postOauthClientsListHandler = defineHandler({
  json: { '~standard': PaginationSchema['~standard'] },
  response: {
    '~standard': type({
      'data?': type(OAuthClientSchema).array(),
      'policies?': type(PolicySchema).array(),
      'pagination?': PaginationSchema,
    })['~standard'],
  },
})

export const postOauthClientsCreateHandler = defineHandler({
  json: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('Name of the OAuth client.'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('A short description of this OAuth client.'),
      'developerName?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The name of the developer who created this OAuth client.'),
      'developerUrl?': type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The URL of the developer who created this OAuth client.'),
      'avatarUrl?': type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('A URL pointing to an image representing the OAuth client.'),
      redirectUris: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
      )
        .array()
        .describe(
          'List of redirect URIs for the OAuth client. Each entry must be an absolute URL that includes a scheme, for example `https://example.com/callback`. Private-use URI schemes for native applications are also accepted, for example `com.example.app:/oauth2redirect` (see RFC 8252).',
        ),
      'published?': type('boolean').describe(
        'Whether the OAuth client is available to other workspaces.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': OAuthClientSchema, 'policies?': type(PolicySchema).array() })[
      '~standard'
    ],
  },
})

export const postOauthClientsUpdateHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string.uuid').describe('Unique identifier for the OAuth client.'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('Name of the OAuth client.'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('A short description of this OAuth client.'),
      'developerName?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The name of the developer who created this OAuth client.'),
      'developerUrl?': type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The URL of the developer who created this OAuth client.'),
      'avatarUrl?': type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('A URL pointing to an image representing the OAuth client.'),
      'redirectUris?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
      )
        .array()
        .describe(
          'List of redirect URIs for the OAuth client. Each entry must be an absolute URL that includes a scheme, for example `https://example.com/callback`. Private-use URI schemes for native applications are also accepted, for example `com.example.app:/oauth2redirect` (see RFC 8252).',
        ),
      'published?': type('boolean').describe(
        'Whether the OAuth client is available to other workspaces.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': OAuthClientSchema, 'policies?': type(PolicySchema).array() })[
      '~standard'
    ],
  },
})

export const postOauthClientsRotateSecretHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string.uuid').describe('Unique identifier for the OAuth client.'),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': OAuthClientSchema, 'policies?': type(PolicySchema).array() })[
      '~standard'
    ],
  },
})

export const postOauthClientsDeleteHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string.uuid').describe('Unique identifier for the OAuth client.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postPinsCreateHandler = defineHandler({
  json: {
    '~standard': type({
      documentId: type('string').describe(
        'Identifier for the document to pin. Either the UUID or the urlId is acceptable.',
      ),
      'collectionId?': type('string.uuid | null').describe(
        'Identifier for the collection to pin the document to. Omit to pin to the home screen.',
      ),
      'index?': type('string').describe(
        'An optional fractional index to control the position of the pin.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': PinSchema, 'policies?': type(PolicySchema).array() })['~standard'],
  },
})

export const postPinsInfoHandler = defineHandler({
  json: {
    '~standard': type({
      documentId: type('string.uuid').describe('Identifier for the pinned document.'),
      'collectionId?': type('string.uuid | null').describe(
        'Identifier for the collection. Omit to retrieve the home screen pin.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': PinSchema, 'policies?': type(PolicySchema).array() })['~standard'],
  },
})

export const postPinsListHandler = defineHandler({
  json: {
    '~standard': type(PaginationSchema).and(
      type({
        'collectionId?': type('string.uuid | null').describe(
          'The collection to list pins for. Omit to list home screen pins.',
        ),
      }),
    )['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(PinSchema).array(),
      'pagination?': PaginationSchema,
      'policies?': type(PolicySchema).array(),
    })['~standard'],
  },
})

export const postPinsUpdateHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string.uuid').describe('Unique identifier for the pin.'),
      index: type('string').describe('The fractional index to move the pin to.'),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': PinSchema, 'policies?': type(PolicySchema).array() })['~standard'],
  },
})

export const postPinsDeleteHandler = defineHandler({
  json: {
    '~standard': type({ id: type('string.uuid').describe('Unique identifier for the pin.') })[
      '~standard'
    ],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postReactionsListHandler = defineHandler({
  json: {
    '~standard': type(PaginationSchema).and(
      type({
        commentId: type('string.uuid').describe(
          'Identifier for the comment to list reactions for.',
        ),
      }),
    )['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(ReactionSchema).array(),
      'pagination?': PaginationSchema,
      'policies?': type(PolicySchema).array(),
    })['~standard'],
  },
})

export const postRevisionsInfoHandler = defineHandler({
  json: {
    '~standard': type({ id: type('string.uuid').describe('Unique identifier for the revision.') })[
      '~standard'
    ],
  },
  response: { '~standard': type({ 'data?': RevisionDetailSchema })['~standard'] },
})

export const postRevisionsListHandler = defineHandler({
  json: {
    '~standard': type(type(PaginationSchema).and(SortingSchema)).and(
      type({
        'documentId?': type('string.uuid').describe('The document ID to retrieve revisions for'),
      }),
    )['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(RevisionSchema).array(), 'pagination?': PaginationSchema })[
      '~standard'
    ],
  },
})

export const postRevisionsUpdateHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string.uuid').describe('Unique identifier for the revision.'),
      name: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the revision, or `null` to remove an existing name.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': RevisionSchema })['~standard'] },
})

export const postRevisionsDeleteHandler = defineHandler({
  json: {
    '~standard': type({ id: type('string.uuid').describe('Unique identifier for the revision.') })[
      '~standard'
    ],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postRevisionsExportHandler = defineHandler({
  json: {
    '~standard': type({ id: type('string.uuid').describe('Unique identifier for the revision.') })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({ 'data?': type({ 'fileOperation?': FileOperationSchema }) })['~standard'],
  },
})

export const postSharesInfoHandler = defineHandler({
  json: {
    '~standard': type({
      'id?': type('string').describe(
        'Unique identifier for the share. Either the UUID or the share slug is acceptable.',
      ),
      'documentId?': type('string.uuid').describe(
        'Unique identifier for a document. One of id or documentId must be provided.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': ShareSchema, 'policies?': type(PolicySchema).array() })[
      '~standard'
    ],
  },
})

export const postSharesListHandler = defineHandler({
  json: {
    '~standard': type(type(PaginationSchema).and(SortingSchema)).and(
      type({
        'query?': type('string').describe('Filter to shared documents matching a search query'),
      }),
    )['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(ShareSchema).array(),
      'policies?': type(PolicySchema).array(),
      'pagination?': PaginationSchema,
    })['~standard'],
  },
})

export const postSharesCreateHandler = defineHandler({
  json: { '~standard': type('unknown | unknown')['~standard'] },
  response: {
    '~standard': type({ 'data?': ShareSchema, 'policies?': type(PolicySchema).array() })[
      '~standard'
    ],
  },
})

export const postSharesUpdateHandler = defineHandler({
  json: {
    '~standard': type({
      id: 'string.uuid',
      published: 'boolean',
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
          'URL of an icon to display on the publicly shared page, overriding the workspace branding.',
        ),
      'expiresAt?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe(
          'Date and time when the share link should expire and no longer be usable. Set to `null` to remove an existing expiry.',
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': ShareSchema, 'policies?': type(PolicySchema).array() })[
      '~standard'
    ],
  },
})

export const postSharesRevokeHandler = defineHandler({
  json: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postStarsCreateHandler = defineHandler({
  json: {
    '~standard': type({
      'documentId?': type('string').describe(
        'Identifier for the document to star. Either the UUID or the urlId is acceptable.',
      ),
      'collectionId?': 'string.uuid',
      'index?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': StarSchema, 'policies?': type(PolicySchema).array() })[
      '~standard'
    ],
  },
})

export const postStarsListHandler = defineHandler({
  json: { '~standard': PaginationSchema['~standard'] },
  response: {
    '~standard': type({
      'data?': type({
        'stars?': type(StarSchema).array(),
        'documents?': type(DocumentSchema).array(),
      }),
      'pagination?': PaginationSchema,
      'policies?': type(PolicySchema).array(),
    })['~standard'],
  },
})

export const postStarsUpdateHandler = defineHandler({
  json: { '~standard': type({ id: 'string.uuid', index: 'string' })['~standard'] },
  response: {
    '~standard': type({ 'data?': StarSchema, 'policies?': type(PolicySchema).array() })[
      '~standard'
    ],
  },
})

export const postStarsDeleteHandler = defineHandler({
  json: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postSubscriptionsListHandler = defineHandler({
  json: {
    '~standard': type(PaginationSchema).and(
      type({
        event: type("'documents'").describe('The type of event that is subscribed to.'),
        'documentId?': type('string').describe(
          'Filter to subscriptions for this document. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
        ),
        'collectionId?': type('string.uuid').describe(
          'Filter to subscriptions for this collection. Provide exactly one of documentId or collectionId.',
        ),
      }),
    )['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(SubscriptionSchema).array(),
      'pagination?': PaginationSchema,
      'policies?': type(PolicySchema).array(),
    })['~standard'],
  },
})

export const postSubscriptionsInfoHandler = defineHandler({
  json: {
    '~standard': type({
      event: type("'documents'").describe('The type of event that is subscribed to.'),
      'documentId?': type('string').describe(
        'The subscribed document. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
      ),
      'collectionId?': type('string.uuid').describe(
        'The subscribed collection. Provide exactly one of documentId or collectionId.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': SubscriptionSchema, 'policies?': type(PolicySchema).array() })[
      '~standard'
    ],
  },
})

export const postSubscriptionsCreateHandler = defineHandler({
  json: {
    '~standard': type({
      event: type("'documents'").describe('The type of event to subscribe to.'),
      'documentId?': type('string').describe(
        'The document to subscribe to. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
      ),
      'collectionId?': type('string.uuid').describe(
        'The collection to subscribe to. Provide exactly one of documentId or collectionId.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': SubscriptionSchema, 'policies?': type(PolicySchema).array() })[
      '~standard'
    ],
  },
})

export const postSubscriptionsDeleteHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string.uuid').describe('Unique identifier for the subscription.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postTemplatesCreateHandler = defineHandler({
  json: {
    '~standard': type({
      'id?': type('string.uuid').describe('Optionally provide a specific UUID for the template.'),
      'title?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The title of the template. Required when publishing.'),
      'data?': type({}).describe(
        'The body of the template as a Prosemirror document. Required when publishing.',
      ),
      'icon?': type('string | null').describe('An emoji to use as the template icon.'),
      'color?': type(type('string').and(/^#[0-9A-Fa-f]{6}$/))
        .or('null')
        .describe('The color of the template icon in hex format.'),
      'collectionId?': type('string.uuid').describe(
        'Identifier for the collection to which the template belongs.',
      ),
      'publish?': type('boolean').describe(
        'Whether the template is available to other members. Set to false to create a draft that is only visible to its creator.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': TemplateSchema, 'policies?': type(PolicySchema).array() })[
      '~standard'
    ],
  },
})

export const postTemplatesListHandler = defineHandler({
  json: {
    '~standard': type(type(PaginationSchema).and(SortingSchema)).and(
      type({
        'collectionId?': type('string.uuid').describe('Optionally filter to a specific collection'),
        'query?': type('string').describe('Search query to filter templates by title'),
      }),
    )['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(TemplateSchema).array(),
      'policies?': type(PolicySchema).array(),
      'pagination?': PaginationSchema,
    })['~standard'],
  },
})

export const postTemplatesInfoHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string').describe(
        'Unique identifier for the template. Either the UUID or the urlId is acceptable.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': TemplateSchema, 'policies?': type(PolicySchema).array() })[
      '~standard'
    ],
  },
})

export const postTemplatesUpdateHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string').describe(
        'Unique identifier for the template. Either the UUID or the urlId is acceptable.',
      ),
      'title?': type('string').describe('The title of the template.'),
      'data?': type({}).describe('The body of the template as a Prosemirror document.'),
      'icon?': type('string | null').describe('An emoji to use as the template icon.'),
      'color?': type(type('string').and(/^#[0-9A-Fa-f]{6}$/))
        .or('null')
        .describe('The color of the template icon in hex format.'),
      'fullWidth?': type('boolean').describe(
        'Whether the template should be displayed full width.',
      ),
      'collectionId?': type('string.uuid | null').describe(
        'Identifier for the collection to which the template belongs. Set to null for a workspace-wide template.',
      ),
      'publish?': type('boolean').describe(
        'Set to true to publish a draft template so it becomes available to other members.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': TemplateSchema, 'policies?': type(PolicySchema).array() })[
      '~standard'
    ],
  },
})

export const postTemplatesDeleteHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string').describe(
        'Unique identifier for the template. Either the UUID or the urlId is acceptable.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postTemplatesRestoreHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string').describe(
        'Unique identifier for the template. Either the UUID or the urlId is acceptable.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': TemplateSchema, 'policies?': type(PolicySchema).array() })[
      '~standard'
    ],
  },
})

export const postTemplatesDuplicateHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string').describe(
        'Unique identifier for the template to duplicate. Either the UUID or the urlId is acceptable.',
      ),
      'title?': type('string').describe('Override the title of the duplicated template.'),
      'collectionId?': type('string.uuid | null').describe(
        "Identifier for the collection to place the duplicated template in. If not provided, uses the original template's collection.",
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': TemplateSchema, 'policies?': type(PolicySchema).array() })[
      '~standard'
    ],
  },
})

export const postUserMembershipsListHandler = defineHandler({
  json: { '~standard': PaginationSchema['~standard'] },
  response: {
    '~standard': type({
      'data?': type({
        'memberships?': type(MembershipSchema).array(),
        'documents?': type(DocumentSchema).array(),
      }),
      'pagination?': PaginationSchema,
      'policies?': type(PolicySchema).array(),
    })['~standard'],
  },
})

export const postUserMembershipsUpdateHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string.uuid').describe('Unique identifier for the membership.'),
      index: type('string').describe(
        'The fractional index to move the document to in the sidebar.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': MembershipSchema, 'policies?': type(PolicySchema).array() })[
      '~standard'
    ],
  },
})

export const postUsersInviteHandler = defineHandler({
  json: {
    '~standard': type({
      invites: type(InviteSchema).array(),
      'suppressEmail?': type('boolean').describe(
        'If true, the invitation emails will not be sent to the invited users. Defaults to false.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type({ 'sent?': type(InviteSchema).array(), 'users?': type(UserSchema).array() }),
    })['~standard'],
  },
})

export const postUsersInfoHandler = defineHandler({
  json: {
    '~standard': type({ id: type('string.uuid').describe('Unique identifier for the user.') })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({ 'data?': UserSchema, 'policies?': type(PolicySchema).array() })[
      '~standard'
    ],
  },
})

export const postUsersListHandler = defineHandler({
  json: {
    '~standard': type(type(PaginationSchema).and(SortingSchema)).and(
      type({
        'query?': 'string',
        'filters?': type(UserFilterSchema)
          .array()
          .describe(
            'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `emails`, `role` or `filter` parameters.',
          ),
        'emails?': type('string[]').describe(
          'Array of emails. Deprecated – prefer the `filters` parameter with an `email` field and the `in` operator.',
        ),
        'filter?': type("'all' | 'invited' | 'active' | 'suspended'").describe(
          'The status to filter by. Deprecated – prefer the `filters` parameter (for example filter on `suspendedAt` or `lastActiveAt`).',
        ),
        'role?': UserRoleSchema.describe(
          'The role to filter by. Deprecated – prefer the `filters` parameter with a `role` field.',
        ),
      }),
    )['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(UserSchema).array(),
      'policies?': type(PolicySchema).array(),
      'pagination?': PaginationSchema,
    })['~standard'],
  },
})

export const postUsersUpdateHandler = defineHandler({
  json: {
    '~standard': type({
      'name?': type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
      'language?': 'string',
      'avatarUrl?': 'string.url',
      'preferences?': type({
        'sidebarSectionOrder?': type("'starred' | 'shared' | 'collections'")
          .array()
          .describe(
            'The order in which the top-level sections appear in the sidebar of the app UI.',
          ),
      }).describe(
        'User-level preference flags. Only the fields supplied are updated; existing values for other preferences are preserved.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': UserSchema, 'policies?': type(PolicySchema).array() })[
      '~standard'
    ],
  },
})

export const postUsersUpdateRoleHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string.uuid').describe('Unique identifier for the user.'),
      role: UserRoleSchema,
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': UserSchema, 'policies?': type(PolicySchema).array() })[
      '~standard'
    ],
  },
})

export const postUsersSuspendHandler = defineHandler({
  json: {
    '~standard': type({ id: type('string.uuid').describe('Unique identifier for the user.') })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({ 'data?': UserSchema, 'policies?': type(PolicySchema).array() })[
      '~standard'
    ],
  },
})

export const postUsersActivateHandler = defineHandler({
  json: {
    '~standard': type({ id: type('string.uuid').describe('Unique identifier for the user.') })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({ 'data?': UserSchema, 'policies?': type(PolicySchema).array() })[
      '~standard'
    ],
  },
})

export const postUsersDeleteHandler = defineHandler({
  json: {
    '~standard': type({ id: type('string.uuid').describe('Unique identifier for the user.') })[
      '~standard'
    ],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postUsersResendInviteHandler = defineHandler({
  json: {
    '~standard': type({ id: type('string.uuid').describe('Identifier for the invited user.') })[
      '~standard'
    ],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postUsersNotificationsSubscribeHandler = defineHandler({
  json: {
    '~standard': type({
      'eventType?': type
        .enumerated(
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
        )
        .describe('The notification event type to subscribe to.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': UserSchema })['~standard'] },
})

export const postUsersNotificationsUnsubscribeHandler = defineHandler({
  json: {
    '~standard': type({
      'eventType?': type
        .enumerated(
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
        )
        .describe('The notification event type to unsubscribe from.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': UserSchema })['~standard'] },
})

export const postViewsListHandler = defineHandler({
  json: {
    '~standard': type(PaginationSchema).and(
      type({
        documentId: type('string.uuid').describe('The document ID to retrieve views for'),
        'includeSuspended?': type('boolean').describe(
          'Whether to include views from suspended users',
        ),
      }),
    )['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(ViewSchema).array(), 'pagination?': PaginationSchema })[
      '~standard'
    ],
  },
})

export const postWebhookSubscriptionsListHandler = defineHandler({
  json: {
    '~standard': type(type(PaginationSchema).and(SortingSchema)).and(
      type({
        'query?': type('string').describe('Search query to filter webhook subscriptions by name.'),
      }),
    )['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(WebhookSubscriptionSchema).array(),
      'pagination?': PaginationSchema,
    })['~standard'],
  },
})

export const postWebhookSubscriptionsCreateHandler = defineHandler({
  json: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('A descriptive name for the webhook subscription.'),
      url: type('string.url')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'The URL that receives webhook requests. Cloud-hosted workspaces require an HTTPS URL.',
        ),
      'secret?': type('string | null').describe(
        'An optional secret used to sign webhook requests.',
      ),
      events: type('string[]').describe(
        'Event names or namespaces that trigger the webhook. Use `*` to subscribe to all events.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': WebhookSubscriptionSchema })['~standard'] },
})

export const postWebhookSubscriptionsUpdateHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string.uuid').describe('Unique identifier for the webhook subscription.'),
      name: type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('A descriptive name for the webhook subscription.'),
      url: type('string.url')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'The URL that receives webhook requests. Cloud-hosted workspaces require an HTTPS URL.',
        ),
      'secret?': type('string | null').describe(
        'An optional secret used to sign webhook requests.',
      ),
      events: type('string[]').describe(
        'Event names or namespaces that trigger the webhook. Use `*` to subscribe to all events.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': WebhookSubscriptionSchema })['~standard'] },
})

export const postWebhookSubscriptionsDeleteHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string.uuid').describe('Unique identifier for the webhook subscription.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})
